---
id: AI-027
tab: llm-ai
parent: AI-024
kind: topic
label: Observability & Tracing
subtitle: ""
glyph: 🔬
picture: "A flight recorder capturing every prompt, tool call and token on the way down."
tags: [senior-signal, underrated]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: [SD-042, AI-021, AI-048]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["Same discipline as distributed tracing, extended with prompts and tokens.", A trace you can replay is a test case you can keep., The concrete span and attribute layout for one agent turn.]
---
## Memory Hooks

- **Record the whole span tree** — prompt, retrieved chunks, tool calls, tokens, cost, latency, model version, and outcome. Without that context, the bug cannot be replayed.
- **AI debugging is evidence reconstruction** — traces let you answer whether failure came from retrieval, prompt, tool output, model behavior, or product code.

## Core Idea

AI observability extends distributed tracing with the model-specific payloads. OpenTelemetry spans per step, plus captured inputs/outputs, is what lets you answer "why did it do that?" days later — and feeds your golden set.

## Recognition Signals

- debugging production AI
- "a user says it gave a wrong answer"

## Pitfalls

- Logging only the final answer, making every incident unreproducible.
- Capturing prompts containing PII with no redaction policy.

## Practice

- Design the span tree for one agent turn and name the attributes on each span.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
