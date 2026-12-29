---
title: "Zero Bytes of JavaScript"
lang: en
slug: zero-bytes-of-javascript
entry: 17
date: 2026-12-27
summary: "The rebuilt koztechie.fyi kept zero executable JavaScript: 28 JSON-LD blocks, JS-free navigation and tables, structure works without CSS."
og_image: "/img/zero-bytes-1200x630.png"
og_image_alt: "ZERO BYTES OF JAVASCRIPT.: a large 0 on a dark background, a diagonal red line, and the line HTML. CSS. THAT'S ENOUGH."
translation_status: complete
tags: ["javascript", "indie web", "transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

*27 December 2026 — koztechie.*

Gate VII has been passed. The built site contains **28 `<script>` tags**, but every one of them has type `application/ld+json`. That means structured data, not executable JavaScript.

Executable client-side JavaScript — **0 bytes**.

One point needs clarifying right away: zero JavaScript was already a principle of this site before the transformation. I cannot call it a new achievement or claim that scripts were removed for the first time now. The result is different: **the new architecture preserved that principle**, even though the design, templates and components changed almost completely.

What mattered to me was not just keeping the number 0, but checking that the site still works properly without client-side scripts.

## What has to work without JavaScript

I listed the functions for which JavaScript is normally added, then checked whether native HTML and CSS are enough.

| Task | Implementation without JavaScript |
|---|---|
| Skip to main content | `.skip-link` with `:focus` at the start of `body`, target `<main id="main" tabindex="-1">`. |
| Marking the current section | `aria-current="page"` in header and footer, styled through CSS. |
| Switching languages | Plain `<a>` with `hreflang` and `lang`; the current language is marked with `<span aria-current="true">`. |
| Mobile navigation | Horizontal scrolling on `.site-nav` via `overflow-x: auto`, standard Tab order. |
| Wide tables and code blocks | `.table-scroll` and `<pre tabindex="0" role="region" aria-label="…">` with localized labels. |
| Light and dark modes | One light document plus local `[data-world="night"]` zones. No theme switch. |
| Pagination, RSS and search | Plain links and native browser forms. No client-side computation. |
| Printing | A separate `print.css` that hides navigation and pagination while keeping the author, date, text, links and license. |

All of this works without `addEventListener`, state in `localStorage`, or hydration. The browser receives a finished page that can be read as soon as it loads.

I see no reason to add JavaScript just to reimplement what the browser can already do on its own.

## How the build works

The pipeline consists of seven sequential steps. There are no parallel mechanisms doing the same job in different ways.

```text
validate-strings
sync-palette-ratios
eleventy
typography --fix
optimize-og
bundle-styles
postbuild
```

Eleventy processes Markdown and Nunjucks, checks collections and localization, and localizes scroll-region labels.

After that, images are quantized to PNG8, CSS gets fingerprints, and `postbuild` removes `.gitkeep` and generates `version.json`.

I also checked reproducibility separately: two consecutive builds produce identical output. The pipeline is idempotent.

No new dependency was added. `package.json` still has `@11ty/eleventy` version `3.1.8` — the same version present at the start of Phase VII.

All the new checks are written in plain Node.js. No extra npm packages were needed for them.

## Verified, not merely claimed

Results from the Gate VII protocol (`docs/baseline/gate-7.md`):

- `npm run build` — 0 errors.
- `npm run qa:all` — 0 errors.
- The built site contains **28 `<script>` tags**, all `application/ld+json`.
- Executable JavaScript — **0 bytes**.
- `on*` event handlers — 0.
- External executable JavaScript — 0.
- Without CSS, five page archetypes were checked: **5/5** keep `<h1>`, `<main>`, 3–4 `<nav>` landmarks, full text and links.
- `a11y-matrix` — **448/448** combinations.
- `degradation-audit` — **15/15** checks.
- New npm packages — 0.

I want to draw separate attention to the check without CSS. It shows that the page structure does not depend on styling. Even without styles, headings, main content, navigation and links remain.

## What these results do not prove

I am not turning zero JavaScript into a universal guarantee of site quality.

The `qa:all` checks control specific contracts, structure and semantics. They do not prove that the site cannot break in some browser or under a particular usage scenario.

Likewise, a successful automated accessibility scan does not replace a full manual audit with assistive technologies.

On this revision, the claim of zero executable JavaScript is backed by a count of tags in the built `dist`, not by a line in a README.

This is a concrete result of a concrete build. Not a promise that errors will never occur again.

**HTML. CSS. THAT'S ENOUGH.**

*This text was prepared with the involvement of AI. Facts and numbers were checked against the build and the Gate VII protocol. I remain responsible for this position.*
