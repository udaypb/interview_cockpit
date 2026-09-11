---
id: SD-023
tab: system-design
parent: SD-022
kind: topic
label: Redis
subtitle: ""
glyph: 🔴
picture: "A whiteboard by the door: instant to read and write, wiped if the building loses power."
tags: [technology, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 8a10f271d6ec
---
## Memory Hooks

- **Superpower**: sub-millisecond in-memory data structures — not just strings but sorted sets, which give you leaderboards, rate limiters and priority queues for free.
- **Disqualifier**: it is memory-bound and its persistence is best-effort; do not make it your source of truth for anything you cannot rebuild.

## Core Idea

Single-threaded command execution means atomic operations without locks. Sorted sets (ZSET) are the interview workhorse: ranked feeds, sliding-window rate limits, and time-ordered queues.

## Recognition Signals

- cache
- rate limiting
- leaderboard
- session store
- distributed lock (with care)

## Pitfalls

- Assuming Redis persistence is durable like a database.
- Big-key operations blocking the single thread.

## Practice

- Implement a sliding-window rate limiter with a ZSET and explain its memory cost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
