---
id: SD-066
tab: system-design
parent: SD-033
kind: topic
label: Optimistic vs Pessimistic Control
subtitle: ""
glyph: ⚔️
picture: "Checking the version stamp at the till, versus holding the item in your hand the whole time."
tags: [must-know]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: f1032e2afb98
---
## Memory Hooks

- **Optimistic (compare-and-set on a version) when conflicts are rare; pessimistic (lock the row) when they are common.** Say which regime you are in and why.
- **A conditional write beats a distributed lock** whenever the datastore can express it — one round trip and no lease expiry problem.

## Core Idea

Optimistic control detects conflict at commit and retries; pessimistic prevents it by serialising access. Conflict rate and retry cost decide which is cheaper.

## Recognition Signals

- seat booking
- inventory
- collaborative editing

## Pitfalls

- Optimistic retries under high contention livelocking — throughput collapses.

## Practice

- Implement seat holds with expiry and defend your choice of control.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
