---
id: AI-006
tab: llm-ai
parent: AI-002
kind: topic
label: Context Window & Context Engineering
subtitle: ""
glyph: 📜
picture: "A desk with limited surface: everything you put on it competes for space and attention."
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: ai-fundamentals
trap: false
links: [AI-010, AI-046, AI-016, AI-031]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 7b2de5f1d1a8
link_reasons: [Chunk size decides how much of the window each retrieved piece consumes., "What you put first, and whether it stays byte-identical, decides the cost.", Memory is the answer once the conversation outgrows the window., "Position inside the window changes accuracy, so ordering is a design decision."]
---
## Memory Hooks

- **Lost in the middle** — models attend best to the start and end of the context. Put instructions first and the critical evidence last.
- **A bigger window is not a free upgrade** — it costs latency, money, and often accuracy through dilution. Curating context beats stuffing it.

## Core Idea

Context engineering is the discipline of deciding what the model sees: instructions, retrieved evidence, tool results, history, and their order and compression. It is where most real quality gains come from, well before fine-tuning.

## Recognition Signals

- long documents
- multi-turn agents
- "quality got worse as we added more data"

## Pitfalls

- Letting conversation history grow unbounded until cost and confusion both explode.

## Practice

- Design a context budget for an agent: fixed instructions, rolling history, retrieved evidence.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
