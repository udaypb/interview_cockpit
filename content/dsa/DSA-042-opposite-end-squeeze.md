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
last_updated: 2026-09-06
---
## Memory Hooks

- **Each move must provably change the answer in one direction** — that is why sortedness is required, and why you can discard the pair you just left.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
