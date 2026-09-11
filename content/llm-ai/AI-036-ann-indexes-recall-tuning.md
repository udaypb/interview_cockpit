---
id: AI-036
tab: llm-ai
parent: AI-011
kind: topic
label: ANN Indexes & Recall Tuning
subtitle: ""
glyph: 🕸️
picture: "A shortcut network through the shelves — fast, and occasionally it walks past the right book."
tags: [technology]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 7ea81463c7ef
---
## Memory Hooks

- **HNSW trades recall for speed via a tunable parameter (efSearch).** Recall is a dial you choose, not a guarantee you get.
- **Measure recall against exact search on a sample** before trusting the index.

## Core Idea

Approximate nearest neighbour indexes make billion-scale search feasible by not visiting every vector. The engineering task is picking the recall/latency point and re-checking it as the corpus grows.

## Recognition Signals

- large corpora
- vector DB selection
- "retrieval got worse as we added documents"

## Pitfalls

- Assuming index defaults are appropriate for your recall requirements.

## Practice

- Measure recall@10 of your ANN index against brute force on 1,000 sampled queries.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
