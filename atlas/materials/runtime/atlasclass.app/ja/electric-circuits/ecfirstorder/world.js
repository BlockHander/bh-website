// The figure: first-order circuits drawn as schematics, each beside graph paper with its voltage or current against
// time. Red is the page's subject (the capacitor voltage, the inductor current); blue the drive. Transients replay on a
// time cursor that runs once per loop; driven waves scroll a whole number of periods per run. Every number comes from
// model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], capacitor: [30, 0], inductor: [60, 0], combine: [90, 0], rcnat: [120, 0], rlnat: [150, 0], step: [180, 0], square: [210, 0] };

// graph paper about 4.4 wide and 4.6 tall centred at c
function plot(root, c, x, y, { grid, ticks, names }) {
  const unit = 4.4 / (x[1] - x[0]), k = 4.6 / ((y[1] - y[0]) * unit);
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
  const graph = (c, x, y, grid, ticks, xName, yName) => { const G = plot(root, c, x, y, { grid, ticks, names: { xName, yName } }); labels.push(...G.labels); return G; };
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "ガイド", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
  const LOOP = [[-2, 1.6], [2, 1.6], [2, -1.6], [-2, -1.6]];
  // a capacitor (or inductor) on the left, a switch along the top, a resistor on the right: the natural-response loop
  function natural(S, K, g, kind) {
    (kind === 'C' ? K.C : K.L)(g, [-2, -1.6], [-2, 1.6]);
    K.wire(g, [[-2, 1.6], [-0.6, 1.6]]); const s = K.sw(g, [-0.6, 1.6], [0.6, 1.6]); K.wire(g, [[0.6, 1.6], [2, 1.6]]);
    K.R(g, [2, 1.6], [2, -1.6]); K.wire(g, [[-2, -1.6], [2, -1.6]]);
    return s;
  }
  // the switch opens just before each replay and closes at t = 0
  const swAt = c => (M.U(c) < 0.035 ? 1 : 0);
  // charge carried round a loop by a decaying current: n spacings of travel in all, nearly all of it by 5τ
  const decayFlow = (m, frac) => m.set(3 * frac);

  // ---------- opener: a capacitor charging through a resistor ----------
  {
    const [cx, cy] = SPOT.open;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('opCircuit', root, { title: "RC回路", sub: `${M.ST.Vs} V を ${M.ST.R / 1e3} kΩ と ${M.ST.C * 1e6} µF につなぐ` });
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6]); K.wire(g, [[-2.6, 1.6], [-2.2, 1.6]]); const s = K.sw(g, [-2.2, 1.6], [-1.0, 1.6]);
    K.R(g, [-1.0, 1.6], [1.4, 1.6]); K.wire(g, [[1.4, 1.6], [2.4, 1.6]]); K.C(g, [2.4, 1.6], [2.4, -1.6]); K.wire(g, [[-2.6, -1.6], [2.4, -1.6]]);
    const fl = K.flow(g, [[-2.6, -1.6], [-2.6, 1.6], [2.4, 1.6], [2.4, -1.6]], { n: 14 });
    mark(`${M.ST.Vs} V`, () => S.P(-3.45, 0)); mark(`${M.ST.R / 1e3} kΩ`, () => S.P(0.2, 2.05)); mark(`${M.ST.C * 1e6} µF`, () => S.P(3.15, 0.45)); mark("<i>v<sub>C</sub></i>", () => S.P(3.05, -0.35), "vec red"); mark("<i>t</i> = 0", () => S.P(-1.6, 2.15));
    const G = graph([cx + 3.3, cy], [0, 500], [0, 12], [50, 1], [100, 2], "<i>t</i> (ms)", "<span><i>v<sub>C</sub></i> (V)</span>");
    const w = asm('opCurve', root, { title: "コンデンサーの電圧", sub: `${M.ST.V0} V → ${M.ST.Vs} V、${fmt(3 * M.TAU_ST, 0)} ms でほぼ到達` });
    line(w, G, [0, M.ST.Vs], [500, M.ST.Vs]);
    curve(G, w, M.vST, 0, 500, { n: 300, pal: 'red', name: "v_C(t)" });
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    updates.push(c => { const t = M.cursor(c, 500); putAt(G, P, t, M.vST(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_ST)); });
  }

  // ---------- 6.1 a capacitor: i = C dv/dt ----------
  {
    const [cx, cy] = SPOT.capacitor;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('caCircuit', root, { title: "コンデンサーを駆動する電源", sub: `${M.CAP.C * 1e6} µF にかかる、上がって下がるランプ状の電圧` });
    K.vs(g, [-1.6, -1.6], [-1.6, 1.6]); K.wire(g, [[-1.6, 1.6], [1.6, 1.6]]); K.C(g, [1.6, 1.6], [1.6, -1.6]); K.wire(g, [[-1.6, -1.6], [1.6, -1.6]]);
    const fl = K.flow(g, [[-1.6, -1.6], [-1.6, 1.6], [1.6, 1.6], [1.6, -1.6]], { n: 12 });
    mark("<i>v</i>(<i>t</i>)", () => S.P(-2.4, 0), "vec blue"); mark(`${M.CAP.C * 1e6} µF`, () => S.P(2.4, 0.45)); mark("<i>i</i>", () => S.P(0, 2.05), "vec red");
    const G = graph([cx + 3.3, cy], [0, 12], [-6, 12], [1, 1], [2, 2], "<i>t</i> (ms)", "<span><i>v</i> (V), <i>i</i> (mA)</span>");
    const w = asm('caWaves', root, { title: "電圧と電流", sub: `v が上がる間は電流 ${fmt(M.CAP_I, 0)} mA、下がる間は −${fmt(M.CAP_I, 0)} mA` });
    line(w, G, [0, 0], [12, 0]);
    const v = liveCurve(G, w, { pal: 'blue', name: 'v(t)', n: 240 }), i = liveCurve(G, w, { pal: 'red', name: 'i(t)', n: 480 });
    updates.push(c => { const s0 = M.scroll1(c); v.set(t => M.triV(t + s0), 0, 12); i.set(t => M.capI(t + s0 + 1e-9), 0, 12); fl.set(1.5 * M.triV(s0) / M.CAP.Vp); });
  }

  // ---------- 6.2 an inductor: v = L di/dt ----------
  {
    const [cx, cy] = SPOT.inductor;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('inCircuit', root, { title: "インダクターを駆動する電源", sub: `${M.IND.L * 1e3} mH を流れる、上がって下がるランプ状の電流` });
    K.is(g, [-1.6, -1.6], [-1.6, 1.6]); K.wire(g, [[-1.6, 1.6], [1.6, 1.6]]); K.L(g, [1.6, 1.6], [1.6, -1.6]); K.wire(g, [[-1.6, -1.6], [1.6, -1.6]]);
    mark("<i>i</i>(<i>t</i>)", () => S.P(-2.4, 0), "vec blue"); mark(`${M.IND.L * 1e3} mH`, () => S.P(2.55, 0.45)); mark("<i>v</i>", () => S.P(2.35, -0.45), "vec red");
    const G = graph([cx + 3.3, cy], [0, 24], [-6, 6], [2, 1], [4, 2], "<i>t</i> (ms)", "<span><i>i</i> (A), <i>v</i> (V)</span>");
    const w = asm('inWaves', root, { title: "電流と電圧", sub: `i が上がる間は電圧 ${fmt(M.IND_V, 0)} V、下がる間は −${fmt(M.IND_V, 0)} V` });
    line(w, G, [0, 0], [24, 0]);
    const i = liveCurve(G, w, { pal: 'blue', name: 'i(t)', n: 240 }), v = liveCurve(G, w, { pal: 'red', name: 'v(t)', n: 480 });
    updates.push(c => { const s0 = M.scroll2(c); i.set(t => M.triI(t + s0), 0, 24); v.set(t => M.indV(t + s0 + 1e-9), 0, 24); });
  }

  // ---------- 6.3 series and parallel capacitors ----------
  {
    const [cx, cy] = SPOT.combine, [a, b] = M.PAIR;
    {
      const { S, K } = pad([cx - 2.9, cy], [-2.6, 2.6]);
      const g = asm('coParallel', root, { title: "並列のコンデンサー", sub: `${a} + ${b} = ${M.SUMP} µF：静電容量は足し算` });
      K.term(g, [0, 2.1]); K.wire(g, [[0, 2.1], [0, 1.2]]); K.wire(g, [[-1.2, 1.2], [1.2, 1.2]]); K.node(g, [0, 1.2]);
      K.C(g, [-1.2, 1.2], [-1.2, -1.2]); K.C(g, [1.2, 1.2], [1.2, -1.2]);
      K.wire(g, [[-1.2, -1.2], [1.2, -1.2]]); K.node(g, [0, -1.2]); K.wire(g, [[0, -1.2], [0, -2.1]]); K.term(g, [0, -2.1]);
      mark(`${a} µF`, () => S.P(-2.1, 0)); mark(`${b} µF`, () => S.P(2.1, 0)); mark(`= ${M.SUMP} µF`, () => S.P(0, -2.55), "vec red");
    }
    {
      const { S, K } = pad([cx + 2.9, cy], [-2.6, 2.6]);
      const g = asm('coSeries', root, { title: "直列のコンデンサー", sub: `${a}·${b}/(${a} + ${b}) = ${fmt(M.RECIP)} µF：逆数の和` });
      K.term(g, [0, 2.1]); K.C(g, [0, 2.1], [0, 0]); K.node(g, [0, 0]); K.C(g, [0, 0], [0, -2.1]); K.term(g, [0, -2.1]);
      mark(`${a} µF`, () => S.P(0.95, 1.05)); mark(`${b} µF`, () => S.P(0.95, -1.05)); mark(`= ${fmt(M.RECIP)} µF`, () => S.P(0, -2.55), "vec red");
    }
  }

  // ---------- 6.4 the RC natural response ----------
  {
    const [cx, cy] = SPOT.rcnat;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('rnCircuit', root, { title: "充電されたコンデンサーと抵抗", sub: `${M.RC.C * 1e6} µF に ${M.RC.V0} V。t = 0 でスイッチが ${M.RC.R / 1e3} kΩ につながる` });
    const s = natural(S, K, g, 'C');
    const fl = K.flow(g, LOOP, { n: 12 });
    mark(`${M.RC.C * 1e6} µF`, () => S.P(-2.95, 0.45)); mark("<i>v</i>", () => S.P(-2.75, -0.4), "vec red"); mark(`${M.RC.R / 1e3} kΩ`, () => S.P(2.85, 0)); mark("<i>t</i> = 0", () => S.P(0, 2.15));
    const G = graph([cx + 3.3, cy], [0, 50], [0, 12], [5, 1], [10, 2], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const w = asm('rnCurve', root, { title: "減衰", sub: `v = ${M.RC.V0}e^(−t/τ)、τ = RC = ${fmt(M.TAU_RC)} ms` });
    curve(G, w, M.vRC, 0, 50, { n: 300, pal: 'red', name: 'v(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    const tau = asm('rnTau', root, { title: "時定数一つ分", sub: `t = τ で電圧は最初の ${fmt(M.FRACS[0] * 100, 1)}%。最初の傾きは τ でゼロに届く` });
    line(tau, G, [0, M.RC.V0], [M.TAU_RC, 0], { pal: 'blue', tone: 'hi' }); line(tau, G, [M.TAU_RC, 0], [M.TAU_RC, M.vRC(M.TAU_RC)], { pal: 'blue', tone: 'hi' });
    putAt(G, dot(tau, { pal: 'blue', r: 0.09, name: 'v(τ)' }), M.TAU_RC, M.vRC(M.TAU_RC));
    mark('τ', () => G.P(M.TAU_RC + 1.6, 0.9), "vec blue");
    updates.push(c => { const t = M.cursor(c, 50); putAt(G, P, t, M.vRC(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_RC)); });
  }

  // ---------- 6.5 the RL natural response ----------
  {
    const [cx, cy] = SPOT.rlnat;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('lnCircuit', root, { title: "インダクターと抵抗", sub: `${M.RL.L * 1e3} mH に ${M.RL.I0} A、それを ${M.RL.R} Ω に流すままにする` });
    const s = natural(S, K, g, 'L');
    const fl = K.flow(g, [[-2, -1.6], [-2, 1.6], [2, 1.6], [2, -1.6]], { n: 12 });
    mark(`${M.RL.L * 1e3} mH`, () => S.P(-3.0, 0.45)); mark("<i>i</i>", () => S.P(-1.3, 2.1), "vec red"); mark(`${M.RL.R} Ω`, () => S.P(2.75, 0)); mark("<i>t</i> = 0", () => S.P(0, 2.15));
    const G = graph([cx + 3.3, cy], [0, 25], [0, 3.5], [2.5, 0.5], [5, 1], "<i>t</i> (ms)", "<span><i>i</i> (A)</span>");
    const w = asm('lnCurve', root, { title: "減衰", sub: `i = ${M.RL.I0}e^(−t/τ)、τ = L/R = ${fmt(M.TAU_RL)} ms` });
    curve(G, w, M.iRL, 0, 25, { n: 300, pal: 'red', name: 'i(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    line(w, G, [M.TAU_RL, 0], [M.TAU_RL, M.iRL(M.TAU_RL)]); mark('τ', () => G.P(M.TAU_RL + 0.8, 0.25));
    updates.push(c => { const t = M.cursor(c, 25); putAt(G, P, t, M.iRL(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_RL)); });
  }

  // ---------- 6.6 the step response ----------
  {
    const [cx, cy] = SPOT.step;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('stCircuit', root, { title: "RC 回路へのステップ", sub: `${M.ST.V0} V から始まる ${M.ST.C * 1e6} µF に、${M.ST.R / 1e3} kΩ を通して ${M.ST.Vs} V` });
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6]); K.wire(g, [[-2.6, 1.6], [-2.2, 1.6]]); const s = K.sw(g, [-2.2, 1.6], [-1.0, 1.6]);
    K.R(g, [-1.0, 1.6], [1.4, 1.6]); K.wire(g, [[1.4, 1.6], [2.4, 1.6]]); K.C(g, [2.4, 1.6], [2.4, -1.6]); K.wire(g, [[-2.6, -1.6], [2.4, -1.6]]);
    const fl = K.flow(g, [[-2.6, -1.6], [-2.6, 1.6], [2.4, 1.6], [2.4, -1.6]], { n: 14 });
    mark(`${M.ST.Vs} V`, () => S.P(-3.45, 0), "vec blue"); mark(`${M.ST.R / 1e3} kΩ`, () => S.P(0.2, 2.05)); mark(`${M.ST.C * 1e6} µF`, () => S.P(3.2, 0.45)); mark("<i>v</i>", () => S.P(3.0, -0.35), "vec red"); mark("<i>t</i> = 0", () => S.P(-1.6, 2.15));
    const G = graph([cx + 3.3, cy], [0, 500], [0, 12], [50, 1], [100, 2], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const ends = asm('stEnds', root, { title: "始まりと終わり", sub: `v(0) = ${M.ST.V0} V (the capacitor can’t jump), v(∞) = ${M.ST.Vs} V (a charged capacitor is an open circuit)` });
    line(ends, G, [0, M.ST.Vs], [500, M.ST.Vs], { pal: 'blue', tone: 'hi' }); putAt(G, dot(ends, { pal: 'blue', r: 0.09, name: 'v(0)' }), 0, M.ST.V0);
    const w = asm('stCurve', root, { title: "ステップ応答", sub: `v = ${M.ST.Vs} + (${M.ST.V0} − ${M.ST.Vs})e^(−t/τ)、τ = ${fmt(M.TAU_ST, 0)} ms` });
    curve(G, w, M.vST, 0, 500, { n: 300, pal: 'red', name: 'v(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "現在" });
    updates.push(c => { const t = M.cursor(c, 500); putAt(G, P, t, M.vST(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_ST)); });
  }

  // ---------- 6.7 a square wave into RC ----------
  {
    const [cx, cy] = SPOT.square;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('sqCircuit', root, { title: "RC に方形波を入力する", sub: `0 V と ${M.SQ.V} V が交互に、それぞれ ${M.SQ.half}τ ずつ` });
    K.vs(g, [-2, -1.6], [-2, 1.6]); K.R(g, [-2, 1.6], [2, 1.6]); K.C(g, [2, 1.6], [2, -1.6]); K.wire(g, [[-2, -1.6], [2, -1.6]]);
    mark("<i>v</i><sub>in</sub>", () => S.P(-2.75, 0), "vec blue"); mark("<i>R</i>", () => S.P(0, 2.05)); mark("<i>C</i>", () => S.P(2.6, 0.45)); mark("<i>v<sub>C</sub></i>", () => S.P(2.7, -0.35), "vec red");
    const G = graph([cx + 3.3, cy], [0, 8], [0, 12], [0.5, 1], [1, 2], "<i>t</i> (τ)", "<span><i>v</i> (V)</span>");
    const inp = asm('sqIn', root, { title: "入力", sub: `${M.SQ.V} V が ${M.SQ.half}τ、そのあと 0 V が ${M.SQ.half}τ` });
    const vi = liveCurve(G, inp, { pal: 'blue', name: "v_in", n: 640 });
    const w = asm('sqOut', root, { title: "コンデンサーの電圧", sub: `${fmt(M.SQ_LO)} V と ${fmt(M.SQ_HI)} V の間を結ぶ指数関数の弧` });
    const vc = liveCurve(G, w, { pal: 'red', name: "v_C", n: 320 });
    updates.push(c => { const s0 = M.scroll7(c); vi.set(t => M.sqIn(t + s0 + 1e-9), 0, 8); vc.set(t => M.sqC(t + s0), 0, 8); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
