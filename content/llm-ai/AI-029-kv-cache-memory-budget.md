---
id: AI-029
tab: llm-ai
parent: AI-004
kind: topic
label: KV Cache & Memory Budget
subtitle: ""
glyph: 🧊
picture: A growing scratchpad the model keeps so it never re-reads what it already processed.
tags: [senior-signal, underrated]
memory_technique: dual-coding
difficulty: hard
source: ai-fundamentals
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: bf19f16be9f8
---
## Memory Hooks

- **Without a KV cache, generating token n re-processes all n−1 tokens.** With it, each new token is O(n) instead of O(n²) — that is why the cache exists at all.
- **The cache is the memory bottleneck in serving**, and it grows with batch size × context length. That is why long contexts reduce how many requests fit on a GPU.

## Core Idea

Cached key/value tensors let decoding reuse prior computation. Serving throughput is therefore governed by memory for the cache, not just raw compute — which is what makes batching and context length a capacity trade.

## Recognition Signals

- "why is long context expensive"
- inference cost questions
- serving capacity

## Pitfalls

- Treating context length as purely a price-per-token issue rather than a memory-per-request one.

## Practice

- Explain why doubling context length can halve the number of concurrent requests a GPU serves.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
