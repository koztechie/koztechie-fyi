---
title: "What already exists — and what doesn't."
lang: en
slug: what-already-exists
entry: 9
date: 2026-12-13
updated: 2026-12-20
summary: "Nine products, eleven GitHub/Codeberg searches, three tested tools: what exists, what I couldn't verify, and what I refuse to claim about doubtbrick."
og_image: "/img/what-already-exists.png"
og_image_alt: "The C02 comparison matrix on a light background. Headline: «What already exists — and what doesn't.» Subtitle: «Five checked products. Four properties. None of them is ours — ours is not built yet.» Five products — augur, SilverDecisions, Calibrate, Decision Journal AI, and Decision Log — compared across four properties: offline use, export, calibration, and exit. Four status symbols and a legend explain the results. doubtbrick. is deliberately absent because it does not exist yet. The footer shows 13 December 2026 and 13 June 2027."
translation_status: complete
tags: ["doubtbrick"]
signoff: "a_tool"
draft: false
layout: post.njk
---

![The C02 comparison matrix on a light background. Headline: «What already exists — and what doesn't.» Subtitle: «Five checked products. Four properties. None of them is ours — ours is not built yet.» Five products — augur, SilverDecisions, Calibrate, Decision Journal AI, and Decision Log — compared across four properties: offline use, export, calibration, and exit. Four status symbols and a legend explain the results. doubtbrick. is deliberately absent because it does not exist yet. The footer shows 13 December 2026 and 13 June 2027.](/img/what-already-exists.png)

*13 December 2026 — doubtbrick. — status: intent, not a release*

I don't want to claim I'm solving a problem before checking whether someone has already solved it. So I checked. Here's what I found.

This is an inventory of products and evidence, not a competitive analysis. It is not proof that a particular feature, approach, or combination of features doesn't exist elsewhere.

## What I checked

On **13 December 2026**, I examined nine products, ran eleven searches across GitHub and Codeberg, and **tested three tools against the same synthetic scenario**.

I also collected twenty public descriptions of the problem and nine direct requests concerning local operation, privacy, data export, or over-analysis.

The comparison matrix below shows five products and four properties. It is a deliberately limited view of the wider inventory, not a complete representation of everything I examined.

The underlying material is available in `research/`. If I couldn't verify something, I say so. I don't fill gaps with assumptions.

## What already exists

**Forecasting and scoring.** `augur` is a terminal-based forecasting journal licensed under MIT. I installed it in 1.4 seconds; individual actions took about 130 ms. It reports Brier score, log score, Brier skill, reliability, resolution, Wilson intervals, and an exact Murphy decomposition. It also exports JSON in an open format.

What it doesn't do is compare alternatives. I calculated the weighted scores separately and recorded them in a note.

**Decision logging.** Decision Log runs locally and requires no account. It guides the user through a claim, an outside view, and a forecast, then displays a Brier score and calibration curve.

Probability is entered with a slider. There is no numeric input field. My automation couldn't set the intended 65%, so the saved value was 50%. That's a limitation of the available input mechanism, not a minor cosmetic detail: the recorded forecast was different from the one I intended.

**Decision modelling.** SilverDecisions is free software licensed under LGPL-3.0. It requires no account, supports two criteria, and exports to PNG, SVG, and PDF.

I couldn't enter my scenario because creating the first node requires right-clicking on a canvas, and my automation cannot click at arbitrary coordinates. **That's a limitation of my testing setup, not of SilverDecisions.** A person using a mouse can do it.

**Calibration tracking.** Calibrate (iOS) and Decision Journal AI both describe themselves as tools for comparing stated confidence with actual outcomes. Decision Journal AI also includes an AI coach. Its listed pricing ranges from $5 to $75 per month after a free beta.

These products address parts of the problem. That doesn't automatically make them equivalent to one another or to what I'm considering building.

## What I couldn't find in this sample

None of the three tools I actually tested supports **weighted comparison**.

Two are forecasting journals: they accept a claim and let the user record a forecast. SilverDecisions builds decision trees. These are different approaches to different parts of the problem, not interchangeable implementations of the same method.

I also found no product in this sample that publishes a **decision receipt** containing all three of the following:

- a versioned calculation formula;
- canonical serialisation of the inputs and result;
- an independent verifier that does not share code with the calculation engine.

Nor did I find an **exit protocol** in the sense I mean here: a printed manual that allows someone to continue using the method without the application.

Several products support data export. That's useful, but exporting data and being able to leave the application without losing the method are two different things.

These are findings about the products I checked. They are not claims about every product that exists.

## What I do not claim

- **I do not claim to be first, unique, or the only one.** The inventory contains nine product records, but only three tools were tested directly. This is a convenience sample, not a representative survey of the market. Four of the nine requests came from a single source. The collected material spans 2018–2026.
- **I do not claim there is demand.** Eighteen of the twenty problem descriptions provide no evidence that the person was actively looking for a tool. Of the nine direct requests, only one asks about readiness.
- **I do not claim the product exists.** It doesn't. doubtbrick. is an intent, not a release. The comparison matrix deliberately leaves it out. I'm not going to put checkmarks next to features nobody has built.

### Hypotheses, not findings

I think three things could make doubtbrick. meaningfully different:

1. Calibration that audits itself.
2. A reproducible decision receipt.
3. An exit protocol.

I've documented each hypothesis in `research/differentiation.md`, alongside its nearest competitor and a specific way to prove it wrong.

Their current status is **not falsified**. That does not mean confirmed, validated, or even likely to survive implementation.

A hypothesis that cannot be disproved is not much use to me.

## What I'd like you to check

If you know a product that belongs in this inventory but isn't here, tell me its name.

I'm particularly interested in tools that combine weighted comparison, decision history, and outcome tracking. A product that covers only one of these areas is still relevant if it changes the comparison.

I'm not asking anyone to take my word for it. I'd rather have someone disprove a claim now than have me publish it as fact and discover later that it was wrong.

---

*Prepared with AI assistance. No AI runs inside the product. Research checked on 13 December 2026. Next scheduled re-check: 13 June 2027.*

**Free software, not free labour.**

