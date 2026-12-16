---
title: "Practice"
lang: en
updated: 2026-12-16
summary: "An engineering laboratory: experiments, technical research, measurements, architecture decisions, and cases — with method and evidence."
og_description: "An engineering laboratory: experiments, research, measurements, architecture decisions, and cases without embellishment."
intro: "This is an engineering laboratory, not a showcase. It holds experiments, technical research, measurements, and architecture decisions, along with project case studies: what worked, what broke, and what I learned."
empty_label: "No entries have been published yet."
draft: false
layout: list.njk
section: practice
---

Four kinds of material live in this section:

- **Experiments** — what I tested, with what method, what came out.
- **Technical research** — comparing approaches, examining tools, reproducible tests.
- **Measurements** — budgets, performance, accessibility: numbers with a method, not impressions.
- **Architecture decisions** — why this and not that, where the boundaries are, and what would break.

Project case studies remain part of the section — and keep their stable seven-part structure:

{% for section in strings[lang].case_sections %}- {{ section }}
{% endfor %}

Section rule: every entry has a reproducible method or links to evidence. Without evidence — it does not get published.
