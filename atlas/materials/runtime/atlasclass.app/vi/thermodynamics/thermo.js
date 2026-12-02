// Thermodynamics kit: the shapes every chapter of the subject draws with, so the book reads as one. A gas is a swarm of
// paper atoms inside a translucent box or cylinder; a reservoir is a big paper block in one hue; a flowing fluid is a
// stream of small beads along a pipe; energy is bars standing on a zero line. Built over parts.js (solids) and the
// calculus kit (graph paper); every colour is a PALETTE name or a COLOR value. Each world.js passes its own clock in.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, TONE, xAxis, zAxis, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
export const smooth = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
// a fade at both ends of a run u ∈ [0, 1], so a loop can restart unseen
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a see-through wall (cylinders, boxes, pipes)
export const glassMat = (opacity = 0.18) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
// a material of its own that can fade (uOpacity), for things that come and go within a run
export const fadeMat = pal => shadeMat(pal, { opacity: 0.999 });
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });

// many copies of one small solid (atoms, beads): put(x, y, z, s) between begin() and end(). The mesh sits at `o` so its
// picking sphere (radius r) is where its copies are.
export function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, o = [0, 0, 0], r = 5, mat }) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
export const atomGeo = new THREE.SphereGeometry(0.13, 14, 10);

// a dashed line between two world points (boundaries, levels, extrapolations)
export function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a dashed rectangle in the plane z (a system boundary drawn around a device)
export function dashedBox(parent, [x0, y0], [x1, y1], z = 0, color = COLOR.axis) {
  const c = [V(x0, y0, z), V(x1, y0, z), V(x1, y1, z), V(x0, y1, z)];
  return c.map((p, i) => dashes(parent, p, c[(i + 1) % 4], Math.max(6, Math.round(p.distanceTo(c[(i + 1) % 4]) * 3)), color));
}

// a thermometer standing at (x, y0, z): returns set(h) that raises its red column to h (world units)
export function thermometer(g, x, y0, z, len, name = "Nhiệt kế") {
  part(g, cyl(0.075, len, 16), { tone: 'lo', name, mat: glassMat(0.35), pos: [x, y0 + len / 2, z] });
  part(g, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  const col = part(g, cyl(0.04, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  col.userData.home = null;
  return h => { col.scale.y = Math.max(0.1 + h, 0.1); };
}

// a vertical cylinder (width W, depth D, height HC, floor at y0, centred on x) with a piston: set(h) puts the piston's
// underside at height h above the floor. weight: a dark block riding on it. Returns { set, piston, weight }.
export function cylinder(cg, pg, { x, y0, W = 2.8, D = 2.0, HC = 4.4, weight = true, names = ["Xi-lanh", "Pít-tông"] }) {
  part(cg, new THREE.BoxGeometry(W, HC, D), { tone: 'lo', name: names[0], mat: glassMat(0.14), pos: [x, y0 + HC / 2, 0] });
  part(cg, box(W + 0.2, 0.12, D + 0.2, 0.02), { pal: 'base', tone: 'mid', name: `Phiên họp toàn thể ${names[0]}`, pos: [x, y0 - 0.06, 0] });
  const piston = part(pg, box(W - 0.04, 0.26, D - 0.04, 0.03), { pal: 'base', tone: 'mid', name: names[1] }); piston.userData.home = null;
  const wt = weight ? part(pg, box(1.2, 0.7, 1.1, 0.06), { pal: 'dark', tone: 'mid', name: "Trọng lực" }) : null;
  if (wt) wt.userData.home = null;
  const set = h => { piston.position.set(x, y0 + h + 0.13, 0); if (wt) wt.position.set(x, y0 + h + 0.61, 0); };
  return { set, piston, weight: wt };
}

// bars standing on a zero line at y0 (energy accounting): set([values]) with k world units per unit; negative bars hang
export function energyBars(parent, xs, y0, { k = 1, pals, names, w = 0.6 }) {
  part(parent, box(xs[xs.length - 1] - xs[0] + 1.2, 0.04, 0.9, 0.01), { pal: 'base', tone: 'lo', name: "Bằng không", pos: [(xs[0] + xs[xs.length - 1]) / 2, y0, 0] });
  const bars = xs.map((x, i) => { const m = part(parent, new THREE.BoxGeometry(w, 1, w), { pal: pals[i], tone: 'hi', name: names[i] }); m.userData.home = null; return m; });
  return vals => vals.forEach((v, i) => {
    const m = bars[i]; m.visible = Math.abs(v * k) > 0.01;
    m.scale.set(1, Math.max(Math.abs(v) * k, 1e-3), 1); m.position.set(xs[i], y0 + v * k / 2, 0);
  });
}

// a big block standing for a thermal reservoir (a furnace, the air outside): fixed temperature, any amount of heat
export const reservoir = (parent, [x, y, z], pal, name, [w, h, d] = [4.2, 1.2, 1.8]) => part(parent, box(w, h, d, 0.08), { pal, tone: 'mid', name, pos: [x, y, z] });

// a straight pipe between two world points (radius r), see-through so its stream shows
export function pipe(parent, a, b, r = 0.35, name = "Ống", opacity = 0.2) {
  const d = b.clone().sub(a), m = part(parent, cyl(r, d.length(), 28), { tone: 'lo', name, mat: glassMat(opacity) });
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return m;
}

// a stream of n beads along a polyline (world points), each bead at fraction pos(i) ∈ [0, 1) of the path's length;
// set(fn) with fn(i) → [u, scale]. A fluid flowing through a pipe or a device.
export function stream(parent, pts, n, { pal = 'blue', name = "Chất lỏng làm việc", r = 0.09, mat } = {}) {
  const seg = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), L = seg.reduce((a, b) => a + b, 0);
  const c = pts.reduce((a, p) => a.add(p), V()).multiplyScalar(1 / pts.length);
  const sw = swarm(parent, new THREE.SphereGeometry(r, 12, 8), n, { pal, tone: 'mid', name, o: c.toArray(), r: L / 2 + 1, mat });
  const at = (u, out) => { let d = u * L, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } return out.copy(pts[i]).lerp(pts[i + 1], Math.min(d / seg[i], 1)); };
  const tmp = V();
  sw.set = fn => { sw.begin(); for (let i = 0; i < n; i++) { const [u, s = 1] = fn(i); at(((u % 1) + 1) % 1, tmp); sw.put(tmp.x, tmp.y, tmp.z, s); } sw.end(); };
  sw.at = at; sw.length = L;
  return sw;
}

// the steam dome on a graph board whose x is log10(v) and y is T (°C): the saturated-liquid line, the saturated-vapor
// line and the critical point, from props.js's table [T, P, vf, vg]; rows whose vg runs off the board are left out.
export function dome(B, parent, SAT, CRIT, { dot, putAt, tone = 'hi' }) {
  const g = new THREE.Group(); parent.add(g);
  const x = Math.log10, top = B.P(x(CRIT.v), CRIT.T, 0.03);
  const liq = SAT.filter(r => r[0] >= B.y0).map(r => B.P(x(r[2]), r[0], 0.03)).concat([top]);
  const vap = SAT.filter(r => x(r[3]) <= B.x1).map(r => B.P(x(r[3]), r[0], 0.03)).concat([top]);
  for (const [pts, nm] of [[liq, "Đường lỏng bão hòa"], [vap, "Đường hơi bão hòa"]]) polyTube(g, pts, { pal: 'ink', tone, name: nm });
  putAt(B, dot(g, { r: 0.1, pal: 'ink', name: "Điểm tới hạn" }), x(CRIT.v), CRIT.T, 0.06);
  return g;
}
// the steam dome on a T–s board (x is s in kJ/(kg·K), y is T in °C), from props.js's SAT_S rows [T, sf, sg]
export function tsDome(B, parent, SAT_S, CRIT, { dot, putAt, tone = 'hi', yOf = T => T }) {
  const g = new THREE.Group(); parent.add(g);
  const top = B.P(CRIT.s, yOf(CRIT.T), 0.03);
  polyTube(g, SAT_S.map(r => B.P(r[1], yOf(r[0]), 0.03)).concat([top]), { pal: 'ink', tone, name: "Đường lỏng bão hòa" });
  polyTube(g, SAT_S.map(r => B.P(r[2], yOf(r[0]), 0.03)).concat([top]), { pal: 'ink', tone, name: "Đường hơi bão hòa" });
  putAt(B, dot(g, { r: 0.1, pal: 'ink', name: "Điểm tới hạn" }), CRIT.s, yOf(CRIT.T), 0.06);
  return g;
}
// a tube through world points (paths with corners: an isobar across the dome, a cycle's legs)
export const polyTube = (parent, pts, { r = 0.035, pal = 'ink', tone = 'hi', name = "Lộ trình" } = {}) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), Math.max(pts.length * 4, 16), r, 12), { pal, tone, name });

export { part, box, cyl, lines, arrow, setArrow, shadeMat, xAxis, zAxis, COLOR };
