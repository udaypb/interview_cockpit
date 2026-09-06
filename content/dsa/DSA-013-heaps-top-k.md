---
id: DSA-013
tab: dsa
parent: DSA-009
kind: topic
label: Heaps & Top-K
subtitle: ""
glyph: ⛰️
picture: A small trolley that only ever holds the best K books; a worse one falls off the back.
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-012]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Top-K uses the opposite heap** — for the K *largest*, keep a *min*-heap of size K so the worst survivor is always on top and cheap to evict. Getting this backwards is the classic slip.
- **Heap = "best so far" with cheap replacement** — O(log k) push/pop, O(1) peek. Never sort the whole array when you only need K.

## Core Idea

A binary heap maintains the min (or max) at the root with O(log n) inserts and removals, giving O(n log k) for top-K instead of O(n log n) for a full sort — a real win when k is small and n is huge.

## Recognition Signals

- "top K"/"K closest"/"K most frequent"
- "median of a stream"
- merging K sorted lists

## Pitfalls

- Heapifying the whole array when a bounded heap of size K would do.
- Forgetting that Python `heapq` is a min-heap — negate values for max behaviour.

## Practice

- Kth Largest Element in an Array
- K Closest Points to Origin
- Merge K Sorted Lists
- Find Median from Data Stream
- Huffman Coding (build optimal prefix codes)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
