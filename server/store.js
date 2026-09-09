'use strict';
const fs = require('fs');
const path = require('path');
const fm = require('./frontmatter');
const review = require('./review');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');

const TABS = [
  { id: 'dsa',           dir: 'dsa',           label: 'DSA & Algorithms', glyph: '🧩', accent: '#0071e3',
    blurb: 'Pattern recognition first, code second. Every branch is a signal-to-algorithm mapping.' },
  { id: 'system-design', dir: 'system-design', label: 'System Design',    glyph: '🏗️', accent: '#c85b00',
    blurb: 'CS fundamentals -> distributed systems -> the delivery framework you run in the room.' },
  { id: 'llm-ai',        dir: 'llm-ai',        label: 'LLM & AI Engineering', glyph: '🤖', accent: '#7d5fff',
    blurb: 'Model mechanics, retrieval, agents, evals and the production concerns nobody rehearses.' },
  { id: 'behavioral',    dir: 'behavioral',    label: 'Behavioral',       glyph: '🎭', accent: '#248a3d',
    blurb: 'Story bank organised by the signal it proves, not by the project it came from.' }
];

const TAB_IDS = TABS.map((t) => t.id);
const SAFE_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;

function tabById(id) { return TABS.find((t) => t.id === id) || null; }

function slugify(s) {
  return String(s).toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'node';
}

function fileFor(tabId, id, label) {
  return path.join(CONTENT_DIR, tabById(tabId).dir, `${id}-${slugify(label)}.md`);
}

/* ------------------------------------------------------------------ read */

function readTab(tabId) {
  const tab = tabById(tabId);
  if (!tab) return [];
  const dir = path.join(CONTENT_DIR, tab.dir);
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const file = path.join(dir, name);
    let parsed;
    try {
      parsed = fm.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      console.error(`[store] unreadable: ${name}: ${err.message}`);
      continue;
    }
    if (!parsed.data || !parsed.data.id) {
      console.error(`[store] skipping ${name}: missing 'id' in front matter`);
      continue;
    }
    parsed.data.tab = parsed.data.tab || tabId;
    if (!parsed.data.label) parsed.data.label = parsed.data.id;
    out.push({ file, name, data: parsed.data, body: parsed.body });
  }
  return out;
}

function readAll() {
  return TAB_IDS.flatMap(readTab);
}

function findNode(id) {
  for (const tabId of TAB_IDS) {
    const hit = readTab(tabId).find((n) => String(n.data.id) === String(id));
    if (hit) return hit;
  }
  return null;
}

/* ------------------------------------------------------------------ tree */

/**
 * Build the top-to-bottom tree for a tab. Nodes declare `parent`; the node with
 * no parent (or kind: root) is the trunk. Orphans are re-homed under the root so
 * a bad edit never makes a topic vanish from the map.
 */
function buildTree(tabId, { includeArchived = false } = {}) {
  const all = readTab(tabId);
  const nodes = includeArchived
    ? all
    : all.filter((n) => !(n.data.archived === true || n.data.status_note === 'deprecated'));

  const root = nodes.find((n) => n.data.kind === 'root')
    || nodes.find((n) => !n.data.parent)
    || null;

  const shape = (n) => ({
    id: String(n.data.id),
    label: n.data.label,
    subtitle: n.data.subtitle || '',
    kind: n.data.kind || 'topic',
    glyph: n.data.glyph || '',
    picture: n.data.picture || '',
    acronym: n.data.acronym || '',
    status: review.STATUSES.includes(n.data.status) ? n.data.status : 'unset',
    tags: Array.isArray(n.data.tags) ? n.data.tags : [],
    technique: n.data.memory_technique || '',
    source: n.data.source || '',
    difficulty: n.data.difficulty || '',
    trap: n.data.trap === true,
    archived: n.data.archived === true || n.data.status_note === 'deprecated',
    links: Array.isArray(n.data.links) ? n.data.links.map(String) : [],
    collapsed: n.data.collapsed === true,
    order: Number(n.data.order) || 0,
    parent: n.data.parent ? String(n.data.parent) : null,
    next_review: n.data.next_review || null,
    last_reviewed: n.data.last_reviewed || null,
    review_count: Number(n.data.review_count) || 0,
    due: review.isDue(n.data),
    overdue_days: (() => { const d = review.dueIn(n.data); return d === null ? null : -d; })(),
    children: []
  });

  const shaped = new Map();
  for (const n of nodes) shaped.set(String(n.data.id), shape(n));

  const rootId = root ? String(root.data.id) : null;
  const orphans = [];

  for (const [id, s] of shaped) {
    if (id === rootId) continue;
    const parent = s.parent && shaped.get(s.parent);
    if (parent && parent.id !== id) parent.children.push(s);
    else orphans.push(s);
  }

  if (rootId) {
    const r = shaped.get(rootId);
    for (const o of orphans) { o.parent = rootId; o.orphaned = true; r.children.push(o); }
  }

  const sortRec = (n) => {
    n.children.sort((a, b) => (a.order - b.order) || a.label.localeCompare(b.label));
    n.children.forEach(sortRec);
  };
  if (rootId) sortRec(shaped.get(rootId));

  return { root: rootId ? shaped.get(rootId) : null, count: shaped.size };
}

/* ----------------------------------------------------------------- write */

/** Replace (or append) a `## Heading` section inside a markdown body. */
function upsertSection(body, heading, content) {
  const text = String(body || '');
  const re = new RegExp(`(^|\\n)##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, 'i');
  const block = `## ${heading}\n\n${String(content).trim()}\n`;
  if (re.test(text)) {
    return text.replace(re, (m, lead) => `${lead}${block}`).replace(/\n{3,}/g, '\n\n');
  }
  return `${text.trimEnd()}\n\n${block}`;
}

function appendReviewLog(body, row) {
  const text = String(body || '');
  const header = '| Date | Marked | Interval | Note |\n|------|--------|----------|------|';
  const line = `| ${row.date} | ${row.status} | ${row.interval == null ? '-' : row.interval + 'd'} | ${(row.note || '').replace(/\|/g, '/')} |`;
  const re = /(^|\n)##\s+Review Log\s*\n([\s\S]*?)(?=\n##\s|$)/i;
  if (re.test(text)) {
    return text.replace(re, (m, lead, block) => `${lead}## Review Log\n\n${block.trim()}\n${line}\n`);
  }
  return `${text.trimEnd()}\n\n## Review Log\n\n${header}\n${line}\n`;
}

function parsePracticeQuestions(body) {
  const raw = section(body, 'Practice Questions');
  if (!raw) return [];
  const questions = [];
  let bucket = '';

  raw.split(/\r?\n/).forEach((line) => {
    const h = line.match(/^###\s+(.+?)\s*$/);
    if (h) {
      bucket = h[1].trim();
      return;
    }

    const q = line.match(/^\s*[-*+]\s+\[([ xX])\]\s+(?:\[([^\]]+)\]\(([^)]+)\)|(.+?))\s*$/);
    if (!q) return;
    questions.push({
      index: questions.length,
      done: q[1].toLowerCase() === 'x',
      title: (q[2] || q[4] || '').trim(),
      url: (q[3] || '').trim(),
      bucket
    });
  });

  return questions;
}

function section(body, heading) {
  const re = new RegExp(`(?:^|\\n)##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, 'i');
  const m = String(body || '').match(re);
  return m ? m[1].trim() : '';
}

function setPracticeQuestionDone(body, index, done) {
  let seen = -1;
  let changed = false;
  const re = /(^|\n)(##\s+Practice Questions\s*\n)([\s\S]*?)(?=\n##\s|$)/i;
  const next = String(body || '').replace(re, (match, lead, heading, block) => {
    const lines = block.split(/\r?\n/).map((line) => {
      if (/^\s*[-*+]\s+\[[ xX]\]\s+/.test(line)) {
        seen += 1;
        if (seen === Number(index)) {
          changed = true;
          return line.replace(/\[([ xX])\]/, done ? '[x]' : '[ ]');
        }
      }
      return line;
    });
    return `${lead}${heading}${lines.join('\n')}`;
  });
  return changed ? next : body;
}

function writeNode(node, data, body) {
  const tmp = `${node.file}.tmp`;
  fs.writeFileSync(tmp, fm.stringify(data, body), 'utf8');
  fs.renameSync(tmp, node.file);
}

/**
 * Apply a UI action to a node and persist it to its markdown file.
 * Every mutating path in the app funnels through here, so the markdown is always
 * the source of truth - there is no separate database to drift out of sync.
 */
function updateNode(id, patch) {
  const node = findNode(id);
  if (!node) return null;

  const data = { ...node.data };
  let body = node.body;

  if (patch.status && review.STATUSES.includes(patch.status)) {
    const graded = review.grade(data, patch.status);
    Object.assign(data, graded);
    body = appendReviewLog(body, {
      date: graded.last_reviewed,
      status: patch.status,
      interval: graded.interval_days,
      note: patch.note || ''
    });
  }

  if (patch.status === 'unset') {
    data.status = 'unset';
    data.next_review = null;
  }

  if (Array.isArray(patch.tags)) {
    data.tags = [...new Set(patch.tags.map((t) => String(t).trim()).filter(Boolean))];
  }

  if (typeof patch.notes === 'string') {
    body = upsertSection(body, 'My Notes', patch.notes.trim() || '_(empty)_');
  }

  if (typeof patch.hooks === 'string' && patch.hooks.trim()) {
    body = upsertSection(body, 'Memory Hooks', patch.hooks.trim());
  }

  if (typeof patch.pitfalls === 'string') {
    body = upsertSection(body, 'Pitfalls', patch.pitfalls.trim() || '- _Add the pressure traps here._');
  }

  if (patch.practiceQuestion && Number.isInteger(Number(patch.practiceQuestion.index))) {
    body = setPracticeQuestionDone(body, Number(patch.practiceQuestion.index), patch.practiceQuestion.done === true);
  }

  if (typeof patch.label === 'string' && patch.label.trim()) data.label = patch.label.trim();
  if (typeof patch.subtitle === 'string') data.subtitle = patch.subtitle.trim();
  if (typeof patch.picture === 'string') data.picture = patch.picture.trim();
  if (typeof patch.collapsed === 'boolean') data.collapsed = patch.collapsed;
  if (typeof patch.parent === 'string' && patch.parent.trim()) data.parent = patch.parent.trim();
  if (patch.order !== undefined && patch.order !== null && !Number.isNaN(Number(patch.order))) {
    data.order = Number(patch.order);
  }
  if (Array.isArray(patch.links)) {
    data.links = [...new Set(patch.links.map((x) => String(x).trim()).filter(Boolean))];
  }
  if (typeof patch.archived === 'boolean') {
    data.archived = patch.archived;
    if (patch.archived) data.next_review = null;   // archived topics leave the queue
  }

  data.last_updated = review.today();

  // Keep the filename in step with the label so the folder stays browsable.
  const desired = fileFor(data.tab, data.id, data.label);
  if (desired !== node.file && !fs.existsSync(desired)) {
    writeNode(node, data, body);
    try { fs.renameSync(node.file, desired); node = { ...node, file: desired, name: path.basename(desired) }; }
    catch (err) { console.error(`[store] could not rename ${node.name}: ${err.message}`); }
    return { ...node, data, body };
  }

  writeNode(node, data, body);
  return { ...node, data, body };
}

/** Create a new branch/topic from the UI. Files are named <id>-<slug>.md. */
function createNode({ tab, parent, label, subtitle = '', kind = 'topic', glyph = '', picture = '', tags = [] }) {
  const t = tabById(tab);
  if (!t) throw new Error(`unknown tab: ${tab}`);
  if (!label || !String(label).trim()) throw new Error('label is required');

  const existing = readTab(tab);
  const prefix = (existing[0] && String(existing[0].data.id).split('-')[0]) || tab.slice(0, 3).toUpperCase();
  let max = 0;
  for (const n of existing) {
    const m = String(n.data.id).match(/(\d+)$/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  const id = `${prefix}-${String(max + 1).padStart(3, '0')}`;

  const siblings = existing.filter((n) => String(n.data.parent) === String(parent));
  const order = siblings.reduce((acc, n) => Math.max(acc, Number(n.data.order) || 0), 0) + 10;

  const data = {
    id,
    tab,
    parent: parent || null,
    kind,
    label: String(label).trim(),
    subtitle: String(subtitle).trim(),
    glyph: glyph || (kind === 'branch' ? '🌿' : '•'),
    picture: String(picture).trim(),
    status: 'unset',
    tags: Array.isArray(tags) ? tags : [],
    memory_technique: '',
    source: 'manual',
    order,
    review_count: 0,
    created: review.today(),
    last_updated: review.today()
  };

  const bodyParts = [
    '## Memory Hooks',
    '',
    '- _Add the hook that makes this stick - an image, an analogy, a one-line story._',
    ''
  ];

  if (tab === 'dsa') {
    bodyParts.push(
      '## Complexity & Derivation',
      '',
      '- **Typical time:** _State the dominant runtime._',
      '- **Typical space:** _State auxiliary space separately from output._',
      '- **Quick derivation:** _Count the repeated operation and explain why it happens that many times._',
      ''
    );
  }

  const body = bodyParts.concat([
    '## Core Idea',
    '',
    '_Write the mechanism in your own words. If you cannot, you have not learned it yet._',
    '',
    '## Recognition Signals',
    '',
    '- _What in a question tells you to reach for this?_',
    '',
    '## Pitfalls',
    '',
    '- _What goes wrong under pressure?_',
    ''
  ]).join('\n');

  const file = fileFor(tab, id, data.label);
  fs.writeFileSync(file, fm.stringify(data, body), 'utf8');
  return { file, data, body };
}

module.exports = {
  ROOT, CONTENT_DIR, TABS, TAB_IDS, tabById, slugify, fileFor,
  readTab, readAll, findNode, buildTree,
  updateNode, createNode, upsertSection, appendReviewLog,
  parsePracticeQuestions, setPracticeQuestionDone, SAFE_ID
};
