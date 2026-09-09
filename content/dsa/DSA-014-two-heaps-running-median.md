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
last_updated: 2026-09-09
---
## Memory Hooks

- **Max-heap of the low half, min-heap of the high half** — rebalance so sizes differ by at most one, and the median is at one or both tops.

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
