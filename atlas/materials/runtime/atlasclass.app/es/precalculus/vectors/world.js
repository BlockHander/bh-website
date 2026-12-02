// The figure: one sheet of graph paper per page, spread along +x so the camera can fly from one to the next.
// Colour code: red is the thing the page is about (the moving point, the chord, the transformed square, station A);
// blue is the second quantity (components and legs, the second vector or column, station B). Ink is what stays put.
//   open    a figure-eight traced by a point, its direction of travel as an arrow
//   param   x = t² − 1, y = 2t from a table (4.1)       motion  a particle, with x(t) and y(t) beneath (4.2)
//   rates   average rates over [t, t + 1] (4.3)          circ    a circle and a segment, parametrized (4.4)
//   impl    x² − xy + y² = 3, cut by x = a (4.5)          conic   parabola, ellipse, hyperbola (4.6)
//   eparam  x = 3 cos t, y = 2 sin t from two circles (4.7)
//   vec     u, v and u + v, tip to tail (4.8)            vfun    p(t) = ⟨2t, 4t − t²⟩ and its change (4.9)
//   mat     det as the area of the columns' parallelogram (4.10)     inv  A and A⁻¹, and a matrix with none (4.11)
//   lin     a rotation, by its columns (4.12)            comp    rotate, then stretch: BA (4.13)
//   markov  bikes at two stations, night by night (4.14)
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, lines, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each page's sheet sits (its centre, in world metres); pages.js aims the camera from these
export const SPOT = {
  open: [0, 0], param: [30, 0], motion: [60, 0], rates: [90, 0], circ: [120, 0], impl: [150, 0], conic: [180, 0], eparam: [210, 0],
  vec: [240, 0], vfun: [270, 0], mat: [300, 0], inv: [330, 0], lin: [360, 0], comp: [390, 0], markov: [420, 0],
};
const TAU = 2 * Math.PI;
const ends = u => M.smooth(0, 0.04, u) * (1 - M.smooth(0.96, 1, u));   // shrink a moving point away at a run's ends
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

// a graph board centred at world c, with y drawn k times taller than x when the numbers are large (k = 1: true shape)
function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [] }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels({ ...names, skipX, skipY }) });
}
// a dashed line between math points (asymptotes, a directrix, steady levels), short solid dashes so it can be lit
function dashes(S, parent, [xa, ya], [xb, yb], { pal = 'dark', r = 0.016, len = 0.16, gapLen = 0.12, name = "Recta discontinua", tone = 'mid' } = {}) {
  const A = S.P(xa, ya, 0.035), B = S.P(xb, yb, 0.035), L = A.distanceTo(B), n = Math.floor(L / (len + gapLen));
  for (let i = 0; i <= n; i++) {
    const u0 = i * (len + gapLen) / L, u1 = Math.min(u0 + len / L, 1);
    setRod(rod(parent, { r, pal, tone, name }), A.clone().lerp(B, u0), A.clone().lerp(B, u1));
  }
}
// a fixed parametric curve (fx(t), fy(t)), a ≤ t ≤ b; broken where it leaves the board
function pcurve(B, parent, fx, fy, a, b, { n = 300, r = 0.035, pal = 'ink', tone = 'hi', name = "Curva", lift = 0.03 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  let run = [];
  const flush = () => { if (run.length > 1) part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run, false, 'centripetal'), Math.max(run.length * 2, 8), r, 12), { pal, tone, name }); run = []; };
  for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, x = fx(t), y = fy(t); if (B.inside(x, y)) run.push(B.P(x, y, lift)); else flush(); }
  flush();
  return g;
}
// a parametric curve redrawn every frame (a trace growing behind a point): set(fx, fy, a, b)
function livePath(B, parent, { n = 160, r = 0.045, pal = 'red', tone = 'hi', name = "Trazo", lift = 0.045 } = {}) {
  const geo = liveTube(n, r, 12), m = part(parent, geo, { pal, tone, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = (fx, fy, a, b) => {
    m.visible = b - a > 1e-3;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts[i].copy(B.P(fx(t), fy(t), lift)); }
    geo.update(pts);
  };
  return m;
}
// small cones along a path, pointing the way it is traced
function cones(B, parent, fx, fy, ts, { pal = 'ink', h = 1e-3 } = {}) {
  for (const t of ts) {
    const c = part(parent, new THREE.ConeGeometry(0.1, 0.28, 20), { pal, tone: 'hi', name: "Dirección", pos: B.P(fx(t), fy(t), 0.05).toArray() });
    c.quaternion.setFromUnitVectors(V(0, 1, 0), V(fx(t + h) - fx(t), fy(t + h) - fy(t), 0).normalize());
  }
}
// an arrow for the math vector (vx, vy) drawn from math point (x, y)
const setVec = (B, a, x, y, vx, vy, lift = 0.1) => setArrow(a, B.P(x, y, lift), V(vx * B.ux, vy * B.uy, 0));
// a flat four-cornered sheet (a parallelogram, a transformed square) with ink edges as rods: set([[x, y] × 4])
function quad(B, parent, { pal = 'red', opacity = 0.22, name = "Región", edge = 'ink', r = 0.022 } = {}) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(12);
  geo.setIndex([0, 1, 2, 0, 2, 3]); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), 3));
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const m = new THREE.Mesh(geo, mat); m.userData = { noEdge: true, part: name, tone: 0.2, baseTone: 0.2 }; parent.add(m);
  const sides = Array.from({ length: 4 }, () => rod(parent, { r, pal: edge, tone: 'hi', name }));
  m.set = ps => {
    ps.forEach(([x, y], i) => pos.set(B.P(x, y, 0.015).toArray(), i * 3));
    geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere();
    sides.forEach((s, i) => setRod(s, B.P(...ps[i], 0.04), B.P(...ps[(i + 1) % 4], 0.04)));
  };
  return m;
}
// a grid of lines in math units that a 2×2 matrix carries along (the paper itself, transformed): set(A)
function mgrid(B, parent, [x0, x1], [y0, y1], step, color) {
  const g = new THREE.Group(); g.matrixAutoUpdate = false; parent.add(g);
  const seg = [];
  for (let x = x0; x <= x1 + 1e-9; x += step) seg.push(x * B.ux, y0 * B.uy, 0, x * B.ux, y1 * B.uy, 0);
  for (let y = y0; y <= y1 + 1e-9; y += step) seg.push(x0 * B.ux, y * B.uy, 0, x1 * B.ux, y * B.uy, 0);
  lines(g, seg, color);
  const O = B.P(0, 0, 0.008);
  g.set = A => { g.matrix.set(A[0][0], A[0][1], 0, O.x, A[1][0], A[1][1], 0, O.y, 0, 0, 1, O.z, 0, 0, 0, 1); g.matrixWorldNeedsUpdate = true; };
  return g;
}
const square = A => [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => M.app(A, p));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // ---------- opener: a figure-eight, and the way the point is heading ----------
  {
    const S = board(root, { c: SPOT.open, x: [-4, 4], y: [-3, 3], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('oPath', root, { title: "La trayectoria", sub: "x = 3 sin t, y = 2 sin 2t" });
    pcurve(S, g, M.ox, M.oy, 0, TAU, { pal: 'ink', tone: 'mid', r: 0.03 });
    cones(S, g, M.ox, M.oy, [0.4, 1.9, 3.6, 5.1]);
    const p = asm('oPoint', root, { title: "El punto móvil", sub: "dónde está en el tiempo t" });
    const pt = dot(p, { pal: 'red', r: 0.13, name: "Punto" }), trace = livePath(S, p, { r: 0.05 });
    const d = asm('oDir', root, { title: "Su rumbo", sub: "la tasa de cambio promedio durante los siguientes 0.05 s" });
    const ar = arrow(d, 'blue', { name: "Dirección del recorrido" });
    updates.push(s => {
      const t = TAU * M.phase('open', s), [vx, vy] = M.odir(t);
      putAt(S, pt, M.ox(t), M.oy(t), 0.09); trace.set(M.ox, M.oy, Math.max(t - 1.4, 0), t);
      setVec(S, ar, M.ox(t), M.oy(t), vx * 0.35, vy * 0.35, 0.12);
    });
  }

  // ---------- 4.1 a parametric function from a table ----------
  {
    const S = board(root, { c: SPOT.param, x: [-2, 4], y: [-5, 5], unit: 0.68, grid: [0.5, 1], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('pPath', root, { title: "La curva", sub: "x = t² − 1, y = 2t, para −2 ≤ t ≤ 2" });
    pcurve(S, g, M.px, M.py, M.PT0, M.PT1, { pal: 'ink', tone: 'mid', r: 0.03 });
    cones(S, g, M.px, M.py, [-1.5, 0.5, 1.5]);
    const tb = asm('pTable', root, { title: "Las filas de la tabla", sub: "un punto para cada t" });
    for (const t of M.P_T) {
      putAt(S, dot(tb, { pal: 'blue', r: 0.1, name: `t = ${fmt(t)}` }), M.px(t), M.py(t), 0.07);
      mark(`<i>t</i> = ${fmt(t)}`, () => S.P(M.px(t), M.py(t)).add(V(t === 0 ? -0.75 : 0.65, t === 0 ? 0 : -0.05, 0)));
    }
    const p = asm('pPoint', root, { title: "El punto en el tiempo t", sub: "(x(t), y(t)), que traza la curva" });
    const pt = dot(p, { pal: 'red', r: 0.12, name: "Punto" }), trace = livePath(S, p);
    updates.push(s => {
      const u = M.phase('param', s), a = M.PT0 + (M.PT1 - M.PT0) * M.tail(u), b = M.PT0 + (M.PT1 - M.PT0) * M.head(u);
      trace.set(M.px, M.py, a, b); putAt(S, pt, M.px(b), M.py(b), 0.1); pt.scale.setScalar(Math.max(ends(u), 1e-3));
    });
  }

  // ---------- 4.2 a particle: the path, and x(t), y(t) on their own axes ----------
  {
    const [cx, cy] = SPOT.motion;
    const P = board(root, { c: [cx, cy + 2.4], x: [0, 6], y: [-0.5, 4.5], unit: 0.8, grid: [0.5, 0.5], ticks: [1, 1] });
    const X = board(root, { c: [cx - 2.9, cy - 2.5], x: [0, 4], y: [0, 6], unit: 1, k: 0.42, grid: [0.5, 1], ticks: [1, 1], names: { xName: 't', yName: 'x' } });
    const Y = board(root, { c: [cx + 2.9, cy - 2.5], x: [0, 4], y: [0, 5], unit: 1, k: 0.5, grid: [0.5, 1], ticks: [1, 1], names: { xName: 't', yName: 'y' } });
    labels.push(...P.labels, ...X.labels, ...Y.labels);
    const g = asm('mPath', root, { title: "La trayectoria", sub: "x = t² − 4t + 5, y = t³ − 6t² + 9t" });
    pcurve(P, g, M.mx, M.my, M.MT0, M.MT1, { pal: 'ink', tone: 'mid', r: 0.03 });
    for (const t of M.M_T) { putAt(P, dot(g, { pal: 'dark', tone: 'mid', r: 0.07, name: `t = ${t}` }), M.mx(t), M.my(t), 0.06); mark(`<i>t</i> = ${t}`, () => P.P(M.mx(t), M.my(t)).add(V(t === 2 ? -0.6 : 0.5, t === 1 || t === 4 ? 0.25 : -0.2, 0))); }
    const p = asm('mPoint', root, { title: "La partícula", sub: "at (x(t), y(t))" });
    const pt = dot(p, { pal: 'red', r: 0.12, name: "Partícula" }), trace = livePath(P, p);
    const xa = asm('mX', root, { title: 'x(t)', sub: "decrece hasta t = 2 y luego crece: izquierda, luego derecha" });
    curve(X, xa, M.mx, 0, 4); const xd = dot(xa, { pal: 'blue', r: 0.1, name: 'x(t)' });
    const ya = asm('mY', root, { title: 'y(t)', sub: "crece, decrece, crece: arriba, abajo, arriba" });
    curve(Y, ya, M.my, 0, 4); const yd = dot(ya, { pal: 'blue', r: 0.1, name: 'y(t)' });
    mark('path', () => P.P(3, 5.05), 'board'); mark("<i>x</i> contra <i>t</i>", () => X.P(2, 6.75), 'board'); mark("<i>y</i> contra <i>t</i>", () => Y.P(2, 5.75), 'board');
    updates.push(s => {
      const u = M.phase('motion', s), t = 4 * M.head(u), e = Math.max(ends(u), 1e-3);
      trace.set(M.mx, M.my, 4 * M.tail(u), t); putAt(P, pt, M.mx(t), M.my(t), 0.1);
      putAt(X, xd, t, M.mx(t), 0.08); putAt(Y, yd, t, M.my(t), 0.08);
      for (const d of [pt, xd, yd]) d.scale.setScalar(e);
    });
  }

  // ---------- 4.3 average rates of change over [t, t + 1] ----------
  {
    const S = board(root, { c: SPOT.rates, x: [0, 6], y: [-0.5, 4.5], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('rPath', root, { title: "La trayectoria", sub: "la partícula de 4.2" });
    pcurve(S, g, M.mx, M.my, M.MT0, M.MT1, { pal: 'ink', tone: 'mid', r: 0.03 });
    const w = asm('rWorked', root, { title: "El intervalo resuelto", sub: `[${M.R_A}, ${M.R_B}]: Δy/Δx = ${M.avg(M.my, M.R_A, M.R_B) / M.avg(M.mx, M.R_A, M.R_B)}` });
    dashes(S, w, [M.mx(M.R_A), M.my(M.R_A)], [M.mx(M.R_B), M.my(M.R_B)]);
    const c = asm('rChord', root, { title: "La cuerda", sub: "de p(t) a p(t + 1): su pendiente es Δy/Δx" });
    const chord = rod(c, { pal: 'red', r: 0.032, name: "Cuerda" }), d0 = dot(c, { pal: 'red', r: 0.1, name: 'p(t)' }), d1 = dot(c, { pal: 'red', r: 0.1, name: 'p(t + 1)' });
    const l = asm('rLegs', root, { title: "Δx y Δy", sub: "los cambios horizontal y vertical en un segundo" });
    const ax = arrow(l, 'blue', { r: 0.025, head: 0.15, headR: 0.07, name: "Δx" }), ay = arrow(l, 'blue', { r: 0.025, head: 0.15, headR: 0.07, name: "Δy" });
    const at = () => { const t = M.slide3(M.phase('rates', now)); return [t, t + M.R_DT]; };
    updates.push(() => {
      const [a, b] = at(), A = [M.mx(a), M.my(a)], B = [M.mx(b), M.my(b)];
      putAt(S, d0, ...A, 0.09); putAt(S, d1, ...B, 0.09); setRod(chord, S.P(...A, 0.06), S.P(...B, 0.06));
      setVec(S, ax, A[0], A[1], B[0] - A[0], 0, 0.08); setVec(S, ay, B[0], A[1], 0, B[1] - A[1], 0.08);
    });
    mark("Δ<i>x</i>", () => { const [a, b] = at(); return Math.abs(M.mx(b) - M.mx(a)) > 0.6 ? S.P((M.mx(a) + M.mx(b)) / 2, M.my(a) - 0.3) : null; }, "vec blue");
    mark("Δ<i>y</i>", () => { const [a, b] = at(); return Math.abs(M.my(b) - M.my(a)) > 0.6 ? S.P(M.mx(b) + 0.35, (M.my(a) + M.my(b)) / 2) : null; }, "vec blue");
  }

  // ---------- 4.4 a circle and a segment, parametrized ----------
  {
    const S = board(root, { c: SPOT.circ, x: [-3.5, 5.5], y: [-2.5, 3.5], unit: 0.78, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const ci = asm('cCircle', root, { title: "La circunferencia", sub: `x = ${M.CIRC.h} + ${M.CIRC.r} cos t, y = ${M.CIRC.k} + ${M.CIRC.r} sin t` });
    pcurve(S, ci, M.cx, M.cy, 0, TAU, { pal: 'ink', tone: 'mid', r: 0.03 });
    cones(S, ci, M.cx, M.cy, [Math.PI / 4, 5 * Math.PI / 4]);
    putAt(S, dot(ci, { pal: 'dark', r: 0.08, name: "Centro (h, k)" }), M.CIRC.h, M.CIRC.k, 0.06);
    const tu = asm('cTurn', root, { title: "El punto en el ángulo t", sub: "una vuelta, en sentido contrario a las manecillas del reloj, al ir t de 0 a 2π" });
    const radius = rod(tu, { pal: 'blue', r: 0.025, name: "Radio" }), cp = dot(tu, { pal: 'red', r: 0.12, name: "Punto" });
    const sg = asm('cSeg', root, { title: "El segmento", sub: "de A(−3, −2) a B(5, 2) al ir t de 0 a 1" });
    setRod(rod(sg, { pal: 'ink', tone: 'mid', r: 0.03, name: "Segmento" }), S.P(...M.SEG.A, 0.03), S.P(...M.SEG.B, 0.03));
    for (const q of [M.SEG.A, M.SEG.B]) putAt(S, dot(sg, { pal: 'dark', r: 0.09, name: "Extremo del intervalo" }), ...q, 0.06);
    const mv = asm('cMove', root, { title: "El punto del segmento", sub: "A + t(B − A)" });
    const sp = dot(mv, { pal: 'blue', r: 0.11, name: "Punto" });
    updates.push(s => {
      const u = M.phase('circ', s), t = TAU * u, ts = M.smooth(0.04, 0.92, u);
      setRod(radius, S.P(M.CIRC.h, M.CIRC.k, 0.06), S.P(M.cx(t), M.cy(t), 0.06)); putAt(S, cp, M.cx(t), M.cy(t), 0.1);
      putAt(S, sp, M.sx(ts), M.sy(ts), 0.1); sp.scale.setScalar(Math.max(ends(u), 1e-3));
    });
    mark("<i>A</i>", () => S.P(M.SEG.A[0] + 0.15, M.SEG.A[1] + 0.4)); mark("<i>B</i>", () => S.P(M.SEG.B[0] - 0.1, M.SEG.B[1] + 0.4));
    mark("(<i>h</i>, <i>k</i>)", () => S.P(M.CIRC.h - 0.45, M.CIRC.k - 0.35));
  }

  // ---------- 4.5 an implicitly defined curve, cut by a vertical line ----------
  {
    const S = board(root, { c: SPOT.impl, x: [-3, 3], y: [-3, 3], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('iCurve', root, { title: "x² − xy + y² = 3", sub: "todo punto cuyas coordenadas la satisfacen" });
    pcurve(S, g, M.ix, M.iy, 0, TAU, { n: 360 });
    const ip = asm('iPts', root, { title: "Seis puntos de la retícula", sub: "comprueba uno: 1 − 2 + 4 = 3" });
    for (const [x, y] of M.IMP_PTS) putAt(S, dot(ip, { pal: 'dark', r: 0.08, name: `(${fmt(x)}, ${fmt(y)})` }), x, y, 0.06);
    const ln = asm('iLine', root, { title: "La recta x = a", sub: "corta la curva dos veces, así que y no es una sola función de x" });
    const bar = rod(ln, { pal: 'dark', tone: 'mid', r: 0.018, name: "x = a" }), up = dot(ln, { pal: 'red', r: 0.11, name: "y superior" }), dn = dot(ln, { pal: 'blue', r: 0.11, name: "y inferior" });
    updates.push(s => {
      const a = M.impA(M.phase('impl', s));
      setRod(bar, S.P(a, -3, 0.04), S.P(a, 3, 0.04)); putAt(S, up, a, M.yUp(a), 0.1); putAt(S, dn, a, M.yDn(a), 0.1);
    });
    mark('(1, 2)', () => S.P(1.45, 2.3)); mark('(2, 1)', () => S.P(2.5, 0.75));
  }

  // ---------- 4.6 conic sections: parabola, ellipse, hyperbola ----------
  {
    const [cx, cy] = SPOT.conic;
    const A = board(root, { c: [cx - 3.3, cy + 2.2], x: [-3.5, 3.5], y: [-1.5, 3.5], unit: 0.62, grid: [0.5, 0.5], ticks: [1, 1] });
    const B = board(root, { c: [cx + 3.3, cy + 2.2], x: [-3.5, 3.5], y: [-2.5, 2.5], unit: 0.62, grid: [0.5, 0.5], ticks: [1, 1] });
    const C = board(root, { c: [cx, cy - 2.4], x: [-4.5, 4.5], y: [-2.5, 2.5], unit: 0.62, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...A.labels, ...B.labels, ...C.labels);
    // parabola: equally far from the focus and the directrix
    const pa = asm('kPara', root, { title: "Parábola", sub: "y = x²/4: foco (0, 1), directriz y = −1" });
    curve(A, pa, M.para, -3.5, 3.5);
    dashes(A, pa, [-3.5, -M.PARA.p], [3.5, -M.PARA.p]); putAt(A, dot(pa, { pal: 'dark', r: 0.08, name: "Foco" }), 0, M.PARA.p, 0.06);
    const pP = dot(pa, { pal: 'ink', r: 0.09, name: 'P' }), pF = rod(pa, { pal: 'red', r: 0.02, name: "Distancia al foco" }), pD = rod(pa, { pal: 'blue', r: 0.02, name: "Distancia a la directriz" });
    // ellipse: the distances to the two foci add to 2a
    const el = asm('kEll', root, { title: "Elipse", sub: `x²/9 + y²/4 = 1: las distancias a los focos suman ${2 * M.ELL.a}` });
    pcurve(B, el, M.ex, M.ey, 0, TAU);
    for (const s of [-1, 1]) putAt(B, dot(el, { pal: 'dark', r: 0.08, name: "Foco" }), s * M.ELL_C, 0, 0.06);
    const eP = dot(el, { pal: 'ink', r: 0.09, name: 'P' }), eF1 = rod(el, { pal: 'red', r: 0.02, name: "Distancia a un foco" }), eF2 = rod(el, { pal: 'blue', r: 0.02, name: "Distancia al otro" });
    // hyperbola: two branches between the asymptotes y = ±x/2; the distances to the foci differ by 2a
    const hy = asm('kHyp', root, { title: "Hipérbola", sub: "x²/4 − y² = 1: asíntotas y = ±x/2" });
    pcurve(C, hy, M.hypX, y => y, -2.5, 2.5); pcurve(C, hy, y => -M.hypX(y), y => y, -2.5, 2.5);
    for (const s of [-1, 1]) { dashes(C, hy, [-4.5, -2.25 * s], [4.5, 2.25 * s]); putAt(C, dot(hy, { pal: 'dark', r: 0.08, name: "Foco" }), s * M.HYP_C, 0, 0.06); }
    const hP = dot(hy, { pal: 'ink', r: 0.09, name: 'P' }), hF1 = rod(hy, { pal: 'red', r: 0.02, name: "Distancia a un foco" }), hF2 = rod(hy, { pal: 'blue', r: 0.02, name: "Distancia al otro" });
    updates.push(s => {
      const u = M.phase('conic', s), x = 3 * Math.sin(TAU * u), t = TAU * u, y = 1.8 * Math.sin(TAU * u);
      putAt(A, pP, x, M.para(x), 0.08); setRod(pF, A.P(x, M.para(x), 0.05), A.P(0, M.PARA.p, 0.05)); setRod(pD, A.P(x, M.para(x), 0.05), A.P(x, -M.PARA.p, 0.05));
      putAt(B, eP, M.ex(t), M.ey(t), 0.08); setRod(eF1, B.P(M.ex(t), M.ey(t), 0.05), B.P(-M.ELL_C, 0, 0.05)); setRod(eF2, B.P(M.ex(t), M.ey(t), 0.05), B.P(M.ELL_C, 0, 0.05));
      putAt(C, hP, M.hypX(y), y, 0.08); setRod(hF1, C.P(M.hypX(y), y, 0.05), C.P(-M.HYP_C, 0, 0.05)); setRod(hF2, C.P(M.hypX(y), y, 0.05), C.P(M.HYP_C, 0, 0.05));
    });
    mark('parabola', () => A.P(0, 4.1), 'board'); mark('ellipse', () => B.P(0, 3.1), 'board'); mark('hyperbola', () => C.P(0, 3.1), 'board');
  }

  // ---------- 4.7 the ellipse as (3 cos t, 2 sin t): x from the big circle, y from the small one ----------
  {
    const S = board(root, { c: SPOT.eparam, x: [-4, 4], y: [-3.5, 3.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('eCurve', root, { title: "La elipse", sub: "x²/9 + y²/4 = 1" });
    pcurve(S, g, M.ex, M.ey, 0, TAU);
    const cc = asm('eCircles', root, { title: "Dos círculos", sub: `el radio ${M.ELL.a} da x, el radio ${M.ELL.b} da y` });
    for (const r of [M.ELL.a, M.ELL.b]) pcurve(S, cc, t => r * Math.cos(t), t => r * Math.sin(t), 0, TAU, { pal: 'dark', tone: 'lo', r: 0.018 });
    const ray = rod(cc, { pal: 'dark', tone: 'mid', r: 0.016, name: "Rayo en el ángulo t" });
    const q = dot(cc, { pal: 'dark', r: 0.07, name: "(3 cos t, 3 sin t)" }), rr = dot(cc, { pal: 'dark', r: 0.07, name: "(2 cos t, 2 sin t)" });
    const p = asm('ePoint', root, { title: "El punto (3 cos t, 2 sin t)", sub: "su x de un círculo, su y del otro" });
    const pt = dot(p, { pal: 'red', r: 0.12, name: "Punto" }), dv = rod(p, { pal: 'blue', r: 0.018, name: "Hacia abajo desde el círculo grande" }), dh = rod(p, { pal: 'blue', r: 0.018, name: "Hacia un lado desde el círculo pequeño" });
    updates.push(s => {
      const t = TAU * M.phase('eparam', s), c = Math.cos(t), sn = Math.sin(t), [a, b] = [M.ELL.a, M.ELL.b];
      setRod(ray, S.P(0, 0, 0.04), S.P(a * c, a * sn, 0.04)); putAt(S, q, a * c, a * sn, 0.07); putAt(S, rr, b * c, b * sn, 0.07);
      putAt(S, pt, M.ex(t), M.ey(t), 0.1); setRod(dv, S.P(a * c, a * sn, 0.05), S.P(a * c, b * sn, 0.05)); setRod(dh, S.P(b * c, b * sn, 0.05), S.P(a * c, b * sn, 0.05));
    });
    mark("<i>t</i>", () => { const t = TAU * M.phase('eparam', now); return S.P(0.6 * Math.cos(t / 2), 0.6 * Math.sin(t / 2)); }, 'vec');
  }

  // ---------- 4.8 vectors: u, v, and u + v tip to tail ----------
  {
    const S = board(root, { c: SPOT.vec, x: [-1, 5], y: [-1, 4], unit: 1.1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gu = asm('aU', root, { title: "u = ⟨3, 1⟩", sub: `longitud √10 ≈ ${M.len(M.VU).toFixed(2)}` });
    const au = arrow(gu, 'red', { name: 'u' }); setVec(S, au, 0, 0, ...M.VU);
    const gv = asm('aV', root, { title: "v = ⟨1, 2⟩", sub: "deslizado, sin cambio, para empezar donde termina u" });
    const av = arrow(gv, 'blue', { name: 'v' });
    const gs = asm('aSum', root, { title: "u + v = ⟨4, 3⟩", sub: `del inicio de u al final de v: longitud ${M.len(M.VW)}` });
    const aw = arrow(gs, 'ink', { name: "u + v" });
    const ga = asm('aAngle', root, { title: "El ángulo entre u y v", sub: `cos θ = u·v / (|u||v|) = 5/√50: θ = ${Math.round(M.VANG)}°` });
    pcurve(S, ga, t => 0.75 * Math.cos(t), t => 0.75 * Math.sin(t), Math.atan2(M.VU[1], M.VU[0]), Math.atan2(M.VV[1], M.VV[0]), { pal: 'dark', tone: 'mid', r: 0.018, n: 40 });
    const sl = u => M.smooth(0.08, 0.32, u) * (1 - M.smooth(0.74, 0.94, u)), gr = u => M.smooth(0.36, 0.5, u) * (1 - M.smooth(0.6, 0.72, u));
    updates.push(s => {
      const u = M.phase('vec', s), k = sl(u);
      setVec(S, av, M.VU[0] * k, M.VU[1] * k, ...M.VV, 0.11);
      setVec(S, aw, 0, 0, M.VW[0] * gr(u), M.VW[1] * gr(u), 0.12);
    });
    mark("<b>u</b>", () => S.P(1.6, 0.2), "vec red");
    mark("<b>v</b>", () => { const k = sl(M.phase('vec', now)); return S.P(M.VU[0] * k + 0.25, M.VU[1] * k + 1.1); }, "vec blue");
    mark("<b>u</b> + <b>v</b>", () => gr(M.phase('vec', now)) > 0.5 ? S.P(1.4, 1.6) : null, 'vec');
    mark('θ', () => S.P(0.95, 0.85), 'vec');
  }

  // ---------- 4.9 a vector-valued function: position, and its change over one second ----------
  {
    const S = board(root, { c: SPOT.vfun, x: [-1, 9], y: [-1, 5], unit: 0.72, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('fPath', root, { title: "La trayectoria", sub: "p(t) = ⟨2t, 4t − t²⟩, 0 ≤ t ≤ 4" });
    pcurve(S, g, M.vx, M.vy, M.VT0, M.VT1, { pal: 'ink', tone: 'mid', r: 0.03 });
    for (let t = M.VT0; t <= M.VT1; t++) { putAt(S, dot(g, { pal: 'dark', tone: 'mid', r: 0.07, name: `t = ${t}` }), M.vx(t), M.vy(t), 0.06); mark(`<i>t</i> = ${t}`, () => S.P(M.vx(t), M.vy(t)).add(V(0, t === 2 ? 0.35 : 0.3, 0))); }
    const ps = asm('fPos', root, { title: "El vector de posición p(t)", sub: "del origen a la partícula" });
    const ap = arrow(ps, 'ink', { r: 0.022, head: 0.15, headR: 0.07, name: 'p(t)' });
    const dp = asm('fDisp', root, { title: "El cambio p(t + 1) − p(t)", sub: "el desplazamiento durante el siguiente segundo" });
    const ad = arrow(dp, 'red', { name: "Desplazamiento" }), d0 = dot(dp, { pal: 'ink', r: 0.1, name: 'p(t)' });
    updates.push(s => {
      const t = M.slide9(M.phase('vfun', s)), [x, y] = M.vp(t), [x1, y1] = M.vp(t + M.V_DT);
      setVec(S, ap, 0, 0, x, y, 0.08); putAt(S, d0, x, y, 0.1); setVec(S, ad, x, y, x1 - x, y1 - y, 0.12);
    });
    mark("<b>p</b>(<i>t</i>)", () => { const [x, y] = M.vp(M.slide9(M.phase('vfun', now))); return Math.hypot(x, y) > 1.5 ? S.P(x / 2 - 0.3, y / 2 + 0.3) : null; }, 'vec');
  }

  // ---------- 4.10 a matrix's determinant: the area of its columns' parallelogram ----------
  {
    const S = board(root, { c: SPOT.mat, x: [-1.5, 6.5], y: [-1, 4.5], unit: 0.85, grid: [1, 1], ticks: [1, 1] });
    labels.push(...S.labels);
    const ar = asm('dArea', root, { title: "El paralelogramo", sub: `área |det A| = ${M.det(M.MA)}, mientras la segunda columna se desliza a lo largo de la primera` });
    const q = quad(S, ar, { pal: 'red', opacity: 0.22, name: "Paralelogramo" });
    const cl = asm('dCols', root, { title: "Las columnas de A", sub: "⟨3, 1⟩ and ⟨1, 2⟩, then ⟨1, 2⟩ + s⟨3, 1⟩" });
    const c1 = arrow(cl, 'red', { name: "Primera columna" }), c2 = arrow(cl, 'blue', { name: "Segunda columna" });
    setVec(S, c1, 0, 0, M.MA[0][0], M.MA[1][0], 0.12);
    updates.push(s => {
      const A = M.sheared(M.shear(M.phase('mat', s))), a = [A[0][0], A[1][0]], b = [A[0][1], A[1][1]];
      q.set([[0, 0], a, M.add(a, b), b]); setVec(S, c2, 0, 0, ...b, 0.12);
    });
    mark("det = 5", () => { const A = M.sheared(M.shear(M.phase('mat', now))); return S.P((A[0][0] + A[0][1]) / 2, (A[1][0] + A[1][1]) / 2); }, "vec red");
  }

  // ---------- 4.11 A, then A⁻¹ undoing it; a matrix with det 0 that cannot be undone ----------
  {
    const [cx, cy] = SPOT.inv;
    const S = board(root, { c: [cx - 2.2, cy], x: [-1, 5], y: [-1, 4], unit: 0.9, grid: [1, 1], ticks: [1, 1] });
    const T = board(root, { c: [cx + 4, cy], x: [-1, 4], y: [-1, 5], unit: 0.6, grid: [1, 1], ticks: [1, 1] });
    labels.push(...S.labels, ...T.labels);
    const sq = asm('nSquare', root, { title: "El cuadrado unitario, llevado por A", sub: "A lo lleva al paralelogramo; A⁻¹ lo trae de vuelta" });
    const q = quad(S, sq, { pal: 'red', opacity: 0.22, name: "Imagen del cuadrado unitario" }), gr = mgrid(S, sq, [0, 1], [0, 1], 0.25, COLOR.redLo);
    const cl = asm('nCols', root, { title: "A dónde van i y j", sub: "las columnas de la matriz en uso" });
    const ci = arrow(cl, 'red', { r: 0.028, head: 0.15, headR: 0.075, name: "Imagen de i" }), cj = arrow(cl, 'blue', { r: 0.028, head: 0.15, headR: 0.075, name: "Imagen de j" });
    const sg = asm('nSing', root, { title: "det = 0", sub: "[[2, 1], [4, 2]] aplasta el cuadrado sobre una recta: no tiene inversa" });
    const qs = quad(T, sg, { pal: 'blue', opacity: 0.25, name: "Imagen del cuadrado unitario" });
    updates.push(s => {
      const u = M.invU(M.phase('inv', s)), A = M.lerpM(M.I2, M.MA, u), Z = M.lerpM(M.I2, M.MS, u);
      q.set(square(A)); gr.set(A); setVec(S, ci, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, cj, 0, 0, A[0][1], A[1][1], 0.12);
      qs.set(square(Z));
    });
    mark("<i>A</i>", () => S.P(4.5, 3.6), 'board'); mark("det 0", () => T.P(1.5, 5.6), 'board');
  }

  // ---------- 4.12 a linear transformation: a rotation, seen through its columns ----------
  {
    const S = board(root, { c: SPOT.lin, x: [-3, 4], y: [-1.5, 4], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const sq = asm('lSquare', root, { title: "El cuadrado unitario, girado", sub: "con el papel a su alrededor" });
    const q = quad(S, sq, { pal: 'red', opacity: 0.2, name: "Imagen del cuadrado unitario" }), gr = mgrid(S, sq, [-1, 2], [0, 2], 0.5, COLOR.lo);
    const cl = asm('lCols', root, { title: "Las columnas", sub: "las imágenes de i = ⟨1, 0⟩ y j = ⟨0, 1⟩" });
    const ci = arrow(cl, 'red', { name: 'L(i)' }), cj = arrow(cl, 'blue', { name: 'L(j)' });
    const pp = asm('lPoint', root, { title: "El punto ⟨3, 1⟩", sub: `girado ${M.ROT}°: ⟨−1, 3⟩` });
    const r0 = M.len(M.LP), a0 = Math.atan2(M.LP[1], M.LP[0]);
    pcurve(S, pp, t => r0 * Math.cos(t), t => r0 * Math.sin(t), a0, a0 + Math.PI / 2, { pal: 'dark', tone: 'lo', r: 0.016, n: 60 });
    putAt(S, dot(pp, { pal: 'dark', r: 0.08, name: '⟨3, 1⟩' }), ...M.LP, 0.06);
    const pd = dot(pp, { pal: 'red', r: 0.11, name: "Su imagen" });
    updates.push(s => {
      const A = M.rot(M.rotDeg(M.phase('lin', s)));
      q.set(square(A)); gr.set(A); setVec(S, ci, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, cj, 0, 0, A[0][1], A[1][1], 0.12);
      putAt(S, pd, ...M.app(A, M.LP), 0.1);
    });
    mark('⟨3, 1⟩', () => S.P(M.LP[0] + 0.1, M.LP[1] - 0.4)); mark('⟨−1, 3⟩', () => S.P(-1.55, 3.25));
  }

  // ---------- 4.13 composition: rotate by A, then stretch by B, which is the single matrix BA ----------
  {
    const S = board(root, { c: SPOT.comp, x: [-5, 3], y: [-2, 3.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const sq = asm('cmSquare', root, { title: "El cuadrado unitario", sub: "por A (girar 90°), luego por B (estirar x por 2)" });
    const q = quad(S, sq, { pal: 'red', opacity: 0.22, name: "Imagen del cuadrado unitario" }), gr = mgrid(S, sq, [0, 1], [0, 1], 0.25, COLOR.redLo);
    const cl = asm('cmCols', root, { title: "A dónde van i y j", sub: "las columnas del producto hasta ahora" });
    const ci = arrow(cl, 'red', { r: 0.028, head: 0.15, headR: 0.075, name: "Imagen de i" }), cj = arrow(cl, 'blue', { r: 0.028, head: 0.15, headR: 0.075, name: "Imagen de j" });
    const pp = asm('cmPoint', root, { title: "El punto ⟨1, 2⟩", sub: "a ⟨−2, 1⟩ bajo A, luego a ⟨−4, 1⟩ bajo B" });
    putAt(S, dot(pp, { pal: 'dark', r: 0.08, name: '⟨1, 2⟩' }), ...M.CP, 0.06);
    const pd = dot(pp, { pal: 'red', r: 0.11, name: "Su imagen" });
    updates.push(s => {
      const A = M.compM(M.phase('comp', s));
      q.set(square(A)); gr.set(A); setVec(S, ci, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, cj, 0, 0, A[0][1], A[1][1], 0.12);
      putAt(S, pd, ...M.app(A, M.CP), 0.1);
    });
    mark('⟨1, 2⟩', () => S.P(M.CP[0] + 0.55, M.CP[1] + 0.1));
    for (const [p, txt] of [[M.app(M.CA, M.CP), "<i>A</i>"], [M.app(M.CBA, M.CP), "<i>BA</i>"]]) {
      putAt(S, dot(pp, { pal: 'dark', tone: 'lo', r: 0.06, name: `${txt.replace(/<[^>]+>/g, '')} aplicada a ⟨1, 2⟩` }), ...p, 0.05); mark(txt, () => S.P(p[0], p[1] + 0.4));
    }
  }

  // ---------- 4.14 a transition matrix: the bikes at each station, night by night ----------
  {
    const S = board(root, { c: SPOT.markov, x: [-0.5, 7.5], y: [0, 160], unit: 0.85, k: 0.026, grid: [1, 20], ticks: [1, 40], names: { xName: 'night', yName: 'bikes' } });
    labels.push(...S.labels);
    const ga = asm('mkA', root, { title: "Estación A", sub: "a = 0.8a + 0.3b cada noche" }), gb = asm('mkB', root, { title: "Estación B", sub: "b = 0.2a + 0.7b cada noche" });
    const ba = bars(S, ga, M.DAYS + 1, { pal: 'red', name: "Bicicletas en A", depth: 0.1 }), bb = bars(S, gb, M.DAYS + 1, { pal: 'blue', name: "Bicicletas en B", depth: 0.1 });
    const st = asm('mkSteady', root, { title: "El estado estable", sub: `⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: T lo deja donde está` });
    dashes(S, st, [-0.5, M.STEADY[0]], [7.5, M.STEADY[0]], { pal: 'red' }); dashes(S, st, [-0.5, M.STEADY[1]], [7.5, M.STEADY[1]], { pal: 'blue' });
    const days = Array.from({ length: M.DAYS + 1 }, (_, d) => M.stateN(d));
    updates.push(s => {
      const u = M.phase('markov', s);
      ba.set(days.map(([a], d) => [d - 0.38, d - 0.02, a * M.dayGrow(u, d)]));
      bb.set(days.map(([, b], d) => [d + 0.02, d + 0.38, b * M.dayGrow(u, d)]));
    });
    mark('A', () => S.P(7.1, M.STEADY[0] + 9), "vec red"); mark('B', () => S.P(7.1, M.STEADY[1] - 11), "vec blue");
  }

  return {
    labels,
    update(s) { now = s; for (const u of updates) u(s); },
  };
}
