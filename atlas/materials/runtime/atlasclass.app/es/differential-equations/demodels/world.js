// The figure: graph paper in a row along +x, a tank of brine beside the second sheet, and phase lines (the y-axis drawn
// as a line of arrows) beside the solutions they predict.
// Colour code: red is the quantity being followed (the moving solution, the salt); blue marks equilibria and limits
// (where the rate is zero); grey is the field, the other solutions and the arrows of the phase line.
import * as THREE from 'three';
import { curve, liveCurve, dot, hole, putAt, rod, setRod, setLineThrough } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { board, centers, range, gridPts, slopeField, dashes, V } from '../de.js';
import * as M from './model.js';

const S = {
  cover: { at: [-4, -3.4, 0], x: [0, 10], y: [-1, 8], sx: 0.8, sy: 0.82, grid: [1, 1], ticks: [2, 2], names: ['t', 'y'] },
  tank: { at: [17, -3.2, 0], x: [0, 100], y: [0, 25], sx: 0.07, sy: 0.26, grid: [10, 5], ticks: [20, 5], names: ["<i>t</i> (min)", "<i>Q</i> (kg)"] },
  phase: { at: [33, -0.2, 0], x: [-1, 7.5], y: [-1.2, 1.2], sx: 0.95, sy: 2.6, grid: [0.5, 0.2], ticks: [1, 0.4], names: ['y', "<i>f</i>(<i>y</i>)"] },
  harvest: { at: [46, -3.2, 0], x: [0, 160], y: [0, 1000], sx: 0.05, sy: 0.0065, grid: [10, 100], ticks: [40, 200], names: ["<i>H</i>", "<i>P</i>"] },
  drag: { at: [58, -3.4, 0], x: [0, 30], y: [0, 70], sx: 0.27, sy: 0.1, grid: [2, 10], ticks: [6, 10], names: ["<i>t</i> (s)", "<i>v</i> (m/s)"] },
};
export const CENTER = centers(S);
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

// a cone along +y, turned to point along d (a phase-line arrow)
const coneGeo = new THREE.ConeGeometry(0.11, 0.3, 18);
const cone = (parent, pal = 'dark', name = "Dirección") => { const m = part(parent, coneGeo, { pal, tone: 'mid', name }); m.userData.home = null; return m; };
const point = (m, at, d) => { m.position.copy(at); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const live = (html, at, text, cls = 'mark') => labels.push({ cls, html, at, text });
  // an equilibrium: a filled dot if stable, an open one if not
  const eqDot = (parent, stable, name) => stable ? dot(parent, { pal: 'blue', r: 0.12, name }) : hole(parent, { pal: 'blue', r: 0.12, name });

  // ---------- opener: solutions, with the phase line that predicts them ----------
  const bc = B.cover;
  const cF = asm('coverField', root, { title: "El campo de pendientes", sub: "y′ = −0.05y(y − 2)(y − 6): igual en cada columna" });
  slopeField(bc, cF, (t, y) => M.f(y), gridPts(range(0.5, 9.5, 1), range(-0.5, 7.5, 0.5)), { len: 0.4 });
  const cE = asm('coverEq', root, { title: "Soluciones de equilibrio", sub: "y = 0, 2, 6: donde f(y) = 0" });
  M.EQ.forEach((y, i) => dashes(bc, cE, [0, y], [10, y], { n: 24, pal: 'blue', tone: 'mid', r: 0.018 }));
  const cS = asm('coverSols', root, { title: "Soluciones", sub: "cada una se dirige a un equilibrio estable" });
  const cCurves = M.Y0S.map((y0, i) => ({ i, c: liveCurve(bc, cS, { r: 0.04, name: `Desde y = ${fmt(y0)}` }), d: dot(cS, { pal: 'red', r: 0.09 }) }));
  const cL = asm('coverLine', root, { title: "La recta de fase", sub: "flechas: hacia dónde se mueve y" });
  const PX = bc.P(0, 0).x - 1.3, py = y => bc.P(0, y).y;
  setRod(rod(cL, { pal: 'dark', r: 0.025, name: "Recta de fase" }), V(PX, py(-1), 0.05), V(PX, py(8), 0.05));
  M.EQ.forEach((y, i) => { const d = eqDot(cL, M.STABLE[i], `y = ${y}`); d.position.set(PX, py(y), 0.08); });
  for (const y of [-0.6, 1, 4, 7.2]) point(cone(cL), V(PX, py(y), 0.08), V(0, M.f(y), 0));
  M.EQ.forEach(y => mark(`${y}`, () => V(PX - 0.35, py(y), 0)));

  // ---------- 2.1 · the tank ----------
  const bt = B.tank, TX = bt.P(0, 0).x - 3.2, TY = bt.P(0, 12).y;
  const tk = asm('tank', root, { title: "El tanque", sub: `${M.VOL} L de agua, bien agitada` });
  part(tk, box(2.6, 3.6, 1.8, 0.06), { tone: 'mid', pal: 'board', name: "Tanque", mat: shadeMat('board', { opacity: 0.35 }), pos: [TX, TY, 0] });
  part(tk, box(2.5, 3.0, 1.7, 0.04), { tone: 'lo', pal: 'blue', name: "Agua", mat: shadeMat('blue', { opacity: 0.18 }), pos: [TX, TY - 0.25, 0] });
  const io = asm('flows', root, { title: "Entrada y salida", sub: `${M.FLOW} L/min en cada sentido: el volumen se mantiene en ${M.VOL} L` });
  const inA = arrow(io, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: `Entra: ${M.CIN} kg/L` }), outA = arrow(io, 'dark', { r: 0.05, head: 0.26, headR: 0.13, name: "Sale: Q/100 kg/L" });
  setArrow(inA, V(TX - 2.4, TY + 1.5, 0), V(1.5, 0, 0)); setArrow(outA, V(TX + 1.35, TY - 1.5, 0), V(1.5, 0, 0));
  mark(`${M.CIN} kg/L de entrada`, () => V(TX - 2.4, TY + 1.85, 0));
  mark("<i>Q</i>/100 kg/L de salida", () => V(TX + 1.3, TY - 1.95, 0));
  const salt = asm('salt', root, { title: "La sal", sub: "Q kg disueltos" });
  let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const grainGeo = new THREE.IcosahedronGeometry(0.06, 1), NG = 60;
  const grains = Array.from({ length: NG }, () => { const m = part(salt, grainGeo, { pal: 'red', tone: 'mid', name: "Sal", pos: [TX + (rand() - 0.5) * 2.2, TY - 0.25 + (rand() - 0.5) * 2.7, (rand() - 0.5) * 1.4] }); m.userData.home = null; return m; });
  const tQ = asm('amount', root, { title: 'Q(t)', sub: "20(1 − e^(−t/20)) kg" });
  curve(bt, tQ, M.tank, 0, M.TANK_T, { name: 'Q(t)' });
  const tN = asm('now', root, { title: "La razón de cambio ahora", sub: "Q′ = 1 − Q/20" });
  const tRod = rod(tN), tDot = dot(tN, { pal: 'red' });
  const tL = asm('tankLimit', root, { title: "El límite", sub: `${M.QMAX} kg, donde lo que entra = lo que sale` });
  dashes(bt, tL, [0, M.QMAX], [M.TANK_T, M.QMAX], { n: 24, pal: 'blue', tone: 'mid' });
  mark(`${M.QMAX} kg`, () => bt.P(M.TANK_T, M.QMAX).add(V(0.6, 0, 0)));

  // ---------- 2.2 and 2.3 · f(y) and the phase line on its axis ----------
  const bp = B.phase;
  const pC = asm('fGraph', root, { title: 'f(y)', sub: "la tasa, como función de y" });
  curve(bp, pC, M.f, -1, 7.5, { name: 'f(y)' });
  const pL = asm('phaseLine', root, { title: "La recta de fase", sub: "a la derecha donde f > 0, a la izquierda donde f < 0" });
  for (const y of [-0.6, 1, 4, 7]) point(cone(pL), bp.P(y, 0, 0.1), V(Math.sign(M.f(y)), 0, 0));
  const pE = asm('phaseEq', root, { title: "Equilibrios", sub: "rellenos: estables; abiertos: inestables" });
  M.EQ.forEach((y, i) => putAt(bp, eqDot(pE, M.STABLE[i], `y = ${y}`), y, 0, 0.1));
  const pM = asm('phaseNow', root, { title: "Una solución", sub: "y(t) desde 2.05, leída sobre la recta" });
  const pDot = dot(pM, { pal: 'red', r: 0.12 }), pDot2 = dot(pM, { pal: 'red', r: 0.09 }), pDrop = rod(pM, { pal: 'red', r: 0.016 });
  const pT = asm('tangents', root, { title: "Pendientes en los equilibrios", sub: "f′(y*) < 0: estable; f′(y*) > 0: inestable" });
  const tans = M.EQ.map(y => { const m = rod(pT, { pal: 'blue', r: 0.03 }); setLineThrough(bp, m, y, 0, M.df(y), y - 0.5, y + 0.5, 0.07); return m; });
  M.EQ.forEach((y, i) => live('', () => bp.P(y, 0).add(V(0.15, i === 1 ? -0.55 : 0.55, 0)), () => tanOn ? `<i>f</i>′ = ${fmt(M.df(y))}` : ''));
  let tanOn = false;

  // ---------- 2.4 · harvesting: the bifurcation diagram ----------
  const bh = B.harvest;
  const up = H => M.harvestEq(H)[1], lo = H => M.harvestEq(H)[0];
  const hU = asm('upper', root, { title: "Equilibrio estable", sub: "la población en la que se estabiliza la pesquería" });
  curve(bh, hU, up, 0, M.HMAX, { name: "Rama superior", n: 400 });
  const hL = asm('lower', root, { title: "Equilibrio inestable", sub: "por debajo de él la población colapsa" });
  const lowPts = range(0, M.HMAX, M.HMAX / 30);
  lowPts.slice(0, -1).forEach((H, i) => { if (i % 2 === 0) curve(bh, hL, lo, H, lowPts[i + 1], { pal: 'dark', r: 0.03, n: 12, name: "Rama inferior" }); });
  const hB = asm('fold', root, { title: "La bifurcación", sub: `H = rK/4 = ${M.HMAX}: los dos equilibrios se juntan` });
  putAt(bh, dot(hB, { pal: 'blue', r: 0.12 }), M.HMAX, M.K_H / 2, 0.08);
  const hN = asm('harvestNow', root, { title: "Esta cosecha", sub: "la recta de fase en H" });
  const hRod = rod(hN, { pal: 'red', r: 0.022 }), hDots = [dot(hN, { pal: 'red', r: 0.1 }), hole(hN, { pal: 'red', r: 0.1 })];
  const hCones = [cone(hN, 'red'), cone(hN, 'red'), cone(hN, 'red')];
  live('', () => bh.P(harvNow, 1000).add(V(0, 0.35, 0)), () => `<i>H</i> = ${Math.round(harvNow)}`);
  let harvNow = 0;

  // ---------- 2.5 · quadratic drag ----------
  const bd = B.drag;
  const dC = asm('dragCurve', root, { title: 'v(t)', sub: `${M.VT} tanh(${+(M.G / M.VT).toFixed(3)}t)` });
  curve(bd, dC, M.drag, 0, M.DRAG_T, { name: 'v(t)' });
  const dFree = asm('freeFall', root, { title: "Sin aire", sub: "v = 9.8t: lo que impide la resistencia" });
  dashes(bd, dFree, [0, 0], [70 / M.G, 70], { n: 14, pal: 'dark', tone: 'mid' });
  const dT = asm('dragTerminal', root, { title: "Rapidez terminal", sub: `√(mg/c) = ${M.VT} m/s` });
  dashes(bd, dT, [0, M.VT], [M.DRAG_T, M.VT], { n: 26, pal: 'blue', tone: 'mid' });
  putAt(bd, dot(dT, { pal: 'blue', r: 0.1, name: '90%' }), M.T90, 0.9 * M.VT, 0.08);
  mark(`${M.VT} m/s`, () => bd.P(M.DRAG_T, M.VT).add(V(0.7, 0, 0)));
  const dN = asm('dragNow', root, { title: "La razón de cambio ahora", sub: "v′ = 9.8 − v²/320" });
  const dRod = rod(dN), dDot = dot(dN, { pal: 'red' });

  return {
    labels,
    update(s, look) {
      // opener
      const tc = M.grow(M.clk(s, 'cover'), M.T_END);
      for (const { i, c, d } of cCurves) { c.visible = tc > 0.05; if (c.visible) c.set(t => M.sol(i, t), 0, tc); putAt(bc, d, tc, M.sol(i, tc), 0.08); }
      // tank
      const tt = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(tt);
      putAt(bt, tDot, tt, Q, 0.08); setLineThrough(bt, tRod, tt, Q, M.tankRate(Q), tt - 15, tt + 15);
      const n = Math.round(NG * Q / 25); grains.forEach((g, i) => { g.visible = i < n; });
      // phase line: the solution from 2.05, its point on the line and on the graph of f
      const tp = M.grow(M.clk(s, 'phase'), M.T_END), yp = M.sol(M.PHASE_I, tp);
      putAt(bp, pDot, yp, 0, 0.14); putAt(bp, pDot2, yp, M.f(yp), 0.1); setRod(pDrop, bp.P(yp, 0, 0.06), bp.P(yp, M.f(yp), 0.06));
      tanOn = (look.tan || 0) > 0.5; pT.visible = tanOn;
      // harvesting
      harvNow = M.harvestH(M.clk(s, 'harvest'));
      setRod(hRod, bh.P(harvNow, 0, 0.06), bh.P(harvNow, 1000, 0.06));
      const eq = M.harvestEq(harvNow);
      hDots[0].visible = hDots[1].visible = eq.length > 0;
      if (eq.length) { putAt(bh, hDots[0], harvNow, eq[1], 0.1); putAt(bh, hDots[1], harvNow, eq[0], 0.1); }
      const mids = eq.length ? [eq[0] / 2, (eq[0] + eq[1]) / 2, (eq[1] + 1000) / 2] : [200, 500, 800];
      hCones.forEach((m, i) => { const P = mids[i]; point(m, bh.P(harvNow, P, 0.12), V(0, Math.sign(M.harvestRate(P, harvNow)) || 1, 0)); m.visible = !eq.length || Math.abs(eq[1] - eq[0]) > 60 || i !== 1; });
      // drag
      const td = M.grow(M.clk(s, 'drag'), M.DRAG_T), vd = M.drag(td);
      putAt(bd, dDot, td, vd, 0.08); setLineThrough(bd, dRod, td, vd, M.dragRate(vd), td - 3, td + 3);
    },
  };
}
