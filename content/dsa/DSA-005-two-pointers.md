---
id: DSA-005
tab: dsa
parent: DSA-002
kind: topic
label: Two Pointers
subtitle: ""
glyph: 👉👈
picture: "Two fingers walking toward each other along a sorted ruler, squeezing out the answer."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: easy
source: algomonster
trap: false
links: [DSA-012, DSA-017]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: dc56ec44bdd0
link_reasons: ["Opposite-direction pointers are only valid on sorted input, so sorting is the usual precondition.", Fast and slow pointers are the same idea applied to a structure with no indices.]
---
## Memory Hooks

- **Only works on order** — opposite-direction two pointers requires sorted (or palindromic) input, because each move must *provably* change the answer in one direction.
- **Same-direction = read/write** — the slow pointer is where you write, the fast pointer is what you read. That is the whole in-place removal family.

## Complexity & Derivation

- **Typical time:** O(n) after any required sort; O(n log n) total if sorting is part of the solution.
- **Typical space:** O(1) beyond output for pointer-only scans.
- **Quick derivation:** Each pointer moves monotonically and never rewinds, so total pointer moves are bounded by the array length.

## Core Idea

When the input has order, moving one pointer strictly increases the candidate and moving the other strictly decreases it. That monotonicity means you never need to revisit a pair, so O(n²) pair enumeration collapses to O(n).

## Recognition Signals

- sorted array + target sum
- "palindrome"
- "remove/dedupe in place"
- container/trapping problems

## Pitfalls

- Using opposite-direction pointers on unsorted data — the monotonicity argument silently fails.
- Off-by-one on the `while (l < r)` vs `l <= r` boundary.

## Practice

- Valid Palindrome
- Two Sum II
- 3Sum
- Container With Most Water
- Trapping Rain Water

## Practice Questions

### Warm-up

- [ ] [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)

### Core

- [ ] [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)
- [ ] [3Sum](https://leetcode.com/problems/3sum/)
- [ ] [Container With Most Water](https://leetcode.com/problems/container-with-most-water/)

### Stretch

- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)
- [ ] [4Sum](https://leetcode.com/problems/4sum/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
