---
id: SD-056
tab: system-design
parent: SD-018
kind: topic
label: B-Tree vs LSM Tree
subtitle: ""
glyph: 🌲
picture: "A tidy filing cabinet you edit in place, versus a stack of dated notebooks compacted later."
tags: [senior-signal, underrated]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: d053b83ec9c6
---
## Memory Hooks

- **B-tree: read-optimised, updates in place. LSM: write-optimised, append + compact later.**
- **LSM buys write throughput and pays with read amplification and compaction spikes.** That trade explains Cassandra/RocksDB versus Postgres/MySQL.

## Core Idea

B-trees keep data sorted on disk and update pages in place, giving predictable reads. LSM trees batch writes in memory and flush sorted runs, giving sequential writes at the cost of merging on read and background compaction.

## Recognition Signals

- "why is Cassandra good at writes"
- storage engine choice
- write-heavy workloads

## Pitfalls

- Ignoring compaction as an operational cost — it competes with live traffic for IO.

## Practice

- Choose an engine for a metrics store and for a banking ledger, and defend both.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
