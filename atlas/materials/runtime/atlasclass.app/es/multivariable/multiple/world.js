// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the surface or solid being measured, red the pieces it is cut into (columns, slices, wedges,
// the moving element) and the region on the floor; ink is structure and the balance point's pin.
//   boxes   columns under z = 4 − x²/2 − y²/4, n × n of them, closing in on the volume 12 (opener, 5.1)
//   iter    the region between y = x²/2 and y = x, and a slice sweeping across it (5.2)
//   polar   polar wedges under z = 2 − r²/2 (5.3)
//   mass    a triangular plate, thicker where it is denser, balanced on a pin (5.4)
//   triple  the tetrahedron x + y + z ≤ 2 and a slice climbing through it (5.5)
//   sph     the ice-cream cone ρ ≤ 2, φ ≤ π/4, and a spherical box riding around inside (5.6)
//   jac     the unit square mapped by x = 2u + v, y = u − v onto a parallelogram (5.7)
import * as THREE from 'three';
import { frame, sheet, graph, spaceCurve, ball, putAt3, rod3, setRod3, V } from '../space.js';
import { part, shadeMat, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const AT = { boxes: [0, 0, 0], iter: [16, 0, 0], polar: [32, 0, 0], mass: [48, 0, 0], triple: [64, 0, 0], sph: [80, 0, 0], jac: [96, 0, 0] };
export const PZ = 0.25;   // 5.4: drawn thickness of the plate per unit of density

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });
  const outline = (S, g, pts, color = COLOR.mid) => { const e = []; pts.forEach((p, i) => e.push(...S.P(...p).toArray(), ...S.P(...pts[(i + 1) % pts.length]).toArray())); lines(g, e, color); };

  // ---------- boxes: n × n columns ----------
  const SB = fr('boxes', { x: [0, 2.4], y: [0, 2.4], z: [0, 4.3], grid: 0.5 });
  const gBS = asm('bSurf', root, { title: "z = 4 − x²/2 − y²/4", sub: "sobre el cuadrado 0 ≤ x ≤ 2, 0 ≤ y ≤ 2" });
  graph(SB, gBS, M.F1, M.R1, M.R1, { n: 24, mesh: 4, opacity: 0.45 });
  const gBC = asm('bCols', root, { title: "Las columnas", sub: "uno por cuadrito, tan alto como f en su centro" });
  const mat = shadeMat('red', { opacity: 0.85 }), cube = new THREE.BoxGeometry(1, 1, 1);
  const colSets = M.NS.map(n => {
    const g = new THREE.Group(); gBC.add(g); g.visible = false; const h = 2 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = (i + 0.5) * h, y = (j + 0.5) * h, z = M.F1(x, y), m = part(g, cube, { pal: 'red', tone: 'mid', name: "Columna", mat });
      m.scale.set(h * SB.unit * 0.96, z * SB.unit, h * SB.unit * 0.96); m.position.copy(SB.P(x, y, z / 2));
    }
    return g;
  });
  labels.push(...SB.tickLabels({ every: 1 }));

  // ---------- iter: a slice sweeping across the region ----------
  const SI = fr('iter', { x: [0, 2.4], y: [0, 2.4], z: [0, 3.4], grid: 0.5 });
  const reg = (x, s) => M.LO(x) + s * (M.HI(x) - M.LO(x));
  const gIR = asm('iRegion', root, { title: "La región D", sub: "x²/2 ≤ y ≤ x, 0 ≤ x ≤ 2: área 2/3" });
  sheet(SI, gIR, (x, s) => [x, reg(x, s), 0.01], [0, 2], [0, 1], { n: 24, mesh: 0, pal: 'red', opacity: 0.35, name: "Región D" });
  spaceCurve(SI, gIR, x => [x, M.LO(x), 0.01], 0, 2, { n: 40, pal: 'red', r: 0.02, name: "y = x²/2" });
  spaceCurve(SI, gIR, x => [x, M.HI(x), 0.01], 0, 2, { n: 4, pal: 'red', r: 0.02, name: "y = x" });
  const gIS = asm('iSurf', root, { title: "z = 1 + y", sub: "sobre D: un techo inclinado" });
  sheet(SI, gIS, (x, s) => [x, reg(x, s), M.F2(x, reg(x, s))], [0, 2], [0, 1], { n: 24, mesh: 6, opacity: 0.5 });
  const gIW = asm('iSlice', root, { title: "Un corte a x fija", sub: "su área A(x) = ∫ (1 + y) dy de x²/2 a x" });
  const iv = { x: 1 };
  const wall = sheet(SI, gIW, (s, t) => { const y = reg(iv.x, s); return [iv.x, y, t * M.F2(iv.x, y)]; }, [0, 1], [0, 1], { n: 10, mesh: 0, pal: 'red', opacity: 0.8, name: "Rebanada" });
  labels.push(...SI.tickLabels({ every: 1 }), { cls: 'mark', html: "<i>y</i> = <i>x</i>", at: () => SI.P(2, 2, 0).add(V(0.3, 0.1, 0)) }, { cls: 'mark', html: "<i>y</i> = <i>x</i>²/2", at: () => SI.P(2.05, 1.8, 0).add(V(0.45, -0.2, 0)) });

  // ---------- polar: wedges ----------
  const SP = fr('polar', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 2.6] });
  const gPS = asm('pSurf', root, { title: "z = 2 − r²/2", sub: "sobre el disco r ≤ 2" });
  sheet(SP, gPS, (r, t) => [r * Math.cos(t), r * Math.sin(t), M.F3(r)], [0, M.RD], [0, 2 * Math.PI], { n: 32, mesh: 8, opacity: 0.45 });
  const gPW = asm('pWedges', root, { title: "Cajas polares", sub: "cada una con área r Δr Δθ, tan alta como f en su punto medio" });
  const wedgeSets = M.WEDGES.map(([nt, nr]) => {
    const g = new THREE.Group(); gPW.add(g); g.visible = false; const dr = M.RD / nr, dt = 2 * Math.PI / nt;
    for (let i = 0; i < nr; i++) for (let k = 0; k < nt; k++) {
      const r0 = i * dr + 0.02, r1 = (i + 1) * dr - 0.02, t0 = k * dt + 0.02 / Math.max(r1, 0.3), t1 = (k + 1) * dt - 0.02 / Math.max(r1, 0.3), h = M.F3((i + 0.5) * dr);
      const sh = new THREE.Shape(); sh.absarc(0, 0, r1 * SP.unit, t0, t1, false); sh.absarc(0, 0, Math.max(r0, 0.001) * SP.unit, t1, t0, true);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: h * SP.unit, bevelEnabled: false, curveSegments: Math.max(3, Math.ceil(48 / nt)) }).rotateX(-Math.PI / 2);
      part(g, geo, { pal: 'red', tone: 'mid', name: "Caja polar", mat, pos: SP.P(0, 0, 0).toArray() });
    }
    return g;
  });
  labels.push(...SP.tickLabels({ every: 1 }));

  // ---------- mass: a plate balanced on a pin ----------
  const SM = fr('mass', { x: [-0.2, 2.4], y: [-0.2, 2.4], z: [0, 1.6], grid: 0.5 });
  const HP = 0.9;   // the pin's height
  const pivot = new THREE.Group(); root.add(pivot); pivot.position.copy(SM.P(M.XBAR, M.YBAR, HP));
  const off = (x, y, z) => SM.P(x, y, z).sub(SM.P(M.XBAR, M.YBAR, HP));
  const gMP = asm('mPlate', root, { title: "El plato", sub: "el triángulo 0 ≤ y ≤ 2 − x, más grueso donde su densidad 1 + x es mayor" });
  const plate = new THREE.Group(); pivot.add(plate); gMP.add(pivot);
  const tri = (x, s) => [x, s * (2 - x)];
  const top = sheet({ P: (x, y, z) => off(x, y, z) }, plate, (x, s) => { const [a, b] = tri(x, s); return [a, b, HP + PZ * M.RHO(a, b)]; }, [0, 2], [0, 1], { n: 16, mesh: 4, opacity: 0.85, name: "Placa, parte superior" });
  sheet({ P: (x, y, z) => off(x, y, z) }, plate, (x, s) => { const [a, b] = tri(x, s); return [a, b, HP]; }, [0, 2], [0, 1], { n: 4, mesh: 0, opacity: 0.85, name: "Placa, parte inferior" });
  sheet({ P: (x, y, z) => off(x, y, z) }, plate, (x, t) => [x, 0, HP + t * PZ * M.RHO(x, 0)], [0, 2], [0, 1], { n: 4, mesh: 0, opacity: 0.85, name: "Placa, canto" });
  sheet({ P: (x, y, z) => off(x, y, z) }, plate, (y, t) => [0, y, HP + t * PZ], [0, 2], [0, 1], { n: 4, mesh: 0, opacity: 0.85, name: "Placa, canto" });
  sheet({ P: (x, y, z) => off(x, y, z) }, plate, (x, t) => [x, 2 - x, HP + t * PZ * M.RHO(x, 2 - x)], [0, 2], [0, 1], { n: 4, mesh: 0, opacity: 0.85, name: "Placa, canto" });
  void top;
  const gMB = asm('mBal', root, { title: "El punto de equilibrio", sub: "(x̄, ȳ) = (0.8, 0.6)" });
  { const r = rod3(gMB, { pal: 'ink', r: 0.03, name: "Clavija" }); setRod3(SM, r, [M.XBAR, M.YBAR, 0], [M.XBAR, M.YBAR, HP]); putAt3(SM, ball(gMB, { pal: 'red', r: 0.08, name: "Centro de masa" }), [M.XBAR, M.YBAR, HP]); }
  const gMC = asm('mCen', root, { title: "El centroide", sub: "(2/3, 2/3): donde se equilibraría con densidad uniforme" });
  putAt3(SM, ball(gMC, { pal: 'blue', r: 0.07, name: "Centroide" }), [...M.CENTROID, 0.01]);
  outline(SM, gMC, [[0, 0, 0.005], [2, 0, 0.005], [0, 2, 0.005]]);
  labels.push(...SM.tickLabels({ every: 1 }), { cls: 'mark', html: '(0.8, 0.6)', at: () => SM.P(M.XBAR, M.YBAR, 0).add(V(0.5, -0.15, 0)) });

  // ---------- triple: a slice through a tetrahedron ----------
  const ST = fr('triple', { x: [0, 2.6], y: [0, 2.6], z: [0, 2.6], grid: 0.5 });
  const gTT = asm('tTet', root, { title: "El sólido", sub: "x, y, z ≥ 0 y x + y + z ≤ 2: volumen 4/3" });
  sheet(ST, gTT, (s, t) => { const a = s * (1 - t); return [2 * a, 2 * s * t, 2 * (1 - s)]; }, [0, 1], [0, 1], { n: 8, mesh: 4, opacity: 0.4, name: "Cara x + y + z = 2" });
  outline(ST, gTT, [[2, 0, 0], [0, 2, 0], [0, 0, 2]], COLOR.ink); outline(ST, gTT, [[0, 0, 0], [2, 0, 0], [0, 2, 0]], COLOR.mid);
  const gTS = asm('tSlice', root, { title: "Un corte a la altura z", sub: "un triángulo de área (2 − z)²/2" });
  const tv = { z: 0.5 };
  const slab = sheet(ST, gTS, (s, t) => { const L = 2 - tv.z, a = s * (1 - t); return [L * a, L * s * t, tv.z]; }, [0, 1], [0, 1], { n: 4, mesh: 0, pal: 'red', opacity: 0.75, name: "Rebanada" });
  labels.push(...ST.tickLabels({ every: 1 }), { cls: 'mark', html: '', at: () => ST.P(2 - tv.z, 0, tv.z).add(V(0.4, 0.1, 0)), text: () => `<i>z</i> = ${tv.z.toFixed(2)}` });

  // ---------- sph: the ice-cream cone and a spherical box ----------
  const SS = fr('sph', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [0, 2.6] });
  const sp = (r, p, t) => [r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)];
  const gSC = asm('sCone', root, { title: "El cono de helado", sub: "dentro de la esfera ρ = 2, arriba del cono φ = π/4" });
  sheet(SS, gSC, (p, t) => sp(M.RB, p, t), [0, M.PHI], [0, 2 * Math.PI], { n: 24, mesh: 6, opacity: 0.4, name: "Casquete ρ = 2" });
  sheet(SS, gSC, (r, t) => sp(r, M.PHI, t), [0, M.RB], [0, 2 * Math.PI], { n: 24, mesh: 6, opacity: 0.4, name: "Cono φ = π/4" });
  const gSE = asm('sBox', root, { title: "Una caja esférica", sub: "volumen ≈ ρ² sen φ Δρ Δφ Δθ" });
  const B0 = { r: 1.3, p: 0.42, t: 0 }, DR = 0.4, DP = 0.25, DT = 0.45;
  const faces = [
    (a, b) => sp(B0.r, B0.p + a * DP, B0.t + b * DT), (a, b) => sp(B0.r + DR, B0.p + a * DP, B0.t + b * DT),
    (a, b) => sp(B0.r + a * DR, B0.p, B0.t + b * DT), (a, b) => sp(B0.r + a * DR, B0.p + DP, B0.t + b * DT),
    (a, b) => sp(B0.r + a * DR, B0.p + b * DP, B0.t), (a, b) => sp(B0.r + a * DR, B0.p + b * DP, B0.t + DT),
  ].map(fn => sheet(SS, gSE, fn, [0, 1], [0, 1], { n: 4, mesh: 0, pal: 'red', opacity: 0.9, name: "Caja esférica" }));
  const gSR = asm('sRho', root, { title: "ρ, φ, θ", sub: "distancia al origen, ángulo medido desde +z, ángulo alrededor" });
  const sRay = rod3(gSR, { pal: 'ink', r: 0.015, name: 'ρ' });
  labels.push(...SS.tickLabels({ every: 1 }));

  // ---------- jac: the map (u, v) → (2u + v, u − v) ----------
  const SJ = fr('jac', { x: [-0.6, 3.4], y: [-1.4, 1.4], z: [0, 1.6], grid: 0.5 }), UVZ = 1.2;
  const gJS = asm('jSquare', root, { title: "El cuadrado unitario en u, v", sub: "0 ≤ u ≤ 1, 0 ≤ v ≤ 1: área 1" });
  outline(SJ, gJS, [[0, 0, UVZ], [1, 0, UVZ], [1, 1, UVZ], [0, 1, UVZ]], COLOR.ink);
  sheet(SJ, gJS, (u, v) => [u, v, UVZ], [0, 1], [0, 1], { n: 4, mesh: 4, pal: 'blue', opacity: 0.2, name: "El cuadrado u, v" });
  const gJP = asm('jImage', root, { title: "Su imagen", sub: "x = 2u + v, y = u − v: un paralelogramo de área |J| = 3" });
  sheet(SJ, gJP, (u, v) => [...M.MAP(u, v), 0.012], [0, 1], [0, 1], { n: 4, mesh: 4, pal: 'red', opacity: 0.3, name: "Imagen del cuadrado", meshColor: COLOR.redDark });
  const gJC = asm('jCell', root, { title: "Una celda pequeña y su imagen", sub: "toda celda de área 1/16 cae sobre una celda de área 3/16" });
  const jv = { i: 0, j: 0 }, Q = 0.25;
  const cellUV = sheet(SJ, gJC, (a, b) => [(jv.i + a) * Q, (jv.j + b) * Q, UVZ + 0.01], [0, 1], [0, 1], { n: 1, mesh: 0, pal: 'blue', opacity: 0.85, name: "Celda en u, v" });
  const cellXY = sheet(SJ, gJC, (a, b) => [...M.MAP((jv.i + a) * Q, (jv.j + b) * Q), 0.02], [0, 1], [0, 1], { n: 1, mesh: 0, pal: 'red', opacity: 0.85, name: "Celda imagen" });
  labels.push(...SJ.tickLabels({ every: 1, zName: '' }), { cls: 'mark', html: "el cuadrado <i>u</i>, <i>v</i>", at: () => SJ.P(0.5, 1, UVZ).add(V(0, 0.3, 0)) }, { cls: 'mark', html: '(2, 1)', at: () => SJ.P(2, 1, 0).add(V(0.3, 0.2, 0)) }, { cls: 'mark', html: '(1, −1)', at: () => SJ.P(1, -1, 0).add(V(0.3, -0.2, 0)) }, { cls: 'mark', html: '(3, 0)', at: () => SJ.P(3, 0, 0).add(V(0.35, 0.15, 0)) });

  return {
    labels,
    update(s) {
      colSets.forEach((g, i) => { g.visible = i === s.boxes; });
      { iv.x = s.iter; wall.set(); }
      wedgeSets.forEach((g, i) => { g.visible = i === s.polar; });
      { plate.rotation.set(0.06 * Math.sin(s.mass), 0, 0.06 * Math.cos(s.mass)); }
      { tv.z = s.triple; slab.set(); }
      { B0.t = s.sph; faces.forEach(m => m.set()); setRod3(SS, sRay, [0, 0, 0], sp(B0.r + DR, B0.p + DP / 2, B0.t + DT / 2)); }
      { jv.i = s.jac % 4; jv.j = Math.floor(s.jac / 4); cellUV.set(); cellXY.set(); }
    },
  };
}
