---
id: DSA-060
tab: dsa
parent: DSA-009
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
links: [DSA-013]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Read the method signatures first** — design problems are really "which primitive gives me this operation for free": hash map for O(1) lookup, heap for running best, sorted structure for range queries, doubly linked list for O(1) reorder.
- **Lazy deletion is a cheat code** — when a structure doesn't support fast removal, mark entries stale and skip them on read instead of eagerly deleting.

## Core Idea

Every "design a class with these methods" problem reduces to picking (or combining) the standard primitives whose native operation matches each required method's complexity target.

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
- LRU Cache
- Insert Delete GetRandom O(1)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
