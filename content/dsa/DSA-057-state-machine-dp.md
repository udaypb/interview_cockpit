---
id: DSA-057
tab: dsa
parent: DSA-030
kind: topic
label: State-Machine DP
subtitle: ""
glyph: 🚦
picture: "A traffic light: you are always in exactly one state, and each day you may move."
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Name the states before the recurrence** — holding, sold, cooling, free. Once the boxes are named, each transition is just an arrow between boxes.
- **One variable per state, one update per day** — stock DP is not about prices; it is about which state you are allowed to be in after seeing today's price.

## Complexity & Derivation

- **Typical time:** O(n * states * transitions), usually O(n) when states and transitions are constant.
- **Typical space:** O(states), often O(1).
- **Quick derivation:** For each index/day, update a fixed set of legal states from the previous step.

## Core Idea

When the constraint is about what you are allowed to do next given what you just did, the state is that mode, and the DP is a small set of interacting recurrences.

## Recognition Signals

- stock buy/sell with cooldown or fees
- "at most k transactions"
- paint house / no two adjacent

## Pitfalls

- Initialising the "holding" state to 0 rather than −infinity, allowing a free purchase.

## Practice

- Best Time to Buy and Sell Stock with Cooldown
- Best Time to Buy and Sell Stock IV
- House Robber II

## Practice Questions

### Core

- [ ] [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)
- [ ] [Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)
- [ ] [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)

### Stretch

- [ ] [Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
