---
id: DSA-036
tab: dsa
parent: DSA-034
kind: topic
label: Complexity Narration & Trade-offs
subtitle: ""
glyph: ⚖️
picture: Two price tags held up side by side before you pick a lane.
tags: [meta]
memory_technique: dual-coding
difficulty: easy
source: execution
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Price the brute force before selling the upgrade** — "naive is O(n^2); a hash map buys O(n) time for O(n) space" sounds deliberate instead of memorized.
- **Every optimization is a trade** — faster usually means extra memory, preprocessing, weaker ordering, or more complex code. Name the cost before the interviewer has to ask.

## Complexity & Derivation

- **Typical time:** Not a standalone runtime; it is the explanation of the selected algorithm runtime.
- **Typical space:** Not a standalone space bound; include auxiliary and implicit stack costs.
- **Quick derivation:** Derive aloud from counted events, then contrast the trade-off that bought the improvement.

## Core Idea

Naming a baseline and then improving it demonstrates deliberate engineering rather than a memorised solution. It also gives you a working answer on the board if you run out of time.

## Recognition Signals

- Every problem, before and after coding

## Pitfalls

- Stating only the optimal solution — you lose the chance to show the reasoning that got there.

## Practice

- For each solved problem, write one sentence of the form "I traded X for Y because Z."

## Practice Questions

### Warm-up

- [ ] [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)

### Core

- [ ] [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)
- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)

### Medium

- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)

### Drill

- [ ] Say: "I trade X space/preprocessing for Y runtime because Z."

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
