---
id: SD-040
tab: system-design
parent: SD-038
kind: topic
label: Numbers To Know & Capacity Maths
subtitle: ""
glyph: 🔢
picture: "A cheat card in your pocket: memory nanoseconds, disk milliseconds, ocean hundreds of milliseconds."
tags: [framework, must-know]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 19c6b1f5d34b
---
## Memory Hooks

- **The ladder** — L1 ~1ns, RAM ~100ns, SSD ~100µs, disk seek ~10ms, same-datacentre RTT ~0.5ms, cross-continent RTT ~100-150ms. Everything else is arithmetic.
- **1M users × 10 actions/day ≈ 115 RPS average, and peak is ~3-5x average.** Do this conversion out loud; it takes ten seconds and buys enormous credibility.

## Core Idea

Back-of-envelope maths turns hand-waving into engineering. Storage per record × records per day × retention gives you the number that decides whether you shard at all.

## Recognition Signals

- Immediately after requirements, and again before choosing a datastore

## Pitfalls

- Designing for peak with average numbers.
- Forgetting replication multiplies storage by 3.

## Practice

- Compute daily storage and peak RPS for a photo-sharing app with 10M DAU.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
