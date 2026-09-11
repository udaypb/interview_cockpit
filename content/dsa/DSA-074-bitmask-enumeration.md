---
id: DSA-074
tab: dsa
parent: DSA-072
kind: topic
label: Bitmask Enumeration
subtitle: ""
glyph: 🎚️
picture: "A binary odometer from 0 to 2^n − 1, each reading naming one subset."
tags: [pattern, rare]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 2e8b30841162
---
## Memory Hooks

- **Loop `mask` from 0 to (1<<n)−1 and every subset appears exactly once.** Bit i set means item i is chosen.
- **n ≤ ~20 in the constraints is the signal.** 2^20 is a million — fine. 2^30 is not.

## Complexity & Derivation

- **Typical time:** O(2^n) subsets, or O(2^n * n) if each is scanned; O(3^n) over all submask pairs.
- **Typical space:** O(2^n) for a DP table over masks.
- **Quick derivation:** There are 2^n subsets of n items, and the odometer visits each mask exactly once.

## Core Idea

Encoding a subset as an integer makes the set the DP state, which is what enables bitmask DP over permutations and assignments (travelling salesman, task assignment).

## Recognition Signals

- "n ≤ 20"
- "assign n tasks to n people"
- "visit every city once"
- subset-sum over small n

## Pitfalls

- Iterating submasks incorrectly — the idiom is `for (s = mask; s; s = (s-1) & mask)`.

## Practice

- Subsets (LC 78)
- Partition to K Equal Sum Subsets (LC 698)
- Shortest Path Visiting All Nodes (LC 847)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
