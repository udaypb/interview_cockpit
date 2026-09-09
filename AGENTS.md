# AGENTS.md — Interview Cockpit operating rules

**Read this before touching anything in `content/`.**

This repo is a personal interview-prep cockpit. Four mind maps (DSA, System Design,
LLM & AI Engineering, Behavioral) are rendered from markdown files. **The markdown
files are the database.** There is no other store. Everything the UI shows and
everything the user marks lives in front matter and section headings.

Owner: Uday Kiran Prativadi Bhayankaram.

---

## Your job as an agent

You will usually be asked to do one of these:

1. **Research and add branches/topics** — go read the current material (AlgoMonster,
   NeetCode, Hello Interview, papers, docs), then add or refine nodes.
2. **Prune** — mark stale or duplicated nodes, or re-parent them.
3. **Deepen a node** — improve its memory hooks, core idea, signals, pitfalls.
4. **Report** — run the lint endpoint or script and tell the user what needs attention.

---

## Hard rules

1. **Never touch a user-owned field.** These belong to the human and the UI:
   `status`, `last_reviewed`, `next_review`, `review_count`, `review_streak`,
   `interval_days`, the `## My Notes` section, and the `## Review Log` table.
   Rewriting any of these destroys their spaced-repetition schedule.
2. **Never delete a file** unless explicitly told to. To retire a node, set
   `archived: true` in front matter — it disappears from the map, the stats and
   the review queue, but the file and its history survive.
3. **`id` must be unique within a tab and must never change** once created —
   `parent` fields reference it.
4. **Every node needs `## Memory Hooks`.** A node without hooks is a flashcard, not
   a memory aid, and the whole system is built on hooks.
5. **Respect the chunking limit** — if a branch would exceed ~7 direct children,
   split it into two branches instead. Working memory is the constraint being
   designed around. Depth is unlimited: prefer nesting a sub-topic under its
   parent topic over widening a room.
6. **Cross-link generously, but only where the connection is load-bearing.** Two to
   four links per topic. `links` is directionless in the UI — declaring it on one
   side shows it on both — so do not declare it twice.
7. **Write hooks, not summaries.** See the quality bar below.
8. After a batch of changes, run `npm run lint:content` and fix what it reports.

---

## File layout

```
content/
├── dsa/            DSA-###-slug.md
├── system-design/  SD-###-slug.md
├── llm-ai/         AI-###-slug.md
└── behavioral/     BEH-###-slug.md
```

Filename is `<id>-<slugified label>.md`. The id inside the file is authoritative;
the filename is for humans browsing the folder.

---

## Front matter schema

```yaml
---
id: DSA-006              # REQUIRED. Unique within the tab. Never change it.
tab: dsa                 # REQUIRED. dsa | system-design | llm-ai | behavioral
parent: DSA-002          # REQUIRED except for the one root. Must be an existing id.
kind: topic              # root | branch | topic
label: Sliding Window    # REQUIRED. Shown on the box.
subtitle: ""             # Optional one-liner (mainly used by root/branch).
glyph: "🪟"              # Dual-coding: the visual anchor on the box.
picture: "A stretchy picture frame sliding along the belt..."   # Dual-coding: the image phrase.
acronym: ""              # Branches only: the mnemonic for this room.
status: unset            # USER-OWNED. unset | red | orange | yellow | green
tags: [pattern, high-frequency]
memory_technique: dual-coding   # id from scripts/seed-data/memory-techniques.js
difficulty: medium              # easy | medium | hard
source: neetcode                # where this came from - shown as a pill
trap: false                     # true renders the box with a red hazard style
archived: false                 # true hides it from the map, stats and review queue
links: [SD-019, SD-041]         # cross-links to related topics, any tab
order: 40                       # sort order among siblings (steps of 10)
collapsed: false                # UI state, written by the app
walk_order: 1                   # branches only: position in the memory-palace walk
review_count: 0                 # USER-OWNED
last_reviewed: 2026-09-06       # USER-OWNED
next_review: 2026-09-27         # USER-OWNED
created: 2026-09-06
last_updated: 2026-09-06
---
```

## Body schema

Sections are matched by their `##` heading. Use exactly these names:

```markdown
## Memory Hooks        <- REQUIRED. Rendered in the amber card at the top of the panel.
## Complexity & Derivation <- REQUIRED for DSA boxes. Runtime, space, and quick derivation.
## Core Idea           <- The mechanism, in plain words.
## Recognition Signals <- What in a question tells you to reach for this.
## Pitfalls            <- What goes wrong under pressure.
## Practice            <- Problems or drills.
## Practice Questions  <- Checkboxed problem links; [ ]/[x] is the completion state.
## My Notes            <- USER-OWNED. Never write here.
## Review Log          <- USER-OWNED. Never write here.
```

Any other `## Section` you add renders after Core Idea in document order, so you can
add e.g. `## Why It Exists` or `## Production Example` freely.

---

## The quality bar for hooks

A hook is not a summary. It is the thing that makes the topic retrievable under
pressure. Good hooks are:

- **Concrete and visual** — "Grow right, shrink left" beats "maintain a window".
- **Decision-shaped** — "Top-K uses the *opposite* heap" tells you what to do.
- **Honest about the trap** — name the mistake people actually make.

Bad hook: *"Sliding window is a technique for subarray problems."*
Good hook: *"**Contiguity is the tell** — the word *substring* means contiguous,
which means window. *Subsequence* means skipping is allowed, which means DP."*

Two to three hooks per node. More than four and none of them stick.

---

## Adding a node — checklist

1. Pick the tab and the parent branch. Check the parent will not exceed ~7 children.
2. Take the next free numeric id for that tab (`ls content/<dir>` and add one).
3. Set `order` to slot it where it belongs among siblings (steps of 10).
4. Write `glyph` + `picture` (dual coding) — both, always.
5. Write 2-3 hooks that meet the bar above.
6. For DSA boxes, fill Complexity & Derivation directly after Memory Hooks.
7. Fill Core Idea, Recognition Signals, Pitfalls, Practice.
8. Leave every user-owned field at its default (`status: unset`, `review_count: 0`,
   no `last_reviewed`/`next_review`).
9. Run `npm run lint:content`.

## Adding a whole branch

Also give it `kind: branch`, an `acronym`, a `walk_order`, and a `## Memory Hooks`
section containing the acronym, the picture, and a one-sentence linking story that
chains its children in order. Branches are memory-palace rooms; the walk order and
the story are what make the room navigable.

---

## Research sources to use

- **DSA**: AlgoMonster (patterns and the keyword→algorithm cheat sheet), NeetCode
  roadmap, LeetCode problem tags.
- **System design**: Hello Interview "System Design in a Hurry" (core concepts, key
  technologies, patterns, question breakdowns), DDIA for fundamentals.
- **LLM/AI**: provider engineering docs, agent/eval literature, model cards.
- **Behavioral**: the user's own story bank at
  `~/Documents/DRIVE/udaypb-knowledge-brain/wiki/behavioral-interviews/` — reference
  those `BI###` / `STR###` / `WEAK###` ids in `source`, do not duplicate their text.

When you add material from research, put the source name in `source:` and any URLs
in a `## Resources` section.

---

## Commands

```bash
npm start              # serve at http://localhost:4173
npm run seed           # create missing + merge content updates (safe, default)
npm run seed:create    # only create missing files, change nothing else
npm run reseed         # DESTRUCTIVE - rewrites seed files, wiping marks
npm run lint:content   # orphans, bad parents, bad links, missing hooks, oversized branches
```

---

## Two ways to add content

**1. Write the markdown directly** (best for one-off additions). Drop a file into
`content/<tab>/`, reload the page. Nothing else needed.

**2. Extend the seed data** (best for research batches, and it is reproducible).
Each tab has an optional expansion module `scripts/seed-data/<tab>-deep.js`:

```js
module.exports = {
  // new sub-topics, keyed by the EXACT label of the parent topic
  children: {
    'Caching Strategies': [
      { label: 'Write-Behind Caching', glyph: '🖊️', difficulty: 'hard',
        source: 'hellointerview', tags: ['pattern'],
        picture: 'A note scribbled now and filed properly later.',
        hooks: ['**...**'], core: '...', signals: ['...'], pitfalls: ['...'], practice: ['...'] }
    ]
  },
  // cross-links, declared by label in either direction (one side is enough)
  links: {
    'Caching Strategies': ['Scaling Reads', 'Redis']
  }
};
```

Then `npm run seed`. **ids are stable**: existing nodes are matched by (tab, label)
and keep the id they already have, so inserting sub-topics anywhere never
renumbers anything and never orphans a mark.

### What `npm run seed` does to an EXISTING file

Refreshed from seed data: `parent, kind, glyph, picture, acronym, difficulty,
source, trap, order, memory_technique, links, walk_order, subtitle` and the
sections `Memory Hooks, Core Idea, Recognition Signals, Pitfalls, Practice, Contents`.

Never touched: `status, last_reviewed, next_review, review_count, review_streak,
interval_days, tags, collapsed, archived, created`, the `## My Notes` and
`## Review Log` sections, **and any section heading the seeder does not own** —
so an agent can add `## Resources` or `## Production Example` and reseeding keeps it.
