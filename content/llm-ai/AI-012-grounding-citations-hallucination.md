---
id: AI-012
tab: llm-ai
parent: AI-008
kind: topic
label: "Grounding, Citations & Hallucination"
subtitle: ""
glyph: 🔖
picture: Every claim carrying a footnote you can actually click.
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: hard
source: ai-engineering
trap: false
links: [AI-020, AI-038]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 19e3db4d86fa
link_reasons: [Hallucination is a measurement problem before it is a prompting problem., "Without a rewarded way to say \"I do not know\", the model will invent."]
---
## Memory Hooks

- **Hallucination is not a bug to be patched, it is a property to be bounded** — you bound it with grounding, citation requirements, abstention paths, and verification.
- **"I do not know" must be a rewarded output.** If the system has no path to abstain, it will always invent something.

## Core Idea

Grounding means every claim traces to retrieved evidence. Practical controls: require citations per claim, verify quoted spans exist in sources, score answer-vs-evidence entailment, and route low-confidence cases to abstention or escalation.

## Recognition Signals

- "how do you stop it making things up"
- regulated or high-stakes domains

## Pitfalls

- Measuring hallucination only by eyeballing outputs, with no entailment metric or golden set.

## Practice

- Describe three concrete mechanisms that reduce hallucination and how you would measure each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
