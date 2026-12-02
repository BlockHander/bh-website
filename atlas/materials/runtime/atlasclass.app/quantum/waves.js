// Quantum kit: what every chapter of quantum mechanics draws with, on top of the engine's parts and calculus's graph
// paper. Labels (a fixed mark, a live one), fades, small hand-placed spheres, dashed lines, a photon's wave train,
// and a complex wave drawn as a helix (real part up, imaginary part toward the reader), so ψ's phase can be seen turning.
import * as THREE from 'three';
import { part, lines, liveTube, shadeMat, TONE, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

const TAU = Math.PI * 2;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade in and out at both ends of a stretch u ∈ [0, 1]
const sm = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
export const ends = (u, e = 0.08) => sm(0, e, u) * (1 - sm(1 - e, 1, u));
export const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const sci = (x, n = 2) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return `${m.toFixed(n).replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };

const ball = new THREE.SphereGeometry(1, 18, 12);
// a small sphere placed by hand each frame (never by the explode springs)
export const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a dashed line between two world points
export function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a photon: a short wave train along dir (in the x–y plane), ending at head. set(head, dir, len, lam, ph)
export function photon(parent, pal, name, { n = 90, r = 0.03, amp = 0.2 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), side = V();
  m.set = (head, dir, len, lam, ph = 0, a = amp) => {
    side.set(-dir.y, dir.x, 0);
    for (let i = 0; i <= n; i++) {
      const s = i / n, env = Math.sin(Math.PI * s) ** 2, back = (1 - s) * len;
      pts[i].copy(head).addScaledVector(dir, -back).addScaledVector(side, a * env * Math.sin(TAU * back / lam + ph));
    }
    geo.update(pts);
  };
  return m;
}
// a complex function along a board's x-axis as a helix: x → board x, Re → board y, Im → toward the reader (z).
// set(fn, a, b) with fn(x) → [re, im]; sz: world units per unit of Im
// lift: how far in front of the paper the helix's axis floats (so its back half is not hidden by the board)
export function helix(B, parent, { n = 240, r = 0.03, pal = 'red', tone = 'hi', name = 'ψ', sz = B.uy, lift = 0.05 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (fn, a, b) => {
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, [re, im] = fn(x); pts[i].copy(B.P(x, Math.min(Math.max(re, B.y0), B.y1), lift + im * sz)); }
    geo.update(pts);
  };
  return m;
}
// level lines: a rung at height E across [a, b] on board B (a flat bar standing slightly off the paper)
export function rungs(B, parent, list, { pal = 'dark', tone = 'mid', name = 'Level', r = 0.018 } = {}) {
  return list.map(([E, a, b, nm]) => {
    const p = B.P(a, E, 0.04), q = B.P(b, E, 0.04);
    return part(parent, new THREE.CylinderGeometry(r, r, q.x - p.x, 8), { pal, tone, name: nm || name, pos: [(p.x + q.x) / 2, p.y, p.z], rot: [0, 0, Math.PI / 2] });
  });
}

// many small copies of one shape, placed by hand each frame (electron clouds, beams of atoms): begin(), put(x, y, z, s), end()
const P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion();
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, r = 6 } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); };
  return m;
}
