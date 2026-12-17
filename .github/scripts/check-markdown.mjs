/**
 * Checks markdown files for common mistakes.
 *
 * Current checks:
 * - H1 headings (# ...): the H1 is already generated from the `title` field
 *   in the frontmatter, so adding a `#` heading manually creates a duplicate.
 * - Absolute URLs to the published site: links beginning with
 *   https://design-history.prevention-services.nhs.uk/ should use
 *   relative URLs instead, so that they work in previews and in case the URL
 *   changes in future.
 * - Italics (*text* or _text_): against the NHS style guide, and the NHS
 *   frontend does not include an italic font.
 * - Quote marks around blockquotes: the renderer adds quotation marks
 *   automatically, so explicit marks result in double quotes.
 *
 * When run directly, scans all markdown files under app/:
 *   npm run check:markdown
 *
 * Exports `getMistakes(baseRef)` for use by the PR review script, which
 * checks only lines newly added in a pull request diff.
 *
 * Exits with code 1 if any mistakes are found.
 */

import { execSync } from 'child_process'
import { existsSync, readFileSync, readdirSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import MarkdownIt from 'markdown-it'
import markdownItFootnote from 'markdown-it-footnote'

/**
 * Checks if a line contains an H1 heading.
 *
 * @param {string} line
 * @returns {{ message: string } | null}
 */
function checkH1Heading(line) {
  const message =
    'The page title H1 is already generated from the `title` field in the frontmatter. ' +
    'If this heading duplicates the title, remove it. ' +
    'If it is a different heading, change it to an H2 using `##`.'

  if (/^# /.test(line)) {
    return { message }
  }
  return null
}

/**
 * Checks if a line contains an absolute URL to the published site.
 *
 * @param {string} line
 * @returns {{ message: string, suggestion?: string } | null}
 */
function checkAbsoluteUrl(line) {
  const siteUrlRe =
    /(https?:\/\/)?design-history\.prevention-services\.nhs\.uk\//gi

  const message =
    'Use a relative URL instead of a full URL for links to other posts on the site.\n\n' +
    'This means that the links will work in previews, and in case the site domain name changes in future.\n\n' +
    'For example, replace `https://design-history.prevention-services.nhs.uk/some/path/` with `/some/path/`.'

  if (siteUrlRe.test(line)) {
    return {
      message,
      suggestion: line.replaceAll(siteUrlRe, '/')
    }
  }
  return null
}

const italicsMessage =
  'Do not use italics. The [NHS content style guide](https://service-manual.nhs.uk/content/formatting#bold-italics-and-underlining) ' +
  'says not to use them, and they will appear as plain text within the site.\n\n' +
  'Instead, use other ways to emphasise words or phrases, for example by front-loading sentences, ' +
  'using headings or bullets, or using words like "important". ' +
  'You can also use bold (`**text**`), but sparingly.'

const markdown = new MarkdownIt().use(markdownItFootnote)

/**
 * Blanks fenced code blocks while preserving line numbers for all checks.
 *
 * @param {string} text
 * @returns {string}
 */
function excludeFencedCodeBlocks(text) {
  const source = text.replace(
    /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?=\r?\n|$)/,
    (m) => m.replace(/[^\n]/g, '')
  )
  const lines = text.split('\n')
  for (const token of markdown.parse(source, {})) {
    if (token.type !== 'fence' || !token.map) continue
    for (let i = token.map[0]; i < token.map[1]; i++) lines[i] = ''
  }
  return lines.join('\n')
}

/**
 * Finds italic (emphasis) text by parsing the whole document, so that code
 * blocks, inline code and multi-line emphasis are handled correctly.
 *
 * @param {string} text - full contents of a markdown file
 * @returns {{ line: number, message: string }[]} one entry per line with italics
 */
function checkItalics(text) {
  // Blank out frontmatter (keeping the lines) so it is not parsed as markdown
  const source = text.replace(
    /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?=\r?\n|$)/,
    (m) => m.replace(/[^\n]/g, '')
  )

  const lines = new Set()

  for (const token of markdown.parse(source, {})) {
    if (token.type !== 'inline' || !token.map) continue

    let line = token.map[0]
    for (const child of token.children) {
      if (child.type === 'softbreak' || child.type === 'hardbreak') line++
      if (child.type === 'em_open') lines.add(line + 1)
    }
  }

  return [...lines].map((line) => ({ line, message: italicsMessage }))
}

const blockquoteQuoteMark = /["'“”‘’]/
const blockquoteQuotePairs = new Map([
  ['"', '"'],
  ["'", "'"],
  ['“', '”'],
  ['‘', '’']
])
const blockquoteClosingQuotes = new Map(
  [...blockquoteQuotePairs].map(([opening, closing]) => [closing, opening])
)

const blockquoteQuoteMessage =
  'Do not add quotation marks at the start or end of blockquote lines. The markdown renderer adds them automatically, ' +
  'so explicit quotation marks will appear twice.'

/**
 * Finds quotation marks at the start or end of blockquote lines.
 *
 * @param {string} text - full contents of a markdown file
 * @returns {{ line: number, endLine: number, message: string, suggestion: string }[]} wrapped blockquotes
 */
function checkBlockquoteQuotes(text) {
  const lines = text.split('\n')
  const mistakes = []
  let index = 0

  while (index < lines.length) {
    if (/^\s*>/.test(lines[index])) {
      const start = index
      const blockLines = []
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        blockLines.push(lines[index])
        index++
      }

      const blockContentLines = blockLines.map((line) => {
        const prefix = line.match(/^\s*>[ \t]*/)[0]
        return line.slice(prefix.length)
      })
      const firstContentIndex = blockContentLines.findIndex((line) =>
        line.trim()
      )
      const lastContentIndex = blockContentLines.findLastIndex((line) =>
        line.trim()
      )
      const lineOffsets = []
      let blockContent = ''
      for (const [lineIndex, content] of blockContentLines.entries()) {
        lineOffsets.push(blockContent.length)
        blockContent += `${content}\n`
        if (lineIndex === blockContentLines.length - 1) {
          blockContent = blockContent.slice(0, -1)
        }
      }

      const pairedQuotePositions = new Map()
      const pairQuotePositions = (first, second) => {
        pairedQuotePositions.set(first, second)
        pairedQuotePositions.set(second, first)
      }
      const straightQuoteOpenings = new Map()
      const curlyQuoteOpenings = []
      for (let position = 0; position < blockContent.length; position++) {
        const quote = blockContent[position]
        if (
          (quote === "'" || quote === '’') &&
          /[\p{L}\p{N}]/u.test(blockContent[position - 1] ?? '') &&
          /[\p{L}\p{N}]/u.test(blockContent[position + 1] ?? '')
        ) {
          continue
        }
        const closingQuote = blockquoteQuotePairs.get(quote)
        if (closingQuote === quote) {
          if (straightQuoteOpenings.has(quote)) {
            pairQuotePositions(straightQuoteOpenings.get(quote), position)
            straightQuoteOpenings.delete(quote)
          } else {
            straightQuoteOpenings.set(quote, position)
          }
        } else if (blockquoteQuotePairs.has(quote)) {
          curlyQuoteOpenings.push({ quote, position })
        } else if (blockquoteClosingQuotes.has(quote)) {
          const openingIndex = curlyQuoteOpenings.findLastIndex(
            ({ quote: openingQuote }) =>
              blockquoteQuotePairs.get(openingQuote) === quote
          )
          if (openingIndex !== -1) {
            const [{ position: openingPosition }] = curlyQuoteOpenings.splice(
              openingIndex,
              1
            )
            pairQuotePositions(openingPosition, position)
          }
        }
      }

      const leadingBoundaryPositions = new Set()
      const firstContent = blockContentLines[firstContentIndex] ?? ''
      let leadingIndex = firstContent.search(/\S/)
      while (
        leadingIndex < firstContent.length &&
        blockquoteQuoteMark.test(firstContent[leadingIndex])
      ) {
        leadingBoundaryPositions.add(
          lineOffsets[firstContentIndex] + leadingIndex
        )
        leadingIndex++
      }

      const trailingBoundaryPositions = new Set()
      const lastContent = blockContentLines[lastContentIndex] ?? ''
      let trailingIndex = lastContent.search(/\s*$/) - 1
      while (
        trailingIndex >= 0 &&
        blockquoteQuoteMark.test(lastContent[trailingIndex])
      ) {
        trailingBoundaryPositions.add(
          lineOffsets[lastContentIndex] + trailingIndex
        )
        trailingIndex--
      }

      const wrappingQuotePositions = new Set()
      for (const position of leadingBoundaryPositions) {
        const pairedPosition = pairedQuotePositions.get(position)
        if (trailingBoundaryPositions.has(pairedPosition)) {
          wrappingQuotePositions.add(position)
          wrappingQuotePositions.add(pairedPosition)
        }
      }

      // NOTEs use a left rule instead of the renderer's quote marks, so we skip them from the check.
      if (!/^\s*>\s*\[!NOTE\](?:\s|$)/.test(blockLines[0])) {
        const suggestionLines = blockLines.map((line, lineIndex) => {
          const prefix = line.match(/^\s*>[ \t]*/)[0]
          const content = line.slice(prefix.length)
          const leadingIndex = content.search(/\S/)
          if (leadingIndex === -1) return line

          const trailingIndex = content.search(/\s*$/) - 1
          const removeIndexes = new Set()
          let boundaryIndex = leadingIndex
          while (
            boundaryIndex <= trailingIndex &&
            blockquoteQuoteMark.test(content[boundaryIndex])
          ) {
            const position = lineOffsets[lineIndex] + boundaryIndex
            if (
              !pairedQuotePositions.has(position) ||
              wrappingQuotePositions.has(position)
            ) {
              removeIndexes.add(boundaryIndex)
            }
            boundaryIndex++
          }
          boundaryIndex = trailingIndex
          while (
            boundaryIndex >= leadingIndex &&
            blockquoteQuoteMark.test(content[boundaryIndex])
          ) {
            const position = lineOffsets[lineIndex] + boundaryIndex
            if (
              !pairedQuotePositions.has(position) ||
              wrappingQuotePositions.has(position)
            ) {
              removeIndexes.add(boundaryIndex)
            }
            boundaryIndex--
          }
          if (removeIndexes.size === 0) return line

          const cleanedContent = content
            .split('')
            .filter((_, charIndex) => !removeIndexes.has(charIndex))
            .join('')
          return line.slice(0, prefix.length) + cleanedContent
        })

        if (
          suggestionLines.some(
            (line, lineIndex) => line !== blockLines[lineIndex]
          )
        ) {
          mistakes.push({
            line: start + 1,
            endLine: index,
            message: blockquoteQuoteMessage,
            suggestion: suggestionLines.join('\n')
          })
        }
      }
    } else {
      index++
    }
  }

  return mistakes
}

const checks = [checkH1Heading, checkAbsoluteUrl]

/**
 * Runs all checks against a single line and returns any mistakes found.
 *
 * @param {string} line
 * @returns {{ message: string, suggestion?: string }[]}
 */
function checkLine(line) {
  return checks.flatMap((check) => {
    const result = check(line)
    return result ? [result] : []
  })
}

/**
 * Recursively finds all .md files under the given directory.
 *
 * @param {string} dir
 * @returns {string[]}
 */
function findMarkdownFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true })
  return entries.flatMap((entry) => {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) return findMarkdownFiles(fullPath)
    if (entry.isFile() && entry.name.endsWith('.md')) return [fullPath]
    return []
  })
}

/**
 * Runs all checks on a document, excluding fenced code blocks.
 *
 * @param {string} text
 * @returns {{ line: number, endLine?: number, message: string, suggestion?: string }[]}
 */
function checkDocument(text) {
  const source = excludeFencedCodeBlocks(text)
  const mistakes = []
  for (const [index, line] of source.split('\n').entries()) {
    for (const result of checkLine(line)) {
      mistakes.push({ line: index + 1, ...result })
    }
  }
  return [
    ...mistakes,
    ...checkItalics(source),
    ...checkBlockquoteQuotes(source)
  ]
}

/**
 * Scans all markdown files under app/ and returns mistakes.
 *
 * @returns {{ path: string, line: number, endLine?: number, message: string, suggestion?: string }[]}
 */
export function scanAllFiles() {
  const files = findMarkdownFiles('app')

  const mistakes = []

  for (const filePath of files) {
    for (const result of checkDocument(readFileSync(filePath, 'utf8'))) {
      mistakes.push({ path: filePath, ...result })
    }
  }

  return mistakes
}

/**
 * Returns mistakes found only in lines newly added in a pull request diff.
 * Used by the PR review script to post inline comments on changed lines only.
 *
 * @param {string} baseRef - git ref to diff against, e.g. 'origin/main'
 * @returns {{ path: string, line: number, endLine?: number, message: string, suggestion?: string }[]}
 */
export function getMistakes(baseRef) {
  // Reject unexpected characters to prevent shell command injection
  if (!/^[\w\/.\-]+$/.test(baseRef)) {
    throw new Error(`Invalid baseRef: ${baseRef}`)
  }
  const diff = execSync(`git diff ${baseRef}...HEAD`, { encoding: 'utf8' })
  const mistakes = []
  const addedLines = new Map()
  let currentFile = null
  let lineNumber = 0

  for (const rawLine of diff.split('\n')) {
    // e.g. "diff --git a/app/test.md b/app/test.md"
    const diffFileMatch = rawLine.match(/^diff --git a\/.+ b\/(.+)$/)
    if (diffFileMatch) {
      currentFile =
        diffFileMatch[1].startsWith('app/') && diffFileMatch[1].endsWith('.md')
          ? diffFileMatch[1]
          : null
      lineNumber = 0
      continue
    }

    if (!currentFile) continue

    // e.g. "@@ -3,5 +7,8 @@ layout: page"
    const hunkMatch = rawLine.match(/^@@ -\d+(?:,\d+)? \+(\d+)/)
    if (hunkMatch) {
      lineNumber = parseInt(hunkMatch[1]) - 1
      continue
    }

    // Skip the old/new file header lines
    if (rawLine.startsWith('---') || rawLine.startsWith('+++')) continue

    if (rawLine.startsWith('+')) {
      lineNumber++
      if (!addedLines.has(currentFile)) addedLines.set(currentFile, new Set())
      addedLines.get(currentFile).add(lineNumber)
    } else if (!rawLine.startsWith('-')) {
      // Context line -- still advances the new-file line number
      lineNumber++
    }
    // Deleted lines ('-') do not advance the new-file line number
  }

  // Parse each whole document to identify fences and multi-line mistakes, then
  // keep only results that intersect lines added in the diff.
  for (const [path, added] of addedLines) {
    if (!path.startsWith('app/') || !existsSync(path)) continue
    for (const result of checkDocument(readFileSync(path, 'utf8'))) {
      const addedLine = [...added].find(
        (line) => line >= result.line && line <= (result.endLine ?? result.line)
      )
      if (addedLine) {
        mistakes.push({ path, ...result })
      }
    }
  }

  return mistakes
}

// Run locally when invoked directly ----------------------------------------

const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const mistakes = scanAllFiles()

  if (mistakes.length === 0) {
    console.log('No markdown issues found.')
    process.exit(0)
  }

  for (const { path, line, message } of mistakes) {
    console.warn(`${path}:${line}: ${message}`)
  }

  process.exit(1)
}
