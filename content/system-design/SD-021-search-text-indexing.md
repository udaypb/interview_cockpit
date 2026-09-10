---
id: SD-021
tab: system-design
parent: SD-016
kind: topic
label: Search & Text Indexing
subtitle: ""
glyph: 🔎
picture: "A book index at the back: word → the pages it appears on."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Inverted index means term to posting list** — the search engine stores where each word appears, then intersects/ranks those lists instead of scanning documents.
- **Search is retrieval plus ranking** — matching finds candidates; BM25/vector/rerank decides order. Keep those two stages separate in your design answer.

## Core Idea

Search engines pre-tokenise and invert documents so a query is a set intersection rather than a scan, then rank by relevance. They are typically near-real-time and eventually consistent with the source of truth, which must be stated.

## Recognition Signals

- "search by keyword"
- "autocomplete"
- "filter and rank results"

## Pitfalls

- Treating Elasticsearch as a primary datastore rather than a derived index you can rebuild.

## Practice

- Explain how you keep a search index in sync with Postgres, and what the lag window means for users.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
