---
id: AI-015
tab: llm-ai
parent: AI-013
kind: topic
label: Workflows vs Agents
subtitle: ""
glyph: 🗺️
picture: "A railway with fixed stations, next to an off-road vehicle that picks its own route."
tags: [senior-signal, must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: [SD-032, SD-036]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [The same orchestration problem backend systems already solved with queues., Multi-step agent work needs compensations exactly like a distributed transaction.]
---
## Memory Hooks

- **If you can draw the flowchart, build the workflow** — deterministic paths are cheaper, faster, testable, and easier to debug.
- **Use agents when the path is discovered at runtime** — autonomy is for unknown tool choices, branching research, and changing state, not for dressing up a known sequence.

## Core Idea

Prompt chaining, routing and parallelisation are predictable orchestration patterns. True agents choose their own steps, which buys flexibility and costs predictability, latency, and evaluation difficulty. The senior answer starts with the least autonomy that solves the problem.

## Recognition Signals

- "should this be an agent?"
- cost and latency concerns
- reliability requirements

## Pitfalls

- Building a multi-agent system where a three-step chain would have been better and 10x cheaper.

## Practice

- Take an agentic design and rewrite it as a deterministic workflow; name what is lost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
