---
id: AI-010
tab: llm-ai
parent: AI-008
kind: topic
label: Chunking Strategy
subtitle: ""
glyph: ✂️
picture: Cutting a book into pages that each still make sense alone.
tags: [underrated, must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-003, AI-035]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 6929277830bb
link_reasons: ["Chunks are measured in tokens and matched as embeddings, not as characters.", The technique that removes the precision-versus-context compromise.]
---
## Memory Hooks

- **Chunk on semantic boundaries, not character counts.** Headings, paragraphs, function definitions. A chunk split mid-sentence retrieves badly and reads worse.
- **Overlap prevents boundary loss**, and attaching parent-document context to each chunk fixes most "the answer was split in two" failures.

## Core Idea

Chunk size trades retrieval precision (small chunks match specifically) against context sufficiency (large chunks contain the full answer). Small-to-big retrieval — match on small chunks, return the surrounding parent — usually beats either extreme.

## Recognition Signals

- poor retrieval quality
- long structured documents
- code or tabular sources

## Pitfalls

- One fixed chunk size across wildly different document types.

## Practice

- Design chunking for a mix of API docs, PDFs with tables, and chat transcripts.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
