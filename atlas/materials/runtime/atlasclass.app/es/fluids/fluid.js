// Fluids kit: what every chapter of fluid mechanics draws with, so the figures read as one book. Water is translucent
// blue with a blue outline; containers are glass (faint walls, grey edges); forces are ink arrows, pressure small ink
// arrows normal to a surface, velocity blue arrows; moving fluid is dots carried by the flow (one InstancedMesh each).
// Meters, y up; the graph paper is calculus's (../kit.js), copied in by the build. Pure helpers only: each chapter's
// world.js builds its own scenes from these.
import * as THREE from 'three';
import { part, cyl, lines, arrow, shadeMat, xAxis, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
const noEdge = o => { o.userData = { ...o.userData, noEdge: true }; return o; };

// a block of liquid: translucent, its edges drawn blue (pal 'blue' water, 'dark' a second, heavier liquid)
export function water(parent, w, h, d, pos, { opacity = 0.22, pal = 'blue', edge = COLOR.blueMid } = {}) {
  const m = noEdge(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shadeMat(pal, { opacity })));
  m.position.set(...pos); parent.add(m);
  m.add(noEdge(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: edge }))));
  return m;
}
// a liquid whose height changes: a unit box scaled in y, its bottom at y0. set(h)
export function level(parent, w, d, x, y0, z = 0, opts = {}) {
  const m = water(parent, w, 1, d, [x, y0 + 0.5, z], opts);
  m.geometry.translate(0, 0.5, 0); m.children[0].geometry.translate(0, 0.5, 0); m.position.y = y0;
  m.set = h => { m.visible = h > 1e-4; m.scale.y = Math.max(h, 1e-4); };
  return m;
}
// grey edges of any geometry (a glass tank, a ghost of where something was)
export function outline(parent, geo, pos = [0, 0, 0], color = COLOR.mid) {
  const e = noEdge(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color })));
  e.position.set(...pos); parent.add(e); return e;
}
// an open glass tank: faint walls and floor, grey edges; inner size w × h × d, floor at y0
export function tank(parent, w, h, d, [x, y0, z = 0], { name = "Tanque", walls = 0.12 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const wall = noEdge(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shadeMat('paper', { opacity: walls })));
  wall.position.set(x, y0 + h / 2, z); g.add(wall);
  outline(g, new THREE.BoxGeometry(w, h, d), [x, y0 + h / 2, z]);
  part(g, new THREE.BoxGeometry(w + 0.04, 0.02, d + 0.04), { tone: 'mid', pal: 'paper', pos: [x, y0 - 0.01, z], name });
  return g;
}
// arrows: a force (thick), a pressure (thin), a velocity (blue)
export const force = (parent, pal = 'ink', name = "Fuerza", s = 1) => arrow(parent, pal, { r: 0.022 * s, head: 0.12 * s, headR: 0.06 * s, name });
export const small = (parent, pal = 'ink', name = "Presión", s = 1) => arrow(parent, pal, { r: 0.008 * s, head: 0.05 * s, headR: 0.025 * s, name, tone: 'hi' });
// where an arrow's head is (for a label just past it)
export const tip = (a, off = 0.1) => a.visible ? a.localToWorld(V(0, a.userData.arrow.shaft.scale.y + a.userData.arrow.head + off, 0)) : V(0, -99, 0);

// many small spheres moved every frame (fluid particles, dye, bubbles): begin(), put(x, y, z) …, end()
const M4 = new THREE.Matrix4();
export function dots(parent, n, pal = 'blue', r = 0.02, name = "Partículas de fluido") {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 7), shadeMat(pal), n);
  m.userData = { noEdge: true, part: name }; m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  return { mesh: m, begin() { k = 0; }, put(x, y, z = 0) { if (k < n) { M4.makeTranslation(x, y, z); m.setMatrixAt(k++, M4); } },
    end() { m.count = k; m.instanceMatrix.needsUpdate = true; } };
}
// a small deterministic random stream, so particles sit in the same places every visit
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// a straight horizontal pipe along x whose radius follows r(x), as a translucent glass tube (open ends)
export function pipe(parent, x0, x1, r, { y = 0, z = 0, n = 120, seg = 40, opacity = 0.16, name = "Tubería" } = {}) {
  const pts = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; pts.push(new THREE.Vector2(r(x), x)); }
  const geo = xAxis(new THREE.LatheGeometry(pts, seg));
  const m = noEdge(new THREE.Mesh(geo, shadeMat('paper', { opacity })));
  m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.material.depthWrite = false;
  m.position.set(0, y, z); m.userData.part = name; parent.add(m);
  // its outline: the two silhouette lines seen from the front, and a ring at each end
  const seg2 = [];
  for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; for (const s of [1, -1]) seg2.push(a, y + s * r(a), z, b, y + s * r(b), z); }
  lines(parent, seg2, COLOR.mid);
  for (const x of [x0, x1]) ring(parent, x, y, z, r(x));
  return m;
}
// a ring standing across x (a pipe's end, a cross-section, a station mark)
export function ring(parent, x, y, z, r, color = COLOR.mid, n = 48) {
  const s = []; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n; s.push(x, y + r * Math.cos(a), z + r * Math.sin(a), x, y + r * Math.cos(b), z + r * Math.sin(b)); }
  return lines(parent, s, color);
}
// a thin solid rod between two world points, moved with setRod (a manometer's tube center, a string, a level line)
export function stick(parent, { r = 0.01, pal = 'ink', tone = 'hi', name = "Recta" } = {}) {
  const m = part(parent, cyl(r, 1, 10), { pal, tone, name }); m.userData.home = null; return m;
}
const UP = V(0, 1, 0), d = V();
export function setStick(m, A, B) {
  d.subVectors(B, A); const len = d.length(); m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(1, len, 1);
}
// a vertical glass tube (a manometer leg, a piezometer, a capillary): faint wall, grey silhouette
export function tube(parent, x, y0, y1, r, z = 0, { opacity = 0.14 } = {}) {
  const m = noEdge(new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 32, 1, true), shadeMat('paper', { opacity })));
  m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.material.depthWrite = false;
  m.position.set(x, (y0 + y1) / 2, z); parent.add(m);
  lines(parent, [x - r, y0, z, x - r, y1, z, x + r, y0, z, x + r, y1, z], COLOR.mid);
  return m;
}
// a column of liquid in a tube, from y0 up to y1 (set(y0, y1)): a cylinder scaled in y
export function column(parent, x, r, z = 0, { pal = 'blue', opacity = 0.4 } = {}) {
  const m = noEdge(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 28).translate(0, 0.5, 0), shadeMat(pal, { opacity })));
  m.position.set(x, 0, z); parent.add(m);
  m.set = (y0, y1) => { m.visible = y1 - y0 > 1e-4; m.position.y = y0; m.scale.y = Math.max(y1 - y0, 1e-4); };
  return m;
}
// a dashed horizontal level line from xa to xb at height y (a free surface, a datum, a grade line)
export function dash(parent, xa, xb, y, z = 0, { color = COLOR.axis, len = 0.08, gap = 0.06 } = {}) {
  const s = []; for (let x = xa; x < xb; x += len + gap) s.push(x, y, z, Math.min(x + len, xb), y, z);
  return lines(parent, s, color);
}
// faint graph-paper ground from x0 to x1, z from −zr to zr, one line a meter
export function ground(parent, x0, x1, zr = 2, step = 1) {
  const s = [];
  for (let x = x0; x <= x1; x += step) s.push(x, 0.001, -zr, x, 0.001, zr);
  for (let z = -zr; z <= zr; z += step) s.push(x0, 0.001, z, x1, 0.001, z);
  return lines(parent, s, COLOR.grid);
}
// a pipe of any shape from a model table P (makePipe: atS(s) → { x, y, r, tx, ty }): a translucent glass tube with
// its silhouette drawn, and where a particle is: inPipe(P, s, rf, th) → [x, y, z] (rf: fraction of the radius out, th: angle round)
export function pathPipe(parent, P, { nS = 220, nT = 40, opacity = 0.16, name = "Tubería", z = 0 } = {}) {
  const pos = [], nor = [], idx = [], sil = [];
  for (let i = 0; i <= nS; i++) {
    const p = P.atS(P.len * i / nS), t = Math.hypot(p.tx, p.ty), nx = -p.ty / t, ny = p.tx / t;
    for (let j = 0; j <= nT; j++) { const th = 2 * Math.PI * j / nT, c = Math.cos(th), s = Math.sin(th); pos.push(p.x + nx * c * p.r, p.y + ny * c * p.r, z + s * p.r); nor.push(nx * c, ny * c, s); }
    if (i) { const q = P.atS(P.len * (i - 1) / nS), tq = Math.hypot(q.tx, q.ty); for (const k of [1, -1]) sil.push(q.x - k * q.ty / tq * q.r, q.y + k * q.tx / tq * q.r, z, p.x - k * p.ty / t * p.r, p.y + k * p.tx / t * p.r, z); }
  }
  for (let i = 0; i < nS; i++) for (let j = 0; j < nT; j++) { const a = i * (nT + 1) + j, b = a + nT + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  const m = noEdge(new THREE.Mesh(g, shadeMat('paper', { opacity }))); m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.material.depthWrite = false;
  m.userData.part = name; parent.add(m);
  lines(parent, sil, COLOR.mid);
  for (const s of [0, P.len]) { const p = P.atS(s); ring(parent, p.x, p.y, z, p.r); }
  return m;
}
export const inPipe = (P, s, rf, th, z = 0) => { const p = P.atS(s), t = Math.hypot(p.tx, p.ty), r = rf * p.r;
  return [p.x - p.ty / t * Math.cos(th) * r, p.y + p.tx / t * Math.cos(th) * r, z + Math.sin(th) * r]; };
