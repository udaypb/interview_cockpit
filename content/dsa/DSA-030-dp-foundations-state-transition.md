---
id: DSA-030
tab: dsa
parent: DSA-029
kind: topic
label: "DP Foundations: State & Transition"
subtitle: ""
glyph: 📓
picture: "A notebook: the page number is the state, the sentence on it is the transition."
tags: [pattern, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-021, DSA-003]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: ef00209577e0
link_reasons: [Write the brute-force recursion first; DP is that recursion plus a memo., "DP complexity is states times transition cost, so you must be able to count states."]
---
## Memory Hooks

- **Three questions, in order** — (1) What is the *state*, i.e. the smallest set of variables that fully describes a subproblem? (2) What is the *transition*, i.e. how does a state depend on smaller ones? (3) What are the *base cases*? If you cannot name the state, do not write code.
- **Recursion + memo first, table second** — get the top-down version right, then convert. Trying to write the table directly is how people lose twenty minutes.

## Complexity & Derivation

- **Typical time:** O(number_of_states * choices_per_state).
- **Typical space:** O(number_of_states), reducible when dependencies are local.
- **Quick derivation:** Define the state variables, multiply their ranges, then multiply by the work to compute one state.

## Core Idea

DP applies when a problem has optimal substructure (the best answer is built from best answers to subproblems) and overlapping subproblems (the same subproblem recurs). Memoisation removes the repetition; the complexity becomes states × transition cost.

## Recognition Signals

- "how many ways"
- "minimum/maximum cost to..."
- "can you reach/partition..."
- brute force is exponential with repeats

## Pitfalls

- Memoising on an incomplete state — if two different situations map to one key, answers get corrupted.
- Reaching for DP when the subproblems do not actually overlap (that is plain DFS).

## Practice

- Climbing Stairs
- House Robber
- Coin Change
- Longest Increasing Subsequence

## Practice Questions

### Warm-up

- [ ] [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)

### Core

- [ ] [House Robber](https://leetcode.com/problems/house-robber/)
- [ ] [Coin Change](https://leetcode.com/problems/coin-change/)
- [ ] [Decode Ways](https://leetcode.com/problems/decode-ways/)

### Stretch

- [ ] [Word Break](https://leetcode.com/problems/word-break/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
