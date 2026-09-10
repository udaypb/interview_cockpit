---
id: AI-007
tab: llm-ai
parent: AI-002
kind: topic
label: Prompting vs Fine-tuning vs RAG
subtitle: ""
glyph: 🎛️
picture: "Three knobs: tell it, teach it, or hand it the book."
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: ai-fundamentals
trap: false
links: []
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 509bf384c6b1
---
## Memory Hooks

- **Knowledge problem ⇒ RAG. Behaviour/format problem ⇒ fine-tune. Everything else ⇒ prompt first.** That triage line answers the question cleanly.
- **Fine-tuning does not reliably add facts** — it shapes style, format and task behaviour. Facts belong in retrieval where they can be updated and cited.

## Core Idea

Order of escalation: prompt engineering (cheapest, fastest to iterate), retrieval (fresh, citable, updatable knowledge), then fine-tuning (durable behaviour change, expensive to maintain, needs a dataset and an eval set).

## Recognition Signals

- "should we fine-tune?" — a very common trap question

## Pitfalls

- Reaching for fine-tuning before there is an evaluation set to prove it helped.

## Practice

- Give a one-minute answer to "should we fine-tune for our domain?" with the decision criteria.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
