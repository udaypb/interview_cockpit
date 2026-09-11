(function () {
'use strict';

const ROOM_COLORS = ['#5eb0ff', '#a98bff', '#ff7bd5', '#4cd964', '#ffb340', '#ff6b6b', '#35d0c5'];
const $ = (id) => document.getElementById(id);
const wrap = $('tableWrap'), chipsEl = $('roomChips'), statsEl = $('stats'), footEl = $('footStats');
const esc = (s) => MD.esc(s || '');
const short = (l) => String(l || '').replace(/^Room\s*\d+\s*[·-]\s*/i, '');
const byOrder = (a, b) => ((a.order ?? 999) - (b.order ?? 999)) || String(a.label).localeCompare(b.label);

const DIFF_RANK = { easy: 0, medium: 1, hard: 2 };

const clean = (t) => String(t || '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/\*\*/g, '')
  .replace(/`/g, '')
  .replace(/^\s*[-*]\s+/, '')
  .trim();

function grab(sectionRaw, re) {
  const m = (sectionRaw || '').match(re);
  if (!m) return '';
  let v = clean(m[1]);
  if (v.length > 44) v = v.slice(0, 41) + '…';
  return v;
}
function leadHook(hooksRaw) {
  const first = (hooksRaw || '').split(/\n/).find((l) => /^\s*[-*]\s+/.test(l)) || '';
  let c = clean(first);
  const cut = c.indexOf(' — ');
  if (cut > 8) c = c.slice(0, cut);
  if (c.length > 72) c = c.slice(0, 69) + '…';
  return c;
}

const S = { room: null, sort: 'room', search: '', rows: [], rooms: [] };

function buildChips() {
  chipsEl.innerHTML = '';
  const mk = (label, val, count, color) => {
    const b = document.createElement('button');
    b.className = 'chip' + (S.room === val ? ' on' : '');
    b.type = 'button';
    b.innerHTML = (color ? `<i style="background:${color}"></i>` : '') + `${label} <span>${count}</span>`;
    b.addEventListener('click', () => { S.room = val; buildChips(); render(); });
    return b;
  };
  chipsEl.appendChild(mk('All rooms', null, S.rows.length, null));
  S.rooms.forEach((r) => {
    chipsEl.appendChild(mk(short(r.label), r, S.rows.filter((x) => x.room === r).length, r.color));
  });
}

function statLine() {
  const shown = visibleRows();
  const byDiff = { easy: 0, medium: 0, hard: 0 };
  shown.forEach((r) => { if (byDiff[r.diff] !== undefined) byDiff[r.diff]++; });
  const marks = { red: 0, orange: 0, yellow: 0, green: 0 };
  shown.forEach((r) => { if (marks[r.status] !== undefined) marks[r.status]++; });
  statsEl.innerHTML = `<b>${shown.length}</b> patterns shown`;
  footEl.innerHTML = `
    <span>difficulty — <b>${byDiff.easy}</b> easy · <b>${byDiff.medium}</b> medium · <b>${byDiff.hard}</b> hard</span>
    <span>marks — <b style="color:var(--red)">${marks.red}</b> red · <b style="color:var(--orange)">${marks.orange}</b> orange · <b style="color:var(--yellow)">${marks.yellow}</b> yellow · <b style="color:var(--green)">${marks.green}</b> green</span>`;
}

function visibleRows() {
  let rows = S.rows.filter((r) => !S.room || r.room === S.room);
  if (S.search) {
    const q = S.search.toLowerCase();
    rows = rows.filter((r) =>
      r.label.toLowerCase().includes(q) ||
      r.lead.toLowerCase().includes(q) ||
      r.time.toLowerCase().includes(q) ||
      (r.room && short(r.room.label).toLowerCase().includes(q)));
  }
  return rows;
}

function render() {
  statLine();
  const rows = visibleRows();
  const head = `
    <table class="sheet">
      <thead><tr>
        <th style="width:270px">Pattern</th>
        <th style="width:110px">Room</th>
        <th style="width:86px">Difficulty</th>
        <th style="width:225px">Typical time</th>
        <th style="width:225px">Typical space</th>
        <th class="lead-col">Lead memory hook</th>
        <th style="width:40px"></th>
      </tr></thead><tbody>`;
  const body = [];

  const rowHTML = (r) => `
    <tr class="row" data-fly="${esc(r.id)}" style="--rc:${r.room ? r.room.color : '#9aa2b1'}">
      <td class="pat"><span class="og">${esc(r.glyph || '•')}</span>${esc(r.label)}${r.trap ? '<span class="flag">⚠</span>' : ''}${r.due ? '<span class="flag">⏰</span>' : ''}</td>
      <td><span style="display:inline-flex;align-items:center;gap:7px"><i class="sdot" style="background:${r.room ? r.room.color : '#9aa2b1'};width:9px;height:9px;border-radius:50%"></i>${esc(r.room ? short(r.room.label) : 'Core')}</span></td>
      <td>${r.diff ? `<span class="pill ${esc(r.diff)}">${esc(r.diff)}</span>` : ''}</td>
      <td class="time" title="${esc(r.timeFull)}">${esc(r.time || '—')}</td>
      <td class="space" title="${esc(r.spaceFull)}">${esc(r.space || '—')}</td>
      <td class="lead">${esc(r.lead)}</td>
      <td>${r.status && r.status !== 'unset' ? `<span class="sdot ${esc(r.status)}" title="marked ${esc(r.status)}"></span>` : ''}</td>
    </tr>`;

  if (S.sort === 'room') {
    S.rooms.forEach((rm) => {
      const rs = rows.filter((r) => r.room === rm);
      if (!rs.length) return;
      body.push(`<tr class="roomhead"><td colspan="7"><div class="rh">
        <i style="background:${rm.color}"></i>${esc(rm.glyph || '🌿')} ${esc(short(rm.label))}
        <span>${rm.acronym ? esc(rm.acronym) + ' · ' : ''}${rs.length} patterns</span></div></td></tr>`);
      rs.forEach((r) => body.push(rowHTML(r)));
    });
    const core = rows.filter((r) => !r.room);
    if (core.length) {
      body.push(`<tr class="roomhead"><td colspan="7"><div class="rh"><i style="background:#9aa2b1"></i>⌂ Core<span>${core.length} patterns</span></div></td></tr>`);
      core.forEach((r) => body.push(rowHTML(r)));
    }
  } else {
    const sorted = rows.slice().sort((a, b) => S.sort === 'difficulty'
      ? (DIFF_RANK[a.diff] ?? 9) - (DIFF_RANK[b.diff] ?? 9) || String(a.label).localeCompare(b.label)
      : String(a.label).localeCompare(b.label));
    sorted.forEach((r) => body.push(rowHTML(r)));
  }

  wrap.innerHTML = head + body.join('') + '</tbody></table>' +
    (rows.length ? '' : '<div class="qcard" style="margin-top:14px"><p class="q-text">Nothing matches that search.</p></div>');
  wrap.querySelectorAll('tr.row').forEach((tr) => {
    tr.addEventListener('click', () => {
      location.href = '/galaxy.html?focus=' + encodeURIComponent(tr.dataset.fly);
    });
  });
}

$('search').addEventListener('input', (e) => { S.search = e.target.value; render(); });
$('sorts').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  S.sort = b.dataset.sort;
  document.querySelectorAll('#sorts .chip').forEach((x) => x.classList.toggle('on', x === b));
  render();
});

async function boot() {
  const tree = await API.tree('dsa');
  const root = tree.root;
  S.rooms = (root.children || []).filter((c) => c.kind === 'branch').sort(byOrder)
    .map((r, i) => ({ ...r, color: ROOM_COLORS[i % ROOM_COLORS.length] }));
  const roomById = new Map(S.rooms.map((r) => [r.id, r]));

  const topics = [];
  (function walk(n, room) {
    (n.children || []).forEach((c) => {
      const r = roomById.has(c.id) ? roomById.get(c.id) : room;
      if (c.kind === 'topic') topics.push({ t: c, room: r });
      walk(c, r);
    });
  })(root, null);

  const payloads = await Promise.all(topics.map((p) => API.node(p.t.id).catch(() => null)));
  S.rows = topics.map((p, i) => {
    const pay = payloads[i] || { data: p.t, body: '' };
    const d = pay.data || p.t;
    const cx = MD.section(pay.body, 'Complexity & Derivation') || '';
    const timeFull = grab(cx, /Typical time:\*{0,2}\s*([^—\n;]+)/i);
    const spaceFull = grab(cx, /Typical space:\*{0,2}\s*([^—\n;]+)/i);
    return {
      id: p.t.id, label: d.label || p.t.label, glyph: d.glyph || p.t.glyph,
      room: p.room, diff: d.difficulty || '', status: d.status || 'unset',
      trap: d.trap === true, due: !!pay.due,
      time: timeFull.slice(0, 44), space: spaceFull.slice(0, 44),
      timeFull, spaceFull,
      lead: leadHook(MD.section(pay.body, 'Memory Hooks'))
    };
  }).sort((a, b) => {
    const ra = a.room ? S.rooms.indexOf(a.room) : 99;
    const rb = b.room ? S.rooms.indexOf(b.room) : 99;
    return ra - rb || String(a.label).localeCompare(b.label);
  });
  if (!S.rows.length) throw new Error('no topics found in the dsa tree');
  buildChips();
  render();
}

boot().catch((err) => {
  wrap.innerHTML = `<div class="qcard"><p class="q-text">Could not build the sheet: ${esc(err.message)}</p></div>`;
});
}());
