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
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **0/1 vs unbounded is loop direction** — capacity goes descending when each item can be used once, ascending when reuse is allowed. One direction change flips the whole problem family.
- **State means "best value with this much capacity"** — every item asks: skip me, or take me and pay my weight. If that sentence is clear, the recurrence follows.

## Complexity & Derivation

- **Typical time:** O(n * capacity_or_target).
- **Typical space:** O(n * capacity) for the full table, often O(capacity) with rolling rows.
- **Quick derivation:** Each item crosses each reachable capacity/target once; include/exclude is constant work per cell.

## Core Idea

State is (index, remaining capacity); transition is max(skip, take). Subset-sum, partition-equal-sum and coin-change are all this recurrence wearing different clothes.

## Strategy Cheatcode

- Identify the capacity dimension: weight, target sum, budget, slots, or count.
- For 0/1 choice, iterate capacity descending in 1D so each item is used once. For unbounded reuse, iterate ascending.
- If weights are fractional but precision is fixed, scale to integers before DP.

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
- Knapsack Problem Variations

## Practice Questions

### Core

- [ ] [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/)
- [ ] [Target Sum](https://leetcode.com/problems/target-sum/)
- [ ] [Coin Change II](https://leetcode.com/problems/coin-change-ii/)

### Stretch

- [ ] [Last Stone Weight II](https://leetcode.com/problems/last-stone-weight-ii/)
- [ ] Knapsack Problem Variations

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
