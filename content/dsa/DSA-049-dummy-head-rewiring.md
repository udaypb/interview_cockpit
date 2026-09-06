---
id: DSA-049
tab: dsa
parent: DSA-017
kind: topic
label: Dummy-Head Rewiring
subtitle: ""
glyph: 🎩
picture: A fake first carriage bolted to the train so the real first one is never a special case.
tags: [pattern]
memory_technique: dual-coding
difficulty: easy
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

- **Allocate a dummy node before the head and return `dummy.next`.** Head insertion and head deletion stop being edge cases — free correctness for one line.

## Core Idea

Most linked-list bugs are the head being special. A sentinel makes every node have a predecessor, so one uniform rewiring path handles all positions.

## Recognition Signals

- "remove nodes"
- "merge two lists"
- "partition list"

## Pitfalls

- Returning `dummy` instead of `dummy.next`.

## Practice

- Remove Nth Node From End
- Merge Two Sorted Lists
- Partition List

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
