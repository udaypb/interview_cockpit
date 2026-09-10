---
id: AI-043
tab: llm-ai
parent: AI-020
kind: topic
label: Component vs End-to-End Metrics
subtitle: ""
glyph: 🔬
picture: Testing each instrument as well as listening to the orchestra.
tags: [must-know]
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
seed_hash: 67c3d70b7390
---
## Memory Hooks

- **End-to-end tells you IF it broke; component metrics tell you WHERE.** Measure retrieval recall, tool-selection accuracy and generation quality separately or you will debug blind.
- **Retrieval recall caps everything downstream.** If the right chunk is not in context, no prompt fixes the answer.

## Core Idea

A pipeline needs per-stage observability. Isolating stages turns "quality dropped" into "recall@5 fell from 0.9 to 0.7 after the chunking change".

## Recognition Signals

- multi-stage systems
- regression investigations
- agent debugging

## Pitfalls

- One aggregate score that moves for unknowable reasons.

## Practice

- List the metric you would attach to each stage of your RAG pipeline.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
