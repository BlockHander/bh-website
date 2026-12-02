// Science K–2 kit: the small things every chapter of the book draws with, as paper solids standing on the page and
// facing the camera at +z, so the figures read as one book. Ground and water slabs, balls, carts and blocks, a sun,
// clouds and drops, plants that grow, trees, simple animals built from paper solids (no drawn likenesses), a
// thermometer, bars for a chart, straight strokes and arrows. Sizes are in world metres; a chapter places what these
// return and moves them from its one clock. Chapters reach this file as ../k2s.js (tools/build.mjs copies the subject whole).
import * as THREE from 'three';
import { part, box, cyl, zAxis, lines, liveTube, shadeMat, arrow, setArrow, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V, arrow, setArrow, COLOR, lines, liveTube };
export const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// a phase that rises over [a, b] of the run and falls back over [c, d], so the loop closes
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
// how many of n steps, spread evenly over [a, b] of the run, have happened by u
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
// a seeded random sequence, for scatter fixed at build time (never at frame time)
export const rng = (seed = 7) => () => (seed = seed * 16807 % 2147483647) / 2147483647;

// labels: a fixed one, and one whose text is read live
export const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
export const live = (at, text, cls = 'num') => ({ cls, html: '', at, text });
// a part the chapter's update moves itself (the explode spring leaves it alone)
export const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// show or hide a thing by scale (popping in), s 0..1; base is its full size
export const pop = (o, s, base = 1) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001) * base); };
// a see-through solid (a ghost, a shadow, a glass pane); fadeMat's opacity can be changed per frame
export const ghost = (pal, opacity = 0.3) => shadeMat(pal, { opacity });
export const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };

const SPH = new THREE.SphereGeometry(1, 40, 24);
// a ball of radius r (a unit sphere scaled, so it can grow); sy squashes it into an egg or a cloud puff
export const ball = (parent, r, { pal = 'paper', tone = 'mid', name = "Quả bóng", sy = 1, moving = true } = {}) => {
  const m = part(parent, SPH, { pal, tone, name }); m.scale.set(r, r * sy, r); if (moving) m.userData.home = null; return m;
};
// a block (a box with soft corners)
export const block = (parent, [w, h, d], { pal = 'paper', tone = 'mid', name = "Khối", pos = [0, 0, 0], moving = false } = {}) => {
  const m = part(parent, box(w, h, d, Math.min(w, h, d) * 0.1), { pal, tone, name, pos }); if (moving) m.userData.home = null; return m;
};

// the ground: a flat slab whose top is at y = 0, from x0 to x1, d deep
export const ground = (parent, x0, x1, { d = 3, name = "Mặt đất", pal = 'base', y = 0, tone = 'lo' } = {}) =>
  part(parent, box(x1 - x0, 0.2, d, 0.04), { pal, tone, name, pos: [(x0 + x1) / 2, y - 0.1, 0] });

// a flat shape cut from card: a list of [x, y] extruded `depth` toward the reader (land, water, a house wall)
export function slab(parent, pts, { depth = 0.12, pal = 'paper', tone = 'mid', name = "Hình", opacity = 1, z = 0 } = {}) {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 32 }).translate(0, 0, z);
  return part(parent, geo, { pal, tone, name, ...(opacity < 1 ? { mat: shadeMat(pal, { opacity }) } : {}) });
}

// a straight stroke between two world points (a sun ray, a sound line, a stem, a string), moved with setStroke
export function stroke(parent, { r = 0.035, pal = 'ink', tone = 'hi', name = "Đường thẳng", mat } = {}) {
  const m = part(parent, new THREE.CylinderGeometry(r, r, 1, 10), { pal, tone, name, ...(mat ? { mat } : {}) }); m.userData.home = null; return m;
}
const UP = V(0, 1, 0), dd = V();
export function setStroke(m, A, B) {
  dd.subVectors(B, A); const len = dd.length(); m.visible = len > 1e-4; if (!m.visible) return;
  m.position.copy(A).addScaledVector(dd, 0.5); m.quaternion.setFromUnitVectors(UP, dd.normalize()); m.scale.set(1, len, 1);
}
// a curve through fixed points (a path, a river, a hill's outline): a tube
export function tube(parent, pts, { r = 0.03, pal = 'dark', tone = 'mid', name = "Lộ trình", closed = false } = {}) {
  return part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(24, pts.length * 12), r, 8, closed), { pal, tone, name });
}

// a cart: a box body on four wheels, its bottom at y = 0 and centred on its origin; wheels(dx) turns them as it rolls dx
export function cart(parent, { w = 2.0, h = 0.8, d = 1.1, pal = 'paper', name = "Toa xe" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const r = 0.26;
  part(g, box(w, h, d, 0.08), { pal, tone: 'mid', name, pos: [0, r + h / 2 + 0.04, 0] });
  const wheels = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const wg = new THREE.Group(); wg.position.set(sx * (w / 2 - 0.36), r, sz * (d / 2)); g.add(wg);
    const m = part(wg, zAxis(cyl(r, 0.12, 28)), { pal: 'ink', tone: 'mid', name: "Bánh xe" }); m.userData.home = null;
    part(wg, box(r * 1.5, 0.05, 0.14, 0.01), { pal: 'dark', tone: 'lo', name: "Bánh xe" }).userData.home = null;
    wheels.push(wg);
  }
  g.roll = dx => { for (const wg of wheels) wg.rotation.z = -dx / r; };
  return g;
}

// the Sun: a ball with short rays around it (the rays are rods in the page's plane)
export function sun(parent, at, { r = 0.8, pal = 'red', name = "Mặt Trời", rays = 12, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, SPH, { pal, tone, name }).scale.setScalar(r);
  for (let k = 0; k < rays; k++) {
    const a = k * TAU / rays, m = part(g, cyl(0.05, r * 0.45, 8), { pal, tone, name: `${name}, tia nắng`, pos: [Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, 0] });
    m.rotation.z = a - Math.PI / 2;
  }
  return g;
}
// a cloud: a few overlapping puffs; dark makes a rain cloud
export function cloud(parent, at, { s = 1, pal = 'paper', name = "Mây" } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  for (const [x, y, r] of [[-0.9, 0, 0.55], [-0.25, 0.3, 0.75], [0.5, 0.15, 0.65], [1.05, -0.05, 0.45], [0.1, -0.15, 0.55]])
    part(g, SPH, { pal, tone: 'mid', name, pos: [x * s, y * s, 0] }).scale.set(r * s, r * s * 0.85, r * s * 0.7);
  return g;
}
// many small copies (rain drops, snowflakes, seeds, sand grains): one InstancedMesh, placed by set(i, x, y, z, s)
export function swarm(parent, geo, n, { pal = 'blue', tone = 'lo', name = "Giọt nước" } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: 0.4, baseTone: 0.4, part: name, home: null, ex: V() };
  m.frustumCulled = false; parent.add(m);
  const o = new THREE.Object3D();
  m.place = (i, x, y, z, s = 1) => { o.position.set(x, y, z); o.scale.setScalar(Math.max(s, 1e-4)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  return m;
}
export const DROP = new THREE.SphereGeometry(0.07, 10, 8).scale(1, 1.8, 1);

// a plant in a pot or in the ground: stem, leaves in pairs up the stem, an optional flower head. grow(k) sets its
// height as a share of full (0..1) and droop(k) bends it over (a thirsty plant, 0..1). Its foot is at its origin.
export function plant(parent, { h = 2.4, leaves = 3, flower = true, pal = 'paper', leafPal = 'paper', flowerPal = 'red', name = "Thực vật", pot = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  if (pot) part(g, cyl(0.42, 0.6, 28, 0.32), { pal: 'base', tone: 'mid', name: "Nồi", pos: [0, 0.3, 0] });
  const top = new THREE.Group(); top.position.y = pot ? 0.6 : 0; g.add(top);
  const stem = mover(top, cyl(0.045, 1, 10).translate(0, 0.5, 0), { pal, tone: 'mid', name: `${name}, thân cây` });
  const leafG = new THREE.SphereGeometry(1, 20, 12).scale(0.42, 0.13, 0.2);
  const lv = [];
  for (let i = 0; i < leaves; i++) for (const sd of [-1, 1]) {
    const m = mover(top, leafG, { pal: leafPal, tone: 'mid', name: `${name}, lá` }); m.userData.f = (i + 1) / (leaves + 1); m.userData.sd = sd; lv.push(m);
  }
  const head = new THREE.Group(); top.add(head);
  if (flower) {
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6, m = part(head, leafG, { pal: flowerPal, tone: 'mid', name: `${name}, cánh hoa`, pos: [Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0] }); m.rotation.z = a; m.scale.set(0.8, 1.6, 1); m.userData.home = null; }
    part(head, SPH, { pal: 'ink', tone: 'mid', name: `${name}, nhụy hoa ở giữa` }).scale.setScalar(0.17);
  }
  let H = h, D = 0;
  const pose = () => {
    stem.scale.set(1, Math.max(H, 0.01), 1); stem.rotation.z = -D * 0.9;
    const tip = (f) => V(Math.sin(D * 0.9 * f) * H * f, Math.cos(D * 0.9 * f) * H * f, 0);
    for (const m of lv) { const p = tip(m.userData.f); m.position.set(p.x + m.userData.sd * 0.36 * Math.min(1, H / h + 0.2), p.y, 0.02); m.rotation.z = m.userData.sd * (0.35 - D * 0.9) - D * 0.6; m.visible = H > h * m.userData.f * 0.9; m.scale.setScalar(clamp(H / h * 1.2, 0.2, 1)); }
    const p = tip(1); head.position.set(p.x, p.y + 0.12, 0.05); head.rotation.z = -D * 1.2; head.visible = H > h * 0.85;
  };
  g.grow = k => { H = Math.max(k, 0.02) * h; pose(); };
  g.droop = k => { D = k; pose(); };
  g.tipAt = () => head.position.clone().add(top.position).applyMatrix4(g.matrixWorld);
  pose();
  return g;
}
// a tree: a trunk and a round crown; its foot at its origin
export function tree(parent, { h = 3.2, r = 1.2, pal = 'paper', name = "Cây" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.16, h * 0.55, 14, 0.22), { pal: 'dark', tone: 'mid', name: `${name}, thân cây`, pos: [0, h * 0.275, 0] });
  for (const [x, y, s] of [[0, h * 0.7, 1], [-r * 0.55, h * 0.6, 0.7], [r * 0.55, h * 0.62, 0.72]]) part(g, SPH, { pal, tone: 'mid', name: `${name}, tán lá`, pos: [x, y, 0] }).scale.set(r * s, r * s * 0.85, r * s * 0.8);
  return g;
}

// a simple four-legged animal from paper solids, facing +x: body, head, ears, legs, tail. s scales it. Its feet at its
// origin. step(t) swings the legs (t in turns of the stride), so it can walk.
export function animal(parent, { s = 1, pal = 'paper', name = "Động vật", ears = 'up', tail = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const bodyY = 0.75 * s;
  part(g, SPH, { pal, tone: 'mid', name: `${name}, thân mình`, pos: [0, bodyY, 0] }).scale.set(0.8 * s, 0.42 * s, 0.4 * s);
  const head = part(g, SPH, { pal, tone: 'mid', name: `${name}, đầu`, pos: [0.85 * s, bodyY + 0.32 * s, 0] }); head.scale.set(0.32 * s, 0.28 * s, 0.26 * s);
  part(g, SPH, { pal: 'ink', tone: 'mid', name: `${name}, mắt`, pos: [1.04 * s, bodyY + 0.4 * s, 0.18 * s] }).scale.setScalar(0.05 * s);
  for (const sz of [-1, 1]) {
    const e = part(g, new THREE.ConeGeometry(0.09 * s, ears === 'up' ? 0.42 * s : 0.22 * s, 12), { pal, tone: 'mid', name: `${name}, tai`, pos: [(0.83 + sz * 0.11) * s, bodyY + (ears === 'up' ? 0.68 : 0.55) * s, sz * 0.12 * s] });
    e.rotation.z = (ears === 'up' ? 0.12 : 0.9) - sz * 0.22;   // the two ears splay apart, so both read from the front
  }
  if (tail) part(g, SPH, { pal, tone: 'mid', name: `${name}, đuôi`, pos: [-0.85 * s, bodyY + 0.12 * s, 0] }).scale.setScalar(0.14 * s);
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const lg = new THREE.Group(); lg.position.set(sx * 0.45 * s, bodyY - 0.2 * s, sz * 0.2 * s); g.add(lg);
    const m = part(lg, cyl(0.07 * s, 0.6 * s, 10), { pal, tone: 'mid', name: `${name}, chân`, pos: [0, -0.28 * s, 0] }); m.userData.home = null;
    lg.userData.ph = (sx * sz > 0 ? 0 : 0.5); legs.push(lg);
  }
  g.step = t => { for (const lg of legs) lg.rotation.z = Math.sin(TAU * (t + lg.userData.ph)) * 0.35; };
  return g;
}
// a bird from paper solids, facing +x: body, head, beak, two wings. flap(t) beats the wings (t in beats). Origin at its body.
export function bird(parent, { s = 1, pal = 'paper', name = "Chim", beakPal = 'dark' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, SPH, { pal, tone: 'mid', name: `${name}, thân mình` }).scale.set(0.5 * s, 0.3 * s, 0.28 * s);
  part(g, SPH, { pal, tone: 'mid', name: `${name}, đầu`, pos: [0.45 * s, 0.22 * s, 0] }).scale.setScalar(0.2 * s);
  part(g, SPH, { pal: 'ink', tone: 'mid', name: `${name}, mắt`, pos: [0.56 * s, 0.28 * s, 0.13 * s] }).scale.setScalar(0.035 * s);
  const bk = part(g, new THREE.ConeGeometry(0.06 * s, 0.22 * s, 10), { pal: beakPal, tone: 'mid', name: `${name}, mỏ`, pos: [0.72 * s, 0.2 * s, 0] }); bk.rotation.z = -Math.PI / 2;
  const wings = [-1, 1].map(sz => { const w = new THREE.Group(); w.position.set(-0.05 * s, 0.12 * s, sz * 0.2 * s); g.add(w); const m = part(w, SPH, { pal, tone: 'mid', name: `${name}, cánh`, pos: [0, 0, sz * 0.32 * s] }); m.scale.set(0.3 * s, 0.05 * s, 0.34 * s); m.userData.home = null; w.userData.sz = sz; return w; });
  g.flap = t => { for (const w of wings) w.rotation.x = w.userData.sz * Math.sin(TAU * t) * 0.6; };
  return g;
}

// a thermometer standing on its foot: a glass tube, a bulb and a red column. set(k) fills it to the share k (0..1).
export function thermometer(parent, at, { h = 3, name = "Nhiệt kế", ticks = 10 } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, cyl(0.16, h, 20), { pal: 'paper', tone: 'mid', name, pos: [0, h / 2 + 0.25, -0.02], mat: shadeMat('paper', { opacity: 0.5 }) });
  part(g, SPH, { pal: 'red', tone: 'hi', name: `${name}, bầu nhiệt kế`, pos: [0, 0.22, 0] }).scale.setScalar(0.28);
  const col = mover(g, cyl(0.08, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'hi', name: `${name}, chất lỏng màu đỏ` }); col.position.y = 0.3;
  const seg = []; for (let k = 0; k <= ticks; k++) { const y = 0.45 + k * (h - 0.4) / ticks; seg.push(0.18, y, 0.1, k % 5 ? 0.3 : 0.4, y, 0.1); }
  lines(g, seg, COLOR.axis);
  const top = at.y + 0.45;
  g.set = k => col.scale.set(1, Math.max(0.15 + clamp(k, 0, 1) * (h - 0.4), 0.01), 1);
  g.levelAt = k => V(at.x, top + clamp(k, 0, 1) * (h - 0.4), at.z);
  g.set(0.3);
  return g;
}

// a bar standing on a baseline: set(h) resizes it in place (h in metres)
export function bar(parent, x, y0, { w = 0.6, d = 0.4, pal = 'blue', tone = 'mid', name = "Thanh đòn", z = 0 } = {}) {
  const m = part(parent, new THREE.BoxGeometry(1, 1, 1), { pal, tone, name }); m.userData.home = null;
  m.set = h => { m.visible = h > 0.005; m.scale.set(w, Math.max(h, 0.005), d); m.position.set(x, y0 + h / 2, z + d / 2); };
  return m;
}
// a board: a flat card behind a chart or a sign, centred at c
export const board = (parent, c, w, h, name = "Bảng", pal = 'board') => part(parent, box(w, h, 0.08, 0.04), { pal, tone: 'lo', name, pos: [c.x, c.y, c.z - 0.05] });

// a ball half in light (the Earth, the Moon): a paper hemisphere toward the light and a dark one away from it.
// face(dir) turns the lit side toward a direction (a Vector3, the way to the Sun).
const HEMI = new Map();
const hemi = r => { if (!HEMI.has(r)) HEMI.set(r, new THREE.SphereGeometry(r, 40, 20, 0, TAU, 0, Math.PI / 2)); return HEMI.get(r); };
export function litBall(parent, r, { name = "Quả bóng", day = 'paper', night = 'ink', pos = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const a = part(g, hemi(r), { pal: day, tone: 'mid', name: `${name}, nửa được chiếu sáng` }), b = part(g, hemi(r), { pal: night, tone: 'mid', name: `${name}, nửa tối` });
  a.userData.home = b.userData.home = null;
  const up = V(0, 1, 0), q = new THREE.Quaternion(), flip = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI);
  g.face = dir => { q.setFromUnitVectors(up, dir.clone().normalize()); a.quaternion.copy(q); b.quaternion.copy(q).multiply(flip); };
  g.face(V(-1, 0, 0));
  return g;
}
