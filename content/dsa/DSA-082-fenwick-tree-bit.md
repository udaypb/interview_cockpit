---
id: DSA-082
tab: dsa
parent: DSA-081
kind: topic
label: Fenwick Tree (BIT)
subtitle: ""
glyph: 🌴
picture: "A ladder where each rung covers a power-of-two block, so you climb by clearing one bit at a time."
tags: [structure, rare]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-10
seed_hash: 4c47bb722688
---
## Memory Hooks

- **Twenty lines, and the whole thing is `i += i & -i` going up and `i -= i & -i` coming down.** That idiom is the entire data structure.
- **Prefer it over a segment tree for plain prefix sums** — far less code, same O(log n), and much harder to get wrong under time pressure.

## Complexity & Derivation

- **Typical time:** O(log n) per prefix query and per point update.
- **Typical space:** O(n).
- **Quick derivation:** Each index covers a block the size of its lowest set bit, so clearing or adding that bit walks at most log n blocks.

## Core Idea

Each index stores the aggregate of a block whose length is its lowest set bit, so any prefix decomposes into O(log n) disjoint blocks. It handles prefix-style aggregates (sums, counts) but not arbitrary ones like range-min.

## Recognition Signals

- "prefix sum with point updates"
- "count inversions"
- "count smaller to the right"

## Pitfalls

- Using it for range minimum — BIT cannot do non-invertible aggregates; that needs a segment tree.

## Practice

- Range Sum Query - Mutable (LC 307)
- Count of Smaller Numbers After Self (LC 315)
- Reverse Pairs (LC 493)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
