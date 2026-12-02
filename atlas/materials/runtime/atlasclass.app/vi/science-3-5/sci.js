// Elementary science kit (grades 3–5): the shapes every chapter of this book draws with. It builds on Middle School
// Earth and Space Science's kit (../earth.js, copied in by tools/build.mjs: labels, movers, slabs, tubes, rings, paths,
// a lit ball, sunlight rays, ghosts, a seeded random sequence) and adds what a younger book keeps reaching for: a
// person as a paper pawn, a ground slab, a little cloud, and a bar that grows. Paper solids only (shadeMat via part);
// flat colours from COLOR. Chapters reach it as ../sci.js.
import * as THREE from 'three';
import { part, box, cyl } from './engine/parts.js';

export * from './earth.js';

const BALL = new THREE.SphereGeometry(1, 20, 14);
export const ball = BALL;

// a person as a pawn: a body (a tapered cylinder) and a head, standing on y = 0 of its group. h: height
export function pawn(parent, { pal = 'paper', h = 1.6, name = "Người", pos = [0, 0, 0], tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  part(g, cyl(h * 0.13, h * 0.62, 20, h * 0.2), { pal, tone, pos: [0, h * 0.31, 0], name });
  part(g, BALL, { pal, tone, pos: [0, h * 0.78, 0], name }).scale.setScalar(h * 0.15);
  return g;
}

// a flat strip of ground (top at y = 0) w wide and d deep, centred on x
export const ground = (parent, x, w, d = 3, { pal = 'base', name = "Mặt đất", y = 0 } = {}) =>
  part(parent, box(w, 0.2, d, 0.02), { pal, tone: 'lo', pos: [x, y - 0.1, 0], name });

// a little cloud of paper balls, its middle at the group's origin
export function cloud(parent, { s = 1, pal = 'paper', name = "Mây", n = 5 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (let i = 0; i < n; i++) { const m = part(g, BALL, { pal, tone: 'lo', pos: [s * (-0.8 + 1.6 * i / (n - 1)), s * 0.15 * Math.sin(i * 2.1), s * 0.25 * (i % 2)], name }); m.scale.setScalar(s * (0.42 + 0.12 * (i % 3))); m.userData.home = null; }
  return g;
}

// a bar standing on y = y0 at x, resized each frame with setBar(bar, height)
export function bar(parent, x, { w = 0.8, d = 0.8, y0 = 0, pal = 'blue', name = "Thanh đòn", z = 0 } = {}) {
  const m = part(parent, box(w, 1, d, 0.01), { pal, tone: 'mid', pos: [x, y0 + 0.5, z], name }); m.userData.home = null; m.userData.y0 = y0; return m;
}
export const setBar = (m, h) => { const v = Math.max(h, 0.001); m.scale.y = v; m.position.y = m.userData.y0 + v / 2; };
