---
id: AI-023
tab: llm-ai
parent: AI-019
kind: topic
label: Online Evaluation & Guardrails
subtitle: ""
glyph: 🛡️
picture: A bouncer at the entrance and a supervisor watching the floor.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: [AI-042, AI-028]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [The main adversarial input guardrails exist to catch., Guardrails are only half the answer; you still need a path when they fire.]
---
## Memory Hooks

- **Guard both doors** — input guardrails catch injection and abuse; output guardrails catch PII, unsafe text, bad schema, and policy violations.
- **Online evals are tripwires, not proofs** — they catch drift in live traffic, but they need human review paths for ambiguous or high-impact failures.

## Core Idea

Online you rely on implicit signals (thumbs, edits, retries, escalation rate), shadow deployments and canaries. Guardrails are deterministic checks around a probabilistic core — schema validation, allowlists, and blocking policies that never depend on the model behaving.

## Recognition Signals

- production rollout
- safety questions
- "what if it says something wrong"

## Pitfalls

- Relying on the model to police itself with no deterministic layer.

## Practice

- List the guardrails for an agent that can send customer emails.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
