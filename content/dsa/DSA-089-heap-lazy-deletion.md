---
id: DSA-089
tab: dsa
parent: DSA-060
kind: topic
label: Heap + Lazy Deletion
subtitle: ""
glyph: 🗑️
picture: "A leaderboard where outdated scores are not erased, just ignored when they surface at the top."
tags: [design, underrated]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: [DSA-013, DSA-014]
order: 70
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: f479db757017
link_reasons: [Same heap; the addition is tolerating stale entries because heaps cannot delete from the middle., The other way to keep a running statistic when entries change.]
---
## Memory Hooks

- **Bolt #7 — running best when entries can change or be removed.** Heaps cannot delete from the middle, so you do not: push the new value and discard stale tops on read.
- **Validate at the top, not at the source.** Keep the authoritative value in a map; when you peek, pop anything whose heap value disagrees with the map.

## Complexity & Derivation

- **Typical time:** O(log n) amortised per operation.
- **Typical space:** O(operations) worst case, since stale entries linger.
- **Quick derivation:** A stale entry is popped at most once and never re-pushed, so its cost amortises across the operations.

## Core Idea

Lazy deletion trades memory for time: the heap may hold obsolete entries, but each is popped at most once, so amortised cost stays O(log n) and you avoid a bespoke indexed heap.

## Recognition Signals

- "stock price fluctuation"
- "design Twitter feed"
- running max/min where values update
- task scheduler with cancellation

## Pitfalls

- Forgetting the map check and returning a stale maximum.
- Unbounded growth if stale entries are never popped — trigger cleanup on read.

## Practice

- Stock Price Fluctuation (LC 2034)
- Design Twitter (LC 355)
- Single-Threaded CPU (LC 1834)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
