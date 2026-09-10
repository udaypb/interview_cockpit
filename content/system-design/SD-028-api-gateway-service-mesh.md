---
id: SD-028
tab: system-design
parent: SD-022
kind: topic
label: API Gateway & Service Mesh
subtitle: ""
glyph: 🚪
picture: "The building's reception: checks ID, logs the visit, and turns people away politely."
tags: [technology]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Gateway is north-south; mesh is east-west** — clients hit the gateway, services talk through the mesh. Direction tells you where auth, routing, retries, and telemetry belong.
- **Do not make every service rebuild the front door** — rate limits, auth, request shaping, and edge routing belong once at the gateway unless a service truly owns the rule.

## Core Idea

Centralising cross-cutting concerns at the edge keeps services focused, at the cost of a component that must itself be highly available and can become an operational bottleneck.

## Recognition Signals

- Any microservice design, at the boundary
- auth and rate-limiting questions

## Pitfalls

- Putting business logic in the gateway and creating a distributed monolith.

## Practice

- List exactly which concerns belong at the gateway versus in the service.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
