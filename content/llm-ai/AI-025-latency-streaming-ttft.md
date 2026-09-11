---
id: AI-025
tab: llm-ai
parent: AI-024
kind: topic
label: "Latency, Streaming & TTFT"
subtitle: ""
glyph: ⏱️
picture: A waiter who brings bread immediately so the wait for the main course feels short.
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-029, AI-026]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: b33d0ddb251d
link_reasons: [Prefill and decode costs are explained by what the cache holds., The same prefix caching that cuts cost also cuts time-to-first-token.]
---
## Memory Hooks

- **Time-to-first-token is the metric users feel**, not total generation time. Streaming changes perceived latency more than any optimisation of the model itself.
- **Generation is sequential** — output length drives latency almost linearly. Shortening the answer is a latency fix.

## Core Idea

Prefill (processing the prompt) is parallel and compute-bound; decode is sequential and memory-bandwidth-bound. Long contexts hurt prefill; long outputs hurt decode. Optimise the one that dominates your workload.

## Recognition Signals

- "it feels slow"
- real-time UX
- agent step latency

## Pitfalls

- Optimising the model when the actual cost is five sequential tool calls that could run in parallel.

## Practice

- Build a latency budget for an agent turn: retrieval, model, tools, and the parts that can overlap.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
