---
id: DSA-047
tab: dsa
parent: DSA-013
kind: topic
label: K-Way Merge
subtitle: ""
glyph: 🪢
picture: "K sorted queues feeding one conveyor, a referee always picking the smallest head."
tags: [pattern, revisit, weak, must-know]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 20
status: yellow
last_reviewed: 2026-09-09
next_review: 2026-09-16
review_count: 2
review_streak: 1
interval_days: 7
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **One candidate per list** — the heap holds only the current head from each stream, never the whole data. That is why the space is k, not N.
- **Pop one, push its successor** — every output advances exactly one list. The heap is the tournament table for the next smallest item.

## Complexity & Derivation

- **Typical time:** O(N log k), where N is total items and k is the number of sorted streams.
- **Typical space:** O(k) for the heap, plus output.
- **Quick derivation:** Each output item causes one heap pop and usually one replacement push; heap height is log k.

## Core Idea

Pushing only the current head of each list keeps the heap at size k, giving O(N log k) to merge N total elements — strictly better than concatenate-and-sort.

## Recognition Signals

- "merge k sorted lists"
- "smallest range covering all lists"
- external sorting

## Pitfalls

- Pushing entire lists into the heap and losing the k-space advantage.

## Practice

- Merge K Sorted Lists
- Kth Smallest Element in a Sorted Matrix
- Smallest Range Covering Elements from K Lists

## Practice Questions

### Core

- [x] [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/)
- [ ] [Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/)

### Stretch

- [ ] [Find K Pairs with Smallest Sums](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-09-09 | orange | 3d |  |
| 2026-09-09 | yellow | 7d |  |
