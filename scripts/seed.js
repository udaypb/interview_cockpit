'use strict';
/**
 * Expands the seed-data modules into the markdown files that ARE the app's database.
 *
 *   node scripts/seed.js            # create missing + merge content updates (safe)
 *   node scripts/seed.js --create   # only create missing files, touch nothing else
 *   node scripts/seed.js --force    # rewrite everything (DESTROYS your marks)
 *
 * Safety model
 * ------------
 * ids are STABLE. Existing files are matched by (tab, label) and keep the id they
 * already have; only genuinely new nodes get a fresh id after the current maximum.
 * That means sub-topics can be inserted anywhere in the seed data without
 * renumbering - and therefore without orphaning anything you have already marked.
 *
 * In merge mode these fields are refreshed from seed data:
 *   parent, kind, glyph, picture, acronym, difficulty, source, trap, order,
 *   memory_technique, links, walk_order, subtitle
 * and these body sections are regenerated:
 *   Memory Hooks, Core Idea, Recognition Signals, Pitfalls, Practice, Contents
 *
 * These are NEVER touched on an existing file:
 *   status, last_reviewed, next_review, review_count, review_streak, interval_days,
 *   tags, collapsed, archived, created, and the My Notes / Review Log sections.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const fm = require('../server/frontmatter');
const store = require('../server/store');

const FORCE = process.argv.includes('--force');
const CREATE_ONLY = process.argv.includes('--create');
const TODAY = new Date().toISOString().slice(0, 10);

const DATASETS = [
  require('./seed-data/dsa'),
  require('./seed-data/system-design'),
  require('./seed-data/llm-ai'),
  require('./seed-data/behavioral')
];

/**
 * Optional per-tab expansion modules. Each may export:
 *   children:     { '<parent topic label>': [ topicSpec, ... ] }
 *   branchTopics: { '<branch label>': [ topicSpec, ... ] }   append topics to a room
 *   branches:     [ branchSpec, ... ]                        add a whole new room
 *   links:        { '<topic label>': ['<other topic label>', ...] }
 * Keeping these separate from the trunk data keeps diffs readable when the map
 * is deepened, and lets links be declared by label instead of by volatile id.
 */
function loadDeep(tab) {
  try { return require(`./seed-data/${tab}-deep`); }
  catch (err) { if (err.code === 'MODULE_NOT_FOUND') return { children: {}, links: {} }; throw err; }
}

const USER_OWNED = ['status', 'last_reviewed', 'next_review', 'review_count',
  'review_streak', 'interval_days', 'tags', 'collapsed', 'archived', 'created'];

const bullets = (list) => (list || []).map((x) => `- ${x}`).join('\n');

function buildBody(topic) {
  const parts = [];
  if (topic.hooks && topic.hooks.length) parts.push('## Memory Hooks', '', bullets(topic.hooks), '');
  if (topic.complexity) {
    const c = topic.complexity;
    const rows = [];
    if (c.time) rows.push(`**Typical time:** ${c.time}`);
    if (c.space) rows.push(`**Typical space:** ${c.space}`);
    if (c.derivation) rows.push(`**Quick derivation:** ${c.derivation}`);
    parts.push('## Complexity & Derivation', '', bullets(rows), '');
  }
  if (topic.core) parts.push('## Core Idea', '', topic.core, '');
  if (topic.signals && topic.signals.length) parts.push('## Recognition Signals', '', bullets(topic.signals), '');
  if (topic.pitfalls && topic.pitfalls.length) parts.push('## Pitfalls', '', bullets(topic.pitfalls), '');
  if (topic.practice && topic.practice.length) parts.push('## Practice', '', bullets(topic.practice), '');
  return parts.join('\n');
}

function buildBranchBody(branch) {
  const hooks = [];
  if (branch.acronym) hooks.push(`**Acronym** — ${branch.acronym}`);
  if (branch.picture) hooks.push(`**Picture** — ${branch.picture}`);
  if (branch.story) hooks.push(`**Walk the room** — ${branch.story}`);
  return [
    '## Memory Hooks', '', bullets(hooks), '',
    '## Core Idea', '',
    `This room groups ${(branch.topics || []).length} topics. Chunking works because working memory holds only a handful of slots — one room is one slot.`, '',
    '## Contents', '', bullets((branch.topics || []).map((t) => t.label)), ''
  ].join('\n');
}

const NOTES_PLACEHOLDER = '_(empty — write your own explanation here; the generation effect is real)_';

/**
 * Canonical section order for a node body.
 *
 * The panel is read top to bottom, so order is content design, not cosmetics:
 * hooks first (the retrieval cue), then the cost of the technique, then the
 * mechanism, then how to spot it, then what goes wrong, then problems to drill.
 * Sections not listed here keep their relative order and sit just before
 * My Notes, so an agent can add its own without them being shuffled on reseed.
 */
const SECTION_ORDER = [
  'Memory Hooks',
  'Complexity & Derivation',
  'Core Idea',
  'Strategy Cheatcode',
  'Recognition Signals',
  'Pitfalls',
  'Practice',
  'Practice Questions',
  'Contents'
];
const TAIL_SECTIONS = ['My Notes', 'Review Log'];

/** Sections the seeder owns and regenerates from seed data. */
const SEED_OWNED = ['Memory Hooks', 'Complexity & Derivation', 'Core Idea',
  'Recognition Signals', 'Pitfalls', 'Practice', 'Contents'];

/** Parse a markdown body into an ordered [heading, content] list. */
function parseSections(body) {
  const out = [];
  const re = /(?:^|\n)##\s+([^\n]+)\n([\s\S]*?)(?=\n##\s|$)/g;
  let m;
  while ((m = re.exec(String(body || '')))) out.push([m[1].trim(), m[2].trim()]);
  return out;
}

function isPlaceholder(text) {
  return !text || /^_\(empty[^)]*\)_$/i.test(text.trim());
}

/**
 * Merge freshly generated sections over an existing file.
 * Seed-owned sections are replaced; everything else is carried through, and the
 * result is emitted in SECTION_ORDER so a reseed never shuffles the layout.
 */
/**
 * Fingerprint of the seed-owned sections of `body`, limited to the sections the
 * seed data actually supplies. Stored in front matter as `seed_hash` so the next
 * run can tell "unchanged since I generated it" from "a human edited this".
 */
function seedOwnedDigest(body, freshBody) {
  const freshKeys = [...new Map(parseSections(freshBody)).keys()]
    .filter((k) => SEED_OWNED.some((x) => x.toLowerCase() === k.toLowerCase()));
  const src = new Map(parseSections(body));
  const blob = freshKeys.map((k) => {
    const hit = [...src.keys()].find((x) => x.toLowerCase() === k.toLowerCase());
    return `${k}\n${(hit ? src.get(hit) : '').replace(/\s+/g, ' ').trim()}`;
  }).join('\n--\n');
  return crypto.createHash('sha1').update(blob).digest('hex').slice(0, 12);
}

function mergeBody(existingBody, freshBody, regenerateSeedOwned = true) {
  let fresh = new Map(parseSections(freshBody));
  if (!regenerateSeedOwned) {
    // The file was edited by hand since the seeder last wrote it. Keep every
    // section that already exists; only genuinely NEW sections are allowed in.
    const onDisk = new Set(parseSections(existingBody).map(([h]) => h.toLowerCase()));
    fresh = new Map([...fresh].filter(([h]) => !onDisk.has(h.toLowerCase())));
  }
  const existing = parseSections(existingBody);
  const merged = new Map();
  const extraOrder = [];

  for (const [heading, content] of existing) {
    const canonical = SEED_OWNED.find((s) => s.toLowerCase() === heading.toLowerCase());
    const freshHas = [...fresh.keys()].some((k) => k.toLowerCase() === heading.toLowerCase());
    // A seed-owned section is only replaced when the seed data actually supplies
    // one. If seed data is silent, whatever is on disk is kept - otherwise
    // reseeding would delete hand-written sections the trunk data knows nothing
    // about (this is how Complexity & Derivation got dropped once).
    if (canonical && freshHas) continue;           // regenerated below
    if (TAIL_SECTIONS.some((s) => s.toLowerCase() === heading.toLowerCase())) {
      merged.set(heading, content);
      continue;
    }
    merged.set(heading, content);
    if (!SECTION_ORDER.some((s) => s.toLowerCase() === heading.toLowerCase())) {
      extraOrder.push(heading);
    }
  }
  for (const [heading, content] of fresh) merged.set(heading, content);

  const emitted = new Set();
  const parts = [];
  const push = (heading) => {
    const key = [...merged.keys()].find((k) => k.toLowerCase() === heading.toLowerCase());
    if (!key || emitted.has(key)) return;
    emitted.add(key);
    parts.push(`## ${key}\n\n${merged.get(key)}`);
  };

  SECTION_ORDER.forEach(push);
  extraOrder.forEach(push);
  for (const key of merged.keys()) if (!emitted.has(key) && !TAIL_SECTIONS.includes(key)) push(key);

  const notesKey = [...merged.keys()].find((k) => k.toLowerCase() === 'my notes');
  const notes = notesKey ? merged.get(notesKey) : '';
  parts.push(`## My Notes\n\n${isPlaceholder(notes) ? NOTES_PLACEHOLDER : notes}`);

  const logKey = [...merged.keys()].find((k) => k.toLowerCase() === 'review log');
  if (logKey && merged.get(logKey)) parts.push(`## Review Log\n\n${merged.get(logKey)}`);

  return parts.join('\n\n') + '\n';
}

/* ------------------------------------------------------------- id registry */

function buildRegistry(tabId) {
  const existing = store.readTab(tabId);
  const byLabel = new Map();
  let max = 0;
  for (const n of existing) {
    byLabel.set(String(n.data.label).trim().toLowerCase(), { id: String(n.data.id), file: n.file, data: n.data, body: n.body });
    const m = String(n.data.id).match(/(\d+)$/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return { byLabel, next: max + 1 };
}

const stats = { created: 0, merged: 0, unchanged: 0, rewritten: 0, newIds: [], linked: 0, attached: 0, protected: 0 };
const registries = new Map();
const deepByTab = new Map();

function emit(tabId, prefix, reg, spec, body) {
  const key = String(spec.label).trim().toLowerCase();
  const hit = reg.byLabel.get(key);

  if (!hit) {
    const id = `${prefix}-${String(reg.next++).padStart(3, '0')}`;
    const data = { id, ...spec, status: 'unset', review_count: 0, created: TODAY, last_updated: TODAY };
    data.seed_hash = seedOwnedDigest(body, body);
    const file = store.fileFor(tabId, id, spec.label);
    fs.writeFileSync(file, fm.stringify(data, `${body.trimEnd()}\n\n## My Notes\n\n${NOTES_PLACEHOLDER}\n`), 'utf8');
    reg.byLabel.set(key, { id, file, data, body });
    stats.created++;
    stats.newIds.push(`${id} ${spec.label}`);
    return id;
  }

  if (CREATE_ONLY) { stats.unchanged++; return hit.id; }

  if (FORCE) {
    const data = { id: hit.id, ...spec, status: 'unset', review_count: 0, created: TODAY, last_updated: TODAY };
    fs.writeFileSync(hit.file, fm.stringify(data, `${body.trimEnd()}\n\n## My Notes\n\n${NOTES_PLACEHOLDER}\n`), 'utf8');
    stats.rewritten++;
    return hit.id;
  }

  // merge: refresh structure + canonical content, keep everything user-owned
  const data = { id: hit.id, ...spec };
  for (const k of USER_OWNED) if (hit.data[k] !== undefined) data[k] = hit.data[k];
  data.created = hit.data.created || TODAY;
  data.last_updated = TODAY;

  // Generated-with-local-modifications protocol: regenerate only when the file
  // still matches what the seeder last wrote. No stored hash means this file
  // predates the protocol, so adopt whatever is on disk as the baseline.
  const freshDigest = seedOwnedDigest(body, body);
  const diskDigest = seedOwnedDigest(hit.body, body);
  const storedHash = hit.data.seed_hash;

  // Regenerate only when the file still matches what the seeder last wrote.
  // A file with no stored hash is only adopted as "clean" if it already equals
  // the seed output; otherwise it is treated as hand-written and marked custom,
  // which protects it from every future run (use --force to override).
  const regenerate = storedHash
    ? storedHash === diskDigest
    : diskDigest === freshDigest;
  if (!regenerate) stats.protected++;

  const nextBody = mergeBody(hit.body, body, regenerate);
  data.seed_hash = regenerate ? freshDigest : 'custom';
  const before = fm.stringify(hit.data, hit.body);
  const after = fm.stringify(data, nextBody);
  if (before === after) { stats.unchanged++; return hit.id; }

  fs.writeFileSync(hit.file, after, 'utf8');
  stats.merged++;
  return hit.id;
}

/* --------------------------------------------------------------- expansion */

for (const set of DATASETS) {
  const { tab, prefix } = set;
  fs.mkdirSync(path.join(store.CONTENT_DIR, store.tabById(tab).dir), { recursive: true });
  const reg = buildRegistry(tab);
  const deep = loadDeep(tab);
  registries.set(tab, reg);
  deepByTab.set(tab, deep);

  const rootId = emit(tab, prefix, reg, {
    tab, parent: null, kind: 'root',
    label: set.root.label, subtitle: set.root.subtitle || '',
    glyph: set.root.glyph || '', picture: set.root.picture || '',
    acronym: set.root.acronym || '',
    tags: ['root'], memory_technique: 'method-of-loci',
    source: 'seed', order: 0
  }, set.root.body || '');

  const consumed = new Set();

  /** Write one topic (and its children, recursively) under a given parent id. */
  const writeTopic = (topic, parentId, order) => {
    const extra = deep.children[topic.label] || [];
    if (extra.length) consumed.add(topic.label);

    const id = emit(tab, prefix, reg, {
      tab, parent: parentId, kind: 'topic',
      label: topic.label, subtitle: topic.subtitle || '',
      glyph: topic.glyph || '•', picture: topic.picture || '',
      tags: topic.tags || [],
      memory_technique: topic.technique || 'dual-coding',
      difficulty: topic.difficulty || '',
      source: topic.source || 'seed',
      trap: topic.trap === true,
      links: topic.links || [],
      order
    }, buildBody(topic));

    let childOrder = 0;
    for (const child of [...(topic.children || []), ...extra]) {
      childOrder += 10;
      writeTopic(child, id, childOrder);
    }
    return id;
  };

  let branchOrder = 0;
  for (const branch of set.branches) {
    branchOrder += 10;
    const branchId = emit(tab, prefix, reg, {
      tab, parent: rootId, kind: 'branch',
      label: branch.label, subtitle: branch.acronym || '',
      glyph: branch.glyph || '🌿', picture: branch.picture || '',
      acronym: branch.acronym || '',
      tags: ['room'], memory_technique: branch.technique || 'chunking',
      source: 'seed', order: branch.order || branchOrder,
      walk_order: branch.walk_order || branchOrder / 10
    }, buildBranchBody(branch));

    let topicOrder = 0;
    for (const topic of branch.topics || []) { topicOrder += 10; writeTopic(topic, branchId, topicOrder); }
  }

  /* Append extra topics to an existing room, continuing that room's order. */
  for (const [branchLabel, topics] of Object.entries(deep.branchTopics || {})) {
    const hit = reg.byLabel.get(branchLabel.trim().toLowerCase());
    if (!hit) { console.warn(`  ! branch not found: ${tab} / ${branchLabel}`); continue; }
    // Exclude the topics we are about to (re)write, or their own order from a
    // previous run gets counted and the sort order inflates on every seed.
    const adding = new Set(topics.map((t) => String(t.label).toLowerCase()));
    const siblings = store.readTab(tab).filter((n) => String(n.data.parent) === String(hit.id)
      && !adding.has(String(n.data.label).toLowerCase()));
    let o = siblings.reduce((acc, n) => Math.max(acc, Number(n.data.order) || 0), 0);
    for (const topic of topics) { o += 10; writeTopic(topic, hit.id, o); }
  }

  /* Add whole new rooms declared in the expansion module. */
  for (const branch of deep.branches || []) {
    branchOrder += 10;
    const branchId = emit(tab, prefix, reg, {
      tab, parent: rootId, kind: 'branch',
      label: branch.label, subtitle: branch.acronym || '',
      glyph: branch.glyph || '🌿', picture: branch.picture || '',
      acronym: branch.acronym || '',
      tags: ['room'], memory_technique: branch.technique || 'chunking',
      source: 'seed', order: branch.order || branchOrder,
      walk_order: branch.walk_order || branchOrder / 10
    }, buildBranchBody(branch));
    let topicOrder = 0;
    for (const topic of branch.topics || []) { topicOrder += 10; writeTopic(topic, branchId, topicOrder); }
  }

  /**
   * Attach-to-existing pass. A `children` key whose parent is NOT in the trunk
   * seed data is matched against nodes already on disk by label - which is how
   * sub-topics get added under a box that was created by hand or by another
   * agent, without that box having to be moved into seed data first.
   */
  for (const [parentLabel, kids] of Object.entries(deep.children || {})) {
    if (consumed.has(parentLabel)) continue;
    const hit = reg.byLabel.get(parentLabel.trim().toLowerCase());
    if (!hit) { console.warn(`  ! children parent not found: ${tab} / ${parentLabel}`); continue; }
    let o = 0;
    for (const kid of kids) { o += 10; writeTopic(kid, hit.id, o); }
    stats.attached += kids.length;
  }
}

/* ---------------------------------------------------------------- link pass */
// Labels are resolved to ids only after every node exists, so links can point at
// nodes in any tab and in any order.
{
  const labelToId = new Map();      // "tab::label" -> id
  const anyLabel = new Map();       // "label" -> {id, tab}   (for cross-tab links)
  for (const [tab, reg] of registries) {
    for (const [label, hit] of reg.byLabel) {
      labelToId.set(`${tab}::${label}`, hit.id);
      if (!anyLabel.has(label)) anyLabel.set(label, { id: hit.id, tab });
    }
  }

  for (const [tab, deep] of deepByTab) {
    const entries = Object.entries(deep.links || {});
    if (!entries.length) continue;
    for (const [label, targets] of entries) {
      const own = labelToId.get(`${tab}::${label.trim().toLowerCase()}`);
      if (!own) { console.warn(`  ! link source not found: ${tab} / ${label}`); continue; }
      const node = store.findNode(own);
      if (!node) continue;
      // A target is either a bare label, or { to, why } carrying the one-line
      // reason this connection exists. Reasons are stored in `link_reasons`,
      // index-aligned with `links`.
      const ids = [];
      const reasons = [];
      for (const t of targets) {
        const label = typeof t === 'string' ? t : t.to;
        const why = typeof t === 'string' ? '' : (t.why || '');
        if (!label) continue;
        const key = String(label).trim().toLowerCase();
        const hit = labelToId.get(`${tab}::${key}`) || anyLabel.get(key);
        const resolved = typeof hit === 'string' ? hit : (hit && hit.id);
        if (resolved && resolved !== own) {
          if (!ids.includes(resolved)) { ids.push(resolved); reasons.push(why); }
        } else if (!resolved) {
          console.warn(`  ! link target not found: ${label}`);
        }
      }
      const unique = ids;
      const sameLinks = JSON.stringify(node.data.links || []) === JSON.stringify(unique);
      const sameReasons = JSON.stringify(node.data.link_reasons || []) === JSON.stringify(reasons);
      if (sameLinks && sameReasons) continue;
      const data = { ...node.data, links: unique, link_reasons: reasons, last_updated: TODAY };
      fs.writeFileSync(node.file, fm.stringify(data, node.body), 'utf8');
      stats.linked++;
    }
  }
}

console.log('');
console.log(`  seed  →  created ${stats.created}   merged ${stats.merged}   unchanged ${stats.unchanged}   linked ${stats.linked}   attached ${stats.attached}   protected ${stats.protected}${FORCE ? `   rewritten ${stats.rewritten}` : ''}`);
if (stats.newIds.length && stats.newIds.length <= 40) stats.newIds.forEach((x) => console.log(`           + ${x}`));
else if (stats.newIds.length) console.log(`           (${stats.newIds.length} new nodes)`);
if (!FORCE) console.log('  your marks, tags and notes were preserved.');
console.log('');
