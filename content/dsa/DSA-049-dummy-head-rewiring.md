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
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Put a fake node before the head** — return `dummy.next` and head deletion stops being special. One extra node buys simpler code.
- **Rewire with a previous pointer, not hope** — keep the node before the edit site. Linked-list bugs happen when you lose the handle that reconnects the chain.

## Complexity & Derivation

- **Typical time:** O(n) for traversal or rewiring.
- **Typical space:** O(1) for iterative rewiring; O(n) if recursion or auxiliary maps are used.
- **Quick derivation:** There is no random access, so any operation that must find a position pays one pointer walk.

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

## Practice Questions

### Core

- [ ] [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/)
- [ ] [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)
- [ ] [Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/)

### Stretch

- [ ] [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
