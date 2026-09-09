# Interview Cockpit

A local, markdown-backed prep system: four mind maps, memory hooks on every box, and
a spaced-repetition queue that tells you what to revisit.

**Zero dependencies.** No `npm install`. Node 18+ and nothing else.

```bash
node server/index.js        # or: npm start
# → http://localhost:4173
```

---

## What it is

Four tabs, each a top-to-bottom mind map built from a folder of markdown files:

| Tab | Content | Built from |
|-----|---------|-----------|
| 🧩 DSA & Algorithms | 6 rooms, 52 topics | NeetCode roadmap + AlgoMonster patterns |
| 🏗️ System Design | 6 rooms, 61 topics | CS + distributed fundamentals, Hello Interview spine |
| 🤖 LLM & AI Engineering | 5 rooms, 42 topics | mechanism, RAG, agents, evals, production |
| 🎭 Behavioral | 6 rooms, 31 topics | linked to your existing `udaypb-knowledge-brain` story bank |

213 nodes, three levels deep, with 145 cross-links between related topics.

Click a box → the right panel opens with its memory hooks, core idea, recognition
signals, pitfalls and practice. Mark how well you know it, tag it, write your own
notes. **Every one of those actions writes straight back into the markdown file.**

## The markdown IS the database

There is no database, no JSON blob, no localStorage. One file per box:

```
content/dsa/DSA-006-sliding-window.md
```

Front matter holds the state (status, tags, review dates); the body holds the
content. So the whole thing is greppable, diffable, git-versionable, and editable by
you or by any AI agent in your editor — and the app picks up external edits on the
next page load.

## The memory system

Twelve techniques from the retention research, each wired to a specific control so
you use it by using the app rather than by remembering to. Hit **🧠 Method** in the
app for the full list. The load-bearing ones:

- **Dual coding** — every box carries a glyph *and* a picture phrase, so you see an
  image before you read words.
- **Spaced repetition** — the colour you mark IS your Leitner box.
  Red → 1 day, orange → 3, yellow → 7, green → 1 → 1.5 → 2 → 3 days.
  Yellow still stretches with repeated warm passes. Marking is the only action;
  the schedule is automatic.
- **Active recall** — **Cover & Recall** blurs the panel so you answer from memory first.
- **Chunking** — branches are capped at ~7 children.
- **Memory palace** — each tab is a palace, each branch a room with a fixed walk order.
- **Interleaving** — **🔀 Drill** builds a set that deliberately pulls one topic from
  each different branch, because interviews test *selection*, not execution.
- **Von Restorff** — trap nodes render with a red hazard border so they stand out.
- **Generation effect** — *My Notes* saves your wording next to the canonical wording.

## Marking scale

| Mark | Means | Next review |
|------|-------|-------------|
| 🔴 Blank | Could not explain it | 1 day |
| 🟠 Shaky | Needed hints | 3 days |
| 🟡 Warm | Right but slow, or missed an edge | 7 days, stretching |
| 🟢 Teachable | Could teach it cold, no notes | 1, 1.5, 2, then 3 days |

Green is a *teaching* bar, not a reading bar. Be honest — the schedule is only as
good as the marks.

## Keyboard

| Key | Action |
|-----|--------|
| `1` `2` `3` `4` | Mark selected topic red / orange / yellow / green |
| `/` | Focus search |
| `Esc` | Close drawer |

## Growing the map

Three ways, all ending in the same markdown:

1. **In the app** — collapse/expand, tag, mark, write notes.
2. **In your editor** — add a `.md` file with `id`, `tab`, `parent`, `label` and a
   `## Memory Hooks` section. Reload the page; it appears.
3. **With an AI agent** — point it at [`AGENTS.md`](./AGENTS.md), which is the full
   schema and the rules about which fields it must never touch. Ask it to research a
   topic and add branches; it writes markdown, you reload.

```bash
npm run lint:content   # orphans, bad parents, bad links, missing hooks, oversized branches
npm run seed           # create missing + merge content updates (your marks are preserved)
npm run seed:create    # only create missing files, change nothing else
npm run reseed         # DESTRUCTIVE: rewrite seed files, wiping marks
```

**ids are stable.** The seeder matches existing nodes by (tab, label), so new
sub-topics can be inserted anywhere without renumbering — nothing you have marked
is ever orphaned. It also preserves any section heading it does not own, so notes
and agent-added sections like `## Resources` survive a reseed.

### Reconfiguring the map

Structure is entirely `parent` + `order` in front matter. Move a topic to a
different room by changing `parent`; reorder siblings with `order` (steps of 10).
Retire something with `archived: true` — it leaves the map, the stats and the
queue, but the file and its review history stay. All of it is also reachable over
the API (`PATCH /api/node/:id`).

### Cross-links

`links: [SD-019, AI-034]` in front matter connects related topics. Links are
directionless in the UI, show as clickable chips in the panel (which navigate
across tabs), and draw as dashed purple edges on the map **only while that box is
selected** — drawing all 145 at once would be unreadable.

## Layout

```
server/     zero-dep HTTP server, markdown store, spaced-repetition rules
public/     the UI (vanilla JS, no build step)
content/    the database — one markdown file per box
scripts/    seed data and the content linter
```

## API

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/bootstrap` | tabs, stats, technique catalogue, queue count |
| GET | `/api/tree/:tab` | the tree for one tab |
| GET | `/api/node/:id` | one node's front matter + body |
| PATCH | `/api/node/:id` | mark / tag / notes / collapse → writes markdown |
| POST | `/api/nodes` | create a new node |
| GET | `/api/queue` | what is due, ordered by damage not just lateness |
| GET | `/api/drill?n=8` | interleaved retrieval set |
| GET | `/api/lint` | content health |

## Port

`PORT=5000 node server/index.js` if 4173 is taken.
