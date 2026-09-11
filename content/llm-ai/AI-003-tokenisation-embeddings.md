---
id: AI-003
tab: llm-ai
parent: AI-002
kind: topic
label: Tokenisation & Embeddings
subtitle: ""
glyph: 🔤
picture: "A shredder that cuts words into familiar scraps, then files each scrap by meaning."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-fundamentals
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 7b898480802e
---
## Memory Hooks

- **The model never sees your text** — it sees token ids. That is why it miscounts letters, why non-English costs more tokens, and why "strawberry" trips it up.
- **Embeddings put meaning in geometry** — similar meaning, nearby vectors. Cosine similarity is just "do these point the same way".

## Core Idea

Subword tokenisation (BPE and friends) balances vocabulary size against sequence length. Embeddings map tokens (and, separately, whole documents) into a vector space where distance approximates semantic relatedness — the basis of every retrieval system.

## Recognition Signals

- cost/latency estimation
- "why did it fail on this input"
- anything retrieval-related

## Pitfalls

- Comparing embeddings from two different models.
- Assuming token count equals word count when budgeting cost.

## Practice

- Estimate the token cost of a 10-page document and the resulting price per request.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
