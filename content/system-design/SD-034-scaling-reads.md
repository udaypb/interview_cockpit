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
last_updated: 2026-09-06
---
## Memory Hooks

- **Index → cache → replicas → CDN**, in that order of cheapness. Most "scale reads" answers should start with "first, is the query indexed?"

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
