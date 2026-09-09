---
id: DSA-042
tab: dsa
parent: DSA-005
kind: topic
label: Opposite-End Squeeze
subtitle: ""
glyph: 🤏
picture: Two hands closing on a sorted ruler from both ends.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **Each move must provably change the answer in one direction** — that is why sortedness is required, and why you can discard the pair you just left.

## Complexity & Derivation

- **Typical time:** O(n) after any required sort; O(n log n) total if sorting is part of the solution.
- **Typical space:** O(1) beyond output for pointer-only scans.
- **Quick derivation:** Each pointer moves monotonically and never rewinds, so total pointer moves are bounded by the array length.

## Core Idea

On sorted input, moving the left pointer strictly increases the sum and the right strictly decreases it, so every pair is eliminated in constant time and the scan is O(n).

## Recognition Signals

- sorted + target
- "container with most water"
- "3Sum"

## Pitfalls

- Forgetting to skip duplicates in 3Sum, producing repeated triples.

## Practice

- Two Sum II
- 3Sum
- Container With Most Water

## Practice Questions

### Core

- [x] [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)
- [ ] [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)
- [ ] [Container With Most Water](https://leetcode.com/problems/container-with-most-water/)

### Stretch

- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
