// The literature kit, shared by every chapter of AP English Literature (at runtime ../text.js): the shapes a text
// takes in the figures. A passage is a leaf of paper whose lines are thin raised bars, as long as the real lines;
// a line that matters can be marked (red, or blue for a second thing). Characters, narrators and readers are paper
// pawns. Plus the small solids every chapter moves: swarms of copies, blocks sized each frame, fading materials, arcs.
import * as THREE from 'three';
import { part, box, shadeMat, TONE, V } from './engine/parts.js';

export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
export const lerp = (a, b, t) => a + (b - a) * t;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });

const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
// many copies of one small solid (pawns, tokens, words): put(x, y, z, s) between begin() and end()
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

// people as pawns (a body and a head standing on y): characters, narrators, readers
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
export function pawns(parent, n, { pal = 'paper', name = 'Character', o, r } = {}) {
  const b = swarm(parent, BODY, n, { pal, tone: 'lo', name, o, r }), h = swarm(parent, HEAD, n, { pal, tone: 'lo', name, o, r });
  return { begin() { b.begin(); h.begin(); }, put(x, y, z, s = 1) { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); }, end() { b.end(); h.end(); } };
}
// one pawn as two parts, for a character that is its own assembly (opens, lights, moves as one)
export function pawn(parent, { pal = 'paper', name = 'Character', pos = [0, 0, 0], s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  part(g, BODY, { pal, tone, name, pos: [0, 0.22, 0] }); part(g, HEAD, { pal, tone, name, pos: [0, 0.56, 0] });
  return g;
}

export const TOKEN = new THREE.SphereGeometry(0.11, 14, 10);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized by update (place it with place())
export function block(parent, pal, name, { opacity = 1, tone = 'mid', ex } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, ex, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
export const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
export const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
export const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a point along the arc from A to B, lifted by h at its middle and brought forward by fz
export const arcAt = (A, B, h, fz, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t) + fz * 4 * t * (1 - t));

// A leaf: a page standing upright (facing +z) with one bar per line of text, each as long as that line (lens: the
// lines' lengths in characters, or 0 for a stanza break). width is the longest line's length in world units.
// Returns { group, bars, at(i) → the world point at line i's right end, mark(i, pal) → colour a line ('paper' clears it) }.
export function leaf(parent, lens, { pos = [0, 0, 0], width = 5, gap = 0.34, name = 'The passage', lineName = i => `Line ${i + 1}`, pad = 0.5 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const most = Math.max(...lens), h = lens.length * gap + 2 * pad, w = width + 2 * pad;
  part(g, box(w, h, 0.12, 0.03), { pal: 'paper', tone: 'lo', name, pos: [0, h / 2, 0] });
  const mats = {}, mat = pal => mats[pal] ??= shadeMat(pal);
  const bars = lens.map((n, i) => {
    if (!n) return null;
    const L = width * n / most, y = h - pad - (i + 0.5) * gap;
    const b = part(g, box(L, gap * 0.36, 0.06, 0.01), { pal: 'base', tone: 'lo', name: lineName(i), pos: [-width / 2 + L / 2, y, 0.08] });
    b.userData.L = L; return b;
  });
  return {
    group: g, bars, height: h,
    at: i => { const b = bars[i]; return b ? g.localToWorld(V(b.position.x + b.userData.L / 2 + 0.25, b.position.y, 0.1)) : g.localToWorld(V(0, h / 2, 0)); },
    mark(i, pal = 'red') { const b = bars[i]; if (b) b.material = mat(pal === 'paper' ? 'base' : pal); },
  };
}
