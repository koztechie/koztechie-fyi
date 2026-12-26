# Social adaptations (EN) — PUBLICATION 05

**Canonical source:** `https://koztechie.fyi/blog/disobedience-by-design/`
**Platforms:** X (5-post thread), LinkedIn
**Publication:** Published by the author through personal accounts.
**Restrictions:** No social-network links or calls to action (`voice-lint`). The canonical link is allowed in the final X post and LinkedIn post.

### X — thread

**1/5**

Design system R4 is documented. Gate VI is complete.

Disobedience by design isn't a costume. It's deciding what doesn't belong on the page, even when adding it would be convenient, fashionable or easy.

---

**2/5**

No fake terminals, glitch effects, artificial noise, gradients, shadows or cards.

Current CSS: 0 `box-shadow`, 0 `border-radius`, 26 linear separators. Blocks are separated by whitespace and lines, not cards.

---

**3/5**

The open index with immutable `entry` numbers stayed.

An entry number doesn't change when a file is edited, translated or moved. It's a stable reference to a piece of content — and the basis of R4's visual signature.

---

**4/5**

REVOLT on BONE gave 3.44:1 — below WCAG AA. It never made it into the implementation.

R4 now has 8 semantic color roles, 17 checked pairs, AAA contrast for accent text, system fonts and measured reading widths.

---

**5/5**

The 320px check found four defects caused by long URLs. One `overflow-wrap: break-word` rule fixed them.

448/448 `a11y-matrix`, 15/15 `degradation-audit`, zero bytes of executable JS. The verification protocol also documents what wasn't checked.

https://koztechie.fyi/blog/disobedience-by-design/

### LinkedIn

I rebuilt my website and documented the result as design system R4. Gate VI is complete. The verification protocol is available in the repository.

**Disobedience by design** isn't about making a website look rebellious. I deliberately left out fake terminals, glitch effects, artificial noise, gradients, shadows, cards and calls to action.

The current CSS contains zero `box-shadow`, zero `border-radius` and 26 linear separators. Content blocks are separated by whitespace and lines. No decorative layers that don't help anyone read the page.

The element that stayed is the open index with immutable serial `entry` numbers. An entry number doesn't change when the content is edited, translated or moved. It works as a stable reference and a navigation anchor. That became the visual signature of R4.

I also replaced the previous four-color palette with eight semantic color roles. The provisional REVOLT accent had a contrast ratio of 3.44:1 on BONE — below WCAG AA. I rejected it rather than trying to justify the result. The current system has 17 checked color pairs, and accent text meets AAA contrast requirements.

Fonts are system-based, with Cyrillic coverage checked on Linux, Windows, macOS and Android. Reading widths aren't arbitrary either: 44rem for Ukrainian and 42rem for English, measured against real paragraphs. The result is approximately 60–75 characters per line, depending on the font.

The degradation audit found four actual defects at 320px. Long URLs widened the document and interfered with focus visibility. One CSS rule, `overflow-wrap: break-word`, fixed all four without changing the content.

The verification results:

- **448/448** `a11y-matrix` combinations.
- **15/15** `degradation-audit` checks.
- **0 bytes** of executable JavaScript.

There are limitations, and they're documented. An automated accessibility scan isn't a substitute for a manual assistive technology audit. The local reflow screenshot check couldn't run in this environment because the headless browser was unavailable.

I don't want to call something a complete success just because the automated checks passed. The limits matter as much as the results.

Full write-up, including the decisions and rejected alternatives:

https://koztechie.fyi/blog/disobedience-by-design/
