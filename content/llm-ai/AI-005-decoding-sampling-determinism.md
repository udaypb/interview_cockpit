---
id: AI-005
tab: llm-ai
parent: AI-002
kind: topic
label: "Decoding, Sampling & Determinism"
subtitle: ""
glyph: 🎲
picture: "A dial from \"always the safest word\" to \"surprise me\"."
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: ai-fundamentals
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **Temperature 0 is not deterministic in production** — batching, hardware and floating-point non-associativity still introduce variation. Say this; it shows you have shipped something.

## Core Idea

The model outputs a probability distribution over the vocabulary; temperature, top-k and top-p reshape it before sampling. Lower settings give consistency, higher give diversity — and structured output tasks almost always want low.

## Recognition Signals

- "how do you make output consistent"
- structured/JSON output
- evaluation reproducibility

## Pitfalls

- Promising deterministic output in a contract or test suite.

## Practice

- Explain how you would test a non-deterministic endpoint in CI.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
