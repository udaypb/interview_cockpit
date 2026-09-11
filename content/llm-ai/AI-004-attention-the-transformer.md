---
id: AI-004
tab: llm-ai
parent: AI-002
kind: topic
label: Attention & the Transformer
subtitle: ""
glyph: 👁️
picture: Every word in the sentence looking at every other word and deciding who matters.
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: hard
source: ai-fundamentals
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: cf52b0892149
---
## Memory Hooks

- **Query, Key, Value = "what am I looking for / what do I offer / what do I contribute".** Attention is a soft dictionary lookup, weighted by relevance.
- **Cost is quadratic in sequence length** — doubling context roughly quadruples attention compute. That single fact explains context limits, chunking, and why long contexts are expensive.

## Core Idea

Self-attention lets each position build a representation weighted by every other position, which is what captures long-range dependencies. Multiple heads attend to different relationships in parallel; stacked layers build increasingly abstract features.

## Recognition Signals

- "explain how an LLM works"
- context window trade-offs
- latency questions

## Pitfalls

- Saying attention is O(n) — the quadratic term is usually the point of the question.

## Practice

- Explain attention to a backend engineer in 90 seconds without using the word "transformer".

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
