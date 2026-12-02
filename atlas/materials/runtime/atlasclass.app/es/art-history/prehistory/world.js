// The figure for Global Prehistory, 30,000–500 BCE: one scene per page along +x, the camera flying between them.
// Colour code. The cover (the world): each work's find site is a pin that rises when the clock reaches its date, red
// once it has. 1.1 Apollo 11 Cave: red the layer with the painted slabs and the slabs in it (one enlarged, its animal in
// ink). The objects on turntables (the Ambum stone, the Tlatilco figure, the camelid sacrum, the stele): red what the
// maker added or the feature the page is about (the snout, the second face, the carved nostrils, the dagger), paper the
// rest. Tassili: red the running figure, blue the water of a green Sahara, drying. The beaker: red the ibex, blue the
// dogs and birds above it. The cong: red the round bore, blue the cord that saws it. Lapita: red the islands reached,
// each in its year. Lascaux: red the frieze the lamp lights. Stonehenge: red the sun and the axis it lines up with at
// midsummer, blue the bluestones. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, vault, panel, slab, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, strata: 60, ambum: 80, tlatilco: 96, sacrum: 112, tassili: 128, beaker: 148, stele: 164, cong: 180, lapita: 230, lascaux: 270, henge: 310 };
const TAU = 2 * Math.PI, DEG = Math.PI / 180;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V();

// where each map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = {
  map: { key: 'world', x: ST.map, width: 46, crop: [-125, 185, -42, 62] },
};
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k], cosR, lonC, latC };
}
export function geo(name, lon, lat, y = 0) { const p = placeOf(name); return [p.at[0] + (lon - p.lonC) * p.cosR * p.k, 0.3 + y, p.at[2] - (lat - p.latC) * p.k]; }
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Tierra" }); };
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "Pedestal" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}

// ---------- local shape helpers ----------
const shape = pts => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
// a smooth closed outline through control points (centripetal Catmull-Rom), as [x, y] points
const smoothPts = (pts, n = 96) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), true, 'centripetal').getSpacedPoints(n).slice(0, -1).map(p => [p.x, p.y]);
// outlines (one or several) extruded d thick, centred on z = 0: a slab, a silhouette, a relief
const flat = (outs, d, bevel = 0) => new THREE.ExtrudeGeometry((Array.isArray(outs[0][0]) ? outs : [outs]).map(shape),
  { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 12 }).translate(0, 0, -d / 2);
// a stroke along a centreline, w wide, tapering to a point at its end: a horn, an antler, a tail
function stroke(pts, w) {
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, pts.length - 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), t = w / 2 * (1 - i / (pts.length - 1) * 0.85);
    L.push([p[0] - dy / n * t, p[1] + dx / n * t]); R.push([p[0] + dy / n * t, p[1] - dx / n * t]);
  });
  return [...L, ...R.reverse()];
}
const tubeGeo = (pts, r, n = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => (p.isVector3 ? p : V(...p)))), n, r, 8, false);
const tube = (parent, pts, r, o) => part(parent, tubeGeo(pts, r), o);
// a tapered solid from A to B (radius r0 at A, r1 at B): a limb, a snout, a horn
const UPV = V(0, 1, 0);
function limb(parent, A, B, r0, r1 = r0, o = {}) {
  const d = B.clone().sub(A), m = part(parent, cyl(r0, d.length(), 18, r1), { ...o, pos: [(A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2] });
  m.quaternion.setFromUnitVectors(UPV, d.normalize()); return m;
}
// a turned solid from a profile of [r, y] points: a body, a leg, a cup
const lathe = (prof, seg = 40) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg);
// many copies of one shape, placed once: [[x, y, z], [rx, ry, rz]?, scale?] each
const M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EU = new THREE.Euler(), S3 = V(), P3 = V();
function many(parent, geo, list, { pal = 'paper', tone = 'mid', name, ex = [0, 0, 0] }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), list.length);
  list.forEach(([p, r = [0, 0, 0], s = 1], i) => { M4.compose(P3.set(...p), QQ.setFromEuler(EU.set(...r)), typeof s === 'number' ? S3.setScalar(s) : S3.set(...s)); m.setMatrixAt(i, M4); });
  m.computeBoundingSphere(); m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: V(), ex: V(...ex) };
  parent.add(m); return m;
}
// plan points of a ring between radii r0 and r1, from bearing a0 to a1 (radians, clockwise from north = −z)
function ringPts(r0, r1, a0, a1, n = 64) {
  const at = (r, a) => [r * Math.sin(a), -r * Math.cos(a)], out = [];
  for (let i = 0; i <= n; i++) out.push(at(r1, a0 + (a1 - a0) * i / n));
  for (let i = n; i >= 0; i--) out.push(at(r0, a0 + (a1 - a0) * i / n));
  return out;
}

// ---------- the animals of Lascaux, as silhouettes: body length 1 along +x (the nose at x = 1), the ground line at y = −0.25 ----------
const AUROCHS = [[0.05, 0.38], [0.3, 0.42], [0.62, 0.5], [0.78, 0.45], [0.87, 0.41], [0.94, 0.35], [1.0, 0.24], [0.97, 0.18], [0.87, 0.2], [0.78, 0.11],
  [0.73, 0.04], [0.75, -0.24], [0.69, -0.24], [0.66, 0.0], [0.45, 0.02], [0.27, 0.03], [0.22, -0.24], [0.16, -0.24], [0.11, -0.05], [0.03, 0.14], [0.0, 0.32]];
// twisted perspective: the head in profile, the horns turned to face us (a lyre)
const HORNS = [stroke([[0.88, 0.41], [0.94, 0.52], [1.0, 0.6], [1.02, 0.68]], 0.045), stroke([[0.84, 0.42], [0.8, 0.53], [0.83, 0.62], [0.89, 0.68]], 0.045)];
const HORSE = [[0.04, 0.4], [0.35, 0.37], [0.55, 0.44], [0.7, 0.58], [0.77, 0.69], [0.79, 0.77], [0.82, 0.68], [0.92, 0.56], [1.0, 0.43], [0.97, 0.37],
  [0.86, 0.42], [0.74, 0.33], [0.7, 0.17], [0.72, -0.22], [0.66, -0.22], [0.63, 0.04], [0.4, 0.06], [0.22, 0.06], [0.2, -0.22], [0.14, -0.22], [0.1, 0.06],
  [0.02, 0.22], [-0.08, 0.06], [-0.06, 0.3]];
const DEER = [[0.08, 0.36], [0.4, 0.36], [0.62, 0.42], [0.74, 0.55], [0.8, 0.66], [0.9, 0.62], [1.0, 0.56], [0.97, 0.5], [0.84, 0.5], [0.72, 0.38],
  [0.7, 0.2], [0.72, -0.25], [0.68, -0.25], [0.64, 0.1], [0.3, 0.12], [0.22, -0.25], [0.18, -0.25], [0.16, 0.12], [0.04, 0.26]];
const ANTLERS = [stroke([[0.81, 0.65], [0.76, 0.82], [0.72, 1.0], [0.7, 1.12]], 0.035), stroke([[0.75, 0.85], [0.84, 0.94]], 0.03), stroke([[0.72, 0.98], [0.8, 1.08]], 0.03),
  stroke([[0.86, 0.65], [0.9, 0.82], [0.92, 0.98]], 0.035), stroke([[0.9, 0.82], [0.98, 0.88]], 0.03)];
const UNICORN = [stroke([[0.92, 0.38], [1.05, 0.52], [1.16, 0.62]], 0.03), stroke([[0.89, 0.4], [1.0, 0.55], [1.09, 0.66]], 0.03)];
// an animal's outlines, scaled to length L and facing +x (s = 1) or −x (s = −1), centred on its body
function beast(outs, L, s) {
  return outs.map(o => { const p = o.map(([x, y]) => [s * (x - 0.5) * L, (y - 0.15) * L]); return s < 0 ? p.reverse() : p; });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's eleven works, each rising at its find site when the clock reaches its date ----------
  {
    const map = mapOf(root, 'map');
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title, sub: `${w.place || w.culture} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: 'red', name: w.title, s: 2.6 }) };
    });
    let year = 1950 - M.MAP.bp0;
    const NUDGE = { 3: [-2.4, 0], 10: [-1.9, 0.6], 2: [-1.6, 0], 8: [-1.6, -0.4], 5: [1.2, 0], 6: [-1.3, 0.4], 4: [0, 0.6], 9: [0, 0.6], 11: [1.4, 0], 1: [0, 0.6], 7: [1.2, 0] };
    labels.push(...pins.map(({ n, w }) => mark(`${n}. ${w.title.replace(/ \(.*/, '')}`, () => year >= w.y[0] ? map.P(...M.SITE[n], 0.9).add(V(NUDGE[n][0], 0, NUDGE[n][1])) : null, 'axis')),
      { ...mark('', () => map.P(-40, -32, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 300, p.w.y[0] + 300, year));
      map.flush();
    });
  }

  // ---------- 1.1 Apollo 11 Cave: a trench dug down through the floor to the layer with the painted slabs ----------
  {
    const X = ST.strata, W = 4.2, D = 2.4;
    let y = 0; const layers = [];
    M.STRATA.forEach((L, i) => {
      y -= L.h;
      const g = asm(`layer${i}`, root, { title: L.name, sub: L.bp });
      // each layer: two blocks either side of the trench, and the block the trench takes away
      const sides = [-1, 1].map(sx => part(g, box(W * 0.35, L.h, D, 0.01), { pal: L.slabs ? 'red' : i % 2 ? 'base' : 'paper', tone: L.slabs ? 'mid' : 'lo', name: L.name, pos: [X + sx * W * 0.325, y + L.h / 2, 0] }));
      const core = part(g, box(W * 0.3, L.h, D, 0.01), { pal: L.slabs ? 'red' : i % 2 ? 'base' : 'paper', tone: 'lo', name: L.name, pos: [X, y + L.h / 2, 0] });
      core.userData.home = null;
      layers.push({ L, core, top: -y - L.h, bottom: -y, sides });
    });
    const depth = -y;
    // the seven slabs, flat in their layer; the dig lifts them out onto the ground
    const sg = asm('slabs', root, { title: `${work(1).title}: ${M.SLABS} losas`, sub: work(1).date });
    const sL = layers.find(l => l.L.slabs), sy = -(sL.top + sL.bottom) / 2;
    const slabs = Array.from({ length: M.SLABS }, (_, k) => {
      const m = part(sg, flat(smoothPts([[-0.18, -0.11], [0.05, -0.14], [0.19, -0.08], [0.17, 0.1], [-0.02, 0.13], [-0.19, 0.07]], 24), 0.06).rotateX(-Math.PI / 2), { pal: 'red', tone: 'hi', name: "Losa pintada (carbón sobre piedra)" });
      m.userData.home = null; return { m, k, a: V(X - 0.45 + 0.15 * k, sy, -0.6 + 0.2 * (k % 3)), b: V(X + 2.6 + 0.42 * (k % 4), 0.05, 0.1 + 0.5 * Math.floor(k / 4)) };
    });
    part(root, box(3.4, 0.06, 2.4, 0.02), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X + 3.4, -0.03, 0] });
    // the best known slab, enlarged and stood up: a grey stone, broken across, with a four-legged animal in charcoal,
    // feline-like, its hind legs perhaps human (a therianthrope)
    const big = new THREE.Group(); big.position.set(X + 3.5, 0, -0.7); big.rotation.y = 0.3; big.scale.setScalar(1.15); sg.add(big);
    const L1 = [[-1.0, 0.1], [0.0, 0.0], [0.08, 0.6], [0.02, 1.45], [-0.95, 1.5], [-1.02, 0.8]], R1 = [[0.08, -0.05], [0.55, 0.05], [0.72, 0.3], [0.62, 0.8], [0.68, 1.4], [0.1, 1.45], [0.16, 0.6]];
    part(big, flat(L1, 0.12, 0.02), { pal: 'base', tone: 'mid', name: "Losa de piedra, pieza izquierda (ampliada)" });
    part(big, flat(R1, 0.12, 0.02), { pal: 'base', tone: 'mid', name: "Losa de piedra, pieza derecha (se rompió a lo ancho)" });
    part(big, flat([[[-0.9, 0.88], [-0.86, 1.0], [-0.8, 1.1], [-0.76, 1.0], [-0.6, 1.03], [-0.3, 1.08], [-0.03, 1.03], [-0.01, 0.75], [-0.25, 0.68], [-0.3, 0.3], [-0.35, 0.3], [-0.37, 0.68], [-0.55, 0.7], [-0.58, 0.32], [-0.63, 0.32], [-0.64, 0.72], [-0.78, 0.8]],
      [[0.14, 1.0], [0.3, 0.98], [0.36, 0.85], [0.4, 0.5], [0.42, 0.1], [0.47, 0.08], [0.45, 0.5], [0.43, 0.82], [0.5, 0.6], [0.55, 0.15], [0.6, 0.12], [0.56, 0.6], [0.46, 0.92], [0.3, 0.78], [0.15, 0.74]]], 0.03),
      { pal: 'ink', tone: 'mid', name: "Animal en carbón: parecido a un felino, con las largas patas traseras quizá humanas", pos: [0, 0, 0.09] });
    let c0 = 0;
    labels.push(...layers.map(l => mark(l.L.name, () => V(X - W / 2 - 0.2, -(l.top + l.bottom) / 2, D / 2), 'axis')),
      mark('trench', () => V(X, 0.35, D / 2)), mark("una losa, ampliada", () => V(X + 3.5, 2.0, -0.7)),
      mark("las losas, sacadas", () => M.digU(M.U({ c: c0 }, 'strata')) > 0.99 ? V(X + 3.4, 0.45, 1.3) : null, 'axis'));
    ups.push(s => {
      c0 = s.reduced ? M.STILL.strata : s.c;
      const d = M.digU(M.U(s, 'strata')) * depth;
      // each layer's core is dug out from its top down as the trench passes through it
      for (const l of layers) { const gone = Math.min(Math.max(d - l.top, 0), l.bottom - l.top) / (l.bottom - l.top); l.core.visible = gone < 0.999; l.core.scale.y = Math.max(1 - gone, 1e-3); l.core.position.y = -l.bottom + (l.bottom - l.top) * (1 - gone) / 2; }
      const lift = smooth(sL.top + 0.2, sL.bottom, d);
      for (const { m, k, a, b } of slabs) { const u = smooth(k / M.SLABS * 0.6, 0.4 + k / M.SLABS * 0.6, lift); m.position.copy(a).lerp(b, u); m.position.y += 1.2 * Math.sin(Math.PI * u); }
    });
  }

  // ---------- 1.1 the Ambum stone: a long-snouted head on a pestle-like body, forelimbs folded under the chin ----------
  {
    const g0 = turntable(root, ST.ambum), g = asm('ambum', g0, { title: work(9).title, sub: `${work(9).medium} · de unos ${M.AMBUM.cm} cm de alto` });
    // the body: a turned, pestle-like column, flat at the base, swelling at the belly, narrowing to the neck
    part(g, lathe([[0, 0], [0.4, 0], [0.46, 0.06], [0.5, 0.32], [0.48, 0.68], [0.41, 1.0], [0.33, 1.24], [0.3, 1.36], [0, 1.42]]).scale(1, 1, 0.82), { pal: 'paper', tone: 'mid', name: "Cuerpo (su base plana quizá sea un mazo de mortero)" });
    // the head: a great rounded cranium, as big as the body is wide, tipped forward
    const head = part(g, new THREE.SphereGeometry(0.42, 32, 20).scale(0.92, 0.84, 1.12), { pal: 'paper', tone: 'mid', name: "Cabeza", pos: [0, 1.62, 0.04], rot: [0.3, 0, 0], ex: [0, 0.35, 0] });
    for (const sx of [-1, 1]) {
      part(g, new THREE.TorusGeometry(0.085, 0.024, 8, 24), { pal: 'paper', tone: 'mid', name: "Arco superciliar alrededor del ojo", pos: [sx * 0.27, 1.7, 0.27], rot: [0, sx * 0.75, 0], ex: [0, 0.35, 0] });
      part(g, new THREE.SphereGeometry(0.05, 12, 8), { pal: 'ink', tone: 'mid', name: "Ojo", pos: [sx * 0.28, 1.7, 0.27], ex: [0, 0.35, 0] });
    }
    // the long snout, bending down: the feature that makes it an echidna, a bird or an embryo
    const sn = asm('snout', g, { title: "El hocico largo", sub: "¿de un equidna? ¿de un ave? ¿de un embrión?" });
    const A = V(0, 1.58, 0.36), Bp = V(0, 1.42, 0.72), Cp = V(0, 1.1, 0.86);
    const snout = limb(sn, A, Bp, 0.19, 0.14, { pal: 'red', tone: 'hi', name: "Hocico largo", ex: [0, 0.2, 0.5] });
    limb(sn, Bp, Cp, 0.14, 0.055, { pal: 'red', tone: 'hi', name: "Hocico largo", ex: [0, 0.2, 0.5] });
    part(sn, new THREE.SphereGeometry(0.14, 16, 10), { pal: 'red', tone: 'hi', name: "Hocico largo", pos: Bp.toArray(), ex: [0, 0.2, 0.5] });
    // forelimbs folded up under the chin, hind legs tucked at the base
    for (const sx of [-1, 1]) {
      const sh = V(sx * 0.3, 1.2, 0.14), el = V(sx * 0.36, 0.88, 0.38), hd = V(sx * 0.08, 1.02, 0.7);
      limb(g, sh, el, 0.1, 0.085, { pal: 'paper', tone: 'mid', name: "Extremidad delantera doblada hacia el pecho", ex: [sx * 0.4, 0, 0.3] });
      limb(g, el, hd, 0.085, 0.07, { pal: 'paper', tone: 'mid', name: "Extremidad delantera doblada hacia el pecho", ex: [sx * 0.4, 0, 0.3] });
      part(g, new THREE.SphereGeometry(0.29, 20, 14).scale(0.62, 1, 1.15), { pal: 'paper', tone: 'mid', name: "Pata trasera, recogida", pos: [sx * 0.4, 0.34, 0.1], ex: [sx * 0.35, -0.1, 0] });
      part(g, new THREE.SphereGeometry(0.11, 14, 10).scale(1, 0.7, 1.6), { pal: 'paper', tone: 'mid', name: "Pie", pos: [sx * 0.27, 0.08, 0.4], ex: [sx * 0.35, -0.1, 0.2] });
    }
    labels.push(mark('snout', () => snout.getWorldPosition(T1).add(V(0, 0.55, 0))), mark("extremidades delanteras dobladas", () => head.getWorldPosition(T2).add(V(0, -0.85, 0)).addScaledVector(V(Math.sin(g0.rotation.y), 0, Math.cos(g0.rotation.y)), 0.9), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'ambum'); });
  }

  // ---------- 1.1 the Tlatilco figurine: bulbous thighs tapering to points, a small waist and arms, a head with two faces ----------
  {
    const g0 = turntable(root, ST.tlatilco), g = asm('tlatilco', g0, { title: work(10).title, sub: `${work(10).culture || work(10).place} · ${work(10).date}` });
    // the legs: each a gourd, swelling at the thigh and tapering to a point with no foot
    const leg = lathe([[0, 0], [0.06, 0.04], [0.12, 0.22], [0.21, 0.48], [0.29, 0.7], [0.32, 0.86], [0.28, 0.98], [0, 1.02]], 32);
    for (const sx of [-1, 1]) part(g, leg, { pal: 'paper', tone: 'mid', name: "Muslo y pierna, que se ensanchan y se afinan", pos: [sx * 0.22, 0, 0], rot: [0, 0, sx * 0.07], ex: [sx * 0.3, 0, 0] });
    part(g, new THREE.SphereGeometry(1, 28, 16).scale(0.56, 0.3, 0.36), { pal: 'paper', tone: 'mid', name: "Caderas anchas", pos: [0, 1.0, 0] });
    // the torso: pinched at the waist, small breasts, stubby arms
    part(g, lathe([[0, 0], [0.3, 0], [0.19, 0.16], [0.15, 0.3], [0.19, 0.5], [0.24, 0.62], [0.2, 0.7], [0, 0.72]]).scale(1, 1, 0.72), { pal: 'paper', tone: 'mid', name: "Cintura y torso estrechos", pos: [0, 1.05, 0], ex: [0, 0.3, 0] });
    for (const sx of [-1, 1]) {
      part(g, new THREE.SphereGeometry(0.075, 14, 10), { pal: 'paper', tone: 'mid', name: "Pecho", pos: [sx * 0.1, 1.5, 0.14], ex: [0, 0.3, 0] });
      limb(g, V(sx * 0.2, 1.66, 0), V(sx * 0.36, 1.4, 0.08), 0.07, 0.045, { pal: 'paper', tone: 'mid', name: "Brazo pequeño", ex: [sx * 0.3, 0.3, 0] });
    }
    // the head: one broad head, two faces side by side sharing a middle eye
    const hg = new THREE.Group(); hg.position.set(0, 2.04, 0); g.add(hg);
    part(g, cyl(0.09, 0.16, 16), { pal: 'paper', tone: 'mid', name: "Cuello", pos: [0, 1.82, 0], ex: [0, 0.5, 0] });
    part(hg, new THREE.SphereGeometry(1, 32, 18).scale(0.44, 0.25, 0.18), { pal: 'paper', tone: 'mid', name: "Cabeza, lo bastante ancha para dos rostros", ex: [0, 0.6, 0] });
    part(hg, new THREE.SphereGeometry(1, 28, 12, 0, TAU, 0, Math.PI / 2).scale(0.45, 0.2, 0.2), { pal: 'base', tone: 'mid', name: "Cabello o tocado", pos: [0, 0.07, -0.01], ex: [0, 0.9, 0] });
    const fc = asm('faces', g, { title: "Dos rostros, tres ojos", sub: "una cabeza: dualidad, transformación" });
    const eye = new THREE.SphereGeometry(1, 14, 8).scale(0.055, 0.025, 0.02);
    const feat = (nm, geo, x, y, z, pal) => { const m = part(fc, geo, { pal, tone: pal === 'red' ? 'hi' : 'mid', name: nm, pos: [x, 2.04 + y, z], ex: [x * 0.6, 0.6, 0.3] }); return m; };
    feat("Ojo del primer rostro", eye, -0.3, 0.04, 0.13, 'ink'); feat("Ojo central compartido", eye, 0, 0.04, 0.18, 'ink');
    feat("Nariz del primer rostro", box(0.06, 0.1, 0.06, 0.02), -0.15, -0.03, 0.17, 'paper'); feat("Boca del primer rostro", box(0.1, 0.025, 0.03, 0.01), -0.15, -0.13, 0.15, 'ink');
    const f2 = feat("Ojo del segundo rostro", eye, 0.3, 0.04, 0.13, 'red');
    feat("Nariz del segundo rostro", box(0.06, 0.1, 0.06, 0.02), 0.15, -0.03, 0.17, 'red'); feat("Boca del segundo rostro", box(0.1, 0.025, 0.03, 0.01), 0.15, -0.13, 0.15, 'red');
    labels.push(mark("dos rostros, tres ojos", () => f2.getWorldPosition(T1).add(V(0.3, 0.45, 0))), mark("caderas anchas", () => V(ST.tlatilco, 1.2, 0).add(V(0.95, 0, 0)), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'tlatilco'); });
  }

  // ---------- 1.2 the camelid sacrum: the bone already a head (its natural holes eyes), and the carver's few marks ----------
  {
    const X = ST.sacrum, g0 = turntable(root, X), g = asm('sacrum', g0, { title: work(3).title, sub: `${work(3).medium} · ${work(3).date}` });
    part(g, box(0.7, 0.16, 0.5, 0.03), { pal: 'base', tone: 'lo', name: "Soporte", pos: [0, 0.08, 0] });
    // the sacrum seen from the front, stood on its tip: broad wings at the top (the ears), tapering to the muzzle
    const bone = new THREE.Group(); bone.position.set(0, 0.16, 0); bone.rotation.x = -0.12; g.add(bone);
    // the bone curves back toward its edges: z follows bz(x)
    const bz = x => 0.12 * (Math.cos(1.7 * x) - 1), curve = geo => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + bz(p.getX(i))); geo.computeVertexNormals(); return geo; };
    part(bone, curve(flat(smoothPts([[-0.84, 1.55], [-0.62, 1.74], [-0.22, 1.66], [0, 1.58], [0.22, 1.66], [0.62, 1.74], [0.84, 1.55], [0.7, 1.24], [0.48, 0.9], [0.32, 0.5],
      [0.21, 0.12], [0.1, 0.0], [-0.1, 0.0], [-0.21, 0.12], [-0.32, 0.5], [-0.48, 0.9], [-0.7, 1.24]]), 0.3, 0.08)), { pal: 'paper', tone: 'mid', name: "Sacro de un camélido extinto" });
    tube(bone, [[0, 1.5, 0.21], [0, 1.0, 0.23], [0, 0.4, 0.22]], 0.04, { pal: 'paper', tone: 'mid', name: "Cresta en el centro del hueso" });
    // the sacral foramina, the bone's own holes in pairs: the top pair reads as eyes
    const holes = [[0.3, 1.26, 0.07], [0.27, 0.98, 0.058], [0.23, 0.72, 0.046], [0.18, 0.5, 0.036]].flatMap(([x, y, r]) => [-1, 1].map(sx => [[sx * x, y, 0.235 + bz(x)], [Math.PI / 2, 0, 0], [r, 1, r]]));
    many(bone, cyl(1, 0.03, 20), holes, { pal: 'dark', tone: 'mid', name: "Orificios naturales del hueso (interpretados como ojos)" });
    // the carver's additions: nostrils cut at the tip and grooves that shape the muzzle; they appear each loop
    const cuts = [[-0.065, 0.24, "Fosa nasal tallada"], [0.065, 0.24, "Fosa nasal tallada"]].map(([x, y, nm]) => part(bone, cyl(0.045, 0.04, 16).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: nm, pos: [x, y, 0.235 + bz(x)] }));
    for (const sx of [-1, 1]) { const c = limb(bone, V(sx * 0.13, 0.3, 0.235 + bz(0.13)), V(sx * 0.24, 0.72, 0.235 + bz(0.24)), 0.022, 0.022, { pal: 'red', tone: 'hi', name: "Ranura tallada a lo largo del hocico" }); cuts.push(c); }
    for (const c of cuts) c.userData.home = null;
    labels.push(mark("fosas nasales talladas", () => cuts[0].getWorldPosition(T1).add(V(-0.7, -0.15, 0))), mark("orificios naturales: ojos", () => V(X, 1.95, 0).add(V(0.9, 0, 0)), 'axis'));
    ups.push(s => { const u = M.U(s, 'sacrum'); g0.rotation.y = 0.6 * Math.sin(TAU * u); cuts.forEach((c, i) => grow(c, smooth(0.15 + 0.12 * i, 0.25 + 0.12 * i, u) * (1 - smooth(0.92, 1, u)))); });
  }

  // ---------- 1.2 Tassili n'Ajjer: the running horned woman on the shelter wall, and the Sahara drying behind it ----------
  {
    const X = ST.tassili;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "Sahara" });
    const wg = asm('water', root, { title: "Un Sáhara verde", sub: `el Período Húmedo Africano, hacia ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} a. C.` });
    const lake = part(wg, cyl(2.2, 0.06, 40), { pal: 'blue', tone: 'mid', name: "Lagos y praderas (secos hacia 3500 a. C.)", pos: [X + 2.2, 0.03, 1.2] }); lake.userData.home = null;
    // the rock shelter: a back wall and an overhang; the painting on the wall
    part(root, box(5.2, 0.5, 2.0, 0.08), { pal: 'dark', tone: 'mid', name: "Saliente del abrigo rocoso", pos: [X - 1.3, 3.7, -0.9] });
    const pan = panel(root, { at: [X - 1.3, 0, -1.6], w: 4.6, h: 3.4, frame: 0, pal: 'base', name: "Pared de roca del abrigo" });
    pan.group.updateWorldMatrix(true, false);
    const Lp = (x, y, lift = 0.1) => pan.P(x / pan.w + 0.5, y / pan.h, lift);
    const fg = asm('runner', root, { title: work(4).title, sub: `${work(4).medium} · ${work(4).date}` });
    // she runs to the right, leaning in: horns curving out from the head, arms flung wide trailing fringes, a dotted
    // body, a girdle at the hips, legs in a long stride with fringes at the knees
    const HIP = [-0.05, 1.45], NECK = [0.12, 2.12], SH = [0.08, 2.0], HEAD = [0.2, 2.33];
    limb(fg, Lp(...HIP), Lp(...NECK), 0.15, 0.1, { pal: 'red', tone: 'mid', name: "Torso, punteado de pintura" });
    part(fg, new THREE.SphereGeometry(1, 20, 12).scale(0.24, 0.12, 0.08), { pal: 'red', tone: 'mid', name: "Cinturón en las caderas", pos: Lp(...HIP).toArray(), rot: [0, 0, 0.25] });
    part(fg, new THREE.SphereGeometry(0.13, 18, 12), { pal: 'red', tone: 'mid', name: "Cabeza", pos: Lp(...HEAD).toArray() });
    for (const h of [[[0.12, 2.4], [-0.15, 2.44], [-0.4, 2.52], [-0.52, 2.66]], [[0.29, 2.4], [0.55, 2.44], [0.8, 2.52], [0.92, 2.66]]])
      tube(fg, h.map(p => Lp(...p)), 0.035, { pal: 'red', tone: 'hi', name: "Cuernos (o un tocado de cuernos)" });
    many(fg, new THREE.SphereGeometry(0.03, 8, 6), [[0.0, 1.62], [0.06, 1.75], [-0.02, 1.85], [0.08, 1.92], [0.03, 1.55], [0.1, 1.68]].map(([x, y]) => [Lp(x, y, 0.22).toArray()]), { pal: 'paper', tone: 'mid', name: "Puntos pintados en el cuerpo" });
    const R = (nm, r = 0.06) => rod(fg, { r, pal: 'red', tone: 'mid', name: nm });
    const limbs = { thigh1: R("Pierna, que avanza a zancadas", 0.075), shin1: R("Pierna, que avanza a zancadas", 0.06), thigh2: R("Pierna, lanzada hacia atrás", 0.075), shin2: R("Pierna, lanzada hacia atrás", 0.06),
      arm1: R("Brazo, lanzado hacia adelante", 0.05), fore1: R("Brazo, lanzado hacia adelante", 0.045), arm2: R("Brazo, lanzado hacia atrás", 0.05), fore2: R("Brazo, lanzado hacia atrás", 0.045) };
    const fringe = Array.from({ length: 16 }, () => R("Flecos que ondean desde brazos y piernas", 0.015));
    const joints = Array.from({ length: 4 }, () => { const d = dot(fg, { r: 0.06, pal: 'red', tone: 'mid', name: "Rodilla o codo" }); d.userData.home = null; return d; });
    const add = (a, b) => [a[0] + b[0], a[1] + b[1]], lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    let yr = M.SAHARA.from;
    labels.push({ ...mark('', () => V(X + 2.2, 0.4, 3.0), 'board'), text: () => M.fmtYear(yr) }, mark("mujer con cuernos que corre", () => Lp(0.2, 3.15, 0.3)), mark('horns', () => Lp(1.2, 2.8, 0.3), 'axis'), mark('fringes', () => Lp(1.25, 1.95, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'tassili'); yr = M.saharaYear(u);
      grow(lake, Math.max(M.wetness(yr), 1e-3)); lake.visible = M.wetness(yr) > 0.01;
      // the stride: three per loop, legs swinging about the hip and arms the other way
      const w = Math.sin(TAU * 3 * u);
      const K1 = add(HIP, [0.42 + 0.06 * w, -0.38]), F1 = add(K1, [0.22 + 0.05 * w, -0.5]), K2 = add(HIP, [-0.3 - 0.06 * w, -0.4]), F2 = add(K2, [-0.45 - 0.05 * w, -0.22]);
      const E1 = add(SH, [0.42, 0.06 - 0.04 * w]), H1 = add(E1, [0.36, 0.14]), E2 = add(SH, [-0.42, -0.04 + 0.04 * w]), H2 = add(E2, [-0.34, -0.02]);
      const seg = [[limbs.thigh1, HIP, K1], [limbs.shin1, K1, F1], [limbs.thigh2, HIP, K2], [limbs.shin2, K2, F2], [limbs.arm1, SH, E1], [limbs.fore1, E1, H1], [limbs.arm2, SH, E2], [limbs.fore2, E2, H2]];
      for (const [m, a, b] of seg) setRod(m, Lp(...a), Lp(...b));
      [K1, K2, E1, E2].forEach((p, i) => joints[i].position.copy(Lp(...p)));
      // fringes hang from the arms and trail behind the shins
      let k = 0;
      for (const [a, b] of [[SH, E1], [E1, H1], [SH, E2], [E2, H2]]) for (const t of [0.35, 0.8]) { const p = lerp2(a, b, t); setRod(fringe[k++], Lp(...p), Lp(...add(p, [-0.03, -0.2]))); }
      for (const [a, b] of [[K1, F1], [K2, F2]]) for (const t of [0.0, 0.25, 0.5, 0.75]) { const p = lerp2(a, b, t); setRod(fringe[k++], Lp(...p), Lp(...add(p, [-0.2, 0.03]))); }
    });
  }

  // ---------- 1.2 the beaker from Susa: a tall thin-walled cup turning, its painted registers ----------
  {
    const X = ST.beaker, H = 3, R = H * M.BEAKER.d / M.BEAKER.h / 2;
    part(root, cyl(1.4, 0.12, 48), { pal: 'base', tone: 'lo', name: "Plataforma giratoria", pos: [X, 0.3, 0] });
    part(root, cyl(0.12, 0.3, 16), { pal: 'dark', tone: 'lo', name: "Eje de la plataforma giratoria", pos: [X, 0.15, 0] });
    const g0 = new THREE.Group(); g0.position.set(X, 0.36, 0); root.add(g0);
    // the profile: nearly a cylinder, a narrower foot flaring a little to the rim (a tumbler, not a bowl)
    const prof = [[0.68, 0], [0.71, 0.03], [0.76, 0.3], [0.86, 0.65], [0.95, 0.9], [1.0, 1.0]].map(([r, v]) => new THREE.Vector2(R * r, H * v));
    const bg = asm('beaker', g0, { title: work(5).title, sub: `${work(5).place} · ${work(5).date} · ${M.BEAKER.h} cm de alto` });
    const cup = part(bg, new THREE.LatheGeometry(prof, 64), { pal: 'paper', tone: 'mid', name: "Vaso de terracota pintada" });
    cup.material = cup.material.clone(); cup.material.side = THREE.DoubleSide;
    const radAt = v => { for (let i = 1; i < prof.length; i++) if (v * H <= prof[i].y) { const a = prof[i - 1], b = prof[i], t = (v * H - a.y) / (b.y - a.y); return a.x + (b.x - a.x) * t; } return prof[prof.length - 1].x; };
    // a point on the wall: angle θ round the cup (0 faces +z), height v, lifted off the surface
    const on = (th, v, off = 0.015) => { const r = radAt(v) + off; return V(r * Math.sin(th), v * H, r * Math.cos(th)); };
    // painted dark bands: the rim, the lines between registers, the foot
    const band = (v0, v1, nm) => { const m = shadeMat('ink').clone(); m.side = THREE.DoubleSide; part(bg, new THREE.CylinderGeometry(radAt(v1) + 0.012, radAt(v0) + 0.012, (v1 - v0) * H, 64, 1, true), { pal: 'ink', tone: 'mid', name: nm, pos: [0, (v0 + v1) / 2 * H, 0], mat: m }); };
    band(0.975, 1, "Banda oscura en el borde"); band(0.84, 0.855, "Línea entre los registros"); band(0.705, 0.725, "Línea entre los registros"); band(0.0, 0.17, "Pie pintado de oscuro");
    // birds: a frieze of long necks, like a row of notes
    const reg = Object.fromEntries(M.REGISTERS.map(r => [r.key, r]));
    const birds = asm('birds', g0, { title: reg.birds.name, sub: "un registro pintado" }), NB = 30, [b0, b1] = reg.birds.v;
    const BL = [];
    for (let i = 0; i < NB; i++) { const th = TAU * i / NB; BL.push([on(th, (b0 + b1) / 2).toArray(), [0, th, 0]]); }
    many(birds, box(0.022, (b1 - b0) * H * 0.62, 0.02, 0.005), BL, { pal: 'blue', tone: 'mid', name: "Cuello largo de un ave zancuda" });
    many(birds, new THREE.SphereGeometry(1, 12, 8).scale(0.05, 0.035, 0.02), BL.map(([p, r]) => [on(r[1] - 0.03, b0 + 0.02).toArray(), r]), { pal: 'blue', tone: 'mid', name: "Cuerpo de un ave zancuda" });
    many(birds, box(0.06, 0.022, 0.02, 0.005), BL.map(([p, r]) => [on(r[1] + 0.025, b1 - 0.012).toArray(), r]), { pal: 'blue', tone: 'mid', name: "Cabeza y pico de un ave zancuda" });
    // dogs: stretched out at full run, end to end round the cup
    const dogs = asm('dogs', g0, { title: reg.dogs.name, sub: "un registro pintado" }), ND = 5, [d0, d1] = reg.dogs.v, dv = (d0 + d1) / 2;
    const DB = [], DL = [], DH = [];
    for (let i = 0; i < ND; i++) {
      const th = TAU * i / ND;
      for (const t of [-0.16, -0.08, 0, 0.08, 0.16]) DB.push([on(th + t, dv + 0.005).toArray(), [0, th + t, 0]]);
      for (const [t, a] of [[0.24, -0.9], [0.2, -0.7], [-0.2, 0.8], [-0.24, 0.9]]) DL.push([on(th + t, dv - 0.025).toArray(), [0, th + t, a]]);
      DH.push([on(th + 0.27, dv + 0.018).toArray(), [0, th + 0.27, 0]]); DH.push([on(th - 0.28, dv + 0.02).toArray(), [0, th - 0.28, 0.6]]);
    }
    many(dogs, box(0.15, 0.05, 0.02, 0.008), DB, { pal: 'blue', tone: 'mid', name: "Perro, estirado" });
    many(dogs, box(0.018, 0.12, 0.02, 0.005), DL, { pal: 'blue', tone: 'mid', name: "Patas totalmente extendidas" });
    many(dogs, box(0.08, 0.04, 0.02, 0.008), DH, { pal: 'blue', tone: 'mid', name: "Cabeza y cola" });
    // the ibex, front and back: a body of two triangles, and horns swelling into a great circle over it
    const ib = asm('ibex', g0, { title: reg.ibex.name, sub: "el registro principal" }), [i0, i1] = reg.ibex.v;
    const ibexBody = flat([[[-0.21, 0.08], [-0.21, -0.08], [0, 0]], [[0.21, 0.08], [0.21, -0.08], [0, 0]]], 0.03);
    for (const th0 of [0, Math.PI]) {
      const ar = s => th0 + s / radAt(0.4);   // arc length → angle round the cup
      const vb = i0 + 0.07, body = part(ib, ibexBody.clone(), { pal: 'red', tone: 'mid', name: "Cuerpo del íbice: dos triángulos", pos: on(th0, vb, 0.03).toArray(), rot: [0, th0, 0] });
      for (const [s, a] of [[-0.19, 0.12], [-0.15, -0.05], [0.15, 0.05], [0.19, -0.12]]) limb(ib, on(ar(s), vb - 0.025, 0.02), on(ar(s + a * 0.3), vb - 0.075, 0.02), 0.012, 0.01, { pal: 'red', tone: 'mid', name: "Pata del íbice" });
      const head = on(ar(0.27), vb + 0.06, 0.025);
      limb(ib, on(ar(0.19), vb + 0.02, 0.02), head, 0.025, 0.018, { pal: 'red', tone: 'mid', name: "Cuello y cabeza del íbice" });
      limb(ib, head, on(ar(0.29), vb + 0.02, 0.02), 0.01, 0.008, { pal: 'red', tone: 'mid', name: "Barba" });
      // the horns: from the head up and back round a circle, almost closing over the rump
      const cy = 0.49, rh = 0.5, horn = [on(ar(0.27), vb + 0.075, 0.03)];
      for (let k = 0; k <= 26; k++) { const a = -0.95 + (TAU * 0.86) * k / 26; horn.push(on(ar(rh * Math.cos(a) * 0.95), cy + rh * Math.sin(a) / H, 0.03)); }
      tube(ib, horn, 0.035, { pal: 'red', tone: 'hi', name: "Cuernos, un gran círculo" });
      // inside the circle a smaller ring and a cross: the geometric motif
      const ring = []; for (let k = 0; k <= 32; k++) { const a = TAU * k / 32; ring.push(on(ar(0.2 * Math.cos(a)), cy + 0.2 * Math.sin(a) / H, 0.025)); }
      tube(ib, ring, 0.015, { pal: 'ink', tone: 'mid', name: "Motivo geométrico dentro de los cuernos" });
      limb(ib, on(ar(-0.2), cy, 0.025), on(ar(0.2), cy, 0.025), 0.012, 0.012, { pal: 'ink', tone: 'mid', name: "Motivo geométrico dentro de los cuernos" });
      limb(ib, on(th0, cy - 0.2 / H, 0.025), on(th0, cy + 0.2 / H, 0.025), 0.012, 0.012, { pal: 'ink', tone: 'mid', name: "Motivo geométrico dentro de los cuernos" });
      // the panel's frame: dark uprights either side
      for (const sx of [-1, 1]) limb(bg, on(ar(sx * 0.62), i0 - 0.04, 0.012), on(ar(sx * 0.62), i1 + 0.03, 0.012), 0.02, 0.02, { pal: 'ink', tone: 'mid', name: "Marco del panel del íbice" });
    }
    const side = (v, dx = 0.6) => V(X + R + dx, 0.36 + v * H, 0);
    labels.push(mark('birds', () => side(0.92), 'axis'), mark('dogs', () => side(0.78), 'axis'), mark("cuernos del íbice", () => side(0.5, 0.75), 'axis'));
    ups.push(s => { g0.rotation.y = TAU * M.BEAKER.turns * M.U(s, 'beaker'); });
  }

  // ---------- 1.2 the anthropomorphic stele: a slab cut to a head and shoulders, the person in low relief ----------
  {
    const g0 = turntable(root, ST.stele, { r: 1.3 }), g = asm('stele', g0, { title: work(6).title, sub: `${work(6).place} · ${work(6).date} · ${work(6).medium}` });
    // the outline: a rounded head on a short neck, square shoulders, the body slightly narrowing to the foot
    part(g, flat(smoothPts([[-0.5, 0], [0, -0.02], [0.5, 0], [0.53, 1.2], [0.56, 2.12], [0.5, 2.34], [0.28, 2.44], [0.27, 2.56], [0.36, 2.72], [0.38, 2.96], [0.28, 3.16],
      [0, 3.24], [-0.28, 3.16], [-0.38, 2.96], [-0.36, 2.72], [-0.27, 2.56], [-0.28, 2.44], [-0.5, 2.34], [-0.56, 2.12], [-0.53, 1.2]], 120), 0.22, 0.04),
    { pal: 'paper', tone: 'mid', name: "Losa de arenisca, tallada en forma de cabeza y hombros" });
    const z = 0.16, rel = (nm, geo, x, y, o = {}) => part(g, geo, { pal: 'base', tone: 'mid', name: nm, pos: [x, y, z], ex: [0, 0, 0.4], ...o });
    // the face
    for (const sx of [-1, 1]) {
      tube(g, [[sx * 0.24, 2.9, z], [sx * 0.13, 2.97, z + 0.01], [sx * 0.03, 2.93, z]], 0.022, { pal: 'base', tone: 'mid', name: "Ceja", ex: [0, 0, 0.4] });
      rel("Ojo", new THREE.SphereGeometry(1, 14, 8).scale(0.07, 0.035, 0.03), sx * 0.13, 2.86);
    }
    rel("Nariz", box(0.07, 0.22, 0.07, 0.02), 0, 2.76); rel("Boca", box(0.17, 0.035, 0.04, 0.01), 0, 2.6);
    // the double cord, slung from one shoulder across the chest
    for (const d of [0, 0.07]) tube(g, [[-0.36 + d, 2.3, z + 0.01], [-0.05 + d, 1.95, z + 0.02], [0.3 + d, 1.55, z + 0.01]], 0.022, { pal: 'base', tone: 'mid', name: "Cordón doble sobre el hombro", ex: [0, 0, 0.5] });
    const belt = rel("Correa", box(1.06, 0.11, 0.06, 0.02), 0, 1.42);
    // the double-bladed dagger at the belt: crescent pommel, grip, guard, a blade sharp on both edges
    const dg = new THREE.Group(); dg.position.set(0.12, 1.1, z + 0.03); dg.rotation.z = -1.0; dg.scale.setScalar(1.3); g.add(dg);
    const dpart = (nm, geo, y, o = {}) => part(dg, geo, { pal: 'red', tone: 'hi', name: nm, pos: [0, y, 0], ex: [0.4, 0, 0.6], ...o });
    dpart("Daga: pomo en media luna", new THREE.TorusGeometry(0.08, 0.02, 8, 20, Math.PI), 0.2, { rot: [0, 0, Math.PI] });
    dpart("Daga: empuñadura", box(0.05, 0.16, 0.04, 0.01), 0.1); dpart("Daga: guarda", box(0.17, 0.04, 0.04, 0.01), 0.0);
    const dag = dpart("Daga de doble filo", flat([[0, -0.68], [0.07, -0.12], [0.05, -0.02], [-0.05, -0.02], [-0.07, -0.12]], 0.04), 0);
    labels.push(mark('dagger', () => dag.getWorldPosition(T1).add(V(0.55, -0.3, 0))), mark('belt', () => belt.getWorldPosition(T2).add(V(-0.95, 0, 0)), 'axis'), mark('face', () => V(ST.stele, 3.55, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.8 * Math.sin(M.turn(s, 'stele')); });
  }

  // ---------- 1.2 the jade cong: a square tube in tiers, a face at every corner, a round bore with collars, sawn with cord and sand ----------
  {
    const X = ST.cong, side = 1.25, h = 2.8, th = h / M.CONG.tiers, rb = side * 0.34, hs = side / 2;
    ground(root, { at: [X, 0, 0], w: 5, d: 4, name: "Mesa de trabajo" });
    const g0 = new THREE.Group(); g0.position.set(X, 0.18, 0); root.add(g0);
    const cg = asm('cong', g0, { title: work(7).title, sub: `${work(7).place} · ${work(7).date}` });
    // a tier's plan: a square with a vertical channel down the middle of each side (so each side reads as two corners), and the bore
    const gw = 0.13, gd = 0.07, plan = [];
    for (const [ax, ay, bx, by] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) {
      const P = (t, d) => { const x = ax * hs + (bx - ax) * hs * t, y = ay * hs + (by - ay) * hs * t, nx = (ay === by ? 0 : -ax), ny = (ax === bx ? 0 : -ay); return [x + nx * d, y + ny * d]; };
      plan.push(P(0, 0), P(0.5 - gw / side, 0), P(0.5 - gw / side, gd), P(0.5 + gw / side, gd), P(0.5 + gw / side, 0));
    }
    const sq = shape(plan), hole = new THREE.Path(); hole.absarc(0, 0, rb, 0, TAU, true); sq.holes.push(hole);
    const tierGeo = new THREE.ExtrudeGeometry(sq, { depth: th - 0.04, bevelEnabled: false, curveSegments: 32 }).rotateX(-Math.PI / 2);
    // the corner faces: two raised bands (a headdress) across each half-face, faint ring eyes either side of the corner
    const bands = [], eyes = [];
    for (let t = 0; t < M.CONG.tiers; t++) {
      const y0 = t * th, k = 0.9 + 0.1 * t / (M.CONG.tiers - 1);   // narrowing a little toward the foot, as cong do
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const cx = a * hs * k, cz = b * hs * k, L = (hs - gw) * k - 0.04;
        for (const yy of [0.66, 0.84]) {
          bands.push([[cx + a * 0.015, y0 + yy * th, cz - b * L / 2], [0, 0, 0], [0.04, 0.05, L]]);
          bands.push([[cx - a * L / 2, y0 + yy * th, cz + b * 0.015], [0, 0, 0], [L, 0.05, 0.04]]);
        }
        eyes.push([[cx + a * 0.01, y0 + 0.36 * th, cz - b * 0.16 * k], [0, Math.PI / 2, 0], 0.6], [[cx - a * 0.16 * k, y0 + 0.36 * th, cz + b * 0.01], [0, 0, 0], 0.6]);
      }
      part(cg, tierGeo.clone().scale(k, 1, k), { pal: 'paper', tone: 'mid', name: `Cuerpo cuadrado, nivel ${t + 1} de ${M.CONG.tiers}`, pos: [0, y0, 0], ex: [0, 0.25 * t, 0] });
    }
    many(cg, box(1, 1, 1, 0.005), bands, { pal: 'base', tone: 'mid', name: "Bandas de un tocado de plumas, en cada esquina" });
    many(cg, new THREE.TorusGeometry(0.075, 0.02, 8, 24), eyes, { pal: 'base', tone: 'mid', name: "Ojos anillados del rostro en cada esquina (desgastados)" });
    const bg = asm('bore', g0, { title: "La perforación redonda", sub: "taladrada desde ambos extremos" });
    // the bore's wall, a red lining just inside the hole, and the round collars standing proud at top and foot
    const lin = shadeMat('red').clone(); lin.side = THREE.DoubleSide;
    part(bg, new THREE.CylinderGeometry(rb - 0.01, rb - 0.01, h + 0.36, 40, 1, true), { pal: 'red', tone: 'hi', name: "Perforación redonda (el círculo dentro del cuadrado)", pos: [0, h / 2, 0], ex: [0, 1.8, 0], mat: lin });
    const cs = hs * 0.9, cr = 0.22, cq = new THREE.Shape(); cq.moveTo(-cs + cr, -cs); cq.lineTo(cs - cr, -cs); cq.absarc(cs - cr, -cs + cr, cr, -Math.PI / 2, 0); cq.lineTo(cs, cs - cr); cq.absarc(cs - cr, cs - cr, cr, 0, Math.PI / 2);
    cq.lineTo(-cs + cr, cs); cq.absarc(-cs + cr, cs - cr, cr, Math.PI / 2, Math.PI); cq.lineTo(-cs, -cs + cr); cq.absarc(-cs + cr, -cs + cr, cr, Math.PI, 1.5 * Math.PI);
    const ch = new THREE.Path(); ch.absarc(0, 0, rb, 0, TAU, true); cq.holes.push(ch);
    const collar = new THREE.ExtrudeGeometry(cq, { depth: 0.22, bevelEnabled: false, curveSegments: 24 }).rotateX(-Math.PI / 2);
    part(cg, collar, { pal: 'paper', tone: 'mid', name: "Collar en la parte superior (un cuadrado redondeado)", pos: [0, h - 0.04, 0], ex: [0, 1.8, 0] });
    part(cg, collar.clone(), { pal: 'paper', tone: 'mid', name: "Collar en la base", pos: [0, -0.18, 0], ex: [0, -0.2, 0] });
    part(bg, new THREE.TorusGeometry(rb, 0.035, 10, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Borde del orificio redondo", pos: [0, h + 0.18, 0], ex: [0, 1.8, 0] });
    // the cord saw, pulled back and forth across a corner, carrying wet sand
    const sg = asm('saw', g0, { title: "Aserrado por abrasión", sub: `jade ${M.CONG.mohsJade} en la escala de Mohs, hierro ${M.CONG.mohsIron}: más duro que las herramientas de metal` });
    const cord = rod(sg, { r: 0.03, pal: 'blue', name: "Cuerda con arena húmeda" }); cord.userData.home = null;
    labels.push(mark("redondo por dentro", () => V(X, h + 1.0, 0)), mark("cuadrado por fuera", () => V(X + side / 2 + 0.6, h * 0.7, side / 2), 'axis'), mark("un rostro en cada esquina", () => V(X - side / 2 - 0.9, h * 0.35, side / 2), 'axis'),
      mark("cuerda y arena", () => V(X - 1.6, h * 0.62, 0.9), 'axis'));
    ups.push(s => {
      const k = M.sawX(s);
      setRod(cord, V(X - 1.8 + 0.5 * k, h * 0.62, side / 2 + 0.05), V(X + 1.8 + 0.5 * k, h * 0.62, side / 2 + 0.05));
      g0.rotation.y = 0.25 * Math.sin(TAU * M.U(s, 'cong'));
    });
  }

  // ---------- 1.2 Lapita across the Pacific: a chart of the islands, each lit in the year its first Lapita pottery appears ----------
  // (longitude and latitude to scale; the coasts traced coarsely, the small islands as ovals)
  {
    const X = ST.lapita, K = 0.3, LON = 168, LAT = -12, at = (lo, la, y = 0) => V(X + (lo - LON) * K, y, -(la - LAT) * K);
    ground(root, { at: [X, 0, 0], w: 16, d: 9, name: "El Pacífico occidental" });
    part(root, box(4.4, 0.06, 2.0, 0.02), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X - 5.25, -0.03, 5.6] });
    const land = (name, pts) => slab(root, pts.map(([lo, la]) => [(lo - LON) * K, -(la - LAT) * K]), { at: [X, 0, 0], h: 0.05, pal: 'base', tone: 'lo', name });
    // an oval island: centre, half-length and half-width in degrees, the long axis at ang degrees from east
    const isle = (name, lo, la, a, b, ang = 0) => land(name, Array.from({ length: 20 }, (_, i) => { const t = TAU * i / 20, c = Math.cos(ang * DEG), s = Math.sin(ang * DEG), x = a * Math.cos(t), y = b * Math.sin(t); return [lo + x * c - y * s, la + x * s + y * c]; }));
    land("Australia (Cabo York y Queensland)", [[141.3, -10.7], [142.5, -10.7], [143.5, -12.5], [143.7, -14.2], [145.3, -15], [145.5, -16.5], [146.2, -18.5], [148.8, -20.5], [149.6, -22.3], [151, -23.8], [153, -25.3], [153.3, -27], [141.3, -27]]);
    land("Nueva Guinea", [[141.3, -2.6], [144, -3.8], [146, -5.2], [147.6, -6.3], [148.2, -8.2], [150.3, -10.4], [149.5, -10.6], [147.2, -9.8], [145.5, -8], [143.5, -8.6], [142.5, -9.3], [141.3, -9.1]]);
    land("Nueva Bretaña (archipiélago de Bismarck)", [[148.4, -5.6], [149.7, -5.4], [150.6, -5.5], [151.6, -4.9], [152.3, -4.2], [152.1, -5], [151.2, -6.0], [150.0, -6.3], [148.8, -6.1]]);
    land("Nueva Irlanda (archipiélago de Bismarck)", [[150.5, -2.4], [151.6, -2.9], [152.5, -3.6], [153.2, -4.6], [152.8, -4.9], [152.1, -4.0], [151.0, -3.2], [150.4, -2.7]]);
    isle("Manus", 147, -2.1, 0.5, 0.2);
    for (const [n, lo, la, a, b, ang] of [["Bougainville", 155.3, -6.2, 1.1, 0.35, -50], ["Choiseul", 157.1, -7.1, 0.6, 0.2, -40], ["Santa Isabel", 159.1, -8.2, 0.9, 0.2, -30], ["Nueva Georgia", 157.6, -8.3, 0.5, 0.2, -30],
      ["Guadalcanal", 160.1, -9.6, 0.75, 0.25, -15], ["Malaita", 161, -9, 0.85, 0.22, -50], ["Makira", 161.9, -10.5, 0.6, 0.2, -20], ["Nendo (islas de Santa Cruz)", 165.9, -10.75, 0.3, 0.13, 0],
      ["Espíritu Santo", 166.8, -15.3, 0.45, 0.3, -70], ["Malekula", 167.4, -16.2, 0.3, 0.2, -70], ["Pentecostés", 168.2, -15.7, 0.3, 0.08, -80], ["Éfaté", 168.3, -17.7, 0.25, 0.15], ["Erromango", 169, -18.8, 0.22, 0.15], ["Tanna", 169.3, -19.5, 0.15, 0.1],
      ["Nueva Caledonia (Grande Terre)", 165.6, -21.3, 2.0, 0.3, -35], ["Islas de la Lealtad", 167.6, -21.1, 0.3, 0.15, -35], ["Islas de la Lealtad", 168.1, -21.6, 0.3, 0.15, -35],
      ["Viti Levu (Fiyi)", 178, -17.8, 0.6, 0.4], ["Vanua Levu (Fiyi)", 179.2, -16.5, 0.8, 0.25, 20], ["Tongatapu (Tonga)", 184.8, -21.15, 0.22, 0.1], ["Vava‘u (Tonga)", 186, -18.65, 0.12, 0.1],
      ["Savai'i (Samoa)", 187.6, -13.6, 0.35, 0.2], ["Upolu (Samoa)", 188.2, -13.95, 0.35, 0.13, -10]]) isle(n, lo, la, a, b, ang);
    const g = asm('lapita', root, { title: "La cerámica lapita se extiende hacia el este", sub: `hacia ${-M.LAP.from}–${-M.LAP.to} a. C., unos ${M.lapKm.toLocaleString('en-US')} km` });
    const isl = M.LAPITA.map(p => {
      const o = new THREE.Group(); o.position.copy(at(...p.at, 0.05)); g.add(o);
      part(o, cyl(0.2, 0.1, 20), { pal: 'paper', tone: 'mid', name: p.name, pos: [0, 0.05, 0] });
      const lit = part(o, cyl(0.22, 0.14, 20), { pal: 'red', tone: 'hi', name: `${p.name}, hacia ${-p.y} a. C.`, pos: [0, 0.08, 0] }); lit.userData.home = null;
      return { p, lit };
    });
    // the canoe's route, island to island in date order
    const order = [...M.LAPITA].sort((a, b) => a.y - b.y), legs = order.slice(1).map(() => { const r = rod(g, { r: 0.03, pal: 'red', name: "Ruta de las canoas (esquemática)" }); r.userData.home = null; return r; });
    // the fragment itself, enlarged and stood in the Coral Sea: a curved piece of a pot wall, broken all round, with
    // dentate-stamped dots in bands and a stylised face (two eyes, a long nose under an arching brow)
    const fg = asm('shard', root, { title: work(11).title, sub: `${work(11).culture} · ${work(11).place} · ${work(11).date}` });
    const sh = new THREE.Group(); sh.position.copy(at(150.5, -31, 0)); sh.scale.setScalar(1.5); fg.add(sh);
    part(sh, box(1.2, 0.14, 0.5, 0.03), { pal: 'base', tone: 'lo', name: "Soporte", pos: [0, 0.07, 0] });
    const Rp = 1.8, bend = geo => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = x / Rp, r = Rp + z; p.setXYZ(i, r * Math.sin(a), p.getY(i), r * Math.cos(a) - Rp); } geo.computeVertexNormals(); return geo; };
    const sherd = flat([[-1.0, 0.1], [-0.7, 0], [-0.2, 0.05], [0.3, -0.02], [0.8, 0.08], [1.02, 0.4], [0.95, 0.8], [1.0, 1.2], [0.75, 1.48], [0.3, 1.42], [-0.1, 1.5], [-0.6, 1.45], [-0.95, 1.3], [-1.05, 0.8]], 0.1);
    part(sh, bend(sherd), { pal: 'paper', tone: 'mid', name: "Fragmento de la pared de una vasija (terracota)", pos: [0, 0.14, 0] });
    const onS = (x, y, off = 0.06) => { const a = x / Rp, r = Rp + off; return [r * Math.sin(a), 0.14 + y, r * Math.cos(a) - Rp]; };
    const dots = [];
    for (const y of [1.36, 1.28]) for (let x = -0.8; x <= 0.72; x += 0.055) dots.push(onS(x, y));
    for (let x = -0.85; x <= 0.85; x += 0.055) { const z = 0.3 + 0.08 * Math.abs(((x + 0.85) / 0.17) % 2 - 1); dots.push(onS(x, z), onS(x, z + 0.1)); }
    for (const [cx, cy] of [[-0.32, 0.9], [0.32, 0.9]]) for (const r of [0.07, 0.15]) { const n = Math.round(TAU * r / 0.05); for (let i = 0; i < n; i++) dots.push(onS(cx + r * Math.cos(TAU * i / n), cy + r * Math.sin(TAU * i / n))); }
    for (let y = 0.62; y <= 1.12; y += 0.05) dots.push(onS(-0.035, y), onS(0.035, y));
    for (let i = 0; i <= 22; i++) { const a = Math.PI * (0.1 + 0.8 * i / 22); dots.push(onS(-0.62 * Math.cos(a), 0.98 + 0.2 * Math.sin(a))); }
    many(sh, new THREE.SphereGeometry(0.022, 8, 6), dots.map(p => [p]), { pal: 'ink', tone: 'mid', name: "Estampado dentado: hileras de puntos presionados con una herramienta dentada" });
    part(sh, bend(box(1.9, 0.05, 0.06, 0.01).translate(0, 0, 0.05)), { pal: 'paper', tone: 'mid', name: "Carenación (el hombro agudo de la vasija)", pos: [0, 0.14 + 0.55, 0] });
    let yr = M.LAP.from;
    const OFF = { bismarck: [1.8, -0.3], reef: [0.2, -0.6], vanuatu: [1.4, 0], caledonia: [-2.2, 0], fiji: [0, -0.6], tonga: [0, 0.7], samoa: [0, -0.6] };
    labels.push(...isl.map(({ p }) => mark(p.name, () => at(...p.at, 0.3).add(V(OFF[p.key][0], 0, OFF[p.key][1])), 'axis')),
      { ...mark('', () => at(186, -26, 0.2), 'board'), text: () => M.fmtYear(yr) }, mark("el fragmento, ampliado", () => at(150.5, -31, 3.0)));
    ups.push(s => {
      yr = M.lapYear(M.U(s, 'lapita'));
      for (const { p, lit } of isl) grow(lit, smooth(p.y - 15, p.y + 25, yr));
      order.slice(1).forEach((p, i) => { const q = order[i], u = smooth(q.y, p.y, yr); legs[i].visible = u > 0.01; if (legs[i].visible) setRod(legs[i], at(...q.at, 0.17), at(...q.at, 0.17).lerp(at(...p.at, 0.17), u)); });
    });
  }

  // ---------- 1.3 Lascaux: the Hall of the Bulls at half scale, and a lamp carried in along its painted frieze ----------
  {
    const X = ST.lascaux, LEN = M.LASCAUX.len / 2, Wd = M.LASCAUX.wide / 2;
    ground(root, { at: [X, 0, 0], w: LEN + 1, d: Wd + 1.2, name: "Suelo de la cueva" });
    part(root, box(LEN, 1.1, 0.12, 0.02), { pal: 'base', tone: 'faint', name: "Pared inferior, debajo del friso", pos: [X, 0.55, -Wd / 2 - 0.06] });
    vault(root, { at: [X, 1.1, 0], w: Wd, len: LEN, pal: 'paper', name: "Techo de la cueva (la bóveda de la Sala)", ex: [0, 1.5, 0], opacity: 0.16 }).rotation.y = Math.PI / 2;
    const fz = -Wd / 2 + 0.02;
    // the frieze: aurochs (the largest about 5.2 m, drawn 2.6 here), horses, a stag, the 'unicorn' by the entrance; they
    // overlap, face both ways and stand on no ground line; the bulls' horns turned to face us (twisted perspective)
    const fg = asm('frieze', root, { title: "La Sala de los Toros", sub: `uros de hasta unos ${M.LASCAUX.bull} m de largo, caballos, ciervos` });
    const ANIM = [
      [3.7, 2.0, 1.15, -1, [AUROCHS, ...UNICORN], "El ‘unicornio’: una bestia extraña con dos cuernos rectos"],
      [2.5, 2.35, 0.8, -1, [HORSE], "Caballo"],
      [1.3, 1.85, 1.8, -1, [AUROCHS, ...HORNS], "Uro (toro)"],
      [0.5, 1.45, 0.6, -1, [HORSE], "Caballo pequeño"],
      [-0.4, 2.45, 0.55, -1, [DEER, ...ANTLERS], "Ciervo"],
      [-1.6, 1.8, M.LASCAUX.bull / 2, 1, [AUROCHS, ...HORNS], "Uro (toro), el más grande"],
      [-3.0, 1.35, 1.1, 1, [AUROCHS], "Vaca, en ocre rojo"],
      [-3.7, 2.3, 1.7, 1, [AUROCHS, ...HORNS], "Uro (toro)"],
    ];
    const blocks = ANIM.map(([x, y, L, s, outs, nm], i) => {
      const m = part(fg, flat(beast(outs, L, s), 0.04), { pal: 'red', tone: 'mid', name: nm, pos: [X + x, y, fz + 0.01 * i], ex: [0, 0, 0.6] });
      m.material = m.material.clone(); m.material.transparent = true; m.userData.home = null; return { m, x };
    });
    // a Lascaux lamp: a spoon of sandstone, the bowl holding fat and a wick, a handle to carry it
    const lg = asm('lamp', root, { title: "Una lámpara de piedra", sub: "grasa animal quemada en una mecha de fibra vegetal" });
    const lamp = new THREE.Group(); lg.add(lamp);
    part(lamp, lathe([[0, -0.06], [0.14, -0.05], [0.18, 0.02], [0.16, 0.04], [0.11, -0.01], [0, -0.02]], 28), { pal: 'paper', tone: 'mid', name: "Cuenco de la lámpara (arenisca)" });
    part(lamp, box(0.32, 0.05, 0.09, 0.02), { pal: 'paper', tone: 'mid', name: "Asa de la lámpara", pos: [0.3, -0.02, 0] });
    const flame = part(lamp, new THREE.ConeGeometry(0.06, 0.2, 14), { pal: 'red', tone: 'lit', name: "Llama (grasa animal)", pos: [0, 0.12, 0] });
    for (const o of lamp.children) o.userData.home = null;
    labels.push(mark("Sala de los Toros", () => V(X, 3.3, fz)), mark('lamp', () => lamp.position.clone().add(V(0, 0.5, 0))),
      mark("el uro más grande", () => V(X - 1.6, 1.15, fz + 0.2), 'axis'), mark("cuernos vueltos hacia nosotros", () => V(X + 1.6, 2.95, fz + 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'lascaux'), p = M.lampU(u);
      lamp.position.set(X + LEN / 2 - 0.3 - (LEN - 0.6) * p, 1.0 + 0.04 * Math.sin(TAU * 6 * u), 0.2);
      flame.scale.set(1, 1 + 0.15 * Math.sin(TAU * 20 * u), 1);
      // each animal comes out of the dark as the lamp nears it, and stays lit behind it
      for (const { m, x } of blocks) { const seen = smooth(1.6, 0.2, (lamp.position.x - (X + x))); m.material.uniforms.uOpacity.value = 0.12 + 0.88 * seen * (1 - smooth(0.9, 1, u)); }
    });
  }

  // ---------- 1.3 Stonehenge as built, to scale (1 unit = 5 m): earthwork, Avenue, Heel Stone, the circles and horseshoes ----------
  {
    const X = ST.henge, P = M.PLAN, k = P.k, AX = M.HENGE.axis * DEG;
    const dir = V(Math.sin(AX), 0, -Math.cos(AX)), acr = V(Math.cos(AX), 0, Math.sin(AX));   // north is −z; acr is across the axis
    const at = (u, v, y = 0) => V(X + k * (acr.x * u + dir.x * v), y, k * (acr.z * u + dir.z * v));   // u, v in metres
    ground(root, { at: [X, 0, 0], w: 46, d: 46, name: "Llanura de Salisbury" });
    // the earthwork: a ditch with a bank inside it, open to the north-east; the 56 Aubrey holes inside the bank; the Avenue
    const eg = asm('earthwork', root, { title: "Foso, talud y Avenida", sub: `el recinto de unos ${2 * P.ditchR} m de ancho, con la Avenida que se extiende a lo largo del eje` });
    const gap = 9 * DEG;
    slab(eg, ringPts(k * (P.ditchR - 3), k * (P.ditchR + 3), AX + gap, AX + TAU - gap), { at: [X, 0.001, 0], h: 0.02, pal: 'dark', tone: 'faint', name: "Zanja" }).material = shadeMat('dark', { opacity: 0.35 });
    slab(eg, ringPts(k * (P.ditchR - 9), k * (P.ditchR - 4), AX + gap, AX + TAU - gap), { at: [X, 0, 0], h: 0.12, pal: 'base', tone: 'lo', name: "Orilla" });
    many(eg, cyl(0.1, 0.03, 12), Array.from({ length: P.aubrey }, (_, i) => { const a = TAU * i / P.aubrey; return [[X + k * P.aubreyR * Math.sin(a), 0.015, -k * P.aubreyR * Math.cos(a)]]; }), { pal: 'ink', tone: 'lo', name: "Agujeros de Aubrey (56 fosas, algunas con cremaciones)" });
    for (const sx of [-1, 1]) { const a = at(sx * P.avenue / 2, P.ditchR + 2), b = at(sx * P.avenue / 2, 112), m = part(eg, box(a.distanceTo(b), 0.1, 0.25, 0.03), { pal: 'base', tone: 'lo', name: "Talud de la Avenida", pos: a.clone().lerp(b, 0.5).setY(0.05).toArray() }); m.rotation.y = Math.PI / 2 - AX; }
    // the sarsen circle: 30 uprights carrying a continuous ring of lintels
    const cg = asm('circle', root, { title: "El círculo de sarsen", sub: `de unos ${M.HENGE.d} m de diámetro: ${M.HENGE.sarsens} piedras verticales que sostienen dinteles` });
    const [uh, uw, ut] = P.up.map(x => x * k), Rs = P.sarsenR * k, n = M.HENGE.sarsens;
    for (let i = 0; i < n; i++) {
      const a = AX + TAU * (i + 0.5) / n;   // the axis passes between two uprights: the entrance
      part(cg, box(uw, uh, ut, 0.02), { pal: 'paper', tone: 'mid', name: "Piedra vertical de sarsen", pos: [X + Rs * Math.sin(a), uh / 2, -Rs * Math.cos(a)], rot: [0, -a, 0], ex: [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6] });
      const b = a + Math.PI / n, c = Rs * Math.cos(Math.PI / n);
      part(cg, box(2 * Rs * Math.sin(Math.PI / n) - 0.01, P.lintel * k, ut * 0.9, 0.02), { pal: 'paper', tone: 'mid', name: "Dintel (sujeto con caja y espiga)", pos: [X + c * Math.sin(b), uh + P.lintel * k / 2, -c * Math.cos(b)], rot: [0, -b, 0], ex: [Math.sin(b) * 0.6, 0.9, -Math.cos(b) * 0.6] });
    }
    // the bluestones: a circle inside the sarsens, and a horseshoe inside the trilithons
    const bl = asm('bluestones', root, { title: "Las piedras azules", sub: `de las colinas de Preseli, a unos ${M.HENGE.bluestoneKm} km de distancia` });
    const bh = P.blueH * k, blue = [];
    for (let i = 0; i < P.blues; i++) { const a = AX + TAU * (i + 0.5) / P.blues; if (Math.abs(((a - AX + Math.PI) % TAU) - Math.PI) < 0.08) continue; blue.push([[X + k * P.blueR * Math.sin(a), bh / 2, -k * P.blueR * Math.cos(a)], [0, -a, 0]]); }
    for (let i = 0; i < 19; i++) { const ps = (-105 + 210 * i / 18) * DEG, p = at(4.0 * Math.sin(ps), -0.8 - 4.4 * Math.cos(ps)); blue.push([[p.x, bh * (1 + 0.2 * Math.cos(ps)) / 2, p.z], [0, -AX - ps, 0], [1, 1 + 0.2 * Math.cos(ps), 1]]); }
    many(bl, box(0.16, bh, 0.11, 0.02), blue, { pal: 'blue', tone: 'mid', name: "Piedra azul", ex: [0, 0.3, 0] });
    // the horseshoe of five trilithons, open toward the axis, the tallest (the Great Trilithon) at the closed end
    const tg = asm('trilithons', root, { title: "La herradura de trilitos", sub: `${M.HENGE.trilithons} trilitos, abiertos hacia el amanecer del solsticio de verano` });
    const centre = at(0, -1);
    for (const [u, v, hm] of [[-6.0, 0.8, P.tri[0]], [-4.8, -3.8, P.tri[1]], [0, -6.4, P.tri[2]], [4.8, -3.8, P.tri[1]], [6.0, 0.8, P.tri[0]]]) {
      const tgp = new THREE.Group(); tgp.position.copy(at(u, v)); tg.add(tgp); tgp.lookAt(centre); const th = hm * k;
      for (const sx of [-1, 1]) part(tgp, box(2.2 * k, th, 1.2 * k, 0.02), { pal: 'paper', tone: 'mid', name: hm === P.tri[2] ? "Pilar del Gran Trilito" : "Piedra vertical del trilito", pos: [sx * 1.25 * k, th / 2, 0] });
      part(tgp, box(4.9 * k, 1.0 * k, 1.1 * k, 0.02), { pal: 'paper', tone: 'mid', name: "Dintel del trilito", pos: [0, th + 0.5 * k, 0], ex: [0, 1.0, 0] });
    }
    part(tg, box(4.9 * k, 0.5 * k, 1.0 * k, 0.02), { pal: 'dark', tone: 'mid', name: "Piedra del Altar (caída)", pos: at(0, -4.6, 0.25 * k).toArray(), rot: [0, -AX, 0] });
    const hg = asm('heel', root, { title: "La Piedra del Talón", sub: "fuera del círculo, sobre el eje" });
    const heelAt = at(-1.5, P.heel);
    part(hg, box(2.4 * k, P.heelH * k, 2.0 * k, 0.06), { pal: 'dark', tone: 'mid', name: "Piedra del Talón", pos: [heelAt.x, P.heelH * k / 2, heelAt.z], rot: [0.12, -AX, 0] });
    const sg = asm('sun', root, { title: "El sol naciente", sub: `en el solsticio de verano sale unos ${M.HENGE.axis}° al este del norte, a lo largo del eje` });
    const sun = part(sg, new THREE.SphereGeometry(0.7, 24, 16), { pal: 'red', tone: 'lit', name: "Sol al amanecer" }); sun.userData.home = null;
    const ray = rod(sg, { r: 0.05, pal: 'red', name: "Línea del amanecer" }); ray.userData.home = null;
    const axis = rod(root, { r: 0.045, pal: 'red', name: "El eje del monumento" });
    setRod(axis, at(0, -60, 0.06), at(0, 108, 0.06));
    const far = 17.5;
    let u0 = 0;
    labels.push(mark("Piedra del Talón", () => V(heelAt.x, 1.6, heelAt.z)), mark('N', () => V(X, 0.2, -20), 'axis'), mark('axis', () => at(-6, -54, 0.4), 'axis'),
      mark("Avenida", () => at(14, 100, 0.3), 'axis'), mark("foso y talud", () => V(X - 9.6, 0.3, 8.2), 'axis'), mark("círculo de sarsens", () => at(-12, -22, 1.1), 'axis'),
      mark('bluestones', () => at(17, 18, 0.6), 'axis'), mark('trilithons', () => at(0, -8, 2.3), 'axis'),
      { ...mark('', () => V(X - 13, 0.3, 14), 'board'), text: () => `${M.monthOf(u0)}${M.aligned(u0) ? ": solsticio de verano, sol sobre el eje" : ''}` });
    ups.push(s => {
      u0 = M.U(s, 'henge');
      const b = M.sunBearing(u0) * DEG;
      sun.position.set(X + far * Math.sin(b), 0.75, -far * Math.cos(b));
      setRod(ray, sun.position, V(X, 0.5, 0));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
