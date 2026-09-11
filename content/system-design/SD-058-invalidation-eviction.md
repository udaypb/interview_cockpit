---
id: SD-058
tab: system-design
parent: SD-019
kind: topic
label: Invalidation & Eviction
subtitle: ""
glyph: 🧨
picture: A desk that quietly throws away whatever you have not touched lately.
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
last_updated: 2026-09-11
seed_hash: d21b835744a0
---
## Memory Hooks

- **TTL is the blunt tool; explicit invalidation is precise and fragile; versioned keys sidestep both.** Bumping a version in the key makes stale entries unreachable and lets them expire naturally.
- **LRU is the default, LFU for skewed popularity, TTL-only for data that ages.** Say which and why.

## Core Idea

Invalidation is hard because the cache does not know when the source changed. Event-driven invalidation (or CDC) is the robust answer; versioned keys are the cheap one.

## Recognition Signals

- "how do you keep the cache fresh"
- "a user saw old data"

## Pitfalls

- Invalidating on write but not on the admin path that also mutates the record.

## Practice

- Design invalidation for a page updated by both a user and a batch job.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
