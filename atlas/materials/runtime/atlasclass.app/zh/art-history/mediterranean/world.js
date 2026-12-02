// The figure for the Ancient Mediterranean, 3500 BCE–300 CE: one scene per page along +x, the camera flying between them.
// Colour code. The cover (the region): each work rises, red, at its site when the clock reaches its date. On every other
// page red is the work's one idea and blue the thing set against it: the White Temple red, the bent-axis climb blue;
// Narmer red, his enemy blue; the votive figures' eyes red; the scribe red, his papyrus blue; Ur's king red, its lapis ground blue; Khufu's
// pyramid red, the Sphinx blue; Menkaura's stride red, the queen's embrace blue; Karnak's clerestory red, its light blue;
// the Aten's rays red, the daughters blue; the heart red, the feather blue; the lamassu's fifth leg red; the agora's
// council buildings red, the Panathenaic Way blue; the kore's lost arm red, her paint blue; the wife red, the husband
// blue; the banqueters red, the dancers blue; the krater's ground lines red; Hegeso red, her maid blue; Pergamon's
// frieze red, the giants on the stairs blue; Alexander red, Darius blue; the boxer's head red, his gloves blue; the
// sphere in the Pantheon red, the sunlight blue; the general red, the barbarians blue; the kouros red, the block blue;
// the Doryphoros' hips red, shoulders blue; Augustus' arm red, the Doryphoros under him blue; the Colosseum's vaults
// red; Hatshepsut's ramps red; the gold coffin red; the Apadana's delegations red; the Parthenon red, the procession
// blue; the Vettii axis red, the impluvium blue; the veristic head red, the ideal one blue; Trajan's frieze red, the
// basilica blue; Shamash's gift red, the laws blue; Apollo red, the front stairs blue; Victory's wings red, the wind blue.
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, column, colonnade, gable, panel, guide, mark as pt, mannequin, pose, grow, walls } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

// each scene's place along +x, from its width
const ORDER = [['map', 0], ['zig', 70], ['narmer', 22], ['votive', 22], ['scribe', 20], ['ur', 22], ['giza', 30], ['menkaura', 26],
  ['karnak', 26], ['amarna', 26], ['hunefer', 22], ['lamassu', 24], ['agora', 24], ['kore', 24], ['spouses', 20], ['triclinium', 22],
  ['krater', 22], ['hegeso', 20], ['pergamon', 22], ['mosaic', 24], ['boxer', 22], ['pantheon', 22], ['ludovisi', 26], ['kouros', 22],
  ['doryphoros', 20], ['augustus', 20], ['colosseum', 26], ['hatshepsut', 28], ['tut', 26], ['apadana', 26], ['acropolis', 30],
  ['vettii', 30], ['patrician', 22], ['trajan', 22], ['hammurabi', 22], ['veii', 22], ['nike', 22]];
export const ST = {}; { let x = 0; for (const [k, w] of ORDER) { x += w; ST[k] = x; } }
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V();

// where the cover map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = { map: { key: 'islam', x: ST.map, width: 66, crop: [8, 56, 22, 46] } };
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k], cosR, lonC, latC };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "陆地" }); };

// ---------- local helpers ----------
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "基座" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a block on a panel, in any parent at the root's frame (art.js's patch always goes in the panel's own group)
function blk(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "面积", d = 0.06, lift = 0.03 } = {}) {
  const c = pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2), r = pan.group.rotation;
  return part(parent, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: c.toArray(), rot: [r.x, r.y, r.z], ex: [0, 0, 0.3] });
}
// give a part its own material, so it can fade
const own = m => { m.material = m.material.clone(); m.material.transparent = true; return m; };
const alpha = (m, a) => { m.material.uniforms.uOpacity.value = a; m.visible = a > 0.01; };
// colour every mesh under a group (a mannequin's limb, a whole figure); opacity < 1 gives one shared fading material
function paint(g, pal, opacity = 1) {
  const mat = opacity < 1 ? shadeMat(pal, { opacity }).clone() : shadeMat(pal);
  g.traverse(o => { if (o.isMesh) o.material = mat; });
  return mat;
}
// the kouros' and the Egyptians' stance: the left leg forward (art.js's `step` moves the right)
function stepLeft(m, a) { m.legs[1].hip.rotation.x = -a; m.legs[0].hip.rotation.x = 0.3 * a; }
// lay a part along a (x, z) direction from its centre, a box of length len
const between = (parent, A, B, { w = 0.1, h = 0.1, ...o }) => {
  const len = A.distanceTo(B), m = part(parent, box(len, h, w, 0.01), { ...o, pos: A.clone().add(B).multiplyScalar(0.5).toArray() });
  m.rotation.y = -Math.atan2(B.z - A.z, B.x - A.x); m.rotation.z = Math.asin((B.y - A.y) / len); m.rotation.order = 'YZX'; return m;
};
// a point along a polyline at u ∈ [0, 1] (by length)
function along(pts, u) {
  const L = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), tot = L.reduce((a, b) => a + b, 0);
  let d = Math.min(Math.max(u, 0), 1) * tot;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return pts[i].clone().lerp(pts[i + 1], Math.min(d / L[i], 1)); d -= L[i]; }
  return pts[0].clone();
}
// a head: a skull, a nose and ears, standing on a neck (for the portrait heads)
function head(parent, { at = [0, 0, 0], s = 1, pal = 'paper', name = "头部" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, cyl(0.28 * s, 0.6 * s, 20), { pal, tone: 'mid', name: `${name}:颈部`, pos: [0, 0.3 * s, 0] });
  part(g, new THREE.SphereGeometry(0.55 * s, 28, 20).scale(0.85, 1.05, 0.95), { pal, tone: 'mid', name, pos: [0, 1.05 * s, 0] });
  part(g, box(0.14 * s, 0.32 * s, 0.22 * s, 0.04 * s), { pal, tone: 'mid', name: `${name}:鼻子`, pos: [0, 1.0 * s, 0.55 * s] });
  for (const sx of [-1, 1]) part(g, box(0.08 * s, 0.22 * s, 0.14 * s, 0.03 * s), { pal, tone: 'mid', name: `${name}:耳朵`, pos: [sx * 0.47 * s, 1.05 * s, 0] });
  return g;
}

// ---------- flat works: the composition blocked in as raised silhouettes ----------
// shapes are drawn in a panel's own frame (metres: x across from its centre, y up from its foot), extruded a little toward
// the viewer and handed to an assembly, so a relief, a painting or a mosaic shows its real figures in their real places
const S2 = pts => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
const circ = (x, y, r, ry = r) => { const s = new THREE.Shape(); s.absellipse(x, y, r, ry, 0, TAU, false, 0); return s; };
// a thick segment from a to b, w0 wide at a and w1 at b: a limb, a spear, a ray
const seg = ([x0, y0], [x1, y1], w0, w1 = w0) => {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  return S2([[x0 + nx * w0 / 2, y0 + ny * w0 / 2], [x1 + nx * w1 / 2, y1 + ny * w1 / 2], [x1 - nx * w1 / 2, y1 - ny * w1 / 2], [x0 - nx * w0 / 2, y0 - ny * w0 / 2]]);
};
function sil(parent, pan, shapes, { pal = 'paper', tone = 'mid', name = "人物", d = 0.05, lift = 0.03, ex = [0, 0, 0.3] } = {}) {
  // centred on its own box, so grow() and the explode spring move it about itself
  const geo = new THREE.ExtrudeGeometry(shapes, { depth: d, bevelEnabled: false, curveSegments: 10 }); geo.computeBoundingBox();
  const c = geo.boundingBox.getCenter(V()); geo.translate(-c.x, -c.y, 0);
  const m = part(pan.group, geo, { pal, tone, name, pos: [c.x, c.y, 0.03 + lift], ex });
  if (parent !== pan.group) { pan.group.updateWorldMatrix(true, false); parent.attach(m); m.userData.home = m.position.clone(); }
  return m;
}
// panel fractions (u, v) to the panel's frame in metres
const uv = (pan, u, v) => [(u - 0.5) * pan.w, v * pan.h];
// a point in a panel's frame (metres) to the world, lifted toward the viewer
const W3 = (pan, [x, y], lift = 0.1) => pan.group.localToWorld(V(x, y, 0.03 + lift));
// a figure in profile as Egyptian and Near Eastern reliefs draw it (head and legs in profile, shoulders frontal): feet at
// (x, y), h tall, facing dir (+1 right). arms: each [upper, fore] angle from hanging (radians, + toward the facing side);
// dress 'kilt' | 'robe' | 'nude'; sit: on a seat (the knees forward); kneel: on one knee. Returns shapes for sil().
function person(x, y, h, { dir = 1, stride = 0.6, arms = [[0.4, 0.3], [-0.15, 0]], dress = 'kilt', sit = false, kneel = false, crown = null } = {}) {
  const X = a => x + dir * a * h, P = (a, b) => [X(a), y + b * h], out = [], hands = [];
  const lo = sit ? 0.3 : kneel ? 0.28 : 0.5, sh = lo + 0.3;
  out.push(circ(X(0.012), y + (sh + 0.12) * h, 0.062 * h, 0.075 * h), seg(P(0, sh), P(0, sh + 0.06), 0.05 * h));
  out.push(S2([P(-0.065, lo), P(0.065, lo), P(0.11, sh), P(-0.11, sh)]));
  if (sit) out.push(seg(P(0, lo), P(0.22, lo + 0.02), 0.11 * h, 0.07 * h), seg(P(0.22, lo + 0.02), P(0.23, 0.02), 0.06 * h, 0.045 * h), seg(P(0.21, 0.02), P(0.31, 0.02), 0.04 * h));
  else if (kneel) out.push(seg(P(0, lo), P(0.16, 0.24), 0.1 * h, 0.07 * h), seg(P(0.16, 0.24), P(0.2, 0.02), 0.06 * h, 0.045 * h), seg(P(0, lo), P(-0.06, 0.04), 0.09 * h, 0.06 * h), seg(P(-0.06, 0.04), P(-0.24, 0.03), 0.05 * h));
  else for (const [fx, w] of [[stride * 0.17, 1], [-stride * 0.12, 0.9]]) out.push(seg(P(0, lo), P(fx, 0.03), 0.08 * h * w, 0.045 * h), seg(P(fx - 0.01, 0.015), P(fx + 0.08, 0.015), 0.03 * h));
  if (dress === 'kilt') out.push(S2([P(-0.075, lo + 0.04), P(0.075, lo + 0.04), P(sit ? 0.2 : 0.12, lo - 0.14), P(-0.1, lo - 0.14)]));
  if (dress === 'robe') out.push(S2([P(-0.08, lo + 0.06), P(0.08, lo + 0.06), sit ? P(0.27, lo - 0.02) : P(0.15, 0.05), sit ? P(0.25, 0.04) : P(0.13, 0.02), P(-0.13, sit ? lo - 0.25 : 0.02)]));
  arms.forEach(([a, b], i) => {
    const s = P(i ? -0.09 : 0.09, sh - 0.02), d1 = [dir * Math.sin(a), -Math.cos(a)], e = [s[0] + d1[0] * 0.17 * h, s[1] + d1[1] * 0.17 * h];
    const d2 = [dir * Math.sin(a + b), -Math.cos(a + b)], hd = [e[0] + d2[0] * 0.16 * h, e[1] + d2[1] * 0.16 * h];
    out.push(seg(s, e, 0.05 * h, 0.04 * h), seg(e, hd, 0.04 * h, 0.032 * h), circ(...hd, 0.026 * h)); hands.push(hd);
  });
  out.hands = hands; out.head = [X(0.012), y + (sh + 0.12) * h];
  if (crown === 'white') out.push(S2([P(-0.05, sh + 0.16), P(0.07, sh + 0.16), P(0.05, sh + 0.3), P(0.01, sh + 0.33), P(-0.03, sh + 0.3)]));
  if (crown === 'cap') out.push(S2([P(-0.06, sh + 0.15), P(0.07, sh + 0.15), P(0.06, sh + 0.24), P(-0.05, sh + 0.24)]));
  return out;
}
// a horse in profile: hooves on y, h high at the withers, facing dir; rear (0..1) lifts the forelegs
function horse(x, y, h, { dir = 1, rear = 0, stride = 0.5 } = {}) {
  const P = (a, b) => [x + dir * a * h, y + b * h], out = [];
  out.push(circ(...P(0, 0.72), 0.48 * h, 0.2 * h), seg(P(0.36, 0.78 + 0.1 * rear), P(0.58, 1.08 + 0.12 * rear), 0.2 * h, 0.12 * h), seg(P(0.56, 1.1 + 0.12 * rear), P(0.8, 0.9 + 0.2 * rear), 0.12 * h, 0.08 * h));
  out.push(seg(P(-0.44, 0.8), P(-0.62, 0.42), 0.07 * h, 0.03 * h));
  for (const [hx, fx, fy] of [[0.3, 0.32 + 0.2 * stride + 0.2 * rear, 0.02 + 0.5 * rear], [0.22, 0.18 - 0.1 * stride + 0.15 * rear, 0.02 + 0.4 * rear], [-0.32, -0.18 + 0.1 * stride, 0.02], [-0.38, -0.52 - 0.1 * stride, 0.02]])
    out.push(seg(P(hx, 0.65), P((hx + fx) / 2, 0.3 + fy / 2), 0.09 * h, 0.05 * h), seg(P((hx + fx) / 2, 0.3 + fy / 2), P(fx, fy), 0.05 * h, 0.035 * h));
  return out;
}

// ---------- figures in the round ----------
// a limb or a rod of any thickness from a to b (radius r0 at a, r1 at b), for the statues built without the mannequin
const UP = V(0, 1, 0);
function bone(parent, a, b, r0, r1 = r0, o = {}) {
  const m = part(parent, cyl(r0, a.distanceTo(b), 16, r1), { tone: 'mid', ...o, pos: a.clone().add(b).multiplyScalar(0.5).toArray() });
  m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); return m;
}
// a body of revolution from a profile [[r, y], …] (a torso, a skirt, a vessel), flattened front to back by k
const lathe = (pts, k = 1, seg = 32) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg).scale(1, 1, k);
// the paper mannequin given a body:
// a statue's flesh over art.js's jointed mannequin: a torso that narrows to the waist, a rounded pelvis, a chest, feet,
// hands and a nose, so a pose reads as a body and not a robot. Every part follows its joint (home = null).
function flesh(m, { pal = 'paper', name = "人物", hair = false, feet = true } = {}) {
  const k = m.k, P = (j, geo, nm, pos, rot) => { const p = part(j, geo, { pal, tone: 'mid', name: `${name}: ${nm}`, pos, rot }); p.userData.home = null; return p; };
  m.chest.children.find(o => o.isMesh).visible = false; m.pelvis.children.find(o => o.isMesh).visible = false;
  // the torso turned on a profile: waist, ribs, the swell of the chest, rounded shoulders
  P(m.chest, lathe([[0.001, -0.04], [0.14, -0.04], [0.145, 0.1], [0.18, 0.3], [0.2, 0.42], [0.18, 0.5], [0.09, 0.56], [0.001, 0.57]].map(([r, y]) => [r * k, y * k]), 0.58, 24), 'torso', [0, 0, 0]);
  for (const sx of [-1, 1]) P(m.chest, new THREE.SphereGeometry(0.085 * k, 14, 10).scale(1, 0.7, 0.45), 'chest', [sx * 0.085 * k, 0.37 * k, 0.085 * k]);
  P(m.pelvis, new THREE.SphereGeometry(0.16 * k, 20, 12).scale(1, 0.72, 0.68), 'hips', [0, -0.01 * k, 0]);
  P(m.neck, box(0.045 * k, 0.07 * k, 0.06 * k, 0.015 * k), 'nose', [0, 0.12 * k, 0.095 * k]);
  if (hair) P(m.neck, new THREE.SphereGeometry(0.108 * k, 18, 10, 0, TAU, 0, Math.PI * 0.55), 'hair', [0, 0.15 * k, -0.012 * k]);
  if (feet) for (const l of m.legs) P(l.knee, box(0.09 * k, 0.05 * k, 0.22 * k, 0.02 * k), 'foot', [0, -0.48 * k, 0.05 * k]);
  for (const a of m.arms) P(a.el, new THREE.SphereGeometry(0.045 * k, 12, 8).scale(0.8, 1.4, 0.7), 'hand', [0, -0.33 * k, 0]);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's 36 works rising at their sites as the clock runs from 3500 BCE to 300 CE ----------
  {
    const map = mapOf(root, 'map'), seen = [];
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      // works at one place stand in a small spiral round it, so each pin shows
      const k = seen.filter(([a, b]) => Math.hypot(a - lo, b - la) < 1.2).length; seen.push([lo, la]);
      const a = 2.4 * k, r = 0.75 * Math.sqrt(k), w = work(+n);
      const g = asm(`w${n}`, root, { title: w.title, sub: `${w.place || w.culture || ''}${w.place || w.culture ? ' · ' : ''}${w.date}` });
      return { w, pin: map.pin(g, lo + r * Math.cos(a), la + r * Math.sin(a), { pal: 'red', name: w.title, s: 1.6 }) };
    });
    let year = M.MAP.from;
    labels.push(...M.REGION.map(R => ({ ...mark('', () => map.P(...R.at, 0.6), 'axis'), text: () => `${R.name}：${R.works.length}中的${R.works.filter(n => work(n).y[0] <= year).length}` })),
      { ...mark('', () => map.P(40, 22, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 60, p.w.y[0] + 60, year));
      map.flush();
    });
  }

  // ---------- 2.1 the White Temple: a ziggurat laid course by course, the temple on top, and the climb that turns ----------
  // Uruk (Smarthistory, after Heinrich): a mound of mud brick about 12 m high, its sloping walls stiffened by buttresses;
  // on top the White Temple, a long rectangle whose whitewashed walls step in and out in buttresses and recesses, its
  // corners to the compass points, doors in its long sides; the way up a stair on the east, then turning on the top
  {
    const X = ST.zig, H = M.ZIG.m * 0.2, W = 6.4, D = 5.2, n = M.ZIG.courses;
    ground(root, { at: [X, 0, 0], w: 13, d: 10, name: "乌鲁克平原" });
    const zg = asm('ziggurat', root, { title: "金字形神塔", sub: `泥砖,高约 ${M.ZIG.m} m` });
    const courses = Array.from({ length: n }, (_, i) => { const t = i / n, m = part(zg, box(W - 0.6 * t, H / n, D - 0.6 * t, 0.02), { pal: 'paper', tone: 'mid', name: "层层泥砖(斜坡状的墙)", pos: [X, 0, -0.2] }); m.userData.home = null; return { m, y: H * i / n }; });
    // buttresses down the sloping faces, shown as the mound finishes rising
    const butt = [];
    for (const [nx, nz, len] of [[1, 0, D], [-1, 0, D], [0, 1, W], [0, -1, W]]) for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7 - 0.5, b = part(zg, box(nx ? 0.18 : 0.3, H, nx ? 0.3 : 0.18, 0.02), { pal: 'paper', tone: 'lo', name: "斜墙的扶壁", pos: [X + nx * (W / 2 - 0.15) + (nx ? 0 : t * (len - 0.6)), H / 2, -0.2 + nz * (D / 2 - 0.15) + (nz ? 0 : t * (len - 0.6))], rot: [nz * 0.08, 0, -nx * 0.08] });
      if (nx === 0 && nz === 1 && Math.abs(t) > 0.2 && t > 0) { b.visible = false; continue; }
      b.userData.home = null; butt.push(b);
    }
    const tg = asm('temple', root, { title: "白庙", sub: `刷成白色的泥砖,供奉 ${M.ZIG.god}` });
    const temple = new THREE.Group(); temple.position.set(X - 0.4, H, -0.9); tg.add(temple);
    part(temple, box(3.6, 1.2, 1.7, 0.03), { pal: 'red', tone: 'hi', name: "白庙(天神的神龛)", pos: [0, 0.6, 0] });
    for (let i = 0; i < 9; i++) for (const sz of [-1, 1]) part(temple, box(0.16, 1.2, 0.1, 0.01), { pal: 'red', tone: 'hi', name: "神庙墙壁的扶壁与凹进处", pos: [-1.6 + 0.4 * i, 0.6, sz * 0.88] });
    for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) part(temple, box(0.1, 1.2, 0.16, 0.01), { pal: 'red', tone: 'hi', name: "神庙墙壁的扶壁与凹进处", pos: [sx * 1.83, 0.6, -0.6 + 0.4 * i] });
    for (const x of [-0.8, 0.8]) part(temple, box(0.36, 0.7, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "门口（长边上有数个：人们不能径直走向神）", pos: [x, 0.35, 0.93] });
    temple.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const path = [V(X + 3.8, 0.05, 2.9), V(X + 0.6, H + 0.05, 2.9), V(X - 1.8, H + 0.05, 2.0), V(X - 1.8, H + 0.05, 0.5), V(X - 1.2, H + 0.05, 0.05)];
    const cg = asm('climb', root, { title: "折轴式的通道", sub: "上去的路会转弯,所以从来看不到正对着的神龛" });
    const legs = path.slice(1).map(() => { const r = rod(cg, { r: 0.05, pal: 'blue', name: "上去的路(折轴)" }); r.userData.home = null; return r; });
    for (let i = 0; i < 9; i++) part(zg, box(0.3, 0.1, 0.8, 0.01), { pal: 'base', tone: 'lo', name: "台阶", pos: [X + 3.6 - 0.36 * i, H * (i + 0.5) / 9, 2.9] });
    const walker = pawn(cg, { pal: 'blue', name: "一位正在攀登的祭司", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("白庙", () => V(X - 0.4, H + 1.8, -0.9)), mark("曲轴", () => V(X - 2.6, H + 0.4, 1.4), 'axis'), mark('ziggurat', () => V(X + 3.6, H * 0.5, -2.4), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'zig'), b = M.zigBuild(u) * (1 - smooth(0.94, 1, u)), c = M.zigClimb(u);
      courses.forEach(({ m, y }, i) => { const f = smooth(i / n, (i + 1) / n, b); m.visible = f > 0.01; m.scale.y = Math.max(f, 1e-3); m.position.y = y + H / n * f / 2; });
      for (const bt of butt) bt.visible = b > 0.98;
      grow(temple, smooth(0.36, 0.44, u) * (1 - smooth(0.94, 1, u)));
      const k = smooth(0.42, 0.5, u) * (1 - smooth(0.94, 1, u));
      legs.forEach((r, i) => { r.visible = k > 0.01; if (r.visible) setRod(r, path[i], path[i].clone().lerp(path[i + 1], k)); });
      walker.visible = k > 0.5; walker.position.copy(along(path, c));
    });
  }

  // ---------- 2.1 the Palette of King Narmer (the verso): three registers, the king set apart by his size ----------
  // the layout follows the Cairo palette's verso: two cow-headed Bat masks and the king's name (serekh) at the top; the king
  // in the white crown smiting a kneeling enemy, the sandal-bearer behind him, Horus over the papyrus land before him;
  // two sprawled enemies in the bottom register. The shield-shaped slab is 64 × 42 cm.
  {
    const X = ST.narmer;
    const pan = panel(root, { at: [X, 0, 0], w: 2.6, h: 4, frame: 0, pal: 'dark', name: "硬砂岩调色板(背面)" });
    pan.face.visible = false;
    const L = (u, v) => uv(pan, u, v);
    const slab = new THREE.Shape(); slab.moveTo(...L(0.1, 0)); slab.lineTo(...L(0.9, 0)); slab.quadraticCurveTo(...L(1.0, 0.0), ...L(1.0, 0.12));
    slab.lineTo(...L(1.0, 0.86)); slab.quadraticCurveTo(...L(1.0, 1.0), ...L(0.82, 1.0)); slab.lineTo(...L(0.18, 1.0)); slab.quadraticCurveTo(...L(0, 1.0), ...L(0, 0.86)); slab.lineTo(...L(0, 0.12)); slab.quadraticCurveTo(...L(0, 0), ...L(0.1, 0));
    part(pan.group, new THREE.ExtrudeGeometry(slab, { depth: 0.1, bevelEnabled: false }), { pal: 'dark', tone: 'mid', name: "硬砂岩调色板(背面)", pos: [0, 0, -0.07] });
    const rg = asm('registers', root, { title: "分层带", sub: "带地平线的水平条带,按顺序阅读" });
    for (const v of [0.27, 0.8]) sil(rg, pan, [seg(L(0.05, v), L(0.95, v), 0.05)], { pal: 'ink', name: "一条分层带的地平线", d: 0.03 });
    // top: two Bat heads (a cow's face, frontal, with curling horns) and the serekh between them
    for (const u of [0.15, 0.85]) sil(rg, pan, [circ(...L(u, 0.885), 0.2, 0.17), seg(L(u - 0.03, 0.85), L(u, 0.815), 0.16, 0.08), seg(L(u - 0.07, 0.93), L(u - 0.12, 0.98), 0.07, 0.04), seg(L(u + 0.07, 0.93), L(u + 0.12, 0.98), 0.07, 0.04)], { pal: 'base', name: "巴特，牛首女神" });
    sil(rg, pan, [S2([L(0.42, 0.83), L(0.58, 0.83), L(0.58, 0.95), L(0.42, 0.95)])], { pal: 'base', name: "塞勒赫：国王之名，一条鲶鱼和一把凿子（nar-mer），位于宫殿正面之中" });
    // the sandal-bearer: small, behind the king, on his own short ground line
    sil(rg, pan, [...person(...L(0.1, 0.56), 0.6, { dir: 1, arms: [[0.5, 0.6], [-0.1, 0]] }), seg(L(0.03, 0.555), L(0.18, 0.555), 0.03)], { pal: 'base', name: "持凉鞋者,身形小,在国王身后" });
    // Horus the falcon on the papyrus clump (the conquered Delta), a rope through the nose of a head
    sil(rg, pan, [circ(...L(0.74, 0.7), 0.13, 0.1), circ(...L(0.79, 0.74), 0.06), S2([L(0.68, 0.69), L(0.6, 0.66), L(0.7, 0.67)]), S2([L(0.62, 0.62), L(0.86, 0.62), L(0.82, 0.66), L(0.66, 0.66)]),
      ...[0.64, 0.68, 0.72, 0.76, 0.8, 0.84].map(u => seg(L(u, 0.62), L(u + 0.01, 0.645), 0.025)), seg(L(0.68, 0.69), L(0.62, 0.6), 0.02)], { pal: 'base', name: "荷鲁斯，隼，在纸莎草之地上方" });
    sil(rg, pan, [circ(...L(0.67, 0.585), 0.08, 0.06)], { pal: 'base', name: "被征服之地的头颅，系在绳子上" });
    // bottom register: two fallen enemies, sprawled
    for (const [u, f] of [[0.3, 1], [0.7, -1]]) sil(rg, pan, [circ(...L(u - f * 0.17, 0.2), 0.1), S2([L(u - f * 0.12, 0.16), L(u + f * 0.06, 0.19), L(u + f * 0.06, 0.12), L(u - f * 0.12, 0.1)]), seg(L(u + f * 0.06, 0.15), L(u + f * 0.2, 0.08), 0.08, 0.05), seg(L(u + f * 0.06, 0.13), L(u + f * 0.18, 0.18), 0.07, 0.05), seg(L(u - f * 0.08, 0.17), L(u - f * 0.02, 0.24), 0.05)], { pal: 'base', name: "底层：一名倒下的敌人" });
    // the king: the largest figure, in the white crown and bull's tail, his left hand in the enemy's hair
    const ng = asm('narmer', root, { title: "纳尔迈", sub: "国王比所有人都大:等级式比例" });
    const king = person(...L(0.38, 0.28), 1.95, { dir: 1, stride: 0.75, arms: [[1.0, 0.25], [-2.3, -1.3]], crown: 'white' });
    sil(ng, pan, king, { pal: 'red', tone: 'hi', name: "纳尔迈,戴着上埃及的白冠", d: 0.08 });
    const mace = rod(ng, { r: 0.035, pal: 'red', name: "举起的权标" }); mace.userData.home = null;
    const head = dot(ng, { r: 0.1, pal: 'red', name: "权标头" }); head.userData.home = null;
    const eg = asm('enemy', root, { title: "敌人", sub: "跪着,被揪着头发,只有国王身高的三分之一" });
    sil(eg, pan, person(...L(0.62, 0.28), 1.25, { dir: -1, kneel: true, dress: 'nude', arms: [[0.6, 0.6], [0.2, 0.4]] }), { pal: 'blue', name: "一个跪着的敌人", d: 0.07 });
    labels.push(mark("纳尔迈", () => pan.P(0.2, 0.74, 0.3)), mark('enemy', () => pan.P(0.92, 0.42, 0.3)), mark('register', () => pan.P(1.06, 0.27, 0.1), 'axis'), mark("荷鲁斯", () => pan.P(0.9, 0.72, 0.2), 'axis'));
    const hand = king.hands[1], T = V();
    ups.push(s => {
      const a = 0.35 * M.smite(M.U(s, 'narmer')), h0 = W3(pan, hand, 0.12), dir = V(-Math.cos(0.5 + a), Math.sin(0.5 + a), 0);
      setRod(mace, h0.clone().addScaledVector(dir, -0.1), T.copy(h0).addScaledVector(dir, 0.5)); head.position.copy(T);
    });
  }

  // ---------- 2.1 the votive figures from Eshnunna: a standing congregation with wide, staring eyes ----------
  // the Square Temple hoard: men in fleece skirts with a fringed hem, bare-chested, long beards and hair parted in the
  // middle; women in a robe over one shoulder; all with hands clasped at the chest round a cup, feet on a little base,
  // and huge inlaid eyes (shell, black limestone)
  {
    const X = ST.votive, g0 = turntable(root, X, { r: 2.6 });
    const fg = asm('votive', g0, { title: `埃什嫩纳的献祭雕像:窖藏中共 ${M.VOTIVE.n} 件`, sub: `石膏、贝壳和黑色石灰岩;最高的约 ${M.VOTIVE.tallest} cm` });
    const eg = asm('eyes', g0, { title: "双眼", sub: "贝壳和黑色石灰岩,睁得大大的:永远在祈祷" });
    M.VH.forEach((h0, i) => {
      const row = i < 4 ? 0 : i < 8 ? 1 : 2, col = i % 4, x = (col - 1.5) * 1.05 + (row % 2) * 0.3, z = -0.9 + row * 0.9, h = 2.6 * h0, k = h / 2.6, man = i % 3 !== 2;
      const p = (nm, geo, pos, pal = 'paper') => part(fg, geo, { pal, tone: 'mid', name: nm, pos: [x + pos[0], pos[1], z + pos[2]] });
      p("碱基", cyl(0.28 * k, 0.1 * k, 16), [0, 0.05 * k, 0], 'base');
      p(man ? "裙(羊毛短裙)" : "垂至足下的长袍", cyl(0.36 * k, (man ? 1.05 : 1.45) * k, 22, 0.26 * k).scale(1, 1, 0.8), [0, (man ? 0.62 : 0.82) * k, 0]);
      if (man) { p("脚与腿", box(0.36 * k, 0.12 * k, 0.24 * k, 0.03 * k), [0, 0.13 * k, 0.04 * k]); p("裙子的流苏下摆", new THREE.TorusGeometry(0.35 * k, 0.04 * k, 6, 22).rotateX(Math.PI / 2).scale(1, 1, 0.8), [0, 0.13 * k, 0]); }
      p("身体,双手在胸前合拢", lathe([[0.001, 1.1 * k], [0.27 * k, 1.1 * k], [0.25 * k, 1.5 * k], [0.32 * k, 1.85 * k], [0.12 * k, 1.95 * k], [0.001, 1.96 * k]], 0.62, 20), [0, 0, 0]);
      for (const sx of [-1, 1]) bone(fg, V(x + sx * 0.28 * k, 1.82 * k, z), V(x + sx * 0.08 * k, 1.58 * k, z + 0.22 * k), 0.06 * k, 0.05 * k, { pal: 'paper', name: "手臂，弯向胸前" });
      p("双手合握，捧着一只杯子", cyl(0.07 * k, 0.12 * k, 12), [0, 1.6 * k, 0.24 * k]);
      const hr = 0.17 * k + 0.04, hy = 2.0 * k + hr;
      p("头部", new THREE.SphereGeometry(hr, 18, 12).scale(0.9, 1.05, 0.9), [0, hy, 0]);
      p(man ? "长发，从中间分开" : "发髻，束起", new THREE.SphereGeometry(hr * 1.06, 18, 10, 0, TAU, 0, Math.PI * 0.55), [0, hy + hr * 0.08, -hr * 0.06], 'dark');
      if (man) p("长胡须，一排排卷曲", box(hr * 1.3, hr * 1.2, hr * 0.5, hr * 0.15), [0, hy - hr * 1.0, hr * 0.45], 'dark');
      for (const sx of [-1, 1]) part(eg, new THREE.SphereGeometry(hr * 0.3, 14, 10).scale(1, 1, 0.6), { pal: 'red', tone: 'hi', name: "镶嵌的眼睛", pos: [x + sx * hr * 0.38, hy + hr * 0.12, z + hr * 0.8], ex: [0, 0, 0.4] });
    });
    labels.push(mark('eyes', () => V(X - 1.6, 3.3, 0)), mark('tallest', () => V(X - 1.6, 0.5, 1.4), 'axis'));
    ups.push(s => { g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'votive')); });
  }

  // ---------- 2.1 the Seated scribe: cross-legged, alert, a papyrus across his lap ----------
  // the Louvre figure's build: legs crossed flat under a taut kilt, a soft belly and broad shoulders, the head up under a
  // close cap of hair, inlaid eyes; the left hand holds the roll, the right (its brush lost) poised over the sheet
  {
    const X = ST.scribe, g0 = turntable(root, X, { r: 1.5 });
    const sg = asm('scribe', g0, { title: work(15).title, sub: `${work(15).medium} · 高 ${M.SCRIBE.cm} cm` });
    const p = (nm, geo, pos, pal = 'paper') => part(sg, geo, { pal, tone: 'mid', name: nm, pos });
    p("碱基", cyl(0.78, 0.14, 40).scale(1, 1, 0.78), [0, 0.07, 0.05], 'base');
    p("腿在短裙下交叉，绷得紧紧的", cyl(0.72, 0.3, 40, 0.66).scale(1, 1, 0.66), [0, 0.29, 0.1]);
    for (const sx of [-1, 1]) p("膝盖", new THREE.SphereGeometry(0.17, 16, 10).scale(1, 0.8, 1), [sx * 0.56, 0.32, 0.22]);
    p("身体：柔软的肚子，宽阔的肩膀（身份高贵的人，不是劳工）", lathe([[0.001, 0.42], [0.3, 0.44], [0.34, 0.66], [0.33, 0.9], [0.37, 1.12], [0.42, 1.28], [0.3, 1.38], [0.001, 1.4]], 0.6), [0, 0, -0.02]);
    p("颈部", cyl(0.12, 0.2, 16), [0, 1.48, -0.02]);
    const hd = new THREE.Group(); hd.position.set(0, 1.74, 0); sg.add(hd);
    part(hd, new THREE.SphereGeometry(0.21, 24, 16).scale(0.9, 1.08, 1), { pal: 'paper', tone: 'mid', name: "头部" });
    part(hd, new THREE.SphereGeometry(0.225, 24, 12, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.05, 1.02), { pal: 'dark', tone: 'mid', name: "剃得很短的头发（涂成黑色）", pos: [0, 0.02, -0.02] });
    part(hd, box(0.05, 0.08, 0.07, 0.015), { pal: 'paper', tone: 'mid', name: "鼻子", pos: [0, -0.02, 0.2] });
    for (const sx of [-1, 1]) {
      part(hd, box(0.05, 0.1, 0.07, 0.02), { pal: 'paper', tone: 'mid', name: "耳朵", pos: [sx * 0.2, 0, 0] });
      part(hd, new THREE.SphereGeometry(0.035, 12, 8), { pal: 'red', tone: 'hi', name: "镶嵌的眼睛(嵌在铜中的水晶)", pos: [sx * 0.075, 0.04, 0.17] });
    }
    const S = (x, y, z) => V(x, y, z);
    for (const sx of [-1, 1]) {
      const sh = S(sx * 0.37, 1.27, -0.02), el = S(sx * 0.42, 0.8, 0.12), hand = sx > 0 ? S(0.28, 0.58, 0.46) : S(-0.12, 0.62, 0.5);
      bone(sg, sh, el, 0.1, 0.075, { name: "上臂" }); bone(sg, el, hand, 0.075, 0.055, { name: "前臂，搁在大腿上" });
      p(sx > 0 ? "左手，拿着卷轴" : "右手，准备书写（笔已遗失）", new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.7, 1.3), hand.toArray());
    }
    const pg = asm('scroll', g0, { title: "纸莎草卷", sub: "摊开在膝上,准备书写" });
    part(pg, box(0.8, 0.03, 0.34, 0.01), { pal: 'blue', tone: 'mid', name: "纸莎草纸，展开的", pos: [0.02, 0.46, 0.34], ex: [0, 0.3, 0.4] });
    part(pg, cyl(0.06, 0.36, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "卷轴，在他的左手中", pos: [0.36, 0.5, 0.34], ex: [0, 0.3, 0.4] });
    labels.push(mark('eyes', () => hd.getWorldPosition(T1).add(V(0, 0.5, 0))), mark('papyrus', () => V(X + 1.2, 0.7, 0.6), 'axis'));
    ups.push(s => { g0.rotation.y = 0.55 * Math.sin(M.turn(s, 'scribe')); });
  }

  // ---------- 2.1 the Standard of Ur: a box with three registers on each long side, War and Peace ----------
  // the British Museum box: 21.6 × 49.5 cm, its ends trapezoids (wider at the foot), so the long sides lean in. War, bottom
  // to top: four-wheeled chariots drawn by onagers trampling enemies; infantry in cloaks leading captives; the king, larger,
  // his head breaking the frame, captives brought before him. Peace: men with packs; bearers driving bulls, goats and sheep;
  // the king's banquet, seated drinkers, a lyre player and a singer
  {
    const X = ST.ur, Lx = M.UR.l / 10, H = M.UR.h / 10 * 1.2, D = 1.1, Dt = 0.55, tilt = Math.atan((D - Dt) / 2 / H), S = H / Math.cos(tilt);
    part(root, cyl(2.8, 0.2, 48), { pal: 'base', tone: 'lo', name: "基座", pos: [X, 0.1, 0] });
    const g0 = new THREE.Group(); g0.position.set(X, 0.2, 0); root.add(g0);
    const bg = asm('box', g0, { title: work(16).title.replace(/ from.*/, ''), sub: `${M.UR.h} × ${M.UR.l} cm · ${M.UR.found} 年发现` });
    const end = S2([[-D / 2, 0], [D / 2, 0], [Dt / 2, H], [-Dt / 2, H]]);
    part(bg, new THREE.ExtrudeGeometry(end, { depth: Lx, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-Lx / 2, 0, 0), { pal: 'blue', tone: 'mid', name: "木盒，底面镶嵌青金石" });
    const kg = asm('king', g0, { title: "国王", sub: "最上层,更大:他的头打破了画框" });
    const rgg = asm('figures', g0, { title: "分层带", sub: `每面 ${M.UR.registers} 层,自下而上阅读` });
    const rh = S / M.UR.registers, k = rh * 0.82;
    for (const side of [1, -1]) {
      // the face of one long side, leaning in: x along the box, y up the slope, z out of it
      const f = new THREE.Group(); f.position.set(0, 0, side * D / 2); f.rotation.set(-tilt * 1, side > 0 ? 0 : Math.PI, 0, 'YXZ'); g0.add(f);
      const pan = { group: f, w: 1, h: 1 }, war = side > 0, sh = [];
      for (let r = 0; r <= M.UR.registers; r++) sh.push(seg([-Lx / 2, r * rh], [Lx / 2, r * rh], 0.05));
      sil(rgg, pan, sh, { pal: 'paper', name: "各层之间的贝壳与红色石灰岩边饰", d: 0.02, lift: 0 });
      const y = r => r * rh + 0.03, row = [];
      if (war) {
        for (let i = 0; i < 4; i++) { const x = -Lx / 2 + 0.6 + i * 1.12; row.push(...horse(x + 0.18, y(0), k * 0.62, { dir: 1, stride: 0.4 + 0.5 * i / 3, rear: 0.15 * i }), circ(x - 0.22, y(0) + 0.14, 0.14), S2([[x - 0.42, y(0) + 0.18], [x - 0.05, y(0) + 0.18], [x - 0.12, y(0) + 0.55], [x - 0.42, y(0) + 0.45]]), circ(x - 0.24, y(0) + 0.62, 0.06)); }
        for (let i = 0; i < 9; i++) row.push(...person(-Lx / 2 + 0.35 + i * 0.52, y(1), k, { dir: 1, dress: i > 5 ? 'nude' : 'robe', stride: 0.5, arms: [[0.6, 0.4], [-0.2, 0]] }));
        for (let i = 0; i < 8; i++) if (i !== 3) row.push(...person(-Lx / 2 + 0.35 + i * 0.6, y(2), k, { dir: i < 3 ? 1 : -1, dress: i > 3 ? 'nude' : 'kilt', arms: [[i > 3 ? -0.5 : 0.4, 0.3], [-0.3, -0.4]] }));
        row.push(...horse(-Lx / 2 + 0.75, y(2), k * 0.6, { dir: 1, stride: 0.2 }), circ(-Lx / 2 + 0.35, y(2) + 0.14, 0.14));
      } else {
        for (let i = 0; i < 9; i++) row.push(...person(-Lx / 2 + 0.35 + i * 0.52, y(0), k, { dir: -1, stride: 0.5, arms: [[0.4, 1.2], [-0.2, 0]] }), ...(i % 3 === 1 ? [circ(-Lx / 2 + 0.35 + i * 0.52 + 0.1, y(0) + k * 0.7, k * 0.12)] : []));
        for (let i = 0; i < 4; i++) { const x = -Lx / 2 + 0.6 + i * 1.1; row.push(circ(x + 0.15, y(1) + k * 0.5, k * 0.35, k * 0.18), ...[-0.1, 0.05, 0.3, 0.42].map(dx => seg([x + dx, y(1) + k * 0.45], [x + dx, y(1)], 0.05)), seg([x - 0.2, y(1) + k * 0.6], [x - 0.35, y(1) + k * 0.75], 0.1, 0.06), ...person(x + 0.6, y(1), k, { dir: -1, stride: 0.4, arms: [[1.0, 0.2], [-0.2, 0]] })); }
        for (let i = 0; i < 7; i++) if (i !== 0) row.push(...person(-Lx / 2 + 0.35 + i * 0.62, y(2), k * (i < 4 ? 1 : 0.95), { dir: i < 4 ? -1 : -1, sit: i < 4, dress: 'robe', arms: [[1.2, 0.8], [0.3, 0.6]] }));
        row.push(S2([[Lx / 2 - 0.55, y(2)], [Lx / 2 - 0.4, y(2)], [Lx / 2 - 0.4, y(2) + k * 0.7], [Lx / 2 - 0.55, y(2) + k * 0.7]]), circ(Lx / 2 - 0.47, y(2) + k * 0.78, 0.07));
      }
      sil(rgg, pan, row, { pal: 'paper', name: war ? "战争面：战车、步兵、俘虏" : "和平面：搬运者、牲畜、宴会", d: 0.04 });
      sil(kg, pan, person(war ? -0.15 : -Lx / 2 + 0.3, y(2), rh * 1.12, war ? { dir: 1, dress: 'robe', arms: [[0.3, 0.6], [-0.1, 0]] } : { dir: -1, sit: true, dress: 'robe', arms: [[1.3, 0.8], [0.3, 0.6]] }), { pal: 'red', tone: 'hi', name: war ? "国王,站在俘虏之间" : "国王,坐在宴席上", d: 0.06, ex: [0, 0.3, side * 0.3] });
    }
    let side = "战争";
    labels.push({ ...mark('', () => V(X, H + 1.0, 0), 'board'), text: () => `${side} side` }, mark('king', () => V(X, H + 0.45, 0.8)));
    ups.push(s => { const u = M.U(s, 'ur'); g0.rotation.y = M.urTurn(u) - 0.25; side = Math.cos(M.urTurn(u)) > 0 ? "战争" : "和平"; });
  }

  // ---------- 2.1 Giza: the three pyramids rising in the order they were built, and the Sphinx ----------
  // the plateau's plan (metres, x east, z south; Lehner): Khufu's pyramid with its three queens' pyramids on the east and
  // mastaba fields to west and east; Khafre's to the southwest, its causeway running down to the valley temple beside the
  // Sphinx; Menkaure's beyond, with three queens' pyramids on its south; a mortuary temple on each pyramid's east face
  {
    const X = ST.giza, k = 0.022, P = (x, z) => [X + x * k, z * k];
    ground(root, { at: [X - 5, 0, 6], w: 22, d: 22, name: "吉萨高原" });
    const pyr = M.PYR.map(p => {
      const g = asm(p.key, root, { title: `${p.name} 金字塔`, sub: `高约 ${p.h} m,每边 ${p.b} m,为原建时的尺寸` });
      const m = part(g, new THREE.ConeGeometry(p.b * k / Math.SQRT2, p.h * k, 4, 1).rotateY(Math.PI / 4), { pal: p.key === 'khufu' ? 'red' : 'paper', tone: p.key === 'khufu' ? 'hi' : 'mid', name: `${p.name} 金字塔`, pos: [X + p.at[0] * k, 0, p.at[1] * k] });
      m.userData.home = null;
      const [tx, tz] = P(p.at[0] + p.b / 2 + 25, p.at[1]);
      part(g, box(40 * k, 6 * k, 50 * k, 0.01), { pal: 'paper', tone: 'lo', name: `${p.name}的祭庙`, pos: [tx, 3 * k, tz] });
      return { p, m, g };
    });
    // queens' pyramids, causeways and the mastaba fields of the officials (instanced)
    const qg = pyr[0].g;
    const others = [];
    for (const z of [-60, 0, 60]) others.push(part(qg, new THREE.ConeGeometry(46 * k / Math.SQRT2, 30 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "王后金字塔（胡夫的王后们）", pos: [X + 160 * k, 15 * k, z * k] }));
    const mg = pyr[2].g;
    for (const x of [-570, -520, -470]) others.push(part(mg, new THREE.ConeGeometry(36 * k / Math.SQRT2, 20 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "王后金字塔（孟卡拉的王后们）", pos: [X + x * k, 10 * k, 720 * k] }));
    const kg = pyr[1].g;
    const A = V(...[P(-260 + 108 + 50, 330)[0], 0.05, P(0, 330)[1]]), B = V(X + 90 * k, 0.05, 400 * k);
    between(kg, A, B, { w: 10 * k * 1.5, h: 0.08, pal: 'base', tone: 'lo', name: "堤道，从哈夫拉的祭庙通往他的河谷庙" });
    part(kg, box(45 * k, 8 * k, 45 * k, 0.01), { pal: 'paper', tone: 'lo', name: "哈夫拉的河谷庙", pos: [X + 90 * k, 4 * k, 420 * k] });
    const mast = new THREE.InstancedMesh(box(22 * k, 7 * k, 10 * k, 0.005), shadeMat('base'), 60);
    mast.userData = { tone: 0.4, baseTone: 0.4, part: "马斯塔巴：宫廷与官员的陵墓", home: null, ex: V() }; root.add(mast);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { m4.makeTranslation(X + (-250 + 30 * j) * k, 3.5 * k, (-150 + 30 * i) * k); mast.setMatrixAt(n++, m4); m4.makeTranslation(X + (210 + 30 * j) * k, 3.5 * k, (-130 + 30 * i) * k); mast.setMatrixAt(n++, m4); }
    // the Sphinx: a lion's body crouching, forepaws out to the east, the king's head in the nemes headcloth
    const sg = asm('sphinx', root, { title: "大狮身人面像", sub: `长约 ${M.SPHINX.l} m,高 ${M.SPHINX.h} m,从基岩中雕出` });
    const sx = X + 115 * k, sz = 390 * k, s = M.SPHINX.l * k;
    part(sg, box(s * 0.62, s * 0.17, s * 0.2, 0.03), { pal: 'blue', tone: 'mid', name: "狮身人面像的身体(一头狮子)", pos: [sx - s * 0.12, s * 0.085, sz] });
    part(sg, new THREE.SphereGeometry(s * 0.12, 14, 10).scale(1.3, 0.9, 1), { pal: 'blue', tone: 'mid', name: "后腿根部", pos: [sx - s * 0.38, s * 0.1, sz] });
    for (const dz of [-1, 1]) part(sg, box(s * 0.32, s * 0.06, s * 0.06, 0.02), { pal: 'blue', tone: 'mid', name: "向东伸出的前爪", pos: [sx + s * 0.32, s * 0.03, sz + dz * s * 0.06] });
    part(sg, box(s * 0.14, s * 0.2, s * 0.16, 0.03), { pal: 'blue', tone: 'mid', name: "胸与颈", pos: [sx + s * 0.16, s * 0.16, sz] });
    part(sg, box(s * 0.1, s * 0.12, s * 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "狮身人面像的头(国王,戴奈姆斯头巾)", pos: [sx + s * 0.2, s * 0.32, sz] });
    part(sg, new THREE.ConeGeometry(s * 0.1, s * 0.16, 4).rotateY(Math.PI / 4), { pal: 'blue', tone: 'mid', name: "奈姆斯头巾", pos: [sx + s * 0.18, s * 0.31, sz] });
    labels.push(...pyr.map(({ p, m }) => mark(p.name, () => m.visible ? V(m.position.x, p.h * k * m.scale.y + 0.6, m.position.z) : null)), mark("狮身人面像", () => V(sx, 1.3, sz)), mark("王后金字塔", () => V(X + 160 * k, 1.2, -1.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'giza');
      pyr.forEach(({ p, m }, i) => { const f = M.pyrRise(u, i); m.visible = f > 0.01; m.scale.set(1, Math.max(f, 1e-3), 1); m.position.y = p.h * k * f / 2; });
      others.forEach((o, i) => { o.visible = M.pyrRise(u, i < 3 ? 0 : 2) > 0.99; });
    });
  }

  // ---------- 2.1 King Menkaura and queen: the stride, the embrace, the block behind them ----------
  // the Boston pair: the king in the nemes headcloth, false beard and pleated kilt, arms straight at his sides, fists
  // closed; the queen in a clinging sheath and a long wig, her right arm round his waist, her left hand on his arm; a back
  // slab to their shoulders and a base, left unfinished; his left foot forward, hers a little
  {
    const X = ST.menkaura, g0 = turntable(root, X, { r: 1.8 });
    const bg = asm('pair', g0, { title: work(18).title, sub: `${work(18).medium} · 高 ${M.MENK.cm} cm` });
    part(bg, box(1.9, 2.15, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "背板:人物从未离开石块", pos: [0, 1.28, -0.36] });
    part(bg, box(1.9, 0.22, 1.1, 0.03), { pal: 'base', tone: 'lo', name: "底座(未完成)", pos: [0, 0.11, 0.05] });
    const king = mannequin(bg, { at: [-0.4, 0.17, 0], s: 2.65, name: "孟卡拉" }); pose(king, {}); stepLeft(king, 0.28);
    flesh(king, { name: "孟卡拉" }); const k = king.k;
    king.arms.forEach(a => { a.sh.rotation.z = (a === king.arms[0] ? -1 : 1) * 0.02; part(a.el, cyl(0.03 * k, 0.12 * k, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "握在圆柱体上的拳头", pos: [0, -0.33 * k, 0] }).userData.home = null; });
    const nemes = new THREE.Shape([[-0.13, 0.22], [0.13, 0.22], [0.2, -0.05], [0.15, -0.3], [-0.15, -0.3], [-0.2, -0.05]].map(([x, y]) => new THREE.Vector2(x * k, y * k)));
    part(king.neck, new THREE.ExtrudeGeometry(nemes, { depth: 0.15 * k, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "奈姆斯头巾", pos: [0, 0.1 * k, -0.13 * k] }).userData.home = null;
    for (const sx of [-1, 1]) part(king.neck, box(0.06 * k, 0.22 * k, 0.03 * k, 0.01 * k), { pal: 'paper', tone: 'mid', name: "奈姆斯头巾的垂片", pos: [sx * 0.1 * k, -0.02 * k, 0.08 * k] }).userData.home = null;
    part(king.neck, box(0.05 * k, 0.11 * k, 0.05 * k, 0.015 * k), { pal: 'paper', tone: 'mid', name: "假胡须（王权的标志）", pos: [0, 0.0, 0.07 * k] }).userData.home = null;
    part(king.pelvis, cyl(0.25 * k, 0.3 * k, 22, 0.2 * k).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "褶裥短裙（申蒂）", pos: [0, -0.12 * k, 0.01 * k] }).userData.home = null;
    paint(king.legs[1].hip, 'red');
    const qg = asm('queen', g0, { title: "王后", sub: "她的手臂搂着国王:一对夫妻,一个王朝" });
    const queen = mannequin(qg, { at: [0.42, 0.17, 0], s: 2.45, name: "王后" }); pose(queen, {}); stepLeft(queen, 0.08);
    flesh(queen, { name: "王后" }); const q = queen.k;
    part(queen.pelvis, cyl(0.15 * q, 1.0 * q, 22, 0.19 * q).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "紧贴身体的筒裙", pos: [0, -0.48 * q, 0] }).userData.home = null;
    part(queen.neck, new THREE.SphereGeometry(0.135 * q, 18, 12).scale(1, 1.1, 0.95), { pal: 'paper', tone: 'mid', name: "三段式长假发", pos: [0, 0.14 * q, -0.025 * q] }).userData.home = null;
    for (const sx of [-1, 1]) part(queen.neck, box(0.09 * q, 0.3 * q, 0.05 * q, 0.02 * q), { pal: 'paper', tone: 'mid', name: "假发垂片", pos: [sx * 0.1 * q, 0.0, 0.06 * q] }).userData.home = null;
    queen.arms[0].sh.rotation.set(0.25, 0, -0.75); queen.arms[0].el.rotation.x = -0.15;
    queen.arms[1].sh.rotation.set(-0.5, 0, 0.1); queen.arms[1].el.rotation.set(-0.9, 0, 0); queen.arms[1].sh.rotation.y = 0.9;
    paint(queen.arms[0].sh, 'blue');
    labels.push(mark("左脚在前", () => king.legs[1].knee.getWorldPosition(T1).add(V(-0.7, -0.4, 0.4))), mark('embrace', () => queen.arms[0].el.getWorldPosition(T2).add(V(0.2, 0.3, 0.3))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'menkaura')); });
  }

  // ---------- 2.1 the Hypostyle Hall at Karnak: tall columns down the middle, a raised roof, the clerestory ----------
  {
    const X = ST.karnak, k = 0.15, T = M.KARNAK.tall * k, S = M.KARNAK.short * k, D = M.KARNAK.d * k;
    ground(root, { at: [X, 0, 0], w: M.KARNAK.w * k + 1.5, d: D + 2, name: "大厅的地面" });
    const cg = asm('columns', root, { title: `${M.KARNAK.rows} 排共 ${M.KARNAK.cols} 根柱子`, sub: `中央的 ${M.KARNAK.nave} 根约 ${M.KARNAK.tall} m,其余的约 ${M.KARNAK.short} m` });
    for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) {
      const z = -D / 2 + 0.6 + j * (D - 1.2) / 5;
      part(cg, cyl(0.42, T - 0.4, 20, 0.36), { pal: 'paper', tone: 'mid', name: `中央柱,约 ${M.KARNAK.tall} m(开放式纸莎草柱头)`, pos: [X + sx * 0.9, (T - 0.4) / 2, z] });
      part(cg, cyl(0.42, 0.4, 20, 0.7), { pal: 'paper', tone: 'mid', name: "开放式纸莎草柱头", pos: [X + sx * 0.9, T - 0.2, z] });
    }
    // 14 rows of shorter columns, nine deep, less the four ends next to the nave where the clerestory walls stand: 122
    for (const sx of [-1, 1]) for (let r = 0; r < 7; r++) for (let j = 0; j < 9; j++) {
      if (r === 0 && (j === 0 || j === 8)) continue;
      part(cg, cyl(0.3, S - 0.45, 16, 0.26), { pal: 'paper', tone: 'lo', name: `侧柱，约 ${M.KARNAK.short} 米`, pos: [X + sx * (2.0 + 0.82 * r), (S - 0.45) / 2, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
      part(cg, cyl(0.26, 0.45, 12, 0.14), { pal: 'paper', tone: 'lo', name: "闭合的纸莎草花蕾柱头", pos: [X + sx * (2.0 + 0.82 * r), S - 0.225, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
    }
    const rg = asm('roofs', root, { title: "屋顶", sub: "中间比两侧高" });
    const roofs = [part(rg, box(3.2, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "升高的中央屋顶", pos: [X, T + 0.1, 0], ex: [0, 1, 0] }),
      ...[-1, 1].map(sx => part(rg, box(6.4, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "较低的侧屋顶", pos: [X + sx * 4.8, S + 0.1, 0], ex: [0, 1, 0] }))];
    roofs.forEach(r => { own(r); alpha(r, 0.3); });
    const lg = asm('clerestory', root, { title: "高侧窗", sub: "在较高与较低的屋顶之间的石质窗格" });
    for (const sx of [-1, 1]) for (let j = 0; j < 12; j++) part(lg, box(0.1, T - S, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "高侧窗的窗格(石板条)", pos: [X + sx * 1.55, (T + S) / 2, -D / 2 + 0.3 + j * (D - 0.6) / 11] });
    const bg = asm('light', root, { title: "来自高窗的光", sub: "阳光射入昏暗的大厅" });
    const beams = [-1, 1].map(sx => { const m = own(part(bg, box(0.5, 4, D * 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "穿过窗格的一道光束" })); alpha(m, 0.28); m.userData.home = null; return { m, sx }; });
    labels.push(mark('clerestory', () => V(X + 1.6, T + 0.7, D / 2)), mark("中央通道", () => V(X, 0.4, D / 2 + 0.6), 'axis'));
    ups.push(s => {
      const e = M.sunEl(M.U(s, 'karnak')) * Math.PI / 180;
      for (const { m, sx } of beams) { const L = (T + S) / 2 / Math.sin(e); m.scale.y = L / 4; m.rotation.z = sx * (Math.PI / 2 - e); m.position.set(X + sx * 1.55 - sx * Math.cos(e) * L / 2, (T + S) / 2 - Math.sin(e) * L / 2, 0); }
    });
  }

  // ---------- 2.1 Akhenaten, Nefertiti, and three daughters: the Aten's rays reaching the family ----------
  // the Berlin house altar's layout: a pavilion of two slender columns and a lintel; Akhenaten seated on the left in the
  // tall blue crown, lifting a daughter to kiss her; Nefertiti on the right in her cap crown, one daughter on her lap and one
  // on her arm; the Aten's disc between them at the top, its rays ending in hands
  {
    const X = ST.amarna;
    const pan = panel(root, { at: [X, 0, 0], w: M.AMARNA.w / 10, h: M.AMARNA.h / 10, frame: 0.1, pal: 'base', name: "石灰岩板(凹浮雕)" });
    const L = (u, v) => uv(pan, u, v), H = pan.h;
    const fg = asm('family', root, { title: "阿肯那顿与纳芙蒂蒂", sub: "面对面而坐;长长的头、柔软的肚腹:阿马尔纳风格" });
    for (const u of [0.03, 0.97]) sil(fg, pan, [seg(L(u, 0.02), L(u, 0.9), 0.08, 0.07), S2([L(u - 0.03, 0.9), L(u + 0.03, 0.9), L(u + 0.025, 0.95), L(u - 0.025, 0.95)])], { pal: 'dark', name: "凉亭的柱子（纸莎草柱头）", d: 0.03 });
    sil(fg, pan, [seg(L(0.01, 0.95), L(0.99, 0.95), 0.12)], { pal: 'dark', name: "凉亭的过梁", d: 0.03 });
    sil(fg, pan, [seg(L(0.06, 0.03), L(0.94, 0.03), 0.04)], { pal: 'ink', name: "地平线", d: 0.02 });
    // the two seats (stools with cushions) and footstools
    for (const [u, f] of [[0.22, 1], [0.78, -1]]) sil(fg, pan, [S2([L(u - 0.08 * f, 0.04), L(u + 0.03 * f, 0.04), L(u + 0.03 * f, 0.3), L(u - 0.08 * f, 0.3)]), seg(L(u + 0.1 * f, 0.05), L(u + 0.2 * f, 0.05), 0.08)], { pal: 'dark', name: f > 0 ? "阿肯那顿的凳子" : "纳芙蒂蒂的凳子", d: 0.03 });
    sil(fg, pan, person(...L(0.2, 0.04), 2.25, { dir: 1, sit: true, dress: 'robe', arms: [[1.2, 1.5], [0.8, 1.4]], crown: 'white' }), { pal: 'dark', name: "阿肯那顿坐着,抱起一个女儿亲吻", d: 0.06 });
    sil(fg, pan, person(...L(0.8, 0.04), 2.15, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.0], [0.5, 1.6]], crown: 'cap' }), { pal: 'dark', name: "纳芙蒂蒂坐着,身边有两个女儿", d: 0.06 });
    const dg = asm('daughters', root, { title: "三个女儿", sub: "被抱着,被逗着玩:家中的王室一家" });
    sil(dg, pan, person(...L(0.37, 0.29), 0.8, { dir: -1, dress: 'nude', arms: [[1.6, 0.4], [0.3, 0]] }), { pal: 'blue', name: "美丽塔顿，被父亲亲吻", d: 0.09 });
    sil(dg, pan, person(...L(0.74, 0.195), 0.65, { dir: -1, sit: true, dress: 'nude', arms: [[1.2, 0.6], [0.3, 0]] }), { pal: 'blue', name: "美凯塔顿，坐在母亲腿上，指向父亲", d: 0.09 });
    sil(dg, pan, person(...L(0.715, 0.33), 0.55, { dir: 1, dress: 'nude', arms: [[2.0, 0.6], [0.2, 0]] }), { pal: 'blue', name: "安赫塞娜蒙，在母亲臂弯里，触摸她的脸", d: 0.09 });
    const ag = asm('aten', root, { title: "阿吞", sub: "太阳圆盘,光线末端是手" });
    const disc = sil(ag, pan, [circ(...L(0.5, 0.82), 0.27), S2([L(0.47, 0.73), L(0.53, 0.73), L(0.5, 0.69)])], { pal: 'red', tone: 'hi', name: "阿顿，太阳圆盘（上面垂下一条眼镜蛇）", d: 0.06 });
    const ends = Array.from({ length: M.AMARNA.rays }, (_, i) => { const t = i / (M.AMARNA.rays - 1); return [0.14 + 0.72 * t, 0.5 + 0.2 * Math.sin(Math.PI * t)]; });
    const rays = ends.map(() => guide(ag, pan, [0.5, 0.8], [0.5, 0.79], { pal: 'red', r: 0.018, name: "阿吞的一道光线" }));
    const hands = ends.map(() => pt(ag, pan, [0.5, 0.8], { pal: 'red', r: 0.045, name: "光线末端的一只手(有些手持安卡,即生命)" }));
    labels.push(mark("阿吞", () => pan.P(0.5, 1.06, 0.3)), mark("阿肯那顿", () => pan.P(0.14, -0.07, 0.2), 'axis'), mark("纳芙蒂蒂", () => pan.P(0.86, -0.07, 0.2), 'axis'), mark('daughters', () => pan.P(0.57, 0.18, 0.3), 'axis'));
    ups.push(s => {
      const r = M.rayU(M.U(s, 'amarna'));
      ends.forEach((e, i) => { const t = smooth(i / ends.length * 0.5, 0.5 + i / ends.length * 0.5, r), p = [0.5 + (e[0] - 0.5) * t, 0.8 + (e[1] - 0.8) * t]; rays[i].visible = t > 0.01; rays[i].set([0.5, 0.8], p); hands[i].visible = t > 0.95; hands[i].position.copy(pan.P(...p, 0.1)); });
    });
    void disc; void H;
  }

  // ---------- 2.1 the Last judgment of Hunefer: the heart on the balance against the feather of Maat ----------
  // the British Museum sheet's layout: a top strip of Hunefer kneeling before fourteen gods; below, left to right, Anubis
  // leading Hunefer in, Anubis at the balance, Ammit waiting, Thoth writing, Horus presenting Hunefer, and Osiris enthroned
  // in a shrine with Isis and Nephthys behind him
  {
    const X = ST.hunefer;
    const pan = panel(root, { at: [X, 0, -1.2], w: 7, h: 2.6, frame: 0, pal: 'base', name: "纸莎草卷(从左向右读)" });
    const L = (u, v) => uv(pan, u, v);
    const pg = asm('papyrus', root, { title: "审判,一个连续的故事", sub: `彩绘纸莎草卷,高约 ${M.HUNEFER.cm} cm` });
    sil(pg, pan, [seg(L(0.02, 0.06), L(0.98, 0.06), 0.03), seg(L(0.02, 0.78), L(0.98, 0.78), 0.03)], { pal: 'ink', name: "两层画面的基准线", d: 0.02 });
    // the top strip: Hunefer kneeling, then fourteen seated gods
    sil(pg, pan, [...person(...L(0.06, 0.79), 0.42, { dir: 1, kneel: true, arms: [[1.6, -0.3], [1.5, -0.3]] }), ...Array.from({ length: 14 }, (_, i) => person(...L(0.16 + 0.058 * i, 0.79), 0.48, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 0.9], [0.6, 1.2]] })).flat()], { pal: 'dark', name: "上层：胡内费尔面对十四位神", d: 0.03 });
    const fig = (u, nm, o, h = 1.65) => sil(pg, pan, person(...L(u, 0.065), h, o), { pal: 'dark', name: nm, d: 0.05 });
    fig(0.05, "胡内费尔，身穿白色亚麻衣", { dir: 1, dress: 'robe', arms: [[0.3, 0], [0.4, 0.3]] });
    fig(0.12, "阿努比斯，豺头，引领胡内费尔入内", { dir: 1, arms: [[0.8, 0.2], [-0.5, -0.3]] });
    sil(pg, pan, [S2([L(0.12, 0.72), L(0.135, 0.79), L(0.14, 0.71)])], { pal: 'dark', name: "阿努比斯的豺耳", d: 0.05 });
    fig(0.34, "阿努比斯跪在天平旁，扶稳铅垂线", { dir: 1, kneel: true, arms: [[1.4, 0.1], [1.1, 0.5]] }, 1.4);
    // Ammit: crocodile head, lion's forepart, hippopotamus hind part
    sil(pg, pan, [circ(...L(0.53, 0.2), 0.32, 0.18), seg(L(0.57, 0.27), L(0.61, 0.33), 0.16, 0.1), seg(L(0.61, 0.33), L(0.66, 0.3), 0.08, 0.04), ...[0.5, 0.56].map(u => seg(L(u, 0.14), L(u, 0.07), 0.08))], { pal: 'dark', name: "阿米特，吞噬者：鳄鱼、狮子和河马的合体", d: 0.05 });
    fig(0.67, "托特，朱鹭头，记录裁决", { dir: 1, arms: [[1.2, 0.2], [0.9, 0.5]] });
    fig(0.76, "荷鲁斯，隼头，把胡内费尔引见给奥西里斯", { dir: 1, arms: [[0.9, 0.1], [-0.4, 0]] });
    // Osiris enthroned in his shrine, green-skinned, crook and flail; Isis and Nephthys behind
    sil(pg, pan, [seg(L(0.82, 0.065), L(0.82, 0.74), 0.05), seg(L(0.99, 0.065), L(0.99, 0.74), 0.05), S2([L(0.81, 0.74), L(1.0, 0.74), L(0.99, 0.77), L(0.82, 0.77)])], { pal: 'dark', name: "奥西里斯的神龛", d: 0.03 });
    sil(pg, pan, [...person(...L(0.87, 0.1), 1.55, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.4], [0.7, 1.5]], crown: 'white' }), S2([L(0.86, 0.1), L(0.9, 0.1), L(0.9, 0.3), L(0.86, 0.3)])], { pal: 'dark', name: "奥西里斯，坐在宝座上，持曲柄杖和连枷", d: 0.07 });
    for (const u of [0.93, 0.965]) sil(pg, pan, person(...L(u, 0.1), 1.45, { dir: -1, dress: 'robe', arms: [[0.4, 0], [-0.5, 0]] }), { pal: 'dark', name: u < 0.95 ? "伊西斯" : "奈芙蒂斯", d: 0.04 });
    const sg = asm('scale', root, { title: "天平", sub: "阿努比斯称量心脏;它必须像羽毛一样轻" });
    const H = 1.9, P0 = V(X - 0.6, H, 0.6);
    part(sg, cyl(0.06, H, 12), { pal: 'dark', tone: 'mid', name: "天平的立柱", pos: [P0.x, H / 2, P0.z] });
    part(sg, cyl(0.22, 0.12, 16), { pal: 'dark', tone: 'mid', name: "天平的底座", pos: [P0.x, 0.06, P0.z] });
    part(sg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'dark', tone: 'mid', name: "柱上托特的狒狒", pos: [P0.x, H + 0.15, P0.z] });
    const bar = part(sg, box(2.0, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'hi', name: "天平的横梁", pos: P0.toArray() }); bar.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(sg, cyl(0.3, 0.04, 24), { pal: 'paper', tone: 'mid', name: "天平的秤盘" }); p.userData.home = null; const c = rod(sg, { r: 0.012, pal: 'ink', name: "绳索" }); c.userData.home = null; return { p, c, sx }; });
    const hg = asm('heart', root, { title: "胡内费尔的心脏", sub: "他所作所为的所在" }), fg = asm('feather', root, { title: "玛阿特的羽毛", sub: "真理、正义、秩序" });
    const heart = part(hg, new THREE.SphereGeometry(0.16, 16, 12).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "心脏(在罐中)" }); heart.userData.home = null;
    const feather = part(fg, new THREE.SphereGeometry(0.2, 14, 10).scale(0.35, 1.4, 0.12), { pal: 'blue', tone: 'hi', name: "玛阿特的羽毛" }); feather.userData.home = null;
    labels.push(mark('heart', () => heart.position.clone().add(V(-0.4, 0.4, 0))), mark('feather', () => feather.position.clone().add(V(0.4, 0.5, 0))), mark("奥西里斯", () => pan.P(0.9, 0.86, 0.2), 'axis'), mark("阿努比斯与胡内费尔", () => pan.P(0.09, 0.7, 0.2), 'axis'), mark("阿米特", () => pan.P(0.55, 0.42, 0.2), 'axis'), mark("托特", () => pan.P(0.68, 0.72, 0.2), 'axis'));
    ups.push(s => {
      const a = M.beam(M.U(s, 'hunefer')); bar.rotation.z = a;
      for (const { p, c, sx } of pans) { const end = V(P0.x + sx * Math.cos(a), P0.y + sx * Math.sin(a), P0.z); p.position.copy(end).add(V(0, -0.8, 0)); setRod(c, end, p.position); }
      heart.position.copy(pans[0].p.position).add(V(0, 0.2, 0)); feather.position.copy(pans[1].p.position).add(V(0, 0.3, 0));
    });
  }

  // ---------- 2.1 the lamassu: from the front it stands, from the side it strides: five legs ----------
  // the Louvre pair from Khorsabad: a block carved in high relief and in the round at the front, still part of the gate
  // jamb; a bull's body and legs with hooves, wings sweeping up and back along the side in rows of feathers, a man's head
  // with a long beard in tiers of curls and hair curling to the shoulders, a tall horned cap topped with feathers
  {
    const X = ST.lamassu, g0 = turntable(root, X, { r: 2.3 }), s = M.LAMASSU.m * 0.7 / 4.2;
    const lg = asm('lamassu', g0, { title: "拉马苏", sub: `雪花石膏,高约 ${M.LAMASSU.m} m:长着翅膀、人头的公牛` });
    const p = (nm, geo, pos, pal = 'paper', rot) => part(lg, geo, { pal, tone: 'mid', name: nm, pos: pos.map(v => v * s), rot });
    p("这块石头所属的门墙", box(0.25 * s, 3.4 * s, 3.5 * s, 0.03), [-0.75, 1.7, -0.1], 'base');
    p("公牛的身体", new THREE.CapsuleGeometry(0.55 * s, 1.6 * s, 6, 16).rotateX(Math.PI / 2).scale(0.95, 1, 1), [0, 1.75, -0.15]);
    p("胸", new THREE.SphereGeometry(0.62 * s, 18, 12).scale(0.9, 1.1, 0.8), [0, 2.0, 0.85]);
    p("一个男人的头", box(0.62 * s, 0.7 * s, 0.6 * s, 0.12 * s), [0, 2.85, 1.15]);
    p("鼻子", box(0.12 * s, 0.2 * s, 0.14 * s, 0.03 * s), [0, 2.85, 1.5]);
    for (let i = 0; i < 4; i++) p("胡须，一层层卷曲", box((0.6 - 0.04 * i) * s, 0.17 * s, 0.22 * s, 0.05 * s), [0, 2.45 - 0.17 * i, 1.38 - 0.02 * i], 'base');
    for (const sx of [-1, 1]) p("头发，卷曲着垂到肩上", box(0.12 * s, 0.6 * s, 0.4 * s, 0.05 * s), [sx * 0.34, 2.5, 0.95], 'base');
    p("带角的帽(神性的标志)", cyl(0.36 * s, 0.55 * s, 20, 0.4 * s), [0, 3.47, 1.12]);
    for (let i = 0; i < 3; i++) p("缠在帽子上的一对角", new THREE.TorusGeometry(0.39 * s, 0.035 * s, 6, 24).rotateX(Math.PI / 2), [0, 3.3 + 0.15 * i, 1.12]);
    p("羽冠", cyl(0.42 * s, 0.1 * s, 20), [0, 3.8, 1.12], 'base');
    // the wing on the visible side: an extruded fan sweeping up and back, with rows of feathers
    const wing = new THREE.Shape([[1.0, 0], [0.6, 0.3], [-0.2, 1.1], [-1.4, 1.5], [-1.5, 1.2], [-1.2, 0.5], [-0.6, -0.1]].map(([z, y]) => new THREE.Vector2(z * s, y * s)));
    for (const sx of [-1, 1]) {
      p("翅膀,沿着身侧", new THREE.ExtrudeGeometry(wing, { depth: 0.08 * s, bevelEnabled: false }).rotateY(-Math.PI / 2), [sx * 0.58 + (sx > 0 ? 0.04 : 0), 2.1, 0], 'base');
      for (let i = 0; i < 4; i++) p("一排羽毛", box(0.04 * s, 0.05 * s, (1.6 - 0.25 * i) * s, 0.01), [sx * 0.63, 2.35 + 0.22 * i, -0.4 - 0.15 * i], 'paper', [0.35, 0, 0]);
    }
    const leg = (x, z, nm, pal = 'paper') => { part(lg, box(0.3 * s, 1.15 * s, 0.32 * s, 0.04), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [x * s, 0.72 * s, z * s] }); part(lg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'base', tone: 'mid', name: "蹄", pos: [x * s, 0.09 * s, z * s + 0.02] }); };
    leg(0.32, 1.0, "前腿(从正面和侧面都看得到)"); leg(-0.32, 1.0, "前腿(从正面看)");
    leg(0.42, -1.1, "后腿,迈步前行"); leg(-0.32, -1.1, "后腿");
    p("尾巴，末端有一簇毛", cyl(0.05 * s, 1.1 * s, 8), [0.1, 1.2, -1.45]);
    const fg = asm('fifth', g0, { title: "第五条腿", sub: "只在侧面才看得见,那时公牛正迈步前行" });
    const five = part(fg, box(0.3 * s, 1.2 * s, 0.32 * s, 0.04), { pal: 'red', tone: 'hi', name: "第五条腿", pos: [0.42 * s, 0.68 * s, 0.38 * s], ex: [0.5, 0, 0] });
    five.rotation.x = 0.2;
    part(fg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'red', tone: 'hi', name: "第五条腿的蹄", pos: [0.42 * s, 0.09 * s, 0.26 * s], ex: [0.5, 0, 0] });
    let view = '';
    labels.push(mark("第五条腿", () => five.getWorldPosition(T1).add(V(0, -0.6, 0.6))), { ...mark('', () => V(X, 3.9 * s + 0.7, 0), 'board'), text: () => view });
    ups.push(st => { const u = M.U(st, 'lamassu'); g0.rotation.y = -M.lamTurn(u); view = M.lamView(u); });
  }

  // ---------- 2.1 the Athenian agora: a plan whose buildings rise period by period; the Panathenaic Way across it ----------
  {
    const X = ST.agora, k = 0.05;
    ground(root, { at: [X, 0, 0], w: 15, d: 13, name: "广场(示意平面图)" });
    part(root, box(2.8, 0.5, 4.2, 0.1), { pal: 'base', tone: 'lo', name: "科洛诺斯·阿戈赖奥斯,西边的矮丘", pos: [X - 6, 0.25, -0.6] });
    const keys = { civic: ["议会的建筑", "民主制度开会和用餐的地方"], stoas: ["柱廊", "有顶的列柱廊,用于商业、法律和交谈"], heph: ["赫菲斯托斯神庙", "在西边的山丘上"], odeion: ["阿格里帕音乐厅", "中央有一座罗马音乐厅"] };
    const G = Object.fromEntries(Object.entries(keys).map(([kk, [t, sub]]) => [kk, asm(`ag_${kk}`, root, { title: t, sub })]));
    const bs = M.AGORA.map(b => {
      const g = b.civic ? G.civic : b.temple ? G.heph : b.key === 'odeion' ? G.odeion : G.stoas, pal = b.civic ? 'red' : 'paper';
      const y0 = b.temple ? 0.5 : 0, hh = b.temple ? 0.7 : 0.45;
      const m = b.r ? part(g, cyl(b.r * k, hh, 28), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] })
        : part(g, box(b.wd[0] * k, hh, b.wd[1] * k, 0.02), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] });
      m.userData.home = null; return { b, m, y0, hh };
    });
    const wg = asm('way', root, { title: "泛雅典娜大道", sub: "游行队伍的道路,从城门通往卫城" });
    const W = [V(X - 6.5, 0.06, -5.8), V(X - 2.2, 0.06, -2.4), V(X + 3.0, 0.06, 2.2), V(X + 5.6, 0.06, 5.6)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.07, pal: 'blue', name: "泛雅典娜大道" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "一支游行队伍", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    let ph = 0;
    labels.push({ ...mark('', () => V(X + 4, 0.3, -6), 'board'), text: () => `${M.AGORA_PERIODS[ph]} buildings` }, mark("泛雅典娜大道", () => V(X + 4.2, 0.4, 3.4), 'axis'),
      mark("议事厅", () => V(X - 3.75, 0.9, -0.5)), mark("阿塔罗斯柱廊", () => V(X + 3, 0.9, -3.5), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'agora'); ph = M.agoraPhase(u);
      for (const { b, m, y0, hh } of bs) { const f = smooth(b.p * 0.25 + 0.02, b.p * 0.25 + 0.12, smooth(0.03, 0.86, u) * 0.9999) * (1 - smooth(0.94, 1, u)); m.visible = f > 0.01; m.scale.y = Math.max(f, 1e-3); m.position.y = y0 + hh * f / 2; }
      walker.position.copy(along(W, M.frac(u * 2)));
    });
  }

  // ---------- 2.1 the Peplos Kore: a standing maiden, the forearm that held an offering, and her paint ----------
  // the Acropolis figure (1.18 m): a column-like body, the dress falling straight to the feet with an overfold to the
  // hips, three long locks of hair over each shoulder and a mass down the back, the right arm at her side, the left
  // forearm (lost, set in a socket) once held out an offering; traces of painted animal bands down the dress
  {
    const X = ST.kore, g0 = turntable(root, X, { r: 1.3 });
    const kg = asm('kore', g0, { title: work(28).title, sub: `${work(28).medium} · 高约 ${M.KORE.m} m` });
    const m = mannequin(kg, { s: 2.8, name: "科莱" }); pose(m, { armR: 0.08, foreR: 1.45 }); flesh(m, { name: "科莱", hair: true });
    const k = m.k;
    for (const l of m.legs) l.hip.visible = false;
    part(kg, lathe([[0.001, 0], [0.34, 0], [0.33, 0.3], [0.3, 1.0], [0.3, 1.38], [0.33, 1.6], [0.001, 1.62]], 0.72), { pal: 'paper', tone: 'mid', name: "衣裙笔直垂到脚面", pos: [0, 0, 0] });
    part(kg, lathe([[0.001, 1.38], [0.36, 1.38], [0.33, 1.7], [0.27, 2.08], [0.24, 2.18], [0.001, 2.2]], 0.68), { pal: 'paper', tone: 'mid', name: "长袍的外翻部分，垂到臀部", pos: [0, 0, 0] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) part(m.neck, cyl(0.022 * k, 0.32 * k, 8), { pal: 'paper', tone: 'mid', name: "披在肩上的一长绺头发", pos: [sx * (0.07 + 0.03 * i) * k, -0.08 * k, (0.06 - 0.02 * i) * k] }).userData.home = null;
    part(m.neck, box(0.22 * k, 0.4 * k, 0.06 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "垂在背后的头发", pos: [0, -0.08 * k, -0.1 * k] }).userData.home = null;
    paint(m.arms[1].el, 'red');
    const pg = asm('paint', g0, { title: "颜料", sub: "痕迹显示衣裙上有成排的动物和图案" });
    const band = own(part(pg, box(0.2, 1.3, 0.04, 0.01), { pal: 'blue', tone: 'mid', name: "彩绘的动物带(根据痕迹)", pos: [0, 0.75, 0.25] }));
    const band2 = own(part(pg, new THREE.TorusGeometry(0.34, 0.03, 6, 32).rotateX(Math.PI / 2).scale(1, 1, 0.68), { pal: 'blue', tone: 'mid', name: "外翻部分下摆的彩绘边饰", pos: [0, 1.4, 0] }));
    labels.push(mark("缺失的前臂", () => m.arms[1].el.getWorldPosition(T1).add(V(0.5, 0.2, 0.3))), mark("颜料,如痕迹所示", () => V(X - 1.3, 1.3, 0.5), 'axis'));
    ups.push(s => { const u = M.U(s, 'kore'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.paintU(u); alpha(band, a); alpha(band2, a); });
  }

  // ---------- 2.1 the Sarcophagus of the Spouses: a couple at a banquet, reclining together on one couch ----------
  // the Villa Giulia urn (1.14 × 1.9 m): a couch (kline) on turned legs with a mattress; the couple lean on their left
  // elbows on a wineskin cushion at the left end, upper bodies upright and turned to us, legs stretched along the couch
  // under one cover to the feet at the right; she in front, in a soft cap with long braids, her hands held out (once
  // pouring perfume); he behind her, bearded, his right arm round her shoulder
  {
    const X = ST.spouses, g0 = turntable(root, X, { r: 2.4 });
    const cg = asm('couch', g0, { title: "长榻", sub: `陶土,${M.SPOUSES.h} × ${M.SPOUSES.l} m:一张存放骨灰的宴席长榻(kline)` });
    part(cg, box(3.6, 0.55, 1.3, 0.05), { pal: 'paper', tone: 'mid', name: "做成长榻形状的箱体(里面存放火化后的遗骨)", pos: [0, 0.62, 0] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(cg, cyl(0.12, 0.36, 14, 0.16), { pal: 'paper', tone: 'mid', name: "卧榻的车制榻腿", pos: [sx * 1.6, 0.18, sz * 0.5] });
    part(cg, box(3.7, 0.2, 1.4, 0.09), { pal: 'base', tone: 'mid', name: "床垫", pos: [0, 0.99, 0] });
    part(cg, new THREE.SphereGeometry(0.4, 20, 12).scale(1.1, 0.55, 1.4), { pal: 'base', tone: 'mid', name: "肘下的软垫（形如酒囊）", pos: [-1.4, 1.25, 0] });
    part(cg, lathe([[0.001, -1.0], [0.22, -0.95], [0.32, -0.4], [0.3, 0.6], [0.2, 1.1], [0.001, 1.15]], 1, 20).rotateZ(-Math.PI / 2).scale(1, 0.55, 1.5), { pal: 'paper', tone: 'mid', name: "他们的双腿盖在同一条被子下，沿卧榻伸展", pos: [0.55, 1.22, 0] });
    // an upper body: a torso leaning a little back, a head, arms from bones
    const body = (g, z, pal, nm, beard) => {
      const t = new THREE.Group(); t.position.set(-0.75, 1.1, z); t.rotation.z = 0.12; g.add(t);
      part(t, lathe([[0.001, 0], [0.24, 0], [0.26, 0.4], [0.3, 0.75], [0.14, 0.88], [0.001, 0.9]], 0.6, 20), { pal, tone: 'mid', name: `${nm}：身体` });
      part(t, cyl(0.09, 0.18, 12), { pal, tone: 'mid', name: `${nm}:颈部`, pos: [0, 0.95, 0] });
      part(t, new THREE.SphereGeometry(0.2, 18, 12).scale(0.9, 1.1, 1), { pal, tone: 'mid', name: `${nm}：头（杏仁形的眼睛，古风式微笑）`, pos: [0, 1.2, 0.02] });
      part(t, box(0.06, 0.09, 0.07, 0.02), { pal, tone: 'mid', name: `${nm}:鼻子`, pos: [0, 1.18, 0.21] });
      if (beard) part(t, new THREE.ConeGeometry(0.1, 0.22, 10).rotateX(Math.PI), { pal, tone: 'mid', name: `${nm}：尖胡须`, pos: [0, 1.0, 0.13] });
      else { part(t, new THREE.SphereGeometry(0.22, 16, 10, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.4, 1), { pal, tone: 'mid', name: `${nm}：软帽（图图鲁斯）`, pos: [0, 1.24, -0.02] }); for (const sx of [-1, 1]) part(t, cyl(0.04, 0.5, 8), { pal, tone: 'mid', name: `${nm}：长辫`, pos: [sx * 0.17, 0.85, 0.1] }); }
      return t;
    };
    const wg = asm('wife', g0, { title: "妻子", sub: "在宴席上与丈夫并肩斜倚,地位平等" });
    const hg = asm('husband', g0, { title: "丈夫", sub: "在她身后,手臂搂着她的肩" });
    const wife = body(wg, 0.22, 'red', "妻子", false), hus = body(hg, -0.28, 'blue', "丈夫", true);
    hus.position.x = -0.95; hus.position.y = 1.2;
    const W = (t, x, y, z) => t.localToWorld(V(x, y, z)), lw = (g, t, pts, pal, nm) => { g0.updateMatrixWorld(true); const P = pts.map(p => g.worldToLocal(W(t, ...p))); bone(g, P[0], P[1], 0.07, 0.06, { pal, name: `${nm}：上臂` }); bone(g, P[1], P[2], 0.06, 0.045, { pal, name: `${nm}:前臂` }); part(g, new THREE.SphereGeometry(0.06, 10, 8), { pal, tone: 'mid', name: `${nm}：手`, pos: P[2].toArray() }); };
    lw(wg, wife, [[-0.27, 0.78, 0], [-0.4, 0.4, 0.15], [-0.6, 0.25, 0.1]], 'red', "妻子（左臂，搭在软垫上）");
    lw(wg, wife, [[0.27, 0.78, 0], [0.4, 0.45, 0.3], [0.2, 0.6, 0.5]], 'red', "妻子（右手，向前伸出）");
    lw(hg, hus, [[0.27, 0.78, 0], [0.55, 0.85, 0.3], [0.55, 0.8, 0.55]], 'blue', "丈夫（右臂，环住她的肩）");
    lw(hg, hus, [[-0.27, 0.78, 0], [-0.3, 0.45, 0.35], [-0.05, 0.55, 0.6]], 'blue', "丈夫（左手，向前伸出）");
    labels.push(mark('wife', () => wife.localToWorld(V(0.3, 1.6, 0.3))), mark('husband', () => hus.localToWorld(V(-0.3, 1.65, -0.2))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'spouses')); });
  }

  // ---------- 2.1 the Tomb of the Triclinium: a painted room, banqueters on the back wall, dancers on the sides ----------
  // the Tarquinia chamber: on the back wall three couches with reclining couples, a servant between them, a cat and a
  // bird under the couches; on the side walls dancers and musicians (lyre, double pipes) between slim trees with birds;
  // the gabled ceiling with its ridge beam painted like a timber roof
  {
    const X = ST.triclinium, W = 5, D = 4, H = 2.6;
    ground(root, { at: [X, 0, 0], w: W + 1, d: D + 1.2, name: "墓室的地面" });
    const rg = asm('room', root, { title: "墓室", sub: `凿在塔尔奎尼亚的凝灰岩中;${M.TRICLINIUM.found} 年发现` });
    part(rg, box(W, H, 0.2, 0.02), { pal: 'base', tone: 'lo', name: "后墙(有彩绘)", pos: [X, H / 2, -D / 2] });
    for (const sx of [-1, 1]) part(rg, box(0.2, H, D, 0.02), { pal: 'base', tone: 'lo', name: "侧墙(有彩绘)", pos: [X + sx * W / 2, H / 2, 0] });
    const roof = own(gable(rg, { at: [X, H, 0], w: W + 0.2, d: D, h: 0.8, pal: 'paper', name: "山墙形天花板,凿成房屋屋顶的样子" })); alpha(roof, 0.25);
    part(rg, box(0.3, 0.12, D, 0.02), { pal: 'base', tone: 'lo', name: "脊梁木（columen），彩绘", pos: [X, H + 0.72, 0] });
    // the painted back wall, as a surface: a frieze band above, the banquet below it
    const back = new THREE.Group(); back.position.set(X, 0, -D / 2 + 0.1); root.add(back); const bp = { group: back, w: 1, h: 1 };
    sil(rg, bp, [seg([-W / 2 + 0.1, 2.15], [W / 2 - 0.1, 2.15], 0.08), seg([-W / 2 + 0.1, 0.35], [W / 2 - 0.1, 0.35], 0.04)], { pal: 'dark', name: "框住饰带的彩绘条带", d: 0.02 });
    const bg = asm('banquet', root, { title: "宴席", sub: `${M.TRICLINIUM.couches} 张长榻上的成对男女:三榻餐室,一间餐厅` });
    // a reclining banqueter: legs along the couch, torso up on the left elbow, head turned
    const recl = (x, y, f) => [seg([x, y + 0.1], [x + f * 0.5, y + 0.08], 0.14, 0.08), S2([[x - f * 0.05, y + 0.08], [x + f * 0.1, y + 0.08], [x + f * 0.08, y + 0.48], [x - f * 0.12, y + 0.48]]), circ(x - f * 0.02, y + 0.58, 0.07, 0.08), seg([x - f * 0.08, y + 0.44], [x + f * 0.2, y + 0.55], 0.05, 0.035)];
    const couch = [];
    for (let i = 0; i < M.TRICLINIUM.couches; i++) {
      const x = -1.6 + 1.6 * i;
      couch.push(S2([[x - 0.65, 0.78], [x + 0.65, 0.78], [x + 0.65, 0.88], [x - 0.65, 0.88]]), seg([x - 0.6, 0.78], [x - 0.6, 0.38], 0.05), seg([x + 0.6, 0.78], [x + 0.6, 0.38], 0.05), S2([[x - 0.5, 0.42], [x + 0.5, 0.42], [x + 0.5, 0.5], [x - 0.5, 0.5]]));
      sil(bg, bp, [...recl(x - 0.35, 0.86, 1), ...recl(x + 0.15, 0.86, 1)], { pal: 'red', tone: 'hi', name: "一对斜倚着的宴饮夫妇", d: 0.06 });
    }
    sil(rg, bp, [...couch, ...person(-0.8, 0.4, 1.2, { dir: 1, arms: [[1.2, 0.2], [0.2, 0]] }), ...person(0.8, 0.4, 1.2, { dir: -1, arms: [[1.2, 0.2], [0.2, 0]] })], { pal: 'paper', name: "卧榻（klinai）、桌子，以及端着酒的仆人", d: 0.04 });
    const dg = asm('dancers', root, { title: "舞者与乐师", sub: "在侧墙上,树木和飞鸟之间" });
    const dancers = [];
    for (const sx of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(X + sx * (W / 2 - 0.1), 0, 0); w.rotation.y = -sx * Math.PI / 2; root.add(w); const wp = { group: w, w: 1, h: 1 };
      sil(rg, wp, [-1.5, -0.5, 0.5, 1.5].flatMap(z => [seg([z, 0.35], [z + 0.05, 1.9], 0.05, 0.02), circ(z + 0.05, 1.75, 0.18, 0.28), circ(z + 0.25, 2.0, 0.05)]), { pal: 'dark', name: "细长的树，树上有鸟", d: 0.02 });
      for (let i = 0; i < 4; i++) {
        const z = -1.0 + 0.95 * i, music = i % 2, m = sil(dg, wp, [...person(z, 0.38, 1.45, { dir: sx, stride: 0.9, dress: 'robe', arms: music ? [[1.2, 0.6], [1.1, 0.4]] : [[2.5, 0.5], [-2.0, -0.6]] }),
          ...(music ? (sx > 0 ? [circ(z + sx * 0.32, 1.25, 0.12, 0.16)] : [seg([z + sx * 0.12, 1.4], [z + sx * 0.45, 1.15], 0.025), seg([z + sx * 0.12, 1.38], [z + sx * 0.45, 1.3], 0.025)]) : [])],
          { pal: 'blue', name: music ? (sx > 0 ? "弹奏里拉琴的乐师" : "吹奏双管的乐师") : "一位舞者", d: 0.05 });
        m.userData.home = null; dancers.push({ m, y: m.position.y, i });
      }
    }
    labels.push(mark('banquet', () => V(X, 2.0, -D / 2 + 0.3)), mark('dancers', () => V(X - W / 2 + 0.3, 2.0, 0.8), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'triclinium');
      for (const { m, y, i } of dancers) { m.position.y = y + 0.05 * Math.sin(TAU * (2 * u + i / 4)); m.rotation.z = 0.06 * Math.sin(TAU * (u + i / 4)); }
    });
  }

  // ---------- 2.1 the Niobides Krater: figures standing on ground lines at different heights round a calyx krater ----------
  // the Louvre calyx krater (54 cm high, about 56 cm across the rim): a low foot and stem, a rounded lower bowl (the cul)
  // carrying the two handles, then a tall straight wall flaring to the rim; red-figure, the figures left in the clay's
  // colour on the black gloss, standing on wavy ground lines up and down a hillside
  {
    const X = ST.krater, g0 = turntable(root, X, { r: 1.7 }), Hk = 3;
    const prof = [[0.62, 0], [0.62, 0.07], [0.4, 0.12], [0.26, 0.24], [0.26, 0.36], [0.55, 0.44], [0.82, 0.6], [0.9, 0.78], [0.93, 0.86], [1.52, 2.88], [1.6, 2.95], [1.58, 3.0]].map(([r, y]) => new THREE.Vector2(r, y * Hk / 3));
    const kg = asm('krater', g0, { title: work(33).title, sub: `${work(33).medium} · 高 ${M.KRATER.cm} cm` });
    const body = part(kg, new THREE.LatheGeometry(prof, 48), { pal: 'dark', tone: 'mid', name: "黑色釉:背景被涂黑,人物保留黏土本色" });
    body.material = shadeMat('dark').clone(); body.material.side = THREE.DoubleSide;
    part(kg, new THREE.TorusGeometry(0.88, 0.035, 6, 48).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "碗与壁相接处的棕榈叶饰带", pos: [0, 0.84, 0] });
    for (const sx of [-1, 1]) part(kg, new THREE.TorusGeometry(0.26, 0.05, 8, 20, Math.PI), { pal: 'dark', tone: 'mid', name: "安在下半个碗上的把手", pos: [sx * 0.88, 0.62, 0], rot: [0, Math.PI / 2, 0] });
    const rAt = v => { for (let i = 1; i < prof.length; i++) if (v <= prof[i].y) { const a = prof[i - 1], b = prof[i]; return a.x + (b.x - a.x) * (v - a.y) / (b.y - a.y); } return prof[prof.length - 1].x; };
    const slope = Math.atan((1.52 - 0.93) / (2.88 - 0.86));
    const gg = asm('grounds', g0, { title: "高低不同的地平线", sub: "人物沿山坡上下分布:是空间,而不是单排" });
    const fg = asm('kfigures', g0, { title: "图", sub: "阿波罗和阿尔忒弥斯射杀尼俄柏的孩子们" });
    const figGeo = (o, hh) => { const g = new THREE.ExtrudeGeometry(person(0, 0, hh, o), { depth: 0.03, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.015); return g; };
    const poses = [{ dir: 1, arms: [[1.6, 0], [1.4, 0.3]], dress: 'robe' }, { dir: -1, kneel: true, dress: 'nude', arms: [[2.3, 0.5], [0.3, 0]] }, { dir: 1, arms: [[0.4, 0.2], [-0.4, 0]], dress: 'nude' }, { dir: -1, stride: 0.9, arms: [[1.5, 0.2], [-0.8, 0]], dress: 'robe' }];
    for (let j = 0; j < M.KRATER.grounds; j++) {
      const v = 1.3 + 0.36 * j - (j % 2) * 0.18, r = rAt(v) + 0.02, a0 = j * 1.55;
      part(gg, new THREE.TorusGeometry(r, 0.03, 6, 30, 1.0).rotateX(Math.PI / 2).rotateY(a0 + 1.0), { pal: 'red', tone: 'hi', name: "一条地平线", pos: [0, v, 0] });
      for (let i = 0; i < 3; i++) {
        const a = a0 + 0.12 + 0.36 * i, hh = 0.75, rr = rAt(v + hh / 2) + 0.03;
        const m = part(fg, figGeo(poses[(i + j) % 4], hh), { pal: 'paper', tone: 'mid', name: "一个人物,留出红色的黏土本色", pos: [rr * Math.cos(a), v, -rr * Math.sin(a)] });
        m.rotation.set(0, a + Math.PI / 2, 0); m.rotateX(slope);
      }
    }
    labels.push(mark("地平线", () => V(X + 2.0, Hk * 0.8, 0)), mark("黑色背景", () => V(X - 2.0, Hk * 0.3, 0), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'krater'); });
  }

  // ---------- 2.1 the Grave stele of Hegeso: a seated woman, her maid, the necklace once painted between her fingers ----------
  // the Athens stele's layout (about 1.58 × 0.97 m): a naiskos of two pilasters (antae) and a pediment; the maid standing
  // on the left holding the open jewel box; Hegeso on the right on a klismos chair, feet on a footstool, a veil over her
  // head, lifting the (painted) necklace and looking at it; both heads at one height (isocephaly)
  {
    const X = ST.hegeso;
    const pan = panel(root, { at: [X, 0, 0], w: 2.2, h: 2.75, frame: 0, pal: 'base', name: "大理石板" });
    const L = (u, v) => uv(pan, u, v);
    const fr = asm('frame', root, { title: "小神殿", sub: "一座小神殿的正面,框住整个场景" });
    for (const sx of [-1, 1]) { part(fr, box(0.26, 2.75, 0.42, 0.02), { pal: 'paper', tone: 'mid', name: "壁柱（anta）", pos: [X + sx * 1.23, 1.375, 0.14] }); part(fr, box(0.34, 0.12, 0.48, 0.02), { pal: 'paper', tone: 'mid', name: "壁柱的柱头", pos: [X + sx * 1.23, 2.69, 0.15] }); }
    part(fr, box(2.84, 0.24, 0.46, 0.02), { pal: 'paper', tone: 'mid', name: "楣梁", pos: [X, 2.87, 0.14] });
    gable(fr, { at: [X, 2.99, 0.14], w: 2.94, d: 0.46, h: 0.5, pal: 'paper', name: "山花（她的名字刻在下方的楣梁上）" });
    for (const sx of [-1, 0, 1]) part(fr, box(0.2, 0.2, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "顶饰基座", pos: [X + sx * 1.37, sx ? 3.09 : 3.58, 0.14] });
    part(fr, box(2.84, 0.1, 0.46, 0.02), { pal: 'paper', tone: 'lo', name: "基准线（小神殿的底部）", pos: [X, 0.05, 0.14] });
    const hg = asm('hegeso', root, { title: "赫格索", sub: "坐着,看着她从盒中取出的首饰" });
    const heg = person(...L(0.66, 0.04), 2.45, { dir: -1, sit: true, dress: 'robe', arms: [[1.0, 1.5], [0.7, 1.3]] });
    // the klismos: curving legs splayed fore and aft, a curved back rail; the footstool; the veil falling behind her head
    const [hx, hy] = heg.head;
    sil(hg, pan, [...heg, S2([[hx + 0.02, hy + 0.2], [hx + 0.28, hy - 0.05], [hx + 0.3, hy - 0.9], [hx + 0.14, hy - 0.95], [hx + 0.12, hy - 0.1]]),
      seg(L(0.62, 0.3), L(0.86, 0.3), 0.07), seg(L(0.64, 0.29), L(0.58, 0.05), 0.05, 0.035), seg(L(0.84, 0.29), L(0.92, 0.05), 0.05, 0.035), seg(L(0.85, 0.3), L(0.9, 0.52), 0.05),
      S2([L(0.36, 0.05), L(0.5, 0.05), L(0.5, 0.09), L(0.36, 0.09)])], { pal: 'red', tone: 'hi', name: "赫格索，坐在克里斯莫斯椅上，双脚搁在脚凳上", d: 0.14 });
    const mg = asm('maid', root, { title: "女仆", sub: "站立着,捧着打开的首饰盒" });
    const maid = person(...L(0.17, 0.04), 2.3, { dir: 1, stride: 0.15, dress: 'robe', arms: [[0.7, 0.9], [0.55, 1.0]] });
    sil(mg, pan, [...maid, S2([[maid.hands[0][0] - 0.06, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] + 0.12], [maid.hands[0][0] - 0.06, maid.hands[0][1] + 0.12]])], { pal: 'blue', name: "女仆，捧着打开的盒子", d: 0.12 });
    const ng = asm('necklace', root, { title: "项链", sub: "是画上去的,不是雕出来的:颜料已经消失" });
    const at = W3(pan, heg.hands[0], 0.3);
    const nk = own(part(ng, new THREE.TorusGeometry(0.08, 0.018, 8, 24), { pal: 'red', tone: 'hi', name: "项链(原先有彩绘)", pos: at.toArray() })); nk.userData.home = null;
    const gaze = rod(ng, { r: 0.014, pal: 'red', name: "她的目光,落在首饰上" }); gaze.userData.home = null; setRod(gaze, W3(pan, [hx - 0.06, hy], 0.3), at);
    labels.push(mark("赫格索", () => pan.P(0.8, 0.86, 0.3)), mark('maid', () => pan.P(0.1, 0.92, 0.3)), mark("项链(原先有彩绘)", () => pan.P(0.42, 0.8, 0.4), 'axis'));
    ups.push(s => { const a = M.necklace(M.U(s, 'hegeso')); alpha(nk, a); gaze.visible = a > 0.3; });
  }

  // ---------- 2.1 the Great Altar of Pergamon: a frieze round the base, its giants climbing out onto the stairs ----------
  {
    const X = ST.pergamon, Wd = 7, Dp = 6, H = 1.1;
    ground(root, { at: [X, 0, 0], w: 10, d: 9, name: "地面" });
    const ag = asm('altar', root, { title: "祭坛", sub: "一个平台,顶部环绕着爱奥尼亚式列柱廊,台阶凿在正面" });
    part(ag, box(Wd, H, Dp - 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "平台", pos: [X, H / 2, -1.1] });
    for (const sx of [-1, 1]) part(ag, box(1.6, H, 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "平台的一翼", pos: [X + sx * (Wd / 2 - 0.8), H / 2, Dp / 2 - 1.1] });
    for (let i = 0; i < 8; i++) part(ag, box(Wd - 3.2, H * (i + 1) / 8, 0.28, 0.01), { pal: 'base', tone: 'lo', name: "大台阶", pos: [X, H * (i + 1) / 16, Dp / 2 - 0.14 - 0.28 * (7 - i)] });
    colonnade(ag, 12, { x0: X - Wd / 2 + 0.2, x1: X + Wd / 2 - 0.2, z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "爱奥尼亚式柱" });
    for (const sx of [-1, 1]) colonnade(ag, 6, { x0: X + sx * (Wd / 2 - 0.2), x1: X + sx * (Wd / 2 - 0.2), z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "爱奥尼亚式柱" }).forEach((c, i) => { c.position.z = -Dp / 2 + 0.25 + i * (Dp - 0.5) / 5; });
    const fg = asm('frieze', root, { title: "巨人之战饰带", sub: `诸神对抗巨人,长约 ${M.PERG.frieze} m,高 ${M.PERG.fh} m` });
    part(fg, box(Wd + 0.04, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "饰带:诸神与巨人作战", pos: [X, H * 0.5, -Dp / 2 - 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.05, H * 0.7, Dp, 0.01), { pal: 'red', tone: 'hi', name: "饰带:诸神与巨人作战", pos: [X + sx * (Wd / 2 + 0.02), H * 0.5, 0] }); part(fg, box(1.6, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "饰带:诸神与巨人作战", pos: [X + sx * (Wd / 2 - 0.8), H * 0.5, Dp / 2 + 0.02] }); }
    const gg = asm('giants', root, { title: "冲出画框", sub: "巨人从饰带中爬到访客攀登的台阶上" });
    const giants = [0, 1, 2].map(i => { const p = pawn(gg, { pal: 'blue', name: "一个巨人,正爬上台阶", s: 1.5 }); p.traverse(o => o.userData && (o.userData.home = null)); return { p, i }; });
    labels.push(mark('frieze', () => V(X + Wd / 2 + 0.3, H + 0.2, 1.6)), mark('stairs', () => V(X, 0.3, Dp / 2 + 0.7), 'axis'), mark('giants', () => giants[2].p.position.clone().add(V(0.4, 0.6, 0))));
    ups.push(s => {
      const u = M.U(s, 'pergamon');
      for (const { p, i } of giants) { const sx = i === 1 ? -1 : 1, t = 0.5 + 0.5 * M.climb(u + i / 3), x = X + sx * (Wd / 2 - 1.75), z = Dp / 2 - 0.2 - 1.8 * t; p.position.set(x + (i === 2 ? -0.5 : 0), H * (Dp / 2 - z) / (8 * 0.28) * 0.95 - 0.05, z); p.rotation.y = Math.PI / 2; }
    });
  }

  // ---------- 2.1 the Alexander Mosaic: set tessera by tessera, then the charge and the turned head ----------
  // the Naples mosaic's layout: Alexander bareheaded on Bucephalus at the left, his spear through a Persian; a bare tree
  // at the top left of centre; Persian spears raking up to the right; a horse seen from behind in the middle foreground,
  // fallen Persians below; Darius high in his chariot right of centre, turning back with his arm out, as his driver whips
  // the horses away to the right
  {
    const X = ST.mosaic, w = M.MOSAIC.w, h = M.MOSAIC.h;
    const pan = panel(root, { at: [X, 0.3, 0], w, h, frame: 0.12, pal: 'board', name: "地面马赛克镶嵌画(竖起展示)" });
    const L = (u, v) => uv(pan, u, v);
    const tg = asm('tiles', root, { title: "镶嵌片", sub: `${M.MOSAIC.tesserae} 块小石片,嵌在灰浆中` });
    const C = M.MOSAIC.cols, R = M.MOSAIC.rows, inst = new THREE.InstancedMesh(box(w / C * 0.86, h / R * 0.86, 0.05, 0.005), shadeMat('base'), C * R);
    inst.userData = { tone: 0.2, baseTone: 0.2, part: "镶嵌片(切割的石片,逐块嵌入)", home: null, ex: V() }; tg.add(inst);
    const mat4 = new THREE.Matrix4(), cells = [];
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) cells.push(pan.P((i + 0.5) / C, (j + 0.5) / R, 0.02));
    const o = { lift: 0.1, d: 0.06 };
    const sp = asm('spears', root, { title: "长矛", sub: "波斯的长矛直指天空:撤退的时刻" });
    const scene = [
      sil(sp, pan, [seg(L(0.33, 0.55), L(0.31, 0.98), 0.07, 0.04), seg(L(0.32, 0.8), L(0.25, 0.95), 0.03), seg(L(0.32, 0.86), L(0.4, 0.97), 0.03)], { ...o, pal: 'dark', name: "一棵光秃秃的树" }),
      sil(sp, pan, [0.44, 0.5, 0.55, 0.6, 0.64, 0.69].map((u0, i) => seg(L(u0, 0.5), L(u0 + 0.16 - 0.02 * i, 0.99), 0.022)), { ...o, pal: 'ink', name: "长矛（萨里沙），在波斯人转身时举起" }),
      sil(sp, pan, [circ(...L(0.5, 0.26), 0.36, 0.42), seg(L(0.5, 0.3), L(0.5, 0.55), 0.3, 0.2), circ(...L(0.5, 0.58), 0.12, 0.16), seg(L(0.46, 0.16), L(0.45, 0.04), 0.08), seg(L(0.54, 0.16), L(0.55, 0.04), 0.08)], { ...o, pal: 'dark', name: "一匹从后面看的马,透视缩短" }),
      sil(sp, pan, [S2([L(0.36, 0.04), L(0.6, 0.04), L(0.58, 0.12), L(0.4, 0.14)]), circ(...L(0.38, 0.14), 0.1), circ(...L(0.62, 0.12), 0.1), seg(L(0.62, 0.1), L(0.68, 0.04), 0.08)], { ...o, pal: 'paper', name: "倒下的波斯人；其中一人在盾牌里看到自己的脸" }),
      sil(sp, pan, [...horse(...L(0.82, 0.08), 1.05, { dir: 1, stride: 0.9 }), ...horse(...L(0.88, 0.1), 1.0, { dir: 1, stride: 0.6 }), ...person(...L(0.7, 0.42), 0.9, { dir: 1, dress: 'robe', arms: [[2.2, 0.4], [0.8, 0.3]] })], { ...o, pal: 'paper', name: "战车的马匹，以及抽打着驱赶它们的车夫" }),
    ];
    const ag = asm('alexander', root, { title: "亚历山大", sub: "从左侧冲来,没戴头盔" });
    const alex = [sil(ag, pan, [...horse(...L(0.16, 0.1), 1.2, { dir: 1, rear: 0.25, stride: 0.7 }), ...person(...L(0.16, 0.5), 0.95, { dir: 1, sit: true, arms: [[1.6, 0.0], [0.6, 0.6]] })], { ...o, pal: 'red', tone: 'hi', name: "亚历山大,骑在布塞法拉斯上", d: 0.08 }),
      sil(ag, pan, [seg(L(0.22, 0.6), L(0.38, 0.47), 0.03), circ(...L(0.38, 0.45), 0.09, 0.14)], { ...o, pal: 'red', tone: 'hi', name: "亚历山大的长矛，刺穿一名波斯人" })];
    const charge = guide(ag, pan, [0.05, 0.42], [0.42, 0.56], { pal: 'red', r: 0.04, name: "亚历山大的冲锋" });
    const dg = asm('darius', root, { title: "大流士三世", sub: "在战车上,车夫逃走时他回过头来" });
    const dar = [sil(dg, pan, [...person(...L(0.62, 0.44), 1.0, { dir: -1, dress: 'robe', arms: [[1.6, 0.1], [0.2, 0.2]], crown: 'cap' }), S2([L(0.56, 0.42), L(0.74, 0.42), L(0.74, 0.58), L(0.56, 0.58)]), circ(...L(0.66, 0.42), 0.32)], { ...o, pal: 'blue', name: "大流士三世在他的战车上", d: 0.08 })];
    const gaze = guide(dg, pan, [0.61, 0.79], [0.3, 0.68], { pal: 'blue', r: 0.03, name: "大流士回望的目光,伸出的手臂" });
    labels.push(mark("亚历山大", () => pan.P(0.16, 0.86, 0.2)), mark("大流士", () => pan.P(0.66, 0.92, 0.2)), mark("透视缩短的马", () => pan.P(0.5, -0.08, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'mosaic'), f = M.tileU(u) * (1 - smooth(0.95, 1, u)), n = Math.floor(f * cells.length);
      cells.forEach((p, i) => { mat4.makeTranslation(p.x, p.y, p.z); if (i >= n) mat4.scale(V(1e-3, 1e-3, 1e-3)); inst.setMatrixAt(i, mat4); });
      inst.instanceMatrix.needsUpdate = true;
      const g = smooth(0.42, 0.5, u) * (1 - smooth(0.95, 1, u));
      for (const m of [...scene, ...alex, ...dar, charge, gaze]) m.visible = g > 0.5;
    });
  }

  // ---------- 2.1 the Seated boxer: slumped, gloved, his head turning up ----------
  {
    const X = ST.boxer, g0 = turntable(root, X, { r: 1.6 });
    const bg = asm('boxer', g0, { title: work(41).title, sub: `${work(41).medium} · 高 ${M.BOXER.m} m` });
    part(bg, box(1.2, 0.9, 1.0, 0.1), { pal: 'base', tone: 'lo', name: "岩石座", pos: [0, 0.45, -0.3] });
    const m = mannequin(bg, { at: [0, -0.15, 0], s: 2.6, name: "拳击手" }); flesh(m, { name: "拳击手", hair: true });
    pose(m, { sit: 1, armL: 0.7, armR: 0.7, foreL: 0.2, foreR: 0.2, lean: 0 });
    m.chest.rotation.x = 0.35;
    paint(m.neck, 'red');
    const gg = asm('gloves', g0, { title: "拳套(caestus)", sub: "缠在手上的皮带" });
    const gloves = m.arms.map(a => { const gl = part(a.el, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'blue', tone: 'hi', name: "拳击手套(皮带)", pos: [0, -0.4, 0] }); gl.userData.home = null; return gl; });
    labels.push(mark("头向上转", () => m.neck.getWorldPosition(T1).add(V(0.2, 0.6, 0.3))), mark('gloves', () => gloves[1].getWorldPosition(T2).add(V(0.5, -0.2, 0.3))));
    ups.push(s => { const u = M.U(s, 'boxer'), b = M.boxerHead(u); m.neck.rotation.set(-0.7 * b, 0.9 * b, 0); g0.rotation.y = 0.3 * Math.sin(TAU * u); });
  }

  // ---------- 2.1 the Pantheon: the rotunda cut open, the sphere that fits it, the sun through the oculus ----------
  // the building's parts (MacDonald): a portico of 16 granite columns (8 across the front, then two rows of 4 behind making
  // three aisles) under an entablature and pediment; a tall intermediate block joining it to the rotunda; the rotunda's
  // drum walls about 6 m thick, stepped rings on the outside of the dome; inside, 5 rings of 28 coffers and the oculus
  {
    const X = ST.pantheon, R = M.PAN.d / 20, oc = Math.asin(M.PAN.oculus / M.PAN.d), Tw = 0.3;
    ground(root, { at: [X - 1.5, 0, 0], w: 11, d: 8, name: "地面" });
    const rg = asm('rotunda', root, { title: "圆形大厅", sub: `混凝土,直径 ${M.PAN.d} m,高 ${M.PAN.d} m(剖开)` });
    const dbl = (g, nm, pal = 'paper') => { const m = part(rg, g, { pal, tone: 'mid', name: nm }); m.material = shadeMat(pal).clone(); m.material.side = THREE.DoubleSide; return m; };
    // the back half: drum (inner and outer faces, the cut wall between), dome, exterior step-rings
    dbl(new THREE.CylinderGeometry(R, R, R, 48, 1, true, Math.PI / 2, Math.PI), "鼓座（内侧）").position.set(X, R / 2, 0);
    dbl(new THREE.CylinderGeometry(R + Tw, R + Tw, R * 1.05, 48, 1, true, Math.PI / 2, Math.PI), "鼓座的墙（约 6 米厚，外侧）").position.set(X, R * 0.525, 0);
    for (const sx of [-1, 1]) part(rg, box(Tw, R * 1.05, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "鼓座墙的剖面", pos: [X + sx * (R + Tw / 2), R * 0.525, 0] });
    dbl(new THREE.SphereGeometry(R, 48, 24, Math.PI, Math.PI, oc, Math.PI / 2 - oc), "穹顶,有藻井,顶部开着圆孔").position.set(X, R, 0);
    for (let i = 0; i < 3; i++) dbl(new THREE.CylinderGeometry(R + Tw - 0.12 * (i + 1), R + Tw - 0.12 * i, 0.16, 48, 1, false, Math.PI / 2, Math.PI), "穹顶外侧的阶梯环（把重量压在拱腰处）").position.set(X, R * 1.05 + 0.08 + 0.16 * i, 0);
    part(rg, new THREE.TorusGeometry(R + Tw + 0.02, 0.05, 6, 48, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI), { pal: 'paper', tone: 'mid', name: "鼓座的檐口", pos: [X, R * 0.55, 0] });
    // the coffers: 5 rings of 28 round the whole dome (half shown), each a sunken box, shrinking toward the top
    const cof = []; for (let r = 0; r < M.PAN.rings; r++) for (let j = 0; j < M.PAN.coffers / 2; j++) cof.push([r, j]);
    const ci = new THREE.InstancedMesh(box(1, 1, 0.08, 0.01), shadeMat('base'), cof.length);
    ci.userData = { tone: 0.4, baseTone: 0.4, part: `藻井：${M.PAN.rings} 圈，每圈 ${M.PAN.coffers} 个`, home: null, ex: V() }; rg.add(ci);
    const C0 = V(X, R, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), Sc = V();
    cof.forEach(([r, j], n) => {
      const el = 0.1 + r * 0.17, az = Math.PI + Math.PI * (j + 0.5) / (M.PAN.coffers / 2), rr = R * 0.97;
      const p = V(X + rr * Math.cos(el) * Math.cos(az), R + rr * Math.sin(el), rr * Math.cos(el) * Math.sin(az));
      q.setFromRotationMatrix(m4.lookAt(C0, p, UP)); const w = 2 * Math.PI * R * Math.cos(el) / M.PAN.coffers * 0.7;
      m4.compose(p, q, Sc.set(w, R * 0.12, 1)); ci.setMatrixAt(n, m4);
    });
    part(rg, box(2 * R + 2 * Tw + 0.2, 0.12, 0.3, 0.02), { pal: 'base', tone: 'lo', name: "剖面线(切口)", pos: [X, 0.06, 0] });
    const pg = asm('portico', root, { title: "门廊", sub: `${M.PAN.cols} 根花岗岩柱子,正面 ${M.PAN.front} 根,位于山花之下` });
    const px = X - R - 2.6, ch = 1.5;
    part(pg, box(2.6, 0.18, 3.8, 0.02), { pal: 'paper', tone: 'mid', name: "门廊的台阶与基座", pos: [px + 0.5, 0.09, 0] });
    for (let i = 0; i < M.PAN.front; i++) column(pg, { at: [px - 0.6, 0.18, -1.6 + 3.2 * i / (M.PAN.front - 1)], h: ch, r: 0.09, order: 'corinthian', name: "花岗岩柱(科林斯式)" });
    for (const zz of [-1.6, -0.69, 0.69, 1.6]) for (const xx of [0.25, 1.0]) column(pg, { at: [px + xx, 0.18, zz], h: ch, r: 0.09, order: 'corinthian', name: "花岗岩柱(科林斯式)" });
    part(pg, box(2.2, 0.28, 3.7, 0.02), { pal: 'paper', tone: 'mid', name: "檐部（刻有阿格里帕之名的铭文）", pos: [px + 0.3, 0.18 + ch + 0.14, 0] });
    gable(pg, { at: [px + 0.3, 0.18 + ch + 0.28, 0], w: 3.7, d: 2.2, h: 0.55, pal: 'paper', name: "山形墙" }).rotation.y = Math.PI / 2;
    part(pg, box(0.9, 2.6, 4.0, 0.02), { pal: 'paper', tone: 'mid', name: "连接门廊与圆形大厅的中间体块", pos: [X - R - 0.9, 1.3, 0] });
    const sg = asm('sphere', root, { title: "恰好放进去的球体", sub: "直径与圆形大厅的高度相等:它接触地面和穹顶" });
    part(sg, new THREE.SphereGeometry(R * 0.995, 40, 24), { pal: 'red', tone: 'hi', name: "一个假想的球体,直径 43.3 m", pos: [X, R, 0], mat: shadeMat('red', { opacity: 0.22 }) });
    const lg = asm('sun', root, { title: "穿过圆孔的阳光", sub: `圆孔,直径约 ${M.PAN.oculus} m:一个圆形光斑,在一天中移动` });
    const beam = rod(lg, { r: M.PAN.oculus / 40, pal: 'blue', name: "穿过圆孔的阳光" }); beam.material = shadeMat('blue', { opacity: 0.35 }); beam.userData.home = null;
    const spot = part(lg, cyl(M.PAN.oculus / 40 * 1.4, 0.04, 24), { pal: 'blue', tone: 'hi', name: "光斑" }); spot.userData.home = null;
    const top = V(X, 2 * R, 0), dir = V(), qq = new THREE.Quaternion();
    labels.push(mark('oculus', () => V(X, 2 * R + 0.5, 0)), mark('sphere', () => V(X + R * 0.6, R * 0.5, R * 0.9)), mark('portico', () => V(px, 2.9, 1.8), 'axis'), mark('coffers', () => V(X + R * 0.75, R * 1.75, -0.4), 'axis'));
    ups.push(s => {
      const t = M.sunTilt(M.U(s, 'pantheon'));
      dir.set(Math.sin(t) * 0.8, -Math.cos(t), -Math.sin(Math.abs(t)) * 0.45).normalize();
      const L = -2 * R * dir.y, end = top.clone().addScaledVector(dir, L * 0.98);
      setRod(beam, top, end); spot.position.copy(end); qq.setFromUnitVectors(V(0, 1, 0), dir.clone().negate()); spot.quaternion.copy(qq);
    });
  }

  // ---------- 2.1 the Ludovisi Battle Sarcophagus: a front so crowded there is no ground, the general above ----------
  // the Altemps chest (1.53 m high, about 2.7 m long): figures in high relief, layered three and four deep, with no ground
  // and no sky; Roman soldiers and horsemen above, bearded Goths falling and trampled below, the bareheaded general on
  // horseback at the centre top, his right arm flung out
  {
    const X = ST.ludovisi, W = 4.4, H = 2.5, D = 1.7, y0 = 0.2;
    part(root, box(W + 0.6, 0.2, D + 0.6, 0.02), { pal: 'base', tone: 'lo', name: "基座", pos: [X, 0.1, 0] });
    const cg = asm('chest', root, { title: "石棺", sub: `大理石,高 ${M.LUDO.m} m;${M.LUDO.found} 发现` });
    part(cg, box(W, H, D, 0.03), { pal: 'paper', tone: 'mid', name: "大理石棺体", pos: [X, y0 + H / 2, 0] });
    part(cg, box(W + 0.12, 0.14, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "底部的线脚", pos: [X, y0 + 0.07, 0] });
    part(cg, box(W + 0.12, 0.12, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "边缘的线脚", pos: [X, y0 + H - 0.06, 0] });
    const face = new THREE.Group(); face.position.set(X, y0, D / 2 - 0.03); root.add(face); const pan = { group: face, w: 1, h: 1 };
    const rgp = asm('romans', root, { title: "罗马士兵", sub: "在上方:披甲,掌控局面" }), bgp = asm('barbarians', root, { title: "蛮族(哥特人)", sub: "在下方:有胡须,倒下,被践踏" });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    // three layers: back (shallow), middle, front (deep, highest relief); each figure a separate piece so the crowd builds up
    const figs = [];
    for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 12; i++) {
      const low = rand() < 0.5 - 0.12 * (2 - layer), x = -W / 2 + 0.3 + (i + 0.5 * rand()) * (W - 0.6) / 12, y = low ? 0.12 + rand() * 0.55 : 1.05 + rand() * 0.8, h = 0.75 + 0.35 * rand();
      if (Math.abs(x) < 0.5 && y > 1.2) continue;
      const shapes = low ? person(x, y - 0.1, h, { dir: rand() < 0.5 ? 1 : -1, kneel: rand() < 0.5, dress: 'nude', arms: [[2.4 * rand() - 0.6, 1.2 * rand()], [1.5 * rand(), 0.6]] })
        : rand() < 0.3 ? [...horse(x, y - 0.3, h * 0.7, { dir: rand() < 0.5 ? 1 : -1, rear: 0.5 * rand() }), ...person(x, y + 0.05, h * 0.6, { dir: 1, sit: true, arms: [[1.7, 0.2], [0.5, 0.5]] })]
          : person(x, y - 0.25, h, { dir: rand() < 0.6 ? 1 : -1, arms: [[1.6 + rand(), 0.3], [0.8 * rand(), 0.9]], crown: 'cap' });
      const m = sil(low ? bgp : rgp, pan, shapes, { pal: low ? 'blue' : 'base', name: low ? "一个倒下的蛮族人" : "一名罗马士兵（戴头盔）或骑兵", d: 0.08 + 0.1 * layer, lift: 0.03 + 0.12 * layer });
      m.rotation.z = (rand() - 0.5) * (low ? 0.9 : 0.3); m.userData.home = null; figs.push({ m, t: figs.length });
    }
    figs.forEach(f => { f.t /= figs.length; });
    const gg = asm('general', root, { title: "将军", sub: "顶部中央,没戴头盔,手臂伸展:在混乱中镇定自若" });
    const gen = sil(gg, pan, [...horse(0, 1.3, 0.75, { dir: 1, rear: 0.2 }), ...person(0.05, 1.68, 0.85, { dir: 1, sit: true, arms: [[2.2, -0.2], [0.4, 0.6]] })], { pal: 'red', tone: 'hi', name: "骑在马上的将军（额头上刻着一个 X），手臂向外伸出", d: 0.18, lift: 0.4 }); gen.userData.home = null;
    labels.push(mark('general', () => V(X, y0 + H + 0.45, D / 2)), mark('barbarians', () => V(X + W / 2 + 0.5, 0.6, D / 2), 'axis'), mark("罗马人", () => V(X - W / 2 - 0.5, 2.0, D / 2), 'axis'));
    ups.push(s => { const c = M.crowd(M.U(s, 'ludovisi')); for (const { m, t } of figs) grow(m, smooth(t * 0.8, t * 0.8 + 0.2, c)); grow(gen, smooth(0.85, 1, c)); });
  }

  // ---------- 2.2 the Anavysos Kouros: the Egyptian stride, freed from the block ----------
  // the Athens figure (1.94 m): nude, broad-shouldered and narrow-waisted, heavy rounded thighs, the left foot forward,
  // arms close to the sides with closed fists, long beaded hair down the back, the Archaic smile; no back slab
  {
    const X = ST.kouros, g0 = turntable(root, X, { r: 1.3 });
    const kg = asm('kouros', g0, { title: work(27).title, sub: `${work(27).medium} · 高约 ${M.KOUROS.m} m` });
    const m = mannequin(kg, { s: 3, name: "库罗斯" }); pose(m, {}); stepLeft(m, 0.24); m.arms.forEach(a => a.sh.rotation.x = 0.04);
    flesh(m, { name: "库罗斯", hair: true }); const k = m.k;
    part(m.neck, box(0.24 * k, 0.32 * k, 0.07 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "串珠状的头发，垂在背后", pos: [0, 0.0, -0.09 * k] }).userData.home = null;
    for (let i = 0; i < 6; i++) part(m.neck, cyl(0.012 * k, 0.24 * k, 6).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "头发的串珠行列", pos: [0, (0.12 - 0.05 * i) * k, -0.13 * k] }).userData.home = null;
    for (const l of m.legs) part(l.hip, new THREE.SphereGeometry(0.075 * k, 14, 10).scale(1, 2.2, 1.1), { pal: 'paper', tone: 'mid', name: "大腿（厚实，浑圆）", pos: [0, -0.2 * k, 0.01 * k] }).userData.home = null;
    paint(m.group, 'red');
    const bg = asm('block', g0, { title: "方块", sub: "埃及雕像仍与石头相连;库罗斯则独立站立" });
    const blkm = part(bg, box(1.1, 3.1, 1.0, 0.04), { pal: 'blue', tone: 'mid', name: "石块(就像孟卡拉被固定在他的石块里)", pos: [0, 1.55, 0], mat: shadeMat('blue', { opacity: 0.3 }).clone() });
    blkm.userData.home = null;
    labels.push(mark("左脚在前", () => m.legs[1].knee.getWorldPosition(T1).add(V(0.7, -0.3, 0.3))), mark("方块", () => V(X - 0.9, 3.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'kouros'); g0.rotation.y = 0.5 * Math.sin(TAU * u); alpha(blkm, 0.3 * M.blockU(u)); });
  }

  // ---------- 2.2 the Doryphoros: contrapposto, the hips and shoulders tilting opposite ways; the Canon's measure ----------
  {
    const X = ST.doryphoros, g0 = turntable(root, X, { r: 1.3 }), s3 = 3;
    const dg = asm('dory', g0, { title: work(34).title, sub: `${work(34).artist} · 罗马复制品,高 ${M.DORY.m} m` });
    const m = mannequin(dg, { s: s3, name: "持矛者" }); flesh(m, { name: "持矛者", hair: true });
    const spear = rod(dg, { r: 0.025, pal: 'dark', name: "长矛(已失;原本握在左手中)" }); spear.userData.home = null;
    const hg = asm('hips', root, { title: "臀线", sub: "倾斜:重心落在右腿上,左腿放松" });
    const sg = asm('shoulders', root, { title: "肩线", sub: "向另一侧倾斜:对立式平衡" });
    const hip = rod(hg, { r: 0.035, pal: 'red', name: "穿过臀部的线" }), sho = rod(sg, { r: 0.035, pal: 'blue', name: "穿过肩膀的线" });
    hip.userData.home = sho.userData.home = null;
    const cg = asm('canon', root, { title: "《法则》", sub: `各部分成比例:头约为身高的 1/${M.DORY.heads}` });
    for (let i = 0; i < M.DORY.heads; i++) part(cg, box(0.12, s3 / M.DORY.heads * 0.96, 0.12, 0.01), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: `一个头长(${M.DORY.heads} 中的 ${i + 1})`, pos: [X + 1.6, 0.2 + s3 / M.DORY.heads * (i + 0.5), 0] });
    const A = V(), B = V();
    labels.push(mark('hips', () => hip.position.clone().add(V(0.8, 0, 0.3))), mark('shoulders', () => sho.position.clone().add(V(-0.9, 0.1, 0.3))), mark(`${M.DORY.heads} heads`, () => V(X + 1.6, s3 + 0.55, 0), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'doryphoros'), c = M.contra(u);
      pose(m, { hip: M.HIP * c, shoulder: -M.HIP * c, lean: 0.03 * c, armL: 0.05, armR: 0.35 * c, foreR: 1.3 * c });
      g0.rotation.y = 0.35 * Math.sin(TAU * u); g0.updateMatrixWorld(true);
      m.legs[0].hip.getWorldPosition(A); m.legs[1].hip.getWorldPosition(B); const d = B.clone().sub(A); setRod(hip, A.clone().addScaledVector(d, -0.9), B.clone().addScaledVector(d, 0.9));
      m.arms[0].sh.getWorldPosition(A); m.arms[1].sh.getWorldPosition(B); const e = B.clone().sub(A); setRod(sho, A.clone().addScaledVector(e, -0.5), B.clone().addScaledVector(e, 0.5));
      m.arms[1].el.getWorldPosition(A); setRod(spear, A.clone().add(V(0, -1.2, 0.2)), A.clone().add(V(0, 1.6, -0.3)));
    });
  }

  // ---------- 2.2 Augustus of Prima Porta: the Doryphoros' stance, the orator's raised arm ----------
  {
    const X = ST.augustus, g0 = turntable(root, X, { r: 1.3 });
    const ag = asm('augustus', g0, { title: work(43).title, sub: `${work(43).medium} · 高 ${M.AUG.m} m` });
    const m = mannequin(ag, { s: 3, name: "奥古斯都" }); flesh(m, { name: "奥古斯都", hair: true });
    // the cuirass over the chest, its leather flaps (pteruges) below, and the general's cloak wrapped round the hips and over the left arm
    { const k = m.k, P = (j, geo, nm, pos) => { part(j, geo, { pal: 'base', tone: 'mid', name: nm, pos }).userData.home = null; };
      P(m.chest, cyl(0.17 * k, 0.5 * k, 22, 0.24 * k).scale(1, 1, 0.66), "胸甲：上面刻着帕提亚人归还罗马军旗", [0, 0.27 * k, 0.005 * k]);
      P(m.pelvis, cyl(0.25 * k, 0.24 * k, 22, 0.19 * k).scale(1, 1, 0.8), "胸甲下的皮革垂片（pteruges）", [0, -0.1 * k, 0]);
      P(m.pelvis, new THREE.TorusGeometry(0.2 * k, 0.06 * k, 8, 24).rotateX(Math.PI / 2).scale(1, 1, 0.8), "披风（paludamentum），裹在臀部", [0, 0.04 * k, 0]);
      P(m.arms[1].el, box(0.14 * k, 0.5 * k, 0.1 * k, 0.03 * k), "披风，搭在左前臂上", [0.03 * k, -0.3 * k, 0]); }
    pose(m, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armL: 2.3, foreL: 0.25, armR: 0.3, foreR: 1.2 });
    paint(m.arms[0].sh, 'red');
    part(ag, box(0.22, 0.5, 0.22, 0.04), { pal: 'base', tone: 'mid', name: "骑在海豚上的丘比特(维纳斯,家族神圣的祖先)", pos: [-0.42, 0.45, 0.1] });
    const gg = asm('ghost', g0, { title: "持矛者", sub: "波利克里托斯的姿态与比例,借用而来" });
    const gh = mannequin(gg, { s: 3, name: "持矛者(范本)" }); flesh(gh, { name: "持矛者(范本)" }); pose(gh, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armR: 0.3, foreR: 1.2 });
    const gm = paint(gh.group, 'blue', 0.3);
    labels.push(mark("抬起的手臂", () => m.arms[0].el.getWorldPosition(T1).add(V(-0.3, 0.7, 0.3))), mark("其下的持矛者", () => V(X + 1.2, 1.0, 0.4), 'axis'), mark("丘比特", () => V(X - 0.9, 0.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'augustus'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.ghostU(u); gm.uniforms.uOpacity.value = 0.32 * a; gh.group.visible = a > 0.02; });
  }

  // ---------- 2.2 the Colosseum: four storeys of arches and orders rising, cut open on the concrete vaults ----------
  // the outer wall as it stands on the north side: 80 arches a storey on the lower three, framed by Tuscan, Ionic and
  // Corinthian half-columns under continuous entablatures, then the solid attic with Corinthian pilasters and small
  // windows. The near half is cut down to the ground storey, opening the structure: radial walls carrying ring vaults
  // (red), and over them, on the far half, the seating (cavea) in three tiers down to the arena
  {
    const X = ST.colosseum, k = 0.06, A = M.COL.a / 2 * k, B = M.COL.b / 2 * k, n = M.COL.arches, bay = 32.6 / n;
    ground(root, { at: [X, 0, 0], w: 14, d: 12, name: "地面" });
    part(root, cyl(1, 0.06, 64).scale(A * 0.45, 1, B * 0.4), { pal: 'board', tone: 'lo', name: "竞技场地面(位于地下层之上)", pos: [X, 0.03, 0] });
    const sg = asm('storeys', root, { title: "四层", sub: `每层环绕 ${M.COL.arches} 个拱;希腊柱式层层叠加,作为装饰` });
    const archGeo = (h, d = 0.5) => { const w = bay * 0.62, r = w / 2, t = (bay - w) / 2, spring = h * 0.82 - r, s = new THREE.Shape();
      s.moveTo(-r - t, 0); s.lineTo(-r - t, h); s.lineTo(r + t, h); s.lineTo(r + t, 0); s.lineTo(r, 0); s.lineTo(r, spring); s.absarc(0, spring, r, 0, Math.PI, false); s.lineTo(-r, 0); s.lineTo(-r - t, 0);
      return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -d / 2); };
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = V(1, 1, 1);
    const ring = (g, geo, pal, nm, ts, y, out = 0) => { const im = new THREE.InstancedMesh(geo, shadeMat(pal), ts.length); im.userData = { tone: 0.6, baseTone: 0.6, part: nm, home: null, ex: V() };
      ts.forEach((t, i) => { const tx = -A * Math.sin(t), tz = B * Math.cos(t); q.setFromAxisAngle(UP, Math.atan2(-tz, tx)); const nx = B * Math.cos(t), nz = A * Math.sin(t), nl = Math.hypot(nx, nz);
        m4.compose(V(A * Math.cos(t) + out * nx / nl, y, B * Math.sin(t) + out * nz / nl), q, one); im.setMatrixAt(i, m4); }); g.add(im); return im; };
    const far = Array.from({ length: n / 2 }, (_, j) => Math.PI + Math.PI * (j + 0.5) / (n / 2)), all = Array.from({ length: n }, (_, j) => TAU * (j + 0.5) / n);
    const levels = []; let y0 = 0;
    M.STOREYS.forEach((st, i) => {
      const h = st.h * k, g = new THREE.Group(); sg.add(g); g.position.set(X, y0, 0);
      const order = st.name.split(': ')[1];
      if (i < 3) {
        ring(g, archGeo(h * 0.86), 'paper', `${st.name.split(':')[0].toLowerCase()}的拱廊`, i === 0 ? all : far, 0);
        ring(g, cyl(bay * 0.09, h * 0.86, 10), 'paper', `${order}`, (i === 0 ? all : far).map(t => t + Math.PI / n), h * 0.43, 0.27);
        const ent = new THREE.CylinderGeometry(1, 1, h * 0.14, 96, 1, true, i === 0 ? 0 : Math.PI / 2, i === 0 ? TAU : Math.PI).scale(A + 0.3, 1, B + 0.3);
        const em = part(g, ent, { pal: 'paper', tone: 'mid', name: `${st.name.split(':')[0].toLowerCase()} 上方的檐部`, pos: [0, h * 0.93, 0] }); em.material = shadeMat('paper').clone(); em.material.side = THREE.DoubleSide;
      } else {
        const wall = new THREE.CylinderGeometry(1, 1, h, 64, 1, true, Math.PI / 2, Math.PI).scale(A + 0.27, 1, B + 0.27);
        const m = part(g, wall, { pal: 'paper', tone: 'mid', name: st.name, pos: [0, h / 2, 0] }); m.material = shadeMat('paper').clone(); m.material.side = THREE.DoubleSide;
        ring(g, box(bay * 0.18, h * 0.9, 0.06, 0.01), 'paper', "阁楼层的科林斯式壁柱", far.filter((_, j) => j % 2 === 0), h * 0.45, 0.3);
        ring(g, box(bay * 0.3, h * 0.2, 0.06, 0.01), 'dark', "阁楼层的小窗", far.filter((_, j) => j % 2 === 1), h * 0.55, 0.3);
      }
      levels.push({ g, h, y0 }); y0 += h;
    });
    // the seating, on the far half: three tiers rising from the arena wall to the attic
    const H3 = levels[2].y0 + levels[2].h, seats = [];
    [[0.5, 0.64, 0.12, 0.42], [0.64, 0.8, 0.42, 0.78], [0.8, 0.95, 0.78, 1.0]].forEach(([r0, r1, h0, h1], i) => {
      const c = new THREE.CylinderGeometry(r1, r0, (h1 - h0) * H3, 64, 1, true, Math.PI / 2, Math.PI).scale(A, 1, B);
      const m = part(sg, c, { pal: 'base', tone: 'mid', name: `座席，第 ${i + 1} 层（越高，身份越低）`, pos: [X, (h0 + h1) / 2 * H3, 0] }); m.material = shadeMat('base').clone(); m.material.side = THREE.DoubleSide; seats.push(m);
    });
    part(sg, new THREE.CylinderGeometry(0.5, 0.5, 0.12 * H3, 64, 1, true).scale(A, 1, B), { pal: 'paper', tone: 'mid', name: "环绕竞技场的基座墙", pos: [X, 0.06 * H3, 0] }).material.side = THREE.DoubleSide;
    const vg = asm('vaults', root, { title: "混凝土拱顶与辐射状墙体", sub: "在座席之下:承载人群的罗马创新" });
    const vaults = [];
    for (let j = 0; j < 24; j++) {
      const t = Math.PI * (j + 0.5) / 24, ci = Math.cos(t), si = Math.sin(t), r0 = 0.52;
      const m = part(vg, box(A * (1 - r0) * 0.95, H3 * 0.5, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "承载混凝土筒形拱顶的辐射状墙(上方是座席)" });
      m.position.set(X + (A * (1 + r0) / 2) * ci, H3 * 0.25, (B * (1 + r0) / 2) * si); m.rotation.y = -Math.atan2(B * si, A * ci); m.userData.home = null; vaults.push(m);
    }
    for (const f of [0.62, 0.8]) { const m = part(vg, new THREE.CylinderGeometry(1, 1, 0.1, 64, 1, true, -Math.PI / 2, Math.PI).scale(A * f, 1, B * f), { pal: 'red', tone: 'hi', name: "环绕建筑的环形走廊，筒形拱顶", pos: [X, H3 * 0.42, 0] }); m.material = shadeMat('red').clone(); m.material.side = THREE.DoubleSide; m.userData.home = null; vaults.push(m); }
    labels.push(mark('vaults', () => V(X, 2.4, B * 0.9)), ...M.STOREYS.map((st, i) => mark(st.name.split(':')[1].trim(), () => levels[i].g.visible ? V(X + A + 1.6, levels[i].y0 + levels[i].h / 2, -1.0) : null, 'axis')));
    ups.push(s => {
      const u = M.U(s, 'colosseum');
      levels.forEach((L, i) => { const f = M.storeyU(u, i); L.g.visible = f > 0.01; L.g.scale.y = Math.max(f, 1e-3); });
      const v = M.storeyU(u, 2); for (const m of seats) m.visible = v > 0.5; for (const m of vaults) { m.visible = v > 0.01; m.scale.y = Math.max(v, 1e-3); m.position.y = m.scale.y * H3 * (m.geometry.type === 'CylinderGeometry' ? 0.42 : 0.25); }
    });
  }

  // ---------- 2.3 the Mortuary temple of Hatshepsut: terraces rising against the cliff, ramps on one axis ----------
  {
    const X = ST.hatshepsut;
    ground(root, { at: [X, 0, 1], w: 16, d: 14, name: "代尔巴哈里的沙漠地面" });
    const cl = asm('cliff', root, { title: "悬崖", sub: "神庙建在身后的岩石之中" });
    { const c = part(cl, new THREE.CylinderGeometry(9, 9.5, 4.2, 40, 1, true, Math.PI * 0.72, Math.PI * 0.56), { pal: 'base', tone: 'lo', name: "石灰岩悬崖，环绕海湾弯曲", pos: [X, 2.1, 3.8] }); c.material = shadeMat('base').clone(); c.material.side = THREE.DoubleSide; }
    part(cl, box(1.2, 1.4, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "阿蒙的圣所，凿入悬崖之中", pos: [X, 2.7, -4.6] });
    const tg = asm('terraces', root, { title: `${M.HAT.terraces} 层平台`, sub: "每层前面都有方形柱的列柱廊" });
    const T = [{ y: 0.15, z: [1.5, 6], w: 13 }, { y: 1.1, z: [-1.5, 1.5], w: 11 }, { y: 2.0, z: [-4.2, -1.5], w: 9 }];
    const tiers = T.map((t, i) => {
      const g = new THREE.Group(); tg.add(g);
      part(g, box(t.w, t.y, t.z[0] - t.z[1] < 0 ? t.z[1] - t.z[0] : t.z[0] - t.z[1], 0.02), { pal: 'paper', tone: 'mid', name: `第 ${i + 1} 层平台`, pos: [X, t.y / 2, (t.z[0] + t.z[1]) / 2] });
      if (i > 0) for (let j = 0; j < 22; j++) { const x = X - t.w / 2 + 0.3 + j * (t.w - 0.6) / 21; if (Math.abs(x - X) < 0.6) continue; for (const dz of [0.25, 0.6]) part(g, box(0.18, t.y - T[i - 1].y, 0.18, 0.01), { pal: 'paper', tone: 'mid', name: dz < 0.5 ? "柱廊的方柱（前排）" : "柱廊的方柱（后排）", pos: [x, T[i - 1].y + (t.y - T[i - 1].y) / 2, t.z[1] + 0.85 - dz] }); }
      // the colonnade on the top terrace's front: pillars with standing statues of Hatshepsut as Osiris against them
      if (i === 2) for (let j = 0; j < 12; j++) { const x = X - 4 + j * 8 / 11; if (Math.abs(x - X) < 0.5) continue; part(g, box(0.2, 1.1, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "上层柱廊的柱子", pos: [x, t.y + 0.55, t.z[1] - 0.4] }); part(g, cyl(0.09, 0.9, 10, 0.07), { pal: 'paper', tone: 'mid', name: "哈特谢普苏特化身奥西里斯，倚着一根柱子", pos: [x, t.y + 0.45, t.z[1] - 0.25] }); part(g, new THREE.SphereGeometry(0.08, 10, 8), { pal: 'paper', tone: 'mid', name: "哈特谢普苏特化身奥西里斯，倚着一根柱子", pos: [x, t.y + 0.98, t.z[1] - 0.25] }); }
      g.userData.home = null; return g;
    });
    const rg = asm('ramps', root, { title: "坡道", sub: "同一条轴线,从山谷通往悬崖中的圣所" });
    const R = [[V(X, 0.15, 5.4), V(X, 1.1, 1.75)], [V(X, 1.1, 0.6), V(X, 2.0, -1.25)]];
    const ramps = R.map(([a, b]) => between(rg, a, b, { w: 1.0, h: 0.1, pal: 'red', tone: 'hi', name: "斜面" }));
    const path = [V(X, 0.2, 7.5), R[0][0], R[0][1], R[1][0], R[1][1], V(X, 2.05, -4.0)].map(p => p.clone().add(V(0, 0.08, 0)));
    const walker = pawn(rg, { pal: 'red', name: "一支正在攀登的队伍", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark('ramps', () => V(X + 1.3, 1.1, 3.6)), mark('cliff', () => V(X - 6, 4.5, -4.4), 'axis'), mark('colonnade', () => V(X - 4.5, 0.9, 2.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'hatshepsut');
      tiers.forEach((g, i) => { const f = M.hatRise(u, i); g.visible = f > 0.01; g.scale.y = Math.max(f, 1e-3); });
      ramps.forEach((r, i) => { r.visible = M.hatRise(u, i + 1) > 0.95; });
      walker.visible = M.walk(u) > 0.001 && M.walk(u) < 0.999; walker.position.copy(along(path, M.walk(u)));
    });
  }

  // ---------- 2.3 Tutankhamun's innermost coffin: shrines, sarcophagus and coffins opened one by one to the gold ----------
  // the nest as Carter found it: four gilded shrines (each a box under a sloping or cavetto-corniced roof), the quartzite
  // sarcophagus, and three coffins in the king's mummiform shape, the innermost of solid gold: the king as Osiris in the
  // nemes and false beard, arms crossed on the chest holding the crook and flail, the vulture and cobra goddesses' wings
  // wrapping the body
  {
    const X = ST.tut;
    part(root, box(7, 0.16, 4.5, 0.02), { pal: 'base', tone: 'lo', name: "墓室的地面", pos: [X, 0.08, 0] });
    const layers = [];
    // a mummiform coffin: a body of revolution lying along x (feet at +x), flattened, with a face and nemes at the head end
    const mummy = (L, Wd, pal, nm) => {
      const g = new THREE.Group();
      const prof = [[0.001, 0], [0.16, 0.02], [0.2, 0.1], [0.18, 0.3], [0.24, 0.55], [0.3, 0.7], [0.32, 0.8], [0.26, 0.86], [0.3, 0.92], [0.2, 0.99], [0.001, 1.0]];
      part(g, lathe(prof.map(([r, y]) => [r * Wd * 1.6, y * L]), 0.62, 28).rotateZ(Math.PI / 2), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [L / 2, 0, 0] });
      part(g, new THREE.ConeGeometry(0.34 * Wd * 1.6, 0.22 * L, 4).rotateY(Math.PI / 4).rotateZ(Math.PI / 2).scale(1, 1, 0.9), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}：奈姆斯头巾`, pos: [-L * 0.38, 0, 0] });
      part(g, box(0.06 * L, 0.035 * L, 0.04 * L, 0.01), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}：假胡须`, pos: [-L * 0.3, 0.17 * Wd * 1.6, 0] });
      return g;
    };
    const add = (g, obj, H, op) => { obj.position.set(X, 0.16 + H / 2, 0); g.add(obj); obj.traverse(o => { if (o.isMesh) { own(o); o.userData.home = null; } }); obj.userData.home = null; layers.push({ m: obj, H, op }); return obj; };
    const shrine = (L, W, H, nm) => { const s = new THREE.Group(); part(s, box(L, H * 0.85, W, 0.06), { pal: 'board', tone: 'mid', name: nm, pos: [0, -H * 0.075, 0] }); part(s, box(L + 0.12, H * 0.15, W + 0.12, 0.04), { pal: 'board', tone: 'mid', name: `${nm}：凹弧檐口与屋顶`, pos: [0, H * 0.425, 0] }); return s; };
    const sg = asm('shrines', root, { title: "四座镀金神龛", sub: "层层嵌套的木箱,填满墓室" });
    for (let i = 0; i < M.NEST[0].n; i++) add(sg, shrine(5.6 - 0.35 * i, 3.4 - 0.3 * i, 2.6 - 0.25 * i, `${M.NEST[0].n}重镀金神龛中的第 ${i + 1} 重`), 2.6 - 0.25 * i, 0.4);
    const cg = asm('sarcophagus', root, { title: "石棺", sub: "石英岩质,置于木龛之内" });
    add(cg, (() => { const s = new THREE.Group(); part(s, box(3.9, 1.3, 1.95, 0.05), { pal: 'paper', tone: 'mid', name: "石英岩石棺（四角有女神的翅膀）", pos: [0, -0.1, 0] }); part(s, box(4.0, 0.2, 2.05, 0.04), { pal: 'paper', tone: 'mid', name: "花岗岩棺盖", pos: [0, 0.65, 0] }); return s; })(), 1.5, 0.45);
    const og = asm('coffins', root, { title: "外层和中层的棺", sub: "镀金木质,做成国王的形象" });
    add(og, mummy(3.4, 0.62, 'base', "外棺（镀金木制）"), 1.05, 0.5); add(og, mummy(3.0, 0.52, 'base', "中棺（镀金木制，镶嵌玻璃与宝石）"), 0.9, 0.5);
    const gg = asm('gold', root, { title: "最内层的棺", sub: `纯金,${M.TUT.kg} kg:国王化身为奥西里斯,交叉的双臂持弯钩杖和连枷` });
    const gold = mummy(2.6, 0.44, 'red', "最内层的棺(纯金)"); gold.position.set(X, 0.16 + 0.42, 0); gg.add(gold);
    for (const sx of [-1, 1]) {
      part(gg, cyl(0.035, 0.75, 8).rotateZ(Math.PI / 2 + sx * 0.5), { pal: 'red', tone: 'hi', name: "交叉的手臂", pos: [X - 0.55, 0.8, sx * 0.12] });
      part(gg, cyl(0.025, 0.6, 8).rotateX(Math.PI / 2 - 0.3 * sx), { pal: 'red', tone: 'hi', name: sx < 0 ? "曲柄杖(王权)" : "连枷（象征丰产与权威）", pos: [X - 0.75, 0.86, sx * 0.05] });
    }
    part(gg, new THREE.TorusGeometry(0.42, 0.04, 6, 24, Math.PI).rotateX(Math.PI / 2).scale(1.4, 1, 0.65), { pal: 'red', tone: 'hi', name: "奈赫贝特与瓦杰特的翅膀裹住身体", pos: [X + 0.1, 0.72, 0] });
    labels.push(mark("纯金", () => V(X, 1.6, 0.6)), { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => `已揭开 ${layers.filter(l => l.f > 0.6).length} 层,共 ${layers.length} 层` });
    ups.push(s => {
      const o = M.opened(M.U(s, 'tut'));
      layers.forEach((l, i) => { const f = smooth(i / layers.length, (i + 1) / layers.length, o); l.f = f; l.m.position.y = 0.16 + l.H / 2 + 2.5 * f * (layers.length - i) / layers.length; l.m.traverse(m => { if (m.isMesh) alpha(m, l.op * (1 - f)); }); l.m.visible = f < 0.99; });
    });
  }

  // ---------- 2.3 the Apadana: a forest of columns on a platform; the delegations marching up the stair reliefs ----------
  // the audience hall at Persepolis on its terrace: a square hall of 36 columns (6 × 6) with porticoes of 12 (two rows of
  // six) on the north, east and west, corner towers between; each column slender and fluted, on a bell-shaped base, under
  // a capital of two bulls' fore-parts back to back that carried the roof beams. The north stair's façade: three
  // registers of tribute-bearers walking toward the centre, guards on the other side
  {
    const X = ST.apadana, Hc = M.APA.m * 0.13, sp = 1.1, top = 0.8, zc = -0.5;
    part(root, box(14, top, 12, 0.03), { pal: 'base', tone: 'lo', name: "波斯波利斯的台基", pos: [X, top / 2, 0] });
    const hg = asm('hall', root, { title: `大厅:${M.APA.hall} 根柱子`, sub: `六行六列,三面各有十二根柱子的门廊:共 ${M.APA.total} 根,高约 ${M.APA.m} m` });
    const at = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) at.push([X + (i - 2.5) * sp, zc + (j - 2.5) * sp]);
    for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) at.push([X + (i - 2.5) * sp, zc + 3.9 + r * 0.8], [X - 3.9 - r * 0.8, zc + (i - 2.5) * sp], [X + 3.9 + r * 0.8, zc + (i - 2.5) * sp]);
    const inst = (geo, nm, list, pal = 'paper') => { const im = new THREE.InstancedMesh(geo, shadeMat(pal), list.length); im.userData = { tone: 0.6, baseTone: 0.6, part: nm, home: null, ex: V() }; const m4 = new THREE.Matrix4(); list.forEach((p, i) => { m4.makeTranslation(...p); im.setMatrixAt(i, m4); }); hg.add(im); return im; };
    inst(cyl(0.24, 0.22, 16, 0.12), "钟形柱础（倒置的莲花）", at.map(([x, z]) => [x, top + 0.11, z]));
    inst(cyl(0.12, Hc, 16, 0.1), "带凹槽的石柱，非常纤细", at.map(([x, z]) => [x, top + 0.22 + Hc / 2, z]));
    inst(box(0.22, 0.45, 0.22, 0.02), "柱头：涡卷与棕榈冠", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.22, z]));
    inst(box(0.7, 0.26, 0.22, 0.03), "两头公牛前半身背靠背的柱头（它们承托屋顶梁）", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.58, z]));
    inst(new THREE.SphereGeometry(0.11, 10, 8), "柱头上的一个牛头", at.flatMap(([x, z]) => [[x - 0.36, top + 0.22 + Hc + 0.66, z], [x + 0.36, top + 0.22 + Hc + 0.66, z]]));
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) part(hg, box(2.2, Hc + 0.8, 2.2, 0.02), { pal: 'paper', tone: 'lo', name: "角楼", pos: [X + sx * 4.3, top + (Hc + 0.8) / 2, zc + sz * 4.3] });
    const stg = asm('stairs', root, { title: "阶梯", sub: "阶梯正面刻着带着贡品前来的帝国各民族" });
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) part(stg, box(0.45, top * (i + 1) / 6, 1.0, 0.01), { pal: 'paper', tone: 'mid', name: "双向阶梯：两段台阶从中央向外上升", pos: [X + sx * (0.4 + 0.45 * i), top * (i + 1) / 12, 6.5] });
    part(stg, box(0.8, top, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "中央嵌板（国王接见的场面刻在这里）", pos: [X, top / 2, 6.5] });
    const face = new THREE.Group(); face.position.set(X, 0, 6.0); root.add(face); const pan = { group: face, w: 1, h: 1 };
    sil(stg, pan, [0.02, 0.27, 0.52, 0.77].map(y => seg([-7, y], [-3.2, y], 0.02)).concat([0.02, 0.27, 0.52, 0.77].map(y => seg([3.2, y], [7, y], 0.02))), { pal: 'dark', name: "浮雕的分层线", d: 0.02 });
    sil(stg, pan, Array.from({ length: 12 }, (_, i) => person(-6.8 + 0.3 * i, 0.04, 0.68, { dir: 1, arms: [[0.3, 0.2], [0.1, 0]], dress: 'robe', crown: 'cap' })).flat(), { pal: 'paper', name: "手持长矛和盾牌的波斯与米底卫兵", d: 0.03 });
    const dg = asm('delegations', root, { title: `${M.APA.delegations} 个使团`, sub: "各自穿着本民族的服饰,带着各自的贡品,被引向国王" });
    // three registers of bearers walking left toward the centre, a gift (a vessel, an animal) between each group
    const rows = [0.04, 0.29, 0.54].map(y => sil(dg, pan, Array.from({ length: 13 }, (_, i) => i % 3 === 2 ? [circ(3.4 + 0.3 * i, y + 0.15, 0.1, 0.12), seg([3.4 + 0.3 * i - 0.12, y + 0.04], [3.4 + 0.3 * i + 0.12, y + 0.04], 0.06)] : person(3.4 + 0.3 * i, y, 0.62, { dir: -1, arms: [[1.1, 0.5], [1.0, 0.6]], dress: i % 2 ? 'kilt' : 'robe' })).flat(), { pal: 'red', tone: 'hi', name: "一支进献贡品的使团（一件器皿、一头动物、布匹）", d: 0.05 }));
    rows.forEach(r => { r.userData.home = null; r.userData.x0 = r.position.x; });
    labels.push(mark('delegations', () => V(X + 5, 1.4, 6.4)), mark(`${M.APA.total} columns`, () => V(X + 5.6, top + Hc + 1.2, -0.5), 'axis'));
    ups.push(s => { const m = M.march(M.U(s, 'apadana')); rows.forEach((r, i) => { r.position.x = r.userData.x0 - 0.9 * M.frac(m + i / 3) + 0.45; }); });
  }

  // ---------- 2.3 the Acropolis: the Parthenon and its neighbours on the rock, the Panathenaic procession ----------
  // the rock's plan (x east, z south; about 270 × 150 m, drawn at 0.1): the Propylaia at the west, its central gate hall
  // and two wings; the little Temple of Athena Nike on its bastion to the southwest; the bronze Athena Promachos inside the
  // gate; the Erechtheion on the north side with its Porch of the Maidens facing the Parthenon; the Parthenon on the
  // highest ground, 8 × 17 Doric columns round a cella, its east front facing the altar
  {
    const X = ST.acropolis, k = 0.1, y = 1.0;
    const rock = new THREE.Shape([[-14, 2], [-12, -3], [-6, -6], [3, -7], [11, -5.5], [14.5, -1], [13, 4.5], [5, 6.5], [-4, 6.8], [-11, 5.5], [-13.5, 4]].map(([x, z]) => new THREE.Vector2(x, -z)));
    part(root, new THREE.ExtrudeGeometry(rock, { depth: y, bevelEnabled: false }).rotateX(-Math.PI / 2), { pal: 'base', tone: 'lo', name: "雅典卫城的岩台", pos: [X, 0, 0] });
    const pg = asm('parthenon', root, { title: "帕特农神庙", sub: `多立克式,${M.PARTH.ends} × ${M.PARTH.sides} 根柱子;${M.PARTH.l} × ${M.PARTH.w} m` });
    const L = M.PARTH.l * k, Wp = M.PARTH.w * k, px = X + 3, pz = 2.2, ch = 1.04;
    for (let i = 0; i < 3; i++) part(pg, box(L + 0.5 - 0.16 * i, 0.08, Wp + 0.5 - 0.16 * i, 0.01), { pal: 'red', tone: 'hi', name: "柱基台面与台阶（中间略微向上弯起）", pos: [px, y + 0.04 + 0.08 * i, pz] });
    const cy = y + 0.24;
    for (let i = 0; i < M.PARTH.sides; i++) for (const zz of [-1, 1]) column(pg, { at: [px - L / 2 + L * i / (M.PARTH.sides - 1), cy, pz + zz * Wp / 2], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "多立克柱" });
    for (let i = 1; i < M.PARTH.ends - 1; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * L / 2, cy, pz - Wp / 2 + Wp * i / (M.PARTH.ends - 1)], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "多立克柱" });
    for (let i = 0; i < 6; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * (L / 2 - 0.55), cy, pz - 1.0 + 2.0 * i / 5], h: ch * 0.95, r: 0.08, pal: 'red', tone: 'hi', name: "内门廊的柱子（前廊式）" });
    part(pg, box(L - 1.5, ch, Wp - 0.95, 0.02), { pal: 'red', tone: 'mid', name: "内殿（雅典娜·帕特农像立于其中，黄金与象牙制成）及其后的宝库", pos: [px, cy + ch / 2, pz] });
    part(pg, box(L + 0.2, 0.22, Wp + 0.2, 0.01), { pal: 'red', tone: 'hi', name: "檐部：楣梁，以及由三陇板和柱间壁组成的饰带", pos: [px, cy + ch + 0.11, pz] });
    gable(pg, { at: [px, cy + ch + 0.22, pz], w: Wp + 0.25, d: L + 0.25, h: 0.45, pal: 'red', name: "山花与屋顶" }).rotation.y = Math.PI / 2;
    const og = asm('others', root, { title: "其他建筑", sub: "山门、伊瑞克提翁神庙、雅典娜·尼刻神庙" });
    const q = (x, z, w, d, h, nm, y0 = y) => part(og, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', name: nm, pos: [X + x, y0 + h / 2, z] });
    // the Propylaia: a gate hall with six Doric columns front and back, a pediment, and two wings to the north and south
    q(-10, 0.6, 2.0, 2.4, 0.9, "山门：中央门厅");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 11.1, y, 0.6 - 1.0 + 0.4 * i], h: 0.9, r: 0.07, name: "山门的多立克柱" });
    gable(og, { at: [X - 10, y + 0.9, 0.6], w: 2.5, d: 2.2, h: 0.35, name: "山门的山花" }).rotation.y = Math.PI / 2;
    q(-11, -1.9, 1.6, 1.4, 0.7, "山门：北翼（庇那科特卡，一座画廊）"); q(-11, 2.9, 1.2, 1.0, 0.7, "山门：南翼");
    part(og, box(1.6, 0.6, 1.4, 0.02), { pal: 'paper', tone: 'lo', name: "胜利女神庙的堡垒", pos: [X - 12.2, y + 0.3 - 0.6, 4.2] });
    q(-12.2, 4.2, 0.5, 0.8, 0.45, "雅典娜·尼刻神庙（前后各四根爱奥尼亚柱）", y);
    part(og, cyl(0.06, 1.6, 8), { pal: 'dark', tone: 'mid', name: "雅典娜·普罗马科斯（青铜像，菲狄亚斯作），从海上望去", pos: [X - 7.2, y + 0.8, -0.6] });
    // the Erechtheion: the main block with an Ionic east porch, a north porch, and the Porch of the Maidens on the south
    q(-1.5, -3.6, 2.3, 1.2, 0.85, "伊瑞克提翁神庙：主神殿（雅典娜与波塞冬的圣所）");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 0.2, y, -4.1 + 0.2 * i], h: 0.85, r: 0.05, order: 'ionic', name: "东门廊的爱奥尼亚柱" });
    q(-2.2, -4.6, 1.0, 0.8, 0.95, "伊瑞克提翁神庙：北门廊");
    part(og, box(0.9, 0.35, 0.6, 0.02), { pal: 'paper', tone: 'mid', name: "女像柱门廊的基座", pos: [X - 2.3, y + 0.17, -2.75] });
    for (let i = 0; i < 6; i++) { const m = mannequin(og, { at: [X - 2.6 + 0.3 * (i % 4), y + 0.35, -2.6 - 0.25 * Math.floor(i / 4) - (i > 3 ? 0 : 0)], s: 0.5, name: "女像柱(雕成女子形象的柱子)" }); pose(m, { hip: 0.08 }); }
    part(og, box(0.95, 0.08, 0.65, 0.01), { pal: 'paper', tone: 'mid', name: "女像柱门廊的屋顶", pos: [X - 2.3, y + 0.89, -2.75] });
    part(og, box(0.6, 0.15, 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "雅典娜的大祭坛", pos: [X + 9.2, y + 0.07, 0.4] });
    const wg = asm('route', root, { title: "泛雅典娜节游行", sub: "穿过山门,沿着帕特农神庙,走向它东端的祭坛" });
    const W = [V(X - 15, 0.3, 1.4), V(X - 12.2, y + 0.05, 0.6), V(X - 6, y + 0.05, 0.0), V(X + 2, y + 0.05, -0.4), V(X + 9.2, y + 0.05, 0.0)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.06, pal: 'blue', name: "游行路线" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "游行队伍", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("帕特农神庙", () => V(px, 3.2, pz)), mark("山门", () => V(X - 10, 2.7, 0.6), 'axis'), mark("伊瑞克提翁神庙", () => V(X - 1.5, 2.6, -3.6), 'axis'), mark("雅典娜·尼刻", () => V(X - 12.6, 2.0, 4.6), 'axis'), mark('procession', () => walker.position.clone().add(V(0, 0.8, 0))));
    ups.push(s => { walker.position.copy(along(W, M.procession(M.U(s, 'acropolis')))); });
  }

  // ---------- 2.3 the House of the Vettii: entry, atrium, peristyle on one axis; the view straight through ----------
  {
    const X = ST.vettii, h = 0.6;
    ground(root, { at: [X, 0, 0], w: 11, d: 14, name: "街道层" });
    const hg = asm('house', root, { title: "住宅", sub: `${M.VETTII.rebuilt[0]} CE 地震后重建;${M.VETTII.rebuilt[1]} 被掩埋` });
    walls(hg, [[-0.6, 6], [-0.6, 4], [-3, 4], [-3, 0], [-4.2, 0], [-4.2, -6.5], [4.2, -6.5], [4.2, 0], [3, 0], [3, 4], [0.6, 4], [0.6, 6]], { at: [X, 0, 0], h, name: "墙" });
    walls(hg, [[-3, 2], [-1.6, 2]], { at: [X, 0, 0], h, name: "中庭旁一间房间的墙壁" }); walls(hg, [[3, 2], [1.6, 2]], { at: [X, 0, 0], h, name: "中庭旁一间房间的墙壁" });
    walls(hg, [[-3, 0], [-1.2, 0]], { at: [X, 0, 0], h, name: "墙" }); walls(hg, [[3, 0], [1.2, 0]], { at: [X, 0, 0], h, name: "墙" });
    const pg = asm('peristyle', root, { title: "列柱围廊庭院", sub: "一座由柱子环绕的花园,墙壁绘有第四种风格的壁画" });
    for (let i = 0; i < 6; i++) for (const zz of [-1.0, -5.5]) column(pg, { at: [X - 3 + 1.2 * i, 0, zz], h: 1.0, r: 0.07, order: 'doric', name: "列柱围廊庭院的柱子" });
    for (let j = 1; j < 4; j++) for (const xx of [-3, 3]) column(pg, { at: [X + xx, 0, -1.0 - 1.125 * j], h: 1.0, r: 0.07, order: 'doric', name: "列柱围廊庭院的柱子" });
    part(pg, box(5.4, 0.08, 4.0, 0.02), { pal: 'base', tone: 'lo', name: "花园", pos: [X, 0.04, -3.25] });
    const ig = asm('impluvium', root, { title: "蓄水池(impluvium)", sub: "一个承接从屋顶开口(compluvium)落下的雨水的水池" });
    part(ig, box(1.4, 0.1, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "蓄水池(承接雨水的水池)", pos: [X, 0.05, 2.0] });
    const roof = own(part(ig, box(1.4, 0.05, 1.0, 0.01), { pal: 'blue', tone: 'lo', name: "天井口(compluvium)(上方屋顶的开口)", pos: [X, h + 0.5, 2.0] })); alpha(roof, 0.25);
    const ag = asm('axis', root, { title: "轴线", sub: "从门口穿过中庭望向花园:一道专为被看见而设的景观" });
    const sight = rod(ag, { r: 0.05, pal: 'red', name: "从入口望去的视线" }); sight.userData.home = null;
    const walker = pawn(ag, { pal: 'red', name: "一位访客", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("入口通道(fauces)", () => V(X + 1.4, 0.4, 5.4), 'axis'), mark('atrium', () => V(X - 2.3, 0.9, 3.0), 'axis'), mark('peristyle', () => V(X + 3.6, 1.5, -3.2), 'axis'), mark("视线轴线", () => V(X + 0.4, 1.0, 0.5)));
    ups.push(s => { const v = M.visit(M.U(s, 'vettii')); const a = V(X, 0.35, 6.2), b = V(X, 0.35, 6.2 - 12 * Math.max(v, 0.02)); setRod(sight, a, b); walker.position.set(X, 0.05, 6.2 - 7 * smooth(0.3, 1, v)); });
  }

  // ---------- 2.3 the Head of a Roman patrician: the veristic head, every wrinkle kept, beside an ideal one ----------
  // the Torlonia head: a long, bony skull, the hair cropped close, a high furrowed brow, deep-set eyes under heavy lids,
  // a long hooked nose, hollow cheeks with the cheekbones standing out, a thin tight mouth between deep folds, a long
  // sinewy neck; beside it an idealized Classical head, full and smooth, the hair in curls, the nose straight from the brow
  {
    const X = ST.patrician;
    const t1 = turntable(root, X - 1.5, { r: 1.1 }), t2 = turntable(root, X + 1.5, { r: 1.1 });
    const bust = (g, old, pal, nm) => {
      const P = (geo, n, pos) => part(g, geo, { pal, tone: 'mid', name: `${nm}: ${n}`, pos });
      P(cyl(0.34, 0.6, 20, old ? 0.24 : 0.3).scale(1, 1, 0.9), old ? "修长、筋腱突出的脖子" : "丰满的脖子", [0, 0.3, 0]);
      if (old) for (const sx of [-1, 1]) bone(g, V(sx * 0.14, 0.05, 0.12), V(sx * 0.06, 0.62, 0.2), 0.04, 0.03, { pal, name: `${nm}：颈部的肌腱` });
      P(new THREE.SphereGeometry(0.6, 32, 24).scale(old ? 0.78 : 0.86, old ? 1.1 : 1.02, 0.95), old ? "细长、骨感的头骨，头发剪得很短" : 'head', [0, 1.05, 0]);
      P(new THREE.SphereGeometry(0.62, 28, 14, 0, TAU, 0, Math.PI * (old ? 0.38 : 0.48)).scale(old ? 0.79 : 0.9, old ? 1.08 : 1.05, 0.98), old ? "剪短的头发" : "卷曲丰盈的头发", [0, old ? 1.1 : 1.08, -0.04]);
      P(new THREE.SphereGeometry(0.38, 20, 12).scale(1, old ? 0.95 : 0.8, 0.6), old ? "下颌，皮肤紧绷在上面" : "丰满的脸颊与下巴", [0, old ? 0.72 : 0.78, 0.2]);
      P(box(old ? 0.48 : 0.5, 0.09, 0.12, 0.04), old ? "沉重的眉骨" : "光滑的额头", [0, 1.2, 0.47]);
      for (const sx of [-1, 1]) {
        P(new THREE.SphereGeometry(0.07, 12, 8).scale(1.3, old ? 0.6 : 0.8, 0.6), old ? "深陷的眼睛，眼皮沉重" : 'eye', [sx * 0.18, 1.1, old ? 0.43 : 0.48]);
        P(box(0.08, 0.2, 0.12, 0.03), 'ear', [sx * (old ? 0.47 : 0.52), 1.05, 0]);
        if (old) P(new THREE.SphereGeometry(0.1, 12, 8).scale(1, 0.7, 0.7), "颧骨，突出于凹陷的脸颊之上", [sx * 0.3, 0.98, 0.38]);
      }
      // the nose: a wedge, hooked on the old man, straight down from the brow on the ideal head
      const nose = new THREE.Shape(old ? [[0, 0.22], [0.07, 0.1], [0.06, -0.12], [0, -0.14], [-0.02, 0.18]].map(([z, y]) => new THREE.Vector2(z, y)) : [[0, 0.22], [0.12, -0.12], [0, -0.13]].map(([z, y]) => new THREE.Vector2(z, y)));
      P(new THREE.ExtrudeGeometry(nose, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.05, 0, 0), old ? "细长的鹰钩鼻" : "挺直的鼻子", [0, 0.98, 0.5]);
      P(box(old ? 0.18 : 0.2, old ? 0.025 : 0.05, 0.06, 0.012), old ? "薄而紧抿的嘴" : "丰满的嘴唇", [0, 0.8, old ? 0.47 : 0.5]);
    };
    const vg = asm('veristic', t1, { title: work(42).title, sub: `${work(42).medium} · 约 ${M.PATR.cm} cm:写实主义,老年即美德` });
    bust(vg, true, 'paper', "贵族的头");
    const wg = asm('wrinkles', t1, { title: "皱纹", sub: "深深的纹路被保留下来,没有被抹平:象征阅历和庄重(gravitas)" });
    for (const [y, r] of [[1.36, 0.42], [1.3, 0.44], [1.42, 0.38]]) part(wg, new THREE.TorusGeometry(r, 0.016, 6, 24, 1.0).rotateZ(Math.PI / 2 - 0.5), { pal: 'red', tone: 'hi', name: "额头的皱纹", pos: [0, y - r * 0.85, 0.32] });
    for (const sx of [-1, 1]) {
      bone(wg, V(sx * 0.1, 0.98, 0.5), V(sx * 0.2, 0.74, 0.42), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "从鼻翼到嘴角的深深皱纹" });
      bone(wg, V(sx * 0.32, 0.9, 0.36), V(sx * 0.3, 0.66, 0.3), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "凹陷的面颊" });
      bone(wg, V(sx * 0.27, 1.14, 0.38), V(sx * 0.36, 1.08, 0.33), 0.014, 0.014, { pal: 'red', tone: 'hi', name: "眼角的鱼尾纹" });
    }
    const ig = asm('ideal', t2, { title: "理想化的头像", sub: "希腊古典时期:光滑、不显年龄,每个人都一样" });
    bust(ig, false, 'blue', "理想化的头像(如《持矛者》)");
    labels.push(mark('verism', () => V(X - 1.5, 2.6, 0)), mark('ideal', () => V(X + 1.5, 2.6, 0), 'axis'));
    ups.push(s => { const a = M.turn(s, 'patrician'); t1.rotation.y = 0.7 * Math.sin(a); t2.rotation.y = 0.7 * Math.sin(a); });
  }

  // ---------- 2.3 the Forum of Trajan: the column's frieze winding up it, and the basilica's plan beside ----------
  // the column (Lancaster): a cubic pedestal with a door (the tomb chamber of Trajan's ashes), a laurel-wreath torus base,
  // a shaft of 100 Roman feet about 3.7 m across, a Doric capital and the statue of Trajan on top; it stood in a small
  // court between two libraries (Greek and Latin), behind the Basilica Ulpia with its double aisles and two apses
  {
    const X = ST.trajan, Hs = M.TRAJ.m * 0.2, R = 3.7 / 2 * 0.2 * 1.15, Hp = 5.3 * 0.2;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "广场" });
    const cg = asm('column', root, { title: "图拉真纪功柱", sub: `${M.TRAJ.feet} 罗马尺(约 ${M.TRAJ.m} m),立在存放他骨灰的基座上` });
    part(cg, box(1.25, Hp, 1.25, 0.02), { pal: 'paper', tone: 'mid', name: "基座（图拉真的骨灰存放其中），刻有缴获的武器", pos: [X, Hp / 2, 0] });
    part(cg, box(0.3, 0.5, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "通往墓室的门，位于献词之下", pos: [X, 0.25, 0.63] });
    part(cg, box(0.7, 0.25, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "献词，用罗马大写字母刻成", pos: [X, Hp * 0.75, 0.63] });
    part(cg, new THREE.TorusGeometry(R * 1.05, 0.08, 10, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "柱身底部的月桂花环圆凸线脚", pos: [X, Hp + 0.08, 0] });
    part(cg, cyl(R, Hs, 32, R * 0.9), { pal: 'paper', tone: 'mid', name: "柱身（卡拉拉大理石鼓段，内有螺旋楼梯）", pos: [X, Hp + 0.16 + Hs / 2, 0] });
    part(cg, cyl(R * 1.1, 0.16, 32, R * 1.3), { pal: 'paper', tone: 'mid', name: "多立克柱头（圆盘形柱头）", pos: [X, Hp + 0.16 + Hs + 0.08, 0] });
    part(cg, box(R * 2.8, 0.12, R * 2.8, 0.01), { pal: 'paper', tone: 'mid', name: "柱头的方板", pos: [X, Hp + 0.16 + Hs + 0.22, 0] });
    part(cg, cyl(0.16, 0.25, 16), { pal: 'paper', tone: 'mid', name: "雕像的底座", pos: [X, Hp + Hs + 0.5, 0] });
    const st = mannequin(cg, { at: [X, Hp + Hs + 0.62, 0], s: 0.7, name: "图拉真雕像（现为圣彼得）" }); pose(st, { armL: 2.4, hip: 0.08 });
    const fg = asm('helix', root, { title: "饰带", sub: `长约 ${M.TRAJ.frieze} m,盘绕 ${M.TRAJ.turns} 圈:达契亚战争,${M.TRAJ.wars.join(' and ')} CE` });
    const helix = new THREE.Curve(); helix.getPoint = (t, out = V()) => { const r = R * (1 - 0.1 * t) + 0.03; return out.set(X + r * Math.cos(TAU * M.TRAJ.turns * t), Hp + 0.25 + (Hs - 0.2) * t, r * Math.sin(TAU * M.TRAJ.turns * t)); };
    const tube = new THREE.TubeGeometry(helix, M.TRAJ.turns * 24, 0.04, 6, false), full = tube.index.count, per = 6 * 6;
    const hm = part(fg, tube, { pal: 'red', tone: 'hi', name: "螺旋形饰带，连续叙事（每圈之间的带状面向上逐渐变宽）" }); hm.userData.home = null;
    const bg = asm('basilica', root, { title: "乌尔皮亚巴西利卡", sub: "一座两端各有一个后殿的大厅,位于广场与纪功柱之间" });
    part(bg, box(6, 0.12, 1.9, 0.02), { pal: 'blue', tone: 'mid', name: "乌尔比亚巴西利卡：中厅，地面铺着彩色大理石", pos: [X, 0.06, 2.9] });
    for (const sx of [-1, 1]) part(bg, cyl(0.95, 0.12, 24, 0.95).scale(0.75, 1, 1), { pal: 'blue', tone: 'mid', name: "后殿（法庭）", pos: [X + sx * 3.3, 0.06, 2.9] });
    const colAt = []; for (let i = 0; i < 16; i++) for (const z of [2.25, 2.5, 3.3, 3.55]) colAt.push([X - 2.8 + 5.6 * i / 15, 0.12 + 0.225, z]);
    const ci = new THREE.InstancedMesh(cyl(0.04, 0.45, 8), shadeMat('blue'), colAt.length); ci.userData = { tone: 0.6, baseTone: 0.6, part: "双侧廊的柱子", home: null, ex: V() }; bg.add(ci);
    const m4 = new THREE.Matrix4(); colAt.forEach((p, i) => { m4.makeTranslation(...p); ci.setMatrixAt(i, m4); });
    const lg = asm('libraries', root, { title: "两座图书馆", sub: "希腊文和拉丁文，分列圆柱两侧：读者在各自的露台上可以近看饰带" });
    for (const sx of [-1, 1]) part(lg, box(1.4, 1.0, 1.6, 0.02), { pal: 'paper', tone: 'lo', name: sx < 0 ? "希腊文图书馆" : "拉丁文图书馆", pos: [X + sx * 2.1, 0.5, -0.8] });
    let turns = 0;
    labels.push(mark('frieze', () => V(X + 1.0, Hp + Hs * 0.6, 0.4)), mark("乌尔皮亚巴西利卡", () => V(X + 4.4, 0.4, 2.9), 'axis'), mark('libraries', () => V(X - 2.1, 1.3, -0.8), 'axis'), { ...mark('', () => V(X - 2.2, Hp + Hs * 0.85, 0), 'board'), text: () => `第 ${turns} 圈,共 ${M.TRAJ.turns} 圈` });
    ups.push(s => { const f = M.frieze(M.U(s, 'trajan')); tube.setDrawRange(0, Math.round(f * full / per) * per); hm.visible = f > 0.002; turns = Math.floor(f * M.TRAJ.turns + 1e-6); });
  }

  // ---------- 2.3 the Code of Hammurabi: the god handing the king authority above, the laws filling the stone below ----------
  // the Louvre stele: a finger of basalt 2.25 m high, about 0.65 m wide at the foot and narrower at the rounded top; the
  // relief at the top shows Shamash enthroned on the right, flames at his shoulders, feet on the mountains, holding out the
  // rod and ring; Hammurabi stands on the left in his brimmed cap, hand raised to his mouth; the laws fill the rest in bands
  {
    const X = ST.hammurabi, g0 = turntable(root, X, { r: 1.5 }), H = M.CODE.m * 1.5, W0 = 0.98, W1 = 0.82, Dp = 0.6;
    const sg = asm('stele', g0, { title: "石碑", sub: `玄武岩,高 ${M.CODE.m} m;发现于苏萨,${M.CODE.found}` });
    const sh = new THREE.Shape(); sh.moveTo(-W0 / 2, 0); sh.lineTo(W0 / 2, 0); sh.lineTo(W1 / 2, H - W1 / 2); sh.absarc(0, H - W1 / 2, W1 / 2, 0, Math.PI, false); sh.lineTo(-W0 / 2, 0);
    part(sg, new THREE.ExtrudeGeometry(sh, { depth: Dp, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -Dp / 2), { pal: 'dark', tone: 'mid', name: "玄武岩石碑" });
    // a frame on the front face for the relief and the text
    const face = new THREE.Group(); face.position.z = Dp / 2 - 0.03; g0.add(face); const pan = { group: face, w: 1, h: 1 };
    const rg = asm('relief', g0, { title: "沙马什与汉谟拉比", sub: "太阳神端坐着,把权杖和圆环交给国王:法律属于诸神" });
    const y0 = H - 1.02, sham = person(0.17, y0 + 0.12, 0.88, { dir: -1, sit: true, dress: 'robe', arms: [[1.45, 0.25], [0.7, 1.1]], crown: 'cap' });
    sil(rg, pan, [...sham, ...[0, 1, 2].map(i => S2([[0.25 + 0.02 * i, y0 + 0.6 + 0.06 * i], [0.38, y0 + 0.66 + 0.05 * i], [0.27, y0 + 0.64 + 0.06 * i]])),
      S2([[0.12, y0 + 0.12], [0.36, y0 + 0.12], [0.36, y0 + 0.38], [0.12, y0 + 0.38]]), ...[0, 1, 2].map(i => circ(-0.02 + 0.07 * i, y0 + 0.09, 0.05, 0.035))], { pal: 'red', tone: 'hi', name: "沙马什，坐在形如神龛的王座上，肩上升起火焰，头戴正面表现的角冠，双脚踩在山上", d: 0.06 });
    sil(rg, pan, [circ(-0.04, y0 + 0.5, 0.045), seg([-0.04, y0 + 0.44], [-0.04, y0 + 0.36], 0.018)], { pal: 'red', tone: 'hi', name: "权杖与圆环(权威的象征)", d: 0.08 });
    sil(rg, pan, person(-0.24, y0 + 0.05, 0.86, { dir: 1, stride: 0.1, dress: 'robe', arms: [[1.0, 1.9], [0.5, 1.2]], crown: 'cap' }), { pal: 'paper', name: "汉谟拉比，站立，一手举到嘴前以示敬意", d: 0.06 });
    sil(rg, pan, [seg([-W1 / 2 + 0.04, y0 - 0.02], [W1 / 2 - 0.04, y0 - 0.02], 0.025)], { pal: 'ink', name: "浮雕的基准线", d: 0.02 });
    const lg = asm('laws', g0, { title: `法律:${M.CODE.laws}`, sub: "楔形文字,刻在浮雕下方并绕到背面:如果这样,就那样" });
    const lines = Array.from({ length: M.CODE.lines }, (_, i) => { const y = y0 - 0.15 - i * (y0 - 0.25) / M.CODE.lines, w = W0 - (W0 - W1) * y / (H - W1 / 2) - 0.14; const m = part(lg, box(w, 0.025, 0.02, 0.005), { pal: 'blue', tone: 'mid', name: "一行楔形文字", pos: [0, y, Dp / 2 + 0.01] }); m.userData.home = null; return m; });
    labels.push(mark("沙马什", () => V(X + 0.9, 0.2 + H - 0.4, 0.4)), mark("汉谟拉比", () => V(X - 0.9, 0.2 + H - 0.3, 0.4), 'axis'), mark('laws', () => V(X - 1.2, 1.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'hammurabi'), w = M.write(u); lines.forEach((m, i) => { m.visible = w * M.CODE.lines > i; }); g0.rotation.y = 0.45 * Math.sin(TAU * u); });
  }

  // ---------- 2.4 the Temple of Minerva at Veii: a high podium, stairs only at the front, Apollo on the ridge ----------
  {
    const X = ST.veii, Wt = 4, D = 5, P = 0.9, Hc = 1.5;
    ground(root, { at: [X, 0, 0], w: 9, d: 9, name: "地面" });
    const tg = asm('etemple', root, { title: "伊特鲁里亚神庙", sub: `后部有 ${M.VEII.cellas} 间神殿内室,深深的门廊,宽阔的屋檐(依据维特鲁威)` });
    part(tg, box(Wt, P, D, 0.02), { pal: 'paper', tone: 'mid', name: "高高的基座(凝灰岩)", pos: [X, P / 2, 0] });
    part(tg, box(Wt, Hc, D * 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "三间神殿内室(也许供奉密涅瓦和另外两位神)", pos: [X, P + Hc / 2, -D * 0.25] });
    for (const xx of [-1.33, 0, 1.33]) part(tg, box(0.5, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "一间神殿内室的门", pos: [X + xx, P + 0.45, 0.02] });
    for (const zz of [0.9, 2.1]) colonnade(tg, 4, { x0: X - Wt / 2 + 0.3, x1: X + Wt / 2 - 0.3, z: zz, y: P, h: Hc, r: 0.13, order: 'plain', name: "托斯卡纳柱(木制)" });
    gable(tg, { at: [X, P + Hc, 0], w: Wt + 1.0, d: D + 0.6, h: 0.9, pal: 'paper', name: "低而宽的陶土瓦屋顶" });
    const stg = asm('front', root, { title: "只有正面有台阶", sub: "神庙只朝一个方向:你要正面走近它" });
    for (let i = 0; i < 5; i++) part(stg, box(2.2, P * (i + 1) / 5, 0.25, 0.01), { pal: 'blue', tone: 'mid', name: "正面台阶", pos: [X, P * (i + 1) / 10, D / 2 + 0.125 + 0.25 * (4 - i)] });
    const ag = asm('apollo', root, { title: "维爱的阿波罗", sub: `陶土制成,高约 ${M.VEII.m} m,出自武尔卡之手:屋脊上的人像之一` });
    const ridge = P + Hc + 0.9, apollo = mannequin(ag, { at: [X, ridge, 0.6], s: 1.2, name: "阿波罗" }); flesh(apollo, { name: "阿波罗", hair: true }); paint(apollo.group, 'red');
    const others = [-1.4, 1.4].map(z => { const o = mannequin(tg, { at: [X, ridge, z + 0.3], s: 1.0, name: "屋脊上的另一位神(赫拉克勒斯、赫尔墨斯)" }); pose(o, {}); return o; });
    void others;
    labels.push(mark("屋脊上的阿波罗", () => V(X, ridge + 1.6, 0.6)), mark("正面台阶", () => V(X + 1.8, 0.4, D / 2 + 1.0), 'axis'), mark('podium', () => V(X - Wt / 2 - 0.8, 0.5, 1.5), 'axis'));
    ups.push(s => { const w = M.stride(M.U(s, 'veii')); pose(apollo, { armL: 0.5 + 0.2 * w, armR: 0.3 - 0.2 * w }); stepLeft(apollo, 0.3 + 0.08 * w); });
  }

  // ---------- 2.4 the Winged Victory of Samothrace: landing on a ship's prow, the wind pressing her drapery ----------
  // the Louvre figure as it survives: no head and no arms; she steps forward onto a warship's bow (grey Rhodian marble, its
  // two oar-boxes out at the sides), the right leg forward, the torso pitched ahead, the great wings swept back and up; the
  // thin chiton pressed wet against her front, the heavier mantle slipping from her hips and whipping out behind
  {
    const X = ST.nike;
    part(root, box(3, 0.5, 4, 0.03), { pal: 'base', tone: 'lo', name: "水池(她站在圣所的喷泉里)", pos: [X, 0.25, 0] });
    const pg = asm('prow', root, { title: "船首", sub: "来自罗得岛的灰色大理石:战舰的船头" });
    const hull = new THREE.Shape([[-0.75, 0], [0.75, 0], [0.62, 0.9], [-0.62, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(pg, new THREE.ExtrudeGeometry(hull, { depth: 2.2, bevelEnabled: false }).translate(0, 0.5, -1.3), { pal: 'dark', tone: 'mid', name: "船首，两侧斜起如同船体", pos: [X, 0, 0] });
    part(pg, new THREE.ConeGeometry(0.7, 1.2, 4, 1).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1.0, 0.62, 1), { pal: 'dark', tone: 'mid', name: "船头，指向前方", pos: [X, 0.95, 1.45] });
    for (const sx of [-1, 1]) part(pg, box(0.5, 0.35, 1.3, 0.03), { pal: 'dark', tone: 'mid', name: "船侧的桨箱（parexeiresia）", pos: [X + sx * 0.85, 1.2, 0.0] });
    part(pg, box(1.1, 0.2, 1.4, 0.03), { pal: 'dark', tone: 'mid', name: "她脚下的甲板基座", pos: [X, 1.5, -0.2] });
    const ng = asm('nike', root, { title: work(37).title, sub: `${work(37).medium} · 人像约 ${M.NIKE.m} m` });
    const m = mannequin(ng, { at: [X, 1.55, -0.2], s: 2.8, name: "尼刻(胜利女神)" });
    pose(m, { step: 0.3, armL: 0, armR: 0 }); m.chest.rotation.x = 0.18; flesh(m, { name: "尼刻(胜利女神)" });
    // no head, no arms: what survives
    m.neck.visible = false; m.arms.forEach(a => { a.el.visible = false; a.sh.scale.set(1, 0.35, 1); });
    const k = m.k;
    part(m.pelvis, cyl(0.26 * k, 0.95 * k, 22, 0.19 * k).scale(1, 1, 0.8), { pal: 'paper', tone: 'mid', name: "被风吹得紧贴双腿的希顿", pos: [0, -0.5 * k, 0.02 * k] }).userData.home = null;
    part(m.pelvis, new THREE.TorusGeometry(0.22 * k, 0.07 * k, 8, 24).rotateX(Math.PI / 2 - 0.3), { pal: 'paper', tone: 'mid', name: "从臀部滑落的披风", pos: [0, -0.12 * k, 0] }).userData.home = null;
    const tail = part(m.pelvis, new THREE.SphereGeometry(0.3 * k, 14, 10).scale(0.5, 1.4, 1.2), { pal: 'paper', tone: 'mid', name: "在身后飘扬的披风", pos: [0.18 * k, -0.6 * k, -0.32 * k] }); tail.userData.home = null;
    const wingShape = new THREE.Shape([[0, 0], [0.25, 0.35], [0.55, 1.05], [0.9, 1.55], [0.75, 1.0], [0.95, 0.85], [0.6, 0.45], [0.7, 0.2], [0.3, -0.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const wings = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 0.1 * k, 0.42 * k, -0.12 * k); m.chest.add(g);
      const w = part(g, new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: false }).rotateY(Math.PI / 2).scale(1, 1, 1), { pal: 'red', tone: 'hi', name: "向后上方扫起的翅膀" }); w.userData.home = null; g.scale.set(1, 1.3, 1.3); return g; });
    const ag = asm('wind', root, { title: "风", sub: "从正面看:风把衣褶向后吹,并使它湿漉漉地贴在她身上" });
    const arrows = [0, 1, 2].map(() => arrow(ag, 'blue', { r: 0.04, name: "海风" }));
    labels.push(mark('wings', () => V(X - 1.4, 5.0, -0.8)), mark('wind', () => V(X + 1.4, 2.5, 2.8), 'axis'), mark('prow', () => V(X + 1.3, 1.0, 1.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'nike'), w = M.wind(u);
      arrows.forEach((a, i) => { const t = M.frac(w + i / 3); setArrow(a, V(X + (i - 1) * 0.6, 2.4 + 0.5 * i, 3.8 - 2.2 * t), V(0, 0, -0.9), Math.sin(Math.PI * t)); });
      wings.forEach((g, i) => { g.rotation.set(-0.35, (i ? 1 : -1) * (0.35 + 0.05 * Math.sin(TAU * u)), 0); });
      tail.rotation.z = 0.08 * Math.sin(TAU * 3 * u);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
