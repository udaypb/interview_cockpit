---
id: AI-014
tab: llm-ai
parent: AI-013
kind: topic
label: The Agent Loop & Tool Calling
subtitle: ""
glyph: 🔁
picture: "A hamster wheel with a brake: think, act, observe — and a hard stop after N turns."
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [AI-015, AI-039, AI-040, AI-017]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: c7a3d3204e78
link_reasons: [First decide whether you need a loop at all — a chain is cheaper and testable., Tool descriptions are prompts; ambiguity here causes most wrong tool choices., "The loop needs bounds, or it burns budget and never stops.", "How tools are exposed to the loop in a standard, composable way."]
---
## Memory Hooks

- **Reason → act → observe, repeated.** An agent is a while-loop around a model with tools. Everything else is engineering around that loop.
- **Always bound the loop** — max iterations, wall-clock timeout, and a cost ceiling. Unbounded agents are the production incident everyone eventually has.

## Core Idea

Tool calling turns the model into a controller: it emits a structured call, your runtime executes it deterministically, and the result re-enters the context. Reliability comes from tight tool schemas, validated arguments, and clear failure messages the model can actually recover from.

## Recognition Signals

- "build an agent that..."
- workflow automation
- anything with external actions

## Pitfalls

- Overloaded tools with vague descriptions — tool ambiguity is the top cause of wrong tool selection.
- Returning raw stack traces to the model instead of actionable error text.

## Practice

- Design the tool schema for an on-call agent and state the guardrails on each destructive action.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
