---
id: AI-026
tab: llm-ai
parent: AI-024
kind: topic
label: Cost Control & Caching
subtitle: ""
glyph: 💰
picture: "A meter that ticks on every token, and a shortcut that skips the meter entirely."
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [SD-019, AI-006, AI-047]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 7415cc443377
link_reasons: ["Same instinct as backend caching, applied to tokens instead of rows.", Cost is dominated by what you chose to put in the context., Most traffic is easy; routing is how you stop paying frontier prices for it.]
---
## Memory Hooks

- **Prompt caching on a stable prefix is the biggest single lever** — put fixed instructions first and variable content last so the prefix stays cacheable.
- **Route by difficulty**: a small model for the 80% of easy traffic, escalate the rest. Cheaper and usually faster.

## Core Idea

Cost scales with tokens in × price plus tokens out × (higher) price, multiplied by every agent step. Controls: caching, model routing, output length limits, batching offline work, and pruning context aggressively.

## Recognition Signals

- "this is too expensive to launch"
- scaling from prototype to production

## Pitfalls

- Putting a timestamp at the top of every prompt and destroying all prefix cache hits.

## Practice

- Take an agent at $0.40/session and list four changes to get it under $0.10.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
