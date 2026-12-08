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

[Get Started](#get-started) · [Screenshots](#screenshots) · [Study Views](#study-views) · [Memory System](#memory-system) · [Your Data](#your-data)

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

## Screenshots

### The Map and Memory Hooks

Explore the rooms while keeping the selected topic's hooks, review controls, and linked practice in view.

![DSA mind map with the Sliding Window memory hooks and practice checklist](docs/assets/screenshots/mind-map.png)

### Pattern Constellation

Walk through the DSA rooms in space and trace connections between patterns.

![DSA pattern constellation with rooms and connections](docs/assets/screenshots/constellation.png)

<details>
<summary><strong>More screenshots: Signal Trainer and Complexity Sheet</strong></summary>

**Signal Trainer** — practice selecting a pattern from the language of a problem.

![Signal Trainer with a pattern-recognition question and answer choices](docs/assets/screenshots/signal-trainer.png)

**Complexity Sheet** — compare time, space, and leading memory hooks across patterns.

![Searchable complexity sheet grouped by DSA room](docs/assets/screenshots/complexity-sheet.png)

</details>

Screenshots show the local app with its current study data.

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

### Map Facts to Places: The Method of Loci

The **method of loci**, also called a memory palace, gives information a retrieval address. Imagine a familiar route, place a vivid image at each stop, and mentally walk that route when you need to recall the items. A location becomes the cue that helps bring back the associated information.

In a controlled study, six weeks of method-of-loci training improved word-list recall, with benefits still measurable four months later. That supports the mnemonic technique; it does not establish that a software mind map by itself improves interview performance. See [Dresler et al., 2017, *Neuron*](https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266/).

The cockpit adapts this idea into **tracks → rooms → topics → hooks**. Room order provides a route; picture phrases supply imagery; cross-links connect related mechanisms. To use the spatial mnemonic fully, associate the rooms with places you already know.

**Try it with linear scans:**

1. Picture your front door with a giant address book: **hashing remembers what you have seen**.
2. Walk to the hallway, with a hand at each end: **two pointers discard impossible candidates using order**.
3. Reach a window that stretches right and tightens left: **a sliding window maintains a contiguous range**.
4. At the kitchen counter, imagine a running receipt: **prefix sums answer ranges by subtracting two totals**.
5. Close the app and walk those locations mentally. At each stop, explain the mechanism and solve a new example.

The locations help you retrieve the facts. Explaining the invariant and applying it to a fresh problem tests whether you understand them.

### Research Behind the Study Loop

| Method | What the evidence supports | How to use it here |
| :--- | :--- | :--- |
| **Retrieval practice** | Recalling studied material can improve delayed retention compared with additional study. [Roediger & Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x) | Use Cover & Recall, answer aloud, then check and correct your explanation. |
| **Distributed practice** | Spreading learning across sessions has broad support; practice testing and distributed practice received high utility ratings in a major review. [Dunlosky et al., 2013](https://www.psychologicalscience.org/journals/pspi/1529100612453266/) | Return through the Memory Queue over multiple days. The app's exact intervals are a product policy, not a scientifically optimized schedule. |
| **Interleaving** | Mixing problem types improved strategy selection and later performance in mathematics experiments. Transfer to interview prep is a design inference. [Rohrer et al., 2014](https://pubmed.ncbi.nlm.nih.gov/24578089/) | Use Interleaved Drill and explain why a pattern fits before coding. |
| **Self-explanation** | Explaining steps and relationships can support learning, with benefits depending on the task and implementation. [Dunlosky et al., 2013](https://www.psychologicalscience.org/journals/pspi/1529100612453266/) | Write the invariant, trade-off, and failure case in My Notes using your own words. |

The app combines these methods into a study workflow. Its overall effectiveness has not been tested in a controlled trial, and no method guarantees permanent recall.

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

### A 15-Minute Session

1. **Recall · 3 minutes:** open a due topic, cover the explanation, and retrieve its hook and invariant.
2. **Apply · 8 minutes:** attempt a linked problem or trace an unfamiliar example. Choose the pattern before checking the solution.
3. **Repair · 3 minutes:** compare your answer with the material and write one specific correction in My Notes.
4. **Schedule · 1 minute:** check off completed practice, grade your recall honestly, and revisit on another day.

This time split is a suggested routine, not a research-tested prescription.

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
