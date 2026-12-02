// The figure: series RLC circuits drawn as schematics, each beside graph paper with the capacitor's voltage against
// time (red), replayed on a time cursor once per loop, or the s-plane with the circuit's two roots (blue) as the
// resistance sweeps. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], roots: [30, 0], over: [60, 0], critical: [90, 0], under: [120, 0], step: [150, 0], energy: [180, 0] };

// graph paper about 4.4 wide and 4.6 tall centred at c (or with equal scales, eq)
function plot(root, c, x, y, { grid, ticks, names, eq = false }) {
  const unit = 4.4 / (x[1] - x[0]), k = eq ? 1 : 4.6 / ((y[1] - y[0]) * unit);
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const pad = (c, x = [-3.4, 3.4], y = [-2.6, 2.6], unit = 0.66) => { const S = sheet(root, { c, x, y, unit }); return { S, K: schem(S) }; };
  const graph = (c, x, y, grid, ticks, xName, yName, eq) => { const G = plot(root, c, x, y, { grid, ticks, names: { xName, yName }, eq }); labels.push(...G.labels); return G; };
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "輔助線", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
  const swAt = c => (M.U(c) < 0.035 ? 1 : 0);
  const LOOP = [[-2.6, -1.6], [-2.6, 1.6], [2.6, 1.6], [2.6, -1.6]];

  // a series RLC loop: the capacitor (or, with src, a source) on the left, switch, R and L along the top, and on the
  // right a wire (or, with src, the capacitor)
  function series(S, K, g, { src = false, R = 'R' } = {}) {
    if (src) K.vs(g, [-2.6, -1.6], [-2.6, 1.6]); else K.C(g, [-2.6, -1.6], [-2.6, 1.6]);
    K.wire(g, [[-2.6, 1.6], [-2.3, 1.6]]); const s = K.sw(g, [-2.3, 1.6], [-1.3, 1.6]);
    K.R(g, [-1.3, 1.6], [0.3, 1.6]); K.L(g, [0.3, 1.6], [1.9, 1.6]); K.wire(g, [[1.9, 1.6], [2.6, 1.6]]);
    if (src) K.C(g, [2.6, 1.6], [2.6, -1.6]); else K.wire(g, [[2.6, 1.6], [2.6, -1.6]]);
    K.wire(g, [[-2.6, -1.6], [2.6, -1.6]]);
    mark(R, () => S.P(-0.5, 2.05)); mark(`${M.L * 1e3} mH`, () => S.P(1.1, 2.05)); mark("<i>t</i> = 0", () => S.P(-1.8, 2.15));
    if (src) { mark(`${M.VS} V`, () => S.P(-3.45, 0), "vec blue"); mark(`${M.C * 1e6} µF`, () => S.P(3.3, 0.45)); mark("<i>v</i>", () => S.P(3.05, -0.4), "vec red"); }
    else { mark(`${M.C * 1e6} µF`, () => S.P(-3.3, 0.45)); mark("<i>v</i>", () => S.P(-3.05, -0.4), "vec red"); }
    return s;
  }
  // the capacitor's voltage on one graph: the three cases faint, this one red with a cursor dot
  function response(c, R, key, title, sub) {
    const [cx, cy] = c;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm(`${key}電路`, root, { title: `串聯 RLC 電路,R = ${fmt(R, 0)} Ω`, sub: `電容器起始電壓為 ${M.V0} V;開關在 t = 0 時閉合` });
    const s = series(S, K, g, { R: `${fmt(R, 0)} Ω` });
    const fl = K.flow(g, LOOP, { n: 14 });
    const G = graph([cx + 3.3, cy], [0, M.T_END], [-6, 12], [0.1, 1], [0.5, 2], "<i>t</i> (ms)", "<span><i>v</i>(V)</span>");
    const ref = asm(`${key}其他`, root, { title: "另外兩種情形", sub: `${M.CASES.filter(r => r !== R).map(r => `${fmt(r, 0)} Ω`).join(' and ')},供比較` });
    for (const r of M.CASES) if (r !== R) curve(G, ref, t => M.vNat(r, t), 0, M.T_END, { n: 240, pal: 'dark', tone: 'mid', name: `${fmt(r, 0)} Ω` });
    line(ref, G, [0, 0], [M.T_END, 0]);
    const w = asm(`${key}曲線`, root, { title, sub });
    curve(G, w, t => M.vNat(R, t), 0, M.T_END, { n: 300, pal: 'red', name: 'v(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    updates.push(cc => { const t = M.cursor(cc, M.T_END); putAt(G, P, t, M.vNat(R, t)); s.set(swAt(cc)); fl.set(2 * (M.V0 - M.vNat(R, t)) / M.V0); });
    return { S, K, G, w };
  }

  // ---------- opener: ringing ----------
  response(SPOT.open, M.R_UNDER, 'op', "電容器的電壓", `越過零再擺回,每毫秒 ${fmt(M.F_D, 3)} 次,逐漸衰減`);

  // ---------- 7.1 the characteristic equation and its roots ----------
  {
    const [cx, cy] = SPOT.roots;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('rtCircuit', root, { title: "串聯 RLC 電路", sub: `L = ${M.L * 1e3} mH,C = ${M.C * 1e6} µF,R 從 0 變化到 ${M.R_MAX} Ω` });
    const s = series(S, K, g, { R: "<i>R</i>" }); s.set(0);
    const G = graph([cx + 3.3, cy], [-28, 4], [-14, 14], [2, 2], [10, 10], "<span>σ (1/ms)</span>", "<span><i>j</i>ω (1/ms)</span>", true);
    const lc = asm('rtLocus', root, { title: "根可能出現的位置", sub: `半徑為 ω₀ = ${fmt(M.W0)} krad/s 的圓,然後是負實軸` });
    curve(G, lc, x => Math.sqrt(Math.max(M.W0 ** 2 - x * x, 0)), -M.W0, 0, { n: 200, pal: 'dark', tone: 'mid', name: "上半圓弧" });
    curve(G, lc, x => -Math.sqrt(Math.max(M.W0 ** 2 - x * x, 0)), -M.W0, 0, { n: 200, pal: 'dark', tone: 'mid', name: "下半圓弧" });
    const end = M.roots(M.R_MAX).re; line(lc, G, [end[1], 0], [end[0], 0], { tone: 'hi' });
    const rt = asm('rtRoots', root, { title: "兩個根", sub: "s = −α ± √(α² − ω₀²), α = R/2L" });
    const P1 = dot(rt, { pal: 'blue', r: 0.11, name: "根 1" }), P2 = dot(rt, { pal: 'blue', r: 0.11, name: "根 2" });
    updates.push(c => { const k = M.roots(M.rSweep(c)); putAt(G, P1, k.re[0], k.im); putAt(G, P2, k.re[1], -k.im); });
    mark('−ω₀', () => G.P(-M.W0 - 1.2, 1.4));
  }

  // ---------- 7.2 – 7.4 the three cases ----------
  response(SPOT.over, M.R_OVER, 'ov', "過阻尼", `兩個衰減指數函數 e^(${M.roots(M.R_OVER).re[0]}t) 與 e^(${M.roots(M.R_OVER).re[1]}t);無過衝`);
  response(SPOT.critical, M.R_CRIT, 'cr', "臨界阻尼", `(A + Bt)e^(−${fmt(M.alphaOf(M.R_CRIT))}t):不越過零的最快衰減`);
  {
    const { G, w } = response(SPOT.under, M.R_UNDER, 'un', "欠阻尼", `ω_d = ${fmt(M.UND.wd)} krad/s 的餘弦波,包在包絡線 e^(−${fmt(M.UND.a)}t) 內`);
    const env = asm('unEnvelope', root, { title: "包絡線", sub: `±${fmt(Math.hypot(M.UND.B1, M.UND.B2), 1)}e^(−αt), α = ${fmt(M.UND.a)}/ms` });
    const A = Math.hypot(M.UND.B1, M.UND.B2);
    curve(G, env, t => { const y = A * Math.exp(-M.UND.a * t); return y > 12 ? NaN : y; }, 0, M.T_END, { n: 200, pal: 'blue', name: "上包絡線" });
    curve(G, env, t => { const y = -A * Math.exp(-M.UND.a * t); return y < -6 ? NaN : y; }, 0, M.T_END, { n: 200, pal: 'blue', name: "下包絡線" });
    void w;
  }

  // ---------- 7.5 the step response ----------
  {
    const [cx, cy] = SPOT.step;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('spCircuit', root, { title: "輸入串聯 RLC 電路的階躍", sub: `${M.VS} V 在 t = 0 時接通;R = ${M.R_UNDER} Ω,電容器起始為空` });
    const s = series(S, K, g, { src: true, R: `${M.R_UNDER} Ω` });
    const fl = K.flow(g, LOOP, { n: 14 });
    const G = graph([cx + 3.3, cy], [0, M.T_END], [0, 16], [0.1, 1], [0.5, 2], "<i>t</i> (ms)", "<span><i>v</i>(V)</span>");
    const fin = asm('spFinal', root, { title: "終值", sub: `v(∞) = ${M.VS} V:穩態直流下電容器開路,電感器短路` });
    line(fin, G, [0, M.VS], [M.T_END, M.VS], { pal: 'blue', tone: 'hi' });
    const w = asm('spCurve', root, { title: "階躍響應", sub: `它過衝到 ${fmt(M.V_PEAK)} V(在 ${fmt(M.T_PEAK, 3)} ms 時),然後振盪衰減到 ${M.VS} V` });
    curve(G, w, M.vStep, 0, M.T_END, { n: 300, pal: 'red', name: 'v(t)' });
    const pk = dot(w, { pal: 'red', r: 0.08, tone: 'mid', name: "第一個峰值" }); putAt(G, pk, M.T_PEAK, M.V_PEAK);
    mark(`過衝 ${fmt(M.OVERSHOOT * 100, 1)}%`, () => G.P(M.T_PEAK + 0.12, M.V_PEAK + 0.9), "vec red");
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    updates.push(c => { const t = M.cursor(c, M.T_END); putAt(G, P, t, M.vStep(t)); s.set(swAt(c)); fl.set(2 * M.vStep(t) / M.VS); });
  }

  // ---------- 7.6 energy passing between C and L ----------
  {
    const [cx, cy] = SPOT.energy;
    const G = graph([cx, cy], [0, M.T_END], [0, 55], [0.1, 5], [0.5, 10], "<i>t</i> (ms)", "<span><i>w</i> (µJ)</span>");
    const wc = asm('enC', root, { title: "在電容器中", sub: "½Cv²,在它的電場中" });
    curve(G, wc, M.wC, 0, M.T_END, { n: 400, pal: 'blue', name: "½Cv²" });
    const wl = asm('enL', root, { title: "在電感器中", sub: "½Li²,在它的磁場中" });
    curve(G, wl, M.wL, 0, M.T_END, { n: 400, pal: 'red', name: "½Li²" });
    const tot = asm('enTotal', root, { title: "總儲存能量", sub: `起始為 ${fmt(M.W_TOTAL)} µJ,只會下降:電阻把它轉為熱` });
    curve(G, tot, t => M.wC(t) + M.wL(t), 0, M.T_END, { n: 400, pal: 'dark', tone: 'hi', name: "總能量" });
    const Pc = dot(wc, { pal: 'blue', r: 0.09, name: "現在" }), Pl = dot(wl, { pal: 'red', r: 0.09, name: "現在" }), Pt = dot(tot, { pal: 'dark', r: 0.09, name: "現在" });
    updates.push(c => { const t = M.cursor(c, M.T_END); putAt(G, Pc, t, M.wC(t)); putAt(G, Pl, t, M.wL(t)); putAt(G, Pt, t, M.wC(t) + M.wL(t)); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
