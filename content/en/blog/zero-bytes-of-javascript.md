---
title: "Zero Bytes of JavaScript"
lang: en
slug: zero-bytes-of-javascript
entry: 17
date: 2026-12-27
summary: "The rebuilt koztechie.fyi kept the zero-executable-JS contract: 28 JSON-LD blocks, JS-free navigation and tables, readable structure without CSS."
og_image: "/img/zero-bytes-1200x630.png"
og_image_alt: "ZERO BYTES OF JAVASCRIPT.: a large 0 on a dark background, a diagonal red line, and the line HTML. CSS. THAT'S ENOUGH."
translation_status: complete
tags: ["javascript", "indie web", "transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

*27 December 2026 — koztechie.*

Gate VII is closed. The built site contains **28 `<script>` tags**, and every one of them is `type="application/ld+json"` — structured data, not executable code. Executable client-side JavaScript: **0 bytes**.

Let me be precise about what this achievement is, because the distinction matters: zero JavaScript was already a principle of the previous version of this site. The transformation did not "finally remove scripts." Its result is that **the new architecture preserved that contract** while nearly every design decision, template and component changed.

## What had to work without JS

I listed everything that normally tempts a developer to add a script and found a native mechanism for each case.

| Task | Mechanism without JS |
|---|---|
| Skip to content | `.skip-link` with `:focus`, first element in `body`, target `<main id="main" tabindex="-1">` |
| Current section | `aria-current="page"` in header and footer, styled via CSS |
| Language switch | plain `<a>` with `hreflang`/`lang`; current language is a `<span aria-current="true">` |
| Mobile navigation | horizontal scroll on `.site-nav` (`overflow-x: auto`), standard Tab order |
| Wide tables and code | `.table-scroll` and `<pre tabindex="0" role="region" aria-label="…">` with localized labels |
| Light and dark modes | one light document plus local `[data-world="night"]` zones, no switch |
| Pagination, RSS, search | links and native browser behavior; no client-side computation |
| Printing | separate `print.css`: hides navigation and pagination, keeps author, date, content, links and license |

None of these requires `addEventListener`, state in `localStorage`, or hydration. A page is ready to read the moment it arrives.

## What the build actually produces

The pipeline is seven sequential steps with no competing parallel mechanisms:

```text
validate-strings; sync-palette-ratios; eleventy
; typography --fix; optimize-og; bundle-styles; postbuild
```

Eleventy processes Markdown and Nunjucks, checks collections and localization, and localizes scroll-region labels; then PNGs are quantized to PNG8, CSS gets fingerprints, and `postbuild` removes `.gitkeep` and writes `version.json`. Two consecutive builds produce identical output — the pipeline is idempotent.

No dependencies were added: `package.json` still has only `@11ty/eleventy 3.1.8`, the same version present at the start of Phase VII. Every new check is a plain Node script with no external packages.

## Verification, not a slogan

Facts from the Gate VII protocol (`docs/baseline/gate-7.md`):

- `npm run build` and `npm run qa:all` — 0 errors;
- **28 `<script>` tags**, all `application/ld+json`; 0 executable JS, 0 `on*`-handlers, 0 external scripts;
- without CSS across five archetypes: **5/5** pages have `<h1>`, `<main>`, 3–4 `<nav>` landmarks, full text and links;
- `a11y-matrix` (stage 095): **448/448** combinations, `degradation-audit` **15/15**;
- no new npm package.

This does not mean the site cannot break in the future: the `qa:all` contracts check structure and semantics, not every browser's behavior. But on this revision, "zero bytes of JavaScript" is backed by a count of tags in the built `dist`, not by a slogan.

**HTML. CSS. THAT'S ENOUGH.**

*This text was prepared with the involvement of AI. Facts and numbers were checked against the build and the Gate VII protocol. I remain responsible for this position.*
