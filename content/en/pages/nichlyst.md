---
title: "NICHLYST"
lang: en
layout: project.njk
structured_data: nichlyst
updated: 2026-12-22
content_warning: [війна, травма]
summary: "NICHLYST is an indie narrative game for Android about memory, listening, and preserving human stories."
og_description: "An indie narrative game for Android by Eugene Kozlovsky. Listen, document, and protect stories from corruption."
og_title: "NICHLYST — koztechie"
og_image: "/og/nichlyst-en-v2.png"
og_image_alt: "koztechie — a dark NICHLYST field with the game title and a terracotta line."
translation_status: complete
draft: false
---

NICHLYST is an independent narrative game for Android about memory, testimony, and the responsibility of preserving human stories.

You are an archivist in a fictional underground settlement. Every day, people bring you accounts of what happened outside. You listen, record, question, classify, or refuse their testimonies. Your decisions affect the archive, its resources, the people around you, and what remains of their stories.

This is not a game about finding the correct answer. It is about deciding what to preserve when every decision has consequences.

<aside class="content-disclaimer" role="note">
<p>Content warning: war and trauma. All locations, countries, and characters in the game are fictional.</p>
</aside>

## How the game works

NICHLYST is built around an archive and the people who come to it. Testimonies are not just pieces of dialogue: how you handle them changes the state of the archive and the course of the story.

The current narrative inventory contains:

- **40 canonical story days**, including the events after the initial finale.
- **116 choices** that shape the course of the story.
- **33 endings**: 9 visible and 24 hidden.
- **14 global resources** that represent the state of the archive and its surroundings.
- **6 moral axes** that track different dimensions of the archivist's decisions.

The story does not simply stop at its first ending. Days 16–40 continue the narrative beyond the initial finale.

These figures describe the current story structure, not a promise that every possible route or consequence has been independently verified.

## Screenshots

<div class="nichlyst-gallery">   <figure>     <img src="/nichlyst/first-knock.webp" width="900" height="883"       alt="NICHLYST, Day 1: Khoma gives his testimony and the archivist must choose how to respond."       loading="eager" fetchpriority="high" decoding="async"       srcset="/nichlyst/first-knock-450.webp 450w, /nichlyst/first-knock-700.webp 700w, /nichlyst/first-knock.webp 900w"       sizes="(max-width: 40rem) calc(100vw - 2rem), 40rem">     <figcaption>Day 1. The first testimony and the archivist's response choices. <a href="/nichlyst/first-knock.webp" download aria-label="Download screenshot: first testimony, Day 1 (WebP, 27 KB)">Download screenshot</a></figcaption>   </figure>   <figure>     <img src="/nichlyst/choice-recorded.webp" width="900" height="883"       alt="NICHLYST: a recorded testimony in the archive ledger after the player's decision."       loading="lazy" decoding="async">     <figcaption>A decision and its consequence. <a href="/nichlyst/choice-recorded.webp" download aria-label="Download screenshot: recorded testimony (WebP, 36 KB)">Download screenshot</a></figcaption>   </figure>   <figure>     <img src="/nichlyst/title-screen.webp" width="900" height="883"       alt="NICHLYST title screen with the game logo and an Open Archive button."       loading="lazy" decoding="async">     <figcaption>Title screen. <a href="/nichlyst/title-screen.webp" download aria-label="Download screenshot: title screen (WebP, 6 KB)">Download screenshot</a></figcaption>   </figure> </div>

## Development status and availability

<p class="nichlyst-status">In development. No release date has been announced.</p>

The current automated test suite contains 107 tests, all passing as of 22 December 2026. This confirms that the tested conditions pass; it does not establish that the game is bug-free, that every narrative route works as intended, or that the finished experience is complete.

The minimum Android version configured for the app is Android 7.0 (API level 24).

The release and pricing model has not been finalized. Earlier descriptions of a free prologue and a one-time purchase should not be treated as a confirmed offer. There is no announced price or release date.

The game is rated 16+.

Narrative push notifications are delivered through OneSignal and can be disabled in the device settings. Sentry is used for technical crash reporting. These services are relevant to the game's data handling; their use is described in the privacy policy.

Read the NICHLYST privacy policy in [Ukrainian](/nichlyst/privacy/) or [English](/en/nichlyst/privacy/).

## Press kit

<figure class="nichlyst-logo">   <img src="/nichlyst/logo.webp" width="512" height="512"     alt="NICHLYST logo: a paper crane above the game title."     loading="lazy" decoding="async">   <figcaption><a href="/nichlyst/logo.webp" download>Download logo (WebP, 512 × 512 px)</a></figcaption> </figure>

### Logo usage

Use the original 512 × 512 px square image. Do not crop, stretch, recolor, apply filters, or add text overlays. The background is part of the artwork.

Leave clear space around the logo equal to at least 5% of its width. Avoid placing it on visually busy backgrounds. Do not separate the paper crane from the wordmark or change their relative position.

### Fact sheet

<dl class="nichlyst-facts">
<div><dt>Title</dt><dd>NICHLYST</dd></div>
<div><dt>Genre</dt><dd>Narrative game / interactive fiction</dd></div>
<div><dt>Developer</dt><dd>Eugene Kozlovsky / koztechie</dd></div>
<div><dt>Platform</dt><dd>Android</dd></div>
<div><dt>Minimum Android version</dt><dd>Android 7.0 (API level 24), as currently configured</dd></div>
<div><dt>Story</dt><dd>40 canonical days, 116 choices, 33 endings</dd></div>
<div><dt>Game systems</dt><dd>14 global resources, 6 moral axes</dd></div>
<div><dt>Languages</dt><dd>Ukrainian (uk), English (en)</dd></div>
<div><dt>Purchase model</dt><dd>Not finalized</dd></div>
<div><dt>Age rating</dt><dd>16+</dd></div>
<div><dt>Notifications</dt><dd>Narrative push notifications via OneSignal; can be disabled in device settings</dd></div>
<div><dt>Crash reporting</dt><dd>Sentry; technical crash reports</dd></div>
<div><dt>Website</dt><dd><a href="https://koztechie.fyi/nichlyst/">koztechie.fyi/nichlyst/</a></dd></div>
<div><dt>Press contact</dt><dd><a href="mailto:{{ (strings[lang] | default(strings.uk)).footer.email | safe }}">{{ (strings[lang] | default(strings.uk)).footer.email | safe }}</a></dd></div>
<div><dt>Status</dt><dd>In development. No release date announced.</dd></div>
</dl>

NICHLYST is an independent project by koztechie. Its scope, features, and availability may change during development. This page describes the current state of the project, not a promise of a finished product on a particular date.
