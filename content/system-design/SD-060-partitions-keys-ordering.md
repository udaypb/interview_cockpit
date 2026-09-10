---
id: SD-060
tab: system-design
parent: SD-024
kind: topic
label: "Partitions, Keys & Ordering"
subtitle: ""
glyph: 🔑
picture: Numbered lanes; everything for one customer always uses the same lane.
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 4465f5554e65
---
## Memory Hooks

- **Ordering is guaranteed per partition, never across the topic.** Need per-user ordering? Partition by user id.
- **Partition count caps consumer parallelism and is painful to raise** (it rehashes key→partition mapping). Choose with headroom.

## Core Idea

The partition is the unit of ordering, parallelism and retention. Key selection therefore decides both correctness (ordering) and load distribution, exactly like a shard key.

## Recognition Signals

- "events arrived out of order"
- "scale consumers"
- per-entity sequencing

## Pitfalls

- Assuming global ordering.
- A key so skewed that one partition lags forever.

## Practice

- Design topic and key layout for order events that must stay ordered per customer.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
