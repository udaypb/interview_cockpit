---
id: DSA-017
tab: dsa
parent: DSA-016
kind: topic
label: Linked Lists
subtitle: ""
glyph: ⛓️
picture: "A paper chain; you can only see the next link, and cutting one loses everything after it."
tags: [fundamental, high-frequency]
memory_technique: dual-coding
difficulty: easy
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
collapsed: true
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 9d9b2b3f6b40
---
## Memory Hooks

- **Dummy head kills edge cases** — allocate a fake node in front, and deleting or inserting at the head stops being a special case. Free correctness.
- **Fast & slow pointers** — one hops two, one hops one. Meets in a cycle, lands on the middle, or finds the n-th from the end in one pass.

## Complexity & Derivation

- **Typical time:** O(n) for traversal or rewiring.
- **Typical space:** O(1) for iterative rewiring; O(n) if recursion or auxiliary maps are used.
- **Quick derivation:** There is no random access, so any operation that must find a position pays one pointer walk.

## Core Idea

Linked lists trade O(1) random access for O(1) splice. Nearly every problem is pointer bookkeeping: hold the previous node, or you cannot rewire anything.

## Recognition Signals

- "reverse"/"reorder"/"detect cycle"
- "middle of the list"
- merge two sorted lists

## Pitfalls

- Losing the rest of the list by reassigning `next` before saving it.
- Not handling a null head or a single-node list.

## Practice

- Reverse Linked List
- Linked List Cycle
- Merge Two Sorted Lists
- Remove Nth Node From End
- LRU Cache

## Practice Questions

### Warm-up

- [ ] [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)

### Core

- [ ] [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/)
- [ ] [Reorder List](https://leetcode.com/problems/reorder-list/)
- [ ] [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)

### Stretch

- [ ] [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
