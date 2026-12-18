import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import { checkDocument, getMistakes, scanAllFiles } from './check-markdown.mjs'

test('checks real headings but not code examples', () => {
  const text = [
    '---',
    'title: Example',
    '---',
    '',
    '```toml',
    '# A TOML comment',
    'url = "https://design-history.prevention-services.nhs.uk/example/"',
    '> "Not a blockquote"',
    '```',
    '',
    '    # An indented code comment',
    '    https://design-history.prevention-services.nhs.uk/example/',
    '    > "Not a blockquote"',
    '',
    '~~~sh',
    '# A shell comment',
    '~~~',
    '',
    '# Actual heading',
    '',
    'Another heading',
    '===============',
    '',
    'See https://design-history.prevention-services.nhs.uk/example/'
  ].join('\n')

  const mistakes = checkDocument(text)
  assert.deepEqual(
    mistakes.map(({ line, endLine }) => ({ line, endLine })),
    [
      { line: 19, endLine: undefined },
      { line: 21, endLine: 22 },
      { line: 24, endLine: undefined }
    ]
  )
})

test('full and PR scans use the whole document for changed lines', () => {
  const directory = mkdtempSync(join(tmpdir(), 'markdown-check-'))
  const originalDirectory = process.cwd()
  const git = (...args) =>
    execFileSync('git', args, { cwd: directory, stdio: 'pipe' })

  try {
    mkdirSync(join(directory, 'app'))
    git('init', '-q')
    git('config', 'user.name', 'Test')
    git('config', 'user.email', 'test@example.invalid')
    const file = join(directory, 'app', 'example.md')
    writeFileSync(file, '```toml\nold = true\n```\n\nExisting text\n')
    git('add', 'app/example.md')
    git('commit', '-qm', 'Base')
    git('branch', 'base')
    writeFileSync(
      file,
      '```toml\nold = true\n# A new comment\n```\n\nExisting text\n=============\n\n# New heading\n'
    )
    git('add', 'app/example.md')
    git('commit', '-qm', 'Changes')
    process.chdir(directory)

    for (const mistakes of [scanAllFiles(), getMistakes('base')]) {
      assert.deepEqual(
        mistakes.map(({ line, endLine }) => ({ line, endLine })),
        [
          { line: 6, endLine: 7 },
          { line: 9, endLine: undefined }
        ]
      )
    }
  } finally {
    process.chdir(originalDirectory)
    rmSync(directory, { recursive: true, force: true })
  }
})
