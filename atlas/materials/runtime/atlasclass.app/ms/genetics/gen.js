// Genetics kit: the shapes every chapter of genetics draws with, so the figures read as one book. Backing cards,
// chromosomes with gene bands, allele and organism tokens, square grids (Punnett squares), pedigree symbols and
// their lines, DNA ladders and single strands, and instanced swarms of dots. Everything is built from parts.js
// solids (shadeMat palette) and COLOR lines; positions are world units, the scene's own frame.
import * as THREE from 'three';
import { part, box, lines, shadeMat, liveTube, TONE, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
export const TAU = Math.PI * 2;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a part that update() moves itself: the explode springs leave it alone
export const moving = m => { m.userData.home = null; return m; };
// the faint card a scene stands on
export const card = (parent, [x, y], [w, h], z = -0.3) => part(parent, box(w, h, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x, y, z] });

// ---------- chromosomes: a capsule per chromatid, bands for loci ----------
const caps = new Map();
export const capGeo = (len, r) => { const k = `${len}/${r}`; if (!caps.has(k)) caps.set(k, new THREE.CapsuleGeometry(r, len, 6, 14)); return caps.get(k); };
// a vertical chromatid of length len (between the caps' centres); its centre is its position
export const chromatid = (g, pal, len, name = "Kromatid", r = 0.12) => moving(part(g, capGeo(len, r), { pal, tone: 'hi', name }));
// a horizontal one, lying along x
export function chromatidX(g, pal, len, name = "Kromatid", r = 0.12) {
  const m = chromatid(g, pal, len, name, r); m.rotation.z = Math.PI / 2; return m;
}
const bands = new Map();
// a band around a chromatid at offset y along it (a gene's locus)
export function band(chr, y, name, pal = 'ink', r = 0.12) {
  const k = r; if (!bands.has(k)) bands.set(k, new THREE.CylinderGeometry(r * 1.2, r * 1.2, 0.09, 18));
  return part(chr, bands.get(k), { pal, tone: 'hi', name, pos: [0, y, 0] });
}

// ---------- tokens ----------
export const ballGeo = new THREE.SphereGeometry(1, 24, 16);
export const ball = (g, pal, r, name, tone = 'hi', mat) => { const m = moving(part(g, ballGeo, { pal, tone, name, mat })); m.scale.setScalar(r); m.userData.r = r; return m; };
// scale a ball (or anything with userData.r) by k of its size, hidden when nearly gone
export const grow = (m, k) => { const r = m.userData.r ?? 1; m.scale.setScalar(Math.max(r * k, 1e-4)); m.visible = k > 0.01; };
// a wrinkled pea: a sphere with a ripple pressed in
export const wrinkledGeo = (() => {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = V(p.getX(i), p.getY(i), p.getZ(i)).normalize(), k = 0.84 + 0.12 * Math.sin(5 * v.x + 1) * Math.sin(5 * v.y) * Math.sin(5 * v.z + 2);
    p.setXYZ(i, v.x * k, v.y * 0.86 * k, v.z * k);
  }
  g.computeVertexNormals(); return g;
})();
// a translucent solid (a cell, a polymerase), so what it holds stays in view
export const glass = (pal = 'paper', opacity = 0.5) => { const m = shadeMat(pal, { opacity }).clone(); m.depthWrite = false; return m; };

// ---------- grids: n × m squares of side s, top-left corner at [x, y] ----------
export function grid(parent, [x, y], n, m, s, color = COLOR.mid) {
  const seg = [];
  for (let k = 0; k <= m; k++) seg.push(x + k * s, y, 0, x + k * s, y - n * s, 0);
  for (let k = 0; k <= n; k++) seg.push(x, y - k * s, 0, x + m * s, y - k * s, 0);
  lines(parent, seg, color);
  return (i, j, z = 0.05) => V(x + (j + 0.5) * s, y - (i + 0.5) * s, z);     // the centre of cell (row i, column j)
}
// a flat square tile (a Punnett cell's fill, a cell of a sheet of cells)
const tileGeo = new THREE.BoxGeometry(1, 1, 0.06);
export function tile(g, pal, s, name, opacity = 1) {
  const m = moving(part(g, tileGeo, { pal, tone: 'lo', name, mat: opacity < 1 ? glass(pal, opacity) : undefined }));
  m.scale.set(s, s, 1); m.userData.s = s; return m;
}

// ---------- pedigree symbols: a square for a male, a circle for a female; filled ink if affected ----------
const sqGeo = box(0.56, 0.56, 0.14, 0.02), ciGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.14, 32).rotateX(Math.PI / 2);
export function person(g, [x, y], sex, aff, name, carrier = false) {
  const geo = sex === 'm' ? sqGeo : ciGeo, m = part(g, geo, { pal: aff ? 'ink' : 'paper', tone: 'hi', name, pos: [x, y, 0] });
  // a carrier: half filled, a dark half-disc or half-square in front
  if (carrier) part(m, sex === 'm' ? box(0.28, 0.56, 0.16, 0.01) : new THREE.CylinderGeometry(0.3, 0.3, 0.16, 32, 1, false, Math.PI, Math.PI).rotateX(Math.PI / 2),
    { pal: 'dark', tone: 'hi', name, pos: sex === 'm' ? [0.14, 0, 0.01] : [0, 0, 0.01] });
  return m;
}
// the pedigree's lines: a mating line, a sibship line and the drops, all as flat segments [[x0, y0, x1, y1], …]
export const pedLines = (parent, segs) => lines(parent, segs.flatMap(([a, b, c, d]) => [a, b, -0.02, c, d, -0.02]), COLOR.ink);

// ---------- DNA ----------
// base colours, the same in every chapter: A red, T (and U) blue, G ink, C grey
export const BASE_PAL = { A: 'red', T: 'blue', U: 'blue', G: 'ink', C: 'dark' };
export const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
// a straight segment between two world points
const rodGeo = new THREE.CylinderGeometry(1, 1, 1, 10), UP = V(0, 1, 0), dv = V();
export const rod = (parent, { r = 0.05, pal = 'ink', tone = 'hi', name = "Untai" } = {}) => { const m = moving(part(parent, rodGeo, { pal, tone, name })); m.userData.r = r; return m; };
export function setRod(m, A, B) {
  dv.subVectors(B, A); const len = dv.length();
  m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dv, 0.5); m.quaternion.setFromUnitVectors(UP, dv.normalize());
  const r = m.userData.r ?? 0.05; m.scale.set(r, len, r);
}
// a flexible strand: liveTube of n segments; set(fn) with fn(u in [0, 1], out) writing a point
export function strand(parent, n, r, pal, name, tone = 'hi') {
  const geo = liveTube(n, r, 10), m = moving(part(parent, geo, { pal, tone, name }));
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = fn => { for (let i = 0; i <= n; i++) fn(i / n, pts[i]); geo.update(pts); };
  m.frustumCulled = false;
  return m;
}
// a flat ladder of base pairs along x: two backbones and a rung per pair, each half coloured by its base.
// seq: the top strand 5′→3′; returns { rungs: [[top, bottom]], at(i, s) the base's end } for labels and edits
export function ladder(parent, seq, { x0 = 0, y = 0, dx = 0.42, gap = 0.9, r = 0.06, backPal = 'paper', name = 'DNA' } = {}) {
  const n = seq.length, top = y + gap / 2, bot = y - gap / 2, x1 = x0 + (n - 1) * dx;
  for (const yy of [top, bot]) setRod(rod(parent, { r: r * 1.2, pal: backPal, name: `Tulang belakang ${name}` }), V(x0 - dx / 2, yy, 0), V(x1 + dx / 2, yy, 0));
  const rungs = [...seq].map((b, i) => {
    const x = x0 + i * dx, a = rod(parent, { r, pal: BASE_PAL[b], name: b }), c = rod(parent, { r, pal: BASE_PAL[PAIR[b]], name: PAIR[b] });
    setRod(a, V(x, top, 0), V(x, y + 0.02, 0)); setRod(c, V(x, y - 0.02, 0), V(x, bot, 0));
    return [a, c];
  });
  return { rungs, x: i => x0 + i * dx, top, bot };
}

// ---------- swarms: n copies of one small solid, moved per frame ----------
export function swarm(parent, geo, pal, n, name, tone = 'mid') {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() };
  m.frustumCulled = false; parent.add(m);
  const d = new THREE.Object3D();
  m.put = (i, x, y, z = 0, s = 1) => { d.position.set(x, y, z); d.scale.setScalar(Math.max(s, 1e-4)); d.updateMatrix(); m.setMatrixAt(i, d.matrix); };
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  return m;
}

// a seeded generator, so a figure's "random" draws are the same every visit and every loop
export const prng = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
