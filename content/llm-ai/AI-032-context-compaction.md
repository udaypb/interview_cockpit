---
id: AI-032
tab: llm-ai
parent: AI-006
kind: topic
label: Context Compaction
subtitle: ""
glyph: 🗜️
picture: "Folding the notes you have taken so far into one clean page, then continuing."
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: c094693b2c68
---
## Memory Hooks

- **Summarise, prune, or offload to files — pick per content type.** Tool outputs prune, reasoning summarises, artefacts go to disk with a pointer left behind.
- **Compaction is lossy and the loss is silent.** Keep identifiers and decisions verbatim; compress narrative only.

## Core Idea

Long-running agents inevitably exceed the window, so the design question is what to discard. A tiered policy (verbatim recent, summarised mid, offloaded old) keeps cost bounded without losing the thread.

## Recognition Signals

- long agent sessions
- multi-turn assistants
- rising cost per turn

## Pitfalls

- Summarising away the original task requirement, so the agent drifts.

## Practice

- Design a context budget for a 100-turn session: what is kept verbatim, summarised, dropped.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
