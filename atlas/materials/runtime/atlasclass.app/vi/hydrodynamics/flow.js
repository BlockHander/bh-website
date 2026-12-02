// Hydrodynamics kit: what every chapter of this subject draws water with, over calculus's graph paper (../kit.js).
// Water is a translucent blue region between a bed and a surface; moving water is blue dots carried by the flow;
// velocities are blue arrows, forces and pressures ink, the idea of the page red. A board maps math (x, y) in metres
// (or scaled units) to the world, as in the calculus kit. chart() draws the small SVG plots on the left page.
import * as THREE from 'three';
import { arrow, setArrow, shadeMat, part, liveTube, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

// ---------- the clock: every scene's helpers, as in every chapter's model.js ----------
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

// many small dots (water parcels, droplets), one InstancedMesh: begin(), put(x, y, z) per dot, end()
const M4 = new THREE.Matrix4();
export function swarm(parent, n, { pal = 'blue', r = 0.05 } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 7), shadeMat(pal), n);
  m.userData.noEdge = true; m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  return { mesh: m, begin() { k = 0; }, put(p) { if (k < n) { M4.makeTranslation(p.x, p.y, p.z); m.setMatrixAt(k++, M4); } }, end() { m.count = k; m.instanceMatrix.needsUpdate = true; } };
}

// an arrow drawn at a board's math point (x, y), its vector in math units on the board's scales
export const vec = (parent, pal, s = 1, name = "Vận tốc") => arrow(parent, pal, { r: 0.03 * s, head: 0.16 * s, headR: 0.08 * s, name });
export function setVec(B, a, x, y, dx, dy, opacity = 1, lift = 0.08) {
  setArrow(a, B.P(x, y, lift), V(dx * B.ux, dy * B.uy, 0), opacity);
}
// where an arrow's tip is, for its label
export const tipOf = (a, off = 0.12) => a.visible ? a.localToWorld(V(0, a.userData.arrow.shaft.scale.y + a.userData.arrow.head + off, 0)) : null;

// a small seeded random stream, so dots sit in the same places on every visit
export function rng(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }

// ---------- the left page's charts: an SVG plot with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 160, ylabels, xlabels, logx = false }) {
  const H = h, X = logx ? Math.log10 : x => x;
  const sx = x => P.l + (X(x) - X(x0)) / (X(x1) - X(x0)) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"${s.color ? ` style="stroke:${s.color}"` : ''}/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5" fill="${COLOR.ink}"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// move every chart cursor on the shown pages (main.js onFrame): vals = { key: [x, y] }
export function moveCursors(sheets, vals) {
  for (const el of sheets) el.querySelectorAll('circle[data-cursor]').forEach(c => {
    const k = c.dataset.cursor; if (!vals[k] || !CURSORS[k]) return;
    const [cx, cy] = CURSORS[k](...vals[k]); c.setAttribute('cx', cx); c.setAttribute('cy', cy);
  });
}

// ---------- tubes drawn through math points ----------
// a fixed tube through a list of math points [[x, y], …] on board B (a curve x(y), a nappe, a bank)
export function path(B, parent, pts, { r = 0.03, pal = 'ink', tone = 'hi', name = "Đường thẳng", lift = 0.03, corners = false } = {}) {
  // corners: a polyline, each leg its own straight tube (a smooth curve through few points would sag)
  if (corners) { const g = new THREE.Group(); parent.add(g); pts.slice(1).forEach((q, i) => path(B, g, [pts[i], q], { r, pal, tone, name, lift })); return g; }
  const P = pts.map(([x, y]) => B.P(x, y, lift));
  return part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'centripetal'), Math.max(P.length * 2, 8), r, 12), { pal, tone, name });
}
// a tube whose n + 1 points are rewritten each frame: set(fn) with fn(u) → [x, y] for u in [0, 1]
export function livePath(B, parent, { n = 120, r = 0.03, pal = 'blue', tone = 'hi', name = "Đường thẳng", lift = 0.04 } = {}) {
  const geo = liveTube(n, r, 10), m = part(parent, geo, { pal, tone, name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = fn => { for (let i = 0; i <= n; i++) { const [x, y] = fn(i / n); pts[i].copy(B.P(x, y, lift)); } geo.update(pts); };
  return m;
}
// a dashed straight line between math points, as short tubes
export function dashed(B, parent, [xa, ya], [xb, yb], { n = 16, r = 0.016, pal = 'dark', tone = 'lo', name = "Đường thẳng", lift = 0.03 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 0.55) / n;
    path(B, g, [[xa + (xb - xa) * u0, ya + (yb - ya) * u0], [xa + (xb - xa) * u1, ya + (yb - ya) * u1]], { r, pal, tone, name, lift });
  }
  return g;
}
