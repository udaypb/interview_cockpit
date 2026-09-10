---
id: AI-017
tab: llm-ai
parent: AI-013
kind: topic
label: MCP & Tool Interoperability
subtitle: ""
glyph: 🔌
picture: A universal socket so any tool plugs into any model without a custom adapter.
tags: [technology]
memory_technique: dual-coding
difficulty: medium
source: ai-engineering
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **MCP is the model-tool adapter** — servers expose tools and resources; clients host the model and call them. It turns N by M integrations into N plus M.
- **Schemas are the contract** — good tool names, arguments, descriptions, and error shapes matter more than the transport detail in an interview answer.

## Core Idea

A protocol layer for tool exposure means capabilities become composable and independently versioned instead of hard-coded per application. The engineering concerns become discovery, permissioning, versioning and trust of tool output.

## Recognition Signals

- tool ecosystems
- plugin architectures
- agent platform design

## Pitfalls

- Trusting tool output as instructions — tool results are untrusted data, and prompt injection arrives through them.

## Practice

- Explain the security model: which inputs are trusted, and where injection can enter.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
