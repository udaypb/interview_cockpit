---
id: DSA-084
tab: dsa
parent: DSA-060
kind: topic
label: Array + Index Map
subtitle: ""
glyph: 🎰
picture: A row of numbered lockers plus a directory; to remove one you swap in the last locker and shorten the row.
tags: [design, must-know]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-004, DSA-040]
order: 20
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: d67eeb43832c
link_reasons: [The value-to-index map is what turns deletion into an O(1) swap., "Same instinct: store where you saw it, not merely that you saw it."]
---
## Memory Hooks

- **Bolt #2 — O(1) random pick + O(1) delete.** An array gives uniform random indexing; a map gives value→index. The trick is deleting by *swapping with the last element* and popping.
- **Random access is why you cannot use a set.** Sets have no index, so you cannot pick uniformly at random in O(1).

## Complexity & Derivation

- **Typical time:** O(1) insert, delete and getRandom.
- **Typical space:** O(n) for the array plus the index map.
- **Quick derivation:** Deletion swaps the hole with the last element, so no shifting occurs; random picks one uniform index.

## Core Idea

Order does not matter, so deletion is free: overwrite the hole with the final element, fix that element index in the map, and shrink. This is the only structure that gives insert, delete and getRandom all in O(1).

## Recognition Signals

- "insert, delete and getRandom in O(1)"
- "randomized set"
- uniform random sampling with removal

## Pitfalls

- Deleting the last element and then trying to fix its index — handle the self-swap case.

## Practice

- Insert Delete GetRandom O(1) (LC 380)
- Insert Delete GetRandom O(1) Duplicates Allowed (LC 381)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
