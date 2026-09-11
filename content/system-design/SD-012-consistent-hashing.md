---
id: SD-012
tab: system-design
parent: SD-008
kind: topic
label: Consistent Hashing
subtitle: ""
glyph: ⭕
picture: A clock face with servers pinned at hours; adding one only steals the minutes just before it.
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-025, SD-019]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 78f94f533bb4
link_reasons: ["Both are built directly on the ring, so their behaviour follows from it.", Cache clusters use the ring so a node loss does not invalidate everything.]
---
## Memory Hooks

- **Plain `hash % N` remaps almost everything when N changes.** Consistent hashing remaps only ~1/N of keys. That is the entire reason it exists.
- **Virtual nodes fix lumpiness** — each physical server occupies many points on the ring, or load distributes unevenly.

## Core Idea

Mapping both keys and servers onto one ring means a server joining or leaving only affects its immediate arc, which is what makes elastic scaling of caches and partitioned stores practical.

## Recognition Signals

- cache clusters
- DynamoDB/Cassandra internals
- "what happens when you add a node"

## Pitfalls

- Forgetting virtual nodes and getting a badly skewed distribution with few servers.

## Practice

- Explain what happens to in-flight cache hits when a node dies mid-request.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
