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
last_updated: 2026-09-06
---
## Memory Hooks

- **The array is imaginary** — you binary search the *answer range* (1..max) and the check is a simulation. Recognising this converts a lot of "hard" problems into medium ones.

## Core Idea

When a problem asks for the minimum/maximum value that satisfies a feasibility condition, and feasibility is monotonic in that value, binary search the value itself and write feasibility as a linear scan.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
