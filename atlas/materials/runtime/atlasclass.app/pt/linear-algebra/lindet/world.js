// The figure: graph paper (and a corner of space) per page, spread along +x. A determinant is drawn as what it measures:
// the area of the parallelogram (or the volume of the box) on a matrix's columns.
// Color code: red is the shape the determinant measures; blue is the second thing (the pieces cut away, the shape
// before, the ghost to compare with). Ink is what stays put.
//   open    the unit cube carried to a box of volume 5            area    ad − bc as a rectangle minus its corners (3.1)
//   cof     the box leans, its volume stays 5 (3.2)                props   a shear keeps the area, a scaling doubles it (3.3)
//   prod    areas multiply: ×2, then ×3 (3.4)                       orient  through det 0 to a mirror image (3.5)
//   cramer  x₁ as a ratio of areas (3.6)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, quad, mgrid, space, setVec3, box3, arrow, V } from '../la.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], area: [30, 0], cof: [60, 0], props: [90, 0], prod: [120, 0], orient: [150, 0], cramer: [180, 0] };
const ARR = { r: 0.03, head: 0.15, headR: 0.075 };
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);
const cols2 = A => [[0, 0], [A[0][0], A[1][0]], [A[0][0] + A[0][1], A[1][0] + A[1][1]], [A[0][1], A[1][1]]];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  // a box of space carried by a 3 × 3 matrix, with its three columns as arrows
  function box(S, key, title, sub, at) {
    const g = asm(key, root, { title, sub });
    const ghost = box3(S, g, { pal: 'dark', opacity: 0.05, name: "O cubo unitário" }); ghost.set([1, 0, 0], [0, 1, 0], [0, 0, 1]);
    const b = box3(S, g, { pal: 'red', opacity: 0.16, name: "A caixa sobre as colunas" });
    const c = asm(`${key}Cols`, root, { title: "As colunas", sub: "as arestas da caixa a partir da origem" });
    const a = ['red', 'blue', 'ink'].map((p, i) => arrow(c, p, { ...ARR, name: `Coluna ${i + 1}` }));
    updates.push(s => { const A = at(s), cs = [0, 1, 2].map(j => M.col(A, j)); b.set(...cs); cs.forEach((v, i) => setVec3(S, a[i], [0, 0, 0], v)); });
  }

  // ---------- opener: the unit cube to a box of volume |det A| ----------
  {
    const S = space(root, { c: [SPOT.open[0], -1.2, 0], r: 3, unit: 0.95 });
    labels.push(...S.labels);
    box(S, 'oBox', "A caixa que A faz do cubo unitário", "volume |det A| = 5", s => M.openAt(M.phase('open', s)));
  }

  // ---------- 3.1 ad − bc: the rectangle minus its corners ----------
  {
    const S = board(root, { c: SPOT.area, x: [-0.5, 4.5], y: [-0.5, 3.5], unit: 1.25, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gp = asm('aPar', root, { title: "O paralelogramo", sub: `sobre ⟨3, 1⟩ e ⟨1, 2⟩: área ad − bc = 3·2 − 1·1 = ${M.ARD}` });
    quad(S, gp, { pal: 'red', opacity: 0.3, name: "Paralelogramo" }).set(cols2(M.AR));
    const gc = asm('aCols', root, { title: "As colunas", sub: "⟨a, c⟩ = ⟨3, 1⟩ e ⟨b, d⟩ = ⟨1, 2⟩" });
    setVec(S, arrow(gc, 'red', { ...ARR, name: "Primeira coluna" }), 0, 0, M.AR[0][0], M.AR[1][0], 0.12);
    setVec(S, arrow(gc, 'blue', { ...ARR, name: "Segunda coluna" }), 0, 0, M.AR[0][1], M.AR[1][1], 0.12);
    const gr = asm('aBox', root, { title: "O retângulo em volta", sub: `(a + b)(c + d) = 4 × 3 = ${M.BOX[0] * M.BOX[1]}` });
    quad(S, gr, { pal: 'dark', opacity: 0.04, name: "Retângulo circunscrito", edge: 'dark', r: 0.014 }).set([[0, 0], [M.BOX[0], 0], M.BOX, [0, M.BOX[1]]]);
    const gk = asm('aCut', root, { title: "Os cantos retirados", sub: `triângulos 1.5 + 1.5 + 1 + 1 e quadrados 1 + 1: ${M.PIECE_SUM}` });
    const ps = M.PIECES.map(p => { const q = quad(S, gk, { pal: p.kind === 'tri' ? 'blue' : 'dark', opacity: 0.3, name: p.kind === 'tri' ? "Um triângulo de canto" : "Um quadrado de canto", edge: 'dark', r: 0.012, n: p.pts.length }); q.set(p.pts); return q; });
    updates.push(s => { const u = M.phase('area', s); ps.forEach((q, k) => q.show(M.pieceOn(u, k) > 0.5)); });
    mark(`${M.ARD}`, () => S.P(2, 1.5), "vec red");
  }

  // ---------- 3.2 the box leans: a column plus a multiple of another, the volume stays ----------
  {
    const S = space(root, { c: [SPOT.cof[0], -1.2, 0], r: 3, unit: 0.95 });
    labels.push(...S.labels);
    box(S, 'cBox', "A caixa sobre as colunas de A", "sua terceira aresta desliza ao longo da primeira: o volume continua 5", s => M.cofAt(M.phase('cof', s)));
  }

  // ---------- 3.3 a replacement keeps the area; a scaling multiplies it ----------
  {
    const S = board(root, { c: SPOT.props, x: [-0.5, 4.5], y: [-0.5, 4.5], unit: 1.1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('pGhost', root, { title: "De onde partiu", sub: "o paralelogramo de A, de área 5" });
    quad(S, gg, { pal: 'blue', opacity: 0.1, name: "Antes", edge: 'blue', r: 0.012 }).set(cols2(M.PR));
    const gp = asm('pPar', root, { title: "O paralelogramo agora", sub: "sua área é o |det| da matriz do momento" });
    const q = quad(S, gp, { pal: 'red', opacity: 0.3, name: "Paralelogramo" });
    const gc = asm('pCols', root, { title: "As colunas", sub: "c₂ − ⅓c₁ e depois 2 × a nova c₂" });
    const c1 = arrow(gc, 'red', { ...ARR, name: "Primeira coluna" }), c2 = arrow(gc, 'blue', { ...ARR, name: "Segunda coluna" });
    updates.push(s => { const A = M.propsAt(M.phase('props', s)); q.set(cols2(A)); setVec(S, c1, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, c2, 0, 0, A[0][1], A[1][1], 0.12); });
    mark('', () => { const A = M.propsAt(M.phase('props', now)); return S.P((A[0][0] + A[0][1]) / 2, (A[1][0] + A[1][1]) / 2); }, "vec red", () => fmt(M.det2(M.propsAt(M.phase('props', now)))));
  }

  // ---------- 3.4 areas multiply ----------
  {
    const S = board(root, { c: SPOT.prod, x: [-0.5, 7], y: [-0.5, 4.5], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('mUnit', root, { title: "O quadrado unitário", sub: "área 1" });
    quad(S, gg, { pal: 'blue', opacity: 0.12, name: "Quadrado unitário", edge: 'blue', r: 0.012 }).set(cols2(M.I2));
    const gp = asm('mSq', root, { title: "Sua imagem", sub: "sob B (área 2) e depois também sob A (área 2 × 3 = 6)" });
    const q = quad(S, gp, { pal: 'red', opacity: 0.28, name: "Imagem do quadrado unitário" }), gr = mgrid(S, gp, [0, 1], [0, 1], 0.25, COLOR.redLo);
    updates.push(s => { const A = M.prodAt(M.phase('prod', s)); q.set(cols2(A)); gr.set(A); });
    mark('', () => { const A = M.prodAt(M.phase('prod', now)); return S.P((A[0][0] + A[0][1]) / 2, (A[1][0] + A[1][1]) / 2); }, "vec red", () => `area ${fmt(M.det2(M.prodAt(M.phase('prod', now))))}`);
  }

  // ---------- 3.5 through det 0 to a mirror image ----------
  {
    const S = board(root, { c: SPOT.orient, x: [-2, 2], y: [-0.5, 2.2], unit: 1.3, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('rGhost', root, { title: "A bandeira antes", sub: "lida da esquerda para a direita" });
    quad(S, gg, { pal: 'dark', opacity: 0.08, name: "Antes", edge: 'dark', r: 0.012, n: 6 }).set(M.FLAG);
    const gf = asm('rFlag', root, { title: "A bandeira, transportada", sub: "achatada em det 0 e depois espelhada: det −1" });
    const f = quad(S, gf, { pal: 'red', opacity: 0.3, name: "A bandeira", n: 6 });
    const gc = asm('rCols', root, { title: "As colunas", sub: "a primeira coluna encolhe passando por 0 e sai apontando para a esquerda" });
    const c1 = arrow(gc, 'red', { ...ARR, name: "Primeira coluna" }), c2 = arrow(gc, 'blue', { ...ARR, name: "Segunda coluna" });
    updates.push(s => { const A = M.orientAt(M.phase('orient', s)); f.set(M.FLAG.map(p => M.app(A, p))); setVec(S, c1, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, c2, 0, 0, A[0][1], A[1][1], 0.12); });
    mark('', () => S.P(0, 2.55), 'board', () => `det ${fmt(M.det2(M.orientAt(M.phase('orient', now))))}`);
  }

  // ---------- 3.6 Cramer: x₁ = (area on b and a₂) / (area on a₁ and a₂) ----------
  {
    const S = board(root, { c: SPOT.cramer, x: [-0.5, 7], y: [-0.5, 6.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const a1 = M.col(M.CA, 0), a2 = M.col(M.CA, 1);
    const gA = asm('kA', root, { title: "O paralelogramo sobre a₁ e a₂", sub: `área det A = ${M.CD}` });
    quad(S, gA, { pal: 'blue', opacity: 0.18, name: "Sobre a₁ e a₂", edge: 'blue', r: 0.014 }).set([[0, 0], a1, M.add(a1, a2), a2]);
    const gB = asm('kB', root, { title: "O paralelogramo sobre o primeiro lado e a₂", sub: `esticado até 2a₁ (área ×2), deslizado ao longo de a₂ até b: área det A₁(b) = ${M.CD1}` });
    const q = quad(S, gB, { pal: 'red', opacity: 0.22, name: "Sobre o lado móvel e a₂" }), side = arrow(gB, 'red', { ...ARR, name: "O primeiro lado" });
    const gb = asm('kb', root, { title: "b = ⟨5, 5⟩", sub: "= 2a₁ + 1a₂" });
    putAt(S, dot(gb, { pal: 'ink', r: 0.1, name: 'b' }), ...M.CB, 0.09);
    const ga = asm('kCols', root, { title: "a₂", sub: "a coluna que os dois paralelogramos compartilham" });
    setVec(S, arrow(ga, 'blue', { ...ARR, name: "a₂" }), 0, 0, ...a2, 0.12);
    updates.push(s => { const v = M.cramerSide(M.phase('cramer', s)); q.set([[0, 0], v, M.add(v, a2), a2]); setVec(S, side, 0, 0, ...v, 0.13); });
    mark("<b>b</b>", () => S.P(M.CB[0] + 0.3, M.CB[1] + 0.25), 'vec');
    mark('', () => S.P(3.3, 6.9), 'board', () => { const v = M.cramerSide(M.phase('cramer', now)); return `área ${fmt(M.det2([[v[0], a2[0]], [v[1], a2[1]]]))} = ${fmt(M.det2([[v[0], a2[0]], [v[1], a2[1]]]) / M.CD)} × ${M.CD}`; });
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
