<div align="center">

<img src="docs/assets/logo.svg" width="112" height="112" alt="Interview Cockpit compass">

# Interview Cockpit

### Recognize the pattern. Recall the mechanism. Explain it cold.

A personal interview-prep workspace built around memory hooks,<br>
connected mind maps, and practice that lives in Markdown.

<p>
  <img src="https://img.shields.io/badge/Node.js-18%2B-248a3d?style=flat-square" alt="Node.js 18+">
  <img src="https://img.shields.io/badge/npm_dependencies-0-0071e3?style=flat-square" alt="Zero npm dependencies">
  <img src="https://img.shields.io/badge/content-Markdown-1d1d1f?style=flat-square" alt="Markdown content">
  <img src="https://img.shields.io/badge/study_tracks-4-c85b00?style=flat-square" alt="Four study tracks">
</p>

[Get Started](#get-started) · [Study Views](#study-views) · [Memory System](#memory-system) · [Your Data](#your-data) · [Extend the Map](#extend-the-map)

<br>

**243 markdown nodes · 4 study tracks · 5 ways to explore**

</div>

---

## Built for Recall

Open a topic. Read its visual memory hooks. Cover the explanation and say it aloud. Solve a linked problem, check it off, and mark how confidently you could teach the idea.

The cue, the mechanism, the common mistake, and your own notes stay together. Every study session leaves something you can return to.

| Track | What you practice | Content |
| :--- | :--- | :--- |
| **DSA & Algorithms** | Recognize patterns, derive complexity, choose the invariant | 89 nodes / 81 topics |
| **System Design** | Reason about storage, distributed systems, scale, and failure | 68 nodes / 61 topics |
| **LLM & AI Engineering** | Connect model mechanics, retrieval, agents, evals, and production | 48 nodes / 42 topics |
| **Behavioral** | Retrieve evidence, frame decisions, and tell stories with impact | 38 nodes / 31 topics |

Counts describe the current repository snapshot; node totals include rooms and roots.

## Get Started

You need **Node.js 18+** and Git. No npm dependencies to install. No frontend build step.

```bash
git clone https://github.com/udaypb/interview_cockpit.git
cd interview_cockpit
npm start
```

Open **[localhost:4173](http://localhost:4173)**.

<details>
<summary><strong>Another port or access from your phone</strong></summary>

Choose another port:

```bash
PORT=5000 npm start
```

To use your phone on the same trusted Wi-Fi:

```bash
HOST=0.0.0.0 npm start
```

Open `http://<your-computer-local-ip>:4173` on your phone. Your computer must stay running. The server has no sign-in layer, so keep it on a trusted network.

</details>

## Study Views

One collection of Markdown files, several ways to navigate it.

| View | Use it for |
| :--- | :--- |
| **Mind Map** · `/` | Walk four tracks, follow cross-links, manage practice, notes, tags, and review marks |
| **3D Constellation** · `/galaxy.html` | Explore connections between DSA patterns spatially |
| **Metro Palace** · `/metro.html` | Follow DSA rooms as subway lines and related patterns as connections |
| **Signal Trainer** · `/signals.html` | Turn interviewer wording into pattern recognition through choice, recall, and index modes |
| **Complexity Sheet** · `/sheet.html` | Scan DSA time, space, and leading hooks in one searchable table |

### Keep Your Study Session Moving

- **Memory Queue** brings due material back into view.
- **Interleaved Drill** mixes branches to exercise pattern selection.
- **Tags** opens a searchable list across tracks, filtered by tag and review mark.
- **Practice checkboxes** save completion into Markdown; the top bar shows progress.
- **Room-child collapse** folds nested detail while keeping the room overview visible.
- **Connected topics** let you follow related ideas across tracks.

## Memory System

### See It

Each topic carries a glyph, a picture phrase, and memory hooks: a concrete image, a decision rule, or a mistake worth catching.

> **Top-K uses the opposite heap.** For the K largest values, keep a min-heap: the weakest survivor stays at the top, ready to be evicted.

### Retrieve It

Use **Cover & Recall** before rereading. Explain the mechanism, state the invariant, and name the edge case. Use the Signal Trainer when recognizing the pattern is harder than implementing it.

### Revisit It

Grade what you can explain, then return through the Memory Queue.

| Mark | What it means | Interval policy |
| :--- | :--- | :--- |
| **Blank** | Could not explain it | 1 day |
| **Shaky** | Needed hints | 3 days |
| **Warm** | Correct but slow, or missed an edge | Starts at 7 days, then stretches |
| **Teachable** | Could teach it with no notes | 1 → 1.5 → 2 → 3 days, capped at 3 |

Intervals are stored in `interval_days`. Due dates use calendar-day precision, so fractional intervals are rounded when calculating the review date. Historical marks keep their existing schedules until you grade again.

## Your Data

**The Markdown files are the database.**

```text
content/dsa/DSA-019-binary-search-trees.md
```

Front matter stores identity, hierarchy, tags, and review state. Named sections hold explanations, memory hooks, practice, and personal notes. App edits write back to these files, so you can search them, review diffs, and keep your history in Git.

```markdown
## Practice Questions

- [ ] [Validate BST](https://leetcode.com/problems/validate-binary-search-tree/)
- [x] [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)
```

Checkbox state survives a reload because it is saved in the file. A commit records a snapshot; pushing shares that snapshot with the remote repository.

The content includes personal study notes, review history, and behavioral references. Review these before republishing your own copy.

## Extend the Map

### Add a Topic

Create a Markdown file under `content/<track>/` with a unique, stable `id`, an existing `parent`, a `label`, and a `## Memory Hooks` section. Follow [the operating rules](AGENTS.md) and [the content schema](docs/SCHEMA.md), then reload the app.

Keep rooms small enough to navigate. Nest subtopics when a branch gets crowded. Connect topics when the relationship helps explain a choice.

### Work With an Agent

Point your agent at [`AGENTS.md`](AGENTS.md) before editing content. It defines the hook quality bar and the fields that belong to you: review state, personal notes, and review logs.

### Validate and Seed

| Command | Purpose |
| :--- | :--- |
| `npm start` | Run the local app |
| `npm run lint:content` | Check IDs, parents, links, hooks, and branch size |
| `npm run seed:create` | Create missing seed files only |
| `npm run seed` | Merge seed content under the seeder's preservation rules |
| `npm run reseed` | **Destructive:** force-rewrite seed files, including marks |

Commit or back up content before a batch update. Prefer `seed:create` when you only need missing files.

## Inside the Repo

```text
interview_cockpit/
├── content/                 # Markdown topics and personal study state
│   ├── dsa/
│   ├── system-design/
│   ├── llm-ai/
│   └── behavioral/
├── public/                  # Browser UI and study views
├── server/                  # HTTP API, Markdown store, review scheduling
├── scripts/                 # Seed content, maintenance tools, content lint
├── docs/                    # Schema and project assets
└── AGENTS.md                # Content editing rules
```

<details>
<summary><strong>Local API</strong></summary>

| Method | Route | Purpose |
| :--- | :--- | :--- |
| GET | `/api/bootstrap` | Tracks, review counts, techniques, practice progress |
| GET | `/api/tree/:tab` | A track's topic tree |
| GET | `/api/node/:id` | Topic metadata, body, related nodes, practice questions |
| PATCH | `/api/node/:id` | Save marks, tags, notes, practice checks, supported edits |
| POST | `/api/nodes` | Create a topic or branch |
| GET | `/api/queue` | Due review items |
| GET | `/api/tags` | Tagged items across tracks |
| GET | `/api/drill?n=8` | An interleaved practice set |
| GET | `/api/lint` | Content health |

</details>

<details>
<summary><strong>Keyboard shortcuts</strong></summary>

| Key | Action |
| :--- | :--- |
| `1` / `2` / `3` / `4` | Grade selected topic Blank / Shaky / Warm / Teachable |
| `/` | Focus search |
| `Esc` | Close drawer |

</details>

---

<div align="center">

**Built by [Uday Kiran](https://github.com/udaypb).**<br>
For the moment when understanding has to become an explanation.

[Back to top](#interview-cockpit)

</div>
