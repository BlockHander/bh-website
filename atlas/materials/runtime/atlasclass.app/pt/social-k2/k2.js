// Math K–2 kit: the classroom's manipulatives as paper solids standing on the page, facing the camera at +z.
// Unit cubes, tens rods and hundreds flats (base-ten blocks), counters, ten frames, number lines with hops, an
// analog clock, US coins, flat shapes cut from card, and bars. Every chapter of the subject draws with these, so the
// figures read as one book. Sizes are in world metres; a chapter places what these return.
import * as THREE from 'three';
import { part, box, cyl, zAxis, lines, liveTube, shadeMat, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';
import { COINS } from './coins.js';
export { COINS };

export { V };
export const S = 0.5;                                   // one unit cube's side, and the step of every row of objects

// a unit cube (a "one")
export const cube = (parent, { s = S, pal = 'paper', tone = 'mid', name = "Uma" } = {}) => part(parent, box(s * 0.94, s * 0.94, s * 0.94, 0.03), { pal, tone, name });

// a tens rod: ten cubes joined in a column, its grooves drawn on the front face. The rod's foot is at its origin.
export function ten(parent, { s = S, pal = 'paper', tone = 'mid', name = "Dez" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(s * 0.94, s * 10 - s * 0.06, s * 0.94, 0.03), { pal, tone, name, pos: [0, s * 5, 0] });
  const z = s * 0.47 + 0.004, seg = [];
  for (let i = 1; i < 10; i++) seg.push(-s * 0.47, s * i, z, s * 0.47, s * i, z);
  lines(g, seg, COLOR.lo);
  return g;
}
// a hundreds flat: ten rods side by side (10 × 10 cubes), grid on the front. Its bottom-left corner is at its origin.
export function hundred(parent, { s = S, pal = 'paper', tone = 'mid', name = "Placa de cem" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(s * 10 - s * 0.06, s * 10 - s * 0.06, s * 0.94, 0.03), { pal, tone, name, pos: [s * 5, s * 5, 0] });
  const z = s * 0.47 + 0.004, seg = [];
  for (let i = 1; i < 10; i++) seg.push(s * i, s * 0.05, z, s * i, s * 9.95, z, s * 0.05, s * i, z, s * 9.95, s * i, z);
  lines(g, seg, COLOR.lo);
  return g;
}
// a round counter, a flat disc facing the reader
export const counter = (parent, { r = 0.21, pal = 'red', tone = 'mid', name = "Contraforma" } = {}) => part(parent, zAxis(cyl(r, 0.1, 36)), { pal, tone, name });

// a ten frame (or any grid of cells): cols × rows boxes on a card, bottom-left at `at`; cell(i) is the centre of
// cell i, filled left to right along the top row, then the next
export function frame(parent, at, { cols = 5, rows = 2, cell = 0.6, name = "Quadro de dez" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const W = cols * cell, H = rows * cell;
  part(g, box(W + 0.12, H + 0.12, 0.06, 0.02), { pal: 'board', tone: 'lo', name, pos: [at.x + W / 2, at.y + H / 2, at.z - 0.03] });
  const z = at.z + 0.004, seg = [];
  for (let i = 0; i <= cols; i++) seg.push(at.x + i * cell, at.y, z, at.x + i * cell, at.y + H, z);
  for (let j = 0; j <= rows; j++) seg.push(at.x, at.y + j * cell, z, at.x + W, at.y + j * cell, z);
  lines(g, seg, COLOR.axis);
  const cellAt = i => V(at.x + (i % cols + 0.5) * cell, at.y + H - (Math.floor(i / cols) + 0.5) * cell, at.z + 0.08);
  return { group: g, cell: cellAt, W, H };
}

// a number line from a to b, `unit` metres per one, its 0 at world `at` shifted so a sits at at.x; ticks every
// `step`, numbers every `every`. P(n) is the world point of n on the line; labels for the numbers.
export function numberLine(parent, at, { a = 0, b = 10, unit = 0.5, step = 1, every = step, name = "Reta numérica", arrows = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (n, lift = 0) => V(at.x + (n - a) * unit, at.y + lift, at.z);
  const L = (b - a) * unit + (arrows ? 0.6 : 0);
  part(g, box(L, 0.05, 0.05, 0.01), { pal: 'ink', tone: 'mid', name, pos: [at.x + (b - a) * unit / 2, at.y, at.z] });
  if (arrows) for (const sd of [-1, 1]) part(g, new THREE.ConeGeometry(0.09, 0.22, 20).rotateZ(-sd * Math.PI / 2), { pal: 'ink', tone: 'mid', name, pos: [at.x + (b - a) * unit / 2 + sd * L / 2, at.y, at.z] });
  const seg = [], labels = [];
  for (let k = 0; a + k * step <= b + 1e-9; k++) {
    const n = +(a + k * step).toFixed(6), big = Math.abs(n / every - Math.round(n / every)) < 1e-9, h = big ? 0.16 : 0.09;
    seg.push(P(n).x, at.y - h, at.z + 0.03, P(n).x, at.y + h, at.z + 0.03);
    if (big) labels.push({ cls: 'tick k2', html: String(n), at: () => P(n, -0.36) });
  }
  lines(g, seg, COLOR.ink);
  return { group: g, P, labels };
}
// a hop along a number line: an arc from A to B, drawn to the fraction u (0..1) of the way; h its height
export function hop(parent, { pal = 'red', name = "Salto", r = 0.03, n = 40 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (A, B, u = 1, h = 0.5) => {
    m.visible = u > 0.01;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) { const t = u * i / n; pts[i].lerpVectors(A, B, t).y += Math.sin(Math.PI * t) * h; pts[i].z += 0.05; }
    geo.update(pts);
  };
  return m;
}

// an analog clock: a face, 12 hour marks, 60 minute ticks, the numbers, an hour hand and a minute hand. set(min)
// takes minutes after midnight (or after noon): the minute hand turns 6° a minute, the hour hand 0.5°.
export function clock(parent, at, { R = 2.2, name = "Clock", handPal = ['ink', 'red'] } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, zAxis(cyl(R, 0.12, 72)), { pal: 'board', tone: 'mid', name, pos: [0, 0, -0.06] });
  part(g, new THREE.TorusGeometry(R, 0.07, 10, 96), { pal: 'paper', tone: 'mid', name });
  const seg = [], labels = [];
  for (let k = 0; k < 60; k++) {
    const a = Math.PI / 2 - k * Math.PI / 30, c = Math.cos(a), s = Math.sin(a), r0 = k % 5 ? R * 0.93 : R * 0.86;
    if (k % 5) seg.push(c * r0 + at.x, s * r0 + at.y, at.z + 0.01, c * R * 0.97 + at.x, s * R * 0.97 + at.y, at.z + 0.01);
    else part(g, box(0.07, R * 0.11, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "Marca da hora", pos: [c * R * 0.91, s * R * 0.91, 0.02], rot: [0, 0, a - Math.PI / 2] });
  }
  lines(parent, seg, COLOR.mid);
  for (let h = 1; h <= 12; h++) { const a = Math.PI / 2 - h * Math.PI / 6; labels.push({ cls: 'num', html: String(h), at: () => V(at.x + Math.cos(a) * R * 0.7, at.y + Math.sin(a) * R * 0.7, at.z + 0.05) }); }
  const handOf = (len, w, pal, nm, z) => {
    const p = new THREE.Group(); p.position.z = z; g.add(p);
    const m = part(p, box(w, len, 0.05, 0.02), { pal, tone: 'hi', name: nm, pos: [0, len / 2 - 0.12, 0] });
    part(p, new THREE.ConeGeometry(w * 1.1, w * 2.4, 4), { pal, tone: 'hi', name: nm, pos: [0, len - 0.12 + w * 1.1, 0] });
    m.userData.home = null; return p;
  };
  const hour = handOf(R * 0.5, 0.13, handPal[0], "Ponteiro das horas", 0.08), minute = handOf(R * 0.76, 0.08, handPal[1], "Ponteiro dos minutos", 0.14);
  part(g, zAxis(cyl(0.12, 0.1, 20)), { pal: 'ink', tone: 'hi', name: "Pivô", pos: [0, 0, 0.2] });
  const set = min => { hour.rotation.z = -(min % 720) / 720 * Math.PI * 2; minute.rotation.z = -(min % 60) / 60 * Math.PI * 2; };
  return { group: g, set, labels, hour, minute };
}

// a coin facing the reader; k metres per millimetre
export function coin(parent, kind, { k = 0.05, name, pal } = {}) {
  const c = COINS[kind], g = new THREE.Group(); parent.add(g);
  part(g, zAxis(cyl(c.d * k / 2, Math.max(c.t * k, 0.08), 48)), { pal: pal ?? c.pal, tone: 'mid', name: name ?? kind[0].toUpperCase() + kind.slice(1) });
  part(g, new THREE.TorusGeometry(c.d * k / 2 * 0.86, 0.018, 6, 64), { pal: pal ?? c.pal, tone: 'lo', name: name ?? kind, pos: [0, 0, Math.max(c.t * k, 0.08) / 2] });
  g.userData.r = c.d * k / 2;
  return g;
}

// a flat shape cut from card: a THREE.Shape (or a list of [x, y]) extruded `depth` toward the reader
export function slab(parent, shape, { depth = 0.12, pal = 'paper', tone = 'mid', name = "Forma", opacity = 1 } = {}) {
  const sh = Array.isArray(shape) ? new THREE.Shape(shape.map(([x, y]) => new THREE.Vector2(x, y))) : shape;
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 48 });
  return part(parent, geo, { pal, tone, name, ...(opacity < 1 ? { mat: shadeMat(pal, { opacity }) } : {}) });
}
// the corners of a regular n-gon of circumradius R, one corner straight up (rot turns it, in radians)
export const ngon = (n, R, rot = 0) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + rot + i * 2 * Math.PI / n; return [R * Math.cos(a), R * Math.sin(a)]; });
// a wedge of a disc (a share of a circle), from angle a0 to a1 (radians, counterclockwise from +x)
export function wedge(R, a0, a1) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, R, a0, a1, false); s.lineTo(0, 0); return s;
}

// a bar standing on a baseline: set(h) resizes it in place (h in metres)
export function bar(parent, x, y0, { w = 0.6, d = 0.4, pal = 'blue', tone = 'mid', name = "Barra", z = 0 } = {}) {
  const m = part(parent, new THREE.BoxGeometry(1, 1, 1), { pal, tone, name }); m.userData.home = null;
  m.set = h => { m.visible = h > 0.005; m.scale.set(w, Math.max(h, 0.005), d); m.position.set(x, y0 + h / 2, z + d / 2); };
  return m;
}
// a straight stroke between two world points (tally marks, links, guides), moved with setStroke
export function stroke(parent, { r = 0.035, pal = 'ink', tone = 'hi', name = "Reta" } = {}) {
  const m = part(parent, new THREE.CylinderGeometry(r, r, 1, 10), { pal, tone, name }); m.userData.home = null; return m;
}
const UP = V(0, 1, 0), dd = V();
export function setStroke(m, A, B) {
  dd.subVectors(B, A); const len = dd.length(); m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dd, 0.5); m.quaternion.setFromUnitVectors(UP, dd.normalize()); m.scale.set(1, len, 1);
}
// show or hide a thing by scale (popping in), s 0..1
export const pop = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
