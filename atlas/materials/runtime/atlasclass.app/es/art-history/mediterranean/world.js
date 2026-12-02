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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Tierra" }); };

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
function head(parent, { at = [0, 0, 0], s = 1, pal = 'paper', name = "Cabeza" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, cyl(0.28 * s, 0.6 * s, 20), { pal, tone: 'mid', name: `${name}: cuello`, pos: [0, 0.3 * s, 0] });
  part(g, new THREE.SphereGeometry(0.55 * s, 28, 20).scale(0.85, 1.05, 0.95), { pal, tone: 'mid', name, pos: [0, 1.05 * s, 0] });
  part(g, box(0.14 * s, 0.32 * s, 0.22 * s, 0.04 * s), { pal, tone: 'mid', name: `${name}: nariz`, pos: [0, 1.0 * s, 0.55 * s] });
  for (const sx of [-1, 1]) part(g, box(0.08 * s, 0.22 * s, 0.14 * s, 0.03 * s), { pal, tone: 'mid', name: `${name}: oreja`, pos: [sx * 0.47 * s, 1.05 * s, 0] });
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
    ground(root, { at: [X, 0, 0], w: 13, d: 10, name: "La llanura de Uruk" });
    const zg = asm('ziggurat', root, { title: "El zigurat", sub: `ladrillo de adobe, de unos ${M.ZIG.m} m de altura` });
    const courses = Array.from({ length: n }, (_, i) => { const t = i / n, m = part(zg, box(W - 0.6 * t, H / n, D - 0.6 * t, 0.02), { pal: 'paper', tone: 'mid', name: "Hiladas de ladrillo de adobe (muros inclinados)", pos: [X, 0, -0.2] }); m.userData.home = null; return { m, y: H * i / n }; });
    // buttresses down the sloping faces, shown as the mound finishes rising
    const butt = [];
    for (const [nx, nz, len] of [[1, 0, D], [-1, 0, D], [0, 1, W], [0, -1, W]]) for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7 - 0.5, b = part(zg, box(nx ? 0.18 : 0.3, H, nx ? 0.3 : 0.18, 0.02), { pal: 'paper', tone: 'lo', name: "Contrafuerte del muro inclinado", pos: [X + nx * (W / 2 - 0.15) + (nx ? 0 : t * (len - 0.6)), H / 2, -0.2 + nz * (D / 2 - 0.15) + (nz ? 0 : t * (len - 0.6))], rot: [nz * 0.08, 0, -nx * 0.08] });
      if (nx === 0 && nz === 1 && Math.abs(t) > 0.2 && t > 0) { b.visible = false; continue; }
      b.userData.home = null; butt.push(b);
    }
    const tg = asm('temple', root, { title: "El Templo Blanco", sub: `adobe encalado, para ${M.ZIG.god}` });
    const temple = new THREE.Group(); temple.position.set(X - 0.4, H, -0.9); tg.add(temple);
    part(temple, box(3.6, 1.2, 1.7, 0.03), { pal: 'red', tone: 'hi', name: "Templo Blanco (santuario del dios del cielo)", pos: [0, 0.6, 0] });
    for (let i = 0; i < 9; i++) for (const sz of [-1, 1]) part(temple, box(0.16, 1.2, 0.1, 0.01), { pal: 'red', tone: 'hi', name: "Contrafuerte y nicho del muro del templo", pos: [-1.6 + 0.4 * i, 0.6, sz * 0.88] });
    for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) part(temple, box(0.1, 1.2, 0.16, 0.01), { pal: 'red', tone: 'hi', name: "Contrafuerte y nicho del muro del templo", pos: [sx * 1.83, 0.6, -0.6 + 0.4 * i] });
    for (const x of [-0.8, 0.8]) part(temple, box(0.36, 0.7, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "Puerta (varias en los lados largos: al dios se llegaba de manera indirecta)", pos: [x, 0.35, 0.93] });
    temple.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const path = [V(X + 3.8, 0.05, 2.9), V(X + 0.6, H + 0.05, 2.9), V(X - 1.8, H + 0.05, 2.0), V(X - 1.8, H + 0.05, 0.5), V(X - 1.2, H + 0.05, 0.05)];
    const cg = asm('climb', root, { title: "El acceso de eje quebrado", sub: "el camino hacia arriba da vueltas, de modo que el santuario nunca se ve de frente" });
    const legs = path.slice(1).map(() => { const r = rod(cg, { r: 0.05, pal: 'blue', name: "El camino hacia arriba (un eje quebrado)" }); r.userData.home = null; return r; });
    for (let i = 0; i < 9; i++) part(zg, box(0.3, 0.1, 0.8, 0.01), { pal: 'base', tone: 'lo', name: "Escalinata", pos: [X + 3.6 - 0.36 * i, H * (i + 0.5) / 9, 2.9] });
    const walker = pawn(cg, { pal: 'blue', name: "Un sacerdote que sube", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("Templo Blanco", () => V(X - 0.4, H + 1.8, -0.9)), mark("eje quebrado", () => V(X - 2.6, H + 0.4, 1.4), 'axis'), mark('ziggurat', () => V(X + 3.6, H * 0.5, -2.4), 'axis'));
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
    const pan = panel(root, { at: [X, 0, 0], w: 2.6, h: 4, frame: 0, pal: 'dark', name: "Paleta de grauvaca (el reverso)" });
    pan.face.visible = false;
    const L = (u, v) => uv(pan, u, v);
    const slab = new THREE.Shape(); slab.moveTo(...L(0.1, 0)); slab.lineTo(...L(0.9, 0)); slab.quadraticCurveTo(...L(1.0, 0.0), ...L(1.0, 0.12));
    slab.lineTo(...L(1.0, 0.86)); slab.quadraticCurveTo(...L(1.0, 1.0), ...L(0.82, 1.0)); slab.lineTo(...L(0.18, 1.0)); slab.quadraticCurveTo(...L(0, 1.0), ...L(0, 0.86)); slab.lineTo(...L(0, 0.12)); slab.quadraticCurveTo(...L(0, 0), ...L(0.1, 0));
    part(pan.group, new THREE.ExtrudeGeometry(slab, { depth: 0.1, bevelEnabled: false }), { pal: 'dark', tone: 'mid', name: "Paleta de grauvaca (el reverso)", pos: [0, 0, -0.07] });
    const rg = asm('registers', root, { title: "Los registros", sub: "bandas horizontales con líneas de suelo, que se leen en orden" });
    for (const v of [0.27, 0.8]) sil(rg, pan, [seg(L(0.05, v), L(0.95, v), 0.05)], { pal: 'ink', name: "Línea de suelo de un registro", d: 0.03 });
    // top: two Bat heads (a cow's face, frontal, with curling horns) and the serekh between them
    for (const u of [0.15, 0.85]) sil(rg, pan, [circ(...L(u, 0.885), 0.2, 0.17), seg(L(u - 0.03, 0.85), L(u, 0.815), 0.16, 0.08), seg(L(u - 0.07, 0.93), L(u - 0.12, 0.98), 0.07, 0.04), seg(L(u + 0.07, 0.93), L(u + 0.12, 0.98), 0.07, 0.04)], { pal: 'base', name: "Bat, la diosa con cabeza de vaca" });
    sil(rg, pan, [S2([L(0.42, 0.83), L(0.58, 0.83), L(0.58, 0.95), L(0.42, 0.95)])], { pal: 'base', name: "Serekh: el nombre del rey, un bagre y un cincel (nar-mer), en una fachada de palacio" });
    // the sandal-bearer: small, behind the king, on his own short ground line
    sil(rg, pan, [...person(...L(0.1, 0.56), 0.6, { dir: 1, arms: [[0.5, 0.6], [-0.1, 0]] }), seg(L(0.03, 0.555), L(0.18, 0.555), 0.03)], { pal: 'base', name: "El portador de sandalias, pequeño, detrás del rey" });
    // Horus the falcon on the papyrus clump (the conquered Delta), a rope through the nose of a head
    sil(rg, pan, [circ(...L(0.74, 0.7), 0.13, 0.1), circ(...L(0.79, 0.74), 0.06), S2([L(0.68, 0.69), L(0.6, 0.66), L(0.7, 0.67)]), S2([L(0.62, 0.62), L(0.86, 0.62), L(0.82, 0.66), L(0.66, 0.66)]),
      ...[0.64, 0.68, 0.72, 0.76, 0.8, 0.84].map(u => seg(L(u, 0.62), L(u + 0.01, 0.645), 0.025)), seg(L(0.68, 0.69), L(0.62, 0.6), 0.02)], { pal: 'base', name: "Horus, el halcón, sobre la tierra del papiro" });
    sil(rg, pan, [circ(...L(0.67, 0.585), 0.08, 0.06)], { pal: 'base', name: "La cabeza de la tierra conquistada, atada con una cuerda" });
    // bottom register: two fallen enemies, sprawled
    for (const [u, f] of [[0.3, 1], [0.7, -1]]) sil(rg, pan, [circ(...L(u - f * 0.17, 0.2), 0.1), S2([L(u - f * 0.12, 0.16), L(u + f * 0.06, 0.19), L(u + f * 0.06, 0.12), L(u - f * 0.12, 0.1)]), seg(L(u + f * 0.06, 0.15), L(u + f * 0.2, 0.08), 0.08, 0.05), seg(L(u + f * 0.06, 0.13), L(u + f * 0.18, 0.18), 0.07, 0.05), seg(L(u - f * 0.08, 0.17), L(u - f * 0.02, 0.24), 0.05)], { pal: 'base', name: "Registro inferior: un enemigo caído" });
    // the king: the largest figure, in the white crown and bull's tail, his left hand in the enemy's hair
    const ng = asm('narmer', root, { title: "Narmer", sub: "el rey, más grande que todos los demás: escala jerárquica" });
    const king = person(...L(0.38, 0.28), 1.95, { dir: 1, stride: 0.75, arms: [[1.0, 0.25], [-2.3, -1.3]], crown: 'white' });
    sil(ng, pan, king, { pal: 'red', tone: 'hi', name: "Narmer, con la corona blanca del Alto Egipto", d: 0.08 });
    const mace = rod(ng, { r: 0.035, pal: 'red', name: "La maza levantada" }); mace.userData.home = null;
    const head = dot(ng, { r: 0.1, pal: 'red', name: "La cabeza de maza" }); head.userData.home = null;
    const eg = asm('enemy', root, { title: "El enemigo", sub: "arrodillado, sujeto por el cabello, de un tercio de la altura del rey" });
    sil(eg, pan, person(...L(0.62, 0.28), 1.25, { dir: -1, kneel: true, dress: 'nude', arms: [[0.6, 0.6], [0.2, 0.4]] }), { pal: 'blue', name: "Un enemigo arrodillado", d: 0.07 });
    labels.push(mark("Narmer", () => pan.P(0.2, 0.74, 0.3)), mark('enemy', () => pan.P(0.92, 0.42, 0.3)), mark('register', () => pan.P(1.06, 0.27, 0.1), 'axis'), mark("Horus", () => pan.P(0.9, 0.72, 0.2), 'axis'));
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
    const fg = asm('votive', g0, { title: `Figuras votivas de Eshnunna: ${M.VOTIVE.n} en el tesoro`, sub: `yeso, concha y caliza negra; la más alta, de unos ${M.VOTIVE.tallest} cm` });
    const eg = asm('eyes', g0, { title: "Los ojos", sub: "concha y caliza negra, muy abiertos: en oración perpetua" });
    M.VH.forEach((h0, i) => {
      const row = i < 4 ? 0 : i < 8 ? 1 : 2, col = i % 4, x = (col - 1.5) * 1.05 + (row % 2) * 0.3, z = -0.9 + row * 0.9, h = 2.6 * h0, k = h / 2.6, man = i % 3 !== 2;
      const p = (nm, geo, pos, pal = 'paper') => part(fg, geo, { pal, tone: 'mid', name: nm, pos: [x + pos[0], pos[1], z + pos[2]] });
      p("Base", cyl(0.28 * k, 0.1 * k, 16), [0, 0.05 * k, 0], 'base');
      p(man ? "Falda (un faldellín de lana de oveja)" : "Túnica, que cae hasta los pies", cyl(0.36 * k, (man ? 1.05 : 1.45) * k, 22, 0.26 * k).scale(1, 1, 0.8), [0, (man ? 0.62 : 0.82) * k, 0]);
      if (man) { p("Pies y piernas", box(0.36 * k, 0.12 * k, 0.24 * k, 0.03 * k), [0, 0.13 * k, 0.04 * k]); p("Dobladillo con flecos de la falda", new THREE.TorusGeometry(0.35 * k, 0.04 * k, 6, 22).rotateX(Math.PI / 2).scale(1, 1, 0.8), [0, 0.13 * k, 0]); }
      p("Cuerpo, con las manos juntas sobre el pecho", lathe([[0.001, 1.1 * k], [0.27 * k, 1.1 * k], [0.25 * k, 1.5 * k], [0.32 * k, 1.85 * k], [0.12 * k, 1.95 * k], [0.001, 1.96 * k]], 0.62, 20), [0, 0, 0]);
      for (const sx of [-1, 1]) bone(fg, V(x + sx * 0.28 * k, 1.82 * k, z), V(x + sx * 0.08 * k, 1.58 * k, z + 0.22 * k), 0.06 * k, 0.05 * k, { pal: 'paper', name: "Brazo, doblado hacia el pecho" });
      p("Manos entrelazadas, sosteniendo una copa", cyl(0.07 * k, 0.12 * k, 12), [0, 1.6 * k, 0.24 * k]);
      const hr = 0.17 * k + 0.04, hy = 2.0 * k + hr;
      p("Cabeza", new THREE.SphereGeometry(hr, 18, 12).scale(0.9, 1.05, 0.9), [0, hy, 0]);
      p(man ? "Cabello largo, con raya en medio" : "Cabello, recogido", new THREE.SphereGeometry(hr * 1.06, 18, 10, 0, TAU, 0, Math.PI * 0.55), [0, hy + hr * 0.08, -hr * 0.06], 'dark');
      if (man) p("Barba larga, en hileras de rizos", box(hr * 1.3, hr * 1.2, hr * 0.5, hr * 0.15), [0, hy - hr * 1.0, hr * 0.45], 'dark');
      for (const sx of [-1, 1]) part(eg, new THREE.SphereGeometry(hr * 0.3, 14, 10).scale(1, 1, 0.6), { pal: 'red', tone: 'hi', name: "Ojo incrustado", pos: [x + sx * hr * 0.38, hy + hr * 0.12, z + hr * 0.8], ex: [0, 0, 0.4] });
    });
    labels.push(mark('eyes', () => V(X - 1.6, 3.3, 0)), mark('tallest', () => V(X - 1.6, 0.5, 1.4), 'axis'));
    ups.push(s => { g0.rotation.y = 0.5 * Math.sin(M.turn(s, 'votive')); });
  }

  // ---------- 2.1 the Seated scribe: cross-legged, alert, a papyrus across his lap ----------
  // the Louvre figure's build: legs crossed flat under a taut kilt, a soft belly and broad shoulders, the head up under a
  // close cap of hair, inlaid eyes; the left hand holds the roll, the right (its brush lost) poised over the sheet
  {
    const X = ST.scribe, g0 = turntable(root, X, { r: 1.5 });
    const sg = asm('scribe', g0, { title: work(15).title, sub: `${work(15).medium} · ${M.SCRIBE.cm} cm de alto` });
    const p = (nm, geo, pos, pal = 'paper') => part(sg, geo, { pal, tone: 'mid', name: nm, pos });
    p("Base", cyl(0.78, 0.14, 40).scale(1, 1, 0.78), [0, 0.07, 0.05], 'base');
    p("Piernas cruzadas bajo el faldellín, tensas", cyl(0.72, 0.3, 40, 0.66).scale(1, 1, 0.66), [0, 0.29, 0.1]);
    for (const sx of [-1, 1]) p("Rodilla", new THREE.SphereGeometry(0.17, 16, 10).scale(1, 0.8, 1), [sx * 0.56, 0.32, 0.22]);
    p("Cuerpo: vientre blando, hombros anchos (un hombre de rango, no un obrero)", lathe([[0.001, 0.42], [0.3, 0.44], [0.34, 0.66], [0.33, 0.9], [0.37, 1.12], [0.42, 1.28], [0.3, 1.38], [0.001, 1.4]], 0.6), [0, 0, -0.02]);
    p("Cuello", cyl(0.12, 0.2, 16), [0, 1.48, -0.02]);
    const hd = new THREE.Group(); hd.position.set(0, 1.74, 0); sg.add(hd);
    part(hd, new THREE.SphereGeometry(0.21, 24, 16).scale(0.9, 1.08, 1), { pal: 'paper', tone: 'mid', name: "Cabeza" });
    part(hd, new THREE.SphereGeometry(0.225, 24, 12, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.05, 1.02), { pal: 'dark', tone: 'mid', name: "Cabello muy corto (pintado de negro)", pos: [0, 0.02, -0.02] });
    part(hd, box(0.05, 0.08, 0.07, 0.015), { pal: 'paper', tone: 'mid', name: "Nariz", pos: [0, -0.02, 0.2] });
    for (const sx of [-1, 1]) {
      part(hd, box(0.05, 0.1, 0.07, 0.02), { pal: 'paper', tone: 'mid', name: "Oreja", pos: [sx * 0.2, 0, 0] });
      part(hd, new THREE.SphereGeometry(0.035, 12, 8), { pal: 'red', tone: 'hi', name: "Ojo incrustado (cristal de roca engastado en cobre)", pos: [sx * 0.075, 0.04, 0.17] });
    }
    const S = (x, y, z) => V(x, y, z);
    for (const sx of [-1, 1]) {
      const sh = S(sx * 0.37, 1.27, -0.02), el = S(sx * 0.42, 0.8, 0.12), hand = sx > 0 ? S(0.28, 0.58, 0.46) : S(-0.12, 0.62, 0.5);
      bone(sg, sh, el, 0.1, 0.075, { name: "Parte superior del brazo" }); bone(sg, el, hand, 0.075, 0.055, { name: "Antebrazo, apoyado en el muslo" });
      p(sx > 0 ? "Mano izquierda, sosteniendo el rollo" : "Mano derecha, lista para escribir (el pincel se perdió)", new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.7, 1.3), hand.toArray());
    }
    const pg = asm('scroll', g0, { title: "El papiro", sub: "desenrollado sobre el regazo, listo para escribir" });
    part(pg, box(0.8, 0.03, 0.34, 0.01), { pal: 'blue', tone: 'mid', name: "Papiro, desenrollado", pos: [0.02, 0.46, 0.34], ex: [0, 0.3, 0.4] });
    part(pg, cyl(0.06, 0.36, 16).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "El rollo, en su mano izquierda", pos: [0.36, 0.5, 0.34], ex: [0, 0.3, 0.4] });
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
    const bg = asm('box', g0, { title: work(16).title.replace(/ from.*/, ''), sub: `${M.UR.h} × ${M.UR.l} cm · hallado en ${M.UR.found}` });
    const end = S2([[-D / 2, 0], [D / 2, 0], [Dt / 2, H], [-Dt / 2, H]]);
    part(bg, new THREE.ExtrudeGeometry(end, { depth: Lx, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-Lx / 2, 0, 0), { pal: 'blue', tone: 'mid', name: "Caja de madera, con el fondo incrustado de lapislázuli" });
    const kg = asm('king', g0, { title: "El rey", sub: "registro superior, más grande: su cabeza rompe el marco" });
    const rgg = asm('figures', g0, { title: "Los registros", sub: `${M.UR.registers} a cada lado, que se leen de abajo hacia arriba` });
    const rh = S / M.UR.registers, k = rh * 0.82;
    for (const side of [1, -1]) {
      // the face of one long side, leaning in: x along the box, y up the slope, z out of it
      const f = new THREE.Group(); f.position.set(0, 0, side * D / 2); f.rotation.set(-tilt * 1, side > 0 ? 0 : Math.PI, 0, 'YXZ'); g0.add(f);
      const pan = { group: f, w: 1, h: 1 }, war = side > 0, sh = [];
      for (let r = 0; r <= M.UR.registers; r++) sh.push(seg([-Lx / 2, r * rh], [Lx / 2, r * rh], 0.05));
      sil(rgg, pan, sh, { pal: 'paper', name: "Bordes de concha y piedra caliza roja entre los registros", d: 0.02, lift: 0 });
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
      sil(rgg, pan, row, { pal: 'paper', name: war ? "Lado de la guerra: carros, infantería, cautivos" : "Lado de la paz: portadores, ganado, el banquete", d: 0.04 });
      sil(kg, pan, person(war ? -0.15 : -Lx / 2 + 0.3, y(2), rh * 1.12, war ? { dir: 1, dress: 'robe', arms: [[0.3, 0.6], [-0.1, 0]] } : { dir: -1, sit: true, dress: 'robe', arms: [[1.3, 0.8], [0.3, 0.6]] }), { pal: 'red', tone: 'hi', name: war ? "El rey, de pie entre los cautivos" : "El rey, sentado en el banquete", d: 0.06, ex: [0, 0.3, side * 0.3] });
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
    ground(root, { at: [X - 5, 0, 6], w: 22, d: 22, name: "La meseta de Guiza" });
    const pyr = M.PYR.map(p => {
      const g = asm(p.key, root, { title: `Pirámide de ${p.name}`, sub: `de unos ${p.h} m de altura y ${p.b} m por lado, tal como se construyó` });
      const m = part(g, new THREE.ConeGeometry(p.b * k / Math.SQRT2, p.h * k, 4, 1).rotateY(Math.PI / 4), { pal: p.key === 'khufu' ? 'red' : 'paper', tone: p.key === 'khufu' ? 'hi' : 'mid', name: `Pirámide de ${p.name}`, pos: [X + p.at[0] * k, 0, p.at[1] * k] });
      m.userData.home = null;
      const [tx, tz] = P(p.at[0] + p.b / 2 + 25, p.at[1]);
      part(g, box(40 * k, 6 * k, 50 * k, 0.01), { pal: 'paper', tone: 'lo', name: `Templo funerario de ${p.name}`, pos: [tx, 3 * k, tz] });
      return { p, m, g };
    });
    // queens' pyramids, causeways and the mastaba fields of the officials (instanced)
    const qg = pyr[0].g;
    const others = [];
    for (const z of [-60, 0, 60]) others.push(part(qg, new THREE.ConeGeometry(46 * k / Math.SQRT2, 30 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "Pirámide de la reina (las reinas de Keops)", pos: [X + 160 * k, 15 * k, z * k] }));
    const mg = pyr[2].g;
    for (const x of [-570, -520, -470]) others.push(part(mg, new THREE.ConeGeometry(36 * k / Math.SQRT2, 20 * k, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name: "Pirámide de la reina (las reinas de Micerino)", pos: [X + x * k, 10 * k, 720 * k] }));
    const kg = pyr[1].g;
    const A = V(...[P(-260 + 108 + 50, 330)[0], 0.05, P(0, 330)[1]]), B = V(X + 90 * k, 0.05, 400 * k);
    between(kg, A, B, { w: 10 * k * 1.5, h: 0.08, pal: 'base', tone: 'lo', name: "Calzada, desde el templo funerario de Kefrén hasta su templo del valle" });
    part(kg, box(45 * k, 8 * k, 45 * k, 0.01), { pal: 'paper', tone: 'lo', name: "Templo del valle de Kefrén", pos: [X + 90 * k, 4 * k, 420 * k] });
    const mast = new THREE.InstancedMesh(box(22 * k, 7 * k, 10 * k, 0.005), shadeMat('base'), 60);
    mast.userData = { tone: 0.4, baseTone: 0.4, part: "Mastabas: las tumbas de la corte y los funcionarios", home: null, ex: V() }; root.add(mast);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { m4.makeTranslation(X + (-250 + 30 * j) * k, 3.5 * k, (-150 + 30 * i) * k); mast.setMatrixAt(n++, m4); m4.makeTranslation(X + (210 + 30 * j) * k, 3.5 * k, (-130 + 30 * i) * k); mast.setMatrixAt(n++, m4); }
    // the Sphinx: a lion's body crouching, forepaws out to the east, the king's head in the nemes headcloth
    const sg = asm('sphinx', root, { title: "La Gran Esfinge", sub: `de unos ${M.SPHINX.l} m de largo y ${M.SPHINX.h} m de alto, tallada en la roca madre` });
    const sx = X + 115 * k, sz = 390 * k, s = M.SPHINX.l * k;
    part(sg, box(s * 0.62, s * 0.17, s * 0.2, 0.03), { pal: 'blue', tone: 'mid', name: "El cuerpo de la Esfinge (un león)", pos: [sx - s * 0.12, s * 0.085, sz] });
    part(sg, new THREE.SphereGeometry(s * 0.12, 14, 10).scale(1.3, 0.9, 1), { pal: 'blue', tone: 'mid', name: "Anca", pos: [sx - s * 0.38, s * 0.1, sz] });
    for (const dz of [-1, 1]) part(sg, box(s * 0.32, s * 0.06, s * 0.06, 0.02), { pal: 'blue', tone: 'mid', name: "Pata delantera, extendida hacia el este", pos: [sx + s * 0.32, s * 0.03, sz + dz * s * 0.06] });
    part(sg, box(s * 0.14, s * 0.2, s * 0.16, 0.03), { pal: 'blue', tone: 'mid', name: "Pecho y cuello", pos: [sx + s * 0.16, s * 0.16, sz] });
    part(sg, box(s * 0.1, s * 0.12, s * 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "La cabeza de la Esfinge (el rey, con el tocado nemes)", pos: [sx + s * 0.2, s * 0.32, sz] });
    part(sg, new THREE.ConeGeometry(s * 0.1, s * 0.16, 4).rotateY(Math.PI / 4), { pal: 'blue', tone: 'mid', name: "Tocado nemes", pos: [sx + s * 0.18, s * 0.31, sz] });
    labels.push(...pyr.map(({ p, m }) => mark(p.name, () => m.visible ? V(m.position.x, p.h * k * m.scale.y + 0.6, m.position.z) : null)), mark("Esfinge", () => V(sx, 1.3, sz)), mark("pirámides de las reinas", () => V(X + 160 * k, 1.2, -1.6), 'axis'));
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
    const bg = asm('pair', g0, { title: work(18).title, sub: `${work(18).medium} · ${M.MENK.cm} cm de alto` });
    part(bg, box(1.9, 2.15, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "La losa trasera: las figuras nunca salen del bloque", pos: [0, 1.28, -0.36] });
    part(bg, box(1.9, 0.22, 1.1, 0.03), { pal: 'base', tone: 'lo', name: "Base (sin terminar)", pos: [0, 0.11, 0.05] });
    const king = mannequin(bg, { at: [-0.4, 0.17, 0], s: 2.65, name: "Micerino" }); pose(king, {}); stepLeft(king, 0.28);
    flesh(king, { name: "Micerino" }); const k = king.k;
    king.arms.forEach(a => { a.sh.rotation.z = (a === king.arms[0] ? -1 : 1) * 0.02; part(a.el, cyl(0.03 * k, 0.12 * k, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Puño cerrado sobre un cilindro", pos: [0, -0.33 * k, 0] }).userData.home = null; });
    const nemes = new THREE.Shape([[-0.13, 0.22], [0.13, 0.22], [0.2, -0.05], [0.15, -0.3], [-0.15, -0.3], [-0.2, -0.05]].map(([x, y]) => new THREE.Vector2(x * k, y * k)));
    part(king.neck, new THREE.ExtrudeGeometry(nemes, { depth: 0.15 * k, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "Tocado nemes", pos: [0, 0.1 * k, -0.13 * k] }).userData.home = null;
    for (const sx of [-1, 1]) part(king.neck, box(0.06 * k, 0.22 * k, 0.03 * k, 0.01 * k), { pal: 'paper', tone: 'mid', name: "Faldón del nemes", pos: [sx * 0.1 * k, -0.02 * k, 0.08 * k] }).userData.home = null;
    part(king.neck, box(0.05 * k, 0.11 * k, 0.05 * k, 0.015 * k), { pal: 'paper', tone: 'mid', name: "Barba postiza (signo de realeza)", pos: [0, 0.0, 0.07 * k] }).userData.home = null;
    part(king.pelvis, cyl(0.25 * k, 0.3 * k, 22, 0.2 * k).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "Faldellín plisado (shendyt)", pos: [0, -0.12 * k, 0.01 * k] }).userData.home = null;
    paint(king.legs[1].hip, 'red');
    const qg = asm('queen', g0, { title: "La reina", sub: "su brazo rodea al rey: una pareja y una dinastía" });
    const queen = mannequin(qg, { at: [0.42, 0.17, 0], s: 2.45, name: "La reina" }); pose(queen, {}); stepLeft(queen, 0.08);
    flesh(queen, { name: "La reina" }); const q = queen.k;
    part(queen.pelvis, cyl(0.15 * q, 1.0 * q, 22, 0.19 * q).scale(1, 1, 0.75), { pal: 'paper', tone: 'mid', name: "Vestido ceñido al cuerpo", pos: [0, -0.48 * q, 0] }).userData.home = null;
    part(queen.neck, new THREE.SphereGeometry(0.135 * q, 18, 12).scale(1, 1.1, 0.95), { pal: 'paper', tone: 'mid', name: "Peluca larga tripartita", pos: [0, 0.14 * q, -0.025 * q] }).userData.home = null;
    for (const sx of [-1, 1]) part(queen.neck, box(0.09 * q, 0.3 * q, 0.05 * q, 0.02 * q), { pal: 'paper', tone: 'mid', name: "Mechón de la peluca", pos: [sx * 0.1 * q, 0.0, 0.06 * q] }).userData.home = null;
    queen.arms[0].sh.rotation.set(0.25, 0, -0.75); queen.arms[0].el.rotation.x = -0.15;
    queen.arms[1].sh.rotation.set(-0.5, 0, 0.1); queen.arms[1].el.rotation.set(-0.9, 0, 0); queen.arms[1].sh.rotation.y = 0.9;
    paint(queen.arms[0].sh, 'blue');
    labels.push(mark("pie izquierdo adelantado", () => king.legs[1].knee.getWorldPosition(T1).add(V(-0.7, -0.4, 0.4))), mark('embrace', () => queen.arms[0].el.getWorldPosition(T2).add(V(0.2, 0.3, 0.3))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'menkaura')); });
  }

  // ---------- 2.1 the Hypostyle Hall at Karnak: tall columns down the middle, a raised roof, the clerestory ----------
  {
    const X = ST.karnak, k = 0.15, T = M.KARNAK.tall * k, S = M.KARNAK.short * k, D = M.KARNAK.d * k;
    ground(root, { at: [X, 0, 0], w: M.KARNAK.w * k + 1.5, d: D + 2, name: "Piso de la sala" });
    const cg = asm('columns', root, { title: `${M.KARNAK.cols} columnas en ${M.KARNAK.rows} filas`, sub: `las ${M.KARNAK.nave} centrales, de unos ${M.KARNAK.tall} m; el resto, de unos ${M.KARNAK.short} m` });
    for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) {
      const z = -D / 2 + 0.6 + j * (D - 1.2) / 5;
      part(cg, cyl(0.42, T - 0.4, 20, 0.36), { pal: 'paper', tone: 'mid', name: `Columna central, de unos ${M.KARNAK.tall} m (capitel de papiro abierto)`, pos: [X + sx * 0.9, (T - 0.4) / 2, z] });
      part(cg, cyl(0.42, 0.4, 20, 0.7), { pal: 'paper', tone: 'mid', name: "Capitel de papiro abierto", pos: [X + sx * 0.9, T - 0.2, z] });
    }
    // 14 rows of shorter columns, nine deep, less the four ends next to the nave where the clerestory walls stand: 122
    for (const sx of [-1, 1]) for (let r = 0; r < 7; r++) for (let j = 0; j < 9; j++) {
      if (r === 0 && (j === 0 || j === 8)) continue;
      part(cg, cyl(0.3, S - 0.45, 16, 0.26), { pal: 'paper', tone: 'lo', name: `Columna lateral, de unos ${M.KARNAK.short} m`, pos: [X + sx * (2.0 + 0.82 * r), (S - 0.45) / 2, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
      part(cg, cyl(0.26, 0.45, 12, 0.14), { pal: 'paper', tone: 'lo', name: "Capitel cerrado en forma de capullo de papiro", pos: [X + sx * (2.0 + 0.82 * r), S - 0.225, -D / 2 + 0.4 + j * (D - 0.8) / 8] });
    }
    const rg = asm('roofs', root, { title: "Los techos", sub: "el centro se alza más que los lados" });
    const roofs = [part(rg, box(3.2, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "Techo central elevado", pos: [X, T + 0.1, 0], ex: [0, 1, 0] }),
      ...[-1, 1].map(sx => part(rg, box(6.4, 0.2, D, 0.02), { pal: 'paper', tone: 'lo', name: "Techo lateral más bajo", pos: [X + sx * 4.8, S + 0.1, 0], ex: [0, 1, 0] }))];
    roofs.forEach(r => { own(r); alpha(r, 0.3); });
    const lg = asm('clerestory', root, { title: "El claristorio", sub: "rejillas de piedra en las ventanas entre el techo alto y el bajo" });
    for (const sx of [-1, 1]) for (let j = 0; j < 12; j++) part(lg, box(0.1, T - S, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "Rejilla de ventana del claristorio (listones de piedra)", pos: [X + sx * 1.55, (T + S) / 2, -D / 2 + 0.3 + j * (D - 0.6) / 11] });
    const bg = asm('light', root, { title: "Luz del claristorio", sub: "rayos de sol en la sala en penumbra" });
    const beams = [-1, 1].map(sx => { const m = own(part(bg, box(0.5, 4, D * 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "Rayo de luz a través de las rejillas" })); alpha(m, 0.28); m.userData.home = null; return { m, sx }; });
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
    const pan = panel(root, { at: [X, 0, 0], w: M.AMARNA.w / 10, h: M.AMARNA.h / 10, frame: 0.1, pal: 'base', name: "Losa de caliza (relieve hundido)" });
    const L = (u, v) => uv(pan, u, v), H = pan.h;
    const fg = asm('family', root, { title: "Ajenatón y Nefertiti", sub: "sentados frente a frente; cabezas alargadas, vientres blandos: el estilo de Amarna" });
    for (const u of [0.03, 0.97]) sil(fg, pan, [seg(L(u, 0.02), L(u, 0.9), 0.08, 0.07), S2([L(u - 0.03, 0.9), L(u + 0.03, 0.9), L(u + 0.025, 0.95), L(u - 0.025, 0.95)])], { pal: 'dark', name: "Columna del pabellón (capitel de papiro)", d: 0.03 });
    sil(fg, pan, [seg(L(0.01, 0.95), L(0.99, 0.95), 0.12)], { pal: 'dark', name: "Dintel del pabellón", d: 0.03 });
    sil(fg, pan, [seg(L(0.06, 0.03), L(0.94, 0.03), 0.04)], { pal: 'ink', name: "Línea de suelo", d: 0.02 });
    // the two seats (stools with cushions) and footstools
    for (const [u, f] of [[0.22, 1], [0.78, -1]]) sil(fg, pan, [S2([L(u - 0.08 * f, 0.04), L(u + 0.03 * f, 0.04), L(u + 0.03 * f, 0.3), L(u - 0.08 * f, 0.3)]), seg(L(u + 0.1 * f, 0.05), L(u + 0.2 * f, 0.05), 0.08)], { pal: 'dark', name: f > 0 ? "Taburete de Akenatón" : "Taburete de Nefertiti", d: 0.03 });
    sil(fg, pan, person(...L(0.2, 0.04), 2.25, { dir: 1, sit: true, dress: 'robe', arms: [[1.2, 1.5], [0.8, 1.4]], crown: 'white' }), { pal: 'dark', name: "Ajenatón, sentado, levantando a una hija para besarla", d: 0.06 });
    sil(fg, pan, person(...L(0.8, 0.04), 2.15, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.0], [0.5, 1.6]], crown: 'cap' }), { pal: 'dark', name: "Nefertiti, sentada, con dos hijas", d: 0.06 });
    const dg = asm('daughters', root, { title: "Las tres hijas", sub: "en brazos y jugando: una familia real en casa" });
    sil(dg, pan, person(...L(0.37, 0.29), 0.8, { dir: -1, dress: 'nude', arms: [[1.6, 0.4], [0.3, 0]] }), { pal: 'blue', name: "Meritatón, besada por su padre", d: 0.09 });
    sil(dg, pan, person(...L(0.74, 0.195), 0.65, { dir: -1, sit: true, dress: 'nude', arms: [[1.2, 0.6], [0.3, 0]] }), { pal: 'blue', name: "Meketatón, en el regazo de su madre, señalando a su padre", d: 0.09 });
    sil(dg, pan, person(...L(0.715, 0.33), 0.55, { dir: 1, dress: 'nude', arms: [[2.0, 0.6], [0.2, 0]] }), { pal: 'blue', name: "Anjesenpaatón, en el brazo de su madre, tocándole el rostro", d: 0.09 });
    const ag = asm('aten', root, { title: "El Atón", sub: "el disco solar, con rayos que terminan en manos" });
    const disc = sil(ag, pan, [circ(...L(0.5, 0.82), 0.27), S2([L(0.47, 0.73), L(0.53, 0.73), L(0.5, 0.69)])], { pal: 'red', tone: 'hi', name: "El Atón, el disco solar (de él cuelga una cobra)", d: 0.06 });
    const ends = Array.from({ length: M.AMARNA.rays }, (_, i) => { const t = i / (M.AMARNA.rays - 1); return [0.14 + 0.72 * t, 0.5 + 0.2 * Math.sin(Math.PI * t)]; });
    const rays = ends.map(() => guide(ag, pan, [0.5, 0.8], [0.5, 0.79], { pal: 'red', r: 0.018, name: "Un rayo del Atón" }));
    const hands = ends.map(() => pt(ag, pan, [0.5, 0.8], { pal: 'red', r: 0.045, name: "Una mano al final del rayo (algunas sostienen un anj, la vida)" }));
    labels.push(mark("Atón", () => pan.P(0.5, 1.06, 0.3)), mark("Ajenatón", () => pan.P(0.14, -0.07, 0.2), 'axis'), mark("Nefertiti", () => pan.P(0.86, -0.07, 0.2), 'axis'), mark('daughters', () => pan.P(0.57, 0.18, 0.3), 'axis'));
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
    const pan = panel(root, { at: [X, 0, -1.2], w: 7, h: 2.6, frame: 0, pal: 'base', name: "Papiro (se lee de izquierda a derecha)" });
    const L = (u, v) => uv(pan, u, v);
    const pg = asm('papyrus', root, { title: "El juicio, como una historia continua", sub: `papiro pintado, de unos ${M.HUNEFER.cm} cm de alto` });
    sil(pg, pan, [seg(L(0.02, 0.06), L(0.98, 0.06), 0.03), seg(L(0.02, 0.78), L(0.98, 0.78), 0.03)], { pal: 'ink', name: "Líneas de base de los dos registros", d: 0.02 });
    // the top strip: Hunefer kneeling, then fourteen seated gods
    sil(pg, pan, [...person(...L(0.06, 0.79), 0.42, { dir: 1, kneel: true, arms: [[1.6, -0.3], [1.5, -0.3]] }), ...Array.from({ length: 14 }, (_, i) => person(...L(0.16 + 0.058 * i, 0.79), 0.48, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 0.9], [0.6, 1.2]] })).flat()], { pal: 'dark', name: "Registro superior: Hunefer ante catorce dioses", d: 0.03 });
    const fig = (u, nm, o, h = 1.65) => sil(pg, pan, person(...L(u, 0.065), h, o), { pal: 'dark', name: nm, d: 0.05 });
    fig(0.05, "Hunefer, con lino blanco", { dir: 1, dress: 'robe', arms: [[0.3, 0], [0.4, 0.3]] });
    fig(0.12, "Anubis, con cabeza de chacal, guía a Hunefer", { dir: 1, arms: [[0.8, 0.2], [-0.5, -0.3]] });
    sil(pg, pan, [S2([L(0.12, 0.72), L(0.135, 0.79), L(0.14, 0.71)])], { pal: 'dark', name: "Orejas de chacal de Anubis", d: 0.05 });
    fig(0.34, "Anubis se arrodilla junto a la balanza y sujeta la plomada", { dir: 1, kneel: true, arms: [[1.4, 0.1], [1.1, 0.5]] }, 1.4);
    // Ammit: crocodile head, lion's forepart, hippopotamus hind part
    sil(pg, pan, [circ(...L(0.53, 0.2), 0.32, 0.18), seg(L(0.57, 0.27), L(0.61, 0.33), 0.16, 0.1), seg(L(0.61, 0.33), L(0.66, 0.3), 0.08, 0.04), ...[0.5, 0.56].map(u => seg(L(u, 0.14), L(u, 0.07), 0.08))], { pal: 'dark', name: "Ammit, la devoradora: cocodrilo, león e hipopótamo", d: 0.05 });
    fig(0.67, "Tot, con cabeza de ibis, escribe el veredicto", { dir: 1, arms: [[1.2, 0.2], [0.9, 0.5]] });
    fig(0.76, "Horus, con cabeza de halcón, presenta a Hunefer ante Osiris", { dir: 1, arms: [[0.9, 0.1], [-0.4, 0]] });
    // Osiris enthroned in his shrine, green-skinned, crook and flail; Isis and Nephthys behind
    sil(pg, pan, [seg(L(0.82, 0.065), L(0.82, 0.74), 0.05), seg(L(0.99, 0.065), L(0.99, 0.74), 0.05), S2([L(0.81, 0.74), L(1.0, 0.74), L(0.99, 0.77), L(0.82, 0.77)])], { pal: 'dark', name: "El santuario de Osiris", d: 0.03 });
    sil(pg, pan, [...person(...L(0.87, 0.1), 1.55, { dir: -1, sit: true, dress: 'robe', arms: [[0.9, 1.4], [0.7, 1.5]], crown: 'white' }), S2([L(0.86, 0.1), L(0.9, 0.1), L(0.9, 0.3), L(0.86, 0.3)])], { pal: 'dark', name: "Osiris, entronizado, con el cayado y el mayal", d: 0.07 });
    for (const u of [0.93, 0.965]) sil(pg, pan, person(...L(u, 0.1), 1.45, { dir: -1, dress: 'robe', arms: [[0.4, 0], [-0.5, 0]] }), { pal: 'dark', name: u < 0.95 ? "Isis" : "Neftis", d: 0.04 });
    const sg = asm('scale', root, { title: "La balanza", sub: "Anubis pesa el corazón; debe ser tan ligero como la pluma" });
    const H = 1.9, P0 = V(X - 0.6, H, 0.6);
    part(sg, cyl(0.06, H, 12), { pal: 'dark', tone: 'mid', name: "Poste de la balanza", pos: [P0.x, H / 2, P0.z] });
    part(sg, cyl(0.22, 0.12, 16), { pal: 'dark', tone: 'mid', name: "Base de la balanza", pos: [P0.x, 0.06, P0.z] });
    part(sg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'dark', tone: 'mid', name: "Babuino de Tot sobre el poste", pos: [P0.x, H + 0.15, P0.z] });
    const bar = part(sg, box(2.0, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'hi', name: "Brazo de la balanza", pos: P0.toArray() }); bar.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(sg, cyl(0.3, 0.04, 24), { pal: 'paper', tone: 'mid', name: "Platillo de la balanza" }); p.userData.home = null; const c = rod(sg, { r: 0.012, pal: 'ink', name: "Cuerda" }); c.userData.home = null; return { p, c, sx }; });
    const hg = asm('heart', root, { title: "El corazón de Hunefer", sub: "la sede de sus actos" }), fg = asm('feather', root, { title: "La pluma de Maat", sub: "verdad, justicia, orden" });
    const heart = part(hg, new THREE.SphereGeometry(0.16, 16, 12).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "El corazón (en una vasija)" }); heart.userData.home = null;
    const feather = part(fg, new THREE.SphereGeometry(0.2, 14, 10).scale(0.35, 1.4, 0.12), { pal: 'blue', tone: 'hi', name: "La pluma de Maat" }); feather.userData.home = null;
    labels.push(mark('heart', () => heart.position.clone().add(V(-0.4, 0.4, 0))), mark('feather', () => feather.position.clone().add(V(0.4, 0.5, 0))), mark("Osiris", () => pan.P(0.9, 0.86, 0.2), 'axis'), mark("Anubis y Hunefer", () => pan.P(0.09, 0.7, 0.2), 'axis'), mark("Ammit", () => pan.P(0.55, 0.42, 0.2), 'axis'), mark("Tot", () => pan.P(0.68, 0.72, 0.2), 'axis'));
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
    const lg = asm('lamassu', g0, { title: "El lamassu", sub: `alabastro, de unos ${M.LAMASSU.m} m de altura: un toro alado con cabeza de hombre` });
    const p = (nm, geo, pos, pal = 'paper', rot) => part(lg, geo, { pal, tone: 'mid', name: nm, pos: pos.map(v => v * s), rot });
    p("El muro de la puerta al que pertenece el bloque", box(0.25 * s, 3.4 * s, 3.5 * s, 0.03), [-0.75, 1.7, -0.1], 'base');
    p("Cuerpo de toro", new THREE.CapsuleGeometry(0.55 * s, 1.6 * s, 6, 16).rotateX(Math.PI / 2).scale(0.95, 1, 1), [0, 1.75, -0.15]);
    p("Pecho", new THREE.SphereGeometry(0.62 * s, 18, 12).scale(0.9, 1.1, 0.8), [0, 2.0, 0.85]);
    p("Cabeza de un hombre", box(0.62 * s, 0.7 * s, 0.6 * s, 0.12 * s), [0, 2.85, 1.15]);
    p("Nariz", box(0.12 * s, 0.2 * s, 0.14 * s, 0.03 * s), [0, 2.85, 1.5]);
    for (let i = 0; i < 4; i++) p("Barba en hileras de rizos", box((0.6 - 0.04 * i) * s, 0.17 * s, 0.22 * s, 0.05 * s), [0, 2.45 - 0.17 * i, 1.38 - 0.02 * i], 'base');
    for (const sx of [-1, 1]) p("Cabello rizado hasta los hombros", box(0.12 * s, 0.6 * s, 0.4 * s, 0.05 * s), [sx * 0.34, 2.5, 0.95], 'base');
    p("Tiara con cuernos (signo de divinidad)", cyl(0.36 * s, 0.55 * s, 20, 0.4 * s), [0, 3.47, 1.12]);
    for (let i = 0; i < 3; i++) p("Par de cuernos enrollados alrededor del gorro", new THREE.TorusGeometry(0.39 * s, 0.035 * s, 6, 24).rotateX(Math.PI / 2), [0, 3.3 + 0.15 * i, 1.12]);
    p("Corona de plumas", cyl(0.42 * s, 0.1 * s, 20), [0, 3.8, 1.12], 'base');
    // the wing on the visible side: an extruded fan sweeping up and back, with rows of feathers
    const wing = new THREE.Shape([[1.0, 0], [0.6, 0.3], [-0.2, 1.1], [-1.4, 1.5], [-1.5, 1.2], [-1.2, 0.5], [-0.6, -0.1]].map(([z, y]) => new THREE.Vector2(z * s, y * s)));
    for (const sx of [-1, 1]) {
      p("Ala, a lo largo del costado", new THREE.ExtrudeGeometry(wing, { depth: 0.08 * s, bevelEnabled: false }).rotateY(-Math.PI / 2), [sx * 0.58 + (sx > 0 ? 0.04 : 0), 2.1, 0], 'base');
      for (let i = 0; i < 4; i++) p("Hilera de plumas", box(0.04 * s, 0.05 * s, (1.6 - 0.25 * i) * s, 0.01), [sx * 0.63, 2.35 + 0.22 * i, -0.4 - 0.15 * i], 'paper', [0.35, 0, 0]);
    }
    const leg = (x, z, nm, pal = 'paper') => { part(lg, box(0.3 * s, 1.15 * s, 0.32 * s, 0.04), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [x * s, 0.72 * s, z * s] }); part(lg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'base', tone: 'mid', name: "Pezuña", pos: [x * s, 0.09 * s, z * s + 0.02] }); };
    leg(0.32, 1.0, "Pata delantera (vista de frente y de lado)"); leg(-0.32, 1.0, "Pata delantera (vista de frente)");
    leg(0.42, -1.1, "Pata trasera, en marcha"); leg(-0.32, -1.1, "Pata trasera");
    p("Cola que termina en un mechón", cyl(0.05 * s, 1.1 * s, 8), [0.1, 1.2, -1.45]);
    const fg = asm('fifth', g0, { title: "La quinta pata", sub: "vista solo de lado, donde el toro avanza" });
    const five = part(fg, box(0.3 * s, 1.2 * s, 0.32 * s, 0.04), { pal: 'red', tone: 'hi', name: "La quinta pata", pos: [0.42 * s, 0.68 * s, 0.38 * s], ex: [0.5, 0, 0] });
    five.rotation.x = 0.2;
    part(fg, box(0.34 * s, 0.18 * s, 0.38 * s, 0.03), { pal: 'red', tone: 'hi', name: "Pezuña de la quinta pata", pos: [0.42 * s, 0.09 * s, 0.26 * s], ex: [0.5, 0, 0] });
    let view = '';
    labels.push(mark("quinta pata", () => five.getWorldPosition(T1).add(V(0, -0.6, 0.6))), { ...mark('', () => V(X, 3.9 * s + 0.7, 0), 'board'), text: () => view });
    ups.push(st => { const u = M.U(st, 'lamassu'); g0.rotation.y = -M.lamTurn(u); view = M.lamView(u); });
  }

  // ---------- 2.1 the Athenian agora: a plan whose buildings rise period by period; the Panathenaic Way across it ----------
  {
    const X = ST.agora, k = 0.05;
    ground(root, { at: [X, 0, 0], w: 15, d: 13, name: "El ágora (un plano esquemático)" });
    part(root, box(2.8, 0.5, 4.2, 0.1), { pal: 'base', tone: 'lo', name: "Kolonos Agoraios, la colina baja del oeste", pos: [X - 6, 0.25, -0.6] });
    const keys = { civic: ["Los edificios del consejo", "donde la democracia se reunía y comía"], stoas: ["Las estoas", "pórticos cubiertos para los negocios, la ley y la conversación"], heph: ["Templo de Hefesto", "en la colina al oeste"], odeion: ["Odeón de Agripa", "una sala de conciertos romana en el centro"] };
    const G = Object.fromEntries(Object.entries(keys).map(([kk, [t, sub]]) => [kk, asm(`ag_${kk}`, root, { title: t, sub })]));
    const bs = M.AGORA.map(b => {
      const g = b.civic ? G.civic : b.temple ? G.heph : b.key === 'odeion' ? G.odeion : G.stoas, pal = b.civic ? 'red' : 'paper';
      const y0 = b.temple ? 0.5 : 0, hh = b.temple ? 0.7 : 0.45;
      const m = b.r ? part(g, cyl(b.r * k, hh, 28), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] })
        : part(g, box(b.wd[0] * k, hh, b.wd[1] * k, 0.02), { pal, tone: b.civic ? 'hi' : 'mid', name: b.name, pos: [X + b.at[0] * k, y0 + hh / 2, b.at[1] * k] });
      m.userData.home = null; return { b, m, y0, hh };
    });
    const wg = asm('way', root, { title: "La Vía Panatenaica", sub: "el camino de la procesión, desde la puerta de la ciudad hasta la Acrópolis" });
    const W = [V(X - 6.5, 0.06, -5.8), V(X - 2.2, 0.06, -2.4), V(X + 3.0, 0.06, 2.2), V(X + 5.6, 0.06, 5.6)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.07, pal: 'blue', name: "Vía Panatenaica" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "Una procesión", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
    let ph = 0;
    labels.push({ ...mark('', () => V(X + 4, 0.3, -6), 'board'), text: () => `${M.AGORA_PERIODS[ph]} buildings` }, mark("Vía Panatenaica", () => V(X + 4.2, 0.4, 3.4), 'axis'),
      mark("sede del consejo", () => V(X - 3.75, 0.9, -0.5)), mark("Estoa de Átalo", () => V(X + 3, 0.9, -3.5), 'axis'));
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
    const kg = asm('kore', g0, { title: work(28).title, sub: `${work(28).medium} · de unos ${M.KORE.m} m de altura` });
    const m = mannequin(kg, { s: 2.8, name: "Koré" }); pose(m, { armR: 0.08, foreR: 1.45 }); flesh(m, { name: "Koré", hair: true });
    const k = m.k;
    for (const l of m.legs) l.hip.visible = false;
    part(kg, lathe([[0.001, 0], [0.34, 0], [0.33, 0.3], [0.3, 1.0], [0.3, 1.38], [0.33, 1.6], [0.001, 1.62]], 0.72), { pal: 'paper', tone: 'mid', name: "Vestido que cae recto hasta los pies", pos: [0, 0, 0] });
    part(kg, lathe([[0.001, 1.38], [0.36, 1.38], [0.33, 1.7], [0.27, 2.08], [0.24, 2.18], [0.001, 2.2]], 0.68), { pal: 'paper', tone: 'mid', name: "Pliegue superior del vestido, hasta las caderas", pos: [0, 0, 0] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) part(m.neck, cyl(0.022 * k, 0.32 * k, 8), { pal: 'paper', tone: 'mid', name: "Mechón largo de cabello sobre el hombro", pos: [sx * (0.07 + 0.03 * i) * k, -0.08 * k, (0.06 - 0.02 * i) * k] }).userData.home = null;
    part(m.neck, box(0.22 * k, 0.4 * k, 0.06 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "Cabello que cae por la espalda", pos: [0, -0.08 * k, -0.1 * k] }).userData.home = null;
    paint(m.arms[1].el, 'red');
    const pg = asm('paint', g0, { title: "La pintura", sub: "los restos muestran bandas de animales y motivos a lo largo del vestido" });
    const band = own(part(pg, box(0.2, 1.3, 0.04, 0.01), { pal: 'blue', tone: 'mid', name: "Banda pintada de animales (a partir de los restos)", pos: [0, 0.75, 0.25] }));
    const band2 = own(part(pg, new THREE.TorusGeometry(0.34, 0.03, 6, 32).rotateX(Math.PI / 2).scale(1, 1, 0.68), { pal: 'blue', tone: 'mid', name: "Borde pintado en el dobladillo del pliegue superior", pos: [0, 1.4, 0] }));
    labels.push(mark("el antebrazo perdido", () => m.arms[1].el.getWorldPosition(T1).add(V(0.5, 0.2, 0.3))), mark("pintura, según muestran los restos", () => V(X - 1.3, 1.3, 0.5), 'axis'));
    ups.push(s => { const u = M.U(s, 'kore'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.paintU(u); alpha(band, a); alpha(band2, a); });
  }

  // ---------- 2.1 the Sarcophagus of the Spouses: a couple at a banquet, reclining together on one couch ----------
  // the Villa Giulia urn (1.14 × 1.9 m): a couch (kline) on turned legs with a mattress; the couple lean on their left
  // elbows on a wineskin cushion at the left end, upper bodies upright and turned to us, legs stretched along the couch
  // under one cover to the feet at the right; she in front, in a soft cap with long braids, her hands held out (once
  // pouring perfume); he behind her, bearded, his right arm round her shoulder
  {
    const X = ST.spouses, g0 = turntable(root, X, { r: 2.4 });
    const cg = asm('couch', g0, { title: "El lecho", sub: `terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m: un lecho de banquete (kline) que contenía cenizas` });
    part(cg, box(3.6, 0.55, 1.3, 0.05), { pal: 'paper', tone: 'mid', name: "El cofre, con forma de lecho (contenía restos cremados)", pos: [0, 0.62, 0] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(cg, cyl(0.12, 0.36, 14, 0.16), { pal: 'paper', tone: 'mid', name: "Pata torneada del diván", pos: [sx * 1.6, 0.18, sz * 0.5] });
    part(cg, box(3.7, 0.2, 1.4, 0.09), { pal: 'base', tone: 'mid', name: "Colchón", pos: [0, 0.99, 0] });
    part(cg, new THREE.SphereGeometry(0.4, 20, 12).scale(1.1, 0.55, 1.4), { pal: 'base', tone: 'mid', name: "Cojín bajo los codos (con forma de odre)", pos: [-1.4, 1.25, 0] });
    part(cg, lathe([[0.001, -1.0], [0.22, -0.95], [0.32, -0.4], [0.3, 0.6], [0.2, 1.1], [0.001, 1.15]], 1, 20).rotateZ(-Math.PI / 2).scale(1, 0.55, 1.5), { pal: 'paper', tone: 'mid', name: "Sus piernas, bajo una misma cobija, extendidas a lo largo del diván", pos: [0.55, 1.22, 0] });
    // an upper body: a torso leaning a little back, a head, arms from bones
    const body = (g, z, pal, nm, beard) => {
      const t = new THREE.Group(); t.position.set(-0.75, 1.1, z); t.rotation.z = 0.12; g.add(t);
      part(t, lathe([[0.001, 0], [0.24, 0], [0.26, 0.4], [0.3, 0.75], [0.14, 0.88], [0.001, 0.9]], 0.6, 20), { pal, tone: 'mid', name: `${nm}: cuerpo` });
      part(t, cyl(0.09, 0.18, 12), { pal, tone: 'mid', name: `${nm}: cuello`, pos: [0, 0.95, 0] });
      part(t, new THREE.SphereGeometry(0.2, 18, 12).scale(0.9, 1.1, 1), { pal, tone: 'mid', name: `${nm}: cabeza (ojos almendrados, una sonrisa arcaica)`, pos: [0, 1.2, 0.02] });
      part(t, box(0.06, 0.09, 0.07, 0.02), { pal, tone: 'mid', name: `${nm}: nariz`, pos: [0, 1.18, 0.21] });
      if (beard) part(t, new THREE.ConeGeometry(0.1, 0.22, 10).rotateX(Math.PI), { pal, tone: 'mid', name: `${nm}: barba puntiaguda`, pos: [0, 1.0, 0.13] });
      else { part(t, new THREE.SphereGeometry(0.22, 16, 10, 0, TAU, 0, Math.PI * 0.5).scale(0.95, 1.4, 1), { pal, tone: 'mid', name: `${nm}: gorro blando (tutulus)`, pos: [0, 1.24, -0.02] }); for (const sx of [-1, 1]) part(t, cyl(0.04, 0.5, 8), { pal, tone: 'mid', name: `${nm}: trenza larga`, pos: [sx * 0.17, 0.85, 0.1] }); }
      return t;
    };
    const wg = asm('wife', g0, { title: "La esposa", sub: "recostada en el banquete junto a su marido, como su igual" });
    const hg = asm('husband', g0, { title: "El marido", sub: "detrás de ella, con el brazo sobre su hombro" });
    const wife = body(wg, 0.22, 'red', "La esposa", false), hus = body(hg, -0.28, 'blue', "El marido", true);
    hus.position.x = -0.95; hus.position.y = 1.2;
    const W = (t, x, y, z) => t.localToWorld(V(x, y, z)), lw = (g, t, pts, pal, nm) => { g0.updateMatrixWorld(true); const P = pts.map(p => g.worldToLocal(W(t, ...p))); bone(g, P[0], P[1], 0.07, 0.06, { pal, name: `${nm}: brazo` }); bone(g, P[1], P[2], 0.06, 0.045, { pal, name: `${nm}: antebrazo` }); part(g, new THREE.SphereGeometry(0.06, 10, 8), { pal, tone: 'mid', name: `${nm}: mano`, pos: P[2].toArray() }); };
    lw(wg, wife, [[-0.27, 0.78, 0], [-0.4, 0.4, 0.15], [-0.6, 0.25, 0.1]], 'red', "La esposa (brazo izquierdo, sobre el cojín)");
    lw(wg, wife, [[0.27, 0.78, 0], [0.4, 0.45, 0.3], [0.2, 0.6, 0.5]], 'red', "La esposa (mano derecha, extendida)");
    lw(hg, hus, [[0.27, 0.78, 0], [0.55, 0.85, 0.3], [0.55, 0.8, 0.55]], 'blue', "El esposo (brazo derecho, sobre los hombros de ella)");
    lw(hg, hus, [[-0.27, 0.78, 0], [-0.3, 0.45, 0.35], [-0.05, 0.55, 0.6]], 'blue', "El esposo (mano izquierda, extendida)");
    labels.push(mark('wife', () => wife.localToWorld(V(0.3, 1.6, 0.3))), mark('husband', () => hus.localToWorld(V(-0.3, 1.65, -0.2))));
    ups.push(s => { g0.rotation.y = 0.45 * Math.sin(M.turn(s, 'spouses')); });
  }

  // ---------- 2.1 the Tomb of the Triclinium: a painted room, banqueters on the back wall, dancers on the sides ----------
  // the Tarquinia chamber: on the back wall three couches with reclining couples, a servant between them, a cat and a
  // bird under the couches; on the side walls dancers and musicians (lyre, double pipes) between slim trees with birds;
  // the gabled ceiling with its ridge beam painted like a timber roof
  {
    const X = ST.triclinium, W = 5, D = 4, H = 2.6;
    ground(root, { at: [X, 0, 0], w: W + 1, d: D + 1.2, name: "Piso de la cámara funeraria" });
    const rg = asm('room', root, { title: "La cámara", sub: `excavada en la toba en Tarquinia; hallada ${M.TRICLINIUM.found}` });
    part(rg, box(W, H, 0.2, 0.02), { pal: 'base', tone: 'lo', name: "Muro del fondo (pintado)", pos: [X, H / 2, -D / 2] });
    for (const sx of [-1, 1]) part(rg, box(0.2, H, D, 0.02), { pal: 'base', tone: 'lo', name: "Muro lateral (pintado)", pos: [X + sx * W / 2, H / 2, 0] });
    const roof = own(gable(rg, { at: [X, H, 0], w: W + 0.2, d: D, h: 0.8, pal: 'paper', name: "Techo a dos aguas, tallado como el tejado de una casa" })); alpha(roof, 0.25);
    part(rg, box(0.3, 0.12, D, 0.02), { pal: 'base', tone: 'lo', name: "Viga cumbrera (columen), pintada", pos: [X, H + 0.72, 0] });
    // the painted back wall, as a surface: a frieze band above, the banquet below it
    const back = new THREE.Group(); back.position.set(X, 0, -D / 2 + 0.1); root.add(back); const bp = { group: back, w: 1, h: 1 };
    sil(rg, bp, [seg([-W / 2 + 0.1, 2.15], [W / 2 - 0.1, 2.15], 0.08), seg([-W / 2 + 0.1, 0.35], [W / 2 - 0.1, 0.35], 0.04)], { pal: 'dark', name: "Bandas pintadas que enmarcan el friso", d: 0.02 });
    const bg = asm('banquet', root, { title: "El banquete", sub: `parejas en ${M.TRICLINIUM.couches} lechos: un triclinio, un comedor` });
    // a reclining banqueter: legs along the couch, torso up on the left elbow, head turned
    const recl = (x, y, f) => [seg([x, y + 0.1], [x + f * 0.5, y + 0.08], 0.14, 0.08), S2([[x - f * 0.05, y + 0.08], [x + f * 0.1, y + 0.08], [x + f * 0.08, y + 0.48], [x - f * 0.12, y + 0.48]]), circ(x - f * 0.02, y + 0.58, 0.07, 0.08), seg([x - f * 0.08, y + 0.44], [x + f * 0.2, y + 0.55], 0.05, 0.035)];
    const couch = [];
    for (let i = 0; i < M.TRICLINIUM.couches; i++) {
      const x = -1.6 + 1.6 * i;
      couch.push(S2([[x - 0.65, 0.78], [x + 0.65, 0.78], [x + 0.65, 0.88], [x - 0.65, 0.88]]), seg([x - 0.6, 0.78], [x - 0.6, 0.38], 0.05), seg([x + 0.6, 0.78], [x + 0.6, 0.38], 0.05), S2([[x - 0.5, 0.42], [x + 0.5, 0.42], [x + 0.5, 0.5], [x - 0.5, 0.5]]));
      sil(bg, bp, [...recl(x - 0.35, 0.86, 1), ...recl(x + 0.15, 0.86, 1)], { pal: 'red', tone: 'hi', name: "Una pareja en un banquete, reclinada", d: 0.06 });
    }
    sil(rg, bp, [...couch, ...person(-0.8, 0.4, 1.2, { dir: 1, arms: [[1.2, 0.2], [0.2, 0]] }), ...person(0.8, 0.4, 1.2, { dir: -1, arms: [[1.2, 0.2], [0.2, 0]] })], { pal: 'paper', name: "Divanes (klinai), mesas y sirvientes con vino", d: 0.04 });
    const dg = asm('dancers', root, { title: "Bailarines y músicos", sub: "en los muros laterales, entre árboles y aves" });
    const dancers = [];
    for (const sx of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(X + sx * (W / 2 - 0.1), 0, 0); w.rotation.y = -sx * Math.PI / 2; root.add(w); const wp = { group: w, w: 1, h: 1 };
      sil(rg, wp, [-1.5, -0.5, 0.5, 1.5].flatMap(z => [seg([z, 0.35], [z + 0.05, 1.9], 0.05, 0.02), circ(z + 0.05, 1.75, 0.18, 0.28), circ(z + 0.25, 2.0, 0.05)]), { pal: 'dark', name: "Árboles delgados con aves", d: 0.02 });
      for (let i = 0; i < 4; i++) {
        const z = -1.0 + 0.95 * i, music = i % 2, m = sil(dg, wp, [...person(z, 0.38, 1.45, { dir: sx, stride: 0.9, dress: 'robe', arms: music ? [[1.2, 0.6], [1.1, 0.4]] : [[2.5, 0.5], [-2.0, -0.6]] }),
          ...(music ? (sx > 0 ? [circ(z + sx * 0.32, 1.25, 0.12, 0.16)] : [seg([z + sx * 0.12, 1.4], [z + sx * 0.45, 1.15], 0.025), seg([z + sx * 0.12, 1.38], [z + sx * 0.45, 1.3], 0.025)]) : [])],
          { pal: 'blue', name: music ? (sx > 0 ? "Un músico con lira" : "Un músico con la doble flauta") : "Un bailarín", d: 0.05 });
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
    const kg = asm('krater', g0, { title: work(33).title, sub: `${work(33).medium} · ${M.KRATER.cm} cm de alto` });
    const body = part(kg, new THREE.LatheGeometry(prof, 48), { pal: 'dark', tone: 'mid', name: "Barniz negro: el fondo está pintado y las figuras quedan del color de la arcilla" });
    body.material = shadeMat('dark').clone(); body.material.side = THREE.DoubleSide;
    part(kg, new THREE.TorusGeometry(0.88, 0.035, 6, 48).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Banda de palmetas donde la copa se une con la pared", pos: [0, 0.84, 0] });
    for (const sx of [-1, 1]) part(kg, new THREE.TorusGeometry(0.26, 0.05, 8, 20, Math.PI), { pal: 'dark', tone: 'mid', name: "Asa, colocada en la parte baja de la copa", pos: [sx * 0.88, 0.62, 0], rot: [0, Math.PI / 2, 0] });
    const rAt = v => { for (let i = 1; i < prof.length; i++) if (v <= prof[i].y) { const a = prof[i - 1], b = prof[i]; return a.x + (b.x - a.x) * (v - a.y) / (b.y - a.y); } return prof[prof.length - 1].x; };
    const slope = Math.atan((1.52 - 0.93) / (2.88 - 0.86));
    const gg = asm('grounds', g0, { title: "Líneas de suelo a distintas alturas", sub: "figuras que suben y bajan por una ladera: espacio, no una sola fila" });
    const fg = asm('kfigures', g0, { title: "Las figuras", sub: "Apolo y Artemisa disparando contra los hijos de Níobe" });
    const figGeo = (o, hh) => { const g = new THREE.ExtrudeGeometry(person(0, 0, hh, o), { depth: 0.03, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.015); return g; };
    const poses = [{ dir: 1, arms: [[1.6, 0], [1.4, 0.3]], dress: 'robe' }, { dir: -1, kneel: true, dress: 'nude', arms: [[2.3, 0.5], [0.3, 0]] }, { dir: 1, arms: [[0.4, 0.2], [-0.4, 0]], dress: 'nude' }, { dir: -1, stride: 0.9, arms: [[1.5, 0.2], [-0.8, 0]], dress: 'robe' }];
    for (let j = 0; j < M.KRATER.grounds; j++) {
      const v = 1.3 + 0.36 * j - (j % 2) * 0.18, r = rAt(v) + 0.02, a0 = j * 1.55;
      part(gg, new THREE.TorusGeometry(r, 0.03, 6, 30, 1.0).rotateX(Math.PI / 2).rotateY(a0 + 1.0), { pal: 'red', tone: 'hi', name: "Una línea de suelo", pos: [0, v, 0] });
      for (let i = 0; i < 3; i++) {
        const a = a0 + 0.12 + 0.36 * i, hh = 0.75, rr = rAt(v + hh / 2) + 0.03;
        const m = part(fg, figGeo(poses[(i + j) % 4], hh), { pal: 'paper', tone: 'mid', name: "Una figura, reservada en la arcilla roja", pos: [rr * Math.cos(a), v, -rr * Math.sin(a)] });
        m.rotation.set(0, a + Math.PI / 2, 0); m.rotateX(slope);
      }
    }
    labels.push(mark("líneas de suelo", () => V(X + 2.0, Hk * 0.8, 0)), mark("fondo negro", () => V(X - 2.0, Hk * 0.3, 0), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'krater'); });
  }

  // ---------- 2.1 the Grave stele of Hegeso: a seated woman, her maid, the necklace once painted between her fingers ----------
  // the Athens stele's layout (about 1.58 × 0.97 m): a naiskos of two pilasters (antae) and a pediment; the maid standing
  // on the left holding the open jewel box; Hegeso on the right on a klismos chair, feet on a footstool, a veil over her
  // head, lifting the (painted) necklace and looking at it; both heads at one height (isocephaly)
  {
    const X = ST.hegeso;
    const pan = panel(root, { at: [X, 0, 0], w: 2.2, h: 2.75, frame: 0, pal: 'base', name: "Losa de mármol" });
    const L = (u, v) => uv(pan, u, v);
    const fr = asm('frame', root, { title: "El naiskos", sub: "una pequeña fachada de templo que enmarca la escena" });
    for (const sx of [-1, 1]) { part(fr, box(0.26, 2.75, 0.42, 0.02), { pal: 'paper', tone: 'mid', name: "Pilastra (anta)", pos: [X + sx * 1.23, 1.375, 0.14] }); part(fr, box(0.34, 0.12, 0.48, 0.02), { pal: 'paper', tone: 'mid', name: "Capitel de la pilastra", pos: [X + sx * 1.23, 2.69, 0.15] }); }
    part(fr, box(2.84, 0.24, 0.46, 0.02), { pal: 'paper', tone: 'mid', name: "Arquitrabe", pos: [X, 2.87, 0.14] });
    gable(fr, { at: [X, 2.99, 0.14], w: 2.94, d: 0.46, h: 0.5, pal: 'paper', name: "Frontón (su nombre está inscrito en el arquitrabe, debajo)" });
    for (const sx of [-1, 0, 1]) part(fr, box(0.2, 0.2, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "Base del acroterio", pos: [X + sx * 1.37, sx ? 3.09 : 3.58, 0.14] });
    part(fr, box(2.84, 0.1, 0.46, 0.02), { pal: 'paper', tone: 'lo', name: "Línea de base (la base del naiskos)", pos: [X, 0.05, 0.14] });
    const hg = asm('hegeso', root, { title: "Hegeso", sub: "sentada, mirando la joya que ha tomado de la caja" });
    const heg = person(...L(0.66, 0.04), 2.45, { dir: -1, sit: true, dress: 'robe', arms: [[1.0, 1.5], [0.7, 1.3]] });
    // the klismos: curving legs splayed fore and aft, a curved back rail; the footstool; the veil falling behind her head
    const [hx, hy] = heg.head;
    sil(hg, pan, [...heg, S2([[hx + 0.02, hy + 0.2], [hx + 0.28, hy - 0.05], [hx + 0.3, hy - 0.9], [hx + 0.14, hy - 0.95], [hx + 0.12, hy - 0.1]]),
      seg(L(0.62, 0.3), L(0.86, 0.3), 0.07), seg(L(0.64, 0.29), L(0.58, 0.05), 0.05, 0.035), seg(L(0.84, 0.29), L(0.92, 0.05), 0.05, 0.035), seg(L(0.85, 0.3), L(0.9, 0.52), 0.05),
      S2([L(0.36, 0.05), L(0.5, 0.05), L(0.5, 0.09), L(0.36, 0.09)])], { pal: 'red', tone: 'hi', name: "Hegeso, sentada en una silla klismos, con los pies sobre un escabel", d: 0.14 });
    const mg = asm('maid', root, { title: "La criada", sub: "de pie, sosteniendo el joyero abierto" });
    const maid = person(...L(0.17, 0.04), 2.3, { dir: 1, stride: 0.15, dress: 'robe', arms: [[0.7, 0.9], [0.55, 1.0]] });
    sil(mg, pan, [...maid, S2([[maid.hands[0][0] - 0.06, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] - 0.04], [maid.hands[0][0] + 0.2, maid.hands[0][1] + 0.12], [maid.hands[0][0] - 0.06, maid.hands[0][1] + 0.12]])], { pal: 'blue', name: "La criada, sosteniendo la caja abierta", d: 0.12 });
    const ng = asm('necklace', root, { title: "El collar", sub: "pintado, no tallado: la pintura se ha perdido" });
    const at = W3(pan, heg.hands[0], 0.3);
    const nk = own(part(ng, new THREE.TorusGeometry(0.08, 0.018, 8, 24), { pal: 'red', tone: 'hi', name: "El collar (antes pintado)", pos: at.toArray() })); nk.userData.home = null;
    const gaze = rod(ng, { r: 0.014, pal: 'red', name: "Su mirada, en la joya" }); gaze.userData.home = null; setRod(gaze, W3(pan, [hx - 0.06, hy], 0.3), at);
    labels.push(mark("Hegeso", () => pan.P(0.8, 0.86, 0.3)), mark('maid', () => pan.P(0.1, 0.92, 0.3)), mark("collar (antes pintado)", () => pan.P(0.42, 0.8, 0.4), 'axis'));
    ups.push(s => { const a = M.necklace(M.U(s, 'hegeso')); alpha(nk, a); gaze.visible = a > 0.3; });
  }

  // ---------- 2.1 the Great Altar of Pergamon: a frieze round the base, its giants climbing out onto the stairs ----------
  {
    const X = ST.pergamon, Wd = 7, Dp = 6, H = 1.1;
    ground(root, { at: [X, 0, 0], w: 10, d: 9, name: "Suelo" });
    const ag = asm('altar', root, { title: "El altar", sub: "una plataforma con una columnata jónica alrededor de la parte superior, con la escalera tallada en su frente" });
    part(ag, box(Wd, H, Dp - 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "La plataforma", pos: [X, H / 2, -1.1] });
    for (const sx of [-1, 1]) part(ag, box(1.6, H, 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "Un ala de la plataforma", pos: [X + sx * (Wd / 2 - 0.8), H / 2, Dp / 2 - 1.1] });
    for (let i = 0; i < 8; i++) part(ag, box(Wd - 3.2, H * (i + 1) / 8, 0.28, 0.01), { pal: 'base', tone: 'lo', name: "La gran escalera", pos: [X, H * (i + 1) / 16, Dp / 2 - 0.14 - 0.28 * (7 - i)] });
    colonnade(ag, 12, { x0: X - Wd / 2 + 0.2, x1: X + Wd / 2 - 0.2, z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "Columna jónica" });
    for (const sx of [-1, 1]) colonnade(ag, 6, { x0: X + sx * (Wd / 2 - 0.2), x1: X + sx * (Wd / 2 - 0.2), z: -Dp / 2 + 0.25, y: H, h: 0.8, r: 0.06, order: 'ionic', name: "Columna jónica" }).forEach((c, i) => { c.position.z = -Dp / 2 + 0.25 + i * (Dp - 0.5) / 5; });
    const fg = asm('frieze', root, { title: "El friso de la Gigantomaquia", sub: `dioses contra gigantes, de unos ${M.PERG.frieze} m de largo y ${M.PERG.fh} m de alto` });
    part(fg, box(Wd + 0.04, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "Friso: dioses que luchan contra gigantes", pos: [X, H * 0.5, -Dp / 2 - 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.05, H * 0.7, Dp, 0.01), { pal: 'red', tone: 'hi', name: "Friso: dioses que luchan contra gigantes", pos: [X + sx * (Wd / 2 + 0.02), H * 0.5, 0] }); part(fg, box(1.6, H * 0.7, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "Friso: dioses que luchan contra gigantes", pos: [X + sx * (Wd / 2 - 0.8), H * 0.5, Dp / 2 + 0.02] }); }
    const gg = asm('giants', root, { title: "Fuera del marco", sub: "los gigantes se arrastran del friso a los escalones que sube el visitante" });
    const giants = [0, 1, 2].map(i => { const p = pawn(gg, { pal: 'blue', name: "Un gigante, que se arrastra escaleras arriba", s: 1.5 }); p.traverse(o => o.userData && (o.userData.home = null)); return { p, i }; });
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
    const pan = panel(root, { at: [X, 0.3, 0], w, h, frame: 0.12, pal: 'board', name: "Mosaico de piso (mostrado en vertical)" });
    const L = (u, v) => uv(pan, u, v);
    const tg = asm('tiles', root, { title: "Teselas", sub: `${M.MOSAIC.tesserae} piedras pequeñas, colocadas en mortero` });
    const C = M.MOSAIC.cols, R = M.MOSAIC.rows, inst = new THREE.InstancedMesh(box(w / C * 0.86, h / R * 0.86, 0.05, 0.005), shadeMat('base'), C * R);
    inst.userData = { tone: 0.2, baseTone: 0.2, part: "Teselas (piedra cortada, colocada una por una)", home: null, ex: V() }; tg.add(inst);
    const mat4 = new THREE.Matrix4(), cells = [];
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) cells.push(pan.P((i + 0.5) / C, (j + 0.5) / R, 0.02));
    const o = { lift: 0.1, d: 0.06 };
    const sp = asm('spears', root, { title: "Las lanzas", sub: "Lanzas persas contra el cielo: el momento de la retirada" });
    const scene = [
      sil(sp, pan, [seg(L(0.33, 0.55), L(0.31, 0.98), 0.07, 0.04), seg(L(0.32, 0.8), L(0.25, 0.95), 0.03), seg(L(0.32, 0.86), L(0.4, 0.97), 0.03)], { ...o, pal: 'dark', name: "Un árbol sin hojas" }),
      sil(sp, pan, [0.44, 0.5, 0.55, 0.6, 0.64, 0.69].map((u0, i) => seg(L(u0, 0.5), L(u0 + 0.16 - 0.02 * i, 0.99), 0.022)), { ...o, pal: 'ink', name: "Lanzas (sarisas), levantadas mientras los persas dan la vuelta" }),
      sil(sp, pan, [circ(...L(0.5, 0.26), 0.36, 0.42), seg(L(0.5, 0.3), L(0.5, 0.55), 0.3, 0.2), circ(...L(0.5, 0.58), 0.12, 0.16), seg(L(0.46, 0.16), L(0.45, 0.04), 0.08), seg(L(0.54, 0.16), L(0.55, 0.04), 0.08)], { ...o, pal: 'dark', name: "Un caballo visto desde atrás, en escorzo" }),
      sil(sp, pan, [S2([L(0.36, 0.04), L(0.6, 0.04), L(0.58, 0.12), L(0.4, 0.14)]), circ(...L(0.38, 0.14), 0.1), circ(...L(0.62, 0.12), 0.1), seg(L(0.62, 0.1), L(0.68, 0.04), 0.08)], { ...o, pal: 'paper', name: "Persas caídos; uno ve su rostro reflejado en un escudo" }),
      sil(sp, pan, [...horse(...L(0.82, 0.08), 1.05, { dir: 1, stride: 0.9 }), ...horse(...L(0.88, 0.1), 1.0, { dir: 1, stride: 0.6 }), ...person(...L(0.7, 0.42), 0.9, { dir: 1, dress: 'robe', arms: [[2.2, 0.4], [0.8, 0.3]] })], { ...o, pal: 'paper', name: "Los caballos del carro y el conductor que los azota para huir" }),
    ];
    const ag = asm('alexander', root, { title: "Alejandro", sub: "que carga desde la izquierda, con la cabeza descubierta" });
    const alex = [sil(ag, pan, [...horse(...L(0.16, 0.1), 1.2, { dir: 1, rear: 0.25, stride: 0.7 }), ...person(...L(0.16, 0.5), 0.95, { dir: 1, sit: true, arms: [[1.6, 0.0], [0.6, 0.6]] })], { ...o, pal: 'red', tone: 'hi', name: "Alejandro, sobre Bucéfalo", d: 0.08 }),
      sil(ag, pan, [seg(L(0.22, 0.6), L(0.38, 0.47), 0.03), circ(...L(0.38, 0.45), 0.09, 0.14)], { ...o, pal: 'red', tone: 'hi', name: "La lanza de Alejandro, atravesando a un persa" })];
    const charge = guide(ag, pan, [0.05, 0.42], [0.42, 0.56], { pal: 'red', r: 0.04, name: "La carga de Alejandro" });
    const dg = asm('darius', root, { title: "Darío III", sub: "en su carro, que se vuelve mientras su conductor huye" });
    const dar = [sil(dg, pan, [...person(...L(0.62, 0.44), 1.0, { dir: -1, dress: 'robe', arms: [[1.6, 0.1], [0.2, 0.2]], crown: 'cap' }), S2([L(0.56, 0.42), L(0.74, 0.42), L(0.74, 0.58), L(0.56, 0.58)]), circ(...L(0.66, 0.42), 0.32)], { ...o, pal: 'blue', name: "Darío III en su carro", d: 0.08 })];
    const gaze = guide(dg, pan, [0.61, 0.79], [0.3, 0.68], { pal: 'blue', r: 0.03, name: "La mirada de Darío hacia atrás, con el brazo extendido" });
    labels.push(mark("Alejandro", () => pan.P(0.16, 0.86, 0.2)), mark("Darío", () => pan.P(0.66, 0.92, 0.2)), mark("caballo en escorzo", () => pan.P(0.5, -0.08, 0.3), 'axis'));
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
    const bg = asm('boxer', g0, { title: work(41).title, sub: `${work(41).medium} · ${M.BOXER.m} m de alto` });
    part(bg, box(1.2, 0.9, 1.0, 0.1), { pal: 'base', tone: 'lo', name: "Asiento de roca", pos: [0, 0.45, -0.3] });
    const m = mannequin(bg, { at: [0, -0.15, 0], s: 2.6, name: "Boxeador" }); flesh(m, { name: "Boxeador", hair: true });
    pose(m, { sit: 1, armL: 0.7, armR: 0.7, foreL: 0.2, foreR: 0.2, lean: 0 });
    m.chest.rotation.x = 0.35;
    paint(m.neck, 'red');
    const gg = asm('gloves', g0, { title: "Los guantes (cesto)", sub: "correas de cuero enrolladas en las manos" });
    const gloves = m.arms.map(a => { const gl = part(a.el, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'blue', tone: 'hi', name: "Guante de boxeo (correas de cuero)", pos: [0, -0.4, 0] }); gl.userData.home = null; return gl; });
    labels.push(mark("la cabeza se vuelve hacia arriba", () => m.neck.getWorldPosition(T1).add(V(0.2, 0.6, 0.3))), mark('gloves', () => gloves[1].getWorldPosition(T2).add(V(0.5, -0.2, 0.3))));
    ups.push(s => { const u = M.U(s, 'boxer'), b = M.boxerHead(u); m.neck.rotation.set(-0.7 * b, 0.9 * b, 0); g0.rotation.y = 0.3 * Math.sin(TAU * u); });
  }

  // ---------- 2.1 the Pantheon: the rotunda cut open, the sphere that fits it, the sun through the oculus ----------
  // the building's parts (MacDonald): a portico of 16 granite columns (8 across the front, then two rows of 4 behind making
  // three aisles) under an entablature and pediment; a tall intermediate block joining it to the rotunda; the rotunda's
  // drum walls about 6 m thick, stepped rings on the outside of the dome; inside, 5 rings of 28 coffers and the oculus
  {
    const X = ST.pantheon, R = M.PAN.d / 20, oc = Math.asin(M.PAN.oculus / M.PAN.d), Tw = 0.3;
    ground(root, { at: [X - 1.5, 0, 0], w: 11, d: 8, name: "Suelo" });
    const rg = asm('rotunda', root, { title: "La rotonda", sub: `concreto, ${M.PAN.d} m de diámetro y ${M.PAN.d} m de alto (abierta en corte)` });
    const dbl = (g, nm, pal = 'paper') => { const m = part(rg, g, { pal, tone: 'mid', name: nm }); m.material = shadeMat(pal).clone(); m.material.side = THREE.DoubleSide; return m; };
    // the back half: drum (inner and outer faces, the cut wall between), dome, exterior step-rings
    dbl(new THREE.CylinderGeometry(R, R, R, 48, 1, true, Math.PI / 2, Math.PI), "El tambor (cara interior)").position.set(X, R / 2, 0);
    dbl(new THREE.CylinderGeometry(R + Tw, R + Tw, R * 1.05, 48, 1, true, Math.PI / 2, Math.PI), "El muro del tambor (de unos 6 m de grosor, cara exterior)").position.set(X, R * 0.525, 0);
    for (const sx of [-1, 1]) part(rg, box(Tw, R * 1.05, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "Corte a través del muro del tambor", pos: [X + sx * (R + Tw / 2), R * 0.525, 0] });
    dbl(new THREE.SphereGeometry(R, 48, 24, Math.PI, Math.PI, oc, Math.PI / 2 - oc), "La cúpula, artesonada, con el óculo abierto en lo alto").position.set(X, R, 0);
    for (let i = 0; i < 3; i++) dbl(new THREE.CylinderGeometry(R + Tw - 0.12 * (i + 1), R + Tw - 0.12 * i, 0.16, 48, 1, false, Math.PI / 2, Math.PI), "Anillo escalonado en el exterior de la cúpula (el peso se concentra en los riñones)").position.set(X, R * 1.05 + 0.08 + 0.16 * i, 0);
    part(rg, new THREE.TorusGeometry(R + Tw + 0.02, 0.05, 6, 48, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI), { pal: 'paper', tone: 'mid', name: "Cornisa del tambor", pos: [X, R * 0.55, 0] });
    // the coffers: 5 rings of 28 round the whole dome (half shown), each a sunken box, shrinking toward the top
    const cof = []; for (let r = 0; r < M.PAN.rings; r++) for (let j = 0; j < M.PAN.coffers / 2; j++) cof.push([r, j]);
    const ci = new THREE.InstancedMesh(box(1, 1, 0.08, 0.01), shadeMat('base'), cof.length);
    ci.userData = { tone: 0.4, baseTone: 0.4, part: `Casetones: ${M.PAN.rings} anillos de ${M.PAN.coffers}`, home: null, ex: V() }; rg.add(ci);
    const C0 = V(X, R, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), Sc = V();
    cof.forEach(([r, j], n) => {
      const el = 0.1 + r * 0.17, az = Math.PI + Math.PI * (j + 0.5) / (M.PAN.coffers / 2), rr = R * 0.97;
      const p = V(X + rr * Math.cos(el) * Math.cos(az), R + rr * Math.sin(el), rr * Math.cos(el) * Math.sin(az));
      q.setFromRotationMatrix(m4.lookAt(C0, p, UP)); const w = 2 * Math.PI * R * Math.cos(el) / M.PAN.coffers * 0.7;
      m4.compose(p, q, Sc.set(w, R * 0.12, 1)); ci.setMatrixAt(n, m4);
    });
    part(rg, box(2 * R + 2 * Tw + 0.2, 0.12, 0.3, 0.02), { pal: 'base', tone: 'lo', name: "Línea de sección (el corte)", pos: [X, 0.06, 0] });
    const pg = asm('portico', root, { title: "El pórtico", sub: `${M.PAN.cols} columnas de granito, ${M.PAN.front} en el frente, bajo un frontón` });
    const px = X - R - 2.6, ch = 1.5;
    part(pg, box(2.6, 0.18, 3.8, 0.02), { pal: 'paper', tone: 'mid', name: "Escalones y podio del pórtico", pos: [px + 0.5, 0.09, 0] });
    for (let i = 0; i < M.PAN.front; i++) column(pg, { at: [px - 0.6, 0.18, -1.6 + 3.2 * i / (M.PAN.front - 1)], h: ch, r: 0.09, order: 'corinthian', name: "Columna de granito (corintia)" });
    for (const zz of [-1.6, -0.69, 0.69, 1.6]) for (const xx of [0.25, 1.0]) column(pg, { at: [px + xx, 0.18, zz], h: ch, r: 0.09, order: 'corinthian', name: "Columna de granito (corintia)" });
    part(pg, box(2.2, 0.28, 3.7, 0.02), { pal: 'paper', tone: 'mid', name: "Entablamento (la inscripción que nombra a Agripa)", pos: [px + 0.3, 0.18 + ch + 0.14, 0] });
    gable(pg, { at: [px + 0.3, 0.18 + ch + 0.28, 0], w: 3.7, d: 2.2, h: 0.55, pal: 'paper', name: "Frontón" }).rotation.y = Math.PI / 2;
    part(pg, box(0.9, 2.6, 4.0, 0.02), { pal: 'paper', tone: 'mid', name: "Bloque intermedio que une el pórtico con la rotonda", pos: [X - R - 0.9, 1.3, 0] });
    const sg = asm('sphere', root, { title: "La esfera que cabe", sub: "tan ancha como alta es la rotonda: toca el piso y la cúpula" });
    part(sg, new THREE.SphereGeometry(R * 0.995, 40, 24), { pal: 'red', tone: 'hi', name: "Una esfera imaginaria, de 43.3 m de diámetro", pos: [X, R, 0], mat: shadeMat('red', { opacity: 0.22 }) });
    const lg = asm('sun', root, { title: "El sol por el óculo", sub: `el óculo, de unos ${M.PAN.oculus} m de diámetro: un disco de luz que se mueve a lo largo del día` });
    const beam = rod(lg, { r: M.PAN.oculus / 40, pal: 'blue', name: "Luz del sol por el óculo" }); beam.material = shadeMat('blue', { opacity: 0.35 }); beam.userData.home = null;
    const spot = part(lg, cyl(M.PAN.oculus / 40 * 1.4, 0.04, 24), { pal: 'blue', tone: 'hi', name: "Mancha de luz solar" }); spot.userData.home = null;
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
    const cg = asm('chest', root, { title: "El sarcófago", sub: `mármol, ${M.LUDO.m} m de alto; hallado ${M.LUDO.found}` });
    part(cg, box(W, H, D, 0.03), { pal: 'paper', tone: 'mid', name: "El cofre de mármol", pos: [X, y0 + H / 2, 0] });
    part(cg, box(W + 0.12, 0.14, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Moldura en la base", pos: [X, y0 + 0.07, 0] });
    part(cg, box(W + 0.12, 0.12, D + 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Moldura en el borde", pos: [X, y0 + H - 0.06, 0] });
    const face = new THREE.Group(); face.position.set(X, y0, D / 2 - 0.03); root.add(face); const pan = { group: face, w: 1, h: 1 };
    const rgp = asm('romans', root, { title: "Soldados romanos", sub: "arriba: con armadura, en control" }), bgp = asm('barbarians', root, { title: "Bárbaros (godos)", sub: "abajo: barbados, cayendo, pisoteados" });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    // three layers: back (shallow), middle, front (deep, highest relief); each figure a separate piece so the crowd builds up
    const figs = [];
    for (let layer = 0; layer < 3; layer++) for (let i = 0; i < 12; i++) {
      const low = rand() < 0.5 - 0.12 * (2 - layer), x = -W / 2 + 0.3 + (i + 0.5 * rand()) * (W - 0.6) / 12, y = low ? 0.12 + rand() * 0.55 : 1.05 + rand() * 0.8, h = 0.75 + 0.35 * rand();
      if (Math.abs(x) < 0.5 && y > 1.2) continue;
      const shapes = low ? person(x, y - 0.1, h, { dir: rand() < 0.5 ? 1 : -1, kneel: rand() < 0.5, dress: 'nude', arms: [[2.4 * rand() - 0.6, 1.2 * rand()], [1.5 * rand(), 0.6]] })
        : rand() < 0.3 ? [...horse(x, y - 0.3, h * 0.7, { dir: rand() < 0.5 ? 1 : -1, rear: 0.5 * rand() }), ...person(x, y + 0.05, h * 0.6, { dir: 1, sit: true, arms: [[1.7, 0.2], [0.5, 0.5]] })]
          : person(x, y - 0.25, h, { dir: rand() < 0.6 ? 1 : -1, arms: [[1.6 + rand(), 0.3], [0.8 * rand(), 0.9]], crown: 'cap' });
      const m = sil(low ? bgp : rgp, pan, shapes, { pal: low ? 'blue' : 'base', name: low ? "Un bárbaro, que cae" : "Un soldado romano (con casco) o jinete", d: 0.08 + 0.1 * layer, lift: 0.03 + 0.12 * layer });
      m.rotation.z = (rand() - 0.5) * (low ? 0.9 : 0.3); m.userData.home = null; figs.push({ m, t: figs.length });
    }
    figs.forEach(f => { f.t /= figs.length; });
    const gg = asm('general', root, { title: "El general", sub: "arriba al centro, con la cabeza descubierta y el brazo extendido: sereno en el caos" });
    const gen = sil(gg, pan, [...horse(0, 1.3, 0.75, { dir: 1, rear: 0.2 }), ...person(0.05, 1.68, 0.85, { dir: 1, sit: true, arms: [[2.2, -0.2], [0.4, 0.6]] })], { pal: 'red', tone: 'hi', name: "El general a caballo (con una X tallada en la frente), con el brazo extendido", d: 0.18, lift: 0.4 }); gen.userData.home = null;
    labels.push(mark('general', () => V(X, y0 + H + 0.45, D / 2)), mark('barbarians', () => V(X + W / 2 + 0.5, 0.6, D / 2), 'axis'), mark("Romanos", () => V(X - W / 2 - 0.5, 2.0, D / 2), 'axis'));
    ups.push(s => { const c = M.crowd(M.U(s, 'ludovisi')); for (const { m, t } of figs) grow(m, smooth(t * 0.8, t * 0.8 + 0.2, c)); grow(gen, smooth(0.85, 1, c)); });
  }

  // ---------- 2.2 the Anavysos Kouros: the Egyptian stride, freed from the block ----------
  // the Athens figure (1.94 m): nude, broad-shouldered and narrow-waisted, heavy rounded thighs, the left foot forward,
  // arms close to the sides with closed fists, long beaded hair down the back, the Archaic smile; no back slab
  {
    const X = ST.kouros, g0 = turntable(root, X, { r: 1.3 });
    const kg = asm('kouros', g0, { title: work(27).title, sub: `${work(27).medium} · de unos ${M.KOUROS.m} m de altura` });
    const m = mannequin(kg, { s: 3, name: "Kuros" }); pose(m, {}); stepLeft(m, 0.24); m.arms.forEach(a => a.sh.rotation.x = 0.04);
    flesh(m, { name: "Kuros", hair: true }); const k = m.k;
    part(m.neck, box(0.24 * k, 0.32 * k, 0.07 * k, 0.03 * k), { pal: 'paper', tone: 'mid', name: "Cabello con cuentas, que cae por la espalda", pos: [0, 0.0, -0.09 * k] }).userData.home = null;
    for (let i = 0; i < 6; i++) part(m.neck, cyl(0.012 * k, 0.24 * k, 6).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "Hilera de cuentas del cabello", pos: [0, (0.12 - 0.05 * i) * k, -0.13 * k] }).userData.home = null;
    for (const l of m.legs) part(l.hip, new THREE.SphereGeometry(0.075 * k, 14, 10).scale(1, 2.2, 1.1), { pal: 'paper', tone: 'mid', name: "Muslo (pesado, redondeado)", pos: [0, -0.2 * k, 0.01 * k] }).userData.home = null;
    paint(m.group, 'red');
    const bg = asm('block', g0, { title: "El bloque", sub: "Las estatuas egipcias siguen unidas a la piedra; el kuros se sostiene libre" });
    const blkm = part(bg, box(1.1, 3.1, 1.0, 0.04), { pal: 'blue', tone: 'mid', name: "El bloque (como Micerino está sujeto al suyo)", pos: [0, 1.55, 0], mat: shadeMat('blue', { opacity: 0.3 }).clone() });
    blkm.userData.home = null;
    labels.push(mark("pie izquierdo adelantado", () => m.legs[1].knee.getWorldPosition(T1).add(V(0.7, -0.3, 0.3))), mark("el bloque", () => V(X - 0.9, 3.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'kouros'); g0.rotation.y = 0.5 * Math.sin(TAU * u); alpha(blkm, 0.3 * M.blockU(u)); });
  }

  // ---------- 2.2 the Doryphoros: contrapposto, the hips and shoulders tilting opposite ways; the Canon's measure ----------
  {
    const X = ST.doryphoros, g0 = turntable(root, X, { r: 1.3 }), s3 = 3;
    const dg = asm('dory', g0, { title: work(34).title, sub: `${work(34).artist} · copia romana de ${M.DORY.m} m de alto` });
    const m = mannequin(dg, { s: s3, name: "Doríforo" }); flesh(m, { name: "Doríforo", hair: true });
    const spear = rod(dg, { r: 0.025, pal: 'dark', name: "Lanza (perdida; sostenida en la mano izquierda)" }); spear.userData.home = null;
    const hg = asm('hips', root, { title: "La línea de las caderas", sub: "inclinada: el peso sobre la pierna derecha, la izquierda relajada" });
    const sg = asm('shoulders', root, { title: "La línea de los hombros", sub: "inclinada en sentido contrario: contrapposto" });
    const hip = rod(hg, { r: 0.035, pal: 'red', name: "Línea por las caderas" }), sho = rod(sg, { r: 0.035, pal: 'blue', name: "Línea por los hombros" });
    hip.userData.home = sho.userData.home = null;
    const cg = asm('canon', root, { title: "El Canon", sub: `cada parte en proporción: la cabeza mide cerca de 1/${M.DORY.heads} de la altura` });
    for (let i = 0; i < M.DORY.heads; i++) part(cg, box(0.12, s3 / M.DORY.heads * 0.96, 0.12, 0.01), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: `Una altura de cabeza (${i + 1} de ${M.DORY.heads})`, pos: [X + 1.6, 0.2 + s3 / M.DORY.heads * (i + 0.5), 0] });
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
    const ag = asm('augustus', g0, { title: work(43).title, sub: `${work(43).medium} · ${M.AUG.m} m de alto` });
    const m = mannequin(ag, { s: 3, name: "Augusto" }); flesh(m, { name: "Augusto", hair: true });
    // the cuirass over the chest, its leather flaps (pteruges) below, and the general's cloak wrapped round the hips and over the left arm
    { const k = m.k, P = (j, geo, nm, pos) => { part(j, geo, { pal: 'base', tone: 'mid', name: nm, pos }).userData.home = null; };
      P(m.chest, cyl(0.17 * k, 0.5 * k, 22, 0.24 * k).scale(1, 1, 0.66), "Coraza: en ella los partos devuelven los estandartes romanos", [0, 0.27 * k, 0.005 * k]);
      P(m.pelvis, cyl(0.25 * k, 0.24 * k, 22, 0.19 * k).scale(1, 1, 0.8), "Tiras de cuero (pteruges) bajo la coraza", [0, -0.1 * k, 0]);
      P(m.pelvis, new THREE.TorusGeometry(0.2 * k, 0.06 * k, 8, 24).rotateX(Math.PI / 2).scale(1, 1, 0.8), "Capa (paludamentum) enrollada en las caderas", [0, 0.04 * k, 0]);
      P(m.arms[1].el, box(0.14 * k, 0.5 * k, 0.1 * k, 0.03 * k), "Capa que cuelga sobre el antebrazo izquierdo", [0.03 * k, -0.3 * k, 0]); }
    pose(m, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armL: 2.3, foreL: 0.25, armR: 0.3, foreR: 1.2 });
    paint(m.arms[0].sh, 'red');
    part(ag, box(0.22, 0.5, 0.22, 0.04), { pal: 'base', tone: 'mid', name: "Cupido sobre un delfín (Venus, la ancestro divina de la familia)", pos: [-0.42, 0.45, 0.1] });
    const gg = asm('ghost', g0, { title: "El Doríforo", sub: "La postura y las proporciones de Policleto, tomadas en préstamo" });
    const gh = mannequin(gg, { s: 3, name: "Doríforo (el modelo)" }); flesh(gh, { name: "Doríforo (el modelo)" }); pose(gh, { hip: M.HIP, shoulder: -M.HIP, lean: 0.03, armR: 0.3, foreR: 1.2 });
    const gm = paint(gh.group, 'blue', 0.3);
    labels.push(mark("brazo levantado", () => m.arms[0].el.getWorldPosition(T1).add(V(-0.3, 0.7, 0.3))), mark("El Doríforo debajo", () => V(X + 1.2, 1.0, 0.4), 'axis'), mark("Cupido", () => V(X - 0.9, 0.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'augustus'); g0.rotation.y = 0.4 * Math.sin(TAU * u); const a = M.ghostU(u); gm.uniforms.uOpacity.value = 0.32 * a; gh.group.visible = a > 0.02; });
  }

  // ---------- 2.2 the Colosseum: four storeys of arches and orders rising, cut open on the concrete vaults ----------
  // the outer wall as it stands on the north side: 80 arches a storey on the lower three, framed by Tuscan, Ionic and
  // Corinthian half-columns under continuous entablatures, then the solid attic with Corinthian pilasters and small
  // windows. The near half is cut down to the ground storey, opening the structure: radial walls carrying ring vaults
  // (red), and over them, on the far half, the seating (cavea) in three tiers down to the arena
  {
    const X = ST.colosseum, k = 0.06, A = M.COL.a / 2 * k, B = M.COL.b / 2 * k, n = M.COL.arches, bay = 32.6 / n;
    ground(root, { at: [X, 0, 0], w: 14, d: 12, name: "Suelo" });
    part(root, cyl(1, 0.06, 64).scale(A * 0.45, 1, B * 0.4), { pal: 'board', tone: 'lo', name: "El piso de la arena (sobre el hipogeo)", pos: [X, 0.03, 0] });
    const sg = asm('storeys', root, { title: "Los cuatro pisos", sub: `${M.COL.arches} arcos alrededor de cada uno; los órdenes griegos apilados como decoración` });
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
        ring(g, archGeo(h * 0.86), 'paper', `Arcada del ${st.name.split(':')[0].toLowerCase()}`, i === 0 ? all : far, 0);
        ring(g, cyl(bay * 0.09, h * 0.86, 10), 'paper', `${order}`, (i === 0 ? all : far).map(t => t + Math.PI / n), h * 0.43, 0.27);
        const ent = new THREE.CylinderGeometry(1, 1, h * 0.14, 96, 1, true, i === 0 ? 0 : Math.PI / 2, i === 0 ? TAU : Math.PI).scale(A + 0.3, 1, B + 0.3);
        const em = part(g, ent, { pal: 'paper', tone: 'mid', name: `Entablamento sobre las ${st.name.split(':')[0].toLowerCase()}`, pos: [0, h * 0.93, 0] }); em.material = shadeMat('paper').clone(); em.material.side = THREE.DoubleSide;
      } else {
        const wall = new THREE.CylinderGeometry(1, 1, h, 64, 1, true, Math.PI / 2, Math.PI).scale(A + 0.27, 1, B + 0.27);
        const m = part(g, wall, { pal: 'paper', tone: 'mid', name: st.name, pos: [0, h / 2, 0] }); m.material = shadeMat('paper').clone(); m.material.side = THREE.DoubleSide;
        ring(g, box(bay * 0.18, h * 0.9, 0.06, 0.01), 'paper', "Pilastra corintia del ático", far.filter((_, j) => j % 2 === 0), h * 0.45, 0.3);
        ring(g, box(bay * 0.3, h * 0.2, 0.06, 0.01), 'dark', "Ventana pequeña del ático", far.filter((_, j) => j % 2 === 1), h * 0.55, 0.3);
      }
      levels.push({ g, h, y0 }); y0 += h;
    });
    // the seating, on the far half: three tiers rising from the arena wall to the attic
    const H3 = levels[2].y0 + levels[2].h, seats = [];
    [[0.5, 0.64, 0.12, 0.42], [0.64, 0.8, 0.42, 0.78], [0.8, 0.95, 0.78, 1.0]].forEach(([r0, r1, h0, h1], i) => {
      const c = new THREE.CylinderGeometry(r1, r0, (h1 - h0) * H3, 64, 1, true, Math.PI / 2, Math.PI).scale(A, 1, B);
      const m = part(sg, c, { pal: 'base', tone: 'mid', name: `Gradas, nivel ${i + 1} (mientras más alto, más bajo el rango)`, pos: [X, (h0 + h1) / 2 * H3, 0] }); m.material = shadeMat('base').clone(); m.material.side = THREE.DoubleSide; seats.push(m);
    });
    part(sg, new THREE.CylinderGeometry(0.5, 0.5, 0.12 * H3, 64, 1, true).scale(A, 1, B), { pal: 'paper', tone: 'mid', name: "Muro del podio alrededor de la arena", pos: [X, 0.06 * H3, 0] }).material.side = THREE.DoubleSide;
    const vg = asm('vaults', root, { title: "Bóvedas de concreto y muros radiales", sub: "bajo las gradas: la innovación romana que sostiene a la multitud" });
    const vaults = [];
    for (let j = 0; j < 24; j++) {
      const t = Math.PI * (j + 0.5) / 24, ci = Math.cos(t), si = Math.sin(t), r0 = 0.52;
      const m = part(vg, box(A * (1 - r0) * 0.95, H3 * 0.5, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "Muro radial que sostiene bóvedas de cañón de concreto (las gradas encima)" });
      m.position.set(X + (A * (1 + r0) / 2) * ci, H3 * 0.25, (B * (1 + r0) / 2) * si); m.rotation.y = -Math.atan2(B * si, A * ci); m.userData.home = null; vaults.push(m);
    }
    for (const f of [0.62, 0.8]) { const m = part(vg, new THREE.CylinderGeometry(1, 1, 0.1, 64, 1, true, -Math.PI / 2, Math.PI).scale(A * f, 1, B * f), { pal: 'red', tone: 'hi', name: "Corredor anular, con bóveda de cañón, alrededor del edificio", pos: [X, H3 * 0.42, 0] }); m.material = shadeMat('red').clone(); m.material.side = THREE.DoubleSide; m.userData.home = null; vaults.push(m); }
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
    ground(root, { at: [X, 0, 1], w: 16, d: 14, name: "El suelo desértico de Deir el-Bahari" });
    const cl = asm('cliff', root, { title: "El acantilado", sub: "el templo está construido en la roca que tiene detrás" });
    { const c = part(cl, new THREE.CylinderGeometry(9, 9.5, 4.2, 40, 1, true, Math.PI * 0.72, Math.PI * 0.56), { pal: 'base', tone: 'lo', name: "Acantilado de caliza que se curva alrededor de la bahía", pos: [X, 2.1, 3.8] }); c.material = shadeMat('base').clone(); c.material.side = THREE.DoubleSide; }
    part(cl, box(1.2, 1.4, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "El santuario de Amón, excavado en el acantilado", pos: [X, 2.7, -4.6] });
    const tg = asm('terraces', root, { title: `${M.HAT.terraces} terrazas`, sub: "cada una con una columnata de pilares cuadrados al frente" });
    const T = [{ y: 0.15, z: [1.5, 6], w: 13 }, { y: 1.1, z: [-1.5, 1.5], w: 11 }, { y: 2.0, z: [-4.2, -1.5], w: 9 }];
    const tiers = T.map((t, i) => {
      const g = new THREE.Group(); tg.add(g);
      part(g, box(t.w, t.y, t.z[0] - t.z[1] < 0 ? t.z[1] - t.z[0] : t.z[0] - t.z[1], 0.02), { pal: 'paper', tone: 'mid', name: `Terraza ${i + 1}`, pos: [X, t.y / 2, (t.z[0] + t.z[1]) / 2] });
      if (i > 0) for (let j = 0; j < 22; j++) { const x = X - t.w / 2 + 0.3 + j * (t.w - 0.6) / 21; if (Math.abs(x - X) < 0.6) continue; for (const dz of [0.25, 0.6]) part(g, box(0.18, t.y - T[i - 1].y, 0.18, 0.01), { pal: 'paper', tone: 'mid', name: dz < 0.5 ? "Pilar cuadrado de la columnata (hilera delantera)" : "Pilar cuadrado de la columnata (hilera trasera)", pos: [x, T[i - 1].y + (t.y - T[i - 1].y) / 2, t.z[1] + 0.85 - dz] }); }
      // the colonnade on the top terrace's front: pillars with standing statues of Hatshepsut as Osiris against them
      if (i === 2) for (let j = 0; j < 12; j++) { const x = X - 4 + j * 8 / 11; if (Math.abs(x - X) < 0.5) continue; part(g, box(0.2, 1.1, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "Pilar de la columnata superior", pos: [x, t.y + 0.55, t.z[1] - 0.4] }); part(g, cyl(0.09, 0.9, 10, 0.07), { pal: 'paper', tone: 'mid', name: "Hatshepsut como Osiris, contra un pilar", pos: [x, t.y + 0.45, t.z[1] - 0.25] }); part(g, new THREE.SphereGeometry(0.08, 10, 8), { pal: 'paper', tone: 'mid', name: "Hatshepsut como Osiris, contra un pilar", pos: [x, t.y + 0.98, t.z[1] - 0.25] }); }
      g.userData.home = null; return g;
    });
    const rg = asm('ramps', root, { title: "Las rampas", sub: "un solo eje, desde el valle hacia el santuario en el acantilado" });
    const R = [[V(X, 0.15, 5.4), V(X, 1.1, 1.75)], [V(X, 1.1, 0.6), V(X, 2.0, -1.25)]];
    const ramps = R.map(([a, b]) => between(rg, a, b, { w: 1.0, h: 0.1, pal: 'red', tone: 'hi', name: "Rampa" }));
    const path = [V(X, 0.2, 7.5), R[0][0], R[0][1], R[1][0], R[1][1], V(X, 2.05, -4.0)].map(p => p.clone().add(V(0, 0.08, 0)));
    const walker = pawn(rg, { pal: 'red', name: "Una procesión que sube", s: 1.6 }); walker.traverse(o => o.userData && (o.userData.home = null));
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
    part(root, box(7, 0.16, 4.5, 0.02), { pal: 'base', tone: 'lo', name: "Piso de la cámara funeraria", pos: [X, 0.08, 0] });
    const layers = [];
    // a mummiform coffin: a body of revolution lying along x (feet at +x), flattened, with a face and nemes at the head end
    const mummy = (L, Wd, pal, nm) => {
      const g = new THREE.Group();
      const prof = [[0.001, 0], [0.16, 0.02], [0.2, 0.1], [0.18, 0.3], [0.24, 0.55], [0.3, 0.7], [0.32, 0.8], [0.26, 0.86], [0.3, 0.92], [0.2, 0.99], [0.001, 1.0]];
      part(g, lathe(prof.map(([r, y]) => [r * Wd * 1.6, y * L]), 0.62, 28).rotateZ(Math.PI / 2), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [L / 2, 0, 0] });
      part(g, new THREE.ConeGeometry(0.34 * Wd * 1.6, 0.22 * L, 4).rotateY(Math.PI / 4).rotateZ(Math.PI / 2).scale(1, 1, 0.9), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: tocado nemes`, pos: [-L * 0.38, 0, 0] });
      part(g, box(0.06 * L, 0.035 * L, 0.04 * L, 0.01), { pal, tone: pal === 'red' ? 'hi' : 'mid', name: `${nm}: barba postiza`, pos: [-L * 0.3, 0.17 * Wd * 1.6, 0] });
      return g;
    };
    const add = (g, obj, H, op) => { obj.position.set(X, 0.16 + H / 2, 0); g.add(obj); obj.traverse(o => { if (o.isMesh) { own(o); o.userData.home = null; } }); obj.userData.home = null; layers.push({ m: obj, H, op }); return obj; };
    const shrine = (L, W, H, nm) => { const s = new THREE.Group(); part(s, box(L, H * 0.85, W, 0.06), { pal: 'board', tone: 'mid', name: nm, pos: [0, -H * 0.075, 0] }); part(s, box(L + 0.12, H * 0.15, W + 0.12, 0.04), { pal: 'board', tone: 'mid', name: `${nm}: cornisa de gola egipcia y techo`, pos: [0, H * 0.425, 0] }); return s; };
    const sg = asm('shrines', root, { title: "Cuatro capillas doradas", sub: "cajas de madera encajadas que llenan la cámara funeraria" });
    for (let i = 0; i < M.NEST[0].n; i++) add(sg, shrine(5.6 - 0.35 * i, 3.4 - 0.3 * i, 2.6 - 0.25 * i, `Santuario dorado ${i + 1} de ${M.NEST[0].n}`), 2.6 - 0.25 * i, 0.4);
    const cg = asm('sarcophagus', root, { title: "El sarcófago de piedra", sub: "cuarcita, dentro de las capillas" });
    add(cg, (() => { const s = new THREE.Group(); part(s, box(3.9, 1.3, 1.95, 0.05), { pal: 'paper', tone: 'mid', name: "Sarcófago de cuarcita (alas de diosas en sus esquinas)", pos: [0, -0.1, 0] }); part(s, box(4.0, 0.2, 2.05, 0.04), { pal: 'paper', tone: 'mid', name: "Tapa de granito", pos: [0, 0.65, 0] }); return s; })(), 1.5, 0.45);
    const og = asm('coffins', root, { title: "Los ataúdes exterior e intermedio", sub: "madera dorada, con la forma del rey" });
    add(og, mummy(3.4, 0.62, 'base', "Ataúd exterior (madera dorada)"), 1.05, 0.5); add(og, mummy(3.0, 0.52, 'base', "Ataúd intermedio (madera dorada, con incrustaciones de vidrio y piedra)"), 0.9, 0.5);
    const gg = asm('gold', root, { title: "El ataúd más interior", sub: `oro macizo, ${M.TUT.kg} kg: el rey como Osiris, con el cayado y el mayal en los brazos cruzados` });
    const gold = mummy(2.6, 0.44, 'red', "Ataúd más interior (oro macizo)"); gold.position.set(X, 0.16 + 0.42, 0); gg.add(gold);
    for (const sx of [-1, 1]) {
      part(gg, cyl(0.035, 0.75, 8).rotateZ(Math.PI / 2 + sx * 0.5), { pal: 'red', tone: 'hi', name: "Brazo cruzado", pos: [X - 0.55, 0.8, sx * 0.12] });
      part(gg, cyl(0.025, 0.6, 8).rotateX(Math.PI / 2 - 0.3 * sx), { pal: 'red', tone: 'hi', name: sx < 0 ? "Cayado (realeza)" : "Mayal (fertilidad, autoridad)", pos: [X - 0.75, 0.86, sx * 0.05] });
    }
    part(gg, new THREE.TorusGeometry(0.42, 0.04, 6, 24, Math.PI).rotateX(Math.PI / 2).scale(1.4, 1, 0.65), { pal: 'red', tone: 'hi', name: "Alas de Nekhbet y Wadjet envolviendo el cuerpo", pos: [X + 0.1, 0.72, 0] });
    labels.push(mark("oro macizo", () => V(X, 1.6, 0.6)), { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => `${layers.filter(l => l.f > 0.6).length} de ${layers.length} capas levantadas` });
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
    part(root, box(14, top, 12, 0.03), { pal: 'base', tone: 'lo', name: "La terraza de Persépolis", pos: [X, top / 2, 0] });
    const hg = asm('hall', root, { title: `La sala: ${M.APA.hall} columnas`, sub: `seis por seis, con pórticos de doce en tres lados: ${M.APA.total} en total, de unos ${M.APA.m} m de altura` });
    const at = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) at.push([X + (i - 2.5) * sp, zc + (j - 2.5) * sp]);
    for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) at.push([X + (i - 2.5) * sp, zc + 3.9 + r * 0.8], [X - 3.9 - r * 0.8, zc + (i - 2.5) * sp], [X + 3.9 + r * 0.8, zc + (i - 2.5) * sp]);
    const inst = (geo, nm, list, pal = 'paper') => { const im = new THREE.InstancedMesh(geo, shadeMat(pal), list.length); im.userData = { tone: 0.6, baseTone: 0.6, part: nm, home: null, ex: V() }; const m4 = new THREE.Matrix4(); list.forEach((p, i) => { m4.makeTranslation(...p); im.setMatrixAt(i, m4); }); hg.add(im); return im; };
    inst(cyl(0.24, 0.22, 16, 0.12), "Base de columna en forma de campana (un loto invertido)", at.map(([x, z]) => [x, top + 0.11, z]));
    inst(cyl(0.12, Hc, 16, 0.1), "Columna de piedra acanalada, muy esbelta", at.map(([x, z]) => [x, top + 0.22 + Hc / 2, z]));
    inst(box(0.22, 0.45, 0.22, 0.02), "Capitel: volutas y una corona de palmas", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.22, z]));
    inst(box(0.7, 0.26, 0.22, 0.03), "Capitel de dos protomos de toro, espalda con espalda (sostenían las vigas del techo)", at.map(([x, z]) => [x, top + 0.22 + Hc + 0.58, z]));
    inst(new THREE.SphereGeometry(0.11, 10, 8), "Una cabeza de toro del capitel", at.flatMap(([x, z]) => [[x - 0.36, top + 0.22 + Hc + 0.66, z], [x + 0.36, top + 0.22 + Hc + 0.66, z]]));
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) part(hg, box(2.2, Hc + 0.8, 2.2, 0.02), { pal: 'paper', tone: 'lo', name: "Torre de esquina", pos: [X + sx * 4.3, top + (Hc + 0.8) / 2, zc + sz * 4.3] });
    const stg = asm('stairs', root, { title: "La escalinata", sub: "su frente está tallado con los pueblos del imperio que traen regalos" });
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) part(stg, box(0.45, top * (i + 1) / 6, 1.0, 0.01), { pal: 'paper', tone: 'mid', name: "La escalera doble: dos tramos que suben del centro hacia afuera", pos: [X + sx * (0.4 + 0.45 * i), top * (i + 1) / 12, 6.5] });
    part(stg, box(0.8, top, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "Panel central (aquí se talló la audiencia del rey)", pos: [X, top / 2, 6.5] });
    const face = new THREE.Group(); face.position.set(X, 0, 6.0); root.add(face); const pan = { group: face, w: 1, h: 1 };
    sil(stg, pan, [0.02, 0.27, 0.52, 0.77].map(y => seg([-7, y], [-3.2, y], 0.02)).concat([0.02, 0.27, 0.52, 0.77].map(y => seg([3.2, y], [7, y], 0.02))), { pal: 'dark', name: "Líneas de registro del relieve", d: 0.02 });
    sil(stg, pan, Array.from({ length: 12 }, (_, i) => person(-6.8 + 0.3 * i, 0.04, 0.68, { dir: 1, arms: [[0.3, 0.2], [0.1, 0]], dress: 'robe', crown: 'cap' })).flat(), { pal: 'paper', name: "Guardias persas y medos, con lanzas y escudos", d: 0.03 });
    const dg = asm('delegations', root, { title: `${M.APA.delegations} delegaciones`, sub: "cada una con su propio atuendo y sus propios regalos, conducida hacia el rey" });
    // three registers of bearers walking left toward the centre, a gift (a vessel, an animal) between each group
    const rows = [0.04, 0.29, 0.54].map(y => sil(dg, pan, Array.from({ length: 13 }, (_, i) => i % 3 === 2 ? [circ(3.4 + 0.3 * i, y + 0.15, 0.1, 0.12), seg([3.4 + 0.3 * i - 0.12, y + 0.04], [3.4 + 0.3 * i + 0.12, y + 0.04], 0.06)] : person(3.4 + 0.3 * i, y, 0.62, { dir: -1, arms: [[1.1, 0.5], [1.0, 0.6]], dress: i % 2 ? 'kilt' : 'robe' })).flat(), { pal: 'red', tone: 'hi', name: "Una delegación que trae tributo (una vasija, un animal, tela)", d: 0.05 }));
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
    part(root, new THREE.ExtrudeGeometry(rock, { depth: y, bevelEnabled: false }).rotateX(-Math.PI / 2), { pal: 'base', tone: 'lo', name: "La roca de la Acrópolis", pos: [X, 0, 0] });
    const pg = asm('parthenon', root, { title: "El Partenón", sub: `Dórico, ${M.PARTH.ends} × ${M.PARTH.sides} columnas; ${M.PARTH.l} × ${M.PARTH.w} m` });
    const L = M.PARTH.l * k, Wp = M.PARTH.w * k, px = X + 3, pz = 2.2, ch = 1.04;
    for (let i = 0; i < 3; i++) part(pg, box(L + 0.5 - 0.16 * i, 0.08, Wp + 0.5 - 0.16 * i, 0.01), { pal: 'red', tone: 'hi', name: "Estilóbato y escalones (con una ligera curvatura hacia arriba en el centro)", pos: [px, y + 0.04 + 0.08 * i, pz] });
    const cy = y + 0.24;
    for (let i = 0; i < M.PARTH.sides; i++) for (const zz of [-1, 1]) column(pg, { at: [px - L / 2 + L * i / (M.PARTH.sides - 1), cy, pz + zz * Wp / 2], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "Columna dórica" });
    for (let i = 1; i < M.PARTH.ends - 1; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * L / 2, cy, pz - Wp / 2 + Wp * i / (M.PARTH.ends - 1)], h: ch, r: 0.1, pal: 'red', tone: 'hi', name: "Columna dórica" });
    for (let i = 0; i < 6; i++) for (const xx of [-1, 1]) column(pg, { at: [px + xx * (L / 2 - 0.55), cy, pz - 1.0 + 2.0 * i / 5], h: ch * 0.95, r: 0.08, pal: 'red', tone: 'hi', name: "Columna del pórtico interior (próstilo)" });
    part(pg, box(L - 1.5, ch, Wp - 0.95, 0.02), { pal: 'red', tone: 'mid', name: "La cella (en ella estaba Atenea Partenos, de oro y marfil) y el tesoro detrás", pos: [px, cy + ch / 2, pz] });
    part(pg, box(L + 0.2, 0.22, Wp + 0.2, 0.01), { pal: 'red', tone: 'hi', name: "Entablamento: arquitrabe, y el friso de triglifos y metopas", pos: [px, cy + ch + 0.11, pz] });
    gable(pg, { at: [px, cy + ch + 0.22, pz], w: Wp + 0.25, d: L + 0.25, h: 0.45, pal: 'red', name: "Frontones y techo" }).rotation.y = Math.PI / 2;
    const og = asm('others', root, { title: "Los otros edificios", sub: "los Propileos, el Erecteion, el Templo de Atenea Niké" });
    const q = (x, z, w, d, h, nm, y0 = y) => part(og, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', name: nm, pos: [X + x, y0 + h / 2, z] });
    // the Propylaia: a gate hall with six Doric columns front and back, a pediment, and two wings to the north and south
    q(-10, 0.6, 2.0, 2.4, 0.9, "Propileos: el vestíbulo central de entrada");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 11.1, y, 0.6 - 1.0 + 0.4 * i], h: 0.9, r: 0.07, name: "Columna dórica de los Propileos" });
    gable(og, { at: [X - 10, y + 0.9, 0.6], w: 2.5, d: 2.2, h: 0.35, name: "Frontón de los Propileos" }).rotation.y = Math.PI / 2;
    q(-11, -1.9, 1.6, 1.4, 0.7, "Propileos: el ala norte (la Pinacoteca, una galería de pinturas)"); q(-11, 2.9, 1.2, 1.0, 0.7, "Propileos: el ala sur");
    part(og, box(1.6, 0.6, 1.4, 0.02), { pal: 'paper', tone: 'lo', name: "El bastión de Nike", pos: [X - 12.2, y + 0.3 - 0.6, 4.2] });
    q(-12.2, 4.2, 0.5, 0.8, 0.45, "Templo de Atenea Niké (cuatro columnas jónicas al frente y atrás)", y);
    part(og, cyl(0.06, 1.6, 8), { pal: 'dark', tone: 'mid', name: "Atenea Promacos (bronce, de Fidias), vista desde el mar", pos: [X - 7.2, y + 0.8, -0.6] });
    // the Erechtheion: the main block with an Ionic east porch, a north porch, and the Porch of the Maidens on the south
    q(-1.5, -3.6, 2.3, 1.2, 0.85, "Erecteion: el templo principal (santuarios de Atenea y Poseidón)");
    for (let i = 0; i < 6; i++) column(og, { at: [X - 0.2, y, -4.1 + 0.2 * i], h: 0.85, r: 0.05, order: 'ionic', name: "Columna jónica del pórtico este" });
    q(-2.2, -4.6, 1.0, 0.8, 0.95, "Erecteion: el pórtico norte");
    part(og, box(0.9, 0.35, 0.6, 0.02), { pal: 'paper', tone: 'mid', name: "Podio del Pórtico de las Cariátides", pos: [X - 2.3, y + 0.17, -2.75] });
    for (let i = 0; i < 6; i++) { const m = mannequin(og, { at: [X - 2.6 + 0.3 * (i % 4), y + 0.35, -2.6 - 0.25 * Math.floor(i / 4) - (i > 3 ? 0 : 0)], s: 0.5, name: "Cariátide (una columna tallada como una mujer)" }); pose(m, { hip: 0.08 }); }
    part(og, box(0.95, 0.08, 0.65, 0.01), { pal: 'paper', tone: 'mid', name: "Techo del Pórtico de las Cariátides", pos: [X - 2.3, y + 0.89, -2.75] });
    part(og, box(0.6, 0.15, 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "El gran altar de Atenea", pos: [X + 9.2, y + 0.07, 0.4] });
    const wg = asm('route', root, { title: "La procesión de las Panateneas", sub: "sube por los Propileos, recorre el Partenón y llega al altar en su extremo este" });
    const W = [V(X - 15, 0.3, 1.4), V(X - 12.2, y + 0.05, 0.6), V(X - 6, y + 0.05, 0.0), V(X + 2, y + 0.05, -0.4), V(X + 9.2, y + 0.05, 0.0)];
    W.slice(1).forEach((p, i) => setRod(rod(wg, { r: 0.06, pal: 'blue', name: "Ruta de la procesión" }), W[i], p));
    const walker = pawn(wg, { pal: 'blue', name: "La procesión", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("Partenón", () => V(px, 3.2, pz)), mark("Propileos", () => V(X - 10, 2.7, 0.6), 'axis'), mark("Erecteion", () => V(X - 1.5, 2.6, -3.6), 'axis'), mark("Atenea Niké", () => V(X - 12.6, 2.0, 4.6), 'axis'), mark('procession', () => walker.position.clone().add(V(0, 0.8, 0))));
    ups.push(s => { walker.position.copy(along(W, M.procession(M.U(s, 'acropolis')))); });
  }

  // ---------- 2.3 the House of the Vettii: entry, atrium, peristyle on one axis; the view straight through ----------
  {
    const X = ST.vettii, h = 0.6;
    ground(root, { at: [X, 0, 0], w: 11, d: 14, name: "Nivel de la calle" });
    const hg = asm('house', root, { title: "La casa", sub: `reconstruida después del terremoto de ${M.VETTII.rebuilt[0]} d. C.; sepultada en ${M.VETTII.rebuilt[1]}` });
    walls(hg, [[-0.6, 6], [-0.6, 4], [-3, 4], [-3, 0], [-4.2, 0], [-4.2, -6.5], [4.2, -6.5], [4.2, 0], [3, 0], [3, 4], [0.6, 4], [0.6, 6]], { at: [X, 0, 0], h, name: "Pared" });
    walls(hg, [[-3, 2], [-1.6, 2]], { at: [X, 0, 0], h, name: "Muro de una habitación junto al atrio" }); walls(hg, [[3, 2], [1.6, 2]], { at: [X, 0, 0], h, name: "Muro de una habitación junto al atrio" });
    walls(hg, [[-3, 0], [-1.2, 0]], { at: [X, 0, 0], h, name: "Pared" }); walls(hg, [[3, 0], [1.2, 0]], { at: [X, 0, 0], h, name: "Pared" });
    const pg = asm('peristyle', root, { title: "El peristilo", sub: "un jardín rodeado de columnas, con los muros pintados en el Cuarto Estilo" });
    for (let i = 0; i < 6; i++) for (const zz of [-1.0, -5.5]) column(pg, { at: [X - 3 + 1.2 * i, 0, zz], h: 1.0, r: 0.07, order: 'doric', name: "Columna del peristilo" });
    for (let j = 1; j < 4; j++) for (const xx of [-3, 3]) column(pg, { at: [X + xx, 0, -1.0 - 1.125 * j], h: 1.0, r: 0.07, order: 'doric', name: "Columna del peristilo" });
    part(pg, box(5.4, 0.08, 4.0, 0.02), { pal: 'base', tone: 'lo', name: "Jardín", pos: [X, 0.04, -3.25] });
    const ig = asm('impluvium', root, { title: "El impluvium", sub: "una cuenca que recoge la lluvia por la abertura del techo (el compluvium)" });
    part(ig, box(1.4, 0.1, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "Impluvium (cuenca de lluvia)", pos: [X, 0.05, 2.0] });
    const roof = own(part(ig, box(1.4, 0.05, 1.0, 0.01), { pal: 'blue', tone: 'lo', name: "Compluvium (la abertura del techo, arriba)", pos: [X, h + 0.5, 2.0] })); alpha(roof, 0.25);
    const ag = asm('axis', root, { title: "El eje", sub: "desde la puerta, por el atrio, hasta el jardín: una vista pensada para ser vista" });
    const sight = rod(ag, { r: 0.05, pal: 'red', name: "La línea de visión desde la entrada" }); sight.userData.home = null;
    const walker = pawn(ag, { pal: 'red', name: "Un visitante", s: 1.8 }); walker.traverse(o => o.userData && (o.userData.home = null));
    labels.push(mark("fauces (entrada)", () => V(X + 1.4, 0.4, 5.4), 'axis'), mark('atrium', () => V(X - 2.3, 0.9, 3.0), 'axis'), mark('peristyle', () => V(X + 3.6, 1.5, -3.2), 'axis'), mark("eje de visión", () => V(X + 0.4, 1.0, 0.5)));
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
      P(cyl(0.34, 0.6, 20, old ? 0.24 : 0.3).scale(1, 1, 0.9), old ? "cuello largo y fibroso" : "cuello lleno", [0, 0.3, 0]);
      if (old) for (const sx of [-1, 1]) bone(g, V(sx * 0.14, 0.05, 0.12), V(sx * 0.06, 0.62, 0.2), 0.04, 0.03, { pal, name: `${nm}: tendón del cuello` });
      P(new THREE.SphereGeometry(0.6, 32, 24).scale(old ? 0.78 : 0.86, old ? 1.1 : 1.02, 0.95), old ? "cráneo largo y huesudo, con el cabello cortado al ras" : 'head', [0, 1.05, 0]);
      P(new THREE.SphereGeometry(0.62, 28, 14, 0, TAU, 0, Math.PI * (old ? 0.38 : 0.48)).scale(old ? 0.79 : 0.9, old ? 1.08 : 1.05, 0.98), old ? "cabello cortado al ras" : "cabello en rizos abundantes", [0, old ? 1.1 : 1.08, -0.04]);
      P(new THREE.SphereGeometry(0.38, 20, 12).scale(1, old ? 0.95 : 0.8, 0.6), old ? "mandíbula, con la piel tensa sobre ella" : "mejillas y barbilla llenas", [0, old ? 0.72 : 0.78, 0.2]);
      P(box(old ? 0.48 : 0.5, 0.09, 0.12, 0.04), old ? "ceño marcado" : "frente lisa", [0, 1.2, 0.47]);
      for (const sx of [-1, 1]) {
        P(new THREE.SphereGeometry(0.07, 12, 8).scale(1.3, old ? 0.6 : 0.8, 0.6), old ? "ojo hundido bajo un párpado pesado" : 'eye', [sx * 0.18, 1.1, old ? 0.43 : 0.48]);
        P(box(0.08, 0.2, 0.12, 0.03), 'ear', [sx * (old ? 0.47 : 0.52), 1.05, 0]);
        if (old) P(new THREE.SphereGeometry(0.1, 12, 8).scale(1, 0.7, 0.7), "pómulo, que sobresale sobre la mejilla hundida", [sx * 0.3, 0.98, 0.38]);
      }
      // the nose: a wedge, hooked on the old man, straight down from the brow on the ideal head
      const nose = new THREE.Shape(old ? [[0, 0.22], [0.07, 0.1], [0.06, -0.12], [0, -0.14], [-0.02, 0.18]].map(([z, y]) => new THREE.Vector2(z, y)) : [[0, 0.22], [0.12, -0.12], [0, -0.13]].map(([z, y]) => new THREE.Vector2(z, y)));
      P(new THREE.ExtrudeGeometry(nose, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.05, 0, 0), old ? "nariz larga y aguileña" : "nariz recta", [0, 0.98, 0.5]);
      P(box(old ? 0.18 : 0.2, old ? 0.025 : 0.05, 0.06, 0.012), old ? "boca delgada y apretada" : "labios llenos", [0, 0.8, old ? 0.47 : 0.5]);
    };
    const vg = asm('veristic', t1, { title: work(42).title, sub: `${work(42).medium} · unos ${M.PATR.cm} cm: verismo, la vejez como virtud` });
    bust(vg, true, 'paper', "La cabeza del patricio");
    const wg = asm('wrinkles', t1, { title: "Las arrugas", sub: "líneas profundas conservadas, no suavizadas: experiencia, seriedad (gravitas)" });
    for (const [y, r] of [[1.36, 0.42], [1.3, 0.44], [1.42, 0.38]]) part(wg, new THREE.TorusGeometry(r, 0.016, 6, 24, 1.0).rotateZ(Math.PI / 2 - 0.5), { pal: 'red', tone: 'hi', name: "Surco en la frente", pos: [0, y - r * 0.85, 0.32] });
    for (const sx of [-1, 1]) {
      bone(wg, V(sx * 0.1, 0.98, 0.5), V(sx * 0.2, 0.74, 0.42), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "Pliegue profundo de la nariz a la boca" });
      bone(wg, V(sx * 0.32, 0.9, 0.36), V(sx * 0.3, 0.66, 0.3), 0.018, 0.018, { pal: 'red', tone: 'hi', name: "Mejilla hundida" });
      bone(wg, V(sx * 0.27, 1.14, 0.38), V(sx * 0.36, 1.08, 0.33), 0.014, 0.014, { pal: 'red', tone: 'hi', name: "Patas de gallo junto al ojo" });
    }
    const ig = asm('ideal', t2, { title: "Una cabeza idealizada", sub: "Griega, clásica: lisa, sin edad, igual para todos" });
    bust(ig, false, 'blue', "Cabeza idealizada (como la del Doríforo)");
    labels.push(mark('verism', () => V(X - 1.5, 2.6, 0)), mark('ideal', () => V(X + 1.5, 2.6, 0), 'axis'));
    ups.push(s => { const a = M.turn(s, 'patrician'); t1.rotation.y = 0.7 * Math.sin(a); t2.rotation.y = 0.7 * Math.sin(a); });
  }

  // ---------- 2.3 the Forum of Trajan: the column's frieze winding up it, and the basilica's plan beside ----------
  // the column (Lancaster): a cubic pedestal with a door (the tomb chamber of Trajan's ashes), a laurel-wreath torus base,
  // a shaft of 100 Roman feet about 3.7 m across, a Doric capital and the statue of Trajan on top; it stood in a small
  // court between two libraries (Greek and Latin), behind the Basilica Ulpia with its double aisles and two apses
  {
    const X = ST.trajan, Hs = M.TRAJ.m * 0.2, R = 3.7 / 2 * 0.2 * 1.15, Hp = 5.3 * 0.2;
    ground(root, { at: [X, 0, 0], w: 11, d: 9, name: "El foro" });
    const cg = asm('column', root, { title: "La Columna de Trajano", sub: `${M.TRAJ.feet} pies romanos (unos ${M.TRAJ.m} m), sobre un pedestal que guardaba sus cenizas` });
    part(cg, box(1.25, Hp, 1.25, 0.02), { pal: 'paper', tone: 'mid', name: "Pedestal (en él se colocaron las cenizas de Trajano), tallado con armas capturadas", pos: [X, Hp / 2, 0] });
    part(cg, box(0.3, 0.5, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Puerta de la cámara funeraria, bajo la dedicatoria", pos: [X, 0.25, 0.63] });
    part(cg, box(0.7, 0.25, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "La dedicatoria, en capitales romanas", pos: [X, Hp * 0.75, 0.63] });
    part(cg, new THREE.TorusGeometry(R * 1.05, 0.08, 10, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Toro con corona de laurel en la base del fuste", pos: [X, Hp + 0.08, 0] });
    part(cg, cyl(R, Hs, 32, R * 0.9), { pal: 'paper', tone: 'mid', name: "Fuste (tambores de mármol de Carrara, con una escalera de caracol en el interior)", pos: [X, Hp + 0.16 + Hs / 2, 0] });
    part(cg, cyl(R * 1.1, 0.16, 32, R * 1.3), { pal: 'paper', tone: 'mid', name: "Capitel dórico (equino)", pos: [X, Hp + 0.16 + Hs + 0.08, 0] });
    part(cg, box(R * 2.8, 0.12, R * 2.8, 0.01), { pal: 'paper', tone: 'mid', name: "Ábaco del capitel", pos: [X, Hp + 0.16 + Hs + 0.22, 0] });
    part(cg, cyl(0.16, 0.25, 16), { pal: 'paper', tone: 'mid', name: "Base de la estatua", pos: [X, Hp + Hs + 0.5, 0] });
    const st = mannequin(cg, { at: [X, Hp + Hs + 0.62, 0], s: 0.7, name: "Estatua de Trajano (ahora San Pedro)" }); pose(st, { armL: 2.4, hip: 0.08 });
    const fg = asm('helix', root, { title: "El friso", sub: `de unos ${M.TRAJ.frieze} m de largo, con ${M.TRAJ.turns} vueltas: las guerras dacias, ${M.TRAJ.wars.join(' and ')} d. C.` });
    const helix = new THREE.Curve(); helix.getPoint = (t, out = V()) => { const r = R * (1 - 0.1 * t) + 0.03; return out.set(X + r * Math.cos(TAU * M.TRAJ.turns * t), Hp + 0.25 + (Hs - 0.2) * t, r * Math.sin(TAU * M.TRAJ.turns * t)); };
    const tube = new THREE.TubeGeometry(helix, M.TRAJ.turns * 24, 0.04, 6, false), full = tube.index.count, per = 6 * 6;
    const hm = part(fg, tube, { pal: 'red', tone: 'hi', name: "El friso en espiral, una narración continua (la banda entre vueltas se ensancha hacia arriba)" }); hm.userData.home = null;
    const bg = asm('basilica', root, { title: "La Basílica Ulpia", sub: "una sala con un ábside en cada extremo, entre el foro y la columna" });
    part(bg, box(6, 0.12, 1.9, 0.02), { pal: 'blue', tone: 'mid', name: "Basílica Ulpia: la nave, con el piso de mármol de colores", pos: [X, 0.06, 2.9] });
    for (const sx of [-1, 1]) part(bg, cyl(0.95, 0.12, 24, 0.95).scale(0.75, 1, 1), { pal: 'blue', tone: 'mid', name: "Ábside (un tribunal)", pos: [X + sx * 3.3, 0.06, 2.9] });
    const colAt = []; for (let i = 0; i < 16; i++) for (const z of [2.25, 2.5, 3.3, 3.55]) colAt.push([X - 2.8 + 5.6 * i / 15, 0.12 + 0.225, z]);
    const ci = new THREE.InstancedMesh(cyl(0.04, 0.45, 8), shadeMat('blue'), colAt.length); ci.userData = { tone: 0.6, baseTone: 0.6, part: "Columnas de las naves laterales dobles", home: null, ex: V() }; bg.add(ci);
    const m4 = new THREE.Matrix4(); colAt.forEach((p, i) => { m4.makeTranslation(...p); ci.setMatrixAt(i, m4); });
    const lg = asm('libraries', root, { title: "Las dos bibliotecas", sub: "Griega y latina, a cada lado de la columna: los lectores veían el friso de cerca desde sus terrazas" });
    for (const sx of [-1, 1]) part(lg, box(1.4, 1.0, 1.6, 0.02), { pal: 'paper', tone: 'lo', name: sx < 0 ? "La biblioteca griega" : "La biblioteca latina", pos: [X + sx * 2.1, 0.5, -0.8] });
    let turns = 0;
    labels.push(mark('frieze', () => V(X + 1.0, Hp + Hs * 0.6, 0.4)), mark("Basílica Ulpia", () => V(X + 4.4, 0.4, 2.9), 'axis'), mark('libraries', () => V(X - 2.1, 1.3, -0.8), 'axis'), { ...mark('', () => V(X - 2.2, Hp + Hs * 0.85, 0), 'board'), text: () => `${turns} de ${M.TRAJ.turns} vueltas` });
    ups.push(s => { const f = M.frieze(M.U(s, 'trajan')); tube.setDrawRange(0, Math.round(f * full / per) * per); hm.visible = f > 0.002; turns = Math.floor(f * M.TRAJ.turns + 1e-6); });
  }

  // ---------- 2.3 the Code of Hammurabi: the god handing the king authority above, the laws filling the stone below ----------
  // the Louvre stele: a finger of basalt 2.25 m high, about 0.65 m wide at the foot and narrower at the rounded top; the
  // relief at the top shows Shamash enthroned on the right, flames at his shoulders, feet on the mountains, holding out the
  // rod and ring; Hammurabi stands on the left in his brimmed cap, hand raised to his mouth; the laws fill the rest in bands
  {
    const X = ST.hammurabi, g0 = turntable(root, X, { r: 1.5 }), H = M.CODE.m * 1.5, W0 = 0.98, W1 = 0.82, Dp = 0.6;
    const sg = asm('stele', g0, { title: "La estela", sub: `basalto, ${M.CODE.m} m de altura; hallada en Susa, ${M.CODE.found}` });
    const sh = new THREE.Shape(); sh.moveTo(-W0 / 2, 0); sh.lineTo(W0 / 2, 0); sh.lineTo(W1 / 2, H - W1 / 2); sh.absarc(0, H - W1 / 2, W1 / 2, 0, Math.PI, false); sh.lineTo(-W0 / 2, 0);
    part(sg, new THREE.ExtrudeGeometry(sh, { depth: Dp, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -Dp / 2), { pal: 'dark', tone: 'mid', name: "Estela de basalto" });
    // a frame on the front face for the relief and the text
    const face = new THREE.Group(); face.position.z = Dp / 2 - 0.03; g0.add(face); const pan = { group: face, w: 1, h: 1 };
    const rg = asm('relief', g0, { title: "Shamash y Hammurabi", sub: "el dios del sol, sentado, entrega al rey una vara y un anillo: la ley es de los dioses" });
    const y0 = H - 1.02, sham = person(0.17, y0 + 0.12, 0.88, { dir: -1, sit: true, dress: 'robe', arms: [[1.45, 0.25], [0.7, 1.1]], crown: 'cap' });
    sil(rg, pan, [...sham, ...[0, 1, 2].map(i => S2([[0.25 + 0.02 * i, y0 + 0.6 + 0.06 * i], [0.38, y0 + 0.66 + 0.05 * i], [0.27, y0 + 0.64 + 0.06 * i]])),
      S2([[0.12, y0 + 0.12], [0.36, y0 + 0.12], [0.36, y0 + 0.38], [0.12, y0 + 0.38]]), ...[0, 1, 2].map(i => circ(-0.02 + 0.07 * i, y0 + 0.09, 0.05, 0.035))], { pal: 'red', tone: 'hi', name: "Shamash, sentado en un trono con forma de santuario, con llamas que salen de sus hombros, corona de cuernos mostrada de frente y los pies sobre las montañas", d: 0.06 });
    sil(rg, pan, [circ(-0.04, y0 + 0.5, 0.045), seg([-0.04, y0 + 0.44], [-0.04, y0 + 0.36], 0.018)], { pal: 'red', tone: 'hi', name: "Vara y anillo (símbolos de autoridad)", d: 0.08 });
    sil(rg, pan, person(-0.24, y0 + 0.05, 0.86, { dir: 1, stride: 0.1, dress: 'robe', arms: [[1.0, 1.9], [0.5, 1.2]], crown: 'cap' }), { pal: 'paper', name: "Hammurabi, de pie, con la mano levantada frente a la boca en señal de reverencia", d: 0.06 });
    sil(rg, pan, [seg([-W1 / 2 + 0.04, y0 - 0.02], [W1 / 2 - 0.04, y0 - 0.02], 0.025)], { pal: 'ink', name: "Línea de base del relieve", d: 0.02 });
    const lg = asm('laws', g0, { title: `Las leyes: ${M.CODE.laws}`, sub: "escritura cuneiforme, bajo el relieve y por la parte de atrás: si pasa esto, ocurre aquello" });
    const lines = Array.from({ length: M.CODE.lines }, (_, i) => { const y = y0 - 0.15 - i * (y0 - 0.25) / M.CODE.lines, w = W0 - (W0 - W1) * y / (H - W1 / 2) - 0.14; const m = part(lg, box(w, 0.025, 0.02, 0.005), { pal: 'blue', tone: 'mid', name: "Una línea de escritura cuneiforme", pos: [0, y, Dp / 2 + 0.01] }); m.userData.home = null; return m; });
    labels.push(mark("Shamash", () => V(X + 0.9, 0.2 + H - 0.4, 0.4)), mark("Hammurabi", () => V(X - 0.9, 0.2 + H - 0.3, 0.4), 'axis'), mark('laws', () => V(X - 1.2, 1.4, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'hammurabi'), w = M.write(u); lines.forEach((m, i) => { m.visible = w * M.CODE.lines > i; }); g0.rotation.y = 0.45 * Math.sin(TAU * u); });
  }

  // ---------- 2.4 the Temple of Minerva at Veii: a high podium, stairs only at the front, Apollo on the ridge ----------
  {
    const X = ST.veii, Wt = 4, D = 5, P = 0.9, Hc = 1.5;
    ground(root, { at: [X, 0, 0], w: 9, d: 9, name: "Suelo" });
    const tg = asm('etemple', root, { title: "El templo etrusco", sub: `${M.VEII.cellas} cellas al fondo, un pórtico profundo, aleros anchos (según Vitruvio)` });
    part(tg, box(Wt, P, D, 0.02), { pal: 'paper', tone: 'mid', name: "Podio alto (toba)", pos: [X, P / 2, 0] });
    part(tg, box(Wt, Hc, D * 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "Tres cellas (para Minerva, quizá, y otros dos dioses)", pos: [X, P + Hc / 2, -D * 0.25] });
    for (const xx of [-1.33, 0, 1.33]) part(tg, box(0.5, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'mid', name: "Puerta de una cella", pos: [X + xx, P + 0.45, 0.02] });
    for (const zz of [0.9, 2.1]) colonnade(tg, 4, { x0: X - Wt / 2 + 0.3, x1: X + Wt / 2 - 0.3, z: zz, y: P, h: Hc, r: 0.13, order: 'plain', name: "Columna toscana (de madera)" });
    gable(tg, { at: [X, P + Hc, 0], w: Wt + 1.0, d: D + 0.6, h: 0.9, pal: 'paper', name: "Techo bajo y ancho de tejas de terracota" });
    const stg = asm('front', root, { title: "Escaleras solo al frente", sub: "el templo mira en una sola dirección: se llega a él de frente" });
    for (let i = 0; i < 5; i++) part(stg, box(2.2, P * (i + 1) / 5, 0.25, 0.01), { pal: 'blue', tone: 'mid', name: "Escalera frontal", pos: [X, P * (i + 1) / 10, D / 2 + 0.125 + 0.25 * (4 - i)] });
    const ag = asm('apollo', root, { title: "Apolo de Veyes", sub: `terracota, unos ${M.VEII.m} m, de Vulca: una de las figuras de la cumbrera` });
    const ridge = P + Hc + 0.9, apollo = mannequin(ag, { at: [X, ridge, 0.6], s: 1.2, name: "Apolo" }); flesh(apollo, { name: "Apolo", hair: true }); paint(apollo.group, 'red');
    const others = [-1.4, 1.4].map(z => { const o = mannequin(tg, { at: [X, ridge, z + 0.3], s: 1.0, name: "Otro dios en la cumbrera (Heracles, Hermes)" }); pose(o, {}); return o; });
    void others;
    labels.push(mark("Apolo en la cumbrera", () => V(X, ridge + 1.6, 0.6)), mark("escaleras frontales", () => V(X + 1.8, 0.4, D / 2 + 1.0), 'axis'), mark('podium', () => V(X - Wt / 2 - 0.8, 0.5, 1.5), 'axis'));
    ups.push(s => { const w = M.stride(M.U(s, 'veii')); pose(apollo, { armL: 0.5 + 0.2 * w, armR: 0.3 - 0.2 * w }); stepLeft(apollo, 0.3 + 0.08 * w); });
  }

  // ---------- 2.4 the Winged Victory of Samothrace: landing on a ship's prow, the wind pressing her drapery ----------
  // the Louvre figure as it survives: no head and no arms; she steps forward onto a warship's bow (grey Rhodian marble, its
  // two oar-boxes out at the sides), the right leg forward, the torso pitched ahead, the great wings swept back and up; the
  // thin chiton pressed wet against her front, the heavier mantle slipping from her hips and whipping out behind
  {
    const X = ST.nike;
    part(root, box(3, 0.5, 4, 0.03), { pal: 'base', tone: 'lo', name: "Pila (estaba de pie en una fuente, en el santuario)", pos: [X, 0.25, 0] });
    const pg = asm('prow', root, { title: "La proa del barco", sub: "mármol gris de Rodas: la proa de un buque de guerra" });
    const hull = new THREE.Shape([[-0.75, 0], [0.75, 0], [0.62, 0.9], [-0.62, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(pg, new THREE.ExtrudeGeometry(hull, { depth: 2.2, bevelEnabled: false }).translate(0, 0.5, -1.3), { pal: 'dark', tone: 'mid', name: "Proa, con los lados inclinados como el casco de un barco", pos: [X, 0, 0] });
    part(pg, new THREE.ConeGeometry(0.7, 1.2, 4, 1).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1.0, 0.62, 1), { pal: 'dark', tone: 'mid', name: "La proa, apuntando hacia adelante", pos: [X, 0.95, 1.45] });
    for (const sx of [-1, 1]) part(pg, box(0.5, 0.35, 1.3, 0.03), { pal: 'dark', tone: 'mid', name: "Caja de remos (parexeiresia) en el costado del barco", pos: [X + sx * 0.85, 1.2, 0.0] });
    part(pg, box(1.1, 0.2, 1.4, 0.03), { pal: 'dark', tone: 'mid', name: "Plinto de la cubierta bajo sus pies", pos: [X, 1.5, -0.2] });
    const ng = asm('nike', root, { title: work(37).title, sub: `${work(37).medium} · la figura mide unos ${M.NIKE.m} m` });
    const m = mannequin(ng, { at: [X, 1.55, -0.2], s: 2.8, name: "Niké (Victoria)" });
    pose(m, { step: 0.3, armL: 0, armR: 0 }); m.chest.rotation.x = 0.18; flesh(m, { name: "Niké (Victoria)" });
    // no head, no arms: what survives
    m.neck.visible = false; m.arms.forEach(a => { a.el.visible = false; a.sh.scale.set(1, 0.35, 1); });
    const k = m.k;
    part(m.pelvis, cyl(0.26 * k, 0.95 * k, 22, 0.19 * k).scale(1, 1, 0.8), { pal: 'paper', tone: 'mid', name: "Quitón pegado a sus piernas por el viento", pos: [0, -0.5 * k, 0.02 * k] }).userData.home = null;
    part(m.pelvis, new THREE.TorusGeometry(0.22 * k, 0.07 * k, 8, 24).rotateX(Math.PI / 2 - 0.3), { pal: 'paper', tone: 'mid', name: "Manto que se desliza de sus caderas", pos: [0, -0.12 * k, 0] }).userData.home = null;
    const tail = part(m.pelvis, new THREE.SphereGeometry(0.3 * k, 14, 10).scale(0.5, 1.4, 1.2), { pal: 'paper', tone: 'mid', name: "Manto que ondea detrás de ella", pos: [0.18 * k, -0.6 * k, -0.32 * k] }); tail.userData.home = null;
    const wingShape = new THREE.Shape([[0, 0], [0.25, 0.35], [0.55, 1.05], [0.9, 1.55], [0.75, 1.0], [0.95, 0.85], [0.6, 0.45], [0.7, 0.2], [0.3, -0.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const wings = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 0.1 * k, 0.42 * k, -0.12 * k); m.chest.add(g);
      const w = part(g, new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: false }).rotateY(Math.PI / 2).scale(1, 1, 1), { pal: 'red', tone: 'hi', name: "Ala, echada hacia atrás y arriba" }); w.userData.home = null; g.scale.set(1, 1.3, 1.3); return g; });
    const ag = asm('wind', root, { title: "El viento", sub: "de frente: echa el ropaje hacia atrás y lo pega, mojado, contra ella" });
    const arrows = [0, 1, 2].map(() => arrow(ag, 'blue', { r: 0.04, name: "Viento del mar" }));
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
