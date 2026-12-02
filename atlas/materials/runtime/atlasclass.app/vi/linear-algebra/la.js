// Linear algebra kit: graph paper for the plane, a corner of space for R³, and what linear algebra draws on them:
// vectors as arrows, the paper itself carried by a matrix (a grid, the unit square), parallelograms, planes through
// the origin and clouds of points. Every chapter of linear algebra draws with these, so the figures read as one book.
// A board (2D) maps math (x, y) to the world through P(x, y, lift), as calculus's graph paper does. A space (3D) maps
// math (x₁, x₂, x₃) to the world through P(x, y, z): x₁ to the right, x₂ into the page, x₃ up, so it is right-handed.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from './kit.js';
import { part, lines, arrow, setArrow, shadeMat, cyl } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
export const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

// ---------- the plane ----------
// a graph board centered at world c (k: y drawn k times taller, for large numbers); its tick labels ready for main.js
export function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {}, skipX = [], skipY = [], z = 0 }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, z];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels({ ...names, skipX, skipY }) });
}
// an arrow for the math vector (vx, vy) drawn from math point (x, y) on board B
export const setVec = (B, a, x, y, vx, vy, lift = 0.1, op) => setArrow(a, B.P(x, y, lift), V(vx * B.ux, vy * B.uy, 0), op);
// a dashed segment between math points (a projection's drop, a level), short solid dashes so it can be lit: set(a, b)
export function dashes(B, parent, { pal = 'dark', r = 0.016, len = 0.16, gapLen = 0.12, name = "Đường nét đứt", tone = 'mid', n = 40 } = {}) {
  const list = Array.from({ length: n }, () => rod(parent, { r, pal, tone, name }));
  const g = { set(a, b, lift = 0.035) {
    const A = B.P(a[0], a[1], lift), Bp = B.P(b[0], b[1], lift), L = A.distanceTo(Bp), m = Math.floor(L / (len + gapLen));
    list.forEach((s, i) => {
      if (i > m || L < 1e-3) { s.visible = false; return; }
      const u0 = i * (len + gapLen) / L, u1 = Math.min(u0 + len / L, 1);
      setRod(s, A.clone().lerp(Bp, u0), A.clone().lerp(Bp, u1));
    });
  } };
  return g;
}
// the whole line through math point p in direction d, clipped to the board (a solution set, a span): set(p, d)
export function lineThrough(B, parent, { r = 0.03, pal = 'ink', tone = 'hi', name = "Đường thẳng" } = {}) {
  const m = rod(parent, { r, pal, tone, name });
  m.set = (p, d, lift = 0.04) => {
    let lo = -1e9, hi = 1e9;
    for (const [k, a, b] of [[0, B.x0, B.x1], [1, B.y0, B.y1]]) {
      if (Math.abs(d[k]) < 1e-12) { if (p[k] < a || p[k] > b) { lo = 1; hi = 0; } continue; }
      const t1 = (a - p[k]) / d[k], t2 = (b - p[k]) / d[k];
      lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2));
    }
    m.visible = hi > lo;
    if (m.visible) setRod(m, B.P(p[0] + lo * d[0], p[1] + lo * d[1], lift), B.P(p[0] + hi * d[0], p[1] + hi * d[1], lift));
  };
  return m;
}
// the line a·x + b·y = c, clipped to the board
export const setEq = (L, a, b, c, lift) => Math.abs(b) > Math.abs(a) ? L.set([0, c / b], [1, -a / b], lift) : L.set([c / a, 0], [-b / a, 1], lift);

// a flat polygon (a parallelogram, the image of the unit square) with ink edges as rods: set([[x, y] …]) on board B
export function quad(B, parent, { pal = 'red', opacity = 0.22, name = "Miền", edge = 'ink', r = 0.022, n = 4 } = {}) {
  const P = poly(parent, { pal, opacity, name, edge, r, n });
  return { mesh: P.mesh, show: P.show, set: ps => P.set(ps.map(([x, y]) => B.P(x, y, 0.015))) };
}
// a grid of lines in math units that a 2×2 matrix carries along (the paper itself, transformed): set(A)
export function mgrid(B, parent, [x0, x1], [y0, y1], step, color = COLOR.lo) {
  const g = new THREE.Group(); g.matrixAutoUpdate = false; parent.add(g);
  const seg = [];
  for (let x = x0; x <= x1 + 1e-9; x += step) seg.push(x * B.ux, y0 * B.uy, 0, x * B.ux, y1 * B.uy, 0);
  for (let y = y0; y <= y1 + 1e-9; y += step) seg.push(x0 * B.ux, y * B.uy, 0, x1 * B.ux, y * B.uy, 0);
  lines(g, seg, color);
  const O = B.P(0, 0, 0.008);
  g.set = A => { g.matrix.set(A[0][0], A[0][1], 0, O.x, A[1][0], A[1][1], 0, O.y, 0, 0, 1, O.z, 0, 0, 0, 1); g.matrixWorldNeedsUpdate = true; };
  return g;
}
// a closed curve given by points (a circle and its image under a matrix): set([[x, y] …])
export function loop(B, parent, n = 96, { r = 0.026, pal = 'ink', tone = 'hi', name = "Đường cong" } = {}) {
  const segs = Array.from({ length: n }, () => rod(parent, { r, pal, tone, name }));
  return { set: (ps, lift = 0.04) => segs.forEach((s, i) => setRod(s, B.P(...ps[i % ps.length], lift), B.P(...ps[(i + 1) % ps.length], lift))) };
}

// an open curve through points (a graph, an orbit): set([[x, y] …]); segments past the last point are hidden
export function path(B, parent, n = 64, { r = 0.024, pal = 'ink', tone = 'hi', name = "Đường cong" } = {}) {
  const segs = Array.from({ length: n }, () => rod(parent, { r, pal, tone, name }));
  return { set: (ps, lift = 0.04) => segs.forEach((s, i) => { s.visible = i + 1 < ps.length; if (s.visible) setRod(s, B.P(...ps[i], lift), B.P(...ps[i + 1], lift)); }) };
}

// ---------- space ----------
// three axes through the origin of R³, half-length r math units, unit metres per unit, centered at world c,
// with a faint grid on the x₁x₂ floor. Everything drawn in it goes through P(x, y, z).
export function space(root, { c, r = 4, unit = 0.8, grid = 1, cage = false, names = ["<i>x</i>₁", "<i>x</i>₂", "<i>x</i>₃"] }) {
  const g = new THREE.Group(); root.add(g);
  const P = (x, y, z = 0) => V(c[0] + x * unit, c[1] + z * unit, (c[2] || 0) - y * unit);
  const seg = [];
  for (let k = -r; k <= r + 1e-9; k += grid) seg.push(...P(k, -r).toArray(), ...P(k, r).toArray(), ...P(-r, k).toArray(), ...P(r, k).toArray());
  lines(g, seg, COLOR.grid);
  if (cage) {
    const frame = [];
    for (const y of [-r, r]) for (const z of [-r, r]) frame.push(...P(-r, y, z).toArray(), ...P(r, y, z).toArray());
    for (const x of [-r, r]) for (const z of [-r, r]) frame.push(...P(x, -r, z).toArray(), ...P(x, r, z).toArray());
    for (const x of [-r, r]) for (const y of [-r, r]) frame.push(...P(x, y, -r).toArray(), ...P(x, y, r).toArray());
    lines(g, frame, COLOR.grid, 0.24);
  }
  const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e, i) => {
    const s = rod(g, { r: 0.016, pal: 'dark', tone: 'lo', name: "Trục" });
    setRod(s, P(...e.map(v => -v * r)), P(...e.map(v => v * r)));
    const t = part(g, new THREE.ConeGeometry(0.06, 0.2, 16), { pal: 'dark', tone: 'lo', name: "Trục", pos: P(...e.map(v => v * r)).toArray() });
    t.quaternion.setFromUnitVectors(V(0, 1, 0), P(...e).sub(P(0, 0, 0)).normalize());
    return i;
  });
  const labels = axes.map(i => ({ cls: 'axis', html: names[i], at: () => P(...[0, 1, 2].map(k => k === i ? r + 0.45 : 0)) }));
  return { group: g, P, unit, r, labels, ux: unit };
}
// an arrow for the math vector v drawn from math point p in space S
export const setVec3 = (S, a, p, v, op) => setArrow(a, S.P(...p), V(v[0], v[2], -v[1]).multiplyScalar(S.unit), op);
// a flat polygon from world points, both faces shaded, edges as rods: set([Vector3 …]); n corners at most
export function poly(parent, { pal = 'red', opacity = 0.22, name = "Miền", edge = 'ink', r = 0.022, n = 4, edgeTone = 'hi' } = {}) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), idx = [];
  for (let i = 1; i < n - 1; i++) idx.push(0, i, i + 1);
  geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(geo, mat); mesh.userData = { noEdge: true, part: name, tone: 0.2, baseTone: 0.2 }; parent.add(mesh);
  const sides = edge ? Array.from({ length: n }, () => rod(parent, { r, pal: edge, tone: edgeTone, name })) : [];
  const a = V(), b = V();
  let shown = true, m = n;
  return { mesh, show(v) { shown = v; mesh.visible = v; sides.forEach((s, i) => { s.visible = v && i < m; }); }, set(ps) {
    m = ps.length;
    for (let i = 0; i < n; i++) pos.set(ps[Math.min(i, m - 1)].toArray(), i * 3);
    a.subVectors(ps[1], ps[0]); b.subVectors(ps[m - 1], ps[0]); const nn = a.cross(b).normalize();
    for (let i = 0; i < n; i++) nor.set(nn.toArray(), i * 3);
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true; geo.computeBoundingSphere();
    sides.forEach((s, i) => { if (i < m) setRod(s, ps[i], ps[(i + 1) % m]); s.visible = shown && i < m; });
  } };
}
// the patch c + s·u + t·v, |s|, |t| ≤ h, of a plane in space S (the plane through c spanned by u and v)
export function plane3(S, parent, opts = {}) {
  const P = poly(parent, opts);
  return { mesh: P.mesh, set(c, u, v, h = 3, k = h) {
    P.set([[-h, -k], [h, -k], [h, k], [-h, k]].map(([s, t]) => S.P(...[0, 1, 2].map(i => c[i] + s * u[i] + t * v[i]))));
  } };
}
// a parallelepiped with edges a, b, c from the origin of space S, translucent faces and ink edges: set(a, b, c)
export function box3(S, parent, { pal = 'red', opacity = 0.18, name = "Khối hộp" } = {}) {
  const faces = Array.from({ length: 6 }, () => poly(parent, { pal, opacity, name, edge: 'ink', r: 0.018 }));
  const add = (...vs) => [0, 1, 2].map(i => vs.reduce((s, v) => s + v[i], 0));
  return { set(a, b, c) {
    const O = [0, 0, 0];
    [[O, a, b], [c, a, b], [O, b, c], [a, b, c], [O, c, a], [b, c, a]].forEach(([o, u, v], i) =>
      faces[i].set([o, add(o, u), add(o, u, v), add(o, v)].map(p => S.P(...p))));
  } };
}
// a straight segment between math points of space S
export const seg3 = (S, m, p, q) => setRod(m, S.P(...p), S.P(...q));
// many small balls, placed every frame (a cloud of points carried by a matrix): set([[x, y, z] …]) in world points
export function cloud(parent, n, { r = 0.07, pal = 'ink', name = "Các điểm" } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 12, 8), shadeMat(pal), n);
  m.userData = { tone: 0.6, baseTone: 0.6, part: name, home: null }; m.frustumCulled = false; parent.add(m);
  const o = new THREE.Object3D();
  m.set = pts => { for (let i = 0; i < n; i++) { o.position.copy(pts[i]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a short solid peg (a right-angle mark's legs, a tick in space)
export const peg = (parent, { r = 0.014, pal = 'ink', tone = 'mid', name = "Vạch đánh dấu" } = {}) => rod(parent, { r, pal, tone, name });
export { rod, setRod, arrow, setArrow, part, cyl };
