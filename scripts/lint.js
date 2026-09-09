'use strict';
/** Content health check. Reports; never auto-fixes. */
const store = require('../server/store');
const review = require('../server/review');

const all = store.readAll();
const ids = new Set(all.map((n) => String(n.data.id)));
const problems = {
  orphans: [], badParent: [], badLinks: [], noHooks: [], noComplexity: [],
  dupes: [], oversized: [], stale: []
};
const seen = new Map();
const childCount = new Map();

for (const n of all) {
  const d = n.data;
  const key = `${d.tab}:${d.id}`;
  if (seen.has(key)) problems.dupes.push(`${d.id} (${n.name} vs ${seen.get(key)})`);
  else seen.set(key, n.name);

  if (d.kind !== 'root') {
    if (!d.parent) problems.orphans.push(`${d.id} ${d.label}`);
    else if (!ids.has(String(d.parent))) problems.badParent.push(`${d.id} → missing parent ${d.parent}`);
    else childCount.set(String(d.parent), (childCount.get(String(d.parent)) || 0) + 1);
  }
  if (d.kind !== 'branch' && d.kind !== 'root' && !/##\s+Memory Hooks/i.test(n.body)) {
    problems.noHooks.push(`${d.id} ${d.label}`);
  }
  if (d.tab === 'dsa' && d.kind !== 'branch' && d.kind !== 'root'
      && !/##\s+Complexity & Derivation/i.test(n.body)) {
    problems.noComplexity.push(`${d.id} ${d.label}`);
  }
  for (const link of (Array.isArray(d.links) ? d.links : [])) {
    if (!ids.has(String(link))) problems.badLinks.push(`${d.id} → unknown link ${link}`);
  }
  if (d.status && d.status !== 'unset' && d.last_reviewed &&
      review.daysBetween(d.last_reviewed, review.today()) > 30) {
    problems.stale.push(`${d.id} ${d.label} (last seen ${d.last_reviewed})`);
  }
}

for (const [pid, count] of childCount) {
  if (count > 8) {
    const parent = all.find((n) => String(n.data.id) === pid);
    problems.oversized.push(`${pid} ${parent ? parent.data.label : ''} has ${count} children (chunking limit ~7)`);
  }
}

const labels = {
  orphans: 'Nodes with no parent',
  badParent: 'Nodes pointing at a missing parent',
  badLinks: 'Cross-links pointing at a missing id',
  noHooks: 'Topics missing ## Memory Hooks',
  noComplexity: 'DSA boxes missing ## Complexity & Derivation',
  dupes: 'Duplicate ids',
  oversized: 'Branches over the chunking limit',
  stale: 'Marked over 30 days ago and never revisited'
};

console.log(`\n  Interview Cockpit — content lint (${all.length} nodes)\n`);
let clean = true;
for (const [key, list] of Object.entries(problems)) {
  if (!list.length) continue;
  clean = false;
  console.log(`  ${labels[key]} (${list.length}):`);
  list.forEach((x) => console.log(`    · ${x}`));
  console.log('');
}
if (clean) console.log('  All clean.\n');
