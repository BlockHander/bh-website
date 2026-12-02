// Social Studies K–2 kit: a paper town standing on the page (the ground is the xz plane, y up, the camera above and in
// front at +z). People, houses, a school, shops, trees, roads, cars, a flag, signs and a globe. Every chapter of the
// subject draws with these, so the figures read as one book. Coins, counters, strokes and pop come from Math K–2's kit
// (../k2.js, copied in by tools/build.mjs), so money looks the same in both books. Sizes are in world metres.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from './engine/parts.js';
import { MAPS } from './geo.js';
export { coin, counter, stroke, setStroke, pop, bar, slab, ngon, COINS } from './k2.js';
export { V };

// a person: a rounded body and a head, feet at the origin; s 1 is a grown-up, 0.72 a child
export function person(parent, { pal = 'paper', tone = 'mid', name = "Persona", s = 1, ex = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.2 * s, 0.62 * s, 24, 0.12 * s), { pal, tone, name, pos: [0, 0.31 * s, 0], ex });
  part(g, new THREE.SphereGeometry(0.15 * s, 20, 14), { pal, tone, name, pos: [0, 0.8 * s, 0], ex });
  return g;
}
export const child = (parent, o = {}) => person(parent, { s: 0.72, ...o });

// a triangular roof over a w × d footprint at height h, ridge along x
const roofGeo = (w, d, h, rise) => {
  const tri = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.08, 0), new THREE.Vector2(w / 2 + 0.08, 0), new THREE.Vector2(0, rise)]);
  const g = new THREE.ExtrudeGeometry(tri, { depth: d + 0.12, bevelEnabled: false }); g.translate(0, h, -d / 2 - 0.06); return g;
};
// a house: walls, a pitched roof and a door on its front (+z)
export function house(parent, { w = 1.2, d = 1, h = 0.8, pal = 'paper', roof = 'base', tone = 'mid', name = "Cámara de Representantes" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, d, 0.02), { pal, tone, name, pos: [0, h / 2, 0] });
  part(g, roofGeo(w, d, h, w * 0.45), { pal: roof, tone, name });
  part(g, box(0.22, 0.4, 0.04, 0.01), { pal: 'dark', tone: 'lo', name, pos: [0, 0.2, d / 2 + 0.01] });
  return g;
}
// a flat-roofed building (a school, a store, a library, a station, a city tower): walls, rows of windows, a door
export function building(parent, { w = 2, d = 1.2, h = 1.2, pal = 'paper', tone = 'mid', name = "Edificio", rows = 1, cols = 3 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, d, 0.02), { pal, tone, name, pos: [0, h / 2, 0] });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = -w / 2 + (c + 0.5) * w / cols, y = h - (r + 0.5) * (h - 0.45) / rows;
    if (rows === 1 && c === Math.floor(cols / 2)) continue;                        // the door's place
    part(g, box(Math.min(0.28, w / cols * 0.5), 0.22, 0.03, 0.01), { pal: 'board', tone: 'lo', name, pos: [x, y, d / 2 + 0.01] });
  }
  part(g, box(0.3, 0.45, 0.04, 0.01), { pal: 'dark', tone: 'lo', name, pos: [0, 0.225, d / 2 + 0.01] });
  return g;
}
// a tree: a trunk and a round crown
export function tree(parent, { s = 1, name = "Árbol", pal = 'base' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.07 * s, 0.6 * s, 12), { pal: 'dark', tone: 'mid', name, pos: [0, 0.3 * s, 0] });
  part(g, new THREE.SphereGeometry(0.38 * s, 20, 14), { pal, tone: 'mid', name, pos: [0, 0.85 * s, 0] });
  return g;
}
// a flat piece of ground (a block, a yard, a field) lying on y = 0
export const ground = (parent, w, d, at, { pal = 'board', tone = 'faint', name = "Suelo" } = {}) =>
  part(parent, box(w, 0.06, d, 0.02), { pal, tone, name, pos: [at[0], -0.03, at[1]] });
// a road from A to B ([x, z] each), flat and grey
export function road(parent, A, B, { w = 0.8, name = "Camino", pal = 'dark' } = {}) {
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
  return part(parent, box(L + w, 0.04, w, 0.01), { pal, tone: 'faint', name, pos: [(A[0] + B[0]) / 2, 0.02, (A[1] + B[1]) / 2], rot: [0, -Math.atan2(dz, dx), 0] });
}
// a car (or a truck, a bus: len and h): body, cabin and four wheels, facing +x
export function car(parent, { len = 1.2, h = 0.35, pal = 'paper', tone = 'mid', name = "Auto", cab = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(len, h, 0.6, 0.05), { pal, tone, name, pos: [0, 0.14 + h / 2, 0] });
  if (cab) part(g, box(len * 0.5, h * 0.75, 0.56, 0.05), { pal, tone, name, pos: [-len * 0.08, 0.14 + h + h * 0.37, 0] });
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) part(g, cyl(0.13, 0.1, 18).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name, pos: [x * len * 0.32, 0.13, z * 0.3] });
  return g;
}
// a flagpole with a flag; flag.cloth is the flag itself, to colour or wave
export function flagpole(parent, { h = 3, pal = 'red', name = "Bandera", w = 1, fh = 0.6 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.04, h, 12), { pal: 'dark', tone: 'mid', name, pos: [0, h / 2, 0] });
  part(g, new THREE.SphereGeometry(0.07, 12, 8), { pal: 'dark', tone: 'mid', name, pos: [0, h + 0.05, 0] });
  g.cloth = part(g, box(w, fh, 0.03, 0.01), { pal, tone: 'mid', name, pos: [w / 2 + 0.04, h - fh / 2 - 0.05, 0] });
  return g;
}
// a sign on a post: a board (or an octagon, for stop) facing +z, its face's centre at height h
export function sign(parent, { h = 1.4, w = 0.9, sh = 0.5, pal = 'board', name = "Firmar", octagon = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.035, h, 10), { pal: 'dark', tone: 'mid', name, pos: [0, h / 2, 0] });
  g.face = octagon ? part(g, cyl(w / 2, 0.05, 8).rotateX(Math.PI / 2).rotateZ(Math.PI / 8), { pal, tone: 'mid', name, pos: [0, h, 0.04] })
    : part(g, box(w, sh, 0.05, 0.02), { pal, tone: 'mid', name, pos: [0, h, 0.04] });
  return g;
}
// a box (a crate, a gift, a stack of goods)
export const crate = (parent, s = 0.4, o = {}) => part(parent, box(s, s, s, 0.02), { pal: 'base', tone: 'mid', name: "Caja", ...o });

// the Earth as a globe of radius R: blue sea, the land as raised paper tiles from world history's map (../geo.js, the
// 'world' map: about 2.4° tiles from 56° S to 78° N) and Antarctica as a cap below 66° S, which that map leaves out.
// P(lon, lat, lift) is a point on its surface in the globe's own frame (turn the group to spin it).
export function globe(parent, { R = 3, name = "La Tierra", land = 'paper', sea = 'blue' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (lon, lat, r = R) => { const a = lon * Math.PI / 180, b = lat * Math.PI / 180; return V(r * Math.cos(b) * Math.sin(a), r * Math.sin(b), r * Math.cos(b) * Math.cos(a)); };
  g.sea = part(g, new THREE.SphereGeometry(R, 64, 40), { pal: sea, tone: 'lo', name: "Los océanos" });
  const m = MAPS.world, cosR = Math.cos(m.ref * Math.PI / 180), dLat = m.s * Math.sqrt(3) / 2, dLon = m.s / cosR, pts = [];
  m.cells.forEach((row, r) => { let c = 0; for (const tok of row.split(' ')) { const [a, n] = tok.split('.'); if (a !== '') for (let j = 0; j < +n; j++) pts.push([m.lon[0] + (c + j + (r & 1) / 2) * dLon, m.lat[1] - r * dLat]); c += +n; } });
  const hex = new THREE.CylinderGeometry(1, 1, 1, 6); hex.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(hex, shadeMat(land), pts.length), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = V(0, 1, 0);
  const k = R * m.s * Math.PI / 180;                         // a tile's spacing on the globe, at the equator
  pts.forEach(([lon, lat], i) => { const p = P(lon, lat, R * 0.995), nrm = p.clone().normalize(); Q.setFromUnitVectors(UP, nrm);
    const w = k * 0.62 * Math.max(1, Math.cos(lat * Math.PI / 180) / cosR);   // wider near the equator, where the map's tiles spread out
    M4.compose(p, Q, V(w, R * 0.012, w)); im.setMatrixAt(i, M4); });
  im.userData = { tone: TONE.mid, baseTone: TONE.mid, part: "Tierra", home: null, ex: V() };
  g.add(im); g.land = im;
  g.ice = part(g, new THREE.SphereGeometry(R * 1.015, 64, 6, 0, Math.PI * 2, Math.PI * (90 + 66) / 180, Math.PI * 24 / 180), { pal: land, tone: 'mid', name: "Antártida" });
  g.P = P; g.R = R;
  return g;
}
