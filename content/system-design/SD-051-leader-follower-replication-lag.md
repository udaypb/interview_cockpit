---
id: SD-051
tab: system-design
parent: SD-011
kind: topic
label: Leader-Follower & Replication Lag
subtitle: ""
glyph: 🕰️
picture: A head office ledger and branch copies that are always a few minutes behind.
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: distributed-systems
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Sync buys durability with latency; async buys speed with risk** — semi-sync is the middle: wait for one follower, not all of them.
- **Lag creates stale reads and failover holes** — replicas are not just read capacity; they are delayed copies. Always ask how far behind they can be.

## Core Idea

A single leader accepts writes and streams a log to followers. Failover requires choosing a new leader and risks losing un-replicated writes — which is precisely why quorums and consensus exist.

## Recognition Signals

- read scaling
- "what happens when the primary dies"
- RPO/RTO discussions

## Pitfalls

- Ignoring split-brain during failover — two leaders accepting writes.

## Practice

- Walk through a primary failover and name exactly what data can be lost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
