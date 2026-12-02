// Computer science kit: code on the figure, shared by AP Computer Science A (Java) and Principles (the exam's pseudocode).
// Code is HTML (labels, class code: ../code.css), one label per line so the line that is running can be lit as the
// program steps. Everything else (memory cells, arrays, references, packets) is paper solids from engine/parts.js.
import * as THREE from 'three';
import { V, part, box } from './engine/parts.js';

// HTML-escape a line of source (generics, comparisons): List<Integer>, a < b
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// a listing at world point `at` (its first line's left edge), lines lh apart going down. now(): the index of the line
// running (−1 for none) is set in red with a bar beside it; hide(i): true leaves line i out (a step not yet written).
// Lines are plain source (escaped here); a line may carry HTML of its own when given as { html }.
export function codeLabels(lines, at, { lh = 0.42, now = () => -1, hide = () => false, cls = 'code' } = {}) {
  const src = lines.map(l => typeof l === 'string' ? esc(l) || '&nbsp;' : l.html);
  return src.map((h, i) => ({
    cls, html: h,
    at: () => hide(i) ? null : V(at[0], at[1] - i * lh, at[2] ?? 0.05),
    text: () => now() === i ? `<span class="now">${h}</span>` : h,
  }));
}

// a record on the figure (databases, NoSQL stores, data sets): paper cells side by side, widths[i] wide, centred on
// the group's origin. One group per row, so a query can lift, slide, drop or shrink a record whole (move or scale the
// group, never its cells). hot: { i: pal } gives cell i its own pal (a key column, the matched field).
// rowLabels(g, values, cls): one label per cell that rides with the row, hidden while the row is hidden or shrunk below
// half; a value (or cls) may be a function, for a cell that changes.
export function tableRow(parent, widths, { pal = 'paper', hot = {}, name = "पंक्ति", names = [], rh = 0.5, d = 0.14, tone = 'mid', pos = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const W = widths.reduce((a, b) => a + b, 0); let x = -W / 2;
  g.cx = widths.map(w => (x += w) - w / 2); g.W = W;
  g.cells = widths.map((w, i) => part(g, box(w - 0.05, rh - 0.05, d, 0.03), { pal: hot[i] || pal, tone, name: names[i] ? `${name}: ${names[i]}` : name, pos: [g.cx[i], 0, 0] }));
  return g;
}
export function rowLabels(g, values, cls = 'val') {
  const on = () => { for (let p = g; p; p = p.parent) if (!p.visible) return false; return g.scale.y > 0.5; };
  return values.map((v, i) => ({
    cls: typeof cls === 'function' ? 'val' : cls, html: typeof v === 'function' ? '' : String(v),
    at: () => on() ? V(g.position.x + g.cx[i] * g.scale.x, g.position.y, g.position.z + 0.15) : null,
    text: typeof v === 'function' || typeof cls === 'function' ? () => { const t = typeof v === 'function' ? v() : String(v), c = typeof cls === 'function' ? cls(i) : ''; return c ? `<span class="${c}">${t}</span>` : t; } : undefined,
  }));
}
