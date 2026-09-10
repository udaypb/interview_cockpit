---
id: DSA-014
tab: dsa
parent: DSA-013
kind: topic
label: Two Heaps (Running Median)
subtitle: ""
glyph: ⚖️
picture: "Two buckets kept level: small numbers left, big numbers right, median at the lip."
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

- **Low half on a max-heap, high half on a min-heap** — the median lives at the two heap tops. Keep the halves balanced and the answer is always sitting in front of you.
- **Insert, swap if crossed, rebalance** — if the low top is bigger than the high top, trade the roots; if one heap is too large, move one root across. That rhythm prevents drift.

## Complexity & Derivation

- **Typical time:** O(log n) per insert, O(1) per median read.
- **Typical space:** O(n) for all stream elements split across the two heaps.
- **Quick derivation:** Rebalancing moves at most one root between heaps; every heap insertion/removal costs logarithmic height.

## Core Idea

Splitting the stream at the median lets both halves stay heaps, so insertion is O(log n) and the median is O(1) — no re-sorting the stream.

## Recognition Signals

- "median of a data stream"
- "sliding window median"

## Pitfalls

- Forgetting to rebalance after every insert, which lets the tops drift off the true median.

## Practice

- Find Median from Data Stream
- Sliding Window Median

## Practice Questions

### Core

- [ ] [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/)
- [ ] [Sliding Window Median](https://leetcode.com/problems/sliding-window-median/)

### Stretch

- [ ] [IPO](https://leetcode.com/problems/ipo/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
