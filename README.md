# 🌱 Bluesky.Garden

An open directory of Bluesky applications, tools, and resources.

If you like the repository, consider starring it ⭐

## Submit your tool

To submit your tool, please open a pull request with your changes to `src/tools.json`:

```json
{
  "name": "My Tool",
  "url": "https://example.com",
  "description": "One sentence about what it does for Bluesky users.",
  "categories": ["Analytics"],
  "faq": [
    { "question": "What is My Tool?", "answer": "My Tool is…" },
    { "question": "Is My Tool free?", "answer": "Yes, …" }
  ]
}
```

- `categories` must match a `name` in `src/categories.json`: Analytics, Scheduling, Feeds, Moderation, Handles, Followers, Profile Fun, Developer, Discovery, Cleanup, Extensions, Starter Packs, Marketing. ("Tools" lists every tool automatically; "Archived" lists tools with `"archived": true`.)
- `archived` (optional) marks a discontinued tool: it's hidden from listings, its page loses the outbound link, and it appears on `/categories/archived`.
- `faq` (optional, 3–5 items) is shown on the tool page and as FAQ structured data. Keep answers factual, 1–3 sentences, plain text.
- `slug` (optional) overrides the URL slug, which is otherwise derived from the name (e.g. `"slug": "screenshotone"`).
- `seoTitle` (optional) overrides the page `<title>`. By default it's built from the name and description.
- Alternatives on each tool page, and the `/alternatives/<tool>` comparison pages, are generated automatically from shared categories.

## Write a guide

Guides live in `src/content/guides/<slug>.md` and are published at `/guides/<slug>`:

```md
---
title: "Keyword-first title (max ~60 chars)"
description: "Meta description, 140–160 chars."
publishedAt: 2026-11-30
updatedAt: 2026-12-15 # optional
relatedTools: ["label-scanner"] # tool slugs, shown under the guide and linked from tool pages
---

Body with `##`/`###` headings only (the title is the H1). End with a `## FAQ` section of
`### Question?` headings; it's turned into FAQ structured data automatically.
```

Link a guide from a category page by adding its slug to `relatedGuides` in `src/categories.json`.

## Japanese version (i18n)

The site uses Astro i18n with English at `/` and Japanese at `/ja/...`. Pages are thin route files in
`src/pages` and `src/pages/ja` that render shared views from `src/views` with a `locale` prop.

- UI strings: `src/i18n/ui.ts`
- Tool descriptions and FAQs: `src/i18n/ja/tools.json` (keyed by tool slug, falls back to English)
- Category texts: `src/i18n/ja/categories.json`
- Guides: `src/content/guides/ja/<slug>.md` (a guide without a translation only exists in English)

## Bluesky statistics

`/bluesky-statistics` is built from `src/data/bluesky-stats.json`. To refresh the numbers, run:

```bash
npm run update-stats
```

## SEO notes

- Social preview images live in `public/og/<page path>.png` and are committed. Regenerate them locally after changing titles, tools, categories or guides with `npm run generate-og-images` (only changed images are re-rendered; `-- --force` redoes all). Tool pages use their screenshot instead.
- Canonical URLs have no trailing slash (`trailingSlash: "never"`, `build.format: "file"`); the host redirects `/path/` → `/path`.
- `src/pages/404.astro` builds `404.html`, so unknown URLs return a real 404.
- Every page sets its own title, description, canonical, Open Graph/Twitter tags and JSON-LD via `src/layouts/Layout.astro`.

## Development

### Generate favicons, sort by name and deduplicate tools

```bash
npm run process-tools
```

### Generate screenshots for tools

Tool screenshots are captured with [ScreenshotOne](https://screenshotone.com) (made by the maintainer). Comparing options? See [screenshotapis.com](https://screenshotapis.com/).

To generate screenshots for all tools, run the following command:

```bash
SCREENSHOTONE_ACCESS_KEY=<access-key> SCREENSHOTONE_SECRET_KEY=<secret-key> npm run generate-screenshots
```

## License

Bluesky.Garden is [licensed under the AGPL License](LICENSE):

1. Do not compete with Bluesky.Garden by creating a similar project and reproducing the code from Bluesky.Garden in any form.
2. If you do create a derivative work, share it with the world and license it under the AGPL License.
