---
id: SD-062
tab: system-design
parent: SD-025
kind: topic
label: Partition & Clustering Key Design
subtitle: ""
glyph: 🧭
picture: "An aisle number that gets you there instantly, and shelf order once you arrive."
tags: [must-know]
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
seed_hash: 9a2173acf12e
---
## Memory Hooks

- **Partition key = which node. Clustering/sort key = order within it.** Write the queries first, then design the keys backwards from them.
- **One table per access pattern is normal here** — duplication is the design, not a smell.

## Core Idea

Single-partition reads are the only predictable operation, so the key pair must encode both the lookup and the ordering the application needs. Anything else becomes a scan.

## Recognition Signals

- "design the table for X"
- time-series data
- per-user feeds

## Pitfalls

- Unbounded partitions that grow forever — bucket by time to cap them.

## Practice

- Design keys for a per-user notification feed with "last 50, newest first".

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
