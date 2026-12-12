---
title: "NICHLYST"
lang: en
layout: project.njk
structured_data: nichlyst
updated: 2026-12-12
content_warning: [війна, травма]
summary: "NICHLYST is an indie narrative game for Android about memory, listening, and preserving human stories."
og_description: "An indie narrative game for Android by Eugene Kozlovsky. Listen, document, and protect stories from corruption."
og_title: "NICHLYST — koztechie"
og_image: "/og/nichlyst-en-v2.png"
og_image_alt: "koztechie — a dark NICHLYST field with the game title and a terracotta line."
translation_status: complete
draft: false
---

NICHLYST is a narrative game for Android about memory and preserving testimony. Each day, people bring their stories to the archive. You listen, record their accounts, and decide what to preserve.

<aside class="content-disclaimer" role="note">
  <p>All locations, countries, and characters are entirely fictional.</p>
</aside>

## What kind of game is it?

You keep an archive in a fictional underground node. Read testimonies and decide what to do with them: record, conceal, or refuse them. Choices change the archive and its resources.

- 40 days of narrative gameplay.
- Six archive resources: fuel, food, trust, endurance, memory, and watch.
- Ukrainian and English languages.

## Screenshots

<div class="nichlyst-gallery">
  <figure>
    <img src="/nichlyst/first-knock.webp" width="900" height="883"
      alt="Day 1 of the game: Khoma's testimony and three response choices for the archivist."
      loading="eager" fetchpriority="high" decoding="async"
      srcset="/nichlyst/first-knock-450.webp 450w, /nichlyst/first-knock-700.webp 700w, /nichlyst/first-knock.webp 900w"
      sizes="(max-width: 40rem) calc(100vw - 2rem), 40rem">
    <figcaption>Day 1. The first testimony and response choices. <a href="/nichlyst/first-knock.webp" download aria-label="Download screenshot: day 1, first testimony (WebP, 27 KB)">Download screenshot</a></figcaption>
  </figure>
  <figure>
    <img src="/nichlyst/choice-recorded.webp" width="900" height="883" alt="The result of a choice: testimony recorded in the ledger, with a continue button." loading="lazy" decoding="async">
    <figcaption>Consequence of a decision. <a href="/nichlyst/choice-recorded.webp" download aria-label="Download screenshot: consequence of a decision (WebP, 36 KB)">Download screenshot</a></figcaption>
  </figure>
  <figure>
    <img src="/nichlyst/title-screen.webp" width="900" height="883" alt="NICHLYST title screen with the game title and an Open Archive button." loading="lazy" decoding="async">
    <figcaption>Title screen. <a href="/nichlyst/title-screen.webp" download aria-label="Download screenshot: title screen (WebP, 6 KB)">Download screenshot</a></figcaption>
  </figure>
</div>

## Status and access

<p class="nichlyst-status">In development. It will be released when it’s ready.</p>

The prologue will be free. A one-time purchase unlocks the full game; there is no subscription. The price will be shown in the store before purchase.

The minimum Android version configured for the app is Android 7.0 (API 24).

The game is rated 16+. Narrative push notifications are delivered through OneSignal and can be disabled in device settings. Sentry sends anonymous technical crash reports.

Game privacy policy: read it in [Ukrainian](/nichlyst/privacy/) or [English](/en/nichlyst/privacy/).

## The Actual Shape of NICHLYST

40 days. 116 choices. 33 endings. None of these numbers tells you whether the game is worth playing. But at least you don't have to take my word for them.

I wanted to know how much stuff I'd actually put into NICHLYST.

Not approximately. Not based on what I remembered. Not whatever number would look most impressive on a landing page.

So I wrote a script that counts the game's content directly from its source files and cross-checks the results against the data the game itself uses.

Here's what came out.

### What's actually inside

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

### Where these numbers come from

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

### About those endings

NICHLYST contains 33 endings. Of these, 24 are hidden and 9 are visible. Each has its own trigger condition and text in both supported languages.

But endings and epilogues are different things. And I have no interest in conflating them to produce a more impressive number.

The game also contains:

- Four conditional ending addenda (`ending_addenda`) that extend an existing ending under additional conditions.
- 25 post-final days (16–40) that continue the narrative beyond the finale threshold.

Neither increases the number of endings.

So there are 33 endings.

Not 37. Not 62. Not "over 60 possible conclusions," which I could probably get away with by being sufficiently dishonest about terminology.

### So what?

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


## Press kit

<figure class="nichlyst-logo">
  <img src="/nichlyst/logo.webp" width="512" height="512" alt="NICHLYST logo: a paper crane above the game title." loading="lazy" decoding="async">
  <figcaption><a href="/nichlyst/logo.webp" download>Download logo</a></figcaption>
</figure>

### Logo usage

Use the original 512 × 512 px square file without cropping, stretching, recoloring, filters, or text overlays. The background is part of the image. Keep clear space around the logo of at least 5% of its width; do not place it on a visually busy background. Do not separate the crane from the wordmark or change their relative placement.

### Fact sheet

<dl class="nichlyst-facts">
  <div><dt>Title</dt><dd>NICHLYST</dd></div>
  <div><dt>Genre</dt><dd>Narrative game</dd></div>
  <div><dt>Developer</dt><dd>Eugene Kozlovsky / koztechie</dd></div>
  <div><dt>Platform</dt><dd>Android</dd></div>
  <div><dt>Localization</dt><dd>Ukrainian (uk), English (en)</dd></div>
  <div><dt>Purchase</dt><dd>One-time full-game unlock</dd></div>
  <div><dt>Age rating</dt><dd>16+</dd></div>
  <div><dt>Notifications</dt><dd>Narrative push via OneSignal; can be disabled in device settings</dd></div>
  <div><dt>Crash reports</dt><dd>Sentry; anonymous technical data</dd></div>
  <div><dt>Website</dt><dd><a href="https://koztechie.fyi/nichlyst/">koztechie.fyi/nichlyst/</a></dd></div>
  <div><dt>Press contact</dt><dd><a href="mailto:{{ (strings[lang] | default(strings.uk)).footer.email | safe }}">{{ (strings[lang] | default(strings.uk)).footer.email | safe }}</a></dd></div>
  <div><dt>Status</dt><dd>In development; no release date announced</dd></div>
</dl>
