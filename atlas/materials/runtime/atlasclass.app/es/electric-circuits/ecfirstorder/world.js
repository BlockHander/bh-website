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
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "Guía", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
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
    const g = asm('opCircuit', root, { title: "Un circuito RC", sub: `${M.ST.Vs} V conectados a ${M.ST.R / 1e3} kΩ y ${M.ST.C * 1e6} µF` });
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6]); K.wire(g, [[-2.6, 1.6], [-2.2, 1.6]]); const s = K.sw(g, [-2.2, 1.6], [-1.0, 1.6]);
    K.R(g, [-1.0, 1.6], [1.4, 1.6]); K.wire(g, [[1.4, 1.6], [2.4, 1.6]]); K.C(g, [2.4, 1.6], [2.4, -1.6]); K.wire(g, [[-2.6, -1.6], [2.4, -1.6]]);
    const fl = K.flow(g, [[-2.6, -1.6], [-2.6, 1.6], [2.4, 1.6], [2.4, -1.6]], { n: 14 });
    mark(`${M.ST.Vs} V`, () => S.P(-3.45, 0)); mark(`${M.ST.R / 1e3} kΩ`, () => S.P(0.2, 2.05)); mark(`${M.ST.C * 1e6} µF`, () => S.P(3.15, 0.45)); mark("<i>v<sub>C</sub></i>", () => S.P(3.05, -0.35), "vec red"); mark("<i>t</i> = 0", () => S.P(-1.6, 2.15));
    const G = graph([cx + 3.3, cy], [0, 500], [0, 12], [50, 1], [100, 2], "<i>t</i> (ms)", "<span><i>v<sub>C</sub></i> (V)</span>");
    const w = asm('opCurve', root, { title: "El voltaje del capacitor", sub: `${M.ST.V0} V → ${M.ST.Vs} V, casi todo el camino en ${fmt(3 * M.TAU_ST, 0)} ms` });
    line(w, G, [0, M.ST.Vs], [500, M.ST.Vs]);
    curve(G, w, M.vST, 0, 500, { n: 300, pal: 'red', name: "v_C(t)" });
    const P = dot(w, { pal: 'red', r: 0.1, name: "Ahora" });
    updates.push(c => { const t = M.cursor(c, 500); putAt(G, P, t, M.vST(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_ST)); });
  }

  // ---------- 6.1 a capacitor: i = C dv/dt ----------
  {
    const [cx, cy] = SPOT.capacitor;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('caCircuit', root, { title: "Una fuente que alimenta un capacitor", sub: `una rampa de voltaje que sube y baja en ${M.CAP.C * 1e6} µF` });
    K.vs(g, [-1.6, -1.6], [-1.6, 1.6]); K.wire(g, [[-1.6, 1.6], [1.6, 1.6]]); K.C(g, [1.6, 1.6], [1.6, -1.6]); K.wire(g, [[-1.6, -1.6], [1.6, -1.6]]);
    const fl = K.flow(g, [[-1.6, -1.6], [-1.6, 1.6], [1.6, 1.6], [1.6, -1.6]], { n: 12 });
    mark("<i>v</i>(<i>t</i>)", () => S.P(-2.4, 0), "vec blue"); mark(`${M.CAP.C * 1e6} µF`, () => S.P(2.4, 0.45)); mark("<i>i</i>", () => S.P(0, 2.05), "vec red");
    const G = graph([cx + 3.3, cy], [0, 12], [-6, 12], [1, 1], [2, 2], "<i>t</i> (ms)", "<span><i>v</i> (V), <i>i</i> (mA)</span>");
    const w = asm('caWaves', root, { title: "Voltaje y corriente", sub: `la corriente es ${fmt(M.CAP_I, 0)} mA mientras v sube, −${fmt(M.CAP_I, 0)} mA mientras baja` });
    line(w, G, [0, 0], [12, 0]);
    const v = liveCurve(G, w, { pal: 'blue', name: 'v(t)', n: 240 }), i = liveCurve(G, w, { pal: 'red', name: 'i(t)', n: 480 });
    updates.push(c => { const s0 = M.scroll1(c); v.set(t => M.triV(t + s0), 0, 12); i.set(t => M.capI(t + s0 + 1e-9), 0, 12); fl.set(1.5 * M.triV(s0) / M.CAP.Vp); });
  }

  // ---------- 6.2 an inductor: v = L di/dt ----------
  {
    const [cx, cy] = SPOT.inductor;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('inCircuit', root, { title: "Una fuente que alimenta un inductor", sub: `una rampa de corriente que sube y baja por ${M.IND.L * 1e3} mH` });
    K.is(g, [-1.6, -1.6], [-1.6, 1.6]); K.wire(g, [[-1.6, 1.6], [1.6, 1.6]]); K.L(g, [1.6, 1.6], [1.6, -1.6]); K.wire(g, [[-1.6, -1.6], [1.6, -1.6]]);
    mark("<i>i</i>(<i>t</i>)", () => S.P(-2.4, 0), "vec blue"); mark(`${M.IND.L * 1e3} mH`, () => S.P(2.55, 0.45)); mark("<i>v</i>", () => S.P(2.35, -0.45), "vec red");
    const G = graph([cx + 3.3, cy], [0, 24], [-6, 6], [2, 1], [4, 2], "<i>t</i> (ms)", "<span><i>i</i> (A), <i>v</i> (V)</span>");
    const w = asm('inWaves', root, { title: "Corriente y voltaje", sub: `el voltaje es ${fmt(M.IND_V, 0)} V mientras i sube, −${fmt(M.IND_V, 0)} V mientras baja` });
    line(w, G, [0, 0], [24, 0]);
    const i = liveCurve(G, w, { pal: 'blue', name: 'i(t)', n: 240 }), v = liveCurve(G, w, { pal: 'red', name: 'v(t)', n: 480 });
    updates.push(c => { const s0 = M.scroll2(c); i.set(t => M.triI(t + s0), 0, 24); v.set(t => M.indV(t + s0 + 1e-9), 0, 24); });
  }

  // ---------- 6.3 series and parallel capacitors ----------
  {
    const [cx, cy] = SPOT.combine, [a, b] = M.PAIR;
    {
      const { S, K } = pad([cx - 2.9, cy], [-2.6, 2.6]);
      const g = asm('coParallel', root, { title: "Capacitores en paralelo", sub: `${a} + ${b} = ${M.SUMP} µF: las capacitancias se suman` });
      K.term(g, [0, 2.1]); K.wire(g, [[0, 2.1], [0, 1.2]]); K.wire(g, [[-1.2, 1.2], [1.2, 1.2]]); K.node(g, [0, 1.2]);
      K.C(g, [-1.2, 1.2], [-1.2, -1.2]); K.C(g, [1.2, 1.2], [1.2, -1.2]);
      K.wire(g, [[-1.2, -1.2], [1.2, -1.2]]); K.node(g, [0, -1.2]); K.wire(g, [[0, -1.2], [0, -2.1]]); K.term(g, [0, -2.1]);
      mark(`${a} µF`, () => S.P(-2.1, 0)); mark(`${b} µF`, () => S.P(2.1, 0)); mark(`= ${M.SUMP} µF`, () => S.P(0, -2.55), "vec red");
    }
    {
      const { S, K } = pad([cx + 2.9, cy], [-2.6, 2.6]);
      const g = asm('coSeries', root, { title: "Capacitores en serie", sub: `${a}·${b}/(${a} + ${b}) = ${fmt(M.RECIP)} µF: los recíprocos se suman` });
      K.term(g, [0, 2.1]); K.C(g, [0, 2.1], [0, 0]); K.node(g, [0, 0]); K.C(g, [0, 0], [0, -2.1]); K.term(g, [0, -2.1]);
      mark(`${a} µF`, () => S.P(0.95, 1.05)); mark(`${b} µF`, () => S.P(0.95, -1.05)); mark(`= ${fmt(M.RECIP)} µF`, () => S.P(0, -2.55), "vec red");
    }
  }

  // ---------- 6.4 the RC natural response ----------
  {
    const [cx, cy] = SPOT.rcnat;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('rnCircuit', root, { title: "Un capacitor cargado y un resistor", sub: `${M.RC.V0} V en ${M.RC.C * 1e6} µF; el interruptor se cierra sobre ${M.RC.R / 1e3} kΩ en t = 0` });
    const s = natural(S, K, g, 'C');
    const fl = K.flow(g, LOOP, { n: 12 });
    mark(`${M.RC.C * 1e6} µF`, () => S.P(-2.95, 0.45)); mark("<i>v</i>", () => S.P(-2.75, -0.4), "vec red"); mark(`${M.RC.R / 1e3} kΩ`, () => S.P(2.85, 0)); mark("<i>t</i> = 0", () => S.P(0, 2.15));
    const G = graph([cx + 3.3, cy], [0, 50], [0, 12], [5, 1], [10, 2], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const w = asm('rnCurve', root, { title: "El decaimiento", sub: `v = ${M.RC.V0}e^(−t/τ), τ = RC = ${fmt(M.TAU_RC)} ms` });
    curve(G, w, M.vRC, 0, 50, { n: 300, pal: 'red', name: 'v(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "Ahora" });
    const tau = asm('rnTau', root, { title: "Una constante de tiempo", sub: `en t = τ el voltaje es el ${fmt(M.FRACS[0] * 100, 1)}% de su valor inicial; la pendiente inicial llega a cero en τ` });
    line(tau, G, [0, M.RC.V0], [M.TAU_RC, 0], { pal: 'blue', tone: 'hi' }); line(tau, G, [M.TAU_RC, 0], [M.TAU_RC, M.vRC(M.TAU_RC)], { pal: 'blue', tone: 'hi' });
    putAt(G, dot(tau, { pal: 'blue', r: 0.09, name: 'v(τ)' }), M.TAU_RC, M.vRC(M.TAU_RC));
    mark('τ', () => G.P(M.TAU_RC + 1.6, 0.9), "vec blue");
    updates.push(c => { const t = M.cursor(c, 50); putAt(G, P, t, M.vRC(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_RC)); });
  }

  // ---------- 6.5 the RL natural response ----------
  {
    const [cx, cy] = SPOT.rlnat;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('lnCircuit', root, { title: "Un inductor y un resistor", sub: `${M.RL.I0} A en ${M.RL.L * 1e3} mH, dejados fluir por ${M.RL.R} Ω` });
    const s = natural(S, K, g, 'L');
    const fl = K.flow(g, [[-2, -1.6], [-2, 1.6], [2, 1.6], [2, -1.6]], { n: 12 });
    mark(`${M.RL.L * 1e3} mH`, () => S.P(-3.0, 0.45)); mark("<i>i</i>", () => S.P(-1.3, 2.1), "vec red"); mark(`${M.RL.R} Ω`, () => S.P(2.75, 0)); mark("<i>t</i> = 0", () => S.P(0, 2.15));
    const G = graph([cx + 3.3, cy], [0, 25], [0, 3.5], [2.5, 0.5], [5, 1], "<i>t</i> (ms)", "<span><i>i</i> (A)</span>");
    const w = asm('lnCurve', root, { title: "El decaimiento", sub: `i = ${M.RL.I0}e^(−t/τ), τ = L/R = ${fmt(M.TAU_RL)} ms` });
    curve(G, w, M.iRL, 0, 25, { n: 300, pal: 'red', name: 'i(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "Ahora" });
    line(w, G, [M.TAU_RL, 0], [M.TAU_RL, M.iRL(M.TAU_RL)]); mark('τ', () => G.P(M.TAU_RL + 0.8, 0.25));
    updates.push(c => { const t = M.cursor(c, 25); putAt(G, P, t, M.iRL(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_RL)); });
  }

  // ---------- 6.6 the step response ----------
  {
    const [cx, cy] = SPOT.step;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('stCircuit', root, { title: "Un escalón en un circuito RC", sub: `${M.ST.Vs} V a través de ${M.ST.R / 1e3} kΩ sobre ${M.ST.C * 1e6} µF que empieza en ${M.ST.V0} V` });
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6]); K.wire(g, [[-2.6, 1.6], [-2.2, 1.6]]); const s = K.sw(g, [-2.2, 1.6], [-1.0, 1.6]);
    K.R(g, [-1.0, 1.6], [1.4, 1.6]); K.wire(g, [[1.4, 1.6], [2.4, 1.6]]); K.C(g, [2.4, 1.6], [2.4, -1.6]); K.wire(g, [[-2.6, -1.6], [2.4, -1.6]]);
    const fl = K.flow(g, [[-2.6, -1.6], [-2.6, 1.6], [2.4, 1.6], [2.4, -1.6]], { n: 14 });
    mark(`${M.ST.Vs} V`, () => S.P(-3.45, 0), "vec blue"); mark(`${M.ST.R / 1e3} kΩ`, () => S.P(0.2, 2.05)); mark(`${M.ST.C * 1e6} µF`, () => S.P(3.2, 0.45)); mark("<i>v</i>", () => S.P(3.0, -0.35), "vec red"); mark("<i>t</i> = 0", () => S.P(-1.6, 2.15));
    const G = graph([cx + 3.3, cy], [0, 500], [0, 12], [50, 1], [100, 2], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const ends = asm('stEnds', root, { title: "Dónde empieza y dónde termina", sub: `v(0) = ${M.ST.V0} V (the capacitor can’t jump), v(∞) = ${M.ST.Vs} V (a charged capacitor is an open circuit)` });
    line(ends, G, [0, M.ST.Vs], [500, M.ST.Vs], { pal: 'blue', tone: 'hi' }); putAt(G, dot(ends, { pal: 'blue', r: 0.09, name: 'v(0)' }), 0, M.ST.V0);
    const w = asm('stCurve', root, { title: "La respuesta al escalón", sub: `v = ${M.ST.Vs} + (${M.ST.V0} − ${M.ST.Vs})e^(−t/τ), τ = ${fmt(M.TAU_ST, 0)} ms` });
    curve(G, w, M.vST, 0, 500, { n: 300, pal: 'red', name: 'v(t)' });
    const P = dot(w, { pal: 'red', r: 0.1, name: "Ahora" });
    updates.push(c => { const t = M.cursor(c, 500); putAt(G, P, t, M.vST(t)); s.set(swAt(c)); decayFlow(fl, 1 - Math.exp(-t / M.TAU_ST)); });
  }

  // ---------- 6.7 a square wave into RC ----------
  {
    const [cx, cy] = SPOT.square;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('sqCircuit', root, { title: "Una onda cuadrada en un RC", sub: `0 V y ${M.SQ.V} V alternados, cada uno durante ${M.SQ.half}τ` });
    K.vs(g, [-2, -1.6], [-2, 1.6]); K.R(g, [-2, 1.6], [2, 1.6]); K.C(g, [2, 1.6], [2, -1.6]); K.wire(g, [[-2, -1.6], [2, -1.6]]);
    mark("<i>v</i><sub>ent</sub>", () => S.P(-2.75, 0), "vec blue"); mark("<i>R</i>", () => S.P(0, 2.05)); mark("<i>C</i>", () => S.P(2.6, 0.45)); mark("<i>v<sub>C</sub></i>", () => S.P(2.7, -0.35), "vec red");
    const G = graph([cx + 3.3, cy], [0, 8], [0, 12], [0.5, 1], [1, 2], "<i>t</i> (τ)", "<span><i>v</i> (V)</span>");
    const inp = asm('sqIn', root, { title: "La entrada", sub: `${M.SQ.V} V durante ${M.SQ.half}τ, luego 0 V durante ${M.SQ.half}τ` });
    const vi = liveCurve(G, inp, { pal: 'blue', name: "v_ent", n: 640 });
    const w = asm('sqOut', root, { title: "El voltaje del capacitor", sub: `arcos exponenciales entre ${fmt(M.SQ_LO)} V y ${fmt(M.SQ_HI)} V` });
    const vc = liveCurve(G, w, { pal: 'red', name: "v_C", n: 320 });
    updates.push(c => { const s0 = M.scroll7(c); vi.set(t => M.sqIn(t + s0 + 1e-9), 0, 8); vc.set(t => M.sqC(t + s0), 0, 8); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
