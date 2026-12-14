---
title: "Software Needs a Constitution, Not Another Roadmap."
lang: en
slug: software-needs-a-constitution
browser_title: "A Constitution, Not Another Roadmap"
entry: 10
date: 2026-12-14
updated: 2026-12-14
summary: "Corporate value pages cannot be falsified. I wrote a constitution with six rights, a list of refusals, and 27 promises a machine can fail."
og_image: "/img/software-needs-a-constitution.png"
og_image_alt: "Dark diagram titled IDEOLOGY AS CODE: three outlined modules PRIVACY, FREEDOM and AUTONOMY connect to a light BUILD GATE box labeled contracts.json and 27 CHECKS, which outputs a bordered PASS and a red FAIL marked CONTRACT BREACHED."
translation_status: complete
tags: ["manifesto", "transformation"]
draft: false
layout: post.njk
---

![Dark diagram titled IDEOLOGY AS CODE: three outlined modules PRIVACY, FREEDOM and AUTONOMY connect to a light BUILD GATE box labeled contracts.json and 27 CHECKS, which outputs a bordered PASS and a red FAIL marked CONTRACT BREACHED.](/img/software-needs-a-constitution.png)

*14 December 2026 — koztechie. — status: contract, not a promise*

Every company has a values page. Transparency. Integrity. Respect. Nobody has ever been able to show me a single case where one of those words was violated in a way you could verify.

That's the trick. A declaration is built so it cannot fail. "We value your privacy" has no threshold, no test, and no failure state. It is not true or false — it is noise.

So when I rebuilt this site around an idea I called *Ideology as Code*, I started with a question: what would it take for my own principles to be falsifiable?

## Declaration versus contract

A declaration describes an intention. A contract describes a condition under which something breaks.

The difference is not tone. It is whether a violation can be detected without taking the author's word for it. If the only way to catch a broken promise is to trust the person who made it, you don't have a promise — you have marketing.

That is why this site now has three documents that behave like contracts instead of posters.

## What the three documents actually are

**`CONSTITUTION.md`** contains six rights: intellectual autonomy, privacy, independent verification, the right to refuse a product, preservation of my own data and materials, and the right to be wrong and to exist without producing anything useful. Each right comes with a mechanism of verification — not a sentiment, a mechanism.

The document is also honest about what it does not guarantee. It does not guarantee the domain will exist forever, that hosting providers will keep their journals, or that anything here is immutable. Those limits are written down because a constitution that claims to be eternal is the same kind of unfalsifiable statement as a values page.

**`ANTI-ROADMAP.md`** is the list of refusals: what this site will never do, regardless of how fashionable the opposite becomes. No trackers. No dark patterns. No engagement metrics. No content quotas. The document exists so that future-me cannot quietly redefine the project as something it promised not to become.

**`docs/contracts.json`** is the registry of machine-verifiable promises. Twenty-seven contracts, each with six fields: an identifier, the rule, the method of verification, a threshold, exceptions, and the test that enforces it. If a promise has no test, it does not go into the registry. It stays a wish.

## What user rights look like when they are checkable

Some examples of rights that are enforced rather than declared:

- **No client-side JavaScript.** Zero bytes. Scanned on every build of the collected HTML.
- **No third-party origins.** No trackers, no CDNs, no external fonts. The build fails if a single foreign domain appears in the output.
- **Readable on old hardware and slow connections.** Every page stays under 50 KiB after compression; CSS under 15 KiB; images under 80 KiB each.
- **Contrast that does not negotiate.** Body text at 7:1 or better — AAA, computed from the theme tokens, not eyeballed.
- **No broken links.** Internal links, anchors, sitemap and feeds cross-checked on every run. Zero is the threshold, not a target.
- **Stable URLs.** Moves happen as permanent redirects; a link you were given keeps working.
- **No accounts, no subscriptions, no analytics.** There is nothing to log into and nothing watching you read.
- **The source is the point.** Open repository, fork it, take it, leave. The right to exit is part of the product.

## What is tested today, and what is not yet

Honesty requires the split.

**Tested today:** zero JavaScript, zero foreign origins, page/CSS/image/site/feed budgets, contrast ratios, an accessibility matrix run against every public page in every mode, HTML validity, internal links, feed validity, sitemap and hreflang consistency, redirect status codes, build determinism, pinned toolchain versions, deploy provenance, and a post-deploy smoke probe against production. Twenty-seven contracts; the full run is documented in the project's technical baseline.

**Not yet built, and written down as such:** a manual assistive-technology audit (automation cannot cover screen-reader behaviour — it is scheduled, not pretended); retries for the post-deploy smoke probe, whose timeouts are a known exception recorded in the contract itself rather than hidden; and future contracts — the financing page and sponsor independence — which do not exist yet and therefore make no promises yet.

A registry where the gaps are listed is worth more than a registry that claims completeness.

## The part I cannot guarantee

Here is the boundary, stated plainly.

I cannot guarantee that I will never betray these principles. No test can verify the future character of a person. Anyone who tells you otherwise is selling you another values page.

What I can guarantee is narrower and more useful: a betrayal cannot be silent.

Any change to these principles requires a documented decision that states what changed, why, and what it affects — and old records are never edited retroactively. The git history keeps every previous position. If I ever contradict myself, the contradiction will be visible, dated and attributable.

The tests verify today's state. The process makes tomorrow's dishonesty expensive. That is the actual contract.

## Ideology as Code

That phrase is the whole idea: ideology written down as something you can run.

Not "we believe in accessibility" — a computed contrast ratio that fails the build. Not "we respect your time" — a 50 KiB budget. Not "we won't betray you" — a public, dated record that makes betrayal the harder path.

The enforcement is continuous integration, not a press release. When a promise breaks, the build goes red before any reader has to notice. The declaration and the check are the same object — and where they cannot be the same object, I say so instead of pretending.

**14 December 2026. Next re-check of the registry: with every merge.**

*Written with AI assistance during preparation. The checks are real; the constitution is mine to sign.*

**Free software. Not free labor.**
