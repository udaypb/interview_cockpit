---
id: DSA-059
tab: dsa
parent: DSA-033
kind: topic
label: The Exchange Argument
subtitle: ""
glyph: 🔁
picture: "Swapping any optimal answer one step toward the greedy one, and proving nothing got worse."
tags: [meta, must-know]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Greedy needs a swap proof** — say: "replacing the chosen item with the greedy item never makes the answer worse." If that sentence fails, reach for DP.
- **The proof is part of the algorithm** — sorting by end time, taking the smaller coin, or choosing the shortest job only counts when you can explain why the local choice survives globally.

## Complexity & Derivation

- **Typical time:** Usually O(n log n) when sorting is needed, otherwise O(n).
- **Typical space:** Usually O(1) beyond input/output unless a heap or set backs the choice.
- **Quick derivation:** Count preprocessing first, then the one-pass local-choice sweep; correctness comes from the exchange argument, not the loop count.

## Core Idea

Greedy correctness rests on the exchange argument — any optimal solution can be transformed step by step into the greedy one without loss. Interviewers grade whether you know greedy needs justification at all.

## Recognition Signals

- scheduling by earliest finish time
- "minimum number of X to cover Y"
- interval removal

## Pitfalls

- Assuming greedy works because the sample passes — coin change with arbitrary denominations is the classic counterexample.

## Practice

- Non-overlapping Intervals
- Minimum Number of Arrows
- Task Scheduler

## Practice Questions

### Core

- [ ] [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/)
- [ ] [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/)
- [ ] [Task Scheduler](https://leetcode.com/problems/task-scheduler/)

### Stretch

- [ ] [Candy](https://leetcode.com/problems/candy/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
