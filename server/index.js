'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const store = require('./store');
const review = require('./review');
const techniques = require('../scripts/seed-data/memory-techniques');

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(store.ROOT, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function send(res, code, body, headers = {}) {
  const payload = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers
  });
  res.end(payload);
}

const ok = (res, data) => send(res, 200, data);
const fail = (res, code, message) => send(res, code, { error: message });

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) { reject(new Error('payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (err) { reject(new Error('invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const file = path.join(PUBLIC_DIR, rel);
  if (!file.startsWith(PUBLIC_DIR)) return fail(res, 403, 'forbidden');
  fs.readFile(file, (err, buf) => {
    if (err) return fail(res, 404, 'not found');
    send(res, 200, buf, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  });
}

function practiceProgress(nodes) {
  const empty = () => ({ done: 0, total: 0, percent: 0 });
  const all = empty();
  const byTab = {};

  for (const n of nodes) {
    if (n.data.archived === true || n.data.status_note === 'deprecated') continue;
    const questions = store.parsePracticeQuestions(n.body);
    if (!questions.length) continue;
    const done = questions.filter((q) => q.done).length;
    byTab[n.data.tab] = byTab[n.data.tab] || empty();
    byTab[n.data.tab].done += done;
    byTab[n.data.tab].total += questions.length;
    all.done += done;
    all.total += questions.length;
  }

  for (const bucket of [all, ...Object.values(byTab)]) {
    bucket.percent = bucket.total ? Math.round((bucket.done / bucket.total) * 100) : 0;
  }
  return { all, byTab };
}

/* ------------------------------------------------------------------ API */

function handleApi(req, res, url) {
  const seg = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean);
  const [head, arg] = seg;

  // GET /api/bootstrap - everything the shell needs on first paint.
  if (req.method === 'GET' && head === 'bootstrap') {
    const all = store.readAll();
    return ok(res, {
      tabs: store.TABS,
      stats: review.stats(all),
      practiceProgress: practiceProgress(all),
      statusMeta: review.STATUS_META,
      techniques: techniques.TECHNIQUES,
      queueCount: review.buildQueue(all, { limit: 999 }).length,
      generatedAt: new Date().toISOString()
    });
  }

  // GET /api/tree/:tab
  if (req.method === 'GET' && head === 'tree') {
    if (!store.tabById(arg)) return fail(res, 404, 'unknown tab');
    return ok(res, store.buildTree(arg));
  }

  // GET /api/node/:id
  if (req.method === 'GET' && head === 'node' && arg) {
    const node = store.findNode(arg);
    if (!node) return fail(res, 404, 'unknown node');

    // Resolve cross-links both ways so a link only has to be declared on one side.
    const all = store.readAll();
    const byId = new Map(all.map((n) => [String(n.data.id), n.data]));
    const brief = (d) => ({
      id: d.id, tab: d.tab, label: d.label, glyph: d.glyph || '',
      status: d.status || 'unset', kind: d.kind || 'topic',
      reason: reasonFor.get(String(d.id)) || ''
    });
    // Outgoing links carry this node's own reason for the connection; incoming
    // links borrow the reason the other node recorded, so a link declared on one
    // side still explains itself from both.
    const ownReasons = Array.isArray(node.data.link_reasons) ? node.data.link_reasons : [];
    const reasonFor = new Map();
    (Array.isArray(node.data.links) ? node.data.links : []).forEach((id, i) => {
      if (ownReasons[i]) reasonFor.set(String(id), String(ownReasons[i]));
    });

    const outgoing = (Array.isArray(node.data.links) ? node.data.links : [])
      .map((id) => byId.get(String(id))).filter(Boolean);
    const incoming = all
      .filter((n) => Array.isArray(n.data.links)
        && n.data.links.map(String).includes(String(node.data.id))
        && String(n.data.id) !== String(node.data.id))
      .map((n) => {
        const idx = n.data.links.map(String).indexOf(String(node.data.id));
        const rs = Array.isArray(n.data.link_reasons) ? n.data.link_reasons : [];
        if (!reasonFor.has(String(n.data.id)) && rs[idx]) {
          reasonFor.set(String(n.data.id), String(rs[idx]));
        }
        return n.data;
      });
    const seen = new Set();
    const related = [...outgoing, ...incoming].filter((d) => {
      const k = String(d.id);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    }).map(brief);

    return ok(res, {
      data: node.data,
      body: node.body,
      file: path.relative(store.ROOT, node.file),
      related,
      practiceQuestions: store.parsePracticeQuestions(node.body),
      due: review.isDue(node.data),
      overdue_days: (() => { const d = review.dueIn(node.data); return d === null ? null : -d; })()
    });
  }

  // PATCH /api/node/:id  { status | tags | notes | hooks | label | ... }
  if ((req.method === 'PATCH' || req.method === 'POST') && head === 'node' && arg) {
    return readJsonBody(req).then((patch) => {
      const updated = store.updateNode(arg, patch);
      if (!updated) return fail(res, 404, 'unknown node');
      return ok(res, {
        data: updated.data,
        body: updated.body,
        practiceQuestions: store.parsePracticeQuestions(updated.body),
        saved: true
      });
    }).catch((err) => fail(res, 400, err.message));
  }

  // POST /api/nodes  { tab, parent, label, ... } - grow a new branch from the UI
  if (req.method === 'POST' && head === 'nodes') {
    return readJsonBody(req).then((payload) => {
      const created = store.createNode(payload);
      return ok(res, { data: created.data, created: true });
    }).catch((err) => fail(res, 400, err.message));
  }

  // GET /api/queue?tab=&limit= - the memory queue
  if (req.method === 'GET' && head === 'queue') {
    const tab = url.searchParams.get('tab');
    const limit = Number(url.searchParams.get('limit')) || 60;
    const nodes = tab && store.tabById(tab) ? store.readTab(tab) : store.readAll();
    return ok(res, { queue: review.buildQueue(nodes, { limit }), asOf: review.today() });
  }

  // GET /api/tags - searchable index of tagged topics.
  if (req.method === 'GET' && head === 'tags') {
    const all = store.readAll()
      .filter((n) => n.data.kind !== 'root'
        && !(n.data.archived === true || n.data.status_note === 'deprecated')
        && Array.isArray(n.data.tags)
        && n.data.tags.length);
    const counts = new Map();
    const items = all.map((n) => {
      const tags = [...new Set(n.data.tags.map((t) => String(t).trim()).filter(Boolean))];
      tags.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
      return {
        id: n.data.id,
        tab: n.data.tab,
        kind: n.data.kind || 'topic',
        label: n.data.label,
        glyph: n.data.glyph || '',
        picture: n.data.picture || '',
        status: n.data.status || 'unset',
        source: n.data.source || '',
        difficulty: n.data.difficulty || '',
        tags,
        due: review.isDue(n.data),
        overdue_days: (() => { const d = review.dueIn(n.data); return d === null ? null : -d; })(),
        last_reviewed: n.data.last_reviewed || null,
        next_review: n.data.next_review || null
      };
    }).filter((item) => item.tags.length);

    items.sort((a, b) => a.label.localeCompare(b.label));
    return ok(res, {
      tags: [...counts.entries()]
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => (b.count - a.count) || a.tag.localeCompare(b.tag)),
      items
    });
  }

  // GET /api/drill?n= - interleaved retrieval set across branches
  if (req.method === 'GET' && head === 'drill') {
    const n = Math.min(Number(url.searchParams.get('n')) || 8, 30);
    const tab = url.searchParams.get('tab');
    const nodes = (tab && store.tabById(tab) ? store.readTab(tab) : store.readAll())
      .filter((x) => x.data.kind !== 'root' && x.data.kind !== 'branch');
    // Interleaving beats blocking: deliberately pull from different parents.
    const byParent = new Map();
    for (const x of nodes) {
      const key = String(x.data.parent || 'none');
      if (!byParent.has(key)) byParent.set(key, []);
      byParent.get(key).push(x);
    }
    const buckets = [...byParent.values()].map((b) => b.sort(() => Math.random() - 0.5));
    const picked = [];
    let i = 0;
    while (picked.length < n && buckets.some((b) => b.length)) {
      const b = buckets[i % buckets.length];
      if (b.length) picked.push(b.pop());
      i++;
    }
    return ok(res, {
      drill: picked.slice(0, n).map((x) => ({
        id: x.data.id, tab: x.data.tab, label: x.data.label,
        status: x.data.status || 'unset', picture: x.data.picture || ''
      }))
    });
  }

  // GET /api/lint - orphans, stale topics, missing hooks
  if (req.method === 'GET' && head === 'lint') {
    const all = store.readAll();
    const ids = new Set(all.map((n) => String(n.data.id)));
    const problems = { orphans: [], stale: [], noHooks: [], badParent: [] };
    for (const n of all) {
      const d = n.data;
      if (d.kind === 'root') continue;
      if (!d.parent) problems.orphans.push(d.id);
      else if (!ids.has(String(d.parent))) problems.badParent.push({ id: d.id, parent: d.parent });
      if (d.kind !== 'branch' && !/##\s+Memory Hooks/i.test(n.body)) problems.noHooks.push(d.id);
      for (const l of (Array.isArray(d.links) ? d.links : [])) {
        if (!ids.has(String(l))) (problems.badLinks = problems.badLinks || []).push({ id: d.id, link: l });
      }
      if (d.status && d.status !== 'unset' && d.last_reviewed
          && review.daysBetween(d.last_reviewed, review.today()) > 30) {
        problems.stale.push({ id: d.id, last_reviewed: d.last_reviewed });
      }
    }
    return ok(res, problems);
  }

  return fail(res, 404, 'unknown endpoint');
}

/* --------------------------------------------------------------- server */

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname.startsWith('/api/')) return handleApi(req, res, url);
    return serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error('[server]', err);
    return fail(res, 500, err.message);
  }
});

server.listen(PORT, HOST, () => {
  const all = store.readAll();
  const s = review.stats(all);
  console.log('');
  console.log('  ┌────────────────────────────────────────────┐');
  console.log('  │   INTERVIEW COCKPIT                        │');
  console.log('  └────────────────────────────────────────────┘');
  console.log(`  →  http://${HOST}:${PORT}`);
  console.log('');
  for (const t of store.TABS) {
    const st = s[t.id] || { total: 0, due: 0 };
    console.log(`     ${t.glyph}  ${t.label.padEnd(22)} ${String(st.total).padStart(3)} topics   ${st.due} due`);
  }
  console.log('');
  console.log('  Markdown is the source of truth: content/<tab>/*.md');
  console.log('  Ctrl-C to stop.');
  console.log('');
});
