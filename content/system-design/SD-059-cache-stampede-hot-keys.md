---
id: SD-059
tab: system-design
parent: SD-019
kind: topic
label: Cache Stampede & Hot Keys
subtitle: ""
glyph: 🐘
picture: One popular key expires and ten thousand requests charge the database at once.
tags: [trap, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: true
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 4661cc6476f2
---
## Memory Hooks

- **Jitter the TTLs, coalesce concurrent misses behind one fetch, or refresh early in the background.** All three are worth naming.
- **Uniform TTLs set at deploy time expire together** — that is a self-inflicted stampede on every rollout.

## Core Idea

A stampede is a correlated-miss problem: the cache removes its own protection at exactly the moment demand is highest. Request coalescing (single-flight) is the cheapest robust fix.

## Recognition Signals

- "the database fell over when the cache expired"
- flash-sale traffic

## Pitfalls

- Only adding a bigger cache instead of fixing the correlation.

## Practice

- Protect a single hot product page at 50k rps through a cache expiry.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
