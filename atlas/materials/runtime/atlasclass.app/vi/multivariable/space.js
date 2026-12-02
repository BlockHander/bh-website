// Multivariable kit: three-dimensional graph paper and what is drawn in it (surfaces z = f(x, y), parametric surfaces,
// space curves, vectors, planes, level curves, vector fields). Every chapter of multivariable calculus draws with these,
// so the figures read as one book; the flat things (a region in the plane, a 2D board) come from calculus's kit.js.
// A frame maps math (x, y, z), z up and right-handed, to the world: X = x, Y = z, Z = −y (times unit, from at).
// Colour code across the subject: red is the thing the page is about (the tangent plane, the gradient, the flux),
// blue a second quantity (a surface, the field, the other vector); ink and greys are structure.
import * as THREE from 'three';
import { part, lines, arrow, setArrow, shadeMat, liveTube, cyl, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);
const steps = (a, b, d) => { const out = []; if (d > 0) for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) out.push(+v.toFixed(10)); return out; };

// x, y, z: the ranges drawn; grid: spacing of the floor's faint lines (0 for none); ticks: spacing of the numbers.
// floor: the grid on z = 0 (or on z = floorZ). The axes are thin grey rods with small heads, so they read in any view.
export function frame(parent, { at = [0, 0, 0], unit = 1, x: [x0, x1], y: [y0, y1], z: [z0, z1], grid = 1, ticks = 1, floor = true, floorZ = 0, axes = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (x, y, z = 0) => V(at[0] + x * unit, at[1] + z * unit, at[2] - y * unit);
  const D = (vx, vy, vz = 0) => V(vx * unit, vz * unit, -vy * unit);   // a direction (no origin)
  if (floor && grid > 0) {
    const seg = [], fz = floorZ;
    for (const x of steps(x0, x1, grid)) seg.push(...P(x, y0, fz).toArray(), ...P(x, y1, fz).toArray());
    for (const y of steps(y0, y1, grid)) seg.push(...P(x0, y, fz).toArray(), ...P(x1, y, fz).toArray());
    lines(g, seg, COLOR.grid);
  }
  if (axes) {
    const ax = (a, b, name) => {
      const d = V().subVectors(b, a), len = d.length(), m = part(g, cyl(0.016, len, 10), { pal: 'dark', tone: 'lo', name });
      m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
      const c = part(g, new THREE.ConeGeometry(0.06, 0.2, 18), { pal: 'dark', tone: 'lo', name });
      c.position.copy(b); c.quaternion.copy(m.quaternion);
    };
    if (y0 <= 0 && y1 >= 0 && z0 <= 0 && z1 >= 0) ax(P(x0, 0, 0), P(x1 + 0.3, 0, 0), 'x-axis');
    if (x0 <= 0 && x1 >= 0 && z0 <= 0 && z1 >= 0) ax(P(0, y0, 0), P(0, y1 + 0.3, 0), 'y-axis');
    if (x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0) ax(P(0, 0, z0), P(0, 0, z1 + 0.3), 'z-axis');
  }
  // labels for world.js: the axis names at the tips and numbers along each axis. skip: { x: [..], y: [..], z: [..] }
  const tickLabels = ({ xName = 'x', yName = 'y', zName = 'z', skip = {}, every = ticks, names = true } = {}) => [
    ...steps(x0, x1, every).filter(v => v !== 0 && !(skip.x ?? []).includes(v)).map(v => ({ cls: 'tick', html: fmt(v), at: () => P(v, 0, 0).add(V(0, -0.22, 0.12)) })),
    ...steps(y0, y1, every).filter(v => v !== 0 && !(skip.y ?? []).includes(v)).map(v => ({ cls: 'tick', html: fmt(v), at: () => P(0, v, 0).add(V(0.15, -0.22, 0)) })),
    ...steps(z0, z1, every).filter(v => v !== 0 && !(skip.z ?? []).includes(v)).map(v => ({ cls: 'tick', html: fmt(v), at: () => P(0, 0, v).add(V(-0.2, 0, 0.1)) })),
    ...names ? [
      { cls: 'axis', html: `<i>${xName}</i>`, at: () => P(x1 + 0.65, 0, 0) },
      { cls: 'axis', html: `<i>${yName}</i>`, at: () => P(0, y1 + 0.65, 0) },
      { cls: 'axis', html: `<i>${zName}</i>`, at: () => P(0, 0, z1 + 0.6) },
    ] : [],
  ];
  return { group: g, P, D, unit, x0, x1, y0, y1, z0, z1, tickLabels };
}

// a surface (x, y, z) = fn(u, v) over [u0, u1] × [v0, v1] as one translucent sheet, with `mesh` isolines each way drawn
// on it as flat lines (the textbook wireframe). m.set(fn) rewrites it in place for a surface that changes.
// clip: [zmin, zmax]; points outside are pulled to the nearest bound (a flat cap reads as "off the chart").
export function sheet(S, parent, fn, [u0, u1], [v0, v1], { n = 40, pal = 'blue', opacity = 0.78, name = "Mặt phẳng", mesh = 8, clip, tone = 'mid', meshColor = COLOR.mid } = {}) {
  const N = n + 1, pos = new Float32Array(N * N * 3), idx = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = i * N + j, b = a + 1, c = a + N, d = c + 1; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry(); geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const m = part(parent, geo, { pal, tone, name, mat });
  m.userData.home = null;
  const ML = mesh > 0 ? 2 * (mesh + 1) * n : 0, lpos = new Float32Array(ML * 6);
  let wire = null;
  if (ML) { wire = lines(parent, Array.from(lpos), meshColor); wire.geometry.setAttribute('position', new THREE.BufferAttribute(lpos, 3)); }
  const at = (fnc, u, v, out) => {
    let [x, y, z] = fnc(u, v);
    if (clip) z = Math.min(Math.max(z, clip[0]), clip[1]);
    return out.copy(S.P(x, y, z));
  };
  const p = V(), q = V();
  m.set = (fnc = fn) => {
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      at(fnc, u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * j / n, p); pos.set([p.x, p.y, p.z], (i * N + j) * 3);
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); geo.computeBoundingBox();
    if (!wire) return;
    let k = 0;
    const lift = 0.006;
    for (let a = 0; a <= mesh; a++) for (let s = 0; s < n; s++) {
      const uu = u0 + (u1 - u0) * a / mesh, va = v0 + (v1 - v0) * s / n, vb = v0 + (v1 - v0) * (s + 1) / n;
      at(fnc, uu, va, p); at(fnc, uu, vb, q); p.y += lift; q.y += lift; lpos.set([p.x, p.y, p.z, q.x, q.y, q.z], k); k += 6;
      const vv = v0 + (v1 - v0) * a / mesh, ua = u0 + (u1 - u0) * s / n, ub = u0 + (u1 - u0) * (s + 1) / n;
      at(fnc, ua, vv, p); at(fnc, ub, vv, q); p.y += lift; q.y += lift; lpos.set([p.x, p.y, p.z, q.x, q.y, q.z], k); k += 6;
    }
    wire.geometry.attributes.position.needsUpdate = true; wire.geometry.computeBoundingSphere();
  };
  m.wire = wire;
  m.set(fn);
  return m;
}
// the graph z = f(x, y) over a rectangle
export const graph = (S, parent, f, xr, yr, opts) => {
  const m = sheet(S, parent, (x, y) => [x, y, f(x, y)], xr, yr, opts);
  const set = m.set; m.set = (g = f) => set((x, y) => [x, y, g(x, y)]);
  return m;
};
// show or hide a sheet with its wire
export const showSheet = (m, on) => { m.visible = on; if (m.wire) m.wire.visible = on; };

// a fixed space curve (x, y, z) = fn(t), a ≤ t ≤ b, as a solid tube
export function spaceCurve(S, parent, fn, a, b, { n = 240, r = 0.035, pal = 'ink', tone = 'hi', name = "Đường cong", closed = false } = {}) {
  const pts = Array.from({ length: n + 1 }, (_, i) => S.P(...fn(a + (b - a) * i / n)));
  return part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), Math.max(n * 2, 16), r, 14, closed), { pal, tone, name });
}
// a space curve redrawn every frame (a trace growing, a slice moving): m.set(fn, a, b)
export function liveCurve3(S, parent, { n = 160, r = 0.035, pal = 'red', tone = 'hi', name = "Đường cong" } = {}) {
  const geo = liveTube(n, r, 12), m = part(parent, geo, { pal, tone, name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (fn, a, b) => {
    m.visible = Math.abs(b - a) > 1e-4;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) pts[i].copy(S.P(...fn(a + (b - a) * i / n)));
    geo.update(pts);
  };
  return m;
}

// a vector arrow sized for frames seen whole (the parts.js default is for close-ups)
export const vec3 = (parent, pal, o = {}) => arrow(parent, pal, { r: 0.045, head: 0.3, headR: 0.12, ...o });
// an arrow for math vector v drawn from math point p (scale: drawn length per unit)
export const setVec3 = (S, a, p, v, scale = 1, opacity = 1) => setArrow(a, S.P(...p), S.D(v[0] * scale, v[1] * scale, v[2] * scale), opacity);
// a point
export const ball = (parent, { r = 0.09, pal = 'ink', tone = 'hi', name = "Điểm" } = {}) => {
  const m = part(parent, new THREE.SphereGeometry(r, 24, 16), { pal, tone, name }); m.userData.home = null; return m;
};
export const putAt3 = (S, o, p) => o.position.copy(S.P(...p));
// a straight rod between two math points
export function rod3(parent, { r = 0.022, pal = 'ink', tone = 'hi', name = "Đường thẳng" } = {}) {
  const m = part(parent, cyl(r, 1, 10), { pal, tone, name });
  m.userData.home = null;
  return m;
}
const UP = V(0, 1, 0), dd = V();
export function setRod3(S, m, a, b) {
  const A = S.P(...a), B = S.P(...b);
  dd.subVectors(B, A);
  const len = dd.length();
  m.visible = len > 1e-4;
  if (!m.visible) return;
  m.position.copy(A).addScaledVector(dd, 0.5);
  m.quaternion.setFromUnitVectors(UP, dd.normalize());
  m.scale.set(1, len, 1);
}
// dashed drop lines from a point to the floor and the axes (reading off coordinates), as flat lines
export function dropLines(S, parent, color = COLOR.lo) {
  const pos = new Float32Array(6 * 3 * 2), l = lines(parent, Array.from(pos), color);
  l.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  l.set = ([x, y, z]) => {
    const pts = [[x, y, z], [x, y, 0], [x, y, 0], [x, 0, 0], [x, y, 0], [0, y, 0]];
    pts.forEach((p, i) => pos.set(S.P(...p).toArray(), i * 3));
    l.geometry.attributes.position.needsUpdate = true; l.geometry.computeBoundingSphere();
  };
  return l;
}

// level curves f(x, y) = c over a rectangle, by marching squares, chained into polylines (math (x, y) pairs)
export function contour(f, c, [x0, x1], [y0, y1], n = 120) {
  const hx = (x1 - x0) / n, hy = (y1 - y0) / n, segs = [];
  const F = (i, j) => f(x0 + i * hx, y0 + j * hy) - c;
  const cut = (i0, j0, i1, j1) => { const a = F(i0, j0), b = F(i1, j1), t = a / (a - b); return [x0 + (i0 + (i1 - i0) * t) * hx, y0 + (j0 + (j1 - j0) * t) * hy]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const s = [F(i, j), F(i + 1, j), F(i + 1, j + 1), F(i, j + 1)].map(v => v > 0);
    const e = [];
    if (s[0] !== s[1]) e.push(cut(i, j, i + 1, j));
    if (s[1] !== s[2]) e.push(cut(i + 1, j, i + 1, j + 1));
    if (s[2] !== s[3]) e.push(cut(i + 1, j + 1, i, j + 1));
    if (s[3] !== s[0]) e.push(cut(i, j + 1, i, j));
    if (e.length === 2) segs.push(e);
    else if (e.length === 4) segs.push([e[0], e[1]], [e[2], e[3]]);
  }
  // chain the segments end to end
  const key = p => `${p[0].toFixed(6)},${p[1].toFixed(6)}`, ends = new Map();
  segs.forEach((s, k) => { for (const p of s) { const kk = key(p); if (!ends.has(kk)) ends.set(kk, []); ends.get(kk).push(k); } });
  const used = new Set(), out = [];
  for (let k = 0; k < segs.length; k++) {
    if (used.has(k)) continue;
    used.add(k);
    const line = [...segs[k]];
    for (const dir of [1, 0]) {
      for (;;) {
        const tip = dir ? line.at(-1) : line[0], next = (ends.get(key(tip)) ?? []).find(m => !used.has(m));
        if (next === undefined) break;
        used.add(next);
        const [a, b] = segs[next], p = key(a) === key(tip) ? b : a;
        if (dir) line.push(p); else line.unshift(p);
      }
    }
    out.push(line);
  }
  return out;
}
// level curves drawn as tubes at height z (math), on the floor by default
export function levelCurves(S, parent, f, levels, xr, yr, { z = 0, r = 0.022, pal = 'blue', tone = 'mid', name = "Đường mức", n = 120, lift = l => z } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (const c of levels) for (const line of contour(f, c, xr, yr, n)) {
    if (line.length < 3) continue;
    const pts = line.filter((_, i) => i % 2 === 0 || i === line.length - 1).map(([x, y]) => S.P(x, y, lift(c)));
    if (pts.length < 2) continue;
    part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), Math.max(pts.length, 8), r, 8), { pal, tone, name });
  }
  return g;
}

// a vector field: arrows at the given math points; g.set(F, scale) re-aims them (F(x, y, z) → [vx, vy, vz])
export function field(S, parent, points, F, { pal = 'blue', scale = 0.3, r = 0.018, head = 0.12, headR = 0.05, name = "Mũi tên của trường", max = Infinity } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const arrows = points.map(() => arrow(g, pal, { r, head, headR, name }));
  g.set = (FF = F, sc = scale) => arrows.forEach((a, k) => {
    const p = points[k], v = FF(...p), len = Math.hypot(...v), s = len * sc > max ? max / len : sc;
    setVec3(S, a, p, v, s);
  });
  g.set();
  return g;
}
