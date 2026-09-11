---
id: AI-021
tab: llm-ai
parent: AI-019
kind: topic
label: Offline Evals & Golden Sets
subtitle: ""
glyph: 🗂️
picture: A locked drawer of exam papers with the answers already agreed.
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-044, AI-027]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["The component metric to build first, because retrieval caps everything.", Production traces are where new golden cases come from.]
---
## Memory Hooks

- **Your best eval cases come from real failures** — every incident, bad answer, or support escalation should become a permanent regression test.
- **Golden sets need ownership** — examples rot when product behavior changes. Someone must curate labels, edge cases, and acceptance criteria over time.

## Core Idea

A golden set is versioned inputs with expected outputs or acceptance criteria, run on every change. Retrieval is measured with recall@k and MRR; generation with task-specific checks, exact match where possible, and judges where not.

## Recognition Signals

- "how do you test this"
- CI for AI systems
- regression prevention

## Pitfalls

- A golden set that never grows, so it stops representing production within a month.

## Practice

- Define pass criteria for a summarisation task that are not "looks good".

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
