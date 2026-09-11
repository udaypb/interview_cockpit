---
id: DSA-046
tab: dsa
parent: DSA-010
kind: topic
label: Rotated & Boundary Variants
subtitle: ""
glyph: 🔄
picture: A phone book someone cut once and swapped the halves.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: c9e19dd386ba
---
## Memory Hooks

- **One half is always still sorted — find which, then decide if the target lives there.** That single test drives every rotated-array problem.
- **Write every search as "leftmost index where isOk is true".** One template removes the off-by-one panic from the entire family.

## Complexity & Derivation

- **Typical time:** O(log n) over a sorted array or monotonic answer range.
- **Typical space:** O(1) iterative; O(log n) if written recursively.
- **Quick derivation:** Every check halves the remaining candidate interval, so n candidates become n/2, n/4, ... until one remains.

## Core Idea

Rotation preserves local monotonicity: comparing mid against the endpoints reveals which side is ordered, so the halving invariant survives.

## Recognition Signals

- "rotated sorted array"
- "first/last position of element"
- "find peak"

## Pitfalls

- Duplicates break the "which half is sorted" test — worst case degrades to O(n).

## Practice

- Search in Rotated Sorted Array
- Find Minimum in Rotated Sorted Array
- Find First and Last Position

## Practice Questions

### Core

- [ ] [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)
- [ ] [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)
- [ ] [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/)

### Stretch

- [ ] [Find Peak Element](https://leetcode.com/problems/find-peak-element/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
