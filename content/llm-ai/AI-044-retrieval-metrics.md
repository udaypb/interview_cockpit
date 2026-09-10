---
id: AI-044
tab: llm-ai
parent: AI-021
kind: topic
label: Retrieval Metrics
subtitle: ""
glyph: 📏
picture: "Marking the search results, not the essay written from them."
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Recall@k asks: did we fetch the evidence at all?** Start there, because generation and reranking cannot use a document that never arrived.
- **MRR and nDCG ask: how high did useful evidence appear?** Rank quality matters when context space is scarce and users/models read the top first.

## Core Idea

Retrieval evaluation needs query→relevant-document pairs, which is the labelling work most teams skip. It is also the highest-leverage eval to build, because retrieval bounds the whole system.

## Recognition Signals

- RAG quality work
- chunking or embedding changes
- reranker justification

## Pitfalls

- Optimising nDCG while recall@k is the actual constraint.

## Practice

- Label 50 query→document pairs and set a recall@5 baseline.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
