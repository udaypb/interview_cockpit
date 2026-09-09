# Content schema (quick reference)

Full rules and the agent contract live in [`../AGENTS.md`](../AGENTS.md).

## Minimum viable node

```markdown
---
id: DSA-099
tab: dsa
parent: DSA-002
kind: topic
label: Monotonic Deque
glyph: "📿"
picture: "A queue of beads where you snap off any bead smaller than the one arriving."
status: unset
tags: [pattern]
order: 95
---

## Memory Hooks

- **Sliding window maximum ⇒ monotonic deque.** The front is always the current max.

## Core Idea

...
```

Drop that file into `content/dsa/`, reload the page, and it appears under Room 1.

## Field reference

| Field | Who owns it | Notes |
|-------|-------------|-------|
| `id` | agent/human | unique per tab, immutable |
| `tab` | agent/human | `dsa` \| `system-design` \| `llm-ai` \| `behavioral` |
| `parent` | agent/human | must be an existing id |
| `kind` | agent/human | `root` \| `branch` \| `topic` |
| `label`, `subtitle` | agent/human | box text |
| `glyph`, `picture` | agent/human | dual-coding pair — always set both |
| `acronym`, `walk_order` | agent/human | branches only |
| `tags` | **the app + human** | app writes on tag toggle |
| `memory_technique` | agent/human | id from the technique catalogue |
| `difficulty` | agent/human | `easy` \| `medium` \| `hard` |
| `source` | agent/human | shown as a pill |
| `trap` | agent/human | `true` renders the hazard style |
| `order` | agent/human | sibling sort, steps of 10 |
| `collapsed` | **the app** | UI state |
| `status` | **the app** | never write this by hand |
| `last_reviewed`, `next_review`, `review_count`, `review_streak`, `interval_days` | **the app** | the schedule — never touch |

## Section reference

| Heading | Rendered as |
|---------|-------------|
| `## Memory Hooks` | amber card at the top of the panel |
| `## Complexity & Derivation` | top-of-panel runtime/space note with a quick derivation |
| `## Core Idea` | body prose |
| `## Recognition Signals` | body list |
| `## Pitfalls` | editable textarea in the panel; saves back to markdown |
| `## Practice` | body list |
| `## Practice Questions` | checkboxed problem links; the checkbox is the completion state |
| `## My Notes` | the editable textarea — **app-owned** |
| `## Review Log` | the mark history table — **app-owned** |
| anything else | rendered in document order |
