// The figure: schematics of the chapter's networks beside their equivalents, and graph paper for the terminal line and
// the load's power. Colour code: red is the load (its resistor, its operating point, its power) and the page's subject;
// blue is the equivalent circuit's source and the second contribution. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, setLineThrough } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], superpos: [30, 0], transform: [60, 0], thevenin: [90, 0], norton: [120, 0], dependent: [150, 0], maxpower: [180, 0] };
const YT = 1.4, YB = -1.4;

function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {} }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const pad = (c, x = [-3.4, 3.4], y = [-2.3, 2.5], unit = 0.72) => { const S = sheet(root, { c, x, y, unit }); return { S, K: schem(S) }; };
  const flow = (K, g, path, k, n = 12) => { const f = K.flow(g, path, { n }); updates.push(c => f.set(M.flowPhase(c, k))); return f; };

  // the 4.3 network with terminals a (top right) and b (bottom right); load: draw a red load across them
  function network(S, K, g, { load = false, x0 = -2.8, xa = 2.2 } = {}) {
    K.ladder(g, [{ x: x0, kind: 'V' }, { x: -0.4, kind: 'R' }], [{ x0, x1: -0.4, kind: 'R' }, { x0: -0.4, x1: xa, kind: 'R' }], { nodes: [[-0.4, YT], [-0.4, YB]] });
    K.wire(g, [[-0.4, YB], [xa, YB]]); K.term(g, [xa, YT]); K.term(g, [xa, YB]);
    mark(`${M.TH.Vs} V`, () => S.P(x0 - 0.65, 0)); mark(`${M.TH.R1} Ω`, () => S.P((x0 - 0.4) / 2, YT + 0.45)); mark(`${M.TH.R2} Ω`, () => S.P(0.2, 0)); mark(`${M.TH.R3} Ω`, () => S.P((xa - 0.4) / 2, YT + 0.45));
    mark('a', () => S.P(xa + 0.1, YT + 0.4), 'vec'); mark('b', () => S.P(xa + 0.1, YB - 0.4), 'vec');
    if (load) { const L = asm(load, root, { title: "Beban R_L", sub: "apa-apa sahaja yang disambungkan kepada terminal" }); K.R(L, [xa, YT], [xa, YB], { pal: 'red' }); return L; }
  }
  // the Thévenin equivalent: a source and one resistor in series, terminals at xa
  function thev(S, K, g, { x0 = -1.8, xa = 1.6, vlabel = `${fmt(M.VTH)} V`, rlabel = `${fmt(M.RTH)} Ω` } = {}) {
    K.ladder(g, [{ x: x0, kind: 'V', pal: 'blue' }], [{ x0, x1: xa, kind: 'R', pal: 'blue' }]); K.wire(g, [[x0, YB], [xa, YB]]); K.term(g, [xa, YT]); K.term(g, [xa, YB]);
    mark(vlabel, () => S.P(x0 - 0.75, 0), "vec blue"); mark(rlabel, () => S.P((x0 + xa) / 2, YT + 0.45), "vec blue"); mark('a', () => S.P(xa + 0.1, YT + 0.4), 'vec'); mark('b', () => S.P(xa + 0.1, YB - 0.4), 'vec');
  }

  // ---------- opener: the network and its Thévenin equivalent, the same load on each ----------
  {
    const [cx, cy] = SPOT.open;
    const A = pad([cx - 3.4, cy], [-3.6, 3.4]), B = pad([cx + 3.4, cy], [-3.0, 3.0]);
    const n = asm('opNet', root, { title: "Sebuah rangkaian", sub: "satu sumber dan tiga perintang, dilihat dari terminal a dan b" }); network(A.S, A.K, n);
    const t = asm('opThev', root, { title: "Setara Théveninnya", sub: `${fmt(M.VTH)} V di belakang ${fmt(M.RTH)} Ω: sama pada terminal` }); thev(B.S, B.K, t);
    const L = asm('opLoad', root, { title: `Beban ${M.RL_EX} Ω`, sub: `${fmt(M.iLoad(M.RL_EX))} A pada kedua-duanya` });
    A.K.R(L, [3.2, YT], [3.2, YB], { pal: 'red' }); A.K.wire(L, [[2.2, YT], [3.2, YT]]); A.K.wire(L, [[2.2, YB], [3.2, YB]]);
    B.K.R(L, [2.6, YT], [2.6, YB], { pal: 'red' }); B.K.wire(L, [[1.6, YT], [2.6, YT]]); B.K.wire(L, [[1.6, YB], [2.6, YB]]);
    flow(A.K, L, [[-2.8, YB], [-2.8, YT], [3.2, YT], [3.2, YB]], 2, 14); flow(B.K, L, [[-1.8, YB], [-1.8, YT], [2.6, YT], [2.6, YB]], 2, 12);
    mark('≡', () => V3(cx, cy + 0.2), 'board');
  }

  // ---------- 4.1 superposition: the full circuit, then each source alone ----------
  {
    const [cx, cy] = SPOT.superpos;
    const sub = (c, key, title, subt, vs, is, v) => {
      const { S, K } = pad(c, [-2.6, 2.6], [-2.2, 2.4], 0.62), g = asm(key, root, { title, sub: subt });
      K.ladder(g, [vs ? { x: -2, kind: 'V' } : { x: -2, kind: 'W' }, { x: 0.4, kind: 'R' }, is ? { x: 2, kind: 'I', pal: 'blue' } : null].filter(Boolean), [{ x0: -2, x1: 0.4, kind: 'R' }, ...(is ? [{ x0: 0.4, x1: 2, kind: 'W' }] : [])], { nodes: [[0.4, YB]] });
      const nd = K.node(g, [0.4, YT], { pal: 'red', rad: 0.13 }); void nd;
      mark(`<i>v</i> = ${fmt(v)} V`, () => S.P(0.4, YT + 0.95), "vec red");
      if (vs) mark(`${M.SP.Vs} V`, () => S.P(-2.6, 0)); else mark('short', () => S.P(-2.45, 0));
      if (is) mark(`${M.SP.Is} A`, () => S.P(2.55, 0), "vec blue");
      mark(`${M.SP.R1} Ω`, () => S.P(-0.8, YT + 0.45)); mark(`${M.SP.R2} Ω`, () => S.P(0.95, 0));
    };
    sub([cx, cy + 2.6], 'spBoth', "Kedua-dua sumber", `v = ${fmt(M.V_BOTH)} V`, true, true, M.V_BOTH);
    sub([cx - 3.4, cy - 2.4], 'spVs', `${M.SP.Vs} V sahaja`, `sumber arus dibuka: v′ = ${fmt(M.V_VS)} V`, true, false, M.V_VS);
    sub([cx + 3.4, cy - 2.4], 'spIs', `${M.SP.Is} A sahaja`, `sumber voltan dipintaskan: v″ = ${fmt(M.V_IS)} V`, false, true, M.V_IS);
    mark(`${fmt(M.V_VS)} + ${fmt(M.V_IS)} = ${fmt(M.V_BOTH)} V`, () => V3(cx, cy - 0.05), 'board');
  }

  // ---------- 4.2 source transformation ----------
  {
    const [cx, cy] = SPOT.transform;
    const A = pad([cx - 3.0, cy], [-2.6, 2.6]), B = pad([cx + 3.0, cy], [-2.6, 2.6]);
    const ga = asm('stSeries', root, { title: "Sumber voltan dengan R secara siri", sub: `${M.ST.Vs} V di belakang ${M.ST.R} Ω` });
    A.K.ladder(ga, [{ x: -1.8, kind: 'V' }], [{ x0: -1.8, x1: 1, kind: 'R' }]); A.K.wire(ga, [[-1.8, YB], [1, YB]]);
    const gb = asm('stParallel', root, { title: "Sumber arus dengan R secara selari", sub: `${M.ST.Vs}/${M.ST.R} = ${fmt(M.ST_I)} A beside ${M.ST.R} Ω` });
    B.K.ladder(gb, [{ x: -1.8, kind: 'I', pal: 'blue' }, { x: 0, kind: 'R' }], [{ x0: -1.8, x1: 1, kind: 'W' }], { nodes: [[0, YT], [0, YB]] }); B.K.wire(gb, [[-1.8, YB], [1, YB]]);
    const ld = asm('stLoad', root, { title: "Beban yang sama pada setiap satu", sub: "disapu daripada 1 Ω hingga 30 Ω: kedua-dua sisi sentiasa sepadan" });
    for (const K of [A.K, B.K]) K.R(ld, [1, YT], [1, YB], { pal: 'red' });
    mark(`${M.ST.Vs} V`, () => A.S.P(-2.45, 0)); mark(`${M.ST.R} Ω`, () => A.S.P(-0.4, YT + 0.45)); mark("<i>R<sub>L</sub></i>", () => A.S.P(1.6, 0), "vec red");
    mark(`${fmt(M.ST_I)} A`, () => B.S.P(-2.45, 0), "vec blue"); mark(`${M.ST.R} Ω`, () => B.S.P(0.55, 0)); mark("<i>R<sub>L</sub></i>", () => B.S.P(1.6, 0), "vec red");
    mark('⇄', () => V3(cx, cy), 'board');
  }

  // ---------- 4.3 Thévenin: the network, and its terminal line ----------
  {
    const [cx, cy] = SPOT.thevenin;
    const A = pad([cx - 3.3, cy], [-3.6, 3.4]);
    const n = asm('thNet', root, { title: "Rangkaian", sub: "voltan litar terbuka 16 V; dengan sumber dimatikan, 8 Ω" }); network(A.S, A.K, n);
    const ld = asm('thLoad', root, { title: "Sebuah beban", sub: "disapu daripada 0.6 Ω hingga 60 Ω" }); A.K.R(ld, [3.2, YT], [3.2, YB], { pal: 'red' }); A.K.wire(ld, [[2.2, YT], [3.2, YT]]); A.K.wire(ld, [[2.2, YB], [3.2, YB]]);
    const G = board(root, { c: [cx + 3.2, cy], x: [0, 2.4], y: [0, 18], unit: 1.85, k: 0.13, grid: [0.25, 2], ticks: [0.5, 4], names: { xName: "<i>i</i> (A)", yName: "<span><i>v<sub>ab</sub></i> (V)</span>" } });
    labels.push(...G.labels);
    const tl = asm('thLine', root, { title: "Garis terminal", sub: `v = ${fmt(M.VTH)} − ${fmt(M.RTH)}i: litar terbuka pada ${fmt(M.VTH)} V, litar pintas pada ${fmt(M.ISC)} A` });
    curve(G, tl, M.vTerm, 0, M.ISC, { pal: 'blue', name: "Garis terminal" });
    putAt(G, dot(tl, { pal: 'blue', r: 0.1, name: "Litar terbuka" }), 0, M.VTH); putAt(G, dot(tl, { pal: 'blue', r: 0.1, name: "Litar pintas" }), M.ISC, 0);
    const op = asm('thOp', root, { title: "Titik operasi", sub: "tempat garis beban v = R_L i bertemu garis terminal" });
    const P = dot(op, { pal: 'red', r: 0.1, name: "Titik pengoperasian" }), ll = rod(op, { r: 0.018, pal: 'dark', tone: 'mid', name: "Garis beban" });
    updates.push(c => { const R = M.loadTh(c), i = M.iLoad(R); putAt(G, P, i, M.vTerm(i)); setLineThrough(G, ll, 0, 0, R, 0, 2.4); });
    mark("<i>V</i><sub>Th</sub>", () => G.P(0.25, M.VTH + 1.1), "vec blue"); mark("<i>i</i><sub>sc</sub>", () => G.P(M.ISC, 1.6), "vec blue");
  }

  // ---------- 4.4 Norton ----------
  {
    const [cx, cy] = SPOT.norton;
    const A = pad([cx - 3.0, cy], [-2.6, 2.6]), B = pad([cx + 3.0, cy], [-2.6, 2.6]);
    const t = asm('noThev', root, { title: "Bentuk Thévenin", sub: `${fmt(M.VTH)} V secara siri dengan ${fmt(M.RTH)} Ω` }); thev(A.S, A.K, t, { x0: -1.6, xa: 1.6 });
    const n = asm('noNorton', root, { title: "Bentuk Norton", sub: `${fmt(M.ISC)} A secara selari dengan ${fmt(M.RTH)} Ω` });
    B.K.ladder(n, [{ x: -1.6, kind: 'I', pal: 'blue' }, { x: 0, kind: 'R', pal: 'blue' }], [{ x0: -1.6, x1: 1.6, kind: 'W' }], { nodes: [[0, YT], [0, YB]] });
    B.K.wire(n, [[0, YB], [1.6, YB]]); B.K.term(n, [1.6, YT]); B.K.term(n, [1.6, YB]);
    mark(`${fmt(M.ISC)} A`, () => B.S.P(-2.3, 0), "vec blue"); mark(`${fmt(M.RTH)} Ω`, () => B.S.P(0.6, 0), "vec blue"); mark('a', () => B.S.P(1.7, YT + 0.4), 'vec'); mark('b', () => B.S.P(1.7, YB - 0.4), 'vec');
    const sc = asm('noShort', root, { title: "Litar pintas merentasi a–b", sub: `membawa i_N = V_Th/R_Th = ${fmt(M.ISC)} A dalam kedua-dua bentuk` });
    for (const [K, x] of [[A.K, 1.6], [B.K, 1.6]]) K.wire(sc, [[x, YT], [x + 0.9, YT], [x + 0.9, YB], [x, YB]], { pal: 'red' });
    flow(A.K, sc, [[-1.6, YB], [-1.6, YT], [2.5, YT], [2.5, YB]], 2, 12); flow(B.K, sc, [[-1.6, YB], [-1.6, YT], [2.5, YT], [2.5, YB]], 2, 12);
    mark('≡', () => V3(cx, cy), 'board');
  }

  // ---------- 4.5 a dependent source: a test source finds R_Th ----------
  {
    const { S, K } = pad(SPOT.dependent, [-3.2, 3.2]);
    const g = asm('dsNet', root, { title: "Rangkaian dengan CCCS", sub: `${M.DS.R} Ω, dan ${M.DS.beta}i_x disuap balik ke terminal a` });
    K.ladder(g, [{ x: 0, kind: 'R' }, { x: 1.8, kind: 'F', pal: 'red' }], [{ x0: 0, x1: 1.8, kind: 'W' }], { nodes: [[0, YT], [0, YB]] });
    const ts = asm('dsTest', root, { title: "Sumber ujian", sub: `kenakan ${M.DS.vT} V, ukur arus yang dibekalkannya: R_Th = v_T/i_T` });
    K.ladder(ts, [{ x: -2.2, kind: 'V', pal: 'blue' }], [{ x0: -2.2, x1: 0, kind: 'W' }]); K.wire(ts, [[-2.2, YB], [0, YB]]);
    const ix = asm('dsIx', root, { title: "i_x", sub: `${fmt(M.DS_IX, 3)} A ke bawah melalui ${M.DS.R} Ω` }); K.headed(ix, [-0.45, 0.5], [-0.45, -0.4], { pal: 'red' });
    mark(`<i>v<sub>T</sub></i> = ${M.DS.vT} V`, () => S.P(-3.0, 0), "vec blue"); mark(`${M.DS.R} Ω`, () => S.P(0.55, 0.6)); mark("<i>i<sub>x</sub></i>", () => S.P(-0.85, 0), "vec red");
    mark(`${M.DS.beta}<i>i<sub>x</sub></i>`, () => S.P(2.55, 0), "vec red"); mark(`<i>i<sub>T</sub></i> = ${fmt(M.DS_IT, 3)} A`, () => S.P(-1.1, YT + 0.45), "vec blue");
  }

  // ---------- 4.6 maximum power transfer ----------
  {
    const [cx, cy] = SPOT.maxpower;
    const A = pad([cx - 3.1, cy], [-3.0, 3.0]);
    const t = asm('mpThev', root, { title: "Setara Thévenin", sub: `${fmt(M.VTH)} V di belakang ${fmt(M.RTH)} Ω` }); thev(A.S, A.K, t);
    const ld = asm('mpLoad', root, { title: "Beban", sub: "disapu daripada 1 Ω hingga 40 Ω" }); A.K.R(ld, [2.6, YT], [2.6, YB], { pal: 'red' }); A.K.wire(ld, [[1.6, YT], [2.6, YT]]); A.K.wire(ld, [[1.6, YB], [2.6, YB]]);
    const G = board(root, { c: [cx + 3.1, cy], x: [0, 40], y: [0, 9], unit: 0.11, k: 4.6, grid: [5, 1], ticks: [10, 2], names: { xName: "<span><i>R<sub>L</sub></i> (Ω)</span>", yName: "<span><i>p<sub>L</sub></i> (W)</span>" } });
    labels.push(...G.labels);
    const pc = asm('mpCurve', root, { title: "Kuasa ke dalam beban", sub: `memuncak pada R_L = R_Th = ${fmt(M.RTH)} Ω, pada ${fmt(M.PMAX)} W` });
    curve(G, pc, M.pLoad, 0, 40, { pal: 'red', name: "p_L(R_L)" });
    const pk = asm('mpPeak', root, { title: "Maksimum", sub: `R_L = ${fmt(M.RTH)} Ω, p = V_Th²/(4R_Th) = ${fmt(M.PMAX)} W` });
    putAt(G, dot(pk, { pal: 'blue', r: 0.1, name: "Maksimum" }), M.RTH, M.PMAX); const dr = rod(pk, { r: 0.012, pal: 'dark', tone: 'mid', name: "R_L = R_Th" }); setRod(dr, G.P(M.RTH, 0, 0.03), G.P(M.RTH, M.PMAX, 0.03));
    const P = dot(pc, { pal: 'red', r: 0.09, name: "Sekarang" }); updates.push(c => { const R = M.loadP(c); putAt(G, P, R, M.pLoad(R)); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}

const V3 = (x, y) => new THREE.Vector3(x, y, 0.1);
