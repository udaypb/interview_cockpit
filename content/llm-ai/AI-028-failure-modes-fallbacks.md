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
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Model providers fail like any dependency and need the same resilience kit., The AI-specific failure with no equivalent in ordinary services., Runaway loops are the failure mode most likely to reach your bill.]
---
## Memory Hooks

- **Name the AI failure list** — injection, context overflow, silent model drift, tool loops, cost blowups, PII leaks, and confident wrong answers.
- **Fallbacks should degrade the task, not hide the failure** — ask for clarification, abstain, route to a cheaper model, use cached evidence, or hand off to a human with context.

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
