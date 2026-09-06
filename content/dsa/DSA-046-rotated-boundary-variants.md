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
last_updated: 2026-09-06
---
## Memory Hooks

- **One half is always still sorted — find which, then decide if the target lives there.** That single test drives every rotated-array problem.
- **Write every search as "leftmost index where isOk is true".** One template removes the off-by-one panic from the entire family.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
