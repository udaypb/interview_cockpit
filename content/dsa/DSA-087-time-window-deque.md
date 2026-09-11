---
id: DSA-087
tab: dsa
parent: DSA-060
kind: topic
label: Time-Window Deque
subtitle: ""
glyph: 🎟️
picture: A ticket queue where anything stamped more than five minutes ago is torn off the front.
tags: [design]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-006, DSA-043]
order: 50
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 2f45a1453609
link_reasons: ["Identical loop, with time on the axis instead of array index.", Bucketing by second turns the unbounded stream into a fixed-width window.]
---
## Memory Hooks

- **Bolt #5 — bounded recent history.** Push timestamps on the back; pop from the front while the front is older than the window. Amortised O(1).
- **This is a sliding window over time rather than over indices** — same grow-right/shrink-left loop, different axis.

## Complexity & Derivation

- **Typical time:** Amortised O(1) per event.
- **Typical space:** O(events in the window), or O(buckets) if bucketed.
- **Quick derivation:** Each event is pushed once and popped once when it expires, so total work is linear in events.

## Core Idea

Because timestamps arrive in non-decreasing order, expiry is always from the front, so a deque keeps exactly the live events with no scanning. Fixed-capacity variants use a circular buffer instead.

## Recognition Signals

- "hit counter"
- "rate limiter"
- "moving average from a data stream"
- "last N seconds"

## Pitfalls

- Storing every event when only a per-second count is needed — bucket by second to bound memory.

## Practice

- Design Hit Counter (LC 362)
- Logger Rate Limiter (LC 359)
- Moving Average from Data Stream (LC 346)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
