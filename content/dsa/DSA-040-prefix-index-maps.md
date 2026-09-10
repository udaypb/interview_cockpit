---
id: DSA-040
tab: dsa
parent: DSA-004
kind: topic
label: Prefix-Index Maps
subtitle: ""
glyph: 📍
picture: "A map from \"value I saw\" to \"where I saw it\"."
tags: [pattern, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 20
status: orange
last_reviewed: 2026-09-09
next_review: 2026-09-12
review_count: 1
review_streak: 0
interval_days: 3
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Store where, not just whether** — if the question asks for a span, distance, or earliest match, presence is not enough. The index is the missing half of the answer.
- **First index is usually the valuable one** — for longest subarray/span problems, keep the earliest time a prefix appeared; replacing it throws away length.

## Complexity & Derivation

- **Typical time:** O(n) to build; O(1) per range query or range update marker.
- **Typical space:** O(n) for the prefix or difference array; O(n) more if a prefix-count map is needed.
- **Quick derivation:** Pay once to store cumulative state, then any range becomes subtraction of two stored boundaries.

## Core Idea

Keeping value → index while scanning lets you answer "has the complement appeared, and where?" in one pass, which is the mechanism behind Two Sum and most longest-span problems.

## Recognition Signals

- "return the indices"
- "longest subarray with property X"

## Pitfalls

- Overwriting an earlier index when the problem wants the *first* occurrence.

## Practice

- Two Sum
- Longest Consecutive Sequence
- Contiguous Array

## Practice Questions

### Core

- [x] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)
- [ ] [Contiguous Array](https://leetcode.com/problems/contiguous-array/)
- [ ] [Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/)
- [ ] [Binary Subarrays With Sum](https://leetcode.com/problems/binary-subarrays-with-sum/)

### Stretch

- [ ] [Count Number of Nice Subarrays](https://leetcode.com/problems/count-number-of-nice-subarrays/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-09-09 | orange | 3d |  |
