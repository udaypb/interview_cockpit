---
id: AI-045
tab: llm-ai
parent: AI-022
kind: topic
label: Judge Validation & Bias
subtitle: ""
glyph: ⚖️
picture: Marking the marker before trusting the marks.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: ff9f7a28c84a
---
## Memory Hooks

- **Report judge-vs-human agreement or the score means nothing.** Cohen's kappa on a labelled sample; re-check when you change the judge model.
- **Known biases: position, verbosity, self-preference.** Randomise order, control for length, prefer a different model family than the one being judged.

## Core Idea

A judge is a model with its own error distribution. Treating its output as ground truth imports that error silently into every decision you make from it.

## Recognition Signals

- subjective quality at scale
- A/B comparison of prompts or models

## Pitfalls

- Using the same model to generate and to judge, then reporting a win.

## Practice

- Validate a judge on 100 human-labelled examples and report agreement.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
