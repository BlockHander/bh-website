// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: red is the first vector u (and whatever the page is about: the diagonal, the normal), blue the second
// vector v (and the projection, the plane); ink is a result (the sum, the cross product, the line).
//   coords   the point (3, 2, 4): walked to along the axes, then the straight diagonal from the origin (1.1)
//   vectors  u and v, v slid tip to tail onto u, and their sum (1.2)
//   dot      v swinging around u; its shadow on u is the projection (1.3)
//   cross    the parallelogram of u and v, and u × v standing up from it (1.4)
//   line     r(t) = r₀ + t d, and a second line skew to it (1.5)
//   plane    x + 2y + 2z = 5, its normal, and a point moving in it (1.6)
//   quadric  one sheet turning through the five quadric surfaces (1.7)
import * as THREE from 'three';
import { frame, sheet, spaceCurve, vec3, setVec3, ball, putAt3, rod3, setRod3, dropLines, V } from '../space.js';
import { lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const AT = { coords: [0, 0, 0], vectors: [16, 0, 0], dot: [32, 0, 0], cross: [48, 0, 0], line: [64, 0, 0], plane: [80, 0, 0], quadric: [96, 0, 0] };
export const XS = 0.4;   // 1.4: drawn length of u × v per unit
const sm = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });
  const vecLabel = (S, cls, html, p) => ({ cls, html, at: () => S.P(...p()) });

  // ---------- coords: walking to (3, 2, 4) ----------
  const SC = fr('coords', { x: [-1, 4], y: [-1, 4], z: [-1, 5] });
  const gBox = asm('box', root, { title: "La caja", sub: "el punto es una esquina de una caja de 3 × 2 × 4" });
  { const [a, b, c] = M.PT, P = SC.P, e = [];
    const corners = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]];
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) e.push(...P(...corners[i]).toArray(), ...P(...corners[j]).toArray());
    lines(gBox, e, COLOR.lo); }
  const gWalk = asm('walk', root, { title: "Tres pasos", sub: "x, luego y, luego z: uno a lo largo de cada eje" });
  const walk = [0, 1, 2].map(() => rod3(gWalk, { pal: 'blue', r: 0.035, name: "Paso" }));
  const gDiag = asm('diag', root, { title: "La línea recta", sub: `|OP| = √(3² + 2² + 4²) = √29 ≈ ${M.DIST0.toFixed(3)}` });
  const diag = rod3(gDiag, { pal: 'red', r: 0.04, name: "Diagonal" });
  const gPt = asm('pt', root, { title: "El punto P", sub: '(3, 2, 4)' });
  const pt = ball(gPt, { pal: 'red', r: 0.12, name: 'P' });
  labels.push(...SC.tickLabels(), { cls: 'mark', html: "<i>P</i>(3, 2, 4)", at: () => SC.P(...M.PT).add(V(0.5, 0.3, 0)) },
    { cls: 'mark', html: "<i>O</i>", at: () => SC.P(0, 0, 0).add(V(-0.25, -0.25, 0.2)) });

  // ---------- vectors: u, v, u + v ----------
  const SV = fr('vectors', { x: [-1, 4], y: [-1, 4], z: [-1, 3] });
  const gU = asm('u', root, { title: "u = ⟨2, 1, 2⟩", sub: "longitud √(4 + 1 + 4) = 3" });
  const aU = vec3(gU, 'red', { name: 'u' }); setVec3(SV, aU, [0, 0, 0], M.U);
  const gV = asm('v', root, { title: "v = ⟨1, 3, 0⟩", sub: `longitud √10 ≈ ${M.LW.toFixed(3)}` });
  const aV = vec3(gV, 'blue', { name: 'v' }); setVec3(SV, aV, [0, 0, 0], M.W);
  const aV2 = vec3(gV, 'blue', { name: "v, desplazado" });
  const gS = asm('sum', root, { title: "u + v = ⟨3, 4, 2⟩", sub: "sumar componente por componente" });
  const aS = vec3(gS, 'ink', { name: "u + v" });
  { const P = SV.P, e = [...P(...M.W).toArray(), ...P(...M.SUM).toArray()]; lines(gS, e, COLOR.lo); }
  const gHat = asm('hat', root, { title: "El vector unitario û", sub: "u dividido entre su longitud: ⟨2/3, 1/3, 2/3⟩" });
  const aHat = vec3(gHat, 'ink', { r: 0.05, head: 0.2, headR: 0.1, name: 'û' }); setVec3(SV, aHat, [0, 0, 0], M.UHAT);
  const vv = { s: 0 };
  labels.push(...SV.tickLabels(),
    vecLabel(SV, 'vec red', "<b>u</b>", () => M.mul(0.55, M.U).map((x, i) => x + [0.1, -0.35, 0.25][i])),
    vecLabel(SV, "vec blue", "<b>v</b>", () => M.mul(0.55, M.W).map((x, i) => x + [0.3, 0, -0.35][i])),
    { cls: 'vec', html: "<b>u</b> + <b>v</b>", at: () => vv.s > 0.6 ? SV.P(...M.SUM).add(V(0.5, 0.25, 0)) : null });

  // ---------- dot: v swinging around u, its projection ----------
  const SD = fr('dot', { x: [-1, 4], y: [-1, 4], z: [-1, 3] });
  const gDU = asm('dU', root, { title: 'u', sub: "fijo; su recta prolongada" });
  const aDU = vec3(gDU, 'red', { name: 'u' }); setVec3(SD, aDU, [0, 0, 0], M.U);
  { const r = rod3(gDU, { pal: 'dark', tone: 'lo', r: 0.012, name: "La recta de u" }); setRod3(SD, r, M.mul(-0.4, M.UHAT), M.mul(4.2, M.UHAT)); }
  const gDV = asm('dV', root, { title: 'v', sub: "la misma longitud √10, con un ángulo θ variable respecto de u" });
  const aDV = vec3(gDV, 'blue', { name: 'v' });
  const gDP = asm('dProj', root, { title: "La proyección de v sobre u", sub: "(u · v / |u|²) u: la sombra de v sobre la recta de u" });
  const dProj = rod3(gDP, { pal: 'blue', r: 0.06, name: "Proyección" }), dDrop = rod3(gDP, { pal: 'dark', tone: 'mid', r: 0.012, name: "Perpendicular" });
  const dv = { th: M.ANG };
  labels.push(...SD.tickLabels(),
    vecLabel(SD, 'vec red', "<b>u</b>", () => M.mul(1.08, M.U).map((x, i) => x + [0.2, 0, 0.2][i])),
    vecLabel(SD, "vec blue", "<b>v</b>", () => M.mul(1.1, M.swing(dv.th))),
    { cls: 'mark', html: 'θ', at: () => SD.P(...M.mul(0.7, M.add(M.UHAT, M.mul(1 / M.LW, M.swing(dv.th))))) });

  // ---------- cross: u × v ----------
  const SX = fr('cross', { x: [-1, 4], y: [-1, 4], z: [-1, 4] });
  const gXU = asm('xU', root, { title: 'u', sub: '⟨2, 1, 2⟩' });
  const aXU = vec3(gXU, 'red', { name: 'u' }); setVec3(SX, aXU, [0, 0, 0], M.U);
  const gXV = asm('xV', root, { title: 'v', sub: "gira acercándose a u y alejándose" });
  const aXV = vec3(gXV, 'blue', { name: 'v' });
  const gXP = asm('xPar', root, { title: "El paralelogramo", sub: "área |u × v| = |u||v| sen θ" });
  const xv = { th: M.ANG, v: M.W };
  const par = sheet(SX, gXP, (s, t) => M.add(M.mul(s, M.U), M.mul(t, xv.v)), [0, 1], [0, 1], { n: 2, pal: 'blue', opacity: 0.3, mesh: 0, name: "Paralelogramo" });
  const parEdge = [0, 1].map(() => rod3(gXP, { pal: 'dark', tone: 'mid', r: 0.012, name: "Borde" }));
  const gXC = asm('xC', root, { title: "u × v", sub: "perpendicular a ambos; longitud = el área" });
  const aXC = vec3(gXC, 'ink', { name: "u × v" });
  labels.push(...SX.tickLabels(),
    vecLabel(SX, 'vec red', "<b>u</b>", () => M.mul(1.1, M.U).map((x, i) => x + [0.25, 0, 0][i])),
    vecLabel(SX, "vec blue", "<b>v</b>", () => M.mul(1.1, xv.v)),
    vecLabel(SX, 'vec', "<b>u</b> × <b>v</b>", () => M.mul(XS * 1.08, M.cross(M.U, xv.v)).map((x, i) => x + [0.3, 0, 0.2][i])));

  // ---------- line: r₀ + t d ----------
  const SL = fr('line', { x: [-3, 4], y: [-2, 4], z: [-1, 5] });
  const gLL = asm('lLine', root, { title: "El verso", sub: "r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩" });
  spaceCurve(SL, gLL, M.LINE, -2.6, 1.6, { n: 2, pal: 'ink', r: 0.03, name: "Recta" });
  const gLR = asm('lR0', root, { title: "r₀", sub: "un punto de la recta: (1, 0, 3)" });
  const aR0 = vec3(gLR, 'ink', { r: 0.022, name: "r₀" }); setVec3(SL, aR0, [0, 0, 0], M.L0);
  const gLD = asm('lTd', root, { title: "t d", sub: "la dirección ⟨2, 1, −1⟩, estirada por t" });
  const aTd = vec3(gLD, 'red', { name: "t d" }), lPt = ball(gLD, { pal: 'red', r: 0.11, name: 'r(t)' });
  const gL2 = asm('lSkew', root, { title: "Una recta alabeada", sub: `⟨0, 3, 1⟩ + s⟨1, −1, 1⟩: nunca corta a la primera; separadas ${M.SKEW.toFixed(3)} en el punto más cercano` });
  spaceCurve(SL, gL2, M.LINE2, -1.2, 2.4, { n: 2, pal: 'blue', r: 0.03, name: "Recta alabeada" });
  const lv = { t: 0 };
  labels.push(...SL.tickLabels(), { cls: 'mark', html: "<i>t</i> = 0", at: () => SL.P(...M.L0).add(V(0.4, 0.25, 0)) },
    vecLabel(SL, 'vec red', "<i>t</i><b>d</b>", () => M.add(M.L0, M.mul(lv.t * 0.5, M.LD)).map((x, i) => x + [0, 0, 0.35][i])),
    vecLabel(SL, 'vec', "<b>r</b><sub>0</sub>", () => M.mul(0.5, M.L0).map((x, i) => x + [-0.35, 0, 0][i])));

  // ---------- plane: x + 2y + 2z = 5 ----------
  const SP = fr('plane', { x: [-2, 4], y: [-2, 4], z: [-2, 4] });
  const gPP = asm('pPlane', root, { title: "El plano x + 2y + 2z = 5", sub: "todo punto r con n · (r − r₀) = 0" });
  sheet(SP, gPP, (x, y) => [x, y, M.PZ(x, y)], [-1, 3], [-1, 2.6], { n: 8, pal: 'blue', opacity: 0.35, mesh: 4, name: "Plano" });
  const gPN = asm('pNormal', root, { title: "La normal n = ⟨1, 2, 2⟩", sub: "perpendicular a toda recta del plano" });
  const aN = vec3(gPN, 'red', { name: 'n' }); setVec3(SP, aN, M.P0, M.N, 0.6);
  const p0 = ball(gPN, { pal: 'ink', r: 0.1, name: "r₀ = (1, 1, 1)" }); putAt3(SP, p0, M.P0);
  const gPQ = asm('pMove', root, { title: "r − r₀", sub: "de r₀ a cualquier punto del plano: n · (r − r₀) = 0" });
  const aRQ = vec3(gPQ, 'blue', { name: "r − r₀" }), pQ = ball(gPQ, { pal: 'blue', r: 0.09, name: 'r' });
  const gPO = asm('pFoot', root, { title: "Distancia desde el origen", sub: `|5|/|n| = 5/3 ≈ ${M.PDIST.toFixed(3)}, a lo largo de n` });
  { const r = rod3(gPO, { pal: 'ink', r: 0.02, name: "Segmento más corto" }); setRod3(SP, r, [0, 0, 0], M.FOOT); putAt3(SP, ball(gPO, { r: 0.07, name: "Pie" }), M.FOOT); }
  const gPM = asm('pMeet', root, { title: "Donde cruza la recta de 1.5", sub: "t = −1: el punto (−1, −1, 4)" });
  spaceCurve(SP, gPM, M.LINE, -2.3, 0.6, { n: 2, pal: 'ink', tone: 'mid', r: 0.025, name: "Recta" });
  putAt3(SP, ball(gPM, { r: 0.1, name: "Cruce" }), M.MEET);
  // two directions in the plane: perpendicular to n
  const E1 = M.mul(1 / M.len([2, -1, 0]), [2, -1, 0]), E2 = M.cross(M.mul(1 / M.len(M.N), M.N), E1);
  const pv = { a: 0 };
  labels.push(...SP.tickLabels(), { cls: 'vec red', html: "<b>n</b>", at: () => SP.P(...M.add(M.P0, M.mul(0.66, M.N))).add(V(0.2, 0.1, 0)) },
    { cls: 'mark', html: "<b>r</b><sub>0</sub>", at: () => SP.P(...M.P0).add(V(-0.35, -0.2, 0)) },
    { cls: 'mark', html: '(−1, −1, 4)', at: () => SP.P(...M.MEET).add(V(-0.6, 0.3, 0)) });

  // ---------- quadric: one sheet through five surfaces ----------
  const SQ = fr('quadric', { x: [-2.5, 2.5], y: [-2.5, 2.5], z: [-2, 3] });
  const gQ = asm('quad', root, { title: "Una superficie cuádrica", sub: "ecuación de segundo grado en x, y, z" });
  const qv = { k: 0, next: 1, e: 0 };
  const qfn = (s, t) => M.lerp3(M.QUADRICS[qv.k].f(s, t), M.QUADRICS[qv.next].f(s, t), qv.e);
  const quad = sheet(SQ, gQ, qfn, [0, 1], [0, 2 * Math.PI], { n: 40, pal: 'blue', opacity: 0.7, mesh: 10, name: "Superficie cuádrica" });
  labels.push(...SQ.tickLabels({ every: 2 }),
    { cls: 'board', html: '', at: () => SQ.P(0, 0, 4.3), text: () => qv.e < 0.5 ? `${M.QUADRICS[qv.k].name}: ${M.QUADRICS[qv.k].eq}` : `${M.QUADRICS[qv.next].name}: ${M.QUADRICS[qv.next].eq}` });

  return {
    labels,
    update(s) {
      // coords: three steps, then the diagonal
      { const u = s.coords, [a, b, c] = M.PT, k1 = sm(0, 0.2, u), k2 = sm(0.2, 0.4, u), k3 = sm(0.4, 0.6, u), k4 = sm(0.62, 0.8, u);
        const p1 = [a * k1, 0, 0], p2 = [a, b * k2, 0], p3 = [a, b, c * k3];
        setRod3(SC, walk[0], [0, 0, 0], p1); walk[1].visible = k2 > 0; if (k2 > 0) setRod3(SC, walk[1], [a, 0, 0], p2);
        walk[2].visible = k3 > 0; if (k3 > 0) setRod3(SC, walk[2], [a, b, 0], p3);
        const tip = k3 > 0 ? p3 : k2 > 0 ? p2 : p1;
        putAt3(SC, pt, k4 > 0 ? M.PT : tip);
        diag.visible = k4 > 0; if (k4 > 0) setRod3(SC, diag, [0, 0, 0], M.mul(k4, M.PT)); }
      // vectors: v slides to the tip of u, the sum appears, and back
      { const k = vv.s = s.vectors; setVec3(SV, aV2, M.mul(k, M.U), M.W, 1, k > 0.05 ? 1 : 0); setVec3(SV, aS, [0, 0, 0], M.SUM, 1, k > 0.6 ? 1 : 0); }
      // dot
      { const th = dv.th = s.dot, v = M.swing(th), c = M.dot(M.U, v) / 9, pr = M.mul(c, M.U);
        setVec3(SD, aDV, [0, 0, 0], v); dProj.visible = Math.abs(c) > 0.01; if (dProj.visible) setRod3(SD, dProj, [0, 0, 0], pr); setRod3(SD, dDrop, v, pr); }
      // cross
      { const v = xv.v = M.swing(s.cross); xv.th = s.cross;
        setVec3(SX, aXV, [0, 0, 0], v); par.set(); setRod3(SX, parEdge[0], M.U, M.add(M.U, v)); setRod3(SX, parEdge[1], v, M.add(M.U, v));
        setVec3(SX, aXC, [0, 0, 0], M.cross(M.U, v), XS); }
      // line
      { const t = lv.t = s.line; setVec3(SL, aTd, M.L0, M.mul(t, M.LD)); putAt3(SL, lPt, M.LINE(t)); }
      // plane: a point circling r₀ inside the plane
      { const a = pv.a = s.plane, q = M.add(M.P0, M.add(M.mul(1.6 * Math.cos(a), E1), M.mul(1.6 * Math.sin(a), E2)));
        setVec3(SP, aRQ, M.P0, M.sub(q, M.P0)); putAt3(SP, pQ, q); }
      // quadric
      { Object.assign(qv, M.quadricAt(s.quadric)); quad.set(qfn); }
    },
  };
}
