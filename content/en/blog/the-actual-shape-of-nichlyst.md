---
title: "The Actual Shape of NICHLYST"
lang: en
slug: the-actual-shape-of-nichlyst
entry: 7
date: 2026-12-12
updated: 2026-12-12
summary: "How much content is actually inside NICHLYST: an inventory from source data — 40 days, 116 choices, 33 endings — with a 6-of-6 cross-check."
og_image: "/img/the-actual-shape-of-nichlyst-en.png"
og_image_alt: "NICHLYST — inventory card \"The Actual Shape of NICHLYST\" (English). Carbon #232626 background, Bone text. Title: \"The Actual Shape of NICHLYST\". Monochrome 2×3 grid of numeric values: Days — 40 (day_id 1–40, no gaps); Choices — 116 (40 in days 1–15, 76 in days 16–40); Resources — 14 (global counters); Axes — 6 (truth, mercy, preservation, complicity, memory, survival); Flags — 199 (184 set by choices, 33 in conditions, 15 never set); Endings — 33 (24 hidden, 9 visible). Footer reads \"INVENTORY CARD — 12.12.2026 — docs/roadmap/evidence/013.md\" plus the SHA-256 of evidence 013. All numbers come from the automated stage-013 report; no invented figures. Available formats: 1920×1080 (L), 1080×1080 (S), 1200×630 (OG)."
translation_status: complete
tags: ["nichlyst"]
draft: false
layout: post.njk
---

![NICHLYST — inventory card "The Actual Shape of NICHLYST" (English). Carbon #232626 background, Bone text. Title: "The Actual Shape of NICHLYST". Monochrome 2×3 grid of numeric values: Days — 40 (day_id 1–40, no gaps); Choices — 116 (40 in days 1–15, 76 in days 16–40); Resources — 14 (global counters); Axes — 6 (truth, mercy, preservation, complicity, memory, survival); Flags — 199 (184 set by choices, 33 in conditions, 15 never set); Endings — 33 (24 hidden, 9 visible). Footer reads "INVENTORY CARD — 12.12.2026 — docs/roadmap/evidence/013.md" plus the SHA-256 of evidence 013. All numbers come from the automated stage-013 report; no invented figures. Available formats: 1920×1080 (L), 1080×1080 (S), 1200×630 (OG).](/img/the-actual-shape-of-nichlyst-en.png)

40 days. 116 choices. 33 endings. None of these numbers tells you whether the game is worth playing. But at least you don't have to take my word for them.

I wanted to know how much stuff I'd actually put into NICHLYST.

Not approximately. Not based on what I remembered. Not whatever number would look most impressive on a landing page.

So I wrote a script that counts the game's content directly from its source files and cross-checks the results against the data the game itself uses.

Here's what came out.

## What's actually inside

| Metric | Count |
|---|---|
| Canonical days | 40 |
| Choices | 116 |
| Global resources | 14 |
| Moral axes | 6 |
| State flags | 199 |
| Endings | 33 |

All 40 days belong to the canon. No gaps in the `day_id` sequence from 1 to 40.

The first 15 days contain 40 choices. The remaining 25 contain 76. That's an average of 2.90 choices per day.

The game operates with 14 global resources: fuel, food, trust, endurance, memory integrity, surveillance, hope, guilt, clarity, warmth, network density, fatigue, attention, and testimony corruption.

There are also six moral axes:

- `truth`
- `mercy`
- `preservation`
- `complicity`
- `memory`
- `survival`

Associated with the game's moral choices are 119 distinct actions, each with its own consequences for the moral axes and state flags.

Speaking of flags. Of the 199 flags, 184 are set by choices, 33 are referenced in conditions, and 15 are never set by any choice. These categories overlap.

I could have written "199 state flags" and conveniently omitted that last detail. The number would still have been accurate.

The picture wouldn't have been complete.

## Where these numbers come from

The script, `count_013.mjs`, reads eight modular day files in `www/data/`, along with `meta.json`, `endings.json`, and `moral_config.json`.

It then compares the results against `www/game_data.json`, the generated data bundle used by the game.

Six metrics were cross-checked:

- Days.
- Endings.
- Ending addenda.
- State flags.
- Resources.
- Moral axes.

All six matched.

Does this prove that the game has no bugs? No.

Does it prove that every piece of content behaves exactly as I intended? Also no.

It proves that the source and the generated bundle agree on these six metrics.

Nothing more. Nothing less.

Another interesting detail concerns the files named `postscript`, `hidden_postscript`, and `after_end`.

Despite their names, they aren't bonus material outside the canon. They contain days 16–24, 25–32, and 33–40, respectively.

The filenames describe phases of the narrative, not the boundaries of the story.

## About those endings

NICHLYST contains 33 endings. Of these, 24 are hidden and 9 are visible. Each has its own trigger condition and text in both supported languages.

But endings and epilogues are different things. And I have no interest in conflating them to produce a more impressive number.

The game also contains:

- Four conditional ending addenda (`ending_addenda`) that extend an existing ending under additional conditions.
- 25 post-final days (16–40) that continue the narrative beyond the finale threshold.

Neither increases the number of endings.

So there are 33 endings.

Not 37. Not 62. Not "over 60 possible conclusions," which I could probably get away with by being sufficiently dishonest about terminology.

## So what?

Fuck if I know.

40 days don't make a story good.

116 choices don't mean that every choice matters.

33 endings don't guarantee that even one of them will make someone put their phone down after finishing the game and sit in silence for a while.

And that's what I'd actually like to achieve.

I can count the content. I can't quantify its artistic value.

This report isn't evidence that NICHLYST is a good game. It's an inventory of what actually exists inside it, backed by source data, a reproducible counting method, and a documented cross-check.

Everything else is for the person playing it to decide.

Not me. Not a script. Not marketing.

---

**[NICHLYST — The Slow Weight of Testimony](https://koztechie.fyi/nichlyst/)**

*Source: automated content inventory, 2026-12-12. Stage 013. Source-to-bundle cross-check: 6 of 6.*
