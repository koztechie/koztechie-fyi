# DEV.to adaptation — PUBLICATION 05

**Platform:** DEV.to
**Canonical source:** https://koztechie.fyi/blog/disobedience-by-design/
**Core concept:** **Disobedience by design**
**Publication constraints:** No social-network links or calls to action.

**Title (DEV.to title field):** Disobedience by Design: Building a Website That Refuses to Look Like SaaS

**Tags:** `webdev` `css` `showdev` `indieweb`

**Canonical URL:** https://koztechie.fyi/blog/disobedience-by-design/
**Cover image:** `disobedience-by-design-dev.png` (1000 × 420)

---

# Disobedience by Design: Building a Website That Refuses to Look Like SaaS

I rebuilt my website and documented the result as design system R4. Gate VI is complete. The verification record contains actual measurements, not intentions. This article is about why the site looks the way it does and what I deliberately left out.

**DISOBEDIENCE BY DESIGN.**

Disobedience here isn't a costume or an aesthetic to perform. It's how I approach constraints. I don't start with a ready-made template, and I'm not trying to compete with other websites for attention. I decide what doesn't belong on the page, even when adding it would be convenient, fashionable or easy.

## What isn't there, and why

The easiest way to make a website look rebellious is to use a black background, green monospace text, a blinking cursor and a fake terminal. I explicitly prohibited that in the documentation and added a gate to enforce it: meaningless glitch effects, pseudo-terminals, artificial noise through `feTurbulence`, anarchist symbols used as decoration and deliberately chaotic typography.

The reason is simple: simulating a console on a website full of essays is misleading. I have actual code, and it lives in a public repository. Why pretend that the website is a terminal?

The same goes for gradients, shadows and rounded corners that are supposed to make something look like a "modern product". They don't help anyone read a paragraph.

The current CSS contains **0 `box-shadow`, 0 `border-radius` and 26 linear separators**. Blocks are separated by whitespace and lines, not cards.

I also didn't try to make the site look like a startup. No calls to action, no prices, no promises, no vanity metrics in the header and no hero section with a button.

This is an open archive, not a sales funnel. Readers decide where to go.

## What actually worked

The one thing I didn't reinvent was the open index with serial `entry` numbers.

Every piece of content belongs to one global sequence. Its number stays the same after editing, translation or moving a file.

This became the compositional signature of R4: an immutable `entry`, a shared numbering margin `--serial-rail`, a shared gap `--serial-gap` and a shared scale `--serial-mark`.

The number aligns with the margin instead of floating somewhere in the centre. It provides a visual reference when scanning the page and a stable identifier for the entry. I can refer to "entry 16" in a conversation or a registry, and that reference will still work after the next redesign.

That's recognizability without a costume. Not a logo repeated on every pixel, but a consistent navigation element that has an actual purpose.

## Color: from preference to defined roles

The previous R4 palette looked good on paper: INK `#101010`, BONE `#F0EEE8`, REVOLT `#E64158` and ASH `#777777`.

Then I checked the contrast ratios.

REVOLT against BONE achieved only **3.44:1**. ASH against INK reached **4.25:1**, and against BONE just **3.86:1**. All three combinations are below WCAG AA for normal text.

I didn't try to justify those numbers or adjust the conclusion to save a palette I liked. It remained provisional and never made it into the implementation.

Instead of four attractive colors, I introduced **eight semantic roles** in `themes.css`: background, primary text, secondary text, accent, borders, links, error and success.

Components don't contain individual hex values. They use semantic roles, and a gate rejects direct hex values outside the theme file.

The following day I found another problem. Small accent-colored text still existed in links, footnotes and utility labels, but the existing gate checked the accent only against AA 4.5:1.

I raised the requirement for every accent text pair to **AAA for normal text (at least 7:1)**.

The current accent achieves 7.23:1 against the day background and 8.15:1 in the night zone. Decorative `--rule-soft` is now allowed for borders only, never as a text color.

## Fonts and line width

No third-party fonts are loaded. No Google Fonts and no self-hosted font files.

The four stacks (`--font-display`, `--font-text`, `--font-ui`, `--font-mono`) use system fonts with Cyrillic coverage on Linux, Windows, macOS and Android.

There was a less obvious problem here.

I initially put `ui-serif` and `ui-monospace` first in their respective stacks, following recommendations from modern development guides. On my Linux machine, `fc-match` showed that both resolved to **Noto Sans**, a regular sans-serif font.

So the supposedly serif headlines and monospaced numbers silently ended up using the same font family.

I removed both generic markers, dropped Georgia and Times New Roman, and checked Cyrillic coverage for every role using `fc-match :lang=ru`.

The type scale consists of eight semantic tokens, all defined in `rem` or `clamp(rem, …vw, rem)`. The minimum size for captions and data is `0.875rem` (14px).

Previously, the CSS contained `0.68rem` and `0.72rem` for secondary text. That's 11–12px, and those values had somehow passed the old gate. I removed them and brought the minimum into line.

I also stopped guessing the reading width.

I measured actual Ukrainian and English paragraphs at 18px using Noto Serif, Liberation Serif and DejaVu Serif.

The results:

- `44rem` gives **60.8 characters per line** for Ukrainian on Noto Serif.
- `42rem` gives **63.8 characters** for English on Noto Serif and **71.5** on Liberation Serif.
- Without the adjustment, English on Liberation Serif stretched to 83.3 characters per line.

That's why `--measure` now depends on `lang`. One width for both languages turned out not to be a good solution.

## Whitespace instead of cards

The spacing system has nine steps, five semantic spacing roles (`--space-inline`, `--space-item`, `--space-block`, `--space-section`, `--space-page`) and a line-height of `--leading: 1.65`.

Nothing particularly clever. Just a limited set of values, so another arbitrary `1.25rem` doesn't appear halfway through a CSS file because someone decided that a particular block needed a little more space.

Layouts for eight page types — home, manifesto, product, experiment, blog, poetry, cemetery and utility page — are documented as structural schemes, without pixel-level specifications.

I didn't restore the old SVG wireframes. They belonged to a book metaphor that was eventually abandoned. There's no reason to bring back decisions that no longer describe the site.

## Modes, identity and degradation

The site uses a light document mode with local dark zones `[data-world="night"]` for NICHLYST and the Cemetery.

I deliberately rejected automatic `prefers-color-scheme`. A global color inversion would conflict with those local dark zones and destroy the visual boundary between sections.

There is no theme switch. There is also **zero bytes of executable JavaScript**.

The primary identity is `koztechie.`, including the final period. It comes from one source and is reused in the header, RSS, social previews, manifesto and print materials.

The header also contains a graphic mark made from 26 letters arranged in a circle. At 16×16, the letters are no longer readable. That's why raster icons are generated from a simplified version of the mark: a disc and a hub.

The degradation check found actual problems rather than simply confirming that everything worked.

At 320px, it identified four defects. Long URLs in the agentic-site essay and the funding link widened the document and interfered with focus visibility.

One CSS rule fixed the problem: `overflow-wrap: break-word` applied to entry body content. No text had to be changed.

The final results:

- **448/448** `a11y-matrix` combinations.
- **15/15** `degradation-audit` checks.

## What these results don't prove

All the numbers above come from actual runs against the Gate VI revision. But an automated accessibility scan is not a complete accessibility audit.

The automated scan does not replace a manual assistive technology (AT) audit. The local `reflow-check` also could not be run because the headless browser was unavailable. In CI, this check has advisory status.

Both limitations are documented in the Gate VI protocol. They aren't hidden behind a general statement that everything passed.

For me, this is part of the same approach to design.

**Disobedience without a costume also means refusing to call something a success when it hasn't been verified.**

*Prepared with AI assistance. Design decisions, facts and verification limitations were checked against the repository and the Gate VI record. I remain responsible for this position.*
