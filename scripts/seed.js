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
 *   children: { '<parent topic label>': [ topicSpec, ... ] }
 *   links:    { '<topic label>': ['<other topic label>', ...] }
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

/** Splice regenerated sections into an existing body, preserving user sections. */
function mergeBody(existingBody, freshBody) {
  const keepNotes = store.upsertSection ? null : null;
  const notes = sectionOf(existingBody, 'My Notes');
  const log = sectionOf(existingBody, 'Review Log');
  const extras = extraSections(existingBody);

  let out = freshBody.trimEnd();
  for (const [heading, content] of extras) out += `\n\n## ${heading}\n\n${content}`;
  out += `\n\n## My Notes\n\n${notes || NOTES_PLACEHOLDER}`;
  if (log) out += `\n\n## Review Log\n\n${log}`;
  return out + '\n';
}

const CANONICAL = ['Memory Hooks', 'Core Idea', 'Recognition Signals', 'Pitfalls',
  'Practice', 'Contents', 'My Notes', 'Review Log'];

function sectionOf(body, heading) {
  const re = new RegExp(`(?:^|\\n)##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, 'i');
  const m = String(body || '').match(re);
  const val = m ? m[1].trim() : '';
  return val === NOTES_PLACEHOLDER || /^_\(empty[^)]*\)_$/i.test(val) ? '' : val;
}

/** Sections a human or agent added that the seeder does not own - keep them. */
function extraSections(body) {
  const out = [];
  const re = /(?:^|\n)##\s+([^\n]+)\n([\s\S]*?)(?=\n##\s|$)/g;
  let m;
  while ((m = re.exec(String(body || '')))) {
    const heading = m[1].trim();
    if (CANONICAL.some((c) => c.toLowerCase() === heading.toLowerCase())) continue;
    out.push([heading, m[2].trim()]);
  }
  return out;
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

const stats = { created: 0, merged: 0, unchanged: 0, rewritten: 0, newIds: [], linked: 0 };
const registries = new Map();
const deepByTab = new Map();

function emit(tabId, prefix, reg, spec, body) {
  const key = String(spec.label).trim().toLowerCase();
  const hit = reg.byLabel.get(key);

  if (!hit) {
    const id = `${prefix}-${String(reg.next++).padStart(3, '0')}`;
    const data = { id, ...spec, status: 'unset', review_count: 0, created: TODAY, last_updated: TODAY };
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

  const nextBody = mergeBody(hit.body, body);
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

  let branchOrder = 0;
  for (const branch of set.branches) {
    branchOrder += 10;
    const branchId = emit(tab, prefix, reg, {
      tab, parent: rootId, kind: 'branch',
      label: branch.label, subtitle: branch.acronym || '',
      glyph: branch.glyph || '🌿', picture: branch.picture || '',
      acronym: branch.acronym || '',
      tags: ['room'], memory_technique: branch.technique || 'chunking',
      source: 'seed', order: branchOrder, walk_order: branchOrder / 10
    }, buildBranchBody(branch));

    const writeTopic = (topic, parentId, order) => {
      const extra = deep.children[topic.label] || [];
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
      for (const child of [...(topic.children || []), ...extra]) { childOrder += 10; writeTopic(child, id, childOrder); }
    };

    let topicOrder = 0;
    for (const topic of branch.topics || []) { topicOrder += 10; writeTopic(topic, branchId, topicOrder); }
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
      const ids = [];
      for (const t of targets) {
        const key = t.trim().toLowerCase();
        const hit = labelToId.get(`${tab}::${key}`) || anyLabel.get(key);
        const resolved = typeof hit === 'string' ? hit : (hit && hit.id);
        if (resolved && resolved !== own) ids.push(resolved);
        else if (!resolved) console.warn(`  ! link target not found: ${t}`);
      }
      const unique = [...new Set(ids)];
      const before = JSON.stringify(node.data.links || []);
      if (before === JSON.stringify(unique)) continue;
      const data = { ...node.data, links: unique, last_updated: TODAY };
      fs.writeFileSync(node.file, fm.stringify(data, node.body), 'utf8');
      stats.linked++;
    }
  }
}

console.log('');
console.log(`  seed  →  created ${stats.created}   merged ${stats.merged}   unchanged ${stats.unchanged}   linked ${stats.linked}${FORCE ? `   rewritten ${stats.rewritten}` : ''}`);
if (stats.newIds.length && stats.newIds.length <= 40) stats.newIds.forEach((x) => console.log(`           + ${x}`));
else if (stats.newIds.length) console.log(`           (${stats.newIds.length} new nodes)`);
if (!FORCE) console.log('  your marks, tags and notes were preserved.');
console.log('');
