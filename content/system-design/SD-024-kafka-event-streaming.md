---
id: SD-024
tab: system-design
parent: SD-022
kind: topic
label: Kafka & Event Streaming
subtitle: ""
glyph: 🌊
picture: "A conveyor of numbered crates that everyone can read at their own pace, and nobody removes."
tags: [technology, high-frequency, must-know]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-032, SD-027, SD-035, SD-060]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 5f9c525d4390
link_reasons: [The durable buffer between accepting work and doing it., The consumers that turn the log into derived state., A log absorbs write bursts the database cannot take directly., "The partition key is Kafka's shard key, with the same skew risk."]
---
## Memory Hooks

- **A partitioned, ordered, replayable log — not a queue.** Consumers hold offsets; the log keeps the data. Replay is the feature that changes architectures.
- **Ordering is per partition only.** If you need per-user ordering, the user id is your partition key. This is the single most-asked Kafka detail.

## Core Idea

Kafka decouples producers from consumers in time as well as space, absorbs bursts, and lets you add new consumers that reprocess history. The costs are at-least-once delivery (so consumers must be idempotent) and partition-count decisions that are painful to change later.

## Recognition Signals

- "decouple these services"
- "handle traffic spikes"
- CDC/event sourcing
- fan-out to many consumers

## Pitfalls

- Assuming global ordering across partitions.
- Too few partitions capping consumer parallelism forever.

## Practice

- Design an order pipeline where each user's events stay ordered but total throughput still scales.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
