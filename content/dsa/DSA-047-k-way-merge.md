---
id: DSA-047
tab: dsa
parent: DSA-013
kind: topic
label: K-Way Merge
subtitle: ""
glyph: 🪢
picture: "K sorted queues feeding one conveyor, a referee always picking the smallest head."
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Heap holds one candidate per list — never the whole data.** Size k, not n. That is the memory pitch and the reason this scales to streams.

## Core Idea

Pushing only the current head of each list keeps the heap at size k, giving O(N log k) to merge N total elements — strictly better than concatenate-and-sort.

## Recognition Signals

- "merge k sorted lists"
- "smallest range covering all lists"
- external sorting

## Pitfalls

- Pushing entire lists into the heap and losing the k-space advantage.

## Practice

- Merge K Sorted Lists
- Kth Smallest Element in a Sorted Matrix
- Smallest Range Covering Elements from K Lists

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
