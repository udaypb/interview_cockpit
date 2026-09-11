---
id: AI-048
tab: llm-ai
parent: AI-027
kind: topic
label: Span Tree Design
subtitle: ""
glyph: 🌲
picture: "A flight recorder with one track per instrument, all on the same clock."
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: c01fbbd9d84f
---
## Memory Hooks

- **One span per step, with the exact inputs attached: prompt, retrieved chunk ids, tool args, tokens, cost, latency, outcome.** Without the exact context, the bug is not reproducible.
- **Redact at capture time, not at query time.** PII in traces is a compliance problem you cannot retroactively fix.

## Core Idea

AI tracing is distributed tracing plus payloads. The trace doubles as your golden-set feeder: every production failure you can replay becomes a permanent test case.

## Recognition Signals

- debugging production agents
- "a user says it answered wrong yesterday"

## Pitfalls

- Logging only the final answer, making every incident unreproducible.

## Practice

- Define the span tree and attributes for one agent turn end to end.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
