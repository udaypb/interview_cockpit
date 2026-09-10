---
id: DSA-041
tab: dsa
parent: DSA-005
kind: topic
label: Fast & Slow Pointers
subtitle: ""
glyph: 🐢🐇
picture: "Two runners on a circular track: if it loops, the fast one laps the slow one."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 0ca7fa537d5b
---
## Memory Hooks

- **Cycle, middle, or n-th from the end — all one pass, O(1) space.** Hare moves two, tortoise moves one.
- **Finding the cycle *start*: reset one pointer to head, then move both one step.** They meet at the entrance. Memorise it; the proof is not worth deriving live.

## Complexity & Derivation

- **Typical time:** O(n) after any required sort; O(n log n) total if sorting is part of the solution.
- **Typical space:** O(1) beyond output for pointer-only scans.
- **Quick derivation:** Each pointer moves monotonically and never rewinds, so total pointer moves are bounded by the array length.

## Core Idea

Two pointers at different speeds turn "I need to know something about position relative to the end/loop" into a single traversal without extra memory.

## Recognition Signals

- "detect a cycle"
- "middle of the linked list"
- "remove n-th from end"

## Pitfalls

- Not null-checking `fast.next` before `fast.next.next`.

## Practice

- Linked List Cycle II
- Middle of the Linked List
- Find the Duplicate Number

## Practice Questions

### Core

- [ ] [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/)
- [ ] [Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/)
- [ ] [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/)
- [ ] [Happy Number](https://leetcode.com/problems/happy-number/)

### Stretch

- [ ] [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
