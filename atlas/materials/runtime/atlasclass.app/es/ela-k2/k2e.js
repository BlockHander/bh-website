// Reading and Writing K–2 kit: the classroom's word work as paper solids standing on the page, facing the reader at +z.
// Letter tiles (the letter itself is an HTML label on the tile), sound boxes with chips pushed into them, word blocks
// as long as their words, cards and boards, paper pawns for the people in a story, links between cards. Every
// chapter of the subject draws with these, so the figures read as one book. Sizes are in world metres.
import * as THREE from 'three';
import { part, box, cyl, zAxis, lines, shadeMat, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
export const T = 0.8;                                   // a letter tile's side, and the step of a row of tiles

// where a part is now, a little in front of its face: for a label on it (null while it is hidden)
export const face = (m, dz = 0.14) => () => m.visible && m.scale.x > 0.2 ? m.getWorldPosition(V()).add(V(0, 0, dz)) : null;

// a letter tile: a square paper tile standing up, its face toward the reader
const TILE = box(T * 0.92, T * 0.92, 0.2, 0.05);
export const tile = (parent, { pal = 'paper', tone = 'mid', name = "Ficha de letra", pos = [0, 0, 0] } = {}) => part(parent, TILE, { pal, tone, name, pos });

// a word as a row of tiles: one tile per letter, or per group of letters that makes one sound ('sh', 'ai'), which gets
// a wider tile; centred on `at`. Returns the tiles, x(i) the centre of piece i, and a label for each piece (cls 'let').
export function tiles(parent, pieces, at, { gap = 0.08, pal = () => 'paper', name = p => `La letra${p.length > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} ${p}`, home = true, cls = () => 'let' } = {}) {
  const w = p => T * (p.length > 1 ? 0.55 + 0.45 * p.length : 1), W = pieces.reduce((s, p) => s + w(p) + gap, -gap);
  let x = at.x - W / 2;
  const xs = pieces.map(p => { const c = x + w(p) / 2; x += w(p) + gap; return c; });
  const ms = pieces.map((p, i) => {
    const m = part(parent, p.length > 1 ? box(w(p) - T * 0.08, T * 0.92, 0.2, 0.05) : TILE, { pal: pal(i), tone: 'mid', name: name(p), pos: [xs[i], at.y, at.z] });
    if (!home) m.userData.home = null;
    return m;
  });
  const labels = pieces.map((p, i) => ({ cls: cls(i), html: p, at: face(ms[i]) }));
  return { tiles: ms, x: i => xs[i], W, labels };
}

// a word block for sentence building: as wide as its word, which is set in its label (cls 'word')
export const wordW = w => 0.17 * w.length + 0.42;
export const block = (parent, w, { pal = 'paper', tone = 'mid', name = `La palabra “${w}”`, pos = [0, 0, 0], h = 0.62 } = {}) =>
  part(parent, box(wordW(w), h, 0.22, 0.05), { pal, tone, name, pos });
// a sentence as a row of word blocks centred on `at` (or starting at it, left); x(i) each block's centre
export function sentence(parent, words, at, { gap = 0.12, pal = () => 'paper', home = true, cls = () => 'word', left = false } = {}) {
  const W = words.reduce((s, w) => s + wordW(w) + gap, -gap);
  let x = left ? at.x : at.x - W / 2;
  const xs = words.map(w => { const c = x + wordW(w) / 2; x += wordW(w) + gap; return c; });
  const ms = words.map((w, i) => { const m = block(parent, w, { pal: pal(i), pos: [xs[i], at.y, at.z] }); if (!home) m.userData.home = null; return m; });
  const labels = words.map((w, i) => ({ cls: cls(i), html: w, at: face(ms[i]) }));
  return { blocks: ms, x: i => xs[i], W, labels };
}

// sound boxes (Elkonin boxes): a card with n squares in a row, one for each sound; cell(i) is the centre of box i
export function soundBoxes(parent, at, n, { cell = 1, name = "Cajas de sonidos" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const W = n * cell, x0 = at.x - W / 2;
  part(g, box(W + 0.14, cell + 0.14, 0.06, 0.02), { pal: 'board', tone: 'lo', name, pos: [at.x, at.y, at.z - 0.03] });
  const z = at.z + 0.004, seg = [];
  for (let i = 0; i <= n; i++) seg.push(x0 + i * cell, at.y - cell / 2, z, x0 + i * cell, at.y + cell / 2, z);
  seg.push(x0, at.y - cell / 2, z, x0 + W, at.y - cell / 2, z, x0, at.y + cell / 2, z, x0 + W, at.y + cell / 2, z);
  lines(g, seg, COLOR.axis);
  return { group: g, cell: i => V(x0 + (i + 0.5) * cell, at.y, at.z + 0.08), W };
}
// a round chip, a flat disc facing the reader: one sound
export const chip = (parent, { r = 0.26, pal = 'red', tone = 'mid', name = "Ficha de sonido" } = {}) => { const m = part(parent, zAxis(cyl(r, 0.1, 36)), { pal, tone, name }); m.userData.home = null; return m; };

// a card or board standing behind things (a page, a story card, a tray)
export const card = (parent, w, h, pos, { pal = 'board', tone = 'lo', name = "Tarjeta", d = 0.06 } = {}) => part(parent, box(w, h, d, 0.03), { pal, tone, name, pos });

// a person or animal in a story as a paper pawn: a body and a head standing on y = 0 of its group
const BODY = new THREE.CylinderGeometry(0.16, 0.27, 0.7, 20), HEAD = new THREE.SphereGeometry(0.21, 20, 14);
export function pawn(parent, { pal = 'paper', name = "Carácter", pos = [0, 0, 0], s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  part(g, BODY, { pal, tone, name, pos: [0, 0.35, 0] }); part(g, HEAD, { pal, tone, name, pos: [0, 0.9, 0] });
  return g;
}

// a straight stroke between two world points (pointers, underlines, voice lines), moved with setStroke
export function stroke(parent, { r = 0.035, pal = 'ink', tone = 'hi', name = "Recta" } = {}) {
  const m = part(parent, new THREE.CylinderGeometry(r, r, 1, 10), { pal, tone, name }); m.userData.home = null; return m;
}
const UP = V(0, 1, 0), dd = V();
export function setStroke(m, A, B) {
  dd.subVectors(B, A); const len = dd.length(); m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dd, 0.5); m.quaternion.setFromUnitVectors(UP, dd.normalize()); m.scale.set(1, len, 1);
}
// a fixed link from one card to the next: a rod with a cone at its end, from A to B
export function link(parent, A, B, { pal = 'dark', tone = 'mid', name = "Luego", r = 0.04 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const d = V().subVectors(B, A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  const s = part(g, new THREE.CylinderGeometry(r, r, len - 0.24, 10), { pal, tone, name }); s.position.copy(A).addScaledVector(d, (len - 0.24) / 2 / len); s.quaternion.copy(q);
  const h = part(g, new THREE.ConeGeometry(r * 3, 0.26, 20), { pal, tone, name }); h.position.copy(A).addScaledVector(d, (len - 0.13) / len); h.quaternion.copy(q);
  return g;
}
// show or hide a thing by scale (popping in), s 0..1
export const pop = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
// recolour a part in place (a tile turning red as it is read)
export const paint = (m, pal) => { m.material = shadeMat(pal); };
