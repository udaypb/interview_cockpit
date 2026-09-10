---
id: SD-016
tab: system-design
parent: SD-001
kind: branch
label: Room 3 · Data & Storage
subtitle: Model · Index · Cache · Blob
glyph: 🗄️
picture: "A warehouse: shelves (tables), a card catalogue (indexes), a hot desk near the door (cache), and a loading bay for crates (blobs)."
acronym: Model · Index · Cache · Blob
tags: [room]
memory_technique: chunking
source: seed
order: 30
walk_order: 3
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: ca678ebf58fe
---
## Memory Hooks

- **Acronym** — Model · Index · Cache · Blob
- **Picture** — A warehouse: shelves (tables), a card catalogue (indexes), a hot desk near the door (cache), and a loading bay for crates (blobs).
- **Walk the room** — You model the data, index the access paths, cache the hot reads, and push the big crates out to object storage where they belong.

## Core Idea

This room groups 5 topics. Chunking works because working memory holds only a handful of slots — one room is one slot.

## Contents

- SQL vs NoSQL & Data Modelling
- Indexing & Query Performance
- Caching Strategies
- Blob & Object Storage
- Search & Text Indexing

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
