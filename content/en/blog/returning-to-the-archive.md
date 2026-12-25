---
title: "Returning to the Archive: What's Actually Ready"
lang: en
slug: returning-to-the-archive
entry: 14
date: 2026-12-25
updated: 2026-12-25
summary: "Gate 032 is complete. NICHLYST now has one backlog, one baseline and a documented list of what is still missing. No release dates or promises."
og_image: "/img/returning-to-the-archive-en.png"
og_image_alt: "The archivist's desk in NICHLYST: three nested folders and a sheet marked NICHLYST / ARCHIVE, with the title Returning to the Archive and a WORK IN PROGRESS stamp. Conceptual illustration, not a game screenshot."
translation_status: complete
tags: ["nichlyst"]
draft: false
layout: post.njk
---

![The archivist's desk in NICHLYST: three nested folders and a sheet marked NICHLYST / ARCHIVE, with the title Returning to the Archive and a WORK IN PROGRESS stamp. Conceptual illustration, not a game screenshot.](/img/returning-to-the-archive-en.png)

## Why I'm returning to the project

For a long time, NICHLYST was managed through scattered lists. Some checks were outdated. Some blocked tasks had no documented alternative. It was difficult to tell what was actually done and what still needed attention.

Gate 032 addressed this. All 31 previous entries were reviewed: 30 completed, one explicitly blocked with a documented fallback. One current backlog and one baseline were approved (`docs/roadmap/BACKLOG.md`).

The important change is not the amount of work. It's the rule for deciding when to stop.

Previously, work could continue until something felt perfect. That is not a release criterion. The current rule is two independent passes, zero P0 problems and a demonstrated causal explanation (evidence 031).

Polish and new ideas go into the backlog with explicit acceptance criteria. They no longer get to hold the release hostage.

## What is actually ready

**Content.** 40 canonical days, 116 choices, 14 resources, 6 moral axes, 199 flags and 33 endings (24 hidden, 9 visible). The source-to-bundle cross-check is 6/6 (evidence 013). Endings and epilogues are counted separately.

**Engineering.** `npm test` — 107/107. `npm run verify` — 7/7. A signed Android release with a verified fingerprint. Two AES-256 encrypted copies of the signing key, with a control signature verified independently (evidence 005, 006, 009, 019).

**Public presence.** The canonical landing page at `koztechie.fyi/nichlyst/` is live. The waiting page from Stage 029 has been built and is going through publication. The C02 content inventory and the rights register (013, 015, C02) are ready but have not been published. Both still require approval.

**Process.** One backlog, ADR-001 through ADR-012, a Definition of Done with 44 verifiable items, a WIP limit of one heavy task and one light task, and a working schedule of 8–12 hours per week (evidence 020–023, 032).

## What is still missing

**Google Play.** Production Access has not been granted. The status of the 26.09 appeal is unknown (evidence 011). This does not block the independent web/APK/itch route, but it also means I cannot promise a Google Play release.

**Human testing.** I have not found five independent readers of dark interactive fiction. Stage 028 remains blocked: 0/5. Device QA against the current `HEAD` has also not been completed (PR-05).

**Release model.** Pricing and access remain unchanged until ADR-064. The full game is not being distributed for $0, and existing payment mechanisms are not being dismantled.

**Public download.** There is no public demo or full game build available for download yet. At present, itch.io is a storefront without a download function (evidence 012).

## What happens next

The next work is already defined.

First, close the remaining P0 items in the backlog with the owner's approval:

- Working-tree synchronisation.
- An off-disk copy of the signing key.
- A 2FA check.

Then find five independent testers and complete two independent passes with zero P0 problems.

The release happens when these conditions are met and documented. Not when a date on the calendar says it should happen.

**Game page:** https://koztechie.fyi/nichlyst/
