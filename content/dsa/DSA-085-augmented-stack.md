---
id: DSA-085
tab: dsa
parent: DSA-060
kind: topic
label: Augmented Stack
subtitle: ""
glyph: 🥞
picture: Every plate carries a sticky note saying the smallest plate below it.
tags: [design]
memory_technique: dual-coding
difficulty: easy
source: neetcode
trap: false
links: [DSA-015]
order: 30
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 81cd1723f288
link_reasons: [Both cache an answer alongside the frame instead of rescanning the stack.]
---
## Memory Hooks

- **Bolt #3 — carry the answer up with each frame.** Store (value, min-so-far) per entry instead of recomputing. Push and pop both stay O(1).
- **When a query is "the best among everything currently in here", augment rather than scan.**

## Complexity & Derivation

- **Typical time:** O(1) push, pop and the aggregate query.
- **Typical space:** O(n) — one cached aggregate per frame.
- **Quick derivation:** Each frame stores the aggregate for the prefix beneath it, so a pop restores the previous answer with no recomputation.

## Core Idea

A stack already gives O(1) push/pop; the extra invariant is that each frame caches the aggregate for the prefix beneath it, so popping automatically restores the previous answer with no bookkeeping.

## Recognition Signals

- "min stack"/"max stack"
- "O(1) retrieve minimum"
- stack with a range or increment operation

## Pitfalls

- Storing one global min — it is wrong after a pop. The min must be per-frame.

## Practice

- Min Stack (LC 155)
- Design a Stack With Increment Operation (LC 1381)
- Maximum Frequency Stack (LC 895)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
