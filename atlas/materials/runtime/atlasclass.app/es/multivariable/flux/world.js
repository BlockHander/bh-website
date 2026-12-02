// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the field or the surface, red what the page measures (the patch and its normal, the flux, the
// boundary's circulation); ink is structure.
//   spiral  S = ⟨x − y, x + y, 0⟩: particles spiral out (divergence) while a paddle wheel turns (curl) (7.1)
//   surf    the paraboloid ⟨u cos θ, u sin θ, u²⟩, one patch and r_u, r_θ, r_u × r_θ (7.2)
//   flux    F = ⟨x, y, z⟩ through the sphere of radius 2 (opener, 7.3)
//   stokes  caps of every height on one circle, the curl of the whirl through them, the circulation round the edge (7.4)
//   div     the same F streaming out of the ball: what leaves through the sphere is made inside (7.5)
import * as THREE from 'three';
import { frame, sheet, spaceCurve, field, vec3, setVec3, ball, putAt3, rod3, setRod3 } from '../space.js';
import * as M from './model.js';

export const AT = { spiral: [0, 0, 0], surf: [16, 0, 0], flux: [32, 0, 0], stokes: [48, 0, 0], div: [64, 0, 0] };
const grid = (a, b, h, keep = () => true) => { const out = []; for (let x = a; x <= b + 1e-9; x += h) for (let y = a; y <= b + 1e-9; y += h) if (keep(x, y)) out.push([+x.toFixed(3), +y.toFixed(3)]); return out; };
// n points spread evenly over the unit sphere
const fib = n => Array.from({ length: n }, (_, i) => { const z = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - z * z), a = i * Math.PI * (3 - Math.sqrt(5)); return [r * Math.cos(a), r * Math.sin(a), z]; });
const wheel = (S, parent, at) => {
  const g = new THREE.Group(); parent.add(g); g.position.copy(S.P(...at));
  for (let k = 0; k < 2; k++) { const m = rod3(g, { pal: 'blue', r: 0.024, name: "Paleta" }); m.scale.set(1, 0.6, 1); m.rotation.set(0, 0, Math.PI / 2); m.rotateX(k * Math.PI / 2); }
  return g;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });

  // ---------- spiral: divergence and curl ----------
  const SD = fr('spiral', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 1.2], grid: 0.6 });
  const gDA = asm('dArrows', root, { title: "El campo en espiral S = ⟨x − y, x + y, 0⟩", sub: "se expande y gira a la vez" });
  field(SD, gDA, grid(-2.1, 2.1, 0.6, (x, y) => Math.hypot(x, y) > 0.1).map(([x, y]) => [x, y, 0.02]), (x, y) => M.SP(x, y), { scale: 0.15, name: 'S' });
  const gDF = asm('dFlow', root, { title: "Arrastradas por S", sub: "las partículas se alejan en espiral: una divergencia de 2 significa que el área crece" });
  const parts = Array.from({ length: 30 }, (_, i) => ({ ph: M.frac(Math.sin(i * 78.233) * 4375.85), a0: 2 * Math.PI * M.frac(Math.sin(i * 12.9898) * 43758.5453), m: ball(gDF, { pal: 'red', r: 0.07, name: "Partícula" }) }));
  const gDW = asm('dWheel', root, { title: "Una rueda de paletas y el rotacional", sub: "rot S = ⟨0, 0, 2⟩: la rueda gira a 1 radián por segundo" });
  const WAT = [1.2, -1.2, 0.1];
  const wh = wheel(SD, gDW, WAT);
  { const a = vec3(gDW, 'blue', { name: "rot S" }); setVec3(SD, a, WAT, M.CURL_S, 0.45); }
  labels.push(...SD.tickLabels({ every: 1 }), { cls: 'mark', html: "rot S", at: () => SD.P(WAT[0], WAT[1], 1.05).add(new THREE.Vector3(0.3, 0, 0)) });

  // ---------- surf: a parametric surface ----------
  const SU = fr('surf', { unit: 2, x: [-1.2, 1.2], y: [-1.2, 1.2], z: [0, 1.3], grid: 0.4, ticks: 0.5 });
  const gPS = asm('pSurf', root, { title: "r(u, θ) = ⟨u cos θ, u sen θ, u²⟩", sub: "el paraboloide z = x² + y² para u ≤ 1: área π(5√5 − 1)/6" });
  sheet(SU, gPS, M.PR, [0, 1], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.45, name: "Paraboloide" });
  const gPP = asm('pPatch', root, { title: "Un trozo", sub: "un pequeño rectángulo de u por θ, llevado sobre la superficie" });
  const DU = 0.2, DT = Math.PI / 6, pv = { u: 0.5, t: 0 };
  const patch = sheet(SU, gPP, (a, b) => { const [x, y, z] = M.PR(pv.u + a * DU, pv.t + b * DT); return [x, y, z + 0.015]; }, [0, 1], [0, 1], { n: 6, mesh: 0, pal: 'red', opacity: 0.9, name: "Trozo" });
  const gPV = asm('pVecs', root, { title: "r_u, r_θ y r_u × r_θ", sub: "el trozo es casi un paralelogramo: área |r_u × r_θ| Δu Δθ" });
  const vU = vec3(gPV, 'ink', { name: "r_u" }), vT = vec3(gPV, 'ink', { name: "r_θ" }), vN = vec3(gPV, 'red', { name: "r_u × r_θ" });
  labels.push(...SU.tickLabels({ every: 1 }));

  // ---------- flux: out through a sphere ----------
  const SX = fr('flux', { x: [-2.6, 2.6], y: [-2.6, 2.6], z: [-2.6, 2.6], grid: 0, floor: false });
  const gXS = asm('xSphere', root, { title: "La esfera de radio 2", sub: "área 16π; normal exterior n" });
  sheet(SX, gXS, M.SR, [0, Math.PI], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.35, name: "Esfera" });
  const gXA = asm('xArrows', root, { title: "F = ⟨x, y, z⟩ sobre la esfera", sub: "apunta directo hacia afuera, con longitud 2: F · n = 2" });
  field(SX, gXA, fib(36).map(p => p.map(v => v * M.RS)), (x, y, z) => M.RADIAL(x, y, z), { pal: 'blue', scale: 0.32, r: 0.022, head: 0.16, headR: 0.07, name: 'F' });
  const gXP = asm('xPatch', root, { title: "Un trozo de la esfera", sub: "flujo a través de él: F · n por su área" });
  const xv = { p: 1, t: 0 }, DP = 0.32, DT2 = 0.4;
  const xpatch = sheet(SX, gXP, (a, b) => M.SR(xv.p + a * DP, xv.t + b * DT2).map(v => v * 1.01), [0, 1], [0, 1], { n: 6, mesh: 0, pal: 'red', opacity: 0.95, name: "Trozo" });
  const xN = vec3(gXP, 'red', { name: 'n' });
  labels.push(...SX.tickLabels({ every: 1, skip: { x: [-1, 1], y: [-1, 1], z: [-1, 1] } }));

  // ---------- stokes: caps on one circle ----------
  const SK = fr('stokes', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 2.6], grid: 0.6 });
  const kv = { k: 1 };
  const gKC = asm('kCap', root, { title: "Una superficie S con la circunferencia como borde", sub: "plana, abombada o un hemisferio completo: cualquiera sirve" });
  const cap = sheet(SK, gKC, (r, t) => M.CAP(kv.k, r, t), [0, M.RC], [0, 2 * Math.PI], { n: 32, mesh: 8, opacity: 0.45, name: "Tapa" });
  const gKU = asm('kCurl', root, { title: "rot F = ⟨0, 0, 2⟩", sub: "el rotacional del remolino ⟨−y, x, 0⟩, directo hacia arriba a través de la superficie" });
  const curlAt = grid(-1.4, 1.4, 0.7, (x, y) => Math.hypot(x, y) < 1.7);
  const curls = curlAt.map(() => vec3(gKU, 'blue', { r: 0.03, head: 0.2, headR: 0.08, name: "rot F" }));
  const gKE = asm('kEdge', root, { title: "El borde C, en sentido antihorario visto desde arriba", sub: "∮ F · dr = 8π" });
  spaceCurve(SK, gKE, t => [M.RC * Math.cos(t), M.RC * Math.sin(t), 0.02], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'red', r: 0.035, name: 'C' });
  const edge = Array.from({ length: 6 }, () => vec3(gKE, 'red', { r: 0.04, head: 0.26, headR: 0.11, name: "Dirección del recorrido" }));
  labels.push(...SK.tickLabels({ every: 1 }));

  // ---------- div: the ball ----------
  const SV = fr('div', { x: [-2.6, 2.6], y: [-2.6, 2.6], z: [-2.6, 2.6], grid: 0, floor: false });
  const gVB = asm('vBall', root, { title: "La bola de radio 2 y su superficie", sub: "volumen 32π/3" });
  sheet(SV, gVB, M.SR, [0, Math.PI], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.22, name: "Esfera" });
  const gVF = asm('vFlow', root, { title: "Saliendo en chorro con F = ⟨x, y, z⟩", sub: "div F = 3 en todo el interior: cada pedacito de la bola produce 3 por unidad de volumen" });
  const dirs = fib(48);
  const motes = dirs.map((d, i) => ({ d, ph: (i * 0.618) % 1, m: ball(gVF, { pal: 'red', r: 0.07, name: "Partícula" }) }));
  labels.push(...SV.tickLabels({ every: 1, skip: { x: [-1, 1], y: [-1, 1], z: [-1, 1] } }));

  return {
    labels,
    update(s) {
      // spiral: r = R0·e^(age), θ = θ0 + age; each particle reborn near the center when it leaves
      parts.forEach(p => { const age = M.frac(p.ph + s.spiral / M.LIFE) * M.LIFE, r = M.R0 * Math.exp(age), a = p.a0 + age; putAt3(SD, p.m, [r * Math.cos(a), r * Math.sin(a), 0.06]); });
      wh.rotation.y = s.spiral;
      // surf
      { pv.u = s.surfU; pv.t = s.surfT; patch.set(); const u = pv.u + DU / 2, t = pv.t + DT / 2, p = M.PR(u, t);
        setVec3(SU, vU, p, M.PRu(u, t), 0.45); setVec3(SU, vT, p, M.PRt(u, t), 0.45 / Math.max(u, 0.3)); setVec3(SU, vN, p, M.PN(u, t), 0.55 / Math.max(M.norm(M.PN(u, t)), 0.4)); }
      // flux
      { xv.p = s.fluxP; xv.t = s.fluxT; xpatch.set(); const p = M.SR(xv.p + DP / 2, xv.t + DT2 / 2); setVec3(SX, xN, p, p, 0.45); }
      // stokes
      { kv.k = s.stokes; cap.set(); curlAt.forEach(([x, y], i) => { const z = M.CAP(kv.k, Math.hypot(x, y), 0)[2]; setVec3(SK, curls[i], [x, y, z], M.CURL_S, 0.3); });
        edge.forEach((a, i) => { const t = s.spin + i * Math.PI / 3; setVec3(SK, a, [M.RC * Math.cos(t), M.RC * Math.sin(t), 0.06], [-Math.sin(t), Math.cos(t), 0], 0.3); }); }
      // div
      motes.forEach(p => { const age = M.frac(p.ph + s.div / M.LIFE) * M.LIFE, r = M.R0 * Math.exp(age); putAt3(SV, p.m, p.d.map(v => v * r)); });
    },
  };
}
