// The Reading and Writing 3–5 kit, shared by every chapter (at runtime ../ela.js): the shapes words and texts take in
// the figures. A word is a paper tile as wide as the word, its letters an HTML label on its face; word parts (a prefix,
// a root, a suffix) are tiles that slide together. A passage is a leaf whose lines are raised bars; a character, a
// narrator or a reader is a paper pawn; an idea held up by details is a slab on pillars. Plus the small solids every
// chapter moves: swarms of tokens, blocks sized each frame, fading materials, arcs that carry one thing to another.
import * as THREE from 'three';
import { part, box, shadeMat, arrow, setArrow, liveTube, TONE, V } from './engine/parts.js';

export { V };
export const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });

const MATS = {};
export const mat = pal => MATS[pal] ??= shadeMat(pal);
// recolour a solid with one of the shared materials (a no-op when it already wears it)
export const paint = (m, pal) => { const k = mat(pal); if (m.material !== k) m.material = k; };
// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
export const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a point along the arc from A to B, lifted by h at its middle and brought forward by fz
export const arcAt = (A, B, h, fz, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t) + fz * 4 * t * (1 - t));

// ---------- words as tiles ----------
const geos = new Map();
const tileGeo = (w, h, d) => { const k = `${w.toFixed(2)}|${h}|${d}`; if (!geos.has(k)) geos.set(k, box(w, h, d, 0.08)); return geos.get(k); };
const plain = s => s.replace(/<[^>]+>/g, '');
// a tile's width for a word of n letters
export const tileW = (text, k = 0.25) => Math.max(0.8, plain(text).length * k + 0.45);
// one word on a tile, standing on the paper facing +z, centred at pos. Its label rides on its face and hides with it.
// text may be a function (a word that changes). Returns the mesh; mesh.w is its width.
const T0 = V();
export function tile(parent, labels, text, { pos = [0, 0, 0], pal = 'paper', w, h = 0.8, d = 0.5, name, cls = 'vec', tone = 'mid', fade = false, moves = false } = {}) {
  const W = w ?? tileW(typeof text === 'function' ? text() : text);
  const m = part(parent, tileGeo(W, h, d), { pal, tone, name: name ?? `“${plain(typeof text === 'function' ? text() : text)}”`, pos, mat: fade ? fader(pal, 1) : undefined });
  if (moves) m.userData.home = null;
  m.w = W;
  const at = () => m.visible && (!fade || m.material.uniforms.uOpacity.value > 0.5) ? m.getWorldPosition(T0).add(V(0, 0, d / 2 + 0.06)) : null;
  labels.push(typeof text === 'function' ? live(at, text, cls) : mark(text, at, cls));
  return m;
}
// a row of word tiles, left to right with a gap, its left end at x0; returns the tiles
export function row(parent, labels, words, { x0 = 0, y = 0, z = 0, gap = 0.18, pal = () => 'paper', ...o } = {}) {
  let x = x0;
  return words.map((w, i) => { const W = tileW(w); const m = tile(parent, labels, w, { ...o, pal: pal(i), pos: [x + W / 2, y, z] }); x += W + gap; return m; });
}
export const rowW = (words, gap = 0.18) => words.reduce((s, w) => s + tileW(w), 0) + gap * (words.length - 1);

// ---------- people and tokens ----------
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
// many copies of one small solid (tokens, pawns): put(x, y, z, s) between begin() and end()
export function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
export const TOKEN = new THREE.SphereGeometry(0.16, 16, 12);
// one pawn (a body and a head standing on y), a group the caller may move
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
export function pawn(parent, { pal = 'paper', name = "Una persona", pos = [0, 0, 0], s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  part(g, BODY, { pal, tone, name, pos: [0, 0.22, 0] }); part(g, HEAD, { pal, tone, name, pos: [0, 0.56, 0] });
  return g;
}

// ---------- solids ----------
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized by update (place it with place())
export function block(parent, pal, name, { tone = 'mid', opacity } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity ? fader(pal, opacity) : undefined });
  m.userData.home = null; return m;
}
export const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built
export const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, fade } = {}) =>
  part(parent, box(w, h, d, 0.05), { pal, tone, name, pos, ex, mat: fade ? fader(pal, 1) : undefined });

// A leaf: a page standing upright (facing +z) with one bar per line of text, each as long as that line (lens: the
// lines' lengths in characters, or 0 for a stanza break). Returns { group, bars, height, at(i), mark(i, pal) }.
export function leaf(parent, lens, { pos = [0, 0, 0], width = 5, gap = 0.34, name = "El pasaje", lineName = i => `Línea ${i + 1}`, pad = 0.5 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const most = Math.max(...lens), h = lens.length * gap + 2 * pad, w = width + 2 * pad;
  part(g, box(w, h, 0.12, 0.03), { pal: 'paper', tone: 'lo', name, pos: [0, h / 2, 0] });
  const bars = lens.map((n, i) => {
    if (!n) return null;
    const L = width * n / most, y = h - pad - (i + 0.5) * gap;
    const b = part(g, box(L, gap * 0.36, 0.06, 0.01), { pal: 'base', tone: 'lo', name: lineName(i), pos: [-width / 2 + L / 2, y, 0.08] });
    b.userData.L = L; return b;
  });
  return {
    group: g, bars, height: h,
    at: i => { const b = bars[i]; return b ? g.localToWorld(V(b.position.x + b.userData.L / 2 + 0.25, b.position.y, 0.1)) : g.localToWorld(V(0, h / 2, 0)); },
    left: i => { const b = bars[i]; return g.localToWorld(V(-width / 2 - 0.25, b ? b.position.y : h / 2, 0.1)); },
    mark(i, pal = 'red') { const b = bars[i]; if (b) paint(b, pal === 'paper' ? 'base' : pal); },
  };
}

// a travelling link: a tube along an arc with an arrowhead at its tip; set(A, B, h, fz, u) draws the first u of it
const T1 = V(), T2 = V(), T3 = V();
export function courier(parent, name, { r = 0.045, n = 36, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), trail = part(parent, geo, { pal, tone: 'hi', name }); trail.userData.home = null;
  const head = arrow(parent, pal, { r: r * 0.9, head: 0.36, headR: 0.15, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    set(A, B, h, fz, u) {
      trail.visible = u > 0.01;
      if (!trail.visible) { head.visible = false; return; }
      for (let i = 0; i <= n; i++) arcAt(A, B, h, fz, u * i / n, pts[i]);
      geo.update(pts);
      arcAt(A, B, h, fz, Math.max(u - 0.03, 0), T1); arcAt(A, B, h, fz, u, T2);
      setArrow(head, T2, T3.subVectors(T2, T1).normalize().multiplyScalar(0.36));
    },
  };
}
