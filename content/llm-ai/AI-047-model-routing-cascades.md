---
id: AI-047
tab: llm-ai
parent: AI-026
kind: topic
label: Model Routing & Cascades
subtitle: ""
glyph: 🚏
picture: "A triage nurse: most cases handled at the desk, the hard ones sent upstairs."
tags: [pattern]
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

- **Small model first, escalate on uncertainty** — easy traffic should not pay frontier prices. Route up only when confidence, risk, or task type demands it.
- **Routing needs a judge signal** — classifier, heuristic, eval score, or self-check decides escalation. Without a signal, a cascade is just random cost shifting.

## Core Idea

A cascade routes by difficulty, using a cheap model for the bulk and a strong one for the tail. The engineering question is the routing signal — classifier, confidence, or a verifier on the cheap output.

## Recognition Signals

- cost pressure at scale
- latency-sensitive products
- mixed-difficulty traffic

## Pitfalls

- Routing on input length rather than actual difficulty.

## Practice

- Design a cascade and state the routing signal plus its false-negative cost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
