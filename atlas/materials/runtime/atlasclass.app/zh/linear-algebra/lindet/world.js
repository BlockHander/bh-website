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
    const ghost = box3(S, g, { pal: 'dark', opacity: 0.05, name: "单位立方体" }); ghost.set([1, 0, 0], [0, 1, 0], [0, 0, 1]);
    const b = box3(S, g, { pal: 'red', opacity: 0.16, name: "以各列为棱的盒子" });
    const c = asm(`${key}列`, root, { title: "两列", sub: "盒子从原点出发的各条棱" });
    const a = ['red', 'blue', 'ink'].map((p, i) => arrow(c, p, { ...ARR, name: `第 ${i + 1} 栏` }));
    updates.push(s => { const A = at(s), cs = [0, 1, 2].map(j => M.col(A, j)); b.set(...cs); cs.forEach((v, i) => setVec3(S, a[i], [0, 0, 0], v)); });
  }

  // ---------- opener: the unit cube to a box of volume |det A| ----------
  {
    const S = space(root, { c: [SPOT.open[0], -1.2, 0], r: 3, unit: 0.95 });
    labels.push(...S.labels);
    box(S, 'oBox', "A 把单位立方体变成的盒子", "体积 |det A| = 5", s => M.openAt(M.phase('open', s)));
  }

  // ---------- 3.1 ad − bc: the rectangle minus its corners ----------
  {
    const S = board(root, { c: SPOT.area, x: [-0.5, 4.5], y: [-0.5, 3.5], unit: 1.25, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gp = asm('aPar', root, { title: "平行四边形", sub: `以 ⟨3, 1⟩ 和 ⟨1, 2⟩ 为边:面积 ad − bc = 3·2 − 1·1 = ${M.ARD}` });
    quad(S, gp, { pal: 'red', opacity: 0.3, name: "平行四边形" }).set(cols2(M.AR));
    const gc = asm('aCols', root, { title: "两列", sub: "⟨a, c⟩ = ⟨3, 1⟩ 且 ⟨b, d⟩ = ⟨1, 2⟩" });
    setVec(S, arrow(gc, 'red', { ...ARR, name: "第一列" }), 0, 0, M.AR[0][0], M.AR[1][0], 0.12);
    setVec(S, arrow(gc, 'blue', { ...ARR, name: "第二列" }), 0, 0, M.AR[0][1], M.AR[1][1], 0.12);
    const gr = asm('aBox', root, { title: "包住它的长方形", sub: `(a + b)(c + d) = 4 × 3 = ${M.BOX[0] * M.BOX[1]}` });
    quad(S, gr, { pal: 'dark', opacity: 0.04, name: "外包长方形", edge: 'dark', r: 0.014 }).set([[0, 0], [M.BOX[0], 0], M.BOX, [0, M.BOX[1]]]);
    const gk = asm('aCut', root, { title: "被剪掉的四个角", sub: `三角形 1.5 + 1.5 + 1 + 1,正方形 1 + 1:${M.PIECE_SUM}` });
    const ps = M.PIECES.map(p => { const q = quad(S, gk, { pal: p.kind === 'tri' ? 'blue' : 'dark', opacity: 0.3, name: p.kind === 'tri' ? "一个角上的三角形" : "一个角上的正方形", edge: 'dark', r: 0.012, n: p.pts.length }); q.set(p.pts); return q; });
    updates.push(s => { const u = M.phase('area', s); ps.forEach((q, k) => q.show(M.pieceOn(u, k) > 0.5)); });
    mark(`${M.ARD}`, () => S.P(2, 1.5), "vec red");
  }

  // ---------- 3.2 the box leans: a column plus a multiple of another, the volume stays ----------
  {
    const S = space(root, { c: [SPOT.cof[0], -1.2, 0], r: 3, unit: 0.95 });
    labels.push(...S.labels);
    box(S, 'cBox', "以 A 的各列为棱的盒子", "它的第三条棱沿着第一条棱滑动:体积仍是 5", s => M.cofAt(M.phase('cof', s)));
  }

  // ---------- 3.3 a replacement keeps the area; a scaling multiplies it ----------
  {
    const S = board(root, { c: SPOT.props, x: [-0.5, 4.5], y: [-0.5, 4.5], unit: 1.1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('pGhost', root, { title: "最初的位置", sub: "A 的平行四边形,面积 5" });
    quad(S, gg, { pal: 'blue', opacity: 0.1, name: "选择前", edge: 'blue', r: 0.012 }).set(cols2(M.PR));
    const gp = asm('pPar', root, { title: "当前的平行四边形", sub: "它的面积是当前矩阵的 |det|" });
    const q = quad(S, gp, { pal: 'red', opacity: 0.3, name: "平行四边形" });
    const gc = asm('pCols', root, { title: "两列", sub: "c₂ − ⅓c₁,然后新的 c₂ 乘 2" });
    const c1 = arrow(gc, 'red', { ...ARR, name: "第一列" }), c2 = arrow(gc, 'blue', { ...ARR, name: "第二列" });
    updates.push(s => { const A = M.propsAt(M.phase('props', s)); q.set(cols2(A)); setVec(S, c1, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, c2, 0, 0, A[0][1], A[1][1], 0.12); });
    mark('', () => { const A = M.propsAt(M.phase('props', now)); return S.P((A[0][0] + A[0][1]) / 2, (A[1][0] + A[1][1]) / 2); }, "vec red", () => fmt(M.det2(M.propsAt(M.phase('props', now)))));
  }

  // ---------- 3.4 areas multiply ----------
  {
    const S = board(root, { c: SPOT.prod, x: [-0.5, 7], y: [-0.5, 4.5], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('mUnit', root, { title: "单位正方形", sub: "面积 1" });
    quad(S, gg, { pal: 'blue', opacity: 0.12, name: "单位正方形", edge: 'blue', r: 0.012 }).set(cols2(M.I2));
    const gp = asm('mSq', root, { title: "它的像", sub: "在 B 下(面积 2),再在 A 下(面积 2 × 3 = 6)" });
    const q = quad(S, gp, { pal: 'red', opacity: 0.28, name: "单位正方形的像" }), gr = mgrid(S, gp, [0, 1], [0, 1], 0.25, COLOR.redLo);
    updates.push(s => { const A = M.prodAt(M.phase('prod', s)); q.set(cols2(A)); gr.set(A); });
    mark('', () => { const A = M.prodAt(M.phase('prod', now)); return S.P((A[0][0] + A[0][1]) / 2, (A[1][0] + A[1][1]) / 2); }, "vec red", () => `area ${fmt(M.det2(M.prodAt(M.phase('prod', now))))}`);
  }

  // ---------- 3.5 through det 0 to a mirror image ----------
  {
    const S = board(root, { c: SPOT.orient, x: [-2, 2], y: [-0.5, 2.2], unit: 1.3, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gg = asm('rGhost', root, { title: "变换前的旗子", sub: "从左往右读" });
    quad(S, gg, { pal: 'dark', opacity: 0.08, name: "选择前", edge: 'dark', r: 0.012, n: 6 }).set(M.FLAG);
    const gf = asm('rFlag', root, { title: "被变换后的旗子", sub: "在 det 0 处被压平,然后镜像:det −1" });
    const f = quad(S, gf, { pal: 'red', opacity: 0.3, name: "旗子", n: 6 });
    const gc = asm('rCols', root, { title: "两列", sub: "第一列缩小经过 0,出来时指向左边" });
    const c1 = arrow(gc, 'red', { ...ARR, name: "第一列" }), c2 = arrow(gc, 'blue', { ...ARR, name: "第二列" });
    updates.push(s => { const A = M.orientAt(M.phase('orient', s)); f.set(M.FLAG.map(p => M.app(A, p))); setVec(S, c1, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, c2, 0, 0, A[0][1], A[1][1], 0.12); });
    mark('', () => S.P(0, 2.55), 'board', () => `det ${fmt(M.det2(M.orientAt(M.phase('orient', now))))}`);
  }

  // ---------- 3.6 Cramer: x₁ = (area on b and a₂) / (area on a₁ and a₂) ----------
  {
    const S = board(root, { c: SPOT.cramer, x: [-0.5, 7], y: [-0.5, 6.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const a1 = M.col(M.CA, 0), a2 = M.col(M.CA, 1);
    const gA = asm('kA', root, { title: "以 a₁ 和 a₂ 为边的平行四边形", sub: `面积 det A = ${M.CD}` });
    quad(S, gA, { pal: 'blue', opacity: 0.18, name: "以 a₁ 和 a₂ 为边", edge: 'blue', r: 0.014 }).set([[0, 0], a1, M.add(a1, a2), a2]);
    const gB = asm('kB', root, { title: "以第一条边和 a₂ 为边的平行四边形", sub: `拉伸到 2a₁(面积 ×2),沿 a₂ 滑到 b:面积 det A₁(b) = ${M.CD1}` });
    const q = quad(S, gB, { pal: 'red', opacity: 0.22, name: "以移动的边和 a₂ 为边" }), side = arrow(gB, 'red', { ...ARR, name: "第一条边" });
    const gb = asm('kb', root, { title: "b = ⟨5, 5⟩", sub: "= 2a₁ + 1a₂" });
    putAt(S, dot(gb, { pal: 'ink', r: 0.1, name: 'b' }), ...M.CB, 0.09);
    const ga = asm('kCols', root, { title: "a₂", sub: "两个平行四边形共有的那一列" });
    setVec(S, arrow(ga, 'blue', { ...ARR, name: "a₂" }), 0, 0, ...a2, 0.12);
    updates.push(s => { const v = M.cramerSide(M.phase('cramer', s)); q.set([[0, 0], v, M.add(v, a2), a2]); setVec(S, side, 0, 0, ...v, 0.13); });
    mark("<b>b</b>", () => S.P(M.CB[0] + 0.3, M.CB[1] + 0.25), 'vec');
    mark('', () => S.P(3.3, 6.9), 'board', () => { const v = M.cramerSide(M.phase('cramer', now)); return `面积 ${fmt(M.det2([[v[0], a2[0]], [v[1], a2[1]]]))} = ${fmt(M.det2([[v[0], a2[0]], [v[1], a2[1]]]) / M.CD)} × ${M.CD}`; });
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
