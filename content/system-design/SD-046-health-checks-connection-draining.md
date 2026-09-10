---
id: SD-046
tab: system-design
parent: SD-006
kind: topic
label: Health Checks & Connection Draining
subtitle: ""
glyph: 🩺
picture: "A doctor who only checks the patient is breathing, never whether they can stand."
tags: [operations, trap]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: e21708d9a0a7
---
## Memory Hooks

- **A shallow health check (process alive) keeps routing traffic to a node that cannot reach its database.** Deep checks test dependencies — but must not cascade, or one slow DB marks the whole fleet unhealthy.
- **Draining before deploy** — stop new connections, let in-flight finish, then terminate. Skipping it is why deploys show up as error spikes.

## Core Idea

Health checking is the control loop for availability. Too shallow and you route into failure; too deep and correlated dependency blips remove your entire fleet at once.

## Recognition Signals

- "zero-downtime deploys"
- "why did errors spike during rollout"

## Pitfalls

- Health check timeouts longer than the LB's interval, so failures are detected far too late.

## Practice

- Design a health check that catches a broken DB connection without fleet-wide cascade.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
