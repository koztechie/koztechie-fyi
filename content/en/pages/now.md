---
title: "Now"
lang: en
layout: now.njk
updated: 2026-12-09
summary: "What I'm working on: wrapping up my entry for the Relate by Neo4j hackathon, this website, and my narrative game NICHLYST."
og_description: "My /now page. A quick update on what I'm working on right now."
translation_status: complete
draft: false
season: "December 2026"
working_on:
  - label: "Relate by Neo4j Hackathon"
    url: "https://github.com/koztechie/cascade"
    detail: "— submitted my entry for the hackathon (deadline 11 December): a change-impact graph for e-commerce catalogs, designed around an e-commerce catalog manager reviewing a planned change. I added a narrow two-CSV import into a separate local store, with source provenance and structural context coverage, plus a CLI to compare two proposals and export Markdown/JSON reviews. A controlled 20-case synthetic benchmark matched all expected findings and plans across three methods; external practitioner review remains pending. The sample's price-floor case and relationship context are synthetic; there are no live integrations or automatic catalog updates, and the demo store remains separate. The submission, video and dev.to article are public; I'm making final corrections before the deadline. After submitting I ran a second audit: the gates now re-read numbers nobody had checked before (the store sha, the input CSV's SHA-256, the benchmark summary against its raw JSON), and the mutation registry records 23 injected defects — 22 rejected by a gate, one shown to be behaviour-preserving, control run green. Added a viewer at a direct URL with no sign-up: GitHub Pages publishes exactly two files."
  - label: "koztechie.fyi"
    url: "/en/"
    detail: "— released R3.0 to production through GitHub Actions: required static and measured gates, post-deploy smoke, and G-01 passed. Closed a design-system gap: defined the attention hierarchy for page types, added regression gates, and expanded reflow review to 19 routes at three viewport widths. The manual AT audit remains separate and unfinished. I adopted a new master transformation plan (256 stages, 16 phases): the old 318-step plan is removed from the repository, and its unfinished obligations will be transferred by the first phase — archaeology and baseline capture."
  - label: "NICHLYST"
    url: "/en/nichlyst/"
    detail: "— resolved the four P0 contradictions in the story architecture: endings keep to the credibility rules the scenario itself sets; every ending declares its terminality, so a physical death cannot be followed by more play; the Day 25 refusal really closes the route it promises to seal; and events keep physical reality, subjective experience, archival testimony and the outside world apart. That re-opened the postscript arc (Days 16–40) behind the Day-15 epilogue, fixed save persistence across relaunches, and added forty-four author-canon chapters to the lore bible: the Node's origin, the Archivist's appointment, why he never leaves the cellar, the Directorate's four-line strategy, Myrne's spatial model, the war chronology, the network's three-layer scale, the lower archive's layered origin, Myrne's pre-war identity, the occupation's internal frictions, Sovira and the Karsk Directorate, the technological level, Day 1's first record, Day 2's courier handoff, Day 3's child of the crater, Day 4's deserter, Day 5's trust audit, Day 6's threshold, Day 7's sanitary audit, Day 8's disposal accord, Day 9's legacy, Day 10's evacuation, Day 11's offer of the clerk, Day 12's breach, Day 13's ruin, Day 14's echo, Day 15's final choice, Day 16's inventory of ash, Day 16's catalog contract, Day 17's window with Taras, Day 31's chorus, the farewell as settlement, the empty corner of Day 18, the dream that enters the register, and the note through the hatch of Day 19, and what the patrol finds, and the flour receipt, and the chair and its history of Day 20, the seam of Day 21, and heat, moisture and the mind, and the signal and its confirmation, and where the battery came from, and the trade at the grille, and the verdict's scope of Day 23. All 107 tests pass; next, the game page and press kit."
---
