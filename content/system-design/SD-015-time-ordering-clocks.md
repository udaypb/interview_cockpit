---
id: SD-015
tab: system-design
parent: SD-008
kind: topic
label: "Time, Ordering & Clocks"
subtitle: ""
glyph: ⏰
picture: "Two wall clocks in different rooms that disagree, and a numbered logbook that does not."
tags: [senior-signal, underrated]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: []
order: 70
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 500e0a72e6ca
---
## Memory Hooks

- **Never order events by wall clock across machines** — clock skew is real and NTP jumps backwards. Use logical clocks (Lamport) or vector clocks for causality.
- **Last-write-wins silently loses data** — it is a conflict-resolution policy, not a correctness guarantee.

## Core Idea

Without a global clock, "happened before" is only knowable through causality tracking. Logical and vector clocks encode that ordering; hybrid clocks (as in CockroachDB/Spanner) combine physical time with logical counters.

## Recognition Signals

- conflict resolution
- event ordering
- multi-master writes

## Pitfalls

- Assuming timestamps from different servers are comparable.

## Practice

- Describe a data-loss scenario caused purely by last-write-wins with skewed clocks.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
