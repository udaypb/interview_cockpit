---
id: DSA-083
tab: dsa
parent: DSA-060
kind: topic
label: Hash Map + Doubly Linked List
subtitle: ""
glyph: 🔗
picture: "A cloakroom where every ticket knows its exact peg, and the pegs are on a rail you can reorder instantly."
tags: [design, must-know, high-frequency]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: [DSA-017, DSA-004, DSA-049]
order: 10
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 3ce5a38837eb
link_reasons: [The O(1) splice depends on the previous pointer this topic explains., The map half supplies the O(1) address-of that makes the splice reachable., Sentinel head and tail nodes remove the edge cases when evicting or promoting.]
---
## Memory Hooks

- **Bolt #1 — O(1) lookup + O(1) reorder.** The map finds the node; the linked list moves it. Neither can do both alone, which is the whole reason they are paired.
- **The list is ordered by recency, head to tail.** Touch a key, splice its node to the head. Evict from the tail. No scanning, ever.

## Complexity & Derivation

- **Typical time:** O(1) for get, put and evict.
- **Typical space:** O(capacity) for the map plus one node per entry.
- **Quick derivation:** Map lookup is O(1); splicing a node with known neighbours is O(1); eviction reads the tail pointer directly.

## Core Idea

A hash map gives O(1) address-of; a doubly linked list gives O(1) unlink-and-relink because each node carries both neighbours. Together they hit O(1) for get, put and evict — the exact signature LRU demands.

## Recognition Signals

- "LRU cache"
- "LFU cache"
- "O(1) get and put"
- any cache with eviction

## Pitfalls

- Using a singly linked list — you cannot unlink in O(1) without the previous pointer.
- Forgetting to update the map when you evict the tail, leaving a dangling key.

## Practice

- LRU Cache (LC 146)
- LFU Cache (LC 460)
- Design Browser History (LC 1472)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
