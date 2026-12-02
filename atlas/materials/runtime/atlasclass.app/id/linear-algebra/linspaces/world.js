// The figure: graph paper or a corner of space per page, spread along +x. Subspaces are drawn as what they are:
// lines and planes through the origin, with the vectors that span them.
// Color code: red is the thing the page is about (the moving combination, the null space, the point and its
// coordinates); blue is the second thing (the column space, the basis and its grid). Ink is what stays put.
//   open    a plane through 0, spanned by two vectors              sub     a line through 0 keeps its sums; one off 0 does not (4.1)
//   nulcol  Nul A (a line) and Col A (a plane) in R³ (4.2)          basis   the grid of a basis of R² (4.3)
//   coord   x = 3b₁ + 2b₂: coordinates in a basis (4.4)              rank    R³ crushed onto a plane: rank 2 + nullity 1 (4.5)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, mgrid, space, setVec3, plane3, seg3, cloud, rod, arrow, V } from '../la.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], sub: [30, 0], nulcol: [60, 0], basis: [90, 0], coord: [120, 0], rank: [150, 0] };
const ARR = { r: 0.03, head: 0.15, headR: 0.075 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const planeDirs = (a, b) => { const u = M.unit(a); return [u, M.unit(M.cross(M.cross(a, b), u))]; };

  // ---------- opener: a plane through the origin, spanned by a and b ----------
  {
    const S = space(root, { c: [SPOT.open[0], -1, 0], r: 3, unit: 0.9 });
    labels.push(...S.labels);
    const gp = asm('oPlane', root, { title: "Span{a, b}", sub: "bidang melalui titik asal: x₁ − 2x₂ + x₃ = 0" });
    plane3(S, gp, { pal: 'blue', opacity: 0.16, name: "Rentang", edge: 'blue', r: 0.014 }).set([0, 0, 0], ...planeDirs(M.OA, M.OB), 2.8, 2.4);
    const gv = asm('oVecs', root, { title: "a = ⟨2, 1, 0⟩, b = ⟨0, 1, 2⟩", sub: "dua vektor bebas: basis untuk bidang" });
    setVec3(S, arrow(gv, 'blue', { ...ARR, name: 'a' }), [0, 0, 0], M.OA); setVec3(S, arrow(gv, 'blue', { ...ARR, name: 'b' }), [0, 0, 0], M.OB);
    const gc = asm('oComb', root, { title: "s·a + t·b", sub: "bobot apa pun: jumlahnya tetap di bidang" });
    const ca = arrow(gc, 'red', { name: "s·a + t·b" }), cd = dot(gc, { pal: 'red', r: 0.09, name: "Kombinasi" });
    updates.push(s => { const w = M.owts(M.phase('open', s)), v = M.comb(w, [M.OA, M.OB]); setVec3(S, ca, [0, 0, 0], v); cd.position.copy(S.P(...v)); });
    mark("<b>a</b>", () => S.P(...M.OA).add(V(0.2, 0.15, 0)), "vec blue"); mark("<b>b</b>", () => S.P(...M.OB).add(V(0.15, 0.2, 0)), "vec blue");
  }

  // ---------- 4.1 a subspace keeps its sums ----------
  {
    const S = board(root, { c: SPOT.sub, x: [-4, 4], y: [-2.5, 3.5], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('sLine', root, { title: "Garis melalui titik asal", sub: "y = x/2: subruang dari R²" }), go = asm('sOff', root, { title: "Garis yang tidak melalui titik asal", sub: "y = x/2 + 1: bukan subruang" });
    lineThrough(S, gl, { pal: 'blue', name: "y = x/2" }).set([0, 0], M.LD); lineThrough(S, go, { pal: 'dark', tone: 'mid', name: "y = x/2 + 1" }).set(M.LOFF, M.LD);
    const gs = asm('sSums', root, { title: "Dua titik dan jumlahnya, pada setiap garis", sub: "pada y = x/2 jumlahnya tetap di garis; pada y = x/2 + 1 jumlahnya keluar, ke y = x/2 + 2" });
    const pts = [0, 1, 2, 3].map(i => dot(gs, { pal: i % 2 ? 'dark' : 'blue', r: 0.08, name: "Sebuah titik pada garis" }));
    const sums = [0, 1].map(i => dot(gs, { pal: 'red', r: 0.11, name: i ? "Jumlahnya: di luar garis" : "Jumlahnya: tetap di garis" }));
    const ghost = lineThrough(S, gs, { pal: 'red', r: 0.012, tone: 'lo', name: "y = x/2 + 2" }); ghost.set([0, 2], M.LD);
    updates.push(s => {
      const [a, b] = M.subST(M.phase('sub', s)), p = M.scale(a, M.LD), q = M.scale(b, M.LD);
      putAt(S, pts[0], ...p); putAt(S, pts[2], ...q); putAt(S, sums[0], ...M.add(p, q), 0.08);
      const p2 = M.add(M.LOFF, p), q2 = M.add(M.LOFF, q); putAt(S, pts[1], ...p2); putAt(S, pts[3], ...q2); putAt(S, sums[1], ...M.add(p2, q2), 0.08);
    });
    mark("<i>y</i> = <i>x</i>/2", () => S.P(3.2, 1.25), "vec blue"); mark("<i>y</i> = <i>x</i>/2 + 1", () => S.P(-3.3, -0.1), "vec grey");
  }

  // ---------- 4.2 Nul A and Col A ----------
  {
    const S = space(root, { c: [SPOT.nulcol[0], -1.2, 0], r: 3, unit: 0.9 });
    labels.push(...S.labels);
    const gc = asm('nCol', root, { title: "Col A", sub: "rentangan kolom-kolom: bidang x₃ = x₁ + x₂, dimensi 2" });
    plane3(S, gc, { pal: 'blue', opacity: 0.16, name: "Ruang kolom", edge: 'blue', r: 0.014 }).set([0, 0, 0], ...planeDirs(...M.COLS), 2.6, 2.3);
    const gn = asm('nNul', root, { title: "Nul A", sub: "setiap x dengan Ax = 0: garis melalui ⟨−1, −1, 1⟩, dimensi 1" });
    seg3(S, rod(gn, { r: 0.03, pal: 'red', tone: 'hi', name: "Ruang nol" }), M.scale(-2.4, M.unit(M.NULL)), M.scale(2.4, M.unit(M.NULL)));
    const nd = dot(gn, { pal: 'red', r: 0.1, name: "Sebuah vektor dari Nul A" });
    const gx = asm('nX', root, { title: "x dan Ax", sub: "x pergi ke mana saja; Ax tidak pernah meninggalkan ruang kolom" });
    const xd = dot(gx, { pal: 'ink', r: 0.09, name: 'x' }), ax = dot(gx, { pal: 'blue', r: 0.1, name: "Ax" }), link = rod(gx, { r: 0.01, pal: 'dark', tone: 'lo', name: "x menjadi Ax" });
    updates.push(s => {
      const u = M.phase('nulcol', s), x = M.wander(u), y = M.app(M.NA, x).map(v => v * 0.5);
      xd.position.copy(S.P(...x)); ax.position.copy(S.P(...y)); seg3(S, link, x, y); nd.position.copy(S.P(...M.scale(M.nullT(u), M.unit(M.NULL))));
    });
    mark("Nul <i>A</i>", () => S.P(...M.scale(2.6, M.unit(M.NULL))), "vec red"); mark("Col <i>A</i>", () => S.P(2.2, -1.5, 0.8), "vec blue");
  }

  // ---------- 4.3 the grid of a basis ----------
  {
    const S = board(root, { c: SPOT.basis, x: [-3.5, 3.5], y: [-2.5, 3], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('bGrid', root, { title: "Petak koordinat basis", sub: "garis-garis c₁ dan c₂ konstan, dari e₁, e₂ ke b₁, b₂" });
    const gr = mgrid(S, g, [-1, 1], [-1, 1], 0.5, COLOR.blueLo);
    const gb = asm('bVecs', root, { title: "Vektor-vektor basis", sub: "dari e₁ = ⟨1, 0⟩, e₂ = ⟨0, 1⟩ ke b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩" });
    const a1 = arrow(gb, 'red', { ...ARR, name: "Vektor basis pertama" }), a2 = arrow(gb, 'blue', { ...ARR, name: "Vektor basis kedua" });
    updates.push(s => { const P = M.basisAt(M.phase('basis', s)); gr.set(P); setVec(S, a1, 0, 0, P[0][0], P[1][0], 0.12); setVec(S, a2, 0, 0, P[0][1], P[1][1], 0.12); });
  }

  // ---------- 4.4 coordinates: 3 steps of b₁, 2 of b₂ ----------
  {
    const S = board(root, { c: SPOT.coord, x: [-2, 6], y: [-1, 6], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('kGrid', root, { title: "Petak-b", sub: "dari 0 ke x: titik-titik persilangannya berkoordinat bilangan bulat" });
    mgrid(S, g, [0, 3], [0, 2], 1, COLOR.blueLo).set(M.PB);
    const gb = asm('kBasis', root, { title: "b₁ dan b₂", sub: "⟨2, 1⟩ dan ⟨−1, 1⟩" });
    setVec(S, arrow(gb, 'dark', { r: 0.02, head: 0.13, headR: 0.06, tone: 'lo', name: "b₁" }), 0, 0, ...M.B1, 0.07); setVec(S, arrow(gb, 'dark', { r: 0.02, head: 0.13, headR: 0.06, tone: 'lo', name: "b₂" }), 0, 0, ...M.B2, 0.07);
    const gw = asm('kWalk', root, { title: "Perjalanan jalan kaki", sub: "3 langkah b₁, lalu 2 langkah b₂: [x]_B = ⟨3, 2⟩" });
    const w1 = arrow(gw, 'red', { name: "c₁·b₁" }), w2 = arrow(gw, 'blue', { name: "c₂·b₂" });
    const gx = asm('kX', root, { title: "x = ⟨4, 5⟩", sub: "koordinat standarnya: 4 dan 5" });
    putAt(S, dot(gx, { pal: 'ink', r: 0.11, name: 'x' }), ...M.XV, 0.09);
    updates.push(s => { const [a, b] = M.walk(M.phase('coord', s)), p = M.scale(a, M.B1); setVec(S, w1, 0, 0, ...p, 0.11); setVec(S, w2, ...p, ...M.scale(b, M.B2), 0.12); });
    mark("<b>x</b>", () => S.P(M.XV[0] + 0.3, M.XV[1] + 0.2), 'vec'); mark("<b>b</b><sub>1</sub>", () => S.P(1.1, 0.25), "vec grey"); mark("<b>b</b><sub>2</sub>", () => S.P(-1.1, 0.75), "vec grey");
  }

  // ---------- 4.5 rank + nullity = 3 ----------
  {
    const S = space(root, { c: [SPOT.rank[0], -1, 0], r: 3, unit: 0.85 });
    labels.push(...S.labels);
    const gc = asm('rCol', root, { title: "Col A, dimensi 2 (rank)", sub: "tempat seluruh R³ mendarat" });
    plane3(S, gc, { pal: 'blue', opacity: 0.12, name: "Ruang kolom", edge: 'blue', r: 0.012 }).set([0, 0, 0], ...planeDirs(...M.COLS), 2.8, 2.6);
    const gl = asm('rLattice', root, { title: "Kisi berisi 27 titik", sub: "dibawa oleh A ke bidang" });
    const pts = cloud(gl, M.LATTICE.length, { r: 0.075, pal: 'ink', name: "Sebuah titik pada kisi" });
    const gn = asm('rNul', root, { title: "Nul A, dimensi 1 (nullitas)", sub: "arah yang dihimpit A: titik-titik ini mendarat di 0" });
    const NP = [-1, 1].map(t => M.scale(t, M.NULL)), nd = cloud(gn, NP.length, { r: 0.1, pal: 'red', name: "Sebuah titik pada garis nol" });
    seg3(S, rod(gn, { r: 0.016, pal: 'red', tone: 'mid', name: "Ruang nol" }), M.scale(-1.3, M.NULL), M.scale(1.3, M.NULL));
    updates.push(s => { const A = M.rankAt(M.phase('rank', s)); pts.set(M.LATTICE.map(p => S.P(...M.app(A, p).map(v => v * 0.75)))); nd.set(NP.map(p => S.P(...M.app(A, p).map(v => v * 0.75)))); });
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
