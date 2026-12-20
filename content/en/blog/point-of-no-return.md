---
title: "I Am Dismantling My Own Website"
lang: en
slug: point-of-no-return
entry: 6
date: 2026-12-12
updated: 2026-12-20
summary: "A technically sound website turned out to be the wrong thing. Why I'm dismantling it, what comes next, and how I'll know it failed."
og_image: "/og/point-of-no-return-en-v2.png"
og_image_alt: "The Point of No Return composition: a fractured rectangle crossed by a red crack against a dark grid."
translation_status: complete
translation_reviewed: true
tags: ["manifesto", "transformation"]
draft: false
layout: post.njk
---

![The Point of No Return composition: a fractured rectangle crossed by a red crack against a dark grid background.](/og/point-of-no-return-en.svg)

On November 7, I launched this website.

A little over a month later, I decided to dismantle it.

What's wrong with it? Technically, nothing. The build is clean. Performance budgets are met. There isn't a single byte of executable client-side JavaScript. The code is open source. Every check passed.

So why the fuck am I dismantling it?

Because you can do an excellent job implementing a fundamentally flawed idea. And no number of passing checks will fix that.

## I Was Building the Wrong Thing

The previous development plan consisted of 318 steps and 11 checkpoints. It took a considerable amount of time and effort. I don't consider that time wasted.

But at some point, I realized that instead of building an independent personal archive, I was building yet another showcase of myself.

Here's who I am. Here's what I can do. Here's what I've done. Here's why you should pay attention to me.

A fucking personal brand.

I'm increasingly disgusted by the idea of turning a human being into a product. By the necessity of constantly reminding everyone that you exist so you don't disappear from their feeds. By evaluating your thoughts, creativity, and even personal experiences in terms of their potential to generate attention, engagement, or revenue.

And here I am, someone who keeps talking about intellectual autonomy and independence, reproducing part of the very system I criticize.

Absurd, isn't it?

I could keep implementing the old plan and justify it by pointing to all the time I've already invested. But if I've realized I'm heading in the wrong direction, why the fuck would I continue?

Spend even more time justifying the time I've already spent?

## What Do I Actually Want to Build?

An independent territory of my own.

Not a portfolio. Not a personal brand. Not a cult of personality. Not another corporate landing page dressed up in black backgrounds, red typography, and punk aesthetics.

I want a small piece of the internet where I can build things, do research, experiment, criticize, create, make mistakes, reconsider my beliefs, and occasionally just exist.

Without having to turn every manifestation of my existence into something productive, useful, or commercially attractive.

Because, for fuck's sake, there's still a life to live.

I've tried to summarize the direction of this website in three sentences:

**BUILD FREEDOM. DESTROY DEPENDENCY. QUESTION EVERYTHING.**

I'm perfectly aware of how easy it is to write three grandiose sentences. Building something that actually lives up to them is a different matter.

These principles have to exist in the architecture of the website, not merely in its visual identity.

Otherwise, it's just another pile of marketing bullshit.

With a different aesthetic.

## 256 Stages

I've replaced the old plan with a new one: 256 stages, 16 phases, 16 checkpoints.

No, having a plan isn't an achievement in itself. I could write 4,096 steps, and that wouldn't make the website any better.

This is an experiment. I have no idea whether it will work.

### Principles

- User freedom must be an architectural property of the system, not a marketing promise.
- Intellectual autonomy matters more than loyalty to the author. I don't want people to believe me. I want them to be able to verify, challenge, and disprove what I say.
- Open-source code. Reproducible instructions. The ability to inspect how things work without taking my word for it.
- No monetization of human vulnerability. I have nothing against making money. I have a lot against exploiting people to make it.
- I have the right to earn money from my work. The reader has the right not to pay me a single cent.
- The right to leave. Download the materials, keep them locally, use open formats, fork the repository, and never come back.
- Every discovered and confirmed failure should become a reason to improve the system, not a reason to conceal the failure.
- Not everything has to be useful. Not everything has to solve a problem. Not everything has to justify its own existence.

That last point matters to me just as much as all the others.

### What Could Go Wrong?

A whole fucking lot.

I could spend time on this website that would be better spent developing other products. I could fail publicly. I could build a system so unnecessarily complicated that maintaining it would take more time than creating the things it was supposed to make possible.

I could start enjoying the process of ticking boxes and mistake that feeling for actual progress.

And there's a certain irony in the possibility that, while trying to build a territory of my own freedom, I might end up building another prison for myself.

Complete with documentation, tests, audits, and flawless CI.

I don't rule out any of these scenarios.

### When Do I Stop?

I need specific, measurable criteria for completing this experiment:

- 0 bytes of executable client-side JavaScript.
- 0 third-party network requests while reading.
- No more than 50 KiB of compressed HTML and active CSS per page, measured after Brotli compression.
- WCAG 2.2 AA as the accessibility target.
- Full support for Ukrainian and English.
- Reproducible builds within the documented environment.
- The ability to restore the website independently of its current hosting provider.
- The ability to fork the repository without asking my permission.

These are technical criteria. They matter, but there's another one that's probably more important than all of them combined.

At some point, I have to stop developing the website and start using it.

If I spend my time endlessly improving a tool for doing things instead of actually doing those things, I'll consider the experiment a failure.

Regardless of how technically impressive the result might be.

### What's Been Done So Far?

**64 out of 256 stages.**

Four of the sixteen phases are complete.

The first phase, which I called archaeology, established the baseline. I recorded the reference revision, created a checkpoint tag and a self-contained bundle of the repository history, preserved the exact bytes of the production website, compiled a registry of all 88 routes, inventoried the written content, captured a visual baseline, measured the website's technical characteristics, audited its dependencies, claims, and licenses, and developed a threat model.

The first checkpoint — **Nothing Lost** — was passed.

In other words, I hadn't built anything fundamentally new at that point. I'd documented what I was about to dismantle.

That distinction matters. I need to be able to restore the previous state of the system, but I also need to know whether I've actually improved it.

There's a perfectly reasonable chance I'll make some things worse than they were before I got involved.

I'd like to be able to prove that even when I'm personally convinced otherwise.

## Don't Announce Intentions. Publish Evidence.

This article is a deliberate exception to the editorial rule I intend to follow from now on.

Everything I've written here about the future of this website is still an intention. I don't want anyone, myself included, to mistake intentions for achievements.

From here on, I want to publish evidence of what I've actually done.

What worked. What didn't. Where I fucked up. Which of my beliefs failed to survive contact with reality. Which solutions turned out to be completely unnecessary.

The repository is public. The source code is distributed under the ISC license. The colophon documents the website's technical implementation. The manifesto describes its principles. The Now page records its current state.

These documents aren't guarantees that I'll always live up to what I've written. They're points of reference against which my decisions and actions can be checked.

If I contradict my own principles, it should be possible to prove it.

If I change my beliefs, I want to document why rather than erase the evidence that I once thought differently.

I don't want to build a monument to my own righteousness.

I want to build a system that allows me to be wrong, recognize that I'm wrong, and move on.

And if this website itself ever becomes an obstacle to my freedom, I want to be able to dismantle that, too.

Again.
