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
last_updated: 2026-09-06
---
## Memory Hooks

- **Say the proof out loud before you code: "swapping to the greedy choice never makes the answer worse."** If you cannot say it, the problem is DP.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
