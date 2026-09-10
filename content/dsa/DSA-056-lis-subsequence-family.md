---
id: DSA-056
tab: dsa
parent: DSA-030
kind: topic
label: LIS & Subsequence Family
subtitle: ""
glyph: 📶
picture: Building the longest rising staircase from scattered blocks.
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **O(n^2) DP is "best ending here"** — every index asks which earlier smaller value can stand before me. That is the understandable version.
- **Patience sorting keeps the smallest tail for each length** — the tail array is not the subsequence; it is a scoreboard of the best possible endings. Binary search updates the scoreboard.

## Complexity & Derivation

- **Typical time:** O(n^2) for classic DP, O(n log n) for patience-sorting LIS length.
- **Typical space:** O(n).
- **Quick derivation:** DP compares each pair once; the optimized version binary-searches replacement positions in the tails array.

## Core Idea

Subsequence problems allow skipping, so the state is an index plus what you have committed to. Longest Increasing Subsequence is the canonical form, and its tails array is why binary search appears in a DP problem.

## Recognition Signals

- "longest increasing subsequence"
- "russian doll envelopes"
- "number of LIS"

## Pitfalls

- Confusing subsequence with substring — the latter is contiguous and usually a window.

## Practice

- Longest Increasing Subsequence
- Russian Doll Envelopes
- Longest String Chain

## Practice Questions

### Core

- [ ] [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/)
- [ ] [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/)
- [ ] [Maximum Length of Pair Chain](https://leetcode.com/problems/maximum-length-of-pair-chain/)

### Stretch

- [ ] [Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
