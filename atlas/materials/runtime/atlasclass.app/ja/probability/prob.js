// Probability kit: what every chapter of probability draws with, over calculus's graph paper (./kit.js). Labels (a
// mark, a live one, a small one), a board with its axis names set clear of its numbers, a PMF board for a discrete
// variable (value v centered at B.vx(v)), balls, flat dashed lines, a ± bracket and a balance wedge. Numbers come from
// statistics' dist.js (./dist.js at runtime); this file only draws.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from './kit.js';
import { part, shadeMat, TONE } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const small = (html, at) => mark(`<span style="font-size:12px">${html}</span>`, at);
export const grey = html => `<span style="font-size:14px;color:${COLOR.mid}">${html}</span>`;
export const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

const geoCache = new Map();
const sphere = r => geoCache.get(r) ?? geoCache.set(r, new THREE.SphereGeometry(r, 18, 12)).get(r);
// a ball that update() moves itself (so the explode springs leave it alone)
export const ball = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, sphere(r), { pal, tone, name }); m.userData.home = null; return m; };
export const unitBox = new THREE.BoxGeometry(1, 1, 1);
export const block = (parent, pal, name) => { const m = part(parent, unitBox, { pal, tone: 'mid', name }); m.userData.home = null; return m; };

// a thin dashed line between two world points
export function dashed(parent, a, b, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.computeLineDistances(); parent.add(l);
  l.set = (p, q) => { geo.setFromPoints([p, q]); l.computeLineDistances(); };
  return l;
}
// a bracket from a to b (world points) with end ticks: μ ± σ, a span
export function bracket(parent, pal, name) {
  const g = new THREE.Group(); parent.add(g);
  const r = [rod(g, { r: 0.03, pal, name }), rod(g, { r: 0.03, pal, name }), rod(g, { r: 0.03, pal, name })];
  g.set = (a, b, h = 0.18) => { setRod(r[0], a, b); setRod(r[1], a.clone().add(V(0, -h, 0)), a.clone().add(V(0, h, 0))); setRod(r[2], b.clone().add(V(0, -h, 0)), b.clone().add(V(0, h, 0))); };
  return g;
}
// a wedge under the axis: the balance point (the mean)
const wedgeGeo = new THREE.ConeGeometry(0.28, 0.48, 3);
export const wedge = (parent, pal, name) => { const m = part(parent, wedgeGeo, { pal, tone: 'mid', name }); m.userData.home = null; return m; };

// a board's numbers, with its axis names set clear of them: x below the middle, y above the top-left corner
export function named(labels, B, { xName = '', yName = '', ...o } = {}) {
  labels.push(...B.tickLabels({ ...o, xName: '', yName: '' }).filter(L => L.cls !== 'axis'));
  if (xName) labels.push(mark(xName.includes('<') ? xName : `<i>${xName}</i>`, () => B.P((B.x0 + B.x1) / 2, B.y0).add(V(0, -0.64, 0))));
  if (yName) labels.push(mark(grey(yName), () => B.P(B.x0, B.y1).add(V(-0.3, 0.55, 0)), 'board'));
}
// a PMF board: discrete values xs, value v centered at B.vx(v) = v − xs[0] + 0.5; each value labelled under the axis
// (every `every`-th one)
export function pmfBoard(parent, labels, { at, xs, ymax, unit, grid, tick, xName, yName = 'probability', every = 1, fmt = v => `${v}` }) {
  const B = graphBoard(parent, { at, x: [0, xs.length], y: [0, ymax], unit, grid: [0, grid], ticks: [1, tick] });
  B.vx = v => v - xs[0] + 0.5;
  named(labels, B, { xTicks: false, xName, yName });
  labels.push(...xs.filter((_, i) => i % every === 0).map(v => small(fmt(v), () => B.P(B.vx(v), 0).add(V(0, -0.28, 0)))));
  return B;
}
// many small balls drawn as one InstancedMesh (biology's swarm): begin(), put(position, scale) for each shown, end()
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S3 = V();
export function swarm(parent, n, r, pal, name, tone = 'mid') {
  const m = new THREE.InstancedMesh(sphere(r), shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (p, s = 1) => { if (k >= n || s < 1e-3) return; S3.set(s, s, s); M4.compose(p, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
