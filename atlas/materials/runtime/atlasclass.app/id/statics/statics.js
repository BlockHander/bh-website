// Statics kit: what every statics figure is built from, so the eight chapters read as one book. Members (bars, cables,
// beams as rods between two points), the four supports (pin, roller, fixed wall, cable anchor), a moment as a curled
// arrow, an angle arc, a dimension line, and a distributed load as a row of arrows under a load curve.
// World metres, y up; a statics figure lies mostly in the x–y plane (z toward the reader), 3D ones use z too.
// Colour code across the subject: ink = the given loads and the body; red = the unknown being solved for (a reaction,
// a member force, the resultant); blue = a second quantity (components, a couple, compression where tension is red).
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';
import { rod, setRod } from './kit.js';

export { V, rod, setRod };

// a force arrow; small: the thinner arrow used for components and many-arrow loads
export const force = (parent, pal = 'ink', { name = "Gaya", small = false } = {}) =>
  small ? arrow(parent, pal, { r: 0.016, head: 0.1, headR: 0.045, name, tone: 'mid' }) : arrow(parent, pal, { r: 0.026, head: 0.16, headR: 0.07, name });
// an arrow that ends at a point (a load pressing on a beam, a reaction pushing up into a support) rather than starting there
export const setArrowTo = (a, to, vec, op = 1) => setArrow(a, to.clone().sub(vec), vec, op);
// where an arrow's label goes: just past its head
export const tipOf = (a, gap = 0.18) => a.visible ? a.localToWorld(V(0, a.userData.arrow.shaft.scale.y + gap, 0)) : null;
// the middle of an arrow's shaft, nudged sideways: for a label beside a long arrow
export const midOf = (a, off = V(0.18, 0, 0)) => a.visible ? a.localToWorld(V(0, a.userData.arrow.shaft.scale.y / 2, 0)).add(off) : null;

// a straight member between two world points, built once and placed now (bars, links, cables, booms)
export function member(parent, A, B, { r = 0.06, pal = 'paper', tone = 'mid', name = "Batang" } = {}) {
  const m = part(parent, new THREE.CylinderGeometry(r, r, 1, 16), { pal, tone, name });
  setRod(m, A, B);
  return m;
}
// a joint: a pin through two or more members
export const joint = (parent, at, { r = 0.1, name = "Titik buhul", pal = 'ink' } = {}) =>
  part(parent, new THREE.CylinderGeometry(r, r, 0.22, 20).rotateX(Math.PI / 2), { pal, tone: 'hi', name, pos: at.toArray() });

// ground hatching under a support: short slanted strokes along a base line
export function hatch(parent, x0, x1, y, z = 0, { step = 0.12, len = 0.14 } = {}) {
  const h = [];
  for (let x = x0; x <= x1 + 1e-9; x += step) h.push(x, y, z, x - len, y - len, z);
  h.push(x0 - len, y, z, x1, y, z);
  return lines(parent, h, COLOR.mid);
}
// a pin support under point P: a triangle on the ground, the pin at its top. Two reaction components.
export function pinSupport(parent, P, { s = 0.42, name = "Tumpuan sendi", depth = 0.4 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const sh = new THREE.Shape(); sh.moveTo(-s / 2, -s * 0.9); sh.lineTo(s / 2, -s * 0.9); sh.lineTo(0, 0); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); geo.translate(0, 0, -depth / 2);
  part(g, geo, { pal: 'base', tone: 'mid', name });
  joint(g, V(0, 0, 0), { r: 0.07, name });
  hatch(g, -s * 0.7, s * 0.7, -s * 0.9);
  g.position.copy(P);
  return g;
}
// a roller support: a small block on two rollers. One reaction, normal to the surface.
export function rollerSupport(parent, P, { s = 0.42, name = "Tumpuan rol", depth = 0.4 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(s * 0.9, s * 0.45, depth, 0.03), { pal: 'base', tone: 'mid', name, pos: [0, -s * 0.25, 0] });
  for (const x of [-s * 0.22, s * 0.22]) part(g, new THREE.CylinderGeometry(s * 0.14, s * 0.14, depth, 18).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name, pos: [x, -s * 0.62, 0] });
  hatch(g, -s * 0.7, s * 0.7, -s * 0.76);
  g.position.copy(P);
  return g;
}
// a fixed support: a wall the member is built into. Two forces and a moment.
export function wall(parent, P, { h = 1.6, w = 0.3, depth = 0.9, name = "Tumpuan jepit", side = -1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, depth, 0.02), { pal: 'base', tone: 'mid', name, pos: [side * w / 2, 0, 0] });
  const hh = [];
  for (let y = -h / 2; y <= h / 2 + 1e-9; y += 0.14) hh.push(side * w, y, depth / 2 + 0.001, side * (w + 0.14), y - 0.14, depth / 2 + 0.001);
  lines(g, hh, COLOR.mid);
  g.position.copy(P);
  return g;
}
// a flat ceiling slab (cables hang from it)
export const ceiling = (parent, at, w, d = 0.6, name = "Langit-langit") => part(parent, box(w, 0.1, d, 0.02), { pal: 'base', tone: 'lo', name, pos: at });

// a moment: a curled arrow of radius r around the z axis at its centre. setMoment(m, M, scale): the arc's sweep grows with
// |M| (up to 300°), counterclockwise for M > 0. Built as a live tube plus a cone.
export function momentArrow(parent, pal = 'red', { r = 0.45, tube = 0.024, name = "Momen", n = 48 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const geo = new THREE.TorusGeometry(r, tube, 8, n, Math.PI * 2);
  const mat = shadeMat(pal).clone(); mat.depthTest = false; mat.transparent = true;
  const ring = part(g, geo, { pal, tone: 'hi', name, mat }); ring.renderOrder = 10;
  const head = part(g, new THREE.ConeGeometry(tube * 3, tube * 7, 20), { pal, tone: 'hi', name, mat }); head.renderOrder = 10;
  ring.userData.home = head.userData.home = null;
  g.userData.m = { ring, head, r, n, tube };
  return g;
}
export function setMoment(g, M, { scale = 1, max = 300, start = -60 } = {}) {
  const { ring, head, r, tube } = g.userData.m;
  const sweep = Math.min(Math.abs(M) * scale, max) * Math.PI / 180;
  g.visible = sweep > 0.05;
  if (!g.visible) return;
  // a torus can't change its arc in place, so rebuild only when the sweep moves by a degree
  const key = Math.round(sweep * 180 / Math.PI);
  if (ring.userData.key !== key) { ring.geometry.dispose(); ring.geometry = new THREE.TorusGeometry(r, tube, 8, Math.max(8, Math.round(key / 6)), sweep); ring.userData.key = key; }
  // counterclockwise: the arc runs from start up by sweep; clockwise: from start down, which is the same arc begun lower
  const a0 = start * Math.PI / 180, dir = Math.sign(M) || 1;
  ring.rotation.set(0, 0, dir > 0 ? a0 : a0 - sweep);
  const end = a0 + dir * sweep;
  head.position.set(r * Math.cos(end), r * Math.sin(end), 0);
  head.rotation.set(0, 0, end + (dir > 0 ? 0 : Math.PI));
}

// an angle arc in a plane (flat line): centre C, from direction a to direction b (unit vectors), radius r
export function angleArc(parent, C, a, b, r = 0.5, color = COLOR.axis) {
  const pts = [], n = 24, ang = a.angleTo(b), ax = V().crossVectors(a, b).normalize();
  if (ang < 1e-4) return null;
  for (let i = 0; i < n; i++) {
    const p = a.clone().applyAxisAngle(ax, ang * i / n).multiplyScalar(r).add(C), q = a.clone().applyAxisAngle(ax, ang * (i + 1) / n).multiplyScalar(r).add(C);
    pts.push(p.x, p.y, p.z, q.x, q.y, q.z);
  }
  return lines(parent, pts, color);
}
// a dimension line from A to B, offset by off, with end ticks (the label goes at its middle, set by the chapter)
export function dimLine(parent, A, B, off = V(0, -0.4, 0), color = COLOR.axis) {
  const a = A.clone().add(off), b = B.clone().add(off), t = off.clone().setLength(0.12);
  return lines(parent, [a.x, a.y, a.z, b.x, b.y, b.z, a.x - t.x, a.y - t.y, a.z - t.z, a.x + t.x, a.y + t.y, a.z + t.z,
    b.x - t.x, b.y - t.y, b.z - t.z, b.x + t.x, b.y + t.y, b.z + t.z, A.x, A.y, A.z, a.x + t.x, a.y + t.y, a.z + t.z, B.x, B.y, B.z, b.x + t.x, b.y + t.y, b.z + t.z], color);
}

// a distributed load on a beam along x from x0 to x1 at height y: n small arrows down to the beam, their tops on the load
// curve. set(w) takes w(x) in kN/m and draws each arrow k·w(x) long; a flat ink line runs along their tops.
export function distLoad(parent, { x0, x1, y, z = 0, n = 13, k = 0.25, pal = 'ink', name = "Beban terdistribusi" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const arrows = Array.from({ length: n }, () => arrow(g, pal, { r: 0.014, head: 0.1, headR: 0.04, name, tone: 'mid' }));
  const N = 40, tops = Array.from({ length: N + 1 }, () => V());
  const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 6), 3));
  const topLine = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: COLOR.ink })); topLine.userData = { noEdge: true }; g.add(topLine);
  g.set = (w, op = 1) => {
    arrows.forEach((a, i) => { const x = x0 + (x1 - x0) * i / (n - 1), L = k * w(x); setArrowTo(a, V(x, y, z), V(0, -L, 0), L > 0.03 ? op : 0); });
    const p = lineGeo.attributes.position.array;
    for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; tops[i].set(x, y + k * w(x), z); }
    for (let i = 0; i < N; i++) { p.set([tops[i].x, tops[i].y, tops[i].z, tops[i + 1].x, tops[i + 1].y, tops[i + 1].z], i * 6); }
    lineGeo.attributes.position.needsUpdate = true; topLine.visible = op > 0.01;
  };
  return g;
}

// a crate: the usual load in a statics figure (a labelled box)
export const crate = (parent, s = 0.6, name = "Peti") => part(parent, box(s, s, s, 0.03), { tone: 'hi', name });
// a thin line between two world points (a cable drawn as a tube): returns a rod placed now
export const cable = (parent, A, B, name = "Kabel") => { const c = rod(parent, { r: 0.016, pal: 'ink', name }); setRod(c, A, B); return c; };
