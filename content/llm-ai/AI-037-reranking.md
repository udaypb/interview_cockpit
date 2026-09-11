---
id: AI-037
tab: llm-ai
parent: AI-011
kind: topic
label: Reranking
subtitle: ""
glyph: 🥇
picture: "A second, slower judge who reads the shortlist properly before ranking it."
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Retrieve wide, rerank narrow** — cheap bi-encoder gets top 50; cross-encoder spends attention on the top few and orders them better.
- **Reranking cannot resurrect missing evidence** — first-stage recall still matters. The reranker only rearranges what retrieval already found.

## Core Idea

Two-stage retrieval separates recall from precision: stage one must not miss the answer, stage two must put it first. This is usually the single biggest quality win available in a RAG pipeline.

## Recognition Signals

- "the right chunk is retrieved but ranked 12th"
- precision complaints

## Pitfalls

- Adding a reranker without budgeting its latency, then blaming the model for slowness.

## Practice

- Add a reranker and report the change in both recall@5 and p95 latency.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
