/* Thin fetch wrapper. Every mutation here ends up written to a markdown file. */
(function (global) {
  'use strict';

  async function json(url, opts) {
    const res = await fetch(url, opts);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || `${res.status} ${res.statusText}`);
    return body;
  }

  global.API = {
    bootstrap: () => json('/api/bootstrap'),
    tree: (tab) => json(`/api/tree/${encodeURIComponent(tab)}`),
    node: (id) => json(`/api/node/${encodeURIComponent(id)}`),
    patch: (id, patch) => json(`/api/node/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch)
    }),
    create: (payload) => json('/api/nodes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }),
    queue: (tab) => json(`/api/queue${tab ? `?tab=${encodeURIComponent(tab)}` : ''}`),
    tags: () => json('/api/tags'),
    drill: (tab, n) => json(`/api/drill?n=${n || 8}${tab ? `&tab=${encodeURIComponent(tab)}` : ''}`),
    lint: () => json('/api/lint')
  };
}(window));
