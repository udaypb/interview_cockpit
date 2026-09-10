---
id: SD-061
tab: system-design
parent: SD-024
kind: topic
label: Consumer Groups & Delivery Semantics
subtitle: ""
glyph: 📬
picture: "Each lane assigned to exactly one worker, with a bookmark showing how far they read."
tags: [must-know]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 9965533c64a5
---
## Memory Hooks

- **At-least-once is the default, so consumers must be idempotent.** Exactly-once exists but only within the Kafka transaction boundary.
- **Commit the offset AFTER processing, not before.** Before = at-most-once and silent data loss.

## Core Idea

Consumers in a group divide partitions between them and track offsets. Rebalancing on membership change pauses consumption, and offset-commit timing is what determines your delivery guarantee.

## Recognition Signals

- "did we process it twice"
- consumer lag alerts
- reprocessing history

## Pitfalls

- More consumers than partitions — the extras sit idle forever.

## Practice

- Explain how to reprocess last week's events without double-charging anyone.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
