---
id: AI-039
tab: llm-ai
parent: AI-014
kind: topic
label: Tool Schema Design
subtitle: ""
glyph: 🔧
picture: Labelled drawers versus a junk drawer — the worker only reaches correctly into labelled ones.
tags: [must-know, high-frequency]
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
seed_hash: 6d47905e8028
---
## Memory Hooks

- **Tool ambiguity is the top cause of wrong tool selection.** Few tools, sharply distinct, with descriptions that say when NOT to use them.
- **Design tools for the model, not for your API surface.** One `search_orders(customer, date_range)` beats five thin CRUD wrappers.

## Core Idea

The tool description is a prompt. Overlapping tools, vague names and leaked internal jargon degrade selection accuracy far more than model choice does.

## Recognition Signals

- agent picks the wrong tool
- many-tool systems
- MCP server design

## Pitfalls

- Exposing 40 tools and wondering why accuracy collapsed.

## Practice

- Take an API with 12 endpoints and design the 4 tools an agent should actually see.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
