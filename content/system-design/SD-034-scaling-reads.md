---
id: SD-034
tab: system-design
parent: SD-030
kind: topic
label: Scaling Reads
subtitle: ""
glyph: 📖
picture: "Ten photocopies of the popular book, and the most-borrowed one kept at the desk."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-019, SD-011]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["The cheapest layer to add, and the first one to reach for.", Read replicas are the next lever once caching is exhausted.]
---
## Memory Hooks

- **Index, cache, replica, CDN** — walk that ladder before inventing a distributed system. The cheapest read is the one you avoid or precompute.
- **First ask whether the query is shaped correctly** — bad access patterns do not scale just because you add replicas. Fix indexing and data layout before adding machines.

## Core Idea

Reads scale by adding copies at successively wider layers. Each layer adds staleness, so the design question is which layer's staleness the product tolerates.

## Recognition Signals

- read-heavy product
- "a million users view this"
- p99 latency questions

## Pitfalls

- Adding replicas without addressing replication lag for read-your-writes.

## Practice

- Take a product page at 100k RPS and place each caching layer with an explicit TTL.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
