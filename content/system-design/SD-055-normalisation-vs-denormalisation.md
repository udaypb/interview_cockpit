---
id: SD-055
tab: system-design
parent: SD-017
kind: topic
label: Normalisation vs Denormalisation
subtitle: ""
glyph: 🧩
picture: One master copy versus pre-assembled kits on every shelf.
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Normalise to protect writes; denormalise to speed reads** — one source of truth reduces update bugs, copied data reduces joins.
- **Denormalised data is a cache with ownership problems** — once you duplicate a field, you own invalidation, backfills, and disagreement between copies.

## Core Idea

Normalisation removes duplication so updates touch one place; denormalisation duplicates so reads touch one place. Fan-out-on-write feeds are the classic denormalised design, and the celebrity account is its classic failure.

## Recognition Signals

- feed design
- "reads are slow because of joins"
- NoSQL modelling

## Pitfalls

- Denormalising before measuring, then discovering the join was never the bottleneck.

## Practice

- Design a feed both ways (fan-out on write vs read) and say where each breaks.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
