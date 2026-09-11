---
id: AI-040
tab: llm-ai
parent: AI-014
kind: topic
label: Error Recovery & Termination
subtitle: ""
glyph: 🛑
picture: "A hamster wheel with a brake, a fuel gauge and a bell."
tags: [trap, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: true
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: daba1c21eff9
---
## Memory Hooks

- **Bound every loop three ways: max iterations, wall-clock timeout, and cost ceiling.** Unbounded agents are the production incident everyone eventually has.
- **Return errors the model can act on.** "Connection refused" is useless; "customer_id must be numeric, got 'ABC'" gets fixed on the next turn.

## Core Idea

Agents fail by looping, not by crashing. Termination conditions and actionable error text are what convert a demo into something safe to leave running.

## Recognition Signals

- agent burns tokens without finishing
- repeated identical tool calls
- production readiness review

## Pitfalls

- Retrying the same failing call forever with no state change.

## Practice

- List every termination condition for an on-call agent and what it does on each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
