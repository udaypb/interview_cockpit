---
id: DSA-058
tab: dsa
parent: DSA-030
kind: topic
label: Interval DP
subtitle: ""
glyph: 🎈
picture: Choosing which balloon to pop *last* rather than first.
tags: [pattern, rare]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Solve by length, not by start** — fill small intervals first so larger intervals can reuse their inside pieces. The table grows outward.
- **Pick the last action** — bursting the last balloon or choosing the final cut makes the left and right sides independent. Picking first keeps them tangled.

## Complexity & Derivation

- **Typical time:** Usually O(n^3) for split-point interval DP, sometimes O(n^2) when transitions are constant.
- **Typical space:** O(n^2).
- **Quick derivation:** There are O(n^2) intervals, and each interval may try O(n) split points.

## Core Idea

State is (i, j) over a range, and the transition splits on a partition point inside it. Ordering the loops by increasing length guarantees subranges are already solved.

## Recognition Signals

- "burst balloons"
- "matrix chain multiplication"
- "minimum cost to merge stones"

## Pitfalls

- Choosing the first element instead of the last and coupling the two subproblems.

## Practice

- Burst Balloons
- Minimum Cost to Cut a Stick
- Longest Palindromic Subsequence

## Practice Questions

### Core

- [ ] [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/)
- [ ] [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/)
- [ ] [Burst Balloons](https://leetcode.com/problems/burst-balloons/)

### Stretch

- [ ] [Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
