---
id: AI-016
tab: llm-ai
parent: AI-013
kind: topic
label: Memory & State
subtitle: ""
glyph: 🧠
picture: "A notebook the worker carries: a scratch page for today, a filed section for what matters."
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: [AI-032, AI-009, AI-041]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["Short-term memory is context, and compaction is how it survives length.", Long-term memory is retrieval with a write policy bolted on., The write policy matters more than the read path — noise poisons recall.]
---
## Memory Hooks

- **Context is working memory; retrieval is long-term memory** — context disappears when the window moves, retrieval persists outside the prompt.
- **Memory needs write policy and read policy** — decide what gets stored, who can see it, when it is fetched, and how stale or sensitive facts are forgotten.

## Core Idea

Working state lives in the context window and must be compacted (summarise, prune, offload to files) as it grows. Durable memory is a store with its own write policy, retrieval path and staleness problem — including deciding what is worth remembering at all.

## Recognition Signals

- multi-session assistants
- personalisation
- long-running agents

## Pitfalls

- Writing everything to long-term memory and poisoning future retrieval with noise.

## Practice

- Design memory for an assistant used daily for a year: what is stored, retrieved, forgotten.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
