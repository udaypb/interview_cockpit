---
id: DSA-045
tab: dsa
parent: DSA-008
kind: topic
label: Line Sweep
subtitle: ""
glyph: 🧹
picture: "A broom moving left to right, counting doors opening and closing."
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

- **Intervals become events** — write +1 at a start and -1 at an end, sort the events, then sweep a running count. The peak count is the crowded moment.
- **Tie order decides correctness** — whether an end at time t happens before a start at time t changes overlap. State the convention before sorting.

## Complexity & Derivation

- **Typical time:** O(n log n) from sorting, then O(n) for the sweep.
- **Typical space:** O(1) extra if sorting in place and output is excluded; O(n) including merged output.
- **Quick derivation:** Sorting creates local adjacency, so each interval only needs to compare with the currently open interval.

## Core Idea

Decomposing intervals into boundary events removes the interval structure entirely, reducing "maximum overlap" to a prefix-sum over sorted points.

## Strategy Cheatcode

- Convert intervals into events, sort by time, and define the tie rule before coding.
- For minimum resources, track when each resource becomes free; reuse the earliest-ending resource first.
- For uncovered ranges, merge covered intervals first, then every gap between merged intervals is an answer.

## Recognition Signals

- "maximum number of concurrent meetings"
- "minimum rooms required"
- "busiest time"

## Pitfalls

- Tie-breaking wrong when an interval ends exactly where another begins — decide whether that counts as overlap.

## Practice

- Meeting Rooms II
- Car Pooling
- My Calendar II
- Car Rental Optimization
- Maximum Population Year
- Find Maximal Uncovered Ranges

## Practice Questions

### Core

- [ ] [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/)
- [ ] [Car Pooling](https://leetcode.com/problems/car-pooling/)
- [ ] [My Calendar I](https://leetcode.com/problems/my-calendar-i/)

### Stretch

- [ ] [The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/)
- [ ] Car Rental Optimization
- [ ] [Maximum Population Year](https://leetcode.com/problems/maximum-population-year/)
- [ ] [Find Maximal Uncovered Ranges](https://leetcode.com/problems/find-maximal-uncovered-ranges/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
