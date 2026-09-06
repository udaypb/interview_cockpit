'use strict';
/**
 * Expands the seed-data modules into the markdown files that ARE the app's
 * database. Idempotent by default: a file that already exists is left alone, so
 * your marks, tags and notes are never clobbered. Pass --force to rewrite.
 *
 *   node scripts/seed.js            # create anything missing
 *   node scripts/seed.js --force    # rewrite everything (destroys your marks)
 */
const fs = require('fs');
const path = require('path');
const fm = require('../server/frontmatter');
const store = require('../server/store');

const FORCE = process.argv.includes('--force');
const TODAY = new Date().toISOString().slice(0, 10);

const DATASETS = [
  require('./seed-data/dsa'),
  require('./seed-data/system-design'),
  require('./seed-data/llm-ai'),
  require('./seed-data/behavioral')
];

function bullets(list) {
  return (list || []).map((x) => `- ${x}`).join('\n');
}

function buildBody(topic) {
  const parts = [];
  if (topic.hooks && topic.hooks.length) {
    parts.push('## Memory Hooks', '', bullets(topic.hooks), '');
  }
  if (topic.core) {
    parts.push('## Core Idea', '', topic.core, '');
  }
  if (topic.signals && topic.signals.length) {
    parts.push('## Recognition Signals', '', bullets(topic.signals), '');
  }
  if (topic.pitfalls && topic.pitfalls.length) {
    parts.push('## Pitfalls', '', bullets(topic.pitfalls), '');
  }
  if (topic.practice && topic.practice.length) {
    parts.push('## Practice', '', bullets(topic.practice), '');
  }
  parts.push('## My Notes', '', '_(empty - write your own explanation here; the generation effect is real)_', '');
  return parts.join('\n');
}

function buildBranchBody(branch) {
  const parts = [];
  const hooks = [];
  if (branch.acronym) hooks.push(`**Acronym** — ${branch.acronym}`);
  if (branch.picture) hooks.push(`**Picture** — ${branch.picture}`);
  if (branch.story) hooks.push(`**Walk the room** — ${branch.story}`);
  parts.push('## Memory Hooks', '', bullets(hooks), '');
  parts.push('## Core Idea', '',
    `This room groups ${(branch.topics || []).length} topics. Chunking works because working memory holds only a handful of slots — one room is one slot.`, '');
  parts.push('## Contents', '', bullets((branch.topics || []).map((t) => t.label)), '');
  parts.push('## My Notes', '', '_(empty)_', '');
  return parts.join('\n');
}

let created = 0;
let skipped = 0;
let rewritten = 0;

function writeFile(tabId, data, body) {
  const file = store.fileFor(tabId, data.id, data.label);
  if (fs.existsSync(file)) {
    if (!FORCE) { skipped++; return; }
    rewritten++;
  } else {
    created++;
  }
  fs.writeFileSync(file, fm.stringify(data, body), 'utf8');
}

for (const set of DATASETS) {
  const { tab, prefix } = set;
  const dir = path.join(store.CONTENT_DIR, store.tabById(tab).dir);
  fs.mkdirSync(dir, { recursive: true });

  let counter = 0;
  const nextId = () => `${prefix}-${String(++counter).padStart(3, '0')}`;

  /* root */
  const rootId = nextId();
  writeFile(tab, {
    id: rootId, tab, parent: null, kind: 'root',
    label: set.root.label, subtitle: set.root.subtitle || '',
    glyph: set.root.glyph || '', picture: set.root.picture || '',
    acronym: set.root.acronym || '',
    status: 'unset', tags: ['root'], memory_technique: 'method-of-loci',
    source: 'seed', order: 0, review_count: 0,
    created: TODAY, last_updated: TODAY
  }, set.root.body || '');

  /* branches + topics (recursive so children[] nest arbitrarily deep) */
  let branchOrder = 0;
  for (const branch of set.branches) {
    const branchId = nextId();
    branchOrder += 10;
    writeFile(tab, {
      id: branchId, tab, parent: rootId, kind: 'branch',
      label: branch.label, subtitle: branch.acronym || '',
      glyph: branch.glyph || '🌿', picture: branch.picture || '',
      acronym: branch.acronym || '',
      status: 'unset', tags: ['room'],
      memory_technique: branch.technique || 'chunking',
      source: 'seed', order: branchOrder, review_count: 0,
      walk_order: branchOrder / 10,
      created: TODAY, last_updated: TODAY
    }, buildBranchBody(branch));

    const writeTopic = (topic, parentId, order) => {
      const id = nextId();
      writeFile(tab, {
        id, tab, parent: parentId, kind: 'topic',
        label: topic.label, subtitle: topic.picture ? '' : (topic.subtitle || ''),
        glyph: topic.glyph || '•', picture: topic.picture || '',
        status: 'unset',
        tags: topic.tags || [],
        memory_technique: topic.technique || 'dual-coding',
        difficulty: topic.difficulty || '',
        source: topic.source || 'seed',
        trap: topic.trap === true,
        order, review_count: 0,
        created: TODAY, last_updated: TODAY
      }, buildBody(topic));

      let childOrder = 0;
      for (const child of topic.children || []) {
        childOrder += 10;
        writeTopic(child, id, childOrder);
      }
    };

    let topicOrder = 0;
    for (const topic of branch.topics || []) {
      topicOrder += 10;
      writeTopic(topic, branchId, topicOrder);
    }
  }
}

console.log('');
console.log(`  seed complete  →  created ${created}, skipped ${skipped}${FORCE ? `, rewritten ${rewritten}` : ''}`);
if (skipped && !FORCE) console.log('  (existing files were left untouched - your marks are safe)');
console.log('');
