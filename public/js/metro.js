(function () {
'use strict';

const ROOM_COLORS = ['#5eb0ff', '#a98bff', '#ff7bd5', '#4cd964', '#ffb340', '#ff6b6b', '#35d0c5'];
const STATUS = { red: '#ff5b5b', orange: '#ff9f4a', yellow: '#ffd60a', green: '#32d74b' };
const SP = 152, LEFT = 330, TOP = 30;

const $ = (id) => document.getElementById(id);
const board = $('board'), inner = $('boardInner'), tip = $('tip'), chips = $('chips');
let SCALE = 1, W = 0, H = 0, svg = null;
const esc = (s) => MD.esc(s || '');
const short = (l) => String(l || '').replace(/^Room\s*\d+\s*[·-]\s*/i, '');
const byOrder = (a, b) => ((a.order ?? 999) - (b.order ?? 999)) || String(a.label).localeCompare(b.label);

function descendants(n, out, depth) {
  (n.children || []).slice().sort(byOrder).forEach((c) => {
    out.push({ node: c, depth });
    descendants(c, out, depth + 1);
  });
  return out;
}
function wrapLabel(lab) {
  if (lab.length <= 18) return [lab];
  const mid = Math.ceil(lab.length / 2);
  let best = -1;
  for (let i = Math.max(4, mid - 9); i <= Math.min(lab.length - 4, mid + 9); i++) {
    if (lab[i] === ' ') best = i;
  }
  if (best < 0) return [lab];
  return [lab.slice(0, best), lab.slice(best + 1)];
}

const nodesById = new Map();
function remember(n, ln, fam) { nodesById.set(n.id, { node: n, ln, fam }); }

async function boot() {
  inner.innerHTML = '<div class="loading">Reading the markdown…</div>';
  const tree = await API.tree('dsa');
  const root = tree.root;
  const rooms = (root.children || []).filter((c) => c.kind === 'branch').sort(byOrder);

  const lines = rooms.map((r, i) => {
    remember(r, null, null);
    const fams = (r.children || []).slice().sort(byOrder).map((fc) => {
      const kids = descendants(fc, [], 1);
      const fam = { node: fc, kids };
      remember(fc, null, fam);
      kids.forEach((k) => remember(k.node, null, fam));
      return fam;
    });
    return { room: r, color: ROOM_COLORS[i % ROOM_COLORS.length], idx: i, fams };
  });

  const anchor = new Map();
  nodesById.forEach((v, id) => {
    if (v.node.kind === 'branch' && v.fam === null && lines.some((l) => l.room.id === id)) anchor.set(id, id);
    else anchor.set(id, v.fam ? v.fam.node.id : id);
  });
  rooms.forEach((r) => anchor.set(r.id, r.id));

  const pos = new Map();
  const stnList = [];
  let y = TOP;
  lines.forEach((ln) => {
    ln.y = y;
    const maxMin = Math.max(0, ...ln.fams.map((f) => f.kids.length));
    ln.h = 112 + maxMin * 12 + 12;
    ln.fams.forEach((f, i) => {
      const x = LEFT + i * SP + 56;
      pos.set(f.node.id, { x, y });
      stnList.push({ f, ln, x, y });
    });
    pos.set(ln.room.id, { x: 24 + (LEFT - 84) / 2, y });
    y += ln.h;
  });
  H = y + 70;
  W = LEFT + Math.max(...lines.map((l) => l.fams.length)) * SP + 130;

  const seen = new Set();
  const links = [];
  (function walkLinks(n) {
    (n.links || []).forEach((l) => {
      const a = anchor.get(String(l));
      const b = anchor.get(String(n.id));
      if (!a || !b || a === b) return;
      const key = [a, b].sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      links.push({ a, b });
    });
    (n.children || []).forEach(walkLinks);
  })(root);

  let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  links.forEach((lk, i) => {
    const pa = pos.get(lk.a), pb = pos.get(lk.b);
    if (!pa || !pb) return;
    let d;
    if (Math.abs(pa.y - pb.y) < 4) {
      const mx = (pa.x + pb.x) / 2;
      const off = (i % 2 ? 1 : -1) * 40;
      d = `M ${pa.x} ${pa.y} Q ${mx} ${pa.y + off} ${pb.x} ${pb.y}`;
    } else {
      const dy = (pb.y - pa.y) / 2;
      d = `M ${pa.x} ${pa.y} C ${pa.x} ${pa.y + dy}, ${pb.x} ${pb.y - dy}, ${pb.x} ${pb.y}`;
    }
    s += `<path class="link" data-a="${esc(lk.a)}" data-b="${esc(lk.b)}" d="${d}"/>`;
  });
  lines.forEach((ln) => {
    const yy = ln.y;
    const lastX = LEFT + (ln.fams.length - 1) * SP + 56 + 58;
    s += `<path class="roomline" d="M ${LEFT - 44} ${yy} L ${lastX} ${yy}" stroke="${ln.color}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
    s += `<g class="badge">` +
      `<rect x="24" y="${yy - 24}" width="${LEFT - 84}" height="48" rx="13" fill="${ln.color}"/>` +
      `<text x="42" y="${yy + 7}" font-size="20">${esc(ln.room.glyph || '🌿')}</text>` +
      `<text x="70" y="${yy - 2}" font-size="13" font-weight="800" fill="#0a0c12">R${ln.idx + 1} · ${esc(String(ln.room.acronym || '').toUpperCase())}</text>` +
      `<text x="70" y="${yy + 13}" font-size="9.5" font-weight="700" fill="rgba(10,12,18,.72)">${esc(short(ln.room.label))}</text>` +
      `</g>`;
  });
  stnList.forEach(({ f, ln, x, y }) => {
    const st = f.node.status && STATUS[f.node.status] ? STATUS[f.node.status] : null;
    const wrap = wrapLabel(f.node.label);
    s += `<g class="stn" data-fly="${esc(f.node.id)}">`;
    if (f.node.trap) s += `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="rgba(255,107,107,.8)" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    s += `<circle class="body" cx="${x}" cy="${y}" r="7" fill="${st || '#0b0f18'}" stroke="${ln.color}" stroke-width="2.6"/>`;
    s += `<text class="glyph" x="${x}" y="${y - 19}" text-anchor="middle">${esc(f.node.glyph || '•')}</text>`;
    wrap.forEach((t, i) => { s += `<text class="lab" x="${x}" y="${y + 27 + i * 13}" text-anchor="middle">${esc(t)}</text>`; });
    if (f.kids.length) {
      s += `<text class="minors" x="${x}" y="${y + 48}" text-anchor="middle">`;
      f.kids.forEach((k, ki) => {
        const kc = k.node.status && STATUS[k.node.status] ? STATUS[k.node.status] : '#5a6172';
        const pad = k.depth > 1 ? '      ' : '';
        s += `<tspan data-fly="${esc(k.node.id)}" x="${x}" dy="${ki ? 12 : 0}">${pad}<tspan fill="${kc}">●</tspan> ${esc(k.node.label)}</tspan>`;
      });
      s += `</text>`;
    }
    s += `</g>`;
  });
  s += `</svg>`;
  inner.innerHTML = s;
  svg = inner.querySelector('svg');

  lines.forEach((ln, i) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.innerHTML = `<i style="background:${ln.color}"></i>R${i + 1} · ${esc(short(ln.room.label))}`;
    b.addEventListener('click', () => {
      board.scrollTo({ top: Math.max(0, (ln.y - 70) * SCALE), behavior: 'smooth' });
    });
    chips.appendChild(b);
  });

  const linkMap = new Map();
  svg.querySelectorAll('.link').forEach((p) => {
    [p.dataset.a, p.dataset.b].forEach((id) => {
      if (!linkMap.has(id)) linkMap.set(id, []);
      linkMap.get(id).push(p);
    });
  });

  let hotId = null;
  function clearHot() {
    if (hotId === null) return;
    svg.classList.remove('dimming');
    svg.querySelectorAll('.link.hot').forEach((p) => p.classList.remove('hot'));
    hotId = null;
  }
  svg.addEventListener('mousemove', (e) => {
    const t = e.target;
    const mT = t.closest && t.closest('tspan[data-fly]');
    const gT = t.closest && t.closest('g.stn');
    const hit = mT || gT;
    if (!hit) { tip.classList.remove('show'); clearHot(); return; }
    showTip(hit.getAttribute('data-fly'), e.clientX, e.clientY);
    const famId = mT ? anchor.get(mT.getAttribute('data-fly')) : hit.getAttribute('data-fly');
    if (famId && famId !== hotId) {
      clearHot();
      hotId = famId;
      svg.classList.add('dimming');
      (linkMap.get(famId) || []).forEach((p) => p.classList.add('hot'));
    }
  });
  svg.addEventListener('mouseleave', () => { tip.classList.remove('show'); clearHot(); });
  svg.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-fly]');
    if (t) location.href = '/galaxy.html?focus=' + encodeURIComponent(t.getAttribute('data-fly'));
  });

  function showTip(id, cx, cy) {
    const v = nodesById.get(id);
    if (!v) return;
    const n = v.node;
    const room = lines.find((l) => l.room.id === id) ||
      (v.fam ? lines.find((l) => l.fams.some((f) => f === v.fam)) : null);
    const color = room ? room.color : '#c9d2e4';
    const roomName = room ? `R${room.idx + 1} · ${short(room.room.label)}` : '⌂ Core';
    let body = '';
    if (v.fam && v.fam.kids && v.fam.kids.length && v.fam.node.id === id) {
      body = v.fam.kids.map((k) => {
        const kc = k.node.status && STATUS[k.node.status] ? STATUS[k.node.status] : '#5a6172';
        return `<div><i style="background:${kc}"></i>${esc(k.node.label)}</div>`;
      }).join('');
    }
    const status = n.status && n.status !== 'unset' ? ` · marked ${n.status}` : '';
    tip.innerHTML = `
      <div class="t-head">${esc(n.glyph || '•')} ${esc(n.label)}</div>
      <div class="t-room" style="color:${color}">${esc(roomName)}${status}${n.trap ? ' · ⚠ trap' : ''}</div>
      ${n.picture ? `<p class="t-pic">${esc(n.picture)}</p>` : ''}
      ${body ? `<div class="t-kids">${body}</div>` : ''}`;
    tip.classList.add('show');
    const w = 300;
    let left = cx + 16;
    if (left + w + 20 > window.innerWidth) left = cx - w - 16;
    let top = cy + 14;
    if (top + 150 > window.innerHeight) top = Math.max(10, cy - 140);
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function applyScale() {
    inner.style.width = Math.round(W * SCALE) + 'px';
    inner.style.height = Math.round(H * SCALE) + 'px';
    if (svg) svg.style.transform = `scale(${SCALE})`;
  }
  $('zoomIn').addEventListener('click', () => { SCALE = Math.min(1.25, SCALE + 0.15); applyScale(); });
  $('zoomOut').addEventListener('click', () => { SCALE = Math.max(0.4, SCALE - 0.15); applyScale(); });
  $('zoomFit').addEventListener('click', () => {
    SCALE = clamp((board.clientWidth - 50) / W, 0.4, 1);
    applyScale();
  });
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  applyScale();
}

boot().catch((err) => {
  inner.innerHTML = `<div class="loading">Could not build the metro map: ${esc(err.message)}</div>`;
});
}());
