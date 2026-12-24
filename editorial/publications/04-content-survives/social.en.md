# Social adaptations (EN) — PUBLICATION 04

**Canonical source:** `https://koztechie.fyi/blog/content-survives/`
**Platforms:** X (5-post thread), Mastodon
**Publication:** Published by the author through personal accounts.
**Restrictions:** No social-network links or calls to action (`voice-lint`); canonical link allowed in the final X post and in the Mastodon toot.

### X — thread

**1/5**

Your content shouldn't die when your CMS does.

That's the rule I built my site around: CONTENT MUST OUTLIVE ITS CONTAINER. Not "we have an export button", not "we can migrate on request" — a self-standing, readable, portable artifact.

---

**2/5**

The usual failure: the export hands back HTML rubble, links go stale, serial numbers become someone else's, and readers hit a placeholder instead of the page. Closed formats do the rest.

---

**3/5**

The model: Markdown files in git. Stable `entry` and `slug` IDs. Content separated from presentation. One file per language, paired by a build gate. Validation on every commit.

---

**4/5**

The proof: Gate V passed on December 19 — 78 files, valid frontmatter, zero violations, all readable without a generator. Five negative tests for the validator. Private drafts never reach the public build.

---

**5/5**

Write so your content outlives your tooling: an open format, stable addresses, one file per language, checks at build time. Not archiving for the end of life — freedom of movement today.

https://koztechie.fyi/blog/content-survives/

### Mastodon

Content shouldn't die with its container. CONTENT MUST OUTLIVE ITS CONTAINER: Markdown in git, stable entry and slug IDs, content apart from presentation, one file per language, build gates. Gate V proved it in practice — 78 files read fine without a generator. Details: https://koztechie.fyi/blog/content-survives/
