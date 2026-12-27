# Social adaptations (EN) — PUBLICATION 06

**Canonical source:** `https://koztechie.fyi/blog/zero-bytes-of-javascript/`
**Platforms:** X (5-post thread), LinkedIn
**Publication:** Published by the author through personal accounts.
**Restrictions:** No social-network links or calls to action (`voice-lint`). The canonical link is allowed in the final X post and the LinkedIn post.

### X — thread

**1/5**

Gate VII is closed. The built site has 28 `<script>` tags — and every one is `application/ld+json`.

Executable client-side JavaScript: **0 bytes**.

---

**2/5**

To be precise: zero JS was already a principle of the previous version of this site.

The achievement of the transformation is not "finally removing scripts." It is that the new architecture preserved the contract while nearly every template and design decision changed.

---

**3/5**

How it works without JS: skip-link and `<main tabindex="-1">`, `aria-current` in navigation, a language switch built from plain `hreflang` links, horizontal scroll nav, `.table-scroll` and `<pre tabindex="0" role="region">`, separate `print.css`.

Standard Tab order. No `addEventListener`, no `localStorage`, no hydration.

---

**4/5**

The build is seven sequential, idempotent steps; one npm dependency (`@11ty/eleventy 3.1.8`), no new packages.

Verification: build and qa:all — 0; 5/5 pages readable without CSS; a11y-matrix 448/448.

---

**5/5**

Not a slogan — a count of tags in `dist`.

**HTML. CSS. THAT'S ENOUGH.**

https://koztechie.fyi/blog/zero-bytes-of-javascript/

### LinkedIn

Gate VII is closed: the built koztechie.fyi contains 28 `<script>` tags, all `type="application/ld+json"` — **0 bytes of executable client-side JavaScript**.

To be honest about what this means: zero JS was already a principle of the previous version. The transformation did not "finally remove scripts"; the new architecture preserved that contract while nearly every template, layout and component changed.

Navigation, the language switch, wide tables, code blocks and printing all rely on semantic HTML and native CSS: `aria-current`, `hreflang` links, horizontal scroll regions with localized labels, `tabindex="0"`, a skip-link, and a separate print stylesheet. Standard keyboard order, no `addEventListener`, no `localStorage`, no hydration.

The build pipeline is seven sequential, idempotent steps with one unchanged dependency (`@11ty/eleventy 3.1.8`). Verification: `npm run build` and `npm run qa:all` pass; 5/5 tested pages remain readable without CSS; `a11y-matrix` 448/448; Gate VII protocol in `docs/baseline/gate-7.md`.

Full write-up: https://koztechie.fyi/blog/zero-bytes-of-javascript/
