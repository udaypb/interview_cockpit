---
id: AI-046
tab: llm-ai
parent: AI-026
kind: topic
label: Prompt Caching & Prefix Stability
subtitle: ""
glyph: 🧊
picture: "A pre-warmed oven: only the new ingredients need heating."
tags: [must-know]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 6b11f6ef827d
---
## Memory Hooks

- **Cache hits require a byte-identical prefix.** Put fixed instructions and tools first, variable content last — one timestamp at the top destroys every hit.
- **Order your context: static → semi-static → dynamic.** That ordering is worth real money at volume.

## Core Idea

Providers cache the processed prefix, so structuring prompts for prefix stability turns a large fraction of input tokens into cheap, fast reads. It is usually the single biggest cost lever available.

## Recognition Signals

- high-volume agents
- long system prompts
- cost-reduction work

## Pitfalls

- Injecting per-request metadata at the top of the prompt.

## Practice

- Reorder an agent prompt for prefix stability and measure the cache-hit rate.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
