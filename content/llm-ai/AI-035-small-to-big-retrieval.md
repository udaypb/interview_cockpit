---
id: AI-035
tab: llm-ai
parent: AI-010
kind: topic
label: Small-to-Big Retrieval
subtitle: ""
glyph: 🔍
picture: "Search by the sentence, hand over the whole paragraph."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Match small, answer big** — retrieve precise chunks, then return the parent section/document so the model gets enough surrounding context.
- **One chunk size cannot serve two masters** — small chunks improve matching; large chunks improve sufficiency. Small-to-big separates those jobs.

## Core Idea

Embedding a small span keeps the vector semantically focused; expanding to its parent at return time gives the model enough surrounding context to answer. Decoupling the two removes the usual size compromise.

## Recognition Signals

- answers that are correct but incomplete
- structured docs with headings

## Pitfalls

- Returning parents so large they dominate the context window.

## Practice

- Implement sentence-level indexing with section-level return and compare on your eval set.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
