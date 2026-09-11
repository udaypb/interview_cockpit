---
id: AI-031
tab: llm-ai
parent: AI-006
kind: topic
label: Lost in the Middle
subtitle: ""
glyph: 🕳️
picture: A long letter where only the opening and the closing actually get read.
tags: [trap, must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: e1ad8b6c0045
---
## Memory Hooks

- **Attention is strongest at the beginning and end of the context.** Instructions first, the decisive evidence last, filler in the middle if anywhere.
- **More context can lower accuracy.** Retrieving 20 chunks instead of 5 often makes answers worse, not better — dilution is real.

## Core Idea

Positional effects mean placement is a design decision, not an implementation detail. Reranking to put the best evidence closest to the question is a cheap, large win.

## Recognition Signals

- long documents
- many retrieved chunks
- "quality dropped when we increased top-k"

## Pitfalls

- Measuring retrieval recall only, never whether the model actually used the retrieved span.

## Practice

- Reorder a RAG prompt for position and measure the difference on your eval set.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
