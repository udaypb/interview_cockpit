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
last_updated: 2026-09-06
---
## Memory Hooks

- **It is not about sorted arrays, it is about monotonic predicates** — if you can write an `isOk(x)` that is false-false-false-true-true-true, you can binary search it even with no array in sight.
- **Find the boundary, not the value** — write every binary search as "leftmost x where isOk(x)". One template kills the whole family and eliminates off-by-one panic.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
