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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "육지" }); };

// ---------- local helpers ----------
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "받침대" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a block on a panel, in any parent at the root's frame (art.js's patch always goes in the panel's own group)
function blk(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "넓이", d = 0.06, lift = 0.03 } = {}) {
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
function head(parent, { at = [0, 0, 0], s = 1, pal = 'paper', name = "머리" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, cyl(0.28 * s, 0.6 * s, 20), { pal, tone: 'mid', name: `${name}: 목`, pos: [0, 0.3 * s, 0] });
  part(g, new THREE.SphereGeometry(0.55 * s, 28, 20).scale(0.85, 1.05, 0.95), { pal, tone: 'mid', name, pos: [0, 1.05 * s, 0] });
  part(g, box(0.14 * s, 0.32 * s, 0.22 * s, 0.04 * s), { pal, tone: 'mid', name: `${name}: 코`, pos: [0, 1.0 * s, 0.55 * s] });
  for (const sx of [-1, 1]) part(g, box(0.08 * s, 0.22 * s, 0.14 * s, 0.03 * s), { pal, tone: 'mid', name: `${name}: 귀`, pos: [sx * 0.47 * s, 1.05 * s, 0] });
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
function sil(parent, pan, shapes, { pal = 'paper', tone = 'mid', name = "인물", d = 0.05, lift = 0.03, ex = [0, 0, 0.3] } = {}) {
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
function flesh(m, { pal = 'paper', name = "인물", hair = false, feet = true } = {}) {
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
    labels.push(...M.REGION.map(R => ({ ...mark('', () => map.P(...R.at, 0.6), 'axis'), text: () => `${R.name}: ${R.works.length} 중 ${R.works.filter(n => work(n).y[0] <= year).length}` })),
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
    ground(root, { at: [X, 0, 0], w: 13, d: 10, name: "우루크 평원" });
    const zg = asm('ziggurat', root, { title: "지구라트", sub: `진흙 벽돌, 높이 약 ${M.ZIG.m} m` });
    const courses = Array.from({ length: n }, (_, i) => { const t = i / n, m = part(zg, box(W - 0.6 * t, H / n, D - 0.6 * t, 0.02), { pal: 'paper', tone: 'mid', name: "진흙 벽돌 켜(기울어진 벽)", pos: [X, 0, -0.2] }); m.userData.home = null; return { m, y: H * i / n }; });
    // buttresses down the sloping faces, shown as the mound finishes rising
    const butt = [];
    for (const [nx, nz, len] of [[1, 0, D], [-1, 0, D], [0, 1, W], [0, -1, W]]) for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7 - 0.5, b = part(zg, box(nx ? 0.18 : 0.3, H, nx ? 0.3 : 0.18, 0.02), { pal: 'paper', tone: 'lo', name: "경사진 벽의 버트레스", pos: [X + nx * (W / 2 - 0.15) + (nx ? 0 : t * (len - 0.6)), H / 2, -0.2 + nz * (D / 2 - 0.15) + (nz ? 0 : t * (len - 0.6))], rot: [nz * 0.08, 0, -nx * 0.08] });
      if (nx === 0 && nz === 1 && Math.abs(t) > 0.2 && t > 0) { b.visible = false; continue; }
      b.userData.home = null; butt.push(b);
    }
    const tg = asm('temple', root, { title: "백색 신전", sub: `${M.ZIG.god}을 위해 회칠한 진흙 벽돌` });
    const temple = new THREE.Group(); temple.position.set(X - 0.4, H, -0.9); tg.add(temple);
    part(temple, box(3.6, 1.2, 1.7, 0.03), { pal: 'red', tone: 'hi', name: "백색 신전(하늘의 신을 모신 성소)", pos: [0, 0.6, 0] });
    for (let i = 0; i < 9; i++) for (const sz of [-1, 1]) part(temple, box(0.16, 1.2, 0.1, 0.01), { pal: 'red', tone: 'hi', name: "신전 벽의 버트레스와 오목한 부분", pos: [-1.6 + 0.4 * i, 0.6, sz * 0.88] });
    for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) part(temple, box(0.1, 1.2, 0.16, 0.01), { pal: 'red', tone: 'hi', name: "신전 벽의 버트레스와 오목한 부분", pos: [sx * 1.83, 0.6, -0.6 + 0.4 * i] });
    for (const x of [-0.8, 0.8]) part(temple, box(0.36, 0.7, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "출입구(긴 변에 여러 개: 신에게 간접적으로 다가감)", pos: [x, 0.35, 0.93] });
    temple.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const path = [V(X + 3.8, 0.05, 2.9), V(X + 0.6, H + 0.05, 2.9), V(X - 1.8, H + 0.05, 2.0), V(X - 1.8, H + 0.05, 0.5), V(X - 1.2, H + 0.05, 0.05)];
    const cg = asm('climb', root, { title: "꺾인 축의 접근로", sub: "올라가는 길이 꺾여 있어서 성소를 정면에서 볼 수 없다" });
    const legs = path.slice(1).map(() => { const r = rod(cg, { r: 0.05, pal: 'blue', name: "올라가는 길(꺾인 축)" }); r.userData.home = null; return r; });
    for (let i = 0; i < 9; i++) part(zg, box(0.3, 0.1, 0.8, 0.01), { pal: 'base', tone: 'lo', name: "계단", pos: [X + 3.6 - 0.36 * i, H * (i + 0.5) / 9, 2.9] });
    const walker = pawn(cg, { pal: 'blue', name: "올라가는 사제", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("백색 신전", () => V(X - 0.4, H + 1.8, -0.9)), mark("꺾인 축", () => V(X - 2.6, H + 0.4, 1.4), 'axis'), mark('ziggurat', () => V(X + 3.6, H * 0.5, -2.4), 'axis'));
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
    const pan = panel(root, { at: [X, 0, 0], w: 2.6, h: 4, frame: 0, pal: 'dark', name: "그레이와케 팔레트(뒷면)" });
    pan.face.visible = false;
    const L = (u, v) => uv(pan, u, v);
    const slab = new THREE.Shape(); slab.moveTo(...L(0.1, 0)); slab.lineTo(...L(0.9, 0)); slab.quadraticCurveTo(...L(1.0, 0.0), ...L(1.0, 0.12));
    slab.lineTo(...L(1.0, 0.86)); slab.quadraticCurveTo(...L(1.0, 1.0), ...L(0.82, 1.0)); slab.lineTo(...L(0.18, 1.0)); slab.quadraticCurveTo(...L(0, 1.0), ...L(0, 0.86)); slab.lineTo(...L(0, 0.12)); slab.quadraticCurveTo(...L(0, 0), ...L(0.1, 0));
    part(pan.group, new THREE.ExtrudeGeometry(slab, { depth: 0.1, bevelEnabled: false }), { pal: 'dark', tone: 'mid', name: "그레이와케 팔레트(뒷면)", pos: [0, 0, -0.07] });
    const rg = asm('registers', root, { title: "단(段)", sub: "지면선이 있는 가로 띠로, 순서대로 읽는다" });
    for (const v of [0.27, 0.8]) sil(rg, pan, [seg(L(0.05, v), L(0.95, v), 0.05)], { pal: 'ink', name: "한 단의 지면선", d: 0.03 });
    // top: two Bat heads (a cow's face, frontal, with curling horns) and the serekh between them
    for (const u of [0.15, 0.85]) sil(rg, pan, [circ(...L(u, 0.885), 0.2, 0.17), seg(L(u - 0.03, 0.85), L(u, 0.815), 0.16, 0.08), seg(L(u - 0.07, 0.93), L(u - 0.12, 0.98), 0.07, 0.04), seg(L(u + 0.07, 0.93), L(u + 0.12, 0.98), 0.07, 0.04)], { pal: 'base', name: "소 머리를 한 여신 바트" });
    sil(rg, pan, [S2([L(0.42, 0.83), L(0.58, 0.83), L(0.58, 0.95), L(0.42, 0.95)])], { pal: 'base', name: "세레크: 왕의 이름, 메기와 끌(나르메르), 궁전 정면 안에" });
    // the sandal-bearer: small, behind the king, on his own short ground line
    sil(rg, pan, [...person(...L(0.1, 0.56), 0.6, { dir: 1, arms: [[0.5, 0.6], [-0.1, 0]] }), seg(L(0.03, 0.555), L(0.18, 0.555), 0.03)], { pal: 'base', name: "왕 뒤의 작은 샌들 시종" });
    // Horus the falcon on the papyrus clump (the conquered Delta), a rope through the nose of a head
    sil(rg, pan, [circ(...L(0.74, 0.7), 0.13, 0.1), circ(...L(0.79, 0.74), 0.06), S2([L(0.68, 0.69), L(0.6, 0.66), L(0.7, 0.67)]), S2([L(0.62, 0.62), L(0.86, 0.62), L(0.82, 0.66), L(0.66, 0.66)]),
      ...[0.64, 0.68, 0.72, 0.76, 0.8, 0.84].map(u => seg(L(u, 0.62), L(u + 0.01, 0.645), 0.025)), seg(L(0.68, 0.69), L(0.62, 0.6), 0.02)], { pal: 'base', name: "파피루스 땅 위의 매, 호루스" });
    sil(rg, pan, [circ(...L(0.67, 0.585), 0.08, 0.06)], { pal: 'base', name: "밧줄에 묶인 정복된 땅의 머리" });
    // bottom register: two fallen enemies, sprawled
    for (const [u, f] of [[0.3, 1], [0.7, -1]]) sil(rg, pan, [circ(...L(u - f * 0.17, 0.2), 0.1), S2([L(u - f * 0.12, 0.16), L(u + f * 0.06, 0.19), L(u + f * 0.06, 0.12), L(u - f * 0.12, 0.1)]), seg(L(u + f * 0.06, 0.15), L(u + f * 0.2, 0.08), 0.08, 0.05), seg(L(u + f * 0.06, 0.13), L(u + f * 0.18, 0.18), 0.07, 0.05), seg(L(u - f * 0.08, 0.17), L(u - f * 0.02, 0.24), 0.05)], { pal: 'base', name: "맨 아래 단: 쓰러진 적" });
    // the king: the largest figure, in the white crown and bull's tail, his left hand in the enemy's hair
    const ng = asm('narmer', root, { title: "나르메르", sub: "왕이 다른 모든 이보다 크다. 위계에 따른 크기." });
    const king = person(...L(0.38, 0.28), 1.95, { dir: 1, stride: 0.75, arms: [[1.0, 0.25], [-2.3, -1.3]], crown: 'white' });
    sil(ng, pan, king, { pal: 'red', tone: 'hi', name: "나르메르, 상이집트의 흰 왕관을 쓰고 있다", d: 0.08 });
    const mace = rod(ng, { r: 0.035, pal: 'red', name: "치켜든 철퇴" }); mace.userData.home = null;
    const head = dot(ng, { r: 0.1, pal: 'red', name: "철퇴 머리" }); head.userData.home = null;
    const eg = asm('enemy', root, { title: "적", sub: "무릎 꿇고 머리채를 잡혔으며, 왕 키의 삼분의 일이다" });
    sil(eg, pan, person(...L(0.62, 0.28), 1.25, { dir: -1, kneel: true, dress: 'nude', arms: [[0.6, 0.6], [0.2, 0.4]] }), { pal: 'blue', name: "무릎 꿇은 적", d: 0.07 });
    labels.push(mark("나르메르", () => pan.P(0.2, 0.74, 0.3)), mark('enemy', () => pan.P(0.92, 0.42, 0.3)), mark('register', () => pan.P(1.06, 0.27, 0.1), 'axis'), mark("호루스", () => pan.P(0.9, 0.72, 0.2), 'axis'));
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
    const fg = asm('votive', g0, { title: `에슈눈나의 봉헌 인물상: 매장 유물 중 ${M.VOTIVE.n}점`, sub: `석고, 조개껍데기, 검은 석회암. 가장 큰 것은 높이 약 ${M.VOTIVE.tallest} cm` });
    const eg = asm('eyes', g0, { title: "눈", sub: "조개껍데기와 검은 석회암으로 만든 크게 뜬 눈: 끝없는 기도 중" });
    M.VH.forEach((h0, i) => {
      const row = i < 4 ? 0 : i < 8 ? 1 : 2, col = i % 4, x = (col - 1.5) * 1.05 + (row % 2) * 0.3, z = -0.9 + row * 0.9, h = 2.6 * h0, k = h / 2.6, man = i % 3 !== 2;
      const p = (nm, geo, pos, pal = 'paper') => part(fg, geo, { pal, tone: 'mid', name: nm, pos: [x + pos[0], pos[1], z + pos[2]] });
      p("염기", cyl(0.28 * k, 0.1 * k, 16), [0, 0.05 * k, 0], 'base');
      p(man ? "치마(양털 킬트)" : "발까지 내려오는 관복", cyl(0.36 * k, (man ? 1.05 : 1.45) * k, 22, 0.26 * k).scale(1, 1, 0.8), [0, (man ? 0.62 : 0.82) * k, 0]);
      if (man) { p("발과 다리", box(0.36 * k, 0.12 * k, 0.24 * k, 0.03 * k), [0, 0.13 * k, 0.04 * k]); p("술이 달린 치마 단", new THREE.TorusGeometry(0.35 * k, 0.04 * k, 6, 22).rotateX(Math.PI / 2).scale(1, 1, 0.8), [0, 0.13 * k, 0]); }
      p("몸, 가슴 앞에 모은 손", lathe([[0.001, 1.1 * k], [0.27 * k, 1.1 * k], [0.25 * k, 1.5 * k], [0.32 * k, 1.85 * k], [0.12 * k, 1.95 * k], [0.001, 1.96 * k]], 0.62, 20), [0, 0, 0]);
      for (const sx of [-1, 1]) bone(fg, V(x + sx * 0.28 * k, 1.82 * k, z), V(x + sx * 0.08 * k, 1.58 * k, z + 0.22 * k), 0.06 * k, 0.05 * k, { pal: 'paper', name: "가슴으로 굽힌 팔" });
      p("잔을 든 맞잡은 손", cyl(0.07 * k, 0.12 * k, 12), [0, 1.6 * k, 0.24 * k]);
      const hr = 0.17 * k + 0.04, hy = 2.0 * k + hr;
      p("머리", new THREE.SphereGeometry(hr, 18, 12).scale(0.9, 1.05, 0.9), [0, hy, 0]);
      p(man ? "가운데 가르마를 탄 긴 머리" : "묶은 머리", new THREE.SphereGeometry(hr * 1.06, 18, 10, 0, TAU, 0, Math.PI * 0.55), [0, hy + hr * 0.08, -hr * 0.06], 'dark');
      if (man) p("말린 줄로 늘어선 긴 수염", box(hr * 1.3, hr * 1.2, hr * 0.5, hr * 0.15), [0, hy - hr * 1.0, hr * 0.45], 'dark');
      for (const sx of [-1, 1]) part(eg, new THREE.SphereGeometry(hr * 0.3, 14, 10).scale(1, 1, 0.6), { pal: 'red', tone: 'hi', name: "상감한 눈", pos: [x + sx * hr * 0.38, hy + hr * 0.12, z + hr * 0.8], ex: [0, 0, 0.4] });
    });
    labels.push(mark('eyes', () => V(X - 1.6, 3.3, 0)), mark('tallest', () => V(X - 1.6, 0.5, 1.4), 'axis'));
    ups.push(s => { g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'votive')); });
  }

  // ---------- 2.1 the Seated scribe: cross-legged, alert, a papyrus across his lap ----------
  // the Louvre figure's build: legs crossed flat under a taut kilt, a soft belly and broad shoulders, the head up under a
  // close cap of hair, inlaid eyes; the left hand holds the roll, the right (its brush lost) poised over the sheet
  {
    const X = ST.scribe, g0 = turntable(root, X, { r: 1.5 });
    const sg = asm('scribe', g0, { title: work(15).title, sub: `${work(15).medium} · 높이 ${M.SCRIBE.cm} cm` });
    const p = (nm, geo, pos, pal = 'paper') => part(sg, geo, { pal, tone: 'mid', name: nm, pos });
    p("염기", cyl(0.78, 0.14, 40).scale(1, 1, 0.78), [0, 0.07, 0.05], 'base');
    p("킬트 아래 교차해 팽팽히 뻗은 다리", cyl(0.72, 0.3, 40, 0.66).scale(1, 1, 0.66), [0, 0.29, 0.1]);
    for (const sx of [-1, 1]) p("무릎", new THREE.SphereGeometry(0.17, 16, 10).scale(1, 0.8, 1), [sx * 0.56, 0.32, 0.22]);
    p("몸: 부드러운 배, 넓은 어깨(노동자가 아니라 지위 높은 사람)", lathe([[0.001, 0.42], [0.3, 0.44], [0.34, 0.66], [0.33, 0.9], [0.37, 1.12], [0.42, 1.28], [0.3, 1.38], [0.001, 1.4]], 0.6), [0, 0, -0.02]);
    p("목", cyl(0.12, 0.2, 16), [0, 1.48, -0.02]);
    const hd = new THREE.Group(); hd.position.set(0, 1.74, 0); sg.add(hd);
    part(hd, new THREE.SphereGeometry(0.21, 24, 16).scale(0.9, 1.08, 1), { pal: 'paper', tone: 'mid', name: "머리" });
    part(hd, new THREE.SphereGeometry(0.225, 24, 12, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.05, 1.02), { pal: 'dark', tone: 'mid', name: "짧게 깎은 머리(검게 칠함)", pos: [0, 0.02, -0.02] });
    part(hd, box(0.05, 0.08, 0.07, 0.015), { pal: 'paper', tone: 'mid', name: "코", pos: [0, -0.02, 0.2] });
    for (const sx of [-1, 1]) {
      part(hd, box(0.05, 0.1, 0.07, 0.02), { pal: 'paper', tone: 'mid', name: "귀", pos: [sx * 0.2, 0, 0] });
      part(hd, new THREE.SphereGeometry(0.035, 12, 8), { pal: 'red', tone: 'hi', name: "상감한 눈(구리에 박은 수정)", pos: [sx * 0.075, 0.04, 0.17] });
    }
    const S = (x, y, z) => V(x, y, z);
    for (const sx of [-1, 1]) {
      const sh = S(sx * 0.37, 1.27, -0.02), el = S(sx * 0.42, 0.8, 0.12), hand = sx > 0 ? S(0.28, 0.58, 0.46) : S(-0.12, 0.62, 0.5);
      bone(sg, sh, el, 0.1, 0.075, { name: "윗팔" }); bone(sg, el, hand, 0.075, 0.055, { name: "허벅지에 얹은 팔뚝" });
      p(sx > 0 ? "두루마리를 든 왼손" : "쓸 준비를 한 오른손(붓은 사라짐)", new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.7, 1.3), hand.toArray());
    }
    const pg = asm('scroll', g0, { title: "파피루스", sub: "무릎 위에 펼쳐 놓아 쓸 준비가 되어 있다" });
    part(pg, box(0.8, 0.03, 0.34, 0.01), { pal: 'blue', tone: 'mid', name: "펼친 파피루스", pos: [0.02, 0.46, 0.34], ex: [0, 0.3, 0.4] });
    part(pg, cyl(0.06, 0.36, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "그의 왼손에 든 두루마리", pos: [0.36, 0.5, 0.34], ex: [0, 0.3, 0.4] });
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
    part(root, cyl(2.8, 0.2, 48), { pal: 'base', tone: 'lo', name: "받침대", pos: [X, 0.1, 0] });
    const g0 = new THREE.Group(); g0.position.set(X, 0.2, 0); root.add(g0);
    const bg = asm('box', g0, { title: work(16).title.replace(/ from.*/, ''), sub: `${M.UR.h} × ${M.UR.l} cm · ${M.UR.found}년 발견` });
    const end = S2([[-D / 2, 0], [D / 2, 0], [Dt / 2, H], [-Dt / 2, H]]);
    part(bg, new THREE.ExtrudeGeometry(end, { depth: Lx, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-Lx / 2, 0, 0), { pal: 'blue', tone: 'mid', name: "바탕에 청금석을 상감한 나무 상자" });
    const kg = asm('king', g0, { title: "왕", sub: "맨 위 단은 더 크다. 그의 머리가 틀을 깨고 나온다" });
    const rgg = asm('figures', g0, { title: "단(段)", sub: `각 면에 ${M.UR.registers}단, 아래에서 위로 읽는다` });
    const rh = S / M.UR.registers, k = rh * 0.82;
    for (const side of [1, -1]) {
      // the face of one long side, leaning in: x along the box, y up the slope, z out of it
      const f = new THREE.Group(); f.position.set(0, 0, side * D / 2); f.rotation.set(-tilt * 1, side > 0 ? 0 : Math.PI, 0, 'YXZ'); g0.add(f);
      const pan = { group: f, w: 1, h: 1 }, war = side > 0, sh = [];
      for (let r = 0; r <= M.UR.registers; r++) sh.push(seg([-Lx / 2, r * rh], [Lx / 2, r * rh], 0.05));
      sil(rgg, pan, sh, { pal: 'paper', name: "단 사이의 조개껍데기와 붉은 석회암 테두리", d: 0.02, lift: 0 });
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
      sil(rgg, pan, row, { pal: 'paper', name: war ? "전쟁 면: 전차, 보병, 포로" : "평화 면: 짐꾼, 가축, 연회", d: 0.04 });
      sil(kg, pan, person(war ? -0.15 : -Lx / 2 + 0.3, y(2), rh * 1.12, war ? { dir: 1, dress: 'robe', arms: [[0.3, 0.6], [-0.1, 0]] } : { dir: -1, sit: true, dress: 'robe', arms: [[1.3, 0.8], [0.3, 0.6]] }), { pal: 'red', tone: 'hi', name: war ? "포로들 사이에 서 있는 왕" : "연회에 앉아 있는 왕", d: 0.06, ex: [0, 0.3, side * 0.3] });
    }
    let side = "전쟁";
    labels.push({ ...mark('', () => V(X, H + 1.0, 0), 'board'), text: () => `${side} side` }, mark('king', () => V(X, H + 0.45, 0.8)));
    ups.push(s => { const u = M.U(s, 'ur'); g0.rotation.y = M.urTurn(u) - 0.25; side = Math.cos(M.urTurn(u)) > 0 ? "전쟁" : "평화"; });
  }

  // ---------- 2.1 Giza: the three pyramids rising in the order they were built, and the Sphinx ----------
  // the plateau's plan (metres, x east, z south; Lehner): Khufu's pyramid with its three queens' pyramids on the east and
  // mastaba fields to west and east; Khafre's to the southwest, its causeway running down to the valley temple beside the
  // Sphinx; Menkaure's beyond, with three queens' pyramids on its south; a mortuary temple on each pyramid's east face
  {
    const X = ST.giza, k = 0.022, P = (x, z) => [X + x * k, z * k];
    ground(root, { at: [X - 5, 0, 6], w: 22, d: 22, name: "기자 고원" });
    const pyr = M.PYR.map(p => {
      const g = asm(p.key, root, { title: `${p.name}의 피라미드`, sub: `높이 약 ${p.h} m, 한 변 ${p.b} m, 건립 당시 기준` });
      const m = part(g, new THREE.ConeGeometry(p.b * k / Math.SQRT2, p.h * k, 4, 1).rotateY(Math.PI / 4), { pal: p.key === 'khufu' ? 'red' : 'paper', tone: p.key === 'khufu' ? 'hi' : 'mid', name: `${p.name}의 피라미드`, pos: [X + p.at[0] * k, 0, p.at[1] * k] });
      m.userData.home = null;
      const [tx, tz] = P(p.at[0] + p.b / 2 + 25, p.at[1]);
      part(g, box(40 * k, 6 * k, 50 * k, 0.01), { pal: 'paper', tone: 'lo', name: `${p.name}의 장제전`, pos: [tx, 3 * k, tz] });
      return { p, m, g };
    });
    // queens' pyramids, causeways and the mastaba fields of the officials (instanced)
    const qg = pyr[0].g;
    const others = [];
    for (const z of [-60, 0, 60]) others.push(part(qg, new THREE.ConeGeometry(46 * k / Math.SQRT2, 30 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "왕비의 피라미드(쿠푸의 왕비들)", pos: [X + 160 * k, 15 * k, z * k] }));
    const mg = pyr[2].g;
    for (const x of [-570, -520, -470]) others.push(part(mg, new THREE.ConeGeometry(36 * k / Math.SQRT2, 20 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "왕비의 피라미드(멘카우라의 왕비들)", pos: [X + x * k, 10 * k, 720 * k] }));
    const kg = pyr[1].g;
    const A = V(...[P(-260 + 108 + 50, 330)[0], 0.05, P(0, 330)[1]]), B = V(X + 90 * k, 0.05, 400 * k);
    between(kg, A, B, { w: 10 * k * 1.5, h: 0.08, pal: 'base', tone: 'lo', name: "카프레 장제전에서 계곡 신전으로 내려가는 둑길" });
    part(kg, box(45 * k, 8 * k, 45 * k, 0.01), { pal: 'paper', tone: 'lo', name: "카프레의 계곡 신전", pos: [X + 90 * k, 4 * k, 420 * k] });
    const mast = new THREE.InstancedMesh(box(22 * k, 7 * k, 10 * k, 0.005), shadeMat('base'), 60);
    mast.userData = { tone: 0.4, baseTone: 0.4, part: "마스타바: 궁정 사람과 관리의 무덤", home: null, ex: V() }; root.add(mast);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { m4.makeTranslation(X + (-250 + 30 * j) * k, 3.5 * k, (-150 + 30 * i) * k); mast.setMatrixAt(n++, m4); m4.makeTranslation(X + (210 + 30 * j) * k, 3.5 * k, (-130 + 30 * i) * k); mast.setMatrixAt(n++, m4); }
    // the Sphinx: a lion's body crouching, forepaws out to the east, the king's head in the nemes headcloth
    const sg = asm('sphinx', root, { title: "대 스핑크스", sub: `길이 약 ${M.SPHINX.l} m, 높이 ${M.SPHINX.h} m, 암반을 깎아 만들었다` });
    const sx = X + 115 * k, sz = 390 * k, s = M.SPHINX.l * k;
    part(sg, box(s * 0.62, s * 0.17, s * 0.2, 0.03), { pal: 'blue', tone: 'mid', name: "스핑크스의 몸(사자)", pos: [sx - s * 0.12, s * 0.085, sz] });
    part(sg, new THREE.SphereGeometry(s * 0.12, 14, 10).scale(1.3, 0.9, 1), { pal: 'blue', tone: 'mid', name: "엉덩이", pos: [sx - s * 0.38, s * 0.1, sz] });
    for (const dz of [-1, 1]) part(sg, box(s * 0.32, s * 0.06, s * 0.06, 0.02), { pal: 'blue', tone: 'mid', name: "동쪽으로 뻗은 앞발", pos: [sx + s * 0.32, s * 0.03, sz + dz * s * 0.06] });
    part(sg, box(s * 0.14, s * 0.2, s * 0.16, 0.03), { pal: 'blue', tone: 'mid', name: "가슴과 목", pos: [sx + s * 0.16, s * 0.16, sz] });
    part(sg, box(s * 0.1, s * 0.12, s * 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "스핑크스의 머리(네메스 두건을 쓴 왕)", pos: [sx + s * 0.2, s * 0.32, sz] });
    part(sg, new THREE.ConeGeometry(s * 0.1, s * 0.16, 4).rotateY(Math.PI / 4), { pal: 'blue', tone: 'mid', name: "네메스 두건", pos: [sx + s * 0.18, s * 0.31, sz] });
    labels.push(...pyr.map(({ p, m }) => mark(p.name, () => m.visible ? V(m.position.x, p.h * k * m.scale.y + 0.6, m.position.z) : null)), mark("스핑크스", () => V(sx, 1.3, sz)), mark("왕비의 피라미드", () => V(X + 160 * k, 1.2, -1.6), 'axis'));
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
    const bg = asm('pair', g0, { title: work(18).title, sub: `${work(18).medium} · 높이 ${M.MENK.cm} cm` });
    part(bg, box(1.9, 2.15, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "뒤쪽 판: 인물들은 돌덩이를 떠나지 않는다", pos: [0, 1.28, -0.36] });
    part(bg, box(1.9, 0.22, 1.1, 0.03), { pal: 'base', tone: 'lo', name: "받침(미완성으로 남겼다)", pos: [0, 0.11, 0.05] });
    const king = mannequin(bg, { at: [-0.4, 0.17, 0], s: 2.65, name: "멘카우라" }); pose(king, {}); stepLeft(king, 0.28);
    flesh(king, { name: "멘카우라" }); const k = king.k;
    king.arms.forEach(a => { a.sh.rotation.z = (a === king.arms[0] ? -1 : 1) * 0.02; part(a.el, cyl(0.03 * k, 0.12 * k, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "원통을 쥔 주먹", pos: [0, -0.33 * k, 0] }).userData.home = null; });
    const nemes = new THREE.Shape([[-0.13, 0.22], [0.13, 0.22], [0.2, -0.05], [0.15, -0.3], [-0.15, -0.3], [-0.2, -0.05]].map(([x, y]) => new THREE.Vector2(x * k, y * k)));
    part(king.neck, new THREE.ExtrudeGeometry(nemes, { depth: 0.15 * k, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "네메스 두건", pos: [0, 0.1 * k, -0.13 * k] }).userData.home = null;
    for (const sx of [-1, 1]) part(king.neck, box(0.06 * k, 0.22 * k, 0.03 * k, 0.01 * k), { pal: 'paper', tone: 'mid', name: "네메스의 늘어진 자락", pos: [sx * 0.1 * k, -0.02 * k, 0.08 * k] }).userData.home = null;
    part(king.neck, box(0.05 * k, 0.11 * k, 0.05 * k, 0.015 * k), { pal: 'paper', tone: 'mid', name: "가짜 수염(왕권의 상징)", pos: [0, 0.0, 0.07 * k] }).userData.home = null;
    part(king.pelvis, cyl(0.25 * k, 0.3 * k, 22, 0.2 * k).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "주름 잡힌 킬트(셴디트)", pos: [0, -0.12 * k, 0.01 * k] }).userData.home = null;
    paint(king.legs[1].hip, 'red');
    const qg = asm('queen', g0, { title: "왕비", sub: "왕을 감싼 팔: 한 쌍이자 하나의 왕조" });
    const queen = mannequin(qg, { at: [0.42, 0.17, 0], s: 2.45, name: "왕비" }); pose(queen, {}); stepLeft(queen, 0.08);
    flesh(queen, { name: "왕비" }); const q = queen.k;
    part(queen.pelvis, cyl(0.15 * q, 1.0 * q, 22, 0.19 * q).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "몸에 달라붙는 원통형 드레스", pos: [0, -0.48 * q, 0] }).userData.home = null;
    part(queen.neck, new THREE.SphereGeometry(0.135 * q, 18, 12).scale(1, 1.1, 0.95), { pal: 'paper', tone: 'mid', name: "긴 삼분할 가발", pos: [0, 0.14 * q, -0.025 * q] }).userData.home = null;
    for (const sx of [-1, 1]) part(queen.neck, box(0.09 * q, 0.3 * q, 0.05 * q, 0.02 * q), { pal: 'paper', tone: 'mid', name: "가발의 늘어진 자락", pos: [sx * 0.1 * q, 0.0, 0.06 * q] }).userData.home = null;
    queen.arms[0].sh.rotation.set(0.25, 0, -0.75); queen.arms[0].el.rotation.x = -0.15;
    queen.arms[1].sh.rotation.set(-0.5, 0, 0.1); queen.arms[1].el.rotation.set(-0.9, 0, 0); queen.arms[1].sh.rotation.y = 0.9;
    paint(queen.arms[0].sh, 'blue');
    labels.push(mark("왼발을 앞으로", () => king.legs[1].knee.getWorldPosition(T1).add(V(-0.7, -0.4, 0.4))), mark('embrace', () => queen.arms[0].el.getWorldPosition(T2).add(V(0.2, 0.3, 0.3))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'menkaura')); });
  }

  // ---------- 2.1 the Hypostyle Hall at Karnak: tall columns down the middle, a raised roof, the clerestory ----------
  {
    const X = ST.karnak, k = 0.15, T = M.KARNAK.tall * k, S = M.KARNAK.short * k, D = M.KARNAK.d * k;
    ground(root, { at: [X, 0, 0], w: M.KARNAK.w * k + 1.5, d: D + 2, name: "홀의 바닥" });
    const cg = asm('columns', root, { title: `기둥 ${M.KARNAK.cols}개, ${M.KARNAK.rows}줄`, sub: `가운데 ${M.KARNAK.nave}개는 약 ${M.KARNAK.tall} m, 나머지는 약 ${M.KARNAK.short} m` });
    for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) {
      const z = -D / 2 + 0.6 + j * (D - 1.2) / 5;
      part(cg, cyl(0.42, T - 0.4, 20, 0.36), { pal: 'paper', tone: 'mid', name: `가운데 기둥, 약 ${M.KARNAK.tall} m (활짝 핀 파피루스 주두)`, pos: [X + sx * 0.9, (T - 0.4) / 2, z] });
      part(cg, cyl(0.42, 0.4, 20, 0.7), { pal: 'paper', tone: 'mid', name: "활짝 핀 파피루스 주두", pos: [X + sx * 0.9, T - 0.2, z] });
    }
    // 14 rows of shorter columns, nine deep, less the four ends next to the nave where the clerestory walls stand: 122
    for (const sx of [-1, 1]) for (let r = 0; r < 7; r++) for (let j = 0; j < 9; j++) {
      if (r === 0 && (j === 0 || j === 8)) continue;
      part(cg, cyl(0.3, S - 0.45, 16, 0.26), { pal: 'paper', tone: 'lo', name: `측면 기둥, 약 ${M.KARNAK.short} m`, pos: [X + sx * (2.0 + 0.82 * r), (S - 0.45) / 2, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
      part(cg, cyl(0.26, 0.45, 12, 0.14), { pal: 'paper', tone: 'lo', name: "닫힌 파피루스 봉오리 주두", pos: [X + sx * (2.0 + 0.82 * r), S - 0.225, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
    }
    const rg = asm('roofs', root, { title: "지붕", sub: "가운데가 양옆보다 높다" });
    const roofs = [part(rg, box(3.2, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "높은 가운데 지붕", pos: [X, T + 0.1, 0], ex: [0, 1, 0] }),
      ...[-1, 1].map(sx => part(rg, box(6.4, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "낮은 양옆 지붕", pos: [X + sx * 4.8, S + 0.1, 0], ex: [0, 1, 0] }))];
    roofs.forEach(r => { own(r); alpha(r, 0.3); });
    const lg = asm('clerestory', root, { title: "채광창 층", sub: "높은 지붕과 낮은 지붕 사이의 돌 창살" });
    for (const sx of [-1, 1]) for (let j = 0; j < 12; j++) part(lg, box(0.1, T - S, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "채광창 창살(돌 살)", pos: [X + sx * 1.55, (T + S) / 2, -D / 2 + 0.3 + j * (D - 0.6) / 11] });
    const bg = asm('light', root, { title: "고창에서 오는 빛", sub: "어둑한 홀로 들어오는 햇살" });
    const beams = [-1, 1].map(sx => { const m = own(part(bg, box(0.5, 4, D * 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "창살을 통과하는 빛줄기" })); alpha(m, 0.28); m.userData.home = null; return { m, sx }; });
    labels.push(mark('clerestory', () => V(X + 1.6, T + 0.7, D / 2)), mark("중앙 통로", () => V(X, 0.4, D / 2 + 0.6), 'axis'));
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
    const pan = panel(root, { at: [X, 0, 0], w: M.AMARNA.w / 10, h: M.AMARNA.h / 10, frame: 0.1, pal: 'base', name: "석회암 판(음각 부조)" });
    const L = (u, v) => uv(pan, u, v), H = pan.h;
    const fg = asm('family', root, { title: "아케나텐과 네페르티티", sub: "마주 보고 앉아 있다. 길쭉한 머리와 부드러운 배, 아마르나 양식" });
    for (const u of [0.03, 0.97]) sil(fg, pan, [seg(L(u, 0.02), L(u, 0.9), 0.08, 0.07), S2([L(u - 0.03, 0.9), L(u + 0.03, 0.9), L(u + 0.025, 0.95), L(u - 0.025, 0.95)])], { pal: 'dark', name: "정자의 기둥(파피루스 주두)", d: 0.03 });
    sil(fg, pan, [seg(L(0.01, 0.95), L(0.99, 0.95), 0.12)], { pal: 'dark', name: "정자의 인방", d: 0.03 });
    sil(fg, pan, [seg(L(0.06, 0.03), L(0.94, 0.03), 0.04)], { pal: 'ink', name: "지면선", d: 0.02 });
    // the two seats (stools with cushions) and footstools
    for (const [u, f] of [[0.22, 1], [0.78, -1]]) sil(fg, pan, [S2([L(u - 0.08 * f, 0.04), L(u + 0.03 * f, 0.04), L(u + 0.03 * f, 0.3), L(u - 0.08 * f, 0.3)]), seg(L(u + 0.1 * f, 0.05), L(u + 0.2 * f, 0.05), 0.08)], { pal: 'dark', name: f > 0 ? "아케나텐의 의자" : "네페르티티의 의자", d: 0.03 });
    sil(fg, pan, person(...L(0.2, 0.04), 2.25, { dir: 1, sit: true, dress: 'robe', arms: [[1.2, 1.5], [0.8, 1.4]], crown: 'white' }), { pal: 'dark', name: "앉아서 딸을 들어 올려 입 맞추는 아케나텐", d: 0.06 });
    sil(fg, pan, person(...L(0.8, 0.04), 2.15, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.0], [0.5, 1.6]], crown: 'cap' }), { pal: 'dark', name: "앉아 있는 네페르티티, 곁에 있는 두 딸", d: 0.06 });
    const dg = asm('daughters', root, { title: "세 딸", sub: "안기고 함께 노는 모습: 집에서의 왕실 가족" });
    sil(dg, pan, person(...L(0.37, 0.29), 0.8, { dir: -1, dress: 'nude', arms: [[1.6, 0.4], [0.3, 0]] }), { pal: 'blue', name: "아버지에게 입맞춤을 받는 메리타텐", d: 0.09 });
    sil(dg, pan, person(...L(0.74, 0.195), 0.65, { dir: -1, sit: true, dress: 'nude', arms: [[1.2, 0.6], [0.3, 0]] }), { pal: 'blue', name: "어머니의 무릎에 앉아 아버지를 가리키는 메케타텐", d: 0.09 });
    sil(dg, pan, person(...L(0.715, 0.33), 0.55, { dir: 1, dress: 'nude', arms: [[2.0, 0.6], [0.2, 0]] }), { pal: 'blue', name: "어머니의 팔에 안겨 어머니의 얼굴을 만지는 안케센파아텐", d: 0.09 });
    const ag = asm('aten', root, { title: "아텐", sub: "햇살 끝이 손으로 끝나는 태양 원반" });
    const disc = sil(ag, pan, [circ(...L(0.5, 0.82), 0.27), S2([L(0.47, 0.73), L(0.53, 0.73), L(0.5, 0.69)])], { pal: 'red', tone: 'hi', name: "태양 원반 아텐(코브라가 매달려 있다)", d: 0.06 });
    const ends = Array.from({ length: M.AMARNA.rays }, (_, i) => { const t = i / (M.AMARNA.rays - 1); return [0.14 + 0.72 * t, 0.5 + 0.2 * Math.sin(Math.PI * t)]; });
    const rays = ends.map(() => guide(ag, pan, [0.5, 0.8], [0.5, 0.79], { pal: 'red', r: 0.018, name: "아텐의 햇살 한 줄기" }));
    const hands = ends.map(() => pt(ag, pan, [0.5, 0.8], { pal: 'red', r: 0.045, name: "햇살 끝의 손(일부는 생명을 뜻하는 앙크를 쥐고 있다)" }));
    labels.push(mark("아텐", () => pan.P(0.5, 1.06, 0.3)), mark("아케나텐", () => pan.P(0.14, -0.07, 0.2), 'axis'), mark("네페르티티", () => pan.P(0.86, -0.07, 0.2), 'axis'), mark('daughters', () => pan.P(0.57, 0.18, 0.3), 'axis'));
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
    const pan = panel(root, { at: [X, 0, -1.2], w: 7, h: 2.6, frame: 0, pal: 'base', name: "파피루스(왼쪽에서 오른쪽으로 읽는다)" });
    const L = (u, v) => uv(pan, u, v);
    const pg = asm('papyrus', root, { title: "연속된 이야기로서의 심판", sub: `채색 파피루스, 높이 약 ${M.HUNEFER.cm} cm` });
    sil(pg, pan, [seg(L(0.02, 0.06), L(0.98, 0.06), 0.03), seg(L(0.02, 0.78), L(0.98, 0.78), 0.03)], { pal: 'ink', name: "두 단의 바닥선", d: 0.02 });
    // the top strip: Hunefer kneeling, then fourteen seated gods
    sil(pg, pan, [...person(...L(0.06, 0.79), 0.42, { dir: 1, kneel: true, arms: [[1.6, -0.3], [1.5, -0.3]] }), ...Array.from({ length: 14 }, (_, i) => person(...L(0.16 + 0.058 * i, 0.79), 0.48, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 0.9], [0.6, 1.2]] })).flat()], { pal: 'dark', name: "위쪽 단: 열네 신 앞에 선 후네페르", d: 0.03 });
    const fig = (u, nm, o, h = 1.65) => sil(pg, pan, person(...L(u, 0.065), h, o), { pal: 'dark', name: nm, d: 0.05 });
    fig(0.05, "흰 아마포 옷을 입은 후네페르", { dir: 1, dress: 'robe', arms: [[0.3, 0], [0.4, 0.3]] });
    fig(0.12, "자칼 머리의 아누비스가 후네페르를 안내한다", { dir: 1, arms: [[0.8, 0.2], [-0.5, -0.3]] });
    sil(pg, pan, [S2([L(0.12, 0.72), L(0.135, 0.79), L(0.14, 0.71)])], { pal: 'dark', name: "아누비스의 자칼 귀", d: 0.05 });
    fig(0.34, "아누비스가 저울 앞에 무릎을 꿇고 추선을 바로잡는다", { dir: 1, kneel: true, arms: [[1.4, 0.1], [1.1, 0.5]] }, 1.4);
    // Ammit: crocodile head, lion's forepart, hippopotamus hind part
    sil(pg, pan, [circ(...L(0.53, 0.2), 0.32, 0.18), seg(L(0.57, 0.27), L(0.61, 0.33), 0.16, 0.1), seg(L(0.61, 0.33), L(0.66, 0.3), 0.08, 0.04), ...[0.5, 0.56].map(u => seg(L(u, 0.14), L(u, 0.07), 0.08))], { pal: 'dark', name: "악어, 사자, 하마의 모습을 한 괴물 암미트", d: 0.05 });
    fig(0.67, "따오기 머리의 토트가 판결을 기록한다", { dir: 1, arms: [[1.2, 0.2], [0.9, 0.5]] });
    fig(0.76, "매 머리의 호루스가 후네페르를 오시리스에게 소개한다", { dir: 1, arms: [[0.9, 0.1], [-0.4, 0]] });
    // Osiris enthroned in his shrine, green-skinned, crook and flail; Isis and Nephthys behind
    sil(pg, pan, [seg(L(0.82, 0.065), L(0.82, 0.74), 0.05), seg(L(0.99, 0.065), L(0.99, 0.74), 0.05), S2([L(0.81, 0.74), L(1.0, 0.74), L(0.99, 0.77), L(0.82, 0.77)])], { pal: 'dark', name: "오시리스의 신전", d: 0.03 });
    sil(pg, pan, [...person(...L(0.87, 0.1), 1.55, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.4], [0.7, 1.5]], crown: 'white' }), S2([L(0.86, 0.1), L(0.9, 0.1), L(0.9, 0.3), L(0.86, 0.3)])], { pal: 'dark', name: "갈고리와 도리깨를 든 채 왕좌에 앉은 오시리스", d: 0.07 });
    for (const u of [0.93, 0.965]) sil(pg, pan, person(...L(u, 0.1), 1.45, { dir: -1, dress: 'robe', arms: [[0.4, 0], [-0.5, 0]] }), { pal: 'dark', name: u < 0.95 ? "이시스" : "네프티스", d: 0.04 });
    const sg = asm('scale', root, { title: "저울", sub: "아누비스가 심장의 무게를 단다. 깃털만큼 가벼워야 한다" });
    const H = 1.9, P0 = V(X - 0.6, H, 0.6);
    part(sg, cyl(0.06, H, 12), { pal: 'dark', tone: 'mid', name: "저울대의 기둥", pos: [P0.x, H / 2, P0.z] });
    part(sg, cyl(0.22, 0.12, 16), { pal: 'dark', tone: 'mid', name: "균형의 받침", pos: [P0.x, 0.06, P0.z] });
    part(sg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'dark', tone: 'mid', name: "기둥 위의 토트의 개코원숭이", pos: [P0.x, H + 0.15, P0.z] });
    const bar = part(sg, box(2.0, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'hi', name: "저울대", pos: P0.toArray() }); bar.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(sg, cyl(0.3, 0.04, 24), { pal: 'paper', tone: 'mid', name: "저울 접시" }); p.userData.home = null; const c = rod(sg, { r: 0.012, pal: 'ink', name: "끈" }); c.userData.home = null; return { p, c, sx }; });
    const hg = asm('heart', root, { title: "후네페르의 심장", sub: "그의 행위가 깃든 자리" }), fg = asm('feather', root, { title: "마아트의 깃털", sub: "진리, 정의, 질서" });
    const heart = part(hg, new THREE.SphereGeometry(0.16, 16, 12).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "항아리 속의 심장" }); heart.userData.home = null;
    const feather = part(fg, new THREE.SphereGeometry(0.2, 14, 10).scale(0.35, 1.4, 0.12), { pal: 'blue', tone: 'hi', name: "마아트의 깃털" }); feather.userData.home = null;
    labels.push(mark('heart', () => heart.position.clone().add(V(-0.4, 0.4, 0))), mark('feather', () => feather.position.clone().add(V(0.4, 0.5, 0))), mark("오시리스", () => pan.P(0.9, 0.86, 0.2), 'axis'), mark("아누비스와 후네페르", () => pan.P(0.09, 0.7, 0.2), 'axis'), mark("암미트", () => pan.P(0.55, 0.42, 0.2), 'axis'), mark("토트", () => pan.P(0.68, 0.72, 0.2), 'axis'));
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
    const lg = asm('lamassu', g0, { title: "라마수", sub: `설화 석고, 높이 약 ${M.LAMASSU.m} m: 사람 머리를 한 날개 달린 황소` });
    const p = (nm, geo, pos, pal = 'paper', rot) => part(lg, geo, { pal, tone: 'mid', name: nm, pos: pos.map(v => v * s), rot });
    p("이 덩어리가 속한 문의 벽", box(0.25 * s, 3.4 * s, 3.5 * s, 0.03), [-0.75, 1.7, -0.1], 'base');
    p("황소의 몸", new THREE.CapsuleGeometry(0.55 * s, 1.6 * s, 6, 16).rotateX(Math.PI / 2).scale(0.95, 1, 1), [0, 1.75, -0.15]);
    p("가슴", new THREE.SphereGeometry(0.62 * s, 18, 12).scale(0.9, 1.1, 0.8), [0, 2.0, 0.85]);
    p("남자의 머리", box(0.62 * s, 0.7 * s, 0.6 * s, 0.12 * s), [0, 2.85, 1.15]);
    p("코", box(0.12 * s, 0.2 * s, 0.14 * s, 0.03 * s), [0, 2.85, 1.5]);
    for (let i = 0; i < 4; i++) p("층층이 말린 곱슬 수염", box((0.6 - 0.04 * i) * s, 0.17 * s, 0.22 * s, 0.05 * s), [0, 2.45 - 0.17 * i, 1.38 - 0.02 * i], 'base');
    for (const sx of [-1, 1]) p("어깨까지 말려 내려오는 머리카락", box(0.12 * s, 0.6 * s, 0.4 * s, 0.05 * s), [sx * 0.34, 2.5, 0.95], 'base');
    p("뿔 달린 모자(신성의 표지)", cyl(0.36 * s, 0.55 * s, 20, 0.4 * s), [0, 3.47, 1.12]);
    for (let i = 0; i < 3; i++) p("모자를 감싼 한 쌍의 뿔", new THREE.TorusGeometry(0.39 * s, 0.035 * s, 6, 24).rotateX(Math.PI / 2), [0, 3.3 + 0.15 * i, 1.12]);
    p("깃털 관", cyl(0.42 * s, 0.1 * s, 20), [0, 3.8, 1.12], 'base');
    // the wing on the visible side: an extruded fan sweeping up and back, with rows of feathers
    const wing = new THREE.Shape([[1.0, 0], [0.6, 0.3], [-0.2, 1.1], [-1.4, 1.5], [-1.5, 1.2], [-1.2, 0.5], [-0.6, -0.1]].map(([z, y]) => new THREE.Vector2(z * s, y * s)));
    for (const sx of [-1, 1]) {
      p("옆면을 따라 있는 날개", new THREE.ExtrudeGeometry(wing, { depth: 0.08 * s, bevelEnabled: false }).rotateY(-Math.PI / 2), [sx * 0.58 + (sx > 0 ? 0.04 : 0), 2.1, 0], 'base');
      for (let i = 0; i < 4; i++) p("깃털 줄", box(0.04 * s, 0.05 * s, (1.6 - 0.25 * i) * s, 0.01), [sx * 0.63, 2.35 + 0.22 * i, -0.4 - 0.15 * i], 'paper', [0.35, 0, 0]);
    }
    const leg = (x, z, nm, pal = 'paper') => { part(lg, box(0.3 * s, 1.15 * s, 0.32 * s, 0.04), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [x * s, 0.72 * s, z * s] }); part(lg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'base', tone: 'mid', name: "발굽", pos: [x * s, 0.09 * s, z * s + 0.02] }); };
    leg(0.32, 1.0, "앞다리(정면과 옆면에서 본 모습)"); leg(-0.32, 1.0, "앞다리(정면에서 본 모습)");
    leg(0.42, -1.1, "성큼성큼 걷는 뒷다리"); leg(-0.32, -1.1, "뒷다리");
    p("술로 끝나는 꼬리", cyl(0.05 * s, 1.1 * s, 8), [0.1, 1.2, -1.45]);
    const fg = asm('fifth', g0, { title: "다섯 번째 다리", sub: "황소가 걸어가는 옆면에서만 보인다" });
    const five = part(fg, box(0.3 * s, 1.2 * s, 0.32 * s, 0.04), { pal: 'red', tone: 'hi', name: "다섯 번째 다리", pos: [0.42 * s, 0.68 * s, 0.38 * s], ex: [0.5, 0, 0] });
    five.rotation.x = 0.2;
    part(fg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'red', tone: 'hi', name: "다섯째 다리의 발굽", pos: [0.42 * s, 0.09 * s, 0.26 * s], ex: [0.5, 0, 0] });
    let view = '';
    labels.push(mark("다섯 번째 다리", () => five.getWorldPosition(T1).add(V(0, -0.6, 0.6))), { ...mark('', () => V(X, 3.9 * s + 0.7, 0), 'board'), text: () => view });
    ups.push(st => { const u = M.U(st, 'lamassu'); g0.rotation.y = -M.lamTurn(u); view = M.lamView(u); });
  }

  // ---------- 2.1 the Athenian agora: a plan whose buildings rise period by period; the Panathenaic Way across it ----------
  {
    const X = ST.agora, k = 0.05;
    ground(root, { at: [X, 0, 0], w: 15, d: 13, name: "아고라(도식 평면도)" });
    part(root, box(2.8, 0.5, 4.2, 0.1), { pal: 'base', tone: 'lo', name: "서쪽의 낮은 언덕, 콜로노스 아고라이오스", pos: [X - 6, 0.25, -0.6] });
    const keys = { civic: ["평의회의 건물들", "민주정이 모이고 식사하던 곳"], stoas: ["스토아", "상업, 법, 대화를 위한 지붕 덮인 열주 회랑"], heph: ["헤파이스토스 신전", "서쪽 언덕 위"], odeion: ["아그리파의 오데이온", "한가운데에 있는 로마의 음악당"] };
    const G = Object.fromEntries(Object.entries(keys).map(([kk, [t, sub]]) => [kk, asm(`ag_${kk}`, root, { title: t, sub })]));
    const bs = M.AGORA.map(b => {
      const g = b.civic ? G.civic : b.temple ? G.heph : b.key === 'odeion' ? G.odeion : G.stoas, pal = b.civic ? 'red' : 'paper';
      const y0 = b.temple ? 0.5 : 0, hh = b.temple ? 0.7 : 0.45;
      const m = b.r ? part(g, cyl(b.r * k, hh, 28), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] })
        : part(g, box(b.wd[0] * k, hh, b.wd[1] * k, 0.02), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] });
      m.userData.home = null; return { b, m, y0, hh };
    });
    const wg = asm('way', root, { title: "파나테나이아 길", sub: "성문에서 아크로폴리스까지 이어지는 행렬의 길" });
    const W = [V(X - 6.5, 0.06, -5.8), V(X - 2.2, 0.06, -2.4), V(X + 3.0, 0.06, 2.2), V(X + 5.6, 0.06, 5.6)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.07, pal: 'blue', name: "파나테나이아 길" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "행렬", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    let ph = 0;
    labels.push({ ...mark('', () => V(X + 4, 0.3, -6), 'board'), text: () => `${M.AGORA_PERIODS[ph]} buildings` }, mark("파나테나이아 길", () => V(X + 4.2, 0.4, 3.4), 'axis'),
      mark("평의회 건물", () => V(X - 3.75, 0.9, -0.5)), mark("아탈로스의 스토아", () => V(X + 3, 0.9, -3.5), 'axis'));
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
    const kg = asm('kore', g0, { title: work(28).title, sub: `${work(28).medium} · 높이 약 ${M.KORE.m} m` });
    const m = mannequin(kg, { s: 2.8, name: "코레" }); pose(m, { armR: 0.08, foreR: 1.45 }); flesh(m, { name: "코레", hair: true });
    const k = m.k;
    for (const l of m.legs) l.hip.visible = false;
    part(kg, lathe([[0.001, 0], [0.34, 0], [0.33, 0.3], [0.3, 1.0], [0.3, 1.38], [0.33, 1.6], [0.001, 1.62]], 0.72), { pal: 'paper', tone: 'mid', name: "발끝까지 곧게 떨어지는 옷", pos: [0, 0, 0] });
    part(kg, lathe([[0.001, 1.38], [0.36, 1.38], [0.33, 1.7], [0.27, 2.08], [0.24, 2.18], [0.001, 2.2]], 0.68), { pal: 'paper', tone: 'mid', name: "엉덩이까지 내려오는 드레스의 접힌 부분", pos: [0, 0, 0] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) part(m.neck, cyl(0.022 * k, 0.32 * k, 8), { pal: 'paper', tone: 'mid', name: "어깨 위로 늘어진 긴 머리채", pos: [sx * (0.07 + 0.03 * i) * k, -0.08 * k, (0.06 - 0.02 * i) * k] }).userData.home = null;
    part(m.neck, box(0.22 * k, 0.4 * k, 0.06 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "등 뒤로 흘러내리는 머리카락", pos: [0, -0.08 * k, -0.1 * k] }).userData.home = null;
    paint(m.arms[1].el, 'red');
    const pg = asm('paint', g0, { title: "채색", sub: "흔적에 따르면 옷을 따라 동물 띠와 무늬가 내려온다" });
    const band = own(part(pg, box(0.2, 1.3, 0.04, 0.01), { pal: 'blue', tone: 'mid', name: "채색된 동물 띠(흔적 기준)", pos: [0, 0.75, 0.25] }));
    const band2 = own(part(pg, new THREE.TorusGeometry(0.34, 0.03, 6, 32).rotateX(Math.PI / 2).scale(1, 1, 0.68), { pal: 'blue', tone: 'mid', name: "접힌 부분 단의 채색 테두리", pos: [0, 1.4, 0] }));
    labels.push(mark("사라진 팔뚝", () => m.arms[1].el.getWorldPosition(T1).add(V(0.5, 0.2, 0.3))), mark("흔적에 드러난 채색", () => V(X - 1.3, 1.3, 0.5), 'axis'));
    ups.push(s => { const u = M.U(s, 'kore'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.paintU(u); alpha(band, a); alpha(band2, a); });
  }

  // ---------- 2.1 the Sarcophagus of the Spouses: a couple at a banquet, reclining together on one couch ----------
  // the Villa Giulia urn (1.14 × 1.9 m): a couch (kline) on turned legs with a mattress; the couple lean on their left
  // elbows on a wineskin cushion at the left end, upper bodies upright and turned to us, legs stretched along the couch
  // under one cover to the feet at the right; she in front, in a soft cap with long braids, her hands held out (once
  // pouring perfume); he behind her, bearded, his right arm round her shoulder
  {
    const X = ST.spouses, g0 = turntable(root, X, { r: 2.4 });
    const cg = asm('couch', g0, { title: "긴 의자", sub: `테라코타, ${M.SPOUSES.h} × ${M.SPOUSES.l} m: 유골을 담은 연회용 긴 의자(클리네)` });
    part(cg, box(3.6, 0.55, 1.3, 0.05), { pal: 'paper', tone: 'mid', name: "긴 의자 모양으로 만든 상자(화장한 유해를 담았다)", pos: [0, 0.62, 0] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(cg, cyl(0.12, 0.36, 14, 0.16), { pal: 'paper', tone: 'mid', name: "침상의 선반으로 깎은 다리", pos: [sx * 1.6, 0.18, sz * 0.5] });
    part(cg, box(3.7, 0.2, 1.4, 0.09), { pal: 'base', tone: 'mid', name: "매트리스", pos: [0, 0.99, 0] });
    part(cg, new THREE.SphereGeometry(0.4, 20, 12).scale(1.1, 0.55, 1.4), { pal: 'base', tone: 'mid', name: "팔꿈치 밑의 쿠션(포도주 부대 모양)", pos: [-1.4, 1.25, 0] });
    part(cg, lathe([[0.001, -1.0], [0.22, -0.95], [0.32, -0.4], [0.3, 0.6], [0.2, 1.1], [0.001, 1.15]], 1, 20).rotateZ(-Math.PI / 2).scale(1, 0.55, 1.5), { pal: 'paper', tone: 'mid', name: "한 이불 아래에서 침상을 따라 뻗은 두 사람의 다리", pos: [0.55, 1.22, 0] });
    // an upper body: a torso leaning a little back, a head, arms from bones
    const body = (g, z, pal, nm, beard) => {
      const t = new THREE.Group(); t.position.set(-0.75, 1.1, z); t.rotation.z = 0.12; g.add(t);
      part(t, lathe([[0.001, 0], [0.24, 0], [0.26, 0.4], [0.3, 0.75], [0.14, 0.88], [0.001, 0.9]], 0.6, 20), { pal, tone: 'mid', name: `${nm}: 몸` });
      part(t, cyl(0.09, 0.18, 12), { pal, tone: 'mid', name: `${nm}: 목`, pos: [0, 0.95, 0] });
      part(t, new THREE.SphereGeometry(0.2, 18, 12).scale(0.9, 1.1, 1), { pal, tone: 'mid', name: `${nm}: 머리(아몬드 모양 눈, 아르카이크 미소)`, pos: [0, 1.2, 0.02] });
      part(t, box(0.06, 0.09, 0.07, 0.02), { pal, tone: 'mid', name: `${nm}: 코`, pos: [0, 1.18, 0.21] });
      if (beard) part(t, new THREE.ConeGeometry(0.1, 0.22, 10).rotateX(Math.PI), { pal, tone: 'mid', name: `${nm}: 뾰족한 수염`, pos: [0, 1.0, 0.13] });
      else { part(t, new THREE.SphereGeometry(0.22, 16, 10, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.4, 1), { pal, tone: 'mid', name: `${nm}: 부드러운 모자(투툴루스)`, pos: [0, 1.24, -0.02] }); for (const sx of [-1, 1]) part(t, cyl(0.04, 0.5, 8), { pal, tone: 'mid', name: `${nm}: 긴 땋은 머리`, pos: [sx * 0.17, 0.85, 0.1] }); }
      return t;
    };
    const wg = asm('wife', g0, { title: "아내", sub: "남편 곁에서 대등하게 연회에 기대어 누워 있다" });
    const hg = asm('husband', g0, { title: "남편", sub: "그녀 뒤에서 어깨를 팔로 감싸고 있다" });
    const wife = body(wg, 0.22, 'red', "아내", false), hus = body(hg, -0.28, 'blue', "남편", true);
    hus.position.x = -0.95; hus.position.y = 1.2;
    const W = (t, x, y, z) => t.localToWorld(V(x, y, z)), lw = (g, t, pts, pal, nm) => { g0.updateMatrixWorld(true); const P = pts.map(p => g.worldToLocal(W(t, ...p))); bone(g, P[0], P[1], 0.07, 0.06, { pal, name: `${nm}: 위팔` }); bone(g, P[1], P[2], 0.06, 0.045, { pal, name: `${nm}: 팔뚝` }); part(g, new THREE.SphereGeometry(0.06, 10, 8), { pal, tone: 'mid', name: `${nm}: 손`, pos: P[2].toArray() }); };
    lw(wg, wife, [[-0.27, 0.78, 0], [-0.4, 0.4, 0.15], [-0.6, 0.25, 0.1]], 'red', "아내(왼팔, 쿠션 위)");
    lw(wg, wife, [[0.27, 0.78, 0], [0.4, 0.45, 0.3], [0.2, 0.6, 0.5]], 'red', "아내(오른손, 내민 손)");
    lw(hg, hus, [[0.27, 0.78, 0], [0.55, 0.85, 0.3], [0.55, 0.8, 0.55]], 'blue', "남편(오른팔, 아내의 어깨를 감싼 팔)");
    lw(hg, hus, [[-0.27, 0.78, 0], [-0.3, 0.45, 0.35], [-0.05, 0.55, 0.6]], 'blue', "남편(왼손, 내민 손)");
    labels.push(mark('wife', () => wife.localToWorld(V(0.3, 1.6, 0.3))), mark('husband', () => hus.localToWorld(V(-0.3, 1.65, -0.2))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'spouses')); });
  }

  // ---------- 2.1 the Tomb of the Triclinium: a painted room, banqueters on the back wall, dancers on the sides ----------
  // the Tarquinia chamber: on the back wall three couches with reclining couples, a servant between them, a cat and a
  // bird under the couches; on the side walls dancers and musicians (lyre, double pipes) between slim trees with birds;
  // the gabled ceiling with its ridge beam painted like a timber roof
  {
    const X = ST.triclinium, W = 5, D = 4, H = 2.6;
    ground(root, { at: [X, 0, 0], w: W + 1, d: D + 1.2, name: "무덤 방의 바닥" });
    const rg = asm('room', root, { title: "방", sub: `타르퀴니아의 응회암을 파서 만들었고, ${M.TRICLINIUM.found}년 발견` });
    part(rg, box(W, H, 0.2, 0.02), { pal: 'base', tone: 'lo', name: "뒷벽(채색)", pos: [X, H / 2, -D / 2] });
    for (const sx of [-1, 1]) part(rg, box(0.2, H, D, 0.02), { pal: 'base', tone: 'lo', name: "옆벽(채색)", pos: [X + sx * W / 2, H / 2, 0] });
    const roof = own(gable(rg, { at: [X, H, 0], w: W + 0.2, d: D, h: 0.8, pal: 'paper', name: "집 지붕처럼 깎은 박공 천장" })); alpha(roof, 0.25);
    part(rg, box(0.3, 0.12, D, 0.02), { pal: 'base', tone: 'lo', name: "채색한 마룻보(콜루멘)", pos: [X, H + 0.72, 0] });
    // the painted back wall, as a surface: a frieze band above, the banquet below it
    const back = new THREE.Group(); back.position.set(X, 0, -D / 2 + 0.1); root.add(back); const bp = { group: back, w: 1, h: 1 };
    sil(rg, bp, [seg([-W / 2 + 0.1, 2.15], [W / 2 - 0.1, 2.15], 0.08), seg([-W / 2 + 0.1, 0.35], [W / 2 - 0.1, 0.35], 0.04)], { pal: 'dark', name: "프리즈를 감싼 채색 띠", d: 0.02 });
    const bg = asm('banquet', root, { title: "연회", sub: `${M.TRICLINIUM.couches}개의 긴 의자에 앉은 부부들: 식당인 트리클리니움` });
    // a reclining banqueter: legs along the couch, torso up on the left elbow, head turned
    const recl = (x, y, f) => [seg([x, y + 0.1], [x + f * 0.5, y + 0.08], 0.14, 0.08), S2([[x - f * 0.05, y + 0.08], [x + f * 0.1, y + 0.08], [x + f * 0.08, y + 0.48], [x - f * 0.12, y + 0.48]]), circ(x - f * 0.02, y + 0.58, 0.07, 0.08), seg([x - f * 0.08, y + 0.44], [x + f * 0.2, y + 0.55], 0.05, 0.035)];
    const couch = [];
    for (let i = 0; i < M.TRICLINIUM.couches; i++) {
      const x = -1.6 + 1.6 * i;
      couch.push(S2([[x - 0.65, 0.78], [x + 0.65, 0.78], [x + 0.65, 0.88], [x - 0.65, 0.88]]), seg([x - 0.6, 0.78], [x - 0.6, 0.38], 0.05), seg([x + 0.6, 0.78], [x + 0.6, 0.38], 0.05), S2([[x - 0.5, 0.42], [x + 0.5, 0.42], [x + 0.5, 0.5], [x - 0.5, 0.5]]));
      sil(bg, bp, [...recl(x - 0.35, 0.86, 1), ...recl(x + 0.15, 0.86, 1)], { pal: 'red', tone: 'hi', name: "비스듬히 누운 연회 중인 부부", d: 0.06 });
    }
    sil(rg, bp, [...couch, ...person(-0.8, 0.4, 1.2, { dir: 1, arms: [[1.2, 0.2], [0.2, 0]] }), ...person(0.8, 0.4, 1.2, { dir: -1, arms: [[1.2, 0.2], [0.2, 0]] })], { pal: 'paper', name: "침상(클리나이), 탁자, 포도주를 나르는 시종들", d: 0.04 });
    const dg = asm('dancers', root, { title: "춤추는 사람과 악사", sub: "옆벽에, 나무와 새 사이에" });
    const dancers = [];
    for (const sx of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(X + sx * (W / 2 - 0.1), 0, 0); w.rotation.y = -sx * Math.PI / 2; root.add(w); const wp = { group: w, w: 1, h: 1 };
      sil(rg, wp, [-1.5, -0.5, 0.5, 1.5].flatMap(z => [seg([z, 0.35], [z + 0.05, 1.9], 0.05, 0.02), circ(z + 0.05, 1.75, 0.18, 0.28), circ(z + 0.25, 2.0, 0.05)]), { pal: 'dark', name: "새가 앉은 가느다란 나무", d: 0.02 });
      for (let i = 0; i < 4; i++) {
        const z = -1.0 + 0.95 * i, music = i % 2, m = sil(dg, wp, [...person(z, 0.38, 1.45, { dir: sx, stride: 0.9, dress: 'robe', arms: music ? [[1.2, 0.6], [1.1, 0.4]] : [[2.5, 0.5], [-2.0, -0.6]] }),
          ...(music ? (sx > 0 ? [circ(z + sx * 0.32, 1.25, 0.12, 0.16)] : [seg([z + sx * 0.12, 1.4], [z + sx * 0.45, 1.15], 0.025), seg([z + sx * 0.12, 1.38], [z + sx * 0.45, 1.3], 0.025)]) : [])],
          { pal: 'blue', name: music ? (sx > 0 ? "리라를 연주하는 악사" : "이중 피리를 부는 악사") : "춤추는 사람", d: 0.05 });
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
    const kg = asm('krater', g0, { title: work(33).title, sub: `${work(33).medium} · 높이 ${M.KRATER.cm} cm` });
    const body = part(kg, new THREE.LatheGeometry(prof, 48), { pal: 'dark', tone: 'mid', name: "검은 광택: 바탕을 칠하고 인물은 점토의 색으로 남겼다" });
    body.material = shadeMat('dark').clone(); body.material.side = THREE.DoubleSide;
    part(kg, new THREE.TorusGeometry(0.88, 0.035, 6, 48).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "그릇과 벽이 만나는 곳의 팔메트 띠", pos: [0, 0.84, 0] });
    for (const sx of [-1, 1]) part(kg, new THREE.TorusGeometry(0.26, 0.05, 8, 20, Math.PI), { pal: 'dark', tone: 'mid', name: "아래쪽 그릇에 붙인 손잡이", pos: [sx * 0.88, 0.62, 0], rot: [0, Math.PI / 2, 0] });
    const rAt = v => { for (let i = 1; i < prof.length; i++) if (v <= prof[i].y) { const a = prof[i - 1], b = prof[i]; return a.x + (b.x - a.x) * (v - a.y) / (b.y - a.y); } return prof[prof.length - 1].x; };
    const slope = Math.atan((1.52 - 0.93) / (2.88 - 0.86));
    const gg = asm('grounds', g0, { title: "서로 다른 높이의 지면선", sub: "비탈을 오르내리는 인물들: 한 줄이 아니라 공간" });
    const fg = asm('kfigures', g0, { title: "도형", sub: "니오베의 자녀들을 쏘는 아폴론과 아르테미스" });
    const figGeo = (o, hh) => { const g = new THREE.ExtrudeGeometry(person(0, 0, hh, o), { depth: 0.03, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.015); return g; };
    const poses = [{ dir: 1, arms: [[1.6, 0], [1.4, 0.3]], dress: 'robe' }, { dir: -1, kneel: true, dress: 'nude', arms: [[2.3, 0.5], [0.3, 0]] }, { dir: 1, arms: [[0.4, 0.2], [-0.4, 0]], dress: 'nude' }, { dir: -1, stride: 0.9, arms: [[1.5, 0.2], [-0.8, 0]], dress: 'robe' }];
    for (let j = 0; j < M.KRATER.grounds; j++) {
      const v = 1.3 + 0.36 * j - (j % 2) * 0.18, r = rAt(v) + 0.02, a0 = j * 1.55;
      part(gg, new THREE.TorusGeometry(r, 0.03, 6, 30, 1.0).rotateX(Math.PI / 2).rotateY(a0 + 1.0), { pal: 'red', tone: 'hi', name: "지면선", pos: [0, v, 0] });
      for (let i = 0; i < 3; i++) {
        const a = a0 + 0.12 + 0.36 * i, hh = 0.75, rr = rAt(v + hh / 2) + 0.03;
        const m = part(fg, figGeo(poses[(i + j) % 4], hh), { pal: 'paper', tone: 'mid', name: "붉은 점토 색으로 남긴 인물", pos: [rr * Math.cos(a), v, -rr * Math.sin(a)] });
        m.rotation.set(0, a + Math.PI / 2, 0); m.rotateX(slope);
      }
    }
    labels.push(mark("지면선", () => V(X + 2.0, Hk * 0.8, 0)), mark("검은 바탕", () => V(X - 2.0, Hk * 0.3, 0), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'krater'); });
  }

  // ---------- 2.1 the Grave stele of Hegeso: a seated woman, her maid, the necklace once painted between her fingers ----------
  // the Athens stele's layout (about 1.58 × 0.97 m): a naiskos of two pilasters (antae) and a pediment; the maid standing
  // on the left holding the open jewel box; Hegeso on the right on a klismos chair, feet on a footstool, a veil over her
  // head, lifting the (painted) necklace and looking at it; both heads at one height (isocephaly)
  {
    const X = ST.hegeso;
    const pan = panel(root, { at: [X, 0, 0], w: 2.2, h: 2.75, frame: 0, pal: 'base', name: "대리석 판" });
    const L = (u, v) => uv(pan, u, v);
    const fr = asm('frame', root, { title: "나이스코스", sub: "장면을 틀 짓는 작은 신전 정면" });
    for (const sx of [-1, 1]) { part(fr, box(0.26, 2.75, 0.42, 0.02), { pal: 'paper', tone: 'mid', name: "벽기둥(안타)", pos: [X + sx * 1.23, 1.375, 0.14] }); part(fr, box(0.34, 0.12, 0.48, 0.02), { pal: 'paper', tone: 'mid', name: "벽기둥의 주두", pos: [X + sx * 1.23, 2.69, 0.15] }); }
    part(fr, box(2.84, 0.24, 0.46, 0.02), { pal: 'paper', tone: 'mid', name: "아키트레이브", pos: [X, 2.87, 0.14] });
    gable(fr, { at: [X, 2.99, 0.14], w: 2.94, d: 0.46, h: 0.5, pal: 'paper', name: "페디먼트(그 아래 아키트레이브에 그녀의 이름이 새겨져 있다)" });
    for (const sx of [-1, 0, 1]) part(fr, box(0.2, 0.2, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "아크로테리온 받침", pos: [X + sx * 1.37, sx ? 3.09 : 3.58, 0.14] });
    part(fr, box(2.84, 0.1, 0.46, 0.02), { pal: 'paper', tone: 'lo', name: "바닥선(나이스코스의 밑부분)", pos: [X, 0.05, 0.14] });
    const hg = asm('hegeso', root, { title: "헤게소", sub: "앉아서, 상자에서 꺼낸 보석을 바라보고 있다" });
    const heg = person(...L(0.66, 0.04), 2.45, { dir: -1, sit: true, dress: 'robe', arms: [[1.0, 1.5], [0.7, 1.3]] });
    // the klismos: curving legs splayed fore and aft, a curved back rail; the footstool; the veil falling behind her head
    const [hx, hy] = heg.head;
    sil(hg, pan, [...heg, S2([[hx + 0.02, hy + 0.2], [hx + 0.28, hy - 0.05], [hx + 0.3, hy - 0.9], [hx + 0.14, hy - 0.95], [hx + 0.12, hy - 0.1]]),
      seg(L(0.62, 0.3), L(0.86, 0.3), 0.07), seg(L(0.64, 0.29), L(0.58, 0.05), 0.05, 0.035), seg(L(0.84, 0.29), L(0.92, 0.05), 0.05, 0.035), seg(L(0.85, 0.3), L(0.9, 0.52), 0.05),
      S2([L(0.36, 0.05), L(0.5, 0.05), L(0.5, 0.09), L(0.36, 0.09)])], { pal: 'red', tone: 'hi', name: "발받침에 발을 올리고 클리스모스 의자에 앉은 헤게소", d: 0.14 });
    const mg = asm('maid', root, { title: "하녀", sub: "서서 열린 보석 상자를 들고 있다" });
    const maid = person(...L(0.17, 0.04), 2.3, { dir: 1, stride: 0.15, dress: 'robe', arms: [[0.7, 0.9], [0.55, 1.0]] });
    sil(mg, pan, [...maid, S2([[maid.hands[0][0] - 0.06, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] + 0.12], [maid.hands[0][0] - 0.06, maid.hands[0][1] + 0.12]])], { pal: 'blue', name: "열린 상자를 든 하녀", d: 0.12 });
    const ng = asm('necklace', root, { title: "목걸이", sub: "새긴 것이 아니라 칠한 것: 채색은 사라졌다" });
    const at = W3(pan, heg.hands[0], 0.3);
    const nk = own(part(ng, new THREE.TorusGeometry(0.08, 0.018, 8, 24), { pal: 'red', tone: 'hi', name: "목걸이(한때 채색되었다)", pos: at.toArray() })); nk.userData.home = null;
    const gaze = rod(ng, { r: 0.014, pal: 'red', name: "보석에 머문 그녀의 시선" }); gaze.userData.home = null; setRod(gaze, W3(pan, [hx - 0.06, hy], 0.3), at);
    labels.push(mark("헤게소", () => pan.P(0.8, 0.86, 0.3)), mark('maid', () => pan.P(0.1, 0.92, 0.3)), mark("목걸이(한때 채색되었다)", () => pan.P(0.42, 0.8, 0.4), 'axis'));
    ups.push(s => { const a = M.necklace(M.U(s, 'hegeso')); alpha(nk, a); gaze.visible = a > 0.3; });
  }

  // ---------- 2.1 the Great Altar of Pergamon: a frieze round the base, its giants climbing out onto the stairs ----------
  {
    const X = ST.pergamon, Wd = 7, Dp = 6, H = 1.1;
    ground(root, { at: [X, 0, 0], w: 10, d: 9, name: "땅" });
    const ag = asm('altar', root, { title: "제단", sub: "꼭대기를 이오니아식 열주가 둘러싼 기단, 정면에는 계단을 파 넣었다" });
    part(ag, box(Wd, H, Dp - 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "단", pos: [X, H / 2, -1.1] });
    for (const sx of [-1, 1]) part(ag, box(1.6, H, 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "기단의 날개부", pos: [X + sx * (Wd / 2 - 0.8), H / 2, Dp / 2 - 1.1] });
    for (let i = 0; i < 8; i++) part(ag, box(Wd - 3.2, H * (i + 1) / 8, 0.28, 0.01), { pal: 'base', tone: 'lo', name: "큰 계단", pos: [X, H * (i + 1) / 16, Dp / 2 - 0.14 - 0.28 * (7 - i)] });
    colonnade(ag, 12, { x0: X - Wd / 2 + 0.2, x1: X + Wd / 2 - 0.2, z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "이오니아식 기둥" });
    for (const sx of [-1, 1]) colonnade(ag, 6, { x0: X + sx * (Wd / 2 - 0.2), x1: X + sx * (Wd / 2 - 0.2), z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "이오니아식 기둥" }).forEach((c, i) => { c.position.z = -Dp / 2 + 0.25 + i * (Dp - 0.5) / 5; });
    const fg = asm('frieze', root, { title: "기간토마키아 프리즈", sub: `거인과 맞서는 신들, 길이 약 ${M.PERG.frieze} m, 높이 ${M.PERG.fh} m` });
    part(fg, box(Wd + 0.04, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "프리즈: 거인과 싸우는 신들", pos: [X, H * 0.5, -Dp / 2 - 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.05, H * 0.7, Dp, 0.01), { pal: 'red', tone: 'hi', name: "프리즈: 거인과 싸우는 신들", pos: [X + sx * (Wd / 2 + 0.02), H * 0.5, 0] }); part(fg, box(1.6, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "프리즈: 거인과 싸우는 신들", pos: [X + sx * (Wd / 2 - 0.8), H * 0.5, Dp / 2 + 0.02] }); }
    const gg = asm('giants', root, { title: "틀 밖으로", sub: "거인들이 프리즈에서 방문객이 오르는 계단으로 기어 나온다" });
    const giants = [0, 1, 2].map(i => { const p = pawn(gg, { pal: 'blue', name: "계단을 기어오르는 거인", s: 1.5 }); p.traverse(o => o.userData && (o.userData.home = null)); return { p, i }; });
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
    const pan = panel(root, { at: [X, 0.3, 0], w, h, frame: 0.12, pal: 'board', name: "바닥 모자이크(세워서 표시)" });
    const L = (u, v) => uv(pan, u, v);
    const tg = asm('tiles', root, { title: "테세라", sub: `모르타르에 박은 작은 돌 ${M.MOSAIC.tesserae}개` });
    const C = M.MOSAIC.cols, R = M.MOSAIC.rows, inst = new THREE.InstancedMesh(box(w / C * 0.86, h / R * 0.86, 0.05, 0.005), shadeMat('base'), C * R);
    inst.userData = { tone: 0.2, baseTone: 0.2, part: "테세라(자른 돌을 하나씩 박았다)", home: null, ex: V() }; tg.add(inst);
    const mat4 = new THREE.Matrix4(), cells = [];
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) cells.push(pan.P((i + 0.5) / C, (j + 0.5) / R, 0.02));
    const o = { lift: 0.1, d: 0.06 };
    const sp = asm('spears', root, { title: "창들", sub: "하늘을 가르는 페르시아의 창: 퇴각의 순간" });
    const scene = [
      sil(sp, pan, [seg(L(0.33, 0.55), L(0.31, 0.98), 0.07, 0.04), seg(L(0.32, 0.8), L(0.25, 0.95), 0.03), seg(L(0.32, 0.86), L(0.4, 0.97), 0.03)], { ...o, pal: 'dark', name: "헐벗은 나무" }),
      sil(sp, pan, [0.44, 0.5, 0.55, 0.6, 0.64, 0.69].map((u0, i) => seg(L(u0, 0.5), L(u0 + 0.16 - 0.02 * i, 0.99), 0.022)), { ...o, pal: 'ink', name: "페르시아군이 돌아설 때 치켜든 창(사리사)" }),
      sil(sp, pan, [circ(...L(0.5, 0.26), 0.36, 0.42), seg(L(0.5, 0.3), L(0.5, 0.55), 0.3, 0.2), circ(...L(0.5, 0.58), 0.12, 0.16), seg(L(0.46, 0.16), L(0.45, 0.04), 0.08), seg(L(0.54, 0.16), L(0.55, 0.04), 0.08)], { ...o, pal: 'dark', name: "뒤에서 본 단축법의 말" }),
      sil(sp, pan, [S2([L(0.36, 0.04), L(0.6, 0.04), L(0.58, 0.12), L(0.4, 0.14)]), circ(...L(0.38, 0.14), 0.1), circ(...L(0.62, 0.12), 0.1), seg(L(0.62, 0.1), L(0.68, 0.04), 0.08)], { ...o, pal: 'paper', name: "쓰러진 페르시아인들, 한 명은 방패에 비친 자기 얼굴을 본다" }),
      sil(sp, pan, [...horse(...L(0.82, 0.08), 1.05, { dir: 1, stride: 0.9 }), ...horse(...L(0.88, 0.1), 1.0, { dir: 1, stride: 0.6 }), ...person(...L(0.7, 0.42), 0.9, { dir: 1, dress: 'robe', arms: [[2.2, 0.4], [0.8, 0.3]] })], { ...o, pal: 'paper', name: "전차를 끄는 말들과 그 말들을 채찍질해 몰아내는 마부" }),
    ];
    const ag = asm('alexander', root, { title: "알렉산드로스", sub: "투구를 쓰지 않고 왼쪽에서 돌진한다" });
    const alex = [sil(ag, pan, [...horse(...L(0.16, 0.1), 1.2, { dir: 1, rear: 0.25, stride: 0.7 }), ...person(...L(0.16, 0.5), 0.95, { dir: 1, sit: true, arms: [[1.6, 0.0], [0.6, 0.6]] })], { ...o, pal: 'red', tone: 'hi', name: "부케팔로스를 탄 알렉산드로스", d: 0.08 }),
      sil(ag, pan, [seg(L(0.22, 0.6), L(0.38, 0.47), 0.03), circ(...L(0.38, 0.45), 0.09, 0.14)], { ...o, pal: 'red', tone: 'hi', name: "페르시아인을 꿰뚫은 알렉산드로스의 창" })];
    const charge = guide(ag, pan, [0.05, 0.42], [0.42, 0.56], { pal: 'red', r: 0.04, name: "알렉산드로스의 돌진" });
    const dg = asm('darius', root, { title: "다리우스 3세", sub: "마부가 달아나는 가운데 마차에서 뒤돌아본다" });
    const dar = [sil(dg, pan, [...person(...L(0.62, 0.44), 1.0, { dir: -1, dress: 'robe', arms: [[1.6, 0.1], [0.2, 0.2]], crown: 'cap' }), S2([L(0.56, 0.42), L(0.74, 0.42), L(0.74, 0.58), L(0.56, 0.58)]), circ(...L(0.66, 0.42), 0.32)], { ...o, pal: 'blue', name: "전차에 탄 다리우스 3세", d: 0.08 })];
    const gaze = guide(dg, pan, [0.61, 0.79], [0.3, 0.68], { pal: 'blue', r: 0.03, name: "뒤돌아보는 다리우스의 시선, 뻗은 팔" });
    labels.push(mark("알렉산드로스", () => pan.P(0.16, 0.86, 0.2)), mark("다리우스", () => pan.P(0.66, 0.92, 0.2)), mark("단축법으로 그린 말", () => pan.P(0.5, -0.08, 0.3), 'axis'));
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
    const bg = asm('boxer', g0, { title: work(41).title, sub: `${work(41).medium} · 높이 ${M.BOXER.m} m` });
    part(bg, box(1.2, 0.9, 1.0, 0.1), { pal: 'base', tone: 'lo', name: "바위 의자", pos: [0, 0.45, -0.3] });
    const m = mannequin(bg, { at: [0, -0.15, 0], s: 2.6, name: "권투 선수" }); flesh(m, { name: "권투 선수", hair: true });
    pose(m, { sit: 1, armL: 0.7, armR: 0.7, foreL: 0.2, foreR: 0.2, lean: 0 });
    m.chest.rotation.x = 0.35;
    paint(m.neck, 'red');
    const gg = asm('gloves', g0, { title: "장갑(케스투스)", sub: "손에 감은 가죽끈" });
    const gloves = m.arms.map(a => { const gl = part(a.el, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'blue', tone: 'hi', name: "권투 장갑(가죽끈)", pos: [0, -0.4, 0] }); gl.userData.home = null; return gl; });
    labels.push(mark("머리가 위로 돌아간다", () => m.neck.getWorldPosition(T1).add(V(0.2, 0.6, 0.3))), mark('gloves', () => gloves[1].getWorldPosition(T2).add(V(0.5, -0.2, 0.3))));
    ups.push(s => { const u = M.U(s, 'boxer'), b = M.boxerHead(u); m.neck.rotation.set(-0.7 * b, 0.9 * b, 0); g0.rotation.y = 0.3 * Math.sin(TAU * u); });
  }

  // ---------- 2.1 the Pantheon: the rotunda cut open, the sphere that fits it, the sun through the oculus ----------
  // the building's parts (MacDonald): a portico of 16 granite columns (8 across the front, then two rows of 4 behind making
  // three aisles) under an entablature and pediment; a tall intermediate block joining it to the rotunda; the rotunda's
  // drum walls about 6 m thick, stepped rings on the outside of the dome; inside, 5 rings of 28 coffers and the oculus
  {
    const X = ST.pantheon, R = M.PAN.d / 20, oc = Math.asin(M.PAN.oculus / M.PAN.d), Tw = 0.3;
    ground(root, { at: [X - 1.5, 0, 0], w: 11, d: 8, name: "땅" });
    const rg = asm('rotunda', root, { title: "원형 홀", sub: `콘크리트, 지름 ${M.PAN.d} m, 높이 ${M.PAN.d} m (잘라 연 모습)` });
    const dbl = (g, nm, pal = 'paper') => { const m = part(rg, g, { pal, tone: 'mid', name: nm }); m.material = shadeMat(pal).clone(); m.material.side = THREE.DoubleSide; return m; };
    // the back half: drum (inner and outer faces, the cut wall between), dome, exterior step-rings
    dbl(new THREE.CylinderGeometry(R, R, R, 48, 1, true, Math.PI / 2, Math.PI), "드럼(안쪽 면)").position.set(X, R / 2, 0);
    dbl(new THREE.CylinderGeometry(R + Tw, R + Tw, R * 1.05, 48, 1, true, Math.PI / 2, Math.PI), "드럼 벽(바깥쪽 면, 두께 약 6 m)").position.set(X, R * 0.525, 0);
    for (const sx of [-1, 1]) part(rg, box(Tw, R * 1.05, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "드럼 벽의 단면", pos: [X + sx * (R + Tw / 2), R * 0.525, 0] });
    dbl(new THREE.SphereGeometry(R, 48, 24, Math.PI, Math.PI, oc, Math.PI / 2 - oc), "돔: 코퍼가 있고 꼭대기에 오쿨루스가 열려 있다").position.set(X, R, 0);
    for (let i = 0; i < 3; i++) dbl(new THREE.CylinderGeometry(R + Tw - 0.12 * (i + 1), R + Tw - 0.12 * i, 0.16, 48, 1, false, Math.PI / 2, Math.PI), "돔 바깥의 계단식 고리(엉덩이 부분에 얹힌 무게)").position.set(X, R * 1.05 + 0.08 + 0.16 * i, 0);
    part(rg, new THREE.TorusGeometry(R + Tw + 0.02, 0.05, 6, 48, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI), { pal: 'paper', tone: 'mid', name: "드럼의 코니스", pos: [X, R * 0.55, 0] });
    // the coffers: 5 rings of 28 round the whole dome (half shown), each a sunken box, shrinking toward the top
    const cof = []; for (let r = 0; r < M.PAN.rings; r++) for (let j = 0; j < M.PAN.coffers / 2; j++) cof.push([r, j]);
    const ci = new THREE.InstancedMesh(box(1, 1, 0.08, 0.01), shadeMat('base'), cof.length);
    ci.userData = { tone: 0.4, baseTone: 0.4, part: `격자 천장(코퍼): ${M.PAN.coffers}개씩 ${M.PAN.rings}줄`, home: null, ex: V() }; rg.add(ci);
    const C0 = V(X, R, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), Sc = V();
    cof.forEach(([r, j], n) => {
      const el = 0.1 + r * 0.17, az = Math.PI + Math.PI * (j + 0.5) / (M.PAN.coffers / 2), rr = R * 0.97;
      const p = V(X + rr * Math.cos(el) * Math.cos(az), R + rr * Math.sin(el), rr * Math.cos(el) * Math.sin(az));
      q.setFromRotationMatrix(m4.lookAt(C0, p, UP)); const w = 2 * Math.PI * R * Math.cos(el) / M.PAN.coffers * 0.7;
      m4.compose(p, q, Sc.set(w, R * 0.12, 1)); ci.setMatrixAt(n, m4);
    });
    part(rg, box(2 * R + 2 * Tw + 0.2, 0.12, 0.3, 0.02), { pal: 'base', tone: 'lo', name: "단면선(잘린 곳)", pos: [X, 0.06, 0] });
    const pg = asm('portico', root, { title: "포르티코", sub: `박공 아래, 정면에 ${M.PAN.front}줄로 선 화강암 기둥 ${M.PAN.cols}개` });
    const px = X - R - 2.6, ch = 1.5;
    part(pg, box(2.6, 0.18, 3.8, 0.02), { pal: 'paper', tone: 'mid', name: "포티코의 계단과 기단", pos: [px + 0.5, 0.09, 0] });
    for (let i = 0; i < M.PAN.front; i++) column(pg, { at: [px - 0.6, 0.18, -1.6 + 3.2 * i / (M.PAN.front - 1)], h: ch, r: 0.09, order: 'corinthian', name: "화강암 기둥(코린트식)" });
    for (const zz of [-1.6, -0.69, 0.69, 1.6]) for (const xx of [0.25, 1.0]) column(pg, { at: [px + xx, 0.18, zz], h: ch, r: 0.09, order: 'corinthian', name: "화강암 기둥(코린트식)" });
    part(pg, box(2.2, 0.28, 3.7, 0.02), { pal: 'paper', tone: 'mid', name: "엔타블러처(아그리파의 이름을 새긴 명문)", pos: [px + 0.3, 0.18 + ch + 0.14, 0] });
    gable(pg, { at: [px + 0.3, 0.18 + ch + 0.28, 0], w: 3.7, d: 2.2, h: 0.55, pal: 'paper', name: "페디먼트" }).rotation.y = Math.PI / 2;
    part(pg, box(0.9, 2.6, 4.0, 0.02), { pal: 'paper', tone: 'mid', name: "포티코와 로툰다를 잇는 중간 구조물", pos: [X - R - 0.9, 1.3, 0] });
    const sg = asm('sphere', root, { title: "꼭 맞는 구", sub: "원형 홀의 높이와 같은 너비: 바닥과 돔에 닿는다" });
    part(sg, new THREE.SphereGeometry(R * 0.995, 40, 24), { pal: 'red', tone: 'hi', name: "상상 속의 구, 지름 43.3 m", pos: [X, R, 0], mat: shadeMat('red', { opacity: 0.22 }) });
    const lg = asm('sun', root, { title: "오쿨루스를 통한 햇빛", sub: `지름 약 ${M.PAN.oculus} m의 오쿨루스: 하루 동안 움직이는 빛의 원반` });
    const beam = rod(lg, { r: M.PAN.oculus / 40, pal: 'blue', name: "오쿨루스를 통해 들어오는 햇빛" }); beam.material = shadeMat('blue', { opacity: 0.35 }); beam.userData.home = null;
    const spot = part(lg, cyl(M.PAN.oculus / 40 * 1.4, 0.04, 24), { pal: 'blue', tone: 'hi', name: "햇빛 조각" }); spot.userData.home = null;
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
    part(root, box(W + 0.6, 0.2, D + 0.6, 0.02), { pal: 'base', tone: 'lo', name: "받침대", pos: [X, 0.1, 0] });
    const cg = asm('chest', root, { title: "석관", sub: `대리석, 높이 ${M.LUDO.m} m, ${M.LUDO.found}년 발견` });
    part(cg, box(W, H, D, 0.03), { pal: 'paper', tone: 'mid', name: "대리석 상자", pos: [X, y0 + H / 2, 0] });
    part(cg, box(W + 0.12, 0.14, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "밑단의 몰딩", pos: [X, y0 + 0.07, 0] });
    part(cg, box(W + 0.12, 0.12, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "테두리의 몰딩", pos: [X, y0 + H - 0.06, 0] });
    const face = new THREE.Group(); face.position.set(X, y0, D / 2 - 0.03); root.add(face); const pan = { group: face, w: 1, h: 1 };
    const rgp = asm('romans', root, { title: "로마 병사들", sub: "위: 갑옷을 입고 상황을 장악하고 있다" }), bgp = asm('barbarians', root, { title: "야만인(고트족)", sub: "아래: 수염이 있고 쓰러지며 짓밟힌다" });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    // three layers: back (shallow), middle, front (deep, highest relief); each figure a separate piece so the crowd builds up
    const figs = [];
    for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 12; i++) {
      const low = rand() < 0.5 - 0.12 * (2 - layer), x = -W / 2 + 0.3 + (i + 0.5 * rand()) * (W - 0.6) / 12, y = low ? 0.12 + rand() * 0.55 : 1.05 + rand() * 0.8, h = 0.75 + 0.35 * rand();
      if (Math.abs(x) < 0.5 && y > 1.2) continue;
      const shapes = low ? person(x, y - 0.1, h, { dir: rand() < 0.5 ? 1 : -1, kneel: rand() < 0.5, dress: 'nude', arms: [[2.4 * rand() - 0.6, 1.2 * rand()], [1.5 * rand(), 0.6]] })
        : rand() < 0.3 ? [...horse(x, y - 0.3, h * 0.7, { dir: rand() < 0.5 ? 1 : -1, rear: 0.5 * rand() }), ...person(x, y + 0.05, h * 0.6, { dir: 1, sit: true, arms: [[1.7, 0.2], [0.5, 0.5]] })]
          : person(x, y - 0.25, h, { dir: rand() < 0.6 ? 1 : -1, arms: [[1.6 + rand(), 0.3], [0.8 * rand(), 0.9]], crown: 'cap' });
      const m = sil(low ? bgp : rgp, pan, shapes, { pal: low ? 'blue' : 'base', name: low ? "쓰러지는 야만인" : "투구를 쓴 로마 병사 또는 기병", d: 0.08 + 0.1 * layer, lift: 0.03 + 0.12 * layer });
      m.rotation.z = (rand() - 0.5) * (low ? 0.9 : 0.3); m.userData.home = null; figs.push({ m, t: figs.length });
    }
    figs.forEach(f => { f.t /= figs.length; });
    const gg = asm('general', root, { title: "장군", sub: "가운데 위쪽, 투구를 쓰지 않고 팔을 뻗었다: 혼돈 속의 침착" });
    const gen = sil(gg, pan, [...horse(0, 1.3, 0.75, { dir: 1, rear: 0.2 }), ...person(0.05, 1.68, 0.85, { dir: 1, sit: true, arms: [[2.2, -0.2], [0.4, 0.6]] })], { pal: 'red', tone: 'hi', name: "이마에 X자가 새겨진 채 팔을 뻗은 말 탄 장군", d: 0.18, lift: 0.4 }); gen.userData.home = null;
    labels.push(mark('general', () => V(X, y0 + H + 0.45, D / 2)), mark('barbarians', () => V(X + W / 2 + 0.5, 0.6, D / 2), 'axis'), mark("로마인", () => V(X - W / 2 - 0.5, 2.0, D / 2), 'axis'));
    ups.push(s => { const c = M.crowd(M.U(s, 'ludovisi')); for (const { m, t } of figs) grow(m, smooth(t * 0.8, t * 0.8 + 0.2, c)); grow(gen, smooth(0.85, 1, c)); });
  }

  // ---------- 2.2 the Anavysos Kouros: the Egyptian stride, freed from the block ----------
  // the Athens figure (1.94 m): nude, broad-shouldered and narrow-waisted, heavy rounded thighs, the left foot forward,
  // arms close to the sides with closed fists, long beaded hair down the back, the Archaic smile; no back slab
  {
    const X = ST.kouros, g0 = turntable(root, X, { r: 1.3 });
    const kg = asm('kouros', g0, { title: work(27).title, sub: `${work(27).medium} · 높이 약 ${M.KOUROS.m} m` });
    const m = mannequin(kg, { s: 3, name: "쿠로스" }); pose(m, {}); stepLeft(m, 0.24); m.arms.forEach(a => a.sh.rotation.x = 0.04);
    flesh(m, { name: "쿠로스", hair: true }); const k = m.k;
    part(m.neck, box(0.24 * k, 0.32 * k, 0.07 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "등 뒤로 늘어진 구슬 장식 머리카락", pos: [0, 0.0, -0.09 * k] }).userData.home = null;
    for (let i = 0; i < 6; i++) part(m.neck, cyl(0.012 * k, 0.24 * k, 6).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "머리카락의 구슬 줄", pos: [0, (0.12 - 0.05 * i) * k, -0.13 * k] }).userData.home = null;
    for (const l of m.legs) part(l.hip, new THREE.SphereGeometry(0.075 * k, 14, 10).scale(1, 2.2, 1.1), { pal: 'paper', tone: 'mid', name: "허벅지(묵직하고 둥글다)", pos: [0, -0.2 * k, 0.01 * k] }).userData.home = null;
    paint(m.group, 'red');
    const bg = asm('block', g0, { title: "블록", sub: "이집트 조각상은 돌에 이어져 있고, 쿠로스는 자유롭게 서 있다" });
    const blkm = part(bg, box(1.1, 3.1, 1.0, 0.04), { pal: 'blue', tone: 'mid', name: "돌덩이(멘카우라가 자기 돌에 붙들려 있는 것처럼)", pos: [0, 1.55, 0], mat: shadeMat('blue', { opacity: 0.3 }).clone() });
    blkm.userData.home = null;
    labels.push(mark("왼발을 앞으로", () => m.legs[1].knee.getWorldPosition(T1).add(V(0.7, -0.3, 0.3))), mark("블록", () => V(X - 0.9, 3.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'kouros'); g0.rotation.y = 0.5 * Math.sin(TAU * u); alpha(blkm, 0.3 * M.blockU(u)); });
  }

  // ---------- 2.2 the Doryphoros: contrapposto, the hips and shoulders tilting opposite ways; the Canon's measure ----------
  {
    const X = ST.doryphoros, g0 = turntable(root, X, { r: 1.3 }), s3 = 3;
    const dg = asm('dory', g0, { title: work(34).title, sub: `${work(34).artist} · 로마 모사본, 높이 ${M.DORY.m} m` });
    const m = mannequin(dg, { s: s3, name: "도리포로스" }); flesh(m, { name: "도리포로스", hair: true });
    const spear = rod(dg, { r: 0.025, pal: 'dark', name: "창(사라짐, 왼손에 들었다)" }); spear.userData.home = null;
    const hg = asm('hips', root, { title: "엉덩이선", sub: "기울어 있다: 체중은 오른쪽 다리에 실리고 왼쪽은 편안하다" });
    const sg = asm('shoulders', root, { title: "어깨선", sub: "반대쪽으로 기울어 있다: 콘트라포스토" });
    const hip = rod(hg, { r: 0.035, pal: 'red', name: "엉덩이를 지나는 선" }), sho = rod(sg, { r: 0.035, pal: 'blue', name: "어깨를 지나는 선" });
    hip.userData.home = sho.userData.home = null;
    const cg = asm('canon', root, { title: "카논", sub: `각 부분이 비례를 이룬다: 머리는 키의 약 1/${M.DORY.heads}` });
    for (let i = 0; i < M.DORY.heads; i++) part(cg, box(0.12, s3 / M.DORY.heads * 0.96, 0.12, 0.01), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: `머리 높이 하나(${M.DORY.heads} 중 ${i + 1}번째)`, pos: [X + 1.6, 0.2 + s3 / M.DORY.heads * (i + 0.5), 0] });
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
    const ag = asm('augustus', g0, { title: work(43).title, sub: `${work(43).medium} · 높이 ${M.AUG.m} m` });
    const m = mannequin(ag, { s: 3, name: "아우구스투스" }); flesh(m, { name: "아우구스투스", hair: true });
    // the cuirass over the chest, its leather flaps (pteruges) below, and the general's cloak wrapped round the hips and over the left arm
    { const k = m.k, P = (j, geo, nm, pos) => { part(j, geo, { pal: 'base', tone: 'mid', name: nm, pos }).userData.home = null; };
      P(m.chest, cyl(0.17 * k, 0.5 * k, 22, 0.24 * k).scale(1, 1, 0.66), "흉갑: 그 위에서 파르티아인이 로마 군기를 돌려준다", [0, 0.27 * k, 0.005 * k]);
      P(m.pelvis, cyl(0.25 * k, 0.24 * k, 22, 0.19 * k).scale(1, 1, 0.8), "흉갑 아래의 가죽 띠(프테루게스)", [0, -0.1 * k, 0]);
      P(m.pelvis, new THREE.TorusGeometry(0.2 * k, 0.06 * k, 8, 24).rotateX(Math.PI / 2).scale(1, 1, 0.8), "엉덩이에 감은 외투(파루다멘툼)", [0, 0.04 * k, 0]);
      P(m.arms[1].el, box(0.14 * k, 0.5 * k, 0.1 * k, 0.03 * k), "왼쪽 팔뚝에 걸친 외투", [0.03 * k, -0.3 * k, 0]); }
    pose(m, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armL: 2.3, foreL: 0.25, armR: 0.3, foreR: 1.2 });
    paint(m.arms[0].sh, 'red');
    part(ag, box(0.22, 0.5, 0.22, 0.04), { pal: 'base', tone: 'mid', name: "돌고래를 탄 쿠피도(가문의 신적 조상인 베누스)", pos: [-0.42, 0.45, 0.1] });
    const gg = asm('ghost', g0, { title: "도리포로스", sub: "폴리클레이토스의 자세와 비례를 빌려 왔다" });
    const gh = mannequin(gg, { s: 3, name: "도리포로스(본보기)" }); flesh(gh, { name: "도리포로스(본보기)" }); pose(gh, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armR: 0.3, foreR: 1.2 });
    const gm = paint(gh.group, 'blue', 0.3);
    labels.push(mark("치켜든 팔", () => m.arms[0].el.getWorldPosition(T1).add(V(-0.3, 0.7, 0.3))), mark("그 아래의 도리포로스", () => V(X + 1.2, 1.0, 0.4), 'axis'), mark("큐피드", () => V(X - 0.9, 0.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'augustus'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.ghostU(u); gm.uniforms.uOpacity.value = 0.32 * a; gh.group.visible = a > 0.02; });
  }

  // ---------- 2.2 the Colosseum: four storeys of arches and orders rising, cut open on the concrete vaults ----------
  // the outer wall as it stands on the north side: 80 arches a storey on the lower three, framed by Tuscan, Ionic and
  // Corinthian half-columns under continuous entablatures, then the solid attic with Corinthian pilasters and small
  // windows. The near half is cut down to the ground storey, opening the structure: radial walls carrying ring vaults
  // (red), and over them, on the far half, the seating (cavea) in three tiers down to the arena
  {
    const X = ST.colosseum, k = 0.06, A = M.COL.a / 2 * k, B = M.COL.b / 2 * k, n = M.COL.arches, bay = 32.6 / n;
    ground(root, { at: [X, 0, 0], w: 14, d: 12, name: "땅" });
    part(root, cyl(1, 0.06, 64).scale(A * 0.45, 1, B * 0.4), { pal: 'board', tone: 'lo', name: "경기장 바닥(지하 시설 위)", pos: [X, 0.03, 0] });
    const sg = asm('storeys', root, { title: "네 개 층", sub: `각 층에 아치 ${M.COL.arches}개: 그리스 오더를 장식으로 쌓았다` });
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
        ring(g, archGeo(h * 0.86), 'paper', `${st.name.split(':')[0].toLowerCase()}의 아케이드`, i === 0 ? all : far, 0);
        ring(g, cyl(bay * 0.09, h * 0.86, 10), 'paper', `${order}`, (i === 0 ? all : far).map(t => t + Math.PI / n), h * 0.43, 0.27);
        const ent = new THREE.CylinderGeometry(1, 1, h * 0.14, 96, 1, true, i === 0 ? 0 : Math.PI / 2, i === 0 ? TAU : Math.PI).scale(A + 0.3, 1, B + 0.3);
        const em = part(g, ent, { pal: 'paper', tone: 'mid', name: `${st.name.split(':')[0].toLowerCase()} 위의 엔타블러처`, pos: [0, h * 0.93, 0] }); em.material = shadeMat('paper').clone(); em.material.side = THREE.DoubleSide;
      } else {
        const wall = new THREE.CylinderGeometry(1, 1, h, 64, 1, true, Math.PI / 2, Math.PI).scale(A + 0.27, 1, B + 0.27);
        const m = part(g, wall, { pal: 'paper', tone: 'mid', name: st.name, pos: [0, h / 2, 0] }); m.material = shadeMat('paper').clone(); m.material.side = THREE.DoubleSide;
        ring(g, box(bay * 0.18, h * 0.9, 0.06, 0.01), 'paper', "고층부(애틱)의 코린트식 벽기둥", far.filter((_, j) => j % 2 === 0), h * 0.45, 0.3);
        ring(g, box(bay * 0.3, h * 0.2, 0.06, 0.01), 'dark', "고층부(애틱)의 작은 창", far.filter((_, j) => j % 2 === 1), h * 0.55, 0.3);
      }
      levels.push({ g, h, y0 }); y0 += h;
    });
    // the seating, on the far half: three tiers rising from the arena wall to the attic
    const H3 = levels[2].y0 + levels[2].h, seats = [];
    [[0.5, 0.64, 0.12, 0.42], [0.64, 0.8, 0.42, 0.78], [0.8, 0.95, 0.78, 1.0]].forEach(([r0, r1, h0, h1], i) => {
      const c = new THREE.CylinderGeometry(r1, r0, (h1 - h0) * H3, 64, 1, true, Math.PI / 2, Math.PI).scale(A, 1, B);
      const m = part(sg, c, { pal: 'base', tone: 'mid', name: `관람석, ${i + 1}층(높을수록 신분이 낮다)`, pos: [X, (h0 + h1) / 2 * H3, 0] }); m.material = shadeMat('base').clone(); m.material.side = THREE.DoubleSide; seats.push(m);
    });
    part(sg, new THREE.CylinderGeometry(0.5, 0.5, 0.12 * H3, 64, 1, true).scale(A, 1, B), { pal: 'paper', tone: 'mid', name: "경기장을 둘러싼 포디움 벽", pos: [X, 0.06 * H3, 0] }).material.side = THREE.DoubleSide;
    const vg = asm('vaults', root, { title: "콘크리트 볼트와 방사형 벽", sub: "좌석 아래: 관중을 떠받치는 로마의 혁신" });
    const vaults = [];
    for (let j = 0; j < 24; j++) {
      const t = Math.PI * (j + 0.5) / 24, ci = Math.cos(t), si = Math.sin(t), r0 = 0.52;
      const m = part(vg, box(A * (1 - r0) * 0.95, H3 * 0.5, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "콘크리트 반원통 볼트를 받치는 방사형 벽(위는 관중석)" });
      m.position.set(X + (A * (1 + r0) / 2) * ci, H3 * 0.25, (B * (1 + r0) / 2) * si); m.rotation.y = -Math.atan2(B * si, A * ci); m.userData.home = null; vaults.push(m);
    }
    for (const f of [0.62, 0.8]) { const m = part(vg, new THREE.CylinderGeometry(1, 1, 0.1, 64, 1, true, -Math.PI / 2, Math.PI).scale(A * f, 1, B * f), { pal: 'red', tone: 'hi', name: "건물을 둘러싼 배럴 볼트 천장의 환형 복도", pos: [X, H3 * 0.42, 0] }); m.material = shadeMat('red').clone(); m.material.side = THREE.DoubleSide; m.userData.home = null; vaults.push(m); }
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
    ground(root, { at: [X, 0, 1], w: 16, d: 14, name: "데이르엘바리의 사막 바닥" });
    const cl = asm('cliff', root, { title: "절벽", sub: "신전은 그 뒤쪽 바위에 맞물려 지어졌다" });
    { const c = part(cl, new THREE.CylinderGeometry(9, 9.5, 4.2, 40, 1, true, Math.PI * 0.72, Math.PI * 0.56), { pal: 'base', tone: 'lo', name: "만을 따라 굽어진 석회암 절벽", pos: [X, 2.1, 3.8] }); c.material = shadeMat('base').clone(); c.material.side = THREE.DoubleSide; }
    part(cl, box(1.2, 1.4, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "절벽을 파서 만든 아문 신전", pos: [X, 2.7, -4.6] });
    const tg = asm('terraces', root, { title: `테라스 ${M.HAT.terraces}단`, sub: "각 단의 앞면에 네모난 기둥의 열주" });
    const T = [{ y: 0.15, z: [1.5, 6], w: 13 }, { y: 1.1, z: [-1.5, 1.5], w: 11 }, { y: 2.0, z: [-4.2, -1.5], w: 9 }];
    const tiers = T.map((t, i) => {
      const g = new THREE.Group(); tg.add(g);
      part(g, box(t.w, t.y, t.z[0] - t.z[1] < 0 ? t.z[1] - t.z[0] : t.z[0] - t.z[1], 0.02), { pal: 'paper', tone: 'mid', name: `테라스 ${i + 1}`, pos: [X, t.y / 2, (t.z[0] + t.z[1]) / 2] });
      if (i > 0) for (let j = 0; j < 22; j++) { const x = X - t.w / 2 + 0.3 + j * (t.w - 0.6) / 21; if (Math.abs(x - X) < 0.6) continue; for (const dz of [0.25, 0.6]) part(g, box(0.18, t.y - T[i - 1].y, 0.18, 0.01), { pal: 'paper', tone: 'mid', name: dz < 0.5 ? "열주랑의 네모 기둥(앞줄)" : "열주랑의 네모 기둥(뒷줄)", pos: [x, T[i - 1].y + (t.y - T[i - 1].y) / 2, t.z[1] + 0.85 - dz] }); }
      // the colonnade on the top terrace's front: pillars with standing statues of Hatshepsut as Osiris against them
      if (i === 2) for (let j = 0; j < 12; j++) { const x = X - 4 + j * 8 / 11; if (Math.abs(x - X) < 0.5) continue; part(g, box(0.2, 1.1, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "위층 열주랑의 기둥", pos: [x, t.y + 0.55, t.z[1] - 0.4] }); part(g, cyl(0.09, 0.9, 10, 0.07), { pal: 'paper', tone: 'mid', name: "기둥에 기대어 오시리스로 표현된 하트셉수트", pos: [x, t.y + 0.45, t.z[1] - 0.25] }); part(g, new THREE.SphereGeometry(0.08, 10, 8), { pal: 'paper', tone: 'mid', name: "기둥에 기대어 오시리스로 표현된 하트셉수트", pos: [x, t.y + 0.98, t.z[1] - 0.25] }); }
      g.userData.home = null; return g;
    });
    const rg = asm('ramps', root, { title: "경사로", sub: "하나의 축: 골짜기에서 절벽 속 성소를 향해 올라간다" });
    const R = [[V(X, 0.15, 5.4), V(X, 1.1, 1.75)], [V(X, 1.1, 0.6), V(X, 2.0, -1.25)]];
    const ramps = R.map(([a, b]) => between(rg, a, b, { w: 1.0, h: 0.1, pal: 'red', tone: 'hi', name: "경사면" }));
    const path = [V(X, 0.2, 7.5), R[0][0], R[0][1], R[1][0], R[1][1], V(X, 2.05, -4.0)].map(p => p.clone().add(V(0, 0.08, 0)));
    const walker = pawn(rg, { pal: 'red', name: "올라가는 행렬", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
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
    part(root, box(7, 0.16, 4.5, 0.02), { pal: 'base', tone: 'lo', name: "매장실 바닥", pos: [X, 0.08, 0] });
    const layers = [];
    // a mummiform coffin: a body of revolution lying along x (feet at +x), flattened, with a face and nemes at the head end
    const mummy = (L, Wd, pal, nm) => {
      const g = new THREE.Group();
      const prof = [[0.001, 0], [0.16, 0.02], [0.2, 0.1], [0.18, 0.3], [0.24, 0.55], [0.3, 0.7], [0.32, 0.8], [0.26, 0.86], [0.3, 0.92], [0.2, 0.99], [0.001, 1.0]];
      part(g, lathe(prof.map(([r, y]) => [r * Wd * 1.6, y * L]), 0.62, 28).rotateZ(Math.PI / 2), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [L / 2, 0, 0] });
      part(g, new THREE.ConeGeometry(0.34 * Wd * 1.6, 0.22 * L, 4).rotateY(Math.PI / 4).rotateZ(Math.PI / 2).scale(1, 1, 0.9), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: 네메스 두건`, pos: [-L * 0.38, 0, 0] });
      part(g, box(0.06 * L, 0.035 * L, 0.04 * L, 0.01), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: 가짜 수염`, pos: [-L * 0.3, 0.17 * Wd * 1.6, 0] });
      return g;
    };
    const add = (g, obj, H, op) => { obj.position.set(X, 0.16 + H / 2, 0); g.add(obj); obj.traverse(o => { if (o.isMesh) { own(o); o.userData.home = null; } }); obj.userData.home = null; layers.push({ m: obj, H, op }); return obj; };
    const shrine = (L, W, H, nm) => { const s = new THREE.Group(); part(s, box(L, H * 0.85, W, 0.06), { pal: 'board', tone: 'mid', name: nm, pos: [0, -H * 0.075, 0] }); part(s, box(L + 0.12, H * 0.15, W + 0.12, 0.04), { pal: 'board', tone: 'mid', name: `${nm}: 카베토 코니스와 지붕`, pos: [0, H * 0.425, 0] }); return s; };
    const sg = asm('shrines', root, { title: "금박 입힌 성소 네 개", sub: "겹겹이 들어가 매장실을 채운 나무 상자들" });
    for (let i = 0; i < M.NEST[0].n; i++) add(sg, shrine(5.6 - 0.35 * i, 3.4 - 0.3 * i, 2.6 - 0.25 * i, `금박을 입힌 사당 ${M.NEST[0].n}개 중 ${i + 1}번째`), 2.6 - 0.25 * i, 0.4);
    const cg = asm('sarcophagus', root, { title: "석관", sub: "규암, 감실 안" });
    add(cg, (() => { const s = new THREE.Group(); part(s, box(3.9, 1.3, 1.95, 0.05), { pal: 'paper', tone: 'mid', name: "규암 석관(모서리마다 여신의 날개가 있다)", pos: [0, -0.1, 0] }); part(s, box(4.0, 0.2, 2.05, 0.04), { pal: 'paper', tone: 'mid', name: "화강암 뚜껑", pos: [0, 0.65, 0] }); return s; })(), 1.5, 0.45);
    const og = asm('coffins', root, { title: "바깥 관과 가운데 관", sub: "금박 입힌 나무, 왕의 모습" });
    add(og, mummy(3.4, 0.62, 'base', "바깥 관(금박을 입힌 나무)"), 1.05, 0.5); add(og, mummy(3.0, 0.52, 'base', "가운데 관(금박을 입힌 나무에 유리와 돌을 상감)"), 0.9, 0.5);
    const gg = asm('gold', root, { title: "가장 안쪽 관", sub: `순금, ${M.TUT.kg} kg: 오시리스로서의 왕이 교차한 팔에 갈고리 지팡이와 도리깨를 들었다` });
    const gold = mummy(2.6, 0.44, 'red', "가장 안쪽 관(순금)"); gold.position.set(X, 0.16 + 0.42, 0); gg.add(gold);
    for (const sx of [-1, 1]) {
      part(gg, cyl(0.035, 0.75, 8).rotateZ(Math.PI / 2 + sx * 0.5), { pal: 'red', tone: 'hi', name: "교차한 팔", pos: [X - 0.55, 0.8, sx * 0.12] });
      part(gg, cyl(0.025, 0.6, 8).rotateX(Math.PI / 2 - 0.3 * sx), { pal: 'red', tone: 'hi', name: sx < 0 ? "갈고리(왕권)" : "도리깨(풍요와 권위)", pos: [X - 0.75, 0.86, sx * 0.05] });
    }
    part(gg, new THREE.TorusGeometry(0.42, 0.04, 6, 24, Math.PI).rotateX(Math.PI / 2).scale(1.4, 1, 0.65), { pal: 'red', tone: 'hi', name: "몸을 감싼 네크베트와 와지트의 날개", pos: [X + 0.1, 0.72, 0] });
    labels.push(mark("순금", () => V(X, 1.6, 0.6)), { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => `${layers.length}겹 중 ${layers.filter(l => l.f > 0.6).length}겹을 들어 올림` });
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
    part(root, box(14, top, 12, 0.03), { pal: 'base', tone: 'lo', name: "페르세폴리스의 테라스", pos: [X, top / 2, 0] });
    const hg = asm('hall', root, { title: `홀: 기둥 ${M.APA.hall}개`, sub: `여섯 줄 여섯 열, 세 면에 열두 개씩의 포르티코: 모두 ${M.APA.total}개, 높이 약 ${M.APA.m} m` });
    const at = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) at.push([X + (i - 2.5) * sp, zc + (j - 2.5) * sp]);
    for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) at.push([X + (i - 2.5) * sp, zc + 3.9 + r * 0.8], [X - 3.9 - r * 0.8, zc + (i - 2.5) * sp], [X + 3.9 + r * 0.8, zc + (i - 2.5) * sp]);
    const inst = (geo, nm, list, pal = 'paper') => { const im = new THREE.InstancedMesh(geo, shadeMat(pal), list.length); im.userData = { tone: 0.6, baseTone: 0.6, part: nm, home: null, ex: V() }; const m4 = new THREE.Matrix4(); list.forEach((p, i) => { m4.makeTranslation(...p); im.setMatrixAt(i, m4); }); hg.add(im); return im; };
    inst(cyl(0.24, 0.22, 16, 0.12), "종 모양 기둥 받침(뒤집힌 연꽃)", at.map(([x, z]) => [x, top + 0.11, z]));
    inst(cyl(0.12, Hc, 16, 0.1), "홈이 파인 매우 가는 돌기둥", at.map(([x, z]) => [x, top + 0.22 + Hc / 2, z]));
    inst(box(0.22, 0.45, 0.22, 0.02), "주두: 볼류트와 야자 잎 관", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.22, z]));
    inst(box(0.7, 0.26, 0.22, 0.03), "등을 맞댄 두 황소의 앞부분으로 된 주두(지붕 들보를 받쳤다)", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.58, z]));
    inst(new THREE.SphereGeometry(0.11, 10, 8), "주두의 황소 머리", at.flatMap(([x, z]) => [[x - 0.36, top + 0.22 + Hc + 0.66, z], [x + 0.36, top + 0.22 + Hc + 0.66, z]]));
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) part(hg, box(2.2, Hc + 0.8, 2.2, 0.02), { pal: 'paper', tone: 'lo', name: "모서리 망루", pos: [X + sx * 4.3, top + (Hc + 0.8) / 2, zc + sz * 4.3] });
    const stg = asm('stairs', root, { title: "계단", sub: "제국 여러 민족이 선물을 가져오는 모습을 새긴 계단 면" });
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) part(stg, box(0.45, top * (i + 1) / 6, 1.0, 0.01), { pal: 'paper', tone: 'mid', name: "이중 계단: 가운데에서 바깥쪽으로 올라가는 두 갈래 계단", pos: [X + sx * (0.4 + 0.45 * i), top * (i + 1) / 12, 6.5] });
    part(stg, box(0.8, top, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "중앙 패널(왕의 알현 장면이 여기에 새겨졌다)", pos: [X, top / 2, 6.5] });
    const face = new THREE.Group(); face.position.set(X, 0, 6.0); root.add(face); const pan = { group: face, w: 1, h: 1 };
    sil(stg, pan, [0.02, 0.27, 0.52, 0.77].map(y => seg([-7, y], [-3.2, y], 0.02)).concat([0.02, 0.27, 0.52, 0.77].map(y => seg([3.2, y], [7, y], 0.02))), { pal: 'dark', name: "부조의 단 구분선", d: 0.02 });
    sil(stg, pan, Array.from({ length: 12 }, (_, i) => person(-6.8 + 0.3 * i, 0.04, 0.68, { dir: 1, arms: [[0.3, 0.2], [0.1, 0]], dress: 'robe', crown: 'cap' })).flat(), { pal: 'paper', name: "창과 방패를 든 페르시아와 메디아 근위병", d: 0.03 });
    const dg = asm('delegations', root, { title: `사절단 ${M.APA.delegations}팀`, sub: "저마다 자기 옷차림과 선물을 들고 왕에게 이끌려 가는 모습" });
    // three registers of bearers walking left toward the centre, a gift (a vessel, an animal) between each group
    const rows = [0.04, 0.29, 0.54].map(y => sil(dg, pan, Array.from({ length: 13 }, (_, i) => i % 3 === 2 ? [circ(3.4 + 0.3 * i, y + 0.15, 0.1, 0.12), seg([3.4 + 0.3 * i - 0.12, y + 0.04], [3.4 + 0.3 * i + 0.12, y + 0.04], 0.06)] : person(3.4 + 0.3 * i, y, 0.62, { dir: -1, arms: [[1.1, 0.5], [1.0, 0.6]], dress: i % 2 ? 'kilt' : 'robe' })).flat(), { pal: 'red', tone: 'hi', name: "공물(그릇, 동물, 천)을 바치는 사절단", d: 0.05 }));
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
    part(root, new THREE.ExtrudeGeometry(rock, { depth: y, bevelEnabled: false }).rotateX(-Math.PI / 2), { pal: 'base', tone: 'lo', name: "아크로폴리스의 바위", pos: [X, 0, 0] });
    const pg = asm('parthenon', root, { title: "파르테논", sub: `도리아식, 기둥 ${M.PARTH.ends} × ${M.PARTH.sides}개, ${M.PARTH.l} × ${M.PARTH.w} m` });
    const L = M.PARTH.l * k, Wp = M.PARTH.w * k, px = X + 3, pz = 2.2, ch = 1.04;
    for (let i = 0; i < 3; i++) part(pg, box(L + 0.5 - 0.16 * i, 0.08, Wp + 0.5 - 0.16 * i, 0.01), { pal: 'red', tone: 'hi', name: "스타일로베이트와 계단(가운데가 살짝 위로 휘어 있다)", pos: [px, y + 0.04 + 0.08 * i, pz] });
    const cy = y + 0.24;
    for (let i = 0; i < M.PARTH.sides; i++) for (const zz of [-1, 1]) column(pg, { at: [px - L / 2 + L * i / (M.PARTH.sides - 1), cy, pz + zz * Wp / 2], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "도리아식 기둥" });
    for (let i = 1; i < M.PARTH.ends - 1; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * L / 2, cy, pz - Wp / 2 + Wp * i / (M.PARTH.ends - 1)], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "도리아식 기둥" });
    for (let i = 0; i < 6; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * (L / 2 - 0.55), cy, pz - 1.0 + 2.0 * i / 5], h: ch * 0.95, r: 0.08, pal: 'red', tone: 'hi', name: "안쪽 현관(프로스타일)의 기둥" });
    part(pg, box(L - 1.5, ch, Wp - 0.95, 0.02), { pal: 'red', tone: 'mid', name: "켈라(아테나 파르테노스가 금과 상아로 만들어 서 있었다)와 그 뒤의 보물 창고", pos: [px, cy + ch / 2, pz] });
    part(pg, box(L + 0.2, 0.22, Wp + 0.2, 0.01), { pal: 'red', tone: 'hi', name: "엔타블러처: 아키트레이브, 그리고 트리글리프와 메토프의 프리즈", pos: [px, cy + ch + 0.11, pz] });
    gable(pg, { at: [px, cy + ch + 0.22, pz], w: Wp + 0.25, d: L + 0.25, h: 0.45, pal: 'red', name: "페디먼트와 지붕" }).rotation.y = Math.PI / 2;
    const og = asm('others', root, { title: "다른 건물들", sub: "프로필라이아, 에레크테이온, 아테나 니케 신전" });
    const q = (x, z, w, d, h, nm, y0 = y) => part(og, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', name: nm, pos: [X + x, y0 + h / 2, z] });
    // the Propylaia: a gate hall with six Doric columns front and back, a pediment, and two wings to the north and south
    q(-10, 0.6, 2.0, 2.4, 0.9, "프로필라이아: 중앙 문간 홀");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 11.1, y, 0.6 - 1.0 + 0.4 * i], h: 0.9, r: 0.07, name: "프로필라이아의 도리아식 기둥" });
    gable(og, { at: [X - 10, y + 0.9, 0.6], w: 2.5, d: 2.2, h: 0.35, name: "프로필라이아의 페디먼트" }).rotation.y = Math.PI / 2;
    q(-11, -1.9, 1.6, 1.4, 0.7, "프로필라이아: 북쪽 날개(회화 전시실 피나코테케)"); q(-11, 2.9, 1.2, 1.0, 0.7, "프로필라이아: 남쪽 날개");
    part(og, box(1.6, 0.6, 1.4, 0.02), { pal: 'paper', tone: 'lo', name: "니케 보루", pos: [X - 12.2, y + 0.3 - 0.6, 4.2] });
    q(-12.2, 4.2, 0.5, 0.8, 0.45, "아테나 니케 신전(앞뒤에 이오니아식 기둥 네 개)", y);
    part(og, cyl(0.06, 1.6, 8), { pal: 'dark', tone: 'mid', name: "아테나 프로마코스(페이디아스의 청동상), 바다에서 바라본 모습", pos: [X - 7.2, y + 0.8, -0.6] });
    // the Erechtheion: the main block with an Ionic east porch, a north porch, and the Porch of the Maidens on the south
    q(-1.5, -3.6, 2.3, 1.2, 0.85, "에레크테이온: 본 신전(아테나와 포세이돈의 사당)");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 0.2, y, -4.1 + 0.2 * i], h: 0.85, r: 0.05, order: 'ionic', name: "동쪽 현관의 이오니아식 기둥" });
    q(-2.2, -4.6, 1.0, 0.8, 0.95, "에레크테이온: 북쪽 현관");
    part(og, box(0.9, 0.35, 0.6, 0.02), { pal: 'paper', tone: 'mid', name: "소녀상 현관의 포디움", pos: [X - 2.3, y + 0.17, -2.75] });
    for (let i = 0; i < 6; i++) { const m = mannequin(og, { at: [X - 2.6 + 0.3 * (i % 4), y + 0.35, -2.6 - 0.25 * Math.floor(i / 4) - (i > 3 ? 0 : 0)], s: 0.5, name: "카리아티드(여인으로 조각한 기둥)" }); pose(m, { hip: 0.08 }); }
    part(og, box(0.95, 0.08, 0.65, 0.01), { pal: 'paper', tone: 'mid', name: "소녀상 현관의 지붕", pos: [X - 2.3, y + 0.89, -2.75] });
    part(og, box(0.6, 0.15, 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "아테나의 큰 제단", pos: [X + 9.2, y + 0.07, 0.4] });
    const wg = asm('route', root, { title: "판아테나이아 행렬", sub: "프로필라이아를 지나 파르테논을 따라 동쪽 끝의 제단으로" });
    const W = [V(X - 15, 0.3, 1.4), V(X - 12.2, y + 0.05, 0.6), V(X - 6, y + 0.05, 0.0), V(X + 2, y + 0.05, -0.4), V(X + 9.2, y + 0.05, 0.0)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.06, pal: 'blue', name: "행렬의 경로" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "행렬", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("파르테논", () => V(px, 3.2, pz)), mark("프로필라이아", () => V(X - 10, 2.7, 0.6), 'axis'), mark("에레크테이온", () => V(X - 1.5, 2.6, -3.6), 'axis'), mark("아테나 니케", () => V(X - 12.6, 2.0, 4.6), 'axis'), mark('procession', () => walker.position.clone().add(V(0, 0.8, 0))));
    ups.push(s => { walker.position.copy(along(W, M.procession(M.U(s, 'acropolis')))); });
  }

  // ---------- 2.3 the House of the Vettii: entry, atrium, peristyle on one axis; the view straight through ----------
  {
    const X = ST.vettii, h = 0.6;
    ground(root, { at: [X, 0, 0], w: 11, d: 14, name: "지표면" });
    const hg = asm('house', root, { title: "집", sub: `기원후 ${M.VETTII.rebuilt[0]}년 지진 뒤 재건, ${M.VETTII.rebuilt[1]}년에 매몰` });
    walls(hg, [[-0.6, 6], [-0.6, 4], [-3, 4], [-3, 0], [-4.2, 0], [-4.2, -6.5], [4.2, -6.5], [4.2, 0], [3, 0], [3, 4], [0.6, 4], [0.6, 6]], { at: [X, 0, 0], h, name: "벽" });
    walls(hg, [[-3, 2], [-1.6, 2]], { at: [X, 0, 0], h, name: "아트리움에 면한 방의 벽" }); walls(hg, [[3, 2], [1.6, 2]], { at: [X, 0, 0], h, name: "아트리움에 면한 방의 벽" });
    walls(hg, [[-3, 0], [-1.2, 0]], { at: [X, 0, 0], h, name: "벽" }); walls(hg, [[3, 0], [1.2, 0]], { at: [X, 0, 0], h, name: "벽" });
    const pg = asm('peristyle', root, { title: "페리스타일", sub: "기둥으로 둘러싼 정원, 벽은 네 번째 양식으로 그림" });
    for (let i = 0; i < 6; i++) for (const zz of [-1.0, -5.5]) column(pg, { at: [X - 3 + 1.2 * i, 0, zz], h: 1.0, r: 0.07, order: 'doric', name: "페리스타일의 기둥" });
    for (let j = 1; j < 4; j++) for (const xx of [-3, 3]) column(pg, { at: [X + xx, 0, -1.0 - 1.125 * j], h: 1.0, r: 0.07, order: 'doric', name: "페리스타일의 기둥" });
    part(pg, box(5.4, 0.08, 4.0, 0.02), { pal: 'base', tone: 'lo', name: "정원", pos: [X, 0.04, -3.25] });
    const ig = asm('impluvium', root, { title: "임플루비움", sub: "지붕의 구멍(콤플루비움)으로 들어오는 빗물을 받는 수조" });
    part(ig, box(1.4, 0.1, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "임플루비움(빗물 수조)", pos: [X, 0.05, 2.0] });
    const roof = own(part(ig, box(1.4, 0.05, 1.0, 0.01), { pal: 'blue', tone: 'lo', name: "콤플루비움(위쪽 지붕의 구멍)", pos: [X, h + 0.5, 2.0] })); alpha(roof, 0.25);
    const ag = asm('axis', root, { title: "축", sub: "문에서 아트리움을 지나 정원까지: 보이도록 만든 전망" });
    const sight = rod(ag, { r: 0.05, pal: 'red', name: "입구에서의 시선" }); sight.userData.home = null;
    const walker = pawn(ag, { pal: 'red', name: "방문객", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("파우케스(입구)", () => V(X + 1.4, 0.4, 5.4), 'axis'), mark('atrium', () => V(X - 2.3, 0.9, 3.0), 'axis'), mark('peristyle', () => V(X + 3.6, 1.5, -3.2), 'axis'), mark("시선의 축", () => V(X + 0.4, 1.0, 0.5)));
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
      P(cyl(0.34, 0.6, 20, old ? 0.24 : 0.3).scale(1, 1, 0.9), old ? "길고 힘줄이 불거진 목" : "살진 목", [0, 0.3, 0]);
      if (old) for (const sx of [-1, 1]) bone(g, V(sx * 0.14, 0.05, 0.12), V(sx * 0.06, 0.62, 0.2), 0.04, 0.03, { pal, name: `${nm}: 목의 힘줄` });
      P(new THREE.SphereGeometry(0.6, 32, 24).scale(old ? 0.78 : 0.86, old ? 1.1 : 1.02, 0.95), old ? "길고 뼈가 드러난 두개골, 짧게 깎은 머리" : 'head', [0, 1.05, 0]);
      P(new THREE.SphereGeometry(0.62, 28, 14, 0, TAU, 0, Math.PI * (old ? 0.38 : 0.48)).scale(old ? 0.79 : 0.9, old ? 1.08 : 1.05, 0.98), old ? "짧게 깎은 머리" : "풍성하게 곱슬거리는 머리", [0, old ? 1.1 : 1.08, -0.04]);
      P(new THREE.SphereGeometry(0.38, 20, 12).scale(1, old ? 0.95 : 0.8, 0.6), old ? "피부가 팽팽하게 당겨진 턱" : "통통한 뺨과 턱", [0, old ? 0.72 : 0.78, 0.2]);
      P(box(old ? 0.48 : 0.5, 0.09, 0.12, 0.04), old ? "두툼한 눈두덩" : "매끈한 이마", [0, 1.2, 0.47]);
      for (const sx of [-1, 1]) {
        P(new THREE.SphereGeometry(0.07, 12, 8).scale(1.3, old ? 0.6 : 0.8, 0.6), old ? "무거운 눈꺼풀 아래 깊이 들어간 눈" : 'eye', [sx * 0.18, 1.1, old ? 0.43 : 0.48]);
        P(box(0.08, 0.2, 0.12, 0.03), 'ear', [sx * (old ? 0.47 : 0.52), 1.05, 0]);
        if (old) P(new THREE.SphereGeometry(0.1, 12, 8).scale(1, 0.7, 0.7), "움푹 파인 뺨 위로 솟은 광대뼈", [sx * 0.3, 0.98, 0.38]);
      }
      // the nose: a wedge, hooked on the old man, straight down from the brow on the ideal head
      const nose = new THREE.Shape(old ? [[0, 0.22], [0.07, 0.1], [0.06, -0.12], [0, -0.14], [-0.02, 0.18]].map(([z, y]) => new THREE.Vector2(z, y)) : [[0, 0.22], [0.12, -0.12], [0, -0.13]].map(([z, y]) => new THREE.Vector2(z, y)));
      P(new THREE.ExtrudeGeometry(nose, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.05, 0, 0), old ? "길게 굽은 매부리코" : "곧은 코", [0, 0.98, 0.5]);
      P(box(old ? 0.18 : 0.2, old ? 0.025 : 0.05, 0.06, 0.012), old ? "얇고 꼭 다문 입" : "도톰한 입술", [0, 0.8, old ? 0.47 : 0.5]);
    };
    const vg = asm('veristic', t1, { title: work(42).title, sub: `${work(42).medium} · 약 ${M.PATR.cm} cm: 베리즘, 미덕으로서의 노년` });
    bust(vg, true, 'paper', "귀족의 머리");
    const wg = asm('wrinkles', t1, { title: "주름", sub: "매끈하게 지우지 않고 남긴 깊은 선: 경험, 진지함(그라비타스)" });
    for (const [y, r] of [[1.36, 0.42], [1.3, 0.44], [1.42, 0.38]]) part(wg, new THREE.TorusGeometry(r, 0.016, 6, 24, 1.0).rotateZ(Math.PI / 2 - 0.5), { pal: 'red', tone: 'hi', name: "이마의 주름", pos: [0, y - r * 0.85, 0.32] });
    for (const sx of [-1, 1]) {
      bone(wg, V(sx * 0.1, 0.98, 0.5), V(sx * 0.2, 0.74, 0.42), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "코에서 입까지 깊게 패인 주름" });
      bone(wg, V(sx * 0.32, 0.9, 0.36), V(sx * 0.3, 0.66, 0.3), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "움푹 들어간 볼" });
      bone(wg, V(sx * 0.27, 1.14, 0.38), V(sx * 0.36, 1.08, 0.33), 0.014, 0.014, { pal: 'red', tone: 'hi', name: "눈가의 잔주름" });
    }
    const ig = asm('ideal', t2, { title: "이상화된 두상", sub: "그리스 클래식: 매끈하고 나이 없이 모두가 똑같음" });
    bust(ig, false, 'blue', "이상화된 두상(도리포로스처럼)");
    labels.push(mark('verism', () => V(X - 1.5, 2.6, 0)), mark('ideal', () => V(X + 1.5, 2.6, 0), 'axis'));
    ups.push(s => { const a = M.turn(s, 'patrician'); t1.rotation.y = 0.7 * Math.sin(a); t2.rotation.y = 0.7 * Math.sin(a); });
  }

  // ---------- 2.3 the Forum of Trajan: the column's frieze winding up it, and the basilica's plan beside ----------
  // the column (Lancaster): a cubic pedestal with a door (the tomb chamber of Trajan's ashes), a laurel-wreath torus base,
  // a shaft of 100 Roman feet about 3.7 m across, a Doric capital and the statue of Trajan on top; it stood in a small
  // court between two libraries (Greek and Latin), behind the Basilica Ulpia with its double aisles and two apses
  {
    const X = ST.trajan, Hs = M.TRAJ.m * 0.2, R = 3.7 / 2 * 0.2 * 1.15, Hp = 5.3 * 0.2;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "포룸" });
    const cg = asm('column', root, { title: "트라야누스 기둥", sub: `로마 피트로 ${M.TRAJ.feet}(약 ${M.TRAJ.m} m), 그의 유골을 안치한 받침대 위` });
    part(cg, box(1.25, Hp, 1.25, 0.02), { pal: 'paper', tone: 'mid', name: "받침대(트라야누스의 유골이 안치되었다), 노획한 무기가 새겨져 있다", pos: [X, Hp / 2, 0] });
    part(cg, box(0.3, 0.5, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "봉헌문 아래, 묘실로 통하는 문", pos: [X, 0.25, 0.63] });
    part(cg, box(0.7, 0.25, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "로마 대문자로 쓴 봉헌문", pos: [X, Hp * 0.75, 0.63] });
    part(cg, new THREE.TorusGeometry(R * 1.05, 0.08, 10, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "기둥몸 아래쪽의 월계수 화환 토러스", pos: [X, Hp + 0.08, 0] });
    part(cg, cyl(R, Hs, 32, R * 0.9), { pal: 'paper', tone: 'mid', name: "기둥몸(카라라 대리석 드럼, 안에 나선 계단이 있다)", pos: [X, Hp + 0.16 + Hs / 2, 0] });
    part(cg, cyl(R * 1.1, 0.16, 32, R * 1.3), { pal: 'paper', tone: 'mid', name: "도리아식 주두(에키누스)", pos: [X, Hp + 0.16 + Hs + 0.08, 0] });
    part(cg, box(R * 2.8, 0.12, R * 2.8, 0.01), { pal: 'paper', tone: 'mid', name: "주두의 아바쿠스", pos: [X, Hp + 0.16 + Hs + 0.22, 0] });
    part(cg, cyl(0.16, 0.25, 16), { pal: 'paper', tone: 'mid', name: "조각상의 받침", pos: [X, Hp + Hs + 0.5, 0] });
    const st = mannequin(cg, { at: [X, Hp + Hs + 0.62, 0], s: 0.7, name: "트라야누스 조각상(지금은 성 베드로상)" }); pose(st, { armL: 2.4, hip: 0.08 });
    const fg = asm('helix', root, { title: "프리즈", sub: `길이 약 ${M.TRAJ.frieze} m, ${M.TRAJ.turns}번 감김: 다키아 전쟁, 기원후 ${M.TRAJ.wars.join(' and ')}년` });
    const helix = new THREE.Curve(); helix.getPoint = (t, out = V()) => { const r = R * (1 - 0.1 * t) + 0.03; return out.set(X + r * Math.cos(TAU * M.TRAJ.turns * t), Hp + 0.25 + (Hs - 0.2) * t, r * Math.sin(TAU * M.TRAJ.turns * t)); };
    const tube = new THREE.TubeGeometry(helix, M.TRAJ.turns * 24, 0.04, 6, false), full = tube.index.count, per = 6 * 6;
    const hm = part(fg, tube, { pal: 'red', tone: 'hi', name: "나선형 프리즈, 이어지는 서사(감긴 띠의 폭이 위로 갈수록 넓어진다)" }); hm.userData.home = null;
    const bg = asm('basilica', root, { title: "바실리카 울피아", sub: "양쪽 끝에 앱스가 있는 홀, 포룸과 기둥 사이에 위치" });
    part(bg, box(6, 0.12, 1.9, 0.02), { pal: 'blue', tone: 'mid', name: "울피아 바실리카: 신랑(身廊), 색 대리석으로 만든 바닥", pos: [X, 0.06, 2.9] });
    for (const sx of [-1, 1]) part(bg, cyl(0.95, 0.12, 24, 0.95).scale(0.75, 1, 1), { pal: 'blue', tone: 'mid', name: "앱스(법정)", pos: [X + sx * 3.3, 0.06, 2.9] });
    const colAt = []; for (let i = 0; i < 16; i++) for (const z of [2.25, 2.5, 3.3, 3.55]) colAt.push([X - 2.8 + 5.6 * i / 15, 0.12 + 0.225, z]);
    const ci = new THREE.InstancedMesh(cyl(0.04, 0.45, 8), shadeMat('blue'), colAt.length); ci.userData = { tone: 0.6, baseTone: 0.6, part: "이중 측랑의 기둥", home: null, ex: V() }; bg.add(ci);
    const m4 = new THREE.Matrix4(); colAt.forEach((p, i) => { m4.makeTranslation(...p); ci.setMatrixAt(i, m4); });
    const lg = asm('libraries', root, { title: "두 도서관", sub: "기둥 양쪽의 그리스어 도서관과 라틴어 도서관: 테라스의 독자들은 프리즈를 가까이서 볼 수 있었다" });
    for (const sx of [-1, 1]) part(lg, box(1.4, 1.0, 1.6, 0.02), { pal: 'paper', tone: 'lo', name: sx < 0 ? "그리스어 도서관" : "라틴어 도서관", pos: [X + sx * 2.1, 0.5, -0.8] });
    let turns = 0;
    labels.push(mark('frieze', () => V(X + 1.0, Hp + Hs * 0.6, 0.4)), mark("바실리카 울피아", () => V(X + 4.4, 0.4, 2.9), 'axis'), mark('libraries', () => V(X - 2.1, 1.3, -0.8), 'axis'), { ...mark('', () => V(X - 2.2, Hp + Hs * 0.85, 0), 'board'), text: () => `${M.TRAJ.turns}바퀴 중 ${turns}바퀴` });
    ups.push(s => { const f = M.frieze(M.U(s, 'trajan')); tube.setDrawRange(0, Math.round(f * full / per) * per); hm.visible = f > 0.002; turns = Math.floor(f * M.TRAJ.turns + 1e-6); });
  }

  // ---------- 2.3 the Code of Hammurabi: the god handing the king authority above, the laws filling the stone below ----------
  // the Louvre stele: a finger of basalt 2.25 m high, about 0.65 m wide at the foot and narrower at the rounded top; the
  // relief at the top shows Shamash enthroned on the right, flames at his shoulders, feet on the mountains, holding out the
  // rod and ring; Hammurabi stands on the left in his brimmed cap, hand raised to his mouth; the laws fill the rest in bands
  {
    const X = ST.hammurabi, g0 = turntable(root, X, { r: 1.5 }), H = M.CODE.m * 1.5, W0 = 0.98, W1 = 0.82, Dp = 0.6;
    const sg = asm('stele', g0, { title: "스텔레", sub: `현무암, 높이 ${M.CODE.m} m, ${M.CODE.found}년에 수사에서 발견` });
    const sh = new THREE.Shape(); sh.moveTo(-W0 / 2, 0); sh.lineTo(W0 / 2, 0); sh.lineTo(W1 / 2, H - W1 / 2); sh.absarc(0, H - W1 / 2, W1 / 2, 0, Math.PI, false); sh.lineTo(-W0 / 2, 0);
    part(sg, new THREE.ExtrudeGeometry(sh, { depth: Dp, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -Dp / 2), { pal: 'dark', tone: 'mid', name: "현무암 스텔레" });
    // a frame on the front face for the relief and the text
    const face = new THREE.Group(); face.position.z = Dp / 2 - 0.03; g0.add(face); const pan = { group: face, w: 1, h: 1 };
    const rg = asm('relief', g0, { title: "샤마시와 함무라비", sub: "앉아 있는 태양신이 왕에게 막대와 고리를 건넴: 법은 신들의 것" });
    const y0 = H - 1.02, sham = person(0.17, y0 + 0.12, 0.88, { dir: -1, sit: true, dress: 'robe', arms: [[1.45, 0.25], [0.7, 1.1]], crown: 'cap' });
    sil(rg, pan, [...sham, ...[0, 1, 2].map(i => S2([[0.25 + 0.02 * i, y0 + 0.6 + 0.06 * i], [0.38, y0 + 0.66 + 0.05 * i], [0.27, y0 + 0.64 + 0.06 * i]])),
      S2([[0.12, y0 + 0.12], [0.36, y0 + 0.12], [0.36, y0 + 0.38], [0.12, y0 + 0.38]]), ...[0, 1, 2].map(i => circ(-0.02 + 0.07 * i, y0 + 0.09, 0.05, 0.035))], { pal: 'red', tone: 'hi', name: "사당 같은 왕좌에 앉아 어깨에서 불꽃이 솟고, 뿔 달린 관을 정면으로 쓰고, 산 위에 발을 올린 샤마시", d: 0.06 });
    sil(rg, pan, [circ(-0.04, y0 + 0.5, 0.045), seg([-0.04, y0 + 0.44], [-0.04, y0 + 0.36], 0.018)], { pal: 'red', tone: 'hi', name: "막대와 고리(권위의 상징)", d: 0.08 });
    sil(rg, pan, person(-0.24, y0 + 0.05, 0.86, { dir: 1, stride: 0.1, dress: 'robe', arms: [[1.0, 1.9], [0.5, 1.2]], crown: 'cap' }), { pal: 'paper', name: "입 앞에 경배의 뜻으로 손을 올리고 서 있는 함무라비", d: 0.06 });
    sil(rg, pan, [seg([-W1 / 2 + 0.04, y0 - 0.02], [W1 / 2 - 0.04, y0 - 0.02], 0.025)], { pal: 'ink', name: "부조의 바닥선", d: 0.02 });
    const lg = asm('laws', g0, { title: `법: ${M.CODE.laws}`, sub: "부조 아래와 뒷면의 설형문자: 만약 이러면 저렇게 한다" });
    const lines = Array.from({ length: M.CODE.lines }, (_, i) => { const y = y0 - 0.15 - i * (y0 - 0.25) / M.CODE.lines, w = W0 - (W0 - W1) * y / (H - W1 / 2) - 0.14; const m = part(lg, box(w, 0.025, 0.02, 0.005), { pal: 'blue', tone: 'mid', name: "설형문자 한 줄", pos: [0, y, Dp / 2 + 0.01] }); m.userData.home = null; return m; });
    labels.push(mark("샤마시", () => V(X + 0.9, 0.2 + H - 0.4, 0.4)), mark("함무라비", () => V(X - 0.9, 0.2 + H - 0.3, 0.4), 'axis'), mark('laws', () => V(X - 1.2, 1.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'hammurabi'), w = M.write(u); lines.forEach((m, i) => { m.visible = w * M.CODE.lines > i; }); g0.rotation.y = 0.45 * Math.sin(TAU * u); });
  }

  // ---------- 2.4 the Temple of Minerva at Veii: a high podium, stairs only at the front, Apollo on the ridge ----------
  {
    const X = ST.veii, Wt = 4, D = 5, P = 0.9, Hc = 1.5;
    ground(root, { at: [X, 0, 0], w: 9, d: 9, name: "땅" });
    const tg = asm('etemple', root, { title: "에트루리아 신전", sub: `뒤쪽 내실 ${M.VEII.cellas}개, 깊은 현관, 넓은 처마(비트루비우스에 따름)` });
    part(tg, box(Wt, P, D, 0.02), { pal: 'paper', tone: 'mid', name: "높은 포디움(응회암)", pos: [X, P / 2, 0] });
    part(tg, box(Wt, Hc, D * 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "내실 세 개(아마 미네르바와 다른 두 신을 위한 것)", pos: [X, P + Hc / 2, -D * 0.25] });
    for (const xx of [-1.33, 0, 1.33]) part(tg, box(0.5, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "내실의 문", pos: [X + xx, P + 0.45, 0.02] });
    for (const zz of [0.9, 2.1]) colonnade(tg, 4, { x0: X - Wt / 2 + 0.3, x1: X + Wt / 2 - 0.3, z: zz, y: P, h: Hc, r: 0.13, order: 'plain', name: "투스카나식 기둥(나무)" });
    gable(tg, { at: [X, P + Hc, 0], w: Wt + 1.0, d: D + 0.6, h: 0.9, pal: 'paper', name: "테라코타 기와를 얹은 낮고 넓은 지붕" });
    const stg = asm('front', root, { title: "정면에만 있는 계단", sub: "신전은 한 방향만 바라봄: 정면으로 다가가게 됩니다" });
    for (let i = 0; i < 5; i++) part(stg, box(2.2, P * (i + 1) / 5, 0.25, 0.01), { pal: 'blue', tone: 'mid', name: "정면 계단", pos: [X, P * (i + 1) / 10, D / 2 + 0.125 + 0.25 * (4 - i)] });
    const ag = asm('apollo', root, { title: "베이이의 아폴로", sub: `테라코타, 약 ${M.VEII.m} m, 불카의 작품: 마루 위 인물상 중 하나` });
    const ridge = P + Hc + 0.9, apollo = mannequin(ag, { at: [X, ridge, 0.6], s: 1.2, name: "아폴로" }); flesh(apollo, { name: "아폴로", hair: true }); paint(apollo.group, 'red');
    const others = [-1.4, 1.4].map(z => { const o = mannequin(tg, { at: [X, ridge, z + 0.3], s: 1.0, name: "마루 위의 다른 신(헤라클레스, 헤르메스)" }); pose(o, {}); return o; });
    void others;
    labels.push(mark("마루 위의 아폴로", () => V(X, ridge + 1.6, 0.6)), mark("정면 계단", () => V(X + 1.8, 0.4, D / 2 + 1.0), 'axis'), mark('podium', () => V(X - Wt / 2 - 0.8, 0.5, 1.5), 'axis'));
    ups.push(s => { const w = M.stride(M.U(s, 'veii')); pose(apollo, { armL: 0.5 + 0.2 * w, armR: 0.3 - 0.2 * w }); stepLeft(apollo, 0.3 + 0.08 * w); });
  }

  // ---------- 2.4 the Winged Victory of Samothrace: landing on a ship's prow, the wind pressing her drapery ----------
  // the Louvre figure as it survives: no head and no arms; she steps forward onto a warship's bow (grey Rhodian marble, its
  // two oar-boxes out at the sides), the right leg forward, the torso pitched ahead, the great wings swept back and up; the
  // thin chiton pressed wet against her front, the heavier mantle slipping from her hips and whipping out behind
  {
    const X = ST.nike;
    part(root, box(3, 0.5, 4, 0.03), { pal: 'base', tone: 'lo', name: "수조(그녀는 성소의 분수 속에 서 있었음)", pos: [X, 0.25, 0] });
    const pg = asm('prow', root, { title: "배의 뱃머리", sub: "로도스산 회색 대리석: 전함의 이물" });
    const hull = new THREE.Shape([[-0.75, 0], [0.75, 0], [0.62, 0.9], [-0.62, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(pg, new THREE.ExtrudeGeometry(hull, { depth: 2.2, bevelEnabled: false }).translate(0, 0.5, -1.3), { pal: 'dark', tone: 'mid', name: "배의 선체처럼 옆면이 비스듬한 뱃머리", pos: [X, 0, 0] });
    part(pg, new THREE.ConeGeometry(0.7, 1.2, 4, 1).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1.0, 0.62, 1), { pal: 'dark', tone: 'mid', name: "앞쪽을 향한 이물", pos: [X, 0.95, 1.45] });
    for (const sx of [-1, 1]) part(pg, box(0.5, 0.35, 1.3, 0.03), { pal: 'dark', tone: 'mid', name: "배 옆면의 노 상자(파렉세이레시아)", pos: [X + sx * 0.85, 1.2, 0.0] });
    part(pg, box(1.1, 0.2, 1.4, 0.03), { pal: 'dark', tone: 'mid', name: "발 아래의 갑판 받침대", pos: [X, 1.5, -0.2] });
    const ng = asm('nike', root, { title: work(37).title, sub: `${work(37).medium} · 인물상 높이 약 ${M.NIKE.m} m` });
    const m = mannequin(ng, { at: [X, 1.55, -0.2], s: 2.8, name: "니케(승리)" });
    pose(m, { step: 0.3, armL: 0, armR: 0 }); m.chest.rotation.x = 0.18; flesh(m, { name: "니케(승리)" });
    // no head, no arms: what survives
    m.neck.visible = false; m.arms.forEach(a => { a.el.visible = false; a.sh.scale.set(1, 0.35, 1); });
    const k = m.k;
    part(m.pelvis, cyl(0.26 * k, 0.95 * k, 22, 0.19 * k).scale(1, 1, 0.8), { pal: 'paper', tone: 'mid', name: "바람에 다리에 달라붙은 키톤", pos: [0, -0.5 * k, 0.02 * k] }).userData.home = null;
    part(m.pelvis, new THREE.TorusGeometry(0.22 * k, 0.07 * k, 8, 24).rotateX(Math.PI / 2 - 0.3), { pal: 'paper', tone: 'mid', name: "엉덩이에서 흘러내리는 망토", pos: [0, -0.12 * k, 0] }).userData.home = null;
    const tail = part(m.pelvis, new THREE.SphereGeometry(0.3 * k, 14, 10).scale(0.5, 1.4, 1.2), { pal: 'paper', tone: 'mid', name: "뒤로 휘날리는 망토", pos: [0.18 * k, -0.6 * k, -0.32 * k] }); tail.userData.home = null;
    const wingShape = new THREE.Shape([[0, 0], [0.25, 0.35], [0.55, 1.05], [0.9, 1.55], [0.75, 1.0], [0.95, 0.85], [0.6, 0.45], [0.7, 0.2], [0.3, -0.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const wings = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 0.1 * k, 0.42 * k, -0.12 * k); m.chest.add(g);
      const w = part(g, new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: false }).rotateY(Math.PI / 2).scale(1, 1, 1), { pal: 'red', tone: 'hi', name: "뒤와 위로 젖힌 날개" }); w.userData.home = null; g.scale.set(1, 1.3, 1.3); return g; });
    const ag = asm('wind', root, { title: "바람", sub: "정면에서 불어와 옷을 뒤로 밀고 젖은 듯 몸에 붙임" });
    const arrows = [0, 1, 2].map(() => arrow(ag, 'blue', { r: 0.04, name: "바닷바람" }));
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
