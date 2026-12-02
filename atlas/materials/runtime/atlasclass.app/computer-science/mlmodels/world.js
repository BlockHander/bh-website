// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Data are dots on graph paper (kit.js graphBoard) or rows of cells (cs.js); networks are spheres and rods; a tree is
// cards; a corridor and a population are rows of boxes.
// Color code: red is what the page is about (the changed value, the principal axis, the residuals, the nearest
// neighbor, the positive class, the ball on the loss curve, the kernel, Q(s, right), the 1 bits); blue the second
// quantity (the other class, the deviations from the mean, the pooled map, the fitness). Every loop closes on its
// scene's run (model.js RUN).
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, putAt, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { tableRow, rowLabels } from '../cs.js';
import * as M from './model.js';

export const ST = { title: 0, clean: 30, scale: 60, pca: 90, reg: 120, knn: 150, tree: 180, kmeans: 210, conf: 240, perc: 270, net: 300, gd: 330, cnn: 360, rl: 390, ga: 420 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), sgn = v => (v < 0 ? '−' : '') + Math.abs(v);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x, y, z, w, h, d = 0.2) => { m.position.set(x, y, z); m.scale.set(w, h, d); };
const card = (g, name, x, y, w, h, pal = 'paper', d = 0.16) => { const m = part(g, box(w, h, d, 0.05), { pal, tone: 'mid', name, pos: [x, y, 0] }); m.userData.home = null; return m; };
const ball = (g, pal, name, r = 0.12) => { const m = dot(g, { r, pal, name }); m.userData.home = null; return m; };

// the 2–2–1 network, for the opener (no numbers) and the forward-pass page (with them)
function network(root, asm, X, keys, nums, at) {
  const N = M.NET, xs = [X - 4, X, X + 4], P = [[[xs[0], 1.3], [xs[0], -1.3]], [[xs[1], 1.3], [xs[1], -1.3]], [[xs[2], 0]]];
  const ng = asm(keys[0], root, { title: 'The neurons', sub: '2 inputs, 2 hidden (ReLU), 1 output (sigmoid)' });
  const lg = asm(keys[1], root, { title: 'The connections', sub: 'each carries a value times its weight' });
  const node = (l, j, pal, name) => { const m = ball(ng, pal, name, 0.42); m.position.set(...P[l][j], 0); return m; };
  ['Input x1', 'Input x2'].forEach((n, j) => node(0, j, 'paper', n));
  const hid = [0, 1].map(j => [node(1, j, 'paper', `Hidden neuron ${j + 1}`), node(1, j, 'red', `Hidden neuron ${j + 1}, firing`)]);
  const out = [node(2, 0, 'paper', 'Output neuron'), node(2, 0, 'red', 'Output neuron, firing')];
  const E1 = [], E2 = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const r = rod(lg, { r: 0.03, pal: 'ink', name: `Weight ${f1(N.W1[j][i])}` }); setRod(r, V(...P[0][i], 0), V(...P[1][j], 0)); E1.push([i, j]); }
  for (let j = 0; j < 2; j++) { const r = rod(lg, { r: 0.03, pal: 'ink', name: `Weight ${f1(N.W2[j])}` }); setRod(r, V(...P[1][j], 0), V(...P[2][0], 0)); E2.push(j); }
  const p1 = E1.map(() => ball(lg, 'red', 'Signal', 0.13)), p2 = E2.map(() => ball(lg, 'red', 'Signal', 0.13));
  let a = at(0);
  const labels = [];
  if (nums) labels.push(
    ...[0, 1].map(i => mark(`x${i + 1} = ${N.x[i]}`, () => V(P[0][i][0], P[0][i][1] + (i ? -0.8 : 0.8), 0.3), 'val')),
    ...E1.map(([i, j]) => mark(sgn(N.W1[j][i]), () => V(lerp(P[0][i][0], P[1][j][0], 0.28), lerp(P[0][i][1], P[1][j][1], 0.28) + 0.25, 0.3), 'mark')),
    ...E2.map(j => mark(sgn(N.W2[j]), () => V(lerp(P[1][j][0], P[2][0][0], 0.45), lerp(P[1][j][1], P[2][0][1], 0.45) + 0.3, 0.3), 'mark')),
    ...[0, 1].map(j => live(() => a.t > 1.05 ? V(P[1][j][0], P[1][j][1] + (j ? -0.85 : 0.85), 0.3) : null, () => `z = ${sgn(N.z1[j])} → ReLU ${N.h[j]}`, N.h[j] > 0 ? 'vec red' : 'mark')),
    live(() => a.t > 2.9 ? V(P[2][0][0], -0.85, 0.3) : null, () => `z = ${N.z2} → σ ${f2(N.y)}`, 'vec red'));
  const upd = s => {
    a = at(s); const t = a.t, on = a.fade < 0.5;
    E1.forEach(([i, j], k) => { const w = t; p1[k].visible = on && w > 0.02 && w < 0.98; p1[k].position.set(lerp(P[0][i][0], P[1][j][0], w), lerp(P[0][i][1], P[1][j][1], w), 0.1); });
    hid.forEach(([pp, rr], j) => { const f = on && t > 1.1 && M.NET.h[j] > 0; rr.visible = f; pp.visible = !f; });
    E2.forEach((j, k) => { const w = t - 2; p2[k].visible = on && w > 0.02 && w < 0.98 && M.NET.h[j] > 0; p2[k].position.set(lerp(P[1][j][0], P[2][0][0], w), lerp(P[1][j][1], P[2][0][1], w), 0.1); });
    const f = on && t > 2.95; out[1].visible = f; out[0].visible = !f;
  };
  return { labels, upd };
}

// the two points where the line n·p + b = 0 crosses the box [x0, x1] × [y0, y1] (null if it misses or n = 0)
function clipLine(n, b, x0, x1, y0, y1) {
  const nn = n[0] * n[0] + n[1] * n[1]; if (nn < 1e-12) return null;
  const p0 = [-b * n[0] / nn, -b * n[1] / nn], d = [-n[1], n[0]]; let lo = -1e9, hi = 1e9;
  for (const [k, a0, a1] of [[0, x0, x1], [1, y0, y1]]) {
    if (Math.abs(d[k]) < 1e-12) { if (p0[k] < a0 || p0[k] > a1) return null; continue; }
    const ta = (a0 - p0[k]) / d[k], tb = (a1 - p0[k]) / d[k]; lo = Math.max(lo, Math.min(ta, tb)); hi = Math.min(hi, Math.max(ta, tb)); }
  return hi > lo ? [[p0[0] + lo * d[0], p0[1] + lo * d[1]], [p0[0] + hi * d[0], p0[1] + hi * d[1]]] : null;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a small network passing a signal forward ----------
  {
    const nw = network(root, asm, ST.title, ['tnodes', 'tlinks'], false, s => M.titleAt(M.U(s, 'title')));
    labels.push(mark('inputs', () => V(ST.title - 4, -2.3, 0.2), 'tick'), mark('hidden layer', () => V(ST.title, -2.3, 0.2), 'tick'), mark('output', () => V(ST.title + 4, -1.0, 0.2), 'tick'));
    ups.push(nw.upd);
  }

  // ---------- data cleaning: six raw rows, four rules ----------
  {
    const X = ST.clean, C = M.CLEAN, w = [1.3, 1.0, 1.4], rh = 0.62, tx = X - 2.0, ty = 2.0;
    const rg = asm('craw', root, { title: 'The records', sub: `${M.RAW.length} raw rows from a class survey` });
    const rows = M.RAW.map((r, i) => tableRow(rg, w, { name: `Record ${i + 1}`, names: ['name', 'age', 'height (cm)'], rh: 0.56 }));
    const qg = asm('crules', root, { title: 'The cleaning rules', sub: 'applied in order' });
    const rules = ['1  remove duplicates', '2  fix units', '3  drop impossible', '4  fill missing'], when = { duplicate: 1, unit: 2, outlier: 3, missing: 4 };
    rules.forEach((n, j) => card(qg, `Rule ${n}`, X + 3.6, ty - 0.2 - j * 0.9, 3.0, 0.7, 'base', 0.14));
    const fr = block(qg, 'red', 'Rule being applied', { opacity: 0.22 });
    let a = M.cleanAt(0);
    const p = j => cl(a.k - (j - 1)) * (1 - a.fade);
    const gone = i => (C.fate[i] === 'duplicate' || C.fate[i] === 'outlier') ? p(when[C.fate[i]]) : 0;
    const val = (i, j) => { const r = M.RAW[i], c = C.rows[i];
      if (j === 0) return r.name;
      if (j === 1) return C.fate[i] === 'missing' && p(4) > 0.5 ? String(c.age) : r.age == null ? '—' : String(r.age);
      return C.fate[i] === 'unit' && p(2) > 0.5 ? String(c.h) : String(r.h); };
    const hot = (i, j) => (j === 1 && C.fate[i] === 'missing' && p(4) > 0.5) || (j === 2 && C.fate[i] === 'unit' && p(2) > 0.5) ? 'r' : '';
    labels.push(...['name', 'age', 'height (cm)'].map((h, j) => mark(h, () => V(tx - 1.85 + w.slice(0, j).reduce((s, v) => s + v, 0) + w[j] / 2, ty + 0.5, 0.2), 'val hd')),
      ...rows.flatMap((r, i) => rowLabels(r, [0, 1, 2].map(j => () => val(i, j)), j => hot(i, j))),
      ...rules.map((n, j) => live(() => V(X + 3.6, ty - 0.2 - j * 0.9, 0.2), () => n, a.k > j && a.k < j + 1.02 && a.fade < 0.5 ? 'vec red' : 'mark')),
      ...M.RAW.map((_, i) => live(() => gone(i) > 0.2 && gone(i) < 0.95 ? V(tx + 2.5, ty - i * rh, 0.3) : null, () => C.fate[i] === 'duplicate' ? 'duplicate' : 'age 160?', 'vec red')));
    ups.push(s => {
      a = M.cleanAt(M.U(s, 'clean'));
      let up = 0;
      rows.forEach((r, i) => { const g = gone(i); r.position.set(tx, ty - (i - up) * rh, 0); r.scale.set(1, Math.max(1 - g, 1e-3), 1); r.visible = g < 0.98; up += g; });
      const j = Math.min(3, Math.floor(a.k)); fr.visible = a.k > 0.02 && a.k < 4 && a.fade < 0.5; place(fr, X + 3.6, ty - 0.2 - j * 0.9, -0.12, 3.3, 0.9, 0.05);
    });
  }

  // ---------- scaling: the four heights on three number lines ----------
  {
    const X = ST.scale, S = M.SCL, L = [
      { y: 1.9, lo: 150, hi: 190, ticks: [150, 160, 170, 180, 190], v: S.h, key: 'sraw', t: 'Raw heights', sub: 'centimeters' },
      { y: 0, lo: -0.2, hi: 1.2, ticks: [0, 0.5, 1], v: S.mm, key: 'smm', t: 'Min–max normalized', sub: '(x − min) ÷ (max − min), from 0 to 1' },
      { y: -1.9, lo: -2, hi: 2, ticks: [-2, -1, 0, 1, 2], v: S.z, key: 'sz', t: 'Standardized (z-scores)', sub: '(x − mean) ÷ standard deviation' }];
    const xOf = (l, v) => X - 4.5 + 9 * (v - l.lo) / (l.hi - l.lo);
    let a = M.sclAt(0);
    const gs = L.map((l, li) => { const g = asm(l.key, root, { title: l.t, sub: l.sub });
      setRod(rod(g, { r: 0.025, pal: 'ink', name: `${l.t}: axis` }), V(X - 4.6, l.y, 0), V(X + 4.6, l.y, 0));
      l.ticks.forEach(t => setRod(rod(g, { r: 0.02, pal: 'ink', name: `${l.t}: tick` }), V(xOf(l, t), l.y - 0.12, 0), V(xOf(l, t), l.y + 0.12, 0)));
      const ds = l.v.map((v, i) => { const m = ball(g, li ? 'blue' : 'paper', `${M.CLEAN.out[i].name}: ${li === 1 ? f3(v) : li === 2 ? f2(v) : v}`, 0.14); m.position.set(xOf(l, v), l.y, 0.05); return m; });
      return { g, ds }; });
    const mv = S.h.map((_, i) => ball(root, 'red', `${M.CLEAN.out[i].name}, moving`, 0.16));
    const at = (i, t) => { const k = Math.min(1, Math.floor(t)), f = M.smooth(t - k), A = L[k], B = L[k + 1]; return V(lerp(xOf(A, A.v[i]), xOf(B, B.v[i]), f), lerp(A.y, B.y, f), 0.12); };
    labels.push(...L.flatMap(l => l.ticks.map(t => mark(String(t).replace('-', '−'), () => V(xOf(l, t) + 0.1, l.y - 0.35, 0.1), 'tick'))),
      ...L.map(l => mark(l.t.split(' (')[0], () => V(X - 4.6, l.y + 0.55, 0.1), 'board')),
      ...S.h.map((_, i) => live(() => a.back < 0.5 ? at(i, Math.min(1.999, a.t)).add(V(0, 0.4, 0.1)) : null, () => M.CLEAN.out[i].name, 'val')),
      ...S.h.map((_, i) => live(() => a.t > 0.98 && a.back < 0.5 ? V(xOf(L[1], S.mm[i]), -0.42, 0.1) : null, () => f2(S.mm[i]), 'mark')),
      ...S.h.map((_, i) => live(() => a.t > 1.98 && a.back < 0.5 ? V(xOf(L[2], S.z[i]), -2.32, 0.1) : null, () => f2(S.z[i]).replace('-', '−'), 'mark')));
    ups.push(s => {
      a = M.sclAt(M.U(s, 'scale'));
      gs[1].ds.forEach(d => d.visible = a.t > 0.98 && a.back < 0.5); gs[2].ds.forEach(d => d.visible = a.t > 1.98 && a.back < 0.5);
      mv.forEach((m, i) => { m.visible = a.back < 0.5; m.position.copy(at(i, Math.min(1.999, a.t))); });
    });
  }

  // ---------- PCA: eight points onto one axis ----------
  {
    const X = ST.pca, P = M.PCA, B = graphBoard(root, { at: [X - 3.4, -3.3, 0], x: [0, 9], y: [0, 9], unit: 0.72, grid: [1, 1], ticks: [2, 2] });
    const pg = asm('ppts', root, { title: 'The data', sub: '8 points, 2 correlated features' });
    P.pts.forEach((p, i) => putAt(B, ball(pg, 'blue', `Point ${i + 1}: (${p.join(', ')})`), p[0], p[1], 0.12));
    const ag = asm('paxis', root, { title: 'The first principal component', sub: 'the direction of greatest variance' });
    const ax = rod(ag, { r: 0.04, pal: 'red', name: 'Principal axis' });
    const qg = asm('pproj', root, { title: 'The projections', sub: 'each point replaced by one number along the axis' });
    const pr = P.pts.map((_, i) => ball(qg, 'red', `Point ${i + 1} projected: ${f2(P.score[i])}`, 0.11));
    const dr = P.pts.map(() => rod(qg, { r: 0.018, pal: 'ink', name: 'Distance lost' }));
    let a = M.pcaAt(0);
    labels.push(...B.tickLabels({ xName: 'feature 1', yName: 'feature 2' }),
      live(() => a.line > 0.9 ? B.P(5.6, 2.2, 0.2) : null, () => `PC1 keeps ${Math.round(P.kept * 100)}% of the variance`, 'vec red'));
    ups.push(s => {
      a = M.pcaAt(M.U(s, 'pca'));
      const th = P.ang * a.line, d = [Math.cos(th), Math.sin(th)], T = 5.6;
      setRod(ax, B.P(P.mx - T * d[0], P.my - T * d[1], 0.08), B.P(P.mx + T * d[0], P.my + T * d[1], 0.08)); ax.visible = ax.visible && a.line > 0.01;
      P.pts.forEach((p, i) => { const q = P.proj[i], f = a.drop; pr[i].position.copy(B.P(lerp(p[0], q[0], f), lerp(p[1], q[1], f), 0.16)); pr[i].visible = f > 0.02;
        setRod(dr[i], B.P(p[0], p[1], 0.1), B.P(q[0], q[1], 0.1)); dr[i].visible = dr[i].visible && f > 0.5; });
    });
  }

  // ---------- linear regression and r² ----------
  {
    const X = ST.reg, R = M.REG, uy = 0.16, B = graphBoard(root, { at: [X - 3.9, -2.9 - 45 * uy, 0], x: [0, 7], y: [45, 80], unit: [1.1, uy], grid: [1, 5], ticks: [1, 5] });
    const pg = asm('rpts', root, { title: 'The data', sub: `${R.x.length} students: hours practiced and test score` });
    R.x.forEach((x, i) => putAt(B, ball(pg, 'blue', `${x} h, score ${R.y[i]}`), x, R.y[i], 0.12));
    const lg = asm('rline', root, { title: 'The least-squares line', sub: `score = ${f2(R.a)} + ${f3(R.b)} × hours` });
    setRod(rod(lg, { r: 0.035, pal: 'ink', name: 'Regression line' }), B.P(0.3, R.a + R.b * 0.3, 0.08), B.P(6.8, R.a + R.b * 6.8, 0.08));
    const eg = asm('rres', root, { title: 'The residuals', sub: 'actual − predicted, squared and summed' });
    const rs = R.x.map(() => rod(eg, { r: 0.03, pal: 'red', name: 'Residual' }));
    const ml = rod(eg, { r: 0.022, pal: 'blue', name: `Mean score ${f2(R.my)}` }), ms = R.x.map(() => rod(eg, { r: 0.022, pal: 'blue', name: 'Deviation from the mean' }));
    let a = M.regAt(0);
    labels.push(...B.tickLabels({ xName: 'hours', yName: 'score' }),
      live(() => a.res > 0.5 ? B.P(0.4, 78, 0.2) : null, () => `SS<sub>res</sub> = ${f2(R.ssr)}`, 'vec red'),
      live(() => a.mean > 0.5 ? B.P(0.4, 75, 0.2) : null, () => `SS<sub>tot</sub> = ${f2(R.sst)}`, 'vec blue'),
      live(() => a.mean > 0.5 ? B.P(4.3, 50, 0.2) : null, () => `r² = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = ${f3(R.r2)}`, 'mark'));
    ups.push(s => {
      a = M.regAt(M.U(s, 'reg'));
      R.x.forEach((x, i) => { setRod(rs[i], B.P(x, R.fit[i], 0.1), B.P(x, R.fit[i] + R.res[i] * a.res, 0.1)); rs[i].visible = rs[i].visible && a.res > 0.02;
        setRod(ms[i], B.P(x + 0.12, R.my, 0.06), B.P(x + 0.12, lerp(R.my, R.y[i], a.mean), 0.06)); ms[i].visible = ms[i].visible && a.mean > 0.02; });
      setRod(ml, B.P(0.3, R.my, 0.05), B.P(6.8, R.my, 0.05)); ml.visible = ml.visible && a.mean > 0.02;
    });
  }

  // ---------- k-NN before and after scaling ----------
  {
    const X = ST.knn, K = M.KN, B = graphBoard(root, { at: [X - 2.6, -2.7, 0], x: [0, 1], y: [0, 1], unit: 5.2, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    const kg = asm('kpts', root, { title: 'The training examples', sub: 'red: bought; blue: did not' });
    const ds = K.train.map((t, i) => ball(kg, t[2] ? 'red' : 'blue', `${K.names[i]}: age ${t[0]}, income $${t[1].toLocaleString('en-US')}`, 0.15));
    const qg = asm('kq', root, { title: 'The new customer', sub: `age ${K.q[0]}, income $${K.q[1].toLocaleString('en-US')}` });
    const q = ball(qg, 'ink', 'New customer', 0.17);
    const ng = asm('knear', root, { title: 'The nearest neighbor', sub: 'the one with the smallest distance' });
    const nr = rod(ng, { r: 0.04, pal: 'red', name: 'Distance to the nearest' });
    let a = M.knnAt(0);
    const xOf = x => 0.5 + (x - 0.5) * a.sx;
    labels.push(...B.tickLabels({ xName: 'age', yName: 'income' }),
      ...K.train.map((_, i) => live(() => B.P(xOf(K.sc[i][0]) + 0.05, K.sc[i][1] + 0.06, 0.25), () => K.names[i], 'val')),
      mark('?', () => B.P(xOf(K.qs[0]) + 0.05, K.qs[1] + 0.07, 0.3), 'qmark'),
      live(() => B.P(0.02, 1.12, 0.2), () => a.s > 0.5 ? `scaled: nearest ${K.names[K.nSc]} (${f3(K.scd[K.nSc])}) → ${K.lab[K.train[K.nSc][2]]}` : `unscaled: nearest ${K.names[K.nRaw]} ($${Math.round(K.raw[K.nRaw]).toLocaleString('en-US')} away) → ${K.lab[K.train[K.nRaw][2]]}`, a.s > 0.5 ? 'vec red' : 'vec blue'));
    ups.push(s => {
      a = M.knnAt(M.U(s, 'knn'));
      ds.forEach((d, i) => putAt(B, d, xOf(K.sc[i][0]), K.sc[i][1], 0.15)); putAt(B, q, xOf(K.qs[0]), K.qs[1], 0.17);
      const n = K.sc[a.near]; setRod(nr, B.P(xOf(K.qs[0]), K.qs[1], 0.12), B.P(xOf(n[0]), n[1], 0.12)); nr.visible = nr.visible && a.ring > 0.3;
    });
  }

  // ---------- decision tree: the first split by Gini ----------
  {
    const X = ST.tree, T = M.TREE, sp = T.splits[T.best], cx = [X - 2.9, X + 2.9], cy = -0.4, ry = 2.3;
    const rg = asm('troot', root, { title: 'The root question', sub: `${T.feats[T.best]}? chosen by the lowest weighted Gini` });
    card(rg, 'Root node', X, ry, 3.4, 0.9, 'base', 0.2);
    const lg = asm('tleaves', root, { title: 'The leaves', sub: 'each predicts its majority class' });
    cx.forEach((x, k) => { card(lg, k ? 'Leaf: no' : 'Leaf: yes', x, cy, 3.0, 0.8, 'paper', 0.2); setRod(rod(lg, { r: 0.03, pal: 'ink', name: 'Branch' }), V(X, ry - 0.45, 0), V(x, cy + 0.4, 0)); });
    const dg = asm('trows', root, { title: 'The training rows', sub: `${T.rows.length} students: red passed, blue failed` });
    const tk = T.rows.map((r, i) => block(dg, r[2] ? 'red' : 'blue', `Student ${i + 1}: ${r[0] ? 'studied' : 'did not study'}, ${r[1] ? 'slept' : 'did not sleep'}, ${r[2] ? 'passed' : 'failed'}`));
    const side = T.rows.map(r => r[T.best] ? 0 : 1), slot = T.rows.map((_, i) => side.slice(0, i).filter(s => s === side[i]).length);
    const home = i => V(X - 3.15 + i * 0.7, 3.9, 0), bin = i => V(cx[side[i]] - 0.95 + (slot[i] % 3) * 0.95, cy - 1.0 - Math.floor(slot[i] / 3) * 0.6, 0);
    let a = M.treeAt(0);
    labels.push(mark(`${T.feats[T.best]}?`, () => V(X, ry + 0.12, 0.25), 'vec'), mark(`Gini ${f2(T.root)}`, () => V(X, ry - 0.22, 0.25), 'tick'),
      mark(`yes · Gini ${f3(sp.gy)}`, () => V(lerp(X, cx[0], 0.5) - 0.9, lerp(ry, cy, 0.5) + 0.1, 0.25), 'tick'),
      mark(`no · Gini ${f3(sp.gn)}`, () => V(lerp(X, cx[1], 0.5) + 0.95, lerp(ry, cy, 0.5) + 0.1, 0.25), 'mark'),
      mark(`${sp.y.filter(r => r[2]).length} pass, ${sp.y.filter(r => !r[2]).length} fail`, () => V(cx[0], cy + 0.14, 0.25), 'tick'),
      mark(`${sp.n.filter(r => r[2]).length} pass, ${sp.n.filter(r => !r[2]).length} fail`, () => V(cx[1], cy + 0.14, 0.25), 'tick'),
      mark(`→ ${T.leafY ? 'pass' : 'fail'}`, () => V(cx[0], cy - 0.2, 0.25), 'vec red'), mark(`→ ${T.leafN ? 'pass' : 'fail'}`, () => V(cx[1], cy - 0.2, 0.25), 'vec blue'),
      live(() => a.k > T.rows.length - 0.05 && a.fade < 0.5 ? V(X, -3.1, 0.2) : null, () => `weighted Gini ${f3(sp.w)} (other question: ${f3(T.splits[1 - T.best].w)})`, 'mark'));
    ups.push(s => {
      a = M.treeAt(M.U(s, 'tree'));
      tk.forEach((m, i) => { const t = cl(a.k - i) * (1 - a.fade), p = t < 0.5 ? home(i).lerp(V(X, ry, 0.3), M.smooth(t * 2)) : V(X, ry, 0.3).lerp(bin(i), M.smooth(t * 2 - 1));
        place(m, p.x, p.y, p.z + 0.2, 0.42, 0.42, 0.3); });
    });
  }

  // ---------- k-means: assign, move, repeat ----------
  {
    const X = ST.kmeans, K = M.KM, B = graphBoard(root, { at: [X - 3.3, -3.0, 0], x: [0, 8], y: [0, 7.5], unit: 0.78, grid: [1, 1], ticks: [2, 2] });
    const pg = asm('kmpts', root, { title: 'The points', sub: `${K.pts.length} unlabeled points; color = nearest centroid` });
    const pd = K.pts.map((p, i) => [0, 1].map(c => { const m = ball(pg, c ? 'blue' : 'red', `Point ${i + 1}: (${p.join(', ')})`, 0.13); putAt(B, m, p[0], p[1], 0.12); return m; }));
    const cg = asm('kmcent', root, { title: 'The centroids', sub: 'each moves to the mean of its points' });
    const cs = [0, 1].map(c => block(cg, c ? 'blue' : 'red', `Centroid ${c + 1}`));
    let a = M.kmAt(0);
    const cAt = c => { const A = K.it[a.k].c[c], Bc = K.it[Math.min(K.n - 1, a.k + 1)].c[c], f = M.smooth(a.w / 0.6); return [lerp(A[0], Bc[0], f), lerp(A[1], Bc[1], f)]; };
    const asg = () => (a.w > 0.75 ? K.it[Math.min(K.n - 1, a.k + 1)] : K.it[a.k]).asg;
    labels.push(...B.tickLabels({ xName: 'x', yName: 'y' }),
      ...[0, 1].map(c => live(() => a.fade < 0.5 ? B.P(...cAt(c), 0.4).add(V(0.2, c ? 0.75 : -0.7, 0)) : null, () => `(${cAt(c).map(f2).join(', ')})`, c ? 'vec blue' : 'vec red')));
    ups.push(s => {
      a = M.kmAt(M.U(s, 'kmeans')); const g = asg();
      pd.forEach(([r, b], i) => { r.visible = g[i] === 0; b.visible = g[i] === 1; });
      cs.forEach((m, c) => { const p = B.P(...cAt(c), 0.25); place(m, p.x, p.y, p.z, 0.36, 0.36, 0.36); m.rotation.z = Math.PI / 4; });
    });
  }

  // ---------- evaluation: a confusion matrix of 100 people ----------
  {
    const X = ST.conf, C = M.CM, cw = 3.0, ch = 2.9, pos = { tp: [X - 1.55, 1.25], fn: [X + 1.55, 1.25], fp: [X - 1.55, -1.75], tn: [X + 1.55, -1.75] };
    const cg = asm('cmcells', root, { title: 'The confusion matrix', sub: 'actual class by predicted class' });
    Object.entries(pos).forEach(([k, [x, y]]) => card(cg, { tp: 'True positives', fn: 'False negatives', fp: 'False positives', tn: 'True negatives' }[k], x, y, cw, ch, k === 'tp' || k === 'tn' ? 'base' : 'paper', 0.1));
    const pg = asm('cmpeople', root, { title: 'The people tested', sub: `${C.n}: red have the condition, blue do not` });
    const ppl = Array.from({ length: C.n }, (_, i) => block(pg, i < C.pos ? 'red' : 'blue', i < C.pos ? 'Has the condition' : 'Does not'));
    const cell = Array.from({ length: C.n }, (_, i) => C.cell(i)), idx = cell.map((c, i) => cell.slice(0, i).filter(x => x === c).length);
    const start = i => V(X - 1.35 + (i % 10) * 0.3, 1.6 - Math.floor(i / 10) * 0.3, 0.3), end = i => { const [x, y] = pos[cell[i]]; return V(x - 1.2 + (idx[i] % 9) * 0.3, y + 1.2 - Math.floor(idx[i] / 9) * 0.3, 0.2); };
    let a = M.cmAt(0);
    labels.push(mark('predicted +', () => V(pos.tp[0], 3.0, 0.2), 'tick'), mark('predicted −', () => V(pos.fn[0], 3.0, 0.2), 'tick'),
      mark('actual +', () => V(X - 3.6, pos.tp[1], 0.2), 'tick'), mark('actual −', () => V(X - 3.6, pos.fp[1], 0.2), 'tick'),
      ...Object.keys(pos).map(k => live(() => a.sort > 0.9 ? V(pos[k][0] + 0.85, pos[k][1] - 1.15, 0.3) : null, () => `${k.toUpperCase()} ${C[k]}`, k[1] === 'p' && k[0] === 't' ? 'vec red' : 'val')));
    ups.push(s => { a = M.cmAt(M.U(s, 'conf')); ppl.forEach((m, i) => { const p = start(i).lerp(end(i), M.smooth(a.sort * 1.15 - (i / C.n) * 0.15)); place(m, p.x, p.y, p.z, 0.22, 0.22, 0.22); }); });
  }

  // ---------- perceptron: learning AND ----------
  {
    const X = ST.perc, P = M.PER, B = graphBoard(root, { at: [X - 2.0, -1.6, 0], x: [-0.5, 1.5], y: [-0.5, 1.5], unit: 2.5, grid: [0.5, 0.5], ticks: [1, 1] });
    const dg = asm('ppoints', root, { title: 'The training data', sub: 'AND: output 1 only for (1, 1)' });
    P.data.forEach(([x, y, t], i) => putAt(B, ball(dg, t ? 'red' : 'blue', `(${x}, ${y}) → ${t}`, 0.17), x, y, 0.15));
    const ring = part(dg, new THREE.TorusGeometry(0.3, 0.04, 8, 32), { pal: 'ink', tone: 'hi', name: 'Example that caused this update' }); ring.userData.home = null;
    const lg = asm('pline', root, { title: 'The decision boundary', sub: 'w1·x1 + w2·x2 + b = 0' });
    const ln = rod(lg, { r: 0.04, pal: 'red', name: 'Decision boundary' });
    let a = M.percAt(0);
    const cur = () => { const A = P.hist[Math.max(0, a.k - 1)], Bh = P.hist[a.k], f = a.k === 0 ? 1 : M.smooth(cl(a.w * 3)); return { w: [lerp(A.w[0], Bh.w[0], f), lerp(A.w[1], Bh.w[1], f)], b: lerp(A.b, Bh.b, f) }; };
    labels.push(...B.tickLabels({ xName: 'x<sub>1</sub>', yName: 'x<sub>2</sub>' }),
      live(() => B.P(0.5, 1.85, 0.2), () => { const h = P.hist[a.k]; return `update ${a.k} of ${P.updates}: w = (${f1(h.w[0])}, ${f1(h.w[1])}), b = ${sgn(+f1(h.b))}`; }, 'vec red'));
    ups.push(s => {
      a = M.percAt(M.U(s, 'perc')); const c = cur(), seg = clipLine(c.w, c.b, -0.5, 1.5, -0.5, 1.5);
      ln.visible = !!seg; if (seg) setRod(ln, B.P(...seg[0], 0.1), B.P(...seg[1], 0.1));
      const h = P.hist[a.k]; ring.visible = a.k > 0; if (a.k > 0) ring.position.copy(B.P(P.data[h.i][0], P.data[h.i][1], 0.15));
    });
  }

  // ---------- the forward pass, with numbers ----------
  {
    const nw = network(root, asm, ST.net, ['nnodes', 'nlinks'], true, s => M.netAt(M.U(s, 'net')));
    labels.push(...nw.labels); ups.push(nw.upd);
  }

  // ---------- gradient descent ----------
  {
    const X = ST.gd, G = M.GD, B = graphBoard(root, { at: [X - 3.0 + 1.5 * 0.78, -2.8, 0], x: [-1.5, 7], y: [0, 20], unit: [0.78, 0.28], grid: [1, 2], ticks: [1, 4] });
    const cg = asm('gcurve', root, { title: 'The loss', sub: 'L(w) = (w − 3)² + 1, lowest at w = 3' });
    curve(B, cg, G.L, -1.2, 7, { pal: 'ink', name: 'Loss curve' });
    const bg = asm('gball', root, { title: 'The weight', sub: `each step: w ← w − ${G.lr} × slope` });
    const bl = ball(bg, 'red', 'Current weight', 0.18), tr = G.ws.map((w, i) => { const m = ball(bg, 'blue', `Step ${i}: w = ${w}`, 0.09); putAt(B, m, w, G.L(w), 0.1); return m; });
    const tn = rod(bg, { r: 0.03, pal: 'red', name: 'Slope' });
    let a = M.gdAt(0);
    labels.push(...B.tickLabels({ xName: 'w', yName: 'loss' }),
      live(() => B.P(3.4, 18.5, 0.2), () => { const w = G.ws[a.k]; return `w = ${sgn(w)}, slope ${sgn(+f2(G.dL(w)))} → w = ${G.ws[a.k + 1]}`; }, 'vec red'));
    ups.push(s => {
      a = M.gdAt(M.U(s, 'gd')); const w = M.gdW(a.t); putAt(B, bl, w, G.L(w), 0.2);
      tr.forEach((m, i) => m.visible = i <= a.k);
      const w0 = G.ws[a.k], m = G.dL(w0), d = 0.9; setRod(tn, B.P(w0 - d, G.L(w0) - m * d, 0.15), B.P(w0 + d, G.L(w0) + m * d, 0.15)); tn.visible = tn.visible && a.tan > 0.3;
    });
  }

  // ---------- CNN: convolution, ReLU, max pooling ----------
  {
    const X = ST.cnn, C = M.CNN, s = 0.52, ix = X - 5.6, iy = 1.4, fx = X + 0.4, fy = 0.9, px = X + 3.7, py = 0.4;
    const P = (x0, y0, r, c) => V(x0 + c * s, y0 - r * s, 0);
    const ig = asm('cimg', root, { title: 'The image', sub: '6 × 6 pixels: dark left, bright right' });
    C.img.forEach((row, r) => row.forEach((v, c) => card(ig, `Pixel ${v}`, ...P(ix, iy, r, c).toArray().slice(0, 2), s - 0.04, s - 0.04, v >= 5 ? 'base' : 'paper', 0.1)));
    const kg = asm('cker', root, { title: 'The kernel', sub: 'a 3 × 3 filter that responds to a vertical edge' });
    const win = block(kg, 'red', 'Kernel window', { opacity: 0.3 });
    const fg = asm('cfm', root, { title: 'The feature map', sub: 'one sum per window position, then ReLU' });
    const fc = C.fm.flatMap((row, r) => row.map((v, c) => { const m = card(fg, `Feature ${v}`, ...P(fx, fy, r, c).toArray().slice(0, 2), s - 0.04, s - 0.04, v > 10 ? 'red' : 'paper', 0.1); return m; }));
    const pg = asm('cpool', root, { title: 'Max pooling', sub: 'the largest of each 2 × 2 block' });
    const pc = C.pool.flatMap((row, r) => row.map((v, c) => card(pg, `Pooled ${v}`, ...P(px, py, r, c).toArray().slice(0, 2), s - 0.04, s - 0.04, 'blue', 0.1)));
    let a = M.cnnAt(0);
    const n = () => Math.min(16, Math.floor(a.k + 1e-9));
    labels.push(...C.img.flatMap((row, r) => row.map((v, c) => mark(String(v), () => P(ix, iy, r, c).add(V(0, 0, 0.15)), 'val'))),
      ...C.fm.flatMap((row, r) => row.map((v, c) => live(() => n() > r * 4 + c && a.fade < 0.5 ? P(fx, fy, r, c).add(V(0, 0, 0.15)) : null, () => String(v), 'val'))),
      ...C.pool.flatMap((row, r) => row.map((v, c) => live(() => a.pool > 0.5 && a.fade < 0.5 ? P(px, py, r, c).add(V(0, 0, 0.15)) : null, () => String(v), 'val'))),
      mark('image', () => V(ix + 2.5 * s, iy + 0.6, 0.1), 'tick'), mark('feature map', () => V(fx + 1.5 * s, fy + 0.6, 0.1), 'tick'), mark('pooled', () => V(px + 0.5 * s, py + 0.6, 0.1), 'tick'),
      live(() => a.k < 16 && a.fade < 0.5 ? V(ix + 2.5 * s, iy - 6 * s - 0.2, 0.2) : null, () => { const i = Math.min(15, n()); return `window ${i + 1} of 16 → ${C.fm[Math.floor(i / 4)][i % 4]}`; }, 'vec red'));
    ups.push(st => {
      a = M.cnnAt(M.U(st, 'cnn')); const i = Math.min(15, n()), r = Math.floor(i / 4), c = i % 4, p = P(ix, iy, r + 1, c + 1);
      win.visible = a.k < 16 && a.fade < 0.5; place(win, p.x, p.y, 0.12, 3 * s, 3 * s, 0.06);
      fc.forEach((m, j) => m.visible = n() > j && a.fade < 0.5); pc.forEach(m => m.visible = a.pool > 0.5 && a.fade < 0.5);
    });
  }

  // ---------- Q-learning in a corridor ----------
  {
    const X = ST.rl, Q = M.QL, cx = i => X - 4.5 + i * 3, y = -1.8, hq = 0.24;
    const cg = asm('rlcells', root, { title: 'The environment', sub: `${Q.n} cells; reaching the last gives +${Q.r}` });
    for (let i = 0; i < Q.n; i++) card(cg, i === Q.goal ? 'Goal cell' : `Cell ${i}`, cx(i), y, 2.7, 0.5, i === Q.goal ? 'base' : 'paper', 0.3);
    const ag = asm('rlagent', root, { title: 'The agent', sub: 'it moves right, exploring, one step at a time' });
    const bot = ball(ag, 'ink', 'Agent', 0.3);
    const qg = asm('rlq', root, { title: 'The Q-table', sub: 'Q(s, right) in red, Q(s, left) in blue' });
    const bars = Array.from({ length: Q.goal }, (_, i) => [block(qg, 'red', `Q(${i}, right)`), block(qg, 'blue', `Q(${i}, left)`)]);
    let a = M.rlAt(0);
    const qNow = () => { const q0 = M.qAfter(a.k), q1 = M.qAfter(a.k + 1), f = M.smooth((a.w - 0.6) / 0.3); return q0.map((v, i) => lerp(v, q1[i], f)); };
    labels.push(...Array.from({ length: Q.n }, (_, i) => mark(i === Q.goal ? `goal +${Q.r}` : `s = ${i}`, () => V(cx(i), y - 0.55, 0.3), i === Q.goal ? 'vec red' : 'tick')),
      ...Array.from({ length: Q.goal }, (_, i) => live(() => V(cx(i) - 0.35, y + 0.45 + Math.max(0.05, qNow()[i] * hq) + 0.25, 0.3), () => f2(qNow()[i]), 'val')),
      live(() => V(X - 0.6, 3.3, 0.2), () => { const st = Q.hist[a.e].steps[a.s]; return `episode ${a.e + 1}: Q(${st.s}, right) ← ${f2(st.old)} + ${Q.a} × (${st.r} + ${Q.g} × ${f2(st.next)} − ${f2(st.old)}) = ${f2(st.nu)}`; }, 'vec red'));
    ups.push(s => {
      a = M.rlAt(M.U(s, 'rl')); const q = qNow();
      bot.position.set(lerp(cx(a.s), cx(a.s + 1), M.smooth(cl(a.w / 0.6))), y + 0.55, 0);
      bars.forEach(([r, b], i) => { const h = Math.max(0.03, q[i] * hq); place(r, cx(i) - 0.35, y + 0.3 + h / 2, 0, 0.5, h, 0.4); place(b, cx(i) + 0.35, y + 0.3 + 0.015, 0, 0.5, 0.03, 0.4); });
    });
  }

  // ---------- genetic algorithm: six bit strings over six generations ----------
  {
    const X = ST.ga, G = M.GA, cw = 0.5, rh = 0.62, x0 = X - 2.2, y0 = 1.8;
    const pg = asm('gpop', root, { title: 'The population', sub: `${G.size} candidate solutions, ${G.bits} bits each` });
    const rows = Array.from({ length: G.size }, (_, i) => tableRow(pg, Array(G.bits).fill(cw), { name: `Individual ${i + 1}`, rh: 0.5, pos: [x0, y0 - i * rh, 0] }));
    const ones = rows.map(r => r.cx.map(c => { const m = block(pg, 'red', 'Bit = 1'); place(m, r.position.x + c, r.position.y, 0.12, cw - 0.12, 0.36, 0.12); return m; }));
    const fg = asm('gfit', root, { title: 'The fitness', sub: 'the number of 1 bits; higher is better' });
    const fb = rows.map(() => block(fg, 'blue', 'Fitness'));
    let a = M.gaAt(0);
    const pop = () => G.hist[a.fade > 0.5 ? 0 : a.g];
    labels.push(...rows.flatMap((r, i) => r.cx.map((c, j) => live(() => V(r.position.x + c, r.position.y, 0.3), () => String(pop()[i][j]), 'val'))),
      ...rows.map((r, i) => live(() => V(X + 0.4 + G.fit(pop()[i]) * 0.35 + 0.3, r.position.y, 0.2), () => String(G.fit(pop()[i])), 'tick')),
      live(() => V(X - 0.8, y0 + 0.8, 0.2), () => { const g = a.fade > 0.5 ? 0 : a.g; return `generation ${g + 1}: best ${G.best[g]}, mean ${f2(G.mean[g])}`; }, 'vec red'));
    ups.push(s => {
      a = M.gaAt(M.U(s, 'ga')); const p = pop();
      ones.forEach((row, i) => row.forEach((m, j) => { m.visible = p[i][j] === 1; }));
      fb.forEach((m, i) => { const w = Math.max(0.05, G.fit(p[i]) * 0.35); place(m, X + 0.4 + w / 2, y0 - i * rh, 0, w, 0.4, 0.3); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
