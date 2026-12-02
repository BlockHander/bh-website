// Anatomy and Physiology's kit: the small solids every chapter builds with, on the engine's parts. Paper solids, ink
// edges; organs are simplified paper shapes, never realistic renderings. Colour is the chapter's (red the subject of
// the page, blue the second thing). Chapters reach this as ../body.js.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from './engine/parts.js';

export { V };
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const frac = x => x - Math.floor(x);
// fade in and out at a run's ends, so a loop closes on nothing
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// labels: a fixed one, and one whose text and place are read each frame (place null hides it)
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

const UP = V(0, 1, 0), Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
export const BALL = new THREE.SphereGeometry(1, 32, 20), TOKEN = new THREE.SphereGeometry(0.11, 14, 10);

// a box that stays where it is built (and springs out by ex when its assembly opens)
export const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat, r = 0.05 } = {}) => part(parent, box(w, h, d, r), { pal, tone, name, pos, ex, mat });
// a sphere of radius r, stretched by s
export const ball = (parent, r, pos, { pal = 'paper', tone = 'mid', name, ex, s = [1, 1, 1], mat } = {}) => { const m = part(parent, BALL, { pal, tone, name, pos, ex, mat }); m.scale.set(r * s[0], r * s[1], r * s[2]); return m; };
// a cylinder from A to B (radius r at A, r2 at B), built once
export const stick = (parent, A, B, r, { r2 = r, pal = 'paper', tone = 'mid', name, ex, mat, seg = 16 } = {}) => {
  const d = V().subVectors(B, A), m = part(parent, cyl(r, d.length(), seg, r2), { pal, tone, name, ex, mat, pos: A.clone().addScaledVector(d, 0.5).toArray() });
  m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
};
// move a unit-height cylinder (cyl(r, 1)) to run from A to B
export const setStick = (m, A, B) => { const d = V().subVectors(B, A), L = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, Math.max(L, 1e-4), 1); if (L > 1e-6) m.quaternion.setFromUnitVectors(UP, d.normalize()); };
// a tube through points, built once
export const tube = (parent, pts, r, o = {}) => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, !!o.closed), o.seg ?? 64, r, 14, !!o.closed), o);
// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
export const fade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a flat outline cut out of paper, given depth and centred on z
export const cut = (poly, depth, bevel = 0.12) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6 }).translate(0, 0, -depth / 2);
// a ring sector (r0..r1, angles a0..a1) as a polygon
export const arcPoly = (r0, r1, a0, a1, n = 40) => [...Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r1 * Math.cos(a), r1 * Math.sin(a)]; }),
  ...Array.from({ length: n + 1 }, (_, i) => { const a = a1 - (a1 - a0) * i / n; return [r0 * Math.cos(a), r0 * Math.sin(a)]; })];
// an ellipse as a polygon
export const ellipse = (rx, ry, n = 48, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);
// a point along a polyline, t in 0..1 by length
export const along = (pts, t, out) => {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { L.push(pts[i].distanceTo(pts[i - 1])); tot += L[i - 1]; }
  let d = Math.min(Math.max(t, 0), 1) * tot;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return out.lerpVectors(pts[i], pts[i + 1], Math.min(d / L[i], 1)); d -= L[i]; }
  return out.copy(pts[0]);
};

// many copies of one small solid (cells, ions, molecules): put(x, y, z, s) between begin() and end()
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8, mat } = {}) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s, sz = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, sz); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

// a person in anatomical position, front view, standing on y = 0 and facing +z: a paper figure built from rounded
// pieces, height about 9 units. Returns { group, at: named points (V) for labels and organs, parts: name → mesh }.
export function person(parent, { pos = [0, 0, 0], pal = 'paper', tone = 'lo', mat, depth = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const o = { pal, tone, mat }, parts = {};
  const add = (key, m) => { parts[key] = m; return m; };
  add('head', ball(g, 0.62, [0, 8.25, 0], { ...o, name: "Kepala", s: [0.92, 1.08, 0.95 * depth] }));
  add('neck', stick(g, V(0, 7.45, 0), V(0, 7.8, 0), 0.24, { ...o, name: "Leher" }));
  add('trunk', part(g, box(2.3, 3.0, 1.15 * depth, 0.45), { ...o, name: "Toraks dan abdomen", pos: [0, 5.85, 0] }));
  add('pelvis', part(g, box(2.1, 0.9, 1.1 * depth, 0.4), { ...o, name: "Panggul", pos: [0, 4.15, 0] }));
  for (const s of [-1, 1]) {
    const side = s < 0 ? "Benar" : "Kiri";   // the person's own right is the viewer's left
    add(`arm${s}`, stick(g, V(1.35 * s, 7.05, 0), V(1.62 * s, 5.4, 0), 0.26, { ...o, r2: 0.22, name: `Lengan atas ${side}` }));
    add(`fore${s}`, stick(g, V(1.62 * s, 5.4, 0), V(1.82 * s, 3.85, 0.05), 0.21, { ...o, r2: 0.17, name: `Lengan bawah ${side}` }));
    add(`hand${s}`, ball(g, 0.25, [1.88 * s, 3.5, 0.1], { ...o, name: `Tangan ${side}`, s: [0.7, 1.25, 0.5] }));
    add(`thigh${s}`, stick(g, V(0.55 * s, 3.95, 0), V(0.62 * s, 2.0, 0), 0.38, { ...o, r2: 0.28, name: `Paha ${side}` }));
    add(`leg${s}`, stick(g, V(0.62 * s, 2.0, 0), V(0.66 * s, 0.25, 0), 0.27, { ...o, r2: 0.19, name: `Tungkai bawah ${side}` }));
    add(`foot${s}`, ball(g, 0.3, [0.68 * s, 0.14, 0.22], { ...o, name: `Kaki ${side}`, s: [0.8, 0.45, 1.35] }));
  }
  const at = { head: V(0, 8.25, 0), chest: V(0, 6.6, 0), belly: V(0, 5.0, 0), pelvis: V(0, 4.15, 0), knee: V(0.62, 2.0, 0), foot: V(0.68, 0.14, 0.2), hand: V(1.88, 3.5, 0.1), shoulder: V(1.35, 7.05, 0), elbow: V(1.62, 5.4, 0) };
  for (const k in at) at[k].add(g.position);
  return { group: g, at, parts };
}
