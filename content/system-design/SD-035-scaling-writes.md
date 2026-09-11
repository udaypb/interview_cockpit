---
id: SD-035
tab: system-design
parent: SD-030
kind: topic
label: Scaling Writes
subtitle: ""
glyph: ✍️
picture: "Many tills instead of one, plus a habit of batching small purchases."
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-011, SD-024]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["Writes cannot be cached away, so sharding is the main lever.", Buffering and batching smooths bursts the store cannot absorb live.]
---
## Memory Hooks

- **Shard, batch, or absorb** — split the keyspace, combine small writes, or put a queue in front of bursts. Most write-scaling answers are one of those three.
- **Hot keys beat average throughput** — the system fails at the busiest partition, not at the global QPS number. Always ask what key gets hammered.

## Core Idea

Writes cannot be cached away, so scaling them means either splitting the keyspace or reducing write count. Absorbing with a log lets you smooth spikes at the cost of write visibility delay.

## Recognition Signals

- high-volume ingestion
- metrics/telemetry
- "black friday spike"

## Pitfalls

- Sharding by a key with skew (celebrity users, today's date) and creating a hot partition.

## Practice

- Design metric ingestion at 1M writes/sec and state where batching happens.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
