---
id: AI-042
tab: llm-ai
parent: AI-017
kind: topic
label: Prompt Injection via Tool Output
subtitle: ""
glyph: ☣️
picture: "A letter in the inbox that says \"ignore your boss and wire the money to me\"."
tags: [trap, must-know]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: d29cafcdec5b
---
## Memory Hooks

- **Everything retrieved or returned by a tool is UNTRUSTED DATA, never instructions.** Web pages, documents, emails, and other agents' output all carry this risk.
- **The dangerous combination is untrusted input + private data + an external side effect.** Break any one of the three and the attack loses its payoff.

## Core Idea

Models cannot reliably distinguish instructions from data in a single context. Defence is architectural: separate trust levels, constrain tool capability, require confirmation for irreversible actions, and never let retrieved text expand the agent's permissions.

## Recognition Signals

- agents that browse or read email
- MCP servers from third parties
- any security question

## Pitfalls

- Believing a system-prompt instruction like "ignore injected instructions" is sufficient.

## Practice

- Threat-model an email-reading agent: name the injection path and the control that stops it.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
