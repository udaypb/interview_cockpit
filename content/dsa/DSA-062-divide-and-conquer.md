---
id: DSA-062
tab: dsa
parent: DSA-029
kind: topic
label: Divide and Conquer
subtitle: ""
glyph: ⚔️
picture: "Split the problem in half, solve each half independently, then pay a merge cost to combine the answers."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-030]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
link_reasons: [Both split into subproblems; DP is the case where the splits repeat and can be cached.]
---
## Memory Hooks

- **Not DP** — divide and conquer splits into *independent* subproblems (no shared overlapping state to memoise); if subproblems overlap, that's DP instead.
- **Master theorem shortcut** — `T(n) = a*T(n/b) + O(n^d)`; compare `d` to `log_b(a)` to eyeball the total complexity without deriving it from scratch.

## Complexity & Derivation

- **Typical time:** Often O(n log n) when work is split evenly with O(n) merge work; use the recurrence for exact bounds.
- **Typical space:** O(log n) stack for balanced recursion, plus any merge buffers.
- **Quick derivation:** Write T(n) = aT(n/b) + f(n), then compare merge work per level across log n levels.

## Core Idea

Break the input into independent halves, recursively solve each, then combine the two sub-answers with a merge step whose cost determines the overall complexity (classic examples: merge sort, quickselect, closest pair of points).

## Recognition Signals

- "merge sort," "kth largest," "closest pair," "count inversions"
- The answer for the whole range can be computed from the answers of the left half, right half, and a bounded-cost merge across the midpoint

## Pitfalls

- Confusing this with DP — if solving the left and right halves requires revisiting the *same* subproblem multiple times, you want memoisation (DP), not plain divide and conquer.

## Practice

- Merge Sort
- Kth Largest Element in an Array
- Count of Smaller Numbers After Self

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Practice Questions

### Core

- [ ] [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/)
- [ ] [Sort List](https://leetcode.com/problems/sort-list/)
- [ ] [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)

### Stretch

- [ ] [Reverse Pairs](https://leetcode.com/problems/reverse-pairs/)
