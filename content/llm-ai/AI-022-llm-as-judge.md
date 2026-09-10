---
id: AI-022
tab: llm-ai
parent: AI-019
kind: topic
label: LLM-as-Judge
subtitle: ""
glyph: ⚖️
picture: "A second model marking the first one's homework, with a rubric taped to the desk."
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: a2da61ae0589
---
## Memory Hooks

- **A judge needs a rubric and its own validation** — measure judge-vs-human agreement before you trust a single score it produces.
- **Known biases: position, verbosity, self-preference.** Randomise order, control length, avoid judging with the same model family where you can.

## Core Idea

Judges scale subjective evaluation where no programmatic metric exists. They are themselves a model with error, so they need calibration against human labels and periodic re-validation.

## Recognition Signals

- subjective quality at scale
- pairwise comparison of variants

## Pitfalls

- Reporting judge scores as ground truth with no human agreement number attached.

## Practice

- Design a judge rubric plus its validation plan for answer helpfulness.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
