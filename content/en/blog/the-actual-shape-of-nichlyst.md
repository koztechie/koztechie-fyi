---
title: "The Actual Shape of NICHLYST"
lang: en
slug: the-actual-shape-of-nichlyst
entry: 7
date: 2026-12-12
updated: 2026-12-20
summary: "Source-based inventory of NICHLYST: 40 days, 116 choices, 14 resources, 6 axes, 199 flags, 33 endings. All six cross-checks match the game data."
og_image: "/img/the-actual-shape-of-nichlyst-en.png"
og_image_alt: "The Actual Shape of NICHLYST — inventory card showing 40 canonical days, 116 choices, 14 global resources, 6 moral axes, 199 state flags, and 33 endings. Based on the automated stage-013 report dated 12 December 2026."
translation_status: complete
tags: ["nichlyst"]
draft: false
layout: post.njk
---

![The Actual Shape of NICHLYST — inventory card showing 40 canonical days, 116 choices, 14 global resources, 6 moral axes, 199 state flags, and 33 endings. Based on the automated stage-013 report dated 12 December 2026.](/img/the-actual-shape-of-nichlyst-en.png)

40 days. 116 choices. 33 endings.

None of these numbers tells you whether NICHLYST is worth playing. But at least you don't have to take my word for them.

I wanted to know how much content I'd actually put into the game.

Not approximately. Not from memory. And not by picking whichever numbers would look most impressive on a landing page.

So I wrote a script to count the content directly from the source files and cross-check the results against the data bundle used by the game.

Here's the inventory.

## What's actually inside NICHLYST

| Metric | Count |
|---|---|
| Canonical days | 40 |
| Choices | 116 |
| Global resources | 14 |
| Moral axes | 6 |
| State flags | 199 |
| Endings | 33 |

All 40 days belong to the canon. The `day_id` sequence runs from 1 to 40 without gaps.

The first 15 days contain 40 choices. The remaining 25 contain 76. That's an average of 2.90 choices per day across the entire game.

The game tracks 14 global resources:

- `fuel`
- `food`
- `trust`
- `endurance`
- `memory integrity`
- `surveillance`
- `hope`
- `guilt`
- `clarity`
- `warmth`
- `network density`
- `fatigue`
- `attention`
- `testimony corruption`

It also uses six moral axes:

- `truth`
- `mercy`
- `preservation`
- `complicity`
- `memory`
- `survival`

The moral-choice system contains 119 distinct actions, each with its own consequences for the moral axes and state flags.

Then there are the flags.

Of the 199 state flags, 184 are set by choices, 33 are referenced in conditions, and 15 are never set by any choice. These categories overlap, so their counts shouldn't be added together.

I could have written "199 state flags" and left out that last detail. The number would still have been accurate.

The picture wouldn't have been complete.

## Where the numbers come from

The counting script, `count_013.mjs`, reads eight modular day files in `www/data/`, along with `meta.json`, `endings.json`, and `moral_config.json`.

It then compares the results against `www/game_data.json`, the generated data bundle used by the game.

Six metrics are cross-checked:

- Days.
- Endings.
- Ending addenda.
- State flags.
- Resources.
- Moral axes.

All six match.

Does this prove the game has no bugs? No.

Does it prove that every piece of content behaves exactly as I intended? Also no.

It proves that the source files and the generated game data agree on these six metrics.

Nothing more. Nothing less.

There's another detail worth clarifying. The files named `postscript`, `hidden_postscript`, and `after_end` aren't bonus material outside the canon.

They contain days 16–24, 25–32, and 33–40, respectively.

The filenames describe phases of the narrative, not the boundaries of the story.

## About those endings

NICHLYST contains 33 endings: 24 hidden and 9 visible. Each has its own trigger conditions and text in both supported languages.

But endings and epilogues are different things. I have no interest in conflating them just to produce a more impressive number.

The game also contains:

- Four conditional ending addenda (`ending_addenda`) that extend an existing ending when additional conditions are met.
- 25 post-final days (16–40) that continue the narrative beyond the finale threshold.

Neither adds to the ending count.

There are 33 endings.

Not 37. Not 62. Not "over 60 possible conclusions" — a number I could probably get away with if I were sufficiently dishonest about terminology.

## So what?

Fuck if I know.

40 days don't make a story good.

116 choices don't mean every choice matters.

33 endings don't guarantee that even one of them will make someone put their phone down after finishing the game and sit in silence for a while.

That's what I'd actually like to achieve.

I can count the content. I can't quantify its artistic value.

This report isn't evidence that NICHLYST is a good game. It's an inventory of what exists in its source data, backed by a reproducible counting method and a documented cross-check against the generated game data.

Everything else is for the person playing it to decide.

Not me. Not a script. Not marketing.

---

**[NICHLYST — The Slow Weight of Testimony](https://koztechie.fyi/nichlyst/)**

*Source: automated content inventory, 12 December 2026. Stage 013. Source-to-bundle cross-check: 6 of 6.*
