---
id: SD-014
tab: system-design
parent: SD-008
kind: topic
label: "Failure, Retries & Backpressure"
subtitle: ""
glyph: 🛑
picture: "A dam with a spillway: when the flood comes you release pressure rather than burst."
tags: [senior-signal, must-know]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: [SD-007, SD-054, SD-053]
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 934f3ee18048
link_reasons: [Retries are only safe because the endpoint is idempotent., What you reach for once retries alone start amplifying the outage., The specific failure mode retries create if you do not decorrelate them.]
---
## Memory Hooks

- **Retries without jitter cause the outage** — synchronised retry storms are self-inflicted DDoS. Exponential backoff *with jitter*, always.
- **Circuit breaker = stop calling the thing that is already down.** Failing fast preserves your own threads for traffic you can still serve.

## Core Idea

In distributed systems the interesting failures are partial and correlated. Timeouts, bounded retries with jitter, circuit breakers, bulkheads and load shedding are the standard kit; the goal is graceful degradation rather than cascading collapse.

## Recognition Signals

- "what happens when the downstream is slow"
- anything about resilience or SLOs

## Pitfalls

- Retrying non-idempotent operations.
- Timeouts longer than the caller's timeout, so work continues after nobody is listening.

## Practice

- Trace how one slow dependency exhausts a thread pool and takes down an unrelated endpoint.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
