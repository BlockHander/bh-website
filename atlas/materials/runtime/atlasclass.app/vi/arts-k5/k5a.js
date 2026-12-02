// Art and Music K–5 kit: the art room and the music room as paper solids standing on the page, facing the camera at +z.
// Sheets of paper, shapes cut from card, a pen that draws a line as it moves, films of colour laid over paper (so a tint
// or a shade is a real blend), and the instruments as plain solids: a drum, a
// xylophone, a string instrument, a horn, a flute, a triangle. Notation (staves, notes, a keyboard) and sound come from
// AP Music Theory's kit, copied in as ../staff.js. Sizes are in world metres; a chapter places what these return.
import * as THREE from 'three';
import { part, box, cyl, zAxis, liveTube, shadeMat, V } from './engine/parts.js';
import './engine/colors.js';   // adds the colour chapter's real hues (HUES) to PALETTE before any shadeMat('orange')

export { V };

// a sheet of paper (or a card, a canvas) standing on the page, centred at pos
export const sheet = (parent, w, h, pos, { pal = 'board', tone = 'faint', name = "Giấy", d = 0.06, ex } = {}) =>
  part(parent, box(w, h, d, 0.02), { pal, tone, name, pos, ex });

// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
export const setO = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.004; };

// a flat shape cut from card: a THREE.Shape or a list of [x, y], extruded `depth` toward the reader. opacity < 1 makes
// it a film (a layer of colour you can see through), with its own material for setO.
export function slab(parent, shape, { depth = 0.12, pal = 'paper', tone = 'mid', name = "Hình", opacity = 1, pos, ex } = {}) {
  const sh = Array.isArray(shape) ? new THREE.Shape(shape.map(([x, y]) => new THREE.Vector2(x, y))) : shape;
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 48 });
  return part(parent, geo, { pal, tone, name, pos, ex, ...(opacity < 1 ? { mat: fader(pal, opacity) } : {}) });
}
// the corners of a regular n-gon of circumradius R, one corner straight up (rot turns it, in radians)
export const ngon = (n, R, rot = 0) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + rot + i * 2 * Math.PI / n; return [R * Math.cos(a), R * Math.sin(a)]; });
export const disc = (R, n = 64) => Array.from({ length: n }, (_, i) => [R * Math.cos(i * 2 * Math.PI / n), R * Math.sin(i * 2 * Math.PI / n)]);
export const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
// a wedge of a ring, from angle a0 to a1 (radians, counterclockwise from +x), between radii r0 and R
export function wedge(R, a0, a1, r0 = 0) {
  const s = new THREE.Shape(); s.absarc(0, 0, R, a0, a1, false);
  if (r0 > 0) s.absarc(0, 0, r0, a1, a0, true); else s.lineTo(0, 0);
  return s;
}
// an organic shape: a closed outline that wanders around radius R (k waves of up to w); seeded, so it is the same each build
export function blob(R, { k = 4, w = 0.22, seed = 7, n = 96 } = {}) {
  let s = seed; const rand = () => (s = s * 16807 % 2147483647) / 2147483647;
  const amp = Array.from({ length: k }, () => [rand() * w, rand() * 2 * Math.PI]);
  return Array.from({ length: n }, (_, i) => {
    const a = i * 2 * Math.PI / n, r = R * (1 + amp.reduce((t, [m, ph], j) => t + m * Math.sin((j + 2) * a + ph) / (j + 1), 0));
    return [r * Math.cos(a), r * Math.sin(a)];
  });
}

// a pen line: a tube along a path of world points, drawn to the fraction u (0..1) of its length. set(pts, u) takes a
// path each frame; draw(u) uses the path given at build (pts). tip() is where the pen is now.
export function pen(parent, { pal = 'red', tone = 'hi', r = 0.05, n = 240, name = "Đường thẳng", pts: fixed = null } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }); m.userData.home = null;
  const out = Array.from({ length: n + 1 }, () => V()), cum = [];
  m.set = (pts, u = 1) => {
    m.visible = u > 0.002 && pts.length > 1; if (!m.visible) return;
    cum.length = 0; cum.push(0);
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const L = cum.at(-1) * Math.min(u, 1);
    let j = 1;
    for (let i = 0; i <= n; i++) {
      const s = L * i / n;
      while (j < pts.length - 1 && cum[j] < s) j++;
      const t = (s - cum[j - 1]) / Math.max(cum[j] - cum[j - 1], 1e-9);
      out[i].lerpVectors(pts[j - 1], pts[j], Math.min(Math.max(t, 0), 1));
    }
    geo.update(out);
  };
  m.draw = u => m.set(fixed, u);
  m.tip = () => out[n];
  if (fixed) m.draw(1);
  return m;
}
// a path's points sampled from a function of t in [0, 1] → V
export const path = (f, n = 200) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// a straight stroke between two world points (links, guides, a seesaw's beam), moved with setStroke
export function stroke(parent, { r = 0.035, pal = 'ink', tone = 'hi', name = "Đường thẳng" } = {}) {
  const m = part(parent, new THREE.CylinderGeometry(r, r, 1, 10), { pal, tone, name }); m.userData.home = null; return m;
}
const UP = V(0, 1, 0), dd = V();
export function setStroke(m, A, B) {
  dd.subVectors(B, A); const len = dd.length(); m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dd, 0.5); m.quaternion.setFromUnitVectors(UP, dd.normalize()); m.scale.set(1, len, 1);
}
// show or hide a thing by scale (popping in), s 0..1
export const pop = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
// a block moved and sized every frame: place(m, x0, x1, y0, y1, z0, z1)
const UNIT = new THREE.BoxGeometry(1, 1, 1);
export function block(parent, { pal = 'paper', tone = 'mid', name = "Khối" } = {}) { const m = part(parent, UNIT, { pal, tone, name }); m.userData.home = null; return m; }
export const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// recolour every mesh in a group (a part lighting red as it sounds)
export const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });

// ---------- instruments ----------
// a drum: a shell (a short cylinder) with a head on top, facing up; its foot at the origin
export function drum(parent, { r = 1, h = 0.9, pal = 'paper', name = "Tang trống" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(r, h, 48), { pal, tone: 'mid', name: `${name}: thân đàn`, pos: [0, h / 2, 0] });
  g.userData.head = part(g, cyl(r * 0.98, 0.05, 48), { pal: 'board', tone: 'hi', name: `${name}: đầu`, pos: [0, h + 0.03, 0] });
  part(g, new THREE.TorusGeometry(r, 0.05, 8, 48).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: `${name}: vành trống`, pos: [0, h, 0] });
  return g;
}
// a xylophone: n bars on two rails, each bar shorter than the one before (shorter sounds higher); bars[i] is a mesh
export function xylophone(parent, { n = 8, L0 = 2.2, L1 = 1.2, w = 0.36, gap = 0.12, name = "Đàn xylophone", names = [] } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const bars = Array.from({ length: n }, (_, i) => {
    const L = L0 + (L1 - L0) * i / (n - 1), x = (i - (n - 1) / 2) * (w + gap);
    const m = part(g, box(w, L, 0.16, 0.04), { pal: 'paper', tone: 'mid', name: names[i] ?? `Thanh ${i + 1}`, pos: [x, 0, 0.1] }); m.userData.home = null;
    return m;
  });
  for (const s of [-1, 1]) part(g, box(n * (w + gap) + 0.2, 0.12, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: `${name}: thanh ray`, pos: [0, s * 0.45, -0.04] });
  return { group: g, bars };
}
// a mallet (or a drumstick): a ball on a handle pointing up, the ball's centre at the origin
export function mallet(parent, { len = 1.6, r = 0.14, pal = 'red', name = "Dùi gõ" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, new THREE.SphereGeometry(r, 20, 14), { pal, tone: 'hi', name });
  part(g, cyl(0.035, len, 8), { pal: 'dark', tone: 'mid', name: `${name}: cán`, pos: [0, len / 2, 0] });
  return g;
}
// a string instrument of the violin family: a body, a neck, a scroll and four strings, standing upright, about 3.4 tall
// before s scales it (a violin at 1, a cello near 2); its body's centre at the origin
export function fiddle(parent, { s = 1, pal = 'paper', name = "Đàn violin" } = {}) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s);
  part(g, zAxis(cyl(0.62, 0.3, 40)), { pal, tone: 'mid', name, pos: [0, -0.55, 0] });
  part(g, zAxis(cyl(0.5, 0.3, 40)), { pal, tone: 'mid', name, pos: [0, 0.45, 0] });
  part(g, box(0.5, 0.7, 0.3, 0.05), { pal, tone: 'mid', name, pos: [0, -0.05, 0] });
  part(g, box(0.16, 1.5, 0.12, 0.03), { pal: 'ink', tone: 'mid', name: `${name}: cổ`, pos: [0, 1.55, 0.12] });
  part(g, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'ink', tone: 'mid', name: `${name}: đầu xoắn`, pos: [0, 2.35, 0.1] });
  for (const x of [-0.06, -0.02, 0.02, 0.06]) part(g, cyl(0.008, 2.7, 6), { pal: 'dark', tone: 'hi', name: `${name}: dây đàn`, pos: [x, 0.75, 0.2] });
  return g;
}
// a brass horn: a mouthpiece, a straight tube with three valves and a flared bell, lying along +x; len the tube's length
export function horn(parent, { len = 2.4, bell = 0.5, pal = 'paper', name = "Trumpet" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.07, len, 12).rotateZ(Math.PI / 2), { pal, tone: 'mid', name, pos: [len / 2, 0, 0] });
  part(g, cyl(0.07, 0.9, 32, bell).rotateZ(Math.PI / 2), { pal, tone: 'mid', name: `${name}: loa kèn`, pos: [len + 0.45, 0, 0] });
  part(g, cyl(0.06, 0.25, 12, 0.11).rotateZ(-Math.PI / 2), { pal: 'dark', tone: 'mid', name: `${name}: miệng kèn`, pos: [-0.1, 0, 0] });
  for (const x of [0.38, 0.5, 0.62]) part(g, cyl(0.06, 0.35, 12), { pal: 'dark', tone: 'mid', name: `${name}: van`, pos: [len * x, 0.2, 0] });
  return g;
}
// a flute: a long thin tube with tone holes, lying along +x
export function flute(parent, { len = 3, pal = 'paper', name = "Sáo flute" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.09, len, 16).rotateZ(Math.PI / 2), { pal, tone: 'mid', name, pos: [len / 2, 0, 0] });
  for (let i = 0; i < 6; i++) part(g, zAxis(cyl(0.045, 0.04, 12)), { pal: 'ink', tone: 'mid', name: `${name}: lỗ âm`, pos: [len * (0.45 + i * 0.07), 0, 0.09] });
  part(g, zAxis(cyl(0.05, 0.04, 12)), { pal: 'ink', tone: 'mid', name: `${name}: lỗ thổi`, pos: [len * 0.08, 0, 0.09] });
  return g;
}
// a triangle (the instrument): three rods in a triangle, open at one corner
export function triangleInst(parent, { a = 1.2, pal = 'dark', name = "Hình tam giác" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = ngon(3, a / Math.sqrt(3)).map(([x, y]) => V(x, y, 0));
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j], k) => {
    const A = P[i], B = P[j], f = k === 2 ? 0.88 : 1, m = part(g, cyl(0.035, A.distanceTo(B) * f, 10), { pal, tone: 'hi', name });
    m.position.copy(A).lerp(B, f / 2); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize());
  });
  return g;
}
