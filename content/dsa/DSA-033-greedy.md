---
id: DSA-033
tab: dsa
parent: DSA-029
kind: topic
label: Greedy
subtitle: ""
glyph: 🐇
picture: "A hare that always takes the nearest carrot — and is sometimes, provably, right."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-030, DSA-008, DSA-059]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 07160075673c
link_reasons: [The fallback when no exchange argument holds — greedy without a proof is a guess., Interval scheduling is where the greedy choice is provably safe., The proof obligation that decides whether greedy is legal here at all.]
---
## Memory Hooks

- **Greedy needs a proof, DP does not** — if you cannot argue an exchange argument ("swapping to the greedy choice never hurts"), use DP.
- **Kadane is the greedy you must know cold** — at each index, extend the running sum or restart from here.

## Complexity & Derivation

- **Typical time:** Usually O(n log n) when sorting is needed, otherwise O(n).
- **Typical space:** Usually O(1) beyond input/output unless a heap or set backs the choice.
- **Quick derivation:** Count preprocessing first, then the one-pass local-choice sweep; correctness comes from the exchange argument, not the loop count.

## Core Idea

Greedy makes the locally optimal choice and never reconsiders. It is correct only when the greedy-choice property holds; otherwise it produces confidently wrong answers, which is worse than slow ones.

## Recognition Signals

- "maximum subarray"
- "jump game"
- "minimum number of X to cover Y"
- scheduling by earliest end time

## Pitfalls

- Assuming greedy works because it passes the sample case — say out loud why the exchange argument holds.

## Practice

- Maximum Subarray
- Jump Game
- Gas Station
- Partition Labels

## Practice Questions

### Core

- [ ] [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/)
- [ ] [Jump Game](https://leetcode.com/problems/jump-game/)
- [ ] [Jump Game II](https://leetcode.com/problems/jump-game-ii/)
- [ ] [Gas Station](https://leetcode.com/problems/gas-station/)

### Stretch

- [ ] [Hand of Straights](https://leetcode.com/problems/hand-of-straights/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
