---
id: SD-042
tab: system-design
parent: SD-038
kind: topic
label: "Bottlenecks, Failure & Operations"
subtitle: ""
glyph: 🚨
picture: "The fire plan on the back of the door: what breaks, how you see it, what you do."
tags: [framework, senior-signal, underrated]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-014, SD-006]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 8e6025db25aa
link_reasons: [The failure modes you are being asked to anticipate., Health checks and draining are where availability is won or lost.]
---
## Memory Hooks

- **Close with the failure story** — single points of failure, what happens when each component dies, and how you would know (metrics, alerts, SLOs).
- **Name the monitoring you would put in.** Very few candidates do this, and it reads as production experience instantly.

## Core Idea

Availability comes from redundancy plus graceful degradation plus fast detection. Discussing observability and rollout (feature flags, canaries) signals someone who has actually operated a system.

## Recognition Signals

- Last 5-10 minutes
- any "what could go wrong" prompt

## Pitfalls

- Running out of time before this section — budget for it deliberately.

## Practice

- For your last design, list the top three failure modes and the metric that would catch each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
