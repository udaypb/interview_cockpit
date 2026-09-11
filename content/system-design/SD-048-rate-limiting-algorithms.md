---
id: SD-048
tab: system-design
parent: SD-007
kind: topic
label: Rate Limiting Algorithms
subtitle: ""
glyph: 🪣
picture: A bucket filling at a steady drip that you can scoop from in bursts.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 19ae31e51fec
---
## Memory Hooks

- **Token bucket allows bursts; leaky bucket smooths output; sliding window log is exact but memory-hungry; fixed window is cheap but lets 2x through at the boundary.**
- **Name the boundary flaw of fixed windows** — it is the detail that separates a memorised answer from an understood one.

## Core Idea

All rate limiters trade accuracy against memory and coordination cost. Distributed limiting adds the question of whether counters are per-node (cheap, loose) or shared in Redis (accurate, a round trip).

## Recognition Signals

- "protect the API"
- "prevent abuse"
- tiered API plans

## Pitfalls

- Per-node counters silently allowing N× the intended limit across N servers.

## Practice

- Implement a sliding-window limiter with a Redis sorted set and state its memory cost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
