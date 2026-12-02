// The figure: graph paper per page, spread along +x. On each, the paper itself is carried by a matrix: its grid, a flag
// (so a reflection reads backward and a turn tips it over) and the images of e₁ and e₂, the matrix's columns.
// Color code: red is the thing carried (the flag, the first column, Au); blue the second (the second column, Av, the
// line every output lands on). Ink is what stays put; grey ghosts show where things started.
//   open   one plane through a shear, a stretch and a turn          lin    A(u + v) = Au + Av (2.1)
//   std    four standard matrices (2.2)                            prod   AB and BA, side by side (2.3)
//   inv    A, then A⁻¹ home (2.4)                                  imt    a singular matrix flattens the plane (2.5)
//   lu     U, then L: A = LU (2.6)                                 homog  a turn about a point, by 3 × 3 matrices (2.7)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, quad, mgrid, cloud, arrow, V } from '../la.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], lin: [30, 0], std: [60, 0], prod: [90, 0], inv: [120, 0], imt: [150, 0], lu: [180, 0], homog: [210, 0] };
const ARR = { r: 0.03, head: 0.15, headR: 0.075 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  // the carried paper on board S: grid, flag and the two columns, all set from one matrix
  function paper(S, key, { title, sub, span = [-2, 2], step = 0.5, flagOn = true, ghost = true, k = 1 }) {
    const flag = M.FLAG.map(p => M.scale(k, p));
    const g = asm(key, root, { title, sub });
    const gr = mgrid(S, g, span, span, step, COLOR.lo);
    if (ghost) quad(S, g, { pal: 'dark', opacity: 0.08, name: "Donde empezó la bandera", edge: 'dark', r: 0.012, n: 6 }).set(flag);
    const fl = flagOn ? quad(S, g, { pal: 'red', opacity: 0.3, name: "La bandera, transformada", n: 6 }) : null;
    const c = asm(`${key}Cols`, root, { title: "Las columnas", sub: "dónde caen e₁ = ⟨1, 0⟩ y e₂ = ⟨0, 1⟩" });
    const c1 = arrow(c, 'red', { ...ARR, name: "Imagen de e₁" }), c2 = arrow(c, 'blue', { ...ARR, name: "Imagen de e₂" });
    return A => { gr.set(A); fl?.set(M.carry(A, flag)); setVec(S, c1, 0, 0, A[0][0], A[1][0], 0.12); setVec(S, c2, 0, 0, A[0][1], A[1][1], 0.12); };
  }

  // ---------- opener: the plane through a shear, a stretch and a turn ----------
  {
    const S = board(root, { c: SPOT.open, x: [-3, 4], y: [-2, 3.5], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const set = paper(S, 'oPaper', { title: "El plano, transformado por una matriz", sub: "las rectas de la cuadrícula siguen siendo rectas, paralelas e igualmente espaciadas", span: [-2, 2] });
    updates.push(s => set(M.chain(M.phase('open', s), M.OPEN)));
  }

  // ---------- 2.1 linearity: the image of u + v is Au + Av ----------
  {
    const S = board(root, { c: SPOT.lin, x: [-1.5, 4.5], y: [-1.5, 3], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('lGrid', root, { title: "El papel", sub: "transformado por A = [[2, −1], [1, 1]]" });
    const gr = mgrid(S, g, [-1, 3], [-1, 2], 0.5, COLOR.lo);
    const gh = asm('lGhost', root, { title: "u, v y u + v", sub: "⟨1, 1⟩, ⟨1, −1⟩ y ⟨2, 0⟩, antes de que actúe A" });
    for (const v of [M.LU_, M.LV, M.LW]) setVec(S, arrow(gh, 'dark', { r: 0.018, head: 0.12, headR: 0.055, tone: 'lo', name: "Antes" }), 0, 0, ...v, 0.07);
    const gu = asm('lU', root, { title: "Au", sub: `A⟨1, 1⟩ = ⟨${M.AU}⟩` }), gv = asm('lV', root, { title: "Av", sub: `A⟨1, −1⟩ = ⟨${M.AV}⟩` });
    const gw = asm('lW', root, { title: 'A(u + v)', sub: `= Au + Av = ⟨${M.AW}⟩: el paralelogramo se transforma completo` });
    const au = arrow(gu, 'red', { name: "Au" }), av = arrow(gv, 'blue', { name: "Av" }), aw = arrow(gw, 'ink', { name: 'A(u + v)' });
    const pg = quad(S, gw, { pal: 'red', opacity: 0.12, name: "El paralelogramo de Au y Av", edge: 'dark', r: 0.012 });
    updates.push(s => {
      const A = M.lerpM(M.I2, M.AL, M.hold(M.phase('lin', s))), u = M.app(A, M.LU_), v = M.app(A, M.LV), w = M.app(A, M.LW);
      gr.set(A); setVec(S, au, 0, 0, ...u, 0.11); setVec(S, av, 0, 0, ...v, 0.11); setVec(S, aw, 0, 0, ...w, 0.12); pg.set([[0, 0], u, w, v]);
    });
    const tip = (v, dx, dy) => () => { const A = M.lerpM(M.I2, M.AL, M.hold(M.phase('lin', now))), p = M.app(A, v); return S.P(p[0] + dx, p[1] + dy); };
    mark("<i>A</i><b>u</b>", tip(M.LU_, -0.35, 0.2), "vec red"); mark("<i>A</i><b>v</b>", tip(M.LV, 0.15, -0.35), "vec blue"); mark("<i>A</i>(<b>u</b> + <b>v</b>)", tip(M.LW, 0.3, 0.3), 'vec');
  }

  // ---------- 2.2 four standard matrices ----------
  M.GALLERY.forEach(({ key, name, A }, k) => {
    const c = [SPOT.std[0] + (k % 2 ? 2.35 : -2.35), SPOT.std[1] + (k < 2 ? 2.25 : -2.25)];
    const S = board(root, { c, x: [-1.6, 1.6], y: [-1.6, 1.6], unit: 0.62, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels.filter(L => L.cls === 'axis'));
    const set = paper(S, `g${key}`, { title: name, sub: `columnas ⟨${A.map(r => +r[0].toFixed(2)).join(', ')}⟩ y ⟨${A.map(r => +r[1].toFixed(2)).join(', ')}⟩`, span: [-1.5, 1.5], step: 0.5 });
    updates.push(s => set(M.lerpM(M.I2, A, M.hold(M.phase('std', s)))));
    mark(name, () => S.P(0, 1.95), 'board');
  });

  // ---------- 2.3 AB and BA ----------
  [['AB', M.PB, M.PA, -2.6], ['BA', M.PA, M.PB, 2.6]].forEach(([nm, first, second, dx]) => {
    const S = board(root, { c: [SPOT.prod[0] + dx, SPOT.prod[1]], x: [-2.2, 2.2], y: [-1.6, 2.2], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const P = M.mul(second, first);
    const set = paper(S, `p${nm}`, { title: nm, sub: `${nm[1]} first, then ${nm[0]}: [[${P[0].join(', ')}], [${P[1].join(', ')}]]`.replace(/-/g, '−'), span: [-1.5, 1.5] });
    updates.push(s => set(M.prodAt(M.phase('prod', s), first, second)));
    mark(`<i>${nm[0]}</i><i>${nm[1]}</i>: primero <i>${nm[1]}</i>`, () => S.P(0, 2.55), 'board');
  });

  // ---------- 2.4 A, then A⁻¹ ----------
  {
    const S = board(root, { c: SPOT.inv, x: [-1.5, 4], y: [-1.5, 3], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const set = paper(S, 'nPaper', { title: "A = [[2, 1], [1, 1]], y luego A⁻¹", sub: "A⁻¹ = [[1, −1], [−1, 2]] la deshace", span: [-1, 2] });
    const gx = asm('nSolve', root, { title: "x = A⁻¹b", sub: `la x con Ax = ⟨${M.IB}⟩ es A⁻¹⟨${M.IB}⟩ = ⟨${M.IX}⟩` });
    putAt(S, dot(gx, { pal: 'dark', r: 0.09, name: 'x' }), ...M.IX, 0.08); putAt(S, dot(gx, { pal: 'blue', r: 0.1, name: 'b' }), ...M.IB, 0.08);
    const mv = dot(gx, { pal: 'red', r: 0.07, name: "Adónde se lleva x" });
    updates.push(s => { const A = M.invAt(M.phase('inv', s)); set(A); putAt(S, mv, ...M.app(A, M.IX), 0.1); });
    mark("<b>x</b>", () => S.P(M.IX[0] - 0.3, M.IX[1] + 0.3), 'vec'); mark("<b>b</b>", () => S.P(M.IB[0] + 0.3, M.IB[1] + 0.25), "vec blue");
    mark('', () => S.P(2.6, 3.4), 'board', () => M.phase('inv', now) < 0.37 ? "aplicando <i>A</i>" : M.phase('inv', now) < 0.72 ? "aplicando <i>A</i><sup>−1</sup>" : "de regreso: <i>A</i><sup>−1</sup><i>A</i> = <i>I</i>");
  }

  // ---------- 2.5 a singular matrix: the plane onto a line ----------
  {
    const S = board(root, { c: SPOT.imt, x: [-3.5, 3.5], y: [-2.2, 2.2], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('sDots', root, { title: "Puntos del plano", sub: "transformados por S = [[1, 2], [½, 1]], det 0" });
    const pts = cloud(g, M.DOTS.length, { r: 0.065, pal: 'ink', name: "Un punto del plano" });
    const gn = asm('sNull', root, { title: "El espacio nulo", sub: "los múltiplos de ⟨−2, 1⟩: todos enviados a 0" });
    lineThrough(S, gn, { pal: 'red', r: 0.018, tone: 'mid', name: "Recta de ⟨−2, 1⟩" }).set([0, 0], M.SG_NULL);
    const nd = cloud(gn, M.NULL_DOTS.length, { r: 0.09, pal: 'red', name: "Un punto enviado a 0" });
    const gc = asm('sCol', root, { title: "El espacio columna", sub: "toda salida Sx es un múltiplo de ⟨2, 1⟩" });
    lineThrough(S, gc, { pal: 'blue', r: 0.022, tone: 'mid', name: "Recta de ⟨2, 1⟩" }).set([0, 0], M.SG_COL);
    updates.push(s => {
      const A = M.imtAt(M.phase('imt', s));
      pts.set(M.DOTS.map(p => S.P(...M.app(A, p), 0.07))); nd.set(M.NULL_DOTS.map(p => S.P(...M.app(A, p), 0.09)));
    });
    mark('null', () => S.P(-3.1, 1.85), "vec red"); mark('column', () => S.P(2.9, 1.75), "vec blue");
  }

  // ---------- 2.6 LU: U, then L ----------
  {
    const S = board(root, { c: SPOT.lu, x: [-1.5, 4], y: [-1, 5.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const set = paper(S, 'uPaper', { title: "A = LU", sub: "primero U = [[2, 1], [0, 3]], luego L = [[1, 0], [2, 1]]", span: [-1, 1.5], k: 0.6 });
    updates.push(s => set(M.luAt(M.phase('lu', s))));
    mark('', () => S.P(2.5, 5.9), 'board', () => { const u = M.phase('lu', now); return u < 0.04 || u > 0.8 ? "<i>I</i>" : u < 0.32 ? "aplicando <i>U</i>" : u < 0.6 ? "luego <i>L</i>" : "<i>LU</i> = <i>A</i>"; });
  }

  // ---------- 2.7 a turn about a point, in homogeneous coordinates ----------
  {
    const S = board(root, { c: SPOT.homog, x: [-1, 4.5], y: [-1, 4], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g = asm('hFlag', root, { title: "La bandera", sub: "girado 90° alrededor de (2, 1), no alrededor del origen" });
    const base = M.FLAG.map(([x, y]) => [x + M.HC[0], y + M.HC[1]]);
    quad(S, g, { pal: 'dark', opacity: 0.08, name: "Donde empezó la bandera", edge: 'dark', r: 0.012, n: 6 }).set(base);
    const fl = quad(S, g, { pal: 'red', opacity: 0.3, name: "La bandera, girada", n: 6 });
    const gp = asm('hPivot', root, { title: "El pivote (2, 1)", sub: "trasladarlo a 0, girar y trasladar de regreso" });
    putAt(S, dot(gp, { pal: 'ink', r: 0.1, name: "Pivote" }), ...M.HC, 0.09);
    const go = asm('hOrigin', root, { title: "El origen", sub: "una matriz de 2 × 2 solo puede girar alrededor de este punto" });
    putAt(S, dot(go, { pal: 'blue', r: 0.08, name: "Origen" }), 0, 0, 0.08);
    updates.push(s => fl.set(base.map(p => M.happ(M.about(M.homogDeg(M.phase('homog', s))), p))));
    mark('(2, 1)', () => S.P(M.HC[0] + 0.35, M.HC[1] - 0.3));
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
