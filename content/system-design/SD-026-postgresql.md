---
id: SD-026
tab: system-design
parent: SD-022
kind: topic
label: PostgreSQL
subtitle: ""
glyph: 🐘
picture: "The reliable filing cabinet that turns out to also do JSON, search and geo."
tags: [technology, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: fe1478e013b3
---
## Memory Hooks

- **Superpower**: ACID transactions plus genuinely broad capability — JSONB, full-text, PostGIS, and now vectors via pgvector. Boring and correct.
- **Disqualifier**: single-writer by default; scaling writes means sharding, which you have to build or buy.

## Core Idea

MVCC gives readers non-blocking snapshots. Know the isolation levels — read committed is the default and does not prevent write skew; serializable does, at a throughput cost.

## Recognition Signals

- transactional integrity
- complex queries and joins
- "just use Postgres" is often the right senior answer

## Pitfalls

- Ignoring connection limits — every connection is a backend process; use a pooler.

## Practice

- Explain a write-skew bug that read-committed allows and serializable prevents.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
