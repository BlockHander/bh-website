// The figure: one sheet of graph paper per page (two side by side where a circle feeds a graph), spread along +x so the
// camera can fly from one to the next. Colour code: red is the thing the page is about (the sine, the turning point, the
// function being solved or transformed, r); blue is the second quantity beside it (the cosine, a midline, a period, the
// solution set); ink and grey are the paper, the circles and the fixed curves. Every function and number is model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, setLineThrough, region, V } from '../kit.js';
import { part, lines, arrow, setArrow, liveTube } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

const { PI, TAU } = M;

// where each page's sheet sits (its centre, in world metres); pages.js aims the camera from these
export const SPOT = {
  open: [0, 0], per: [30, 0], rad: [60, 0], val: [90, 0], graph: [120, 0], sinu: [150, 0], trans: [180, 0], model: [210, 0],
  tan: [240, 0], inv: [270, 0], eqn: [300, 0], recip: [330, 0], ident: [360, 0], coord: [390, 0], rose: [420, 0], prate: [450, 0],
};

// a graph board centred at world c, with y drawn k times taller than x (k = 1: true shape)
function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [] }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { k, labels: S.tickLabels({ ...names, skipX, skipY }) });
}
// x ticks at multiples of π/n, written as π is
const piTicks = (S, step, skip = []) => {
  const out = [], yAt = S.y0 <= 0 && S.y1 >= 0 ? 0 : S.y0;
  for (let v = Math.ceil(S.x0 / step - 1e-9) * step; v <= S.x1 + 1e-9; v += step) if (Math.abs(v) > 1e-9 && !skip.some(s => Math.abs(s - v) < 1e-9)) { const x = v; out.push({ cls: 'tick', html: M.piStr(x), at: () => S.P(x, yAt).add(V(0.12, -0.22, 0)) }); }
  return out;
};
// a dashed line between math points (asymptotes, midlines), short solid dashes so it can be picked and lit
function dashes(S, parent, [xa, ya], [xb, yb], { pal = 'dark', r = 0.016, len = 0.16, gapLen = 0.12, name = "破線" } = {}) {
  const A = S.P(xa, ya, 0.04), B = S.P(xb, yb, 0.04), L = A.distanceTo(B), n = Math.floor(L / (len + gapLen));
  for (let i = 0; i <= n; i++) {
    const u0 = i * (len + gapLen) / L, u1 = Math.min(u0 + len / L, 1);
    const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, A.clone().lerp(B, u0), A.clone().lerp(B, u1));
  }
}
// a fixed parametric curve (fx(t), fy(t)), a ≤ t ≤ b, broken where it leaves the board (as calculus/parametric draws)
function pcurve(B, parent, fx, fy, a, b, { n = 300, r = 0.035, pal = 'ink', tone = 'hi', name = "曲線", lift = 0.03 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  let run = [];
  const flush = () => { if (run.length > 1) part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run, false, 'centripetal'), Math.max(run.length * 2, 8), r, 12), { pal, tone, name }); run = []; };
  for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, x = fx(t), y = fy(t); if (B.inside(x, y)) run.push(B.P(x, y, lift)); else flush(); }
  flush();
  return g;
}
// a parametric curve redrawn every frame (an arc opening, a trail): set(fx, fy, a, b)
function livePath(B, parent, { n = 160, r = 0.04, pal = 'red', tone = 'hi', name = "軌跡", lift = 0.045 } = {}) {
  const geo = liveTube(n, r, 12), m = part(parent, geo, { pal, tone, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (fx, fy, a, b) => {
    m.visible = Math.abs(b - a) > 1e-3;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts[i].copy(B.P(fx(t), fy(t), lift)); }
    geo.update(pts);
  };
  return m;
}
const circle = (B, parent, r, o, [cx, cy] = [0, 0]) => pcurve(B, parent, t => cx + r * Math.cos(t), t => cy + r * Math.sin(t), 0, TAU, { n: 200, ...o });
// polar paper: circles r = 1, 2, … and rays every 30°, inside the board (calculus/parametric's)
function polarGrid(B, parent, rmax) {
  const seg = [], z = B.P(0, 0).z + 0.003;
  for (let r = 1; r <= rmax; r++) for (let i = 0; i < 96; i++) {
    const a = i / 96 * TAU, b = (i + 1) / 96 * TAU, p = [r * Math.cos(a), r * Math.sin(a)], q = [r * Math.cos(b), r * Math.sin(b)];
    if (B.inside(...p) && B.inside(...q)) seg.push(B.P(...p).x, B.P(...p).y, z, B.P(...q).x, B.P(...q).y, z);
  }
  for (let k = 0; k < 12; k++) {
    if (k % 3 === 0) continue;   // the axes are drawn by the board
    const a = k * PI / 6; let r = rmax; while (r > 0 && !B.inside(r * Math.cos(a), r * Math.sin(a))) r -= 0.05;
    seg.push(B.P(0, 0).x, B.P(0, 0).y, z, B.P(r * Math.cos(a), 0).x, B.P(0, r * Math.sin(a)).y, z);
  }
  lines(parent, seg, COLOR.grid);
}
// a moving part: placed by update, never by the explode springs
const mover = m => { m.userData.home = null; return m; };
const mdot = (parent, o) => mover(dot(parent, o));
// a dot placed at math (x, y), hidden when that is off the board; s scales it (a fade)
function put(S, m, x, y, s = 1, lift = 0.06) {
  m.visible = Number.isFinite(y) && S.inside(x, y) && s > 0.02;
  if (m.visible) { putAt(S, m, x, y, lift); m.scale.setScalar(s); }
}
const seg = (S, m, [xa, ya], [xb, yb], lift = 0.04) => setRod(m, S.P(xa, ya, lift), S.P(xb, yb, lift));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  let S0 = M.stateOf(0, true);   // the latest state, for labels that ride on moving things

  // ---------- opener: a point turning on the unit circle, and the sine curve beside it ----------
  {
    const [cx, cy] = SPOT.open;
    const C = board(root, { c: [cx - 3, cy], x: [-1.3, 1.3], y: [-1.3, 1.3], unit: 1.6, grid: [0.5, 0.5], ticks: [1, 1] });
    const G = board(root, { c: [cx + 2.75, cy], x: [0, TAU], y: [-1.3, 1.3], unit: 0.8, k: 2, grid: [PI / 4, 0.5], ticks: [0, 1], names: { xName: 'θ', yName: "sin θ" } });
    labels.push(...C.labels, ...G.labels, ...piTicks(G, PI / 2));
    const gc = asm('oCircle', root, { title: "単位円", sub: "半径1、原点が中心" });
    circle(C, gc, 1, { pal: 'ink', r: 0.03 });
    const gp = asm('oPoint', root, { title: "回る点", sub: "角 θ での (cos θ, sin θ)" });
    const radius = rod(gp, { pal: 'ink', r: 0.025, name: "半径" }), pt = mdot(gp, { pal: 'red', r: 0.11, name: "点" });
    const leg = rod(gp, { pal: 'red', r: 0.035, name: "高さ sin θ" });
    const gs = asm('oSine', root, { title: "y = sin θ", sub: "点の高さと、その角" });
    curve(G, gs, Math.sin, 0, TAU, { pal: 'ink', n: 300 });
    const gh = asm('oCarry', root, { title: "運ばれる高さ", sub: "2つの面で同じ高さ" });
    const carry = rod(gh, { pal: 'dark', r: 0.012, name: "運ぶ線" }), gd = mdot(gh, { pal: 'red', r: 0.1, name: "グラフ上の点" });
    updates.push(s => {
      const th = s.open, [x, y] = M.unitPt(th);
      seg(C, radius, [0, 0], [x, y]); put(C, pt, x, y); seg(C, leg, [x, 0], [x, y], 0.05);
      setRod(carry, C.P(x, y, 0.03), G.P(th, y, 0.03)); put(G, gd, th, y);
    });
  }

  // ---------- 3.1 periodic: g(x) = 2 sin(πx/2) + sin(πx), period 4 ----------
  {
    const S = board(root, { c: SPOT.per, x: [-4.5, 8.5], y: [-3, 3], unit: 0.72, grid: [1, 1], ticks: [2, 1] });
    labels.push(...S.labels);
    const gc = asm('perCurve', root, { title: "y = 2 sin(πx/2) + sin(πx)", sub: "同じ形が、何度も" });
    curve(S, gc, M.g1, S.x0, S.x1, { n: 500 });
    const gy = asm('perCycle', root, { title: "1サイクル", sub: `長さ ${M.PER.P} の任意の区間` });
    const cyc = liveCurve(S, gy, { pal: 'red', r: 0.05, n: 120, name: "1サイクル" });
    const a = mdot(gy, { pal: 'red', r: 0.1, name: 'x' }), b = mdot(gy, { pal: 'red', r: 0.1, name: "x + 4" });
    const gs = asm('perSpan', root, { title: `周期 ${M.PER.P}`, sub: "すべての x で g(x + 4) = g(x)" });
    const span = rod(gs, { pal: 'blue', r: 0.03, name: "周期" }), lv = rod(gs, { pal: 'blue', r: 0.012, name: "等しい高さ" });
    updates.push(s => {
      const x = s.per, y = M.g1(x);
      cyc.set(M.g1, x, x + M.PER.P); put(S, a, x, y); put(S, b, x + M.PER.P, y);
      seg(S, span, [x, -2.7], [x + M.PER.P, -2.7]); seg(S, lv, [x, y], [x + M.PER.P, y], 0.03);
    });
    mark(`period ${M.PER.P}`, () => S.P(S0.per + M.PER.P / 2, -2.3), "vec blue");
  }

  // ---------- 3.2 radians: one ray on circles of radius 1 and R ----------
  {
    const R = M.RAD.R, S = board(root, { c: SPOT.rad, x: [-3, 3], y: [-3, 3], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gc = asm('radCircles', root, { title: "2つの円", sub: `半径1と半径 ${R}` });
    circle(S, gc, 1, { pal: 'dark', tone: 'mid', r: 0.02 }); circle(S, gc, R, { pal: 'ink', r: 0.03 });
    const gr = asm('radRay', root, { title: "動径", sub: "x 軸の正の部分から角 θ" });
    const ray = rod(gr, { pal: 'ink', r: 0.03, name: "動径" }), pt = mdot(gr, { pal: 'ink', r: 0.1, name: "(x, y)" });
    const ga = asm('radArc', root, { title: "弧", sub: "s = rθ：半径を単位にした角" });
    const big = livePath(S, ga, { pal: 'red', r: 0.05, name: `半径 ${R} の円の弧` }), small = livePath(S, ga, { pal: 'blue', r: 0.04, name: "単位円の弧" });
    const gt = asm('radTri', root, { title: "三角形", sub: "辺 x と y、斜辺 r" });
    const lx = rod(gt, { pal: 'dark', r: 0.02, name: 'x' }), ly = rod(gt, { pal: 'dark', r: 0.02, name: 'y' });
    updates.push(s => {
      const th = s.rad, x = R * Math.cos(th), y = R * Math.sin(th);
      seg(S, ray, [0, 0], [x, y]); put(S, pt, x, y);
      big.set(t => R * Math.cos(t), t => R * Math.sin(t), 0, th); small.set(Math.cos, Math.sin, 0, th);
      seg(S, lx, [0, 0], [x, 0], 0.035); seg(S, ly, [x, 0], [x, y], 0.035);
    });
    mark("<i>s</i> = <i>r</i>θ", () => { const t = S0.rad / 2; return S.P((R + 0.45) * Math.cos(t), (R + 0.45) * Math.sin(t)); }, "vec red");
    mark('θ', () => { const t = S0.rad / 2; return S.P(0.62 * Math.cos(t), 0.62 * Math.sin(t)); }, "vec blue");
    mark("(<i>x</i>, <i>y</i>)", () => S.P((R + 0.5) * Math.cos(S0.rad), (R + 0.5) * Math.sin(S0.rad)));
  }

  // ---------- 3.3 values: the unit circle and its special angles ----------
  {
    const S = board(root, { c: SPOT.val, x: [-1.5, 1.5], y: [-1.5, 1.5], unit: 2.2, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    labels.push(...S.labels);
    const gc = asm('valCircle', root, { title: "単位円", sub: "x² + y² = 1" });
    circle(S, gc, 1, { pal: 'ink', r: 0.03 });
    const gs = asm('valSpecial', root, { title: "特別な角", sub: "π/6 と π/4 の倍数" });
    for (const th of M.SPECIAL) put(S, dot(gs, { pal: 'dark', tone: 'mid', r: 0.055, name: M.piStr(th) }), Math.cos(th), Math.sin(th), 1, 0.04);
    const gp = asm('valPt', root, { title: "θ での点", sub: "(cos θ, sin θ)" });
    const ray = rod(gp, { pal: 'ink', r: 0.025, name: "動径" }), pt = mdot(gp, { pal: 'red', r: 0.1, name: "(cos θ, sin θ)" });
    const gl = asm('valLegs', root, { title: "cos θ と sin θ", sub: "点の x と y、符号つき" });
    const lc = rod(gl, { pal: 'blue', r: 0.035, name: "cos θ" }), ls = rod(gl, { pal: 'red', r: 0.035, name: "sin θ" });
    updates.push(s => {
      const [x, y] = M.unitPt(s.val);
      seg(S, ray, [0, 0], [x, y]); put(S, pt, x, y, 1, 0.08); seg(S, lc, [0, 0], [x, 0], 0.05); seg(S, ls, [x, 0], [x, y], 0.05);
    });
    for (const [th, html] of [[PI / 6, '(√3/2, 1/2)'], [PI / 4, '(√2/2, √2/2)'], [PI / 3, '(1/2, √3/2)']]) mark(html, () => S.P(1.32 * Math.cos(th) + 0.12, 1.2 * Math.sin(th) + 0.06));
    mark("cos θ", () => S.P(Math.cos(S0.val) / 2, Math.sin(S0.val) >= 0 ? -0.14 : 0.14), "vec blue");
    mark("sin θ", () => S.P(Math.cos(S0.val) + (Math.cos(S0.val) >= 0 ? 0.24 : -0.24), Math.sin(S0.val) / 2), "vec red");
  }

  // ---------- 3.4 the graphs of sine and cosine ----------
  {
    const S = board(root, { c: SPOT.graph, x: [-TAU - 0.3, TAU + 0.3], y: [-1.6, 1.6], unit: 0.72, k: 1.6, grid: [PI / 2, 0.5], ticks: [0, 1] });
    labels.push(...S.labels, ...piTicks(S, PI));
    const gs = asm('gSin', root, { title: "y = sin x", sub: "奇関数：sin(−x) = −sin x" });
    curve(S, gs, Math.sin, S.x0, S.x1, { pal: 'red', n: 400 });
    const gc = asm('gCos', root, { title: "y = cos x", sub: "偶関数：cos(−x) = cos x" });
    curve(S, gc, Math.cos, S.x0, S.x1, { pal: 'blue', n: 400 });
    const gx = asm('gSlice', root, { title: "x での切り口", sub: "1つの入力での2つの値" });
    const bar = rod(gx, { pal: 'dark', r: 0.014, name: "薄片" }), ds = mdot(gx, { pal: 'red', r: 0.1, name: "sin x" }), dc = mdot(gx, { pal: 'blue', r: 0.1, name: "cos x" });
    updates.push(s => { const x = s.graph; seg(S, bar, [x, -1.5], [x, 1.5], 0.03); put(S, ds, x, Math.sin(x)); put(S, dc, x, Math.cos(x)); });
    mark("sin <i>x</i>", () => S.P(PI / 2, 1.3), "vec red"); mark("cos <i>x</i>", () => S.P(-0.15, 1.3), "vec blue");
  }

  // ---------- 3.5 a sinusoid's features: 3 sin(πx/3) + 4 ----------
  {
    const { A, D, P } = M.SIN5;
    const S = board(root, { c: SPOT.sinu, x: [-0.5, 12.5], y: [-0.5, 8], unit: 0.7, k: 0.8, grid: [1, 1], ticks: [3, 1] });
    labels.push(...S.labels);
    const gc = asm('sCurve', root, { title: "y = 3 sin(πx/3) + 4", sub: `最大値 ${M.SIN5.max}、最小値 ${M.SIN5.min}、周期 ${P}` });
    curve(S, gc, M.s5, S.x0, S.x1, { n: 400 });
    const gm = asm('sMid', root, { title: `中心線 y = ${D}`, sub: "最大値と最小値のちょうど中間。変曲点はその上にある" });
    dashes(S, gm, [S.x0, D], [S.x1, D], { pal: 'blue', name: "中心線" });
    for (let x = 0; x <= 12; x += P / 2) putAt(S, dot(gm, { pal: 'blue', r: 0.08, name: "変曲点" }), x, D);
    const gf = asm('sSpans', root, { title: "振幅と周期", sub: `中心線から上へ ${A}、1サイクルで横に ${P}` });
    seg(S, rod(gf, { pal: 'blue', r: 0.03, name: "振幅" }), [P / 4, D], [P / 4, M.SIN5.max]);
    seg(S, rod(gf, { pal: 'blue', r: 0.03, name: "周期" }), [0, 0.2], [P, 0.2]);
    const gt = asm('sTan', root, { title: "接線", sub: "曲がり方：中心線より上で上に凸、下で下に凸" });
    const tl = rod(gt, { pal: 'red', r: 0.03, name: "接線" }), td = mdot(gt, { pal: 'red', r: 0.1, name: "点" });
    updates.push(s => { const x = s.sinu, y = M.s5(x); put(S, td, x, y, 1, 0.08); setLineThrough(S, tl, x, y, M.ds5(x), x - 1.4, x + 1.4); });
    mark(`amplitude ${A}`, () => S.P(P / 4 + 1.6, D + A / 2 + 0.6), "vec blue");
    mark(`period ${P}`, () => S.P(P / 2, 0.75), "vec blue");
    mark(`<i>y</i> = ${D}`, () => S.P(12.2, D + 0.55), "vec blue");
  }

  // ---------- 3.6 transformations: sin x → a sin(b(x − c)) + d ----------
  {
    const S = board(root, { c: SPOT.trans, x: [-0.4, TAU + 0.4], y: [-3, 4], unit: 1.15, k: 0.68, grid: [PI / 4, 1], ticks: [0, 1] });
    labels.push(...S.labels, ...piTicks(S, PI / 2));
    const gg = asm('tGhost', root, { title: "y = sin x", sub: "どの正弦波も、ここから始まる" });
    curve(S, gg, Math.sin, S.x0, S.x1, { pal: 'dark', tone: 'lo', r: 0.022 });
    const gc = asm('tCurve', root, { title: "y = a sin(b(x − h)) + d", sub: "a は伸ばし、b は縮め、h はずらし、d は持ち上げる" });
    const live = liveCurve(S, gc, { pal: 'red', r: 0.045, n: 240, name: "変換した正弦" });
    const gm = asm('tMid', root, { title: "中心線と始まり", sub: "y = d と、x = h でのサイクルの始まり" });
    const mid = rod(gm, { pal: 'blue', r: 0.018, name: "中心線 y = d" }), st = mdot(gm, { pal: 'blue', r: 0.1, name: "(h, d)" });
    let p = M.trans6(0);
    updates.push(s => { p = M.trans6(s.trans); live.set(x => M.f6(p, x), S.x0, S.x1); seg(S, mid, [S.x0, p.d], [S.x1, p.d], 0.03); put(S, st, p.c, p.d, 1, 0.08); });
    mark("<i>y</i> = <i>d</i>", () => S.P(TAU + 0.15, p.d + 0.35), "vec blue");
  }

  // ---------- 3.7 a Ferris wheel and its height graph ----------
  {
    const [cx, cy] = SPOT.model, { C, R, P, T1 } = M.WHEEL;
    const W = board(root, { c: [cx - 3.6, cy], x: [-24, 24], y: [0, 46], unit: 0.08, grid: [0, 0], ticks: [0, 0] });
    const G = board(root, { c: [cx + 2.4, cy], x: [0, T1], y: [0, 46], unit: 0.38, k: 0.08 / 0.38, grid: [1, 5], ticks: [4, 10], names: { xName: "t (min)", yName: "h (m)" } });
    labels.push(...G.labels);   // the wheel's sheet is a picture: its ground line is the scale
    const gw = asm('wheel', root, { title: "車輪", sub: `半径 ${R} m、中心の高さ ${C} m、${P} 分で1回転` });
    circle(W, gw, R, { pal: 'ink', r: 0.03 }, [0, C]); circle(W, gw, 1.5, { pal: 'ink', r: 0.03 }, [0, C]);
    for (const sx of [-1, 1]) seg(W, rod(gw, { pal: 'dark', r: 0.03, name: "スタンド" }), [0, C], [sx * 9, 0], 0.01);
    const spokes = Array.from({ length: 8 }, () => rod(gw, { pal: 'dark', r: 0.014, tone: 'mid', name: "スポーク" }));
    const gr = asm('rider', root, { title: "乗客", sub: "一番下、地上2 m で乗り込む" });
    const rd = mdot(gr, { pal: 'red', r: 0.12, name: "乗客" }), hbar = rod(gr, { pal: 'red', r: 0.03, name: "高さ" });
    const carry = rod(gr, { pal: 'dark', r: 0.01, name: "運ぶ線" }), gd = mdot(gr, { pal: 'red', r: 0.1, name: "グラフ上の点" });
    const gh = asm('hCurve', root, { title: 'h(t) = 22 − 20 cos(2πt/8)', sub: "高さと時間：正弦波" });
    curve(G, gh, M.h7, 0, T1, { n: 300 });
    const gk = asm('hKey', root, { title: "要となる点", sub: "最小値、最大値、中心線がモデルを決める" });
    dashes(G, gk, [0, C], [T1, C], { pal: 'blue', name: "中心線 h = 22" });
    for (let t = 0; t <= T1; t += P / 2) putAt(G, dot(gk, { pal: 'blue', r: 0.09, name: t % P ? "最大値" : "最小点" }), t, M.h7(t));
    updates.push(s => {
      const t = s.model, a = -PI / 2 + TAU * t / P, x = R * Math.cos(a), y = C + R * Math.sin(a);
      spokes.forEach((m, i) => { const b = a + i * PI / 4; seg(W, m, [0, C], [R * Math.cos(b), C + R * Math.sin(b)], 0.02); });
      put(W, rd, x, y, 1, 0.08); seg(W, hbar, [x, 0], [x, y], 0.05);
      const f = s.fade.model; put(G, gd, t, y, f); carry.visible = f > 0.5; if (carry.visible) setRod(carry, W.P(x, y, 0.03), G.P(t, y, 0.03));
    });
  }

  // ---------- 3.8 tangent: the ray meets the line x = 1 at height tan θ ----------
  {
    const [cx, cy] = SPOT.tan, H = 3.2;
    const U = board(root, { c: [cx - 3.6, cy], x: [-1.5, 1.8], y: [-H, H], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    const G = board(root, { c: [cx + 2.3, cy], x: [-3 * PI / 2 - 0.2, 3 * PI / 2 + 0.2], y: [-H, H], unit: 0.6, k: 1 / 0.6, grid: [PI / 2, 1], ticks: [0, 1] });
    labels.push(...U.labels, ...G.labels, ...piTicks(G, PI / 2));
    const gc = asm('tanCircle', root, { title: "単位円と x = 1", sub: "(1, 0) で円に接する直線" });
    circle(U, gc, 1, { pal: 'ink', r: 0.03 }); seg(U, rod(gc, { pal: 'dark', r: 0.02, name: "x = 1" }), [1, -H], [1, H], 0.02);
    const gr = asm('tanRay', root, { title: "延ばした動径", sub: "高さ tan θ で x = 1 と交わる" });
    const ray = rod(gr, { pal: 'red', r: 0.03, name: "半直線" }), tip = mdot(gr, { pal: 'red', r: 0.1, name: "(1, tan θ)" }), on = mdot(gr, { pal: 'ink', r: 0.08, name: "(cos θ, sin θ)" });
    const carry = rod(gr, { pal: 'dark', r: 0.01, name: "運ぶ線" }), gd = mdot(gr, { pal: 'red', r: 0.1, name: "グラフ上の点" });
    const gt = asm('tanCurve', root, { title: "y = tan x", sub: `周期 π；零点は sin x と同じところ` });
    curve(G, gt, Math.tan, G.x0, G.x1, { n: 900 });
    const ga = asm('tanAsym', root, { title: "漸近線", sub: "x = π/2 + kπ、cos x = 0 のところ" });
    for (const x of [-3 * PI / 2, -PI / 2, PI / 2, 3 * PI / 2]) dashes(G, ga, [x, -H], [x, H], { name: "漸近線" });
    updates.push(s => {
      const th = s.tan, tn = Math.tan(th);
      seg(U, ray, [0, 0], [1, tn], 0.05); put(U, tip, 1, tn, 1, 0.08); put(U, on, Math.cos(th), Math.sin(th), 1, 0.07);
      setRod(carry, U.P(1, tn, 0.03), G.P(th, tn, 0.03)); put(G, gd, th, tn);
    });
    mark("tan θ", () => U.P(1.42, Math.tan(S0.tan) / 2), "vec red");
  }

  // ---------- 3.9 inverse: arcsin, the mirror image of a piece of sine ----------
  {
    const S = board(root, { c: SPOT.inv, x: [-2, 2], y: [-2, 2], unit: 1.5, grid: [0.25, 0.25], ticks: [1, 1] });
    labels.push(...S.labels);
    const gs = asm('iSin', root, { title: "[−π/2, π/2] での y = sin x", sub: "残した部分：どの出力もちょうど1回" });
    curve(S, gs, Math.sin, S.x0, S.x1, { pal: 'dark', tone: 'lo', r: 0.02 }); curve(S, gs, Math.sin, -PI / 2, PI / 2, { pal: 'ink' });
    const ga = asm('iArc', root, { title: "y = arcsin x", sub: "定義域 [−1, 1]、値域 [−π/2, π/2]" });
    curve(S, ga, Math.asin, -1, 1, { pal: 'red', r: 0.045 });
    const gm = asm('iMirror', root, { title: "直線 y = x", sub: "入力と出力を入れ替えると、これに関して折り返される" });
    dashes(S, gm, [-2, -2], [2, 2], { name: "y = x" });
    const gp = asm('iPair', root, { title: "点の組", sub: "(θ, sin θ) と (sin θ, θ)" });
    const a = mdot(gp, { pal: 'ink', r: 0.1, name: "(θ, sin θ)" }), b = mdot(gp, { pal: 'red', r: 0.1, name: "(sin θ, θ)" }), link = rod(gp, { pal: 'dark', r: 0.012, name: "鏡像を結ぶ線分" });
    updates.push(s => { const th = s.inv, y = Math.sin(th); put(S, a, th, y, 1, 0.08); put(S, b, y, th, 1, 0.08); seg(S, link, [th, y], [y, th], 0.03); });
    mark("arcsin <i>x</i>", () => S.P(0.55, 1.75), "vec red"); mark("sin <i>x</i>", () => S.P(1.85, 0.7), 'vec'); mark("<i>y</i> = <i>x</i>", () => S.P(-1.6, -1.25));
  }

  // ---------- 3.10 equations and inequalities: sin x = k, sin x ≥ k ----------
  {
    const S = board(root, { c: SPOT.eqn, x: [-0.3, TAU + 0.3], y: [-1.5, 1.5], unit: 1.2, k: 1.4, grid: [PI / 6, 0.5], ticks: [0, 0.5] });
    labels.push(...S.labels, ...piTicks(S, PI / 2));
    const gc = asm('eCurve', root, { title: "[0, 2π] での y = sin x", sub: "ちょうど1周期" });
    curve(S, gc, Math.sin, 0, TAU);
    const gl = asm('eLevel', root, { title: "水準 y = k", sub: "sin x = k：曲線がそれと交わるところ" });
    const lvl = rod(gl, { pal: 'red', r: 0.025, name: "y = k" }), d1 = mdot(gl, { pal: 'red', r: 0.1, name: "解" }), d2 = mdot(gl, { pal: 'red', r: 0.1, name: "解" });
    const ge = asm('eSet', root, { title: "sin x ≥ k", sub: "曲線が水準上か水準より上にある入力" });
    const reg = region(S, ge, { pal: 'blue', opacity: 0.25, name: "水準より上" });
    const bars = [0, 1].map(() => rod(ge, { pal: 'blue', r: 0.045, name: "解の区間" }));
    updates.push(s => {
      const k = s.eqn, [x1, x2] = M.solve10(k), iv = M.above10(k);
      seg(S, lvl, [0, k], [TAU, k]); put(S, d1, x1, k, 1, 0.08); put(S, d2, x2, k, 1, 0.08);
      reg.set(() => k, x => Math.max(Math.sin(x), k), 0, TAU);
      bars.forEach((m, i) => { m.visible = !!iv[i]; if (iv[i]) seg(S, m, [iv[i][0], 0], [iv[i][1], 0], 0.05); });
    });
    mark("<i>y</i> = <i>k</i>", () => S.P(TAU + 0.05, S0.eqn + 0.25), "vec red");
  }

  // ---------- 3.11 secant: 1/cos x ----------
  {
    const H = 4, S = board(root, { c: SPOT.recip, x: [-TAU - 0.2, TAU + 0.2], y: [-H, H], unit: 0.7, grid: [PI / 2, 1], ticks: [0, 1] });
    labels.push(...S.labels, ...piTicks(S, PI));
    const gc = asm('rCos', root, { title: "y = cos x", sub: "−1 と 1 のあいだ" });
    curve(S, gc, Math.cos, S.x0, S.x1, { pal: 'blue', n: 400 });
    const gs = asm('rSec', root, { title: "y = sec x = 1/cos x", sub: "−1 と 1 のあいだにはならない" });
    curve(S, gs, M.sec, S.x0, S.x1, { pal: 'red', n: 1200 });
    const ga = asm('rAsym', root, { title: "漸近線", sub: "x = π/2 + kπ、cos x = 0 のところ" });
    for (const x of [-3 * PI / 2, -PI / 2, PI / 2, 3 * PI / 2]) dashes(S, ga, [x, -H], [x, H], { name: "漸近線" });
    const gp = asm('rPair', root, { title: "値と、その逆数", sub: "1つの x での cos x と 1/cos x" });
    const bar = rod(gp, { pal: 'dark', r: 0.014, name: "薄片" }), dc = mdot(gp, { pal: 'blue', r: 0.1, name: "cos x" }), ds = mdot(gp, { pal: 'red', r: 0.1, name: "sec x" });
    updates.push(s => { const x = s.recip, c = Math.cos(x), y = M.sec(x); put(S, dc, x, c); put(S, ds, x, y); seg(S, bar, [x, c], [x, Math.max(-H, Math.min(H, y))], 0.03); });
    mark("cos <i>x</i>", () => S.P(PI + 0.9, -0.55), "vec blue"); mark("sec <i>x</i>", () => S.P(PI + 0.55, -2.6), "vec red");
  }

  // ---------- 3.12 the Pythagorean identity: sin² x + cos² x = 1 ----------
  {
    const S = board(root, { c: SPOT.ident, x: [-0.2, TAU + 0.2], y: [-0.3, 1.4], unit: 1.2, k: 2.6, grid: [PI / 4, 0.25], ticks: [0, 0.5] });
    labels.push(...S.labels, ...piTicks(S, PI / 2));
    const gs = asm('idSin2', root, { title: "y = sin² x", sub: "高さの2乗" });
    curve(S, gs, x => Math.sin(x) ** 2, 0, TAU, { pal: 'red' });
    const gc = asm('idCos2', root, { title: "y = cos² x", sub: "幅の2乗" });
    curve(S, gc, x => Math.cos(x) ** 2, 0, TAU, { pal: 'blue' });
    const go = asm('idOne', root, { title: "y = 1", sub: "すべての x での和" });
    seg(S, rod(go, { pal: 'ink', r: 0.035, name: "y = 1" }), [0, 1], [TAU, 1], 0.03);
    const gx = asm('idSlice', root, { title: "x での切り口", sub: "sin² x を cos² x の上に積む：つねに 1" });
    const bs = rod(gx, { pal: 'blue', r: 0.06, name: "cos² x" }), br = rod(gx, { pal: 'red', r: 0.06, name: "sin² x" });
    updates.push(s => { const x = s.ident, c2 = Math.cos(x) ** 2; seg(S, bs, [x, 0], [x, c2], 0.06); seg(S, br, [x, c2], [x, 1], 0.06); });
    mark("sin² <i>x</i>", () => S.P(PI / 2, 1.18), "vec red"); mark("cos² <i>x</i>", () => S.P(0.35, 1.18), "vec blue");
  }

  // ---------- 3.13 polar coordinates: (3, θ) and (−2, θ) ----------
  {
    const S = board(root, { c: SPOT.coord, x: [-4.2, 4.2], y: [-4.2, 4.2], unit: 0.8, grid: [0, 0], ticks: [1, 1] });
    polarGrid(S, root, 4);
    labels.push(...S.labels);
    const gp = asm('cPt', root, { title: "点 (3, θ)", sub: "角 θ の動径に沿って 3 進む" });
    const ray = rod(gp, { pal: 'red', r: 0.03, name: "r = 3" }), pt = mdot(gp, { pal: 'red', r: 0.12, name: "(3, θ)" });
    const gn = asm('cNeg', root, { title: "点 (−2, θ)", sub: "負の r：反対側の動径に沿って 2 戻る" });
    const nray = rod(gn, { pal: 'blue', r: 0.03, name: "r = −2" }), npt = mdot(gn, { pal: 'blue', r: 0.12, name: "(−2, θ)" });
    const ga = asm('cAngle', root, { title: "角 θ", sub: "極軸から反時計回りに測る" });
    const ang = livePath(S, ga, { pal: 'dark', r: 0.025, name: 'θ' });
    updates.push(s => {
      const th = s.coord, [x, y] = M.toXY(M.POL.R, th), [u, v] = M.toXY(M.POL.NEG, th);
      seg(S, ray, [0, 0], [x, y], 0.05); put(S, pt, x, y, 1, 0.08); seg(S, nray, [0, 0], [u, v], 0.05); put(S, npt, u, v, 1, 0.08);
      ang.set(t => 0.8 * Math.cos(t), t => 0.8 * Math.sin(t), 0, th);
    });
    mark("(3, θ)", () => { const [x, y] = M.toXY(M.POL.R + 0.6, S0.coord); return S.P(x, y); }, "vec red");
    mark("(−2, θ)", () => { const [x, y] = M.toXY(M.POL.NEG - 0.6, S0.coord); return S.P(x, y); }, "vec blue");
    mark('θ', () => S.P(1.1 * Math.cos(S0.coord / 2), 1.1 * Math.sin(S0.coord / 2)));
  }

  // ---------- 3.14 a polar graph: the rose r = 3 sin 2θ, and r against θ ----------
  {
    const [cx, cy] = SPOT.rose, A = M.ROSE.A;
    const Pp = board(root, { c: [cx, cy + 2.4], x: [-3.5, 3.5], y: [-3.5, 3.5], unit: 0.75, grid: [0, 0], ticks: [1, 1] });
    const G = board(root, { c: [cx, cy - 3.3], x: [0, TAU], y: [-3.5, 3.5], unit: 0.85, k: 0.5, grid: [PI / 4, 1], ticks: [0, 1], names: { xName: 'θ', yName: 'r' } });
    polarGrid(Pp, root, 3);
    labels.push(...Pp.labels, ...G.labels, ...piTicks(G, PI / 2));
    const X = th => M.rRose(th) * Math.cos(th), Y = th => M.rRose(th) * Math.sin(th);
    const gc = asm('roseCurve', root, { title: "r = 3 sin 2θ", sub: "花びらが4枚の正葉曲線" });
    pcurve(Pp, gc, X, Y, 0, TAU, { pal: 'ink', r: 0.03, n: 400 });
    const gt = asm('roseTrace', root, { title: "軌跡を描く点", sub: "θ の直近の区間を赤で描く" });
    const trail = livePath(Pp, gt, { pal: 'red', r: 0.05, n: 120, name: "道筋" }), pt = mdot(gt, { pal: 'red', r: 0.12, name: "点" });
    const tray = rod(gt, { pal: 'dark', r: 0.014, name: "θ の動径" });
    const gg = asm('roseGraph', root, { title: "θ に対する r", sub: "同じ関数を通常の座標軸で表したもの" });
    curve(G, gg, M.rRose, 0, TAU, { pal: 'ink', r: 0.03 });
    const bar = rod(gg, { pal: 'red', r: 0.03, name: 'r' }), gd = mdot(gg, { pal: 'red', r: 0.1, name: "(θ, r)" });
    updates.push(s => {
      const th = s.rose, r = M.rRose(th);
      trail.set(X, Y, th - M.ROSE.TAIL, th); put(Pp, pt, X(th), Y(th), 1, 0.08);
      seg(Pp, tray, [0, 0], [A * Math.cos(th), A * Math.sin(th)], 0.03);
      const f = s.fade.rose; put(G, gd, th, r, f); bar.visible = f > 0.5; if (bar.visible) seg(G, bar, [th, 0], [th, r], 0.05);
    });
  }

  // ---------- 3.15 rates of change: the limaçon r = 1 + 2 cos θ ----------
  {
    const [cx, cy] = SPOT.prate;
    const Pp = board(root, { c: [cx, cy + 2.6], x: [-1.5, 3.5], y: [-2.5, 2.5], unit: 1, grid: [0, 0], ticks: [1, 1] });
    const G = board(root, { c: [cx, cy - 3.4], x: [0, TAU], y: [-1.5, 3.4], unit: 0.9, k: 0.55, grid: [PI / 4, 1], ticks: [0, 1], names: { xName: 'θ', yName: 'r' } });
    polarGrid(Pp, root, 3);
    labels.push(...Pp.labels, ...G.labels, ...piTicks(G, PI / 2));
    const X = th => M.rLim(th) * Math.cos(th), Y = th => M.rLim(th) * Math.sin(th);
    const gc = asm('lCurve', root, { title: "r = 1 + 2 cos θ", sub: "内側にループのあるリマソン" });
    pcurve(Pp, gc, X, Y, 0, TAU, { pal: 'ink', r: 0.03, n: 400 });
    const gp = asm('lPt', root, { title: "点と、その距離", sub: "矢印：|r| は大きくなっているか、縮んでいるか" });
    const pt = mdot(gp, { pal: 'red', r: 0.12, name: "点" }), arm = rod(gp, { pal: 'dark', r: 0.016, name: "極からの距離" });
    const arr = arrow(gp, 'red', { r: 0.03, head: 0.16, headR: 0.08, name: "距離の変化" });
    const gg = asm('lGraph', root, { title: "θ に対する r", sub: "ふつうの軸に描いた r = 1 + 2 cos θ" });
    curve(G, gg, M.rLim, 0, TAU, { pal: 'ink', r: 0.03 });
    const gd = mdot(gg, { pal: 'red', r: 0.1, name: "(θ, r)" });
    const gs = asm('lChord', root, { title: "[0, π/2] での平均変化率", sub: "割線の傾き：1ラジアンあたり −4/π" });
    const [a, b] = M.PR_IV;
    seg(G, rod(gs, { pal: 'blue', r: 0.03, name: "割線" }), [a, M.rLim(a)], [b, M.rLim(b)], 0.05);
    for (const t of M.PR_IV) putAt(G, dot(gs, { pal: 'blue', r: 0.09, name: "端点" }), t, M.rLim(t));
    updates.push(s => {
      const th = s.prate, x = X(th), y = Y(th), d = Math.hypot(x, y);
      put(Pp, pt, x, y, 1, 0.08); seg(Pp, arm, [0, 0], [x, y], 0.04);
      const w = M.away(th) * 0.35, ux = d > 1e-6 ? x / d : Math.cos(th), uy = d > 1e-6 ? y / d : Math.sin(th);
      setArrow(arr, Pp.P(x, y, 0.1), V(ux * w * Pp.ux, uy * w * Pp.uy, 0));
      put(G, gd, th, M.rLim(th), s.fade.prate);
    });
    mark("|<i>r</i>|", () => { const t = S0.prate, x = X(t) / 2, y = Y(t) / 2; return Pp.P(x - 0.2, y + 0.2); });
  }

  return {
    labels,
    update(s) { S0 = s; for (const u of updates) u(s); },
  };
}
