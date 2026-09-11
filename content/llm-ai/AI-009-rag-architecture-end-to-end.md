---
id: AI-009
tab: llm-ai
parent: AI-008
kind: topic
label: RAG Architecture End-to-End
subtitle: ""
glyph: 🔄
picture: "Two loops: one offline that builds the library, one online that fetches from it."
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-010, AI-011, AI-012, AI-044]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [The offline half — bad chunks cap the quality of everything downstream., The online half that decides which chunks the model ever sees., Retrieval is only useful if the answer is actually tied to what was retrieved., "Retrieval recall bounds the whole pipeline, so measure it separately."]
---
## Memory Hooks

- **RAG has two pipelines** — offline ingestion loads, chunks, embeds, and indexes; online serving rewrites, retrieves, reranks, and generates.
- **Bad retrieval cannot be fixed by eloquent generation** — if the right evidence never enters context, the model is guessing with nicer grammar.

## Core Idea

RAG grounds generation in retrieved evidence, giving freshness, citability and domain knowledge without retraining. Quality is dominated by retrieval quality — if the right chunk is not retrieved, no amount of prompting saves the answer.

## Recognition Signals

- "chatbot over our docs"
- "reduce hallucination"
- any knowledge-grounded assistant

## Pitfalls

- Debugging generation when the actual failure is retrieval — always measure retrieval recall separately.

## Practice

- Draw both pipelines and mark where you would measure quality in each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
