// Cytology kit: the shapes every chapter of cell biology draws with, so the figures read as one book. Backing cards,
// balls and capsules (cells, vesicles, organelles, ions), translucent shells to see inside, rods and flexible strands
// (filaments, protein chains), instanced swarms (lipid heads, ions, subunits), and a phospholipid bilayer seen edge-on.
// Everything is built from parts.js solids (shadeMat palette) and COLOR lines; positions are world units.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, liveTube, TONE, V } from './engine/parts.js';

export { V };
export const TAU = Math.PI * 2;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a part that update() moves itself: the explode springs leave it alone
export const moving = m => { m.userData.home = null; return m; };
// the faint card a scene stands on
export const card = (parent, [x, y], [w, h], z = -0.6) => part(parent, box(w, h, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x, y, z] });
// a seeded generator, so a figure's "random" draws are the same every visit and every loop
export const prng = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
// a gentle wander in [−1, 1]: two sines with integer harmonics of the loop, so it closes on itself
export const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);

// ---------- solids ----------
export const ballGeo = new THREE.SphereGeometry(1, 28, 18);
export const ball = (g, pal, r, name, tone = 'mid', mat) => { const m = moving(part(g, ballGeo, { pal, tone, name, mat })); m.scale.setScalar(r); m.userData.r = r; return m; };
// scale a ball (or anything with userData.r) by k of its size, hidden when nearly gone
export const grow = (m, k) => { const r = m.userData.r ?? 1; m.scale.setScalar(Math.max(r * k, 1e-4)); m.visible = k > 0.01; };
// a translucent solid (a cell, a nucleus, a tube), so what it holds stays in view
export const glass = (pal = 'paper', opacity = 0.35) => { const m = shadeMat(pal, { opacity }).clone(); m.depthWrite = false; m.side = THREE.DoubleSide; return m; };
// a fading material of its own: m.uniforms.uOpacity.value sets it
export const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.depthWrite = false; m.uniforms.uOpacity.value = op; return m; };
// a capsule lying along x (a bacterium, a mitochondrion), length between the caps' centres
export const capsule = (g, pal, r, len, name, tone = 'mid', mat) => { const m = part(g, new THREE.CapsuleGeometry(r, len, 8, 24).rotateZ(Math.PI / 2), { pal, tone, name, mat }); return m; };
export const slab = (g, pal, [w, h, d], pos, name, tone = 'mid', mat) => part(g, box(w, h, d, Math.min(w, h, d) / 4), { pal, tone, name, pos, mat });

// ---------- rods and strands ----------
const rodGeo = new THREE.CylinderGeometry(1, 1, 1, 12), UP = V(0, 1, 0), dv = V();
export const rod = (parent, { r = 0.05, pal = 'ink', tone = 'hi', name = "Batang" } = {}) => { const m = moving(part(parent, rodGeo, { pal, tone, name })); m.userData.r = r; return m; };
export function setRod(m, A, B) {
  dv.subVectors(B, A); const len = dv.length();
  m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dv, 0.5); m.quaternion.setFromUnitVectors(UP, dv.normalize());
  const r = m.userData.r ?? 0.05; m.scale.set(r, len, r);
}
// a flexible strand: liveTube of n segments; set(fn) with fn(u in [0, 1], out) writing a point
export function strand(parent, n, r, pal, name, tone = 'hi') {
  const geo = liveTube(n, r, 10), m = moving(part(parent, geo, { pal, tone, name }));
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = fn => { for (let i = 0; i <= n; i++) fn(i / n, pts[i]); geo.update(pts); };
  m.frustumCulled = false;
  return m;
}

// ---------- swarms: up to n copies of one small solid, put() between begin() and end() each frame ----------
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z = 0, s = 1, q = Q0) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

// ---------- membranes ----------
// a phospholipid bilayer lying in the xz plane at height o[1], seen edge-on from the front: heads (hydrophilic) on both
// faces, two tails each (hydrophobic) pointing in. holes: [[x, z, r]] left empty for proteins (a function of t when
// they move). pick(l) may return a palette name for a lipid (a red one to follow), set(t) poses it.
const headGeo = new THREE.SphereGeometry(0.13, 12, 8), tailGeo = cyl(0.032, 0.4, 6);
export function bilayer(parent, { o, w, d, sp = 0.3, holes = [], name = "Lapisan ganda fosfolipid", jiggle = 0, seed = 11 }) {
  const rand = prng(seed), nx = Math.round(w / sp), nz = Math.round(d / sp), n = nx * nz * 2, r = Math.hypot(w, d) / 2 + 1;
  const heads = swarm(parent, headGeo, n, { pal: 'paper', tone: 'lo', name, o, r });
  const tails = swarm(parent, tailGeo, n * 2, { pal: 'dark', tone: 'faint', name, o, r });
  const L = [];
  for (const s of [1, -1]) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++)
    L.push({ s, x: o[0] - w / 2 + (i + 0.5 + (j % 2) * 0.5) * sp - sp / 4, z: o[2] - d / 2 + (j + 0.5) * sp, ph: rand() * TAU, ph2: rand() * TAU, k: 1 + (rand() * 3 | 0) });
  const set = (t = 0) => {
    const H = typeof holes === 'function' ? holes(t) : holes;
    heads.begin(); tails.begin();
    for (const l of L) {
      const x = l.x + jiggle * Math.sin(TAU * l.k * t + l.ph), z = l.z + jiggle * Math.cos(TAU * l.k * t + l.ph2);
      if (H.some(([hx, hz, hr]) => (x - hx) ** 2 + (z - hz) ** 2 < hr * hr)) continue;
      heads.put(x, o[1] + l.s * 0.5, z);
      tails.put(x - 0.045, o[1] + l.s * 0.27, z); tails.put(x + 0.045, o[1] + l.s * 0.27, z);
    }
    heads.end(); tails.end();
  };
  set(0);
  return { heads, tails, set };
}
// a membrane drawn as a thin slab (when the lipids would be too small to see): a pale band with ink faces
export const sheet = (g, [x, y, z], [w, d], name, pal = 'base', th = 0.22) => part(g, box(w, th, d, 0.05), { pal, tone: 'lo', name, pos: [x, y, z] });
// a ring of cylinders through a membrane at height y: a channel or pore (r: ring radius)
export function barrel(parent, { at: [x, y, z], n = 6, r = 0.42, rr = 0.17, h = 1.9, pal = 'paper', name, tone = 'mid' }) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  for (let k = 0; k < n; k++) { const a = TAU * k / n; part(g, cyl(rr, h, 20), { pal, tone, name, pos: [r * Math.cos(a), 0, r * Math.sin(a)] }); }
  return g;
}
// a flat outline (a ghost, a dish, a boundary) as line segments around [x, y]: a circle of radius r
export function ring(parent, [x, y, z = 0], r, color, n = 64) {
  const seg = []; for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; seg.push(x + r * Math.cos(a), y + r * Math.sin(a), z, x + r * Math.cos(b), y + r * Math.sin(b), z); }
  return lines(parent, seg, color);
}
