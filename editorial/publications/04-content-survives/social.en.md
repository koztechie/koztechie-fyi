# Social adaptations (EN) — PUBLICATION 04

**Canonical source:** `https://koztechie.fyi/blog/content-survives/`
**Platforms:** X (5-post thread), Mastodon
**Publication:** Published by the author through personal accounts.
**Restrictions:** No social-network links or calls to action (`voice-lint`). The canonical link is allowed in the final X post and Mastodon post.

### X — thread

**1/5**

Your content shouldn't die with your CMS.

**CONTENT MUST OUTLIVE ITS CONTAINER.** That's the rule behind the way I rebuilt my site. Not an export button. Not a promise to migrate your data on request. Content that remains readable and portable, regardless of the software used to publish it.

---

**2/5**

The usual outcome of leaving a platform: HTML rubble, broken links, IDs that mean nothing outside the old system. Sometimes you get a placeholder instead of the page itself.

Closed formats make the rest of the problem worse.

---

**3/5**

My approach on koztechie.fyi: Markdown files in git. Stable `entry` and `slug` identifiers. Content separated from presentation. Separate files for each language, with a build gate checking that they match. Automatic validation on every build.

---

**4/5**

Gate V passed on 19 December 2026.

78 files, valid YAML frontmatter, zero violations. Five negative tests confirmed that the validator catches corrupted entries. Private drafts stay out of the public build.

The files remain readable without the generator.

---

**5/5**

The point is simple: open formats, stable URLs, one file per language, checks at build time.

Not emergency archiving after a platform shuts down. The ability to take your content somewhere else whenever you decide to.

https://koztechie.fyi/blog/content-survives/

### Mastodon

Your content shouldn't die with its container.

**CONTENT MUST OUTLIVE ITS CONTAINER:** Markdown in git, stable `entry` and `slug` identifiers, content separate from presentation, one file per language, automated build checks.

Gate V passed in practice: 78 files, valid frontmatter, zero violations. The source files remain readable without the generator.

Details: https://koztechie.fyi/blog/content-survives/
