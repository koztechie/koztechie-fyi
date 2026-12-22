---
title: "Colophon"
lang: en
layout: page.njk
updated: 2026-12-22
summary: "How koztechie.fyi is built: typography, technology, color palette, accessibility, performance budgets, hardware, and licensing."
og_title: "Colophon — koztechie"
og_description: "The technical details behind koztechie.fyi: system fonts, Eleventy, CSS, color contrast, performance budgets, hardware, and licensing."
translation_status: complete
draft: false
---

## Typography

The site uses system font stacks. No font files are downloaded.

- **Text (`--font-text`)** — `system-ui`, `-apple-system`, `Segoe UI`, sans-serif.
- **Interface (`--font-ui`)** — `system-ui`, `-apple-system`, `Segoe UI`, sans-serif.
- **Code and technical labels (`--font-mono`)** — `ui-monospace`, `Cascadia Code`, `Consolas`, monospace.

The browser uses whichever fonts are already available on the system. No external font service, font CDN, or additional network request is involved.

## Technology

- **Eleventy 3.1.8** — static site generator.
- **Node.js 22.22.2** — pinned build runtime (`.nvmrc`).
- **CSS** — hand-written styles, without frameworks or preprocessors.
- **JavaScript** — no client-side JavaScript in the published site.
- **Git** — version control and change history.
- **AI assistants** — used in the preparation of this site. Their involvement is not hidden: `AGENTS.md` is public, and relevant publications carry AI disclosures. The author retains responsibility for reviewing, editing, approving, and publishing the work, as well as for the decisions behind it.

The result is deliberately boring in the places where boring is useful: no frontend framework, no runtime dependencies in the browser, and no third-party services required to render a page.

## Color palette and contrast

The palette is built around an almost-white background (`--paper`) and near-black text (`--ink`). The daytime accent (`--accent`) is a dark raspberry sampled from the portrait. Links and focus indicators use semantic aliases of that accent.

Dark surfaces use a separate set of text, background, and accent tokens. The hue remains consistent; the accent becomes lighter to preserve contrast.

`src/styles/themes.css` is the single source of truth for the color tokens. The build synchronizes the theme metadata, web manifest, and favicon, and generates the contrast table below.

The palette check verifies:

- Body text against its background at **AAA — at least 7:1**.
- Interface text at **AA — at least 4.5:1**.
- Non-text boundaries and focus indicators at **at least 3:1**.
- Color usage across source files and the active production stylesheets.

The build also checks that the contrast table in both language versions matches the current tokens. A stale table is a build error, not a documentation problem to fix someday.

<!-- PALETTE-RATIOS:START -->

| Foreground | Background | Contrast |
|---|---|---|
| `--ink` | `--paper` | 14.43:1 |
| `--ink-dim` | `--paper` | 8.04:1 |
| `--accent` | `--paper` | 7.23:1 |
| `--rule-strong` | `--paper` | 4.34:1 |
| `--text-night` | `--night` | 14.92:1 |
| `--text-dim` | `--night` | 8.33:1 |
| `--accent-night` | `--night` | 8.15:1 |
| `--rule-strong (night)` | `--night` | 4.16:1 |
| `--paper` | `--accent` | 7.23:1 |

<!-- PALETTE-RATIOS:END -->

These are measured color-pair ratios, not a blanket claim of WCAG compliance. Contrast is one requirement among several, and a passing palette check does not establish that every page or interaction is accessible.

## Why these colors

Near-white and near-black provide a quiet, readable ground for writing and records. The raspberry accent comes from the portrait. It marks links, focus, and other important signals instead of covering the interface in decorative color.

Dark surfaces use a lighter version of the same accent direction. The entire site does not follow the operating system's color preference: dark mode is scoped to designated project areas, including NICHLYST and the Cemetery. Their images and logos are not recolored.

## RSS feeds

The Ukrainian and English RSS feeds include full-text entries from the Blog, Practice, Poetry, and Cemetery sections.

Drafts and translation stubs are excluded. Published entries are not reduced to excerpts just to send readers back to the site.

## Performance budgets

The site has explicit size limits. They are checked against the generated files in `dist/`, not estimated from source code.

The main page budget is **50 KiB after Brotli compression at quality 11**. For each HTML page, the check adds:

- The compressed HTML file.
- The compressed active CSS bundle or bundles.
- The compressed JavaScript files, if any.

Images and other media are excluded from this particular calculation. They have separate limits.

Other enforced budgets include:

- **Client-side JavaScript:** 0 bytes.
- **Active CSS:** no more than 15 KiB after Brotli compression.
- **Individual images:** no more than 80 KiB.
- **Favicon and related application icons:** no more than 10 KiB combined.
- **CSS and favicon combined:** no more than 25 KiB.
- **Site output:** no more than 2 MiB, excluding images and `feed.xml`.

The RSS feed has a separate 500 KiB threshold. Exceeding it produces a warning rather than a build failure: an archive is expected to grow.

These are reproducible build-time measurements, not exact byte counts for individual network requests. Actual transfer sizes depend on the server, caching, and content encoding.

## Hardware and operating system

- **CPU:** AMD A4-4020 APU.
- **Memory:** 8 GB RAM.
- **Operating system:** Ubuntu 26.04.1 LTS.

The site is developed and built on this machine. Hardware limitations are not an abstract design constraint here. They are part of the environment in which the work has to remain usable.

## Source code and licensing

The site source code is public:

- <a href="https://github.com/koztechie/koztechie-fyi" rel="me">Repository: koztechie/koztechie-fyi</a>
- <a href="https://github.com/koztechie" rel="me">GitHub profile: koztechie</a>

The code is distributed under the **ISC License** (`LICENSE`).

Texts, poetry, photographs, and other original materials are protected by copyright. All rights reserved (`COPYRIGHT`). Making the source code public does not place every work published on the site in the public domain.

---

Quality control: Ukrop makes sure I don't write too much.
