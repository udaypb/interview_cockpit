---
id: AI-011
tab: llm-ai
parent: AI-008
kind: topic
label: Vector Search & Hybrid Retrieval
subtitle: ""
glyph: 🧭
picture: "Two search dogs: one follows meaning, one follows the exact scent of the word."
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-003, AI-037, SD-021]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: d92bf08c43ab
link_reasons: [Similarity is geometry over the embeddings produced there., The second stage that converts good recall into good precision., The keyword half of hybrid search is a classic inverted index.]
---
## Memory Hooks

- **Hybrid beats pure vector almost every time** — semantic search misses exact identifiers (error codes, SKUs, names) that keyword search nails. Fuse the rankings.
- **ANN is approximate on purpose** — HNSW and IVF trade a little recall for enormous speed. Know that recall is a tunable knob, not a guarantee.

## Core Idea

Dense retrieval matches meaning through embedding proximity; sparse/BM25 matches literal terms. Reciprocal rank fusion combines them cheaply. A cross-encoder reranker over the top ~50 then buys a big precision win at modest latency.

## Recognition Signals

- "search over our data"
- retrieval quality complaints
- vector DB choice questions

## Pitfalls

- Choosing a dedicated vector database when pgvector or an existing search cluster would do — justify the extra system.

## Practice

- Explain when you would add a reranker and what latency it costs.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
