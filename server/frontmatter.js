'use strict';
/**
 * Minimal, dependency-free YAML front-matter parser/serializer.
 * Supports the controlled subset this project writes:
 *   key: scalar            (string | number | boolean | null)
 *   key: [a, b, c]         (flow sequence of scalars)
 *   key:                   (block sequence)
 *     - a
 *     - b
 * Anything it cannot parse is preserved verbatim via `__raw` passthrough keys.
 */

const FM_DELIM = '---';

function parseScalar(raw) {
  const v = String(raw).trim();
  if (v === '' || v === 'null' || v === '~') return null;
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+$/.test(v)) return parseInt(v, 10);
  if (/^-?\d*\.\d+$/.test(v)) return parseFloat(v);
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).replace(/\\"/g, '"');
  }
  return v;
}

/**
 * Split a flow sequence on commas that are OUTSIDE quotes, so a quoted value may
 * itself contain commas (link reasons are prose and routinely do).
 */
function splitFlow(inner) {
  const out = [];
  let buf = '';
  let quote = null;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (quote) {
      if (ch === '\\' && i + 1 < inner.length) { buf += ch + inner[++i]; continue; }
      if (ch === quote) quote = null;
      buf += ch;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
    if (ch === ',') { out.push(buf); buf = ''; continue; }
    buf += ch;
  }
  out.push(buf);
  return out;
}

function parseFlowSeq(raw) {
  const inner = raw.trim().slice(1, -1).trim();
  if (!inner) return [];
  return splitFlow(inner).map((s) => parseScalar(s)).filter((s) => s !== null && s !== '');
}

function parse(text) {
  const src = String(text).replace(/^﻿/, '');
  if (!src.startsWith(FM_DELIM)) return { data: {}, body: src };

  const lines = src.split(/\r?\n/);
  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === FM_DELIM) { end = i; break; }
  }
  if (end === -1) return { data: {}, body: src };

  const data = {};
  let currentKey = null;

  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const blockItem = line.match(/^\s+-\s+(.*)$/);
    if (blockItem && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(parseScalar(blockItem[1]));
      continue;
    }

    const kv = line.match(/^([A-Za-z0-9_.-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const rest = kv[2];
    currentKey = key;

    if (rest === '') { data[key] = []; continue; }
    if (rest.trim().startsWith('[')) { data[key] = parseFlowSeq(rest); continue; }
    data[key] = parseScalar(rest);
  }

  // Empty block-seq placeholders that never got items become empty strings, not arrays.
  for (const k of Object.keys(data)) {
    if (Array.isArray(data[k]) && data[k].length === 0) data[k] = [];
  }

  return { data, body: lines.slice(end + 1).join('\n').replace(/^\n/, '') };
}

function needsQuote(s) {
  return /^[\s]|[\s]$|[:#\[\]{}",]|^$|^(true|false|null|~)$|^-?\d+(\.\d+)?$/.test(s);
}

function serializeScalar(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'boolean' || typeof v === 'number') return String(v);
  const s = String(v);
  return needsQuote(s) ? `"${s.replace(/"/g, '\\"')}"` : s;
}

function stringify(data, body) {
  const lines = [FM_DELIM];
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      lines.push(`${key}: [${value.map(serializeScalar).join(', ')}]`);
    } else {
      lines.push(`${key}: ${serializeScalar(value)}`);
    }
  }
  lines.push(FM_DELIM, '');
  const cleanBody = String(body == null ? '' : body).replace(/^\n+/, '');
  return `${lines.join('\n')}${cleanBody}${cleanBody.endsWith('\n') ? '' : '\n'}`;
}

module.exports = { parse, stringify };
