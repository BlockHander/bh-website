// The figure: one sheet of graph paper, or one corner of space, per page, spread along +x so the camera can fly between them.
// Color code: red is the thing the page is about (the solution, the row being changed, the first column's share, the
// combination that moves); blue is the second thing (the second line or column, the span, the homogeneous solutions).
// Ink is what stays put.
//   open    three planes in R³, sliding, and the one point on all three
//   cases   one solution, none, infinitely many (1.1)       rows   row operations turn the lines about the solution (1.2)
//   cols    x₁a₁ + x₂a₂ = b, tip to tail (1.3)               span   two vectors in R³ span a plane; b on it or off it (1.4)
//   sols    x = p + tv beside x = tv (1.5)                   indep  v₁ + v₂ − v₃ = 0, a loop that closes (1.6)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, setEq, space, setVec3, plane3, seg3, rod, arrow, V, fmt } from '../la.js';
import * as M from './model.js';

// where each page's sheet sits (its center, in world metres); pages.js aims the camera from these
export const SPOT = { open: [0, 0], cases: [30, 0], rows: [60, 0], cols: [90, 0], span: [120, 0], sols: [150, 0], indep: [180, 0] };
const eqHtml = ([a, b, c]) => {
  const t = (k, v, first) => Math.abs(k) < 1e-9 ? '' : `${k < 0 ? (first ? '−' : ' − ') : first ? '' : ' + '}${Math.abs(k) === 1 ? '' : fmt(Math.abs(k))}<i>${v}</i>`;
  const l = t(a, 'x', true) + t(b, 'y', !t(a, 'x', true));
  return `${l || '0'} = ${fmt(c)}`;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });

  // ---------- opener: three planes and the one point they share ----------
  {
    const S = space(root, { c: [SPOT.open[0], -1.4, 0], r: 4, unit: 0.72, cage: true });
    labels.push(...S.labels);
    const pals = ['red', 'blue', 'dark'];
    const planes = M.P3.map((n, i) => {
      const g = asm(`oPlane${i}`, root, { title: `Plano ${i + 1}`, sub: ["x₁ + x₂ + x₃ = 6", "x₁ − x₂ + 2x₃ = 5", "2x₁ + x₂ − x₃ = 1"][i] });
      return { P: plane3(S, g, { pal: pals[i], opacity: 0.2, name: `Plano ${i + 1}`, edge: pals[i] === 'dark' ? 'dark' : pals[i], r: 0.016 }), dirs: M.inPlane(n) };
    });
    const pg = asm('oPoint', root, { title: "La solución", sub: "el único punto que está en los tres planos" });
    const pt = dot(pg, { pal: 'ink', r: 0.12, name: "Solución" });
    const drops = [0, 1].map(() => rod(pg, { r: 0.012, pal: 'dark', tone: 'lo', name: "Coordenadas" }));
    updates.push(s => {
      const u = M.phase('open', s), b = M.openB(u), x = M.solve(M.P3, b);
      planes.forEach(({ P, dirs: [a, c] }) => P.set(x, a, c, 2.3));
      pt.position.copy(S.P(...x));
      seg3(S, drops[0], x, [x[0], x[1], 0]); seg3(S, drops[1], [x[0], x[1], 0], [0, 0, 0]);
    });
    mark('(1, 2, 3)', () => { const u = M.phase('open', now); return u > 0.5 && u < 0.58 ? S.P(...M.X3).add(V(0.55, 0.3, 0)) : null; });
  }

  // ---------- 1.1 one solution, no solution, infinitely many ----------
  M.CASES.forEach((C, k) => {
    const S = board(root, { c: [SPOT.cases[0] + (k - 1) * 4.3, SPOT.cases[1]], x: [-1, 4], y: [-1, 4], unit: 0.62, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const title = ["Una solución", "Sin solución", "Infinitas"][k];
    const g1 = asm(`c${k}L1`, root, { title: eqHtml(C.L1).replace(/<[^>]+>/g, ''), sub: "la primera ecuación" });
    const l1 = lineThrough(S, g1, { pal: 'ink', name: "Primera recta" }); setEq(l1, ...C.L1);
    const g2 = asm(`c${k}L2`, root, { title: eqHtml(C.L2).replace(/<[^>]+>/g, ''), sub: ["corta a la primera una vez", "paralela a la primera: nunca la corta", "otra vez la primera recta, escrita al doble"][k] });
    const l2 = lineThrough(S, g2, { pal: 'blue', r: k === 2 ? 0.045 : 0.03, name: "Segunda recta" }); setEq(l2, ...C.L2, k === 2 ? 0.03 : 0.04);
    if (k === 0) { const gs = asm('c0Sol', root, { title: "La solución (2, 1)", sub: "sobre ambas rectas a la vez" }); putAt(S, dot(gs, { pal: 'red', r: 0.12, name: "Solución" }), ...M.CASE_X, 0.09); }
    const rg = asm(`c${k}Ride`, root, { title: "Un punto de la primera recta", sub: "es una solución solo donde también está sobre la segunda recta" });
    const rp = dot(rg, { pal: 'dark', r: 0.08, name: "Punto sobre la primera recta" });
    updates.push(s => { const x = M.rideX(M.phase('cases', s)); putAt(S, rp, x, 3 - x, 0.07); });
    mark(title, () => S.P(1.5, 4.55), 'board');
  });

  // ---------- 1.2 row operations: the lines turn, the crossing stays ----------
  {
    const S = board(root, { c: SPOT.rows, x: [-1, 5], y: [-1, 4], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const g1 = asm('rR1', root, { title: "Renglón 1", sub: "x + 2y = 5 → x = 1" }), g2 = asm('rR2', root, { title: "Renglón 2", sub: "3x − y = 1 → −7y = −14" });
    const l1 = lineThrough(S, g1, { pal: 'blue', name: "Recta del renglón 1" }), l2 = lineThrough(S, g2, { pal: 'red', name: "Recta del renglón 2" });
    const gs = asm('rSol', root, { title: "La solución (1, 2)", sub: "toda operación con renglones la conserva" });
    putAt(S, dot(gs, { pal: 'ink', r: 0.12, name: "Solución" }), ...M.ROWX, 0.09);
    updates.push(s => { const [r1, r2] = M.rowsAt(M.phase('rows', s)); setEq(l1, ...r1); setEq(l2, ...r2); });
    const rowLabel = i => () => `R<sub>${i + 1}</sub>: ${eqHtml(M.rowsAt(M.phase('rows', now))[i].map(v => +v.toFixed(2)))}`;
    mark(rowLabel(0)(), () => S.P(-0.8, 4.55), "vec blue", rowLabel(0));
    mark(rowLabel(1)(), () => S.P(2.6, 4.55), "vec red", rowLabel(1));
    mark('(1, 2)', () => S.P(1.45, 1.55));
  }

  // ---------- 1.3 the column picture: x₁a₁ + x₂a₂ reaching b ----------
  {
    const S = board(root, { c: SPOT.cols, x: [-1, 6], y: [-1.5, 4], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gc = asm('vCols', root, { title: "Las columnas a₁ y a₂", sub: "⟨1, 3⟩ y ⟨2, −1⟩, cada una con coeficiente 1" });
    setVec(S, arrow(gc, 'dark', { r: 0.02, head: 0.13, headR: 0.06, name: "a₁", tone: 'lo' }), 0, 0, ...M.A1, 0.07);
    setVec(S, arrow(gc, 'dark', { r: 0.02, head: 0.13, headR: 0.06, name: "a₂", tone: 'lo' }), 0, 0, ...M.A2, 0.07);
    const g1 = asm('vX1', root, { title: "x₁a₁", sub: "la primera columna, escalada por x₁" }), g2 = asm('vX2', root, { title: "x₂a₂", sub: "la segunda columna, escalada por x₂, desde la punta de x₁a₁" });
    const a1 = arrow(g1, 'red', { name: "x₁a₁" }), a2 = arrow(g2, 'blue', { name: "x₂a₂" });
    const gb = asm('vB', root, { title: "b = ⟨5, 1⟩", sub: "el lado derecho: se alcanza con x₁ = 1, x₂ = 2" });
    putAt(S, dot(gb, { pal: 'ink', r: 0.11, name: 'b' }), ...M.BV, 0.08);
    updates.push(s => {
      const [w1, w2] = M.wts(M.phase('cols', s)), t = M.scale(w1, M.A1);
      setVec(S, a1, 0, 0, ...t, 0.11); setVec(S, a2, ...t, ...M.scale(w2, M.A2), 0.12);
    });
    mark("<b>a</b><sub>1</sub>", () => S.P(0.15, 2.2), "vec grey"); mark("<b>a</b><sub>2</sub>", () => S.P(1.5, -1.05), "vec grey");
    mark("<b>b</b>", () => S.P(M.BV[0] + 0.35, M.BV[1] + 0.2), 'vec');
    mark('', () => S.P(3.5, 3.6), "vec red", () => { const [w1, w2] = M.wts(M.phase('cols', now)); return `${fmt(w1)}<b>a</b><sub>1</sub> + ${fmt(w2)}<b>a</b><sub>2</sub>`; });
  }

  // ---------- 1.4 span: a plane in R³, one b on it and one off it ----------
  {
    const S = space(root, { c: [SPOT.span[0], -1.2, 0], r: 3.5, unit: 0.8 });
    labels.push(...S.labels);
    const gp = asm('sPlane', root, { title: "Span{a₁, a₂}", sub: "toda combinación s·a₁ + t·a₂: el plano x₃ = x₁ + x₂" });
    plane3(S, gp, { pal: 'blue', opacity: 0.18, name: "La amplitud", edge: 'blue', r: 0.014 }).set([0, 0, 0], M.unit(M.S1), M.unit(M.cross(M.cross(M.S1, M.S2), M.S1)), 2.6, 2.2);
    const ga = asm('sVecs', root, { title: "a₁ = ⟨1, 0, 1⟩, a₂ = ⟨0, 1, 1⟩", sub: "las dos columnas" });
    setVec3(S, arrow(ga, 'blue', { name: "a₁" }), [0, 0, 0], M.S1); setVec3(S, arrow(ga, 'blue', { name: "a₂" }), [0, 0, 0], M.S2);
    const gc = asm('sComb', root, { title: "Una combinación s·a₁ + t·a₂", sub: "vayan s y t donde vayan, se queda en el plano" });
    const ca = arrow(gc, 'red', { name: "s·a₁ + t·a₂" });
    const gi = asm('sIn', root, { title: "b = ⟨1, 1, 2⟩", sub: "= a₁ + a₂: está en el conjunto generado, así que Ax = b tiene solución" });
    dot(gi, { pal: 'red', r: 0.11, name: "b en el conjunto generado" }).position.copy(S.P(...M.BIN));
    const go = asm('sOut', root, { title: "b = ⟨1, 1, 0⟩", sub: "fuera del plano por 2: Ax = b no tiene solución" });
    dot(go, { pal: 'ink', r: 0.11, name: "b fuera del conjunto generado" }).position.copy(S.P(...M.BOUT));
    seg3(S, rod(go, { r: 0.014, pal: 'dark', tone: 'mid', name: "Distancia al plano" }), M.BOUT, [M.BOUT[0], M.BOUT[1], M.BOUT[0] + M.BOUT[1]]);
    updates.push(s => { const [a, b] = M.comb(M.phase('span', s)); setVec3(S, ca, [0, 0, 0], M.add(M.scale(a, M.S1), M.scale(b, M.S2))); });
    mark('in', () => S.P(...M.BIN).add(V(0.35, 0.25, 0))); mark('off', () => S.P(...M.BOUT).add(V(0.4, -0.15, 0)));
  }

  // ---------- 1.5 solution sets: a line through p, parallel to the line through 0 ----------
  {
    const S = board(root, { c: SPOT.sols, x: [-4, 5], y: [-1.5, 3.5], unit: 0.85, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gh = asm('xHom', root, { title: "Ax = 0", sub: "x₁ + 2x₂ = 0: los múltiplos t⟨−2, 1⟩" }), gs = asm('xSol', root, { title: "Ax = b", sub: "x₁ + 2x₂ = 4: p + t⟨−2, 1⟩" });
    lineThrough(S, gh, { pal: 'blue', name: "Soluciones de Ax = 0" }).set([0, 0], M.NULLV);
    lineThrough(S, gs, { pal: 'red', name: "Soluciones de Ax = b" }).set(M.PART, M.NULLV);
    const gp = asm('xP', root, { title: "p = ⟨2, 1⟩", sub: "una solución particular: 2 + 2(1) = 4" });
    setVec(S, arrow(gp, 'ink', { name: 'p' }), 0, 0, ...M.PART, 0.1);
    const gt = asm('xT', root, { title: "t·v", sub: "una solución homogénea, sumada a p" });
    const h = arrow(gt, 'blue', { name: "t·v" }), hp = arrow(gt, 'blue', { name: "t·v (trasladado a p)", r: 0.025 });
    const hd = dot(gt, { pal: 'blue', r: 0.06, name: "Una solución de Ax = 0" }), sd = dot(gs, { pal: 'red', r: 0.07, name: "Una solución de Ax = b" });
    updates.push(s => {
      const t = M.tSol(M.phase('sols', s)), a = M.homAt(t), b = M.solAt(t);
      setVec(S, h, 0, 0, ...a, 0.11); setVec(S, hp, ...M.PART, ...a, 0.11); putAt(S, hd, ...a, 0.1); putAt(S, sd, ...b, 0.1);
    });
    mark("<b>p</b>", () => S.P(1.2, 0.9), 'vec');
    mark("<i>A</i><b>x</b> = <b>0</b>", () => S.P(-3.7, 2.25), "vec blue"); mark("<i>A</i><b>x</b> = <b>b</b>", () => S.P(-1.6, 3.2), "vec red");
  }

  // ---------- 1.6 dependence: v₁ + v₂ − v₃ = 0 drawn as a loop ----------
  {
    const S = board(root, { c: SPOT.indep, x: [-1, 4], y: [-1, 4], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gv = asm('iVecs', root, { title: "v₁, v₂, v₃", sub: "⟨2, 1⟩, ⟨1, 2⟩, ⟨3, 3⟩: tres vectores en R², por tanto dependientes" });
    for (const v of [M.V1, M.V2, M.V3]) setVec(S, arrow(gv, 'dark', { r: 0.02, head: 0.13, headR: 0.06, tone: 'lo', name: 'v' }), 0, 0, ...v, 0.07);
    const g1 = asm('iL1', root, { title: "1·v₁", sub: "el primer tramo" }), g2 = asm('iL2', root, { title: "1·v₂", sub: "desde la punta de v₁" }), g3 = asm('iL3', root, { title: "−1·v₃", sub: "y de regreso: los coeficientes 1, 1, −1 dan 0" });
    const a1 = arrow(g1, 'red', { name: "v₁" }), a2 = arrow(g2, 'blue', { name: "v₂" }), a3 = arrow(g3, 'ink', { name: "−v₃" });
    updates.push(s => {
      const [k1, k2, k3] = M.legs(M.phase('indep', s));
      setVec(S, a1, 0, 0, ...M.scale(k1, M.V1), 0.11); setVec(S, a2, ...M.V1, ...M.scale(k2, M.V2), 0.12); setVec(S, a3, ...M.V3, ...M.scale(-k3, M.V3), 0.13);
      a2.visible &&= k1 > 0.99; a3.visible &&= k2 > 0.99;
    });
    mark("<b>v</b><sub>1</sub>", () => S.P(1.1, 0.25), "vec red"); mark("<b>v</b><sub>2</sub>", () => S.P(2.85, 1.95), "vec blue"); mark("<b>v</b><sub>3</sub>", () => S.P(3.2, 3.25), 'vec');
  }

  return {
    labels,
    update(s) { now = s; for (const u of updates) u(s); },
  };
}
