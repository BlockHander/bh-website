// Discrete math kit: the shapes every chapter of discrete math draws with, standing on upright boards that face the
// camera (+z), so a truth table, a set, a graph or a row of numbers reads like a page of the book. Tiles are cells
// (a truth value, a number, a card), vertices are paper discs joined by ink rods (edges), sets are translucent discs.
// Colour stays the chapter's: these take a palette name, never a colour.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { rod, setRod } from './kit.js';

export { V, rod, setRod };
// labels: a fixed one, and a live one whose text (and place: null hides it) is read every frame
export const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// translucent materials are made once per palette and opacity, so repainting every frame allocates nothing
const TM = new Map();
export const mat = (pal, opacity = 1) => {
  if (opacity >= 1) return shadeMat(pal);
  const k = pal + (Math.round(opacity * 20) / 20);
  if (!TM.has(k)) TM.set(k, shadeMat(pal, { opacity: Math.round(opacity * 20) / 20 }));
  return TM.get(k);
};
export const paint = (m, pal, opacity = 1) => { m.material = mat(pal, opacity); };

// the board a figure stands on: a thin near-white slab centred at c, its face at z = c[2]
export function sheet(parent, c, w, h, name = "Tablero") {
  return part(parent, box(w, h, 0.06, 0.02), { pal: 'board', tone: 'faint', name, pos: [c[0], c[1], c[2] - 0.03] });
}
// one raised tile (a cell, a card, a block) centred at c, standing d out of the board
export function tile(parent, c, w, h, { pal = 'paper', name = "Casilla", d = 0.16, tone = 'mid' } = {}) {
  return part(parent, box(w, h, d, 0.04), { pal, tone, name, pos: [c[0], c[1], c[2] + d / 2] });
}
// a grid of tiles: cols × rows cells of cw × ch, top-left cell centred at at; cell(i, j) is row i, column j
export function grid(parent, at, rows, cols, { cw = 1.4, ch = 0.8, gap = 0.12, pal = 'paper', name = "Célula", names } = {}) {
  const c = (i, j) => V(at[0] + j * (cw + gap), at[1] - i * (ch + gap), at[2]);
  const tiles = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => {
    const p = c(i, j), m = tile(parent, [p.x, p.y, p.z], cw, ch, { pal, name: names ? names(i, j) : name, d: 0.14 });
    return m;
  }));
  return { tiles, cell: (i, j, lift = 0.2) => c(i, j).add(V(0, 0, lift)), paint: (i, j, pal, o) => paint(tiles[i][j], pal, o), cw, ch, gap, rows, cols };
}
// a graph vertex: a paper disc facing the camera
export function vertex(parent, p, { r = 0.42, pal = 'paper', name = "Vértice", tone = 'hi' } = {}) {
  return part(parent, cyl(r, 0.5, 40), { pal, tone, name, pos: [p.x, p.y, p.z + 0.25], rot: [Math.PI / 2, 0, 0] });
}
// an edge between two points on the board, as an ink rod a little above it
export function edge(parent, a, b, { r = 0.06, pal = 'ink', name = "Borde", tone = 'mid' } = {}) {
  const m = rod(parent, { r, pal, tone, name }); setRod(m, a.clone().setZ(a.z + 0.1), b.clone().setZ(b.z + 0.1)); return m;
}
// a whole graph: pts (world points) and edges [[i, j], …]; returns its meshes and painters
export function graph(parent, pts, edges, { r = 0.42, er = 0.06, vname = i => `Vértice ${i}`, ename = ([i, j]) => `Arista ${i}–${j}` } = {}) {
  const vs = pts.map((p, i) => vertex(parent, p, { r, name: vname(i) }));
  const es = edges.map(e => edge(parent, pts[e[0]], pts[e[1]], { r: er, name: ename(e) }));
  return { vs, es, pts, paintV: (i, pal, o) => paint(vs[i], pal, o), paintE: (k, pal, o) => paint(es[k], pal, o) };
}
// a set: a translucent disc on the board (a Venn circle), centred at c
export function disc(parent, c, r, { pal = 'blue', opacity = 0.3, name = "Conjunto", d = 0.05 } = {}) {
  return part(parent, cyl(r, d, 72), { pal, tone: 'mid', name, pos: [c[0], c[1], c[2] + d / 2], rot: [Math.PI / 2, 0, 0], mat: mat(pal, opacity) });
}
// a small marker (a pointer, a token) that update() moves
export function token(parent, { r = 0.22, pal = 'red', name = "Marcador" } = {}) {
  const m = part(parent, new THREE.SphereGeometry(r, 24, 16), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
export const show = (o, on) => { o.visible = on; };
