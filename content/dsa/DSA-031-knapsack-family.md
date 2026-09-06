---
id: DSA-031
tab: dsa
parent: DSA-030
kind: topic
label: Knapsack Family
subtitle: ""
glyph: 🎒
picture: "A rucksack with a weight limit and a pile of loot: take it or leave it."
tags: [pattern]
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

- **0/1 vs unbounded = loop direction.** Iterate capacity *descending* for 0/1 (each item once), *ascending* for unbounded (reuse allowed). One line separates them.

## Core Idea

State is (index, remaining capacity); transition is max(skip, take). Subset-sum, partition-equal-sum and coin-change are all this recurrence wearing different clothes.

## Recognition Signals

- "can we pick items summing to..."
- "partition into equal halves"
- "fewest coins"

## Pitfalls

- Using the 1D rolling array with the wrong loop direction, silently turning 0/1 into unbounded.

## Practice

- Partition Equal Subset Sum
- Coin Change II
- Target Sum

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
