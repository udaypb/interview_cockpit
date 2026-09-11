---
id: SD-032
tab: system-design
parent: SD-030
kind: topic
label: Managing Long-Running Tasks
subtitle: ""
glyph: ⏳
picture: "A cloakroom ticket: you get the stub immediately, the coat is fetched later."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-024, SD-065]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["One of the two common queue substrates, chosen when replay matters.", "The operational detail: retries, visibility timeouts and poison messages."]
---
## Memory Hooks

- **Accept, enqueue, return an id** — a minute-long job should not hold an HTTP request hostage. Give the client a handle and move the work behind a queue.
- **Progress is a separate product surface** — polling, callbacks, or push updates need their own state model: queued, running, succeeded, failed, expired.

## Core Idea

Decoupling request acceptance from execution via a queue and worker pool keeps the API responsive, gives you retry and backpressure, and lets you scale workers independently.

## Recognition Signals

- video encoding
- report generation
- bulk import
- image processing

## Pitfalls

- No dead-letter queue, so poison messages retry forever.

## Practice

- Design a video upload-to-playable pipeline with status visible to the user throughout.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
