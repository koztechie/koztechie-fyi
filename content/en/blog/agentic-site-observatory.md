---
title: "What an Agentic Website Actually Exposes"
lang: en
slug: agentic-site-observatory
entry: 12
date: 2026-12-23
summary: "In-browser file-level checks for public agentic sites: a consent card before the call and an open report format with honest limits."
translation_status: complete
tags: ["agentic-web", "open-source", "hackathon", "web-agents"]
signoff: "free_software"
draft: false
layout: post.njk
---

*23 December 2026 — koztechie.*

Lists of agentic websites go stale the day they are published. Conformance checkers live in the command line. And the answer to a simple question — "what does this site actually send when it is called?" — exists nowhere.

That question is what I built **Agentic Site Observatory** for, an entry to the Open Agentic Web Challenge.

## The problem

The open agentic web specification ships a directory of sites, but it is a manual list: it does not show whether a site works right now, whether its manifest is readable from a foreign origin, and what a cross-site call actually sends.

The official `check_site.mjs` answers pass/fail — and that is the right answer to its own question. But it answers in terms of conformance, not in terms of a caller: what breaks for the one who is about to connect.

I was interested in the other side: seeing the full picture before pressing "Call".

## What I built

The core loop: paste a URL, the site reads the target's public agent files **in your browser**, and a report of 12 checks streams in about a second. Then capability cards (arguments, owner, effect, conditions), a consent card with the exact payload, one cross-site call, an answer tagged with provenance, and a JSON export.

The site is itself a two-agent network: a coordinator greets the visitor, an auditor executes the grounded action `website_analyze_site`, and every check streams back as an event. The report is the result of executing the action, not model-generated text.

The consent card is my favourite part. Before the call you see the exact recipient, payload, effect and key routing. Nothing is sent until you press the button. After the call, the answer arrives tagged with `origin`, `network`, `agent`.

## Honest limits

This is the most important paragraph, and I will not soften it.

**Our checks are file-level.** They mirror the Stage-1 logic of the specification, but they do not replace the official run: the authoritative result is `check_site.mjs`, and we do not execute it in the browser. Every `OBS-*` code in the report is our own diagnostics with a pointer to the official rule it mirrors; nothing is relabelled.

**`Conformance is not trust; consent is not safety.`** The report states facts, conditions and consequences — never a verdict about safety. When a fact cannot be established, the status is `UNVERIFIED`, not a guessed pass or fail.

**Limits we state openly:** a full SSRF shield is not possible in the browser — we reject obvious private addresses and say so; if a manifest declares several networks, this release checks the first one and reports the declared-vs-checked counts; the model in the demo is a deterministic mock badged `MOCK LLM`, while the invocation itself is real.

## What went into the open component

The report format is a standalone component in the repository: `components/report-format/` with the specification, a machine-readable JSON Schema, four real examples (three from fixtures, one from a live network run) and a parser with zero imports — copy the file into your project and it works.

To keep the numbers off the ceiling, I ran our report through all 187 sites in the specification's directory: 184 produced a full report (98%), 17 had at least one FAIL, 2,208 checks in total. The raw log lives in the repository — it can be verified.

## Where to look

- Repository: https://github.com/koztechie/agentic-site-observatory — the live site, the video (1:53) and all materials are linked from its README; the video is also on the hackathon's Devpost submission.

The project is new: first commit on 19 December 2026, within the hackathon's submission period.

*This article was prepared with AI assistance. The facts, numbers and limits come from verified runs and the repository. The position is mine.*
