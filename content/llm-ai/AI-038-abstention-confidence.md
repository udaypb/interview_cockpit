---
id: AI-038
tab: llm-ai
parent: AI-012
kind: topic
label: Abstention & Confidence
subtitle: ""
glyph: 🤐
picture: "A witness allowed to say \"I did not see that\" without being punished for it."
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
last_updated: 2026-09-10
seed_hash: d8ed7be8b6fe
---
## Memory Hooks

- **If there is no path to "I do not know", the system will always invent.** Make abstention an explicit, rewarded output in the prompt AND in the eval set.
- **Escalate rather than guess** when confidence is low — to a human, a search, or a clarifying question.

## Core Idea

Calibrated refusal is a product feature. Measuring it requires eval cases whose correct answer is abstention, otherwise the metric quietly rewards confident fabrication.

## Recognition Signals

- regulated domains
- support automation
- "it made up a policy"

## Pitfalls

- Over-abstaining until the assistant is useless — track both directions.

## Practice

- Add unanswerable questions to your golden set and measure the abstention rate.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
