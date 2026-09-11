---
id: AI-018
tab: llm-ai
parent: AI-013
kind: topic
label: Multi-Agent Systems
subtitle: ""
glyph: 👥
picture: A small team with one lead — not a committee where everyone talks at once.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: [AI-015, AI-032]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["Justify the extra agents on parallelism and context isolation, not personas.", Subagents exist largely to keep each context window small and focused.]
---
## Memory Hooks

- **Split for context and parallelism, not theater** — separate agents help when they hold different evidence or run independent work, not when they are just personas.
- **Coordination is the tax** — every handoff risks lost context, duplicate work, and inconsistent conclusions. Use multi-agent only when the parallel gain beats that tax.

## Core Idea

Orchestrator-worker patterns let subagents explore in parallel with independent context budgets, then hand condensed findings back. The costs are token multiplication, coordination failure, and much harder debugging and evaluation.

## Recognition Signals

- research/deep-search products
- large parallelisable tasks

## Pitfalls

- Agents handing each other summaries until the original requirement has quietly been lost.

## Practice

- Justify a multi-agent design purely on parallelism and context isolation, with no persona hand-waving.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
