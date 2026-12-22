---
title: "Projects"
lang: en
layout: page.njk
updated: 2026-12-22
summary: "Project registry: current status, purpose, source code, licensing, limitations, and available evidence."
og_title: "Projects — koztechie"
og_description: "A factual registry of koztechie projects: what exists, what is in progress, what has stopped, and what can actually be verified."
translation_status: complete
draft: false
---

A registry of projects I'm involved with: active, in progress, unfinished, and discontinued.

Each entry states what exists, what does not, who can access the code, and what evidence is available. Status is not a marketing label. A plan is not a product, a public repository is not proof that the software works, and a passing test is not proof of universal reliability.

If something does not exist, I'll say so.

## koztechie.fyi

- **Status:** active.
- **What it is:** an independent authorial space and archive of texts, testimony, experiments, decisions, and dead code. Not a portfolio, SaaS landing page, or marketing funnel.
- **License:** ISC for the site code. Published texts, poetry, photographs, and other original materials remain under copyright.
- **Code:** <a href="https://github.com/koztechie/koztechie-fyi" rel="me">koztechie/koztechie-fyi</a> — public repository.
- **Limitations:** static site with zero executable client-side JavaScript, no accounts, and no behavioural analytics. Designed to remain usable on older hardware and slow connections. Google Search Console is a limited exception for technical indexing.
- **Evidence:** local pre-commit checks, CI quality gates on pull requests, build and size-budget checks, deployment provenance, and post-deploy production checks. The workflows, scripts, and contracts are in the public repository.

The site is built to make its claims inspectable. A passing gate proves only what that gate actually checks.

## NICHLYST

- **Status:** active — the main project.
- **What it is:** a narrative game for Android about memory, listening, and preserving human testimony. The player maintains an archive, listens to stories, and decides what to record, conceal, or refuse.
- **License:** no public license.
- **Code:** not published.
- **Limitations:** all locations, countries, and characters are fictional. The game contains themes of war and trauma. Gameplay progress is stored locally on the device; notification delivery and crash reporting involve external services, as described in the privacy policy.
- **Evidence:** the [game page](/en/nichlyst/) documents the concept, gameplay, and current development status. The [privacy policy](/en/nichlyst/privacy/) describes data handling. Neither page is a substitute for a public build or independent testing.

The game is still in development. No release date has been announced.

## cascade

- **Status:** in progress. Submitted to the Relate by Neo4j hackathon in December 2026. External practitioner review is pending.
- **What it is:** a change-impact graph for e-commerce catalogs. It maps dependencies and shows the potential blast radius of a proposed change before that change reaches the catalog.
- **License:** MIT.
- **Code:** <a href="https://github.com/koztechie/cascade" rel="me">koztechie/cascade</a> — public repository.
- **Limitations:** evaluated against a controlled synthetic benchmark of 20 scenarios. No live integrations or automatic catalog updates. The demo store is a separate environment, not a production integration.
- **Evidence:** the benchmark matched the expected findings and plans across three methods. A mutation registry recorded 23 injected defects; 22 were rejected by a gate. The submission, demonstration video, and accompanying article document the work.

These results describe a controlled benchmark. They do not establish performance on arbitrary production catalogs.

## doubtbrick.

- **Status:** concept — not a release.
- **What it is:** a proposed tool for making decisions under uncertainty without becoming dependent on the tool itself.
- **License:** none. There is no code to license.
- **Code:** does not exist.
- **Limitations:** the product has not been implemented. Functions described in the research are hypotheses, not existing features. There is no working prototype.
- **Evidence:** no software evidence. That is part of the current status. The available work consists of three research posts: [existing solutions and the market](/en/blog/what-already-exists/), [the constitution](/en/blog/software-needs-a-constitution/), and [the principles](/en/blog/thinking-is-not-a-service/).

A concept is not a product. Publishing a name and a set of principles does not change that.

## Svitlogics

- **Status:** discontinued. Archived in the [project cemetery](/en/cemetery/svitlogics/).
- **What it was:** an independent tool for analysing disinformation and manipulation, developed for a hackathon.
- **License:** not specified in the repository.
- **Code:** <a href="https://github.com/koztechie/svitlogics" rel="me">koztechie/svitlogics</a> — public repository. The separate private development source was not published.
- **Limitations:** development has stopped. No new features or maintenance are planned.
- **Evidence:** the [epitaph](/en/cemetery/svitlogics/) records the project's history, the reasons for discontinuation, and what came out of the work.

A finished project does not necessarily mean a successful product. This one did not find sufficient demand and did not win the competition. Both facts belong in the record.
