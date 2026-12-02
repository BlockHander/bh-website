// Earth and Space Science kit: the small shapes every chapter of this book draws with, so its figures read as one
// book. Cross-sections are slabs (a 2-D outline extruded toward the camera), bodies in space are paper spheres,
// orbits are thin ink rings, and anything that moves is placed every frame (home = null, so the explode springs
// leave it alone). Everything here is built once; update functions only move, scale and show.
import * as THREE from 'three';
import { part, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
export const TAU = 2 * Math.PI, D2R = Math.PI / 180;
// an HTML label at a world point
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame (never by the explode springs)
export const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// fade in and out at the ends of a 0…1 run
export const ends = (u, e = 0.08) => Math.max(0, Math.min(1, u / e, (1 - u) / e));
// a polygon in the x-y plane, extruded `depth` along z and centred on z = 0
export const slab = (pts, depth) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
// an annulus (inner r0, outer r1) or a disc (r0 = 0), extruded `depth` toward the camera: a cut through a sphere
export function ring(r0, r1, depth, seg = 72, a0 = 0, a1 = TAU) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false);
  if (r0 > 0) { if (a1 - a0 >= TAU - 1e-6) { const h = new THREE.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h); } else s.absarc(0, 0, r0, a1, a0, true); }
  else if (a1 - a0 < TAU - 1e-6) s.lineTo(0, 0);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: seg }).translate(0, 0, -depth / 2);
}
// a fixed tube through world points
export const tube = (parent, pts, { r = 0.03, pal = 'dark', tone = 'mid', name, closed = false } = {}) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(pts.length * 3, 24), r, 8, closed), { pal, tone, name });
// an orbit: points of an ellipse (semi-major a, eccentricity e) with the focus at the origin, in the x-z plane
// unless flat (x-y plane, facing the camera)
export const ellipsePts = (a, e, n = 128, flat = false) => [...Array(n)].map((_, i) => {
  const E = TAU * i / n, x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  return flat ? V(x, y, 0) : V(x, 0, -y);
});
// a thin dashed line between two world points, moved with .set(a, b)
export function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a polyline with arc-length lookup: at(u, out) for u in 0…1
export function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L.at(-1) || 1;
  return { pts, len: tot, at(u, out) {
    const s = Math.min(Math.max(u, 0), 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < s) i++;
    const k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return out.copy(pts[i - 1]).lerp(pts[i], k);
  } };
}
// a seeded pseudo-random sequence, so a figure is the same every load
export const prng = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
