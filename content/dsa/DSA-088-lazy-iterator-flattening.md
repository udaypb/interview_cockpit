---
id: DSA-088
tab: dsa
parent: DSA-060
kind: topic
label: Lazy Iterator & Flattening
subtitle: ""
glyph: 🪆
picture: Russian dolls opened only when someone actually asks for the next one.
tags: [design]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-015, DSA-018]
order: 60
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: c7548a2b8093
link_reasons: [The stack of un-opened containers is what defers the work., A BST iterator is an in-order traversal paused between steps.]
---
## Memory Hooks

- **Bolt #6 — produce on demand, never materialise.** Keep a stack of un-opened containers; `next()` unwraps just enough to yield one element.
- **`hasNext()` does the real work.** It advances past exhausted layers so `next()` can be trivial — putting that logic in `next()` is what makes these problems messy.

## Complexity & Derivation

- **Typical time:** O(1) amortised per next(); O(total) across a full traversal.
- **Typical space:** O(nesting depth), not O(elements).
- **Quick derivation:** Each container is opened once; the stack only ever holds the current path down the nesting.

## Core Idea

Flattening eagerly costs O(total) memory and breaks on infinite sources. A stack of iterators defers the work, so memory is proportional to nesting depth rather than element count.

## Recognition Signals

- "design an iterator"
- "flatten nested list"
- "peeking iterator"
- "zigzag iterator"

## Pitfalls

- Calling `next()` inside `hasNext()` and consuming an element you have not returned.

## Practice

- Flatten Nested List Iterator (LC 341)
- Peeking Iterator (LC 284)
- RLE Iterator (LC 900)
- Binary Search Tree Iterator (LC 173)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
