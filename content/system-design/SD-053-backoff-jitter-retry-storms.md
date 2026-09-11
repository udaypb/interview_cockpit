---
id: SD-053
tab: system-design
parent: SD-014
kind: topic
label: "Backoff, Jitter & Retry Storms"
subtitle: ""
glyph: 🌪️
picture: A thousand people all redialling at exactly the same second.
tags: [must-know, trap]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 1a32d2cd1f55
---
## Memory Hooks

- **Exponential backoff WITH jitter.** Without jitter, every client retries in lockstep and you have built a self-inflicted DDoS on your own recovering service.
- **Budget retries, do not just cap them** — a retry budget (e.g. max 10% of traffic) prevents a partial outage becoming a total one.

## Core Idea

Retries multiply load exactly when a service is least able to serve it. Backoff spreads them in time, jitter decorrelates clients, and budgets bound the total amplification.

## Recognition Signals

- "downstream is failing"
- thundering herd
- post-incident review questions

## Pitfalls

- Retrying at every layer of the stack, multiplying attempts geometrically.

## Practice

- Trace how a 3-layer stack with 3 retries each turns one request into 27.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
