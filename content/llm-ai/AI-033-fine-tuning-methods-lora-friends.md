---
id: AI-033
tab: llm-ai
parent: AI-007
kind: topic
label: Fine-tuning Methods (LoRA & friends)
subtitle: ""
glyph: 🧵
picture: Tailoring a suit with a few clever stitches instead of reweaving the cloth.
tags: [technology]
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
seed_hash: e6c347ac66c8
---
## Memory Hooks

- **LoRA trains small low-rank adapters and freezes the base weights** — a fraction of the cost and memory, and adapters are swappable per task.
- **You need an eval set before you fine-tune, not after.** Otherwise you cannot tell improvement from regression.

## Core Idea

Parameter-efficient fine-tuning changes behaviour and format reliably, and knowledge only weakly. The lasting cost is maintenance: every base-model upgrade re-opens the question.

## Recognition Signals

- consistent format/tone requirements
- domain jargon
- latency-driven distillation to a smaller model

## Pitfalls

- Fine-tuning to add facts that change — those belong in retrieval.

## Practice

- Give the decision criteria for fine-tune vs RAG in under a minute.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
