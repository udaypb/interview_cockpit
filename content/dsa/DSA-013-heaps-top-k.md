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
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [A heap is the cheaper answer when you need the best K rather than all n in order.]
---
## Memory Hooks

- **Top-K uses the opposite heap** — for the K *largest*, keep a *min*-heap of size K so the worst survivor is always on top and cheap to evict. Getting this backwards is the classic slip.
- **Heap = "best so far" with cheap replacement** — O(log k) push/pop, O(1) peek. Never sort the whole array when you only need K.

## Complexity & Derivation

- **Typical time:** O(n log k) for bounded top-k; O(n log n) if all items are pushed and popped.
- **Typical space:** O(k) for a bounded heap, O(n) for a full heap.
- **Quick derivation:** Each candidate may trigger one heap push/pop, and heap height is log of the heap size.

## Core Idea

A binary heap maintains the min (or max) at the root with O(log n) inserts and removals, giving O(n log k) for top-K instead of O(n log n) for a full sort — a real win when k is small and n is huge.

## Strategy Cheatcode

- If you only need the best `k`, keep a heap of size `k`; do not sort everything.
- For the `k` largest, use a min-heap so the smallest survivor is easiest to evict. For the `k` smallest, use a max-heap.
- For scheduling, usually keep two heaps: available resources by id, busy resources by next-free time.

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
- Meeting Rooms III
- Leetcodify Friends Recommendations
- Movie Recommendation System

## Practice Questions

### Core

- [ ] [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)
- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- [ ] [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/)

### Stretch

- [ ] [Task Scheduler](https://leetcode.com/problems/task-scheduler/)
- [ ] [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/)
- [ ] [Meeting Rooms III](https://leetcode.com/problems/meeting-rooms-iii/)
- [ ] [Leetcodify Friends Recommendations](https://leetcode.com/problems/leetcodify-friends-recommendations/)
- [ ] Movie Recommendation System

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
