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
last_updated: 2026-09-06
---
## Memory Hooks

- **Iterate by interval length, and pick the element handled LAST, not first.** Thinking last is what makes the two sides independent.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
