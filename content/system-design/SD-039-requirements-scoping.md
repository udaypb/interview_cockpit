---
id: SD-039
tab: system-design
parent: SD-038
kind: topic
label: Requirements & Scoping
subtitle: ""
glyph: 📝
picture: A short list on a whiteboard that both of you agreed to before any box was drawn.
tags: [framework, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 88b82d957cfd
---
## Memory Hooks

- **Functional (what it does) then non-functional (how well)** — and get the non-functionals *quantified*: how many users, read:write ratio, latency target, consistency need.
- **Explicitly say what is out of scope.** It buys you time and shows judgement rather than omission.

## Core Idea

Scoping controls the entire remaining 40 minutes. Without a stated scale you cannot justify any architectural decision, which makes every later choice look arbitrary.

## Recognition Signals

- First 5-8 minutes of every system design interview

## Pitfalls

- Accepting a vague "millions of users" without converting it into RPS and storage.

## Practice

- For three classic problems, write the scoping list in under five minutes each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
