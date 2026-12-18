---
title: "Software Needs a Constitution, Not Another Roadmap."
lang: en
slug: software-needs-a-constitution
browser_title: "A Constitution, Not Another Roadmap"
entry: 10
date: 2026-12-14
updated: 2026-12-14
summary: "Corporate values pages are impossible to falsify. I wrote a constitution with six rights, a list of refusals, and 27 verifiable promises that can fail."
og_image: "/img/software-needs-a-constitution.png"
og_image_alt: "Dark diagram titled IDEOLOGY AS CODE: three outlined modules PRIVACY, FREEDOM and AUTONOMY connect to a light BUILD GATE box labeled contracts.json and 27 CHECKS, which outputs a bordered PASS and a red FAIL marked CONTRACT BREACHED."
translation_status: complete
translation_reviewed: true
tags: ["manifesto", "transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

![Dark diagram titled IDEOLOGY AS CODE: three outlined modules PRIVACY, FREEDOM and AUTONOMY connect to a light BUILD GATE box labeled contracts.json and 27 CHECKS, which outputs a bordered PASS and a red FAIL marked CONTRACT BREACHED.](/img/software-needs-a-constitution.png)

*14 December 2026 — koztechie. — status: contract, not a promise*

Every company has a values page. Transparency. Integrity. Respect. Privacy.

I have yet to see one of those words tied to a test that could prove the company had violated it.

That's the problem. These declarations are designed so they can never fail. "We value your privacy" comes with no threshold, no test, no defined failure state. It cannot really be proven or disproven. It's just noise.

When I started rebuilding this site around an idea I called *Ideology as Code*, I wanted to approach my own principles differently. The question was simple: what would it take to make them falsifiable?

## Declaration versus contract

A declaration describes what someone intends to do. A contract defines the conditions under which that intention has been violated.

The difference is not wording or tone. It's whether anyone can detect a violation without having to trust the person who made the promise.

If the only way to establish that a promise has been broken is to take the author's word for it, there is no meaningful verification. There is marketing.

That's why this site now has three documents designed to work as contracts, not as posters.

## What the three documents actually contain

**`CONSTITUTION.md`** defines six rights:

- intellectual autonomy;
- privacy;
- independent verification;
- the right to refuse a product;
- the right to preserve my own data and materials;
- the right to be wrong and to exist without being useful.

Each right has a verification mechanism. Not a statement of good intentions. Something that can actually be checked.

The document also states what it does **not** guarantee. It cannot guarantee that the domain will exist forever, that hosting providers will retain their logs, or that everything published here will remain immutable.

Those limitations matter. A constitution that claims to be eternal is just another unfalsifiable declaration. I don't want to replace one set of empty promises with another.

**`ANTI-ROADMAP.md`** is a list of refusals. It describes what this site will not do, regardless of how fashionable or profitable the opposite might become.

No trackers. No dark patterns. No engagement metrics. No content quotas.

This document is not really for the person building the site today. I already know what I don't want to build. It's for future-me, who might eventually find a sufficiently convincing excuse to turn this project into exactly what it was supposed to avoid.

**`docs/contracts.json`** is the registry of machine-verifiable promises.

It contains 27 contracts. Each has six fields: an identifier, a rule, a verification method, a threshold, exceptions, and the test that enforces it.

If a promise has no test, it does not belong in this registry. It can remain an intention, a principle, or a wish. I just won't pretend that it is technically enforced.

## What user rights look like when they can actually be checked

Here are some examples of things the site enforces rather than merely declares:

- **No client-side JavaScript.** Zero bytes of executable client-side JavaScript. The entire built HTML output is scanned on every build.
- **No third-party origins.** No trackers, CDNs, or external fonts. The build fails if even one external domain appears in the output.
- **Readable on old hardware and slow connections.** Each page is limited to 50 KiB after compression, CSS to 15 KiB, and each image to 80 KiB.
- **Contrast is not negotiable.** Body text must meet a contrast ratio of at least 7:1 (WCAG AAA). The ratio is calculated from theme tokens, not estimated by eye.
- **No broken links.** Internal links, anchors, the sitemap, and feeds are checked on every run. Zero broken links is the requirement, not an aspirational target.
- **Stable URLs.** Moved pages get permanent redirects. A link someone has already saved should keep working.
- **No accounts, subscriptions, or analytics.** There is nothing to log into and no analytics system watching what you read.
- **The source code is the point.** The repository is open. Fork it, take what you need, leave. The ability to exit is part of the product, not an afterthought.

## What is tested today, and what isn't

I don't want to blur the distinction between what already works and what I merely intend to build. So here's the split.

**Tested today:**

- zero client-side JavaScript;
- zero third-party origins;
- page, CSS, image, site, and feed size budgets;
- contrast ratios;
- an accessibility matrix covering every public page in every mode;
- HTML validity;
- internal links;
- feed validity;
- sitemap and hreflang consistency;
- redirect status codes;
- build determinism;
- pinned toolchain versions;
- deployment provenance;
- a post-deployment smoke test against production.

That's 27 contracts. The complete run is documented in the project's technical baseline.

**Not built yet, and explicitly recorded as such:**

- A manual assistive-technology audit. Automation cannot fully test screen-reader behaviour. This audit is planned; I'm not going to pretend it has already happened.
- Retries for the post-deployment smoke test. Its timeouts are a known exception, documented in the contract itself rather than quietly ignored.
- Future contracts concerning the financing page and sponsor independence. Those parts of the project do not exist yet, so they do not make promises yet.

I'd rather have a registry that admits what it cannot verify than one that claims to be complete.

## The part I cannot guarantee

There is a limit to all of this, and I want to state it plainly.

I cannot guarantee that I will never betray these principles. No test can verify what a person will do in the future. Anyone promising otherwise is selling you another values page.

What I can do is make one thing harder: betraying those principles without leaving a trace.

Any change to these principles requires a documented decision explaining what changed, why it changed, and what the consequences are. Old records are never edited retroactively. Git history preserves previous positions.

If I contradict something I wrote today, that contradiction should remain visible, dated, and attributable to me.

The tests verify the state of the project today. The change process makes it harder to quietly rewrite the rules tomorrow. Neither guarantees that I will always keep my word. But together they make it harder to pretend I never gave it.

That's the actual contract.

## Ideology as Code

That's what *Ideology as Code* means to me: principles written down in a form that can actually be executed and checked.

Not "we believe in accessibility", but a calculated contrast ratio that can fail the build.

Not "we respect your time", but a 50 KiB page budget.

Not "we will never betray you", but a public, dated record that makes betrayal harder to conceal.

Enforcement belongs in continuous integration, not in a press release. When a promise is broken, the build should turn red before a reader has to discover the problem.

Ideally, the declaration and the verification are the same thing. Where that is technically impossible, I want to say so explicitly rather than pretend otherwise.

**14 December 2026. The registry is checked with every merge.**

*Written with AI assistance during preparation. The checks are real. The constitution is mine to sign.*

