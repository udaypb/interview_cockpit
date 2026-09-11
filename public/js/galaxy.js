(function () {
'use strict';

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const UP = { x: 0, y: 1, z: 0 };
const NEAR = 26;
const ROOM_COLORS = ['#5eb0ff', '#a98bff', '#ff7bd5', '#4cd964', '#ffb340', '#ff6b6b', '#35d0c5'];
const STATUS_COLORS = {
  red: '#ff5b5b', orange: '#ff9f4a', yellow: '#ffd60a', green: '#32d74b', unset: 'rgba(255,255,255,.25)'
};
const TAB_GLYPHS = { dsa: '🧩', 'system-design': '🏗️', 'llm-ai': '🤖', behavioral: '🎭' };
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

const V = {
  sub: (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }),
  add: (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }),
  scale: (a, s) => ({ x: a.x * s, y: a.y * s, z: a.z * s }),
  dot: (a, b) => a.x * b.x + a.y * b.y + a.z * b.z,
  cross: (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }),
  len: (a) => Math.hypot(a.x, a.y, a.z),
  norm(a) { const l = V.len(a) || 1; return V.scale(a, 1 / l); },
  lerp: (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t })
};

function hash32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rand01(seed) { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function fibDir(k, n) {
  const y = 1 - 2 * (k + 0.5) / Math.max(1, n);
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const phi = k * GOLDEN;
  return { x: r * Math.cos(phi), y, z: r * Math.sin(phi) };
}
function crPoint(pts, u) {
  const n = pts.length;
  if (n < 2) return pts[0];
  const seg = clamp(Math.floor(u), 0, n - 2);
  const t = u - seg;
  const p0 = pts[Math.max(0, seg - 1)], p1 = pts[seg], p2 = pts[seg + 1], p3 = pts[Math.min(n - 1, seg + 2)];
  const t2 = t * t, t3 = t2 * t;
  const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return { x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y), z: f(p0.z, p1.z, p2.z, p3.z) };
}
function rotY(v, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}
function rotAxis(v, axis, a) {
  const c = Math.cos(a), s = Math.sin(a), d = V.dot(v, axis);
  const cr = V.cross(axis, v);
  return {
    x: v.x * c + cr.x * s + axis.x * d * (1 - c),
    y: v.y * c + cr.y * s + axis.y * d * (1 - c),
    z: v.z * c + cr.z * s + axis.z * d * (1 - c)
  };
}

const $ = (id) => document.getElementById(id);
const canvas = $('sky'), ctx = canvas.getContext('2d');
const el = {
  hint: $('hint'), caption: $('caption'), chips: $('chips'), rail: $('rail'),
  panel: $('panel'), panelBody: $('panelBody'), panelClose: $('panelClose'),
  intro: $('intro'), beginBtn: $('beginBtn'), helpBtn: $('helpBtn'),
  explode: $('explode'), prevRoom: $('prevRoom'), nextRoom: $('nextRoom')
};

const S = {
  booted: false, W: 0, H: 0, dpr: 1, focal: 900,
  nodes: [], byId: new Map(), rooms: [], root: null,
  hEdges: [], xEdges: [], stars: [], nebulas: [],
  anchors: [], camPts: [], lookPts: [], pathLen: 2,
  explode: 0, explodeT: 0,
  p: 0, pT: 0,
  yaw: 0, pitch: 0, yawT: 0, pitchT: 0,
  zoom: 1, zoomT: 1,
  mode: 'walk', focus: null, focusDir: { x: 0.4, y: 0.3, z: 1 }, focusDist: 90,
  hover: null, adj: new Set(),
  eye: { x: 0, y: -72, z: 250 }, look: { x: 0, y: 0, z: 0 },
  basis: null, t: 0, last: 0,
  captionRoom: -2, hitList: [],
  cache: new Map(), begun: false
};

function resize() {
  S.dpr = Math.min(2, window.devicePixelRatio || 1);
  S.W = window.innerWidth; S.H = window.innerHeight;
  canvas.width = Math.round(S.W * S.dpr);
  canvas.height = Math.round(S.H * S.dpr);
}

function makeNebula(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, color);
  grad.addColorStop(0.35, color.replace(')', ', 0.34)').replace('rgb', 'rgba'));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return c;
}

function buildModel(tree) {
  if (!tree || !tree.root) throw new Error('the dsa tree is empty');
  const rootT = tree.root;
  S.root = {
    id: rootT.id, label: rootT.label, glyph: rootT.glyph || '🧩', kind: 'root',
    picture: rootT.picture || '', acronym: rootT.acronym || '', status: rootT.status || 'unset',
    trap: false, links: rootT.links || [], roomIdx: -1, depth: 0,
    worldR: 17, colorRGB: '255,212,121', color: '#ffd479',
    pos: { x: 0, y: 0, z: 0 }, screen: { visible: false }
  };
  S.byId.set(S.root.id, S.root);
  S.nodes.push(S.root);

  const roomTrees = (rootT.children || []).filter((c) => c.kind === 'branch');
  const coreTrees = (rootT.children || []).filter((c) => c.kind !== 'branch');

  roomTrees.forEach((rt, i) => {
    const h = hash32(rt.id);
    const room = {
      id: rt.id, label: rt.label, glyph: rt.glyph || '🌿', kind: 'branch',
      picture: rt.picture || '', acronym: rt.acronym || '', subtitle: rt.subtitle || '',
      status: rt.status || 'unset', trap: rt.trap === true, links: rt.links || [],
      roomIdx: i, depth: 0, walk: i + 1,
      worldR: 11, color: ROOM_COLORS[i % ROOM_COLORS.length],
      colorRGB: ROOM_COLORS[i % ROOM_COLORS.length].slice(1).replace(/(..)(..)(..)/, '$1,$2,$3'),
      pos: { x: 0, y: 0, z: 0 }, screen: { visible: false },
      seed: h
    };
    room.colorRGB = parseInt(room.color.slice(1, 3), 16) + ',' + parseInt(room.color.slice(3, 5), 16) + ',' + parseInt(room.color.slice(5, 7), 16);
    S.byId.set(room.id, room);
    S.nodes.push(room);
    S.rooms.push(room);
    S.hEdges.push({ a: S.root, b: room, roomIdx: i, depth: 0 });
    addChildren(room, rt.children, i, 1);
  });

  coreTrees.forEach((ct, k) => {
    const n = makeTopic(ct, -1, 1, k, coreTrees.length);
    S.hEdges.push({ a: S.root, b: n, roomIdx: -1, depth: 1 });
    addChildren(n, ct.children, -1, 2);
  });

  const seen = new Set();
  for (const n of S.nodes) {
    for (const l of (n.links || [])) {
      const m = S.byId.get(String(l));
      if (!m || m === n) continue;
      const key = [n.id, m.id].sort().join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      S.xEdges.push({ a: n, b: m });
    }
  }
}

function makeTopic(t, roomIdx, depth, k, nSib) {
  const h = hash32(t.id);
  const worldR = depth === 1 ? 6.5 : 4.5;
  const n = {
    id: t.id, label: t.label, glyph: t.glyph || '•', kind: 'topic',
    picture: t.picture || '', subtitle: t.subtitle || '', status: t.status || 'unset',
    trap: t.trap === true, links: t.links || [], roomIdx, depth,
    dir: fibDir(k + rand01(h) * 0.42, nSib),
    radE: (depth === 1 ? 58 : 27) + (h % 7) * 3.4,
    radC: depth === 1 ? 30 : 15,
    dir2: fibDir((h >>> 8) % 97, 97),
    worldR, pos: { x: 0, y: 0, z: 0 }, screen: { visible: false },
    phase: (h % 628) / 100, seed: h
  };
  S.byId.set(n.id, n);
  S.nodes.push(n);
  return n;
}

function addChildren(parent, children, roomIdx, depth) {
  (children || []).forEach((c, k) => {
    const n = makeTopic(c, roomIdx, depth, k, children.length);
    S.hEdges.push({ a: parent, b: n, roomIdx, depth });
    addChildren(n, c.children, roomIdx, depth + 1);
  });
}

function buildStars() {
  S.stars = [];
  for (let i = 0; i < 780; i++) {
    const d = fibDir(i, 780);
    const r = 1500 + rand01(i * 3.7) * 500;
    S.stars.push({
      p: { x: d.x * r, y: 300 + d.y * r * 0.72, z: d.z * r },
      s: 0.6 + rand01(i * 9.1) * 1.5,
      a: 0.22 + rand01(i * 5.3) * 0.5,
      ph: rand01(i * 7.7) * 6.28
    });
  }
  S.nebulas = S.rooms.map((r) => makeNebula(r.color));
  S.nebulaGold = makeNebula('#ffd479');
}

function layout(now) {
  const ex = S.explode;
  const rooms = S.rooms.length;
  S.anchors = S.rooms.map((r, i) => {
    const ae = -0.92 * (i + 1);
    const ac = 0.8 * (i + 1);
    const e = { x: Math.cos(ae) * 178, y: 96 * (i + 1), z: Math.sin(ae) * 178 };
    const c = { x: Math.cos(ac) * 58, y: 13 * (i + 1), z: Math.sin(ac) * 58 };
    return V.lerp(c, e, ex);
  });
  const rootPos = { x: 0, y: -58 * ex, z: 0 };
  S.root.pos = rootPos;

  for (const n of S.nodes) {
    if (n.kind === 'root') continue;
    if (n.kind === 'branch') { n.pos = S.anchors[n.roomIdx]; continue; }
    const anchor = n.roomIdx >= 0 ? S.anchors[n.roomIdx] : rootPos;
    let breathe = 0;
    if (!REDUCED) breathe = Math.sin(now * 0.0006 + n.phase) * (n.depth === 1 ? 2.6 : 1.7);
    const rad = V.lerp({ x: n.radC, y: n.radC, z: n.radC }, { x: n.radE, y: n.radE, z: n.radE }, ex).x;
    if (n.depth === 1) {
      n.pos = V.add(anchor, V.scale(n.dir, rad + breathe));
    } else {
      const par = parentOf(n);
      const off = V.scale(n.dir2, rad + breathe);
      n.pos = V.add(par ? par.pos : anchor, off);
    }
  }

  S.camPts = [V.add(rootPos, { x: 0, y: -72, z: 250 })];
  S.lookPts = [rootPos];
  S.anchors.forEach((a) => {
    const out = V.norm({ x: a.x, y: 0, z: a.z });
    S.camPts.push(V.add(a, V.add(V.scale(out, 168), { x: 0, y: 36, z: 0 })));
    S.lookPts.push(a);
  });
  const lastCam = S.camPts[S.camPts.length - 1];
  S.camPts.push(V.add(lastCam, { x: 0, y: 160, z: 0 }));
  S.lookPts.push(V.add(S.anchors[rooms - 1], { x: 0, y: 116, z: 0 }));
  S.pathLen = S.camPts.length;
}

const parentMap = new Map();
function parentOf(n) {
  if (parentMap.has(n.id)) return parentMap.get(n.id);
  let par = null;
  for (const e of S.hEdges) { if (e.b === n) { par = e.a; break; } }
  parentMap.set(n.id, par);
  return par;
}

function computeCamera() {
  let eyeT, lookT;
  if (S.mode === 'focus' && S.focus) {
    let off = V.scale(S.focusDir, S.focusDist);
    const right = V.norm(V.cross(V.norm(off), UP));
    off = rotY(off, S.yaw);
    off = rotAxis(off, right, S.pitch);
    eyeT = V.add(S.focus.pos, off);
    lookT = S.focus.pos;
  } else {
    const u = S.p * (S.pathLen - 1);
    eyeT = crPoint(S.camPts, u);
    lookT = crPoint(S.lookPts, Math.min(u, S.lookPts.length - 1));
    let dir = V.sub(lookT, eyeT);
    const right = V.norm(V.cross(V.norm(dir), UP));
    dir = rotY(dir, S.yaw);
    dir = rotAxis(dir, right, S.pitch);
    if (!REDUCED) eyeT = V.add(eyeT, { x: 0, y: Math.sin(S.t * 0.00045) * 2, z: 0 });
    lookT = V.add(eyeT, dir);
  }
  const kE = 1 - Math.exp(-S.dt * 5.2), kL = 1 - Math.exp(-S.dt * 6.5);
  S.eye = V.lerp(S.eye, eyeT, kE);
  S.look = V.lerp(S.look, lookT, kL);
  const f = V.norm(V.sub(S.look, S.eye));
  const r = V.norm(V.cross(f, UP));
  S.basis = { f, r, u: V.cross(r, f) };
  S.focal = 1.14 * Math.min(S.W, S.H) * S.zoom;
}

function project(p) {
  const d = V.sub(p, S.eye);
  const z = V.dot(d, S.basis.f);
  if (z < NEAR) return null;
  const s = S.focal / z;
  const x = S.W / 2 + V.dot(d, S.basis.r) * s;
  const y = S.H / 2 - V.dot(d, S.basis.u) * s;
  return { x, y, z, s };
}
function fogA(z) {
  return clamp((1250 - z) / 1000, 0, 1) * clamp((z - NEAR) / 70, 0, 1);
}

function someLit() { return !!(S.hover || S.focus); }
function isLitEdge(e) {
  const k = S.hover || S.focus;
  return !!k && (e.a === k || e.b === k);
}

function render() {
  ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  ctx.fillStyle = '#05070d';
  ctx.fillRect(0, 0, S.W, S.H);
  if (!S.basis) return;

  ctx.globalCompositeOperation = 'lighter';
  for (const st of S.stars) {
    const pr = project(st.p);
    if (!pr) continue;
    if (pr.x < -20 || pr.x > S.W + 20 || pr.y < -20 || pr.y > S.H + 20) continue;
    const tw = REDUCED ? 1 : 0.75 + 0.25 * Math.sin(S.t * 0.0012 + st.ph);
    ctx.globalAlpha = st.a * tw;
    ctx.fillStyle = '#cdd6ff';
    ctx.fillRect(pr.x, pr.y, st.s, st.s);
  }

  S.rooms.forEach((room, i) => {
    const pr = project(S.anchors[i]);
    if (!pr) return;
    const rad = 158 * pr.s * (0.55 + 0.45 * S.explode);
    ctx.globalAlpha = 0.1 + 0.06 * S.explode;
    ctx.drawImage(S.nebulas[i], pr.x - rad, pr.y - rad, rad * 2, rad * 2);
  });
  const prRoot = project(S.root.pos);
  if (prRoot) {
    const rad = 120 * prRoot.s * (0.5 + 0.5 * S.explode);
    ctx.globalAlpha = 0.09 + 0.05 * S.explode;
    ctx.drawImage(S.nebulaGold, prRoot.x - rad, prRoot.y - rad, rad * 2, rad * 2);
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  const lit = someLit();
  ctx.lineCap = 'round';
  for (const e of S.hEdges) {
    const pa = project(e.a.pos), pb = project(e.b.pos);
    if (!pa || !pb) continue;
    const fog = Math.min(fogA(pa.z), fogA(pb.z));
    if (fog <= 0.02) continue;
    const incident = lit && isLitEdge(e);
    let alpha = (e.depth === 0 ? 0.4 : e.depth === 1 ? 0.3 : 0.2) * fog;
    if (lit && !incident) alpha *= 0.35;
    if (incident) alpha = Math.min(0.85, alpha + 0.3);
    const rgb = e.roomIdx >= 0 ? S.rooms[e.roomIdx].colorRGB : '160,150,130';
    ctx.strokeStyle = `rgba(${rgb},${alpha})`;
    ctx.lineWidth = incident ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
  }

  const ARC = 16;
  for (const e of S.xEdges) {
    const A = e.a.pos, B = e.b.pos;
    const mid = V.lerp(A, B, 0.5);
    let liftDir = { x: mid.x, y: 0, z: mid.z };
    if (V.len(liftDir) < 12) liftDir = { x: 1, y: 0, z: 0.4 };
    liftDir = V.norm(liftDir);
    const dist = V.len(V.sub(A, B));
    const lift = clamp(dist * 0.16, 16, 44);
    const ctrl = V.add(mid, V.add(V.scale(liftDir, lift), { x: 0, y: 10 + dist * 0.04, z: 0 }));
    const pts = [];
    let ok = true;
    for (let k = 0; k <= ARC; k++) {
      const t = k / ARC;
      const it = 1 - t;
      const w = {
        x: it * it * A.x + 2 * t * it * ctrl.x + t * t * B.x,
        y: it * it * A.y + 2 * t * it * ctrl.y + t * t * B.y,
        z: it * it * A.z + 2 * t * it * ctrl.z + t * t * B.z
      };
      const pr = project(w);
      if (!pr) { ok = false; break; }
      pts.push(pr);
    }
    if (!ok || pts.length < 2) continue;
    const fog = Math.min(fogA(pts[0].z), fogA(pts[ARC].z));
    if (fog <= 0.02) continue;
    const incident = lit && isLitEdge(e);
    const baseA = (incident ? 0.95 : 0.36) * fog * (lit && !incident ? 0.3 : 1);

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
    ctx.strokeStyle = `rgba(255,208,110,${baseA * 0.2})`;
    ctx.lineWidth = incident ? 6 : 4;
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,216,130,${baseA})`;
    ctx.lineWidth = incident ? 2 : 1.2;
    if (incident && !REDUCED) {
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = -S.t * 0.02;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const vis = [];
  for (const n of S.nodes) {
    const pr = project(n.pos);
    n.screen.visible = false;
    if (!pr) continue;
    const r = clamp(n.worldR * pr.s, 2.5, 110);
    if (pr.x < -140 || pr.x > S.W + 140 || pr.y < -140 || pr.y > S.H + 140) continue;
    n.screen = { visible: true, x: pr.x, y: pr.y, z: pr.z, r };
    vis.push(n);
  }
  vis.sort((a, b) => b.screen.z - a.screen.z);
  S.hitList = vis.slice().reverse();
  for (const n of vis) drawNode(n);
}

function drawNode(n) {
  const s = n.screen;
  const emph = (n === S.hover || n === S.focus) ? 1 : (S.adj.has(n.id) ? 0.75 : 0);
  const rgb = n.kind === 'root' ? '255,212,121' : (n.roomIdx >= 0 ? S.rooms[n.roomIdx].colorRGB : '170,176,192');

  if (n.kind === 'root' || n.kind === 'branch' || emph > 0) {
    const gr = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.1);
    gr.addColorStop(0, `rgba(${rgb},${0.3 + emph * 0.25})`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * 3.1, 0, 6.284);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.beginPath();
  ctx.arc(s.x, s.y, s.r, 0, 6.284);
  ctx.fillStyle = `rgba(${rgb},${0.14 + emph * 0.3})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${rgb},${0.55 + emph * 0.45})`;
  ctx.lineWidth = n.kind === 'root' || n.kind === 'branch' ? 1.8 : 1.3;
  ctx.stroke();

  if (n.status && n.status !== 'unset') {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + 3.5, 0, 6.284);
    ctx.strokeStyle = STATUS_COLORS[n.status];
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.9;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (n.trap) {
    ctx.beginPath();
    ctx.setLineDash([3, 4]);
    ctx.arc(s.x, s.y, s.r + 7, 0, 6.284);
    ctx.strokeStyle = 'rgba(255,107,107,.75)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (n === S.focus) {
    const pulse = REDUCED ? 0 : Math.sin(S.t * 0.004) * 2.2;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + 6.5 + pulse, 0, 6.284);
    ctx.strokeStyle = 'rgba(255,212,121,.9)';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (n === S.hover) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + 5, 0, 6.284);
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  if (n.glyph && s.r > 5) {
    ctx.font = `${Math.max(8, s.r * 1.04)}px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText(n.glyph, s.x, s.y + 0.5);
  }

  let la = 0;
  if (n.kind === 'root' || n.kind === 'branch') la = 1;
  else if (n.depth >= 2) la = emph ? 0.95 : 0;
  else la = Math.max(clamp((s.r - 10) / 16, 0, 0.82), emph ? 0.95 : 0);
  if (la < 0.05) return;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.85)';
  ctx.shadowBlur = 5;
  if (n.kind === 'root' || n.kind === 'branch') {
    ctx.font = '700 13.5px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
    ctx.fillStyle = `rgba(255,255,255,${0.92 * la})`;
    ctx.fillText(n.label, s.x + s.r + 9, s.y - 5);
    if (n.acronym) {
      ctx.font = '600 10px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
      ctx.fillStyle = `rgba(${rgb},${0.85 * la})`;
      ctx.fillText(n.acronym, s.x + s.r + 9, s.y + 8);
    }
  } else {
    ctx.font = '600 12px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
    ctx.fillStyle = `rgba(238,240,246,${la})`;
    ctx.fillText(n.label, s.x + s.r + 8, s.y);
  }
  ctx.shadowBlur = 0;
}

function rebuildAdj() {
  S.adj = new Set();
  const k = S.hover || S.focus;
  if (!k) return;
  for (const e of S.xEdges) {
    if (e.a === k) S.adj.add(e.b.id);
    if (e.b === k) S.adj.add(e.a.id);
  }
}

function roomAt(p) {
  const u = p * (S.pathLen - 1);
  return clamp(Math.round(u) - 1, -1, S.rooms.length - 1);
}
function setRoom(i) {
  i = clamp(i, -1, S.rooms.length - 1);
  S.pT = i < 0 ? 0 : (i + 1) / (S.pathLen - 1);
}

let capTimer = null;
function updateCaption() {
  const idx = roomAt(S.p);
  if (idx === S.captionRoom) return;
  S.captionRoom = idx;
  const room = idx >= 0 ? S.rooms[idx] : S.root;
  const short = room.label.replace(/^Room\s*\d+\s*[·-]\s*/i, '');
  const html = `
    <div class="cap-room">${idx >= 0 ? `Room ${idx + 1} of ${S.rooms.length} · ${MD.esc(room.acronym || '')}` : 'The workshop · root'}</div>
    <div class="cap-name">${MD.esc(short)}</div>
    <div class="cap-pic">${MD.esc(room.picture || '')}</div>`;
  el.caption.classList.add('hide');
  clearTimeout(capTimer);
  capTimer = setTimeout(() => {
    el.caption.innerHTML = html;
    el.caption.classList.remove('hide');
  }, REDUCED ? 0 : 200);
}

function buildChips() {
  const mk = (label, idx, cls) => {
    const b = document.createElement('button');
    b.className = 'chip ' + (cls || '');
    b.type = 'button';
    b.innerHTML = label;
    b.addEventListener('click', () => { setRoom(idx); });
    return b;
  };
  el.chips.innerHTML = '';
  el.chips.appendChild(mk('⌂ <b>Core</b>', -1, 'core'));
  S.rooms.forEach((r, i) => {
    const short = r.label.replace(/^Room\s*\d+\s*[·-]\s*/i, '');
    el.chips.appendChild(mk(`${r.glyph} <b>${i + 1}</b> ${MD.esc(short)}`, i));
  });
}

function buildRail() {
  el.rail.innerHTML = '<div class="track"><div class="fill" id="railFill"></div></div>';
  const stops = S.rooms.length + 1;
  S.rooms.forEach((r, i) => {
    const b = document.createElement('button');
    b.className = 'stop';
    b.type = 'button';
    b.style.top = ((i + 1) / (stops - 1) * 150) + 'px';
    b.title = r.label;
    b.innerHTML = `<span class="stop-label">${MD.esc(r.label)}</span>`;
    b.addEventListener('click', () => setRoom(i));
    el.rail.appendChild(b);
  });
  const core = document.createElement('button');
  core.className = 'stop';
  core.type = 'button';
  core.style.top = '0px';
  core.title = 'The workshop core';
  core.innerHTML = '<span class="stop-label">Core</span>';
  core.addEventListener('click', () => setRoom(-1));
  el.rail.insertBefore(core, el.rail.firstChild.nextSibling);
}

function updateHUD() {
  updateCaption();
  const fill = document.getElementById('railFill');
  if (fill) fill.style.height = Math.round(S.p * 100) + '%';
  const idx = roomAt(S.p);
  const chips = el.chips.querySelectorAll('.chip');
  chips.forEach((c, i) => c.classList.toggle('on', i === idx + 1));
  const stops = el.rail.querySelectorAll('.stop');
  stops.forEach((s, i) => s.classList.toggle('on', i === idx + 1));
}

function setMode(mode) {
  S.mode = mode;
  el.hint.textContent = mode === 'focus'
    ? 'scroll to dolly · drag to orbit · esc to resume the walk'
    : 'scroll to walk the rooms · drag to look · click a pattern';
}

function focusNode(n) {
  if (!n) return;
  S.focus = n;
  S.hover = null;
  const off = V.sub(S.eye, n.pos);
  S.focusDir = V.len(off) < 4 ? { x: 0.4, y: 0.32, z: 1 } : V.norm(off);
  S.focusDist = n.kind === 'root' ? 165 : n.kind === 'branch' ? 150 : 80;
  setMode('focus');
  rebuildAdj();
  showPanel(n);
}

function exitFocus() {
  S.focus = null;
  setMode('walk');
  rebuildAdj();
  el.panel.classList.remove('open');
  el.panel.setAttribute('aria-hidden', 'true');
}

function hitTest(x, y) {
  for (const n of S.hitList) {
    if (!n.screen.visible) continue;
    const d = Math.hypot(n.screen.x - x, n.screen.y - y);
    if (d < Math.max(n.screen.r + 6, 15)) return n;
  }
  return null;
}

async function showPanel(n) {
  el.panel.classList.add('open');
  el.panel.setAttribute('aria-hidden', 'false');
  el.panelBody.innerHTML = '<div class="loading">Pulling the markdown…</div>';
  let payload = S.cache.get(n.id);
  if (!payload) {
    try {
      payload = await API.node(n.id);
      S.cache.set(n.id, payload);
    } catch (err) {
      el.panelBody.innerHTML = `<div class="p-error">Could not load this topic:<br>${MD.esc(err.message)}</div>`;
      return;
    }
  }
  if (S.focus !== n) return;
  const d = payload.data || {};
  const room = n.roomIdx >= 0 ? S.rooms[n.roomIdx] : null;
  const roomDot = room ? `<span class="room-dot" style="background:${room.color}"></span>` : '';
  const eyebrow = room
    ? `${roomDot} ${MD.esc(room.label)} · pattern ${n.depth === 1 ? '' : 'sub-topic'}`
    : (n.kind === 'root' ? '⌂ The workshop · root' : '⌂ Core topic');
  const pills = [];
  if (d.status && d.status !== 'unset') pills.push(`<span class="pill status-${d.status}">${d.status}</span>`);
  if (payload.due) pills.push(`<span class="pill due">⏰ due${payload.overdue_days > 0 ? ' ' + payload.overdue_days + 'd' : ''}</span>`);
  if (d.difficulty) pills.push(`<span class="pill diff-${d.difficulty}">${MD.esc(d.difficulty)}</span>`);
  if (d.source) pills.push(`<span class="pill">${MD.esc(d.source)}</span>`);
  if (d.trap) pills.push('<span class="pill trap">⚠ trap</span>');
  if (payload.review_count) pills.push(`<span class="pill">seen ${payload.review_count}×</span>`);

  const sec = (title, raw, cls) => raw
    ? `<div class="sec ${cls || ''}"><h3>${title}</h3><div class="md-body">${MD.render(raw)}</div></div>`
    : '';
  const hooks = MD.section(payload.body, 'Memory Hooks');
  const related = (payload.related || []).map((r) => {
    if (r.tab === 'dsa' && S.byId.has(r.id)) {
      return `<button class="relchip" type="button" data-fly="${MD.esc(r.id)}">${MD.esc(r.glyph || '•')} ${MD.esc(r.label)}<span class="tag">fly</span></button>`;
    }
    const g = TAB_GLYPHS[r.tab] || '📁';
    return `<span class="relchip off" title="Lives in the ${MD.esc(r.tab)} tab — open the main map">${g} ${MD.esc(r.label)}<span class="tag">${MD.esc(r.tab)}</span></span>`;
  }).join('');

  el.panelBody.innerHTML = `
    <div class="p-eyebrow">${eyebrow}</div>
    <div class="p-head">
      <div class="p-glyph">${MD.esc(n.glyph || '•')}</div>
      <div>
        <h2 class="p-title">${MD.esc(d.label || n.label)}</h2>
        ${d.subtitle ? `<div class="p-sub">${MD.esc(d.subtitle)}</div>` : ''}
      </div>
    </div>
    ${n.picture ? `<div class="p-pic">${MD.esc(n.picture)}</div>` : ''}
    <div class="p-pills">${pills.join('')}</div>
    ${hooks ? `<div class="hooks-card"><div class="md-body">${MD.render(hooks)}</div></div>` : ''}
    ${sec('Complexity & Derivation', MD.section(payload.body, 'Complexity & Derivation'))}
    ${sec('Core Idea', MD.section(payload.body, 'Core Idea'))}
    ${sec('Recognition Signals', MD.section(payload.body, 'Recognition Signals'))}
    ${sec('Pitfalls', MD.section(payload.body, 'Pitfalls'))}
    ${related ? `<div class="sec"><h3>Connected patterns</h3><div class="rel-row">${related}</div></div>` : ''}
    <div class="p-meta">${MD.esc(payload.file || '')}</div>`;
}

el.panelBody.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-fly]');
  if (!chip) return;
  const n = S.byId.get(chip.getAttribute('data-fly'));
  if (n) focusNode(n);
});
el.panelClose.addEventListener('click', exitFocus);

const pointers = new Map();
let dragTotal = 0, dragStart = 0, pinchBase = 0, pinchZoom = 1;

canvas.addEventListener('pointerdown', (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragTotal = 0;
  dragStart = performance.now();
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchBase = Math.hypot(a.x - b.x, a.y - b.y);
    pinchZoom = S.zoomT;
  }
  canvas.classList.add('dragging');
});

canvas.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) {
    if (S.booted) {
      const n = hitTest(e.clientX, e.clientY);
      if (n !== S.hover) { S.hover = n; rebuildAdj(); }
      canvas.style.cursor = n ? 'pointer' : 'grab';
    }
    return;
  }
  const prev = pointers.get(e.pointerId);
  const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragTotal += Math.abs(dx) + Math.abs(dy);
  if (pointers.size === 1) {
    S.yawT -= dx * 0.0034;
    S.pitchT = clamp(S.pitchT + dy * 0.0034, -1.15, 1.15);
  } else if (pointers.size === 2 && pinchBase > 0) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    S.zoomT = clamp(pinchZoom * (d / pinchBase), 0.55, 2);
  }
});

canvas.addEventListener('pointerup', (e) => {
  pointers.delete(e.pointerId);
  if (pointers.size === 0) canvas.classList.remove('dragging');
  const quick = performance.now() - dragStart < 420 && dragTotal < 7;
  if (quick && S.booted) {
    const n = hitTest(e.clientX, e.clientY);
    if (n) focusNode(n);
    else if (S.mode === 'focus') exitFocus();
  }
});
canvas.addEventListener('pointercancel', (e) => {
  pointers.delete(e.pointerId);
  if (pointers.size === 0) canvas.classList.remove('dragging');
});

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (!S.booted) return;
  if (e.ctrlKey || e.metaKey) {
    S.zoomT = clamp(S.zoomT * (1 - e.deltaY * 0.0011), 0.55, 2);
  } else if (S.mode === 'walk') {
    S.pT = clamp(S.pT + e.deltaY * 0.00042 + e.deltaX * 0.00021, 0, 1);
  } else {
    S.focusDist = clamp(S.focusDist * (1 + e.deltaY * 0.0012), 30, 320);
  }
}, { passive: false });

document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && t.matches && t.matches('input,textarea')) return;
  if (e.key === 'Escape') {
    if (!el.intro.classList.contains('gone')) dismissIntro();
    else if (S.mode === 'focus') exitFocus();
  }
  const cur = roomAt(S.p);
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'PageDown') { e.preventDefault(); setRoom(cur + 1); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'PageUp') { e.preventDefault(); setRoom(cur - 1); }
});

el.prevRoom.addEventListener('click', () => setRoom(roomAt(S.p) - 1));
el.nextRoom.addEventListener('click', () => setRoom(roomAt(S.p) + 1));

el.explode.addEventListener('input', (e) => {
  S.explodeT = Number(e.target.value) / 100;
});

function dismissIntro() {
  if (!S.begun) {
    S.begun = true;
    S.explodeT = 1;
    el.explode.value = 100;
  }
  el.intro.classList.add('gone');
  setTimeout(() => { el.intro.style.display = 'none'; }, 450);
}
el.beginBtn.addEventListener('click', dismissIntro);
el.helpBtn.addEventListener('click', () => {
  if (S.begun) el.beginBtn.textContent = 'Back to the constellation';
  el.intro.style.display = '';
  requestAnimationFrame(() => el.intro.classList.remove('gone'));
});

window.addEventListener('resize', resize);

function frame(now) {
  if (!S.last) S.last = now;
  const dtMs = Math.min(250, now - S.last);
  S.last = now;
  S.t = now;
  S.dt = dtMs / 1000;
  S.explode += (S.explodeT - S.explode) * (1 - Math.exp(-S.dt * 2.4));
  S.p += (S.pT - S.p) * (1 - Math.exp(-S.dt * 4.2));
  S.yaw += (S.yawT - S.yaw) * (1 - Math.exp(-S.dt * 9));
  S.pitch += (S.pitchT - S.pitch) * (1 - Math.exp(-S.dt * 9));
  S.zoom += (S.zoomT - S.zoom) * (1 - Math.exp(-S.dt * 8));
  layout(now);
  computeCamera();
  render();
  updateHUD();
  requestAnimationFrame(frame);
}

setInterval(() => {
  if (S.booted && performance.now() - S.last > 300) frame(performance.now());
}, 250);

async function boot() {
  resize();
  try {
    const tree = await API.tree('dsa');
    buildModel(tree);
    buildStars();
    buildChips();
    buildRail();
    S.booted = true;
    setMode('walk');
    requestAnimationFrame(frame);
    const focusParam = new URLSearchParams(location.search).get('focus');
    if (focusParam && S.byId.has(focusParam)) {
      dismissIntro();
      focusNode(S.byId.get(focusParam));
    }
    if (REDUCED) {
      S.begun = true;
      S.explode = S.explodeT = 1;
      el.explode.value = 100;
      dismissIntro();
    }
  } catch (err) {
    document.querySelector('.intro-card').innerHTML =
      `<h2>⚠️ Could not load the constellation</h2>
       <p class="lead">${MD.esc(err.message)} — the data lives in <code>content/dsa/*.md</code>.</p>
       <a class="begin" style="display:block;text-align:center;text-decoration:none" href="/">Back to the map</a>`;
  }
}

boot();
}());
