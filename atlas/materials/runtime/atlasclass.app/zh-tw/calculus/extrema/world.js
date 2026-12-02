// The figure: sheets of graph paper standing in a row, one scene per idea (f with f′ and f″ beneath it, the Mean
// Value Theorem, a closed interval, sign charts, concavity, a function read off its derivative), then two solid
// problems (a fenced field, an open box) and an implicit curve. Each scene sits further along +x.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, setLineThrough, bars, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene stands (world x of its centre); pages.js aims the camera from these
const FU = 1.15, FS = 0.7, TU = 1.2;   // single f boards: unit and y-squash; two-board scenes: unit
export const SC = { stack: 0, mvt: 22, evt: 40, inc: 58, fdt: 76, cand: 94, conc: 112, sdt: 130, read: 148, fence: 168, box: 192, impl: 214 };

const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

// a kit board whose y is drawn sy times as tall as x (f′ and f″ run larger than f; areas and volumes much larger).
// Everything takes math (x, y); B.labels are its ticks, axis names and a title above the sheet.
function plot(parent, { at, x: [x0, x1], y: [y0, y1], unit = 1, sy = 1, grid = [1, 1], ticks = grid, title, xName = 'x', yName = 'y', xTicks = true }) {
  const B = Object.assign(graphBoard(parent, { at, x: [x0, x1], y: [y0, y1], unit: [unit, unit * sy], grid, ticks }), { sy });
  B.labels = [...B.tickLabels({ xName, yName, xTicks }), ...(title ? [{ cls: 'board', html: title, at: () => B.P(x0, y1).add(V(-0.3, 0.62, 0)) }] : [])];
  return B;
}
// a short tangent of world length about 2L at (x, fn(x))
const tangentAt = (B, m, fn, dfn, x, L = 1.1) => { const s = dfn(x), half = L / B.unit / Math.hypot(1, s * B.sy); setLineThrough(B, m, x, fn(x), s, Math.max(x - half, B.x0), Math.min(x + half, B.x1)); };
// world heights of math y = 0 for boards stacked bottom to top: [{ y: [y0, y1], sy }], a gap between sheets
const column = (unit, gap, ...bs) => { let top = 0; return bs.map(({ y: [y0, y1], sy }, i) => { const at = (i ? top + gap : 0) - y0 * sy * unit; top = at + y1 * sy * unit; return at; }); };
// a vertical guide through a set of boards at math x
const guide = (parent, Bs, x, color = COLOR.lo) => lines(parent, Bs.flatMap(B => [...B.P(x, B.y0, 0.004).toArray(), ...B.P(x, B.y1, 0.004).toArray()]), color);
const pos = (fn, a, b, B, parent, pal) => { const r = region(B, parent, { pal, opacity: 0.22 }); r.set(() => 0, x => Math.max(fn(x), 0), a, b); return r; };
const neg = (fn, a, b, B, parent, pal) => { const r = region(B, parent, { pal, opacity: 0.22 }); r.set(x => Math.min(fn(x), 0), () => 0, a, b); return r; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // ---------- opener and 5.8: f, f′, f″ stacked, one x shared ----------
  const X0 = SC.stack, U = 1.1, [yDD, yD, yF] = column(U, 1.5, { y: [-12, 12], sy: 0.12 }, { y: [-4, 6], sy: 0.3 }, { y: [-1, 6.5], sy: 0.45 });
  const sF = plot(root, { at: [X0 - 2 * U, yF, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: U, sy: 0.45, grid: [0.5, 1], ticks: [1, 2], title: "<i>y</i> = <i>f</i>(<i>x</i>)" });
  const sD = plot(root, { at: [X0 - 2 * U, yD, 0], x: [-0.5, 4.5], y: [-4, 6], unit: U, sy: 0.3, grid: [0.5, 2], ticks: [1, 2], title: "<i>y</i> = <i>f</i> ′(<i>x</i>)" });
  const sDD = plot(root, { at: [X0 - 2 * U, yDD, 0], x: [-0.5, 4.5], y: [-12, 12], unit: U, sy: 0.12, grid: [0.5, 6], ticks: [1, 6], title: "<i>y</i> = <i>f</i> ″(<i>x</i>)" });
  labels.push(...sF.labels, ...sD.labels, ...sDD.labels);
  const gSF = asm('stackF', root, { title: "函數 f", sub: "f(x) = x³ − 6x² + 9x + 1" });
  curve(sF, gSF, M.f, -0.5, 4.5, { name: "f 的圖形" });
  for (const [x, y] of [M.MAX, M.MIN]) putAt(sF, dot(gSF, { name: "極值" }), x, y);
  putAt(sF, dot(gSF, { pal: 'blue', name: "反曲點" }), ...M.INFL);
  const gSD = asm('stackD', root, { title: "它的導函數 f′", sub: "f′(x) = 3x² − 12x + 9:f 的斜率" });
  curve(sD, gSD, M.df, -0.5, 4.5, { name: "f′ 的圖形" });
  for (const x of [M.C1, M.C2]) putAt(sD, dot(gSD, { name: "f′ 的零點" }), x, 0);
  putAt(sD, dot(gSD, { pal: 'blue', name: "f′ 的最低點" }), M.XI, M.df(M.XI));
  const gSDD = asm('stackDD', root, { title: "它的二階導函數 f″", sub: "f″(x) = 6x − 12:f′ 的斜率" });
  curve(sDD, gSDD, M.d2f, -0.5, 4.5, { name: "f″ 的圖形" });
  putAt(sDD, dot(gSDD, { pal: 'blue', name: "f″ 的零點" }), M.XI, 0);
  for (const x of [M.C1, M.XI, M.C2]) guide(root, [sF, sD, sDD], x);
  const gSN = asm('stackNow', root, { title: "一個 x,三個高度", sub: "每張圖的斜率,就是下一張圖的高度" });
  const sTan = rod(gSN, { name: "f 的切線" }), sTan2 = rod(gSN, { name: "f′ 的切線", pal: 'blue' });
  const sDots = [sF, sD, sDD].map(() => dot(gSN, { pal: 'red', name: "現在" }));
  const sNow = lines(gSN, [0, 0, 0, 0, 1, 0], COLOR.red);
  sNow.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);

  // ---------- 5.1 the Mean Value Theorem ----------
  const X1 = SC.mvt;
  const mB = plot(root, { at: [X1 - 2 * FU, FU * FS, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: FU, sy: FS, grid: [0.5, 0.5], ticks: [1, 1] });
  labels.push(...mB.labels);
  const gMF = asm('mvtF', root, { title: "f 在 [0, 4] 上", sub: "在 [0, 4] 上連續,在 (0, 4) 上可微" });
  curve(mB, gMF, M.f, -0.5, 4.5, { name: "f 的圖形" });
  const gMS = asm('secant', root, { title: "割線", sub: `從 (0, ${M.f(0)}) 到 (4, ${M.f(4)}):斜率 ${M.MS}` });
  setRod(rod(gMS, { pal: 'blue', name: "割線", r: 0.03 }), mB.P(M.MA, M.f(M.MA), 0.05), mB.P(M.MB, M.f(M.MB), 0.05));
  for (const x of [M.MA, M.MB]) putAt(mB, dot(gMS, { pal: 'blue', name: "端點" }), x, M.f(x));
  const gMC = asm('mvtC', root, { title: "c 的兩個值", sub: "切線與割線平行之處" });
  for (const c of M.MC) { putAt(mB, dot(gMC, { name: 'c' }), c, M.f(c)); const m = rod(gMC, { pal: 'blue', r: 0.018, name: "平行的切線" }); tangentAt(mB, m, M.f, M.df, c, 1.0); }
  const gMR = asm('rolle', root, { title: "羅爾定理", sub: "f(0) = f(3) = 1,所以在其間某處 f′(c) = 0" });
  setRod(rod(gMR, { pal: 'dark', r: 0.018, name: "水平弦" }), mB.P(M.RA, M.f(M.RA), 0.05), mB.P(M.RB, M.f(M.RB), 0.05));
  { const m = rod(gMR, { pal: 'dark', r: 0.018, name: "水平切線" }); tangentAt(mB, m, M.f, M.df, M.C1, 0.8); }
  const gMT = asm('mvtTan', root, { title: "滑動的切線", sub: "它的斜率是 f′(x)" });
  const mTan = rod(gMT, { name: "切線" }), mDot = dot(gMT, { pal: 'red', name: "點電荷" });
  M.MC.forEach((c, i) => mark(`<i>c</i><sub>${i + 1}</sub>`, () => mB.P(c, M.f(c)).add(V(0.05, i ? -0.42 : 0.42, 0))));

  // ---------- 5.2 a closed interval: the Extreme Value Theorem ----------
  const X2 = SC.evt;
  const eB = plot(root, { at: [X2 - 2 * FU, FU * FS, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: FU, sy: FS, grid: [0.5, 0.5], ticks: [1, 1] });
  labels.push(...eB.labels);
  const gEI = asm('interval', root, { title: "閉區間", sub: `[${M.EA}, ${M.EB}],包含端點` });
  region(eB, gEI, { pal: 'blue', opacity: 0.1 }).set(() => eB.y0, () => eB.y1, M.EA, M.EB);
  curve(eB, gEI, M.f, M.EA, M.EB, { name: "區間上的 f", r: 0.045 });
  for (const x of [M.EA, M.EB]) putAt(eB, dot(gEI, { name: "端點" }), x, M.f(x));
  const gEO = asm('outside', root, { title: "區間之外", sub: "f 持續延伸:在全體實數上沒有絕對最大值" });
  curve(eB, gEO, M.f, -0.5, M.EA, { pal: 'dark', tone: 'lo', r: 0.022, name: "區間外的 f" });
  curve(eB, gEO, M.f, M.EB, 4.5, { pal: 'dark', tone: 'lo', r: 0.022, name: "區間外的 f" });
  const gEC = asm('crit', root, { title: "臨界點", sub: "f′(x) = 0 於 x = 1 與 x = 3" });
  for (const x of [M.C1, M.C2]) { putAt(eB, dot(gEC, { pal: 'red', name: "臨界點" }), x, M.f(x)); tangentAt(eB, rod(gEC, { pal: 'red', r: 0.02, name: "水平切線" }), M.f, M.df, x, 0.7); }
  const gEL = asm('level', root, { title: "下降的水平線", sub: "第一個碰到的高度是最大值;最後一個是最小值" });
  const eLvl = rod(gEL, { pal: 'blue', r: 0.022, name: "水平線" });
  mark("絕對最大值", () => eB.P(M.C1, M.f(M.C1)).add(V(0, 0.45, 0)));
  mark("絕對最小值", () => eB.P(M.C2, M.f(M.C2)).add(V(0, -0.45, 0)));

  // ---------- 5.3 increasing and decreasing: f over f′ ----------
  const X3 = SC.inc;
  const [yID, yIF] = column(TU, 1.6, { y: [-4, 6], sy: 0.3 }, { y: [-1, 6.5], sy: 0.5 });
  const iF = plot(root, { at: [X3 - 2 * TU, yIF, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: TU, sy: 0.5, grid: [0.5, 1], ticks: [1, 2], title: "<i>y</i> = <i>f</i>(<i>x</i>)" });
  const iD = plot(root, { at: [X3 - 2 * TU, yID, 0], x: [-0.5, 4.5], y: [-4, 6], unit: TU, sy: 0.3, grid: [0.5, 2], ticks: [1, 2], title: "<i>y</i> = <i>f</i> ′(<i>x</i>)" });
  labels.push(...iF.labels, ...iD.labels);
  const gIU = asm('incr', root, { title: "遞增", sub: "f′ > 0 於 (−∞, 1) 與 (3, ∞)" });
  curve(iF, gIU, M.f, -0.5, M.C1, { pal: 'blue', name: "f 上升" }); curve(iF, gIU, M.f, M.C2, 4.5, { pal: 'blue', name: "f 上升" });
  pos(M.df, -0.5, 4.5, iD, gIU, 'blue');
  const gID = asm('decr', root, { title: "遞減", sub: "在 (1, 3) 上 f′ < 0" });
  curve(iF, gID, M.f, M.C1, M.C2, { pal: 'red', name: "f 下降" });
  neg(M.df, -0.5, 4.5, iD, gID, 'red');
  const gIDf = asm('incD', root, { title: "導函數 f′", sub: "f′(x) = 3(x − 1)(x − 3)" });
  curve(iD, gIDf, M.df, -0.5, 4.5, { name: "f′ 的圖形" });
  for (const x of [M.C1, M.C2]) { guide(root, [iF, iD], x); putAt(iD, dot(gIDf, { name: "f′ 的零點" }), x, 0); }
  const gIN = asm('incNow', root, { title: "斜率與正負號", sub: "切線的斜率就是 f′ 的高度" });
  const iTan = rod(gIN, { name: "切線" }), iDot = dot(gIN, { pal: 'red', name: "在 f 上" }), iDot2 = dot(gIN, { pal: 'red', name: "在 f′ 上" });
  [[0.25, '+'], [2, '−'], [3.85, '+']].forEach(([x, s]) => mark(s, () => iD.P(x, s === '+' ? 2.6 : -2.6), 'vec' + (s === '+' ? ' blue' : ' red')));

  // ---------- 5.4 the first derivative test: g over g′ ----------
  const X4 = SC.fdt;
  const [yGD, yGG] = column(1.1, 1.6, { y: [-3, 3], sy: 0.55 }, { y: [-3.5, 2.5], sy: 0.65 });
  const fG = plot(root, { at: [X4 - 1.6 * 1.1, yGG, 0], x: [-1.25, 4.5], y: [-3.5, 2.5], unit: 1.1, sy: 0.65, grid: [0.5, 0.5], ticks: [1, 1], title: "<i>y</i> = <i>g</i>(<i>x</i>)" });
  const fD = plot(root, { at: [X4 - 1.6 * 1.1, yGD, 0], x: [-1.25, 4.5], y: [-3, 3], unit: 1.1, sy: 0.55, grid: [0.5, 1], ticks: [1, 1], title: "<i>y</i> = <i>g</i> ′(<i>x</i>)" });
  labels.push(...fG.labels, ...fD.labels);
  const gFG = asm('fdtG', root, { title: "函數 g", sub: "g(x) = (x⁴ − 4x³)/9" });
  curve(fG, gFG, M.g, -1.25, M.G3, { pal: 'red', name: "g 下降" }); curve(fG, gFG, M.g, M.G3, 4.5, { pal: 'blue', name: "g 上升" });
  const gFD = asm('fdtD', root, { title: "它的導函數 g′", sub: "g′(x) = 4x²(x − 3)/9" });
  curve(fD, gFD, M.dg, -1.25, 4.5, { name: "g′ 的圖形" });
  neg(M.dg, -1.25, 4.5, fD, gFD, 'red'); pos(M.dg, -1.25, 4.5, fD, gFD, 'blue');
  const gF0 = asm('shelf', root, { title: "x = 0:正負號不變", sub: "g′ 碰到零後仍為負:不是極值" });
  putAt(fG, dot(gF0, { name: "切線水平,仍在下降" }), M.G0, M.g(M.G0)); putAt(fD, dot(gF0, { name: "碰到零" }), M.G0, 0);
  tangentAt(fG, rod(gF0, { pal: 'dark', r: 0.02, name: "水平切線" }), M.g, M.dg, M.G0, 0.7);
  const gF3 = asm('fdtMin', root, { title: "x = 3:由 − 變 +", sub: "g′ 由負變正:相對最小值" });
  putAt(fG, dot(gF3, { name: "相對最小值" }), M.G3, M.g(M.G3)); putAt(fD, dot(gF3, { name: "穿過零" }), M.G3, 0);
  tangentAt(fG, rod(gF3, { pal: 'dark', r: 0.02, name: "水平切線" }), M.g, M.dg, M.G3, 0.7);
  for (const x of [M.G0, M.G3]) guide(root, [fG, fD], x);
  const gFN = asm('fdtNow', root, { title: "斜率與正負號", sub: "切線的斜率就是 g′ 的高度" });
  const fTan = rod(gFN, { name: "切線" }), fDot = dot(gFN, { pal: 'red', name: "在 g 上" }), fDot2 = dot(gFN, { pal: 'red', name: "在 g′ 上" });
  [[-0.65, '−'], [1.5, '−'], [3.9, '+']].forEach(([x, s]) => mark(s, () => fD.P(x, s === '+' ? 2.2 : -2.4), 'vec' + (s === '+' ? ' blue' : ' red')));
  mark("相對最小值", () => fG.P(M.G3, M.g(M.G3)).add(V(0, -0.42, 0)));
  mark("不是極值", () => fG.P(M.G0, M.g(M.G0)).add(V(0.4, 0.55, 0)));

  // ---------- 5.5 the candidates test on [0, π] ----------
  const X5 = SC.cand;
  const cB = plot(root, { at: [X5 - 1.9, 0, 0], x: [-0.3, 3.6], y: [-1.2, 3.6], unit: 1.2, grid: [0.25, 0.25], ticks: [1, 1] });
  labels.push(...cB.labels);
  const gCH = asm('candH', root, { title: "h 在 [0, π] 上", sub: "h(x) = x − 2 sin x" });
  curve(cB, gCH, M.h, M.HA, M.HB, { name: "h 的圖形", r: 0.04 });
  curve(cB, gCH, M.h, -0.3, M.HA, { pal: 'dark', tone: 'lo', r: 0.02, name: "之外" }); curve(cB, gCH, M.h, M.HB, 3.6, { pal: 'dark', tone: 'lo', r: 0.02, name: "之外" });
  const gCC = asm('candidates', root, { title: "候選點", sub: "兩個端點與臨界點 π/3" });
  bars(cB, gCC, 3, { pal: 'blue', depth: 0.1, opacity: 0.6 }).set(M.HCAND.map(([x, y]) => [x - 0.07, x + 0.07, y]));
  M.HCAND.forEach(([x, y]) => putAt(cB, dot(gCC, { name: "候選函數" }), x, y));
  const gCN = asm('candNow', root, { title: "滑動的切線", sub: "h′(x) = 1 − 2 cos x" });
  const cTan = rod(gCN, { name: "切線" }), cDot = dot(gCN, { pal: 'red', name: "點電荷" });
  mark("絕對最大值", () => cB.P(M.HB, M.h(M.HB)).add(V(-0.1, 0.42, 0)));
  mark("絕對最小值", () => cB.P(M.HC, M.h(M.HC)).add(V(0.0, -0.42, 0)));
  mark('π/3', () => cB.P(M.HC, 0).add(V(0, 0.28, 0)));
  mark('π', () => cB.P(M.HB, 0).add(V(0.3, -0.25, 0)));

  // ---------- 5.6 concavity: f over f″ ----------
  const X6 = SC.conc;
  const [yKD, yKF] = column(TU, 1.6, { y: [-12, 12], sy: 0.13 }, { y: [-1, 6.5], sy: 0.5 });
  const kF = plot(root, { at: [X6 - 2 * TU, yKF, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: TU, sy: 0.5, grid: [0.5, 1], ticks: [1, 2], title: "<i>y</i> = <i>f</i>(<i>x</i>)" });
  const kD = plot(root, { at: [X6 - 2 * TU, yKD, 0], x: [-0.5, 4.5], y: [-12, 12], unit: TU, sy: 0.13, grid: [0.5, 3], ticks: [1, 6], title: "<i>y</i> = <i>f</i> ″(<i>x</i>)" });
  labels.push(...kF.labels, ...kD.labels);
  const gKF = asm('concF', root, { title: "函數 f", sub: "先下凹,再上凹" });
  curve(kF, gKF, M.f, -0.5, M.XI, { pal: 'red', name: "下凹" }); curve(kF, gKF, M.f, M.XI, 4.5, { pal: 'blue', name: "上凹" });
  const gKI = asm('inflect', root, { title: "反曲點", sub: `(${M.INFL[0]}, ${M.INFL[1]}):f″ 改變正負號` });
  putAt(kF, dot(gKI, { name: "反曲點" }), ...M.INFL); putAt(kD, dot(gKI, { name: "f″ 的零點" }), M.XI, 0);
  guide(root, [kF, kD], M.XI);
  const gKD = asm('concD', root, { title: "二階導函數 f″", sub: "f″(x) = 6x − 12" });
  curve(kD, gKD, M.d2f, -0.5, 4.5, { name: "f″ 的圖形" });
  neg(M.d2f, -0.5, 4.5, kD, gKD, 'red'); pos(M.d2f, -0.5, 4.5, kD, gKD, 'blue');
  const gKN = asm('concNow', root, { title: "切線與間距", sub: "凹向上:曲線位於切線上方" });
  const kTan = rod(gKN, { name: "切線" }), kDot = dot(gKN, { pal: 'red', name: "在 f 上" }), kDot2 = dot(gKN, { pal: 'red', name: "在 f″ 上" });
  const kUp = region(kF, gKN, { pal: 'blue', opacity: 0.3 }), kDn = region(kF, gKN, { pal: 'red', opacity: 0.3 });
  mark("下凹", () => kF.P(1.15, -0.55)); mark("上凹", () => kF.P(2.85, 5.9));

  // ---------- 5.7 the second derivative test ----------
  const X7 = SC.sdt;
  const dB = plot(root, { at: [X7 - 2 * FU, FU * FS, 0], x: [-0.5, 4.5], y: [-1, 6.5], unit: FU, sy: FS, grid: [0.5, 0.5], ticks: [1, 1] });
  labels.push(...dB.labels);
  const gDF = asm('sdtF', root, { title: "函數 f", sub: "臨界點在 x = 1 與 x = 3" });
  curve(dB, gDF, M.f, -0.5, 4.5, { name: "f 的圖形" });
  const cap = c => x => M.f(c) + M.d2f(c) * (x - c) ** 2 / 2;
  const gDX = asm('sdtCrit', root, { title: "蓋形與杯形", sub: "f″(1) = −6 < 0:最大值 · f″(3) = 6 > 0:最小值" });
  for (const c of [M.C1, M.C2]) { putAt(dB, dot(gDX, { name: "臨界點" }), c, M.f(c)); curve(dB, gDX, cap(c), c - 0.75, c + 0.75, { pal: 'dark', r: 0.022, name: c === M.C1 ? "帽形:f″ < 0" : "杯形:f″ > 0" }); }
  const gDN = asm('sdtNow', root, { title: "彎曲的拋物線", sub: "在此處與 f、f′、f″ 都吻合的拋物線" });
  const dPar = liveCurve(dB, gDN, { name: "吻合的拋物線", pal: 'red' }), dDot = dot(gDN, { pal: 'red', name: "點電荷" });
  mark("相對最大值", () => dB.P(M.C1, M.f(M.C1)).add(V(0, 0.5, 0)));
  mark("相對最小值", () => dB.P(M.C2, M.f(M.C2)).add(V(0, -0.5, 0)));

  // ---------- 5.9 reading p from the graph of p′ ----------
  const X9 = SC.read;
  const [yRD, yRF] = column(1.15, 1.6, { y: [-3, 3], sy: 0.5 }, { y: [-0.5, 3.5], sy: 0.9 });
  const rF = plot(root, { at: [X9 - 1.9 * 1.15, yRF, 0], x: [M.PX0, M.PX1], y: [-0.5, 3.5], unit: 1.15, sy: 0.9, grid: [0.5, 0.5], ticks: [1, 1], title: "<i>y</i> = <i>p</i>(<i>x</i>),且 <i>p</i>(0) = 1" });
  const rD = plot(root, { at: [X9 - 1.9 * 1.15, yRD, 0], x: [M.PX0, M.PX1], y: [-3, 3], unit: 1.15, sy: 0.5, grid: [0.5, 1], ticks: [1, 1], title: "已知:<i>y</i> = <i>p</i> ′(<i>x</i>)" });
  labels.push(...rF.labels, ...rD.labels);
  const gRD = asm('readD', root, { title: "p′ 的圖形", sub: "我們只知道這些,以及 p(0) = 1" });
  curve(rD, gRD, M.dp, M.PX0, M.PX1, { name: "p′ 的圖形" });
  neg(M.dp, M.PX0, M.PX1, rD, gRD, 'red'); pos(M.dp, M.PX0, M.PX1, rD, gRD, 'blue');
  const gRF = asm('readF', root, { title: "由斜率描出的 p", sub: "p′ > 0 處上升,p′ 上升處向上彎" });
  curve(rF, gRF, M.p, M.PX0, M.PX1, { pal: 'base', tone: 'faint', r: 0.02, name: "p 的圖形" });
  const rTrace = liveCurve(rF, gRF, { pal: 'ink', r: 0.035, name: "p 的圖形" });
  const gRK = asm('readKey', root, { title: "p′ 轉向之處", sub: "p′ 在 1 有最大值,在 3 有最小值:p 有反曲點" });
  for (const x of [1, 3]) { putAt(rF, dot(gRK, { pal: 'blue', name: "反曲點" }), x, M.p(x)); putAt(rD, dot(gRK, { pal: 'blue', name: "p′ 的轉折點" }), x, M.dp(x)); }
  putAt(rF, dot(gRK, { name: "相對最小值" }), 0, M.p(0)); putAt(rD, dot(gRK, { name: "過零點" }), 0, 0);
  for (const x of [0, 1, 3]) guide(root, [rF, rD], x);
  const gRN = asm('readNow', root, { title: "高度變成斜率", sub: "p′ 的高度就是 p 的斜率" });
  const rTan = rod(gRN, { name: "切線" }), rDot = dot(gRN, { pal: 'red', name: "在 p 上" }), rDot2 = dot(gRN, { pal: 'red', name: "在 p′ 上" });
  mark("相對最小值", () => rF.P(0, M.p(0)).add(V(0, -0.4, 0)));

  // ---------- 5.10 a fenced field along a river ----------
  const X10 = SC.fence, S10 = 1 / 12;    // 1 world unit = 12 m
  const gFR = asm('river', root, { title: "河流", sub: "第四邊不需要圍籬" });
  part(gFR, box(10, 0.03, 0.9, 0.01), { pal: 'blue', tone: 'lo', pos: [X10, 0.015, -0.7], name: "河流" });
  const gFF = asm('field', root, { title: "田地", sub: "A = x(120 − 2x)" });
  const fieldM = part(gFF, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', mat: shadeMat('blue', { opacity: 0.25 }), tone: 'faint', name: "電場" });
  const gFE = asm('fence', root, { title: "圍籬", sub: `三邊共 ${M.FENCE} m` });
  const rails = [0, 1, 2].map(() => part(gFE, new THREE.BoxGeometry(1, 1, 1), { pal: 'paper', tone: 'hi', name: "圍籬" }));
  const posts = [0, 1, 2, 3].map(() => part(gFE, cyl(0.05, 0.42, 14), { pal: 'ink', tone: 'hi', name: "支柱" }));
  const aB = plot(root, { at: [X10 - 2.4, 0.9, -2.6], x: [0, 60], y: [0, 2000], unit: 0.08, sy: 0.0275, grid: [5, 250], ticks: [10, 500], yName: "<i>A</i> (m²)", title: "面積 <i>A</i>(<i>x</i>)" });
  labels.push(...aB.labels);
  const gFA = asm('areaGraph', root, { title: "面積與 x 的關係", sub: "兩端為零,中間最大" });
  curve(aB, gFA, M.area, 0, 60, { name: 'A(x)', r: 0.03 });
  putAt(aB, dot(gFA, { name: "最大值" }), M.FX, M.FAREA);
  const aDot = dot(gFA, { pal: 'red', name: "現在" }), aTan = rod(gFA, { name: "切線" });
  const fz = -0.25;   // the river bank
  labels.push({ cls: 'vec', html: "<i>x</i>", at: () => fenceAt.side }, { cls: 'vec', html: "120 − 2<i>x</i>", at: () => fenceAt.front });
  const fenceAt = { side: V(), front: V() };

  // ---------- 5.11 an open box from a square sheet ----------
  const X11 = SC.box, S11 = 1 / 6;     // 1 world unit = 6 cm
  const Z11 = 0.6, half = M.SHEET * S11 / 2;
  const gBS = asm('sheet', root, { title: "紙板", sub: `${M.SHEET} cm 的正方形;從每個角剪掉邊長為 x 的正方形` });
  lines(gBS, [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].flatMap(([a, b, c, d]) => [X11 + a * half, 0.004, Z11 + b * half, X11 + c * half, 0.004, Z11 + d * half]), COLOR.mid);
  const cuts = [0, 1, 2, 3].map(() => part(gBS, new THREE.BoxGeometry(1, 1, 1), { pal: 'red', mat: shadeMat('red', { opacity: 0.35 }), tone: 'faint', name: "剪去的正方形" }));
  const gBB = asm('box', root, { title: "盒子", sub: "V = x(30 − 2x)²" });
  const base = part(gBB, new THREE.BoxGeometry(1, 1, 1), { pal: 'paper', tone: 'hi', name: "鹼基" });
  const walls = [0, 1, 2, 3].map(() => part(gBB, new THREE.BoxGeometry(1, 1, 1), { pal: 'paper', tone: 'hi', name: "邊" }));
  const vB = plot(root, { at: [X11 - 2.5, 2.6, -3.2], x: [0, 15], y: [0, 2200], unit: 0.33, sy: 0.0055, grid: [1, 250], ticks: [3, 500], yName: "<i>V</i> (cm³)", title: "體積 <i>V</i>(<i>x</i>)" });
  labels.push(...vB.labels);
  const gBV = asm('volGraph', root, { title: "體積與 x 的關係", sub: "在 x = 0 與 x = 15 時為零" });
  curve(vB, gBV, M.vol, 0, 15, { name: 'V(x)', r: 0.03 });
  putAt(vB, dot(gBV, { name: "最大值" }), M.BX, M.BVOL);
  const vDot = dot(gBV, { pal: 'red', name: "現在" }), vTan = rod(gBV, { name: "切線" });
  const boxAt = { h: V(), w: V() };
  labels.push({ cls: 'vec', html: "<i>x</i>", at: () => boxAt.h }, { cls: 'vec', html: "30 − 2<i>x</i>", at: () => boxAt.w });

  // ---------- 5.12 an implicit curve ----------
  const X12 = SC.impl;
  const pB = plot(root, { at: [X12, 0, 0], x: [-3, 3], y: [-3, 3], grid: [0.5, 0.5], ticks: [1, 1] });
  labels.push(...pB.labels);
  const gPC = asm('implC', root, { title: "曲線", sub: "x² − xy + y² = 3" });
  { const pts = Array.from({ length: 240 }, (_, i) => pB.P(...M.ICURVE(i / 240 * 2 * Math.PI), 0.03));
    part(gPC, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), 480, 0.035, 16), { pal: 'ink', tone: 'hi', name: "曲線" }); }
  const gPH = asm('implH', root, { title: "水平切線", sub: "在 y = 2x 處 dy/dx = 0:(1, 2) 與 (−1, −2)" });
  setRod(rod(gPH, { pal: 'dark', r: 0.015, name: "y = 2x" }), pB.P(-1.5, -3, 0.02), pB.P(1.5, 3, 0.02));
  for (const [x, y] of [M.HTOP, M.HBOT]) { putAt(pB, dot(gPH, { pal: 'blue', name: "水平切線" }), x, y); setRod(rod(gPH, { pal: 'blue', r: 0.022, name: "切線" }), pB.P(x - 0.7, y, 0.05), pB.P(x + 0.7, y, 0.05)); }
  const gPV = asm('implV', root, { title: "垂直切線", sub: "在 x = 2y 處 dy/dx 不存在:(2, 1) 與 (−2, −1)" });
  setRod(rod(gPV, { pal: 'dark', r: 0.015, name: "x = 2y" }), pB.P(-3, -1.5, 0.02), pB.P(3, 1.5, 0.02));
  for (const [x, y] of [M.VR, M.VL]) { putAt(pB, dot(gPV, { pal: 'red', name: "鉛直切線" }), x, y); setRod(rod(gPV, { pal: 'red', r: 0.022, name: "切線" }), pB.P(x, y - 0.7, 0.05), pB.P(x, y + 0.7, 0.05)); }
  const gPN = asm('implNow', root, { title: "繞行的點", sub: "它的切線斜率為 (y − 2x)/(2y − x)" });
  const pTan = rod(gPN, { name: "切線" }), pDot = dot(gPN, { pal: 'red', name: "點電荷" });
  mark("<i>y</i> = 2<i>x</i>", () => pB.P(1.5, 3).add(V(0.35, -0.2, 0))); mark("<i>x</i> = 2<i>y</i>", () => pB.P(3, 1.5).add(V(-0.1, 0.3, 0)));
  mark('(1, 2)', () => pB.P(1, 2).add(V(-0.45, 0.3, 0))); mark('(2, 1)', () => pB.P(2, 1).add(V(0.45, 0, 0)));

  // ---------- per frame ----------
  const setLine = (l, pts) => { const a = l.geometry.attributes.position; pts.forEach((q, i) => a.setXYZ(i, q.x, q.y, q.z)); a.needsUpdate = true; l.geometry.computeBoundingSphere(); };
  const place = (m, x, y, z, sx, sy, sz) => { m.position.set(x, y, z); m.scale.set(sx, sy, sz); };
  function update(s) {
    const c = s.c;
    // stack
    { const x = M.stackX(c);
      putAt(sF, sDots[0], x, M.f(x)); putAt(sD, sDots[1], x, M.df(x)); putAt(sDD, sDots[2], x, M.d2f(x));
      tangentAt(sF, sTan, M.f, M.df, x, 0.9); tangentAt(sD, sTan2, M.df, M.d2f, x, 0.7);
      sDots[1].visible = sTan2.visible = M.df(x) <= sD.y1;
      setLine(sNow, [sF.P(x, M.f(x), 0.01), sDD.P(x, Math.max(Math.min(M.d2f(x), 12), -12), 0.01)]); }
    // mvt
    { const x = M.mvtX(c); putAt(mB, mDot, x, M.f(x)); tangentAt(mB, mTan, M.f, M.df, x, 1.3); }
    // evt
    { const y = M.evtY(c); setRod(eLvl, eB.P(M.EA, y, 0.06), eB.P(M.EB, y, 0.06)); }
    // inc
    { const x = M.incX(c); putAt(iF, iDot, x, M.f(x)); putAt(iD, iDot2, x, M.df(x)); tangentAt(iF, iTan, M.f, M.df, x, 0.9); iDot2.visible = M.df(x) <= iD.y1; }
    // fdt
    { const x = M.fdtX(c); putAt(fG, fDot, x, M.g(x)); putAt(fD, fDot2, x, M.dg(x)); tangentAt(fG, fTan, M.g, M.dg, x, 0.9); fDot2.visible = M.dg(x) <= fD.y1; }
    // cand
    { const x = M.candX(c); putAt(cB, cDot, x, M.h(x)); tangentAt(cB, cTan, M.h, M.dh, x, 1.0); }
    // conc
    { const x = M.concX(c), y = M.f(x), s1 = M.df(x), L = u => y + s1 * (u - x), a = Math.max(x - 0.8, -0.5), b = Math.min(x + 0.8, 4.5);
      putAt(kF, kDot, x, y); putAt(kD, kDot2, x, M.d2f(x)); setLineThrough(kF, kTan, x, y, s1, a, b);
      const up = M.d2f(x) > 0; kUp.visible = up; kDn.visible = !up;
      (up ? kUp : kDn).set(u => Math.min(M.f(u), L(u)), u => Math.max(M.f(u), L(u)), a, b); kUp.visible = up; kDn.visible = !up; }
    // sdt
    { const x = M.sdtX(c), q = u => M.f(x) + M.df(x) * (u - x) + M.d2f(x) * (u - x) ** 2 / 2;
      let w = 1.1; while (w > 0.2 && [-1, -0.5, 0.5, 1].some(k => q(x + k * w) < dB.y0 || q(x + k * w) > dB.y1)) w -= 0.05;
      putAt(dB, dDot, x, M.f(x)); dPar.set(q, x - w, x + w); }
    // read
    { const x = M.readX(c);
      rTrace.set(M.p, M.PX0, Math.max(x, M.PX0 + 1e-3)); putAt(rF, rDot, x, M.p(x)); putAt(rD, rDot2, x, M.dp(x)); tangentAt(rF, rTan, M.p, M.dp, x, 0.8); }
    // fence
    { const x = M.fenceX(c), d = x * S10, w = (M.FENCE - 2 * x) * S10, z1 = fz + d, xl = X10 - w / 2, xr = X10 + w / 2, H = 0.06, Y = 0.26;
      place(fieldM, X10, 0.01, fz + d / 2, w, 0.02, d);
      place(rails[0], xl, Y, fz + d / 2, H, 0.05, d); place(rails[1], xr, Y, fz + d / 2, H, 0.05, d); place(rails[2], X10, Y, z1, w, 0.05, H);
      [[xl, fz], [xr, fz], [xl, z1], [xr, z1]].forEach(([px, pz], i) => posts[i].position.set(px, 0.21, pz));
      fenceAt.side.set(xl - 0.25, 0.35, fz + d / 2); fenceAt.front.set(X10, 0.55, z1 + 0.1);
      putAt(aB, aDot, x, M.area(x)); tangentAt(aB, aTan, M.area, M.darea, x, 0.8); }
    // box
    { const x = M.boxX(c), b = (M.SHEET - 2 * x) * S11, hh = x * S11, t = 0.04;
      place(base, X11, t / 2, Z11, b, t, b);
      place(walls[0], X11, hh / 2, Z11 + b / 2 - t / 2, b, hh, t); place(walls[1], X11, hh / 2, Z11 - b / 2 + t / 2, b, hh, t);
      place(walls[2], X11 + b / 2 - t / 2, hh / 2, Z11, t, hh, b); place(walls[3], X11 - b / 2 + t / 2, hh / 2, Z11, t, hh, b);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz], i) => place(cuts[i], X11 + sx * (half - hh / 2), 0.006, Z11 + sz * (half - hh / 2), hh, 0.008, hh));
      boxAt.h.set(X11 - b / 2 - 0.25, hh / 2, Z11 + b / 2); boxAt.w.set(X11, -0.05, Z11 + b / 2 + 0.35);
      putAt(vB, vDot, x, M.vol(x)); tangentAt(vB, vTan, M.vol, M.dvol, x, 0.8); }
    // impl
    { const th = M.implTh(c), [x, y] = M.ICURVE(th), dx = 2 * y - x, dy = -(2 * x - y), n = Math.hypot(dx, dy), L = 0.9;
      putAt(pB, pDot, x, y); setRod(pTan, pB.P(x - L * dx / n, y - L * dy / n, 0.05), pB.P(x + L * dx / n, y + L * dy / n, 0.05)); }
  }
  return { labels, update };
}
