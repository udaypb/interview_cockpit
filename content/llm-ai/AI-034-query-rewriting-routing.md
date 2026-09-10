---
id: AI-034
tab: llm-ai
parent: AI-009
kind: topic
label: Query Rewriting & Routing
subtitle: ""
glyph: 🧭
picture: A librarian who rephrases your mumbled question before searching the shelves.
tags: [underrated]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 4f178cddbbaa
---
## Memory Hooks

- **The user's raw question is often a bad search query** — especially follow-ups like "what about the second one?" Rewrite against conversation history first.
- **Route before you retrieve.** Not every question needs the vector store; some need SQL, an API, or nothing at all.

## Core Idea

Retrieval quality is bounded by query quality. Rewriting (decontextualise, expand, split multi-part questions) and routing to the right source are the cheapest available improvements to a RAG system.

## Recognition Signals

- multi-turn chat over documents
- poor recall on follow-ups
- mixed structured/unstructured sources

## Pitfalls

- Embedding the raw follow-up question and retrieving nothing relevant.

## Practice

- Design rewriting for "and what did it cost?" three turns into a conversation.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
