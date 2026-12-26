---
title: "Disobedience by Design: No SaaS Costume"
lang: en
slug: disobedience-by-design
entry: 16
date: 2026-12-26
summary: "Design system R4: open index with stable entry numbers, eight semantic color roles, system fonts, zero JS and no decorative punk."
og_image: "/img/disobedience-by-design-05a.png"
og_image_alt: "DISOBEDIENCE BY DESIGN.: a light canvas with a coordinate grid, a large headline, one geometric block rotated −12° and a minimal accent bar; no fake terminal or banner graphics."
translation_status: complete
tags: ["design", "indie web", "transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

*26 December 2026 — koztechie.*

I rebuilt my own website and wrote down the result as design system R4. Gate VI is closed; the verification record contains numbers, not intentions. This piece is about why the system looks the way it does, and what I had to throw away.

**DISOBEDIENCE BY DESIGN.**

Disobedience here is not a costume. It is an attitude toward constraints: I do not pick a ready-made template and do not compete with other sites for attention. I choose what will not be on the page, even when it is convenient, fashionable, or easy to add.

## What is missing, and why

The easiest way to make a site look rebellious is a black background, green monospace, a blinking cursor, and a fake terminal. I explicitly banned that in the documentation and put a gate behind it: meaningless glitch, pseudo-terminals, artificial noise via `feTurbulence`, anarchic symbols for their own sake, chaotic typography (§4, stage 082).

The reason is simple. Simulating a console on a site of essays is a lie. I have real code, and it sits in a public repository; why decorate the page with an imitation? Gradients, shadows, and rounded corners that signal "modern product" do not help anyone read a paragraph. The current CSS has **0 `box-shadow`, 0 `border-radius`** and **26 linear separators**. Blocks are separated by space and a line, not by cards.

I did not try to look like a startup: no calls to action, no prices, no promises, no vanity metrics in the header, no hero with a button. This is an open archive node. The reader picks the route.

## What turned out to be strong

The one thing I did not reinvent was the open index with serial `entry` numbers. Every piece of material belongs to a single global sequence; a number does not change after editing, translation, or moving a file.

That became the compositional signature of R4 (§6.2, stage 083): an immutable `entry`, a shared numbering margin `--serial-rail`, a shared gap `--serial-gap`, and a shared scale `--serial-mark`. The number aligns to a margin instead of floating at the centre. It works as a scanning anchor and a stable address: I can refer to "entry 16" in a conversation or a registry, and that address will still hold.

That is recognizability without a costume: not a logo on every pixel, but a repeatable navigation instrument.

## Color: from taste to roles

The earlier R4 palette looked good on paper: INK `#101010`, BONE `#F0EEE8`, REVOLT `#E64158`, ASH `#777777`. Pair checks broke it: REVOLT gave only **3.44:1** on BONE, ASH gave **4.25:1** on INK and **3.86:1** on BONE. Below AA for ordinary text. I did not massage the conclusion: the palette stayed provisional and never reached the implementation.

Instead of four attractive colors there are **eight semantic roles** in `themes.css`: background, primary text, secondary text, accent, borders, links, error, success. Components know no hex values — a gate rejects a direct hex outside the theme file (stage 084).

The next day I found another hole: small accent text exists (links, footnotes, utility labels), while the gate checked accent only at AA 4.5:1. I moved every accent text pair to **AAA body (≥7:1)**. The current accent holds 7.23:1 on the day background and 8.15:1 in the night zone; decorative `--rule-soft` is now allowed only in borders, never as text color (stage 085).

## Fonts and line width

No third-party fonts are loaded — neither Google Fonts nor self-hosted font files. Four stacks (`--font-display`, `--font-text`, `--font-ui`, `--font-mono`) use system faces with Cyrillic coverage on Linux, Windows, macOS, and Android (stage 087).

There was a non-obvious failure here. I put `ui-serif` and `ui-monospace` first, as modern guides recommend. On this Linux machine `fc-match` showed that both resolve to **Noto Sans**, a plain sans-serif. The "serif" headline and the monospaced numbers silently became the same family. I removed both generic markers, dropped Georgia and Times New Roman, and verified Cyrillic coverage for every role through `fc-match :lang=ru` (stage 087).

The scale of eight role tokens is all `rem` or `clamp(rem, …vw, rem)`, with `0.875rem` (14px) as the minimum for captions and data. Before that, CSS contained `0.68rem` and `0.72rem` for secondary text — 11–12px, which slipped past the old gate. Brought into line (stage 088).

I measured reading width instead of guessing. Real paragraphs in Ukrainian and English at 18px across Noto Serif, Liberation Serif, and DejaVu Serif: `44rem` gives **60.8** characters per line in Ukrainian on Noto; `42rem` for English holds **63.8** on Noto and **71.5** on Liberation. Without that adjustment, English on Liberation stretched to 83.3 characters. So `--measure` depends on `lang` (stage 089).

## Space without cards

Nine spacing steps, five role-based pauses (`--space-inline`, `--space-item`, `--space-block`, `--space-section`, `--space-page`), and a line rhythm of `--leading: 1.65`. Nothing new: just a bounded set that no longer tolerates a stray `1.25rem` in the middle of a file (stage 090).

Layouts for eight archetypes — home, manifesto, product, experiment, blog, poetry, cemetery, utility page — are recorded as structural schemes in `docs/layouts-r4.md`, without pixel-level detail (stage 094). I did not revive the old SVG wireframes: they belong to a cancelled book metaphor.

## Modes, identity, degradation

A light document mode plus local night zones `[data-world="night"]` for NICHLYST and the Cemetery. Automatic `prefers-color-scheme` was deliberately rejected: a global inversion would collide with the night zones and erase the boundary between sections. There is no theme switch and not a single byte of executable JavaScript (stage 086).

The primary identity is `koztechie.`, with a period, from one source across the header, RSS, social previews, manifesto, and print. Next to it sits a graphic mark of 26 letters around a ring; at 16×16 it is unreadable, so raster icons are rendered from a simplified disc and hub (stages 091–092).

The degradation check found four real defects at 320px: long URLs in the agentic-site essay and the funding link widened the document and obscured focus. One `overflow-wrap: break-word` rule for body content fixed both without touching the text. Result: **448/448** `a11y-matrix` combinations and **15/15** `degradation-audit` checks (stage 095).

## Limits of this claim

All numbers above come from real runs on the Gate VI revision. But an automated accessibility scan is not a full manual AT audit, and the local `reflow-check` could not run because the headless shell was missing (in CI it is advisory). That is recorded in `docs/baseline/gate-6.md`, not hidden.

Disobedience without a costume means that too: not calling a victory what has not been verified.

*This text was prepared with the involvement of AI. Design decisions, facts, and the limits of verification were checked against the repository and the Gate VI record. I remain responsible for this position.*
