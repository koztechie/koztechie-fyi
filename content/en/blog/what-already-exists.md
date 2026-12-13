---
title: "What already exists — and what doesn't."
lang: en
slug: what-already-exists
entry: 9
date: 2026-12-13
updated: 2026-12-13
summary: "A checked inventory: nine products examined, eleven search queries, three tools tested — what exists, what I could not find, and what I do not claim."
og_image: "/img/what-already-exists.png"
og_image_alt: "The C02 matrix on a light background: the headline «What already exists — and what doesn't.» with the subtitle «Five checked products. Four properties. None of them is ours — ours is not built yet.» A table of five products (augur, SilverDecisions, Calibrate, Decision Journal AI, Decision Log) against four properties (offline, export, calibration, exit); four status symbols are used and a legend below explains each. doubtbrick. is not in the matrix: the product does not exist yet. Dates 2026-12-13 and 2027-06-13 in the footer."
translation_status: complete
tags: ["doubtbrick"]
draft: false
layout: post.njk
---

![The C02 matrix on a light background: the headline «What already exists — and what doesn't.» with the subtitle «Five checked products. Four properties. None of them is ours — ours is not built yet.» A table of five products (augur, SilverDecisions, Calibrate, Decision Journal AI, Decision Log) against four properties (offline, export, calibration, exit); four status symbols are used and a legend below explains each. doubtbrick. is not in the matrix: the product does not exist yet. Dates 2026-12-13 and 2027-06-13 in the footer.](/img/what-already-exists.png)

*13 December 2026 — doubtbrick. — status: intent, not a release*

I don't want to claim I'm solving a problem before checking whether someone has already solved it. So here's what I found. This is a checked inventory, not a competitive analysis, and certainly not proof that anything here is missing from the world.

## What I checked

On **13 December 2026**, I examined nine products, ran eleven search queries against GitHub and Codeberg, and **actually tested three tools** against the same synthetic scenario. I also collected twenty public descriptions of the problem and nine direct requests concerning locality, privacy, export, or over-analysis.

Everything below can be traced to files in `research/`. If I couldn't verify something, I say so. I don't fill gaps with assumptions.

## What exists

**Forecasting and scoring.** `augur` is a terminal-based forecasting journal licensed under MIT. I installed it in 1.4 seconds; each action took about 130 ms. It reports Brier score, log score, Brier skill, reliability, resolution, Wilson intervals, and an exact Murphy decomposition. It also exports JSON in an open format. It does not compare alternatives. I calculated the weighted scores separately and entered them as a note.

**Decision logging.** Decision Log runs locally and requires no account. It walks the user through claim, outside view, and forecast, then displays a Brier score and calibration curve. Probability is entered using a slider, with no numeric input field. My automation couldn't set the intended 65%, so the saved value was 50%. That's a real difference in input precision, not merely a limitation of the automation.

**Decision modelling.** SilverDecisions is free, licensed under LGPL-3.0, requires no account, supports two criteria, and exports to PNG, SVG, and PDF. I couldn't enter my scenario because its first node is created by right-clicking on a canvas, and my automation cannot click by coordinates. **That's a limitation of my tooling, not of the product.** A person using a mouse can do it.

**Calibration tracking.** Calibrate (iOS) and Decision Journal AI both describe themselves as tools for comparing stated confidence with what actually happened. Decision Journal AI also includes an AI coach. Its listed pricing ranges from $5 to $75 per month after a free beta.

## What I couldn't find in the sample

None of the three tools I actually tested supports **weighted comparison**. Two are forecasting journals: they accept a claim and let the user record a forecast. SilverDecisions builds decision trees. That's a different model, not an equivalent implementation of the same thing.

I found no product in the sample that publishes a **decision receipt** containing a formula version, canonical serialisation, and an independent verifier that does not share code with the calculation engine.

I also found no **exit protocol**. Several products let users export their data. None provides a printed manual that lets someone continue using the method without the application.

These are findings about the products I checked. They are not claims about every product that exists.

## What I do not claim

- **I do not claim to be first, unique, or the only one.** The sample contains nine product records and three tested tools. It's a convenience sample, not a representation of the market. Four of the nine requests came from a single source. The material spans 2018–2026.
- **I do not claim there is demand.** Eighteen of the twenty problem descriptions provide no evidence that the person was actively looking for a tool. Of the nine direct requests, only one asks about readiness.
- **I do not claim the product exists.** It doesn't. doubtbrick. is an intent, not a release. The matrix image deliberately leaves it out. I'm not going to put checkmarks next to features nobody has built.

**Unconfirmed hypotheses — kept separate from the findings:** I think three things could make doubtbrick. meaningfully different: calibration that audits itself, a reproducible decision receipt, and an exit protocol. I've documented each hypothesis alongside its nearest competitor and a specific way to prove it wrong in `research/differentiation.md`. Their current status is **not falsified**. That does not mean confirmed.

## The ask

If you know a product that belongs in this inventory but isn't here, tell me its name. I'm particularly interested in tools that combine weighted comparison with decision history and outcome tracking.

I'm not asking anyone to take my word for it. I'd rather have someone disprove a claim now than publish it as fact and discover later that it was wrong.

---

*Written with AI assistance during preparation. No AI runs in the product. Checked 13 December 2026. Next re-check: 13 June 2027.*

**Free software, not free labour.**

**A tool. Not a master.**
