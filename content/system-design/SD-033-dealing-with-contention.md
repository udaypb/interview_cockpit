---
id: SD-033
tab: system-design
parent: SD-030
kind: topic
label: Dealing With Contention
subtitle: ""
glyph: 🎟️
picture: "One concert seat, ten hands reaching — exactly one must close on it."
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-026, SD-052, SD-066]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 905e9db1c374
link_reasons: [Isolation levels decide which anomalies survive your transaction., "The distributed answer, with the lease-expiry caveat.", "The choice itself, decided by how often conflicts actually occur."]
---
## Memory Hooks

- **Optimistic (version check) when conflict is rare; pessimistic (lock) when it is common.** Say which and why.
- **A conditional write in the database beats a distributed lock** whenever you can express it that way — one round trip, no lease expiry problem.

## Core Idea

Contention is resolved either by serialising access (locks, single-partition ownership) or by detecting conflict at commit (compare-and-set, transactions). Distributed locks add lease expiry and fencing problems that a database transaction simply does not have.

## Recognition Signals

- ticket/seat booking
- inventory decrement
- "two users click at the same time"

## Pitfalls

- Read-then-write without a version check — the classic lost update.

## Practice

- Design seat reservation with holds that expire, and defend your concurrency control.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
