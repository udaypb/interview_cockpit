---
id: DSA-037
tab: dsa
parent: DSA-034
kind: topic
label: Testing & Self-Debugging
subtitle: ""
glyph: 🧪
picture: "Walking your own code with a pencil, playing the role of the machine."
tags: [meta]
memory_technique: dual-coding
difficulty: easy
source: execution
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Three tests, always** — the happy path, the empty/single input, and the adversarial one (duplicates, negatives, all-same, overflow).
- **Find your own bug** — spotting and fixing your own error scores higher than never having one pointed out.

## Core Idea

Dry-running is where correctness is actually established in an interview, since you usually cannot execute. It is also the cheapest place to catch off-by-one errors.

## Recognition Signals

- After the code is written, before you say "done"

## Pitfalls

- Declaring completion and letting the interviewer find the null-input crash.

## Practice

- On every problem, list edge cases *before* coding and check them off after.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
