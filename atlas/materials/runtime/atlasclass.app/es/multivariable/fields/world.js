// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the field (its arrows and what it carries), red the path and what the page measures along it
// (the fence, the part of F along the path, the boundary's circulation); ink is structure.
//   field   F = ⟨−y, x⟩: arrows, and particles carried around by it (opener, 6.1)
//   scalar  a fence of height f = 1 + xy/2 built along a quarter circle: ∫ f ds is its area (6.2)
//   work    F along two paths from (2, 0) to (0, 2), and the part of F along each (6.3)
//   cons    ∇(xy) as a surface: three paths to (2, 1) climb the same height (6.4)
//   green   paddle wheels spinning inside a disk, and the circulation around its edge (6.5)
import * as THREE from 'three';
import { frame, sheet, graph, spaceCurve, field, vec3, setVec3, ball, putAt3, rod3, setRod3, V } from '../space.js';
import * as M from './model.js';

export const AT = { field: [0, 0, 0], scalar: [16, 0, 0], work: [32, 0, 0], cons: [48, 0, 0], green: [64, 0, 0] };
export const FS = 0.25;   // drawn length of F per unit
const grid = (a, b, h, keep = () => true) => { const out = []; for (let x = a; x <= b + 1e-9; x += h) for (let y = a; y <= b + 1e-9; y += h) if (keep(x, y)) out.push([+x.toFixed(3), +y.toFixed(3), 0.02]); return out; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });
  const whirl = (x, y) => [...M.W(x, y), 0];

  // ---------- field: arrows and particles ----------
  const SF = fr('field', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 0.6], grid: 0.6 });
  const gFA = asm('fArrows', root, { title: "El campo F = ⟨−y, x⟩", sub: "una flecha en cada punto; más larga hacia afuera" });
  field(SF, gFA, grid(-2.1, 2.1, 0.6, (x, y) => Math.hypot(x, y) > 0.1), whirl, { scale: FS, name: 'F' });
  const gFP = asm('fFlow', root, { title: "Arrastradas por el campo", sub: "la velocidad de cada partícula es F donde está: círculos, una vuelta cada 2π segundos" });
  const RADII = [0.6, 1.2, 1.8, 2.25];
  RADII.forEach(r => spaceCurve(SF, gFP, t => [r * Math.cos(t), r * Math.sin(t), 0.02], 0, 2 * Math.PI, { n: 96, closed: true, pal: 'dark', tone: 'lo', r: 0.012, name: "Línea de flujo" }));
  const parts = RADII.flatMap((r, i) => [0, 1, 2].map(k => ({ r, a0: k * 2 * Math.PI / 3 + i * 0.5, m: ball(gFP, { pal: 'red', r: 0.08, name: "Partícula" }) })));
  labels.push(...SF.tickLabels({ every: 1 }));

  // ---------- scalar: a fence ----------
  const SS = fr('scalar', { x: [0, 2.4], y: [0, 2.4], z: [0, 2.4], grid: 0.5 });
  const gSC = asm('sCurve', root, { title: "La curva C", sub: "un cuarto de círculo de radio 2: longitud π" });
  spaceCurve(SS, gSC, t => [...M.QC(t), 0.01], 0, Math.PI / 2, { n: 60, pal: 'ink', r: 0.03, name: 'C' });
  const gSF = asm('sFence', root, { title: "La cerca", sub: "altura f = 1 + xy/2 sobre cada punto de C: área ∫ f ds = π + 2" });
  const sv = { k: 1 };
  const fence = sheet(SS, gSF, (t, h) => { const tt = t * sv.k * Math.PI / 2, [x, y] = M.QC(tt); return [x, y, h * M.FENCE(x, y)]; }, [0, 1], [0, 1], { n: 30, mesh: 0, pal: 'red', opacity: 0.55, name: "Cerca" });
  spaceCurve(SS, gSF, t => { const [x, y] = M.QC(t); return [x, y, M.FENCE(x, y)]; }, 0, Math.PI / 2, { n: 60, pal: 'red', tone: 'mid', r: 0.015, name: "Parte superior de la cerca" });
  const sPost = rod3(gSF, { pal: 'red', r: 0.03, name: "f en el constructor" });
  labels.push(...SS.tickLabels({ every: 1 }));

  // ---------- work: two paths through the whirl ----------
  const SW = fr('work', { x: [-0.4, 2.6], y: [-0.4, 2.6], z: [0, 0.6], grid: 0.5 });
  const gWF = asm('wField', root, { title: "El campo F = ⟨−y, x⟩", sub: "tenue, como referencia" });
  field(SW, gWF, grid(0, 2.4, 0.6, (x, y) => Math.hypot(x, y) > 0.1), whirl, { scale: FS, name: 'F', r: 0.012, head: 0.09, headR: 0.04 });
  const gWA = asm('wArc', root, { title: "A lo largo del arco", sub: "F siempre apunta a lo largo de él: W = 2π" });
  spaceCurve(SW, gWA, t => [...M.QC(t), 0.03], 0, Math.PI / 2, { n: 60, pal: 'red', r: 0.03, name: "Arco" });
  const wA = { p: ball(gWA, { pal: 'red', r: 0.09, name: "Punto" }), F: vec3(gWA, 'blue', { name: 'F' }), T: vec3(gWA, 'red', { r: 0.06, head: 0.24, headR: 0.1, name: "F · T, a lo largo de la trayectoria" }) };
  const gWS = asm('wSeg', root, { title: "A lo largo del segmento recto", sub: "solo una parte de F apunta a lo largo de él: W = 4" });
  spaceCurve(SW, gWS, t => [...M.SEG(t), 0.03], 0, 1, { n: 4, pal: 'ink', r: 0.03, name: "Segmento" });
  const wS = { p: ball(gWS, { r: 0.09, name: "Punto" }), F: vec3(gWS, 'blue', { name: 'F' }), T: vec3(gWS, 'ink', { r: 0.06, head: 0.24, headR: 0.1, name: "F · T, a lo largo de la trayectoria" }) };
  labels.push(...SW.tickLabels({ every: 1 }), { cls: 'mark', html: '(2, 0)', at: () => SW.P(2, 0, 0).add(V(0.35, -0.2, 0)) }, { cls: 'mark', html: '(0, 2)', at: () => SW.P(0, 2, 0).add(V(-0.1, 0.3, 0)) });

  // ---------- cons: a potential surface ----------
  const SC = fr('cons', { x: [0, 2.4], y: [0, 1.8], z: [0, 3.6], grid: 0.5 });
  const gCS = asm('cPhi', root, { title: "El potencial φ = xy", sub: "dibujado como una superficie: F = ⟨y, x⟩ es su gradiente" });
  graph(SC, gCS, M.PHI, [0, 2.2], [0, 1.6], { n: 24, mesh: 6, opacity: 0.4 });
  const gCP = asm('cPaths', root, { title: "Tres trayectorias de (0, 0) a (2, 1)", sub: "el trabajo de cada una es la subida que hace sobre φ: 2" });
  const riders = M.PATHS.map((p, i) => {
    const pal = ['red', 'blue', 'ink'][i];
    spaceCurve(SC, gCP, t => [...p.r(t), 0.02], 0, 1, { n: 80, pal, tone: 'mid', r: 0.018, name: `Trayectoria: ${p.name}` });
    spaceCurve(SC, gCP, t => { const [x, y] = p.r(t); return [x, y, M.PHI(x, y)]; }, 0, 1, { n: 80, pal, r: 0.03, name: `Elevada: ${p.name}` });
    return { p, m: ball(gCP, { pal, r: 0.09, name: "Persona" }) };
  });
  const gCE = asm('cEnds', root, { title: "Los extremos", sub: "φ(2, 1) − φ(0, 0) = 2 − 0" });
  putAt3(SC, ball(gCE, { r: 0.1, name: "Inicio" }), [0, 0, 0]); putAt3(SC, ball(gCE, { r: 0.1, name: "Extremo" }), [...M.END, M.DPHI]);
  { const r = rod3(gCE, { pal: 'dark', tone: 'lo', r: 0.012, name: "Altura 2" }); setRod3(SC, r, [...M.END, 0], [...M.END, M.DPHI]); }
  labels.push(...SC.tickLabels({ every: 1 }), { cls: 'mark', html: "φ = 2", at: () => SC.P(...M.END, M.DPHI).add(V(0.4, 0.2, 0)) });

  // ---------- green: paddle wheels and the edge ----------
  const SG = fr('green', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 0.6], grid: 0.6 });
  const gGD = asm('gDisk', root, { title: "El disco D", sub: "radio 2: área 4π" });
  sheet(SG, gGD, (r, t) => [r * Math.cos(t), r * Math.sin(t), 0.005], [0, M.RG], [0, 2 * Math.PI], { n: 24, mesh: 0, pal: 'blue', opacity: 0.15, name: "Disco" });
  const gGW = asm('gWheels', root, { title: "Ruedas de paletas", sub: "cada una gira a rot F / 2 = 1 radián por segundo" });
  const wheels = grid(-1.5, 1.5, 0.75, (x, y) => Math.hypot(x, y) < 1.8).map(([x, y]) => {
    const g = new THREE.Group(); gGW.add(g); g.position.copy(SG.P(x, y, 0.08));
    for (let k = 0; k < 2; k++) { const m = rod3(g, { pal: 'blue', r: 0.022, name: "Paleta" }); m.position.set(0, 0, 0); m.scale.set(1, 0.5, 1); m.rotation.set(0, 0, Math.PI / 2); m.rotateX(k * Math.PI / 2); }
    return g;
  });
  const gGC = asm('gEdge', root, { title: "El borde C, en sentido antihorario", sub: "∮ F · dr = 8π: la circulación" });
  spaceCurve(SG, gGC, t => [M.RG * Math.cos(t), M.RG * Math.sin(t), 0.03], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'red', r: 0.035, name: 'C' });
  const edgeDots = Array.from({ length: 8 }, () => vec3(gGC, 'red', { r: 0.04, head: 0.26, headR: 0.11, name: "Dirección del recorrido" }));
  labels.push(...SG.tickLabels({ every: 1 }));

  return {
    labels,
    update(s) {
      // field: rotate every particle by the clock (angular speed 1)
      parts.forEach(({ r, a0, m }) => putAt3(SF, m, [r * Math.cos(a0 + s.field), r * Math.sin(a0 + s.field), 0.05]));
      // scalar: build the fence along C, then take it down
      { sv.k = Math.max(s.scalar, 0.01); fence.set(); const [x, y] = M.QC(sv.k * Math.PI / 2); setRod3(SS, sPost, [x, y, 0], [x, y, M.FENCE(x, y)]); }
      // work: a point on each path, F there, and the part of F along the path
      { const t = s.work, [x, y] = M.QC(t * Math.PI / 2), F = M.W(x, y), T = M.QD(t * Math.PI / 2).map(v => v / M.RQ);
        putAt3(SW, wA.p, [x, y, 0.06]); setVec3(SW, wA.F, [x, y, 0.08], [...F, 0], FS * 1.6); const d = F[0] * T[0] + F[1] * T[1]; setVec3(SW, wA.T, [x, y, 0.1], [T[0] * d, T[1] * d, 0], FS * 1.6);
        const [a, b] = M.SEG(t), G = M.W(a, b), U = [-1 / Math.SQRT2, 1 / Math.SQRT2], e = G[0] * U[0] + G[1] * U[1];
        putAt3(SW, wS.p, [a, b, 0.06]); setVec3(SW, wS.F, [a, b, 0.08], [...G, 0], FS * 1.6); setVec3(SW, wS.T, [a, b, 0.1], [U[0] * e, U[1] * e, 0], FS * 1.6); }
      // cons
      riders.forEach(({ p, m }) => { const [x, y] = p.r(s.cons); putAt3(SC, m, [x, y, M.PHI(x, y)]); });
      // green: wheels turn at 1 rad/s; arrows ride the edge at 1 rad/s too
      wheels.forEach(g => { g.rotation.y = s.green; });
      edgeDots.forEach((a, k) => { const t = s.green + k * Math.PI / 4; setVec3(SG, a, [M.RG * Math.cos(t), M.RG * Math.sin(t), 0.06], [-Math.sin(t), Math.cos(t), 0], 0.3); });
    },
  };
}
