// The figure: phase planes in a row along +x. Each shows the direction field of x′ = Ax (short gray arrows), a family of
// trajectories, the eigenvector lines and one solution running (red, with its trail). The last sheet is the
// trace–determinant plane, with the portrait of the matrix at its moving point drawn live beside it.
// Colour code: red is the solution that moves; blue is the eigenvector lines (the straight-line solutions) and the
// parabola T² = 4D; gray is the field and the other trajectories.
import * as THREE from 'three';
import { curve, dot, putAt, rod, setRod } from '../kit.js';
import { board, centers, range, gridPts, dirField, dashes, livePath, path, clipRun, orbit, linF, eig2, V } from '../de.js';
import * as M from './model.js';

const S = {
  spiral: { at: [0, 0, 0], x: [-3, 3], y: [-3, 3], sx: 1.15, sy: 1.15, grid: [0.5, 0.5], ticks: [1, 1], names: ['x₁', 'x₂'] },
  convP: { at: [14.5, 0, 0], x: [-1.2, 1.2], y: [-2.5, 2.5], sx: 2.6, sy: 1.25, grid: [0.2, 0.5], ticks: [0.5, 1], names: ['y', "<i>y</i>′"] },
  convT: { at: [19.5, 0, 0], x: [0, 12], y: [-1.2, 1.2], sx: 0.55, sy: 2.6, grid: [1, 0.2], ticks: [2, 0.5], names: ['t', 'y'] },
  saddle: { at: [36, 0, 0], x: [-4, 4], y: [-4, 4], sx: 0.85, sy: 0.85, grid: [0.5, 0.5], ticks: [1, 1], names: ['x₁', 'x₂'] },
  node: { at: [48, 0, 0], x: [-3, 3], y: [-3, 3], sx: 1.15, sy: 1.15, grid: [0.5, 0.5], ticks: [1, 1], names: ['x₁', 'x₂'] },
  trdet: { at: [61, -0.9, 0], x: [-4, 4], y: [-2, 5], sx: 0.85, sy: 0.85, grid: [0.5, 0.5], ticks: [1, 1], names: ["<i>T</i>", "<i>D</i>"] },
  live: { at: [70.5, 0, 0], x: [-3, 3], y: [-3, 3], sx: 1.0, sy: 1.0, grid: [0.5, 0.5], ticks: [1, 1], names: ['x₁', 'x₂'] },
};
export const CENTER = centers(S);
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const live = (html, at, text, cls = 'mark') => labels.push({ cls, html, at, text });
  // a phase portrait on board Bd: field, trajectories from the given starts, and eigenvector lines
  function portrait(Bd, A, starts, key, { title, sub, step = 0.6, eig = [], T = 8 }) {
    const lim = Bd.x1;
    const fG = asm(key + "Campo", root, { title: "Campo de direcciones", sub: `x′ = Ax, A = [[${A[0].map(fmt)}], [${A[1].map(fmt)}]]` });
    dirField(Bd, fG, linF(A), gridPts(range(-lim + step / 2, lim - step / 2, step), range(Bd.y0 + step / 2, Bd.y1 - step / 2, step)), { len: 0.34 });
    const tG = asm(key + "Familia", root, { title, sub });
    for (const o of M.portrait(A, starts, T)) path(Bd, tG, clipRun(Bd, o), { pal: 'dark', tone: 'mid', r: 0.022 });
    if (eig.length) {
      const eG = asm(key + "Propios", root, { title: "Rectas de vectores propios", sub: "soluciones en línea recta" });
      for (const [vx, vy] of eig) { const k = lim * 1.4 / Math.hypot(vx, vy); curve(Bd, eG, x => vy / vx * x, -Math.abs(vx * k), Math.abs(vx * k), { pal: 'blue', r: 0.03, n: 40 }); }
    }
  }
  // one solution running, with its trail
  function runner(Bd, key, tab, { title, sub }) {
    const g = asm(key, root, { title, sub });
    const trail = livePath(Bd, g, { r: 0.04, n: 240 }), d = dot(g, { pal: 'red', r: 0.11 });
    return t => { const k = Math.max(2, Math.round(t / tab.at(-1)[0] * (tab.length - 1))), pts = clipRun(Bd, tab.slice(0, k + 1).map(([, x, y]) => [x, y])); trail.set(pts); const p = M.pos(tab, t); d.visible = Bd.inside(...p); if (d.visible) putAt(Bd, d, ...p, 0.1); };
  }

  // ---------- opener and 6.4 · the spiral ----------
  portrait(B.spiral, M.A_SP, M.ring(6, 2.9, 0.3), 'sp', { title: "Trayectorias", sub: "enroscándose hacia adentro: λ = −½ ± i" });
  putAt(B.spiral, dot(root, { pal: 'blue', r: 0.1, name: "Origen" }), 0, 0, 0.08);
  const runSp = runner(B.spiral, 'spRun', M.SP_TAB, { title: "Una solución", sub: "desde (2.6, 0)" });

  // ---------- 6.1 · y″ + 0.5y′ + 4y = 0 as a system ----------
  const bP = B.convP, bT = B.convT;
  const cvF = asm('cvField', root, { title: "Campo de direcciones", sub: "x₁′ = x₂, x₂′ = −4x₁ − 0.5x₂" });
  dirField(bP, cvF, linF(M.A_CV), gridPts(range(-1, 1, 0.4), range(-2.25, 2.25, 0.5)), { len: 0.32 });
  const runCv = runner(bP, 'cvRun', M.CV_TAB, { title: "El estado (y, y′)", sub: "posición y velocidad juntas" });
  const cvT = asm('cvTime', root, { title: 'y(t)', sub: "la primera coordenada contra el tiempo" });
  const cvTrail = livePath(bT, cvT, { r: 0.04, n: 300 }), cvDot = dot(cvT, { pal: 'red', r: 0.1 });

  // ---------- 6.2 · the saddle ----------
  portrait(B.saddle, M.A_SA, [[-4, 3.5], [-4, 1.5], [4, -3.5], [4, -1.5], [-0.6, 4], [0.6, -4], [-3, -4], [3, 4], [-4, -1], [4, 1]], 'sa',
    { title: "Trayectorias", sub: "entra a lo largo de v₂, sale a lo largo de v₁", eig: M.SA_V, T: 3 });
  const runSa = runner(B.saddle, 'saRun', M.SA_TAB, { title: "Una solución", sub: "0.05e^(3t)v₁ − 1.25e^(−t)v₂" });
  mark("<b>v</b>₁, λ = 3", () => B.saddle.P(1.6, 3.2).add(V(0.6, 0, 0)));
  mark("<b>v</b>₂, λ = −1", () => B.saddle.P(1.6, -3.2).add(V(0.7, 0, 0)));

  // ---------- 6.3 · the node ----------
  portrait(B.node, M.A_NO, M.ring(10, 2.95, 0.15), 'no', { title: "Trayectorias", sub: "todas llegan por la dirección lenta v₁", eig: M.NO_V, T: 6 });
  const runNo = runner(B.node, 'noRun', M.NO_TAB, { title: "Una solución", sub: "desde (−2.6, 1.2)" });
  mark("<b>v</b>₁, λ = −1", () => B.node.P(1.4, 2.0).add(V(0.7, 0, 0)));
  mark("<b>v</b>₂, λ = −4", () => B.node.P(-2.2, 1.556).add(V(-0.3, 0.35, 0)));

  // ---------- 6.5 · trace–determinant plane, and the live portrait ----------
  const bt = B.trdet, bl = B.live;
  const tP = asm('parabola', root, { title: "T² = 4D", sub: "valores propios reales debajo, complejos arriba" });
  curve(bt, tP, T => T * T / 4, -4, 4, { pal: 'blue', r: 0.035 });
  const tA = asm('tdAxes', root, { title: "D = 0 y T = 0", sub: "puntos silla debajo; centros sobre el eje D positivo" });
  dashes(bt, tA, [-4, 0], [4, 0], { n: 24, pal: 'ink', tone: 'mid' }); dashes(bt, tA, [0, 0], [0, 5], { n: 16, pal: 'ink', tone: 'mid' });
  const tN = asm('tdNow', root, { title: "Esta matriz", sub: "(T, D) recorre todas las regiones" });
  const tDot = dot(tN, { pal: 'red', r: 0.12 }), tLoop = livePath(bt, tN, { r: 0.016, tone: 'mid', n: 120 });
  tLoop.set(Array.from({ length: 121 }, (_, i) => M.tdAt(i / 120 * M.RUN)));
  for (const [html, x, y] of [['saddle', -2.4, -1.3], ["sumidero espiral", -1.9, 3.6], ["fuente espiral", 1.3, 3.6], ["sumidero nodal", -3.6, 1.3], ["fuente nodal", 2.6, 1.3], ['center', 0.1, 4.6]]) mark(html, () => bt.P(x, y));
  const lG = asm('livePortrait', root, { title: "Su retrato de fase", sub: "redibujado a medida que cambia la matriz" });
  const NL = 8, lPaths = Array.from({ length: NL }, () => livePath(bl, lG, { pal: 'dark', tone: 'mid', r: 0.024, n: 160 }));
  const lDots = Array.from({ length: NL }, () => dot(lG, { pal: 'red', r: 0.08 }));
  const lE = [rod(lG, { pal: 'blue', r: 0.03 }), rod(lG, { pal: 'blue', r: 0.03 })];
  live('', () => bl.P(-3, 3).add(V(0, 0.45, 0)), () => `<i>T</i> = ${fmt(tdNow[0])}, <i>D</i> = ${fmt(tdNow[1])}: ${M.kindOf(...tdNow)}`);
  let tdNow = [0, 0];
  const starts = M.ring(NL, 2.6, 0.2);

  return {
    labels,
    update(s) {
      runSp(M.grow(M.clk(s, 'spiral'), M.SP_T));
      // the converted spring: the state in the phase plane, y against t beside it
      const tc = M.grow(M.clk(s, 'convert'), M.CV_T); runCv(tc);
      const k = Math.max(2, Math.round(tc / M.CV_T * (M.CV_TAB.length - 1))), [y] = M.pos(M.CV_TAB, tc);
      cvTrail.set(M.CV_TAB.slice(0, k + 1).map(([t, x]) => [t, x])); putAt(bT, cvDot, tc, y, 0.1);
      runSa(M.grow(M.clk(s, 'saddle'), M.SA_T));
      runNo(M.grow(M.clk(s, 'node'), M.NO_T));
      // trace–determinant: the point, and the portrait of its matrix
      const c = M.clk(s, 'trdet'); tdNow = M.tdAt(c);
      putAt(bt, tDot, ...tdNow, 0.1);
      const A = M.matOf(...tdNow), F = linF(A), ev = eig2(A), u = M.frac(c, 3);
      starts.forEach((p, i) => {
        lPaths[i].set(clipRun(bl, orbit(F, p, 3, 3, 120, 50)));
        const q = orbit(F, p, 0, 3 * u, 30, 50).at(-1); lDots[i].visible = bl.inside(...q); if (lDots[i].visible) putAt(bl, lDots[i], ...q, 0.1);
      });
      lE.forEach((m, i) => { m.visible = ev[i][1] === 0; if (m.visible) { const d = V(1, ev[i][0] - A[0][0], 0).normalize().multiplyScalar(3.2); setRod(m, bl.P(-d.x, -d.y, 0.05), bl.P(d.x, d.y, 0.05)); } });
    },
  };
}
