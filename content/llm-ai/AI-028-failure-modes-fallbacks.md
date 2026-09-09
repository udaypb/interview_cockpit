---
id: AI-028
tab: llm-ai
parent: AI-024
kind: topic
label: Failure Modes & Fallbacks
subtitle: ""
glyph: ⚠️
picture: A red-flagged list of the ways AI systems fail that ordinary services never do.
tags: [trap, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: true
links: [SD-014, AI-042, AI-040]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **The AI-specific failure list** — prompt injection through retrieved or tool content; silent quality regression on a provider model update; context overflow truncating the instructions; infinite tool loops; cascading cost blowups; PII leaking into logs or into the model.

## Core Idea

Deterministic systems fail loudly; AI systems fail plausibly. That is what makes fallbacks, guardrails and continuous evaluation non-optional rather than nice-to-have.

## Recognition Signals

- Any production-readiness discussion

## Pitfalls

- Having no fallback when the model provider has an outage or rate-limits you.

## Practice

- For each failure in the hook, name the detection mechanism and the fallback.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
