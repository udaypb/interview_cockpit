---
id: SD-054
tab: system-design
parent: SD-014
kind: topic
label: Circuit Breakers & Load Shedding
subtitle: ""
glyph: 🔌
picture: A fuse that blows on purpose so the house does not burn.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: a9aef78cc257
---
## Memory Hooks

- **Closed → open → half-open.** Trip on an error-rate threshold, fail fast while open, then probe with a trickle before closing.
- **Shedding is choosing who to fail.** Drop low-priority traffic to keep checkout working — degraded on purpose beats down by accident.

## Core Idea

Failing fast preserves the caller's threads and gives the failing dependency room to recover. Load shedding makes the degradation deliberate and prioritised rather than random.

## Recognition Signals

- resilience questions
- "how do you prevent cascading failure"
- SLO discussions

## Pitfalls

- A breaker with no half-open probe, so it never recovers without a deploy.

## Practice

- Choose what to shed first for an e-commerce site at 3x expected load.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
