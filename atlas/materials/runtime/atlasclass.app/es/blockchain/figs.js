// Blockchain kit (figures): the shapes every chapter of the subject draws with, so the figures read as one book.
// Records and blocks are paper slabs with mono text on their faces; hashes are mono strings; a machine (a hash
// function, the EVM) is a paper box; tokens (messages, coins, votes) are small blocks that update() moves along a
// polyline. Boards face the camera at +z. Labels are HTML (mono text uses the subject's code.css: .code, .val, .r, .b).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { rod, setRod } from './kit.js';
export { V, rod, setRod };

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const R = s => `<span class="r">${s}</span>`, B = s => `<span class="b">${s}</span>`;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const MAT = { red: () => shadeMat('red'), blue: () => shadeMat('blue'), paper: () => shadeMat('paper'), grey: () => shadeMat('dark'), ink: () => shadeMat('ink') };
export const moved = m => { m.userData.home = null; return m; };
export const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
export const paint = (g, mat) => g.traverse(o => { if (o.isMesh) o.material = mat; });

// a standing board for text, its face toward the camera (+z), centred at c
export const board = (parent, c, w, h, name, pal = 'board') => part(parent, box(w, h, 0.08, 0.03), { pal, tone: 'lo', name, pos: c.toArray() });
// mono text lines down from (x, y) on the plane z: html(i) gives line i (null leaves it out)
export const rows = (n, x, y, z, lh, html, cls = 'code') => Array.from({ length: n }, (_, i) => ({ cls, html: '', at: () => (html(i) === null ? null : V(x, y - i * lh, z + 0.08)), text: () => html(i) ?? '' }));
// a block of the chain: a paper slab lying on the table, header strip on top; returns the group (move or paint it whole)
export function slab(parent, at, name, { w = 3.2, d = 2.2, h = 0.5, pal = 'paper' } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, box(w, h, d, 0.05), { pal, tone: 'mid', name, pos: [0, h / 2, 0] });
  part(g, box(w * 0.92, 0.06, d * 0.34, 0.02), { pal: 'board', tone: 'lo', name: `${name}: encabezado`, pos: [0, h + 0.03, -d * 0.24] });
  return g;
}
// a machine: a paper box with a slot on each side (a hash function, a validator, the EVM)
export function machine(parent, at, name, { w = 2.6, h = 2.0, d = 2.0, pal = 'paper' } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, box(w, h, d, 0.08), { pal, tone: 'mid', name, pos: [0, h / 2, 0] });
  [-1, 1].forEach(s => part(g, box(0.06, h * 0.3, d * 0.5, 0.02), { pal: 'dark', tone: 'lo', name: `${name}: espacio`, pos: [s * (w / 2 + 0.01), h / 2, 0] }));
  return g;
}
// a token that update() moves: a small block (a message, a coin, a vote)
export function token(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) { const m = moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name })); m.visible = false; return m; }
// a coin: a short cylinder, standing like a disc on the table
export const coin = (parent, name, pal = 'paper', r = 0.42) => moved(part(parent, cyl(r, 0.14, 32), { pal, tone: 'mid', name }));
// a link between two points, an ink rod
export const link = (parent, a, b, name = "Vínculo", pal = 'dark', r = 0.045) => { const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, a, b); return m; };
// a solid with its own fading material
export function fader(parent, geo, pal, name, opts = {}) {
  const mat = shadeMat(pal, { opacity: 0.999 });
  const m = moved(part(parent, geo, { pal, name, mat, ...opts }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  return m;
}
// a point a fraction u of the way along a polyline
const polyLen = pts => pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);
export function along(pts, u, out = V()) {
  let d = Math.min(Math.max(u, 0), 1) * polyLen(pts);
  for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); if (d <= l || i === pts.length - 2) return out.lerpVectors(pts[i], pts[i + 1], l ? Math.min(d / l, 1) : 0); d -= l; }
  return out.copy(pts[0]);
}
// a hex string split into n lines (a 64-digit digest as 4 × 16)
export const hexLines = (hex, n) => Array.from({ length: n }, (_, i) => hex.slice(i * hex.length / n, (i + 1) * hex.length / n));
// many copies of one small solid (the 256 bits of a digest, a field of points): an InstancedMesh refilled each frame
// with begin(), put(x, y, z, s), end(). One mesh per colour, so a lit bit is a different mesh, not a different material.
import { TONE } from './engine/parts.js';
const M4 = new THREE.Matrix4(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), Q0 = new THREE.Quaternion();
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, r = 12 } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
