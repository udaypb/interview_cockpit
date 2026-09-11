---
id: DSA-010
tab: dsa
parent: DSA-009
kind: topic
label: Binary Search
subtitle: ""
glyph: ✂️
picture: "Tearing a phone book in half, again and again, never reading a page you do not need."
tags: [pattern, must-know, high-frequency]
memory_technique: dual-coding
difficulty: easy
source: algomonster
trap: false
links: [DSA-012, DSA-013]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: d33f6e5c56b0
link_reasons: [Sorting is what manufactures the monotonic order binary search needs., "Both exploit order, but a heap only promises the extreme while search needs the whole ordering."]
---
## Memory Hooks

- **It is not about sorted arrays, it is about monotonic predicates** — if you can write an `isOk(x)` that is false-false-false-true-true-true, you can binary search it even with no array in sight.
- **Find the boundary, not the value** — write every binary search as "leftmost x where isOk(x)". One template kills the whole family and eliminates off-by-one panic.

## Complexity & Derivation

- **Typical time:** O(log n) over a sorted array or monotonic answer range.
- **Typical space:** O(1) iterative; O(log n) if written recursively.
- **Quick derivation:** Every check halves the remaining candidate interval, so n candidates become n/2, n/4, ... until one remains.

## Core Idea

Each comparison discards half the remaining candidates, giving O(log n). The requirement is not sortedness per se but that the answer space is monotonic with respect to your check.

## Recognition Signals

- "sorted"/"rotated sorted"
- "in O(log n)"
- "minimum capacity/speed such that..."
- answer is a number in a known range

## Pitfalls

- `mid = (l + r) / 2` overflowing in fixed-width languages — use `l + (r - l) / 2`.
- Infinite loop from a boundary update that does not shrink the range.

## Practice

- Binary Search
- Search in Rotated Sorted Array
- Find Minimum in Rotated Sorted Array
- Koko Eating Bananas
- Median of Two Sorted Arrays

## Practice Questions

### Warm-up

- [ ] [Binary Search](https://leetcode.com/problems/binary-search/)

### Core

- [ ] [Search Insert Position](https://leetcode.com/problems/search-insert-position/)
- [ ] [First Bad Version](https://leetcode.com/problems/first-bad-version/)
- [ ] [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

### Stretch

- [ ] [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
