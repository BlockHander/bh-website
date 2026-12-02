// Art and Music 6–8 kit: the small shapes every chapter of this book draws with, so its figures read as one book.
// Paper tiles and slabs, transparent films laid over a tile (a tint, a shade, a value step: a real blend of the
// palette), flat cut-outs (a wheel's segments, a silhouette), blocks sized every frame (a beat, a section of a song),
// ribbons rewritten in place (a melody's contour, a perspective line), and the labels. Music notation and the keyboard
// come from AP Music Theory's kit (../staff.js, ../theory.js, ../score.js, copied in by tools/build.mjs).
// Every motion is a pure function of a loop's time, so every loop closes.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from './engine/parts.js';

export { V };
export const TAU = Math.PI * 2;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
// fade in and out at a run's two ends, so the wrap is invisible
export const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// labels: a fixed one, and a live one whose text (and place: null hides it) is read every frame
export const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });

// a solid that stays where it is built (and springs out by ex when its assembly opens)
export const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat, rot } = {}) => part(parent, box(w, h, d, Math.min(0.05, d / 3)), { pal, tone, name, pos, ex, mat, rot });
// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
export const setO = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.004; };
// a swatch: an opaque tile with films over it, in a group; layers [[pal, opacity], …], the first opaque. g.films[i] can be re-set
export function swatch(parent, w, h, pos, layers, { name, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  part(g, box(w, h, 0.14, 0.04), { pal: layers[0][0], tone, name });
  g.films = layers.slice(1).map(([pal, o], i) => { const m = part(g, box(w * 0.999, h * 0.999, 0.03, 0.02), { pal, tone: 'faint', name, pos: [0, 0, 0.09 + 0.035 * i], mat: fader(pal, o) }); setO(m, o); return m; });
  return g;
}
// a flat shape cut out of paper (a polygon of [x, y]), given depth and centred on z
export const cut = (poly, depth, bevel = 0.04) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 }).translate(0, 0, -depth / 2);
// a ring segment from angle a0 to a1 between radii r0 and r1
export const arcPoly = (r0, r1, a0, a1, n = 16) => [...Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r1 * Math.cos(a), r1 * Math.sin(a)]; }),
  ...Array.from({ length: n + 1 }, (_, i) => { const a = a1 - (a1 - a0) * i / n; return [r0 * Math.cos(a), r0 * Math.sin(a)]; })];

// a unit block moved and sized every frame (a beat, a section, a bar of a chart)
const UNIT = new THREE.BoxGeometry(1, 1, 1);
export function block(parent, pal, name, { tone = 'mid', ex } = {}) { const m = part(parent, UNIT, { pal, tone, name, ex }); m.userData.home = null; return m; }
export const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// recolour every mesh in a group (a note lighting red as it sounds)
const mats = {};
export const paint = (g, pal) => { const m = mats[pal] ||= shadeMat(pal); g.traverse(o => { if (o.isMesh) o.material = m; }); };

// a rod between two points, re-set every frame (a perspective line, a ray to the eye)
const ROD = cyl(1, 1, 10);
export function rod(parent, { r = 0.03, pal = 'ink', tone = 'hi', name = "Đường thẳng" } = {}) { const m = part(parent, ROD, { pal, tone, name }); m.userData.home = null; m.userData.r = r; return m; }
const UP = V(0, 1, 0), D = V();
export function setRod(m, A, B) {
  D.subVectors(B, A); const L = D.length(); m.visible = L > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(D, 0.5); m.scale.set(m.userData.r, L, m.userData.r); m.quaternion.setFromUnitVectors(UP, D.divideScalar(L));
}
// a ribbon through a list of points (a melody's contour, a ridge), rewritten in place; set(points) takes Vector3s
export function ribbon(parent, { n = 64, r = 0.07, pal = 'red', tone = 'hi', name = "Đường thẳng" } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return { m, set(P) { m.visible = P.length > 1; if (!m.visible) return; for (let i = 0; i <= n; i++) { const t = i / n * (P.length - 1), k = Math.min(Math.floor(t), P.length - 2); pts[i].lerpVectors(P[k], P[k + 1], t - k); } geo.update(pts); } };
}
// a seeded random number generator, fixed at build (never at frame time)
export const prng = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
