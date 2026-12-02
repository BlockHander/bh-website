// The figure: open channels on graph paper, one board per idea along +x. Side views stand the channel up (flow to
// the right, depth up, drawn three times taller than it is long so a 20 cm layer can be seen); the ripple scene looks
// down on two streams. Colour code: water translucent blue, moving parcels blue dots, velocities blue arrows;
// red is the page's idea (the energy line and its loss, the wetted perimeter, the head over the weir); ink is
// the channel itself (bed, banks, gate, weir plate). Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, region, dot, putAt, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { swarm, vec, setVec, tipOf, rng, path, livePath, dashed } from '../flow.js';
import * as M from './model.js';

// ---------- the boards: where each sits, its math range and its scales (metres; side views 3× tall) ----------
const S = {
  jump: { at: [0, 0, 0], x: [0, M.JX.L], y: [0, 1.6], unit: [0.72, 2.16] },
  froude: { at: [16, 0, 0], x: [0, 14], y: [-2.5, 2.5], unit: [0.62, 0.62] },
  curve: { at: [31, 0, 0], x: [0, 2], y: [0, 1.6], unit: [2.1, 2.1] },
  gate: { at: [37, 0, 0], x: [0, M.GATE_L], y: [0, 1.6], unit: [0.62, 2.1] },
  manning: { at: [53, 0.2, 0], x: [-1.5, 1.5], y: [0, 1.2], unit: [2.2, 2.2] },
  weir: { at: [63, 0, 0], x: [0, 4.4], y: [0, 1.2], unit: [1.8, 2.7] },
};
export const CENTER = Object.fromEntries(Object.entries(S).map(([k, s]) => [k, [s.at[0] + (s.x[0] + s.x[1]) / 2 * s.unit[0], s.at[1] + (s.y[0] + s.y[1]) / 2 * s.unit[1], 0]]));
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const B = {};
  for (const [k, s] of Object.entries(S)) B[k] = graphBoard(root, { at: s.at, x: s.x, y: s.y, unit: s.unit, grid: k === 'curve' ? [0.2, 0.2] : k === 'froude' ? [1, 1] : [0.5, 0.2], ticks: [0.5, 0.4], axes: k === 'curve' });
  labels.push(...B.curve.tickLabels({ xName: "<i>E</i> (m)", yName: "<i>y</i> (m)" }));
  const water = (b, parent, lo, hi, a, c, opacity = 0.26) => { const r = region(b, parent, { pal: 'blue', opacity, name: "Água" }); r.set(lo, hi, a, c); return r; };
  const bed = (b, parent, a, c, y = 0) => path(b, parent, [[a, y], [c, y]], { r: 0.05, name: "Fundo do canal", tone: 'mid' });
  // parcels: each carries a phase u along the trip and a fraction rf of the depth
  const parcels = (n, seed) => { const r = rng(seed); return Array.from({ length: n }, () => ({ u: r(), rf: 0.08 + 0.84 * r() })); };

  // ---------- 1.3 · the hydraulic jump (and the chapter's opener) ----------
  const bj = B.jump, J = M.JUMP;
  const gJ = asm('jump', root, { title: "Um ressalto hidráulico", sub: `de rápido e raso (Fr ${fmt(J.Fr1)}) a lento e profundo` });
  bed(bj, gJ, 0, M.JX.L);
  water(bj, gJ, () => 0, M.jumpDepth, 0, M.JX.L);
  path(bj, gJ, Array.from({ length: 121 }, (_, i) => { const x = M.JX.L * i / 120; return [x, M.jumpDepth(x)]; }), { r: 0.028, pal: 'blue', tone: 'hi', name: "Superfície da água" });
  const pJ = parcels(260, 11), dJ = swarm(gJ, 260, { r: 0.045 });
  const vJ1 = vec(gJ, 'blue', 1.1), vJ2 = vec(gJ, 'blue', 1.1);
  mark("<i>V</i><sub>1</sub>", () => tipOf(vJ1), "vec blue"); mark("<i>V</i><sub>2</sub>", () => tipOf(vJ2), "vec blue");
  mark(`<i>y</i><sub>1</sub> = ${fmt(J.y1)} m`, () => bj.P(1.6, J.y1 + 0.12)); mark(`<i>y</i><sub>2</sub> = ${fmt(J.y2)} m`, () => bj.P(10.4, J.y2 + 0.12));
  mark('roller', () => bj.P((M.JX.a + M.JX.b) / 2, J.y2 + 0.2));
  const gE = asm('eline', root, { title: "A linha de energia", sub: `E = y + V²/2g cai ${fmt(J.loss)} m ao longo do ressalto` });
  path(bj, gE, [[0, J.E1], [M.JX.a, J.E1]], { r: 0.03, pal: 'red', name: "Linha de energia antes" });
  path(bj, gE, [[M.JX.b, J.E2], [M.JX.L, J.E2]], { r: 0.03, pal: 'red', name: "Linha de energia depois" });
  dashed(bj, gE, [M.JX.a, J.E1], [M.JX.b, J.E2], { n: 8, pal: 'red', tone: 'mid' });
  path(bj, gE, [[M.JX.b + 0.6, J.E2], [M.JX.b + 0.6, J.E1]], { r: 0.02, pal: 'red', tone: 'mid', name: "Perda de carga" });
  mark(`<i>E</i><sub>1</sub> = ${fmt(J.E1)} m`, () => bj.P(1.4, J.E1 + 0.1)); mark(`<i>E</i><sub>2</sub> = ${fmt(J.E2)} m`, () => bj.P(10.6, J.E2 + 0.1));
  mark(`perda ${fmt(J.loss)} m`, () => bj.P(M.JX.b + 1.5, (J.E1 + J.E2) / 2));

  // ---------- 1.1 · ripples on two streams, seen from above ----------
  const bf = B.froude, RING = 60, AGES = Math.round(M.RUN.froude / M.PEBBLE.every);
  const streams = M.STREAMS.map((s, k) => {
    const yc = k ? -1.3 : 1.3, g = asm(s.key, root, { title: `A ${s.name}`, sub: `V ${fmt(s.V, 1)} m/s, ondas ${fmt(s.c)} m/s: Fr = ${fmt(s.Fr)}` });
    water(bf, g, () => yc - 1, () => yc + 1, 0, 14, 0.18);
    for (const e of [-1, 1]) path(bf, g, [[0, yc + e], [14, yc + e]], { r: 0.04, name: "Margem", tone: 'mid' });
    const peb = dot(g, { pal: 'red', r: 0.07, name: "Pedrinha" }); putAt(bf, peb, M.PEBBLE.x, yc);
    const v = vec(g, 'blue', 0.9); setVec(bf, v, 9.5, yc + 0.55, s.V * 0.7, 0);
    mark(`<i>V</i> = ${fmt(s.V, 1)} m/s`, () => tipOf(v), "vec blue");
    mark(`${s.name} · Fr = ${fmt(s.Fr)}`, () => bf.P(10.6, yc - 0.6));
    if (s.wedge) for (const e of [-1, 1]) { const L = 1 / Math.sin(s.wedge); dashed(bf, g, [M.PEBBLE.x, yc], [M.PEBBLE.x + L * Math.cos(s.wedge), yc + e], { n: 8, pal: 'red', tone: 'mid' }); }
    return { s, yc, dots: swarm(g, RING * AGES, { pal: 'ink', r: 0.035 }) };
  });

  // ---------- 1.2 · specific energy: the E–y curve, and a sluice gate ----------
  const bc = B.curve, G = M.GATE;
  const gC = asm('ecurve', root, { title: "Energia específica", sub: `E = y + q²/2gy², q = ${fmt(M.Q1, 1)} m²/s` });
  path(bc, gC, Array.from({ length: 160 }, (_, i) => { const y = 0.18 + (1.6 - 0.18) * i / 159; return [M.energy(y), y]; }).filter(([e]) => e <= 2), { r: 0.035, name: 'E(y)' });
  dashed(bc, gC, [0, 0], [1.6, 1.6], { n: 14, name: "E = y" });
  const crit = dot(gC, { pal: 'red', name: "Profundidade crítica" }); putAt(bc, crit, M.EMIN, M.YC);
  mark(`crítica: <i>y</i><sub>c</sub> = ${fmt(M.YC, 3)} m`, () => bc.P(M.EMIN + 0.08, M.YC).add(V(0.9, 0, 0)));
  const gA = asm('alternate', root, { title: "Profundidades alternadas", sub: `a mesma E = ${fmt(G.E, 1)} m, duas profundidades` });
  dashed(bc, gA, [G.E, 0], [G.E, 1.5], { n: 14, pal: 'blue', tone: 'mid' });
  for (const y of [G.y1, G.y2]) putAt(bc, dot(gA, { pal: 'blue', name: "Profundidade alternada" }), G.E, y);
  mark(`${fmt(G.y1, 3)} m, lento`, () => bc.P(G.E + 0.05, G.y1).add(V(0.7, 0, 0))); mark(`${fmt(G.y2, 3)} m, rápido`, () => bc.P(G.E + 0.05, G.y2).add(V(0.7, 0, 0)));
  const bg = B.gate, gG = asm('gate', root, { title: "Uma comporta", sub: "a mesma energia dos dois lados, em duas profundidades" });
  bed(bg, gG, 0, M.GATE_L);
  water(bg, gG, () => 0, M.gateDepth, 0, M.GATE_L);
  part(gG, box(0.08, (1.55 - G.a) * bg.uy, 0.5, 0.01), { tone: 'hi', pal: 'ink', name: "Portão", pos: [bg.P(M.GATE_X, 0).x, bg.P(0, (1.55 + G.a) / 2).y, 0.1] });
  path(bg, gG, [[0, G.E], [M.GATE_L, G.E]], { r: 0.025, pal: 'red', tone: 'mid', name: "Linha de energia" });
  const pG = parcels(200, 12), dG = swarm(gG, 200, { r: 0.04 });
  mark(`<i>y</i><sub>1</sub> = ${fmt(G.y1)} m`, () => bg.P(1.4, G.y1 + 0.12)); mark(`<i>y</i><sub>2</sub> = ${fmt(G.y2)} m`, () => bg.P(8.4, G.y2 + 0.12));
  mark(`linha de energia, <i>E</i> = ${fmt(G.E, 1)} m`, () => bg.P(7.6, G.E + 0.12)); mark('gate', () => bg.P(M.GATE_X, 1.66));

  // ---------- 1.4 · Manning: a rectangular channel in cross-section ----------
  const bm = B.manning, C = M.CH, hw = C.b / 2;
  const gM = asm('section', root, { title: "A seção transversal", sub: `b ${fmt(C.b, 1)} m de largura, concreto (n = ${C.n})` });
  path(bm, gM, [[-hw, 1.15], [-hw, 0], [hw, 0], [hw, 1.15]], { r: 0.05, name: "Paredes do canal", tone: 'mid', corners: true });
  const wM = region(bm, gM, { pal: 'blue', opacity: 0.3, name: "Área do escoamento A" });
  const gP = asm('perimeter', root, { title: "Perímetro molhado", sub: "a parede em que a água roça: b + 2y" });
  const per = livePath(bm, gP, { n: 40, r: 0.045, pal: 'red', name: "Perímetro molhado" });
  mark('', () => bm.P(0, 0).add(V(0, -0.35, 0)), 'mark', () => `<i>A</i> = ${fmt(manY.A)} m² · <i>P</i> = ${fmt(manY.P)} m · <i>R</i> = ${fmt(manY.R, 3)} m`);
  let manY = M.hydraulic(C.b, C.y);

  // ---------- 1.5 · a sharp-crested weir ----------
  const bw = B.weir, Wr = M.WEIR, XW = 2.4;
  const gW = asm('weir', root, { title: "Um vertedouro de soleira delgada", sub: `Q = C_d (2/3)√(2g) b H^(3/2), C_d ≈ ${Wr.Cd}` });
  bed(bw, gW, 0, 4.4);
  part(gW, box(0.05, Wr.P * bw.uy, 0.5, 0.01), { tone: 'hi', pal: 'ink', name: "Placa do vertedouro", pos: [bw.P(XW, 0).x, bw.P(0, Wr.P / 2).y, 0.1] });
  const wPool = region(bw, gW, { pal: 'blue', opacity: 0.26, name: "Pool" }), wNap = region(bw, gW, { pal: 'blue', opacity: 0.3, name: "Lâmina vertente" });
  water(bw, gW, () => 0, () => 0.22, XW + 0.03, 4.4);
  const gH = asm('head', root, { title: "A altura de queda H", sub: `ler a pelo menos ${fmt(Wr.gauge, 1)} m (4H) a montante` });
  const hRod = livePath(bw, gH, { n: 2, r: 0.03, pal: 'red', name: "Cabeça" });
  path(bw, gH, [[0.5, Wr.P], [XW, Wr.P]], { r: 0.012, pal: 'dark', tone: 'lo', name: "Nível da crista" });
  mark('', () => bw.P(0.75, Wr.P + 0.5), 'mark', () => `<i>H</i> = ${fmt(wH, 2)} m`);
  mark('crest', () => bw.P(XW + 0.15, Wr.P + 0.04));
  const dW = swarm(gW, 160, { r: 0.035 }), pW = parcels(160, 15);
  let wH = Wr.H;
  // the nappe: lower and upper surfaces leave the crest at the same speed and fall as projectiles (a sketch)
  const v0 = H => (2 / 3) * Math.sqrt(2 * M.G * H), nap = (H, top) => x => (top ? Wr.P + 0.85 * H : Wr.P) - M.G / (2 * v0(H) ** 2) * (x - XW) ** 2;
  const surfW = H => x => Wr.P + H - 0.15 * H * M.ss(XW - 1.2, XW, x);

  function update(s) {
    // 1.3 · parcels ride the jump at a quarter speed
    { const t = M.T(s, 'jump') * M.SLOW, tr = M.JUMP_TRIP; dJ.begin();
      for (const p of pJ) { const x = tr.x(p.u * tr.T + t); dJ.put(bj.P(x, p.rf * M.jumpDepth(x), 0.06)); }
      dJ.end(); const k = 0.36; setVec(bj, vJ1, 1.0, 0.1, J.V1 * k, 0); setVec(bj, vJ2, 8.6, 0.5, J.V2 * k, 0); }
    // 1.1 · rings: radius c·age, centre carried V·age
    { const t = M.T(s, 'froude');
      for (const { s: st, yc, dots } of streams) { dots.begin();
        for (let a = 0; a < AGES; a++) { const age = (t + a * M.PEBBLE.every) % M.RUN.froude, R = st.c * age, cx = M.PEBBLE.x + st.V * age;
          for (let i = 0; i < RING; i++) { const th = 2 * Math.PI * i / RING, x = cx + R * Math.cos(th), y = yc + R * Math.sin(th);
            if (Math.abs(y - yc) < 0.98 && x > 0 && x < 14) dots.put(bf.P(x, y, 0.06)); } }
        dots.end(); } }
    // 1.2 · parcels through the gate
    { const t = M.T(s, 'energy') * M.SLOW, tr = M.GATE_TRIP; dG.begin();
      for (const p of pG) { const x = tr.x(p.u * tr.T + t); dG.put(bg.P(x, p.rf * M.gateDepth(x), 0.06)); }
      dG.end(); }
    // 1.4 · the depth rises and falls; area, perimeter and radius follow
    { const y = M.manY(M.T(s, 'manning')); manY = M.hydraulic(C.b, y);
      wM.set(() => 0, () => y, -hw + 0.02, hw - 0.02);
      per.set(u => { const L = 2 * y + C.b, d = u * L; return d < y ? [-hw, y - d] : d < y + C.b ? [-hw + d - y, 0] : [hw, d - y - C.b]; }); }
    // 1.5 · the head rises and falls; the nappe thickens
    { const H = wH = M.weirH(M.T(s, 'weir')), t = M.T(s, 'weir'), xEnd = XW + v0(H) * Math.sqrt(2 * (Wr.P - 0.22) / M.G);
      wPool.set(() => 0, surfW(H), 0, XW - 0.03); wNap.set(nap(H, false), nap(H, true), XW, xEnd);
      hRod.set(u => [0.5, Wr.P + u * H]);
      dW.begin();
      for (const p of pW) {
        if (p.u < 0.6) { const x = XW * M.frac(p.u / 0.6 + t / 6); dW.put(bw.P(x, p.rf * surfW(H)(x), 0.06)); }
        else { const age = M.frac(p.u * 7 + t) * (xEnd - XW) / v0(H), x = XW + v0(H) * age, lo = nap(H, false)(x), hi = nap(H, true)(x); if (hi > 0.22) dW.put(bw.P(x, Math.max(lo, 0.22) + p.rf * (hi - Math.max(lo, 0.22)), 0.06)); }
      }
      dW.end(); }
  }
  return { labels, update };
}
