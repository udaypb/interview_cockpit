/* Orchestration: tabs, loading trees, wiring the panel, queue/drill/method drawers. */
(function () {
  'use strict';

  const state = { tabs: [], tab: null, boot: null, node: null };

  const $ = (id) => document.getElementById(id);
  const el = {
    tabStrip: $('tabStrip'), tabTitle: $('tabTitle'), tabBlurb: $('tabBlurb'),
    practiceProgress: $('practiceProgress'), search: $('search'), statusFilter: $('statusFilter'),
    zoomIn: $('zoomIn'), zoomOut: $('zoomOut'), fitBtn: $('fitBtn'),
    expandBtn: $('expandBtn'), roomChildrenBtn: $('roomChildrenBtn'), tagsBtn: $('tagsBtn'), drillBtn: $('drillBtn'), techBtn: $('techBtn'),
    queueBtn: $('queueBtn'), queueCount: $('queueCount'),
    drawer: $('drawer'), drawerTitle: $('drawerTitle'), drawerBody: $('drawerBody'),
    drawerClose: $('drawerClose'), scrim: $('scrim'), toast: $('toast')
  };

  /* ------------------------------------------------------------------ ui */

  let toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 1800);
  }

  function openDrawer(title, html) {
    el.drawerTitle.textContent = title;
    el.drawerBody.innerHTML = html;
    el.drawer.classList.add('open');
    el.scrim.classList.add('on');
  }
  function closeDrawer() {
    el.drawer.classList.remove('open');
    el.scrim.classList.remove('on');
  }

  /* --------------------------------------------------------------- tabs */

  function renderTabs() {
    const right = el.tabStrip.querySelector('.strip-right');
    el.tabStrip.querySelectorAll('.tab-btn').forEach((b) => b.remove());
    const html = state.tabs.map((t) => {
      const s = (state.boot.stats && state.boot.stats[t.id]) || { total: 0, due: 0 };
      const due = s.due ? `<span class="cnt due">${s.due} due</span>` : '';
      return `<button class="tab-btn ${state.tab === t.id ? 'active' : ''}" data-tab="${t.id}" type="button">
        <span>${t.glyph}</span><span>${t.label}</span>
        <span class="cnt">${s.total}</span>${due}
      </button>`;
    }).join('');
    right.insertAdjacentHTML('beforebegin', html);
  }

  function renderPracticeProgress() {
    const progress = state.boot && state.boot.practiceProgress;
    const bucket = progress && state.tab && progress.byTab
      ? progress.byTab[state.tab]
      : progress && progress.all;
    if (!bucket || !bucket.total) {
      el.practiceProgress.textContent = 'Practice 0%';
      el.practiceProgress.title = 'No practice checkboxes yet';
      return;
    }
    el.practiceProgress.textContent = `Practice ${bucket.percent}%`;
    el.practiceProgress.title = `${bucket.done}/${bucket.total} practice questions complete`;
  }

  async function loadTab(tabId) {
    state.tab = tabId;
    const tab = state.tabs.find((t) => t.id === tabId);
    el.tabTitle.textContent = `${tab.glyph}  ${tab.label}`;
    el.tabBlurb.textContent = tab.blurb;
    renderTabs();
    renderPracticeProgress();

    const tree = await API.tree(tabId);
    const collapsed = [];
    const walk = (n) => { if (n.collapsed) collapsed.push(n.id); (n.children || []).forEach(walk); };
    if (tree.root) walk(tree.root);

    MindMap.setTree(tree.root, collapsed);
    MindMap.fit();
    Panel.placeholder(tab);
    state.node = null;
    el.expandBtn.textContent = 'Collapse all';
  }

  /* -------------------------------------------------------------- select */

  async function selectNode(id) {
    try {
      const payload = await API.node(id);
      state.node = payload;
      Panel.render(payload);
    } catch (err) {
      toast(err.message);
    }
  }

  async function applyChange(patch, after) {
    if (!state.node) return;
    const id = state.node.data.id;
    try {
      const res = await API.patch(id, patch);
      state.node = { ...state.node, data: res.data, body: res.body, practiceQuestions: res.practiceQuestions || [] };
      Panel.render(state.node);
      MindMap.updateNode(id, {
        status: res.data.status || 'unset',
        tags: res.data.tags || [],
        next_review: res.data.next_review || null,
        due: false
      });
      MindMap.select(id);
      if (patch.status && patch.status !== 'unset') {
        toast(`Marked ${patch.status} · next review ${res.data.next_review}`);
      } else if (patch.tags) toast('Tags saved to markdown');
      else if (patch.notes !== undefined) toast('Notes saved to markdown');
      else if (patch.pitfalls !== undefined) toast('Pitfalls saved to markdown');
      else if (patch.practiceQuestion) toast('Question saved to markdown');
      await refreshCounts();
      if (after) after();
    } catch (err) {
      toast(err.message);
    }
  }

  async function refreshCounts() {
    try {
      const boot = await API.bootstrap();
      state.boot = boot;
      renderTabs();
      renderPracticeProgress();
      el.queueCount.textContent = boot.queueCount ? `(${boot.queueCount})` : '';
    } catch (err) { /* non-fatal */ }
  }

  /* ------------------------------------------------------------- drawers */

  async function showQueue() {
    const { queue, asOf } = await API.queue();
    const rows = queue.length ? queue.map((q) => {
      const tab = state.tabs.find((t) => t.id === q.tab);
      return `<div class="qrow" data-goto="${q.id}" data-tab="${q.tab}">
        <span class="dot ${q.status}"></span>
        <span class="qmain">
          <strong>${MD.esc(q.label)}</strong>
          <small>${tab ? tab.glyph + ' ' + tab.label : q.tab} · ${q.overdue_days > 0 ? `${q.overdue_days}d overdue` : 'due today'} · last seen ${q.last_reviewed || 'never'}</small>
        </span>
        <span class="pill ${q.status === 'red' || q.status === 'orange' ? 'due' : 'count'}">${q.status}</span>
      </div>`;
    }).join('') : '<div class="legend-note">Nothing due. Everything you have marked is still inside its interval — go mark something new instead.</div>';

    openDrawer('⏰ Memory Queue', `<div class="legend-note">
      As of <b>${asOf}</b>. Ordered by damage, not just lateness: a red topic one day late outranks a green one a month late.
    </div>${rows}`);
  }

  async function showTags() {
    const data = await API.tags();
    const selected = { tag: 'all', text: '', status: 'all' };

    const shell = `<div class="legend-note">
      Tagged topics across every tab. Search by title, tag, source, status, or picture text; click any row to open it on the map.
    </div>
    <div class="tag-browser">
      <input id="tagSearch" class="search tag-search" type="search" placeholder="Search tagged items...">
      <select id="tagStatusFilter" class="select tag-status" aria-label="Filter tagged items by status">
        <option value="all">All marks</option>
        <option value="red">Blank</option>
        <option value="orange">Shaky</option>
        <option value="yellow">Warm</option>
        <option value="green">Cold-teachable</option>
        <option value="unset">Untouched</option>
      </select>
      <div class="tag-palette" id="tagPalette"></div>
      <div class="tag-results" id="tagResults"></div>
    </div>`;

    openDrawer('Tagged Items', shell);

    const palette = $('tagPalette');
    const results = $('tagResults');
    const search = $('tagSearch');
    const statusFilter = $('tagStatusFilter');

    function renderTagPalette() {
      const allCount = data.items.length;
      const chips = [{ tag: 'all', count: allCount }]
        .concat(data.tags)
        .map((t) => `<button class="tagchip ${selected.tag === t.tag ? 'on' : ''}" data-drawer-tag="${MD.esc(t.tag)}" type="button">
          ${MD.esc(t.tag)} <span>${t.count}</span>
        </button>`).join('');
      palette.innerHTML = chips || '<div class="legend-note">No tagged items yet.</div>';
    }

    function itemMatches(item) {
      if (selected.tag !== 'all' && !item.tags.includes(selected.tag)) return false;
      if (selected.status !== 'all' && (item.status || 'unset') !== selected.status) return false;
      if (!selected.text) return true;
      const tab = state.tabs.find((t) => t.id === item.tab);
      const hay = [
        item.id, item.label, item.picture, item.source, item.difficulty, item.status,
        tab ? tab.label : item.tab, item.tags.join(' ')
      ].join(' ').toLowerCase();
      return hay.includes(selected.text);
    }

    function renderResults() {
      const filtered = data.items.filter(itemMatches);
      if (!filtered.length) {
        results.innerHTML = '<div class="legend-note">No tagged items match this filter.</div>';
        return;
      }
      results.innerHTML = filtered.map((item) => {
        const tab = state.tabs.find((t) => t.id === item.tab);
        const tags = item.tags.map((tag) => `<span class="pill tag-pill">${MD.esc(tag)}</span>`).join('');
        const due = item.due ? `<span class="pill due">${item.overdue_days > 0 ? `${item.overdue_days}d overdue` : 'due'}</span>` : '';
        return `<div class="qrow tag-result" data-goto="${MD.esc(item.id)}" data-tab="${MD.esc(item.tab)}">
          <span class="dot ${MD.esc(item.status || 'unset')}"></span>
          <span class="qmain">
            <strong>${item.glyph ? MD.esc(item.glyph) + ' ' : ''}${MD.esc(item.label)}</strong>
            <small>${tab ? tab.glyph + ' ' + MD.esc(tab.label) : MD.esc(item.tab)} · ${MD.esc(item.status || 'unset')}${item.next_review ? ` · next ${MD.esc(item.next_review)}` : ''}</small>
            <span class="tag-result-tags">${tags}</span>
          </span>
          ${due}
        </div>`;
      }).join('');
    }

    palette.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-drawer-tag]');
      if (!chip) return;
      selected.tag = chip.getAttribute('data-drawer-tag');
      renderTagPalette();
      renderResults();
    });
    search.addEventListener('input', (e) => {
      selected.text = e.target.value.trim().toLowerCase();
      renderResults();
    });
    statusFilter.addEventListener('change', (e) => {
      selected.status = e.target.value;
      renderResults();
    });

    renderTagPalette();
    renderResults();
  }

  async function showDrill() {
    const { drill } = await API.drill(state.tab, 8);
    const rows = drill.map((d, i) => `<div class="qrow" data-goto="${d.id}" data-tab="${d.tab}">
      <span class="pill count">${i + 1}</span>
      <span class="qmain"><strong>${MD.esc(d.label)}</strong><small>${MD.esc(d.picture || '')}</small></span>
      <span class="dot ${d.status}"></span>
    </div>`).join('');
    openDrawer('🔀 Interleaved Drill', `<div class="legend-note">
      Eight topics pulled from <b>different branches on purpose</b>. Blocked practice teaches execution; interleaved practice teaches <b>selection</b> — which is what interviews actually test.
      <br><br>For each: say the hook out loud from memory, then open it and mark yourself honestly.
    </div>${rows}`);
  }

  function showTechniques() {
    const items = (state.boot.techniques || []).map((t) => `<div class="tech-item">
      <h4>${t.glyph} ${MD.esc(t.label)}</h4>
      <p><b>${MD.esc(t.what)}</b></p>
      <p>${MD.esc(t.why)}</p>
      <p class="cue">In this app → ${MD.esc(t.cue)}</p>
    </div>`).join('');
    openDrawer('🧠 The Method', `<div class="legend-note">
      Every technique below is wired into a specific control in this app, so you use it by using the tool rather than by remembering to.
    </div>${items}`);
  }

  async function gotoNode(tabId, nodeId) {
    closeDrawer();
    if (tabId !== state.tab) await loadTab(tabId);
    MindMap.revealNode(nodeId);
    MindMap.select(nodeId);
    MindMap.focusNode(nodeId);
    await selectNode(nodeId);
  }

  /* ---------------------------------------------------------------- boot */

  async function main() {
    MindMap.init({
      stage: $('stage'), links: $('links'), shell: $('mapShell'),
      workspace: $('workspace'), empty: $('empty'),
      onSelect: selectNode,
      onToggle: (id, collapsed) => { API.patch(id, { collapsed }).catch(() => {}); }
    });

    state.boot = await API.bootstrap();
    state.tabs = state.boot.tabs;

    Panel.init({
      eyebrow: $('sideEyebrow'), title: $('sideTitle'), pic: $('sidePic'), body: $('sideBody'),
      onChange: applyChange,
      techniques: state.boot.techniques
    });

    el.queueCount.textContent = state.boot.queueCount ? `(${state.boot.queueCount})` : '';

    el.tabStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (btn) loadTab(btn.getAttribute('data-tab'));
    });

    el.search.addEventListener('input', (e) => MindMap.setFilter({ text: e.target.value.trim().toLowerCase() }));
    el.statusFilter.addEventListener('change', (e) => MindMap.setFilter({ status: e.target.value }));
    el.zoomIn.addEventListener('click', () => MindMap.setScale(MindMap.getScale() * 1.15));
    el.zoomOut.addEventListener('click', () => MindMap.setScale(MindMap.getScale() / 1.15));
    el.fitBtn.addEventListener('click', () => MindMap.fit());
    el.expandBtn.addEventListener('click', () => {
      const collapsing = el.expandBtn.textContent.startsWith('Collapse');
      MindMap.collapseAll(collapsing);
      el.expandBtn.textContent = collapsing ? 'Expand all' : 'Collapse all';
      MindMap.fit();
    });
    el.roomChildrenBtn.addEventListener('click', () => {
      const collapsing = el.roomChildrenBtn.textContent.startsWith('Collapse');
      MindMap.collapseRoomChildren(collapsing);
      el.roomChildrenBtn.textContent = collapsing ? 'Expand room children' : 'Collapse room children';
      MindMap.fit();
    });
    el.queueBtn.addEventListener('click', showQueue);
    el.tagsBtn.addEventListener('click', showTags);
    el.drillBtn.addEventListener('click', showDrill);
    el.techBtn.addEventListener('click', showTechniques);
    el.drawerClose.addEventListener('click', closeDrawer);
    el.scrim.addEventListener('click', closeDrawer);
    document.getElementById('sideBody').addEventListener('click', (e) => {
      const chip = e.target.closest('.linkchip[data-goto]');
      if (chip) gotoNode(chip.getAttribute('data-tab'), chip.getAttribute('data-goto'));
    });

    el.drawerBody.addEventListener('click', (e) => {
      const row = e.target.closest('[data-goto]');
      if (row) gotoNode(row.getAttribute('data-tab'), row.getAttribute('data-goto'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
      if (e.target && e.target.matches && e.target.matches('input,textarea')) return;
      if (e.key === '/') { e.preventDefault(); el.search.focus(); }
      const map = { 1: 'red', 2: 'orange', 3: 'yellow', 4: 'green' };
      if (map[e.key] && state.node && state.node.data.kind === 'topic') applyChange({ status: map[e.key] });
    });

    window.addEventListener('resize', () => MindMap.render());

    await loadTab(state.tabs[0].id);
  }

  main().catch((err) => {
    document.getElementById('sideBody').innerHTML =
      `<div class="legend-note">Failed to start: ${MD.esc(err.message)}</div>`;
  });
}());

(function () {
  const btn = document.getElementById('viewsBtn');
  const pop = document.getElementById('viewsPop');
  if (!btn || !pop) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    pop.hidden = !pop.hidden;
  });
  pop.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => { pop.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') pop.hidden = true; });
}());
