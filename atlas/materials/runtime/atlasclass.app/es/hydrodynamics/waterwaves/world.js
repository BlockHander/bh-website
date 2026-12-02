// The figure: water waves on graph paper, one board per idea along +x, each a side view (waves travel to the right).
// Colour code: water translucent blue; the surface a blue tube; water parcels ink dots on their orbits (faint rings);
// red is the page's idea (a crest, the parcel being followed, the break point); blue dots and dashes mark the
// second quantity (the envelope, the deep and shallow limits). Motions are drawn larger than they are where the
// page says so. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, region, dot, putAt, V } from '../kit.js';
import { swarm, path, livePath, dashed } from '../flow.js';
import * as M from './model.js';

const S = {
  orbits: { at: [0, 0, 0], x: [0, 2 * M.SWELL.L], y: [-80, 14], unit: [0.03, 0.03] },
  anatomy: { at: [14, 0.6, 0], x: [0, 2 * M.SWELL.L], y: [-6, 6], unit: [0.03, 0.26] },
  disp: { at: [28, -1.4, 0], x: [0, 300], y: [0, 20], unit: [0.03, 0.18], axes: true },
  shallow: { at: [42, 1.2, 0], x: [0, 250], y: [-M.SHALLOW.h, 1.2], unit: [0.036, 0.6] },
  group: { at: [56, 0.6, 0], x: [0, 1100], y: [-1.4, 1.4], unit: [0.0082, 1.2] },
  shoal: { at: [70, 1.6, 0], x: [0, M.SHOAL.len], y: [-M.SHOAL.h0, 3], unit: [0.03, 0.27] },
};
export const CENTER = Object.fromEntries(Object.entries(S).map(([k, s]) => [k, [s.at[0] + (s.x[0] + s.x[1]) / 2 * s.unit[0], s.at[1] + (s.y[0] + s.y[1]) / 2 * s.unit[1], 0]]));
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const B = {};
  for (const [k, s] of Object.entries(S)) B[k] = graphBoard(root, { at: s.at, x: s.x, y: s.y, unit: s.unit, grid: k === 'disp' ? [20, 2] : [0, 0], ticks: [50, 5], axes: !!s.axes });
  labels.push(...B.disp.tickLabels({ xName: "λ (m)", yName: "<i>c</i> (m/s)" }));
  const W = M.SWELL, TAU = 2 * Math.PI;

  // ---------- 2.3 · deep water (and the opener): parcels on circles that shrink with depth ----------
  const bo = B.orbits, ROWS = [0, -8, -16, -28, -44, -64], COLS = 24;
  const gW = asm('swell', root, { title: "Un oleaje de aguas profundas", sub: `T ${W.T} s, λ ${fmt(W.L, 0)} m, H ${W.H} m` });
  const wO = region(bo, gW, { pal: 'blue', opacity: 0.2, name: "Agua" }), sO = livePath(bo, gW, { n: 160, r: 0.03, name: "Superficie del agua" });
  const pO = swarm(gW, ROWS.length * COLS, { pal: 'ink', r: 0.045 });
  const gD = asm('decay', root, { title: "Las órbitas se achican con la profundidad", sub: "radio a·e^(kz): 4.3% a media longitud de onda de profundidad" });
  const X0 = 3.5 * W.L / 6;
  for (const z of ROWS) {
    const r = M.DRAW * W.a * M.decay(z);
    path(bo, gD, Array.from({ length: 41 }, (_, i) => [X0 + r * Math.cos(TAU * i / 40), z + r * Math.sin(TAU * i / 40)]), { r: 0.012, pal: 'dark', tone: 'lo', name: "Órbita" });
    mark(`${fmt(100 * M.decay(z), z ? 1 : 0)}%`, () => bo.P(X0 + 14, z));
  }
  dashed(bo, gD, [0, -W.L / 2], [2 * W.L, -W.L / 2], { n: 24, pal: 'red', tone: 'mid' });
  mark(`profundidad λ/2 = ${fmt(W.L / 2, 0)} m`, () => bo.P(2 * W.L - 30, -W.L / 2 - 6));
  const red = dot(gW, { pal: 'red', r: 0.07, name: "Una partícula de la superficie" });

  // ---------- 2.1 · anatomy: height, length, period, speed ----------
  const ba = B.anatomy;
  const gA = asm('anatomy', root, { title: "La onda", sub: `η = (H/2) cos(kx − ωt)` });
  const wA = region(ba, gA, { pal: 'blue', opacity: 0.2, name: "Agua" }), sA = livePath(ba, gA, { n: 160, r: 0.03, name: "Superficie del agua" });
  dashed(ba, gA, [0, 0], [2 * W.L, 0], { n: 30, name: "Nivel del agua en reposo" });
  const gC = asm('crest', root, { title: "Una cresta", sub: `se mueve a c = λ/T = ${fmt(W.c, 1)} m/s` });
  const crest = dot(gC, { pal: 'red', name: "Cresta" }), crest2 = dot(gC, { pal: 'red', name: "Cresta siguiente" });
  const lamRod = livePath(ba, gC, { n: 2, r: 0.018, pal: 'red', tone: 'mid', name: "Longitud de onda" }), hRod = livePath(ba, gC, { n: 2, r: 0.018, pal: 'red', tone: 'mid', name: "Altura" });
  let cx = 0;
  mark('', () => ba.P(cx + W.L / 2, W.a + 1.6), "vec red", () => `λ = ${fmt(W.L, 0)} m`);
  mark('', () => ba.P(cx + 6, 0).add(V(0.5, 0, 0)), "vec red", () => `<i>H</i> = ${W.H} m`);

  // ---------- 2.2 · dispersion: wave speed against wavelength in 10 m of water ----------
  const bd = B.disp, h = M.DISP_H;
  const gDp = asm('disp', root, { title: "Rapidez de la ola", sub: `c(λ) a partir de ω² = gk tanh kh, h = ${h} m` });
  path(bd, gDp, Array.from({ length: 121 }, (_, i) => { const L = 2 + 298 * i / 120; return [L, M.cOfLambda(L, h)]; }), { r: 0.035, name: 'c(λ)' });
  const gLim = asm('limits', root, { title: "Los dos límites", sub: "profundas: √(gλ/2π); someras: √(gh)" });
  { const pts = Array.from({ length: 61 }, (_, i) => { const L = 2 + 298 * i / 60; return [L, M.cDeep(L)]; }); for (let i = 0; i < 60; i += 2) if (pts[i + 1][1] <= 20) path(bd, gLim, [pts[i], pts[i + 1]], { r: 0.018, pal: 'blue', tone: 'mid', name: "Límite de aguas profundas" }); }
  dashed(bd, gLim, [0, M.cShallow(h)], [300, M.cShallow(h)], { n: 30, pal: 'blue', tone: 'mid', name: "Límite de aguas someras" });
  mark("aguas profundas", () => bd.P(150, M.cDeep(150) + 1.6)); mark(`someras: √(<i>gh</i>) = ${fmt(M.cShallow(h))} m/s`, () => bd.P(232, M.cShallow(h) - 1.4));
  const dD = dot(gDp, { pal: 'red', name: "Una onda" }), dS = dot(gDp, { pal: 'blue', name: "El oleaje de 10 s" }); putAt(bd, dS, M.DISP.swellL, M.DISP.swell);
  mark("oleaje de 10 s", () => bd.P(M.DISP.swellL + 4, M.DISP.swell - 1.3));

  // ---------- 2.4 · shallow water: flattened ellipses, the same sideways sweep top to bottom ----------
  const bs = B.shallow, SH = M.SHALLOW, ZS = [0.4, 1.4, 2.4, 3.4], CS = 18;
  const gS = asm('shallow', root, { title: "Una ola larga en una plataforma", sub: `h ${SH.h} m, λ ${fmt(SH.L, 0)} m: h/λ = ${fmt(SH.ratio, 3)}` });
  path(bs, gS, [[0, -SH.h], [250, -SH.h]], { r: 0.05, name: "Lecho marino", tone: 'mid' });
  const wS = region(bs, gS, { pal: 'blue', opacity: 0.2, name: "Agua" }), sS = livePath(bs, gS, { n: 140, r: 0.03, name: "Superficie del agua" });
  const pS = swarm(gS, ZS.length * CS, { pal: 'ink', r: 0.045 });
  const gEl = asm('ellipses', root, { title: "Las órbitas se vuelven elipses", sub: "el vaivén lateral casi no se achica con la profundidad" });
  for (const z of ZS) { const [A, Bv] = M.ellipse(z), xc = 125, A2 = M.XDRAW * A; path(bs, gEl, Array.from({ length: 41 }, (_, i) => [xc + A2 * Math.cos(TAU * i / 40), z - SH.h + Bv * Math.sin(TAU * i / 40)]), { r: 0.014, pal: 'red', tone: 'mid', name: "Órbita" }); }

  // ---------- 2.5 · a wave group: the crests outrun the envelope ----------
  const bg = B.group, GR = M.GROUP;
  const gG = asm('group', root, { title: "Dos olas sumadas", sub: `λ ${fmt(GR.L1, 1)} m y ${fmt(GR.L2, 1)} m` });
  const sG = livePath(bg, gG, { n: 400, r: 0.028, name: "Superficie del agua" });
  const gEn = asm('envelope', root, { title: "La envolvente", sub: `se mueve a c_g = ${fmt(GR.cg, 2)} m/s, la mitad de la rapidez de las crestas` });
  const eTop = livePath(bg, gEn, { n: 120, r: 0.016, pal: 'blue', tone: 'mid', name: "Envolvente" }), eBot = livePath(bg, gEn, { n: 120, r: 0.016, pal: 'blue', tone: 'mid', name: "Envolvente" });
  const gDot = dot(gG, { pal: 'red', name: "Una cresta" }), eDot = dot(gEn, { pal: 'blue', name: "El máximo de la envolvente" });
  path(bg, gG, [[0, 0], [1100, 0]], { r: 0.008, pal: 'dark', tone: 'faint', name: "Nivel del agua en reposo" });

  // ---------- 2.6 · shoaling and breaking on a beach ----------
  const bb = B.shoal, SO = M.SHOAL;
  const gB = asm('beach', root, { title: "Una ola que llega a la costa", sub: `T ${SO.T} s, ${SO.H0} m de altura con ${SO.h0} m de agua, playa de 1 en ${1 / SO.slope}` });
  path(bb, gB, [[0, -SO.h0], [SO.len, 0], [SO.len, 2.5]], { r: 0.05, name: "Lecho marino", tone: 'mid', corners: true });
  const wB = region(bb, gB, { pal: 'blue', opacity: 0.2, name: "Agua" }), sB = livePath(bb, gB, { n: 300, r: 0.03, name: "Superficie del agua" });
  const gBr = asm('break', root, { title: "El punto de rompiente", sub: `H = ${SO.gamma}h: ${fmt(SO.Hb)} m de altura con ${fmt(SO.hb)} m de agua` });
  dashed(bb, gBr, [SO.xb, -SO.hb], [SO.xb, 2.6], { n: 12, pal: 'red', tone: 'mid' });
  mark(`rompe: <i>h</i> = ${fmt(SO.hb)} m`, () => bb.P(SO.xb - 40, 2.6));

  function update(s) {
    // 2.3 · deep water
    { const t = M.T(s, 'orbits'), eta = x => M.DRAW * W.a * Math.cos(W.k * x - W.w * t);
      sO.set(u => [2 * W.L * u, eta(2 * W.L * u)]); wO.set(() => -80, eta, 0, 2 * W.L);
      pO.begin();
      for (const z of ROWS) for (let i = 0; i < COLS; i++) { const x0 = (i + 0.5) * 2 * W.L / COLS, r = M.DRAW * W.a * M.decay(z), th = W.k * x0 - W.w * t;
        pO.put(bo.P(x0 - r * Math.sin(th), z + r * Math.cos(th), 0.06)); }
      pO.end();
      const th = W.k * X0 - W.w * t, r = M.DRAW * W.a; red.position.copy(bo.P(X0 - r * Math.sin(th), r * Math.cos(th), 0.09)); }
    // 2.1 · anatomy: the crests ride along at c
    { const t = M.T(s, 'anatomy'), eta = x => W.a * Math.cos(W.k * x - W.w * t);
      sA.set(u => [2 * W.L * u, eta(2 * W.L * u)]); wA.set(() => -6, eta, 0, 2 * W.L);
      cx = (W.c * t) % W.L; putAt(ba, crest, cx, W.a, 0.1); putAt(ba, crest2, cx + W.L, W.a, 0.1);
      lamRod.set(u => [cx + u * W.L, W.a + 1.1]); hRod.set(u => [cx + 6, -W.a + u * W.H]); }
    // 2.2 · a wave of every length
    { const L = M.dispL(M.T(s, 'disp')); putAt(bd, dD, L, M.cOfLambda(L, h), 0.08); }
    // 2.4 · shallow
    { const t = M.T(s, 'shallow'), eta = x => SH.a * Math.cos(SH.k * x - TAU * t / SH.T);
      sS.set(u => [250 * u, eta(250 * u)]); wS.set(() => -SH.h, eta, 0, 250);
      pS.begin();
      for (const z of ZS) for (let i = 0; i < CS; i++) { const x0 = (i + 0.5) * 250 / CS, [A, Bv] = M.ellipse(z), th = SH.k * x0 - TAU * t / SH.T;
        pS.put(bs.P(x0 - M.XDRAW * A * Math.sin(th), z - SH.h + Bv * Math.cos(th), 0.06)); }
      pS.end(); }
    // 2.5 · the group (8× real speed)
    { const t = M.T(s, 'group') * GR.speed;
      sG.set(u => [1100 * u, M.groupEta(1100 * u, t)]); eTop.set(u => [1100 * u, M.envelope(1100 * u, t)]); eBot.set(u => [1100 * u, -M.envelope(1100 * u, t)]);
      const xc = ((GR.c * t) % 1100 + 1100) % 1100; putAt(bg, gDot, xc, M.groupEta(xc, t), 0.1);
      const xe = ((GR.cg * t) % GR.packet + GR.packet) % GR.packet; putAt(bg, eDot, xe, 1, 0.1); }
    // 2.6 · the beach
    { const t = M.T(s, 'shoal'), eta = x => M.depthAt(x) > 0 ? M.shoalEta(x, t) : 0;
      sB.set(u => { const x = SO.len * u; return [x, Math.max(eta(x), -M.depthAt(x))]; }); wB.set(x => -M.depthAt(x), x => Math.max(eta(x), -M.depthAt(x)), 0, SO.len); }
  }
  return { labels, update };
}
