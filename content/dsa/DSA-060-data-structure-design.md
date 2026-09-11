---
id: DSA-060
tab: dsa
parent: DSA-080
kind: topic
label: Data Structure Design
subtitle: ""
glyph: 🧰
picture: "Bolt a hash map, heap, and stack together until the required O(1)/O(log n) operations fall out."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-013, DSA-017, DSA-020, DSA-081]
order: 5
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
link_reasons: [The heap is the running-best bolt you reach for when a method must return the extreme., O(1) reordering needs a doubly linked list; no other primitive offers it., Autocomplete and word-dictionary designs are trie problems wearing a class interface., "When a required method is a range aggregate, the bolt is a tree rather than a map."]
---
## Memory Hooks

- **Read the method signatures first** — design problems are really "which primitive gives me this operation for free": hash map for O(1) lookup, heap for running best, sorted structure for range queries, doubly linked list for O(1) reorder.
- **Lazy deletion is a cheat code** — when a structure doesn't support fast removal, mark entries stale and skip them on read instead of eagerly deleting.

## Complexity & Derivation

- **Typical time:** Target O(1) or O(log n) per operation, depending on the required API.
- **Typical space:** O(n) for stored items and indexes.
- **Quick derivation:** Derive per method, not per class: each API call should name its lookup, update, eviction, or ordering cost.

## Core Idea

Every "design a class with these methods" problem reduces to picking (or combining) the standard primitives whose native operation matches each required method's complexity target.

## Strategy Cheatcode

- Build a table: method, required result, required complexity, backing structure.
- Pair structures when one cannot do all operations: map+list for O(1) recency, map+heap for running best, map+tree for ordered ranges.
- Keep a single source of truth and make derived structures lazily discard stale entries when deletion is expensive.

## Recognition Signals

- "Design a ___" / "Implement a ___ class"
- A list of methods each with an implicit time-complexity expectation

## Pitfalls

- Don't over-engineer with a segment tree or balanced BST when a hash map + heap combo already meets the complexity bar.
- Watch for methods that need *both* fast lookup and fast order (e.g. "get random element in O(1)") — that's the signal to combine an array with a hash map of indices.

## Practice

- Snapshot Array (LC 1146)
- RLE Iterator (LC 900)
- Detect Squares (LC 2013)
- My Calendar I (LC 729)
- Stock Price Fluctuation (LC 2034)
- Logger Rate Limiter (LC 359)
- LFU Cache (LC 460)
- Design Search Autocomplete System (LC 642)
- Chunk Upload Acknowledgment Tracker
- Design a rate limiter
- LRU Cache
- Insert Delete GetRandom O(1)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Practice Questions

### Core

- [ ] [LRU Cache](https://leetcode.com/problems/lru-cache/)
- [ ] [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/)
- [ ] [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/)

### Stretch

- [ ] [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/)
- [ ] [Logger Rate Limiter](https://leetcode.com/problems/logger-rate-limiter/)
- [ ] [LFU Cache](https://leetcode.com/problems/lfu-cache/)
- [ ] Chunk Upload Acknowledgment Tracker
- [ ] Design a rate limiter
