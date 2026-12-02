// The figure: one scene per topic, spread along +x, the camera flying between them page by page.
// Paper solids for the spruce, the lake, the cycles, the grasshopper, the pyramid and the web; graph paper from the
// calculus kit for the biome climate diagram and the productivity chart; atoms from chemistry's kit for the nitrogen
// and phosphorus compounds (nitrogen blue as in chemistry; oxygen grey here, so red is only ever the atom followed).
// Colour code: red for what the page is about (one warbler's zone, the place on the climate diagram, light in the
// lake, carbon added to the air, the nitrogen or phosphorus atom followed, the sun's heat, the highlighted ecosystem,
// heat lost, one food chain); blue for a second actor (another warbler, water, the ocean sink, respiration, energy
// passed on, growth, nutrients returned to the soil).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { graphBoard, rod, setRod, putAt, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { atom, bond, domains } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { part: 0, biome: 26, lake: 52, carbon: 78, nitro: 104, phos: 130, water: 156, npp: 182, budget: 208, pyr: 234, web: 260 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const TAU = 2 * Math.PI;
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ghost = (pal, opacity) => { const m = shadeMat(pal, { opacity }); m.depthWrite = false; return m; };
// fade a token in and out at the ends of its trip
const ends = u => Math.min(1, u * 8, (1 - u) * 8);
// a thin dashed line between two world points
function dashed(parent, a, b, color = COLOR.axis, step = 0.18) {
  const s = [], d = b.clone().sub(a), n = Math.max(1, Math.floor(d.length() / step));
  for (let i = 0; i < n; i += 2) s.push(...a.clone().addScaledVector(d, i / n).toArray(), ...a.clone().addScaledVector(d, Math.min(i + 1, n) / n).toArray());
  return lines(parent, s, color);
}
// a route: a faint tube through the points, an arrowhead near its end; returns the curve for tokens to ride
const tip = new THREE.ConeGeometry(0.09, 0.24, 12);
function route(g, pts, name, { r = 0.022, tone = 'faint', head = true, closed = false } = {}) {
  const cv = new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
  part(g, new THREE.TubeGeometry(cv, 48, r, 6, closed), { pal: 'dark', tone, name });
  if (head) { const t = part(g, tip, { pal: 'dark', tone: 'lo', name }); t.position.copy(cv.getPointAt(0.93)); t.quaternion.setFromUnitVectors(V(0, 1, 0), cv.getTangentAt(0.93)); }
  return cv;
}
// n tokens riding a curve once per run, evenly spaced; returns update(c)
function riders(g, cv, n, run, { pal = 'ink', r = 0.1, name = "标记", phase = 0, geo } = {}) {
  const gg = geo ?? new THREE.SphereGeometry(r, 14, 10);
  const list = Array.from({ length: n }, () => mover(g, gg, { pal, tone: 'hi', name }));
  return c => list.forEach((m, j) => { const u = (M.frac(c, run) + j / n + phase) % 1; m.position.copy(cv.getPointAt(u)); m.scale.setScalar(ends(u)); });
}
// an extruded side view (x, y) of depth d centred on z
function slab(shapePts, d) {
  const s = new THREE.Shape(shapePts.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
}
// a scene-local point helper
const at0 = (x0, y0) => (x, y, z = 0) => V(x0 + x, y0 + y, z);

// ---------- organisms: a few low-poly paper animals and plants, built once and reused by the scenes ----------
// Each stands on y = 0 facing +x in its own group (at, scale s, turned by yaw); every part carries the organism's name.
const SPH = new THREE.SphereGeometry(1, 14, 10), CONE = new THREE.ConeGeometry(1, 1, 10), STICK = new THREE.CylinderGeometry(0.6, 1, 1, 7);
const SNOUT = new THREE.ConeGeometry(1, 1, 10).rotateZ(-Math.PI / 2);          // a cone pointing +x
const CAP = new THREE.SphereGeometry(1, 14, 7, 0, TAU, 0, Math.PI / 2);         // a mushroom cap
// a blade of grass, flat, its foot at the origin; a tuft is five of them merged into one mesh
const BLADE = slab([[-0.06, 0], [0.06, 0], [0.045, 0.5], [0.005, 1], [-0.035, 0.5]], 0.02);
const TUFT = mergeGeometries([[-0.6, 0.42, 0.3], [-0.28, 0.58, -0.5], [0.02, 0.68, 0], [0.32, 0.55, 0.6], [0.62, 0.4, -0.2]].map(([rz, h, ry]) =>
  BLADE.clone().scale(1, h, 1).rotateZ(rz).rotateY(ry).translate(rz * 0.1, 0, ry * 0.05)));
const UPV = V(0, 1, 0), D3 = V();
function place(parent, at, s = 1, yaw = 0) { const g = new THREE.Group(); g.position.copy(at); g.scale.setScalar(s); g.rotation.y = yaw; parent.add(g); return g; }
// an ellipsoid (or any unit solid) at p, radii r, turned by rot
function blob(g, name, p, r, { geo = SPH, pal = 'paper', tone = 'mid', rot, mat } = {}) {
  const m = part(g, geo, { pal, tone, name, pos: p, mat }); m.scale.set(...r); if (rot) m.rotation.set(...rot); return m;
}
// a tapering limb from a to b (local points), radius r at a
function limb(g, name, a, b, r, { pal = 'dark', tone = 'mid' } = {}) {
  const A = V(...a), m = part(g, STICK, { pal, tone, name, pos: a }); D3.subVectors(V(...b), A);
  m.position.copy(A).addScaledVector(D3, 0.5); m.scale.set(r, D3.length(), r); m.quaternion.setFromUnitVectors(UPV, D3.normalize());
  return m;
}
const both = f => [-1, 1].forEach(f);
function grass(parent, at, { s = 1, yaw = 0, name = "草", pal = 'base' } = {}) { const g = place(parent, at, s, yaw); part(g, TUFT, { pal, tone: 'mid', name }); return g; }
function hopper(parent, at, { s = 1, yaw = 0, name = "蝗虫", mat } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [-0.3, 0.24, 0], [0.42, 0.12, 0.12], { rot: [0, 0, 0.12], mat });       // abdomen
  blob(g, name, [0.13, 0.27, 0], [0.17, 0.14, 0.12], { mat });                           // thorax
  blob(g, name, [0.33, 0.27, 0], [0.1, 0.15, 0.1], { rot: [0, 0, -0.45] });              // head
  blob(g, name, [-0.18, 0.36, 0], [0.42, 0.05, 0.11], { pal: 'base', rot: [0, 0, 0.1] }); // folded wings
  both(z => {
    blob(g, name, [0.37, 0.32, z * 0.08], [0.035, 0.035, 0.035], { pal: 'ink' });
    limb(g, name, [0.38, 0.38, z * 0.04], [0.72, 0.64, z * 0.12], 0.012);                 // antenna
    limb(g, name, [-0.02, 0.24, z * 0.12], [-0.42, 0.5, z * 0.15], 0.055, { pal: 'paper' }); // jumping leg: thigh
    limb(g, name, [-0.42, 0.5, z * 0.15], [-0.2, 0.0, z * 0.18], 0.02);                   // and shin
    limb(g, name, [0.08, 0.2, z * 0.1], [0.0, 0.0, z * 0.22], 0.018);
    limb(g, name, [0.22, 0.2, z * 0.08], [0.32, 0.0, z * 0.2], 0.018);
  });
  return g;
}
// a shrew (long snout, small ears) or a mouse (big ears, long tail)
function rodent(parent, at, { s = 1, yaw = 0, name = "鼩鼱", mouse = false } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [0, 0.2, 0], [0.36, 0.19, 0.18]);
  blob(g, name, [0.33, 0.21, 0], [0.16, 0.13, 0.13]);
  blob(g, name, [0.46 + (mouse ? 0 : 0.04), 0.19, 0], [mouse ? 0.14 : 0.24, 0.08, 0.08], { geo: SNOUT });
  blob(g, name, [mouse ? 0.6 : 0.71, 0.19, 0], [0.025, 0.025, 0.025], { pal: 'ink' });
  const e = mouse ? 0.1 : 0.055;
  both(z => {
    blob(g, name, [0.3, 0.32 + e * 0.5, z * 0.08], [0.025, e, e], { pal: 'base', rot: [z * 0.3, 0, 0] });
    blob(g, name, [0.42, 0.25, z * 0.07], [0.025, 0.025, 0.025], { pal: 'ink' });
    for (const x of [-0.2, 0.18]) limb(g, name, [x, 0.1, z * 0.1], [x + 0.04, 0, z * 0.12], 0.03);
  });
  const L = mouse ? 1 : 0.45;
  part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.3, 0.18, 0), V(-0.3 - 0.4 * L, 0.08, 0), V(-0.3 - 0.8 * L, 0.14 * L, 0)]), 12, 0.022, 5), { pal: 'dark', tone: 'mid', name });
  return g;
}
// an owl, perched, facing +x
function owl(parent, at, { s = 1, yaw = 0, name = "猫头鹰" } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [0, 0.45, 0], [0.3, 0.42, 0.32]);
  blob(g, name, [0.02, 0.92, 0], [0.27, 0.24, 0.3]);
  blob(g, name, [-0.26, 0.14, 0], [0.12, 0.2, 0.14], { pal: 'base', rot: [0, 0, -0.5] });   // tail
  blob(g, name, [0.28, 0.85, 0], [0.07, 0.05, 0.05], { geo: CONE, pal: 'dark', rot: [0, 0, Math.PI + 0.6] });
  both(z => {
    blob(g, name, [0.2, 0.93, z * 0.12], [0.05, 0.12, 0.12], { pal: 'board' });               // facial disc
    blob(g, name, [0.25, 0.95, z * 0.11], [0.045, 0.045, 0.045], { pal: 'ink' });
    blob(g, name, [0.0, 1.13, z * 0.16], [0.06, 0.15, 0.05], { geo: CONE, rot: [z * 0.35, 0, 0] }); // ear tuft
    blob(g, name, [-0.02, 0.45, z * 0.27], [0.24, 0.35, 0.07], { pal: 'base' });             // folded wing
    limb(g, name, [0.1, 0.12, z * 0.1], [0.2, 0, z * 0.11], 0.035);
  });
  return g;
}
// a hawk soaring overhead, seen from below: wings spread in the xy plane, head up
const wingL = [[0.1, 0.16], [0.55, 0.3], [1.0, 0.24], [1.3, 0.08], [1.22, -0.04], [1.08, -0.1], [0.6, -0.2], [0.1, -0.14]];
const WING = [slab(wingL, 0.05), slab(wingL.map(([x, y]) => [-x, y]).reverse(), 0.05)];
const TAIL = slab([[-0.08, -0.38], [0.08, -0.38], [0.24, -0.8], [0, -0.86], [-0.24, -0.8]], 0.05);
function hawk(parent, at, { s = 1, name = "鹰" } = {}) {
  const g = place(parent, at, s);
  blob(g, name, [0, 0, 0], [0.16, 0.44, 0.14]);
  blob(g, name, [0, 0.5, 0.02], [0.12, 0.13, 0.12]);
  blob(g, name, [0, 0.65, 0.06], [0.04, 0.08, 0.04], { geo: CONE, pal: 'dark' });
  WING.forEach(w => part(g, w, { pal: 'paper', tone: 'mid', name }));
  part(g, TAIL, { pal: 'base', tone: 'mid', name });
  return g;
}
function fox(parent, at, { s = 1, yaw = 0, name = "狐" } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [0, 0.42, 0], [0.42, 0.17, 0.15]);
  blob(g, name, [0.5, 0.58, 0], [0.15, 0.13, 0.13]);
  blob(g, name, [0.68, 0.53, 0], [0.2, 0.07, 0.07], { geo: SNOUT });
  blob(g, name, [0.88, 0.53, 0], [0.03, 0.03, 0.03], { pal: 'ink' });
  blob(g, name, [-0.62, 0.36, 0], [0.36, 0.11, 0.11], { pal: 'base', rot: [0, 0, 0.4] });  // brush
  blob(g, name, [-0.93, 0.22, 0], [0.09, 0.07, 0.07], { pal: 'board' });
  both(z => {
    blob(g, name, [0.47, 0.76, z * 0.07], [0.055, 0.14, 0.035], { geo: CONE });
    blob(g, name, [0.6, 0.62, z * 0.07], [0.022, 0.022, 0.022], { pal: 'ink' });
    for (const x of [-0.28, 0.28]) limb(g, name, [x, 0.4, z * 0.08], [x + 0.02, 0, z * 0.09], 0.035);
  });
  return g;
}
function deer(parent, at, { s = 1, yaw = 0, name = "鹿" } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [0, 0.82, 0], [0.45, 0.22, 0.18]);
  limb(g, name, [0.32, 0.92, 0], [0.5, 1.28, 0], 0.09, { pal: 'paper' });
  blob(g, name, [0.62, 1.3, 0], [0.17, 0.09, 0.09], { rot: [0, 0, -0.35] });
  blob(g, name, [-0.44, 0.92, 0], [0.06, 0.08, 0.05], { pal: 'board' });
  both(z => {
    for (const x of [-0.3, 0.3]) limb(g, name, [x, 0.8, z * 0.09], [x + 0.03, 0, z * 0.1], 0.035);
    blob(g, name, [0.48, 1.4, z * 0.08], [0.03, 0.08, 0.05], { pal: 'base', rot: [z * 0.6, 0, 0.3] });
    limb(g, name, [0.56, 1.38, z * 0.04], [0.48, 1.75, z * 0.18], 0.025);                   // antler
    limb(g, name, [0.5, 1.6, z * 0.12], [0.66, 1.72, z * 0.14], 0.018);
  });
  return g;
}
function snake(parent, at, { s = 1, yaw = 0, name = "蛇" } = {}) {
  const g = place(parent, at, s, yaw);
  const cv = new THREE.CatmullRomCurve3([V(-0.85, 0.07, 0.25), V(-0.5, 0.07, -0.2), V(-0.1, 0.07, 0.2), V(0.2, 0.08, 0), V(0.3, 0.38, 0), V(0.5, 0.58, 0)]);
  part(g, new THREE.TubeGeometry(cv, 40, 0.07, 8), { pal: 'paper', tone: 'mid', name });
  blob(g, name, [0.62, 0.6, 0], [0.15, 0.08, 0.1]);
  blob(g, name, [0.68, 0.64, 0.06], [0.022, 0.022, 0.022], { pal: 'ink' });
  blob(g, name, [-0.9, 0.07, 0.27], [0.12, 0.05, 0.05], { geo: SNOUT, rot: [0, Math.PI * 0.8, 0] });
  return g;
}
function oak(parent, at, { s = 1, name = "栎树" } = {}) {
  const g = place(parent, at, s);
  limb(g, name, [0, 0, 0], [0, 1.25, 0], 0.13);
  limb(g, name, [0, 0.9, 0], [-0.4, 1.3, 0], 0.06); limb(g, name, [0, 0.95, 0], [0.4, 1.35, 0], 0.06);
  for (const [x, y, z, r] of [[0, 1.65, 0, 0.55], [-0.5, 1.4, 0.1, 0.42], [0.52, 1.45, -0.05, 0.45], [0.12, 2.05, 0, 0.4], [-0.28, 1.85, -0.2, 0.36]]) blob(g, name, [x, y, z], [r, r * 0.9, r]);
  return g;
}
// fungi and an earthworm on a patch of leaf litter
function decomposers(parent, at, { s = 1, name = "分解者" } = {}) {
  const g = place(parent, at, s);
  for (const [x, z, h, r] of [[-0.3, 0, 0.42, 0.24], [0.05, 0.15, 0.3, 0.17], [0.28, -0.1, 0.22, 0.13]]) {
    limb(g, name, [x, 0, z], [x, h, z], 0.05, { pal: 'paper' }); blob(g, name, [x, h - 0.02, z], [r, r * 0.6, r], { geo: CAP, pal: 'dark' });
  }
  part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.7, 0.05, 0.3), V(-0.45, 0.05, 0.42), V(-0.2, 0.05, 0.3), V(0.1, 0.05, 0.44), V(0.4, 0.05, 0.36)]), 24, 0.04, 6), { pal: 'dark', tone: 'mid', name });
  return g;
}
// a small songbird, perched, facing +x
function songbird(parent, at, { s = 1, yaw = 0, name = "鸟", pal = 'paper' } = {}) {
  const g = place(parent, at, s, yaw);
  blob(g, name, [0, 0.12, 0], [0.17, 0.1, 0.1], { pal, tone: 'hi', rot: [0, 0, 0.35] });
  blob(g, name, [0.15, 0.2, 0], [0.075, 0.075, 0.075], { pal, tone: 'hi' });
  blob(g, name, [0.25, 0.2, 0], [0.06, 0.02, 0.02], { geo: SNOUT, pal: 'dark' });
  blob(g, name, [-0.2, 0.06, 0], [0.13, 0.015, 0.05], { pal, tone: 'hi', rot: [0, 0, 0.5] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 1.1 resource partitioning: three warblers feeding in different zones of one spruce ----------
  {
    const W = at0(ST.part, -3.4), { h: H, r: R } = M.SPRUCE;
    const env = f => R * (1 - f) + 0.08;                 // the crown's radius at a height fraction f
    // the tree is cut open toward the reader (a wedge removed), so birds feeding near the trunk can be seen
    const FRONT = M.SPRUCE.face, CUT = 1.7;
    const tr = asm('spruce', root, { title: "一棵云杉", sub: "一棵树,多处取食的地方" });
    part(tr, cyl(0.16, H, 16, 0.06), { pal: 'dark', pos: W(0, H / 2).toArray(), name: "树干" });
    const inner = shadeMat('paper').clone(); inner.side = THREE.DoubleSide;
    // seven drooping tiers of branches, each a skirt over the one below
    for (let i = 0; i < 7; i++) {
      const a = 0.06 + i * 0.13, b = a + 0.22;
      part(tr, new THREE.ConeGeometry(env(a), (b - a) * H, 14, 1, false, FRONT + CUT / 2, TAU - CUT), { pal: 'paper', tone: 'mid', pos: W(0, (a + b) / 2 * H).toArray(), name: `枝条,第 ${i + 1} 层`, mat: inner });
    }
    part(tr, box(5.6, 0.16, 3.2, 0.04), { pal: 'base', tone: 'lo', pos: W(0, -0.08).toArray(), name: "林下地面" });
    M.WARBLERS.forEach(sp => {
      const g = asm(sp.key, root, { title: sp.name, sub: `在树高 ${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% 处取食` });
      const [lo, hi] = sp.zone;
      part(g, new THREE.CylinderGeometry(env(hi) + 0.12, env(lo) + 0.12, (hi - lo) * H, 40, 1, true, FRONT + CUT / 2, TAU - CUT), { pal: sp.pal, tone: 'faint', pos: W(0, (lo + hi) / 2 * H).toArray(), name: `${sp.name}的取食区域`, mat: ghost(sp.pal, 0.14) });
      const birds = [0, 1].map(() => songbird(g, V(), { s: 1.25, name: sp.name, pal: sp.pal }));
      ups.push(st => birds.forEach((b, k) => {
        const { ang, h } = M.birdAt(sp, k, st.c), th = FRONT + ang, rr = env(h) * sp.out + 0.12;
        // three.js angles: θ = 0 faces +z; each bird faces along its path around the trunk
        b.position.copy(W(Math.sin(th) * rr, h * H, Math.cos(th) * rr)); b.rotation.y = th + (k % 2 ? 0 : Math.PI);
      }));
      labels.push(mark(sp.name, () => W(R + 1.0, (lo + hi) / 2 * H, 0), 'board'));
    });
  }

  // ---------- 1.2 biomes on a climate diagram: mean temperature across, precipitation up ----------
  {
    const B = graphBoard(root, { at: [ST.biome - 1.4, -3.4, 0], x: [-15, 30], y: [0, 300], unit: [0.2, 0.024], grid: [5, 50], ticks: [10, 100] });
    const disc = new THREE.CylinderGeometry(0.3, 0.3, 0.08, 28).rotateX(Math.PI / 2);
    M.BIOMES.forEach(b => {
      const g = asm(b.key, root, { title: b.name, sub: `约 ${b.temp} °C,年降水 ${b.precip} cm` });
      putAt(B, part(g, disc, { pal: b.key.startsWith('rain') ? 'base' : 'paper', tone: 'mid', name: b.name }), b.temp, b.precip, 0.06);
      labels.push(mark(b.name.replace(/ \(.*/, ''), () => B.P(b.temp, b.precip).add(V(0, -0.5, 0.1)), 'tick'));
    });
    const pg = asm('place', root, { title: "一个地点", sub: "它的气候决定它的生物群系" });
    const dot = mover(pg, new THREE.SphereGeometry(0.17, 20, 14), { pal: 'red', tone: 'hi', name: "一个地点" });
    const gx = rod(pg, { r: 0.012, pal: 'red', name: "它的温度" }), gy = rod(pg, { r: 0.012, pal: 'red', name: "它的降水" });
    labels.push(...B.tickLabels({ xName: "平均温度 (°C)", yName: "降水量 (cm/年)" }));
    ups.push(s => {
      const p = M.biomeTour(s.c); putAt(B, dot, p.temp, p.precip, 0.16);
      setRod(gx, B.P(p.temp, 0, 0.1), B.P(p.temp, p.precip, 0.1)); setRod(gy, B.P(-15, p.precip, 0.1), B.P(p.temp, p.precip, 0.1));
    });
  }

  // ---------- 1.3 a lake in cross-section: zones, and light fading to 1% at the photic zone's floor ----------
  {
    const s = 0.3, W = at0(ST.lake, 1.2), z = d => -d * s;          // metres of depth → scene y
    const basin = [[-6, 0], [-5, -0.35], [-3.9, -0.95], [-2.4, z(M.LAKE.depth)], [2.6, z(M.LAKE.depth)], [4.2, -0.95], [5.2, -0.35], [6, 0]];
    const yP = z(M.LAKE.photic);
    // where the basin's sides cross the photic floor
    const cross = (a, b) => a[0] + (yP - a[1]) / (b[1] - a[1]) * (b[0] - a[0]);
    const xl = cross(basin[2], basin[3]), xr = cross(basin[4], basin[5]);
    const off = ([x, y]) => [ST.lake + x, 1.2 + y];
    const ground = [[-7.5, 0.25], [-6.2, 0.25], ...basin, [6.2, 0.25], [7.5, 0.25], [7.5, z(M.LAKE.depth) - 0.9], [-7.5, z(M.LAKE.depth) - 0.9]].map(off);
    const gr = asm('benthic', root, { title: "底栖带", sub: "底部:沉积物、蠕虫、昆虫幼虫、分解者" });
    part(gr, slab(ground, 3), { pal: 'base', tone: 'lo', name: "湖底和湖岸" });
    for (let i = 0; i < 9; i++) part(gr, new THREE.SphereGeometry(0.09, 10, 8), { pal: 'dark', tone: 'mid', pos: W(-2 + i * 0.52, z(M.LAKE.depth) + 0.08, 1.2 - (i % 3) * 0.5).toArray(), name: "底栖生物" });
    const li = asm('limnetic', root, { title: "湖沼带", sub: "光照足以进行光合作用的开阔水域" });
    part(li, slab([[-6, 0], [-5, -0.35], [-3.9, -0.95], [xl, yP], [xr, yP], [4.2, -0.95], [5.2, -0.35], [6, 0]].map(off), 2.9), { pal: 'blue', tone: 'faint', name: "有阳光的水", mat: ghost('blue', 0.2) });
    const pr = asm('profundal', root, { title: "深水带", sub: "深层开阔水域:太暗,无法进行光合作用" });
    part(pr, slab([[xl, yP], [-2.4, z(M.LAKE.depth)], [2.6, z(M.LAKE.depth)], [xr, yP]].map(off), 2.9), { pal: 'blue', tone: 'faint', name: "黑暗的水", mat: ghost('blue', 0.42) });
    dashed(root, W(xl, yP, 1.47), W(xr, yP, 1.47), COLOR.redDark);
    const lt = asm('littoral', root, { title: "沿岸带", sub: "岸边的浅水:有扎根的植物" });
    for (const [x, dep] of [[-5.5, 0.15], [-4.9, 0.4], [-4.4, 0.65], [-3.95, 0.9], [4.4, 0.85], [4.9, 0.55], [5.4, 0.25]]) for (const dz of [-0.7, 0.4]) {
      const hgt = dep + 0.75;
      part(lt, cyl(0.03, hgt, 6), { pal: 'dark', tone: 'mid', pos: W(x + dz * 0.2, -dep + hgt / 2, dz).toArray(), name: "扎根植物" });
      part(lt, cyl(0.07, 0.3, 10), { pal: 'ink', tone: 'mid', pos: W(x + dz * 0.2, -dep + hgt - 0.15, dz).toArray(), name: "香蒲穗" });
    }
    // phytoplankton drifting in the lit water, each on a small closed loop
    const plank = [], pgeo = new THREE.SphereGeometry(0.06, 8, 6);
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 34; i++) plank.push({ x: -3.4 + rand() * 6.8, y: -0.25 - rand() * (yP * -1 - 0.5), zz: -1.1 + rand() * 2.2, ph: rand() * TAU, m: mover(li, pgeo, { pal: 'paper', tone: 'mid', name: "浮游植物" }) });
    const lg = asm('light', root, { title: "水中的阳光", sub: `在 ${M.LAKE.photic} m 处只剩 1%:透光带的底部` });
    [-3, -1.5, 0, 1.5, 3].forEach(x => setArrow(arrow(lg, 'red', { r: 0.03, head: 0.22, headR: 0.09, name: "阳光" }), W(x - 0.6, 2.4, 0.6), V(0.6, yP - 2.4, 0)));
    const probe = mover(lg, box(0.34, 0.5, 0.34, 0.06), { pal: 'ink', tone: 'hi', name: "光度计" });
    const halo = mover(lg, new THREE.SphereGeometry(1, 24, 16), { pal: 'red', tone: 'faint', name: "到达光度计的光", mat: ghost('red', 0.35) });
    const cable = rod(lg, { r: 0.012, pal: 'dark', name: "缆绳" });
    for (const d of [0, 5, 10, 15, 20]) labels.push(mark(`${d} m`, () => W(7.05, z(d), 1.5), 'tick'));
    labels.push(mark('littoral', () => W(-5.0, 0.55, 1.5)), mark('limnetic', () => W(0.9, -1.2, 1.5)), mark('profundal', () => W(0.2, z(15), 1.5)),
      mark('benthic', () => W(0.2, z(M.LAKE.depth) - 0.45, 1.5)), mark("透光带底部(1% 的光)", () => W(xr + 0.3, yP, 1.5), 'board'));
    ups.push(st => {
      const u = M.frac(st.c, M.LAKE.run), d = M.probeZ(st.c), y = z(d) - 0.25;
      plank.forEach(p => p.m.position.copy(W(p.x + 0.15 * Math.sin(TAU * u + p.ph), p.y + 0.1 * Math.sin(TAU * 2 * u + p.ph), p.zz)));
      probe.position.copy(W(1.2, y, 0.4)); setRod(cable, W(1.2, 0.6, 0.4), W(1.2, y + 0.25, 0.4));
      halo.position.copy(probe.position); halo.scale.setScalar(0.25 + 0.75 * Math.sqrt(M.light(d) / 100));
    });
  }

  // ---------- 1.4 the carbon cycle as the atmosphere's budget: sources pour in, sinks draw out, the rest stays ----------
  {
    const W = at0(ST.carbon, -2.2), T = M.CBUDGET.run, n = f => Math.round(f / M.C_TOKEN);
    const air = asm('air', root, { title: "大气", sub: "以 CO₂ 形式存在的碳:约 870 GtC" });
    part(air, box(4.6, 2.6, 2, 0.08), { pal: 'board', tone: 'lo', pos: W(0, 5.1).toArray(), name: "大气", mat: ghost('board', 0.4) });
    part(air, box(4.4, 1.3, 1.8, 0.04), { pal: 'base', tone: 'faint', pos: W(0, 4.5).toArray(), name: "空气中已有的 CO₂", mat: ghost('base', 0.7) });
    const add = asm('added', root, { title: "今年的增量", sub: `每年有 ${M.C_GROWTH.toFixed(1)} GtC 留在空气中` });
    const layer = mover(add, box(4.4, 1, 1.8, 0.02), { pal: 'red', tone: 'mid', name: "今年新增的碳", mat: ghost('red', 0.55) });
    part(root, box(9, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: W(-2.5, -0.15).toArray(), name: "陆地" });
    const ff = asm('fossil', root, { title: "化石燃料", sub: "煤、石油和天然气:埋藏了数百万年的碳" });
    part(ff, box(3, 1, 2.4, 0.06), { pal: 'ink', tone: 'mid', pos: W(-4.6, -1.4).toArray(), name: "煤层" });
    part(ff, cyl(0.2, 2.2, 18), { pal: 'dark', tone: 'mid', pos: W(-3.9, 1.1).toArray(), name: "烟囱" });
    part(ff, box(1.6, 0.9, 1.2, 0.05), { pal: 'paper', tone: 'mid', pos: W(-4.6, 0.45).toArray(), name: "发电厂" });
    const lu = asm('landuse', root, { title: "土地利用变化", sub: "森林被砍伐后焚烧或任其腐烂" });
    part(lu, cyl(0.22, 0.4, 14), { pal: 'dark', pos: W(-1.9, 0.2, 0.3).toArray(), name: "树桩" });
    part(lu, cyl(0.16, 1.8, 12).rotateZ(Math.PI / 2 - 0.15), { pal: 'dark', pos: W(-1.3, 0.2, -0.6).toArray(), name: "被砍倒的树干" });
    const pl = asm('plants', root, { title: "陆地植物与土壤", sub: "碳汇:光合作用吸收的多于呼吸作用释放的" });
    for (const [x, zz, hh] of [[-7.2, -0.5, 1.4], [-6.4, 0.5, 1.8], [-5.8, -0.6, 1.2]]) {
      part(pl, cyl(0.08, hh, 10), { pal: 'dark', pos: W(x, hh / 2, zz).toArray(), name: "树干" });
      part(pl, new THREE.ConeGeometry(0.55, 1.4, 20), { pal: 'paper', tone: 'mid', pos: W(x, hh + 0.5, zz).toArray(), name: "树冠" });
    }
    const oc = asm('ocean', root, { title: "海洋", sub: "碳汇:CO₂ 溶入海水" });
    part(oc, box(5, 2, 3, 0.04), { pal: 'blue', tone: 'lo', pos: W(4.5, -1).toArray(), name: "海洋", mat: ghost('blue', 0.35) });
    const sd = asm('sediment', root, { title: "沉积物与石灰岩", sub: "贝壳和碳酸盐沉积下来;最慢的储库" });
    part(sd, box(5, 0.7, 3, 0.04), { pal: 'dark', tone: 'mid', pos: W(4.5, -2.4).toArray(), name: "石灰岩" });
    part(sd, box(9, 0.7, 3, 0.04), { pal: 'base', tone: 'lo', pos: W(-2.5, -2.4).toArray(), name: "岩石" });
    const routes = [
      [ff, 'red', [W(-3.9, 2.3, 1.2), W(-3.3, 3.6, 1.2), W(-1.6, 4.6, 1.2)], n(M.CBUDGET.fossil), "化石碳"],
      [lu, 'red', [W(-1.7, 0.6, 1.2), W(-1.2, 2.4, 1.2), W(-0.7, 4.2, 1.2)], n(M.CBUDGET.landUse), "来自被砍伐土地的碳"],
      [pl, 'ink', [W(-2.1, 4.8, 1.2), W(-4.4, 4.3, 1.2), W(-6.2, 2.7, 1.2)], n(M.CBUDGET.land), "被植物吸收的碳"],
      [oc, 'blue', [W(1.9, 4.4, 1.2), W(3.6, 2.6, 1.2), W(4.4, 0.1, 1.2)], n(M.CBUDGET.ocean), "溶解到海洋中的碳"],
    ];
    const tok = new THREE.SphereGeometry(0.11, 14, 10);
    const rides = routes.map(([g, pal, pts, k, nm], i) => riders(g, route(g, pts, nm), k, T, { pal, name: nm, geo: tok, phase: i * 0.11 }));
    dashed(root, W(3, -1.6, 1.55), W(3.6, -2.15, 1.55), COLOR.axis);
    labels.push(mark('atmosphere', () => W(0, 6.75, 1)), mark(`化石燃料 +${M.CBUDGET.fossil}`, () => W(-3.0, 3.0, 1.2), 'board'), mark(`土地利用 +${M.CBUDGET.landUse}`, () => W(-0.9, 1.2, 1.2), 'board'),
      mark(`植物 −${M.CBUDGET.land}`, () => W(-6.8, 4.4, 1.2)), mark(`海洋 −${M.CBUDGET.ocean}`, () => W(3.9, 2.5, 1.2), 'board'), mark('limestone', () => W(4.5, -3.1, 1.6)),
      mark("GtC 每年", () => W(0, -3.4, 1.5), 'mark'));
    ups.push(st => {
      rides.forEach(f => f(st.c));
      const u = M.cYear(st.c), h = 0.9 * M.smooth(0, 0.85, u) * (1 - M.smooth(0.9, 1, u));
      layer.visible = h > 0.01; layer.scale.set(1, Math.max(h, 0.01), 1); layer.position.copy(W(0, 5.15 + h / 2));
    });
  }

  // ---------- 1.5 the nitrogen cycle: one nitrogen atom (red) through fixation, assimilation, ammonification,
  // nitrification and denitrification ----------
  {
    const W = at0(ST.nitro, -1), Z = 1.4;
    const at = k => { const s = M.NSTOPS.find(s => s.key === k).at; return W(s[0], s[1], Z); };
    const ai = asm('atmN', root, { title: "大气", sub: `${M.AIR_N2}% 是 N₂:最大的氮库` });
    part(ai, box(10, 2, 2.4, 0.06), { pal: 'board', tone: 'lo', pos: W(0, 4.4).toArray(), name: "空气", mat: ghost('board', 0.45) });
    const so = asm('soilN', root, { title: "土壤", sub: "微生物在这里完成循环的大部分过程" });
    part(so, box(10, 2.8, 2.2, 0.05), { pal: 'base', tone: 'lo', pos: W(0, -1.4).toArray(), name: "土壤" });
    part(so, box(1.6, 0.14, 1.2, 0.04), { pal: 'dark', tone: 'mid', pos: W(-0.4, 0.07, 0.4).toArray(), name: "枯叶" });
    const pl = asm('legume', root, { title: "一株豆科植物", sub: "一株豆类植物;固氮细菌生活在它的根瘤中" });
    part(pl, cyl(0.07, 3.1, 10), { pal: 'dark', pos: W(-3.3, 1.55, 1.1).toArray(), name: "茎" });
    for (const [dx, dy, r] of [[-0.55, 2.4, 0.5], [0.5, 2.0, -0.6], [0.05, 3.0, 0.1]]) { const lf = part(pl, new THREE.SphereGeometry(1, 20, 12), { pal: 'paper', tone: 'mid', pos: W(-3.3 + dx, dy, 1.1).toArray(), name: "叶" }); lf.scale.set(0.62, 0.2, 0.42); lf.rotation.z = r; }
    for (const [a, b] of [[[-3.3, 0], [-3.9, -1.5]], [[-3.3, 0], [-2.6, -1.7]], [[-3.3, 0], [-3.3, -2.2]]]) setRod(rod(pl, { r: 0.035, pal: 'dark', name: "根" }), W(...a, 1.1), W(...b, 1.1));
    for (const [x, y] of [[-3.55, -0.65], [-3.75, -1.05], [-3.05, -0.9]]) part(pl, new THREE.SphereGeometry(0.15, 14, 10), { pal: 'paper', tone: 'mid', pos: W(x, y, 1.15).toArray(), name: "根瘤" });
    // the compounds at each station; the followed atom sits over the first N of each
    const unit = 0.55, sc = 0.55, O = 'base';
    const mol = (g, key, atoms, bonds) => { const c = at(key); const P = atoms.map(([, x, y, z = 0]) => c.clone().add(V(x * unit, y * unit, z * unit))); atoms.forEach(([el], i) => atom(g, el, P[i].toArray(), { scale: sc, pal: el === 'O' ? O : undefined, name: key })); bonds.forEach(([i, j, o = 1]) => bond(g, P[i], P[j], { order: o, r: 0.04 })); };
    const tet = domains(4).map(v => v.toArray()), tri = domains(3).map(v => v.multiplyScalar(1.15).toArray());
    const MOL = {
      n2: ['N₂', [['N', 0, 0], ['N', 1.1, 0]], [[0, 1, 3]]],
      nh3: ['NH₃', [['N', 0, 0], ['H', 0.95, -0.35], ['H', -0.48, -0.35, 0.8], ['H', -0.48, -0.35, -0.8]], [[0, 1], [0, 2], [0, 3]]],
      nh4a: ['NH₄⁺', [['N', 0, 0], ...tet.map(([x, y, z]) => ['H', x, y, z])], [[0, 1], [0, 2], [0, 3], [0, 4]]],
      prot: ['–NH₂', [['N', 0, 0], ['C', 1.1, 0.35], ['H', -0.5, 0.85], ['H', -0.5, -0.85]], [[0, 1], [0, 2], [0, 3]]],
      nh4b: ['NH₄⁺', [['N', 0, 0], ...tet.map(([x, y, z]) => ['H', x, y, z])], [[0, 1], [0, 2], [0, 3], [0, 4]]],
      no2: ['NO₂⁻', [['N', 0, 0], ['O', 1.0, -0.62], ['O', -1.0, -0.62]], [[0, 1, 2], [0, 2]]],
      no3: ['NO₃⁻', [['N', 0, 0], ...tri.map(([x, y]) => ['O', x, y])], [[0, 1, 2], [0, 2], [0, 3]]],
    };
    const molG = asm('compounds', root, { title: "含氮化合物", sub: "N₂、氨、铵、蛋白质、亚硝酸盐、硝酸盐" });
    for (const [k, [f, atoms, bonds]] of Object.entries(MOL)) { mol(molG, k, atoms, bonds); labels.push(mark(f, () => at(k).add(V(0, -0.85, 0.2)), 'tick')); }
    // the steps: which asm owns the route from station i to i + 1
    const STEP = ['fixation', 'fixation', 'assimilation', 'ammonification', 'nitrification', 'nitrification', 'denitrification'];
    const meta = { fixation: ["固氮作用", "细菌把 N₂ 转变成氨 NH₃"], assimilation: ["同化作用", "根吸收 NH₄⁺(或 NO₃⁻)来合成蛋白质和 DNA"],
      ammonification: ["氨化作用", "分解者以 NH₄⁺ 的形式归还死亡有机物中的氮"], nitrification: ["硝化作用", "细菌把 NH₄⁺ 转变成 NO₂⁻,再转变成 NO₃⁻"],
      denitrification: ["反硝化作用", "积水土壤中的细菌把 NO₃⁻ 重新转变成 N₂"] };
    const steps = {}, curves = [], bend = [[-2.6, 1.2], [0, 0.55], [-1.1, 0.25], [-0.9, 0.9], [0, 0.5], [0, 0.5], [2.4, 1.3]];
    M.NSTOPS.forEach((s, i) => {
      const k = STEP[i], g = steps[k] ??= asm(k, root, { title: meta[k][0], sub: meta[k][1] });
      const a = at(s.key), b = at(M.NSTOPS[(i + 1) % M.NSTOPS.length].key), mid = a.clone().lerp(b, 0.5).add(V(bend[i][0] * 0.25, bend[i][1], 0.05));
      curves.push(route(g, [a, mid, b], meta[k][0], { r: 0.02 }));
    });
    // bacteria where the microbes work: in the nodules, by the decomposing leaves, and in the soil for (de)nitrification
    const bug = new THREE.CapsuleGeometry(0.07, 0.18, 4, 10);
    for (const [k, x, y] of [['ammonification', -0.9, -0.35], ['ammonification', 0.1, -0.4], ['nitrification', 0.6, -1.25], ['nitrification', 2.4, -1.85], ['denitrification', 4.1, -0.5], ['denitrification', 4.3, -1.6]]) {
      const m = part(steps[k], bug, { pal: 'ink', tone: 'mid', pos: W(x, y, Z).toArray(), name: "细菌" }); m.rotation.z = x;
    }
    labels.push(mark('fixation', () => W(-2.4, 2.6, Z)), mark('assimilation', () => W(-2.2, 0.6, Z), 'board'), mark('ammonification', () => W(-1.9, 1.5, Z), 'board'),
      mark('nitrification', () => W(1.5, -0.55, Z)), mark('denitrification', () => W(3.4, 2.4, Z), 'board'), mark("空气中的 N₂", () => W(-3.5, 4.9, Z), 'board'));
    const ng = asm('atomN', root, { title: "一个氮原子", sub: "跟随它走过循环的每一步" });
    const me = mover(ng, new THREE.SphereGeometry(0.33 * sc * 1.12, 24, 16), { pal: 'red', tone: 'hi', name: "氮原子" });
    ups.push(st => { const { i, t } = M.nAt(st.c); me.position.copy(curves[i].getPointAt(t)); });
  }

  // ---------- 1.6 the phosphorus cycle: one phosphorus atom (red) from rock to life to sediment and back; no air ----------
  {
    const W = at0(ST.phos, -0.6), Z = 1.4;
    const at = k => { const s = M.PSTOPS.find(s => s.key === k).at; return W(s[0], s[1], Z); };
    const ai = asm('atmP', root, { title: "大气", sub: "磷没有明显的气相" });
    part(ai, box(10, 1.6, 2.4, 0.06), { pal: 'board', tone: 'lo', pos: W(0, 4.6).toArray(), name: "空气", mat: ghost('board', 0.45) });
    const rk = asm('rock', root, { title: "磷酸盐岩", sub: "含磷矿物:主要的储库" });
    const mt = part(rk, new THREE.ConeGeometry(2.2, 3.4, 4), { pal: 'dark', tone: 'mid', pos: W(-4.0, 1.7, 0).toArray(), name: "磷酸盐岩山" }); mt.rotation.y = Math.PI / 4;
    const ld = asm('soilP', root, { title: "土壤", sub: "从岩石中风化出来的磷酸盐,短暂存留" });
    part(ld, box(7.6, 1.6, 2.4, 0.05), { pal: 'base', tone: 'lo', pos: W(-1.8, -0.8).toArray(), name: "土壤" });
    const pl = asm('plantP', root, { title: "生产者", sub: "根吸收磷酸盐,用来合成 DNA、ATP 和磷脂" });
    part(pl, cyl(0.07, 2.2, 10), { pal: 'dark', pos: W(-1.7, 1.1, 1.0).toArray(), name: "茎" });
    for (const [dx, dy, r] of [[-0.45, 1.7, 0.5], [0.45, 2.2, -0.5]]) { const lf = part(pl, new THREE.SphereGeometry(1, 20, 12), { pal: 'paper', tone: 'mid', pos: W(-1.7 + dx, dy, 1.0).toArray(), name: "叶" }); lf.scale.set(0.55, 0.18, 0.4); lf.rotation.z = r; }
    const an = asm('animalP', root, { title: "消费者", sub: "通过进食获得磷;以排泄物形式和死亡时归还" });
    part(an, box(1.2, 0.6, 0.6, 0.15), { pal: 'paper', pos: W(0.35, 1.05, 0.9).toArray(), name: "车身" });
    part(an, box(0.4, 0.38, 0.38, 0.1), { pal: 'paper', pos: W(-0.45, 1.35, 0.9).toArray(), name: "头部" });
    for (const dx of [-0.38, 0.38]) for (const dz of [0.7, 1.1]) part(an, cyl(0.05, 0.75, 8), { pal: 'dark', pos: W(0.35 + dx, 0.38, dz).toArray(), name: "腿" });
    const wt = asm('waterP', root, { title: "湖泊与海洋", sub: "径流带入的磷酸盐;常常是限制性养分" });
    part(wt, box(4, 1.6, 2.4, 0.04), { pal: 'blue', tone: 'lo', pos: W(4.0, -0.8).toArray(), name: "水", mat: ghost('blue', 0.3) });
    const sd = asm('sedP', root, { title: "沉积物与沉积岩", sub: "磷酸盐沉降、被埋藏并变成岩石" });
    part(sd, box(4, 1.0, 2.4, 0.04), { pal: 'dark', tone: 'lo', pos: W(4.0, -2.1).toArray(), name: "海洋沉积物" });
    part(sd, box(11.6, 1.0, 2.4, 0.04), { pal: 'dark', tone: 'mid', pos: W(0.2, -3.1).toArray(), name: "沉积岩" });
    // phosphate ions where phosphorus is free to move: in the soil and in the water
    const pg = asm('phosphate', root, { title: "磷酸盐,PO₄³⁻", sub: "生产者能吸收的形态" });
    const tet = domains(4);
    for (const k of ['soil', 'dung', 'water']) {
      const c = at(k); atom(pg, 'P', c.toArray(), { scale: 0.5, name: "磷" });
      tet.forEach(v => { const p = c.clone().addScaledVector(v, 0.5); atom(pg, 'O', p.toArray(), { scale: 0.5, pal: 'base', name: "氧" }); bond(pg, c, p, { r: 0.035 }); });
    }
    const STEP = ['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'];
    const meta = { weathering: ["风化", "雨水和根系缓慢地从岩石中释放磷酸盐"], uptake: ["吸收", "生产者吸收磷酸盐"], feeding: ["摄食", "消费者从食物中摄入磷"],
      decay: ["排泄物与分解", "磷酸盐回到土壤"], washoff: ["径流", "被冲入湖泊和海洋的磷酸盐"], sedimentation: ["沉积", "磷酸盐沉降到底部"],
      burial: ["埋藏", "沉积物在地质时间尺度上被压成岩石"], uplift: ["抬升", "构造力把岩石重新抬升到地表"] };
    const curves = [], bend = [[0.6, 0.6], [-0.5, 0.6], [0, 0.6], [0, -0.1], [0.2, 0.5], [0.4, 0], [-0.5, -0.4], [-1.6, -1.6]];
    const steps = {};
    M.PSTOPS.forEach((s, i) => {
      const k = STEP[i], g = steps[k] ??= asm(k, root, { title: meta[k][0], sub: meta[k][1] });
      const a = at(s.key), b = at(M.PSTOPS[(i + 1) % M.PSTOPS.length].key), mid = a.clone().lerp(b, 0.5).add(V(bend[i][0], bend[i][1], 0.05));
      curves.push(route(g, [a, mid, b], meta[k][0], { r: 0.02 }));
    });
    labels.push(mark("没有气相", () => W(-3.6, 4.6, 1.3), 'board'), mark('weathering', () => W(-3.7, 0.4, Z), 'board'), mark('runoff', () => W(2.2, 0.15, Z)),
      mark('sedimentation', () => W(4.6, -1.5, Z), 'board'), mark('uplift', () => W(-3.3, -2.0, Z), 'board'), mark('PO₄³⁻', () => at('water').add(V(0, -0.7, 0.2)), 'tick'), mark('PO₄³⁻', () => at('soil').add(V(0, -0.7, 0.2)), 'tick'));
    const ag = asm('atomP', root, { title: "一个磷原子", sub: "从岩石出发,经过生命,再回到岩石" });
    const me = mover(ag, new THREE.SphereGeometry(0.42 * 0.5 * 1.12, 24, 16), { pal: 'red', tone: 'hi', name: "磷原子" });
    ups.push(st => { const { i, t } = M.pAt(st.c); me.position.copy(curves[i].getPointAt(t)); });
  }

  // ---------- 1.7 the water cycle: drops (blue) moved by the sun's heat (red); tokens to scale with the fluxes ----------
  {
    const W = at0(ST.water, -1.6), T = M.WFLUX.run, n = f => Math.round(f / M.W_TOKEN);
    const oc = asm('oceanW', root, { title: "海洋", sub: `地球上 ${M.WSTORE[0][1]}% 的水:主要的储库` });
    part(oc, box(5.6, 2, 3, 0.04), { pal: 'blue', tone: 'lo', pos: W(3.8, -1).toArray(), name: "海洋", mat: ghost('blue', 0.35) });
    const ld = asm('landW', root, { title: "陆地与土壤", sub: "雨水渗入(入渗)或形成径流" });
    part(ld, box(8, 1, 3, 0.04), { pal: 'base', tone: 'lo', pos: W(-3, -0.5).toArray(), name: "土壤" });
    const mtn = part(ld, new THREE.ConeGeometry(1.9, 2.8, 4), { pal: 'dark', tone: 'mid', pos: W(-5, 1.4, -0.4).toArray(), name: "山" }); mtn.rotation.y = Math.PI / 4;
    const ic = asm('ice', root, { title: "冰盖与冰川", sub: `占全部水的 ${M.WSTORE[1][1]}%;占淡水的 ${M.ICE_OF_FRESH}%` });
    const cap = part(ic, new THREE.ConeGeometry(0.75, 1.1, 4), { pal: 'paper', tone: 'mid', pos: W(-5, 2.27, -0.4).toArray(), name: "冰盖" }); cap.rotation.y = Math.PI / 4;
    const aq = asm('aquifer', root, { title: "地下水", sub: `含水层中的水:占全部水的 ${M.WSTORE[2][1]}%` });
    part(aq, box(8, 1, 3, 0.04), { pal: 'blue', tone: 'faint', pos: W(-3, -1.5).toArray(), name: "含水层", mat: ghost('blue', 0.22) });
    const tr = asm('treesW', root, { title: "植株", sub: "根把水吸上来;叶释放水(蒸腾作用)" });
    for (const [x, zz] of [[-2.2, -0.4], [-1.4, 0.5], [-0.6, -0.5]]) {
      part(tr, cyl(0.07, 1.1, 10), { pal: 'dark', pos: W(x, 0.55, zz).toArray(), name: "树干" });
      part(tr, new THREE.SphereGeometry(0.5, 18, 12), { pal: 'paper', tone: 'mid', pos: W(x, 1.4, zz).toArray(), name: "树冠" });
    }
    const cl = asm('clouds', root, { title: "水蒸气与云", sub: `任一时刻占全部水的 ${M.WSTORE[5][1]}%` });
    for (const [cx, cz] of [[3.6, 0], [-2.6, 0]]) for (const [dx, dy, r] of [[-0.6, 0, 0.5], [0, 0.18, 0.62], [0.6, 0, 0.48]]) part(cl, new THREE.SphereGeometry(r, 18, 12), { pal: 'paper', tone: 'lo', pos: W(cx + dx, 5 + dy, cz).toArray(), name: "云" });
    const sun = asm('sunW', root, { title: "太阳", sub: "它的能量使水蒸发,并驱动水循环" });
    part(sun, new THREE.SphereGeometry(0.55, 24, 16), { pal: 'red', tone: 'mid', pos: W(7.4, 6.4).toArray(), name: "太阳" });
    [[2.4, 0], [4.0, 0.3], [5.6, -0.2]].forEach(([x, zz]) => { const a = arrow(sun, 'red', { r: 0.03, head: 0.22, headR: 0.09, name: "阳光" }); const from = W(7.0, 6.0, zz), to = W(x, 0.3, zz); setArrow(a, from, to.sub(from)); });
    const drop = new THREE.SphereGeometry(0.09, 12, 8), ride = [];
    const flow = (g, key, nm, paths, k) => paths.forEach((pts, i) => ride.push(riders(g, route(g, pts, nm, { r: 0.016 }), Math.round(k / paths.length), T, { pal: 'blue', name: "水", geo: drop, phase: i * 0.17 })));
    const fl = {};
    const F = (key, title, sub) => fl[key] = asm(key, root, { title, sub });
    F('evap', "蒸发", `每年 ${M.WFLUX.oceanEvap} 千 km³ 来自海洋`);
    F('precip', "降水", `海洋上 ${M.WFLUX.oceanPrecip},陆地上 ${M.WFLUX.landPrecip}(每年千 km³)`);
    F('transport', "陆上输送", `每年 ${M.W_TRANSPORT} 千 km³ 的水蒸气被吹向内陆`);
    F('et', "蒸散", `每年 ${M.WFLUX.et} 千 km³ 从陆地返回大气`);
    F('runoffW', "径流与地下水流", `每年 ${M.W_RUNOFF} 千 km³ 回到海洋`);
    flow(fl.evap, 'evap', "蒸发", [2.2, 3.6, 5.0].map(x => [W(x, 0.05, 1.2), W(x + 0.1, 2.4, 1.2), W(x - 0.2, 4.6, 1.2)]), n(M.WFLUX.oceanEvap));
    flow(fl.precip, 'precip', "降水", [2.8, 4.3].map(x => [W(x, 4.5, 1.3), W(x, 2.3, 1.3), W(x, 0.05, 1.3)]), n(M.WFLUX.oceanPrecip));
    flow(fl.precip, 'precip', "降水", [-3.4, -1.9].map(x => [W(x, 4.5, 1.3), W(x, 2.6, 1.3), W(x, 0.1, 1.3)]), n(M.WFLUX.landPrecip));
    flow(fl.transport, 'transport', "输送", [[W(2.8, 5.6, 1.2), W(0.5, 6.0, 1.2), W(-1.8, 5.6, 1.2)]], n(M.W_TRANSPORT));
    flow(fl.et, 'et', "蒸散", [[W(-1.4, 1.9, 1.2), W(-1.6, 3.2, 1.2), W(-2.2, 4.5, 1.2)]], n(M.WFLUX.et));
    flow(fl.runoffW, 'runoff', "径流", [[W(-4.2, 0.6, 1.3), W(-1.0, 0.08, 1.3), W(1.1, 0.04, 1.3)]], n(M.W_RUNOFF) / 2);
    flow(fl.runoffW, 'runoff', "地下水流", [[W(-2.8, 0, 1.55), W(-1.2, -1.4, 1.55), W(1.3, -1.2, 1.55)]], n(M.W_RUNOFF) / 2);
    labels.push(mark('evaporation', () => W(5.4, 2.6, 1.2), 'board'), mark('precipitation', () => W(-4.6, 3.1, 1.3)), mark('transpiration', () => W(-0.9, 3.3, 1.2), 'board'),
      mark('runoff', () => W(-1.2, 0.55, 1.4)), mark("入渗到地下水", () => W(-3.2, -1.95, 1.6)), mark('ocean', () => W(3.8, -2.3, 1.6)));
    ups.push(st => ride.forEach(f => f(st.c)));
  }

  // ---------- 1.8 net primary productivity by ecosystem, and one forest's GPP split into NPP and respiration ----------
  {
    const B = graphBoard(root, { at: [ST.npp - 2.6, -2.2, 0], x: [0, 2500], y: [0, 10], unit: [0.0034, 0.6], grid: [500, 0], ticks: [500, 10] });
    const bg = asm('bars', root, { title: "净初级生产力", sub: "每平方米每年的干植物质量 (g)" });
    const rowY = i => M.NPP.length - i - 0.5;
    M.NPP.forEach(([nm, v], i) => {
      part(bg, box(v * B.ux, 0.38, 0.14, 0.02), { pal: 'paper', tone: 'mid', pos: B.P(v / 2, rowY(i), 0.08).toArray(), name: nm });
      labels.push(mark(nm, () => B.P(0, rowY(i)).add(V(-0.15, 0, 0.1)), 'tick'));
    });
    for (let x = 500; x <= 2500; x += 500) labels.push(mark(`${x}`, () => B.P(x, 0).add(V(0.15, -0.3, 0)), 'tick'));
    labels.push(mark("NPP (g/m²/yr)", () => B.P(2500, 0).add(V(0.3, -0.65, 0)), 'axis'));
    const hg = asm('nppNow', root, { title: "这个生态系统", sub: "依次高亮" });
    const hi = mover(hg, box(1, 0.44, 0.2, 0.02), { pal: 'red', tone: 'hi', name: "这个生态系统" });
    // one forest: GPP = NPP + R, stacked as one bar below the chart
    const fy = -1.6, fg = asm('gppSplit', root, { title: "一片森林的一年(假设)", sub: `GPP ${M.FOREST.gpp} = NPP ${M.FOREST_NPP} + 呼吸作用 ${M.FOREST.r}` });
    part(fg, box(M.FOREST_NPP * B.ux, 0.42, 0.14, 0.02), { pal: 'paper', tone: 'mid', pos: B.P(M.FOREST_NPP / 2, fy, 0.08).toArray(), name: "NPP:留给消费者的部分" });
    const rg = asm('respiration', root, { title: "植物呼吸作用", sub: "生产者为维持生存而消耗的部分" });
    part(rg, box(M.FOREST.r * B.ux, 0.42, 0.14, 0.02), { pal: 'blue', tone: 'mid', pos: B.P(M.FOREST_NPP + M.FOREST.r / 2, fy, 0.08).toArray(), name: "呼吸作用" });
    labels.push(mark("一片森林:GPP", () => B.P(0, fy).add(V(-0.15, 0, 0.1)), 'tick'), mark('NPP', () => B.P(M.FOREST_NPP / 2, fy).add(V(0, 0, 0.3))), mark('R', () => B.P(M.FOREST_NPP + M.FOREST.r / 2, fy).add(V(0, 0, 0.3))));
    ups.push(st => { const i = M.nppAt(st.c), v = M.NPP[i][1]; hi.scale.set(v * B.ux + 0.04, 1, 1); hi.position.copy(B.P(v / 2, rowY(i), 0.1)); });
  }

  // ---------- 1.9 one grasshopper's energy budget: food in = waste + heat + growth ----------
  {
    const W = at0(ST.budget, -1.4), T = M.HOPPER.run, n = e => Math.round(e / M.E_TOKEN);
    const gr = asm('grassB', root, { title: "草", sub: "生产者:第一营养级" });
    for (const [x, z, sc] of [[-4.5, -0.7, 1.6], [-3.9, 0.3, 2.1], [-3.3, -0.5, 1.9], [-2.7, 0.6, 1.6], [-4.8, 0.6, 1.5], [-3.5, 1.0, 1.4], [-2.4, -0.4, 1.3]]) grass(gr, W(x, 0, z), { s: sc, yaw: x * 2 });
    // the blade being eaten, bent over to the grasshopper's mouth
    const bl = part(gr, BLADE, { pal: 'base', tone: 'mid', pos: W(-2.3, 0, 0).toArray(), name: "草叶" }); bl.scale.set(1.6, 1.75, 1.6); bl.rotation.z = -1.05;
    part(gr, box(9, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: W(-0.5, -0.15).toArray(), name: "地面" });
    const hp = asm('hopperB', root, { title: "一只蝗虫", sub: "初级消费者：第二营养级" });
    hopper(hp, W(0.85, 0), { s: 3.2, yaw: Math.PI, mat: ghost('paper', 0.6) });
    const dg = asm('waste', root, { title: "流向分解者的废物", sub: `${M.HOPPER.waste} J：吃进但未被吸收` });
    for (const [x, z] of [[3.6, 0.1], [3.85, -0.15], [4.05, 0.2], [3.8, 0.4]]) part(dg, new THREE.CapsuleGeometry(0.07, 0.12, 4, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: W(x, 0.08, z).toArray(), name: "粪便" });
    const tok = new THREE.SphereGeometry(0.1, 12, 8);
    const ig = asm('eaten', root, { title: "摄入的食物", sub: `一天吃进 ${M.HOPPER.eaten} J 的草` });
    const hg = asm('heatB', root, { title: "呼吸产生的热", sub: `${M.HOPPER.resp} J：用于维持生命，以热的形式损失` });
    const gg = asm('growth', root, { title: "生长", sub: `${M.HOPPER_GROWTH} J：新增的蝗虫，是下一营养级的食物` });
    const rides = [
      riders(ig, route(ig, [W(-3.6, 2.0, 0.9), W(-2.3, 2.1, 0.9), W(-0.45, 0.95, 0.9)], "食物"), n(M.HOPPER.eaten), T, { pal: 'ink', name: "食物中的能量", geo: tok }),
      riders(hg, route(hg, [W(0.9, 1.25, 0.9), W(0.8, 2.8, 0.9), W(1.4, 4.4, 0.9)], "热量"), n(M.HOPPER.resp), T, { pal: 'red', name: "热量", geo: tok, phase: 0.05 }),
      riders(dg, route(dg, [W(2.9, 0.75, 0.6), W(3.5, 1.0, 0.6), W(3.85, 0.35, 0.6)], "废物"), n(M.HOPPER.waste), T, { pal: 'dark', name: "废物中的能量", geo: tok, phase: 0.1 }),
      riders(gg, route(gg, [W(-0.15, 0.85, 0.15), W(0.9, 0.9, 0.15), W(2.2, 0.7, 0.15)], "生长", { head: false }), n(M.HOPPER_GROWTH), T, { pal: 'blue', name: "以生长形式储存的能量", geo: tok, phase: 0.15 }),
    ];
    labels.push(mark(`摄入 ${M.HOPPER.eaten} J`, () => W(-2.8, 2.55, 0.9), 'board'), mark(`热 ${M.HOPPER.resp} J`, () => W(1.6, 3.8, 0.9), 'board'),
      mark(`废物 ${M.HOPPER.waste} J`, () => W(3.6, 1.25, 0.9), 'board'), mark(`生长 ${M.HOPPER_GROWTH} J`, () => W(0.4, -0.45, 0.9), 'board'));
    ups.push(st => rides.forEach(f => f(st.c)));
  }

  // ---------- 1.10 the 10% rule: a stepped pyramid, each level's organisms standing on its step. Packets of energy
  // reach every level; of each ten, nine leave as heat (red) and one climbs to the level above (blue) ----------
  {
    const W = at0(ST.pyr, -3.2), T = M.PYR_RUN, Hs = 0.9, ZB = -1.6, TW = [9, 6.8, 4.6, 2.4], TD = [4.6, 3.4, 2.2, 1.4];
    const top = i => (i + 1) * Hs, front = i => ZB + TD[i], ledge = i => i < 3 ? (front(i) + front(i + 1)) / 2 : ZB + TD[3] / 2;
    const kc = i => Math.round(M.pEnergy(i)).toLocaleString('en-US');
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hops = [], rides = [];
    M.PLEVELS.forEach((L, i) => {
      const g = asm(L.key, root, { title: L.name, sub: `${L.eg}：${kc(i)} kcal/m²/yr` }), y = top(i), z = ledge(i);
      part(g, box(TW[i], Hs, TD[i], 0.04), { pal: i ? 'paper' : 'base', tone: 'mid', pos: W(0, y - Hs / 2, ZB + TD[i] / 2).toArray(), name: L.name });
      labels.push(mark(`${L.name} · ${kc(i)} kcal`, () => W(-TW[i] / 2 + (i === 3 ? 0.1 : 0.25), y - Hs / 2, front(i) + 0.05), 'board'));
      if (i === 0) for (let r = 0; r < 2; r++) for (let x = -4.0 + r * 0.38; x < 4.1; x += 0.76) grass(g, W(x, y, z - 0.25 + r * 0.5 + (rand() - 0.5) * 0.2), { s: 0.9 + 0.4 * rand(), yaw: rand() * TAU, name: "草" });
      if (i === 1) [[-2.7, 0.3], [-1.6, 2.9], [-0.5, -0.2], [0.6, 3.3], [1.7, 0.4], [2.8, 2.8]].forEach(([x, yaw], j) => hops.push({ j, y, g: hopper(g, W(x, y, z + (j % 2 ? 0.2 : -0.2)), { s: 0.62, yaw }) }));
      if (i === 2) [[-1.5, 0.25], [0.05, 2.95], [1.55, -0.3]].forEach(([x, yaw]) => rodent(g, W(x, y, z), { s: 0.85, yaw }));
      if (i === 3) owl(g, W(0, y, z), { s: 0.95, yaw: -1.25 });
    });
    // where each level's packets gather: over the right end of its step, just beside the step above
    const A = i => W(TW[i] / 2 - 0.4, top(i) + (i === 3 ? 0.5 : 0.35), ledge(i));
    const hg = asm('heatP', root, { title: "热量", sub: "每一营养级约 90% 的能量，在呼吸中损失" });
    const pg = asm('passedP', root, { title: "向上传递的能量", sub: "约 10% 转化为下一营养级的生物量" });
    const tok = new THREE.SphereGeometry(0.1, 14, 10), heat = [];
    M.PLEVELS.forEach((_, i) => {
      const last = i === M.PLEVELS.length - 1, a = A(i);
      // heat rises from the level and thins out as it goes; no track, just the packets
      const cv = new THREE.CatmullRomCurve3([a, a.clone().add(V(0.25, 0.7, 0.1)), a.clone().add(V(-0.05, 1.4, 0.2)), a.clone().add(V(0.3, 2.1, 0.3))]);
      const n = last ? 10 : 9;
      for (let j = 0; j < n; j++) heat.push({ cv, m: mover(hg, tok, { pal: 'red', tone: 'hi', name: "热量" }), ph: j / n + i * 0.27 });
      if (!last) rides.push(riders(pg, route(pg, [a, W(TW[i + 1] / 2 - 0.3, top(i + 1) + 0.5, front(i + 1)), A(i + 1)], "传递出去", { r: 0.02 }), 1, T, { pal: 'blue', name: "传递出去", geo: tok, phase: i * 0.27 + 0.05 }));
    });
    const sun = asm('sunP', root, { title: "阳光", sub: `${M.SUN.toLocaleString('en-US')} kcal/m²/yr；生产者固定约 ${M.SUN_CAPTURED}%` });
    const S = W(-5.2, 5.4, 1.5);
    part(sun, new THREE.SphereGeometry(0.55, 24, 16), { pal: 'paper', tone: 'hi', pos: S.toArray(), name: "太阳" });
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10, ray = part(sun, CONE, { pal: 'paper', tone: 'mid', pos: S.clone().add(V(Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0)).toArray(), name: "太阳" }); ray.scale.set(0.1, 0.32, 0.1); ray.rotation.z = a - Math.PI / 2; }
    [-1, 0, 1].forEach(k => { const from = W(-4.6 + k * 0.5, 4.4, 2.4), to = W(-3.6 + k * 0.5, 1.3, 2.4); setArrow(arrow(sun, 'dark', { r: 0.028, head: 0.22, headR: 0.09, name: "阳光" }), from, to.sub(from)); });
    labels.push(mark('sunlight', () => W(-5.2, 4.35, 1.5)), mark('heat', () => A(3).add(V(0.55, 2.4, 0.3))));
    ups.push(st => {
      rides.forEach(f => f(st.c));
      heat.forEach(({ cv, m, ph }) => { const u = (M.frac(st.c, T) + ph) % 1; m.position.copy(cv.getPointAt(u)); m.scale.setScalar(ends(u) * (1 - 0.55 * u)); });
      // each grasshopper hops once a run, in turn
      hops.forEach(({ j, y, g }) => { const u = M.frac(st.c / T + j / 6, 1); g.position.y = W(0, y).y + (u < 0.1 ? 0.35 * Math.sin(Math.PI * u / 0.1) : 0); });
    });
  }

  // ---------- 1.11 a food web; one food chain at a time traced in red; nutrients returned to the soil in blue ----------
  {
    const W = at0(ST.web, -2.2), node = {};
    const pos = k => { const n = M.FOOD.find(n => n.key === k); return W(n.at[0], n.at[1], 0); };
    // each organism, centred on its node: [builder, how far its feet sit below the node, how far its arrows stop short]
    const LBL = { hawk: V(0, 1.0, 0.3), hopper: V(-1.35, -0.35, 0.3), snake: V(-1.75, 0.0, 0.3), mouse: V(1.5, 0.12, 0.3) };
    const ORG = { grass: [(g, p) => [-0.5, 0, 0.5].forEach((x, j) => grass(g, p.clone().add(V(x, 0, j % 2 * 0.2)), { s: 1.3 + 0.3 * (j % 2), yaw: j })), 0.35, 0.6],
      oak: [(g, p) => oak(g, p), 1.15, 1.0], hopper: [(g, p) => hopper(g, p, { s: 1.4 }), 0.35, 0.75], mouse: [(g, p) => rodent(g, p, { s: 1.15, mouse: true, name: "小鼠" }), 0.25, 0.7],
      deer: [(g, p) => deer(g, p, { s: 0.95 }), 0.85, 0.95], snake: [(g, p) => snake(g, p, { s: 1.15 }), 0.3, 0.8], fox: [(g, p) => fox(g, p, { s: 1.05 }), 0.45, 0.85],
      hawk: [(g, p) => hawk(g, p, { s: 0.9 }), -0.1, 0.75], decomp: [(g, p) => decomposers(g, p, { s: 1.3, name: "分解者和碎屑食者" }), 0.25, 0.7] };
    const stop = {};
    for (const n of M.FOOD) {
      const g = asm(n.key, root, { title: n.name, sub: { producer: 'producer', consumer: 'consumer', decomposer: "将营养物质返还土壤", soil: "氮、磷和其他营养物质" }[n.kind] });
      if (n.kind === 'soil') part(g, box(3.2, 0.4, 1.6, 0.06), { pal: 'base', tone: 'lo', pos: pos(n.key).toArray(), name: n.name });
      else { const [build, foot, gap] = ORG[n.key]; build(g, pos(n.key).add(V(0, -foot, 0))); stop[n.key] = gap; }
      node[n.key] = g;
      // the hawk's name above it (its prey's links come up from below), the grasshopper's, snake's and mouse's off to the side of their links
      labels.push(mark(n.key === 'decomp' ? "分解者" : n.name, () => pos(n.key).add(LBL[n.key] ?? V(0, n.kind === 'soil' ? -0.55 : -(ORG[n.key][1] + 0.28), 0.3)), n.kind === 'soil' ? 'tick' : 'mark'));
    }
    // links run just behind the organisms, so each animal sits in front of its own arrows
    const B0 = V(0, 0, -0.35), lpos = k => pos(k).add(B0);
    const lk = asm('links', root, { title: "取食关系", sub: "每条箭头由被吃者指向吃者：能量和物质沿此方向流动" });
    const red = {};
    for (const [a, b] of M.EATS) {
      const A = lpos(a), Bp = lpos(b);
      setRod(rod(lk, { r: 0.022, pal: 'dark', name: `${a} → ${b}` }), A, Bp);
      const t = part(lk, tip, { pal: 'dark', tone: 'lo', name: "取食关系" }); t.position.copy(A.clone().lerp(Bp, 1 - stop[b] / A.distanceTo(Bp))); t.quaternion.setFromUnitVectors(V(0, 1, 0), Bp.clone().sub(A).normalize());
      const r = rod(lk, { r: 0.045, pal: 'red', name: "这条食物链" }); setRod(r, A, Bp); r.visible = false; red[`${a}>${b}`] = r;
    }
    const ch = asm('chain', root, { title: "一条食物链", sub: "从一个生产者到一个顶级消费者的单一路径" });
    const beads = [0, 1, 2].map(() => mover(ch, new THREE.SphereGeometry(0.13, 14, 10), { pal: 'red', tone: 'hi', name: "沿食物链的能量" }));
    const nu = asm('nutrients', root, { title: "返还的营养物质", sub: "分解者和碎屑食者分解死亡的生物，把营养物质返还土壤" });
    const ret = [['hawk', 'decomp'], ['deer', 'decomp'], ['oak', 'decomp'], ['decomp', 'soil'], ['soil', 'grass'], ['soil', 'oak']];
    const rides = ret.map(([a, b], i) => { const A = pos(a), Bp = pos(b), mid = A.clone().lerp(Bp, 0.5).add(V(0.4, -0.3, 0.9)); return riders(nu, route(nu, [A.clone().add(V(0, 0, 0.3)), mid, Bp.clone().add(V(0, 0, 0.3))], "营养物质返还", { r: 0.015 }), 2, 6, { pal: 'blue', r: 0.08, name: "营养物质", phase: i * 0.13 }); });
    ups.push(st => {
      const k = M.chainAt(st.c), C = M.CHAINS[k];
      for (const key in red) red[key].visible = false;
      for (let i = 1; i < C.length; i++) red[`${C[i - 1]}>${C[i]}`].visible = true;
      const u = M.frac(st.c, M.WEB_RUN / M.CHAINS.length), L = C.length - 1;
      beads.forEach((m, j) => { const v = (u + j / 3) % 1, x = v * L, s = Math.min(Math.floor(x), L - 1); m.position.copy(lpos(C[s]).lerp(lpos(C[s + 1]), x - s)); m.scale.setScalar(ends(v)); });
      rides.forEach(f => f(st.c));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
