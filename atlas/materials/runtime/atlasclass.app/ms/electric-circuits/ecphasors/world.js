// The figure: sinusoids on graph paper and their phasors as arrows on the complex plane, beside the schematics they
// come from. Red is the page's subject; blue its parts. Phasors that stand for a wave turn once per period while a dot
// rides the wave; the clock carries whole periods per run, so every loop closes. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem, arrow, setArrow } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], sinusoid: [30, 0], rms: [60, 0], phasors: [90, 0], impedance: [120, 0], analysis: [150, 0], power: [180, 0], pfc: [210, 0] };

// graph paper about 4.4 wide (and 4.6 tall, unless eq: equal scales) centred at c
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
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "Panduan", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
  // a phasor drawn as an arrow on board G from point a to point b (complex [re, im]); returns a setter
  const vec = (g, G, pal, name, r = 0.04) => { const a = arrow(g, pal, { r, head: 0.22, headR: 0.1, name }); return (p, q) => setArrow(a, G.P(p[0], p[1], 0.05), G.P(q[0], q[1], 0.05).sub(G.P(p[0], p[1], 0.05))); };
  const spin = (P, th) => M.polar(M.abs(P), M.arg(P) + th);
  const O = [0, 0];

  // ---------- opener: a phasor turning, and the wave it draws ----------
  {
    const [cx, cy] = SPOT.open;
    const P = graph([cx - 3.0, cy], [-220, 220], [-220, 220], [20, 20], [100, 100], "Re (V)", "Im (V)", true);
    const g = asm('opPhasor', root, { title: "Fasor yang berputar", sub: `sepanjang ${fmt(M.VM, 1)} V, berputar ${M.MAINS.f} kali sesaat` });
    curve(P, g, x => Math.sqrt(Math.max(M.VM ** 2 - x * x, 0)), -M.VM, M.VM, { n: 240, pal: 'dark', tone: 'mid', name: "Laluannya" });
    curve(P, g, x => -Math.sqrt(Math.max(M.VM ** 2 - x * x, 0)), -M.VM, M.VM, { n: 240, pal: 'dark', tone: 'mid', name: "Laluannya" });
    const a = vec(g, P, 'red', "Fasor"), re = rod(g, { r: 0.03, pal: 'blue', name: "Bahagian nyata = v(t)" });
    const G = graph([cx + 3.2, cy], [0, 2 * M.T_MS], [-200, 200], [2.5, 25], [5, 100], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const w = asm('opWave', root, { title: "Voltan alur keluar dinding", sub: `v = ${fmt(M.VM, 1)} cos(${fmt(M.OMEGA, 0)}t) V: bahagian nyata fasor` });
    curve(G, w, M.vMains, 0, 2 * M.T_MS, { n: 300, pal: 'red', name: 'v(t)' });
    const D = dot(w, { pal: 'blue', r: 0.1, name: "Sekarang" });
    updates.push(c => { const th = M.thM(c), tip = M.polar(M.VM, th); a(O, tip); setRod(re, P.P(0, 0, 0.06), P.P(tip[0], 0, 0.06)); const t = M.scrollM(c); putAt(G, D, t, M.vMains(t)); });
  }

  // ---------- 8.1 the sinusoid ----------
  {
    const [cx, cy] = SPOT.sinusoid;
    const G = graph([cx, cy], [0, 2 * M.T_MS], [-200, 200], [2.5, 25], [5, 100], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    const w = asm('snWave', root, { title: "Sinusoid", sub: `amplitud ${fmt(M.VM, 1)} V, kala ${fmt(M.T_MS)} ms` });
    curve(G, w, M.vMains, 0, 2 * M.T_MS, { n: 300, pal: 'red', name: 'v(t)' });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Sekarang" });
    const k = asm('snParts', root, { title: "Amplitud dan tempoh", sub: "V_m dari paksi ke puncak; T dari satu puncak ke puncak seterusnya" });
    line(k, G, [0, M.VM], [2 * M.T_MS, M.VM], { pal: 'blue', tone: 'hi' }); line(k, G, [M.T_MS, 0], [M.T_MS, M.VM], { pal: 'blue', tone: 'hi' });
    mark("<i>V<sub>m</sub></i>", () => G.P(2.2, M.VM + 18), "vec blue"); mark("<i>T</i>", () => G.P(M.T_MS / 2, -M.VM - 22), "vec blue");
    line(k, G, [0, -M.VM - 8], [M.T_MS, -M.VM - 8], { pal: 'blue', tone: 'hi' });
    updates.push(c => { const t = M.scrollM(c); putAt(G, D, t, M.vMains(t)); });
  }

  // ---------- 8.2 rms: power into a lamp ----------
  {
    const [cx, cy] = SPOT.rms;
    const G = graph([cx, cy], [0, 2 * M.T_MS], [0, 220], [2.5, 10], [5, 50], "<i>t</i> (ms)", "<span><i>p</i> (W)</span>");
    const w = asm('rmPower', root, { title: "Kuasa ke dalam lampu 100 W", sub: `p = v²/R berayun 0 → ${fmt(M.P_PEAK, 0)} W, dua kali setiap kitaran` });
    curve(G, w, M.pLamp, 0, 2 * M.T_MS, { n: 400, pal: 'red', name: 'p(t)' });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Sekarang" });
    const av = asm('rmAverage', root, { title: "Purata", sub: `${fmt(M.P_LAMP, 0)} W: apa yang akan dibekalkan oleh ${M.MAINS.Vrms} V dc` });
    line(av, G, [0, M.P_LAMP], [2 * M.T_MS, M.P_LAMP], { pal: 'blue', tone: 'hi', r: 0.03 });
    updates.push(c => { const t = M.scrollM(c); putAt(G, D, t, M.pLamp(t)); });
  }

  // ---------- 8.3 adding sinusoids as phasors ----------
  {
    const [cx, cy] = SPOT.phasors;
    const P = graph([cx - 3.0, cy], [-6, 6], [-6, 6], [1, 1], [2, 2], "Re", "Im", true);
    const parts = asm('phParts', root, { title: "Dua fasor", sub: "3∠0° dan 4∠−90°, hujung ke pangkal" });
    const a1 = vec(parts, P, 'blue', '3∠0°'), a2 = vec(parts, P, 'blue', '4∠−90°');
    const sm = asm('phSum', root, { title: "Hasil tambahnya", sub: `${fmt(M.abs(M.SUM))}∠${fmt(M.deg(M.arg(M.SUM)))}°: tambah anak panah, sebagai vektor` });
    const as = vec(sm, P, 'red', "Hasil tambah");
    const G = graph([cx + 3.2, cy], [0, 4 * Math.PI], [-6, 6], [0.5, 1], [2, 2], "<i>t</i> (ms)", "<span><i>v</i> (V)</span>");
    curve(G, parts, t => M.at(M.A1, t), 0, 4 * Math.PI, { n: 240, pal: 'blue', tone: 'mid', name: "3 cos ωt" });
    curve(G, parts, t => M.at(M.A2, t), 0, 4 * Math.PI, { n: 240, pal: 'blue', tone: 'mid', name: "4 sin ωt" });
    curve(G, sm, t => M.at(M.SUM, t), 0, 4 * Math.PI, { n: 240, pal: 'red', name: "Hasil tambah" });
    const D = dot(sm, { pal: 'red', r: 0.1, name: "Sekarang" });
    updates.push(c => { const th = M.thW(c), p1 = spin(M.A1, th), p2 = spin(M.A2, th); a1(O, p1); a2(p1, M.add(p1, p2)); as(O, M.add(p1, p2)); const t = M.scrollW(c); putAt(G, D, t, M.at(M.SUM, t)); });
  }

  // ---------- 8.4 impedance ----------
  {
    const [cx, cy] = SPOT.impedance;
    const P = graph([cx - 3.0, cy], [-25, 55], [-50, 50], [5, 5], [10, 10], "Re (Ω)", "Im (Ω)", true);
    const zr = asm('imR', root, { title: "Perintang", sub: `Z = R = ${M.PART.R} Ω: nyata` });
    vec(zr, P, 'blue', 'Z_R')(O, M.Z_R);
    const zc = asm('imC', root, { title: "Kapasitor", sub: `Z = 1/jωC = −j${fmt(-M.Z_C[1])} Ω pada ${M.W} rad/s` });
    vec(zc, P, 'blue', 'Z_C')(O, M.Z_C);
    const zl = asm('imL', root, { title: "Pearuh", sub: `Z = jωL = j${fmt(M.Z_L[1])} Ω pada ${M.W} rad/s` });
    vec(zl, P, 'red', 'Z_L')(O, M.Z_L);
    mark("<i>R</i>", () => P.P(M.PART.R, -6), "vec blue"); mark("<i>jωL</i>", () => P.P(9, M.Z_L[1]), "vec red"); mark("−<i>j</i>/ω<i>C</i>", () => P.P(12, M.Z_C[1]), "vec blue");
    const G = graph([cx + 3.2, cy], [0, 4 * Math.PI], [-1.4, 1.4], [0.5, 0.2], [2, 1], "<i>t</i> (ms)", "<span><i>v</i>, <i>i</i> (relatif)</span>");
    const w = asm('imWaves', root, { title: "Dalam pearuh", sub: "arus (merah) ketinggalan daripada voltan (biru) sebanyak 90°" });
    curve(G, w, t => Math.cos(t), 0, 4 * Math.PI, { n: 240, pal: 'blue', name: 'v' });
    curve(G, w, t => Math.cos(t - Math.PI / 2), 0, 4 * Math.PI, { n: 240, pal: 'red', name: 'i' });
    const Dv = dot(w, { pal: 'blue', r: 0.09, name: "v sekarang" }), Di = dot(w, { pal: 'red', r: 0.09, name: "i sekarang" });
    updates.push(c => { const t = M.scrollW(c); putAt(G, Dv, t, Math.cos(t)); putAt(G, Di, t, Math.cos(t - Math.PI / 2)); });
  }

  // a series RL circuit fed by an ac source, with an optional capacitor across the source
  function rl(S, K, g, { cap = false } = {}) {
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6], { ac: true }); K.R(g, [-2.6, 1.6], [2.6, 1.6]); K.L(g, [2.6, 1.6], [2.6, -1.6]); K.wire(g, [[-2.6, -1.6], [2.6, -1.6]]);
    mark(`${M.VS}∠0° V`, () => S.P(-2.6, -2.2), "vec blue"); mark(`${M.PART.R} Ω`, () => S.P(0.6, 2.05)); mark(`${M.PART.L * 1e3} mH`, () => S.P(3.35, 0.5)); mark(`ω = ${M.W} rad/s`, () => S.P(0.6, -2.2));
    if (cap) { K.node(g, [-0.8, 1.6]); K.node(g, [-0.8, -1.6]); mark(`${fmt(M.C_PF * 1e6)} µF`, () => S.P(-0.05, 0.45), "vec red"); }
    if (!cap) mark("<i>I</i>", () => S.P(-1.3, 2.05), "vec red");
  }

  // ---------- 8.5 phasor analysis of the RL circuit ----------
  {
    const [cx, cy] = SPOT.analysis;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('anCircuit', root, { title: "Litar RL siri", sub: `Z = ${M.PART.R} + j${fmt(M.Z_L[1])} = ${fmt(M.abs(M.Z_RL))}∠${fmt(M.deg(M.THETA))}° Ω` });
    rl(S, K, g);
    const P = graph([cx + 3.2, cy], [-10, 110], [-60, 60], [10, 10], [50, 50], "Re (V)", "Im (V)", true);
    const parts = asm('anParts', root, { title: "Dua voltan", sub: `V_R = ${fmt(M.abs(M.VR5))}∠${fmt(M.deg(M.arg(M.VR5)))}° dan V_L = ${fmt(M.abs(M.VL5))}∠${fmt(M.deg(M.arg(M.VL5)))}° V` });
    vec(parts, P, 'blue', 'V_R')(O, M.VR5); vec(parts, P, 'blue', 'V_L')(M.VR5, M.add(M.VR5, M.VL5));
    const tot = asm('anSum', root, { title: "KVL dengan fasor", sub: `V_R + V_L = ${M.VS}∠0° V, walaupun ${fmt(M.abs(M.VR5))} + ${fmt(M.abs(M.VL5))} ≠ ${M.VS}` });
    vec(tot, P, 'red', 'V_s')(O, [M.VS, 0]);
    mark("<i>V<sub>R</sub></i>", () => P.P(M.VR5[0] / 2 - 10, M.VR5[1] / 2 - 6), "vec blue"); mark("<i>V<sub>L</sub></i>", () => P.P(M.VR5[0] + M.VL5[0] / 2 + 10, M.VR5[1] + M.VL5[1] / 2 - 6), "vec blue"); mark("<i>V<sub>s</sub></i>", () => P.P(M.VS / 2, 8), "vec red");
  }

  // ---------- 8.6 ac power ----------
  {
    const [cx, cy] = SPOT.power;
    const G = graph([cx - 3.0, cy], [0, 4 * Math.PI], [-60, 180], [0.5, 10], [2, 40], "<i>t</i> (ms)", "<span><i>p</i> (W)</span>");
    const w = asm('pwCurve', root, { title: "Kuasa seketika", sub: `p = vi berayun ${fmt(M.P_AVG - M.S_APP, 0)} → ${fmt(M.P_AVG + M.S_APP, 0)} W pada dua kali frekuensi` });
    line(w, G, [0, 0], [4 * Math.PI, 0]);
    curve(G, w, M.p6, 0, 4 * Math.PI, { n: 400, pal: 'red', name: 'p(t)' });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Sekarang" });
    const av = asm('pwAverage', root, { title: "Kuasa purata", sub: `P = V_rms I_rms cos θ = ${fmt(M.P_AVG, 0)} W` });
    line(av, G, [0, M.P_AVG], [4 * Math.PI, M.P_AVG], { pal: 'blue', tone: 'hi', r: 0.03 });
    const T = graph([cx + 3.2, cy], [-10, 110], [-20, 100], [10, 10], [20, 20], "<span><i>P</i> (W)</span>", "<span><i>Q</i> (var)</span>", true);
    const tri = asm('pwTriangle', root, { title: "Segi tiga kuasa", sub: `S = ${fmt(M.S_APP, 0)} VA, P = ${fmt(M.P_AVG, 0)} W, Q = ${fmt(M.Q, 0)} var, faktor kuasa ${fmt(M.PF)}` });
    vec(tri, T, 'blue', 'P')(O, [M.P_AVG, 0]); vec(tri, T, 'blue', 'Q')([M.P_AVG, 0], [M.P_AVG, M.Q]); vec(tri, T, 'red', 'S')(O, [M.P_AVG, M.Q]);
    mark("<i>P</i>", () => T.P(M.P_AVG / 2, -7), "vec blue"); mark("<i>Q</i>", () => T.P(M.P_AVG + 8, M.Q / 2), "vec blue"); mark("<i>S</i>", () => T.P(M.P_AVG / 2 - 10, M.Q / 2 + 8), "vec red"); mark('θ', () => T.P(16, 8));
    updates.push(c => { const t = M.scrollW(c); putAt(G, D, t, M.p6(t)); });
  }

  // ---------- 8.7 power-factor correction ----------
  {
    const [cx, cy] = SPOT.pfc;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('pfCircuit', root, { title: "Kapasitor merentasi beban", sub: `${fmt(M.C_PF * 1e6)} µF selari dengan beban RL` });
    rl(S, K, g, { cap: true });
    const cp = asm('pfCap', root, { title: "Kapasitor pembetul", sub: `ia menarik ${fmt(M.abs(M.IC7))} A yang mendahului sebanyak 90°, membatalkan bahagian beban yang ketinggalan` });
    K.C(cp, [-0.8, 1.6], [-0.8, -1.6], { pal: 'red' });
    const P = graph([cx + 3.2, cy], [-0.6, 2.0], [-1.9, 0.7], [0.1, 0.1], [0.5, 0.5], "Re (A)", "Im (A)", true);
    const ld = asm('pfLoad', root, { title: "Arus beban", sub: `${fmt(M.abs(M.I5))}∠${fmt(M.deg(M.arg(M.I5)))}° A, tidak berubah` });
    vec(ld, P, 'blue', 'I_load')(O, M.I5);
    const ic = vec(cp, P, 'blue', 'I_C');
    const src = asm('pfSource', root, { title: "Arus sumber", sub: `jatuh daripada ${fmt(M.abs(M.I5))} A kepada ${fmt(M.abs(M.I7))} A puncak, sefasa dengan voltan` });
    const is = vec(src, P, 'red', 'I_source');
    updates.push(c => { const tip = M.iSrc(M.pfK(c)); ic(M.I5, tip); is(O, tip); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
