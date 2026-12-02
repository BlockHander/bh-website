// The figure: op-amp circuits drawn as schematics, each beside graph paper with its input (blue) and output (red)
// against time, or its transfer curve. Red is the output and the page's subject; blue the input. Waves scroll with the
// clock (the input's period, 2 s, divides the 12 s run). Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], opamp: [30, 0], ideal: [60, 0], inverting: [90, 0], summing: [120, 0], noninv: [150, 0], difference: [180, 0], saturation: [210, 0] };

function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {} }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const pad = (c, x = [-3.8, 3.6], y = [-2.6, 2.6], unit = 0.66) => { const S = sheet(root, { c, x, y, unit }); return { S, K: schem(S) }; };
  // a graph of v against t: two periods of the input, scrolling
  const scope = (c, { y = [-6, 6], k = 0.36, ticks = 2, unit = 1.1 } = {}) => { const G = board(root, { c, x: [0, 4], y, unit, k, grid: [0.5, 1], ticks: [1, ticks], names: { xName: "<i>t</i> (s)", yName: "<span><i>v</i> (V)</span>" } }); labels.push(...G.labels); return G; };
  const trace = (G, g, fn, pal, name) => { const m = liveCurve(G, g, { pal, name, n: 200 }); updates.push(c => m.set(t => fn(t + c), 0, 4)); return m; };

  // the inverting amplifier on sheet (S, K): op amp at (0.8, 0); returns the assemblies' parts in g
  function inverting(S, K, g, { src = true, rs = `${M.INV.Rs} kΩ`, rf = `${M.INV.Rf} kΩ` } = {}) {
    const o = K.opamp(g, [0.8, 0]), n = [-0.6, o.inv[1]];
    if (src) { K.vs(g, [-3, -1.6], [-3, n[1]], { ac: true }); K.gnd(g, [-3, -1.6]); }
    K.R(g, [-3, n[1]], n); K.wire(g, [n, o.inv]); K.node(g, n);
    K.wire(g, [n, [-0.6, 1.6]]); K.R(g, [-0.6, 1.6], [2.4, 1.6]); K.wire(g, [[2.4, 1.6], [2.4, 0]]); K.wire(g, [o.out, [3.1, 0]]); K.node(g, [2.4, 0]); K.term(g, [3.1, 0]);
    K.wire(g, [o.non, [-0.25, o.non[1]], [-0.25, -1.3]]); K.gnd(g, [-0.25, -1.3]);
    mark(rs, () => S.P(-1.8, n[1] + 0.45)); mark(rf, () => S.P(0.9, 2.05)); mark("<i>v<sub>o</sub></i>", () => S.P(3.3, 0.4), "vec red");
    if (src) mark("<i>v<sub>s</sub></i>", () => S.P(-3.75, -0.6), "vec blue");
    mark('−', () => S.P(0.15, o.inv[1] + 0.32), 'vec'); mark('+', () => S.P(0.15, o.non[1] - 0.32), 'vec');
    return o;
  }

  // ---------- opener: the inverting amplifier and its waves ----------
  {
    const [cx, cy] = SPOT.open;
    const { S, K } = pad([cx - 3.4, cy]);
    const g = asm('opAmp', root, { title: "Un amplificador inversor", sub: `ganancia −${M.INV.Rf}: la salida es la entrada, ${M.INV.Rf} veces mayor y de cabeza` });
    inverting(S, K, g);
    const G = scope([cx + 3.3, cy]);
    const w = asm('opWaves', root, { title: "Entrada y salida", sub: `${M.IN_AMP} V de entrada (azul), ${fmt(Math.abs(M.G_INV) * M.IN_AMP)} V de salida (roja), invertida` });
    trace(G, w, M.vsT, 'blue', 'v_s'); trace(G, w, t => M.G_INV * M.vsT(t), 'red', 'v_o');
  }

  // ---------- 5.1 the op amp: its symbol and transfer curve ----------
  {
    const [cx, cy] = SPOT.opamp;
    const { S, K } = pad([cx - 3.2, cy], [-2.8, 2.8]);
    const g = asm('oaSymbol', root, { title: "El amplificador operacional", sub: "dos entradas, una salida, dos rieles de alimentación" });
    const o = K.opamp(g, [0, 0], { w: 1.9, h: 2.0 });
    K.wire(g, [o.inv, [o.inv[0] - 0.9, o.inv[1]]]); K.wire(g, [o.non, [o.non[0] - 0.9, o.non[1]]]); K.wire(g, [o.out, [o.out[0] + 0.9, 0]]);
    K.wire(g, [[0, 0.5], [0, 1.6]]); K.wire(g, [[0, -0.5], [0, -1.6]]);
    mark("<i>v</i><sub>−</sub> (inversora)", () => S.P(-2.1, o.inv[1] + 0.35)); mark("<i>v</i><sub>+</sub> (no inversora)", () => S.P(-2.1, o.non[1] - 0.35)); mark("<i>v<sub>o</sub></i>", () => S.P(1.8, 0.35), "vec red");
    mark(`+${M.VCC} V`, () => S.P(0, 1.95)); mark(`−${M.VCC} V`, () => S.P(0, -1.95));
    const G = board(root, { c: [cx + 3.2, cy], x: [-150, 150], y: [-15, 15], unit: 0.017, k: 10, grid: [25, 3], ticks: [50, 6], names: { xName: "<span><i>v<sub>d</sub></i> (µV)</span>", yName: "<span><i>v<sub>o</sub></i> (V)</span>" } });
    labels.push(...G.labels);
    const tc = asm('oaCurve', root, { title: "La curva de transferencia", sub: `pendiente A = ${M.A_OL.toExponential(0).replace('e+5', ' × 10⁵')} en una ventana de ±${M.VD_LIN * 1e6} µV, plana en los rieles fuera de ella` });
    curve(G, tc, x => M.vOut(x * 1e-6), -150, 150, { n: 600, pal: 'red', name: "v_o(v_d)" });
    const P = dot(tc, { pal: 'blue', r: 0.1, name: "Punto de operación" }); updates.push(c => { const v = M.vd1(c); putAt(G, P, v * 1e6, M.vOut(v)); });
  }

  // ---------- 5.2 the ideal op amp: a voltage follower showing the two rules ----------
  {
    const { S, K } = pad(SPOT.ideal);
    const g = asm('idFollower', root, { title: "Un seguidor de voltaje", sub: "la salida conectada directamente a la entrada −" });
    const o = K.opamp(g, [0.6, 0]);
    K.vs(g, [-2.6, -1.6], [-2.6, o.non[1]], { ac: true }); K.gnd(g, [-2.6, -1.6]); K.wire(g, [[-2.6, o.non[1]], o.non]);
    K.wire(g, [o.inv, [-0.5, o.inv[1]], [-0.5, 1.6], [2.0, 1.6], [2.0, 0]]); K.wire(g, [o.out, [2.8, 0]]); K.node(g, [2.0, 0]); K.term(g, [2.8, 0]);
    const r1 = asm('idCurrent', root, { title: "Regla 1: sin corriente de entrada", sub: "i₊ = i₋ = 0: las entradas no toman nada" });
    K.headed(r1, [-1.6, o.non[1] - 0.35], [-0.6, o.non[1] - 0.35], { pal: 'red' }); K.headed(r1, [-0.9, 1.2], [-0.9, 0.7], { pal: 'red' });
    const r2 = asm('idShort', root, { title: "Regla 2: el cortocircuito virtual", sub: "con retroalimentación negativa, v₊ = v₋" });
    K.outline(r2, [[-0.4, o.inv[1] + 0.25], [0.2, o.inv[1] + 0.25], [0.2, o.non[1] - 0.25], [-0.4, o.non[1] - 0.25]]);
    mark("<i>i</i> = 0", () => S.P(-1.1, o.non[1] - 0.8), "vec red"); mark("<i>i</i> = 0", () => S.P(-1.5, 0.95), "vec red");
    mark("<i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>", () => S.P(-0.1, -1.45), "vec red"); mark("<i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>", () => S.P(3.0, 0.45), 'vec'); mark("<i>v<sub>s</sub></i>", () => S.P(-3.3, -0.6), "vec blue");
  }

  // ---------- 5.3 the inverting amplifier ----------
  {
    const [cx, cy] = SPOT.inverting;
    const { S, K } = pad([cx - 3.4, cy]);
    const g = asm('ivCircuit', root, { title: "El amplificador inversor", sub: `v_o = −(R_f/R_s)v_s = ${fmt(M.G_INV)}v_s` });
    inverting(S, K, g, { rs: `<i>R<sub>s</sub></i> = ${M.INV.Rs} kΩ`, rf: `<i>R<sub>f</sub></i> = ${M.INV.Rf} kΩ` });
    const vg = asm('ivGround', root, { title: "La tierra virtual", sub: "v₋ = v₊ = 0: la entrada − está a 0 V sin tocar tierra" });
    K.node(vg, [-0.6, 0.4], { pal: 'red', rad: 0.15 });
    const G = scope([cx + 3.3, cy]);
    const w = asm('ivWaves', root, { title: "Entrada y salida", sub: `${M.IN_AMP} V pico a la entrada, ${fmt(Math.abs(M.G_INV))} V pico a la salida, desfasadas medio ciclo` });
    trace(G, w, M.vsT, 'blue', 'v_s'); trace(G, w, t => M.G_INV * M.vsT(t), 'red', 'v_o');
  }

  // ---------- 5.4 the summing amplifier: a 3-bit converter ----------
  {
    const [cx, cy] = SPOT.summing;
    const { S, K } = pad([cx - 3.3, cy], [-4.0, 3.6]);
    const g = asm('suCircuit', root, { title: "Un amplificador sumador", sub: `tres entradas a través de ${M.SUM.R.join(', ')} kΩ, R_f = ${M.SUM.Rf} kΩ` });
    const o = K.opamp(g, [1.2, -0.2]), n = [-0.4, o.inv[1]];
    const ys = [1.6, 0.6, -0.4];   // bit 2 (MSB) on top
    [2, 1, 0].forEach((b, j) => { const y = ys[j]; K.term(g, [-3.6, y]); K.R(g, [-3.6, y], [-0.4, y], { len: 0.9 }); mark(`${M.SUM.R[b]} kΩ`, () => S.P(-2.0, y + 0.42)); });
    K.wire(g, [[-0.4, ys[0]], n]); K.wire(g, [n, o.inv]); K.node(g, n); K.node(g, [-0.4, ys[1]]);
    K.wire(g, [[-0.4, ys[0]], [-0.4, 2.2]]); K.R(g, [-0.4, 2.2], [2.8, 2.2]); K.wire(g, [[2.8, 2.2], [2.8, -0.2]]); K.wire(g, [o.out, [3.3, -0.2]]); K.node(g, [2.8, -0.2]); K.term(g, [3.3, -0.2]);
    K.wire(g, [o.non, [0.2, o.non[1]], [0.2, -1.6]]); K.gnd(g, [0.2, -1.6]);
    mark(`${M.SUM.Rf} kΩ`, () => S.P(1.2, 2.62));
    const bitsA = asm('suBits', root, { title: "Los bits de entrada", sub: "0 V o 1 V cada uno; cuentan de 000 a 111" });
    [2, 1, 0].forEach((b, j) => { const D = dot(bitsA, { pal: 'blue', r: 0.12, name: `Bit ${b}` }); updates.push(c => { const on = M.bitsOf(M.code(c))[b]; D.visible = !!on; D.position.copy(S.P(-3.6, ys[j], 0.14)); });
      mark('', () => S.P(-4.1, ys[j]), "vec blue", () => `${M.bitsOf(M.code(nowC))[b]}`); });
    const G = board(root, { c: [cx + 3.3, cy], x: [0, 8], y: [-2, 0.2], unit: 0.62, k: 2.2, grid: [1, 0.25], ticks: [1, 0.5], names: { xName: 'code', yName: "<span><i>v<sub>o</sub></i> (V)</span>" } });
    labels.push(...G.labels);
    const st = asm('suSteps', root, { title: "Salida para cada código", sub: `escalones de ${fmt(-M.CODES[1])} V: un convertidor digital-analógico` });
    const bb = bars(G, st, 8, { pal: 'red', name: "Salida" }); bb.set(M.CODES.map((v, n) => [n + 0.15, n + 0.85, v]));
    const P = dot(st, { pal: 'blue', r: 0.1, name: "Este código" }); updates.push(c => { const n = M.code(c); putAt(G, P, n + 0.5, M.CODES[n], 0.2); });
  }

  // ---------- 5.5 the non-inverting amplifier ----------
  {
    const [cx, cy] = SPOT.noninv;
    const { S, K } = pad([cx - 3.4, cy]);
    const g = asm('niCircuit', root, { title: "El amplificador no inversor", sub: `v_o = (1 + R_f/R_s)v_s = ${fmt(M.G_NON)}v_s` });
    const o = K.opamp(g, [0.8, 0]), n = [-0.6, o.inv[1]];
    K.vs(g, [-3, -1.6], [-3, o.non[1]], { ac: true }); K.gnd(g, [-3, -1.6]); K.wire(g, [[-3, o.non[1]], o.non]);
    K.wire(g, [o.inv, n]); K.node(g, n); K.R(g, n, [-0.6, -1.6 + 0.3]); K.gnd(g, [-0.6, -1.3]);
    K.wire(g, [n, [-0.6, 1.6]]); K.R(g, [-0.6, 1.6], [2.4, 1.6]); K.wire(g, [[2.4, 1.6], [2.4, 0]]); K.wire(g, [o.out, [3.1, 0]]); K.node(g, [2.4, 0]); K.term(g, [3.1, 0]);
    mark(`<i>R<sub>s</sub></i> = ${M.NON.Rs} kΩ`, () => S.P(-1.9, -0.75)); mark(`<i>R<sub>f</sub></i> = ${M.NON.Rf} kΩ`, () => S.P(0.9, 2.05)); mark("<i>v<sub>s</sub></i>", () => S.P(-3.75, -0.9), "vec blue"); mark("<i>v<sub>o</sub></i>", () => S.P(3.3, 0.4), "vec red");
    mark('−', () => S.P(0.15, o.inv[1] + 0.32), 'vec'); mark('+', () => S.P(0.15, o.non[1] - 0.32), 'vec');
    const G = scope([cx + 3.3, cy]);
    const w = asm('niWaves', root, { title: "Entrada y salida", sub: `en fase, ${fmt(M.G_NON)} veces mayor` });
    trace(G, w, t => M.NON_IN * M.vsT(t), 'blue', 'v_s'); trace(G, w, t => M.G_NON * M.NON_IN * M.vsT(t), 'red', 'v_o');
  }

  // ---------- 5.6 the difference amplifier ----------
  {
    const [cx, cy] = SPOT.difference;
    const { S, K } = pad([cx - 3.4, cy]);
    const g = asm('dfCircuit', root, { title: "El amplificador diferencial", sub: `R₂/R₁ = R₄/R₃ = ${M.DIF.R2 / M.DIF.R1}: v_o = ${M.DIF.R2 / M.DIF.R1}(v₂ − v₁)` });
    const o = K.opamp(g, [1.0, 0]), n = [-0.4, o.inv[1]], p = [-0.4, o.non[1]];
    K.term(g, [-3.4, n[1]]); K.R(g, [-3.4, n[1]], n, { len: 0.9 }); K.wire(g, [n, o.inv]); K.node(g, n);
    K.term(g, [-3.4, p[1]]); K.R(g, [-3.4, p[1]], p, { len: 0.9 }); K.wire(g, [p, o.non]); K.node(g, p); K.R(g, p, [-0.4, -1.7], { len: 0.8 }); K.gnd(g, [-0.4, -1.7]);
    K.wire(g, [n, [-0.4, 1.6]]); K.R(g, [-0.4, 1.6], [2.6, 1.6]); K.wire(g, [[2.6, 1.6], [2.6, 0]]); K.wire(g, [o.out, [3.2, 0]]); K.node(g, [2.6, 0]); K.term(g, [3.2, 0]);
    mark(`<i>v</i><sub>1</sub>`, () => S.P(-3.7, n[1] + 0.35), "vec blue"); mark(`<i>v</i><sub>2</sub>`, () => S.P(-3.7, p[1] - 0.35), "vec blue");
    mark(`<i>R</i><sub>1</sub> ${M.DIF.R1} k`, () => S.P(-1.9, n[1] + 0.42)); mark(`<i>R</i><sub>3</sub> ${M.DIF.R3} k`, () => S.P(-1.9, p[1] - 0.42)); mark(`<i>R</i><sub>4</sub> ${M.DIF.R4} k`, () => S.P(0.25, -1.25)); mark(`<i>R</i><sub>2</sub> ${M.DIF.R2} k`, () => S.P(1.1, 2.05));
    mark("<i>v<sub>o</sub></i>", () => S.P(3.4, 0.4), "vec red");
    const G = scope([cx + 3.3, cy], { y: [-1, 4], k: 0.86, ticks: 1 });
    const w = asm('dfWaves', root, { title: "Dos entradas y la salida", sub: "v₁ y v₂ van sobre un nivel común que oscila; la salida ve solo su diferencia" });
    // the two inputs: a common level that drifts plus ±half the difference; time here is the page's own clock
    trace(G, w, t => M.cm6(t) - M.dd6(t) / 2, 'blue', 'v₁'); trace(G, w, t => M.cm6(t) + M.dd6(t) / 2, 'blue', 'v₂');
    trace(G, w, t => (M.DIF.R2 / M.DIF.R1) * M.dd6(t), 'red', 'v_o');
  }

  // ---------- 5.7 saturation: the output clips at the rails ----------
  {
    const G = scope(SPOT.saturation, { y: [-18, 18], k: 0.1, ticks: 6, unit: 1.5 });
    const rl = asm('saRails', root, { title: "Los rieles de alimentación", sub: `±${M.VCC} V: la salida no puede pasar de ahí` });
    for (const y of [M.VCC, -M.VCC]) { const m = rod(rl, { r: 0.02, pal: 'dark', tone: 'mid', name: "Larguero" }); setRod(m, G.P(0, y, 0.03), G.P(4, y, 0.03)); }
    const id = asm('saIdeal', root, { title: "Lo que pide la ganancia", sub: `${fmt(M.G_INV)} × la entrada, más allá de los rieles cuando la entrada pasa de ${fmt(M.CLIP_AT)} V` });
    const ideal = liveCurve(G, id, { pal: 'dark', tone: 'mid', name: "Salida ideal", r: 0.02 });
    const out = asm('saOut', root, { title: "La salida real", sub: "aplanada en los rieles: recorte" });
    const real = liveCurve(G, out, { pal: 'red', name: "Salida recortada" });
    updates.push(c => { const a = M.amp7(c); ideal.set(t => M.G_INV * a * Math.sin(2 * Math.PI * M.FREQ * (t + c)), 0, 4); real.set(t => M.out7(t + c, a), 0, 4); });
    mark(`Riel de +${M.VCC} V`, () => G.P(3.4, M.VCC + 1.6)); mark(`Riel de −${M.VCC} V`, () => G.P(3.4, -M.VCC - 1.6));
  }

  let nowC = 0;
  return { labels, update(s) { nowC = s.c; for (const u of updates) u(s.c); } };
}
