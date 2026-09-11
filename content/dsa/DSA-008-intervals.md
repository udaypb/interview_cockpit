---
id: DSA-008
tab: dsa
parent: DSA-002
kind: topic
label: Intervals
subtitle: ""
glyph: 📏
picture: "Sticky notes on a calendar; sort by start, then glue any two that touch."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-012, DSA-033]
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: d5c19ee25314
link_reasons: [Almost every interval solution opens by sorting on start or end., Non-overlapping selection is the classic exchange argument — take the earliest finisher.]
---
## Memory Hooks

- **Sort by start, then one pass** — 90% of interval problems open with that line. If merging fails, try sorting by *end* (that is the greedy scheduling variant).
- **Overlap test** — two intervals overlap iff `a.start <= b.end && b.start <= a.end`. Memorise it; deriving it under pressure wastes a minute.

## Complexity & Derivation

- **Typical time:** O(n log n) from sorting, then O(n) for the sweep.
- **Typical space:** O(1) extra if sorting in place and output is excluded; O(n) including merged output.
- **Quick derivation:** Sorting creates local adjacency, so each interval only needs to compare with the currently open interval.

## Core Idea

Sorting imposes the order that makes a single sweep sufficient: once sorted by start, any interval can only overlap with the one currently open, so you never look backwards.

## Recognition Signals

- meetings/rooms/calendars
- "merge"/"insert"/"non-overlapping"

## Pitfalls

- Deciding whether touching endpoints [1,2] and [2,3] count as overlapping — ask the interviewer.

## Practice

- Merge Intervals
- Insert Interval
- Non-overlapping Intervals
- Meeting Rooms II

## Practice Questions

### Core

- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- [ ] [Insert Interval](https://leetcode.com/problems/insert-interval/)
- [ ] [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/)
- [ ] [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/)

### Stretch

- [ ] [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
