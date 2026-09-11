---
id: SD-011
tab: system-design
parent: SD-008
kind: topic
label: Replication & Partitioning
subtitle: ""
glyph: 🧬
picture: "Copies of a ledger in several branches, plus a rule for which branch owns which pages."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: [SD-012, SD-050, SD-035]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 09386105cdbd
link_reasons: [How partitions are assigned so adding a node moves only 1/N of the keys., Partitioning only works if the key spreads load — this is where it fails., Partitioning is the primary lever for write throughput.]
---
## Memory Hooks

- **Replication is for availability and read scale; partitioning (sharding) is for write scale and data size.** Confusing the two is a common interview stumble.
- **The shard key is the whole design** — pick it wrong and you get hot shards and cross-shard transactions, and no amount of hardware saves you.

## Core Idea

Leader-follower replication gives read scale with replication lag; multi-leader and leaderless buy write availability at the price of conflict resolution. Partitioning splits the keyspace; range partitioning gives efficient scans but risks hotspots, hashing spreads load but destroys scan locality.

## Recognition Signals

- "how do you scale this to 10x writes"
- "what is your shard key"
- celebrity/hot-key problems

## Pitfalls

- Sharding by something monotonic like timestamp — all writes land on one shard.

## Practice

- Choose and defend a shard key for a chat app, then explain what breaks for a group with 1M members.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
