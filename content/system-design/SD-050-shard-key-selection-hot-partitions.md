---
id: SD-050
tab: system-design
parent: SD-011
kind: topic
label: Shard Key Selection & Hot Partitions
subtitle: ""
glyph: 🔥
picture: Ten checkouts open and every shopper queuing at the same one.
tags: [must-know, trap]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 169ae73b602a
---
## Memory Hooks

- **Monotonic keys (timestamp, auto-increment) send all writes to one shard.** So does the celebrity user. Both are the same bug: skew.
- **Fixes: hash the key, add a random suffix for hot entities, or split the hot key across sub-partitions and merge on read.**

## Core Idea

The shard key determines both load distribution and which queries stay single-partition. Cross-shard queries and transactions are the expensive failure mode of a bad choice, and resharding later is painful.

## Recognition Signals

- "scale writes 10x"
- "what is your partition key"
- celebrity problem

## Pitfalls

- Choosing a key that spreads load but forces every read to fan out across all shards.

## Practice

- Pick a shard key for chat messages, then explain what breaks for a 1M-member group.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
