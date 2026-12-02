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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Terra" }); };

// ---------- local helpers ----------
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "Pedestal" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// a block on a panel, in any parent at the root's frame (art.js's patch always goes in the panel's own group)
function blk(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "Área", d = 0.06, lift = 0.03 } = {}) {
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
function head(parent, { at = [0, 0, 0], s = 1, pal = 'paper', name = "Cabeça" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, cyl(0.28 * s, 0.6 * s, 20), { pal, tone: 'mid', name: `${name}: pescoço`, pos: [0, 0.3 * s, 0] });
  part(g, new THREE.SphereGeometry(0.55 * s, 28, 20).scale(0.85, 1.05, 0.95), { pal, tone: 'mid', name, pos: [0, 1.05 * s, 0] });
  part(g, box(0.14 * s, 0.32 * s, 0.22 * s, 0.04 * s), { pal, tone: 'mid', name: `${name}: nariz`, pos: [0, 1.0 * s, 0.55 * s] });
  for (const sx of [-1, 1]) part(g, box(0.08 * s, 0.22 * s, 0.14 * s, 0.03 * s), { pal, tone: 'mid', name: `${name}: orelha`, pos: [sx * 0.47 * s, 1.05 * s, 0] });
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
function sil(parent, pan, shapes, { pal = 'paper', tone = 'mid', name = "Figura", d = 0.05, lift = 0.03, ex = [0, 0, 0.3] } = {}) {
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
function flesh(m, { pal = 'paper', name = "Figura", hair = false, feet = true } = {}) {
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
    labels.push(...M.REGION.map(R => ({ ...mark('', () => map.P(...R.at, 0.6), 'axis'), text: () => `${R.name}: ${R.works.filter(n => work(n).y[0] <= year).length} de ${R.works.length}` })),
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
    ground(root, { at: [X, 0, 0], w: 13, d: 10, name: "A planície de Uruk" });
    const zg = asm('ziggurat', root, { title: "O zigurate", sub: `tijolo de barro, com cerca de ${M.ZIG.m} m de altura` });
    const courses = Array.from({ length: n }, (_, i) => { const t = i / n, m = part(zg, box(W - 0.6 * t, H / n, D - 0.6 * t, 0.02), { pal: 'paper', tone: 'mid', name: "Fiadas de tijolo de barro (paredes inclinadas)", pos: [X, 0, -0.2] }); m.userData.home = null; return { m, y: H * i / n }; });
    // buttresses down the sloping faces, shown as the mound finishes rising
    const butt = [];
    for (const [nx, nz, len] of [[1, 0, D], [-1, 0, D], [0, 1, W], [0, -1, W]]) for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7 - 0.5, b = part(zg, box(nx ? 0.18 : 0.3, H, nx ? 0.3 : 0.18, 0.02), { pal: 'paper', tone: 'lo', name: "Contraforte da parede inclinada", pos: [X + nx * (W / 2 - 0.15) + (nx ? 0 : t * (len - 0.6)), H / 2, -0.2 + nz * (D / 2 - 0.15) + (nz ? 0 : t * (len - 0.6))], rot: [nz * 0.08, 0, -nx * 0.08] });
      if (nx === 0 && nz === 1 && Math.abs(t) > 0.2 && t > 0) { b.visible = false; continue; }
      b.userData.home = null; butt.push(b);
    }
    const tg = asm('temple', root, { title: "O Templo Branco", sub: `tijolo de barro caiado, para ${M.ZIG.god}` });
    const temple = new THREE.Group(); temple.position.set(X - 0.4, H, -0.9); tg.add(temple);
    part(temple, box(3.6, 1.2, 1.7, 0.03), { pal: 'red', tone: 'hi', name: "Templo Branco (santuário do deus do céu)", pos: [0, 0.6, 0] });
    for (let i = 0; i < 9; i++) for (const sz of [-1, 1]) part(temple, box(0.16, 1.2, 0.1, 0.01), { pal: 'red', tone: 'hi', name: "Contraforte e reentrância da parede do templo", pos: [-1.6 + 0.4 * i, 0.6, sz * 0.88] });
    for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) part(temple, box(0.1, 1.2, 0.16, 0.01), { pal: 'red', tone: 'hi', name: "Contraforte e reentrância da parede do templo", pos: [sx * 1.83, 0.6, -0.6 + 0.4 * i] });
    for (const x of [-0.8, 0.8]) part(temple, box(0.36, 0.7, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "Porta (várias nos lados longos: o deus era abordado de forma indireta)", pos: [x, 0.35, 0.93] });
    temple.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const path = [V(X + 3.8, 0.05, 2.9), V(X + 0.6, H + 0.05, 2.9), V(X - 1.8, H + 0.05, 2.0), V(X - 1.8, H + 0.05, 0.5), V(X - 1.2, H + 0.05, 0.05)];
    const cg = asm('climb', root, { title: "A aproximação em eixo quebrado", sub: "o caminho para cima vira, de modo que o santuário nunca é visto de frente" });
    const legs = path.slice(1).map(() => { const r = rod(cg, { r: 0.05, pal: 'blue', name: "O caminho para cima (um eixo quebrado)" }); r.userData.home = null; return r; });
    for (let i = 0; i < 9; i++) part(zg, box(0.3, 0.1, 0.8, 0.01), { pal: 'base', tone: 'lo', name: "Escadaria", pos: [X + 3.6 - 0.36 * i, H * (i + 0.5) / 9, 2.9] });
    const walker = pawn(cg, { pal: 'blue', name: "Um sacerdote subindo", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("Templo Branco", () => V(X - 0.4, H + 1.8, -0.9)), mark("eixo quebrado", () => V(X - 2.6, H + 0.4, 1.4), 'axis'), mark('ziggurat', () => V(X + 3.6, H * 0.5, -2.4), 'axis'));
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
    const pan = panel(root, { at: [X, 0, 0], w: 2.6, h: 4, frame: 0, pal: 'dark', name: "Paleta de grauvaca (o verso)" });
    pan.face.visible = false;
    const L = (u, v) => uv(pan, u, v);
    const slab = new THREE.Shape(); slab.moveTo(...L(0.1, 0)); slab.lineTo(...L(0.9, 0)); slab.quadraticCurveTo(...L(1.0, 0.0), ...L(1.0, 0.12));
    slab.lineTo(...L(1.0, 0.86)); slab.quadraticCurveTo(...L(1.0, 1.0), ...L(0.82, 1.0)); slab.lineTo(...L(0.18, 1.0)); slab.quadraticCurveTo(...L(0, 1.0), ...L(0, 0.86)); slab.lineTo(...L(0, 0.12)); slab.quadraticCurveTo(...L(0, 0), ...L(0.1, 0));
    part(pan.group, new THREE.ExtrudeGeometry(slab, { depth: 0.1, bevelEnabled: false }), { pal: 'dark', tone: 'mid', name: "Paleta de grauvaca (o verso)", pos: [0, 0, -0.07] });
    const rg = asm('registers', root, { title: "Os registros", sub: "faixas horizontais com linhas de solo, lidas em ordem" });
    for (const v of [0.27, 0.8]) sil(rg, pan, [seg(L(0.05, v), L(0.95, v), 0.05)], { pal: 'ink', name: "Linha de solo de um registro", d: 0.03 });
    // top: two Bat heads (a cow's face, frontal, with curling horns) and the serekh between them
    for (const u of [0.15, 0.85]) sil(rg, pan, [circ(...L(u, 0.885), 0.2, 0.17), seg(L(u - 0.03, 0.85), L(u, 0.815), 0.16, 0.08), seg(L(u - 0.07, 0.93), L(u - 0.12, 0.98), 0.07, 0.04), seg(L(u + 0.07, 0.93), L(u + 0.12, 0.98), 0.07, 0.04)], { pal: 'base', name: "Bat, a deusa com cabeça de vaca" });
    sil(rg, pan, [S2([L(0.42, 0.83), L(0.58, 0.83), L(0.58, 0.95), L(0.42, 0.95)])], { pal: 'base', name: "Serekh: o nome do rei, um bagre e um cinzel (nar-mer), em uma fachada de palácio" });
    // the sandal-bearer: small, behind the king, on his own short ground line
    sil(rg, pan, [...person(...L(0.1, 0.56), 0.6, { dir: 1, arms: [[0.5, 0.6], [-0.1, 0]] }), seg(L(0.03, 0.555), L(0.18, 0.555), 0.03)], { pal: 'base', name: "O porta-sandálias, pequeno, atrás do rei" });
    // Horus the falcon on the papyrus clump (the conquered Delta), a rope through the nose of a head
    sil(rg, pan, [circ(...L(0.74, 0.7), 0.13, 0.1), circ(...L(0.79, 0.74), 0.06), S2([L(0.68, 0.69), L(0.6, 0.66), L(0.7, 0.67)]), S2([L(0.62, 0.62), L(0.86, 0.62), L(0.82, 0.66), L(0.66, 0.66)]),
      ...[0.64, 0.68, 0.72, 0.76, 0.8, 0.84].map(u => seg(L(u, 0.62), L(u + 0.01, 0.645), 0.025)), seg(L(0.68, 0.69), L(0.62, 0.6), 0.02)], { pal: 'base', name: "Hórus, o falcão, sobre a terra dos papiros" });
    sil(rg, pan, [circ(...L(0.67, 0.585), 0.08, 0.06)], { pal: 'base', name: "A cabeça da terra conquistada, presa por uma corda" });
    // bottom register: two fallen enemies, sprawled
    for (const [u, f] of [[0.3, 1], [0.7, -1]]) sil(rg, pan, [circ(...L(u - f * 0.17, 0.2), 0.1), S2([L(u - f * 0.12, 0.16), L(u + f * 0.06, 0.19), L(u + f * 0.06, 0.12), L(u - f * 0.12, 0.1)]), seg(L(u + f * 0.06, 0.15), L(u + f * 0.2, 0.08), 0.08, 0.05), seg(L(u + f * 0.06, 0.13), L(u + f * 0.18, 0.18), 0.07, 0.05), seg(L(u - f * 0.08, 0.17), L(u - f * 0.02, 0.24), 0.05)], { pal: 'base', name: "Registro inferior: um inimigo caído" });
    // the king: the largest figure, in the white crown and bull's tail, his left hand in the enemy's hair
    const ng = asm('narmer', root, { title: "Narmer", sub: "o rei, maior que todos os outros: escala hierárquica" });
    const king = person(...L(0.38, 0.28), 1.95, { dir: 1, stride: 0.75, arms: [[1.0, 0.25], [-2.3, -1.3]], crown: 'white' });
    sil(ng, pan, king, { pal: 'red', tone: 'hi', name: "Narmer, usando a coroa branca do Alto Egito", d: 0.08 });
    const mace = rod(ng, { r: 0.035, pal: 'red', name: "A maça erguida" }); mace.userData.home = null;
    const head = dot(ng, { r: 0.1, pal: 'red', name: "A cabeça da maça" }); head.userData.home = null;
    const eg = asm('enemy', root, { title: "O inimigo", sub: "ajoelhado, agarrado pelos cabelos, com um terço da altura do rei" });
    sil(eg, pan, person(...L(0.62, 0.28), 1.25, { dir: -1, kneel: true, dress: 'nude', arms: [[0.6, 0.6], [0.2, 0.4]] }), { pal: 'blue', name: "Um inimigo ajoelhado", d: 0.07 });
    labels.push(mark("Narmer", () => pan.P(0.2, 0.74, 0.3)), mark('enemy', () => pan.P(0.92, 0.42, 0.3)), mark('register', () => pan.P(1.06, 0.27, 0.1), 'axis'), mark("Hórus", () => pan.P(0.9, 0.72, 0.2), 'axis'));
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
    const fg = asm('votive', g0, { title: `Figuras votivas de Eshnunna: ${M.VOTIVE.n} no depósito`, sub: `gesso, concha e calcário preto; a mais alta com cerca de ${M.VOTIVE.tallest} cm` });
    const eg = asm('eyes', g0, { title: "Os olhos", sub: "concha e calcário preto, muito abertos: em oração perpétua" });
    M.VH.forEach((h0, i) => {
      const row = i < 4 ? 0 : i < 8 ? 1 : 2, col = i % 4, x = (col - 1.5) * 1.05 + (row % 2) * 0.3, z = -0.9 + row * 0.9, h = 2.6 * h0, k = h / 2.6, man = i % 3 !== 2;
      const p = (nm, geo, pos, pal = 'paper') => part(fg, geo, { pal, tone: 'mid', name: nm, pos: [x + pos[0], pos[1], z + pos[2]] });
      p("Base", cyl(0.28 * k, 0.1 * k, 16), [0, 0.05 * k, 0], 'base');
      p(man ? "Saia (um saiote de pele de carneiro)" : "Túnica, caindo até os pés", cyl(0.36 * k, (man ? 1.05 : 1.45) * k, 22, 0.26 * k).scale(1, 1, 0.8), [0, (man ? 0.62 : 0.82) * k, 0]);
      if (man) { p("Pés e pernas", box(0.36 * k, 0.12 * k, 0.24 * k, 0.03 * k), [0, 0.13 * k, 0.04 * k]); p("Barra franjada da saia", new THREE.TorusGeometry(0.35 * k, 0.04 * k, 6, 22).rotateX(Math.PI / 2).scale(1, 1, 0.8), [0, 0.13 * k, 0]); }
      p("Corpo, mãos postas junto ao peito", lathe([[0.001, 1.1 * k], [0.27 * k, 1.1 * k], [0.25 * k, 1.5 * k], [0.32 * k, 1.85 * k], [0.12 * k, 1.95 * k], [0.001, 1.96 * k]], 0.62, 20), [0, 0, 0]);
      for (const sx of [-1, 1]) bone(fg, V(x + sx * 0.28 * k, 1.82 * k, z), V(x + sx * 0.08 * k, 1.58 * k, z + 0.22 * k), 0.06 * k, 0.05 * k, { pal: 'paper', name: "Braço, dobrado junto ao peito" });
      p("Mãos cerradas, segurando uma taça", cyl(0.07 * k, 0.12 * k, 12), [0, 1.6 * k, 0.24 * k]);
      const hr = 0.17 * k + 0.04, hy = 2.0 * k + hr;
      p("Cabeça", new THREE.SphereGeometry(hr, 18, 12).scale(0.9, 1.05, 0.9), [0, hy, 0]);
      p(man ? "Cabelo comprido, repartido ao meio" : "Cabelo, preso", new THREE.SphereGeometry(hr * 1.06, 18, 10, 0, TAU, 0, Math.PI * 0.55), [0, hy + hr * 0.08, -hr * 0.06], 'dark');
      if (man) p("Barba longa, em fileiras de cachos", box(hr * 1.3, hr * 1.2, hr * 0.5, hr * 0.15), [0, hy - hr * 1.0, hr * 0.45], 'dark');
      for (const sx of [-1, 1]) part(eg, new THREE.SphereGeometry(hr * 0.3, 14, 10).scale(1, 1, 0.6), { pal: 'red', tone: 'hi', name: "Olho incrustado", pos: [x + sx * hr * 0.38, hy + hr * 0.12, z + hr * 0.8], ex: [0, 0, 0.4] });
    });
    labels.push(mark('eyes', () => V(X - 1.6, 3.3, 0)), mark('tallest', () => V(X - 1.6, 0.5, 1.4), 'axis'));
    ups.push(s => { g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'votive')); });
  }

  // ---------- 2.1 the Seated scribe: cross-legged, alert, a papyrus across his lap ----------
  // the Louvre figure's build: legs crossed flat under a taut kilt, a soft belly and broad shoulders, the head up under a
  // close cap of hair, inlaid eyes; the left hand holds the roll, the right (its brush lost) poised over the sheet
  {
    const X = ST.scribe, g0 = turntable(root, X, { r: 1.5 });
    const sg = asm('scribe', g0, { title: work(15).title, sub: `${work(15).medium} · ${M.SCRIBE.cm} cm de altura` });
    const p = (nm, geo, pos, pal = 'paper') => part(sg, geo, { pal, tone: 'mid', name: nm, pos });
    p("Base", cyl(0.78, 0.14, 40).scale(1, 1, 0.78), [0, 0.07, 0.05], 'base');
    p("Pernas cruzadas sob o saiote, esticadas", cyl(0.72, 0.3, 40, 0.66).scale(1, 1, 0.66), [0, 0.29, 0.1]);
    for (const sx of [-1, 1]) p("Joelho", new THREE.SphereGeometry(0.17, 16, 10).scale(1, 0.8, 1), [sx * 0.56, 0.32, 0.22]);
    p("Corpo: barriga mole, ombros largos (um homem de posição, não um trabalhador braçal)", lathe([[0.001, 0.42], [0.3, 0.44], [0.34, 0.66], [0.33, 0.9], [0.37, 1.12], [0.42, 1.28], [0.3, 1.38], [0.001, 1.4]], 0.6), [0, 0, -0.02]);
    p("Pescoço", cyl(0.12, 0.2, 16), [0, 1.48, -0.02]);
    const hd = new THREE.Group(); hd.position.set(0, 1.74, 0); sg.add(hd);
    part(hd, new THREE.SphereGeometry(0.21, 24, 16).scale(0.9, 1.08, 1), { pal: 'paper', tone: 'mid', name: "Cabeça" });
    part(hd, new THREE.SphereGeometry(0.225, 24, 12, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.05, 1.02), { pal: 'dark', tone: 'mid', name: "Cabelo curto (pintado de preto)", pos: [0, 0.02, -0.02] });
    part(hd, box(0.05, 0.08, 0.07, 0.015), { pal: 'paper', tone: 'mid', name: "Nariz", pos: [0, -0.02, 0.2] });
    for (const sx of [-1, 1]) {
      part(hd, box(0.05, 0.1, 0.07, 0.02), { pal: 'paper', tone: 'mid', name: "Orelha", pos: [sx * 0.2, 0, 0] });
      part(hd, new THREE.SphereGeometry(0.035, 12, 8), { pal: 'red', tone: 'hi', name: "Olho incrustado (cristal de rocha engastado em cobre)", pos: [sx * 0.075, 0.04, 0.17] });
    }
    const S = (x, y, z) => V(x, y, z);
    for (const sx of [-1, 1]) {
      const sh = S(sx * 0.37, 1.27, -0.02), el = S(sx * 0.42, 0.8, 0.12), hand = sx > 0 ? S(0.28, 0.58, 0.46) : S(-0.12, 0.62, 0.5);
      bone(sg, sh, el, 0.1, 0.075, { name: "Parte superior do braço" }); bone(sg, el, hand, 0.075, 0.055, { name: "Antebraço, apoiado na coxa" });
      p(sx > 0 ? "Mão esquerda, segurando o rolo" : "Mão direita, pronta para escrever (o pincel se perdeu)", new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.7, 1.3), hand.toArray());
    }
    const pg = asm('scroll', g0, { title: "O papiro", sub: "desenrolado sobre o colo, pronto para escrever" });
    part(pg, box(0.8, 0.03, 0.34, 0.01), { pal: 'blue', tone: 'mid', name: "Papiro, desenrolado", pos: [0.02, 0.46, 0.34], ex: [0, 0.3, 0.4] });
    part(pg, cyl(0.06, 0.36, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "O rolo, em sua mão esquerda", pos: [0.36, 0.5, 0.34], ex: [0, 0.3, 0.4] });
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
    part(root, cyl(2.8, 0.2, 48), { pal: 'base', tone: 'lo', name: "Pedestal", pos: [X, 0.1, 0] });
    const g0 = new THREE.Group(); g0.position.set(X, 0.2, 0); root.add(g0);
    const bg = asm('box', g0, { title: work(16).title.replace(/ from.*/, ''), sub: `${M.UR.h} × ${M.UR.l} cm · encontrado ${M.UR.found}` });
    const end = S2([[-D / 2, 0], [D / 2, 0], [Dt / 2, H], [-Dt / 2, H]]);
    part(bg, new THREE.ExtrudeGeometry(end, { depth: Lx, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-Lx / 2, 0, 0), { pal: 'blue', tone: 'mid', name: "Caixa de madeira, com o fundo incrustado de lápis-lazúli" });
    const kg = asm('king', g0, { title: "O rei", sub: "registro superior, maior: sua cabeça rompe a moldura" });
    const rgg = asm('figures', g0, { title: "Os registros", sub: `${M.UR.registers} de cada lado, lidos de baixo para cima` });
    const rh = S / M.UR.registers, k = rh * 0.82;
    for (const side of [1, -1]) {
      // the face of one long side, leaning in: x along the box, y up the slope, z out of it
      const f = new THREE.Group(); f.position.set(0, 0, side * D / 2); f.rotation.set(-tilt * 1, side > 0 ? 0 : Math.PI, 0, 'YXZ'); g0.add(f);
      const pan = { group: f, w: 1, h: 1 }, war = side > 0, sh = [];
      for (let r = 0; r <= M.UR.registers; r++) sh.push(seg([-Lx / 2, r * rh], [Lx / 2, r * rh], 0.05));
      sil(rgg, pan, sh, { pal: 'paper', name: "Bordas de concha e calcário vermelho entre os registros", d: 0.02, lift: 0 });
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
      sil(rgg, pan, row, { pal: 'paper', name: war ? "Lado da guerra: carros de guerra, infantaria, prisioneiros" : "Lado da paz: carregadores, rebanhos, o banquete", d: 0.04 });
      sil(kg, pan, person(war ? -0.15 : -Lx / 2 + 0.3, y(2), rh * 1.12, war ? { dir: 1, dress: 'robe', arms: [[0.3, 0.6], [-0.1, 0]] } : { dir: -1, sit: true, dress: 'robe', arms: [[1.3, 0.8], [0.3, 0.6]] }), { pal: 'red', tone: 'hi', name: war ? "O rei, de pé entre os cativos" : "O rei, sentado no banquete", d: 0.06, ex: [0, 0.3, side * 0.3] });
    }
    let side = "Guerra";
    labels.push({ ...mark('', () => V(X, H + 1.0, 0), 'board'), text: () => `${side} side` }, mark('king', () => V(X, H + 0.45, 0.8)));
    ups.push(s => { const u = M.U(s, 'ur'); g0.rotation.y = M.urTurn(u) - 0.25; side = Math.cos(M.urTurn(u)) > 0 ? "Guerra" : "Paz"; });
  }

  // ---------- 2.1 Giza: the three pyramids rising in the order they were built, and the Sphinx ----------
  // the plateau's plan (metres, x east, z south; Lehner): Khufu's pyramid with its three queens' pyramids on the east and
  // mastaba fields to west and east; Khafre's to the southwest, its causeway running down to the valley temple beside the
  // Sphinx; Menkaure's beyond, with three queens' pyramids on its south; a mortuary temple on each pyramid's east face
  {
    const X = ST.giza, k = 0.022, P = (x, z) => [X + x * k, z * k];
    ground(root, { at: [X - 5, 0, 6], w: 22, d: 22, name: "O planalto de Gizé" });
    const pyr = M.PYR.map(p => {
      const g = asm(p.key, root, { title: `Pirâmide de ${p.name}`, sub: `cerca de ${p.h} m de altura, ${p.b} m de lado, como construída` });
      const m = part(g, new THREE.ConeGeometry(p.b * k / Math.SQRT2, p.h * k, 4, 1).rotateY(Math.PI / 4), { pal: p.key === 'khufu' ? 'red' : 'paper', tone: p.key === 'khufu' ? 'hi' : 'mid', name: `Pirâmide de ${p.name}`, pos: [X + p.at[0] * k, 0, p.at[1] * k] });
      m.userData.home = null;
      const [tx, tz] = P(p.at[0] + p.b / 2 + 25, p.at[1]);
      part(g, box(40 * k, 6 * k, 50 * k, 0.01), { pal: 'paper', tone: 'lo', name: `Templo mortuário de ${p.name}`, pos: [tx, 3 * k, tz] });
      return { p, m, g };
    });
    // queens' pyramids, causeways and the mastaba fields of the officials (instanced)
    const qg = pyr[0].g;
    const others = [];
    for (const z of [-60, 0, 60]) others.push(part(qg, new THREE.ConeGeometry(46 * k / Math.SQRT2, 30 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "Pirâmide da rainha (as rainhas de Quéops)", pos: [X + 160 * k, 15 * k, z * k] }));
    const mg = pyr[2].g;
    for (const x of [-570, -520, -470]) others.push(part(mg, new THREE.ConeGeometry(36 * k / Math.SQRT2, 20 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "Pirâmide da rainha (as rainhas de Miquerinos)", pos: [X + x * k, 10 * k, 720 * k] }));
    const kg = pyr[1].g;
    const A = V(...[P(-260 + 108 + 50, 330)[0], 0.05, P(0, 330)[1]]), B = V(X + 90 * k, 0.05, 400 * k);
    between(kg, A, B, { w: 10 * k * 1.5, h: 0.08, pal: 'base', tone: 'lo', name: "Calçada, do templo mortuário de Quéfren até o seu templo do vale" });
    part(kg, box(45 * k, 8 * k, 45 * k, 0.01), { pal: 'paper', tone: 'lo', name: "Templo do vale de Quéfren", pos: [X + 90 * k, 4 * k, 420 * k] });
    const mast = new THREE.InstancedMesh(box(22 * k, 7 * k, 10 * k, 0.005), shadeMat('base'), 60);
    mast.userData = { tone: 0.4, baseTone: 0.4, part: "Mastabas: os túmulos da corte e dos funcionários", home: null, ex: V() }; root.add(mast);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { m4.makeTranslation(X + (-250 + 30 * j) * k, 3.5 * k, (-150 + 30 * i) * k); mast.setMatrixAt(n++, m4); m4.makeTranslation(X + (210 + 30 * j) * k, 3.5 * k, (-130 + 30 * i) * k); mast.setMatrixAt(n++, m4); }
    // the Sphinx: a lion's body crouching, forepaws out to the east, the king's head in the nemes headcloth
    const sg = asm('sphinx', root, { title: "A Grande Esfinge", sub: `cerca de ${M.SPHINX.l} m de comprimento, ${M.SPHINX.h} m de altura, esculpida na rocha viva` });
    const sx = X + 115 * k, sz = 390 * k, s = M.SPHINX.l * k;
    part(sg, box(s * 0.62, s * 0.17, s * 0.2, 0.03), { pal: 'blue', tone: 'mid', name: "O corpo da Esfinge (um leão)", pos: [sx - s * 0.12, s * 0.085, sz] });
    part(sg, new THREE.SphereGeometry(s * 0.12, 14, 10).scale(1.3, 0.9, 1), { pal: 'blue', tone: 'mid', name: "Anca", pos: [sx - s * 0.38, s * 0.1, sz] });
    for (const dz of [-1, 1]) part(sg, box(s * 0.32, s * 0.06, s * 0.06, 0.02), { pal: 'blue', tone: 'mid', name: "Pata dianteira, estendida para o leste", pos: [sx + s * 0.32, s * 0.03, sz + dz * s * 0.06] });
    part(sg, box(s * 0.14, s * 0.2, s * 0.16, 0.03), { pal: 'blue', tone: 'mid', name: "Peito e pescoço", pos: [sx + s * 0.16, s * 0.16, sz] });
    part(sg, box(s * 0.1, s * 0.12, s * 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "A cabeça da Esfinge (o rei, com o toucado nemes)", pos: [sx + s * 0.2, s * 0.32, sz] });
    part(sg, new THREE.ConeGeometry(s * 0.1, s * 0.16, 4).rotateY(Math.PI / 4), { pal: 'blue', tone: 'mid', name: "Toucado nemes", pos: [sx + s * 0.18, s * 0.31, sz] });
    labels.push(...pyr.map(({ p, m }) => mark(p.name, () => m.visible ? V(m.position.x, p.h * k * m.scale.y + 0.6, m.position.z) : null)), mark("Esfinge", () => V(sx, 1.3, sz)), mark("pirâmides das rainhas", () => V(X + 160 * k, 1.2, -1.6), 'axis'));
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
    const bg = asm('pair', g0, { title: work(18).title, sub: `${work(18).medium} · ${M.MENK.cm} cm de altura` });
    part(bg, box(1.9, 2.15, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "A placa de trás: as figuras nunca deixam o bloco", pos: [0, 1.28, -0.36] });
    part(bg, box(1.9, 0.22, 1.1, 0.03), { pal: 'base', tone: 'lo', name: "Base (deixada inacabada)", pos: [0, 0.11, 0.05] });
    const king = mannequin(bg, { at: [-0.4, 0.17, 0], s: 2.65, name: "Miquerinos" }); pose(king, {}); stepLeft(king, 0.28);
    flesh(king, { name: "Miquerinos" }); const k = king.k;
    king.arms.forEach(a => { a.sh.rotation.z = (a === king.arms[0] ? -1 : 1) * 0.02; part(a.el, cyl(0.03 * k, 0.12 * k, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Punho fechado sobre um cilindro", pos: [0, -0.33 * k, 0] }).userData.home = null; });
    const nemes = new THREE.Shape([[-0.13, 0.22], [0.13, 0.22], [0.2, -0.05], [0.15, -0.3], [-0.15, -0.3], [-0.2, -0.05]].map(([x, y]) => new THREE.Vector2(x * k, y * k)));
    part(king.neck, new THREE.ExtrudeGeometry(nemes, { depth: 0.15 * k, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "Toucado nemes", pos: [0, 0.1 * k, -0.13 * k] }).userData.home = null;
    for (const sx of [-1, 1]) part(king.neck, box(0.06 * k, 0.22 * k, 0.03 * k, 0.01 * k), { pal: 'paper', tone: 'mid', name: "Aba do nemes", pos: [sx * 0.1 * k, -0.02 * k, 0.08 * k] }).userData.home = null;
    part(king.neck, box(0.05 * k, 0.11 * k, 0.05 * k, 0.015 * k), { pal: 'paper', tone: 'mid', name: "Barba postiça (sinal de realeza)", pos: [0, 0.0, 0.07 * k] }).userData.home = null;
    part(king.pelvis, cyl(0.25 * k, 0.3 * k, 22, 0.2 * k).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "Saiote plissado (shendyt)", pos: [0, -0.12 * k, 0.01 * k] }).userData.home = null;
    paint(king.legs[1].hip, 'red');
    const qg = asm('queen', g0, { title: "A rainha", sub: "seu braço em torno do rei: um casal e uma dinastia" });
    const queen = mannequin(qg, { at: [0.42, 0.17, 0], s: 2.45, name: "A rainha" }); pose(queen, {}); stepLeft(queen, 0.08);
    flesh(queen, { name: "A rainha" }); const q = queen.k;
    part(queen.pelvis, cyl(0.15 * q, 1.0 * q, 22, 0.19 * q).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "Vestido justo, colado ao corpo", pos: [0, -0.48 * q, 0] }).userData.home = null;
    part(queen.neck, new THREE.SphereGeometry(0.135 * q, 18, 12).scale(1, 1.1, 0.95), { pal: 'paper', tone: 'mid', name: "Peruca longa tripartida", pos: [0, 0.14 * q, -0.025 * q] }).userData.home = null;
    for (const sx of [-1, 1]) part(queen.neck, box(0.09 * q, 0.3 * q, 0.05 * q, 0.02 * q), { pal: 'paper', tone: 'mid', name: "Aba da peruca", pos: [sx * 0.1 * q, 0.0, 0.06 * q] }).userData.home = null;
    queen.arms[0].sh.rotation.set(0.25, 0, -0.75); queen.arms[0].el.rotation.x = -0.15;
    queen.arms[1].sh.rotation.set(-0.5, 0, 0.1); queen.arms[1].el.rotation.set(-0.9, 0, 0); queen.arms[1].sh.rotation.y = 0.9;
    paint(queen.arms[0].sh, 'blue');
    labels.push(mark("pé esquerdo à frente", () => king.legs[1].knee.getWorldPosition(T1).add(V(-0.7, -0.4, 0.4))), mark('embrace', () => queen.arms[0].el.getWorldPosition(T2).add(V(0.2, 0.3, 0.3))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'menkaura')); });
  }

  // ---------- 2.1 the Hypostyle Hall at Karnak: tall columns down the middle, a raised roof, the clerestory ----------
  {
    const X = ST.karnak, k = 0.15, T = M.KARNAK.tall * k, S = M.KARNAK.short * k, D = M.KARNAK.d * k;
    ground(root, { at: [X, 0, 0], w: M.KARNAK.w * k + 1.5, d: D + 2, name: "Piso do salão" });
    const cg = asm('columns', root, { title: `${M.KARNAK.cols} colunas em ${M.KARNAK.rows} fileiras`, sub: `as ${M.KARNAK.nave} centrais com cerca de ${M.KARNAK.tall} m, as demais com cerca de ${M.KARNAK.short} m` });
    for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) {
      const z = -D / 2 + 0.6 + j * (D - 1.2) / 5;
      part(cg, cyl(0.42, T - 0.4, 20, 0.36), { pal: 'paper', tone: 'mid', name: `Coluna central, cerca de ${M.KARNAK.tall} m (capitel de papiro aberto)`, pos: [X + sx * 0.9, (T - 0.4) / 2, z] });
      part(cg, cyl(0.42, 0.4, 20, 0.7), { pal: 'paper', tone: 'mid', name: "Capitel de papiro aberto", pos: [X + sx * 0.9, T - 0.2, z] });
    }
    // 14 rows of shorter columns, nine deep, less the four ends next to the nave where the clerestory walls stand: 122
    for (const sx of [-1, 1]) for (let r = 0; r < 7; r++) for (let j = 0; j < 9; j++) {
      if (r === 0 && (j === 0 || j === 8)) continue;
      part(cg, cyl(0.3, S - 0.45, 16, 0.26), { pal: 'paper', tone: 'lo', name: `Coluna lateral, cerca de ${M.KARNAK.short} m`, pos: [X + sx * (2.0 + 0.82 * r), (S - 0.45) / 2, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
      part(cg, cyl(0.26, 0.45, 12, 0.14), { pal: 'paper', tone: 'lo', name: "Capitel fechado em forma de botão de papiro", pos: [X + sx * (2.0 + 0.82 * r), S - 0.225, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
    }
    const rg = asm('roofs', root, { title: "Os telhados", sub: "o do meio é mais alto que os laterais" });
    const roofs = [part(rg, box(3.2, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "Telhado central elevado", pos: [X, T + 0.1, 0], ex: [0, 1, 0] }),
      ...[-1, 1].map(sx => part(rg, box(6.4, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "Telhado lateral mais baixo", pos: [X + sx * 4.8, S + 0.1, 0], ex: [0, 1, 0] }))];
    roofs.forEach(r => { own(r); alpha(r, 0.3); });
    const lg = asm('clerestory', root, { title: "O clerestório", sub: "grades de pedra nas janelas entre o telhado mais alto e o mais baixo" });
    for (const sx of [-1, 1]) for (let j = 0; j < 12; j++) part(lg, box(0.1, T - S, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "Grade de janela do clerestório (ripas de pedra)", pos: [X + sx * 1.55, (T + S) / 2, -D / 2 + 0.3 + j * (D - 0.6) / 11] });
    const bg = asm('light', root, { title: "Luz do clerestório", sub: "feixes de sol na penumbra do salão" });
    const beams = [-1, 1].map(sx => { const m = own(part(bg, box(0.5, 4, D * 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "Feixe de luz pelas grades" })); alpha(m, 0.28); m.userData.home = null; return { m, sx }; });
    labels.push(mark('clerestory', () => V(X + 1.6, T + 0.7, D / 2)), mark("nave central", () => V(X, 0.4, D / 2 + 0.6), 'axis'));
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
    const pan = panel(root, { at: [X, 0, 0], w: M.AMARNA.w / 10, h: M.AMARNA.h / 10, frame: 0.1, pal: 'base', name: "Placa de calcário (relevo rebaixado)" });
    const L = (u, v) => uv(pan, u, v), H = pan.h;
    const fg = asm('family', root, { title: "Aquenáton e Nefertiti", sub: "sentados frente a frente; cabeças alongadas, barrigas moles: o estilo de Amarna" });
    for (const u of [0.03, 0.97]) sil(fg, pan, [seg(L(u, 0.02), L(u, 0.9), 0.08, 0.07), S2([L(u - 0.03, 0.9), L(u + 0.03, 0.9), L(u + 0.025, 0.95), L(u - 0.025, 0.95)])], { pal: 'dark', name: "Coluna do pavilhão (capitel de papiro)", d: 0.03 });
    sil(fg, pan, [seg(L(0.01, 0.95), L(0.99, 0.95), 0.12)], { pal: 'dark', name: "Verga do pavilhão", d: 0.03 });
    sil(fg, pan, [seg(L(0.06, 0.03), L(0.94, 0.03), 0.04)], { pal: 'ink', name: "Linha de solo", d: 0.02 });
    // the two seats (stools with cushions) and footstools
    for (const [u, f] of [[0.22, 1], [0.78, -1]]) sil(fg, pan, [S2([L(u - 0.08 * f, 0.04), L(u + 0.03 * f, 0.04), L(u + 0.03 * f, 0.3), L(u - 0.08 * f, 0.3)]), seg(L(u + 0.1 * f, 0.05), L(u + 0.2 * f, 0.05), 0.08)], { pal: 'dark', name: f > 0 ? "Banquinho de Akhenaton" : "Banquinho de Nefertiti", d: 0.03 });
    sil(fg, pan, person(...L(0.2, 0.04), 2.25, { dir: 1, sit: true, dress: 'robe', arms: [[1.2, 1.5], [0.8, 1.4]], crown: 'white' }), { pal: 'dark', name: "Aquenáton, sentado, erguendo uma filha para beijá-la", d: 0.06 });
    sil(fg, pan, person(...L(0.8, 0.04), 2.15, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.0], [0.5, 1.6]], crown: 'cap' }), { pal: 'dark', name: "Nefertiti, sentada, com duas filhas", d: 0.06 });
    const dg = asm('daughters', root, { title: "As três filhas", sub: "seguradas e brincando: uma família real em casa" });
    sil(dg, pan, person(...L(0.37, 0.29), 0.8, { dir: -1, dress: 'nude', arms: [[1.6, 0.4], [0.3, 0]] }), { pal: 'blue', name: "Meritaten, beijada pelo pai", d: 0.09 });
    sil(dg, pan, person(...L(0.74, 0.195), 0.65, { dir: -1, sit: true, dress: 'nude', arms: [[1.2, 0.6], [0.3, 0]] }), { pal: 'blue', name: "Meketaten, no colo da mãe, apontando para o pai", d: 0.09 });
    sil(dg, pan, person(...L(0.715, 0.33), 0.55, { dir: 1, dress: 'nude', arms: [[2.0, 0.6], [0.2, 0]] }), { pal: 'blue', name: "Ankhesenpaaten, no braço da mãe, tocando o rosto dela", d: 0.09 });
    const ag = asm('aten', root, { title: "O Aton", sub: "o disco solar, com raios terminando em mãos" });
    const disc = sil(ag, pan, [circ(...L(0.5, 0.82), 0.27), S2([L(0.47, 0.73), L(0.53, 0.73), L(0.5, 0.69)])], { pal: 'red', tone: 'hi', name: "O Aton, o disco solar (dele pende uma naja)", d: 0.06 });
    const ends = Array.from({ length: M.AMARNA.rays }, (_, i) => { const t = i / (M.AMARNA.rays - 1); return [0.14 + 0.72 * t, 0.5 + 0.2 * Math.sin(Math.PI * t)]; });
    const rays = ends.map(() => guide(ag, pan, [0.5, 0.8], [0.5, 0.79], { pal: 'red', r: 0.018, name: "Um raio do Aton" }));
    const hands = ends.map(() => pt(ag, pan, [0.5, 0.8], { pal: 'red', r: 0.045, name: "Uma mão na ponta do raio (algumas seguram um ankh, a vida)" }));
    labels.push(mark("Aton", () => pan.P(0.5, 1.06, 0.3)), mark("Aquenáton", () => pan.P(0.14, -0.07, 0.2), 'axis'), mark("Nefertiti", () => pan.P(0.86, -0.07, 0.2), 'axis'), mark('daughters', () => pan.P(0.57, 0.18, 0.3), 'axis'));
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
    const pan = panel(root, { at: [X, 0, -1.2], w: 7, h: 2.6, frame: 0, pal: 'base', name: "Papiro (lido da esquerda para a direita)" });
    const L = (u, v) => uv(pan, u, v);
    const pg = asm('papyrus', root, { title: "O julgamento, como uma história contínua", sub: `papiro pintado, com cerca de ${M.HUNEFER.cm} cm de altura` });
    sil(pg, pan, [seg(L(0.02, 0.06), L(0.98, 0.06), 0.03), seg(L(0.02, 0.78), L(0.98, 0.78), 0.03)], { pal: 'ink', name: "Linhas de chão dos dois registros", d: 0.02 });
    // the top strip: Hunefer kneeling, then fourteen seated gods
    sil(pg, pan, [...person(...L(0.06, 0.79), 0.42, { dir: 1, kneel: true, arms: [[1.6, -0.3], [1.5, -0.3]] }), ...Array.from({ length: 14 }, (_, i) => person(...L(0.16 + 0.058 * i, 0.79), 0.48, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 0.9], [0.6, 1.2]] })).flat()], { pal: 'dark', name: "Registro superior: Hunefer diante de catorze deuses", d: 0.03 });
    const fig = (u, nm, o, h = 1.65) => sil(pg, pan, person(...L(u, 0.065), h, o), { pal: 'dark', name: nm, d: 0.05 });
    fig(0.05, "Hunefer, em linho branco", { dir: 1, dress: 'robe', arms: [[0.3, 0], [0.4, 0.3]] });
    fig(0.12, "Anúbis, com cabeça de chacal, conduz Hunefer", { dir: 1, arms: [[0.8, 0.2], [-0.5, -0.3]] });
    sil(pg, pan, [S2([L(0.12, 0.72), L(0.135, 0.79), L(0.14, 0.71)])], { pal: 'dark', name: "Orelhas de chacal de Anúbis", d: 0.05 });
    fig(0.34, "Anúbis se ajoelha junto à balança, firmando o fio de prumo", { dir: 1, kneel: true, arms: [[1.4, 0.1], [1.1, 0.5]] }, 1.4);
    // Ammit: crocodile head, lion's forepart, hippopotamus hind part
    sil(pg, pan, [circ(...L(0.53, 0.2), 0.32, 0.18), seg(L(0.57, 0.27), L(0.61, 0.33), 0.16, 0.1), seg(L(0.61, 0.33), L(0.66, 0.3), 0.08, 0.04), ...[0.5, 0.56].map(u => seg(L(u, 0.14), L(u, 0.07), 0.08))], { pal: 'dark', name: "Ammit, a devoradora: crocodilo, leão e hipopótamo", d: 0.05 });
    fig(0.67, "Thoth, com cabeça de íbis, escreve o veredicto", { dir: 1, arms: [[1.2, 0.2], [0.9, 0.5]] });
    fig(0.76, "Hórus, com cabeça de falcão, apresenta Hunefer a Osíris", { dir: 1, arms: [[0.9, 0.1], [-0.4, 0]] });
    // Osiris enthroned in his shrine, green-skinned, crook and flail; Isis and Nephthys behind
    sil(pg, pan, [seg(L(0.82, 0.065), L(0.82, 0.74), 0.05), seg(L(0.99, 0.065), L(0.99, 0.74), 0.05), S2([L(0.81, 0.74), L(1.0, 0.74), L(0.99, 0.77), L(0.82, 0.77)])], { pal: 'dark', name: "O santuário de Osíris", d: 0.03 });
    sil(pg, pan, [...person(...L(0.87, 0.1), 1.55, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.4], [0.7, 1.5]], crown: 'white' }), S2([L(0.86, 0.1), L(0.9, 0.1), L(0.9, 0.3), L(0.86, 0.3)])], { pal: 'dark', name: "Osíris, entronizado, com o cajado e o mangual", d: 0.07 });
    for (const u of [0.93, 0.965]) sil(pg, pan, person(...L(u, 0.1), 1.45, { dir: -1, dress: 'robe', arms: [[0.4, 0], [-0.5, 0]] }), { pal: 'dark', name: u < 0.95 ? "Ísis" : "Néftis", d: 0.04 });
    const sg = asm('scale', root, { title: "A balança", sub: "Anúbis pesa o coração; ele deve ser leve como a pluma" });
    const H = 1.9, P0 = V(X - 0.6, H, 0.6);
    part(sg, cyl(0.06, H, 12), { pal: 'dark', tone: 'mid', name: "Haste da balança", pos: [P0.x, H / 2, P0.z] });
    part(sg, cyl(0.22, 0.12, 16), { pal: 'dark', tone: 'mid', name: "Base da balança", pos: [P0.x, 0.06, P0.z] });
    part(sg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'dark', tone: 'mid', name: "Babuíno de Thoth no poste", pos: [P0.x, H + 0.15, P0.z] });
    const bar = part(sg, box(2.0, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'hi', name: "Travessão da balança", pos: P0.toArray() }); bar.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(sg, cyl(0.3, 0.04, 24), { pal: 'paper', tone: 'mid', name: "Prato da balança" }); p.userData.home = null; const c = rod(sg, { r: 0.012, pal: 'ink', name: "Cordão" }); c.userData.home = null; return { p, c, sx }; });
    const hg = asm('heart', root, { title: "O coração de Hunefer", sub: "a sede de seus atos" }), fg = asm('feather', root, { title: "A pluma de Maat", sub: "verdade, justiça, ordem" });
    const heart = part(hg, new THREE.SphereGeometry(0.16, 16, 12).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "O coração (num vaso)" }); heart.userData.home = null;
    const feather = part(fg, new THREE.SphereGeometry(0.2, 14, 10).scale(0.35, 1.4, 0.12), { pal: 'blue', tone: 'hi', name: "A pluma de Maat" }); feather.userData.home = null;
    labels.push(mark('heart', () => heart.position.clone().add(V(-0.4, 0.4, 0))), mark('feather', () => feather.position.clone().add(V(0.4, 0.5, 0))), mark("Osíris", () => pan.P(0.9, 0.86, 0.2), 'axis'), mark("Anúbis e Hunefer", () => pan.P(0.09, 0.7, 0.2), 'axis'), mark("Ammit", () => pan.P(0.55, 0.42, 0.2), 'axis'), mark("Thoth", () => pan.P(0.68, 0.72, 0.2), 'axis'));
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
    const lg = asm('lamassu', g0, { title: "O lamassu", sub: `alabastro, com cerca de ${M.LAMASSU.m} m de altura: um touro alado com cabeça de homem` });
    const p = (nm, geo, pos, pal = 'paper', rot) => part(lg, geo, { pal, tone: 'mid', name: nm, pos: pos.map(v => v * s), rot });
    p("A parede do portão a que o bloco pertence", box(0.25 * s, 3.4 * s, 3.5 * s, 0.03), [-0.75, 1.7, -0.1], 'base');
    p("Corpo de touro", new THREE.CapsuleGeometry(0.55 * s, 1.6 * s, 6, 16).rotateX(Math.PI / 2).scale(0.95, 1, 1), [0, 1.75, -0.15]);
    p("Peito", new THREE.SphereGeometry(0.62 * s, 18, 12).scale(0.9, 1.1, 0.8), [0, 2.0, 0.85]);
    p("A cabeça de um homem", box(0.62 * s, 0.7 * s, 0.6 * s, 0.12 * s), [0, 2.85, 1.15]);
    p("Nariz", box(0.12 * s, 0.2 * s, 0.14 * s, 0.03 * s), [0, 2.85, 1.5]);
    for (let i = 0; i < 4; i++) p("Barba, em camadas de cachos", box((0.6 - 0.04 * i) * s, 0.17 * s, 0.22 * s, 0.05 * s), [0, 2.45 - 0.17 * i, 1.38 - 0.02 * i], 'base');
    for (const sx of [-1, 1]) p("Cabelo, caindo em cachos até os ombros", box(0.12 * s, 0.6 * s, 0.4 * s, 0.05 * s), [sx * 0.34, 2.5, 0.95], 'base');
    p("Gorro com chifres (sinal de divindade)", cyl(0.36 * s, 0.55 * s, 20, 0.4 * s), [0, 3.47, 1.12]);
    for (let i = 0; i < 3; i++) p("Par de chifres enrolados no gorro", new THREE.TorusGeometry(0.39 * s, 0.035 * s, 6, 24).rotateX(Math.PI / 2), [0, 3.3 + 0.15 * i, 1.12]);
    p("Coroa de penas", cyl(0.42 * s, 0.1 * s, 20), [0, 3.8, 1.12], 'base');
    // the wing on the visible side: an extruded fan sweeping up and back, with rows of feathers
    const wing = new THREE.Shape([[1.0, 0], [0.6, 0.3], [-0.2, 1.1], [-1.4, 1.5], [-1.5, 1.2], [-1.2, 0.5], [-0.6, -0.1]].map(([z, y]) => new THREE.Vector2(z * s, y * s)));
    for (const sx of [-1, 1]) {
      p("Asa, ao longo do flanco", new THREE.ExtrudeGeometry(wing, { depth: 0.08 * s, bevelEnabled: false }).rotateY(-Math.PI / 2), [sx * 0.58 + (sx > 0 ? 0.04 : 0), 2.1, 0], 'base');
      for (let i = 0; i < 4; i++) p("Fileira de penas", box(0.04 * s, 0.05 * s, (1.6 - 0.25 * i) * s, 0.01), [sx * 0.63, 2.35 + 0.22 * i, -0.4 - 0.15 * i], 'paper', [0.35, 0, 0]);
    }
    const leg = (x, z, nm, pal = 'paper') => { part(lg, box(0.3 * s, 1.15 * s, 0.32 * s, 0.04), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [x * s, 0.72 * s, z * s] }); part(lg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'base', tone: 'mid', name: "Casco", pos: [x * s, 0.09 * s, z * s + 0.02] }); };
    leg(0.32, 1.0, "Pata dianteira (vista de frente e de lado)"); leg(-0.32, 1.0, "Pata dianteira (vista de frente)");
    leg(0.42, -1.1, "Pata traseira, avançando"); leg(-0.32, -1.1, "Perna traseira");
    p("Cauda, terminando em um tufo", cyl(0.05 * s, 1.1 * s, 8), [0.1, 1.2, -1.45]);
    const fg = asm('fifth', g0, { title: "A quinta pata", sub: "vista só de lado, onde o touro avança" });
    const five = part(fg, box(0.3 * s, 1.2 * s, 0.32 * s, 0.04), { pal: 'red', tone: 'hi', name: "A quinta pata", pos: [0.42 * s, 0.68 * s, 0.38 * s], ex: [0.5, 0, 0] });
    five.rotation.x = 0.2;
    part(fg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'red', tone: 'hi', name: "Casco da quinta pata", pos: [0.42 * s, 0.09 * s, 0.26 * s], ex: [0.5, 0, 0] });
    let view = '';
    labels.push(mark("quinta pata", () => five.getWorldPosition(T1).add(V(0, -0.6, 0.6))), { ...mark('', () => V(X, 3.9 * s + 0.7, 0), 'board'), text: () => view });
    ups.push(st => { const u = M.U(st, 'lamassu'); g0.rotation.y = -M.lamTurn(u); view = M.lamView(u); });
  }

  // ---------- 2.1 the Athenian agora: a plan whose buildings rise period by period; the Panathenaic Way across it ----------
  {
    const X = ST.agora, k = 0.05;
    ground(root, { at: [X, 0, 0], w: 15, d: 13, name: "A ágora (uma planta esquemática)" });
    part(root, box(2.8, 0.5, 4.2, 0.1), { pal: 'base', tone: 'lo', name: "Kolonos Agoraios, a colina baixa a oeste", pos: [X - 6, 0.25, -0.6] });
    const keys = { civic: ["Os edifícios do conselho", "onde a democracia se reunia e comia"], stoas: ["As stoas", "colunatas cobertas para negócios, leis e conversa"], heph: ["Templo de Hefesto", "na colina a oeste"], odeion: ["Odeão de Agripa", "uma sala de concertos romana no meio"] };
    const G = Object.fromEntries(Object.entries(keys).map(([kk, [t, sub]]) => [kk, asm(`ag_${kk}`, root, { title: t, sub })]));
    const bs = M.AGORA.map(b => {
      const g = b.civic ? G.civic : b.temple ? G.heph : b.key === 'odeion' ? G.odeion : G.stoas, pal = b.civic ? 'red' : 'paper';
      const y0 = b.temple ? 0.5 : 0, hh = b.temple ? 0.7 : 0.45;
      const m = b.r ? part(g, cyl(b.r * k, hh, 28), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] })
        : part(g, box(b.wd[0] * k, hh, b.wd[1] * k, 0.02), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] });
      m.userData.home = null; return { b, m, y0, hh };
    });
    const wg = asm('way', root, { title: "A Via Panatenaica", sub: "o caminho da procissão, do portão da cidade até a Acrópole" });
    const W = [V(X - 6.5, 0.06, -5.8), V(X - 2.2, 0.06, -2.4), V(X + 3.0, 0.06, 2.2), V(X + 5.6, 0.06, 5.6)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.07, pal: 'blue', name: "Via Panatenaica" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "Uma procissão", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    let ph = 0;
    labels.push({ ...mark('', () => V(X + 4, 0.3, -6), 'board'), text: () => `${M.AGORA_PERIODS[ph]} buildings` }, mark("Via Panatenaica", () => V(X + 4.2, 0.4, 3.4), 'axis'),
      mark("sede do conselho", () => V(X - 3.75, 0.9, -0.5)), mark("Pórtico de Átalo", () => V(X + 3, 0.9, -3.5), 'axis'));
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
    const kg = asm('kore', g0, { title: work(28).title, sub: `${work(28).medium} · cerca de ${M.KORE.m} m de altura` });
    const m = mannequin(kg, { s: 2.8, name: "Kore" }); pose(m, { armR: 0.08, foreR: 1.45 }); flesh(m, { name: "Kore", hair: true });
    const k = m.k;
    for (const l of m.legs) l.hip.visible = false;
    part(kg, lathe([[0.001, 0], [0.34, 0], [0.33, 0.3], [0.3, 1.0], [0.3, 1.38], [0.33, 1.6], [0.001, 1.62]], 0.72), { pal: 'paper', tone: 'mid', name: "Vestido caindo reto até os pés", pos: [0, 0, 0] });
    part(kg, lathe([[0.001, 1.38], [0.36, 1.38], [0.33, 1.7], [0.27, 2.08], [0.24, 2.18], [0.001, 2.2]], 0.68), { pal: 'paper', tone: 'mid', name: "Dobra do vestido, até os quadris", pos: [0, 0, 0] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) part(m.neck, cyl(0.022 * k, 0.32 * k, 8), { pal: 'paper', tone: 'mid', name: "Longa mecha de cabelo sobre o ombro", pos: [sx * (0.07 + 0.03 * i) * k, -0.08 * k, (0.06 - 0.02 * i) * k] }).userData.home = null;
    part(m.neck, box(0.22 * k, 0.4 * k, 0.06 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "Cabelo caindo pelas costas", pos: [0, -0.08 * k, -0.1 * k] }).userData.home = null;
    paint(m.arms[1].el, 'red');
    const pg = asm('paint', g0, { title: "A tinta", sub: "vestígios mostram faixas de animais e padrões ao longo do vestido" });
    const band = own(part(pg, box(0.2, 1.3, 0.04, 0.01), { pal: 'blue', tone: 'mid', name: "Faixa pintada de animais (a partir dos vestígios)", pos: [0, 0.75, 0.25] }));
    const band2 = own(part(pg, new THREE.TorusGeometry(0.34, 0.03, 6, 32).rotateX(Math.PI / 2).scale(1, 1, 0.68), { pal: 'blue', tone: 'mid', name: "Borda pintada na barra da dobra", pos: [0, 1.4, 0] }));
    labels.push(mark("o antebraço perdido", () => m.arms[1].el.getWorldPosition(T1).add(V(0.5, 0.2, 0.3))), mark("tinta, como os vestígios mostram", () => V(X - 1.3, 1.3, 0.5), 'axis'));
    ups.push(s => { const u = M.U(s, 'kore'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.paintU(u); alpha(band, a); alpha(band2, a); });
  }

  // ---------- 2.1 the Sarcophagus of the Spouses: a couple at a banquet, reclining together on one couch ----------
  // the Villa Giulia urn (1.14 × 1.9 m): a couch (kline) on turned legs with a mattress; the couple lean on their left
  // elbows on a wineskin cushion at the left end, upper bodies upright and turned to us, legs stretched along the couch
  // under one cover to the feet at the right; she in front, in a soft cap with long braids, her hands held out (once
  // pouring perfume); he behind her, bearded, his right arm round her shoulder
  {
    const X = ST.spouses, g0 = turntable(root, X, { r: 2.4 });
    const cg = asm('couch', g0, { title: "O leito", sub: `terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m: um leito de banquete (kline) que guardava cinzas` });
    part(cg, box(3.6, 0.55, 1.3, 0.05), { pal: 'paper', tone: 'mid', name: "O baú, em forma de leito (continha restos cremados)", pos: [0, 0.62, 0] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(cg, cyl(0.12, 0.36, 14, 0.16), { pal: 'paper', tone: 'mid', name: "Perna torneada do leito", pos: [sx * 1.6, 0.18, sz * 0.5] });
    part(cg, box(3.7, 0.2, 1.4, 0.09), { pal: 'base', tone: 'mid', name: "Colchão", pos: [0, 0.99, 0] });
    part(cg, new THREE.SphereGeometry(0.4, 20, 12).scale(1.1, 0.55, 1.4), { pal: 'base', tone: 'mid', name: "Almofada sob os cotovelos (em forma de odre)", pos: [-1.4, 1.25, 0] });
    part(cg, lathe([[0.001, -1.0], [0.22, -0.95], [0.32, -0.4], [0.3, 0.6], [0.2, 1.1], [0.001, 1.15]], 1, 20).rotateZ(-Math.PI / 2).scale(1, 0.55, 1.5), { pal: 'paper', tone: 'mid', name: "As pernas deles, sob uma mesma coberta, estendidas ao longo do leito", pos: [0.55, 1.22, 0] });
    // an upper body: a torso leaning a little back, a head, arms from bones
    const body = (g, z, pal, nm, beard) => {
      const t = new THREE.Group(); t.position.set(-0.75, 1.1, z); t.rotation.z = 0.12; g.add(t);
      part(t, lathe([[0.001, 0], [0.24, 0], [0.26, 0.4], [0.3, 0.75], [0.14, 0.88], [0.001, 0.9]], 0.6, 20), { pal, tone: 'mid', name: `${nm}: corpo` });
      part(t, cyl(0.09, 0.18, 12), { pal, tone: 'mid', name: `${nm}: pescoço`, pos: [0, 0.95, 0] });
      part(t, new THREE.SphereGeometry(0.2, 18, 12).scale(0.9, 1.1, 1), { pal, tone: 'mid', name: `${nm}: cabeça (olhos amendoados, um sorriso arcaico)`, pos: [0, 1.2, 0.02] });
      part(t, box(0.06, 0.09, 0.07, 0.02), { pal, tone: 'mid', name: `${nm}: nariz`, pos: [0, 1.18, 0.21] });
      if (beard) part(t, new THREE.ConeGeometry(0.1, 0.22, 10).rotateX(Math.PI), { pal, tone: 'mid', name: `${nm}: barba pontuda`, pos: [0, 1.0, 0.13] });
      else { part(t, new THREE.SphereGeometry(0.22, 16, 10, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.4, 1), { pal, tone: 'mid', name: `${nm}: gorro macio (tutulus)`, pos: [0, 1.24, -0.02] }); for (const sx of [-1, 1]) part(t, cyl(0.04, 0.5, 8), { pal, tone: 'mid', name: `${nm}: trança longa`, pos: [sx * 0.17, 0.85, 0.1] }); }
      return t;
    };
    const wg = asm('wife', g0, { title: "A esposa", sub: "reclinada no banquete ao lado do marido, como igual" });
    const hg = asm('husband', g0, { title: "O marido", sub: "atrás dela, com o braço em torno do ombro dela" });
    const wife = body(wg, 0.22, 'red', "A esposa", false), hus = body(hg, -0.28, 'blue', "O marido", true);
    hus.position.x = -0.95; hus.position.y = 1.2;
    const W = (t, x, y, z) => t.localToWorld(V(x, y, z)), lw = (g, t, pts, pal, nm) => { g0.updateMatrixWorld(true); const P = pts.map(p => g.worldToLocal(W(t, ...p))); bone(g, P[0], P[1], 0.07, 0.06, { pal, name: `${nm}: parte superior do braço` }); bone(g, P[1], P[2], 0.06, 0.045, { pal, name: `${nm}: antebraço` }); part(g, new THREE.SphereGeometry(0.06, 10, 8), { pal, tone: 'mid', name: `${nm}: mão`, pos: P[2].toArray() }); };
    lw(wg, wife, [[-0.27, 0.78, 0], [-0.4, 0.4, 0.15], [-0.6, 0.25, 0.1]], 'red', "A esposa (braço esquerdo, sobre a almofada)");
    lw(wg, wife, [[0.27, 0.78, 0], [0.4, 0.45, 0.3], [0.2, 0.6, 0.5]], 'red', "A esposa (mão direita, estendida)");
    lw(hg, hus, [[0.27, 0.78, 0], [0.55, 0.85, 0.3], [0.55, 0.8, 0.55]], 'blue', "O marido (braço direito, em volta do ombro dela)");
    lw(hg, hus, [[-0.27, 0.78, 0], [-0.3, 0.45, 0.35], [-0.05, 0.55, 0.6]], 'blue', "O marido (mão esquerda, estendida)");
    labels.push(mark('wife', () => wife.localToWorld(V(0.3, 1.6, 0.3))), mark('husband', () => hus.localToWorld(V(-0.3, 1.65, -0.2))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'spouses')); });
  }

  // ---------- 2.1 the Tomb of the Triclinium: a painted room, banqueters on the back wall, dancers on the sides ----------
  // the Tarquinia chamber: on the back wall three couches with reclining couples, a servant between them, a cat and a
  // bird under the couches; on the side walls dancers and musicians (lyre, double pipes) between slim trees with birds;
  // the gabled ceiling with its ridge beam painted like a timber roof
  {
    const X = ST.triclinium, W = 5, D = 4, H = 2.6;
    ground(root, { at: [X, 0, 0], w: W + 1, d: D + 1.2, name: "Piso da câmara da tumba" });
    const rg = asm('room', root, { title: "A câmara", sub: `escavada no tufo em Tarquínia; encontrada ${M.TRICLINIUM.found}` });
    part(rg, box(W, H, 0.2, 0.02), { pal: 'base', tone: 'lo', name: "Parede do fundo (pintada)", pos: [X, H / 2, -D / 2] });
    for (const sx of [-1, 1]) part(rg, box(0.2, H, D, 0.02), { pal: 'base', tone: 'lo', name: "Parede lateral (pintada)", pos: [X + sx * W / 2, H / 2, 0] });
    const roof = own(gable(rg, { at: [X, H, 0], w: W + 0.2, d: D, h: 0.8, pal: 'paper', name: "Teto de duas águas, cortado como o telhado de uma casa" })); alpha(roof, 0.25);
    part(rg, box(0.3, 0.12, D, 0.02), { pal: 'base', tone: 'lo', name: "Viga de cumeeira (columen), pintada", pos: [X, H + 0.72, 0] });
    // the painted back wall, as a surface: a frieze band above, the banquet below it
    const back = new THREE.Group(); back.position.set(X, 0, -D / 2 + 0.1); root.add(back); const bp = { group: back, w: 1, h: 1 };
    sil(rg, bp, [seg([-W / 2 + 0.1, 2.15], [W / 2 - 0.1, 2.15], 0.08), seg([-W / 2 + 0.1, 0.35], [W / 2 - 0.1, 0.35], 0.04)], { pal: 'dark', name: "Faixas pintadas que emolduram o friso", d: 0.02 });
    const bg = asm('banquet', root, { title: "O banquete", sub: `casais em ${M.TRICLINIUM.couches} leitos: um triclínio, uma sala de jantar` });
    // a reclining banqueter: legs along the couch, torso up on the left elbow, head turned
    const recl = (x, y, f) => [seg([x, y + 0.1], [x + f * 0.5, y + 0.08], 0.14, 0.08), S2([[x - f * 0.05, y + 0.08], [x + f * 0.1, y + 0.08], [x + f * 0.08, y + 0.48], [x - f * 0.12, y + 0.48]]), circ(x - f * 0.02, y + 0.58, 0.07, 0.08), seg([x - f * 0.08, y + 0.44], [x + f * 0.2, y + 0.55], 0.05, 0.035)];
    const couch = [];
    for (let i = 0; i < M.TRICLINIUM.couches; i++) {
      const x = -1.6 + 1.6 * i;
      couch.push(S2([[x - 0.65, 0.78], [x + 0.65, 0.78], [x + 0.65, 0.88], [x - 0.65, 0.88]]), seg([x - 0.6, 0.78], [x - 0.6, 0.38], 0.05), seg([x + 0.6, 0.78], [x + 0.6, 0.38], 0.05), S2([[x - 0.5, 0.42], [x + 0.5, 0.42], [x + 0.5, 0.5], [x - 0.5, 0.5]]));
      sil(bg, bp, [...recl(x - 0.35, 0.86, 1), ...recl(x + 0.15, 0.86, 1)], { pal: 'red', tone: 'hi', name: "Um casal em banquete, reclinado", d: 0.06 });
    }
    sil(rg, bp, [...couch, ...person(-0.8, 0.4, 1.2, { dir: 1, arms: [[1.2, 0.2], [0.2, 0]] }), ...person(0.8, 0.4, 1.2, { dir: -1, arms: [[1.2, 0.2], [0.2, 0]] })], { pal: 'paper', name: "Leitos (klinai), mesas e servos com vinho", d: 0.04 });
    const dg = asm('dancers', root, { title: "Dançarinos e músicos", sub: "nas paredes laterais, entre árvores e pássaros" });
    const dancers = [];
    for (const sx of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(X + sx * (W / 2 - 0.1), 0, 0); w.rotation.y = -sx * Math.PI / 2; root.add(w); const wp = { group: w, w: 1, h: 1 };
      sil(rg, wp, [-1.5, -0.5, 0.5, 1.5].flatMap(z => [seg([z, 0.35], [z + 0.05, 1.9], 0.05, 0.02), circ(z + 0.05, 1.75, 0.18, 0.28), circ(z + 0.25, 2.0, 0.05)]), { pal: 'dark', name: "Árvores esguias com pássaros", d: 0.02 });
      for (let i = 0; i < 4; i++) {
        const z = -1.0 + 0.95 * i, music = i % 2, m = sil(dg, wp, [...person(z, 0.38, 1.45, { dir: sx, stride: 0.9, dress: 'robe', arms: music ? [[1.2, 0.6], [1.1, 0.4]] : [[2.5, 0.5], [-2.0, -0.6]] }),
          ...(music ? (sx > 0 ? [circ(z + sx * 0.32, 1.25, 0.12, 0.16)] : [seg([z + sx * 0.12, 1.4], [z + sx * 0.45, 1.15], 0.025), seg([z + sx * 0.12, 1.38], [z + sx * 0.45, 1.3], 0.025)]) : [])],
          { pal: 'blue', name: music ? (sx > 0 ? "Um músico com uma lira" : "Um músico com a flauta dupla") : "Um dançarino", d: 0.05 });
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
    const kg = asm('krater', g0, { title: work(33).title, sub: `${work(33).medium} · ${M.KRATER.cm} cm de altura` });
    const body = part(kg, new THREE.LatheGeometry(prof, 48), { pal: 'dark', tone: 'mid', name: "Verniz preto: o fundo é pintado, as figuras ficam na cor da argila" });
    body.material = shadeMat('dark').clone(); body.material.side = THREE.DoubleSide;
    part(kg, new THREE.TorusGeometry(0.88, 0.035, 6, 48).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Faixa de palmetas onde a taça encontra a parede", pos: [0, 0.84, 0] });
    for (const sx of [-1, 1]) part(kg, new THREE.TorusGeometry(0.26, 0.05, 8, 20, Math.PI), { pal: 'dark', tone: 'mid', name: "Alça, fixada na parte inferior da taça", pos: [sx * 0.88, 0.62, 0], rot: [0, Math.PI / 2, 0] });
    const rAt = v => { for (let i = 1; i < prof.length; i++) if (v <= prof[i].y) { const a = prof[i - 1], b = prof[i]; return a.x + (b.x - a.x) * (v - a.y) / (b.y - a.y); } return prof[prof.length - 1].x; };
    const slope = Math.atan((1.52 - 0.93) / (2.88 - 0.86));
    const gg = asm('grounds', g0, { title: "Linhas de solo em alturas diferentes", sub: "figuras subindo e descendo uma encosta: espaço, não uma única fileira" });
    const fg = asm('kfigures', g0, { title: "As figuras", sub: "Apolo e Ártemis flechando os filhos de Níobe" });
    const figGeo = (o, hh) => { const g = new THREE.ExtrudeGeometry(person(0, 0, hh, o), { depth: 0.03, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.015); return g; };
    const poses = [{ dir: 1, arms: [[1.6, 0], [1.4, 0.3]], dress: 'robe' }, { dir: -1, kneel: true, dress: 'nude', arms: [[2.3, 0.5], [0.3, 0]] }, { dir: 1, arms: [[0.4, 0.2], [-0.4, 0]], dress: 'nude' }, { dir: -1, stride: 0.9, arms: [[1.5, 0.2], [-0.8, 0]], dress: 'robe' }];
    for (let j = 0; j < M.KRATER.grounds; j++) {
      const v = 1.3 + 0.36 * j - (j % 2) * 0.18, r = rAt(v) + 0.02, a0 = j * 1.55;
      part(gg, new THREE.TorusGeometry(r, 0.03, 6, 30, 1.0).rotateX(Math.PI / 2).rotateY(a0 + 1.0), { pal: 'red', tone: 'hi', name: "Uma linha de solo", pos: [0, v, 0] });
      for (let i = 0; i < 3; i++) {
        const a = a0 + 0.12 + 0.36 * i, hh = 0.75, rr = rAt(v + hh / 2) + 0.03;
        const m = part(fg, figGeo(poses[(i + j) % 4], hh), { pal: 'paper', tone: 'mid', name: "Uma figura, reservada na argila vermelha", pos: [rr * Math.cos(a), v, -rr * Math.sin(a)] });
        m.rotation.set(0, a + Math.PI / 2, 0); m.rotateX(slope);
      }
    }
    labels.push(mark("linhas de solo", () => V(X + 2.0, Hk * 0.8, 0)), mark("fundo preto", () => V(X - 2.0, Hk * 0.3, 0), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'krater'); });
  }

  // ---------- 2.1 the Grave stele of Hegeso: a seated woman, her maid, the necklace once painted between her fingers ----------
  // the Athens stele's layout (about 1.58 × 0.97 m): a naiskos of two pilasters (antae) and a pediment; the maid standing
  // on the left holding the open jewel box; Hegeso on the right on a klismos chair, feet on a footstool, a veil over her
  // head, lifting the (painted) necklace and looking at it; both heads at one height (isocephaly)
  {
    const X = ST.hegeso;
    const pan = panel(root, { at: [X, 0, 0], w: 2.2, h: 2.75, frame: 0, pal: 'base', name: "Placa de mármore" });
    const L = (u, v) => uv(pan, u, v);
    const fr = asm('frame', root, { title: "O náiskos", sub: "uma pequena fachada de templo emoldurando a cena" });
    for (const sx of [-1, 1]) { part(fr, box(0.26, 2.75, 0.42, 0.02), { pal: 'paper', tone: 'mid', name: "Pilastra (anta)", pos: [X + sx * 1.23, 1.375, 0.14] }); part(fr, box(0.34, 0.12, 0.48, 0.02), { pal: 'paper', tone: 'mid', name: "Capitel da pilastra", pos: [X + sx * 1.23, 2.69, 0.15] }); }
    part(fr, box(2.84, 0.24, 0.46, 0.02), { pal: 'paper', tone: 'mid', name: "Arquitrave", pos: [X, 2.87, 0.14] });
    gable(fr, { at: [X, 2.99, 0.14], w: 2.94, d: 0.46, h: 0.5, pal: 'paper', name: "Frontão (o nome dela está inscrito na arquitrave abaixo)" });
    for (const sx of [-1, 0, 1]) part(fr, box(0.2, 0.2, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "Base do acrotério", pos: [X + sx * 1.37, sx ? 3.09 : 3.58, 0.14] });
    part(fr, box(2.84, 0.1, 0.46, 0.02), { pal: 'paper', tone: 'lo', name: "Linha de chão (a base do naiskos)", pos: [X, 0.05, 0.14] });
    const hg = asm('hegeso', root, { title: "Hegeso", sub: "sentada, olhando a joia que tirou da caixa" });
    const heg = person(...L(0.66, 0.04), 2.45, { dir: -1, sit: true, dress: 'robe', arms: [[1.0, 1.5], [0.7, 1.3]] });
    // the klismos: curving legs splayed fore and aft, a curved back rail; the footstool; the veil falling behind her head
    const [hx, hy] = heg.head;
    sil(hg, pan, [...heg, S2([[hx + 0.02, hy + 0.2], [hx + 0.28, hy - 0.05], [hx + 0.3, hy - 0.9], [hx + 0.14, hy - 0.95], [hx + 0.12, hy - 0.1]]),
      seg(L(0.62, 0.3), L(0.86, 0.3), 0.07), seg(L(0.64, 0.29), L(0.58, 0.05), 0.05, 0.035), seg(L(0.84, 0.29), L(0.92, 0.05), 0.05, 0.035), seg(L(0.85, 0.3), L(0.9, 0.52), 0.05),
      S2([L(0.36, 0.05), L(0.5, 0.05), L(0.5, 0.09), L(0.36, 0.09)])], { pal: 'red', tone: 'hi', name: "Hegeso, sentada em uma cadeira klismos, com os pés sobre um banquinho", d: 0.14 });
    const mg = asm('maid', root, { title: "A criada", sub: "de pé, segurando o porta-joias aberto" });
    const maid = person(...L(0.17, 0.04), 2.3, { dir: 1, stride: 0.15, dress: 'robe', arms: [[0.7, 0.9], [0.55, 1.0]] });
    sil(mg, pan, [...maid, S2([[maid.hands[0][0] - 0.06, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] + 0.12], [maid.hands[0][0] - 0.06, maid.hands[0][1] + 0.12]])], { pal: 'blue', name: "A criada, segurando a caixa aberta", d: 0.12 });
    const ng = asm('necklace', root, { title: "O colar", sub: "pintado, não esculpido: a tinta se perdeu" });
    const at = W3(pan, heg.hands[0], 0.3);
    const nk = own(part(ng, new THREE.TorusGeometry(0.08, 0.018, 8, 24), { pal: 'red', tone: 'hi', name: "O colar (outrora pintado)", pos: at.toArray() })); nk.userData.home = null;
    const gaze = rod(ng, { r: 0.014, pal: 'red', name: "Seu olhar, sobre a joia" }); gaze.userData.home = null; setRod(gaze, W3(pan, [hx - 0.06, hy], 0.3), at);
    labels.push(mark("Hegeso", () => pan.P(0.8, 0.86, 0.3)), mark('maid', () => pan.P(0.1, 0.92, 0.3)), mark("colar (outrora pintado)", () => pan.P(0.42, 0.8, 0.4), 'axis'));
    ups.push(s => { const a = M.necklace(M.U(s, 'hegeso')); alpha(nk, a); gaze.visible = a > 0.3; });
  }

  // ---------- 2.1 the Great Altar of Pergamon: a frieze round the base, its giants climbing out onto the stairs ----------
  {
    const X = ST.pergamon, Wd = 7, Dp = 6, H = 1.1;
    ground(root, { at: [X, 0, 0], w: 10, d: 9, name: "Solo" });
    const ag = asm('altar', root, { title: "O altar", sub: "uma plataforma com colunata jônica em volta do topo, a escadaria talhada na frente" });
    part(ag, box(Wd, H, Dp - 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "A plataforma", pos: [X, H / 2, -1.1] });
    for (const sx of [-1, 1]) part(ag, box(1.6, H, 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "Uma ala da plataforma", pos: [X + sx * (Wd / 2 - 0.8), H / 2, Dp / 2 - 1.1] });
    for (let i = 0; i < 8; i++) part(ag, box(Wd - 3.2, H * (i + 1) / 8, 0.28, 0.01), { pal: 'base', tone: 'lo', name: "A grande escadaria", pos: [X, H * (i + 1) / 16, Dp / 2 - 0.14 - 0.28 * (7 - i)] });
    colonnade(ag, 12, { x0: X - Wd / 2 + 0.2, x1: X + Wd / 2 - 0.2, z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "Coluna jônica" });
    for (const sx of [-1, 1]) colonnade(ag, 6, { x0: X + sx * (Wd / 2 - 0.2), x1: X + sx * (Wd / 2 - 0.2), z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "Coluna jônica" }).forEach((c, i) => { c.position.z = -Dp / 2 + 0.25 + i * (Dp - 0.5) / 5; });
    const fg = asm('frieze', root, { title: "O friso da Gigantomaquia", sub: `deuses contra gigantes, com cerca de ${M.PERG.frieze} m de comprimento e ${M.PERG.fh} m de altura` });
    part(fg, box(Wd + 0.04, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "Friso: deuses lutando contra gigantes", pos: [X, H * 0.5, -Dp / 2 - 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.05, H * 0.7, Dp, 0.01), { pal: 'red', tone: 'hi', name: "Friso: deuses lutando contra gigantes", pos: [X + sx * (Wd / 2 + 0.02), H * 0.5, 0] }); part(fg, box(1.6, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "Friso: deuses lutando contra gigantes", pos: [X + sx * (Wd / 2 - 0.8), H * 0.5, Dp / 2 + 0.02] }); }
    const gg = asm('giants', root, { title: "Para fora da moldura", sub: "gigantes rastejam do friso para os degraus que o visitante sobe" });
    const giants = [0, 1, 2].map(i => { const p = pawn(gg, { pal: 'blue', name: "Um gigante, rastejando escada acima", s: 1.5 }); p.traverse(o => o.userData && (o.userData.home = null)); return { p, i }; });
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
    const pan = panel(root, { at: [X, 0.3, 0], w, h, frame: 0.12, pal: 'board', name: "Mosaico de piso (mostrado na vertical)" });
    const L = (u, v) => uv(pan, u, v);
    const tg = asm('tiles', root, { title: "Tesselas", sub: `${M.MOSAIC.tesserae} pequenas pedras, assentadas em argamassa` });
    const C = M.MOSAIC.cols, R = M.MOSAIC.rows, inst = new THREE.InstancedMesh(box(w / C * 0.86, h / R * 0.86, 0.05, 0.005), shadeMat('base'), C * R);
    inst.userData = { tone: 0.2, baseTone: 0.2, part: "Tesselas (pedra cortada, assentada uma a uma)", home: null, ex: V() }; tg.add(inst);
    const mat4 = new THREE.Matrix4(), cells = [];
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) cells.push(pan.P((i + 0.5) / C, (j + 0.5) / R, 0.02));
    const o = { lift: 0.1, d: 0.06 };
    const sp = asm('spears', root, { title: "As lanças", sub: "Lanças persas contra o céu: o momento da retirada" });
    const scene = [
      sil(sp, pan, [seg(L(0.33, 0.55), L(0.31, 0.98), 0.07, 0.04), seg(L(0.32, 0.8), L(0.25, 0.95), 0.03), seg(L(0.32, 0.86), L(0.4, 0.97), 0.03)], { ...o, pal: 'dark', name: "Uma árvore sem folhas" }),
      sil(sp, pan, [0.44, 0.5, 0.55, 0.6, 0.64, 0.69].map((u0, i) => seg(L(u0, 0.5), L(u0 + 0.16 - 0.02 * i, 0.99), 0.022)), { ...o, pal: 'ink', name: "Lanças (sarissas), erguidas enquanto os persas se viram" }),
      sil(sp, pan, [circ(...L(0.5, 0.26), 0.36, 0.42), seg(L(0.5, 0.3), L(0.5, 0.55), 0.3, 0.2), circ(...L(0.5, 0.58), 0.12, 0.16), seg(L(0.46, 0.16), L(0.45, 0.04), 0.08), seg(L(0.54, 0.16), L(0.55, 0.04), 0.08)], { ...o, pal: 'dark', name: "Um cavalo visto por trás, em escorço" }),
      sil(sp, pan, [S2([L(0.36, 0.04), L(0.6, 0.04), L(0.58, 0.12), L(0.4, 0.14)]), circ(...L(0.38, 0.14), 0.1), circ(...L(0.62, 0.12), 0.1), seg(L(0.62, 0.1), L(0.68, 0.04), 0.08)], { ...o, pal: 'paper', name: "Persas caídos; um deles vê o próprio rosto em um escudo" }),
      sil(sp, pan, [...horse(...L(0.82, 0.08), 1.05, { dir: 1, stride: 0.9 }), ...horse(...L(0.88, 0.1), 1.0, { dir: 1, stride: 0.6 }), ...person(...L(0.7, 0.42), 0.9, { dir: 1, dress: 'robe', arms: [[2.2, 0.4], [0.8, 0.3]] })], { ...o, pal: 'paper', name: "Os cavalos da carruagem e o condutor, que os chicoteia para fugir" }),
    ];
    const ag = asm('alexander', root, { title: "Alexandre", sub: "investindo da esquerda, sem capacete" });
    const alex = [sil(ag, pan, [...horse(...L(0.16, 0.1), 1.2, { dir: 1, rear: 0.25, stride: 0.7 }), ...person(...L(0.16, 0.5), 0.95, { dir: 1, sit: true, arms: [[1.6, 0.0], [0.6, 0.6]] })], { ...o, pal: 'red', tone: 'hi', name: "Alexandre, em Bucéfalo", d: 0.08 }),
      sil(ag, pan, [seg(L(0.22, 0.6), L(0.38, 0.47), 0.03), circ(...L(0.38, 0.45), 0.09, 0.14)], { ...o, pal: 'red', tone: 'hi', name: "A lança de Alexandre, atravessando um persa" })];
    const charge = guide(ag, pan, [0.05, 0.42], [0.42, 0.56], { pal: 'red', r: 0.04, name: "A investida de Alexandre" });
    const dg = asm('darius', root, { title: "Dario III", sub: "em sua carruagem, virando-se para trás enquanto seu cocheiro foge" });
    const dar = [sil(dg, pan, [...person(...L(0.62, 0.44), 1.0, { dir: -1, dress: 'robe', arms: [[1.6, 0.1], [0.2, 0.2]], crown: 'cap' }), S2([L(0.56, 0.42), L(0.74, 0.42), L(0.74, 0.58), L(0.56, 0.58)]), circ(...L(0.66, 0.42), 0.32)], { ...o, pal: 'blue', name: "Dario III em sua carruagem", d: 0.08 })];
    const gaze = guide(dg, pan, [0.61, 0.79], [0.3, 0.68], { pal: 'blue', r: 0.03, name: "O olhar de Dario para trás, o braço estendido" });
    labels.push(mark("Alexandre", () => pan.P(0.16, 0.86, 0.2)), mark("Dario", () => pan.P(0.66, 0.92, 0.2)), mark("cavalo em escorço", () => pan.P(0.5, -0.08, 0.3), 'axis'));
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
    const bg = asm('boxer', g0, { title: work(41).title, sub: `${work(41).medium} · ${M.BOXER.m} m de altura` });
    part(bg, box(1.2, 0.9, 1.0, 0.1), { pal: 'base', tone: 'lo', name: "Assento de rocha", pos: [0, 0.45, -0.3] });
    const m = mannequin(bg, { at: [0, -0.15, 0], s: 2.6, name: "Boxeador" }); flesh(m, { name: "Boxeador", hair: true });
    pose(m, { sit: 1, armL: 0.7, armR: 0.7, foreL: 0.2, foreR: 0.2, lean: 0 });
    m.chest.rotation.x = 0.35;
    paint(m.neck, 'red');
    const gg = asm('gloves', g0, { title: "As luvas (cesto)", sub: "tiras de couro enroladas nas mãos" });
    const gloves = m.arms.map(a => { const gl = part(a.el, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'blue', tone: 'hi', name: "Luva de boxe (tiras de couro)", pos: [0, -0.4, 0] }); gl.userData.home = null; return gl; });
    labels.push(mark("cabeça se vira para cima", () => m.neck.getWorldPosition(T1).add(V(0.2, 0.6, 0.3))), mark('gloves', () => gloves[1].getWorldPosition(T2).add(V(0.5, -0.2, 0.3))));
    ups.push(s => { const u = M.U(s, 'boxer'), b = M.boxerHead(u); m.neck.rotation.set(-0.7 * b, 0.9 * b, 0); g0.rotation.y = 0.3 * Math.sin(TAU * u); });
  }

  // ---------- 2.1 the Pantheon: the rotunda cut open, the sphere that fits it, the sun through the oculus ----------
  // the building's parts (MacDonald): a portico of 16 granite columns (8 across the front, then two rows of 4 behind making
  // three aisles) under an entablature and pediment; a tall intermediate block joining it to the rotunda; the rotunda's
  // drum walls about 6 m thick, stepped rings on the outside of the dome; inside, 5 rings of 28 coffers and the oculus
  {
    const X = ST.pantheon, R = M.PAN.d / 20, oc = Math.asin(M.PAN.oculus / M.PAN.d), Tw = 0.3;
    ground(root, { at: [X - 1.5, 0, 0], w: 11, d: 8, name: "Solo" });
    const rg = asm('rotunda', root, { title: "A rotunda", sub: `concreto, ${M.PAN.d} m de diâmetro e ${M.PAN.d} m de altura (em corte)` });
    const dbl = (g, nm, pal = 'paper') => { const m = part(rg, g, { pal, tone: 'mid', name: nm }); m.material = shadeMat(pal).clone(); m.material.side = THREE.DoubleSide; return m; };
    // the back half: drum (inner and outer faces, the cut wall between), dome, exterior step-rings
    dbl(new THREE.CylinderGeometry(R, R, R, 48, 1, true, Math.PI / 2, Math.PI), "O tambor (face interna)").position.set(X, R / 2, 0);
    dbl(new THREE.CylinderGeometry(R + Tw, R + Tw, R * 1.05, 48, 1, true, Math.PI / 2, Math.PI), "A parede do tambor (cerca de 6 m de espessura, face externa)").position.set(X, R * 0.525, 0);
    for (const sx of [-1, 1]) part(rg, box(Tw, R * 1.05, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "Corte da parede do tambor", pos: [X + sx * (R + Tw / 2), R * 0.525, 0] });
    dbl(new THREE.SphereGeometry(R, 48, 24, Math.PI, Math.PI, oc, Math.PI / 2 - oc), "A cúpula, com caixotões, e o óculo aberto no topo").position.set(X, R, 0);
    for (let i = 0; i < 3; i++) dbl(new THREE.CylinderGeometry(R + Tw - 0.12 * (i + 1), R + Tw - 0.12 * i, 0.16, 48, 1, false, Math.PI / 2, Math.PI), "Anel escalonado na parte externa da cúpula (peso nos flancos)").position.set(X, R * 1.05 + 0.08 + 0.16 * i, 0);
    part(rg, new THREE.TorusGeometry(R + Tw + 0.02, 0.05, 6, 48, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI), { pal: 'paper', tone: 'mid', name: "Cornija do tambor", pos: [X, R * 0.55, 0] });
    // the coffers: 5 rings of 28 round the whole dome (half shown), each a sunken box, shrinking toward the top
    const cof = []; for (let r = 0; r < M.PAN.rings; r++) for (let j = 0; j < M.PAN.coffers / 2; j++) cof.push([r, j]);
    const ci = new THREE.InstancedMesh(box(1, 1, 0.08, 0.01), shadeMat('base'), cof.length);
    ci.userData = { tone: 0.4, baseTone: 0.4, part: `Caixotões: ${M.PAN.rings} anéis de ${M.PAN.coffers}`, home: null, ex: V() }; rg.add(ci);
    const C0 = V(X, R, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), Sc = V();
    cof.forEach(([r, j], n) => {
      const el = 0.1 + r * 0.17, az = Math.PI + Math.PI * (j + 0.5) / (M.PAN.coffers / 2), rr = R * 0.97;
      const p = V(X + rr * Math.cos(el) * Math.cos(az), R + rr * Math.sin(el), rr * Math.cos(el) * Math.sin(az));
      q.setFromRotationMatrix(m4.lookAt(C0, p, UP)); const w = 2 * Math.PI * R * Math.cos(el) / M.PAN.coffers * 0.7;
      m4.compose(p, q, Sc.set(w, R * 0.12, 1)); ci.setMatrixAt(n, m4);
    });
    part(rg, box(2 * R + 2 * Tw + 0.2, 0.12, 0.3, 0.02), { pal: 'base', tone: 'lo', name: "Linha de corte (o corte)", pos: [X, 0.06, 0] });
    const pg = asm('portico', root, { title: "O pórtico", sub: `${M.PAN.cols} colunas de granito, ${M.PAN.front} na frente, sob um frontão` });
    const px = X - R - 2.6, ch = 1.5;
    part(pg, box(2.6, 0.18, 3.8, 0.02), { pal: 'paper', tone: 'mid', name: "Degraus e pódio do pórtico", pos: [px + 0.5, 0.09, 0] });
    for (let i = 0; i < M.PAN.front; i++) column(pg, { at: [px - 0.6, 0.18, -1.6 + 3.2 * i / (M.PAN.front - 1)], h: ch, r: 0.09, order: 'corinthian', name: "Coluna de granito (coríntia)" });
    for (const zz of [-1.6, -0.69, 0.69, 1.6]) for (const xx of [0.25, 1.0]) column(pg, { at: [px + xx, 0.18, zz], h: ch, r: 0.09, order: 'corinthian', name: "Coluna de granito (coríntia)" });
    part(pg, box(2.2, 0.28, 3.7, 0.02), { pal: 'paper', tone: 'mid', name: "Entablamento (a inscrição que cita Agripa)", pos: [px + 0.3, 0.18 + ch + 0.14, 0] });
    gable(pg, { at: [px + 0.3, 0.18 + ch + 0.28, 0], w: 3.7, d: 2.2, h: 0.55, pal: 'paper', name: "Frontão" }).rotation.y = Math.PI / 2;
    part(pg, box(0.9, 2.6, 4.0, 0.02), { pal: 'paper', tone: 'mid', name: "Bloco intermediário, que une o pórtico à rotunda", pos: [X - R - 0.9, 1.3, 0] });
    const sg = asm('sphere', root, { title: "A esfera que cabe", sub: "tão larga quanto a rotunda é alta: toca o piso e a cúpula" });
    part(sg, new THREE.SphereGeometry(R * 0.995, 40, 24), { pal: 'red', tone: 'hi', name: "Uma esfera imaginária, de 43.3 m de diâmetro", pos: [X, R, 0], mat: shadeMat('red', { opacity: 0.22 }) });
    const lg = asm('sun', root, { title: "O sol pelo óculo", sub: `o óculo, com cerca de ${M.PAN.oculus} m de diâmetro: um disco de luz que se move ao longo do dia` });
    const beam = rod(lg, { r: M.PAN.oculus / 40, pal: 'blue', name: "Luz do sol pelo óculo" }); beam.material = shadeMat('blue', { opacity: 0.35 }); beam.userData.home = null;
    const spot = part(lg, cyl(M.PAN.oculus / 40 * 1.4, 0.04, 24), { pal: 'blue', tone: 'hi', name: "Mancha de luz do sol" }); spot.userData.home = null;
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
    part(root, box(W + 0.6, 0.2, D + 0.6, 0.02), { pal: 'base', tone: 'lo', name: "Pedestal", pos: [X, 0.1, 0] });
    const cg = asm('chest', root, { title: "O sarcófago", sub: `mármore, ${M.LUDO.m} m de altura; encontrado ${M.LUDO.found}` });
    part(cg, box(W, H, D, 0.03), { pal: 'paper', tone: 'mid', name: "A arca de mármore", pos: [X, y0 + H / 2, 0] });
    part(cg, box(W + 0.12, 0.14, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Moldura na base", pos: [X, y0 + 0.07, 0] });
    part(cg, box(W + 0.12, 0.12, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Moldura na borda", pos: [X, y0 + H - 0.06, 0] });
    const face = new THREE.Group(); face.position.set(X, y0, D / 2 - 0.03); root.add(face); const pan = { group: face, w: 1, h: 1 };
    const rgp = asm('romans', root, { title: "Soldados romanos", sub: "em cima: de armadura, no controle" }), bgp = asm('barbarians', root, { title: "Bárbaros (godos)", sub: "embaixo: barbados, caindo, pisoteados" });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    // three layers: back (shallow), middle, front (deep, highest relief); each figure a separate piece so the crowd builds up
    const figs = [];
    for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 12; i++) {
      const low = rand() < 0.5 - 0.12 * (2 - layer), x = -W / 2 + 0.3 + (i + 0.5 * rand()) * (W - 0.6) / 12, y = low ? 0.12 + rand() * 0.55 : 1.05 + rand() * 0.8, h = 0.75 + 0.35 * rand();
      if (Math.abs(x) < 0.5 && y > 1.2) continue;
      const shapes = low ? person(x, y - 0.1, h, { dir: rand() < 0.5 ? 1 : -1, kneel: rand() < 0.5, dress: 'nude', arms: [[2.4 * rand() - 0.6, 1.2 * rand()], [1.5 * rand(), 0.6]] })
        : rand() < 0.3 ? [...horse(x, y - 0.3, h * 0.7, { dir: rand() < 0.5 ? 1 : -1, rear: 0.5 * rand() }), ...person(x, y + 0.05, h * 0.6, { dir: 1, sit: true, arms: [[1.7, 0.2], [0.5, 0.5]] })]
          : person(x, y - 0.25, h, { dir: rand() < 0.6 ? 1 : -1, arms: [[1.6 + rand(), 0.3], [0.8 * rand(), 0.9]], crown: 'cap' });
      const m = sil(low ? bgp : rgp, pan, shapes, { pal: low ? 'blue' : 'base', name: low ? "Um bárbaro, caindo" : "Um soldado romano (de capacete) ou cavaleiro", d: 0.08 + 0.1 * layer, lift: 0.03 + 0.12 * layer });
      m.rotation.z = (rand() - 0.5) * (low ? 0.9 : 0.3); m.userData.home = null; figs.push({ m, t: figs.length });
    }
    figs.forEach(f => { f.t /= figs.length; });
    const gg = asm('general', root, { title: "O general", sub: "no alto ao centro, sem capacete, braço lançado para fora: calmo em meio ao caos" });
    const gen = sil(gg, pan, [...horse(0, 1.3, 0.75, { dir: 1, rear: 0.2 }), ...person(0.05, 1.68, 0.85, { dir: 1, sit: true, arms: [[2.2, -0.2], [0.4, 0.6]] })], { pal: 'red', tone: 'hi', name: "O general a cavalo (um X gravado na testa), com o braço lançado para a frente", d: 0.18, lift: 0.4 }); gen.userData.home = null;
    labels.push(mark('general', () => V(X, y0 + H + 0.45, D / 2)), mark('barbarians', () => V(X + W / 2 + 0.5, 0.6, D / 2), 'axis'), mark("Romanos", () => V(X - W / 2 - 0.5, 2.0, D / 2), 'axis'));
    ups.push(s => { const c = M.crowd(M.U(s, 'ludovisi')); for (const { m, t } of figs) grow(m, smooth(t * 0.8, t * 0.8 + 0.2, c)); grow(gen, smooth(0.85, 1, c)); });
  }

  // ---------- 2.2 the Anavysos Kouros: the Egyptian stride, freed from the block ----------
  // the Athens figure (1.94 m): nude, broad-shouldered and narrow-waisted, heavy rounded thighs, the left foot forward,
  // arms close to the sides with closed fists, long beaded hair down the back, the Archaic smile; no back slab
  {
    const X = ST.kouros, g0 = turntable(root, X, { r: 1.3 });
    const kg = asm('kouros', g0, { title: work(27).title, sub: `${work(27).medium} · cerca de ${M.KOUROS.m} m de altura` });
    const m = mannequin(kg, { s: 3, name: "Kouros" }); pose(m, {}); stepLeft(m, 0.24); m.arms.forEach(a => a.sh.rotation.x = 0.04);
    flesh(m, { name: "Kouros", hair: true }); const k = m.k;
    part(m.neck, box(0.24 * k, 0.32 * k, 0.07 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "Cabelo trançado com contas, caindo pelas costas", pos: [0, 0.0, -0.09 * k] }).userData.home = null;
    for (let i = 0; i < 6; i++) part(m.neck, cyl(0.012 * k, 0.24 * k, 6).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "Fileira de contas do cabelo", pos: [0, (0.12 - 0.05 * i) * k, -0.13 * k] }).userData.home = null;
    for (const l of m.legs) part(l.hip, new THREE.SphereGeometry(0.075 * k, 14, 10).scale(1, 2.2, 1.1), { pal: 'paper', tone: 'mid', name: "Coxa (pesada, arredondada)", pos: [0, -0.2 * k, 0.01 * k] }).userData.home = null;
    paint(m.group, 'red');
    const bg = asm('block', g0, { title: "O bloco", sub: "As estátuas egípcias permanecem unidas à pedra; o kouros está livre" });
    const blkm = part(bg, box(1.1, 3.1, 1.0, 0.04), { pal: 'blue', tone: 'mid', name: "O bloco (como Miquerinos é preso ao seu)", pos: [0, 1.55, 0], mat: shadeMat('blue', { opacity: 0.3 }).clone() });
    blkm.userData.home = null;
    labels.push(mark("pé esquerdo à frente", () => m.legs[1].knee.getWorldPosition(T1).add(V(0.7, -0.3, 0.3))), mark("o bloco", () => V(X - 0.9, 3.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'kouros'); g0.rotation.y = 0.5 * Math.sin(TAU * u); alpha(blkm, 0.3 * M.blockU(u)); });
  }

  // ---------- 2.2 the Doryphoros: contrapposto, the hips and shoulders tilting opposite ways; the Canon's measure ----------
  {
    const X = ST.doryphoros, g0 = turntable(root, X, { r: 1.3 }), s3 = 3;
    const dg = asm('dory', g0, { title: work(34).title, sub: `${work(34).artist} · cópia romana, ${M.DORY.m} m de altura` });
    const m = mannequin(dg, { s: s3, name: "Doríforo" }); flesh(m, { name: "Doríforo", hair: true });
    const spear = rod(dg, { r: 0.025, pal: 'dark', name: "Lança (perdida; segurada na mão esquerda)" }); spear.userData.home = null;
    const hg = asm('hips', root, { title: "A linha dos quadris", sub: "inclinada: o peso na perna direita, a esquerda relaxada" });
    const sg = asm('shoulders', root, { title: "A linha dos ombros", sub: "inclinada no outro sentido: contrapposto" });
    const hip = rod(hg, { r: 0.035, pal: 'red', name: "Linha pelos quadris" }), sho = rod(sg, { r: 0.035, pal: 'blue', name: "Linha pelos ombros" });
    hip.userData.home = sho.userData.home = null;
    const cg = asm('canon', root, { title: "O Cânone", sub: `cada parte em proporção: a cabeça com cerca de 1/${M.DORY.heads} da altura` });
    for (let i = 0; i < M.DORY.heads; i++) part(cg, box(0.12, s3 / M.DORY.heads * 0.96, 0.12, 0.01), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: `Uma altura de cabeça (${i + 1} de ${M.DORY.heads})`, pos: [X + 1.6, 0.2 + s3 / M.DORY.heads * (i + 0.5), 0] });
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
    const ag = asm('augustus', g0, { title: work(43).title, sub: `${work(43).medium} · ${M.AUG.m} m de altura` });
    const m = mannequin(ag, { s: 3, name: "Augusto" }); flesh(m, { name: "Augusto", hair: true });
    // the cuirass over the chest, its leather flaps (pteruges) below, and the general's cloak wrapped round the hips and over the left arm
    { const k = m.k, P = (j, geo, nm, pos) => { part(j, geo, { pal: 'base', tone: 'mid', name: nm, pos }).userData.home = null; };
      P(m.chest, cyl(0.17 * k, 0.5 * k, 22, 0.24 * k).scale(1, 1, 0.66), "Couraça: nela os partos devolvem os estandartes romanos", [0, 0.27 * k, 0.005 * k]);
      P(m.pelvis, cyl(0.25 * k, 0.24 * k, 22, 0.19 * k).scale(1, 1, 0.8), "Tiras de couro (pteruges) sob a couraça", [0, -0.1 * k, 0]);
      P(m.pelvis, new THREE.TorusGeometry(0.2 * k, 0.06 * k, 8, 24).rotateX(Math.PI / 2).scale(1, 1, 0.8), "Manto (paludamentum) enrolado nos quadris", [0, 0.04 * k, 0]);
      P(m.arms[1].el, box(0.14 * k, 0.5 * k, 0.1 * k, 0.03 * k), "Manto, pendendo sobre o antebraço esquerdo", [0.03 * k, -0.3 * k, 0]); }
    pose(m, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armL: 2.3, foreL: 0.25, armR: 0.3, foreR: 1.2 });
    paint(m.arms[0].sh, 'red');
    part(ag, box(0.22, 0.5, 0.22, 0.04), { pal: 'base', tone: 'mid', name: "Cupido num golfinho (Vênus, a ancestral divina da família)", pos: [-0.42, 0.45, 0.1] });
    const gg = asm('ghost', g0, { title: "O Doríforo", sub: "A postura e as proporções de Policleto, tomadas de empréstimo" });
    const gh = mannequin(gg, { s: 3, name: "Doríforo (o modelo)" }); flesh(gh, { name: "Doríforo (o modelo)" }); pose(gh, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armR: 0.3, foreR: 1.2 });
    const gm = paint(gh.group, 'blue', 0.3);
    labels.push(mark("braço erguido", () => m.arms[0].el.getWorldPosition(T1).add(V(-0.3, 0.7, 0.3))), mark("Doríforo sob ele", () => V(X + 1.2, 1.0, 0.4), 'axis'), mark("Cupido", () => V(X - 0.9, 0.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'augustus'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.ghostU(u); gm.uniforms.uOpacity.value = 0.32 * a; gh.group.visible = a > 0.02; });
  }

  // ---------- 2.2 the Colosseum: four storeys of arches and orders rising, cut open on the concrete vaults ----------
  // the outer wall as it stands on the north side: 80 arches a storey on the lower three, framed by Tuscan, Ionic and
  // Corinthian half-columns under continuous entablatures, then the solid attic with Corinthian pilasters and small
  // windows. The near half is cut down to the ground storey, opening the structure: radial walls carrying ring vaults
  // (red), and over them, on the far half, the seating (cavea) in three tiers down to the arena
  {
    const X = ST.colosseum, k = 0.06, A = M.COL.a / 2 * k, B = M.COL.b / 2 * k, n = M.COL.arches, bay = 32.6 / n;
    ground(root, { at: [X, 0, 0], w: 14, d: 12, name: "Solo" });
    part(root, cyl(1, 0.06, 64).scale(A * 0.45, 1, B * 0.4), { pal: 'board', tone: 'lo', name: "O piso da arena (sobre o hipogeu)", pos: [X, 0.03, 0] });
    const sg = asm('storeys', root, { title: "Os quatro pavimentos", sub: `${M.COL.arches} arcos em cada um; as ordens gregas empilhadas como decoração` });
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
        ring(g, archGeo(h * 0.86), 'paper', `Arcada do ${st.name.split(':')[0].toLowerCase()}`, i === 0 ? all : far, 0);
        ring(g, cyl(bay * 0.09, h * 0.86, 10), 'paper', `${order}`, (i === 0 ? all : far).map(t => t + Math.PI / n), h * 0.43, 0.27);
        const ent = new THREE.CylinderGeometry(1, 1, h * 0.14, 96, 1, true, i === 0 ? 0 : Math.PI / 2, i === 0 ? TAU : Math.PI).scale(A + 0.3, 1, B + 0.3);
        const em = part(g, ent, { pal: 'paper', tone: 'mid', name: `Entablamento sobre ${st.name.split(':')[0].toLowerCase()}`, pos: [0, h * 0.93, 0] }); em.material = shadeMat('paper').clone(); em.material.side = THREE.DoubleSide;
      } else {
        const wall = new THREE.CylinderGeometry(1, 1, h, 64, 1, true, Math.PI / 2, Math.PI).scale(A + 0.27, 1, B + 0.27);
        const m = part(g, wall, { pal: 'paper', tone: 'mid', name: st.name, pos: [0, h / 2, 0] }); m.material = shadeMat('paper').clone(); m.material.side = THREE.DoubleSide;
        ring(g, box(bay * 0.18, h * 0.9, 0.06, 0.01), 'paper', "Pilastra coríntia do ático", far.filter((_, j) => j % 2 === 0), h * 0.45, 0.3);
        ring(g, box(bay * 0.3, h * 0.2, 0.06, 0.01), 'dark', "Janela pequena do ático", far.filter((_, j) => j % 2 === 1), h * 0.55, 0.3);
      }
      levels.push({ g, h, y0 }); y0 += h;
    });
    // the seating, on the far half: three tiers rising from the arena wall to the attic
    const H3 = levels[2].y0 + levels[2].h, seats = [];
    [[0.5, 0.64, 0.12, 0.42], [0.64, 0.8, 0.42, 0.78], [0.8, 0.95, 0.78, 1.0]].forEach(([r0, r1, h0, h1], i) => {
      const c = new THREE.CylinderGeometry(r1, r0, (h1 - h0) * H3, 64, 1, true, Math.PI / 2, Math.PI).scale(A, 1, B);
      const m = part(sg, c, { pal: 'base', tone: 'mid', name: `Assentos, nível ${i + 1} (quanto mais alto, mais baixa a posição social)`, pos: [X, (h0 + h1) / 2 * H3, 0] }); m.material = shadeMat('base').clone(); m.material.side = THREE.DoubleSide; seats.push(m);
    });
    part(sg, new THREE.CylinderGeometry(0.5, 0.5, 0.12 * H3, 64, 1, true).scale(A, 1, B), { pal: 'paper', tone: 'mid', name: "Muro do pódio em volta da arena", pos: [X, 0.06 * H3, 0] }).material.side = THREE.DoubleSide;
    const vg = asm('vaults', root, { title: "Abóbadas de concreto e paredes radiais", sub: "sob os assentos: a inovação romana que sustenta a multidão" });
    const vaults = [];
    for (let j = 0; j < 24; j++) {
      const t = Math.PI * (j + 0.5) / 24, ci = Math.cos(t), si = Math.sin(t), r0 = 0.52;
      const m = part(vg, box(A * (1 - r0) * 0.95, H3 * 0.5, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "Parede radial sustentando abóbadas de berço de concreto (os assentos acima)" });
      m.position.set(X + (A * (1 + r0) / 2) * ci, H3 * 0.25, (B * (1 + r0) / 2) * si); m.rotation.y = -Math.atan2(B * si, A * ci); m.userData.home = null; vaults.push(m);
    }
    for (const f of [0.62, 0.8]) { const m = part(vg, new THREE.CylinderGeometry(1, 1, 0.1, 64, 1, true, -Math.PI / 2, Math.PI).scale(A * f, 1, B * f), { pal: 'red', tone: 'hi', name: "Corredor circular, com abóbada de berço, em volta do edifício", pos: [X, H3 * 0.42, 0] }); m.material = shadeMat('red').clone(); m.material.side = THREE.DoubleSide; m.userData.home = null; vaults.push(m); }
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
    ground(root, { at: [X, 0, 1], w: 16, d: 14, name: "O chão do deserto em Deir el-Bahari" });
    const cl = asm('cliff', root, { title: "O penhasco", sub: "o templo é construído na rocha atrás dele" });
    { const c = part(cl, new THREE.CylinderGeometry(9, 9.5, 4.2, 40, 1, true, Math.PI * 0.72, Math.PI * 0.56), { pal: 'base', tone: 'lo', name: "Penhasco de calcário, curvando-se em torno da baía", pos: [X, 2.1, 3.8] }); c.material = shadeMat('base').clone(); c.material.side = THREE.DoubleSide; }
    part(cl, box(1.2, 1.4, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "O santuário de Amon, escavado no penhasco", pos: [X, 2.7, -4.6] });
    const tg = asm('terraces', root, { title: `${M.HAT.terraces} terraços`, sub: "cada um com uma colunata de pilares quadrados na frente" });
    const T = [{ y: 0.15, z: [1.5, 6], w: 13 }, { y: 1.1, z: [-1.5, 1.5], w: 11 }, { y: 2.0, z: [-4.2, -1.5], w: 9 }];
    const tiers = T.map((t, i) => {
      const g = new THREE.Group(); tg.add(g);
      part(g, box(t.w, t.y, t.z[0] - t.z[1] < 0 ? t.z[1] - t.z[0] : t.z[0] - t.z[1], 0.02), { pal: 'paper', tone: 'mid', name: `Terraço ${i + 1}`, pos: [X, t.y / 2, (t.z[0] + t.z[1]) / 2] });
      if (i > 0) for (let j = 0; j < 22; j++) { const x = X - t.w / 2 + 0.3 + j * (t.w - 0.6) / 21; if (Math.abs(x - X) < 0.6) continue; for (const dz of [0.25, 0.6]) part(g, box(0.18, t.y - T[i - 1].y, 0.18, 0.01), { pal: 'paper', tone: 'mid', name: dz < 0.5 ? "Pilar quadrado da colunata (fileira da frente)" : "Pilar quadrado da colunata (fileira de trás)", pos: [x, T[i - 1].y + (t.y - T[i - 1].y) / 2, t.z[1] + 0.85 - dz] }); }
      // the colonnade on the top terrace's front: pillars with standing statues of Hatshepsut as Osiris against them
      if (i === 2) for (let j = 0; j < 12; j++) { const x = X - 4 + j * 8 / 11; if (Math.abs(x - X) < 0.5) continue; part(g, box(0.2, 1.1, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "Pilar da colunata superior", pos: [x, t.y + 0.55, t.z[1] - 0.4] }); part(g, cyl(0.09, 0.9, 10, 0.07), { pal: 'paper', tone: 'mid', name: "Hatshepsut como Osíris, junto a um pilar", pos: [x, t.y + 0.45, t.z[1] - 0.25] }); part(g, new THREE.SphereGeometry(0.08, 10, 8), { pal: 'paper', tone: 'mid', name: "Hatshepsut como Osíris, junto a um pilar", pos: [x, t.y + 0.98, t.z[1] - 0.25] }); }
      g.userData.home = null; return g;
    });
    const rg = asm('ramps', root, { title: "As rampas", sub: "um só eixo, subindo do vale em direção ao santuário no penhasco" });
    const R = [[V(X, 0.15, 5.4), V(X, 1.1, 1.75)], [V(X, 1.1, 0.6), V(X, 2.0, -1.25)]];
    const ramps = R.map(([a, b]) => between(rg, a, b, { w: 1.0, h: 0.1, pal: 'red', tone: 'hi', name: "Rampa" }));
    const path = [V(X, 0.2, 7.5), R[0][0], R[0][1], R[1][0], R[1][1], V(X, 2.05, -4.0)].map(p => p.clone().add(V(0, 0.08, 0)));
    const walker = pawn(rg, { pal: 'red', name: "Uma procissão subindo", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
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
    part(root, box(7, 0.16, 4.5, 0.02), { pal: 'base', tone: 'lo', name: "Piso da câmara funerária", pos: [X, 0.08, 0] });
    const layers = [];
    // a mummiform coffin: a body of revolution lying along x (feet at +x), flattened, with a face and nemes at the head end
    const mummy = (L, Wd, pal, nm) => {
      const g = new THREE.Group();
      const prof = [[0.001, 0], [0.16, 0.02], [0.2, 0.1], [0.18, 0.3], [0.24, 0.55], [0.3, 0.7], [0.32, 0.8], [0.26, 0.86], [0.3, 0.92], [0.2, 0.99], [0.001, 1.0]];
      part(g, lathe(prof.map(([r, y]) => [r * Wd * 1.6, y * L]), 0.62, 28).rotateZ(Math.PI / 2), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [L / 2, 0, 0] });
      part(g, new THREE.ConeGeometry(0.34 * Wd * 1.6, 0.22 * L, 4).rotateY(Math.PI / 4).rotateZ(Math.PI / 2).scale(1, 1, 0.9), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: toucado nemes`, pos: [-L * 0.38, 0, 0] });
      part(g, box(0.06 * L, 0.035 * L, 0.04 * L, 0.01), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: barba postiça`, pos: [-L * 0.3, 0.17 * Wd * 1.6, 0] });
      return g;
    };
    const add = (g, obj, H, op) => { obj.position.set(X, 0.16 + H / 2, 0); g.add(obj); obj.traverse(o => { if (o.isMesh) { own(o); o.userData.home = null; } }); obj.userData.home = null; layers.push({ m: obj, H, op }); return obj; };
    const shrine = (L, W, H, nm) => { const s = new THREE.Group(); part(s, box(L, H * 0.85, W, 0.06), { pal: 'board', tone: 'mid', name: nm, pos: [0, -H * 0.075, 0] }); part(s, box(L + 0.12, H * 0.15, W + 0.12, 0.04), { pal: 'board', tone: 'mid', name: `${nm}: cornija em gola egípcia e telhado`, pos: [0, H * 0.425, 0] }); return s; };
    const sg = asm('shrines', root, { title: "Quatro santuários dourados", sub: "caixas de madeira encaixadas enchendo a câmara funerária" });
    for (let i = 0; i < M.NEST[0].n; i++) add(sg, shrine(5.6 - 0.35 * i, 3.4 - 0.3 * i, 2.6 - 0.25 * i, `Santuário dourado ${i + 1} de ${M.NEST[0].n}`), 2.6 - 0.25 * i, 0.4);
    const cg = asm('sarcophagus', root, { title: "O sarcófago de pedra", sub: "quartzito, dentro dos santuários" });
    add(cg, (() => { const s = new THREE.Group(); part(s, box(3.9, 1.3, 1.95, 0.05), { pal: 'paper', tone: 'mid', name: "Sarcófago de quartzito (asas de deusas nos cantos)", pos: [0, -0.1, 0] }); part(s, box(4.0, 0.2, 2.05, 0.04), { pal: 'paper', tone: 'mid', name: "Tampa de granito", pos: [0, 0.65, 0] }); return s; })(), 1.5, 0.45);
    const og = asm('coffins', root, { title: "Os caixões externo e intermediário", sub: "madeira dourada, na forma do rei" });
    add(og, mummy(3.4, 0.62, 'base', "Caixão externo (madeira dourada)"), 1.05, 0.5); add(og, mummy(3.0, 0.52, 'base', "Caixão intermediário (madeira dourada, incrustada de vidro e pedra)"), 0.9, 0.5);
    const gg = asm('gold', root, { title: "O caixão mais interno", sub: `ouro maciço, ${M.TUT.kg} kg: o rei como Osíris, cajado e mangual nos braços cruzados` });
    const gold = mummy(2.6, 0.44, 'red', "Caixão mais interno (ouro maciço)"); gold.position.set(X, 0.16 + 0.42, 0); gg.add(gold);
    for (const sx of [-1, 1]) {
      part(gg, cyl(0.035, 0.75, 8).rotateZ(Math.PI / 2 + sx * 0.5), { pal: 'red', tone: 'hi', name: "Braço cruzado", pos: [X - 0.55, 0.8, sx * 0.12] });
      part(gg, cyl(0.025, 0.6, 8).rotateX(Math.PI / 2 - 0.3 * sx), { pal: 'red', tone: 'hi', name: sx < 0 ? "Cajado (realeza)" : "Mangual (fertilidade, autoridade)", pos: [X - 0.75, 0.86, sx * 0.05] });
    }
    part(gg, new THREE.TorusGeometry(0.42, 0.04, 6, 24, Math.PI).rotateX(Math.PI / 2).scale(1.4, 1, 0.65), { pal: 'red', tone: 'hi', name: "Asas de Nekhbet e Wadjet envolvendo o corpo", pos: [X + 0.1, 0.72, 0] });
    labels.push(mark("ouro maciço", () => V(X, 1.6, 0.6)), { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => `${layers.filter(l => l.f > 0.6).length} de ${layers.length} camadas retiradas` });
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
    part(root, box(14, top, 12, 0.03), { pal: 'base', tone: 'lo', name: "O terraço de Persépolis", pos: [X, top / 2, 0] });
    const hg = asm('hall', root, { title: `O salão: ${M.APA.hall} colunas`, sub: `seis por seis, com pórticos de doze em três lados: ${M.APA.total} no total, com cerca de ${M.APA.m} m de altura` });
    const at = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) at.push([X + (i - 2.5) * sp, zc + (j - 2.5) * sp]);
    for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) at.push([X + (i - 2.5) * sp, zc + 3.9 + r * 0.8], [X - 3.9 - r * 0.8, zc + (i - 2.5) * sp], [X + 3.9 + r * 0.8, zc + (i - 2.5) * sp]);
    const inst = (geo, nm, list, pal = 'paper') => { const im = new THREE.InstancedMesh(geo, shadeMat(pal), list.length); im.userData = { tone: 0.6, baseTone: 0.6, part: nm, home: null, ex: V() }; const m4 = new THREE.Matrix4(); list.forEach((p, i) => { m4.makeTranslation(...p); im.setMatrixAt(i, m4); }); hg.add(im); return im; };
    inst(cyl(0.24, 0.22, 16, 0.12), "Base de coluna em forma de sino (um lótus invertido)", at.map(([x, z]) => [x, top + 0.11, z]));
    inst(cyl(0.12, Hc, 16, 0.1), "Coluna de pedra canelada, muito esbelta", at.map(([x, z]) => [x, top + 0.22 + Hc / 2, z]));
    inst(box(0.22, 0.45, 0.22, 0.02), "Capitel: volutas e uma coroa de palmas", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.22, z]));
    inst(box(0.7, 0.26, 0.22, 0.03), "Capitel com as metades dianteiras de dois touros, costas com costas (sustentavam as vigas do teto)", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.58, z]));
    inst(new THREE.SphereGeometry(0.11, 10, 8), "A cabeça de um touro do capitel", at.flatMap(([x, z]) => [[x - 0.36, top + 0.22 + Hc + 0.66, z], [x + 0.36, top + 0.22 + Hc + 0.66, z]]));
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) part(hg, box(2.2, Hc + 0.8, 2.2, 0.02), { pal: 'paper', tone: 'lo', name: "Torre de canto", pos: [X + sx * 4.3, top + (Hc + 0.8) / 2, zc + sz * 4.3] });
    const stg = asm('stairs', root, { title: "A escadaria", sub: "sua face esculpida com os povos do império trazendo presentes" });
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) part(stg, box(0.45, top * (i + 1) / 6, 1.0, 0.01), { pal: 'paper', tone: 'mid', name: "A escadaria dupla: dois lances que sobem do centro para as extremidades", pos: [X + sx * (0.4 + 0.45 * i), top * (i + 1) / 12, 6.5] });
    part(stg, box(0.8, top, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "Painel central (aqui estava esculpida a audiência do rei)", pos: [X, top / 2, 6.5] });
    const face = new THREE.Group(); face.position.set(X, 0, 6.0); root.add(face); const pan = { group: face, w: 1, h: 1 };
    sil(stg, pan, [0.02, 0.27, 0.52, 0.77].map(y => seg([-7, y], [-3.2, y], 0.02)).concat([0.02, 0.27, 0.52, 0.77].map(y => seg([3.2, y], [7, y], 0.02))), { pal: 'dark', name: "Linhas dos registros do relevo", d: 0.02 });
    sil(stg, pan, Array.from({ length: 12 }, (_, i) => person(-6.8 + 0.3 * i, 0.04, 0.68, { dir: 1, arms: [[0.3, 0.2], [0.1, 0]], dress: 'robe', crown: 'cap' })).flat(), { pal: 'paper', name: "Guardas persas e medos, com lanças e escudos", d: 0.03 });
    const dg = asm('delegations', root, { title: `${M.APA.delegations} delegações`, sub: "cada uma com seus trajes e seus presentes, conduzida em direção ao rei" });
    // three registers of bearers walking left toward the centre, a gift (a vessel, an animal) between each group
    const rows = [0.04, 0.29, 0.54].map(y => sil(dg, pan, Array.from({ length: 13 }, (_, i) => i % 3 === 2 ? [circ(3.4 + 0.3 * i, y + 0.15, 0.1, 0.12), seg([3.4 + 0.3 * i - 0.12, y + 0.04], [3.4 + 0.3 * i + 0.12, y + 0.04], 0.06)] : person(3.4 + 0.3 * i, y, 0.62, { dir: -1, arms: [[1.1, 0.5], [1.0, 0.6]], dress: i % 2 ? 'kilt' : 'robe' })).flat(), { pal: 'red', tone: 'hi', name: "Uma delegação trazendo tributo (um vaso, um animal, tecido)", d: 0.05 }));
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
    part(root, new THREE.ExtrudeGeometry(rock, { depth: y, bevelEnabled: false }).rotateX(-Math.PI / 2), { pal: 'base', tone: 'lo', name: "A rocha da Acrópole", pos: [X, 0, 0] });
    const pg = asm('parthenon', root, { title: "O Partenon", sub: `dórico, ${M.PARTH.ends} × ${M.PARTH.sides} colunas; ${M.PARTH.l} × ${M.PARTH.w} m` });
    const L = M.PARTH.l * k, Wp = M.PARTH.w * k, px = X + 3, pz = 2.2, ch = 1.04;
    for (let i = 0; i < 3; i++) part(pg, box(L + 0.5 - 0.16 * i, 0.08, Wp + 0.5 - 0.16 * i, 0.01), { pal: 'red', tone: 'hi', name: "Estilóbato e degraus (curvando-se levemente para cima no meio)", pos: [px, y + 0.04 + 0.08 * i, pz] });
    const cy = y + 0.24;
    for (let i = 0; i < M.PARTH.sides; i++) for (const zz of [-1, 1]) column(pg, { at: [px - L / 2 + L * i / (M.PARTH.sides - 1), cy, pz + zz * Wp / 2], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "Coluna dórica" });
    for (let i = 1; i < M.PARTH.ends - 1; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * L / 2, cy, pz - Wp / 2 + Wp * i / (M.PARTH.ends - 1)], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "Coluna dórica" });
    for (let i = 0; i < 6; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * (L / 2 - 0.55), cy, pz - 1.0 + 2.0 * i / 5], h: ch * 0.95, r: 0.08, pal: 'red', tone: 'hi', name: "Coluna do pórtico interno (prostilo)" });
    part(pg, box(L - 1.5, ch, Wp - 0.95, 0.02), { pal: 'red', tone: 'mid', name: "A cela (nela ficava a Atena Partenos, de ouro e marfim) e o tesouro atrás", pos: [px, cy + ch / 2, pz] });
    part(pg, box(L + 0.2, 0.22, Wp + 0.2, 0.01), { pal: 'red', tone: 'hi', name: "Entablamento: arquitrave e friso de tríglifos e métopas", pos: [px, cy + ch + 0.11, pz] });
    gable(pg, { at: [px, cy + ch + 0.22, pz], w: Wp + 0.25, d: L + 0.25, h: 0.45, pal: 'red', name: "Frontões e telhado" }).rotation.y = Math.PI / 2;
    const og = asm('others', root, { title: "Os outros edifícios", sub: "o Propileus, o Erecteion, o Templo de Atena Nice" });
    const q = (x, z, w, d, h, nm, y0 = y) => part(og, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', name: nm, pos: [X + x, y0 + h / 2, z] });
    // the Propylaia: a gate hall with six Doric columns front and back, a pediment, and two wings to the north and south
    q(-10, 0.6, 2.0, 2.4, 0.9, "Propileus: o pórtico central de entrada");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 11.1, y, 0.6 - 1.0 + 0.4 * i], h: 0.9, r: 0.07, name: "Coluna dórica dos Propileus" });
    gable(og, { at: [X - 10, y + 0.9, 0.6], w: 2.5, d: 2.2, h: 0.35, name: "Frontão dos Propileus" }).rotation.y = Math.PI / 2;
    q(-11, -1.9, 1.6, 1.4, 0.7, "Propileus: ala norte (a Pinacoteca, uma galeria de pinturas)"); q(-11, 2.9, 1.2, 1.0, 0.7, "Propileus: ala sul");
    part(og, box(1.6, 0.6, 1.4, 0.02), { pal: 'paper', tone: 'lo', name: "O bastião de Nike", pos: [X - 12.2, y + 0.3 - 0.6, 4.2] });
    q(-12.2, 4.2, 0.5, 0.8, 0.45, "Templo de Atena Nike (quatro colunas jônicas na frente e atrás)", y);
    part(og, cyl(0.06, 1.6, 8), { pal: 'dark', tone: 'mid', name: "Atena Promachos (bronze, de Fídias), vista do mar", pos: [X - 7.2, y + 0.8, -0.6] });
    // the Erechtheion: the main block with an Ionic east porch, a north porch, and the Porch of the Maidens on the south
    q(-1.5, -3.6, 2.3, 1.2, 0.85, "Erecteion: o templo principal (santuários de Atena e Posêidon)");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 0.2, y, -4.1 + 0.2 * i], h: 0.85, r: 0.05, order: 'ionic', name: "Coluna jônica do pórtico leste" });
    q(-2.2, -4.6, 1.0, 0.8, 0.95, "Erecteion: o pórtico norte");
    part(og, box(0.9, 0.35, 0.6, 0.02), { pal: 'paper', tone: 'mid', name: "Pódio do Pórtico das Cariátides", pos: [X - 2.3, y + 0.17, -2.75] });
    for (let i = 0; i < 6; i++) { const m = mannequin(og, { at: [X - 2.6 + 0.3 * (i % 4), y + 0.35, -2.6 - 0.25 * Math.floor(i / 4) - (i > 3 ? 0 : 0)], s: 0.5, name: "Cariátide (uma coluna esculpida como mulher)" }); pose(m, { hip: 0.08 }); }
    part(og, box(0.95, 0.08, 0.65, 0.01), { pal: 'paper', tone: 'mid', name: "Telhado do Pórtico das Cariátides", pos: [X - 2.3, y + 0.89, -2.75] });
    part(og, box(0.6, 0.15, 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "O grande altar de Atena", pos: [X + 9.2, y + 0.07, 0.4] });
    const wg = asm('route', root, { title: "A procissão panatenaica", sub: "subindo pelo Propileus, ao longo do Partenon, até o altar em sua extremidade leste" });
    const W = [V(X - 15, 0.3, 1.4), V(X - 12.2, y + 0.05, 0.6), V(X - 6, y + 0.05, 0.0), V(X + 2, y + 0.05, -0.4), V(X + 9.2, y + 0.05, 0.0)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.06, pal: 'blue', name: "Percurso da procissão" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "A procissão", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("Partenon", () => V(px, 3.2, pz)), mark("Propileus", () => V(X - 10, 2.7, 0.6), 'axis'), mark("Erecteion", () => V(X - 1.5, 2.6, -3.6), 'axis'), mark("Atena Nike", () => V(X - 12.6, 2.0, 4.6), 'axis'), mark('procession', () => walker.position.clone().add(V(0, 0.8, 0))));
    ups.push(s => { walker.position.copy(along(W, M.procession(M.U(s, 'acropolis')))); });
  }

  // ---------- 2.3 the House of the Vettii: entry, atrium, peristyle on one axis; the view straight through ----------
  {
    const X = ST.vettii, h = 0.6;
    ground(root, { at: [X, 0, 0], w: 11, d: 14, name: "Nível da rua" });
    const hg = asm('house', root, { title: "A casa", sub: `reconstruída depois do terremoto de ${M.VETTII.rebuilt[0]} d.C.; soterrada em ${M.VETTII.rebuilt[1]}` });
    walls(hg, [[-0.6, 6], [-0.6, 4], [-3, 4], [-3, 0], [-4.2, 0], [-4.2, -6.5], [4.2, -6.5], [4.2, 0], [3, 0], [3, 4], [0.6, 4], [0.6, 6]], { at: [X, 0, 0], h, name: "Parede" });
    walls(hg, [[-3, 2], [-1.6, 2]], { at: [X, 0, 0], h, name: "Parede de um cômodo junto ao átrio" }); walls(hg, [[3, 2], [1.6, 2]], { at: [X, 0, 0], h, name: "Parede de um cômodo junto ao átrio" });
    walls(hg, [[-3, 0], [-1.2, 0]], { at: [X, 0, 0], h, name: "Parede" }); walls(hg, [[3, 0], [1.2, 0]], { at: [X, 0, 0], h, name: "Parede" });
    const pg = asm('peristyle', root, { title: "O peristilo", sub: "um jardim cercado de colunas, com as paredes pintadas no Quarto Estilo" });
    for (let i = 0; i < 6; i++) for (const zz of [-1.0, -5.5]) column(pg, { at: [X - 3 + 1.2 * i, 0, zz], h: 1.0, r: 0.07, order: 'doric', name: "Coluna do peristilo" });
    for (let j = 1; j < 4; j++) for (const xx of [-3, 3]) column(pg, { at: [X + xx, 0, -1.0 - 1.125 * j], h: 1.0, r: 0.07, order: 'doric', name: "Coluna do peristilo" });
    part(pg, box(5.4, 0.08, 4.0, 0.02), { pal: 'base', tone: 'lo', name: "Jardim", pos: [X, 0.04, -3.25] });
    const ig = asm('impluvium', root, { title: "O impluvium", sub: "uma bacia que recolhe a chuva pela abertura do telhado (o compluvium)" });
    part(ig, box(1.4, 0.1, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "Impluvium (bacia de chuva)", pos: [X, 0.05, 2.0] });
    const roof = own(part(ig, box(1.4, 0.05, 1.0, 0.01), { pal: 'blue', tone: 'lo', name: "Compluvium (a abertura no telhado acima)", pos: [X, h + 0.5, 2.0] })); alpha(roof, 0.25);
    const ag = asm('axis', root, { title: "O eixo", sub: "da porta, pelo átrio, até o jardim: uma vista feita para ser vista" });
    const sight = rod(ag, { r: 0.05, pal: 'red', name: "A linha de visão a partir da entrada" }); sight.userData.home = null;
    const walker = pawn(ag, { pal: 'red', name: "Um visitante", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("fauces (entrada)", () => V(X + 1.4, 0.4, 5.4), 'axis'), mark('atrium', () => V(X - 2.3, 0.9, 3.0), 'axis'), mark('peristyle', () => V(X + 3.6, 1.5, -3.2), 'axis'), mark("eixo de visão", () => V(X + 0.4, 1.0, 0.5)));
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
      P(cyl(0.34, 0.6, 20, old ? 0.24 : 0.3).scale(1, 1, 0.9), old ? "pescoço longo e musculoso" : "pescoço cheio", [0, 0.3, 0]);
      if (old) for (const sx of [-1, 1]) bone(g, V(sx * 0.14, 0.05, 0.12), V(sx * 0.06, 0.62, 0.2), 0.04, 0.03, { pal, name: `${nm}: tendão do pescoço` });
      P(new THREE.SphereGeometry(0.6, 32, 24).scale(old ? 0.78 : 0.86, old ? 1.1 : 1.02, 0.95), old ? "crânio longo e ossudo, o cabelo cortado rente" : 'head', [0, 1.05, 0]);
      P(new THREE.SphereGeometry(0.62, 28, 14, 0, TAU, 0, Math.PI * (old ? 0.38 : 0.48)).scale(old ? 0.79 : 0.9, old ? 1.08 : 1.05, 0.98), old ? "cabelo curto" : "cabelo em cachos cheios", [0, old ? 1.1 : 1.08, -0.04]);
      P(new THREE.SphereGeometry(0.38, 20, 12).scale(1, old ? 0.95 : 0.8, 0.6), old ? "mandíbula, com a pele esticada sobre ela" : "bochechas e queixo cheios", [0, old ? 0.72 : 0.78, 0.2]);
      P(box(old ? 0.48 : 0.5, 0.09, 0.12, 0.04), old ? "sobrancelha pesada" : "fronte lisa", [0, 1.2, 0.47]);
      for (const sx of [-1, 1]) {
        P(new THREE.SphereGeometry(0.07, 12, 8).scale(1.3, old ? 0.6 : 0.8, 0.6), old ? "olho fundo sob uma pálpebra pesada" : 'eye', [sx * 0.18, 1.1, old ? 0.43 : 0.48]);
        P(box(0.08, 0.2, 0.12, 0.03), 'ear', [sx * (old ? 0.47 : 0.52), 1.05, 0]);
        if (old) P(new THREE.SphereGeometry(0.1, 12, 8).scale(1, 0.7, 0.7), "osso da maçã do rosto, saliente sobre a face encovada", [sx * 0.3, 0.98, 0.38]);
      }
      // the nose: a wedge, hooked on the old man, straight down from the brow on the ideal head
      const nose = new THREE.Shape(old ? [[0, 0.22], [0.07, 0.1], [0.06, -0.12], [0, -0.14], [-0.02, 0.18]].map(([z, y]) => new THREE.Vector2(z, y)) : [[0, 0.22], [0.12, -0.12], [0, -0.13]].map(([z, y]) => new THREE.Vector2(z, y)));
      P(new THREE.ExtrudeGeometry(nose, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.05, 0, 0), old ? "nariz longo e adunco" : "nariz reto", [0, 0.98, 0.5]);
      P(box(old ? 0.18 : 0.2, old ? 0.025 : 0.05, 0.06, 0.012), old ? "boca fina e apertada" : "lábios cheios", [0, 0.8, old ? 0.47 : 0.5]);
    };
    const vg = asm('veristic', t1, { title: work(42).title, sub: `${work(42).medium} · cerca de ${M.PATR.cm} cm: verismo, a velhice como virtude` });
    bust(vg, true, 'paper', "A cabeça do patrício");
    const wg = asm('wrinkles', t1, { title: "As rugas", sub: "linhas profundas mantidas, não suavizadas: experiência, seriedade (gravitas)" });
    for (const [y, r] of [[1.36, 0.42], [1.3, 0.44], [1.42, 0.38]]) part(wg, new THREE.TorusGeometry(r, 0.016, 6, 24, 1.0).rotateZ(Math.PI / 2 - 0.5), { pal: 'red', tone: 'hi', name: "Vinco na testa", pos: [0, y - r * 0.85, 0.32] });
    for (const sx of [-1, 1]) {
      bone(wg, V(sx * 0.1, 0.98, 0.5), V(sx * 0.2, 0.74, 0.42), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "Prega funda do nariz à boca" });
      bone(wg, V(sx * 0.32, 0.9, 0.36), V(sx * 0.3, 0.66, 0.3), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "Face encovada" });
      bone(wg, V(sx * 0.27, 1.14, 0.38), V(sx * 0.36, 1.08, 0.33), 0.014, 0.014, { pal: 'red', tone: 'hi', name: "Pés de galinha junto ao olho" });
    }
    const ig = asm('ideal', t2, { title: "Uma cabeça idealizada", sub: "Grega, clássica: lisa, sem idade, igual para todos" });
    bust(ig, false, 'blue', "Cabeça idealizada (como a do Doríforo)");
    labels.push(mark('verism', () => V(X - 1.5, 2.6, 0)), mark('ideal', () => V(X + 1.5, 2.6, 0), 'axis'));
    ups.push(s => { const a = M.turn(s, 'patrician'); t1.rotation.y = 0.7 * Math.sin(a); t2.rotation.y = 0.7 * Math.sin(a); });
  }

  // ---------- 2.3 the Forum of Trajan: the column's frieze winding up it, and the basilica's plan beside ----------
  // the column (Lancaster): a cubic pedestal with a door (the tomb chamber of Trajan's ashes), a laurel-wreath torus base,
  // a shaft of 100 Roman feet about 3.7 m across, a Doric capital and the statue of Trajan on top; it stood in a small
  // court between two libraries (Greek and Latin), behind the Basilica Ulpia with its double aisles and two apses
  {
    const X = ST.trajan, Hs = M.TRAJ.m * 0.2, R = 3.7 / 2 * 0.2 * 1.15, Hp = 5.3 * 0.2;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "O fórum" });
    const cg = asm('column', root, { title: "A Coluna de Trajano", sub: `${M.TRAJ.feet} pés romanos (cerca de ${M.TRAJ.m} m), sobre um pedestal que guardava suas cinzas` });
    part(cg, box(1.25, Hp, 1.25, 0.02), { pal: 'paper', tone: 'mid', name: "Pedestal (as cinzas de Trajano foram colocadas nele), esculpido com armas capturadas", pos: [X, Hp / 2, 0] });
    part(cg, box(0.3, 0.5, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Porta da câmara funerária, sob a dedicatória", pos: [X, 0.25, 0.63] });
    part(cg, box(0.7, 0.25, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "A dedicatória, em capitais romanas", pos: [X, Hp * 0.75, 0.63] });
    part(cg, new THREE.TorusGeometry(R * 1.05, 0.08, 10, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Toro de louros na base do fuste", pos: [X, Hp + 0.08, 0] });
    part(cg, cyl(R, Hs, 32, R * 0.9), { pal: 'paper', tone: 'mid', name: "Fuste (tambores de mármore de Carrara, com uma escada em espiral dentro)", pos: [X, Hp + 0.16 + Hs / 2, 0] });
    part(cg, cyl(R * 1.1, 0.16, 32, R * 1.3), { pal: 'paper', tone: 'mid', name: "Capitel dórico (equino)", pos: [X, Hp + 0.16 + Hs + 0.08, 0] });
    part(cg, box(R * 2.8, 0.12, R * 2.8, 0.01), { pal: 'paper', tone: 'mid', name: "Ábaco do capitel", pos: [X, Hp + 0.16 + Hs + 0.22, 0] });
    part(cg, cyl(0.16, 0.25, 16), { pal: 'paper', tone: 'mid', name: "Base da estátua", pos: [X, Hp + Hs + 0.5, 0] });
    const st = mannequin(cg, { at: [X, Hp + Hs + 0.62, 0], s: 0.7, name: "Estátua de Trajano (hoje São Pedro)" }); pose(st, { armL: 2.4, hip: 0.08 });
    const fg = asm('helix', root, { title: "O friso", sub: `com cerca de ${M.TRAJ.frieze} m de comprimento, dando ${M.TRAJ.turns} voltas: as Guerras Dácias, ${M.TRAJ.wars.join(' and ')} d.C.` });
    const helix = new THREE.Curve(); helix.getPoint = (t, out = V()) => { const r = R * (1 - 0.1 * t) + 0.03; return out.set(X + r * Math.cos(TAU * M.TRAJ.turns * t), Hp + 0.25 + (Hs - 0.2) * t, r * Math.sin(TAU * M.TRAJ.turns * t)); };
    const tube = new THREE.TubeGeometry(helix, M.TRAJ.turns * 24, 0.04, 6, false), full = tube.index.count, per = 6 * 6;
    const hm = part(fg, tube, { pal: 'red', tone: 'hi', name: "O friso em espiral, uma narrativa contínua (a faixa entre as voltas se alarga em direção ao topo)" }); hm.userData.home = null;
    const bg = asm('basilica', root, { title: "A Basílica Úlpia", sub: "um salão com uma abside em cada extremidade, entre o fórum e a coluna" });
    part(bg, box(6, 0.12, 1.9, 0.02), { pal: 'blue', tone: 'mid', name: "Basílica Úlpia: a nave, com piso de mármore colorido", pos: [X, 0.06, 2.9] });
    for (const sx of [-1, 1]) part(bg, cyl(0.95, 0.12, 24, 0.95).scale(0.75, 1, 1), { pal: 'blue', tone: 'mid', name: "Abside (um tribunal)", pos: [X + sx * 3.3, 0.06, 2.9] });
    const colAt = []; for (let i = 0; i < 16; i++) for (const z of [2.25, 2.5, 3.3, 3.55]) colAt.push([X - 2.8 + 5.6 * i / 15, 0.12 + 0.225, z]);
    const ci = new THREE.InstancedMesh(cyl(0.04, 0.45, 8), shadeMat('blue'), colAt.length); ci.userData = { tone: 0.6, baseTone: 0.6, part: "Colunas das naves laterais duplas", home: null, ex: V() }; bg.add(ci);
    const m4 = new THREE.Matrix4(); colAt.forEach((p, i) => { m4.makeTranslation(...p); ci.setMatrixAt(i, m4); });
    const lg = asm('libraries', root, { title: "As duas bibliotecas", sub: "Grega e latina, uma de cada lado da coluna: os leitores, em seus terraços, viam o friso de perto" });
    for (const sx of [-1, 1]) part(lg, box(1.4, 1.0, 1.6, 0.02), { pal: 'paper', tone: 'lo', name: sx < 0 ? "A biblioteca grega" : "A biblioteca latina", pos: [X + sx * 2.1, 0.5, -0.8] });
    let turns = 0;
    labels.push(mark('frieze', () => V(X + 1.0, Hp + Hs * 0.6, 0.4)), mark("Basílica Úlpia", () => V(X + 4.4, 0.4, 2.9), 'axis'), mark('libraries', () => V(X - 2.1, 1.3, -0.8), 'axis'), { ...mark('', () => V(X - 2.2, Hp + Hs * 0.85, 0), 'board'), text: () => `${turns} de ${M.TRAJ.turns} voltas` });
    ups.push(s => { const f = M.frieze(M.U(s, 'trajan')); tube.setDrawRange(0, Math.round(f * full / per) * per); hm.visible = f > 0.002; turns = Math.floor(f * M.TRAJ.turns + 1e-6); });
  }

  // ---------- 2.3 the Code of Hammurabi: the god handing the king authority above, the laws filling the stone below ----------
  // the Louvre stele: a finger of basalt 2.25 m high, about 0.65 m wide at the foot and narrower at the rounded top; the
  // relief at the top shows Shamash enthroned on the right, flames at his shoulders, feet on the mountains, holding out the
  // rod and ring; Hammurabi stands on the left in his brimmed cap, hand raised to his mouth; the laws fill the rest in bands
  {
    const X = ST.hammurabi, g0 = turntable(root, X, { r: 1.5 }), H = M.CODE.m * 1.5, W0 = 0.98, W1 = 0.82, Dp = 0.6;
    const sg = asm('stele', g0, { title: "A estela", sub: `basalto, ${M.CODE.m} m de altura; encontrada em Susa, ${M.CODE.found}` });
    const sh = new THREE.Shape(); sh.moveTo(-W0 / 2, 0); sh.lineTo(W0 / 2, 0); sh.lineTo(W1 / 2, H - W1 / 2); sh.absarc(0, H - W1 / 2, W1 / 2, 0, Math.PI, false); sh.lineTo(-W0 / 2, 0);
    part(sg, new THREE.ExtrudeGeometry(sh, { depth: Dp, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -Dp / 2), { pal: 'dark', tone: 'mid', name: "Estela de basalto" });
    // a frame on the front face for the relief and the text
    const face = new THREE.Group(); face.position.z = Dp / 2 - 0.03; g0.add(face); const pan = { group: face, w: 1, h: 1 };
    const rg = asm('relief', g0, { title: "Shamash e Hamurabi", sub: "o deus do sol, sentado, entrega ao rei uma vara e um anel: a lei pertence aos deuses" });
    const y0 = H - 1.02, sham = person(0.17, y0 + 0.12, 0.88, { dir: -1, sit: true, dress: 'robe', arms: [[1.45, 0.25], [0.7, 1.1]], crown: 'cap' });
    sil(rg, pan, [...sham, ...[0, 1, 2].map(i => S2([[0.25 + 0.02 * i, y0 + 0.6 + 0.06 * i], [0.38, y0 + 0.66 + 0.05 * i], [0.27, y0 + 0.64 + 0.06 * i]])),
      S2([[0.12, y0 + 0.12], [0.36, y0 + 0.12], [0.36, y0 + 0.38], [0.12, y0 + 0.38]]), ...[0, 1, 2].map(i => circ(-0.02 + 0.07 * i, y0 + 0.09, 0.05, 0.035))], { pal: 'red', tone: 'hi', name: "Shamash, sentado em um trono em forma de santuário, com chamas saindo dos ombros, coroa de chifres mostrada de frente e os pés sobre as montanhas", d: 0.06 });
    sil(rg, pan, [circ(-0.04, y0 + 0.5, 0.045), seg([-0.04, y0 + 0.44], [-0.04, y0 + 0.36], 0.018)], { pal: 'red', tone: 'hi', name: "Vara e anel (símbolos de autoridade)", d: 0.08 });
    sil(rg, pan, person(-0.24, y0 + 0.05, 0.86, { dir: 1, stride: 0.1, dress: 'robe', arms: [[1.0, 1.9], [0.5, 1.2]], crown: 'cap' }), { pal: 'paper', name: "Hamurabi, de pé, com a mão erguida diante da boca em sinal de reverência", d: 0.06 });
    sil(rg, pan, [seg([-W1 / 2 + 0.04, y0 - 0.02], [W1 / 2 - 0.04, y0 - 0.02], 0.025)], { pal: 'ink', name: "Linha de chão do relevo", d: 0.02 });
    const lg = asm('laws', g0, { title: `As leis: ${M.CODE.laws}`, sub: "escrita cuneiforme, abaixo do relevo e em volta das costas: se isto, então aquilo" });
    const lines = Array.from({ length: M.CODE.lines }, (_, i) => { const y = y0 - 0.15 - i * (y0 - 0.25) / M.CODE.lines, w = W0 - (W0 - W1) * y / (H - W1 / 2) - 0.14; const m = part(lg, box(w, 0.025, 0.02, 0.005), { pal: 'blue', tone: 'mid', name: "Uma linha de escrita cuneiforme", pos: [0, y, Dp / 2 + 0.01] }); m.userData.home = null; return m; });
    labels.push(mark("Shamash", () => V(X + 0.9, 0.2 + H - 0.4, 0.4)), mark("Hamurabi", () => V(X - 0.9, 0.2 + H - 0.3, 0.4), 'axis'), mark('laws', () => V(X - 1.2, 1.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'hammurabi'), w = M.write(u); lines.forEach((m, i) => { m.visible = w * M.CODE.lines > i; }); g0.rotation.y = 0.45 * Math.sin(TAU * u); });
  }

  // ---------- 2.4 the Temple of Minerva at Veii: a high podium, stairs only at the front, Apollo on the ridge ----------
  {
    const X = ST.veii, Wt = 4, D = 5, P = 0.9, Hc = 1.5;
    ground(root, { at: [X, 0, 0], w: 9, d: 9, name: "Solo" });
    const tg = asm('etemple', root, { title: "O templo etrusco", sub: `${M.VEII.cellas} celas ao fundo, um pórtico profundo, beirais largos (segundo Vitrúvio)` });
    part(tg, box(Wt, P, D, 0.02), { pal: 'paper', tone: 'mid', name: "Pódio alto (tufo)", pos: [X, P / 2, 0] });
    part(tg, box(Wt, Hc, D * 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "Três celas (talvez para Minerva e dois outros deuses)", pos: [X, P + Hc / 2, -D * 0.25] });
    for (const xx of [-1.33, 0, 1.33]) part(tg, box(0.5, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "Porta de uma cela", pos: [X + xx, P + 0.45, 0.02] });
    for (const zz of [0.9, 2.1]) colonnade(tg, 4, { x0: X - Wt / 2 + 0.3, x1: X + Wt / 2 - 0.3, z: zz, y: P, h: Hc, r: 0.13, order: 'plain', name: "Coluna toscana (madeira)" });
    gable(tg, { at: [X, P + Hc, 0], w: Wt + 1.0, d: D + 0.6, h: 0.9, pal: 'paper', name: "Telhado baixo e largo de telhas de terracota" });
    const stg = asm('front', root, { title: "Escadas só na frente", sub: "o templo olha para um só lado: aproxima-se dele de frente" });
    for (let i = 0; i < 5; i++) part(stg, box(2.2, P * (i + 1) / 5, 0.25, 0.01), { pal: 'blue', tone: 'mid', name: "Escada da frente", pos: [X, P * (i + 1) / 10, D / 2 + 0.125 + 0.25 * (4 - i)] });
    const ag = asm('apollo', root, { title: "Apolo de Veios", sub: `terracota, cerca de ${M.VEII.m} m, de Vulca: uma das figuras da cumeeira` });
    const ridge = P + Hc + 0.9, apollo = mannequin(ag, { at: [X, ridge, 0.6], s: 1.2, name: "Apolo" }); flesh(apollo, { name: "Apolo", hair: true }); paint(apollo.group, 'red');
    const others = [-1.4, 1.4].map(z => { const o = mannequin(tg, { at: [X, ridge, z + 0.3], s: 1.0, name: "Outro deus na cumeeira (Héracles, Hermes)" }); pose(o, {}); return o; });
    void others;
    labels.push(mark("Apolo na cumeeira", () => V(X, ridge + 1.6, 0.6)), mark("escadas da frente", () => V(X + 1.8, 0.4, D / 2 + 1.0), 'axis'), mark('podium', () => V(X - Wt / 2 - 0.8, 0.5, 1.5), 'axis'));
    ups.push(s => { const w = M.stride(M.U(s, 'veii')); pose(apollo, { armL: 0.5 + 0.2 * w, armR: 0.3 - 0.2 * w }); stepLeft(apollo, 0.3 + 0.08 * w); });
  }

  // ---------- 2.4 the Winged Victory of Samothrace: landing on a ship's prow, the wind pressing her drapery ----------
  // the Louvre figure as it survives: no head and no arms; she steps forward onto a warship's bow (grey Rhodian marble, its
  // two oar-boxes out at the sides), the right leg forward, the torso pitched ahead, the great wings swept back and up; the
  // thin chiton pressed wet against her front, the heavier mantle slipping from her hips and whipping out behind
  {
    const X = ST.nike;
    part(root, box(3, 0.5, 4, 0.03), { pal: 'base', tone: 'lo', name: "Bacia (ela ficava numa fonte, no santuário)", pos: [X, 0.25, 0] });
    const pg = asm('prow', root, { title: "A proa do navio", sub: "mármore cinzento de Rodes: a proa de um navio de guerra" });
    const hull = new THREE.Shape([[-0.75, 0], [0.75, 0], [0.62, 0.9], [-0.62, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(pg, new THREE.ExtrudeGeometry(hull, { depth: 2.2, bevelEnabled: false }).translate(0, 0.5, -1.3), { pal: 'dark', tone: 'mid', name: "Proa, com os lados em ângulo como o casco de um navio", pos: [X, 0, 0] });
    part(pg, new THREE.ConeGeometry(0.7, 1.2, 4, 1).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1.0, 0.62, 1), { pal: 'dark', tone: 'mid', name: "A proa, apontando para a frente", pos: [X, 0.95, 1.45] });
    for (const sx of [-1, 1]) part(pg, box(0.5, 0.35, 1.3, 0.03), { pal: 'dark', tone: 'mid', name: "Caixa dos remos (parexeiresia) na lateral do navio", pos: [X + sx * 0.85, 1.2, 0.0] });
    part(pg, box(1.1, 0.2, 1.4, 0.03), { pal: 'dark', tone: 'mid', name: "Plinto do convés sob os pés dela", pos: [X, 1.5, -0.2] });
    const ng = asm('nike', root, { title: work(37).title, sub: `${work(37).medium} · a figura com cerca de ${M.NIKE.m} m` });
    const m = mannequin(ng, { at: [X, 1.55, -0.2], s: 2.8, name: "Nice (Vitória)" });
    pose(m, { step: 0.3, armL: 0, armR: 0 }); m.chest.rotation.x = 0.18; flesh(m, { name: "Nice (Vitória)" });
    // no head, no arms: what survives
    m.neck.visible = false; m.arms.forEach(a => { a.el.visible = false; a.sh.scale.set(1, 0.35, 1); });
    const k = m.k;
    part(m.pelvis, cyl(0.26 * k, 0.95 * k, 22, 0.19 * k).scale(1, 1, 0.8), { pal: 'paper', tone: 'mid', name: "Quíton colado às pernas dela pelo vento", pos: [0, -0.5 * k, 0.02 * k] }).userData.home = null;
    part(m.pelvis, new THREE.TorusGeometry(0.22 * k, 0.07 * k, 8, 24).rotateX(Math.PI / 2 - 0.3), { pal: 'paper', tone: 'mid', name: "Manto escorregando dos quadris", pos: [0, -0.12 * k, 0] }).userData.home = null;
    const tail = part(m.pelvis, new THREE.SphereGeometry(0.3 * k, 14, 10).scale(0.5, 1.4, 1.2), { pal: 'paper', tone: 'mid', name: "Manto agitado para trás", pos: [0.18 * k, -0.6 * k, -0.32 * k] }); tail.userData.home = null;
    const wingShape = new THREE.Shape([[0, 0], [0.25, 0.35], [0.55, 1.05], [0.9, 1.55], [0.75, 1.0], [0.95, 0.85], [0.6, 0.45], [0.7, 0.2], [0.3, -0.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const wings = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 0.1 * k, 0.42 * k, -0.12 * k); m.chest.add(g);
      const w = part(g, new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: false }).rotateY(Math.PI / 2).scale(1, 1, 1), { pal: 'red', tone: 'hi', name: "Asa, jogada para trás e para cima" }); w.userData.home = null; g.scale.set(1, 1.3, 1.3); return g; });
    const ag = asm('wind', root, { title: "O vento", sub: "de frente: ele empurra o drapeado para trás, molhado, contra o corpo dela" });
    const arrows = [0, 1, 2].map(() => arrow(ag, 'blue', { r: 0.04, name: "Vento do mar" }));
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
