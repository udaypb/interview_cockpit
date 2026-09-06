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
last_updated: 2026-09-06
---
## Memory Hooks

- **Small model first, escalate on low confidence or explicit difficulty signals.** Most traffic is easy; paying frontier prices for it is a choice.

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
