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
last_updated: 2026-09-06
---
## Memory Hooks

- **Turn each interval into two events: +1 at start, −1 at end. Sort the events, sweep, track the running total.** The peak of that total is your answer.

## Core Idea

Decomposing intervals into boundary events removes the interval structure entirely, reducing "maximum overlap" to a prefix-sum over sorted points.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
