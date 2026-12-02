// The figure: one sheet of graph paper per page (two or three where a page compares cases), spread along +x so the
// camera can fly from one to the next. Colour code: red is the idea of the page (the secant, the rising stretch, the
// transformed curve, the moving point), blue the second quantity (zeros, data, the falling stretch, the leading term);
// asymptotes and guides are dashed grey. Every function and number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, hole, putAt, rod, setRod, setLineThrough, region, V } from '../kit.js';
import { part, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);

// where each page's sheet sits (its centre, in world metres); pages.js aims the camera from these
export const SPOT = {
  open: [0, 0], tandem: [30, 0], rates: [60, 0], linquad: [90, 0], polyrate: [120, 0], complex: [150, 0], endpoly: [180, 0],
  endrat: [210, 0], ratzero: [240, 0], vasym: [270, 0], holes: [300, 0], equiv: [330, 0], transform: [360, 0], select: [390, 0], model: [420, 0],
};

// a graph board centred at world c, with y drawn k times taller than x when the outputs are large or small
function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [], axes = true }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks, axes });
  return Object.assign(S, { k, labels: S.tickLabels({ ...names, skipX, skipY }) });
}

// a dashed line between math points (asymptotes, guides), short solid dashes so it can be picked and lit
function dashes(S, parent, [xa, ya], [xb, yb], { pal = 'dark', r = 0.016, len = 0.16, gapLen = 0.12, name = 'Asymptote' } = {}) {
  const A = S.P(xa, ya, 0.04), B = S.P(xb, yb, 0.04), L = A.distanceTo(B), n = Math.floor(L / (len + gapLen));
  for (let i = 0; i <= n; i++) {
    const u0 = i * (len + gapLen) / L, u1 = Math.min(u0 + len / L, 1);
    const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, A.clone().lerp(B, u0), A.clone().lerp(B, u1));
  }
}

// draw fn on a live curve over the part of [a, b] that stays on the board (the curves here leave it only at the ends)
function liveIn(S, m, fn, a, b, n = 240) {
  let lo = null, hi = null;
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = fn(x); if (Number.isFinite(y) && S.inside(x, y)) { if (lo === null) lo = x; hi = x; } }
  m.visible = lo !== null && hi > lo;
  if (m.visible) m.set(fn, lo, hi);
}

// two points sliding along fn toward x = a, one from each side (red from the left, blue from the right); h(c) the gap
function pair(S, parent, fn, a, h, { names = ['From the left', 'From the right'], r = 0.085 } = {}) {
  const L = dot(parent, { pal: 'red', name: names[0], r }), R = dot(parent, { pal: 'blue', name: names[1], r });
  return c => {
    const d = h(c);
    for (const [m, x] of [[L, a - d], [R, a + d]]) { const y = fn(x); m.visible = Number.isFinite(y) && S.inside(x, y); if (m.visible) putAt(S, m, x, y); }
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;   // the clock, for labels that ride on moving things
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });

  // ---------- opener: a cubic, its zeros, a secant sliding along it ----------
  {
    const S = board(root, { c: SPOT.open, x: [-2.6, 3.6], y: [-4, 5], unit: 0.75, k: 0.7, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels);
    const g = asm('cubic0', root, { title: 'y = (x + 2)(x − 1)(x − 3)/2', sub: 'a polynomial of degree 3' });
    curve(S, g, M.p0, S.x0, S.x1, { n: 400 });
    const z = asm('zeros0', root, { title: 'The zeros', sub: 'x = −2, 1 and 3, where the graph meets the x-axis' });
    for (const x of M.ZEROS0) putAt(S, dot(z, { pal: 'blue', r: 0.1, name: `x = ${fmt(x)}` }), x, 0);
    const s = asm('sec0', root, { title: 'A secant', sub: 'its slope is the average rate of change over its interval' });
    const line = rod(s, { r: 0.03, name: 'Secant' }), A = dot(s, { pal: 'red', r: 0.09, name: 'Left end' }), B = dot(s, { pal: 'red', r: 0.09, name: 'Right end' });
    updates.push(c => {
      const a = M.sec0(c), b = a + M.W0;
      putAt(S, A, a, M.p0(a)); putAt(S, B, b, M.p0(b));
      setLineThrough(S, line, a, M.p0(a), M.aroc(M.p0, a, b), a - 0.35, b + 0.35);
    });
  }

  // ---------- 1.1 change in tandem: x³ − 3x, rising red and falling blue, and a point with its input and output ----------
  {
    const S = board(root, { c: SPOT.tandem, x: [-2.5, 2.5], y: [-3, 3], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const up = asm('tdUp', root, { title: 'Increasing', sub: 'as x increases, f(x) increases' });
    curve(S, up, M.f1, S.x0, M.TURN1[0], { pal: 'red', name: 'Increasing' }); curve(S, up, M.f1, M.TURN1[1], S.x1, { pal: 'red', name: 'Increasing' });
    const dn = asm('tdDown', root, { title: 'Decreasing', sub: 'as x increases, f(x) decreases' });
    curve(S, dn, M.f1, M.TURN1[0], M.TURN1[1], { pal: 'blue', name: 'Decreasing' });
    const p = asm('tdPt', root, { title: 'An input and its output', sub: 'x on the x-axis, f(x) on the y-axis' });
    const P = dot(p, { r: 0.11, name: '(x, f(x))' }), X = dot(p, { pal: 'dark', r: 0.08, name: 'Input x' }), Y = dot(p, { pal: 'dark', r: 0.08, name: 'Output f(x)' });
    const gx = rod(p, { r: 0.012, pal: 'dark', tone: 'mid', name: 'To the input' }), gy = rod(p, { r: 0.012, pal: 'dark', tone: 'mid', name: 'To the output' });
    updates.push(c => {
      const x = M.pt1(c), y = M.f1(x);
      putAt(S, P, x, y); putAt(S, X, x, 0); putAt(S, Y, 0, y);
      setRod(gx, S.P(x, 0, 0.03), S.P(x, y, 0.03)); setRod(gy, S.P(0, y, 0.03), S.P(x, y, 0.03));
    });
    mark('increasing', () => S.P(-2.15, 1.7), 'vec red'); mark('decreasing', () => S.P(0.55, 0.45), 'vec blue'); mark('increasing', () => S.P(2.15, -1.5), 'vec red');
  }

  // ---------- 1.2 rates of change: secants from each side of x = 2 on x²/2 ----------
  {
    const S = board(root, { c: SPOT.rates, x: [-0.5, 4], y: [-0.5, 5], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('rtCurve', root, { title: 'y = x²/2', sub: 'steeper and steeper to the right' });
    curve(S, g, M.f2, S.x0, S.x1);
    const pt = asm('rtPoint', root, { title: 'The point (2, 2)', sub: 'where the rate of change is wanted' });
    putAt(S, dot(pt, { r: 0.1, name: '(2, 2)' }), M.A2, M.f2(M.A2));
    const s = asm('rtSec', root, { title: 'Two secants', sub: 'over [2 − h, 2] and [2, 2 + h]' });
    const L = rod(s, { r: 0.028, pal: 'blue', name: 'Left secant' }), R = rod(s, { r: 0.028, pal: 'red', name: 'Right secant' });
    const QL = dot(s, { pal: 'blue', r: 0.085, name: '(2 − h, f(2 − h))' }), QR = dot(s, { pal: 'red', r: 0.085, name: '(2 + h, f(2 + h))' });
    const tg = asm('rtTan', root, { title: 'The tangent line', sub: `slope ${M.RATE2}: the rate of change at x = 2` });
    dashes(S, tg, [0.75, -0.5], [3.5, 5], { name: 'Tangent' });
    updates.push(c => {
      const h = M.h2(c), a = M.A2 - h, b = M.A2 + h;
      putAt(S, QL, a, M.f2(a)); putAt(S, QR, b, M.f2(b));
      setLineThrough(S, L, M.A2, M.f2(M.A2), M.aroc(M.f2, a, M.A2), a - 0.4, M.A2 + 0.5);
      setLineThrough(S, R, M.A2, M.f2(M.A2), M.aroc(M.f2, M.A2, b), M.A2 - 0.5, b + 0.4);
    });
  }

  // ---------- 1.3 linear and quadratic: the change over each unit step of x ----------
  {
    const [cx, cy] = SPOT.linquad, o = { x: [-0.5, 4.5], y: [-0.5, 9.5], unit: 0.62, k: 0.6, grid: [1, 1], ticks: [1, 2] };
    const A = board(root, { ...o, c: [cx - 2.1, cy] }), B = board(root, { ...o, c: [cx + 2.1, cy] });
    labels.push(...A.labels, ...B.labels);
    const la = asm('lqLine', root, { title: 'y = 2x + 1', sub: 'linear: the same change every step' });
    curve(A, la, M.L3, A.x0, A.x1); for (const x of M.XS3) putAt(A, dot(la, { r: 0.07, name: `x = ${x}` }), x, M.L3(x));
    const qa = asm('lqQuad', root, { title: 'y = x² − 4x + 5', sub: 'quadratic: the change itself changes, steadily' });
    curve(B, qa, M.Q3, B.x0, B.x1); for (const x of M.XS3) putAt(B, dot(qa, { r: 0.07, name: `x = ${x}` }), x, M.Q3(x));
    // each step: a run of 1 (grey) and its rise (red), appearing one after another and cleared before the run ends
    const steps = (S, key, fn, title, sub) => {
      const g = asm(key, root, { title, sub }), list = [];
      M.XS3.slice(0, -1).forEach(x => list.push([rod(g, { r: 0.014, pal: 'dark', tone: 'mid', name: 'Run of 1' }), rod(g, { r: 0.03, pal: 'red', name: `Change from x = ${x} to ${x + 1}` }), x]));
      updates.push(c => {
        const u = M.U(c);
        for (const [run, rise, x] of list) {
          const on = u > 0.06 + 0.16 * x && u < 0.9; run.visible = rise.visible = on;
          if (on) { setRod(run, S.P(x, fn(x), 0.05), S.P(x + 1, fn(x), 0.05)); setRod(rise, S.P(x + 1, fn(x), 0.05), S.P(x + 1, fn(x + 1), 0.05)); }
        }
      });
    };
    steps(A, 'lqLSteps', M.L3, 'Equal steps, equal changes', `each rise is ${M.D1L[0]}`);
    steps(B, 'lqQSteps', M.Q3, 'Equal steps, changing changes', `rises ${M.D1Q.map(d => fmt(d)).join(', ')}: each ${M.D2Q[0]} more`);
    M.D1L.forEach((d, i) => mark(`+${d}`, () => M.U(now) > 0.06 + 0.16 * i && M.U(now) < 0.9 ? A.P(i + 1.32, (M.L3(i) + M.L3(i + 1)) / 2) : null, 'vec red'));
    M.D1Q.forEach((d, i) => mark(d > 0 ? `+${d}` : fmt(d), () => M.U(now) > 0.06 + 0.16 * i && M.U(now) < 0.9 ? B.P(i + 1.36, (M.Q3(i) + M.Q3(i + 1)) / 2) : null, 'vec red'));
    mark('linear', () => A.P(2, 10.4), 'board'); mark('quadratic', () => B.P(2, 10.4), 'board');
  }

  // ---------- 1.4 a quartic: extrema, inflection points, and the slope riding along ----------
  {
    const S = board(root, { c: SPOT.polyrate, x: [-3, 3], y: [-4, 3.5], unit: 0.8, k: 0.75, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('p4Curve', root, { title: 'y = x⁴/4 − 2x² + 1', sub: 'degree 4, positive leading coefficient' });
    curve(S, g, M.p4, S.x0, S.x1, { n: 400 });
    const ex = asm('p4Ext', root, { title: 'The extrema', sub: 'global minimum −3 (twice), local maximum 1' });
    for (const x of [...M.MIN4, M.MAX4]) putAt(S, dot(ex, { pal: 'blue', r: 0.1, name: x === M.MAX4 ? 'Local maximum' : 'Global minimum' }), x, M.p4(x));
    const inf = asm('p4Inf', root, { title: 'Points of inflection', sub: 'where the rate of change turns from falling to rising, or back' });
    for (const x of [-M.INF4, M.INF4]) putAt(S, dot(inf, { pal: 'dark', r: 0.08, name: 'Point of inflection' }), x, M.p4(x));
    const t = asm('p4Tan', root, { title: 'The rate of change', sub: 'the slope of the curve at the moving point' });
    const line = rod(t, { r: 0.028, name: 'Tangent line' }), P = dot(t, { pal: 'red', r: 0.09, name: 'Point' });
    updates.push(c => { const x = M.x4(c); putAt(S, P, x, M.p4(x)); setLineThrough(S, line, x, M.p4(x), M.r4(x), x - 0.75, x + 0.75); });
    mark('local max', () => S.P(0, M.VMAX4 + 0.6)); mark('min', () => S.P(-2, M.VMIN4 - 0.55)); mark('min', () => S.P(2, M.VMIN4 - 0.55));
  }

  // ---------- 1.5 complex zeros: the graph, and the zeros in the complex plane ----------
  {
    const [cx, cy] = SPOT.complex;
    const S = board(root, { c: [cx - 2.3, cy], x: [-3.2, 1.8], y: [-1.5, 2], unit: 0.9, k: 1.4, grid: [0.5, 0.25], ticks: [1, 0.5] });
    const C = board(root, { c: [cx + 3.0, cy], x: [-2.5, 1.5], y: [-1.5, 1.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1], names: { xName: '<span>Re</span>', yName: '<span>Im</span>' } });
    labels.push(...S.labels, ...C.labels);
    const g = asm('cxCurve', root, { title: 'y = (x + 2)²(x − 1)(x² + q)/10', sub: 'degree 5; at q = 1, the chapter’s example' });
    const live = liveCurve(S, g, { pal: 'ink', r: 0.035, n: 240, name: 'The graph' });
    const re = asm('cxReal', root, { title: 'The fixed real zeros', sub: 'x = −2 (multiplicity 2) and x = 1' });
    for (const [x] of M.REAL5) { putAt(S, dot(re, { pal: 'blue', r: 0.09, name: `x = ${fmt(x)}` }), x, 0); putAt(C, dot(re, { pal: 'blue', r: 0.09, name: `${fmt(x)} in the plane` }), x, 0); }
    const pr = asm('cxPair', root, { title: 'The zeros of x² + q', sub: 'two real ones, or a conjugate pair' });
    const pc = [dot(pr, { pal: 'red', r: 0.09, name: 'Zero' }), dot(pr, { pal: 'red', r: 0.09, name: 'Zero' })];
    const pg = [dot(pr, { pal: 'red', r: 0.09, name: 'x-intercept' }), dot(pr, { pal: 'red', r: 0.09, name: 'x-intercept' })];
    let q = 1;
    updates.push(c => {
      q = M.q5(c); liveIn(S, live, M.p5q(q), S.x0, S.x1);
      const { real, v } = M.pair5(q);
      putAt(C, pc[0], real ? v : 0, real ? 0 : v); putAt(C, pc[1], real ? -v : 0, real ? 0 : -v);
      pg.forEach((m, i) => { m.visible = real; if (real) putAt(S, m, i ? -v : v, 0); });
    });
    mark('×2', () => C.P(-2, 0.4), 'vec blue');
    mark('<i>i</i>√<i>q</i>', () => q > 0.05 ? C.P(0.55, Math.sqrt(q)) : null, 'vec red');
    mark('−<i>i</i>√<i>q</i>', () => q > 0.05 ? C.P(0.6, -Math.sqrt(q)) : null, 'vec red');
    mark('graph', () => S.P(-0.7, 2.35), 'board'); mark('complex plane', () => C.P(-0.5, 2.15), 'board');
  }

  // ---------- 1.6 end behavior: a cubic seen through a window that grows, beside its leading term ----------
  {
    const [X, Y] = M.WIN6;
    const S = board(root, { c: SPOT.endpoly, x: [-X, X], y: [-Y, Y], unit: 0.6, k: 0.5, grid: [0.5, 1], ticks: [0, 0] });
    labels.push(...S.labels.filter(l => l.cls === 'axis'));
    const ld = asm('endLead', root, { title: 'The leading term, y = −x³', sub: 'it looks the same in every window' });
    curve(S, ld, M.lead6, S.x0, S.x1, { pal: 'blue', r: 0.03, name: 'y = −x³' });
    const pg = asm('endP', root, { title: 'y = −x³ + 3x² + x − 3', sub: 'zoomed out, it turns into its leading term' });
    const live = liveCurve(S, pg, { pal: 'red', r: 0.04, n: 240, name: 'The polynomial' });
    const zs = M.ZEROS6.map(x => dot(pg, { r: 0.075, name: `Zero at ${fmt(x)}` }));
    let s = 1;
    // the board stays the same size; the numbers on its edges grow: x from −4s to 4s, y from −8s³ to 8s³
    const scaled = x => M.p6(s * x) / s ** 3;
    updates.push(c => { s = M.zoom6(c); liveIn(S, live, scaled, S.x0, S.x1); zs.forEach((m, i) => putAt(S, m, M.ZEROS6[i] / s, 0)); });
    mark(String(X), () => S.P(X, 0).add(V(-0.1, -0.25, 0)), 'tick', () => fmt(X * s, 1));
    mark(`−${X}`, () => S.P(-X, 0).add(V(0.15, -0.25, 0)), 'tick', () => '−' + fmt(X * s, 1));
    mark(String(Y), () => S.P(0, Y).add(V(-0.25, -0.1, 0)), 'tick', () => fmt(Y * s ** 3, 0));
    mark(`−${Y}`, () => S.P(0, -Y).add(V(-0.3, 0.1, 0)), 'tick', () => '−' + fmt(Y * s ** 3, 0));
  }

  // ---------- 1.7 rational end behavior: three degree cases ----------
  {
    const [cx, cy] = SPOT.endrat, unit = 0.26, h = 2.9;
    const mk = (y, c, grid, ticks) => board(root, { c, x: [-8, 8], y, unit, k: h / ((y[1] - y[0]) * unit), grid, ticks });
    const A = mk([-2, 2], [cx - 2.45, cy + 1.95], [2, 0.5], [4, 1]), B = mk([-1, 3], [cx + 2.45, cy + 1.95], [2, 0.5], [4, 1]), C = mk([-10, 14], [cx, cy - 2.05], [2, 2], [4, 4]);
    labels.push(...A.labels, ...B.labels, ...C.labels);
    const a = asm('erLow', root, { title: 'y = 3x/(x² + 1)', sub: 'top degree lower: y → 0' });
    curve(A, a, M.r7a, A.x0, A.x1, { r: 0.03 }); dashes(A, a, [-8, M.HA7[0]], [8, M.HA7[0]], { pal: 'red', r: 0.014 });
    const b = asm('erEq', root, { title: 'y = (2x² − 1)/(x² + 2)', sub: 'equal degrees: y → 2/1 = 2' });
    curve(B, b, M.r7b, B.x0, B.x1, { r: 0.03 }); dashes(B, b, [-8, M.HA7[1]], [8, M.HA7[1]], { pal: 'red', r: 0.014 });
    const sl = asm('erSlant', root, { title: 'y = (x² + x + 1)/(x − 1)', sub: 'top degree one higher: a slant asymptote, y = x + 2' });
    curve(C, sl, M.r7c, C.x0, C.x1, { r: 0.03, n: 600 });
    const [m, k0] = M.SLANT7, ya = (14 - k0) / m, yb = (-10 - k0) / m;
    dashes(C, sl, [Math.max(-8, yb), m * Math.max(-8, yb) + k0], [Math.min(8, ya), m * Math.min(8, ya) + k0], { pal: 'red', r: 0.014 });
    dashes(C, sl, [1, -10], [1, 14], { r: 0.012, name: 'x = 1' });
    const run = [[A, a, M.r7a], [B, b, M.r7b], [C, sl, M.r7c]].map(([S, g, fn]) => {
      const L = dot(g, { pal: 'red', r: 0.075, name: 'x → −∞' }), R = dot(g, { pal: 'blue', r: 0.075, name: 'x → ∞' });
      return c => { const x = M.far7(c); putAt(S, L, -x, fn(-x)); putAt(S, R, x, fn(x)); };
    });
    updates.push(c => run.forEach(f => f(c)));
    mark('top degree lower', () => A.P(0, 2.55), 'board'); mark('equal degrees', () => B.P(0, 3.55), 'board'); mark('top degree one higher', () => C.P(0, 16.6), 'board');
  }

  // ---------- 1.8 zeros and signs of a rational function ----------
  {
    const S = board(root, { c: SPOT.ratzero, x: [-5, 6], y: [-4, 4], unit: 0.5, k: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const sg = asm('r8Sign', root, { title: 'The sign of r(x)', sub: 'red where r(x) > 0, blue where r(x) < 0' });
    const pos = region(S, sg, { pal: 'red', opacity: 0.22, n: 660, name: 'r(x) > 0' }), neg = region(S, sg, { pal: 'blue', opacity: 0.22, n: 660, name: 'r(x) < 0' });
    pos.userData.part = 'Where r(x) > 0'; neg.userData.part = 'Where r(x) < 0';
    pos.set(() => 0, x => Math.max(M.r8(x), 0), S.x0, S.x1); neg.set(x => Math.min(M.r8(x), 0), () => 0, S.x0, S.x1);
    const g = asm('r8Curve', root, { title: 'y = (x + 2)(x − 1)/((x + 1)(x − 3))', sub: 'two zeros, two vertical asymptotes' });
    curve(S, g, M.r8, S.x0, S.x1, { n: 900 });
    const va = asm('r8VA', root, { title: 'The asymptotes', sub: 'x = −1 and x = 3, where the denominator is 0; y = 1 at the ends' });
    for (const x of M.VA8) dashes(S, va, [x, -4], [x, 4]);
    dashes(S, va, [-5, M.HA8], [6, M.HA8], { r: 0.01, name: 'y = 1' });
    const z = asm('r8Zeros', root, { title: 'The zeros', sub: 'x = −2 and x = 1: the numerator is 0, the denominator isn’t' });
    for (const x of M.ZEROS8) putAt(S, dot(z, { r: 0.11, name: `x = ${fmt(x)}` }), x, 0);
    const pr = asm('r8Probe', root, { title: 'A test input', sub: 'its output’s sign is the sign on its whole interval' });
    const bar = rod(pr, { r: 0.016, pal: 'dark', tone: 'mid', name: 'Output' }), P = dot(pr, { pal: 'red', r: 0.085, name: 'Point' });
    updates.push(c => {
      const x = M.x8(c), y = M.r8(x), on = Number.isFinite(y) && S.inside(x, y);
      P.visible = on; if (on) putAt(S, P, x, y);
      setRod(bar, S.P(x, 0, 0.03), S.P(x, Math.min(Math.max(y, S.y0), S.y1), 0.03));
    });
  }

  // ---------- 1.9 vertical asymptotes: odd and even multiplicity ----------
  {
    const S = board(root, { c: SPOT.vasym, x: [-3, 4.5], y: [-6, 6], unit: 0.62, k: 0.6, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels);
    const g = asm('vaCurve', root, { title: 'y = 4/((x + 1)(x − 2)²)', sub: 'the denominator is 0 at x = −1 and x = 2' });
    curve(S, g, M.r9, S.x0, S.x1, { n: 1200 });
    const o = asm('vaOdd', root, { title: 'x = −1, multiplicity 1', sub: 'the sides go opposite ways' });
    dashes(S, o, [-1, -6], [-1, 6], { name: 'x = −1' });
    const e = asm('vaEven', root, { title: 'x = 2, multiplicity 2', sub: 'both sides go the same way' });
    dashes(S, e, [2, -6], [2, 6], { name: 'x = 2' });
    const s1 = pair(S, o, M.r9, -1, M.h9), s2 = pair(S, e, M.r9, 2, M.h9);
    updates.push(c => { s1(c); s2(c); });
    mark('−∞', () => S.P(-1.55, -5.2), 'vec red'); mark('+∞', () => S.P(-0.45, 5.2), 'vec blue');
    mark('+∞', () => S.P(1.45, 5.2), 'vec red'); mark('+∞', () => S.P(2.55, 5.2), 'vec blue');
  }

  // ---------- 1.10 a hole ----------
  {
    const S = board(root, { c: SPOT.holes, x: [-5, 5], y: [-4, 6], unit: 0.52, k: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('hlCurve', root, { title: 'y = (x² + x − 6)/(x² − x − 2)', sub: '= (x + 3)/(x + 1), except at x = 2' });
    curve(S, g, x => x === M.HOLE10[0] ? NaN : M.r10(x), S.x0, S.x1, { n: 1001 });
    const h = asm('hlHole', root, { title: 'The hole', sub: 'at (2, 5/3): x − 2 cancels' });
    putAt(S, hole(h, { pal: 'red', r: 0.11 }), ...M.HOLE10);
    const v = asm('hlVA', root, { title: 'The asymptotes', sub: 'x = −1 (does not cancel) and y = 1' });
    dashes(S, v, [M.VA10, -4], [M.VA10, 6]); dashes(S, v, [-5, M.HA10], [5, M.HA10], { r: 0.01, name: 'y = 1' });
    const z = asm('hlZero', root, { title: 'The zero', sub: 'x = −3; x = 2 is not a zero' });
    putAt(S, dot(z, { pal: 'blue', r: 0.1, name: 'x = −3' }), M.ZERO10, 0);
    const p = asm('hlPts', root, { title: 'Closing in on x = 2', sub: 'both sides head to 5/3' });
    const slide = pair(S, p, M.r10, M.HOLE10[0], M.h10);
    updates.push(c => slide(c));
    mark('(2, 5/3)', () => S.P(2.85, 2.35));
  }

  // ---------- 1.11 equivalent forms: division gives the slant asymptote; Pascal’s triangle gives (x + 2)³ ----------
  {
    const [cx, cy] = SPOT.equiv;
    const S = board(root, { c: [cx - 2.3, cy], x: [-3, 7], y: [-6, 12], unit: 0.46, k: 0.6, grid: [0.5, 1], ticks: [1, 2] });
    labels.push(...S.labels);
    const g = asm('eqCurve', root, { title: 'y = (x² + x + 1)/(x − 1)', sub: '= x + 2 + 3/(x − 1)' });
    curve(S, g, M.r11, S.x0, S.x1, { n: 900 });
    const sl = asm('eqSlant', root, { title: 'The quotient, y = x + 2', sub: 'the slant asymptote' });
    dashes(S, sl, [-3, M.slant11(-3)], [7, M.slant11(7)], { pal: 'red', name: 'y = x + 2' });
    dashes(S, root, [1, -6], [1, 12], { r: 0.012, name: 'x = 1' });
    const gp = asm('eqGap', root, { title: 'The remainder term, 3/(x − 1)', sub: 'the gap between the curve and the line' });
    const bar = rod(gp, { r: 0.03, pal: 'blue', name: '3/(x − 1)' }), P = dot(gp, { pal: 'blue', r: 0.08, name: 'Point' });
    updates.push(c => { const x = M.x11(c); setRod(bar, S.P(x, M.slant11(x), 0.05), S.P(x, M.r11(x), 0.05)); putAt(S, P, x, M.r11(x)); });
    // Pascal’s triangle on a plain sheet: row n holds the coefficients of (a + b)ⁿ
    const pa = asm('pascal', root, { title: 'Pascal’s triangle', sub: 'row n: the coefficients of (a + b)ⁿ' });
    const T = graphBoard(pa, { at: [cx + 1.9, cy - 1.3, 0], x: [0, 4.4], y: [0, 3.4], unit: 0.72, grid: [0, 0], axes: false });
    T.group.traverse(o => { if (o.isMesh) o.userData.part = 'Pascal’s triangle'; });
    M.PASCAL.forEach((row, n) => row.forEach((v, k) => mark(String(v), () => T.P(2.2 + (k - n / 2) * 0.85, 3.0 - n * 0.7, 0.05), n === M.BIN11 ? 'vec red' : 'mark')));
    mark('(<i>x</i> + 2)³', () => T.P(2.2, 3.85), 'board');
  }

  // ---------- 1.12 transformations: g(x) = a·f(b(x − h)) + k over the parent f(x) = x³ − 3x on [−2, 2] ----------
  {
    const S = board(root, { c: SPOT.transform, x: [-3, 4], y: [-3, 4.5], unit: 0.7, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const pa = asm('tfParent', root, { title: 'The parent, f(x) = x³ − 3x', sub: 'domain [−2, 2], range [−2, 2]' });
    curve(S, pa, M.f12, ...M.DOM12, { pal: 'dark', tone: 'lo', r: 0.022, name: 'f' });
    for (const x of M.DOM12) putAt(S, dot(pa, { pal: 'dark', r: 0.06, name: 'End of f' }), x, M.f12(x));
    const gl = asm('tfLive', root, { title: 'g(x) = a·f(b(x − h)) + k', sub: 'shift right h, up k; stretch up a, squeeze sideways b' });
    const live = liveCurve(S, gl, { pal: 'red', r: 0.04, n: 200, name: 'g' }), ends = [dot(gl, { pal: 'red', r: 0.08, name: 'End of g' }), dot(gl, { pal: 'red', r: 0.08, name: 'End of g' })];
    const sp = asm('tfSpans', root, { title: 'Domain and range of g', sub: 'the blue bars on the axes' });
    const dBar = rod(sp, { r: 0.032, pal: 'blue', name: 'Domain' }), rBar = rod(sp, { r: 0.032, pal: 'blue', name: 'Range' });
    let p = M.tf12(0);
    updates.push(c => {
      p = M.tf12(c); const g = M.g12(p), [a, b] = M.dom12(p), [lo, hi] = M.range12(p);
      live.set(g, a, b); putAt(S, ends[0], a, g(a)); putAt(S, ends[1], b, g(b));
      setRod(dBar, S.P(a, 0, 0.06), S.P(b, 0, 0.06)); setRod(rBar, S.P(0, lo, 0.06), S.P(0, hi, 0.06));
    });
    mark('<i>f</i>', () => S.P(-2.3, -1.6), 'vec'); mark('<i>g</i>', () => { const [, b] = M.dom12(p); return S.P(b + 0.3, M.g12(p)(b)); }, 'vec red');
  }

  // ---------- 1.13 choosing a model: a ball's height, a line that fails, a parabola that fits ----------
  {
    const S = board(root, { c: SPOT.select, x: [-0.3, 4.6], y: [-2, 24], unit: 0.9, k: 0.2, grid: [0.5, 2], ticks: [1, 5], names: { xName: 't', yName: 'h' } });
    labels.push(...S.labels);
    const ln = asm('selLine', root, { title: 'A linear model, h = 15t + 1', sub: 'fits the first two points, then fails' });
    dashes(S, ln, [0, M.lin13(0)], [(24 - M.H13[0]) / M.D1_13[0], 24], { name: 'Linear model' });
    const md = asm('selModel', root, { title: 'The quadratic model, h = −5t² + 20t + 1', sub: 'constant second differences' });
    curve(S, md, M.m13, 0, M.LAND13, { pal: 'red' });
    const d = asm('selData', root, { title: 'The data', sub: 'height every second (hypothetical)' });
    M.T13.forEach((t, i) => putAt(S, dot(d, { pal: 'blue', r: 0.1, name: `t = ${t}` }), t, M.H13[i]));
    const dm = asm('selDomain', root, { title: 'The domain of the model', sub: `0 ≤ t ≤ ${fmt(M.LAND13)}: from the throw to the landing` });
    setRod(rod(dm, { r: 0.05, pal: 'ink', name: 'Domain' }), S.P(0, 0, 0.06), S.P(M.LAND13, 0, 0.06));
    const b = asm('selBall', root, { title: 'The ball, by the model', sub: 'h(t) at the moving time' });
    const ball = dot(b, { pal: 'red', r: 0.12, name: 'Ball' });
    updates.push(c => { const t = M.t13(c); putAt(S, ball, t, M.m13(t)); });
  }

  // ---------- 1.14 building a model: an open box from a 12 × 8 sheet, and its volume V(x) ----------
  {
    const [cx, cy] = SPOT.model;
    const S = board(root, { c: [cx + 2.3, cy], x: [-0.3, 4.3], y: [-5, 75], unit: 0.95, k: 0.06, grid: [0.5, 10], ticks: [1, 20], names: { yName: 'V' } });
    labels.push(...S.labels);
    const g = asm('mdCurve', root, { title: 'V(x) = x(12 − 2x)(8 − 2x)', sub: 'domain 0 < x < 4' });
    curve(S, g, M.V14, ...M.DOM14);
    const mx = asm('mdMax', root, { title: 'The largest box', sub: `x ≈ ${fmt(M.XMAX14)}, V ≈ ${fmt(M.VMAX14, 1)}` });
    putAt(S, dot(mx, { pal: 'blue', r: 0.1, name: 'Maximum' }), M.XMAX14, M.VMAX14);
    const gl = asm('mdGoal', root, { title: `V = ${M.GOAL14}`, sub: `two boxes hold it: x = ${fmt(M.SOL14[0])} and x ≈ ${fmt(M.SOL14[1])}` });
    dashes(S, gl, [0, M.GOAL14], [4, M.GOAL14], { r: 0.012, name: `V = ${M.GOAL14}` });
    for (const x of M.SOL14) putAt(S, dot(gl, { pal: 'dark', r: 0.07, name: 'Solution' }), x, M.GOAL14);
    const pt = asm('mdPt', root, { title: 'This box', sub: 'its cut x and its volume' });
    const P = dot(pt, { pal: 'red', r: 0.1, name: '(x, V(x))' }), drop = rod(pt, { r: 0.012, pal: 'dark', tone: 'mid', name: 'x' });
    // the box, tipped toward the reader: a base and four walls, rebuilt from x every frame; the sheet's outline under it
    const s = 0.27, th = 0.035, bx = new THREE.Group(); bx.position.set(cx - 1.9, cy - 0.9, 0.6); bx.rotation.set(0.62, -0.35, 0); root.add(bx);
    const ol = [-1, 1].flatMap(i => [[-6 * s, 0, i * 4 * s, 6 * s, 0, i * 4 * s], [i * 6 * s, 0, -4 * s, i * 6 * s, 0, 4 * s]]).flat();
    lines(bx, ol, COLOR.lo);
    const bxa = asm('mdBox', bx, { title: 'The open box', sub: 'cut x × x squares from the corners of a 12 × 8 sheet, fold up the sides' });
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const walls = ['Base', 'Front wall', 'Back wall', 'Left wall', 'Right wall'].map((name, i) => { const m = part(bxa, unitBox, { pal: i ? 'paper' : 'base', tone: 'mid', name }); m.userData.home = null; return m; });
    updates.push(c => {
      const x = M.x14(c), v = M.V14(x); putAt(S, P, x, v); setRod(drop, S.P(x, 0, 0.03), S.P(x, v, 0.03));
      const w = (M.L14 - 2 * x) * s, d = (M.W14 - 2 * x) * s, hh = x * s;
      const [base, fr, bk, lf, rt] = walls;
      base.scale.set(w, th, d); base.position.set(0, th / 2, 0);
      for (const [m, z] of [[fr, d / 2 - th / 2], [bk, -d / 2 + th / 2]]) { m.scale.set(w, hh, th); m.position.set(0, hh / 2, z); }
      for (const [m, xx] of [[lf, -w / 2 + th / 2], [rt, w / 2 - th / 2]]) { m.scale.set(th, hh, d); m.position.set(xx, hh / 2, 0); }
    });
    const xAt = () => bx.localToWorld(V(-((M.L14 - 2 * M.x14(now)) * s) / 2 - 0.12, M.x14(now) * s / 2, ((M.W14 - 2 * M.x14(now)) * s) / 2));
    mark('<i>x</i>', xAt, 'vec red');
  }

  return {
    labels,
    update(s) { now = s.c; for (const u of updates) u(s.c); },
  };
}
