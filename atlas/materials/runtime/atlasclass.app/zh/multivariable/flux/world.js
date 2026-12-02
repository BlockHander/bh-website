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
  for (let k = 0; k < 2; k++) { const m = rod3(g, { pal: 'blue', r: 0.024, name: "叶轮" }); m.scale.set(1, 0.6, 1); m.rotation.set(0, 0, Math.PI / 2); m.rotateX(k * Math.PI / 2); }
  return g;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });

  // ---------- spiral: divergence and curl ----------
  const SD = fr('spiral', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 1.2], grid: 0.6 });
  const gDA = asm('dArrows', root, { title: "螺旋场 S = ⟨x − y, x + y, 0⟩", sub: "它同时向外扩散并旋转" });
  field(SD, gDA, grid(-2.1, 2.1, 0.6, (x, y) => Math.hypot(x, y) > 0.1).map(([x, y]) => [x, y, 0.02]), (x, y) => M.SP(x, y), { scale: 0.15, name: 'S' });
  const gDF = asm('dFlow', root, { title: "被 S 带动", sub: "粒子向外盘旋：散度为 2 表示面积在增长" });
  const parts = Array.from({ length: 30 }, (_, i) => ({ ph: M.frac(Math.sin(i * 78.233) * 4375.85), a0: 2 * Math.PI * M.frac(Math.sin(i * 12.9898) * 43758.5453), m: ball(gDF, { pal: 'red', r: 0.07, name: "质点" }) }));
  const gDW = asm('dWheel', root, { title: "小叶轮与旋度", sub: "curl S = ⟨0, 0, 2⟩：叶轮每秒转 1 弧度" });
  const WAT = [1.2, -1.2, 0.1];
  const wh = wheel(SD, gDW, WAT);
  { const a = vec3(gDW, 'blue', { name: "curl S" }); setVec3(SD, a, WAT, M.CURL_S, 0.45); }
  labels.push(...SD.tickLabels({ every: 1 }), { cls: 'mark', html: "curl S", at: () => SD.P(WAT[0], WAT[1], 1.05).add(new THREE.Vector3(0.3, 0, 0)) });

  // ---------- surf: a parametric surface ----------
  const SU = fr('surf', { unit: 2, x: [-1.2, 1.2], y: [-1.2, 1.2], z: [0, 1.3], grid: 0.4, ticks: 0.5 });
  const gPS = asm('pSurf', root, { title: "r(u, θ) = ⟨u cos θ, u sin θ, u²⟩", sub: "抛物面 z = x² + y²（u ≤ 1）：面积 π(5√5 − 1)/6" });
  sheet(SU, gPS, M.PR, [0, 1], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.45, name: "抛物面" });
  const gPP = asm('pPatch', root, { title: "一小块", sub: "一个小的 u × θ 矩形，映射到曲面上" });
  const DU = 0.2, DT = Math.PI / 6, pv = { u: 0.5, t: 0 };
  const patch = sheet(SU, gPP, (a, b) => { const [x, y, z] = M.PR(pv.u + a * DU, pv.t + b * DT); return [x, y, z + 0.015]; }, [0, 1], [0, 1], { n: 6, mesh: 0, pal: 'red', opacity: 0.9, name: "小块" });
  const gPV = asm('pVecs', root, { title: "r_u、r_θ 和 r_u × r_θ", sub: "这一小块近似是平行四边形：面积 |r_u × r_θ| Δu Δθ" });
  const vU = vec3(gPV, 'ink', { name: "r_u" }), vT = vec3(gPV, 'ink', { name: "r_θ" }), vN = vec3(gPV, 'red', { name: "r_u × r_θ" });
  labels.push(...SU.tickLabels({ every: 1 }));

  // ---------- flux: out through a sphere ----------
  const SX = fr('flux', { x: [-2.6, 2.6], y: [-2.6, 2.6], z: [-2.6, 2.6], grid: 0, floor: false });
  const gXS = asm('xSphere', root, { title: "半径为 2 的球面", sub: "面积 16π；外法向量 n" });
  sheet(SX, gXS, M.SR, [0, Math.PI], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.35, name: "球" });
  const gXA = asm('xArrows', root, { title: "球面上的 F = ⟨x, y, z⟩", sub: "它笔直向外，长度为 2：F · n = 2" });
  field(SX, gXA, fib(36).map(p => p.map(v => v * M.RS)), (x, y, z) => M.RADIAL(x, y, z), { pal: 'blue', scale: 0.32, r: 0.022, head: 0.16, headR: 0.07, name: 'F' });
  const gXP = asm('xPatch', root, { title: "球面的一小块", sub: "穿过它的通量：F · n 乘以它的面积" });
  const xv = { p: 1, t: 0 }, DP = 0.32, DT2 = 0.4;
  const xpatch = sheet(SX, gXP, (a, b) => M.SR(xv.p + a * DP, xv.t + b * DT2).map(v => v * 1.01), [0, 1], [0, 1], { n: 6, mesh: 0, pal: 'red', opacity: 0.95, name: "小块" });
  const xN = vec3(gXP, 'red', { name: 'n' });
  labels.push(...SX.tickLabels({ every: 1, skip: { x: [-1, 1], y: [-1, 1], z: [-1, 1] } }));

  // ---------- stokes: caps on one circle ----------
  const SK = fr('stokes', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 2.6], grid: 0.6 });
  const kv = { k: 1 };
  const gKC = asm('kCap', root, { title: "以这个圆为边界的曲面 S", sub: "平的、鼓起的或完整的半球面：哪一个都行" });
  const cap = sheet(SK, gKC, (r, t) => M.CAP(kv.k, r, t), [0, M.RC], [0, 2 * Math.PI], { n: 32, mesh: 8, opacity: 0.45, name: "曲面盖" });
  const gKU = asm('kCurl', root, { title: "curl F = ⟨0, 0, 2⟩", sub: "旋涡场 ⟨−y, x, 0⟩ 的旋度，笔直向上穿过曲面" });
  const curlAt = grid(-1.4, 1.4, 0.7, (x, y) => Math.hypot(x, y) < 1.7);
  const curls = curlAt.map(() => vec3(gKU, 'blue', { r: 0.03, head: 0.2, headR: 0.08, name: "curl F" }));
  const gKE = asm('kEdge', root, { title: "边界 C，从上往下看为逆时针", sub: "∮ F · dr = 8π" });
  spaceCurve(SK, gKE, t => [M.RC * Math.cos(t), M.RC * Math.sin(t), 0.02], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'red', r: 0.035, name: 'C' });
  const edge = Array.from({ length: 6 }, () => vec3(gKE, 'red', { r: 0.04, head: 0.26, headR: 0.11, name: "运动方向" }));
  labels.push(...SK.tickLabels({ every: 1 }));

  // ---------- div: the ball ----------
  const SV = fr('div', { x: [-2.6, 2.6], y: [-2.6, 2.6], z: [-2.6, 2.6], grid: 0, floor: false });
  const gVB = asm('vBall', root, { title: "半径为 2 的球和它的表面", sub: "体积 32π/3" });
  sheet(SV, gVB, M.SR, [0, Math.PI], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.22, name: "球" });
  const gVF = asm('vFlow', root, { title: "以 F = ⟨x, y, z⟩ 涌出", sub: "球内处处 div F = 3：球的每一小部分每单位体积产生 3" });
  const dirs = fib(48);
  const motes = dirs.map((d, i) => ({ d, ph: (i * 0.618) % 1, m: ball(gVF, { pal: 'red', r: 0.07, name: "质点" }) }));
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
