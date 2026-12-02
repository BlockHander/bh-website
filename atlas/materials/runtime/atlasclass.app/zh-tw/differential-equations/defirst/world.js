// The figure: seven sheets of graph paper in a row along +x, one per idea, and a falling ball beside the second.
// Colour code: red is the solution being followed (and the net force on the ball); blue is a second, fixed answer
// (terminal speed, the particular solution, the method that does better); grey is the field and the other solutions.
import * as THREE from 'three';
import { curve, liveCurve, dot, putAt, rod, setLineThrough } from '../kit.js';
import { part, arrow, setArrow } from '../engine/parts.js';
import { board, centers, range, gridPts, slopeField, dashes, livePath, path, runOf, V } from '../de.js';
import * as M from './model.js';

// ---------- the scenes: where each board sits (world x of its math origin), and its scale ----------
const S = {
  cover: { at: [-4, -3.5, 0], x: [0, 20], y: [0, 100], sx: 0.4, sy: 0.07, grid: [2, 10], ticks: [4, 20], names: ["<i>t</i> (s)", "<i>v</i> (m/s)"] },
  fall: { at: [16, -3.6, 0], x: [0, 20], y: [0, 60], sx: 0.4, sy: 0.12, grid: [2, 10], ticks: [4, 10], names: ["<i>t</i> (s)", "<i>v</i> (m/s)"] },
  sep: { at: [37, 0, 0], x: [-3.2, 3.2], y: [-3.2, 3.2], sx: 1.1, sy: 1.1, grid: [0.5, 0.5], ticks: [1, 1] },
  linear: { at: [48, -0.6, 0], x: [0, 6], y: [-3, 5], sx: 1.2, sy: 0.85, grid: [0.5, 0.5], ticks: [1, 1], names: ['t', 'y'] },
  exact: { at: [63, 0, 0], x: [-3, 3], y: [-4, 4], sx: 1.15, sy: 0.88, grid: [0.5, 0.5], ticks: [1, 1] },
  unique: { at: [73.5, -3.4, 0], x: [-0.5, 3], y: [-0.5, 8], sx: 2.1, sy: 0.82, grid: [0.25, 0.5], ticks: [1, 2], names: ['t', 'y'] },
  numeric: { at: [83, -5.6, 0], x: [0, 1], y: [1, 2.8], sx: 7, sy: 3.6, grid: [0.125, 0.1], ticks: [0.25, 0.5], names: ['t', 'y'] },
};
export const CENTER = centers(S);
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const live = (html, at, text, cls = 'mark') => labels.push({ cls, html, at, text });

  // ---------- opener: the falling-body field, and speeds from four starts closing on 49 m/s ----------
  const bc = B.cover;
  const cF = asm('coverField', root, { title: "斜率場", sub: `dv/dt = ${M.G} − ${M.KF}v` });
  slopeField(bc, cF, (t, v) => M.fallRate(v), gridPts(range(1, 19, 2), range(5, 95, 10)), { len: 0.42 });
  const cS = asm('coverSols', root, { title: "解", sub: "每個起始速度各一條" });
  const cCurves = M.COVER_V0.map((v0, i) => ({ v0, c: liveCurve(bc, cS, { pal: v0 > M.VT ? 'blue' : 'red', name: `從 ${v0} m/s 出發`, r: 0.04 }), d: dot(cS, { pal: v0 > M.VT ? 'blue' : 'red', r: 0.1 }) }));
  const cT = asm('coverTerminal', root, { title: "終端速度", sub: `v = ${M.VT} m/s,此時 dv/dt = 0` });
  dashes(bc, cT, [0, M.VT], [20, M.VT], { n: 26, pal: 'ink', tone: 'mid' });
  mark(`${M.VT} m/s`, () => bc.P(20, M.VT).add(V(0.75, 0, 0)));

  // ---------- 1.1 · the model: forces on the ball, and the speed it gives ----------
  const bf = B.fall, BX = bf.P(0, 0).x - 2.1, BY = bf.P(0, 30).y + 0.6;
  const ball = asm('ball', root, { title: "落下的球", sub: `${M.MASS} kg,阻力 ${M.GAMMA} kg/s × v` });
  part(ball, new THREE.SphereGeometry(0.55, 40, 28), { tone: 'hi', name: "球", pos: [BX, BY, 0] });
  const fW = asm('weight', root, { title: "重量", sub: `mg = ${M.MASS * M.G} N,永遠如此` });
  const wArr = arrow(fW, 'ink', { r: 0.05, head: 0.3, headR: 0.15, name: "重量" });
  const fD = asm('drag', root, { title: "空氣阻力", sub: "γv:隨速度增大" });
  const dArr = arrow(fD, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "阻力" });
  const fN = asm('net', root, { title: "淨力", sub: "m dv/dt = mg − γv" });
  const nArr = arrow(fN, 'red', { r: 0.06, head: 0.32, headR: 0.17, name: "淨力" });
  const FS = 0.026;                                               // world units per newton
  mark("<i>mg</i>", () => V(BX + 0.42, BY - 1.4, 0));
  live('', () => V(BX + 0.42, BY + 0.6 + dragNow * FS, 0), () => dragNow > 8 ? "<i>γv</i>" : '');
  const vC = asm('speed', root, { title: "溶液", sub: `v = ${M.VT}(1 − e^(−${M.KF}t))` });
  curve(bf, vC, t => M.fall(t), 0, 20, { name: 'v(t)' });
  const vT = asm('tangent', root, { title: "變化率 dv/dt", sub: "斜率,由方程式決定" });
  const vRod = rod(vT), vDot = dot(vT, { pal: 'red' });
  const vL = asm('limit', root, { title: "終端速度", sub: `${M.VT} m/s:重量與阻力平衡` });
  dashes(bf, vL, [0, M.VT], [20, M.VT], { n: 26, pal: 'ink', tone: 'mid' });
  mark(`<i>v</i> = ${M.VT}`, () => bf.P(20, M.VT).add(V(0.7, 0, 0)));
  let dragNow = 0;

  // ---------- 1.2 · separable: circles ----------
  const bs = B.sep;
  const sF = asm('sepField', root, { title: "斜率場", sub: "dy/dx = −x/y" });
  slopeField(bs, sF, M.SEP, gridPts(range(-3, 3, 0.5), range(-3, 3, 0.5)).filter(([x, y]) => x || y), { len: 0.34 });
  const sC = asm('circles', root, { title: "等位曲線", sub: "x² + y² = r²:每個解都落在其中一條上" });
  const circ = r => Array.from({ length: 121 }, (_, i) => [r * Math.cos(i / 120 * 2 * Math.PI), r * Math.sin(i / 120 * 2 * Math.PI)]);
  for (const r of M.RADII.filter(r => r !== M.R_SEP)) path(bs, sC, circ(r), { pal: 'dark', tone: 'mid', r: 0.026 });
  path(bs, sC, circ(M.R_SEP).slice(60), { pal: 'dark', tone: 'mid', r: 0.026 });   // the lower half: angles π to 2π
  const sU = asm('upper', root, { title: "通過 (0, 2) 的解", sub: `y = √(4 − x²),−2 < x < 2` });
  curve(bs, sU, x => M.sepUpper(x), -1.999, 1.999, { pal: 'red', r: 0.045, name: "y = √(4 − x²)" });
  const sT = asm('sepTangent', root, { title: "這裡的斜率", sub: "−x/y:方程式的值" });
  const sRod = rod(sT, { pal: 'blue' }), sDot = dot(sT, { pal: 'red' });
  const sE = asm('sepEnds', root, { title: "終止處", sub: "在 (±2, 0),斜率為無限大" });
  for (const x of [-2, 2]) putAt(bs, dot(sE, { pal: 'blue', r: 0.1, name: `(${fmt(x)}, 0)` }), x, 0, 0.08);
  mark("<i>r</i> = 1", () => bs.P(0.71, 0.71).add(V(0.25, 0.15, 0)));
  mark("<i>r</i> = 3", () => bs.P(2.12, 2.12).add(V(0.3, 0.2, 0)));

  // ---------- 1.3 · linear: the family closes in on the particular solution ----------
  const bl = B.linear;
  const lF = asm('linField', root, { title: "斜率場", sub: "y′ = ½e^(t/3) − y/2" });
  slopeField(bl, lF, M.LIN, gridPts(range(0.25, 5.75, 0.5), range(-2.5, 4.5, 1)), { len: 0.4 });
  const lFam = asm('linFamily', root, { title: "通解", sub: "y = (3/5)e^(t/3) + Ce^(−t/2)" });
  for (const C of M.LIN_FAMILY) curve(bl, lFam, M.linSol(C), 0, 6, { pal: 'dark', tone: 'mid', r: 0.024 });
  const lP = asm('linPart', root, { title: "C = 0", sub: "y = (3/5)e^(t/3):每個解趨近的曲線" });
  curve(bl, lP, M.linPart, 0, 6, { pal: 'blue', r: 0.04, name: "特解" });
  const lLive = asm('linLive', root, { title: "其中一條", sub: "C 依序取遍它的各個值" });
  const lCurve = liveCurve(bl, lLive, { r: 0.045 }), lDot = dot(lLive, { pal: 'red' });
  live('', () => bl.P(0, M.linSol(linNow)(0)).add(V(-1.05, 0.05, 0)), () => `<i>C</i> = ${fmt(linNow)}`);
  let linNow = 0;

  // ---------- 1.4 · exact: level curves of ψ ----------
  const bx = B.exact;
  const xF = asm('exField', root, { title: "斜率場", sub: "−(2xy + 3)/(x² − 1)" });
  slopeField(bx, xF, M.EXACT, gridPts(range(-2.75, 2.75, 0.5), range(-3.5, 3.5, 0.5)), { len: 0.34 });
  const xFam = asm('exFamily', root, { title: "ψ 的等位曲線", sub: "x²y + 3x − y = C" });
  for (const C of M.EX_FAMILY) for (const [a, b] of [[-3, -1.001], [-0.999, 0.999], [1.001, 3]]) curve(bx, xFam, M.exactY(C), a, b, { pal: 'dark', tone: 'mid', r: 0.024 });
  const xA = asm('exAsym', root, { title: "x = ±1", sub: "在 N = x² − 1 = 0 處:曲線斷開" });
  for (const x of [-1, 1]) dashes(bx, xA, [x, -4], [x, 4], { n: 20, pal: 'ink', tone: 'mid' });
  const xP = asm('exPoint', root, { title: "通過 (2, 1)", sub: `ψ(2, 1) = ${M.EX_C0}:曲線 C = ${M.EX_C0}` });
  curve(bx, xP, M.exactY(M.EX_C0), 1.001, 3, { pal: 'blue', r: 0.04, name: "C = 9" });
  putAt(bx, dot(xP, { pal: 'blue', r: 0.1 }), ...M.EX_PT, 0.08);
  const xLive = asm('exLive', root, { title: "一條等位曲線", sub: "C 依序取遍它的各個值" });
  const xCurves = [[-3, -1.001], [-0.999, 0.999], [1.001, 3]].map(([a, b]) => ({ a, b, c: livePath(bx, xLive, { r: 0.042, n: 120 }) }));
  live('', () => bx.P(-2.6, 3.6), () => `<i>C</i> = ${fmt(exNow)}`);
  let exNow = 0;

  // ---------- 1.5 · uniqueness fails: y′ = 3y^(2/3) from (0, 0) ----------
  const bu = B.unique;
  const uF = asm('uniField', root, { title: "斜率場", sub: "y′ = 3y^(2/3):沿 y = 0 為水平" });
  slopeField(bu, uF, M.UNI, gridPts(range(-0.25, 2.75, 0.5), range(0, 7, 1)), { len: 0.34 });
  const uZ = asm('uniZero', root, { title: "y = 0", sub: "一個解:y′ = 0 = 3·0^(2/3)" });
  curve(bu, uZ, () => 0, -0.5, 3, { pal: 'blue', r: 0.045, name: "y = 0" });
  const uFam = asm('uniFamily', root, { title: "y = (t − a)³", sub: "在 0 等待,直到 t = a 才離開" });
  for (const a of M.UNI_A) curve(bu, uFam, M.uniSol(a), 0, 3, { pal: 'dark', tone: 'mid', r: 0.026 });
  const uLive = asm('uniLive', root, { title: "無限多個解中的另一個", sub: "a 在滑動;每一條都通過 (0, 0)" });
  const uCurve = livePath(bu, uLive, { r: 0.045 });
  putAt(bu, dot(uLive, { pal: 'red', r: 0.11, name: '(0, 0)' }), 0, 0, 0.09);
  live('', () => bu.P(2.3, 7.4), () => `<i>a</i> = ${fmt(uniNow)}`);
  let uniNow = 0;

  // ---------- 1.6 · Euler, improved Euler and RK4 against e^t ----------
  const bn = B.numeric;
  const nX = asm('numExact', root, { title: "真正的解", sub: "y = e^t" });
  curve(bn, nX, Math.exp, 0, 1, { name: "e^t", r: 0.04 });
  const meth = [['euler', "歐拉法", 'red', M.EULER], ['heun', "改良歐拉法", 'blue', M.HEUN], ['rk4', "龍格–庫塔法(RK4)", 'ink', M.RK]].map(([key, title, pal, pts]) => {
    const g = asm(key, root, { title, sub: `y(1) ≈ ${M[key === 'rk4' ? 'RK' : key.toUpperCase()][M.NUM_N][1].toFixed(5)}` });
    return { key, pts, path: livePath(bn, g, { pal, r: key === 'rk4' ? 0.02 : 0.032, n: 80 }), dots: pts.map(() => dot(g, { pal, r: 0.07 })) };
  });
  mark("<i>e</i> = 2.71828", () => bn.P(1, M.EXACT_1).add(V(1.0, 0.1, 0)));

  return {
    labels,
    update(s) {
      // opener
      const tc = M.fallT(M.clk(s, 'cover'));
      for (const { v0, c, d } of cCurves) { c.visible = tc > 0.05; if (c.visible) c.set(t => M.fall(t, v0), 0, tc); putAt(bc, d, tc, M.fall(tc, v0), 0.08); }
      // the ball: weight fixed, drag γv, net the difference; the speed's tangent
      const tf = M.fallT(M.clk(s, 'fall')), v = M.fall(tf);
      dragNow = M.GAMMA * v;
      setArrow(wArr, V(BX, BY - 0.55, 0.6), V(0, -M.MASS * M.G * FS, 0));
      setArrow(dArr, V(BX, BY + 0.55, 0.6), V(0, dragNow * FS, 0));
      setArrow(nArr, V(BX + 1.0, BY, 0.6), V(0, -(M.MASS * M.G - dragNow) * FS, 0));
      putAt(bf, vDot, tf, v, 0.08); setLineThrough(bf, vRod, tf, v, M.fallRate(v), tf - 3, tf + 3);
      // separable
      const xs = M.sepX(M.clk(s, 'sep')), ys = M.sepUpper(xs);
      putAt(bs, sDot, xs, ys, 0.09); setLineThrough(bs, sRod, xs, ys, M.SEP(xs, ys), xs - 0.6, xs + 0.6, 0.07);
      // linear
      linNow = M.linC(M.clk(s, 'linear'));
      lCurve.set(M.linSol(linNow), 0, 6); putAt(bl, lDot, 0, M.linSol(linNow)(0), 0.09);
      // exact
      exNow = M.exC(M.clk(s, 'exact'));
      for (const { a, b, c } of xCurves) c.set(runOf(bx, M.exactY(exNow), a, b));
      // uniqueness
      uniNow = M.uniA(M.clk(s, 'unique'));
      uCurve.set(runOf(bu, M.uniSol(uniNow), -0.5, 3));
      // numerical: each method steps out in turn
      const { k, w } = M.numPhase(M.clk(s, 'numeric'));
      meth.forEach((m, i) => {
        const shown = i < k ? M.NUM_N : i === k ? w * M.NUM_N : -1;
        const list = shown < 0 ? [] : m.pts.slice(0, Math.floor(shown) + 1);
        if (shown >= 0 && shown < M.NUM_N) { const j = Math.floor(shown), f = shown - j, [xa, ya] = m.pts[j], [xb, yb] = m.pts[j + 1]; list.push([xa + (xb - xa) * f, ya + (yb - ya) * f]); }
        m.path.set(list);
        m.dots.forEach((d, j) => { d.visible = j <= shown + 1e-9; if (d.visible) putAt(bn, d, ...m.pts[j], 0.08); });
      });
    },
  };
}
