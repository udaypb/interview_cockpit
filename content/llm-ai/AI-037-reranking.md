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
last_updated: 2026-09-09
---
## Memory Hooks

- **Retrieve wide (top 50) with a cheap bi-encoder, rerank narrow (top 5) with a cross-encoder.** The cross-encoder reads query and document together, which is why it is both better and too slow to run on everything.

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
