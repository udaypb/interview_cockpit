---
id: SD-018
tab: system-design
parent: SD-016
kind: topic
label: Indexing & Query Performance
subtitle: ""
glyph: 📇
picture: "A card catalogue: without it, a librarian reads every book to find one word."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-034, SD-026, SD-017, SD-056]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 747a9bc84a45
link_reasons: [Always ask whether the query is indexed before adding replicas or caches., Where the index types and query planner behaviour are concrete., "Access patterns decide the index, and the index decides the model.", The storage engine underneath determines read versus write cost.]
---
## Memory Hooks

- **B-tree for ranges, hash for equality, inverted for text, geohash/R-tree for space.** Match the index to the query shape.
- **An index is a write tax** — every index slows inserts and consumes storage. "Add an index" is a trade, and you should say so.

## Core Idea

Indexes turn full scans into logarithmic lookups by maintaining a sorted or hashed auxiliary structure. Composite index column order matters: it serves prefixes of the key, left to right, and nothing else.

## Recognition Signals

- "this query is slow"
- "how do you support search on X"
- deep dive on a database

## Pitfalls

- Assuming an index on (a,b) helps a query filtering only on b — it does not.

## Practice

- Explain a covering index and when it removes a table lookup entirely.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
