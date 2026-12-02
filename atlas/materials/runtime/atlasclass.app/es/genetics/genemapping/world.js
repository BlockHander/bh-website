// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: a chromosome (or allele) from one parent red, from the other blue; the dominant, wild-type eye red;
// a crossover's point ink. On the graphs the measured quantity is red and its comparison blue.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, bars, dot, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { mark, card, ball, grow, grid, chromatid, chromatidX, band, rod, setRod } from '../gen.js';
import * as M from './model.js';

export const ST = { xlink: 0, link: 20, three: 40, hal: 60, lod: 80 };
const R = 0.13;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.1: Xʷ Xʷ × X⁺ Y ----------
  {
    const X = ST.xlink, s = 1.7, at = [X - 2.4, 1.7];
    card(root, [X, 0.1], [8.8, 6.8]);
    const C = grid(root, at, 2, 2, s);
    const gh = asm('xlGametes', root, { title: "Los gametos", sub: "óvulos todos Xʷ; espermatozoides X⁺ o Y" });
    const gc = asm('xlKids', root, { title: "La descendencia", sub: "hijas de ojos rojos, hijos de ojos blancos" });
    // an X is a long chromatid, a Y a short one; the wild-type X⁺ red, the white-eye Xʷ white, the Y ink
    const chrom = (g, a, name) => a === 'Y' ? chromatid(g, 'ink', 0.25, name ?? "Cromosoma Y", R) : chromatid(g, a === '+' ? 'red' : 'paper', 0.7, name ?? (a === '+' ? "Cromosoma X, alelo silvestre (ojos rojos)" : "Cromosoma X, alelo de ojos blancos"), R);
    M.XL_EGGS.forEach((a, i) => { const m = chrom(gh, a); m.position.set(at[0] - 0.6 * s, at[1] - (i + 0.5) * s, 0.05); m.userData.home = m.position.clone(); });
    M.XL_SPERM.forEach((a, j) => { const m = chrom(gh, a); m.position.set(at[0] + (j + 0.5) * s, at[1] + 0.62 * s, 0.05); m.userData.home = m.position.clone(); });
    const cells = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const k = M.XL_GRID[i][j], c = C(i, j);
      const a = chrom(gc, M.XL_EGGS[i]), b = chrom(gc, M.XL_SPERM[j]);
      const eye = ball(gc, k.red ? 'red' : 'paper', 0.24, `${k.sex}: ojos ${k.red ? 'red' : 'white'}`);
      cells.push({ a, b, eye, c, fa: V(at[0] - 0.6 * s, c.y, 0.05), fb: V(c.x, at[1] + 0.62 * s, 0.05), k });
    }
    labels.push(mark("óvulos (hembra Xʷ Xʷ)", () => V(at[0] - 0.6 * s, at[1] + 0.35, 0)), mark("espermatozoides (macho X⁺ Y)", () => V(at[0] + s, at[1] + 1.35 * s, 0)),
      ...cells.map(q => mark(`${q.k.sex}<br>${q.k.red ? 'red' : 'white'}`, () => q.c.clone().add(V(0, -0.62, 0)), 'tick')));
    ups.push(st => {
      const u = M.phase(st.c, M.XL.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u, tm = M.XL;
      cells.forEach((q, k) => {
        const p = M.clamp01((pu - tm.start - k * tm.step) / tm.dur), e = M.ease(p);
        q.a.position.lerpVectors(q.fa, q.c.clone().add(V(-0.45, 0.12, 0.05)), e); q.b.position.lerpVectors(q.fb, q.c.clone().add(V(-0.15, 0.12, 0.05)), e);
        const k1 = p > 0 ? ls : 0; q.a.scale.setScalar(Math.max(k1 * (1 - 0.3 * e), 1e-3)); q.b.scale.setScalar(Math.max(k1 * (1 - 0.3 * e), 1e-3)); q.a.visible = q.b.visible = k1 > 0.01;
        q.eye.position.copy(q.c).add(V(0.4, 0.12, 0.12));
        grow(q.eye, M.ease((p - 0.55) / 0.45) * ls);
      });
    });
  }

  // ---------- 2.2 linkage: where each meiosis's crossover falls, and the tally ----------
  {
    const X = ST.link, L = M.LINK, Y0 = 1.4;
    card(root, [X, 0], [9.2, 6.6]);
    const gc = asm('linkChroms', root, { title: "Una cromátida de cada homólogo", sub: "A y B de un progenitor (rojo), a y b del otro (azul)" });
    const gx = asm('crossPoint', root, { title: "El entrecruzamiento", sub: "recombinante solo cuando cae entre A y B" });
    const gt = asm('linkTally', root, { title: "El conteo", sub: "parental frente a recombinante, meiosis por meiosis" });
    // each chromatid is two pieces, left and right of the crossover, so the right pieces can swap
    const pieces = [0, 1].map(k => [0, 1].map(() => chromatidX(gc, k ? 'blue' : 'red', 1, k ? "Cromátida del progenitor a b" : "Cromátida del progenitor A B", R)));
    const bands = [];
    for (const k of [0, 1]) for (const gx0 of [L.A, L.B]) {
      const b = part(gc, new THREE.CylinderGeometry(R * 1.25, R * 1.25, 0.1, 18), { pal: 'ink', tone: 'hi', name: gx0 === L.A ? (k ? "Alelo a" : "Alelo A") : (k ? "Alelo b" : "Alelo B") });
      b.rotation.z = Math.PI / 2; b.userData.home = null; b.userData.k = k; b.userData.x = gx0; bands.push(b);
    }
    const xo = part(gx, new THREE.TorusGeometry(0.3, 0.05, 10, 32), { pal: 'ink', tone: 'hi', name: "Entrecruzamiento" }); xo.userData.home = null;
    const Bo = graphBoard(gt, { at: [X - 1.6, -2.7, 0], x: [0, 2], y: [0, 12], unit: [1.6, 0.22], grid: [0, 2], ticks: [1, 4] });
    const bp = bars(Bo, gt, 1, { pal: 'blue', name: "Parental" }), br = bars(Bo, gt, 1, { pal: 'red', name: "Recombinante" });
    let ev = 0, t = 0, n = [0, 0];
    labels.push(...Bo.tickLabels({ xName: '', yName: 'meioses', xTicks: false }),
      mark('parental', () => Bo.P(0.5, -1.4), 'tick'), mark('recombinant', () => Bo.P(1.5, -1.4), 'tick'),
      mark("<i>A</i>", () => V(X + L.A, Y0 + 0.85, 0), 'board'), mark("<i>B</i>", () => V(X + L.B, Y0 + 0.85, 0), 'board'),
      { ...mark('', () => V(X + 2.5, -0.2, 0), 'board'), text: () => `${n[1]} de ${n[0] + n[1]} recombinantes` },
      { ...mark('', () => V(X + M.XO[ev], Y0 - 1.05, 0)), text: () => t > 0.35 ? (M.between(M.XO[ev]) ? "entre: recombinante" : "fuera: parental") : '' });
    const put = (m, a, b, y) => { m.position.set(X + (a + b) / 2, y, 0.05); m.scale.set(1, Math.max((b - a - 2 * R) / 1, 0.001), 1); };
    ups.push(st => {
      [ev, t] = M.linkEvent(st.c); n = M.tally(st.c);
      const x = M.XO[ev], w = M.smooth(0.3, 0.6, t), back = M.smooth(0.85, 1, t), sw = w * (1 - back);
      // the right-hand pieces trade rows
      const yr = [Y0 + 0.35 - 0.7 * sw, Y0 - 0.35 + 0.7 * sw];
      pieces.forEach(([l, r], k) => { const y = k ? Y0 - 0.35 : Y0 + 0.35; put(l, L.x0, x, y); put(r, x, L.x1, yr[k]); });
      bands.forEach(b => { const y = b.userData.k ? Y0 - 0.35 : Y0 + 0.35, right = b.userData.x > x; b.position.set(X + b.userData.x, right ? (b.userData.k ? yr[1] : yr[0]) : y, 0.05); });
      xo.position.set(X + x, Y0, 0.15); xo.scale.setScalar(Math.max(M.smooth(0.05, 0.25, t) * (1 - back), 1e-3));
      bp.set([[0.2, 0.8, n[0]]]); br.set([[1.2, 1.8, n[1]]]);
    });
  }

  // ---------- 2.3 the three-point testcross: three loci, four kinds of meiosis, eight classes ----------
  {
    const X = ST.three, Y0 = 1.9, LO = M.LOCI;
    card(root, [X, -0.2], [10.2, 7.2]);
    const gc = asm('threeChroms', root, { title: "Los homólogos del heterocigoto", sub: "A C B (rojo) y a c b (azul): el orden real pone a C en medio" });
    const gb = asm('threeBars', root, { title: "Las ocho clases", sub: "dos parentales, cuatro de entrecruzamiento sencillo, dos de doble entrecruzamiento" });
    const pieces = [0, 1].map(k => [0, 1, 2].map(() => chromatidX(gc, k ? 'blue' : 'red', 1, k ? "Cromátida a c b" : "Cromátida A C B", R)));
    // the axis stops at 120 so the rare classes show; the parental bars run off its top (their counts are below them)
    const Bo = graphBoard(gb, { at: [X - 4.2, -3.1, 0], x: [0, 8], y: [0, 120], unit: [1.05, 0.026], grid: [0, 20], ticks: [1, 40] });
    const PAL = { parental: 'blue', 'single crossover, A–C': 'paper', 'single crossover, C–B': 'paper', 'double crossover': 'red' };
    const bs = M.TP.map(r => bars(Bo, gb, 1, { pal: PAL[r.k], name: `${r.g}: ${r.n}` }));
    let kind = 0;
    labels.push(...Bo.tickLabels({ xName: '', yName: 'flies', xTicks: false }),
      ...M.TP.map((r, i) => mark(`<i>${r.g}</i><br>${r.n}`, () => Bo.P(i + 0.5, -14), 'tick')),
      ...['A', 'C', 'B'].map(g => mark(`<i>${g}</i>`, () => V(X + LO[g], Y0 + 0.85, 0), 'board')),
      { ...mark('', () => V(X, Y0 - 1.1, 0), 'board'), text: () => M.KINDS[kind] });
    const put = (m, a, b, y) => { m.position.set(X + (a + b) / 2, y, 0.05); m.scale.set(1, Math.max(b - a - 2 * R, 0.001), 1); };
    ups.push(st => {
      kind = M.kindAt(st.c);
      const t = (M.phase(st.c, M.THREE.run) * M.KINDS.length) % 1, sw = M.smooth(0.2, 0.45, t) * (1 - M.smooth(0.85, 1, t));
      const cuts = M.CUTS[kind], xs = [-3.2, cuts[0] ?? 3.2, cuts[1] ?? 3.2, 3.2];
      // piece p of chromatid k lies between xs[p] and xs[p + 1]; after the crossovers the pieces alternate rows
      pieces.forEach((ps, k) => ps.forEach((m, p) => {
        const y0 = k ? Y0 - 0.35 : Y0 + 0.35, swapped = p % 2 === 1, y = swapped ? y0 + (k ? 0.7 : -0.7) * sw : y0;
        if (xs[p + 1] - xs[p] < 0.05) { m.visible = false; return; } m.visible = true; put(m, xs[p], xs[p + 1], y);
      }));
      M.TP.forEach((r, i) => bs[i].set([[i + 0.15, i + 0.85, Math.min(r.n, 120)]]));
    });
    // loci bands, fixed on the chromatids' rows (they ride along: drawn on top)
    for (const k of [0, 1]) for (const g of ['A', 'C', 'B']) {
      const b = part(gc, new THREE.CylinderGeometry(R * 1.25, R * 1.25, 0.1, 18), { pal: 'ink', tone: 'hi', name: `Alelo ${k ? g.toLowerCase() : g}` });
      b.rotation.z = Math.PI / 2; b.userData.home = null; b.userData.g = g; b.userData.k = k;
      ups.push(st => {
        const t = (M.phase(st.c, M.THREE.run) * M.KINDS.length) % 1, sw = M.smooth(0.2, 0.45, t) * (1 - M.smooth(0.85, 1, t));
        const cuts = M.CUTS[M.kindAt(st.c)], x = LO[g], flips = cuts.filter(cx => cx < x).length % 2 === 1;
        const y0 = k ? Y0 - 0.35 : Y0 + 0.35; b.position.set(X + x, flips ? y0 + (k ? 0.7 : -0.7) * sw : y0, 0.06);
      });
    }
  }

  // ---------- 2.4 Haldane: recombination against map distance ----------
  {
    const X = ST.hal;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.8, -2.4, 0], x: [0, 1.5], y: [0, 0.6], unit: [4.8, 7.4], grid: [0.25, 0.1], ticks: [0.5, 0.1] });
    const gh = asm('halCurve', root, { title: "Recombinación frente a distancia", sub: "r = ½(1 − e⁻²ᵈ): nunca pasa de 50%" });
    const gl = asm('halLine', root, { title: "Si contara todo entrecruzamiento", sub: "r = d, cierto solo para distancias cortas" });
    curve(B, gh, M.rOfD, 0, 1.5, { pal: 'red', name: "La función de mapeo de Haldane" });
    curve(B, gl, d => d, 0, 0.6, { pal: 'blue', r: 0.025, name: "r = d" });
    lines(root, [B.P(0, 0.5).x, B.P(0, 0.5).y, 0.01, B.P(1.5, 0.5).x, B.P(1.5, 0.5).y, 0.01], COLOR.axis);
    const pt = dot(gh, { pal: 'red', r: 0.12, name: "Un par de genes" });
    let d = 0;
    labels.push(...B.tickLabels({ xName: "d (Morgans)", yName: 'r' }), mark('50%', () => B.P(1.45, 0.5).add(V(0, 0.25, 0)), 'tick'),
      { ...mark('', () => B.P(0.95, 0.15), 'board'), text: () => `d = ${(100 * d).toFixed(0)} cM, r = ${(100 * M.rOfD(d)).toFixed(1)}%` });
    ups.push(st => { d = M.halD(st.c); pt.position.copy(B.P(d, M.rOfD(d), 0.08)); });
  }

  // ---------- 2.5 LOD scores ----------
  {
    const X = ST.lod;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.8, -2.6, 0], x: [0, 0.5], y: [-1, 4], unit: [13.4, 1.0], grid: [0.1, 1], ticks: [0.1, 1] });
    const g1 = asm('lodOne', root, { title: "Una familia", sub: "1 recombinante en 10 meiosis" });
    const g2 = asm('lodTwo', root, { title: "Dos familias así", sub: "los puntajes LOD se suman" });
    curve(B, g1, th => M.lod(th), 0.005, 0.5, { pal: 'blue', name: "LOD, una familia" });
    curve(B, g2, th => 2 * M.lod(th), 0.005, 0.5, { pal: 'red', name: "LOD, dos familias" });
    lines(root, [B.P(0, 3).x, B.P(0, 3).y, 0.01, B.P(0.5, 3).x, B.P(0, 3).y, 0.01], COLOR.axis);
    const p1 = dot(g1, { pal: 'blue', r: 0.1, name: "θ probado" }), p2 = dot(g2, { pal: 'red', r: 0.1, name: "θ probado" });
    let th = 0.1;
    labels.push(...B.tickLabels({ xName: 'θ', yName: 'LOD' }), mark("LOD 3: ligamiento", () => B.P(0.42, 3).add(V(0, 0.28, 0)), 'tick'),
      { ...mark('', () => B.P(0.33, -0.55), 'board'), text: () => `θ = ${th.toFixed(2)}: LOD ${M.lod(th).toFixed(2)}, ${(2 * M.lod(th)).toFixed(2)}` });
    ups.push(st => { th = M.lodTh(st.c); p1.position.copy(B.P(th, Math.max(M.lod(th), -1), 0.08)); p2.position.copy(B.P(th, Math.max(2 * M.lod(th), -1), 0.08)); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
