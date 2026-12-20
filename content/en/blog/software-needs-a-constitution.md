---
title: "Software Needs a Constitution, Not Another Roadmap."
lang: en
slug: software-needs-a-constitution
browser_title: "A Constitution, Not Another Roadmap"
entry: 10
date: 2026-12-14
updated: 2026-12-20
summary: "Corporate values pages can't be falsified. I wanted six user rights, explicit refusals and a registry of machine-verifiable contracts that can fail."
og_image: "/img/software-needs-a-constitution.png"
og_image_alt: "A diagram titled IDEOLOGY AS CODE. Three modules — PRIVACY, FREEDOM, and AUTONOMY — feed into a build gate connected to contracts.json and 27 checks. The gate produces either PASS or FAIL: CONTRACT BREACHED."
translation_status: complete
translation_reviewed: true
tags: ["manifesto", "transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

![A diagram titled IDEOLOGY AS CODE. Three modules — PRIVACY, FREEDOM, and AUTONOMY — feed into a build gate connected to contracts.json and 27 checks. The gate produces either PASS or FAIL: CONTRACT BREACHED.](/img/software-needs-a-constitution.png)

*14 December 2026 — koztechie. — a documented technical snapshot, not a promise of perfection*

Every company has a values page.

Transparency. Integrity. Respect. Privacy.

I have yet to see many of those words connected to a test that could prove the company had violated them.

That's the problem. These declarations are usually designed so they can never fail. "We value your privacy" comes with no threshold, no test, no defined failure state. There is no clear way to verify the claim, let alone prove it false.

It's just a sentence. And a sentence is cheap.

When I started rebuilding this site around an idea I called *Ideology as Code*, I wanted to approach my own principles differently.

The question was simple: what would it take to make them falsifiable?

## A declaration is not a contract

A declaration describes what someone intends to do. A contract defines the conditions under which that intention has been violated.

The difference isn't wording, tone, or how sincerely the author believes in the statement. It's whether someone can detect a violation without having to trust the person who made it.

If the only way to establish that a promise has been broken is to take the author's word for it, there is no meaningful verification.

There is marketing.

I wanted something that could be checked independently. Something that could fail. And something that would make it difficult to quietly redefine the rules after the fact.

That's why this site has three documents intended to work together as contracts, not posters.

## Three documents, three different jobs

**`CONSTITUTION.md`** defines six rights:

- intellectual autonomy;
- privacy;
- independent verification;
- the right to refuse a product;
- the right to preserve my own data and materials;
- the right to be wrong and to exist without being useful.

These aren't six variations of "be nice to people". Each right has a corresponding verification mechanism or an explicit statement of its limits.

The document also says what it cannot guarantee.

It cannot guarantee that this domain will exist forever, that hosting providers will retain their logs, or that every published resource will remain immutable. Writing something down does not give me control over infrastructure I do not own.

Those limitations matter. A constitution that claims to be eternal is just another unfalsifiable declaration.

I'm not interested in replacing one set of empty promises with another.

**`ANTI-ROADMAP.md`** records refusals.

It describes what this site will not do, regardless of whether the opposite becomes fashionable, profitable, or convenient.

No trackers. No dark patterns. No engagement metrics. No content quotas.

This document isn't really for the person building the site today. I already know what I don't want to build.

It's for future-me. The person who might eventually find a sufficiently convincing excuse to turn this project into exactly what it was supposed to avoid.

A refusal is easy to write when there is nothing to gain by breaking it. The interesting part comes later.

**`docs/contracts.json`** is the registry of machine-verifiable contracts.

At the time of the 14 December snapshot, it contained 27 contracts. Each record defined six things: an identifier, a rule, a verification method, a threshold, exceptions, and the test responsible for enforcing it.

The principle is straightforward: if a statement has no test, it does not belong in this registry.

It can remain an intention, a principle, or a wish. I just won't pretend that it is technically enforced.

## What user rights look like when they can be checked

Here are some examples of the rules this site enforces rather than merely declares.

- **No client-side JavaScript.** Zero bytes of executable client-side JavaScript. The built HTML output is scanned during the build.
- **No third-party requests while reading.** No trackers, CDNs, externally hosted fonts, or other third-party network dependencies are required to read the site.
- **A measurable page budget.** HTML and active CSS must stay within 50 KiB after Brotli compression. This is a budget, not a vague promise that the site will be "lightweight".
- **Contrast is not negotiable.** Body text must meet a contrast ratio of at least 7:1 (WCAG AAA). The ratio is calculated from theme tokens, not estimated by eye.
- **No broken internal links.** Internal links, anchors, the sitemap, and feeds are checked. Zero broken links is the requirement, not an aspirational target.
- **Stable URLs.** When a page moves, a permanent redirect should preserve the link someone has already saved.
- **No accounts, subscriptions, or analytics.** There is nothing to log into and no analytics system monitoring what you read.
- **The source code is available.** The repository is public. Fork it, take what you need, leave. The ability to exit is part of the arrangement, not an afterthought.

These rules are deliberately concrete. "Respect the reader" is difficult to test. A build that fails because executable JavaScript appeared in the output is not.

## What is tested, and what isn't

I don't want to blur the distinction between what works and what I merely intend to build.

The registry and the technical baseline document a specific state of the project. The following checks were part of that state:

- executable client-side JavaScript;
- third-party network dependencies;
- page, CSS, image, site, and feed size budgets;
- contrast ratios;
- an accessibility matrix covering public pages and display modes;
- HTML validity;
- internal links;
- feed validity;
- sitemap and `hreflang` consistency;
- redirect status codes;
- build determinism;
- pinned toolchain versions;
- deployment provenance;
- a post-deployment smoke test against production.

The registry contained 27 contracts at the time of that snapshot. That number describes the registry then; it is not a claim that every possible property of the site has been verified.

There were also known gaps.

**Not implemented at the time of the snapshot:**

- A manual assistive-technology audit. Automated checks cannot fully establish how a screen reader behaves when navigating the site. That audit was planned, not completed.
- Retries for the post-deployment smoke test. Its timeout behaviour was a known exception, documented in the contract rather than quietly ignored.
- Contracts for the financing page and sponsor independence. Those parts of the project did not yet exist, so there were no technical guarantees to make about them.

I'd rather have a registry that admits what it cannot verify than one that claims to be complete.

A passing test is evidence about a specific property under specific conditions. It isn't proof that the entire project is ethical, accessible, secure, or beyond criticism.

That distinction is important enough to keep repeating.

## The part no test can guarantee

There is a limit to all of this.

I cannot guarantee that I will never betray these principles. No test can verify what a person will decide to do in the future.

Anyone promising otherwise is selling you another values page.

What I can do is make one thing harder: changing these principles without leaving a trace.

Changes to the rules require a documented decision explaining what changed, why it changed, and what the consequences are. Previous records are not silently rewritten to make the new position look as if it had always existed. Git history preserves earlier versions.

If I contradict something I wrote today, that contradiction should remain visible, dated, and attributable to me.

The tests verify the state of the project at a particular point in time. The change process makes it harder to quietly rewrite the rules tomorrow.

Neither guarantees that I will always keep my word. Together, however, they make it harder to pretend I never gave it.

That's the actual contract.

## Ideology as Code

That's what *Ideology as Code* means to me: principles expressed in a form that can be checked, and where technically possible, enforced.

Not "we believe in accessibility", but a calculated contrast ratio that can fail the build.

Not "we respect your time", but a measurable page-size budget.

Not "we will never betray you", but a public, dated record that makes a contradiction harder to conceal.

Enforcement belongs in continuous integration, not in a press release.

When a technical requirement is violated, the build should fail before a reader has to discover the problem. When something cannot be verified automatically, that limitation should be documented instead of hidden behind a reassuring sentence.

Ideally, the declaration and the verification are the same thing.

Where that is technically impossible, I want to say so explicitly.

A constitution doesn't make its author trustworthy. It doesn't eliminate contradictions, prevent every bad decision, or guarantee that a project will survive.

It does something narrower, and probably more useful: it makes the rules visible, the limits explicit, and some violations independently detectable.

That's a better starting point than another roadmap full of intentions.

*The contract is not that I will never change my mind. It's that I won't pretend I never did.*

---

*This article records the project's documented state as of 14 December 2026. It was prepared with AI assistance. The wording is assisted; the principles and responsibility for them are mine.*
