// Operating systems kit: the shapes every chapter of the book draws with. Hardware stands on the table as paper
// solids (a CPU chip, memory as a strip of cells, a disk), software as small blocks that move (a process, a page, a
// request), and what a program or the kernel says as mono text on board panels (labels, class code: ../code.css).
// Every function builds once; the returned setters move or recolour in place each frame.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
export { V };

export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a fixed label, and a live one (text() each frame; at() returning null hides it)
export const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
export const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
export const frac = x => x - Math.floor(x);

// a small block that update() moves: a process, a page, a request, a byte of data
export function block(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// an upright board facing the camera (+z), centred at c; line(i) is where text line i starts
export function panel(parent, c, w, h, name, pal = 'board') {
  part(parent, box(w, h, 0.08, 0.03), { pal, tone: 'lo', name, pos: c });
  return { line: (i, lh = 0.42, dx = 0) => V(c[0] - w / 2 + 0.3 + dx, c[1] + h / 2 - 0.42 - i * lh, c[2] + 0.08), c: V(...c), w, h };
}
// a lines-of-code listing on a panel: labels for each line, the running one (now()) set in red with a bar
export function listing(lines, at, { lh = 0.42, now = () => -1, hide = () => false } = {}) {
  return lines.map((l, i) => { const h = esc(l) || '&nbsp;';
    return { cls: 'code', html: h, at: () => hide(i) ? null : at.clone().add(V(0, -i * lh, 0)), text: () => now() === i ? `<span class="now">${h}</span>` : h }; });
}
// a CPU: a flat square chip with pins on four sides, standing on the table at pos
export function chip(parent, pos, name = 'CPU', { s = 1, pal = 'dark' } = {}) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  part(g, box(1.6, 0.22, 1.6, 0.04), { pal, tone: 'mid', name, pos: [0, 0.11, 0] });
  part(g, box(1.0, 0.06, 1.0, 0.02), { pal: 'base', tone: 'lo', name, pos: [0, 0.25, 0] });
  for (let k = 0; k < 5; k++) for (const [x, z, w, d] of [[-0.6 + k * 0.3, 0.9, 0.1, 0.2], [-0.6 + k * 0.3, -0.9, 0.1, 0.2], [0.9, -0.6 + k * 0.3, 0.2, 0.1], [-0.9, -0.6 + k * 0.3, 0.2, 0.1]])
    part(g, box(w, 0.05, d, 0.01), { pal: 'ink', tone: 'lo', name, pos: [x, 0.05, z] });
  return g;
}
// a disk: a flat drum (a platter stack) with an arm; spin(a) turns the platter, seek(r) swings the arm in (0) or out (1)
export function disk(parent, pos, name = "Đĩa", { s = 1 } = {}) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  part(g, box(3.2, 0.3, 3.2, 0.06), { pal: 'dark', tone: 'mid', name, pos: [0, 0.15, 0] });
  const pl = part(g, cyl(1.35, 0.08, 64), { pal: 'paper', tone: 'mid', name: "Đĩa từ", pos: [-0.15, 0.36, 0] }); pl.userData.home = null;
  const sect = part(pl, new THREE.CylinderGeometry(1.33, 1.33, 0.1, 24, 1, false, 0, Math.PI / 6), { pal: 'red', tone: 'hi', name: "Cung từ cần đọc" }); sect.userData.home = null; sect.position.y = 0.01;
  part(g, cyl(0.16, 0.14, 24), { pal: 'ink', tone: 'mid', name: "Thoi phân bào", pos: [-0.15, 0.42, 0] });
  const arm = new THREE.Group(); arm.position.set(1.2, 0.48, 1.2); g.add(arm);
  part(arm, cyl(0.14, 0.16, 20), { pal: 'ink', tone: 'mid', name: "Cần dịch chuyển", pos: [0, -0.04, 0] });
  const a = part(arm, box(0.12, 0.05, 1.9, 0.02), { pal: 'ink', tone: 'hi', name: "Cần đọc và đầu đọc", pos: [0, 0, -0.95] }); a.userData.home = null;
  return { g, spin: ang => { pl.rotation.y = ang; }, seek: r => { arm.rotation.y = 0.25 + 0.55 * r; }, sector: v => { sect.visible = v; } };
}
// a strip of n cells along x (memory, a page table, a buffer, disk blocks), cell i centred at at(i). set(i, pal, op)
// recolours a cell; ghost cells (opacity) read as empty
export function strip(parent, { x0, y = 0.2, z = 0, n, w = 0.9, h = 0.4, d = 0.9, gap = 0.08, name = "Tế bào", names, pal = 'paper', tone = 'mid', dir = 'x' }) {
  const step = (dir === 'x' ? w : h) + gap;
  const at = i => dir === 'x' ? V(x0 + i * step, y, z) : V(x0, y + i * step, z);
  const cells = Array.from({ length: n }, (_, i) => { const m = part(parent, box(w, h, d, 0.03), { pal, tone, name: names ? names(i) : name, pos: at(i).toArray() }); m.userData.home = null; return m; });
  const empty = shadeMat('base', { opacity: 0.35 });
  return { cells, at, step, set: (i, p) => { cells[i].material = p ? shadeMat(p) : empty; }, w, h, d };
}
// a bar whose ends are set each frame: a Gantt slice, a fill, a span along x at height y
export function bar(parent, name, pal = 'blue', { h = 0.5, d = 0.6 } = {}) {
  const m = part(parent, new THREE.BoxGeometry(1, 1, 1), { pal, tone: 'mid', name }); m.userData.home = null;
  return { m, set(x0, x1, y, z = 0, p) { const w = Math.max(0.001, x1 - x0); m.visible = x1 - x0 > 0.002; m.scale.set(w, h, d); m.position.set(x0 + w / 2, y, z); if (p) m.material = shadeMat(p); } };
}
// a rod between two points (wires, links, pointers)
const UP = V(0, 1, 0), tmpQ = V();
export function rod(parent, { r = 0.03, pal = 'ink', tone = 'mid', name = "Đường thẳng" } = {}) {
  const m = part(parent, cyl(r, 1, 10), { pal, tone, name }); m.userData.home = null; return m;
}
export function setRod(m, A, B) {
  tmpQ.subVectors(B, A); const len = tmpQ.length(); m.visible = len > 1e-3;
  if (!m.visible) return;
  m.position.copy(A).addScaledVector(tmpQ, 0.5); m.scale.set(1, len, 1); m.quaternion.setFromUnitVectors(UP, tmpQ.normalize());
}
export { part, box, cyl, shadeMat };
