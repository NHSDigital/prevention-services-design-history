---
name: new-post
description: Scaffold, draft, or update a design history post in this repository. Creates a git branch, post folder, and index.md from a title or pasted draft (including Slack canvas pastes), or replaces/reviews the content of an existing draft, checks the post date, checks image references, and validates markdown and the Eleventy build.
---

# Scaffold or update a design history post

Use this skill when a user asks to create, scaffold, or draft a new design history post in this repository, or to update, replace the content of, or review an existing post (for example ahead of or during a PR).

If the post already exists, follow [Updating an existing post](#updating-an-existing-post) instead of steps 1–3, then continue from step 4.

## 1. Gather inputs and infer defaults

You need at least a post title (or a pasted draft that contains one). Optional inputs: service folder, author, date (`YYYY-MM-DD`), slug, and draft content.

When optional fields are omitted, infer them before asking:

- **Date**: today’s date in `YYYY-MM-DD` format.
- **Slug**: kebab-case version of the title, stripped of any leading `Design history:` prefix and punctuation (keep it concise).
- **Author**: read `git config user.name`. Ask if unset.
- **Service**: inspect recent commits by that author touching `app/<service>/` (excluding `_components`, `_data`, `_layouts`, `guide`, `images`, `pdfs`, `posts`, `styles`). If one service clearly dominates, use it and mention the assumption in your recap. If none or ambiguous, ask which service folder under `app/` to use.

Verify `app/<service>/` exists. If the service is new, point the user to `app/guide/how-to-add-a-new-service.md` instead of creating a post folder.

## 2. Check and create a git branch

Check `git status` and the current branch:

- **On `main`**: if the working tree is clean, check whether `main` is up to date with `origin/main` (fetch/pull if needed) and create a new branch named `<slug>` off `main` (`git checkout -b <slug>`).
- **On a feature branch**: ask whether to add the post to the current branch or create a new `<slug>` branch off `main`.

Never commit or push directly to `main`.

## 3. Create the post folder and `index.md`

Create `app/<service>/<YYYY>/<MM>/<slug>/index.md` (creating any missing year, month, or post folders). Use a two-digit month (`01`–`12`).

Inspect 3–5 recent posts under `app/<service>/` to match their frontmatter and tag conventions.

### Frontmatter

Include:

```yaml
---
title: Sentence case title
description: One-sentence summary for index pages and social sharing
date: YYYY-MM-DD
author: Author Name
opengraphImage:
  src: /<service>/<YYYY>/<MM>/<slug>/<lead-image.png>
  alt: Alt text for the lead image
tags:
  - relevant tag
---
```

- Use sentence case for `title` and `description`.
- Pick `tags` consistent with existing posts in `app/<service>/` (for example `beta`, `prototype`, service/topic tags). Tags should be lowercase, except when referencing an acronym like `Td/IPV vaccine`. They should use spaces where it’s a multiple word phrase. Default to plural for countable nouns (for example `appointments`, `clinics`, `annotations`) unless singular or an uncountable phrase makes more sense (for example `breast screening`, `image reading`, `prototype`).
- When images are referenced in the draft, pick a sensible lead screenshot for `opengraphImage` and reuse or adapt its alt text.
- For a title-only stub with no images yet, keep `opengraphImage` in the frontmatter with placeholder values (such as `/<service>/<YYYY>/<MM>/<slug>/image-name.png` and `Alt text for the lead image`) so the author remembers to populate it, and note it in your recap.

### Body: title-only stub

Write a short placeholder intro paragraph and 2–3 `##` section headings ready to fill in.

### Body: pasted draft (including Slack canvas pastes)

Preserve the author’s voice and wording. Fix copy-paste artefacts and repo markdown rules:

- **Title prefix**: strip any leading `Design history: ` from the title and place it in frontmatter `title`.
- **Headings and paragraphs**: Slack canvases often strip `##` headings and collapse line breaks when copied. Reconstruct paragraph breaks and heading levels (`##` for main sections, `###` for subsections). Never add a `#` H1 heading in the body — Eleventy renders the H1 from `title` — and do not add a heading before the introductory paragraph.
- **Image captions and alt text**: replace curly quotes around markdown image title/caption attributes (for example `![alt](file.png “caption”)`) with straight quotes (`'caption'` or `"caption"`) so `markdown-it` parses the caption. Keep smart quotes (`“ ”`, `‘ ’`) in body prose. Alt text should describe the key information or layout shown rather than generic placeholders like “Screenshot of homepage”; if a draft is unfinished and alt text is missing or placeholder, leave it clearly marked and flag it in your recap rather than inventing details without seeing the image.
- **Internal links**: convert any absolute links to `https://design-history.prevention-services.nhs.uk/...` into relative paths starting with `/`, and check that referenced post paths exist under `app/`.
- **Repo markdown conventions** (see `app/guide/using-markdown.md` and `.github/scripts/check-markdown.mjs`):
  - No `#` H1 headings.
  - No absolute URLs to the design history domain.
  - No italics (`*text*` or `_text_`) — against the NHS content style guide.
  - No explicit quotation marks around `>` blockquotes (the renderer adds them automatically). Attribute quotes with `> -- Author` inside the blockquote.
  - Use `> [!NOTE]` and `> [!IMPORTANT]` (with an optional title on the same line) for notes and warning callouts, and `[^1]` / `[^1]: ...` for footnotes.
- **Formatting**: use UK English spelling, sentence case for headings, and no hard line wraps in prose (one line per paragraph or bullet).
- If you spot minor typos or rough phrasing in a pasted draft, leave the author’s wording intact and list suggested fixes in your recap rather than rewriting silently.

## Updating an existing post

Work out whether the post is already published by checking whether its `index.md` exists on `origin/main` (`git fetch` first, then `git cat-file -e origin/main:<path>`).

- **Already on `main`**: treat changes as updates to a published post. Leave the date, slug, folder, and other frontmatter alone unless the user asks otherwise. Still create or use a feature branch (see step 2).
- **Not yet merged** (a draft on a branch or in an open PR): check the frontmatter `date`.
  - If it is in the past, it is very unlikely to be wanted — the post would appear backdated when merged. Offer to update it to today’s date (or a date the user gives).
  - A future date is fine (for example when the author plans to publish after approvals) — leave it.
  - Do this whenever you replace a draft’s content, and whenever you review a draft ahead of or during a PR.

When applying a pasted replacement draft, follow the pasted draft guidance in step 3 for the body, and keep the existing frontmatter except where the new draft or the user changes it.

If a date change moves the post into a different month or year, move the folder to the matching `app/<service>/<YYYY>/<MM>/<slug>/` path with `git mv` (images included), and update `opengraphImage.src` and any internal links that point at the old path. Mention the move in your recap.

## 4. Check referenced images

Extract all local image filenames referenced in `index.md` (both markdown images and `opengraphImage.src`).

- **Missing files**: check which files exist in `app/<service>/<YYYY>/<MM>/<slug>/` and list any missing filenames in your recap so the author knows what to copy into the folder (reminding them to compress images before committing if they haven’t already).
- **Resolution, file size, and format** (for any images already in the folder): inspect dimensions, file size, and format. Warn if any image looks unoptimised, oversized, or in an unsuitable web format (for example TIFF, BMP, or HEIC instead of PNG, JPEG, GIF, SVG, or WebP). As a rough guide, flag images wider than ~2000px (suggesting downsizing to around 1200px wide) or over ~500 KB, suggest running them through an optimiser such as TinyPNG, and offer to resize or compress them locally if suitable tools are available. Be pragmatic about context — a tall full-page screenshot or an animated GIF may reasonably be larger than 500 KB.

## 5. Validate

Run these checks before finishing:

1. `npm run check:markdown` — confirm no markdown rule violations.
2. `npx prettier --write app/<service>/<YYYY>/<MM>/<slug>/index.md` (or `--check`) — keep formatting aligned with `.prettierrc.json`.
3. `npm run build` — confirm Eleventy builds cleanly.

## 6. Recap

Finish with a brief bulleted recap covering:

- Branch name and created or updated file path
- For existing posts: whether it was already on `main`, and any date change offered or made (and folder moves)
- Local preview URL as a clickable Markdown link (for example, [http://localhost:8080/service/YYYY/MM/slug/](http://localhost:8080/service/YYYY/MM/slug/), not wrapped in backticks), noting `npm start` if the dev server is not already running
- Inferred defaults and assumptions (service, author, tags, `opengraphImage`, reconstructed headings)
- Missing image filenames to copy into the post folder, plus any warnings about existing image size, resolution, or format
- Any minor typos or wording suggestions spotted in a pasted draft
- Validation results (`check:markdown`, `prettier`, `build`)
