// Earth and space kit (middle school): the shapes every chapter of this book draws with. A ball lit on one side (the
// Earth, the Moon, a planet, half in sunlight and half in night), a cross-section slab, fixed and moving tubes, a
// polyline to move things along, labels, and a seeded random sequence. Paper solids only (shadeMat via part); flat
// colours from COLOR. Chapters reach it as ../earth.js.
import * as THREE from 'three';
import { part, shadeMat, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
export const D2R = Math.PI / 180;
// an HTML label at a world point
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame (never by the explode springs)
export const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// fade in and out at the ends of a 0…1 run
export const ends = (u, e = 0.08) => Math.max(0, Math.min(1, u / e, (1 - u) / e));
// a polygon in the x-y plane (a cross-section), extruded `depth` along z and centered on z = 0
export const slab = (pts, depth) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2); };
// a fixed tube through world points
export const tube = (parent, pts, { r = 0.03, pal = 'dark', tone = 'mid', name, closed = false } = {}) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(pts.length * 3, 16), r, 8, closed), { pal, tone, name });
// a ring (an orbit) of radius r in the x-z plane around c, tilted by `tilt` degrees about x
export function ring(parent, c, r, { tilt = 0, n = 96, ...o } = {}) {
  const t = tilt * D2R, pts = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI;
    return V(c.x + r * Math.cos(a), c.y - r * Math.sin(a) * Math.sin(t), c.z + r * Math.sin(a) * Math.cos(t)); });
  return tube(parent, pts, { r: 0.02, pal: 'dark', tone: 'lo', ...o, closed: true });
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
export const seeded = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;

// a ball half in light: a paper hemisphere facing the light and a dark one facing away. face(dir) turns the
// lit side toward a direction (a Vector3, the way to the Sun). Returns the group; its parts are named.
const HEMI = new Map();
const hemi = r => { if (!HEMI.has(r)) HEMI.set(r, new THREE.SphereGeometry(r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2)); return HEMI.get(r); };
export function litBall(parent, r, { name = "Quả bóng", day = 'paper', night = 'ink', pos = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const a = part(g, hemi(r), { pal: day, tone: 'mid', name: `${name}, phía ban ngày` }), b = part(g, hemi(r), { pal: night, tone: 'mid', name: `${name}, phía ban đêm` });
  b.rotation.x = Math.PI; a.userData.home = b.userData.home = null;
  const up = V(0, 1, 0), q = new THREE.Quaternion();
  g.face = dir => { q.setFromUnitVectors(up, dir.clone().normalize()); a.quaternion.copy(q); b.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI)); };
  g.face(V(-1, 0, 0));
  return g;
}

// sunlight: a few parallel rays (flat dashed lines) toward +x from x = a to x = b, at heights ys, depth z
export function rays(parent, a, b, ys, z = 0, color = COLOR.lo) {
  const seg = []; for (const y of ys) for (let x = a; x < b - 1e-9; x += 0.5) seg.push(x, y, z, Math.min(x + 0.3, b), y, z);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color })); l.userData = { noEdge: true }; parent.add(l); return l;
}
// a see-through solid (a cutaway, a shadow, an air mass)
export const ghost = (pal, opacity = 0.35) => shadeMat(pal, { opacity });
