/* Top-to-bottom mind map renderer.
 *
 * Layout is a two-pass tidy tree:
 *   pass 1 - compute each subtree's width from its visible children and assign x
 *   pass 2 - render, measure real heights, then stack rows by the tallest node
 *            in each depth and draw the links between measured rectangles.
 * Heights are measured rather than assumed because node content varies.
 */
(function (global) {
  'use strict';

  const NODE_W = 250;      // topic / branch box width
  const ROOT_W = 320;      // trunk box width
  const COL_GAP = 34;      // horizontal gap between branch columns
  const ROW_GAP = 54;      // vertical gap under the root
  const STACK_GAP = 12;    // vertical gap between stacked siblings
  const INDENT = 26;       // how far each nesting level steps right
  const PAD = 70;

  const state = {
    root: null,
    collapsed: new Set(),
    activeId: null,
    scale: 1,
    filter: { text: '', status: 'all' },
    onSelect: null,
    onToggle: null
  };

  const el = {};

  function init({ stage, links, shell, workspace, empty, onSelect, onToggle }) {
    el.stage = stage; el.links = links; el.shell = shell;
    el.workspace = workspace; el.empty = empty;
    state.onSelect = onSelect; state.onToggle = onToggle;
    enableDrag();
  }

  /* ------------------------------------------------------------ filtering */

  function matches(node) {
    const { text, status } = state.filter;
    if (status !== 'all') {
      if (status === 'due') { if (!node.due) return false; }
      else if ((node.status || 'unset') !== status) return false;
    }
    if (!text) return true;
    const hay = [node.label, node.subtitle, node.picture, node.acronym, (node.tags || []).join(' '),
                 node.technique, node.source, node.difficulty].join(' ').toLowerCase();
    return hay.includes(text);
  }

  /** ids that must stay visible: every match plus all its ancestors. */
  function visibleSet(root) {
    const active = state.filter.text || state.filter.status !== 'all';
    if (!active) return null;
    const keep = new Set();
    const walk = (node, chain) => {
      const nextChain = chain.concat(node.id);
      if (matches(node)) nextChain.forEach((id) => keep.add(id));
      (node.children || []).forEach((c) => walk(c, nextChain));
    };
    walk(root, []);
    return keep;
  }

  /* --------------------------------------------------------------- layout */

  function childrenOf(node, keep) {
    if (state.collapsed.has(node.id)) return [];
    let kids = node.children || [];
    if (keep) kids = kids.filter((c) => keep.has(c.id));
    return kids;
  }

  /** Deepest visible nesting level under a node (0 = no visible children). */
  function depthOf(node, keep) {
    const kids = childrenOf(node, keep);
    if (!kids.length) return 0;
    return 1 + Math.max(...kids.map((k) => depthOf(k, keep)));
  }

  /**
   * Column layout: the root sits on top, level-1 branches spread across one row,
   * and everything below a branch stacks VERTICALLY, indented one step per level.
   * This keeps total width proportional to the number of branches (6) rather than
   * the number of topics (30+), which is what makes the map actually readable.
   * Only x is computed here - y needs measured heights and is assigned after render.
   */
  function assignPositions(root, keep, out) {
    const branches = childrenOf(root, keep);

    // Each branch column is wide enough for its deepest indent.
    const colWidths = branches.map((b) => NODE_W + INDENT * depthOf(b, keep));
    const totalW = colWidths.reduce((a, b) => a + b, 0) + COL_GAP * Math.max(0, branches.length - 1);

    let cursor = PAD;
    branches.forEach((branch, i) => {
      stackSubtree(branch, keep, cursor, 1, out);
      cursor += colWidths[i] + COL_GAP;
    });

    out.set(root.id, {
      node: root, depth: 0, w: ROOT_W,
      x: Math.round(PAD + totalW / 2 - ROOT_W / 2),
      hasKids: (root.children || []).length > 0,
      visibleKids: branches.length,
      stacked: false
    });

    return { totalW };
  }

  /** Pre-order walk placing a subtree as an indented vertical stack. */
  function stackSubtree(node, keep, x, depth, out) {
    out.set(node.id, {
      node, depth, w: NODE_W, x: Math.round(x),
      hasKids: (node.children || []).length > 0,
      visibleKids: childrenOf(node, keep).length,
      stacked: depth > 1
    });
    for (const kid of childrenOf(node, keep)) {
      stackSubtree(kid, keep, x + INDENT, depth + 1, out);
    }
  }

  /** Assign y in document order: root row, then each branch column top-down. */
  function assignVertical(root, keep, out) {
    const rootPos = out.get(root.id);
    rootPos.y = PAD;
    const branchTop = PAD + rootPos.h + ROW_GAP;

    let maxY = branchTop;
    for (const branch of childrenOf(root, keep)) {
      let y = branchTop;
      const walk = (node) => {
        const pos = out.get(node.id);
        if (!pos) return;
        pos.y = y;
        y += pos.h + STACK_GAP;
        childrenOf(node, keep).forEach(walk);
      };
      walk(branch);
      maxY = Math.max(maxY, y);
    }
    return maxY;
  }

  /* -------------------------------------------------------------- drawing */

  function nodeHtml(pos) {
    const n = pos.node;
    const cls = ['node'];
    if (n.kind === 'root') cls.push('root-node');
    if (n.kind === 'branch') cls.push('branch-node');
    if (n.trap) cls.push('trap-node');
    if (state.activeId === n.id) cls.push('active');

    const pills = [];
    if (n.kind === 'branch' && (n.children || []).length) {
      pills.push(`<span class="pill count">${n.children.length} topics</span>`);
    }
    if (n.due && n.kind === 'topic') {
      pills.push(`<span class="pill due">due${n.overdue_days > 0 ? ` ${n.overdue_days}d` : ''}</span>`);
    }
    if (n.trap) pills.push('<span class="pill trap">TRAP</span>');
    if (n.difficulty) pills.push(`<span class="pill diff-${n.difficulty}">${n.difficulty}</span>`);
    if ((n.tags || []).includes('high-frequency')) pills.push('<span class="pill src">high-freq</span>');
    if ((n.links || []).length) pills.push(`<span class="pill xlink-pill" title="cross-linked topics">⇄ ${n.links.length}</span>`);

    const dot = n.kind === 'topic'
      ? `<span class="dot ${n.status || 'unset'}" title="${n.status || 'untouched'}"></span>` : '';

    const sub = n.kind === 'root' && n.subtitle ? `<div class="node-sub">${MD.esc(n.subtitle)}</div>` : '';
    const pic = n.picture ? `<div class="node-pic">${MD.esc(n.picture)}</div>` : '';
    const foot = (dot || pills.length)
      ? `<div class="node-foot">${dot}${pills.join('')}</div>` : '';

    // Depth 0 hangs its toggle centre-bottom; deeper nodes hang it on the
    // connector rail at the left so it never collides with the box stacked below.
    const toggle = pos.hasKids
      ? `<div class="toggle ${pos.depth > 0 ? 'toggle-rail' : ''}" data-toggle="${MD.esc(n.id)}" title="${state.collapsed.has(n.id) ? 'Expand' : 'Collapse'}">${state.collapsed.has(n.id) ? '+' : '−'}</div>`
      : '';

    return `<div class="${cls.join(' ')}" data-id="${MD.esc(n.id)}" style="left:${pos.x}px;top:0px;width:${pos.w}px">
      <div class="node-head">
        ${n.glyph ? `<div class="node-glyph">${MD.esc(n.glyph)}</div>` : ''}
        <div class="node-title">${MD.esc(n.label)}</div>
      </div>
      ${sub}${pic}${foot}${toggle}
    </div>`;
  }

  function render() {
    if (!state.root) return;

    const keep = visibleSet(state.root);
    if (keep && !keep.size) {
      el.stage.querySelectorAll('.node').forEach((x) => x.remove());
      el.links.innerHTML = '';
      el.empty.classList.add('show');
      return;
    }
    el.empty.classList.remove('show');

    const positions = new Map();
    assignPositions(state.root, keep, positions);
    const list = [...positions.values()];

    el.stage.querySelectorAll('.node').forEach((x) => x.remove());
    el.stage.insertAdjacentHTML('beforeend', list.map(nodeHtml).join(''));

    // measure real heights, then stack vertically
    let maxX = 0;
    for (const pos of list) {
      const dom = el.stage.querySelector(`.node[data-id="${cssEscape(pos.node.id)}"]`);
      pos.dom = dom;
      pos.h = dom.offsetHeight;
      maxX = Math.max(maxX, pos.x + pos.w);
    }
    const maxY = assignVertical(state.root, keep, positions);
    for (const pos of list) pos.dom.style.top = `${pos.y}px`;

    const width = maxX + PAD;
    const height = maxY + PAD;
    el.stage.style.width = `${width}px`;
    el.stage.style.height = `${height}px`;
    applyShellSize(width, height);
    el.links.setAttribute('viewBox', `0 0 ${width} ${height}`);
    el.links.setAttribute('width', width);
    el.links.setAttribute('height', height);

    drawLinks(positions, keep);
  }

  function applyShellSize(w, h) {
    el.shell.style.width = `${Math.max(el.workspace.clientWidth, Math.round(w * state.scale))}px`;
    el.shell.style.height = `${Math.max(el.workspace.clientHeight, Math.round(h * state.scale))}px`;
  }

  function drawLinks(positions, keep) {
    const paths = [];
    const activeChain = activeAncestry();

    for (const pos of positions.values()) {
      for (const kid of childrenOf(pos.node, keep)) {
        const kp = positions.get(kid.id);
        if (!kp) continue;
        const on = activeChain.has(pos.node.id) && activeChain.has(kid.id);
        const cls = on ? 'active' : '';

        if (!kp.stacked) {
          // root -> branch: smooth vertical bezier
          const x1 = pos.x + pos.w / 2, y1 = pos.y + pos.h;
          const x2 = kp.x + kp.w / 2, y2 = kp.y;
          const dy = Math.max(20, (y2 - y1) * 0.55);
          paths.push(`<path class="${cls}" d="M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}"/>`);
        } else {
          // stacked child: elbow down the parent's left rail, then right into the child
          const railX = pos.x + 14;
          const y1 = pos.y + pos.h;
          const y2 = kp.y + Math.min(22, kp.h / 2);
          const x2 = kp.x;
          const r = 9;
          paths.push(`<path class="${cls}" d="M ${railX} ${y1} L ${railX} ${y2 - r} Q ${railX} ${y2} ${railX + r} ${y2} L ${x2} ${y2}"/>`);
        }
      }
    }
    // Cross-links are drawn only for the selected node - drawing every one at once
    // turns the map into spaghetti, and the relationship only matters in context.
    if (state.activeId) {
      const from = positions.get(state.activeId);
      if (from) {
        const partners = crossPartners(state.activeId);
        for (const pid of partners) {
          const to = positions.get(pid);
          if (!to) continue;
          const x1 = from.x + from.w / 2, y1 = from.y + from.h / 2;
          const x2 = to.x + to.w / 2, y2 = to.y + to.h / 2;
          const mx = (x1 + x2) / 2;
          const bow = Math.min(140, Math.abs(y2 - y1) * 0.35 + 40);
          paths.push(`<path class="xlink" d="M ${x1} ${y1} Q ${mx} ${Math.min(y1, y2) - bow} ${x2} ${y2}"/>`);
        }
      }
    }

    el.links.innerHTML = paths.join('');
  }

  /** Ids cross-linked to `id`, in either direction. */
  function crossPartners(id) {
    const out = new Set();
    const walk = (n) => {
      if (n.id === id) (n.links || []).forEach((l) => out.add(String(l)));
      else if ((n.links || []).map(String).includes(String(id))) out.add(n.id);
      (n.children || []).forEach(walk);
    };
    if (state.root) walk(state.root);
    out.delete(id);
    return [...out];
  }

  /** The active node plus its ancestors and direct children - used to highlight the branch. */
  function activeAncestry() {
    const set = new Set();
    if (!state.activeId || !state.root) return set;
    const find = (node, chain) => {
      const next = chain.concat(node.id);
      if (node.id === state.activeId) {
        next.forEach((id) => set.add(id));
        (node.children || []).forEach((c) => set.add(c.id));
        return true;
      }
      return (node.children || []).some((c) => find(c, next));
    };
    find(state.root, []);
    return set;
  }

  /* --------------------------------------------------------------- events */

  function enableDrag() {
    let dragging = false, suppressClick = false, ignoreNextClick = false;
    let sx = 0, sy = 0, sl = 0, st = 0, downNodeId = null;

    el.workspace.addEventListener('wheel', (e) => {
      if (!(e.ctrlKey || e.metaKey || e.altKey)) return;
      e.preventDefault();
      const next = state.scale * Math.exp(-e.deltaY * 0.002);
      zoomAt(next, e.clientX, e.clientY);
    }, { passive: false });

    el.workspace.addEventListener('pointerdown', (e) => {
      const startsOnToggle = Boolean(e.target.closest('[data-toggle]'));
      const node = e.target.closest('.node');
      const shouldPan = !startsOnToggle && (e.button === 0 || e.button === 1);
      if (!shouldPan) return;
      dragging = true;
      suppressClick = false;
      downNodeId = node ? node.getAttribute('data-id') : null;
      sx = e.clientX; sy = e.clientY;
      sl = el.workspace.scrollLeft; st = el.workspace.scrollTop;
      el.shell.classList.add('dragging');
      el.workspace.setPointerCapture(e.pointerId);
      if (e.button === 1) e.preventDefault();
    });

    el.workspace.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 4) suppressClick = true;
      el.workspace.scrollLeft = sl - (e.clientX - sx);
      el.workspace.scrollTop = st - (e.clientY - sy);
    });

    const stopDrag = (e) => {
      if (!dragging) return;
      const wasClick = !suppressClick;
      const nodeId = downNodeId;
      dragging = false;
      downNodeId = null;
      el.shell.classList.remove('dragging');
      try { el.workspace.releasePointerCapture(e.pointerId); } catch (_) {}

      if (wasClick && nodeId && e.button === 0) {
        ignoreNextClick = true;
        select(nodeId);
        if (state.onSelect) state.onSelect(nodeId);
      }
    };
    el.workspace.addEventListener('pointerup', stopDrag);
    el.workspace.addEventListener('pointercancel', stopDrag);

    el.stage.addEventListener('click', (e) => {
      if (ignoreNextClick) {
        ignoreNextClick = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (suppressClick) {
        suppressClick = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const toggle = e.target.closest('[data-toggle]');
      if (toggle) {
        e.stopPropagation();
        const id = toggle.getAttribute('data-toggle');
        setCollapsed(id, !state.collapsed.has(id));
        if (state.onToggle) state.onToggle(id, state.collapsed.has(id));
        return;
      }
      const node = e.target.closest('.node');
      if (!node) return;
      const id = node.getAttribute('data-id');
      select(id);
      if (state.onSelect) state.onSelect(id);
    });
  }

  function cssEscape(s) {
    return (global.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/'/g, "\\'");
  }

  /* ------------------------------------------------------------------ api */

  function setTree(root, collapsedIds) {
    state.root = root;
    state.collapsed = new Set(collapsedIds || []);
    state.activeId = null;
    render();
  }

  function setCollapsed(id, on) {
    if (on) state.collapsed.add(id); else state.collapsed.delete(id);
    render();
  }

  function collapseAll(on) {
    state.collapsed = new Set();
    if (on) {
      const walk = (n, d) => {
        if (d >= 1 && (n.children || []).length) state.collapsed.add(n.id);
        (n.children || []).forEach((c) => walk(c, d + 1));
      };
      walk(state.root, 0);
    }
    render();
    return [...state.collapsed];
  }

  function collapseRoomChildren(on) {
    const walk = (n, d) => {
      if (d === 2 && (n.children || []).length) {
        if (on) state.collapsed.add(n.id);
        else state.collapsed.delete(n.id);
      }
      (n.children || []).forEach((c) => walk(c, d + 1));
    };
    if (state.root) walk(state.root, 0);
    render();
    return [...state.collapsed];
  }

  function select(id) {
    state.activeId = id;
    el.stage.querySelectorAll('.node').forEach((n) => n.classList.toggle('active', n.getAttribute('data-id') === id));
    drawLinksOnly();
  }

  function drawLinksOnly() {
    const keep = visibleSet(state.root);
    const positions = new Map();
    assignPositions(state.root, keep, positions);
    for (const pos of positions.values()) {
      const dom = el.stage.querySelector(`.node[data-id="${cssEscape(pos.node.id)}"]`);
      if (!dom) continue;
      pos.dom = dom;
      pos.h = dom.offsetHeight;
      pos.y = parseFloat(dom.style.top) || 0;
    }
    drawLinks(positions, keep);
  }

  /** Patch one node's status/tags in place without a full reload. */
  function updateNode(id, patch) {
    const walk = (n) => {
      if (n.id === id) { Object.assign(n, patch); return true; }
      return (n.children || []).some(walk);
    };
    if (state.root) walk(state.root);
    render();
  }

  function setFilter(next) { Object.assign(state.filter, next); render(); }

  function setScale(s) {
    state.scale = Math.min(1.6, Math.max(0.35, s));
    el.stage.style.transform = `scale(${state.scale})`;
    applyShellSize(parseFloat(el.stage.style.width) || 0, parseFloat(el.stage.style.height) || 0);
    return state.scale;
  }

  function getScale() { return state.scale; }

  function zoomAt(s, clientX, clientY) {
    const before = state.scale;
    const next = setScale(s);
    if (next === before) return next;

    const rect = el.workspace.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const offsetY = clientY - rect.top;
    const mapX = (el.workspace.scrollLeft + offsetX) / before;
    const mapY = (el.workspace.scrollTop + offsetY) / before;

    el.workspace.scrollLeft = Math.max(0, mapX * next - offsetX);
    el.workspace.scrollTop = Math.max(0, mapY * next - offsetY);
    return next;
  }

  function fit() {
    const w = parseFloat(el.stage.style.width) || 1;
    const avail = el.workspace.clientWidth - 28;
    setScale(Math.min(1, Math.max(0.4, avail / w)));
    el.workspace.scrollTo({ left: 0, top: 0 });
  }

  function focusNode(id) {
    const dom = el.stage.querySelector(`.node[data-id="${cssEscape(id)}"]`);
    if (!dom) return;
    const x = (parseFloat(dom.style.left) || 0) * state.scale;
    const y = (parseFloat(dom.style.top) || 0) * state.scale;
    el.workspace.scrollTo({
      left: Math.max(0, x - el.workspace.clientWidth / 2 + 120),
      top: Math.max(0, y - el.workspace.clientHeight / 2 + 60),
      behavior: 'smooth'
    });
  }

  /** Expand every ancestor of a node so it becomes visible, then render. */
  function revealNode(id) {
    const path = [];
    const find = (n, chain) => {
      const next = chain.concat(n.id);
      if (n.id === id) { path.push(...chain); return true; }
      return (n.children || []).some((c) => find(c, next));
    };
    if (state.root) find(state.root, []);
    path.forEach((p) => state.collapsed.delete(p));
    render();
  }

  global.MindMap = {
    init, setTree, setFilter, select, updateNode, collapseAll, collapseRoomChildren,
    setScale, getScale, fit, focusNode, revealNode, render,
    get collapsed() { return [...state.collapsed]; }
  };
}(window));
