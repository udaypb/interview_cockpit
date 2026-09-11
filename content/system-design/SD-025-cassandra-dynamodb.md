---
id: SD-025
tab: system-design
parent: SD-022
kind: topic
label: Cassandra & DynamoDB
subtitle: ""
glyph: 🗃️
picture: "A warehouse with numbered aisles: instant if you know the aisle, hopeless if you must search every one."
tags: [technology]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 80c86652eade
---
## Memory Hooks

- **Partition key decides everything.** Query by it and you get predictable single-digit-millisecond reads; query without it and you are scanning.
- **Wide-column = one row per partition, sorted by clustering key** — perfect for time series and per-user feeds.

## Core Idea

These are horizontally scalable, high-availability stores built on consistent hashing and tunable quorum. They trade ad-hoc querying and joins for predictable performance at scale.

## Recognition Signals

- massive write throughput
- time-series/event data
- per-entity feed reads
- multi-region availability

## Pitfalls

- Designing a hot partition (e.g. all writes keyed on today's date).
- Expecting secondary indexes to behave like SQL ones.

## Practice

- Design a DynamoDB table for a user activity feed; state PK, SK and the exact queries served.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
