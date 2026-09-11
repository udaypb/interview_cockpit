(function () {
'use strict';

const ROOM_COLORS = ['#5eb0ff', '#a98bff', '#ff7bd5', '#4cd964', '#ffb340', '#ff6b6b', '#35d0c5'];
const $ = (id) => document.getElementById(id);
const stage = $('stage'), roomChips = $('roomChips'), scoreEl = $('score'), tabsEl = $('tabs');
const esc = (s) => MD.esc(s || '');
const byOrder = (a, b) => ((a.order ?? 999) - (b.order ?? 999)) || String(a.label).localeCompare(b.label);

const clean = (t) => String(t || '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/\*\*/g, '')
  .replace(/`/g, '')
  .replace(/^\s*[-*]\s+/, '')
  .trim();

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function hookLead(hooksRaw) {
  const first = (hooksRaw || '').split(/\n/).find((l) => /^\s*[-*]\s+/.test(l)) || '';
  const c = clean(first);
  if (!c) return '';
  return c.length > 170 ? c.slice(0, 167) + '…' : c;
}

const S = {
  mode: 'mc', room: null, cards: [], queue: [], i: 0,
  answered: 0, firstTry: 0, phase: 'ask', lastOpts: []
};

let ROOMS = [];

function buildChips() {
  roomChips.innerHTML = '';
  const mk = (label, val, count, color) => {
    const b = document.createElement('button');
    b.className = 'chip' + (S.room === val ? ' on' : '');
    b.type = 'button';
    b.innerHTML = (color ? `<i style="background:${color}"></i>` : '') +
      `${label} <span>${count}</span>`;
    b.addEventListener('click', () => { S.room = val; rebuild(); });
    return b;
  };
  roomChips.appendChild(mk('All rooms', null, S.cards.length, null));
  ROOMS.forEach((r) => {
    roomChips.appendChild(mk(short(r.label), r, S.cards.filter((c) => c.room === r).length, r.color));
  });
}
const short = (l) => String(l || '').replace(/^Room\s*\d+\s*[·-]\s*/i, '');

function rebuild() {
  const pool = S.cards.filter((c) => !S.room || c.room === S.room);
  S.queue = shuffle(pool);
  S.i = 0; S.answered = 0; S.firstTry = 0; S.phase = 'ask';
  buildChips();
  render();
}

function scoreLine() {
  const pct = S.answered ? Math.round(100 * S.firstTry / S.answered) : 0;
  const left = S.queue.length - S.i;
  scoreEl.innerHTML = `deck <b>${S.queue.length}</b> · answered <b>${S.answered}</b> · first-try <b>${pct}%</b>` +
    (S.mode !== 'index' ? ` · <b>${left}</b> left` : '');
}

function roomOfCard(c) { return c.room || { color: '#9aa2b1', label: 'Core', acronym: '' }; }

function render() {
  scoreLine();
  if (S.mode === 'index') return renderIndex();
  if (S.i >= S.queue.length) return renderDone();
  if (S.mode === 'mc') return renderMC();
  return renderFlip();
}

function renderDone() {
  const pct = S.answered ? Math.round(100 * S.firstTry / S.answered) : 0;
  stage.innerHTML = `
    <div class="donecard">
      <h2>Round complete 🛰️</h2>
      <p>${S.answered} signals answered · <b>${pct}%</b> first-try recall.</p>
      <div class="actions" style="justify-content:center">
        <button class="act primary" id="againBtn" type="button">Shuffle & go again</button>
        <a class="act" href="/galaxy.html" style="text-decoration:none">Open the 3D constellation</a>
      </div>
    </div>`;
  $('againBtn').addEventListener('click', rebuild);
}

function renderMC() {
  const c = S.queue[S.i];
  const room = roomOfCard(c);
  const others = shuffle(
    S.cards.filter((x) => x !== c && (!S.room || x.room === S.room) && x.topic.label !== c.topic.label)
  );
  const sameRoom = others.filter((x) => x.room === c.room);
  const picks = sameRoom.length >= 3 ? sameRoom.slice(0, 3) : others.slice(0, 3);
  const opts = shuffle([c, ...picks]).slice(0, 4);
  while (opts.length < 4 && others.length) {
    const nx = others.find((o) => !opts.includes(o));
    if (!nx) break;
    opts.push(nx);
  }
  S.lastOpts = opts;
  S.phase = 'ask';
  stage.innerHTML = `
    <div class="qcard">
      <div class="q-eyebrow"><span class="rdot" style="background:${room.color}"></span>Signal ${S.i + 1} of ${S.queue.length}</div>
      <p class="q-text">“${esc(c.q)}”</p>
      <p class="q-hint">Which pattern does this point at?</p>
      <div class="opts" id="opts">
        ${opts.map((o, k) => `
          <button class="opt" type="button" data-k="${k}" data-id="${esc(o.topic.id)}">
            <span class="og">${esc(o.topic.glyph || '•')}</span>${esc(o.topic.label)}
            <span class="key">${k + 1}</span>
          </button>`).join('')}
      </div>
      <div class="reveal-box" id="rbox"></div>
      <div class="actions" id="acts"></div>
    </div>`;
  $('opts').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b || S.phase !== 'ask') return;
    answerMC(b, c);
  });
}

function answerMC(btn, c) {
  const correct = btn.dataset.id === c.topic.id;
  S.answered++;
  if (correct) S.firstTry++;
  else S.queue.push(c);
  S.phase = 'answered';
  document.querySelectorAll('#opts .opt').forEach((o) => {
    o.disabled = true;
    if (o.dataset.id === c.topic.id) o.classList.add('good');
    else if (o === btn) o.classList.add('bad');
  });
  const room = roomOfCard(c);
  $('rbox').innerHTML = `
    <div class="r-head">${esc(c.topic.glyph || '•')} ${esc(c.topic.label)}</div>
    <div class="r-room" style="color:${room.color}">${esc(short(room.label))}${room.acronym ? ' · ' + esc(room.acronym) : ''}</div>
    <p class="r-hook">${esc(c.hookLead || '—')}</p>
    ${c.topic.picture ? `<p class="r-pic">${esc(c.topic.picture)}</p>` : ''}`;
  $('rbox').classList.add('show');
  $('acts').innerHTML = `<button class="act primary" id="nextBtn" type="button">Next → <span style="font-size:10px;color:#bbb">space</span></button>`;
  $('nextBtn').addEventListener('click', next);
  scoreLine();
}

function next() {
  S.i++;
  S.phase = 'ask';
  render();
}

function renderFlip() {
  const c = S.queue[S.i];
  const room = roomOfCard(c);
  S.phase = 'ask';
  stage.innerHTML = `
    <div class="qcard">
      <div class="q-eyebrow"><span class="rdot" style="background:${room.color}"></span>Signal ${S.i + 1} of ${S.queue.length}</div>
      <p class="q-text">“${esc(c.q)}”</p>
      <p class="q-hint">Say the pattern out loud, then reveal.</p>
      <div class="reveal-box" id="rbox"></div>
      <div class="actions" id="acts">
        <button class="act primary" id="revealBtn" type="button">Reveal <span style="font-size:10px;color:#bbb">space</span></button>
      </div>
    </div>`;
  $('revealBtn').addEventListener('click', () => revealFlip(c));
}

function revealFlip(c) {
  if (S.phase !== 'ask') return;
  S.phase = 'answered';
  const room = roomOfCard(c);
  $('rbox').innerHTML = `
    <div class="r-head">${esc(c.topic.glyph || '•')} ${esc(c.topic.label)}</div>
    <div class="r-room" style="color:${room.color}">${esc(short(room.label))}${room.acronym ? ' · ' + esc(room.acronym) : ''}</div>
    <p class="r-hook">${esc(c.hookLead || '—')}</p>
    ${c.topic.picture ? `<p class="r-pic">${esc(c.topic.picture)}</p>` : ''}`;
  $('rbox').classList.add('show');
  $('acts').innerHTML = `
    <button class="act primary" id="gotBtn" type="button">Got it <span style="font-size:10px;color:#bbb">space</span></button>
    <button class="act again" id="againOne" type="button">Again — requeue</button>`;
  $('gotBtn').addEventListener('click', () => {
    S.answered++; S.firstTry++;
    next();
  });
  $('againOne').addEventListener('click', () => {
    S.answered++;
    S.queue.push(c);
    next();
  });
}

function renderIndex() {
  const q = (S.search || '').toLowerCase();
  const groups = ROOMS.map((r) => ({
    r,
    rows: S.cards.filter((c) => c.room === r &&
      (!q || c.q.toLowerCase().includes(q) || c.topic.label.toLowerCase().includes(q)))
  })).filter((g) => g.rows.length);
  const coreRows = S.cards.filter((c) => !c.room &&
    (!q || c.q.toLowerCase().includes(q) || c.topic.label.toLowerCase().includes(q)));
  const renderRows = (rows) => rows.map((c) => `
    <div class="irow" data-fly="${esc(c.topic.id)}">
      <div class="isig">“${esc(c.q)}”</div>
      <div class="ipat"><span class="og">${esc(c.topic.glyph || '•')}</span>${esc(c.topic.label)}
        <span class="fly">galaxy ↗</span></div>
    </div>`).join('');
  stage.innerHTML = `
    <div class="searchrow">
      <input class="search" id="idxSearch" type="search" placeholder="Search signals or patterns…" value="${esc(S.search || '')}">
    </div>
    ${coreRows.length ? `<div class="index-group"><h3><i style="background:#9aa2b1"></i>⌂ Core<span>${coreRows.length}</span></h3>${renderRows(coreRows)}</div>` : ''}
    ${groups.map((g) => `
      <div class="index-group">
        <h3><i style="background:${g.r.color}"></i>${esc(short(g.r.label))}<span>${g.r.acronym ? esc(g.r.acronym) + ' · ' : ''}${g.rows.length} signals</span></h3>
        ${renderRows(g.rows)}
      </div>`).join('')}`;
  const inp = $('idxSearch');
  inp.addEventListener('input', () => { S.search = inp.value; renderIndex(); });
  stage.querySelectorAll('.irow').forEach((row) => {
    row.addEventListener('click', () => {
      location.href = '/galaxy.html?focus=' + encodeURIComponent(row.dataset.fly);
    });
  });
}

tabsEl.addEventListener('click', (e) => {
  const t = e.target.closest('.tab');
  if (!t) return;
  S.mode = t.dataset.mode;
  tabsEl.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === t));
  if (S.mode !== 'index') { S.i = 0; S.answered = 0; S.firstTry = 0; S.phase = 'ask'; }
  render();
});

document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && t.matches && t.matches('input,textarea')) return;
  if (S.mode === 'mc') {
    if (S.phase === 'ask' && /^[1-4]$/.test(e.key)) {
      const b = document.querySelector(`#opts .opt[data-k="${Number(e.key) - 1}"]`);
      if (b) { e.preventDefault(); b.click(); }
    } else if (S.phase === 'answered' && e.key === ' ') {
      e.preventDefault(); next();
    }
  } else if (S.mode === 'flip') {
    if (e.key !== ' ') return;
    e.preventDefault();
    if (S.phase === 'ask') $('revealBtn') && $('revealBtn').click();
    else $('gotBtn') && $('gotBtn').click();
  }
});

async function boot() {
  const tree = await API.tree('dsa');
  const root = tree.root;
  ROOMS = (root.children || []).filter((c) => c.kind === 'branch').sort(byOrder)
    .map((r, i) => ({ ...r, color: ROOM_COLORS[i % ROOM_COLORS.length] }));
  const roomById = new Map(ROOMS.map((r) => [r.id, r]));

  const topics = [];
  (function walk(n, room) {
    (n.children || []).forEach((c) => {
      const r = roomById.has(c.id) ? roomById.get(c.id) : room;
      if (c.kind === 'topic') topics.push({ t: c, room: r });
      walk(c, r);
    });
  })(root, null);

  const payloads = await Promise.all(topics.map((p) => API.node(p.t.id).catch(() => null)));
  S.cards = [];
  topics.forEach((p, i) => {
    const pay = payloads[i];
    if (!pay) return;
    const raw = MD.section(pay.body, 'Recognition Signals');
    if (!raw) return;
    const hookLeadTxt = hookLead(MD.section(pay.body, 'Memory Hooks'));
    raw.split(/\n/).forEach((line) => {
      if (!/^\s*[-*]\s+/.test(line)) return;
      const q = clean(line);
      if (q.length < 4) return;
      S.cards.push({ q, topic: p.t, room: p.room, hookLead: hookLeadTxt });
    });
  });
  if (!S.cards.length) throw new Error('no Recognition Signals found in content/dsa/*.md');
  rebuild();
}

boot().catch((err) => {
  stage.innerHTML = `<div class="qcard"><p class="q-text">Could not build the trainer: ${esc(err.message)}</p></div>`;
});
}());
