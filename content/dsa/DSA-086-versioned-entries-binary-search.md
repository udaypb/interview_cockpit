---
id: DSA-086
tab: dsa
parent: DSA-060
kind: topic
label: Versioned Entries + Binary Search
subtitle: ""
glyph: 🕰️
picture: "Each key keeps a dated logbook, and you binary search the dates for the last entry at or before your timestamp."
tags: [design, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-010, DSA-046]
order: 40
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 4fb4e869a66e
link_reasons: [The read is a predecessor search over the per-key history., "You need the floor-boundary template, not the exact-match one."]
---
## Memory Hooks

- **Bolt #4 — point-in-time reads.** Append (timestamp, value) per key, never overwrite. Reads binary search for the newest entry ≤ the requested time.
- **Appends keep the list sorted for free**, which is what makes the binary search legal without any sorting step.

## Complexity & Derivation

- **Typical time:** O(1) set, O(log n) get for n versions of that key.
- **Typical space:** O(total writes) — history is never discarded.
- **Quick derivation:** Appends arrive in time order so the per-key list is already sorted; a get is a predecessor search over it.

## Core Idea

Immutable append-only history per key turns "what was the value at time T" into a predecessor search — O(1) writes, O(log n) reads, and the full history retained.

## Recognition Signals

- "time based key-value store"
- "snapshot"/"version"
- "value at time T"

## Pitfalls

- Binary searching for an exact match instead of the floor — the exact timestamp usually is not present.

## Practice

- Time Based Key-Value Store (LC 981)
- Snapshot Array (LC 1146)
- Online Election (LC 911)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
