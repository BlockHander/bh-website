// Dynamics kit: the mechanisms every chapter of engineering dynamics draws, on calculus's graph paper (../kit.js).
// A scene is a sheet of graph paper standing in the world, in meters (math units) with x right and y up; the solids
// (blocks, wheels, pulleys, springs, cords) stand a little in front of it, so they keep their ink edges and read as
// a textbook diagram, not a simulation. Everything is placed through the board's P, so it is in the scene's meters.
// Color code across the subject: red is the thing the page is about (an acceleration, a force, the lit body),
// blue the second quantity (a velocity, a momentum); ink and paper are what stays put.
import * as THREE from 'three';
import { graphBoard, rod, setRod, dot, putAt, V } from './kit.js';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { rod, setRod, dot, putAt, V, arrow };
const Z = new THREE.Vector3(0, 0, 1);

// a board centered at world c (x, y), sized from the math window, y drawn k times taller when the numbers need it
export function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [], axes = true, xTicks = true }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks, axes });
  return Object.assign(S, { labels: S.tickLabels({ ...names, skipX, skipY, xTicks }) });
}
// a sheet with no numbers on it: a mechanism drawn to scale, its graph paper only for the eye to measure by
export function sheet(root, { c, w, h, unit = 1, grid = 0.5 }) {
  return board(root, { c, x: [-w / 2, w / 2], y: [-h / 2, h / 2], unit, grid: [grid, grid], ticks: [0, 0], axes: false, xTicks: false });
}

// a math vector (vx, vy) as an arrow from math point (x, y); k scales it (meters of paper per unit of the quantity)
export const vec = (B, a, [x, y], [vx, vy], k = 1, lift = 0.12) => setArrow(a, B.P(x, y, lift), V(vx * k * B.ux, vy * k * B.uy, 0));
export const force = (parent, pal = 'ink', name = "Lực") => arrow(parent, pal, { r: 0.03, head: 0.16, headR: 0.08, name });
export const thin = (parent, pal = 'dark', name = "Thành phần") => arrow(parent, pal, { r: 0.018, head: 0.11, headR: 0.05, name, tone: 'mid' });
// where an arrow ends (for its label), or null when it is hidden
export const tip = (a, out = 0.18) => a.visible ? a.localToWorld(V(0, a.userData.arrow.shaft.scale.y + a.userData.arrow.head + out, 0)) : null;

// a block w × h (meters), d deep, its center placed with put(x, y, angle)
export function block(B, parent, w, h, { pal = 'paper', name = "Khối", tone = 'hi', d = 0.5 } = {}) {
  const m = part(parent, box(w * B.ux, h * B.uy, d, 0.03), { pal, tone, name });
  m.userData.home = null;
  m.put = (x, y, ang = 0) => { m.position.copy(B.P(x, y, d / 2 + 0.02)); m.rotation.set(0, 0, ang); };
  return m;
}
// a wheel or disk of radius r facing the reader, with spokes so its turning shows: put(x, y, angle)
export function wheel(B, parent, r, { pal = 'paper', name = "Bánh xe", spokes = 4, d = 0.3, hub = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const R = r * B.ux;
  part(g, cyl(R, d, 64).rotateX(Math.PI / 2), { pal, tone: 'hi', name, pos: [0, 0, 0] });
  for (let i = 0; i < spokes; i++) {
    const s = part(g, box(R * 1.7, Math.max(R * 0.07, 0.03), 0.02, 0.005), { pal: 'dark', tone: 'mid', name, pos: [0, 0, d / 2 + 0.012] });
    s.rotation.z = i * Math.PI / spokes;
  }
  if (hub) part(g, cyl(Math.max(R * 0.12, 0.05), d + 0.06, 20).rotateX(Math.PI / 2), { pal: 'ink', tone: 'hi', name: `trục ${name}` });
  g.userData.home = null;
  g.put = (x, y, ang = 0) => { g.position.copy(B.P(x, y, d / 2 + 0.02)); g.rotation.set(0, 0, ang); };
  return g;
}
// a thin bar (a link, an arm) between two math points, at depth z: set(A, B)
export function bar(B, parent, { w = 0.12, pal = 'paper', name = "Thanh đòn", z = 0.2, d = 0.12 } = {}) {
  const m = part(parent, box(1, w * B.uy, d, 0.02), { pal, tone: 'hi', name });
  m.userData.home = null;
  m.set = ([xa, ya], [xb, yb]) => {
    const A = B.P(xa, ya, z), C = B.P(xb, yb, z), L = A.distanceTo(C);
    m.position.copy(A).add(C).multiplyScalar(0.5); m.scale.set(Math.max(L, 1e-3), 1, 1);
    m.rotation.set(0, 0, Math.atan2(C.y - A.y, C.x - A.x));
  };
  return m;
}
// a pin: a small ink cylinder through a joint
export function pin(B, parent, x, y, { name = "Chốt", z = 0.3 } = {}) {
  const m = part(parent, cyl(0.06, 0.12, 16).rotateX(Math.PI / 2), { pal: 'ink', tone: 'hi', name });
  m.position.copy(B.P(x, y, z)); return m;
}
// a coil spring drawn as a helix tube between two math points: set(A, B). Fixed coil count, so it stretches like one.
export function spring(B, parent, { coils = 9, r = 0.16, wire = 0.025, name = "Lò xo", pal = 'dark', z = 0.25 } = {}) {
  const n = coils * 16, geo = liveTube(n, wire, 6), m = part(parent, geo, { pal, tone: 'hi', name });
  const pts = Array.from({ length: n + 1 }, () => V()), a = V(), b = V(), u = V(), w = V();
  m.userData.home = null;
  m.set = (A, C) => {
    a.copy(B.P(A[0], A[1], z)); b.copy(B.P(C[0], C[1], z)); u.subVectors(b, a); const L = u.length(); u.normalize(); w.crossVectors(Z, u);
    for (let i = 0; i <= n; i++) {
      const s = i / n, lead = Math.min(s / 0.06, (1 - s) / 0.06, 1), ph = 2 * Math.PI * coils * s;
      pts[i].copy(a).addScaledVector(u, L * s).addScaledVector(w, r * lead * Math.sin(ph)).add(V(0, 0, r * 0.4 * lead * Math.cos(ph)));
    }
    geo.update(pts);
  };
  return m;
}
// a fixed surface between two math points, hatched on its far side (side +1: hatch below/right of A→B)
export function ground(B, parent, A, C, { name = "Mặt đất", side = 1, step = 0.25, len = 0.2, rough = false } = {}) {
  const r = rod(parent, { r: 0.03, pal: 'ink', tone: 'mid', name }); setRod(r, B.P(A[0], A[1], 0.05), B.P(C[0], C[1], 0.05));
  const dx = C[0] - A[0], dy = C[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = uy * side, ny = -ux * side, seg = [];
  for (let s = step / 2; s < L; s += step) {
    const x = A[0] + ux * s, y = A[1] + uy * s, p = B.P(x, y, 0.02), q = B.P(x + (nx - ux) * len * 0.7, y + (ny - uy) * len * 0.7, 0.02);
    seg.push(p.x, p.y, p.z, q.x, q.y, q.z);
  }
  lines(parent, seg, rough ? COLOR.ink : COLOR.mid);
  return r;
}
// a fixed curve x = fx(t), y = fy(t) on a ≤ t ≤ b as a tube (a track, a path)
export function path(B, parent, fx, fy, a, b, { n = 200, r = 0.03, pal = 'ink', tone = 'mid', name = "Lộ trình", lift = 0.03 } = {}) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(B.P(fx(t), fy(t), lift)); }
  return part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), n, r, 10), { pal, tone, name });
}
// a path redrawn every frame (a trace growing behind a particle): set(fx, fy, a, b)
export function trace(B, parent, { n = 120, r = 0.035, pal = 'red', tone = 'hi', name = "Vết vẽ", lift = 0.04 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = (fx, fy, a, b) => {
    m.visible = b - a > 1e-4;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts[i].copy(B.P(fx(t), fy(t), lift)); }
    geo.update(pts);
  };
  return m;
}
// a dashed segment between math points (a reference line, a radius of curvature)
export function dashes(B, parent, A, C, { pal = 'dark', r = 0.014, len = 0.14, gap = 0.1, name = "Đường nét đứt", tone = 'mid', lift = 0.035 } = {}) {
  const P0 = B.P(A[0], A[1], lift), P1 = B.P(C[0], C[1], lift), L = P0.distanceTo(P1), n = Math.floor(L / (len + gap));
  for (let i = 0; i <= n; i++) {
    const u0 = i * (len + gap) / L, u1 = Math.min(u0 + len / L, 1);
    if (u0 < 1) setRod(rod(parent, { r, pal, tone, name }), P0.clone().lerp(P1, u0), P0.clone().lerp(P1, u1));
  }
}
// a dashed segment that moves: set(A, C), n dashes spread along it
export function liveDashes(B, parent, { n = 12, pal = 'dark', r = 0.014, name = "Đường nét đứt", tone = 'mid', lift = 0.035 } = {}) {
  const ds = Array.from({ length: n }, () => rod(parent, { r, pal, tone, name }));
  return { set(A, C) { const P0 = B.P(A[0], A[1], lift), P1 = B.P(C[0], C[1], lift); ds.forEach((d, i) => setRod(d, P0.clone().lerp(P1, i / n), P0.clone().lerp(P1, (i + 0.55) / n))); },
    show(v) { ds.forEach(d => { if (!v) d.visible = false; }); } };
}
// an angle mark: an arc of radius r about c from angle a0 to a1 (radians), fixed
export const arc = (B, parent, [cx, cy], r, a0, a1, opt = {}) => path(B, parent, t => cx + r * Math.cos(t), t => cy + r * Math.sin(t), a0, a1, { n: 40, r: 0.015, tone: 'mid', pal: 'dark', name: "Góc", ...opt });
// a translucent flat panel standing in front of the paper (a region, a body seen in section)
export function panel(B, parent, pts, { pal = 'red', opacity = 0.2, name = "Miền", lift = 0.02 } = {}) {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(...B.P(x, y).toArray().slice(0, 2))));
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat); m.position.z = B.P(0, 0, lift).z; m.userData = { noEdge: true, part: name, tone: 0.2, baseTone: 0.2 }; parent.add(m);
  return m;
}
// a solid prism on a flat outline (a ramp, a banked road, a wall), pts in math units, d deep, standing on the paper
export function prism(B, parent, pts, { pal = 'board', name = "Mặt phẳng nghiêng", d = 0.9, tone = 'mid', opacity = 1 } = {}) {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(...B.P(x, y).toArray().slice(0, 2))));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }); geo.translate(0, 0, B.P(0, 0).z + 0.01);
  return part(parent, geo, { tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : shadeMat(pal) });
}
// a ball of radius r (math units): put(x, y)
export function ball(B, parent, r, { pal = 'paper', name = "Quả bóng", tone = 'hi' } = {}) {
  const m = part(parent, new THREE.SphereGeometry(r * B.ux, 32, 20), { pal, tone, name });
  m.userData.home = null;
  m.put = (x, y) => m.position.copy(B.P(x, y, r * B.ux + 0.02));
  return m;
}
