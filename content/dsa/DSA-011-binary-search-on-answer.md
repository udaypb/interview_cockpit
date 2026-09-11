---
id: DSA-011
tab: dsa
parent: DSA-010
kind: topic
label: Binary Search on Answer
subtitle: ""
glyph: 🎚️
picture: "A dial you turn: too slow, too slow, too slow — just fast enough. Stop there."
tags: [pattern, underrated]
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

- **The answer space is the array** — do not look for sorted input. Look for a monotonic question like "can we finish within x?" or "is x enough?", then binary search that invisible line.
- **The check function is the real solution** — once `can(x)` is correct and monotonic, the search template is mechanical. Spend your brain on proving the check, not on pointer gymnastics.

## Complexity & Derivation

- **Typical time:** O(check_cost * log range), commonly O(n log M).
- **Typical space:** Usually O(1) beyond the input unless the feasibility check builds state.
- **Quick derivation:** Binary search tries O(log M) candidate answers; each candidate runs one monotonic feasibility check.

## Core Idea

When a problem asks for the minimum/maximum value that satisfies a feasibility condition, and feasibility is monotonic in that value, binary search the value itself and write feasibility as a linear scan.

## Strategy Cheatcode

- Write `can(x)` before writing binary search. If `x` works and every larger/smaller value also works, the answer space is searchable.
- Test the two extremes first: the definitely impossible value and the definitely possible value. This catches the monotonic direction.
- Keep `can(x)` boring and linear. If the feasibility check becomes clever, isolate and explain its own invariant.

## Recognition Signals

- "minimum largest..."
- "maximum minimum..."
- "least capacity/days/speed to..."

## Pitfalls

- Getting the monotonic direction backwards — sanity-check with the two extreme values first.

## Practice

- Capacity To Ship Packages Within D Days
- Split Array Largest Sum
- Minimize Max Distance to Gas Station
- Minimum Security Clearance Level for Graph Traversal

## Practice Questions

### Core

- [ ] [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/)
- [ ] [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)
- [ ] [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/)

### Stretch

- [ ] [Minimize Max Distance to Gas Station](https://leetcode.com/problems/minimize-max-distance-to-gas-station/)
- [ ] Minimum Security Clearance Level for Graph Traversal

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
