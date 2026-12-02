// The figure for Early Europe and Colonial Americas, 200–1750 CE: one scene per page along +x, the camera flying between
// them. Colour code. The cover: each work's place is a pin that rises, red, when the clock reaches its date. Buildings
// are paper models cut open: red the feature the page is about (flying buttresses, pendentives, the arches of Córdoba,
// the domes, the plan's geometry, the pilgrims' path, the axis of Versailles), blue the thing set against it (the thrust
// they answer, the later minarets, the mihrab, the side chapels, the Grand Canal). Flat works are blank boards carrying
// their composition: red the line the page is about (orthogonals to a vanishing point, a gaze, a beam of light, a pose's
// axis, the reading order), blue the second element (a mirror, a window, the other half, a gesture). Figures in the
// round are paper mannequins taking the pose; objects turn on plinths with red the feature (garnets, medallions).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, column, gable, arch, vault, dome, drum, walls, slab, panel, guide, outline, mark as pt, patch, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

const TAU = 2 * Math.PI, { smooth, bump } = M;
// scene positions along +x: the cover's maps take more room, every other scene the same
export const ST = (() => { const o = {}; let x = 0; for (const k of Object.keys(M.SCENES)) { o[k] = x; x += k === 'map' ? 60 : 26; } return o; })();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V();
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sweep = u => 0.5 - 0.5 * Math.cos(TAU * u);   // 0 → 1 → 0 over a loop, smoothly
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

// ---------- the cover's maps ----------
export const MAPAT = {
  eu: { key: 'europe', x: ST.map + 4, width: 26, crop: [-12, 45, 26, 60] },
  am: { key: 'americas', x: ST.map - 13.5, width: 12, crop: [-112, -58, -25, 32] },
};
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k] };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Daratan" }); };

// ---------- local shapes ----------
// a board standing on the ground at x (a painting, a page, a print); matrices updated so guides can be placed at once
function easel(root, X, { w = 4, h = 3, z = 0, y = 0.3, name = "Lukisan", pal = 'board', frame = 0.08, flat = false, parent = root } = {}) {
  if (!flat) part(root, box(w + 1.2, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "Penyangga", pos: [X, 0.25, z] });
  const pan = panel(parent, { at: [X, flat ? 0.05 : y, z], w, h, frame, pal, name, flat });
  pan.group.updateMatrixWorld(true);
  return pan;
}
// a block on a panel, but in any (identity-placed) group, so one panel's areas can belong to different assemblies
function cell(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "Luas", lift = 0.03, d = 0.04, rz = 0 } = {}) {
  const g = pan.group, c = pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2 - 0.03);
  const m = part(parent, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: c.toArray(), rot: [g.rotation.x, g.rotation.y, g.rotation.z + rz] });
  return m;
}
// a ring on a panel (a roundel, a mandorla): an n-sided outline of radii (ru, rv) in panel fractions
const ring = (parent, pan, [u, v], ru, rv, o = {}, n = 20) => outline(parent, pan, Array.from({ length: n }, (_, i) => [u + ru * Math.cos(TAU * i / n), v + rv * Math.sin(TAU * i / n)]), o);
// a straight beam between two points in the xy plane (at depth z): a flying buttress, a beam of a balance
function beam(parent, [x0, y0], [x1, y1], { z = 0, w = 0.3, h = 0.25, pal = 'paper', tone = 'mid', name = "Balok" } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  return part(parent, box(len, h, w, 0.02), { pal, tone, name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, z], rot: [0, 0, Math.atan2(y1 - y0, x1 - x0)] });
}
// an equilateral pointed vault (span w, shell t) extruded len along z: the Gothic nave's
function pointedVault(parent, { at = [0, 0, 0], w = 4, t = 0.15, len = 8, pal = 'paper', tone = 'mid', name = "Kubah rusuk", opacity } = {}) {
  const pts = [], R = w + t, n = 14, to = Math.acos(-w / (2 * R)), ti = Math.acos(-0.5);
  for (let i = 0; i <= n; i++) { const a = Math.PI + (to - Math.PI) * i / n; pts.push([w / 2 + R * Math.cos(a), R * Math.sin(a)]); }
  for (let i = 0; i <= n; i++) { const a = (Math.PI - to) - (Math.PI - to) * i / n; pts.push([-w / 2 + R * Math.cos(a), R * Math.sin(a)]); }
  for (let i = 0; i <= n; i++) { const a = (Math.PI - ti) * i / n; pts.push([-w / 2 + w * Math.cos(a), w * Math.sin(a)]); }
  for (let i = 0; i <= n; i++) { const a = ti + (Math.PI - ti) * i / n; pts.push([w / 2 + w * Math.cos(a), w * Math.sin(a)]); }
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: len, bevelEnabled: false }).translate(0, 0, -len / 2);
  return part(parent, geo, { pal, tone, name, pos: at, ex: [0, 0.8, 0], ...(opacity ? { mat: shadeMat(pal, { opacity }) } : {}) });
}
// pendentives: the four curved triangles of a sphere (radius s√2) that turn a square of half-side s into the circle a
// dome sits on. Returned as one group whose origin is the springing level at the square's centre.
function pendentives(parent, { at = [0, 0, 0], s = 2, pal = 'red', tone = 'mid', name = "Pendentif", n = 14 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
    const f = Math.PI / 2 * i / n, c = Math.cos(f), sn = Math.sin(f), r = s + (s / Math.max(c, sn) - s) * j / n;
    pos.push(r * c, Math.sqrt(Math.max(2 * s * s - r * r, 0)), r * sn);
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const mat = shadeMat(pal).clone(); mat.side = THREE.DoubleSide;
  for (let q = 0; q < 4; q++) part(g, geo, { pal, tone, name, rot: [0, q * Math.PI / 2, 0], mat, ex: [0, 0.4, 0] });
  return g;
}
// a turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "Alas" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
// an arch (annular sector) cut into voussoirs, standing in the yz plane: Córdoba's horseshoe and round arches
function voussoirs(r, R, a, n, d) {
  return Array.from({ length: n }, (_, i) => {
    const a0 = -a + (Math.PI + 2 * a) * i / n, a1 = -a + (Math.PI + 2 * a) * (i + 1) / n, s = new THREE.Shape();
    s.moveTo(r * Math.cos(a0), r * Math.sin(a0)); s.lineTo(R * Math.cos(a0), R * Math.sin(a0)); s.absarc(0, 0, R, a0, a1, false);
    s.lineTo(r * Math.cos(a1), r * Math.sin(a1)); s.absarc(0, 0, r, a1, a0, true);
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -d / 2).rotateY(Math.PI / 2);
  });
}
const merge = gs => mergeGeometries(gs.map(g => (g.index ? g.toNonIndexed() : g)).map(g => { g.deleteAttribute('uv'); return g; }));

// ---------- a flat work's composition, blocked in ----------
// a silhouette on a panel: one polygon of (u, v) points, or several, raised off the face (a figure, a hill, a field of
// colour, a building), placed in the panel's frame and handed to its assembly where it sits
function sil(parent, pan, polys, { pal = 'base', tone = 'hi', name = "Luas", lift = 0.04, d = 0.04 } = {}) {
  if (typeof polys[0][0] === 'number') polys = [polys];
  const geo = new THREE.ExtrudeGeometry(polys.map(p => new THREE.Shape(p.map(([u, v]) => new THREE.Vector2((u - 0.5) * pan.w, v * pan.h)))), { depth: d, bevelEnabled: false, curveSegments: 6 });
  const m = part(pan.group, geo, { pal, tone, name, pos: [0, 0, 0.03 + lift] });
  if (parent !== pan.group) { pan.group.updateWorldMatrix(true, false); parent.attach(m); m.userData.home = m.position.clone(); }
  return m;
}
// n points round (u, v), radii ru × rv in panel fractions (an ellipse, or part of one from a0 to a1)
const circ = ([u, v], ru, rv, n = 16, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => [u + ru * Math.cos(a0 + (a1 - a0) * i / (a1 - a0 < TAU - 1e-6 ? n - 1 : n)), v + rv * Math.sin(a0 + (a1 - a0) * i / (a1 - a0 < TAU - 1e-6 ? n - 1 : n))]);
// a round disc of radius r (in panel heights): a head, a halo, a roundel, a fruit
const disc = (parent, pan, at, r, o) => sil(parent, pan, circ(at, r * pan.h / pan.w, r), o);
// figure outlines in figure heights (x across, y up from the feet), the head drawn apart: robed standing, nude standing,
// seated, kneeling, and a body seen from behind (hunched, no head turned to us)
const FIG = {
  stand: { b: [[-0.17, 0], [0.17, 0], [0.13, 0.45], [0.13, 0.76], [0.08, 0.83], [-0.08, 0.83], [-0.13, 0.76], [-0.13, 0.45]], h: [0, 0.91, 0.075] },
  nude: { b: [[-0.1, 0], [-0.04, 0], [-0.01, 0.44], [0.01, 0.44], [0.04, 0], [0.1, 0], [0.08, 0.48], [0.1, 0.55], [0.1, 0.79], [0.06, 0.84], [-0.06, 0.84], [-0.1, 0.79], [-0.1, 0.55], [-0.08, 0.48]], h: [0, 0.915, 0.07] },
  sit: { b: [[-0.2, 0], [0.24, 0], [0.24, 0.34], [0.08, 0.38], [0.1, 0.62], [0.05, 0.69], [-0.07, 0.69], [-0.11, 0.62], [-0.13, 0.36], [-0.2, 0.3]], h: [-0.01, 0.78, 0.075] },
  kneel: { b: [[-0.2, 0], [0.22, 0], [0.2, 0.14], [0.06, 0.2], [0.1, 0.6], [0.06, 0.67], [-0.07, 0.67], [-0.11, 0.6], [-0.13, 0.32], [-0.2, 0.16]], h: [0, 0.76, 0.075] },
  back: { b: [[-0.2, 0], [0.2, 0], [0.18, 0.4], [0.15, 0.7], [0.06, 0.82], [-0.08, 0.82], [-0.16, 0.7], [-0.19, 0.4]], h: [0, 0.89, 0.08] },
};
// a figure on a panel standing at (u, v), h tall (a fraction of the panel's height): pose from FIG, w its width, lean
// a shear (top moves right), flip mirrors it, rot turns it about the feet; extra polygons (raised arms, a cloak, a
// staff) in the same figure units are laid just above the body
function fig(parent, pan, [u, v], h, { pose = 'stand', w = 1, lean = 0, flip = false, rot = 0, head = true, extra = [], pal = 'dark', ...o } = {}) {
  o.pal = pal;
  const T = FIG[pose], k = pan.h / pan.w, c = Math.cos(rot), s = Math.sin(rot);
  const tr = ([x, y], sw = w) => { x = (flip ? -x : x) * sw + lean * y; return [u + (x * c - y * s) * h * k, v + (x * s + y * c) * h]; };
  const polys = [T.b.map(p => tr(p))];
  if (head) polys.push(Array.from({ length: 14 }, (_, i) => tr([T.h[0] + T.h[2] * Math.cos(TAU * i / 14), T.h[1] + T.h[2] * Math.sin(TAU * i / 14)], 1)));
  const m = sil(parent, pan, polys, o);
  if (extra.length) sil(parent, pan, extra.map(p => p.map(q => tr(q, 1))), { ...o, lift: (o.lift ?? 0.04) + 0.03 });
  return m;
}
// a wall len long, h high, t thick, pierced by openings (each a list of [across, up] points in the wall's own frame,
// across from −len/2); along 'z' it stands in the zy plane, along 'x' in the xy plane
function pierced(parent, { at = [0, 0, 0], len = 2, h = 2, t = 0.3, holes = [], along = 'z', pal = 'paper', tone = 'mid', name = "Dinding", ex = [0, 0, 0], mat } = {}) {
  const s = new THREE.Shape([[-len / 2, 0], [len / 2, 0], [len / 2, h], [-len / 2, h]].map(([a, b]) => new THREE.Vector2(a, b)));
  for (const p of holes) s.holes.push(new THREE.Path(p.map(([a, b]) => new THREE.Vector2(a, b))));
  const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -t / 2);
  if (along === 'z') geo.rotateY(Math.PI / 2);
  return part(parent, geo, { pal, tone, name, pos: at, ex, ...(mat ? { mat } : {}) });
}
// an equilateral pointed opening (a lancet, a Gothic arch) centred at c, from y0 up to its point at top, wd wide
function lancet(c, y0, wd, top, n = 6) {
  const ys = top - wd * 0.866, p = [[c - wd / 2, y0], [c + wd / 2, y0]];
  for (let i = 0; i <= n; i++) { const a = Math.PI / 3 * i / n; p.push([c - wd / 2 + wd * Math.cos(a), ys + wd * Math.sin(a)]); }
  for (let i = 1; i < n; i++) { const a = 2 * Math.PI / 3 + Math.PI / 3 * i / n; p.push([c + wd / 2 + wd * Math.cos(a), ys + wd * Math.sin(a)]); }
  return p;
}
// a round-headed opening (a window, a door): centred at c, from y0, wd wide, its crown at top
const roundHead = (c, y0, wd, top, n = 10) => [[c - wd / 2, y0], [c + wd / 2, y0], ...Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return [c + wd / 2 * Math.cos(a), top - wd / 2 + wd / 2 * Math.sin(a)]; })];
// a curved flying buttress in the xy plane (at depth z): straight sloping top from the pier (x0, y0) to the wall
// (x1, y1), its underside a quarter ellipse, w thick through
function flyer(parent, [x0, y0], [x1, y1], { z = 0, w = 0.28, t = 0.22, pal = 'red', tone = 'mid', name = "Penopang melayang" } = {}) {
  const s = new THREE.Shape(), dx = x1 - x0, drop = 0.45, n = 12;
  s.moveTo(0, 0); s.lineTo(dx, y1 - y0); s.lineTo(dx, y1 - y0 - t);
  for (let i = 1; i <= n; i++) { const a = Math.PI / 2 * i / n; s.lineTo(dx * (1 - Math.sin(a)), (y1 - y0) * (1 - Math.sin(a)) - t - drop * (1 - Math.cos(a))); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2);
  return part(parent, geo, { pal, tone, name, pos: [x0, y0, z] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let SC = '';   // the scene being built: its assemblies are keyed '<scene>.<part>'
  const A = (key, title, sub) => asm(SC ? `${SC}.${key}` : key, root, { title, sub });
  const W = n => work(n);

  // ---------- the cover: fifty-one works, each rising at its place when the clock reaches its date ----------
  {
    const maps = { eu: mapOf(root, 'eu'), am: mapOf(root, 'am') }, of = n => M.SITE[n][0] < -30 ? maps.am : maps.eu;
    const pins = Object.keys(M.SITE).map(Number).map(n => {
      const w = W(n), g = A(`w${n}`, w.title, `${w.artist || w.place || w.culture} · ${w.date}`);
      return { n, w, pin: of(n).pin(g, ...M.SITE[n], { pal: 'red', name: w.title, s: 1.8 }) };
    });
    let year = M.MAP.y0, last = null;
    labels.push({ ...mark('', () => V(ST.map - 2, 0.3, 9.5), 'board'), text: () => M.fmtYear(year) },
      { ...mark('', () => last ? of(last.n).P(...M.SITE[last.n], 1.2) : null, 'axis'), text: () => last ? `${last.n}. ${last.w.title.replace(/ \(.*|, from .*|:.*/, '')}` : '' },
      mark("Benua Amerika", () => maps.am.P(-100, -22, 0.2), 'axis'), mark("Eropa", () => maps.eu.P(-10, 58, 0.2), 'axis'));
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map')); last = null;
      for (const p of pins) { const k = smooth(p.w.y[0] - 40, p.w.y[0] + 10, year); grow(p.pin, k); if (k > 0.5 && (!last || p.w.y[0] >= last.w.y[0])) last = p; }
      maps.eu.flush(); maps.am.flush();
    });
  }

  // ---------- 3.1 the Catacomb of Priscilla: galleries cut in the tufa, loculi in their walls, a painted cubiculum ----------
  {
    SC = 'catacomb';
    const X = ST.catacomb, h = 1.5;
    ground(root, { at: [X, 0, -0.5], w: 12, d: 9, name: "Tufa (batuan vulkanik lunak)" });
    const gg = A('galleries', "Galeri dan loculi", "lorong-lorong yang dipahat pada tufa, jenazah di relung berbentuk rak");
    const segs = [[[-5, -0.6], [-2.5, -0.6]], [[-1.5, -0.6], [1.5, -0.6]], [[2.5, -0.6], [5, -0.6]], [[-5, 0.6], [-2.5, 0.6]], [[-1.5, 0.6], [5, 0.6]],
      [[-2.5, 0.6], [-2.5, 3.2]], [[-1.5, 0.6], [-1.5, 3.2]], [[-2.5, -0.6], [-2.5, -3.2]], [[-1.5, -0.6], [-1.5, -3.2]], [[1.5, -0.6], [1.5, -2.2]], [[2.5, -0.6], [2.5, -2.2]]];
    // loculi: stacked shelf graves, four rows, in every gallery wall (one merged mesh)
    const loc = [];
    for (const sg of segs) {
      walls(gg, sg, { at: [X, 0, 0], h, t: 0.3, pal: 'paper', tone: 'mid', name: "Dinding galeri (tufa)" });
      const [[x0, z0], [x1, z1]] = sg, len = Math.hypot(x1 - x0, z1 - z0), nx = Math.floor(len / 0.62), along = x0 === x1 ? 'z' : 'x';
      for (let i = 0; i < nx; i++) for (let r = 0; r < 4; r++) {
        const t = (i + 0.5) / nx, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, lw = 0.42 + 0.08 * ((i + r) % 2);
        for (const sd of [-1, 1]) loc.push(box(along === 'x' ? lw : 0.04, 0.18, along === 'x' ? 0.04 : lw, 0.01).translate(X + x + (along === 'z' ? sd * 0.16 : 0), 0.22 + r * 0.33, z + (along === 'x' ? sd * 0.16 : 0)));
      }
    }
    part(gg, merge(loc), { pal: 'dark', tone: 'lo', name: "Loculus (makam berbentuk rak, disegel dengan genteng atau marmer)" });
    // the stair down from the Via Salaria at the gallery's west end
    for (let i = 0; i < 6; i++) part(gg, box(0.32, h - i * 0.25, 1.1, 0.01), { pal: 'paper', tone: 'lo', name: "Tangga turun dari permukaan", pos: [X - 6.55 + i * 0.32, (h - i * 0.25) / 2, 0] });
    // the cubiculum: a small vaulted room, an orant on its back wall, the Good Shepherd on its side wall
    const cg = A('cubiculum', "Sebuah cubiculum", "ruang pemakaman keluarga kecil, dilukis dengan fresko");
    walls(cg, [[0.6, -2.2], [0.6, -4.6], [3.4, -4.6], [3.4, -2.2], [2.5, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "Dinding cubiculum yang berfresko" });
    walls(cg, [[1.5, -2.2], [0.6, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "Dinding cubiculum yang berfresko" });
    vault(cg, { at: [X + 2, h, -3.4], w: 2.8, len: 2.4, t: 0.08, pal: 'red', name: "Langit-langit melengkung, dilukis", opacity: 0.15 });
    for (const sx of [-1, 1]) part(cg, box(0.3, 0.45, 2.1, 0.02), { pal: 'paper', name: "Bangku (untuk perjamuan pemakaman)", pos: [X + 2 + sx * 1.1, 0.22, -3.4] });
    const back = panel(cg, { at: [X + 2, 0.5, -4.44], w: 2.2, h: 0.95, frame: 0, pal: 'paper', name: "Lunet pada dinding belakang", ex: [0, 0, 0] }); back.group.updateMatrixWorld(true);
    fig(cg, back, [0.5, 0.05], 0.85, { pal: 'ink', name: "Seorang orans: perempuan yang berdoa, lengan terangkat", extra: [[[-0.08, 0.78], [-0.3, 0.98], [-0.36, 0.93], [-0.12, 0.7]], [[0.08, 0.78], [0.3, 0.98], [0.36, 0.93], [0.12, 0.7]]] });
    const side = panel(cg, { at: [X + 3.25, 0.4, -3.4], w: 1.4, h: 1, frame: 0, pal: 'paper', name: "Lukisan dinding samping", ex: [0, 0, 0] }); side.group.rotation.y = -Math.PI / 2; side.group.updateMatrixWorld(true);
    ring(cg, side, [0.5, 0.52], 0.33, 0.46, { pal: 'ink', name: "Medalion", r: 0.018 }, 18);
    fig(cg, side, [0.5, 0.12], 0.72, { pal: 'ink', name: "Sang Gembala yang Baik, seekor domba di bahunya", extra: [[[-0.24, 0.8], [0.24, 0.8], [0.22, 0.9], [-0.22, 0.9]]] });
    const lamp = part(root, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'lit', name: "Sebuah lampu minyak" }); lamp.userData.home = null;
    const path = [[-5.5, 0], [2, 0], [2, -3.4]], L = [0, 7.5, 10.9];
    labels.push(mark('cubiculum', () => V(X + 2, h + 0.9, -3.4)), mark('loculi', () => V(X - 4, h + 0.4, -0.6), 'axis'), mark('gallery', () => V(X - 2, 0.3, 3.4), 'axis'), mark('orant', () => V(X + 2, 1.7, -4.5), 'axis'), mark('stair', () => V(X - 6.2, h + 0.3, 0), 'axis'));
    ups.push(s => {
      const d = L[2] * sweep(M.U(s, 'catacomb')), i = d < L[1] ? 0 : 1, t = (d - L[i]) / (L[i + 1] - L[i]);
      lamp.position.set(X + path[i][0] + (path[i + 1][0] - path[i][0]) * t, 0.9, path[i][1] + (path[i + 1][1] - path[i][1]) * t);
    });
  }

  // ---------- 3.1 Chartres: a section through the nave, the flying buttresses that hold the vault's thrust ----------
  {
    SC = 'chartres';
    // proportions after the cathedral's section: nave about 16.4 m wide and 37 m to the vault; arcade and clerestory
    // about equal in height with a low triforium between; two tiers of flyers on buttress piers topped by pinnacles
    const X = ST.chartres, nb = M.CHARTRES.bays, bay = 1.5, L = nb * bay, H = 6, aH = 3.0;
    ground(root, { at: [X, 0, 0], w: 14, d: L + 3, name: "Tanah" });
    const ng = A('nave', "Nave: arkade, triforium, clerestory", `kubah rusuk setinggi sekitar ${M.CHARTRES.vault} m`);
    pointedVault(ng, { at: [X, H, 0], w: 4, len: L, name: "Kubah rusuk runcing", opacity: 0.85 });
    const roof = gable(ng, { at: [X, H + 0.3, 0], w: 4.9, d: L, h: 4.6, name: "Atap kayu di atas kubah", ex: [0, 0.6, 0] }); roof.material = shadeMat('paper', { opacity: 0.1 });
    const ag = A('aisles', "Lorong samping", "lebih rendah, berkubah, dinding dibuka dengan kaca patri");
    const bg = A('buttress', "Penopang melayang", "setengah lengkung yang menyalurkan dorongan ke luar dari kubah ke pilar-pilar di luar");
    // each bay of the nave wall: a pointed arcade arch, four triforium openings, two lancets under a small rose
    const bayHoles = [lancet(0, 0, bay - 0.5, aH), ...[-0.45, -0.15, 0.15, 0.45].map(c => [[c - 0.09, 3.2], [c + 0.09, 3.2], [c + 0.09, 3.65], [c - 0.09, 3.65]]),
      lancet(-0.29, 3.95, 0.4, 5.45), lancet(0.29, 3.95, 0.4, 5.45), circ([0, 5.72], 0.2, 0.2, 14)];
    for (let i = 0; i < nb; i++) {
      const z = -L / 2 + bay / 2 + i * bay;
      for (const sx of [-1, 1]) {
        pierced(ng, { at: [X + sx * 2.15, 0, z], len: bay, h: H, t: 0.3, holes: bayHoles, name: "Dinding nave: arkade, triforium, clerestory (kaca patri)", ex: [sx * 0.4, 0, 0] });
        pierced(ag, { at: [X + sx * 4, 0, z], len: bay, h: aH + 0.2, t: 0.25, holes: [lancet(0, 0.8, 0.55, 2.6)], name: "Dinding lorong samping, dibuka dengan jendela kaca patri", ex: [sx * 0.4, 0, 0] });
        pointedVault(ag, { at: [X + sx * 3.07, 1.35, z], w: 1.62, t: 0.08, len: bay, name: "Kubah lorong samping", opacity: 0.85 });
      }
    }
    for (const sx of [-1, 1]) {
      beam(ag, [X + sx * 4.15, 3.25], [X + sx * 2.3, 3.85], { w: L, h: 0.08, pal: 'base', name: "Atap lorong" });
      for (let i = 0; i <= nb; i++) part(ng, cyl(0.07, H, 10), { pal: 'paper', name: "Tiang ramping yang naik dari pilar ke rusuk kubah", pos: [X + sx * 1.95, H / 2, -L / 2 + i * bay] });
    }
    // buttress piers at every bay division, two flyers each, a pinnacle on top
    for (let i = 0; i <= nb; i++) {
      const z = -L / 2 + i * bay;
      for (const sx of [-1, 1]) {
        part(bg, box(1.4, 3.3, 0.5, 0.03), { pal: 'red', name: "Pilar penopang (bagian bawah)", pos: [X + sx * 4.7, 1.65, z] });
        part(bg, box(0.7, 3.2, 0.5, 0.03), { pal: 'red', name: "Pilar penopang", pos: [X + sx * 5.05, 4.9, z] });
        part(bg, new THREE.ConeGeometry(0.3, 1.2, 4).rotateY(Math.PI / 4), { pal: 'red', name: "Pinakel (bobotnya menstabilkan pilar)", pos: [X + sx * 5.05, 7.1, z] });
        flyer(bg, [X + sx * 4.72, 5.7], [X + sx * 2.32, 6.6], { z, name: "Penopang melayang (penopang atas)" });
        flyer(bg, [X + sx * 4.72, 4.5], [X + sx * 2.32, 5.25], { z, w: 0.24, t: 0.2, name: "Penopang melayang (penopang bawah)" });
      }
    }
    // the west wall seen from inside: the rose window over three lancets, the Royal Portal's three doors below
    pierced(ng, { at: [X, 0, -L / 2 - 0.15], len: 4.6, h: H + 3.4, t: 0.3, along: 'x', name: "Dinding barat: jendela mawar, jendela lancet, Portal Kerajaan",
      holes: [circ([0, 7.3], 1.25, 1.25, 28), lancet(-0.95, 3.6, 0.6, 5.6), lancet(0, 3.6, 0.6, 5.6), lancet(0.95, 3.6, 0.6, 5.6), roundHead(-1.4, 0, 0.6, 1.7), roundHead(0, 0, 0.75, 2), roundHead(1.4, 0, 0.6, 1.7)] });
    part(ng, new THREE.TorusGeometry(0.5, 0.05, 6, 24), { pal: 'paper', name: "Jendela mawar: tracery", pos: [X, 7.3, -L / 2 - 0.15] });
    for (let k = 0; k < 12; k++) beam(ng, [X + 0.5 * Math.cos(TAU * k / 12), 7.3 + 0.5 * Math.sin(TAU * k / 12)], [X + 1.25 * Math.cos(TAU * k / 12), 7.3 + 1.25 * Math.sin(TAU * k / 12)], { z: -L / 2 - 0.15, w: 0.1, h: 0.06, name: "Jendela mawar: tracery" });
    const th = [-1, 1].map(() => arrow(root, 'blue', { name: "Dorongan kubah" })), back = [-1, 1].map(() => arrow(root, 'red', { name: "Penopang yang mendorong balik" }));
    labels.push(mark("penopang melayang", () => V(X + 4.4, 7.9, L / 2)), mark('clerestory', () => V(X - 2.3, 5, L / 2 + 0.2), 'axis'), mark('triforium', () => V(X - 2.3, 3.45, L / 2 + 0.2), 'axis'), mark('arcade', () => V(X - 2.3, 1.6, L / 2 + 0.2), 'axis'), mark("jendela mawar", () => V(X, H + 4.2, -L / 2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'chartres'), k = 0.2 + 0.8 * sweep(u);
      [-1, 1].forEach((sx, i) => { setArrow(th[i], V(X + sx * 2.3, 6.3, L / 2 + 0.4), V(sx * 1.4, -0.4, 0)); setArrow(back[i], V(X + sx * 4.6, 5.9, L / 2 + 0.4), V(-sx * 1.4 * k, 0.3 * k, 0), k); });
    });
  }

  // ---------- 3.1 the Arena Chapel: a barrel-vaulted box, three tiers of frescoes, the Lamentation ----------
  {
    SC = 'arena';
    // the chapel is about 29 × 8.5 m and 13 m high: a long box (L : Wd : Hh about 3.4 : 1 : 1.5); the Lamentation is drawn
    // again, large, on a board beside it
    const X = ST.arena, L = 8, Wd = 2.4, Hh = 3.4, { tiers, per } = M.ARENA;
    ground(root, { at: [X + 1.6, 0, 0], w: L + 6, d: Wd + 4, name: "Tanah" });
    const cg = A('chapel', "Kapel", `Padua, ditahbiskan ${M.ARENA.consecrated}: kotak bata polos`);
    part(cg, box(L, Hh, 0.15, 0.01), { pal: 'paper', tone: 'mid', name: "Dinding utara (tanpa jendela: seluruhnya fresko)", pos: [X, Hh / 2, -Wd / 2] });
    // the entrance (west) wall with the Last Judgment over a triple window; the chancel arch at the altar end
    pierced(cg, { at: [X - L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 0.5, 1.1), lancet(-0.25, 2.2, 0.16, 2.6), lancet(0, 2.2, 0.16, 2.7), lancet(0.25, 2.2, 0.16, 2.6)], name: "Dinding pintu masuk: Penghakiman Terakhir" });
    pierced(cg, { at: [X + L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 1.3, 2.3)], name: "Lengkung chancel: Kabar Sukacita, Allah bertakhta di atasnya" });
    part(cg, box(L, 0.6, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "Dinding selatan (dipotong; enam jendela tinggi)", pos: [X, 0.3, Wd / 2] });
    const vg = A('vault', "Kubah tong", "dicat biru, bertatahkan bintang emas");
    vault(vg, { at: [X, Hh, 0], w: Wd, len: L, pal: 'blue', name: "Kubah tong, biru berbintang", opacity: 0.45 }).rotation.y = Math.PI / 2;
    const pan = easel(root, X, { w: L - 0.4, h: Hh - 0.2, z: -Wd / 2 + 0.1, y: 0.1, frame: 0, pal: 'paper', name: "Dinding utara" });
    const tg = A('tiers', "Tiga tingkat narasi", "Yoakim dan Anna, Perawan Maria, lalu kehidupan dan Sengsara Kristus");
    const cells = [];
    for (let t = 0; t < tiers; t++) for (let i = 0; i < per; i++) {
      const v0 = 0.72 - t * 0.25, u0 = 0.03 + i * 0.16, lam = t === tiers - 1 && i === per - 2;
      cells.push({ m: lam ? null : cell(tg, pan, [u0, v0, u0 + 0.14, v0 + 0.21], { pal: 'base', name: "Sebuah adegan fresko" }), lam, u0, v0 });
      // in every scene, a few figures on a ground line: Giotto's solid, weighty people
      if (!lam) for (let f = 0; f < 3; f++) fig(tg, pan, [u0 + 0.03 + f * 0.04 + (i % 2) * 0.01, v0 + 0.02], 0.12, { pal: 'dark', tone: 'lo', name: "Sosok-sosok dalam adegan fresko", lift: 0.08, d: 0.01 });
    }
    for (let i = 0; i < per; i++) cell(tg, pan, [0.03 + i * 0.16, 0.03, 0.17 + i * 0.16, 0.18], { pal: 'dark', tone: 'lo', name: "Kebajikan dan Kejahatan (grisaille, pada dado)" });
    const lg = A('lamentation', "Ratapan", "Giotto, fresko, c. 1305");
    const lc = cells.find(c => c.lam);
    cell(lg, pan, [lc.u0, lc.v0, lc.u0 + 0.14, lc.v0 + 0.21], { pal: 'red', name: "Ratapan (fresko)" });
    // the Lamentation large: the ridge falling right to left to Christ's head, mourners round him, two seen from
    // behind, John flinging his arms back, ten angels wailing in the sky
    const lp = easel(root, X + L / 2 + 2.3, { w: 2.8, h: 2.6, z: 0.4, name: "Ratapan, diperbesar", parent: lg });
    sil(lg, lp, [[0.18, 0.3], [0.95, 0.72], [1, 0.72], [1, 0.02], [0.18, 0.02]], { pal: 'paper', tone: 'lo', name: "Lereng berbatu", lift: 0.01, d: 0.01 });
    sil(lg, lp, [[0.78, 0.63], [0.8, 0.63], [0.81, 0.9], [0.86, 0.95], [0.85, 0.96], [0.8, 0.92], [0.79, 0.96], [0.78, 0.96]], { pal: 'dark', name: "Pohon tanpa daun (Pohon Pengetahuan, mati)", lift: 0.02 });
    guide(lg, lp, [0.95, 0.72], [0.18, 0.3], { pal: 'red', name: "Punggung berbatu, miring ke arah kepala Kristus", lift: 0.14, r: 0.025 });
    fig(lg, lp, [0.36, 0.1], 0.3, { pose: 'nude', rot: Math.PI / 2, w: 0.9, pal: 'paper', name: "Kristus yang wafat, terbaring di pangkuan para pelayat", lift: 0.06 });
    fig(lg, lp, [0.13, 0.04], 0.26, { pose: 'sit', flip: true, lean: 0.1, pal: 'red', name: "Maria, memangku kepala putranya", lift: 0.05 });
    fig(lg, lp, [0.08, 0.0], 0.24, { pose: 'back', pal: 'ink', name: "Seorang pelayat terlihat dari belakang", lift: 0.12 });
    fig(lg, lp, [0.32, 0.0], 0.22, { pose: 'back', pal: 'ink', name: "Seorang pelayat terlihat dari belakang", lift: 0.12 });
    fig(lg, lp, [0.44, 0.06], 0.18, { pose: 'kneel', pal: 'dark', name: "Maria Magdalena, di kaki Kristus", lift: 0.05 });
    fig(lg, lp, [0.55, 0.06], 0.32, { lean: -0.25, pal: 'dark', name: "Santo Yohanes, merentangkan lengannya ke belakang", lift: 0.05, extra: [[[-0.08, 0.75], [-0.42, 0.88], [-0.44, 0.83], [-0.1, 0.68]], [[0.08, 0.75], [0.36, 0.95], [0.4, 0.9], [0.1, 0.68]]] });
    for (const [u, hh] of [[0.68, 0.36], [0.8, 0.37], [0.9, 0.34], [0.05, 0.36], [0.2, 0.33]]) fig(lg, lp, [u, 0.06], hh, { pal: 'dark', name: "Seorang pelayat berdiri", lift: 0.03 });
    for (let i = 0; i < 10; i++) { const u = 0.08 + 0.065 * i + 0.02 * Math.sin(i * 2.3), v = 0.72 + 0.17 * ((i * 7) % 5) / 4; sil(lg, lp, circ([u, v], 0.035, 0.03, 10).concat([[u + 0.03, v - 0.02], [u + 0.08, v - 0.05], [u + 0.04, v - 0.03]]), { pal: 'dark', tone: 'mid', name: "Seorang malaikat yang meratap", lift: 0.03 }); }
    const cur = dot(root, { r: 0.12, pal: 'red', name: "Urutan membaca" }); cur.userData.home = null;
    labels.push(mark("Ratapan", () => pan.P(lc.u0 + 0.07, lc.v0 - 0.02, 0.3)), mark('vault', () => V(X, Hh + 1.5, 0), 'axis'), mark('dado', () => pan.P(-0.02, 0.1, 0.2), 'axis'), mark('ridge', () => lp.P(0.8, 0.82, 0.3)), mark("lengkung chancel", () => V(X + L / 2, Hh + 0.3, 0.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'arena'), k = Math.min(cells.length - 1, Math.floor(cells.length * smooth(0.02, 0.92, u))), c = cells[k];
      cur.position.copy(pan.P(c.u0 + 0.07, c.v0 + 0.105, 0.2)); grow(cur, ends(u, 0.03));
    });
  }

  // ---------- 3.1 the Golden Haggadah: a full page in four compartments, read right to left ----------
  {
    SC = 'haggadah';
    // folio 15 (BL Add MS 27210): four framed scenes on tooled gold, slender swaying figures standing on a ground strip;
    // here, right to left and top to bottom, the plagues, Pharaoh letting the people go, Miriam's dance, a household
    // cleaning for Passover
    const X = ST.haggadah, pan = easel(root, X, { w: 3.4, h: 4.2, name: "Miniatur satu halaman penuh (latar daun emas)" });
    const hg = A('haggadah', "Empat adegan dalam satu halaman", `${M.HAGGADAH.pages} miniatur satu halaman penuh, masing-masing dalam ${M.HAGGADAH.cells} bidang`);
    const R = [[0.52, 0.52, 0.95, 0.95], [0.05, 0.52, 0.48, 0.95], [0.52, 0.05, 0.95, 0.48], [0.05, 0.05, 0.48, 0.48]];
    // the figures in each compartment: [u within, height, pose, lean], and what stands among them
    const CAST = [
      [[0.12, 0.62, 'stand', 0.1], [0.32, 0.6, 'stand', -0.1], [0.62, 0.66, 'sit', 0], [0.82, 0.6, 'stand', 0.15]],
      [[0.12, 0.64, 'sit', 0], [0.4, 0.6, 'stand', 0.12], [0.6, 0.58, 'stand', 0.12], [0.8, 0.6, 'stand', 0.12]],
      [[0.15, 0.6, 'stand', 0.2], [0.35, 0.6, 'stand', -0.2], [0.55, 0.6, 'stand', 0.2], [0.75, 0.6, 'stand', -0.2]],
      [[0.15, 0.6, 'stand', 0.05], [0.4, 0.4, 'kneel', 0], [0.65, 0.6, 'stand', -0.1], [0.85, 0.58, 'stand', 0]],
    ];
    R.forEach(([u0, v0, u1, v1], i) => {
      cell(hg, pan, [u0, v0, u1, v1], { pal: 'dark', tone: 'lo', name: `Adegan ${i + 1} (latar emas, ditatah dengan pola diaper)`, d: 0.02 });
      outline(hg, pan, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], { pal: 'dark', name: "Bingkai berlukis", r: 0.016, lift: 0.07 });
      cell(hg, pan, [u0, v0, u1, v0 + 0.06], { pal: 'base', tone: 'lo', name: "Jalur dasar", lift: 0.05, d: 0.02 });
      for (const [f, hh, pose, lean] of CAST[i]) fig(hg, pan, [u0 + (u1 - u0) * f, v0 + 0.05], (v1 - v0) * hh, { pose, lean, w: 0.8, pal: 'paper', lift: 0.1, name: ["Musa dan Harun di hadapan Firaun (sebuah tulah)", "Firaun bertakhta, bangsa Israel pergi meninggalkan", "Miryam dan para perempuan menari dengan rebana", "Sebuah rumah tangga menyapu dan memanggang untuk Paskah"][i] });
    });
    // a throne and a house: the settings of two of the scenes
    sil(hg, pan, [[0.53, 0.58], [0.6, 0.58], [0.6, 0.8], [0.53, 0.86]], { pal: 'ink', name: "Takhta Firaun", lift: 0.06 });
    sil(hg, pan, [[0.38, 0.1], [0.47, 0.1], [0.47, 0.3], [0.425, 0.36], [0.38, 0.3]], { pal: 'base', name: "Rumah yang dibersihkan untuk Paskah", lift: 0.06 });
    const og = A('order', "Kanan ke kiri", "adegan-adegan dibaca seperti bahasa Ibrani dibaca");
    const fr = Array.from({ length: 4 }, () => guide(og, pan, [0, 0], [0, 0], { pal: 'red', name: "Urutan membaca", lift: 0.16, r: 0.035 }));
    labels.push(...R.map((r, i) => mark(`${i + 1}`, () => pan.P((r[0] + r[2]) / 2, r[3] - 0.04, 0.3), 'tick')), mark("dibaca dari kanan ke kiri", () => pan.P(0.5, 1.06, 0.2)));
    ups.push(s => {
      const f = 4 * M.U(s, 'haggadah'), i = Math.floor(f) % 4, j = (i + 1) % 4, t = j ? smooth(0.75, 1, f - Math.floor(f)) : 0, r = R[i].map((x, k) => x + (R[j][k] - x) * t);
      const c = [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]]; fr.forEach((g, k) => g.set(c[k], c[(k + 1) % 4]));
    });
  }

  // ---------- 3.1 the Alhambra: the Court of the Lions, its columns, the fountain and four channels ----------
  {
    SC = 'alhambra';
    // the court is about 35 × 20 m; arcades of stilted round arches in carved stucco on slender columns run round it,
    // and a pavilion juts into the court at each short (east and west) end; the halls open off the four sides
    const X = ST.alhambra, cw = 7.6, cd = 4.2, ch = 1.3, top = 2.0;
    slab(root, [[-cw / 2 - 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, cd / 2 + 0.8], [-cw / 2 - 0.8, cd / 2 + 0.8]], { at: [X, 0, 0], h: 0.1, pal: 'base', name: "Lantai halaman" });
    const cg = A('court', "Halaman Singa", `${M.LIONS.columns} tiang marmer ramping mengelilingi halaman taman`);
    const per = 2 * (cw + cd), cols = [], side = { n: [], s: [], e: [], w: [] };
    for (let i = 0; i < M.LIONS.columns; i++) {
      let d = per * i / M.LIONS.columns, x, z, sd;
      if (d < cw) { x = -cw / 2 + d; z = -cd / 2; sd = 'n'; } else if ((d -= cw) < cd) { x = cw / 2; z = -cd / 2 + d; sd = 'e'; } else if ((d -= cd) < cw) { x = cw / 2 - d; z = cd / 2; sd = 's'; } else { d -= cw; x = -cw / 2; z = cd / 2 - d; sd = 'w'; }
      cols.push(cyl(0.04, ch, 8).translate(X + x, 0.1 + ch / 2, z), box(0.12, 0.08, 0.12, 0.01).translate(X + x, 0.1 + ch + 0.04, z)); side[sd].push(sd === 'n' || sd === 's' ? x : z);
    }
    part(cg, merge(cols), { pal: 'paper', tone: 'mid', name: "Kolom marmer (ramping, tunggal dan berpasangan)" });
    // the arcade on each side: a band of stucco whose underside is a run of stilted arches, one between each pair of columns
    const band = (xs, len) => { const s = new THREE.Shape(); xs = [...xs].sort((a, b) => a - b); s.moveTo(-len / 2, top); s.lineTo(len / 2, top); s.lineTo(len / 2, ch + 0.15);
      for (let i = xs.length - 1; i > 0; i--) { const a = xs[i], b = xs[i - 1], r = (a - b) / 2; for (let k = 0; k <= 6; k++) s.lineTo(a - r + r * Math.cos(Math.PI * k / 6), ch + 0.18 + r * 0.6 + r * Math.sin(Math.PI * k / 6)); }
      s.lineTo(-len / 2, ch + 0.15); s.lineTo(-len / 2, top); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).translate(0, 0, -0.125); };
    for (const sz of [-1, 1]) part(cg, band(side[sz < 0 ? 'n' : 's'], cw + 0.2), { pal: 'paper', tone: 'mid', name: "Arkade: lengkung tapal kuda dari stuko ukir (muqarnas dan kisi-kisi)", pos: [X, 0.1, sz * cd / 2], ex: [0, 0.6, 0] });
    for (const sx of [-1, 1]) part(cg, band(side[sx < 0 ? 'w' : 'e'].map(z => -z), cd + 0.2).rotateY(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Arkade: lengkung tapal kuda dari stuko ukir (muqarnas dan kisi-kisi)", pos: [X + sx * cw / 2, 0.1, 0], ex: [0, 0.6, 0] });
    // gallery roofs, the halls' walls behind, and the two pavilions jutting in at the short ends
    for (const sz of [-1]) { beam(cg, [X - cw / 2 - 0.6, top + 0.1], [X + cw / 2 + 0.6, top + 0.1], { z: sz * (cd / 2 + 0.45), w: 1.1, h: 0.12, pal: 'base', name: "Atap galeri berubin" }); part(cg, box(cw + 1.6, top + 0.4, 0.2, 0.01), { pal: 'base', tone: 'lo', name: sz < 0 ? "Dinding Balai Dua Saudari (utara)" : "Dinding Balai Abencerraje (selatan)", pos: [X, (top + 0.4) / 2, sz * (cd / 2 + 1)], ...(sz > 0 ? { mat: shadeMat('base', { opacity: 0.2 }) } : {}) }); }
    for (const sx of [-1, 1]) {
      const px = X + sx * (cw / 2 - 0.55);
      for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) part(cg, cyl(0.045, ch, 8), { pal: 'paper', name: "Kolom paviliun", pos: [px + dx, 0.1 + ch / 2, dz] });
      part(cg, box(1.1, top - ch - 0.1, 1.1, 0.01), { pal: 'paper', name: "Paviliun (kubah muqarnas di dalamnya)", pos: [px, (top + ch) / 2 + 0.1, 0] });
      part(cg, new THREE.ConeGeometry(0.85, 0.7, 4).rotateY(Math.PI / 4), { pal: 'base', name: "Atap piramida paviliun", pos: [px, top + 0.5, 0] });
    }
    const fg = A('fountain', "Air Mancur Singa", `sebuah kolam di atas ${M.LIONS.lions} singa marmer`);
    part(fg, cyl(0.55, 0.16, 12), { pal: 'red', tone: 'hi', name: "Bejana segi dua belas, tepinya diukir dengan sebuah puisi", pos: [X, 0.66, 0], ex: [0, 0.5, 0] });
    part(fg, cyl(0.12, 0.25, 12), { pal: 'red', name: "Batang bejana", pos: [X, 0.45, 0] });
    for (let i = 0; i < M.LIONS.lions; i++) {
      const a = TAU * i / M.LIONS.lions, g = new THREE.Group(); g.position.set(X + 0.42 * Math.sin(a), 0.1, 0.42 * Math.cos(a)); g.rotation.y = a; fg.add(g);
      part(g, box(0.12, 0.2, 0.24, 0.03), { pal: 'red', name: "Singa (tubuh)", pos: [0, 0.12, -0.02] }); part(g, box(0.15, 0.17, 0.12, 0.03), { pal: 'red', name: "Singa (kepala dan surai, menghadap ke luar)", pos: [0, 0.27, 0.1] });
      for (const sx of [-1, 1]) part(g, box(0.035, 0.12, 0.035, 0.01), { pal: 'red', name: "Singa (kaki)", pos: [sx * 0.04, 0.06, 0.12] });
    }
    const wg = A('channels', "Empat saluran", "air mengalir keluar menuju keempat aula: empat sungai Firdaus");
    const dirs = [[1, 0, cw / 2], [-1, 0, cw / 2], [0, 1, cd / 2], [0, -1, cd / 2]];
    for (const [dx, dz, l] of dirs) part(wg, box(dx ? l - 0.6 : 0.16, 0.05, dz ? l - 0.6 : 0.16, 0.01), { pal: 'blue', tone: 'mid', name: "Saluran air", pos: [X + dx * (l + 0.6) / 2, 0.13, dz * (l + 0.6) / 2] });
    const drops = dirs.flatMap(d => [0, 1, 2].map(k => { const m = part(wg, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "Air yang mengalir" }); m.userData.home = null; return { m, d, k }; }));
    labels.push(mark('fountain', () => V(X, 1.5, 0)), mark('channel', () => V(X + 2.6, 0.4, 0.4), 'axis'), mark('pavilion', () => V(X + cw / 2 - 0.55, top + 1.2, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'alhambra'); for (const { m, d: [dx, dz, l], k } of drops) { const f = M.frac(2 * u + k / 3), r = 0.6 + (l - 0.6) * f; m.position.set(X + dx * r, 0.2, dz * r); grow(m, Math.sin(Math.PI * f)); } });
  }

  // ---------- 3.1 the Merode Altarpiece: a triptych whose wings close; a ray from the window brings the Christ child ----------
  {
    SC = 'merode';
    // the Cloisters panel: centre about 64 × 63 cm, wings about 65 × 27 cm. The centre is a steeply tilted room: Gabriel
    // kneeling at the left, Mary reading on the floor against a bench at the right, a round table between them with the
    // lilies and the snuffed candle, two windows high on the back wall and a small round one at the upper left
    const X = ST.merode, cw = 2.6, ch = 2.6, ww = 1.2, y0 = 0.4;
    part(root, box(cw + 2 * ww + 1.4, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "Penyangga", pos: [X, 0.25, 0] });
    const ctr = A('center', "Panel tengah: Pemberitaan", "sebuah ruangan kelas menengah Flemish");
    const pan = panel(ctr, { at: [X, y0, 0], w: cw, h: ch, name: "Panel tengah (cat minyak di atas kayu)" }); pan.group.updateMatrixWorld(true);
    sil(ctr, pan, [[0, 0], [1, 0], [0.86, 0.5], [0.1, 0.52]], { pal: 'base', tone: 'lo', name: "Lantai berubin, dimiringkan ke arah kita", lift: 0.0, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.5], [0.56, 0.74]]) { cell(ctr, pan, [u0, 0.68, u1, 0.95], { pal: 'paper', name: "Jendela (daun jendela berkisi, pemandangan langit)", lift: 0.04, d: 0.02 }); guide(ctr, pan, [(u0 + u1) / 2, 0.68], [(u0 + u1) / 2, 0.95], { pal: 'dark', name: "Tiang tengah jendela", r: 0.012, lift: 0.05 }); }
    disc(ctr, pan, [0.13, 0.86], 0.06, { pal: 'paper', name: "Jendela bundar kecil", lift: 0.03 });
    sil(ctr, pan, [[0.74, 0.12], [0.98, 0.18], [0.98, 0.42], [0.74, 0.36]], { pal: 'dark', tone: 'lo', name: "Bangku panjang di dekat perapian", lift: 0.02 });
    fig(ctr, pan, [0.22, 0.1], 0.5, { pose: 'kneel', flip: true, pal: 'dark', name: "Gabriel, berlutut, berpakaian putih", lift: 0.05, extra: [[[-0.02, 0.6], [-0.3, 0.95], [-0.36, 0.9], [-0.1, 0.52]]] });
    fig(ctr, pan, [0.72, 0.1], 0.42, { pose: 'sit', w: 1.6, pal: 'ink', name: "Maria, membaca, duduk di lantai dengan jubah merah", lift: 0.06 });
    sil(ctr, pan, [...circ([0.47, 0.34], 0.12, 0.05, 16)], { pal: 'paper', name: "Meja bundar", lift: 0.05 });
    sil(ctr, pan, [[0.46, 0.34], [0.48, 0.34], [0.49, 0.12], [0.45, 0.12]], { pal: 'paper', name: "Kaki meja", lift: 0.04 });
    sil(ctr, pan, [[0.4, 0.37], [0.44, 0.37], [0.45, 0.44], [0.39, 0.44]], { pal: 'dark', name: "Kendi bunga lili (kesucian Maria)", lift: 0.08 });
    guide(ctr, pan, [0.42, 0.44], [0.41, 0.56], { pal: 'dark', name: "Bunga lili", r: 0.012, lift: 0.08 });
    guide(ctr, pan, [0.52, 0.37], [0.52, 0.45], { pal: 'ink', name: "Sebatang lilin yang baru saja dipadamkan", r: 0.014, lift: 0.08 });
    const rg = A('rays', "Sinar dari jendela", "seorang bayi Kristus mungil yang membawa salib meluncur masuk bersama sinar itu");
    guide(rg, pan, [0.14, 0.86], [0.62, 0.6], { pal: 'red', name: "Sinar cahaya", lift: 0.12 });
    const kid = dot(rg, { r: 0.07, pal: 'red', name: "Bayi Kristus, membawa salib" }); kid.userData.home = null;
    const wg = A('wings', "Sayap-sayapnya", "kiri: para donatur berlutut; kanan: bengkel Yusuf");
    const wing = (sx, nm) => { const p = new THREE.Group(); p.position.set(X + sx * (cw / 2 + 0.05), y0, 0); wg.add(p); const q = panel(p, { at: [sx * ww / 2, 0, 0], w: ww, h: ch * 0.92, name: nm }); p.updateMatrixWorld(true); return { p, q }; };
    const L = wing(-1, "Sayap kiri: para donatur berlutut di pintu"), R = wing(1, "Sayap kanan: Yusuf membuat perangkap tikus");
    // left: a walled garden, the donors kneeling before the open door of the room, a messenger at the gate behind
    sil(L.p, L.q, [[0, 0.62], [1, 0.62], [1, 0.68], [0, 0.68]], { pal: 'dark', tone: 'lo', name: "Tembok taman", lift: 0.02 });
    sil(L.p, L.q, [[0.78, 0.1], [1, 0.1], [1, 0.85], [0.78, 0.8]], { pal: 'dark', tone: 'mid', name: "Pintu terbuka ke dalam ruangan", lift: 0.02 });
    fig(L.p, L.q, [0.3, 0.08], 0.42, { pose: 'kneel', pal: 'blue', name: "Sang donatur, Jan Ingelbrecht, berlutut", lift: 0.05 });
    fig(L.p, L.q, [0.58, 0.08], 0.38, { pose: 'kneel', pal: 'blue', name: "Istrinya, berlutut dengan rosario", lift: 0.05 });
    fig(L.p, L.q, [0.15, 0.62], 0.24, { pal: 'dark', name: "Seorang pembawa pesan di gerbang kota", lift: 0.04 });
    // right: Joseph at his bench, a mousetrap on the sill of the window that opens on the town square
    cell(R.p, R.q, [0.45, 0.62, 0.95, 0.9], { pal: 'paper', name: "Jendela menghadap alun-alun kota", lift: 0.04, d: 0.02 });
    sil(R.p, R.q, [[0.05, 0.3], [0.85, 0.34], [0.85, 0.38], [0.05, 0.34]], { pal: 'dark', name: "Meja kerja, dengan perkakas di atasnya", lift: 0.03 });
    fig(R.p, R.q, [0.3, 0.06], 0.52, { pose: 'sit', pal: 'dark', name: "Yusuf, seorang tukang kayu, mengebor lubang", lift: 0.05 });
    cell(R.p, R.q, [0.58, 0.58, 0.72, 0.64], { pal: 'ink', name: "Perangkap tikus di ambang jendela (Kristus sebagai umpan yang menjebak iblis)", lift: 0.05 });
    labels.push(mark('rays', () => pan.P(0.3, 0.92, 0.3)), mark('donors', () => L.p.localToWorld(T1.set(-ww / 2, ch, 0.2)), 'axis'), mark("Yusuf", () => R.p.localToWorld(T2.set(ww / 2, ch, 0.2)), 'axis'), mark("Maria", () => pan.P(0.75, 0.6, 0.3), 'axis'), mark("Gabriel", () => pan.P(0.2, 0.66, 0.3), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'merode'), c = bump(0.55, 0.9, u, 0.12) * Math.PI * 0.92;
      L.p.rotation.y = c; R.p.rotation.y = -c;
      const f = M.frac(2 * u); kid.position.copy(pan.P(0.14 + 0.48 * f, 0.86 - 0.26 * f, 0.18)); grow(kid, Math.sin(Math.PI * f) * (1 - bump(0.55, 0.9, u, 0.08)));
    });
  }

  // ---------- 3.1 Lippi: Mary before a window, an angel who looks out at us ----------
  {
    SC = 'lippi';
    // Uffizi, about 95 × 62 cm: Mary seated at the right in profile, hands joined; the child at the lower left held up
    // by two angels, one grinning out; behind them a stone window frame opening on rocks, a river and a town
    const X = ST.lippi, pan = easel(root, X, { w: 2.6, h: 3.9, name: "Panel (tempera di atas kayu)" });
    const lg = A('lippi', W(71).title, `${W(71).artist} · ${W(71).date}`);
    const bg = A('window', "Jendela", "bingkai di dalam bingkai, terbuka ke sebuah lanskap");
    cell(bg, pan, [0.06, 0.4, 0.94, 0.95], { pal: 'blue', tone: 'lo', name: "Lanskap yang terlihat melalui jendela", d: 0.01, lift: 0.03 });
    sil(bg, pan, [[0.06, 0.4], [0.06, 0.62], [0.16, 0.7], [0.24, 0.63], [0.34, 0.78], [0.42, 0.66], [0.5, 0.6], [0.66, 0.66], [0.76, 0.58], [0.86, 0.72], [0.94, 0.64], [0.94, 0.4]], { pal: 'paper', tone: 'mid', name: "Perbukitan berbatu, sebuah sungai, dan kota berbenteng", lift: 0.02, d: 0.01 });
    outline(bg, pan, [[0.06, 0.4], [0.94, 0.4], [0.94, 0.95], [0.06, 0.95]], { pal: 'blue', name: "Bingkai jendela (batu berlukis)", r: 0.035 });
    sil(lg, pan, [[0.42, 0.02], [0.9, 0.02], [0.86, 0.3], [0.78, 0.5], [0.72, 0.62], [0.64, 0.64], [0.6, 0.6], [0.52, 0.5], [0.45, 0.52], [0.43, 0.47], [0.52, 0.42], [0.5, 0.3]], { pal: 'ink', name: "Maria, tampak samping, tangan terkatup dalam doa", lift: 0.06 });
    disc(lg, pan, [0.63, 0.72], 0.065, { pal: 'ink', name: "Kepala Maria, menoleh ke arah sang anak", lift: 0.06 });
    sil(lg, pan, circ([0.66, 0.77], 0.08, 0.035, 12), { pal: 'dark', name: "Kerudung dan hiasan kepala mutiara", lift: 0.12 });
    sil(lg, pan, [[0.88, 0.02], [0.98, 0.02], [0.98, 0.38], [0.88, 0.38]], { pal: 'dark', tone: 'mid', name: "Lengan kursinya yang berukir", lift: 0.05 });
    fig(lg, pan, [0.32, 0.22], 0.3, { pose: 'nude', lean: 0.35, pal: 'paper', name: "Anak Kristus, menjangkau ibunya", lift: 0.1, extra: [[[0.06, 0.78], [0.38, 0.86], [0.36, 0.9], [0.04, 0.84]]] });
    fig(lg, pan, [0.42, 0.0], 0.28, { pal: 'dark', name: "Seorang malaikat yang menopang sang anak", lift: 0.08 });
    fig(lg, pan, [0.17, 0.0], 0.34, { pal: 'paper', name: "Seorang malaikat, menyeringai ke arah penonton", lift: 0.12 });
    const gg = A('gaze', "Tatapan sang malaikat", "keluar dari lukisan, ke arah kita");
    const gz = rod(gg, { r: 0.035, pal: 'red', name: "Tatapan sang malaikat, keluar ke arah penonton" });
    labels.push(mark('angel', () => pan.P(0.12, 0.38, 0.3)), mark('window', () => pan.P(0.8, 1.02, 0.2), 'axis'), mark("Maria", () => pan.P(0.75, 0.88, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.1, 0.5, M.U(s, 'lippi')) * (1 - smooth(0.85, 0.98, M.U(s, 'lippi'))); setRod(gz, pan.P(0.17, 0.31, 0.2), pan.P(0.17, 0.31, 0.2 + 4 * k)); gz.visible = k > 0.01; });
  }

  // ---------- 3.1 Birth of Venus: the figure's axis and the tilt of hips and shoulders; the winds' breath ----------
  {
    SC = 'venus';
    // Uffizi, about 172.5 × 278.5 cm: Venus on the shell at the centre, the two winds entwined at the upper left, the
    // Hora on the shore at the right with a cloak, orange trees at the right edge, a high horizon over a pale sea
    const X = ST.venus, pan = easel(root, X, { w: 5.4, h: 3.4, name: "Kanvas (tempera di atas kanvas)" });
    const pg = A('panel', W(72).title, `${W(72).artist} · ${W(72).date}`);
    cell(pg, pan, [0.02, 0.03, 0.8, 0.68], { pal: 'base', tone: 'lo', name: "Laut (ombak bergaya berbentuk V)", d: 0.01, lift: 0.03 });
    sil(pg, pan, [[0.68, 0.03], [0.98, 0.03], [0.98, 0.62], [0.9, 0.6], [0.84, 0.4], [0.78, 0.25], [0.7, 0.12]], { pal: 'dark', tone: 'mid', name: "Pantai di sebelah kanan", lift: 0.02, d: 0.02 });
    for (const u of [0.85, 0.92]) { sil(pg, pan, [[u - 0.006, 0.55], [u + 0.006, 0.55], [u + 0.006, 0.97], [u - 0.006, 0.97]], { pal: 'ink', name: "Batang pohon jeruk", lift: 0.05 }); disc(pg, pan, [u, 0.88], 0.1, { pal: 'dark', name: "Pohon jeruk (pohon keluarga Medici)", lift: 0.04 }); }
    sil(pg, pan, [[0.4, 0.04], [0.6, 0.04], [0.62, 0.1], [0.57, 0.18], [0.5, 0.21], [0.43, 0.18], [0.38, 0.1]], { pal: 'paper', name: "Kerang kipas", lift: 0.05 });
    fig(pg, pan, [0.5, 0.12], 0.8, { pose: 'nude', w: 0.85, lean: -0.04, pal: 'dark', name: "Venus", lift: 0.08, extra: [[[0.04, 0.95], [0.12, 0.9], [0.14, 0.62], [0.1, 0.45], [0.06, 0.62], [0.06, 0.88]]] });
    fig(pg, pan, [0.78, 0.18], 0.68, { lean: -0.18, pal: 'base', name: "Seorang Hora (Musim), mengulurkan jubah", lift: 0.06, extra: [[[-0.1, 0.72], [-0.5, 0.82], [-0.56, 0.48], [-0.42, 0.3], [-0.12, 0.5]]] });
    const vg = A('venus', "Venus Pudica", "pose sederhana dari tipe patung kuno, berat tubuh pada satu kaki");
    guide(vg, pan, [0.505, 0.13], [0.49, 0.93], { pal: 'red', name: "Sumbu sosok", lift: 0.16 });
    guide(vg, pan, [0.465, 0.48], [0.545, 0.51], { pal: 'red', name: "Pinggul, miring", lift: 0.16 }); guide(vg, pan, [0.46, 0.77], [0.54, 0.745], { pal: 'red', name: "Bahu, miring ke arah sebaliknya", lift: 0.16 });
    const wg = A('winds', "Angin", "Zephyr dan seorang pendamping meniupnya ke pantai");
    // the two winds, wrapped together and flying in on a diagonal, wings spread behind them
    sil(wg, pan, [[0.04, 0.6], [0.12, 0.66], [0.22, 0.74], [0.3, 0.8], [0.32, 0.86], [0.27, 0.9], [0.18, 0.86], [0.08, 0.78], [0.03, 0.68]], { pal: 'blue', tone: 'hi', name: "Zephyr dan angin pendampingnya, saling berpelukan", lift: 0.06 });
    sil(wg, pan, [[0.1, 0.8], [0.06, 0.97], [0.16, 0.9], [0.2, 0.98], [0.22, 0.84]], { pal: 'blue', tone: 'mid', name: "Sayap", lift: 0.05 });
    for (let i = 0; i < 6; i++) disc(wg, pan, [0.3 + 0.025 * i, 0.55 + 0.06 * Math.sin(i * 2.1)], 0.018, { pal: 'blue', tone: 'mid', name: "Mawar berjatuhan", lift: 0.05 });
    const br = [0, 1, 2].map(k => guide(wg, pan, [0, 0], [0, 0], { pal: 'blue', name: "Hembusan angin", r: 0.02, lift: 0.1 }));
    labels.push(mark('axis', () => pan.P(0.5, 1.0, 0.3)), mark('winds', () => pan.P(0.17, 1.02, 0.2), 'axis'), mark("Hora", () => pan.P(0.8, 0.95, 0.3), 'axis'), mark('shell', () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'venus'); br.forEach((g, k) => { const f = M.frac(u * 2 + k / 3), a = [0.3 + 0.02 * k, 0.8 - 0.04 * k]; g.set(a, [a[0] + 0.12 * Math.sin(Math.PI * f) + 0.01, a[1] - 0.06 * Math.sin(Math.PI * f)]); }); });
  }

  // ---------- 3.1 the Sistine Chapel: the ceiling's nine scenes lit in the order they were painted, door to altar ----------
  {
    SC = 'sistine';
    // the chapel is about 40.9 × 13.4 m and 20.7 m high; six tall windows a side; on the ceiling, nine Genesis scenes
    // alternating small (framed by four ignudi) and large down the centre, twelve seers on thrones (five a side and one
    // at each end), spandrels between them, four corner pendentives
    const X = ST.sistine, L = 10, Wd = 3.3, Hh = 5;
    ground(root, { at: [X, 0, 0], w: L + 2, d: Wd + 3, name: "Lantai kapel" });
    const wg = A('chapel', "Kapel", "dibangun untuk Sixtus IV; panjang sekitar 40 m, tingginya setengah dari itu");
    const win = Array.from({ length: 6 }, (_, i) => roundHead(-L / 2 + L * (i + 0.5) / 6, 3.3, 0.7, 4.5));
    pierced(wg, { at: [X, 0, -Wd / 2], len: L, h: Hh, t: 0.12, along: 'x', holes: win, tone: 'lo', name: "Dinding samping: enam jendela di atas fresko Musa dan Kristus" });
    part(wg, box(L, Hh, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "Dinding samping (dipotong)", pos: [X, Hh / 2, Wd / 2], mat: shadeMat('paper', { opacity: 0.12 }) });
    part(wg, box(L - 0.1, 0.9, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "Tirai berlukis (pita paling bawah)", pos: [X, 1.05, -Wd / 2 + 0.08] });
    for (let i = 0; i < 6; i++) part(wg, box(L / 6 - 0.2, 1.1, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "Fresko kehidupan Musa (Botticelli, Perugino, dan lainnya)", pos: [X - L / 2 + L * (i + 0.5) / 6, 2.2, -Wd / 2 + 0.08] });
    part(wg, box(0.3, 1, Wd, 0.01), { pal: 'paper', tone: 'lo', name: "Sekat marmer (cancellata) yang membagi kapel", pos: [X + 1, 0.5, 0], mat: shadeMat('paper', { opacity: 0.5 }) });
    const jg = A('judgment', "Penghakiman Terakhir", `dinding altar, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`);
    const jp = panel(jg, { at: [X - L / 2, 0, 0], w: Wd, h: Hh, frame: 0, pal: 'board', name: "Penghakiman Terakhir (dinding altar)" }); jp.group.rotation.y = Math.PI / 2; jp.group.updateMatrixWorld(true);
    // Christ the judge high in the centre with Mary, saints wheeling round him, the dead rising at the lower left, the
    // damned falling at the right, Charon's boat at the bottom right, angels with the cross and column in the lunettes
    cell(jg, jp, [0.02, 0.15, 0.98, 0.86], { pal: 'blue', tone: 'lo', name: "Langit (biru lapis lazuli)", d: 0.01, lift: 0.03 });
    ring(jg, jp, [0.5, 0.6], 0.3, 0.17, { pal: 'blue', name: "Roda para santo di sekeliling Kristus", r: 0.015 }, 24);
    fig(jg, jp, [0.5, 0.56], 0.14, { pose: 'nude', w: 1.3, pal: 'ink', name: "Kristus sang hakim, lengan kanan terangkat", lift: 0.08, extra: [[[0.08, 0.78], [0.3, 0.98], [0.34, 0.94], [0.1, 0.7]]] });
    fig(jg, jp, [0.565, 0.56], 0.1, { pose: 'sit', flip: true, pal: 'dark', name: "Maria, berpaling", lift: 0.08 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.12 + 0.07 * i, 0.18 + 0.05 * i], 0.08, { pose: 'nude', lean: 0.3, pal: 'dark', name: "Orang mati bangkit untuk dihakimi", lift: 0.05 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.62 + 0.06 * i, 0.42 - 0.045 * i], 0.08, { pose: 'nude', rot: 2.6, pal: 'dark', name: "Orang terkutuk jatuh ke Neraka", lift: 0.05 });
    sil(jg, jp, [[0.66, 0.02], [0.96, 0.02], [0.98, 0.1], [0.62, 0.1]], { pal: 'ink', name: "Perahu Charon, mengangkut orang terkutuk", lift: 0.05 });
    for (const u of [0.25, 0.75]) sil(jg, jp, circ([u, 0.92], 0.2, 0.07, 14, 0, Math.PI).concat([[u - 0.2, 0.92]]), { pal: 'dark', tone: 'mid', name: "Lunet: malaikat dengan salib dan tiang", lift: 0.04 });
    const cpan = panel(root, { at: [X, Hh, 0], w: L, h: Wd, frame: 0.05, pal: 'board', name: "Langit-langit (dilihat dari atas, kubah dipipihkan)", flat: true }); cpan.group.updateMatrixWorld(true);
    const cg = A('ceiling', "Sembilan adegan dari Kitab Kejadian", `${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, untuk Julius II`);
    // nine scenes from the altar (u = 0) to the door: small, large, small … the small ones ringed by four ignudi
    const sw = [0.07, 0.125], x0 = 0.06, gap = (0.88 - 5 * sw[0] - 4 * sw[1]) / 8; let x = x0;
    const sc = M.GENESIS9.map((nm, i) => { const w = sw[i % 2], u0 = x; x += w + gap; const m = cell(cg, cpan, [u0, 0.33, u0 + w, 0.67], { pal: 'red', name: nm }); m.userData.home = null; return { m, u0, w }; });
    const sg = A('seers', `${M.SISTINE.prophets} nabi dan ${M.SISTINE.sibyls} sibil`, "duduk di sepanjang tepi, yang meramalkan kedatangan Kristus");
    sc.forEach(({ u0, w }, i) => { if (i % 2 === 0) for (const [du, v] of [[0, 0.26], [w, 0.26], [0, 0.74], [w, 0.74]]) disc(sg, cpan, [u0 + du, v], 0.035, { pal: 'dark', tone: 'mid', name: "Ignudo (pemuda telanjang yang membingkai adegan)", lift: 0.03, d: 0.02 }); });
    for (let i = 0; i < 5; i++) for (const v of [0.04, 0.8]) cell(sg, cpan, [0.13 + i * 0.17, v, 0.21 + i * 0.17, v + 0.16], { pal: 'blue', name: "Nabi atau sibil di atas takhta (termasuk Sibil Delphi)" });
    for (const u of [0.0, 0.94]) cell(sg, cpan, [u + 0.01, 0.38, u + 0.05, 0.62], { pal: 'blue', name: u ? "Zakharia, di atas pintu" : "Yunus, di atas altar" });
    for (let i = 0; i < 4; i++) for (const sv of [0, 1]) sil(sg, cpan, sv ? [[0.215 + i * 0.17, 1], [0.295 + i * 0.17, 1], [0.255 + i * 0.17, 0.83]] : [[0.215 + i * 0.17, 0], [0.295 + i * 0.17, 0], [0.255 + i * 0.17, 0.17]], { pal: 'dark', tone: 'mid', name: "Spandrel di atas jendela: leluhur Kristus", lift: 0.02, d: 0.02 });
    for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) sil(cg, cpan, [[u, v], [u ? u - 0.1 : 0.1, v], [u, v ? v - 0.3 : 0.3]], { pal: 'dark', tone: 'lo', name: "Pendentif sudut: penyelamatan Israel (Daud dan Goliat, Yudit, Ular Tembaga, Haman)", lift: 0.02, d: 0.02 });
    labels.push(mark("dinding altar: Penghakiman Terakhir", () => V(X - L / 2, Hh + 0.6, 0)), mark('entrance', () => V(X + L / 2, 0.4, 2.2), 'axis'), mark("Penciptaan Adam", () => cpan.P(sc[3].u0 + sc[3].w / 2, 0.75, 0.4), 'axis'), mark("Air Bah", () => cpan.P(sc[7].u0 + sc[7].w / 2, 0.75, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'sistine'); sc.forEach(({ m }, i) => grow(m, smooth(0.05 + 0.08 * (8 - i), 0.12 + 0.08 * (8 - i), u) * (1 - smooth(0.94, 1, u)))); });
  }

  // ---------- 3.1 Pontormo: figures circling an empty centre, no ground, no cross, no tomb ----------
  {
    SC = 'pontormo';
    // Capponi Chapel, about 313 × 192 cm: a crouching youth on tiptoe at the bottom, the body of Christ slanting from his
    // arms up to the left, Mary swooning at the upper right among the women, a small cloud at the upper left, Pontormo's
    // own face at the right edge; the figures stack up the panel round a hole of empty space
    const X = ST.pontormo, pan = easel(root, X, { w: 2.6, h: 4.2, name: "Panel (cat minyak di atas kayu)" });
    const pg = A('pontormo', W(78).title, `${W(78).artist} · ${W(78).date}`);
    for (const [u, v, h, o] of [[0.14, 0.06, 0.42, { lean: 0.15 }], [0.38, 0.5, 0.36, { lean: 0.2 }], [0.56, 0.6, 0.32, { lean: -0.1 }], [0.82, 0.42, 0.42, { lean: -0.2 }], [0.28, 0.62, 0.3, { lean: 0.15 }], [0.74, 0.7, 0.28, {}], [0.9, 0.08, 0.36, { lean: -0.1 }]])
      fig(pg, pan, [u, v], h, { ...o, w: 0.85, pal: 'dark', name: "Seorang pelayat (memanjang, dalam warna merah muda dan biru pucat yang tajam)", lift: 0.05 });
    fig(pg, pan, [0.66, 0.36], 0.46, { lean: 0.25, w: 0.9, pal: 'ink', name: "Maria, pingsan", lift: 0.08 });
    fig(pg, pan, [0.46, 0.0], 0.3, { pose: 'kneel', w: 1.2, pal: 'paper', name: "Seorang pemuda berjongkok berjinjit, menatap keluar ke arah kita", lift: 0.12 });
    disc(pg, pan, [0.93, 0.74], 0.045, { pal: 'dark', name: "Pontormo sendiri, di tepi kanan", lift: 0.06 });
    sil(pg, pan, circ([0.2, 0.9], 0.13, 0.05, 14), { pal: 'paper', tone: 'mid', name: "Awan kecil: satu-satunya latar", lift: 0.03 });
    const cg = A('christ', "Tubuh Kristus", "diangkat miring, tanpa salib, tanpa makam yang terlihat");
    fig(cg, pan, [0.5, 0.26], 0.42, { pose: 'nude', rot: 1.25, pal: 'red', name: "Kristus yang wafat", lift: 0.1 });
    const vg = A('void', "Pusat yang kosong", "tempat mata mengharapkan sebuah objek, tidak ada apa-apa");
    ring(vg, pan, [0.5, 0.5], 0.1, 0.06, { pal: 'blue', name: "Pusat yang kosong", r: 0.02 });
    const eye = dot(vg, { r: 0.06, pal: 'blue', name: "Mata, mengitari pusat yang kosong" }); eye.userData.home = null;
    labels.push(mark("tanpa tanah", () => pan.P(0.5, -0.04, 0.3), 'axis'), mark("Kristus", () => pan.P(0.15, 0.48, 0.3)), mark("pusat kosong", () => pan.P(0.5, 0.6, 0.3), 'axis'), mark("Maria", () => pan.P(0.75, 0.62, 0.3), 'axis'));
    ups.push(s => { const a = M.turn(s, 'pontormo'); eye.position.copy(pan.P(0.5 + 0.2 * Math.cos(a), 0.5 + 0.16 * Math.sin(a), 0.25)); });
  }

  // ---------- 3.1 Cranach: a woodblock printing a sheet split in two, Law and Grace ----------
  {
    SC = 'cranach';
    // the Gotha version: a tree down the middle, dead on the left, in leaf on the right. Left (Law): Christ judging on a
    // rainbow, Adam and Eve at the tree, Moses with the tablets and the prophets, Death and the Devil driving a naked man
    // into the flames. Right (Grace): John the Baptist pointing the man to the crucified Christ, a stream of blood to the
    // man, the Lamb at the cross's foot, the risen Christ trampling Death and the Devil. Six columns of text below.
    const X = ST.cranach;
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "Meja cetak" });
    const pan = easel(root, X, { w: 4.4, h: 3.2, flat: true, frame: 0.04, name: "Lembar kertas" });
    const pg = A('print', "Cetakan: Hukum dan Kasih Karunia", "cukilan kayu, dengan ayat-ayat Alkitab letterpress di bawahnya");
    const law = cell(pg, pan, [0.03, 0.25, 0.49, 0.97], { pal: 'blue', tone: 'lo', name: "Hukum (kiri): Musa, Maut, dan Iblis menggiring seorang manusia ke Neraka", d: 0.01 });
    const grace = cell(pg, pan, [0.51, 0.25, 0.97, 0.97], { pal: 'red', tone: 'lo', name: "Kasih Karunia (kanan): Yohanes Pembaptis menunjukkan Kristus yang disalibkan kepada manusia itu", d: 0.01 });
    const text = Array.from({ length: 6 }, (_, i) => cell(pg, pan, [0.05 + i * 0.152, 0.04, 0.18 + i * 0.152, 0.2], { pal: 'base', name: "Teks letterpress: ayat-ayat Alkitab dalam bahasa Jerman", d: 0.01 }));
    for (const m of [law, grace, ...text]) m.userData.home = null;
    const bits = [
      sil(pg, pan, [[0.49, 0.25], [0.51, 0.25], [0.51, 0.97], [0.49, 0.97]], { pal: 'ink', name: "Pohon: mati di kiri, berdaun di kanan" }),
      ...[[0.42, 0.85], [0.38, 0.75], [0.44, 0.65]].map(([u, v]) => sil(pg, pan, [[0.49, v - 0.04], [u, v], [0.49, v - 0.02]], { pal: 'ink', name: "Cabang gundul (Hukum Taurat)" })),
      disc(pg, pan, [0.6, 0.8], 0.12, { pal: 'red', tone: 'hi', name: "Mahkota berdaun (Anugerah)" }),
      sil(pg, pan, circ([0.15, 0.88], 0.1, 0.06, 12, 0, Math.PI).concat([[0.05, 0.88]]), { pal: 'blue', name: "Kristus sang hakim di atas pelangi" }),
      fig(pg, pan, [0.33, 0.62], 0.13, { pose: 'nude', pal: 'blue', name: "Adam dan Hawa, mengambil buah" }),
      fig(pg, pan, [0.38, 0.27], 0.28, { pal: 'blue', name: "Musa dengan loh batu, dan para nabi" }),
      fig(pg, pan, [0.22, 0.27], 0.26, { pose: 'nude', lean: -0.3, pal: 'ink', name: "Seorang pria telanjang, digiring menuju Neraka" }),
      fig(pg, pan, [0.28, 0.27], 0.26, { pose: 'nude', w: 0.7, pal: 'blue', name: "Maut (kerangka) dan Iblis, yang menggiringnya" }),
      sil(pg, pan, [[0.04, 0.26], [0.16, 0.26], [0.15, 0.36], [0.12, 0.31], [0.1, 0.4], [0.07, 0.32], [0.05, 0.38]], { pal: 'blue', name: "Api Neraka" }),
      sil(pg, pan, [[0.795, 0.4], [0.805, 0.4], [0.805, 0.92], [0.795, 0.92]], { pal: 'ink', name: "Salib" }),
      sil(pg, pan, [[0.76, 0.84], [0.84, 0.84], [0.84, 0.855], [0.76, 0.855]], { pal: 'ink', name: "Salib" }),
      fig(pg, pan, [0.8, 0.72], 0.16, { pose: 'nude', pal: 'red', name: "Kristus yang disalibkan" }),
      fig(pg, pan, [0.6, 0.27], 0.3, { pal: 'red', name: "Yohanes Pembaptis, menunjukkan salib kepada pria itu", extra: [[[0.08, 0.75], [0.42, 0.85], [0.42, 0.8], [0.1, 0.68]]] }),
      fig(pg, pan, [0.7, 0.27], 0.27, { pose: 'nude', pal: 'ink', name: "Pria yang sama, diselamatkan oleh anugerah" }),
      sil(pg, pan, [[0.85, 0.27], [0.95, 0.27], [0.95, 0.35], [0.85, 0.35]], { pal: 'red', name: "Makam, Kristus yang bangkit di atas Maut dan Iblis" }),
    ];
    const bg = A('block', "Balok kayu", "garis-garis yang dibiarkan menonjol, sisanya dipotong, diberi tinta dan ditekan");
    const blk = part(bg, box(4.2, 0.4, 2.4, 0.03), { pal: 'paper', tone: 'mid', name: "Balok kayu (pir atau kayu berserat halus lainnya)" }); blk.userData.home = null;
    labels.push(mark("Undang-undang", () => pan.P(0.25, 1.06, 0.6)), mark("Anugerah", () => pan.P(0.75, 1.06, 0.6)), mark('woodblock', () => blk.position.clone().add(V(0, 0.5, 0)), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'cranach'), down = bump(0.1, 0.4, u, 0.12), shown = smooth(0.25, 0.3, u) * (1 - smooth(0.88, 0.98, u));
      blk.position.set(X - 0.04, 0.35 + 1.6 * (1 - down), 0.3 - 3.6 * (1 - down)); for (const m of [law, grace, ...text]) grow(m, shown); for (const m of bits) m.visible = shown > 0.5;
    });
  }

  // ---------- 3.1 Il Gesù: a Latin cross with one wide nave, chapels in place of aisles, a dome at the crossing ----------
  {
    SC = 'gesu';
    // Vignola's plan: a nave about 17.5 m wide and three chapels a side between buttressing walls, a transept that does
    // not project beyond the chapels, a dome on a drum at the crossing, an apse; della Porta's two-storey facade: paired
    // pilasters, a pedimented door, scrolls joining the narrower upper storey, a triangular pediment
    const X = ST.gesu, h = 2.2, nw = 3, nz0 = 4.2, nz1 = -0.5;
    ground(root, { at: [X, 0, 0], w: 12, d: 13, name: "Tanah" });
    const ng = A('nave', "Satu nave lebar", "tanpa lorong samping: setiap mata tertuju pada altar dan mimbar");
    slab(ng, [[-nw / 2, nz0], [nw / 2, nz0], [nw / 2, nz1], [-nw / 2, nz1]], { at: [X, 0.02, 0], h: 0.08, pal: 'red', name: "Lantai nave" });
    const wg = A('walls', "Salib Latin", `Denah Vignola, ${M.GESU.plan}: nave, transept, apsis`);
    walls(wg, [[-nw / 2 - 1, nz0], [-nw / 2 - 1, -3.5], [-1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "Dinding luar" });
    walls(wg, [[nw / 2 + 1, nz0], [nw / 2 + 1, -3.5], [1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "Dinding luar" });
    const ap = new THREE.CylinderGeometry(1.5, 1.5, h, 24, 1, true, Math.PI / 2, Math.PI); const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(wg, ap, { pal: 'paper', name: "Apsis (altar utama)", pos: [X, h / 2, -3.5], mat: am });
    for (const [x, z] of [[-1.5, -0.5], [1.5, -0.5], [-1.5, -3.5], [1.5, -3.5]]) part(wg, box(0.5, h, 0.5, 0.02), { pal: 'paper', name: "Pilar persilangan", pos: [X + x, h / 2, z] });
    const cg = A('chapels', "Kapel samping", `${M.GESU.chapels} di tiap sisi, di antara dinding-dinding penopang`);
    for (const sx of [-1, 1]) for (let i = 0; i <= M.GESU.chapels; i++) { const z = nz0 - i * (nz0 - nz1) / M.GESU.chapels; part(cg, box(1, h, 0.15, 0.01), { pal: 'blue', name: "Dinding di antara kapel", pos: [X + sx * (nw / 2 + 0.5), h / 2, z] }); }
    for (const sx of [-1, 1]) for (let i = 0; i < M.GESU.chapels; i++) part(cg, box(0.9, 0.06, (nz0 - nz1) / M.GESU.chapels - 0.2, 0.01), { pal: 'blue', tone: 'lo', name: "Kapel samping", pos: [X + sx * (nw / 2 + 0.5), 0.04, nz0 - (i + 0.5) * (nz0 - nz1) / M.GESU.chapels] });
    for (const sx of [-1, 1]) part(cg, box(0.9, 0.06, 2.4, 0.01), { pal: 'blue', tone: 'lo', name: "Kapel transept (Santo Ignatius di sebelah kiri)", pos: [X + sx * (nw / 2 + 0.5), 0.04, -2] });
    const dg = A('dome', "Kubah di atas persilangan", "cahaya jatuh pada altar");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dr = drum(dgrp, { at: [X, h, -2], r: 1.4, h: 0.8, name: "Tambur, dengan jendela" });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.3, 0.45, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Jendela drum", pos: [X + 1.42 * Math.sin(a), h + 0.4, -2 + 1.42 * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, h + 0.8, -2], r: 1.4, name: "Kubah" });
    part(dgrp, cyl(0.25, 0.5, 12), { pal: 'paper', name: "Lentera", pos: [X, h + 2.45, -2] });
    const fg = A('facade', "Fasad", "della Porta: dua tingkat yang dihubungkan oleh gulungan");
    const zf = nz0 + 0.15, fz = zf + 0.17;
    part(fg, box(nw + 2.2, 2.6, 0.3, 0.02), { pal: 'paper', name: "Tingkat bawah fasad", pos: [X, 1.3, zf] });
    part(fg, box(nw + 2.4, 0.18, 0.4, 0.01), { pal: 'paper', name: "Entablatur di antara kedua lantai", pos: [X, 2.65, zf] });
    part(fg, box(nw, 1.6, 0.3, 0.02), { pal: 'paper', name: "Tingkat atas fasad", pos: [X, 3.54, zf] });
    for (const x of [-2.4, -2.1, -1.0, -0.7, 0.7, 1.0, 2.1, 2.4]) part(fg, box(0.16, 2.5, 0.06, 0.01), { pal: 'base', name: "Pilaster berpasangan (Korintus)", pos: [X + x, 1.25, fz] });
    for (const x of [-1.35, -1.05, 1.05, 1.35]) part(fg, box(0.14, 1.5, 0.06, 0.01), { pal: 'base', name: "Pilaster lantai atas", pos: [X + x, 3.5, fz] });
    part(fg, box(0.75, 1.3, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Pintu utama", pos: [X, 0.65, fz] });
    gable(fg, { at: [X, 1.42, fz], w: 1.2, d: 0.12, h: 0.3, name: "Pedimen segitiga di atas pintu" });
    part(fg, new THREE.CylinderGeometry(0.62, 0.62, 0.1, 20, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), { pal: 'paper', name: "Pedimen segmental yang membingkainya", pos: [X, 1.9, fz + 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.4, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Relung", pos: [X + sx * 1.55, 1.3, fz] }); part(fg, box(0.4, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Pintu samping", pos: [X + sx * 1.55, 0.45, fz] }); }
    part(fg, box(0.6, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Jendela lantai atas", pos: [X, 3.4, fz] });
    for (const sx of [-1, 1]) part(fg, new THREE.CylinderGeometry(0.7, 0.7, 0.28, 20, 1, false, sx > 0 ? 0 : Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2), { pal: 'paper', name: "Gulungan (volut) yang menghubungkan kedua tingkat", pos: [X + sx * (nw / 2), 2.74, zf] });
    gable(fg, { at: [X, 4.34, zf], w: nw + 0.3, d: 0.3, h: 0.6, name: "Pedimen" });
    const gg = A('ceiling', "Langit-langit Gaulli", `${M.GESU.ceiling}: sosok-sosok meluap melewati bingkai`);
    outline(gg, { P: (u, v, l) => V(X - 1 + 2 * u, h + 1.6, 3 - 2.6 * v) }, [[0, 0], [1, 0], [1, 1], [0, 1]], { pal: 'ink', name: "Bingkai lukisan langit-langit", r: 0.03 });
    part(gg, new THREE.SphereGeometry(0.22, 16, 10), { pal: 'paper', tone: 'hi', name: "Nama Yesus (IHS) dalam pancaran cahaya", pos: [X, h + 1.6, 1.7] });
    const spill = Array.from({ length: 10 }, (_, i) => { const m = part(gg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'dark', tone: 'mid', name: "Sosok lukisan dan stuko, meluap melewati bingkai" }); m.userData.home = null; return { m, a: TAU * i / 10 }; });
    labels.push(mark('nave', () => V(X, 0.4, 2.2)), mark('chapels', () => V(X - 3.2, h + 0.3, 2.8), 'axis'), mark('dome', () => V(X, h + 3.3 + dgrp.position.y, -2), 'axis'), mark("bingkai langit-langit", () => V(X + 1.6, h + 1.8, 1.7), 'axis'), mark('facade', () => V(X + 2.6, 3.6, nz0 + 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'gesu'), k = sweep(u); dgrp.position.y = 2.2 * bump(0.55, 0.95, u, 0.12); for (const { m, a } of spill) m.position.set(X + (0.5 + 0.9 * k) * Math.cos(a), h + 1.65, 1.7 + (0.6 + 1 * k) * Math.sin(a)); });
  }

  // ---------- 3.1 Hunters in the Snow: the diagonal down into the valley, skaters on the ice ----------
  {
    SC = 'bruegel';
    // Vienna, about 117 × 162 cm: a snowy hilltop at the lower left with the inn and its fire, the hunters and dogs
    // walking away from us past a row of bare trees that steps down the slope, the valley with frozen ponds, a village
    // and a mill below, jagged mountains at the right, a grey-green sky, a magpie in flight
    const X = ST.bruegel, pan = easel(root, X, { w: 4.8, h: 3.5, name: "Panel (cat minyak di atas kayu)" });
    const pg = A('bruegel', W(83).title, `${W(83).artist} · ${W(83).date}`);
    sil(pg, pan, [[0.02, 0.02], [0.02, 0.58], [0.2, 0.55], [0.4, 0.45], [0.58, 0.32], [0.66, 0.24], [0.62, 0.02]], { pal: 'paper', tone: 'hi', name: "Puncak bukit bersalju", lift: 0.02, d: 0.02 });
    sil(pg, pan, [[0.5, 0.42], [0.62, 0.55], [0.68, 0.5], [0.74, 0.66], [0.8, 0.6], [0.86, 0.72], [0.92, 0.62], [0.98, 0.68], [0.98, 0.42]], { pal: 'dark', tone: 'mid', name: "Pegunungan bergerigi (rangkaian Alpen rekaan)", lift: 0.01, d: 0.01 });
    sil(pg, pan, [[0.03, 0.55], [0.17, 0.53], [0.17, 0.67], [0.1, 0.74], [0.03, 0.68]], { pal: 'dark', name: "Penginapan (papan namanya tergantung miring)", lift: 0.05 });
    sil(pg, pan, [[0.19, 0.53], [0.25, 0.53], [0.22, 0.6]], { pal: 'ink', name: "Api di depan penginapan, orang-orang mengelilinginya", lift: 0.05 });
    for (const [u, v, t] of [[0.13, 0.55, 0.98], [0.24, 0.5, 0.92], [0.34, 0.45, 0.85], [0.44, 0.38, 0.76], [0.53, 0.32, 0.66]]) { guide(pg, pan, [u, v], [u, t], { pal: 'ink', name: "Pohon gundul", r: 0.014, lift: 0.08 }); for (let k = 1; k < 4; k++) guide(pg, pan, [u, v + (t - v) * k / 4], [u + 0.03 * (k % 2 ? 1 : -1), v + (t - v) * k / 4 + 0.06], { pal: 'ink', name: "Pohon gundul", r: 0.006, lift: 0.08 }); }
    for (let i = 0; i < 6; i++) sil(pg, pan, [[0.6 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.34], [0.62 + 0.06 * i, 0.37], [0.6 + 0.06 * i, 0.34]], { pal: 'dark', name: "Rumah desa", lift: 0.03 });
    sil(pg, pan, [[0.9, 0.25], [0.96, 0.25], [0.96, 0.36], [0.93, 0.4], [0.9, 0.36]], { pal: 'dark', name: "Penggilingan, kincirnya membeku", lift: 0.03 });
    sil(pg, pan, [[0.6, 0.78], [0.64, 0.76], [0.68, 0.79], [0.64, 0.775]], { pal: 'ink', name: "Seekor burung magpie sedang terbang", lift: 0.04 });
    const hg = A('hunters', "Para pemburu", "lelah, membawa pulang seekor rubah");
    guide(hg, pan, [0.04, 0.5], [0.6, 0.3], { pal: 'red', name: "Diagonal yang diikuti mata menuruni lembah", lift: 0.14 });
    for (const [u, v] of [[0.2, 0.49], [0.27, 0.465], [0.33, 0.44]]) fig(hg, pan, [u, v], 0.13, { flip: true, w: 0.9, pal: 'red', name: "Pemburu, tombak di atas bahunya", lift: 0.06, extra: [[[-0.25, 0.6], [0.3, 1.1], [0.27, 1.12], [-0.27, 0.62]]] });
    for (let i = 0; i < 5; i++) sil(hg, pan, [[0.17 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.52 - 0.016 * i], [0.17 + 0.045 * i, 0.52 - 0.016 * i]], { pal: 'red', name: "Anjing pemburu, kepala menunduk", lift: 0.06 });
    const hun = [0, 1, 2].map(() => { const d = dot(hg, { r: 0.07, pal: 'red', name: "Mata, mengikuti para pemburu menuruni lereng" }); d.userData.home = null; return d; });
    const sg = A('skaters', "Para peluncur di kolam", "kehidupan desa di bawah");
    for (const [u, v] of [[0.66, 0.12], [0.84, 0.18]]) cell(sg, pan, [u - 0.13, v - 0.07, u + 0.13, v + 0.07], { pal: 'blue', tone: 'lo', name: "Kolam beku", d: 0.02, lift: 0.04 });
    const sk = [0, 1, 2, 3, 4, 5].map(() => { const d = dot(sg, { r: 0.045, pal: 'blue', name: "Pemain seluncur" }); d.userData.home = null; return d; });
    labels.push(mark('hunters', () => pan.P(0.2, 0.66, 0.3)), mark('skaters', () => pan.P(0.75, 0.04, 0.3), 'axis'), mark('mountains', () => pan.P(0.86, 0.78, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'bruegel'); hun.forEach((d, k) => { const f = M.frac(u + k / 3); d.position.copy(pan.P(0.04 + 0.56 * f, 0.5 - 0.2 * f, 0.2)); grow(d, Math.sin(Math.PI * f)); }); sk.forEach((d, k) => { const [cu, cv] = k < 3 ? [0.66, 0.12] : [0.84, 0.18], a = TAU * (u * (k % 2 ? 1 : 2)) + k; d.position.copy(pan.P(cu + 0.1 * Math.cos(a), cv + 0.045 * Math.sin(a), 0.12)); }); });
  }

  // ---------- 3.1 San Carlo alle Quattro Fontane: an oval built from two triangles, its coffered dome, the waving facade ----------
  {
    SC = 'sancarlo';
    // the church is tiny (about 16 × 11 m inside, the size of one of St Peter's piers); the facade (1665–1667) waves in
    // the lower storey (concave, convex, concave) and curves back in the upper, with four big columns a storey and an
    // oval medallion held by angels at the top
    const X = ST.sancarlo, a = 2.2, b = 1.6;
    ground(root, { at: [X + 2.5, 0, 0], w: 13, d: 8, name: "Tanah" });
    const pg = A('plan', "Rencana", "dua segitiga sama sisi yang berbagi alas, dengan oval digambar mengelilinginya");
    part(pg, cyl(1, 0.06, 48).scale(a, 1, b), { pal: 'base', tone: 'lo', name: "Lantai oval", pos: [X, 0.04, 0] });
    for (const [x, z, sc] of [[a, 0, 0.55], [-a, 0, 0.55], [0, b, 0.7], [0, -b, 0.7]]) part(pg, cyl(sc, 0.06, 24), { pal: 'base', tone: 'lo', name: x ? "Kapel samping" : "Bentang altar dan pintu masuk", pos: [X + x * 0.92, 0.035, z * 0.92] });
    const t = a * 0.95, hgt = t * Math.sqrt(3) / 2;
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, -hgt * 0.92]], { pal: 'red', name: "Segitiga sama sisi" });
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, hgt * 0.92]], { pal: 'red', name: "Segitiga sama sisi" });
    const dg = A('dome', "Kubah oval", "koffer berbentuk salib, segi delapan, dan segi enam, mengecil saat naik");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dm = shadeMat('paper', { opacity: 0.55 }).clone(); dm.side = THREE.DoubleSide;
    part(dgrp, new THREE.CylinderGeometry(1, 1, 2.2, 40, 1, true).scale(a, 1, b), { pal: 'paper', name: "Dinding (separuh terdekat dibuat transparan)", pos: [X, 1.1, 0], mat: dm });
    for (let i = 0; i < 16; i++) { const p = TAU * i / 16; part(dgrp, cyl(0.07, 2.0, 10), { pal: 'paper', name: "Kolom di sekeliling oval (enam belas)", pos: [X + 0.94 * a * Math.cos(p), 1.0, 0.94 * b * Math.sin(p)] }); }
    part(dgrp, new THREE.SphereGeometry(1, 36, 14, 0, TAU, 0, Math.PI / 2).scale(a, 1.1, b), { pal: 'paper', name: "Kubah oval", pos: [X, 2.2, 0], mat: dm });
    for (let r = 0; r < 4; r++) { const th = 0.25 + r * 0.3, n = 16 - 3 * r; for (let i = 0; i < n; i++) { const p = TAU * (i + 0.5 * (r % 2)) / n; part(dgrp, box(0.22 - 0.04 * r, 0.16 - 0.03 * r, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "Koffer (makin kecil ke atas, sehingga kubah tampak lebih tinggi)", pos: [X + 1.0 * a * Math.cos(th) * Math.cos(p), 2.2 + 1.1 * Math.sin(th), 1.0 * b * Math.cos(th) * Math.sin(p)], rot: [0, -p + Math.PI / 2, 0] }); } }
    part(dgrp, cyl(0.3, 0.4, 16), { pal: 'paper', name: "Lentera", pos: [X, 3.5, 0] });
    const fg = A('facade', "Fasad", "cekung, cembung, cekung: dinding itu sendiri bergerak");
    // the storeys as curves in plan: z(x) out toward the street; each a run of short wall segments, columns on the curve
    const n = 24, fw = 4.4, FX = X + 5, lo = x => 0.45 * Math.cos(TAU * x / fw), hi = x => Math.abs(x) < 0.45 ? 0.05 + 0.25 * Math.cos(Math.PI * x / 0.9) : -0.5 * (2 * Math.abs(x) / fw) ** 2 + 0.1;
    const storey = (z, y0, hh, nm) => { for (let i = 0; i < n; i++) { const x0 = -fw / 2 + fw * i / n, x1 = x0 + fw / n; part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, hh, 0.2, 0.01), { pal: 'blue', name: nm, pos: [FX + (x0 + x1) / 2, y0 + hh / 2, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, 0.18, 0.36, 0.01), { pal: 'paper', name: "Entablatur, mengikuti lengkungan", pos: [FX + (x0 + x1) / 2, y0 + hh + 0.09, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); } };
    storey(lo, 0, 2.0, "Lantai bawah: cekung, cembung, cekung"); storey(hi, 2.18, 1.6, "Lantai atas: melengkung ke belakang, kuil kecil cembung di tengah");
    for (const x of [-1.9, -0.75, 0.75, 1.9]) { column(fg, { at: [FX + x, 0, lo(x) + 0.2], h: 2.0, r: 0.1, order: 'corinthian', name: "Kolom raksasa (lantai bawah)" }); column(fg, { at: [FX + x, 2.18, hi(x) + 0.2], h: 1.6, r: 0.08, order: 'corinthian', name: "Kolom (lantai atas)" }); }
    part(fg, box(0.6, 1.1, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "Pintu", pos: [FX, 0.55, lo(0) + 0.12] });
    part(fg, new THREE.TorusGeometry(0.42, 0.07, 8, 24).scale(1, 1.3, 1), { pal: 'paper', name: "Medalion oval yang dipegang malaikat", pos: [FX, 4.25, 0.2] });
    labels.push(mark("dua segitiga", () => V(X, 0.4, -1.8)), mark("kubah oval", () => V(X + a + 0.4, 3.4 + dgrp.position.y, 0), 'axis'), mark("fasad (di samping denah)", () => V(FX, 5, 0.5), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'sancarlo'), 0.15); });
  }

  // ---------- 3.1 the Ecstasy of Saint Teresa: the saint and the angel lit from a hidden window; the Cornaro in their boxes ----------
  {
    SC = 'teresa';
    // Cornaro Chapel, Santa Maria della Vittoria: the group (about 3.5 m) in a shallow niche framed by paired columns of
    // coloured marble and a broken, outward-bowing pediment; Teresa swooning back on a cloud, one bare foot hanging, a
    // mass of rippling habit; the angel standing over her, smiling, an arrow in his raised right hand
    const X = ST.teresa;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "Lantai kapel" });
    part(root, box(4, 4.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Relung di atas altar", pos: [X, 2.3, -1.2] });
    part(root, box(2.6, 0.9, 0.9, 0.02), { pal: 'paper', name: "Altar", pos: [X, 0.45, -0.3] });
    for (const sx of [-1, 1]) for (const dz of [-0.7, -0.2]) column(root, { at: [X + sx * (dz < -0.5 ? 1.7 : 1.5), 0.9, dz], h: 3.2, r: 0.13, order: 'corinthian', name: "Tiang (marmer berwarna)" });
    part(root, box(4, 0.3, 1, 0.02), { pal: 'paper', name: "Entablatur", pos: [X, 4.25, -0.5] });
    for (const sx of [-1, 1]) beam(root, [X + sx * 2.0, 4.4], [X + sx * 0.8, 4.9], { z: -0.3, w: 0.9, h: 0.25, name: "Pedimen patah, melengkung keluar" });
    const tg = A('teresa', "Santa Teresa dan sang malaikat", "marmer, di atas awan");
    part(tg, new THREE.SphereGeometry(1, 20, 12).scale(1.2, 0.35, 0.6), { pal: 'paper', name: "Awan", pos: [X - 0.1, 1.45, -0.6] });
    // Teresa: the habit a heavy mass slumping back to the left, the head thrown back, a hand and a bare foot hanging
    part(tg, new THREE.SphereGeometry(1, 20, 14).scale(0.75, 0.45, 0.45).rotateZ(0.5), { pal: 'paper', name: "Jubah Santa Teresa, beriak", pos: [X - 0.45, 1.95, -0.55] });
    part(tg, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'paper', name: "Santa Teresa, kepala terlempar ke belakang, mata terpejam", pos: [X - 1.12, 2.3, -0.5] });
    part(tg, cyl(0.04, 0.5, 8), { pal: 'paper', name: "Tangan kirinya, terkulai lemas", pos: [X - 0.75, 1.75, -0.2], rot: [0, 0, 0.3] });
    part(tg, box(0.1, 0.35, 0.12, 0.03), { pal: 'paper', name: "Kakinya yang telanjang, menggantung di bawah awan", pos: [X + 0.2, 1.15, -0.2], rot: [0, 0, -0.3] });
    const ag = mannequin(tg, { at: [X + 0.6, 1.6, -0.5], s: 1.7, name: "Angel" }); pose(ag, { armR: 1.2, foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 });
    part(ag.pelvis, new THREE.ConeGeometry(0.28, 0.6, 16), { pal: 'paper', name: "Tunik malaikat, jatuh dalam lipatan-lipatan", pos: [0, -0.15, 0] }).userData.home = null;
    for (const sx of [-1, 1]) part(ag.chest, box(0.06, 0.7, 0.4, 0.03), { pal: 'paper', name: "Sayap", pos: [sx * 0.12, 0.35, -0.22], rot: [0.4, sx * 0.4, sx * 0.25] }).userData.home = null;
    const spear = part(ag.arms[1].el, cyl(0.02, 0.8, 8), { pal: 'dark', name: "Anak panah emas", pos: [0, -0.4 * ag.k, 0.15] }); spear.rotation.x = 1.2;
    const lg = A('light', "Jendela tersembunyi", "cahaya sungguhan dari atas jatuh pada kelompok itu, dan sinar perunggu berlapis emas menggemakannya");
    const beamR = rod(lg, { r: 0.09, pal: 'red', name: "Cahaya dari jendela tersembunyi" }); setRod(beamR, V(X, 5.4, -0.9), V(X - 0.3, 2.2, -0.6));
    part(lg, box(0.9, 0.12, 0.6, 0.02), { pal: 'red', name: "Jendela tersembunyi (kaca kuning) di belakang pedimen", pos: [X, 5.45, -0.9] });
    for (let i = 0; i < 9; i++) { const a = -0.6 + 1.2 * i / 8, r = rod(lg, { r: 0.015, pal: 'red', name: "Sinar perunggu berlapis emas" }); setRod(r, V(X, 4.1, -1.0), V(X + 2.2 * Math.sin(a), 4.1 - 2.2 * Math.cos(a), -1.0)); }
    const cg = A('cornaro', "Keluarga Cornaro", "di balkon pada dinding samping, seperti penonton teater");
    for (const sx of [-1, 1]) { part(cg, box(0.4, 1.2, 2, 0.02), { pal: 'blue', tone: 'mid', name: "Balkon teater", pos: [X + sx * 3.8, 2.6, 0.4] }); for (let k = 0; k < 4; k++) { part(cg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'blue', tone: 'mid', name: "Seorang kardinal dari keluarga Cornaro", pos: [X + sx * 3.55, 3.4, -0.3 + 0.45 * k] }); part(cg, box(0.25, 0.3, 0.3, 0.05), { pal: 'blue', tone: 'mid', name: "Seorang kardinal dari keluarga Cornaro", pos: [X + sx * 3.55, 3.12, -0.3 + 0.45 * k] }); } }
    labels.push(mark("jendela tersembunyi", () => V(X, 5.8, -0.9)), mark("Cornaro", () => V(X - 3.8, 3.9, 0.4), 'axis'), mark('angel', () => V(X + 0.9, 3.4, -0.4), 'axis'), mark("Teresa", () => V(X - 1.2, 2.9, -0.4), 'axis'));
    ups.push(s => { pose(ag, { armR: 1.0 + 0.5 * sweep(M.U(s, 'teresa')), foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 }); });
  }

  // ---------- 3.1 Las Meninas: the room's orthogonals to the doorway; the mirror shows who stands where we stand ----------
  {
    SC = 'meninas';
    // Prado, about 318 × 276 cm: the back of a huge canvas at the left, Velázquez beside it; the Infanta at the centre
    // between two maids, the dwarfs and the dog at the right; a nun and a guard in shadow behind; on the back wall dark
    // paintings, the mirror, and the lit doorway with José Nieto on the stairs; windows down the right wall
    const X = ST.meninas, pan = easel(root, X, { w: 3.6, h: 4.2, z: -1.5, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('meninas', W(91).title, `${W(91).artist} · ${W(91).date}`);
    sil(pg, pan, [[0.0, 0.62], [1, 0.62], [1, 1], [0, 1]], { pal: 'dark', tone: 'lo', name: "Bagian atas ruangan yang gelap", lift: 0.0, d: 0.01 });
    sil(pg, pan, [[0.75, 0.3], [1, 0.12], [1, 0.95], [0.75, 0.68]], { pal: 'base', tone: 'mid', name: "Dinding kanan, jendelanya menerangi ruangan", lift: 0.02, d: 0.01 });
    for (const [a, b] of [[0.82, 0.88], [0.92, 0.98]]) sil(pg, pan, [[a, 0.45 - (a - 0.75) * 0.7], [b, 0.45 - (b - 0.75) * 0.7], [b, 0.62 + (b - 0.75) * 0.6], [a, 0.62 + (a - 0.75) * 0.6]], { pal: 'paper', name: "Jendela", lift: 0.03, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.43], [0.47, 0.58]]) cell(pg, pan, [u0, 0.66, u1, 0.8], { pal: 'ink', name: "Lukisan pada dinding belakang (salinan dari Rubens)", lift: 0.04, d: 0.02 });
    cell(pg, pan, [0.02, 0.03, 0.27, 0.93], { pal: 'dark', name: "Bagian belakang kanvas raksasa yang sedang dilukis Velázquez", lift: 0.05 });
    fig(pg, pan, [0.32, 0.12], 0.52, { w: 0.8, pal: 'ink', name: "Velázquez, kuas dan palet di tangan, salib Santiago di dadanya", lift: 0.06 });
    fig(pg, pan, [0.5, 0.06], 0.36, { w: 1.6, pal: 'paper', name: "Infanta Margarita Teresa", lift: 0.08 });
    fig(pg, pan, [0.39, 0.06], 0.32, { pose: 'kneel', flip: true, w: 1.3, pal: 'base', name: "Seorang dayang kehormatan, berlutut menawarkan minuman", lift: 0.07 });
    fig(pg, pan, [0.62, 0.06], 0.38, { lean: -0.1, w: 1.5, pal: 'base', name: "Seorang dayang kehormatan, membungkuk memberi hormat", lift: 0.07 });
    fig(pg, pan, [0.75, 0.06], 0.29, { w: 1.5, pal: 'dark', name: "Maribárbola, seorang kerdil", lift: 0.07 });
    fig(pg, pan, [0.86, 0.06], 0.22, { lean: 0.15, pal: 'dark', name: "Nicolasito, seorang kerdil, kakinya di atas anjing", lift: 0.07 });
    sil(pg, pan, [[0.78, 0.02], [0.98, 0.02], [0.98, 0.09], [0.82, 0.1]], { pal: 'ink', name: "Seekor anjing mastiff, berbaring", lift: 0.09 });
    for (const u of [0.66, 0.72]) fig(pg, pan, [u, 0.22], 0.3, { pal: 'dark', tone: 'mid', name: u < 0.7 ? "Seorang biarawati (pendamping), dalam bayangan" : "Seorang pengawal, dalam bayangan", lift: 0.04 });
    cell(pg, pan, [0.56, 0.36, 0.64, 0.6], { pal: 'paper', name: "Pintu terbuka, cahaya di baliknya", lift: 0.04, d: 0.02 });
    fig(pg, pan, [0.6, 0.4], 0.16, { pal: 'ink', name: "José Nieto di tangga", lift: 0.07 });
    const vg = A('vp', "Perspektif", "garis-garis ruangan bertemu di pintu yang terbuka");
    for (const [a, b] of [[[1, 0.95], [0.6, 0.48]], [[1, 0.62], [0.6, 0.48]], [[1, 0.12], [0.6, 0.48]], [[0.3, 1], [0.6, 0.48]], [[0.75, 1], [0.6, 0.48]]]) guide(vg, pan, a, b, { pal: 'red', name: "Ortogonal", r: 0.018, lift: 0.14 });
    pt(vg, pan, [0.6, 0.48], { name: "Titik hilang, di ambang pintu", r: 0.07 });
    const mg = A('mirror', "Cermin", "Raja Philip IV dan Ratu Mariana, berdiri di tempat penonton berdiri");
    cell(mg, pan, [0.45, 0.45, 0.51, 0.56], { pal: 'blue', name: "Cermin yang memantulkan raja dan ratu", lift: 0.05 });
    const royals = [-0.35, 0.35].map(dx => { const m = part(mg, cyl(0.25, 1.6, 16, 0.18), { pal: 'blue', name: dx < 0 ? "Raja Philip IV (hanya terlihat di cermin)" : "Ratu Mariana (hanya terlihat di cermin)", pos: [X + dx, 1.1, 3.5] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.02, pal: 'blue', name: "Pemantulan" })), looks = [0, 1].map(() => rod(pg, { r: 0.015, pal: 'ink', name: "Tatapan ke arah raja dan ratu" }));
    labels.push(mark('mirror', () => pan.P(0.48, 0.62, 0.3)), mark("raja dan ratu?", () => V(X, 2.4, 3.5), 'axis'), mark("titik hilang", () => pan.P(0.75, 0.52, 0.3), 'axis'), mark("Infanta", () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => {
      const k = smooth(0.1, 0.4, M.U(s, 'meninas')) * (1 - smooth(0.88, 0.98, M.U(s, 'meninas')));
      royals.forEach((m, i) => { grow(m, k); setRod(rays[i], pan.P(0.48, 0.5, 0.12), m.position.clone().add(V(0, 0.7, 0))); rays[i].visible = k > 0.05; });
      setRod(looks[0], pan.P(0.32, 0.6, 0.14), V(X - 0.2, 1.8, 3.5)); setRod(looks[1], pan.P(0.5, 0.39, 0.14), V(X + 0.2, 1.8, 3.5)); looks.forEach(l => l.visible = k > 0.05);
    });
  }

  // ---------- 3.1 Woman Holding a Balance: an empty balance held level, under a Last Judgment ----------
  {
    SC = 'vermeer';
    // National Gallery of Art, about 39.7 × 35.5 cm: light from a curtained window at the upper left, a small mirror
    // beside it, a table at the left with a blue cloth, boxes, pearls and gold; the woman standing behind it in profile,
    // facing left, the balance in her right hand; a dark-framed Last Judgment filling the wall behind her
    const X = ST.vermeer, pan = easel(root, X, { w: 3, h: 3.4, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('vermeer', W(92).title, `${W(92).artist} · ${W(92).date}`);
    cell(pg, pan, [0.02, 0.58, 0.14, 0.97], { pal: 'paper', name: "Jendela, cahaya jatuh dari kiri", lift: 0.04 });
    sil(pg, pan, [[0.02, 0.97], [0.18, 0.97], [0.14, 0.6], [0.1, 0.55], [0.12, 0.8]], { pal: 'dark', name: "Tirai (oranye)", lift: 0.06 });
    cell(pg, pan, [0.2, 0.6, 0.32, 0.72], { pal: 'dark', name: "Cermin di dinding", lift: 0.04 });
    sil(pg, pan, [[0.0, 0.02], [0.48, 0.02], [0.52, 0.3], [0.44, 0.4], [0.0, 0.42]], { pal: 'base', tone: 'hi', name: "Meja: kain biru yang menumpuk, kotak-kotak, mutiara, dan emas", lift: 0.05 });
    for (const [u, v] of [[0.15, 0.42], [0.28, 0.43], [0.36, 0.41]]) disc(pg, pan, [u, v], 0.025, { pal: 'paper', name: "Mutiara dan koin emas di atas meja", lift: 0.09 });
    fig(pg, pan, [0.6, 0.02], 0.74, { flip: true, w: 0.95, pal: 'ink', name: "Sang perempuan, dalam jaket biru berhias bulu", lift: 0.07, extra: [[[-0.1, 0.62], [-0.22, 0.58], [-0.21, 0.55], [-0.08, 0.57]]] });
    sil(pg, pan, circ([0.6, 0.7], 0.055, 0.035, 12), { pal: 'paper', name: "Topi putih dan tudung", lift: 0.12 });
    const jg = A('judgment', "Sebuah Penghakiman Terakhir", "lukisan di dinding di belakangnya: Kristus menghakimi jiwa-jiwa");
    cell(jg, pan, [0.42, 0.55, 0.98, 0.97], { pal: 'blue', name: "Lukisan Penghakiman Terakhir", lift: 0.04 });
    outline(jg, pan, [[0.42, 0.55], [0.98, 0.55], [0.98, 0.97], [0.42, 0.97]], { pal: 'ink', name: "Bingkai hitamnya", r: 0.02 });
    fig(jg, pan, [0.71, 0.82], 0.11, { pose: 'sit', pal: 'blue', tone: 'hi', name: "Kristus dalam penghakiman, lengan terangkat", lift: 0.06 });
    for (let i = 0; i < 5; i++) disc(jg, pan, [0.5 + 0.11 * i, 0.62 + 0.03 * (i % 2)], 0.02, { pal: 'blue', tone: 'hi', name: "Jiwa-jiwa naik dan turun", lift: 0.06 });
    const bg = A('balance', "Timbangan", "kosong, dipegang datar, di pusat lukisan");
    guide(bg, pan, [0.55, 0.05], [0.55, 0.97], { pal: 'red', name: "Garis vertikal melalui neraca dan Kristus sang Hakim", r: 0.015, lift: 0.16 });
    const piv = new THREE.Group(); piv.position.copy(pan.P(0.47, 0.56, 0.3)); bg.add(piv);
    const bm = part(piv, box(0.6, 0.03, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "Lengan neraca" }); bm.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(bg, cyl(0.1, 0.03, 16), { pal: 'red', tone: 'hi', name: "Piringan (kosong)" }); p.userData.home = null; return { p, sx }; });
    labels.push(mark('balance', () => pan.P(0.3, 0.5, 0.4)), mark("Penghakiman Terakhir", () => pan.P(0.7, 1.02, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'vermeer'), a = 0.25 * Math.sin(TAU * 3 * u) * (1 - smooth(0, 0.6, u)); piv.rotation.z = a; for (const { p, sx } of pans) { p.position.copy(piv.position).add(V(sx * 0.3 * Math.cos(a), sx * 0.3 * Math.sin(a) - 0.25, 0)); } });
  }

  // ---------- 3.1 Ruysch: fruit on a forest floor, insects crawling over it ----------
  {
    SC = 'ruysch';
    // Uffizi, about 89 × 79 cm: against a dark wood, a mossy bank piled with a split pomegranate, peaches, plums, bunches
    // of white and purple grapes, a cob of maize and ears of wheat rising at the left; butterflies, ants, a beetle
    const X = ST.ruysch;
    part(root, box(5, 3.6, 0.2, 0.02), { pal: 'dark', tone: 'lo', name: "Latar gelap lukisan", pos: [X, 2.1, -1.2] });
    part(root, box(5, 0.5, 2.2, 0.05), { pal: 'base', tone: 'mid', name: "Lantai hutan (tepian berlumut)", pos: [X, 0.25, 0] });
    const fg = A('fruit', "Buah dan biji-bijian", "anggur, persik, delima yang terbelah, gandum: ranum, hampir membusuk");
    const fr = [[-1.5, 0.45, 0.3, "Sebuah persik"], [-0.6, 0.38, 0.5, "Sebuah persik"], [0.4, 0.5, 0.2, "Sebuah delima, terbelah"], [1.3, 0.35, 0.4, "Sebuah plum"], [0.0, 0.28, 0.85, "Sebuah plum"], [-1.0, 0.25, 0.9, "Sebuah ara"]];
    for (const [x, r, z, nm] of fr) part(fg, new THREE.SphereGeometry(r, 20, 14), { pal: nm.startsWith('A pomegranate') ? 'dark' : 'paper', name: nm, pos: [X + x, 0.5 + r, z - 0.3] });
    part(fg, new THREE.SphereGeometry(0.42, 16, 10, 0, 1.2), { pal: 'ink', name: "Biji-biji di dalam delima", pos: [X + 0.4, 1.0, -0.06], rot: [0, 0.2, 0] });
    // two bunches of grapes, hanging over the front of the bank: berries packed into a cone
    for (const [cx, pal, nm] of [[-0.2, 'ink', "Anggur ungu"], [0.95, 'paper', "Anggur putih"]]) {
      const gs = []; for (let i = 0; i < 26; i++) { const t = i / 26, a = i * 2.4, rr = 0.32 * (1 - t); gs.push(new THREE.SphereGeometry(0.09, 10, 8).translate(X + cx + rr * Math.cos(a), 1.0 - 0.8 * t, 0.7 + rr * Math.sin(a))); }
      part(fg, merge(gs), { pal, name: nm });
    }
    part(fg, cyl(0.12, 1.2, 12, 0.09), { pal: 'base', name: "Sebuah tongkol jagung", pos: [X - 1.9, 1.0, 0.2], rot: [0, 0, -0.5] });
    for (let i = 0; i < 6; i++) { const m = rod(fg, { r: 0.02, pal: 'dark', name: "Bulir gandum" }); setRod(m, V(X - 1.7, 0.5, -0.4), V(X - 2.1 + 0.25 * i, 2.8 + 0.2 * Math.sin(i), -0.5)); part(fg, cyl(0.05, 0.3, 8), { pal: 'dark', name: "Bulir gandum", pos: [X - 2.1 + 0.25 * i, 2.95 + 0.2 * Math.sin(i), -0.5], rot: [0, 0, 0.1 * (i - 2.5)] }); }
    for (let i = 0; i < 4; i++) part(fg, box(0.5, 0.02, 0.25, 0.01), { pal: 'base', name: "Daun", pos: [X - 1.2 + 0.8 * i, 0.55, 0.85], rot: [0.3, i, 0] });
    const ig = A('insects', "Serangga", "kupu-kupu, semut, kumbang: pengamatan cermat terhadap alam, dan waktu yang berlalu");
    const bugs = fr.slice(0, 4).map(([x, r, z], i) => { const d = dot(ig, { r: 0.06, pal: 'red', name: "Serangga" }); d.userData.home = null; return { d, c: V(X + x, 0.5 + r, z - 0.3), r: r + 0.04, i }; });
    const fly = new THREE.Group(); ig.add(fly);
    for (const sx of [-1, 1]) part(fly, new THREE.CircleGeometry(0.18, 12).rotateX(-Math.PI / 2).scale(1, 1, 0.8), { pal: 'red', tone: 'hi', name: "Kupu-kupu", pos: [sx * 0.15, 0, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
    const wings = fly.children.slice(-2); wings.forEach(w => w.userData.home = null); fly.userData.home = null;
    labels.push(mark('insects', () => V(X - 0.6, 1.8, 0.2)), mark('butterfly', () => fly.position.clone().add(V(0, 0.35, 0)), 'axis'), mark('grapes', () => V(X + 0.95, 1.3, 0.7), 'axis'));
    ups.push(s => { const u = M.U(s, 'ruysch'); for (const b of bugs) { const a = TAU * (u * (b.i % 2 ? 1 : -1) + b.i / 4); b.d.position.copy(b.c).add(V(b.r * Math.cos(a) * 0.8, b.r * 0.6, b.r * Math.sin(a) * 0.8)); } fly.position.set(X + 1.2 * Math.cos(TAU * u), 2.2 + 0.3 * Math.sin(TAU * 2 * u), 0.5 + 0.6 * Math.sin(TAU * u)); const f = 0.6 * Math.sin(TAU * 16 * u); wings[0].rotation.z = f; wings[1].rotation.z = -f; });
  }

  // ---------- 3.2 Santa Sabina: a basilica, its nave lit by clerestory windows over colonnades of reused columns ----------
  {
    SC = 'sabina';
    // about 60 m long with a nave about 13.5 m wide: twelve columns a side carry an arcade of round arches; above them a
    // plain wall and a row of big round-headed clerestory windows; a semicircular apse with windows; a timber roof
    const X = ST.sabina, L = 10, nw = 3, aw = 1.5, H = 4.6, cH = 2.0, nc = M.SABINA.columns / 2;
    ground(root, { at: [X, 0, 0], w: 10, d: L + 3, name: "Tanah" });
    const cg = A('colonnade', "Dua barisan kolom", `${M.SABINA.columns} kolom Korintus beralur, dipakai ulang dari bangunan yang lebih tua (spolia)`);
    const zs = Array.from({ length: nc }, (_, i) => -L / 2 + 0.9 + i * (L - 1.5) / (nc - 1));
    for (const sx of [-1, 1]) for (const z of zs) column(cg, { at: [X + sx * nw / 2, 0, z], h: cH, r: 0.11, order: 'corinthian', name: "Kolom Korintus (spolia)" });
    const ng = A('nave', "Nave dan clerestory", "dinding tinggi yang dilubangi jendela, menerangi nave dari atas");
    // the nave wall: its underside a run of round arches springing from the column tops, the clerestory windows above
    const wall = () => { const s = new THREE.Shape(), a = -L / 2 + 0.3, b = L / 2; s.moveTo(a, H); s.lineTo(b, H); s.lineTo(b, cH);
      for (let i = nc - 1; i > 0; i--) { const z1 = zs[i], z0 = zs[i - 1], r = (z1 - z0) / 2 - 0.1; s.lineTo(z1 - 0.1, cH); for (let k = 0; k <= 8; k++) s.lineTo(z0 + 0.1 + r + r * Math.cos(Math.PI * k / 8), cH + r * Math.sin(Math.PI * k / 8)); }
      s.lineTo(a, cH); s.lineTo(a, H);
      for (let i = 0; i < 11; i++) s.holes.push(new THREE.Path(roundHead(-L / 2 + 1 + i * (L - 1.6) / 10, cH + 0.9, 0.4, H - 0.25).map(([x, y]) => new THREE.Vector2(x, y))));
      return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.1).rotateY(-Math.PI / 2); };
    for (const sx of [-1, 1]) part(ng, wall(), { pal: 'red', tone: 'mid', name: "Dinding nave: arkade di bawah, jendela clerestory di atas", pos: [X + sx * nw / 2, 0, 0] });
    const ag = A('aisles', "Lorong samping", "lebih rendah, beratap miring sebelah");
    for (const sx of [-1, 1]) { part(ag, box(0.2, cH + 0.6, L - 0.6, 0.01), { pal: 'paper', tone: 'mid', name: "Dinding luar lorong samping (bata polos)", pos: [X + sx * (nw / 2 + aw), (cH + 0.6) / 2, 0.3], mat: sx > 0 ? shadeMat('paper', { opacity: 0.2 }) : undefined }); if (sx < 0) beam(ag, [X - nw / 2 - aw - 0.15, cH + 0.6], [X - nw / 2 - 0.1, cH + 1.3], { z: 0.3, w: L - 0.6, h: 0.08, pal: 'base', name: "Atap lorong samping miring sebelah" }); }
    const apg = A('apse', "Apsis", "di ujung jauh, tempat altar berdiri");
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(apg, new THREE.CylinderGeometry(nw / 2, nw / 2, H - 0.6, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "Apsis", pos: [X, (H - 0.6) / 2, -L / 2 + 0.3], mat: apm });
    part(apg, new THREE.SphereGeometry(nw / 2, 24, 10, Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "Setengah kubah di atas apsis", pos: [X, H - 0.6, -L / 2 + 0.3], mat: apm });
    for (let i = 0; i < 3; i++) { const a = Math.PI * (i + 1) / 4; part(apg, box(0.3, 0.8, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "Jendela apsis", pos: [X - (nw / 2 - 0.02) * Math.cos(a), 2.4, -L / 2 + 0.3 - (nw / 2 - 0.02) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    part(apg, box(nw + 2 * aw + 0.2, cH + 0.4, 1.2, 0.02), { pal: 'paper', name: "Narteks (serambi masuk; pintu-pintu kayu berukir)", pos: [X, (cH + 0.4) / 2, L / 2 + 0.9], mat: shadeMat('paper', { opacity: 0.35 }) });
    const rg = A('roof', "Atap kayu", "atap rangka kayu di atas nave");
    const roof = gable(rg, { at: [X, H, 0.3], w: nw + 0.6, d: L - 0.6, h: 1, name: "Atap kayu", ex: [0, 0, 0] }); roof.userData.home = null;
    const light = Array.from({ length: 4 }, (_, i) => { const r = rod(ng, { r: 0.04, pal: 'red', name: "Cahaya dari clerestory" }); setRod(r, V(X - nw / 2, H - 0.8, -L / 2 + 1.4 + i * 2.4), V(X + 0.4, 0.05, -L / 2 + 1.4 + i * 2.4)); return r; });
    labels.push(mark('clerestory', () => V(X - nw / 2 - 0.4, H + 0.3, L / 2 - 1)), mark('colonnade', () => V(X + nw / 2, cH + 0.2, L / 2 + 0.2), 'axis'), mark('apse', () => V(X, H, -L / 2), 'axis'));
    ups.push(s => { roof.position.y = H + 2.5 * bump(0.15, 0.85, M.U(s, 'sabina'), 0.15); });
  }

  // ---------- 3.2 the Vienna Genesis: text above, picture below, Rebecca shown again and again along one path ----------
  {
    SC = 'genesis';
    // folio 7r, Rebecca and Eliezer at the Well: purple vellum, Greek uncials in silver across the top; below, on the
    // purple, the walled city of Nahor at the left, Rebecca walking down a colonnaded road with a jar on her shoulder,
    // the nymph of the spring lying by the water, Rebecca again giving Eliezer a drink, his ten camels at the right
    const X = ST.genesis, pan = easel(root, X, { w: 4, h: 3.6, name: "Halaman perkamen berwarna ungu", pal: 'dark' });
    const pg = A('page', "Sebuah halaman Kejadian Wina", "Teks Yunani dengan perak di atas, gambar di bawah");
    for (let i = 0; i < 5; i++) cell(pg, pan, [0.06, 0.66 + i * 0.06, 0.94, 0.685 + i * 0.06], { pal: 'paper', tone: 'mid', name: "Teks dengan tinta perak (Kejadian 24)", d: 0.01, lift: 0.04 });
    sil(pg, pan, [[0.03, 0.12], [0.2, 0.12], [0.2, 0.42], [0.17, 0.42], [0.17, 0.48], [0.13, 0.48], [0.13, 0.42], [0.1, 0.42], [0.1, 0.48], [0.06, 0.48], [0.06, 0.42], [0.03, 0.42]], { pal: 'paper', name: "Kota berbenteng Nahor, gerbangnya terbuka", lift: 0.04 });
    cell(pg, pan, [0.09, 0.12, 0.14, 0.26], { pal: 'ink', name: "Gerbang kota", lift: 0.09, d: 0.01 });
    const path = [[0.15, 0.4], [0.3, 0.3], [0.45, 0.22], [0.65, 0.18]];
    for (let i = 0; i < 6; i++) { const u = 0.2 + 0.045 * i, v = 0.37 - 0.03 * i; sil(pg, pan, [[u, v], [u + 0.008, v], [u + 0.008, v + 0.09], [u, v + 0.09]], { pal: 'paper', name: "Jalan berkolom", lift: 0.04 }); }
    for (let i = 0; i < 3; i++) guide(pg, pan, path[i], path[i + 1], { pal: 'paper', name: "Jalan Ribka, jalan berkolom", r: 0.012, lift: 0.04 });
    fig(pg, pan, [0.33, 0.28], 0.18, { pal: 'paper', name: "Ribka, dengan buyung di bahunya (ditampilkan lagi)", lift: 0.06 });
    fig(pg, pan, [0.63, 0.16], 0.2, { pal: 'paper', name: "Ribka, memberi Eliezer minum dari buyungnya", lift: 0.06 });
    fig(pg, pan, [0.7, 0.16], 0.21, { lean: -0.2, pal: 'base', name: "Eliezer, hamba Abraham, sedang minum", lift: 0.06 });
    for (let i = 0; i < 5; i++) { const u = 0.76 + 0.045 * i, v = 0.14 + 0.05 * (i % 2); sil(pg, pan, [[u, v], [u + 0.005, v], [u + 0.008, v + 0.05], [u + 0.04, v + 0.05], [u + 0.045, v], [u + 0.05, v], [u + 0.05, v + 0.09], [u + 0.065, v + 0.12], [u + 0.07, v + 0.11], [u + 0.045, v + 0.08], [u + 0.035, v + 0.1], [u + 0.015, v + 0.1], [u, v + 0.07]], { pal: 'base', name: "Salah satu dari sepuluh unta Eliezer", lift: 0.05 }); }
    const ng = A('nymph', "Mata air", "seorang nimfa yang berbaring, personifikasi klasik dari air");
    fig(ng, pan, [0.56, 0.08], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.15, pal: 'blue', name: "Nimfa mata air, berbaring di dekat buyungnya", lift: 0.06 });
    sil(ng, pan, [[0.38, 0.05], [0.6, 0.05], [0.58, 0.08], [0.4, 0.08]], { pal: 'blue', tone: 'mid', name: "Air mata air", lift: 0.04 });
    const rg = A('rebecca', "Narasi berkelanjutan", "satu figur, beberapa saat, dalam satu gambar");
    const reb = dot(rg, { r: 0.1, pal: 'red', name: "Ribka, berjalan dari kota ke sumur" }); reb.userData.home = null;
    labels.push(mark("Ribka", () => reb.position.clone().add(V(0, 0.35, 0))), mark('nymph', () => pan.P(0.47, 0.0, 0.3), 'axis'), mark('text', () => pan.P(1.03, 0.82, 0.2), 'axis'), mark('camels', () => pan.P(0.86, 0.32, 0.3), 'axis'));
    ups.push(s => { const f = 3 * smooth(0.05, 0.9, M.U(s, 'genesis')), i = Math.min(2, Math.floor(f)), t = f - i; reb.position.copy(pan.P(path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t + 0.08, 0.2)); grow(reb, ends(M.U(s, 'genesis'), 0.04)); });
  }

  // ---------- 3.2 Hagia Sophia: piers and arches, the pendentives that make a circle of a square, the dome on its windows ----------
  {
    SC = 'hagia';
    // the plan is about 71 × 77 m; the central square about 31 m a side under the dome. East and west, half-domes as wide
    // as the square, each opening into smaller exedrae; north and south, the great arches filled by tympanum walls with
    // rows of windows over the gallery and aisle arcades, propped by four huge buttress piers outside
    const X = ST.hagia, s = 2.6, y0 = 3.2;
    ground(root, { at: [X, 0, 0], w: 18, d: 12, name: "Tanah" });
    const ag = A('arches', "Empat pilar dan empat lengkung besar", "persegi yang harus ditutupi kubah");
    for (let q = 0; q < 4; q++) { const a = arch(ag, { at: [0, 0, 0], w: 2 * s, h: y0 + s, t: 0.5, d: 0.6, name: "Lengkung besar di atas pilar-pilarnya" }); const ang = q * Math.PI / 2; a.position.set(X + s * Math.sin(ang), 0, s * Math.cos(ang)); a.rotation.y = ang; }
    // north and south: the tympanum walls, windows in the lunette over the gallery and aisle arcades
    const tymp = [...Array.from({ length: 5 }, (_, i) => roundHead(-1.6 + 0.8 * i, 0.15, 0.45, 1.5)), ...Array.from({ length: 7 }, (_, i) => roundHead(-1.8 + 0.6 * i, 1.9, 0.35, 2.9)),
      ...Array.from({ length: 7 }, (_, i) => roundHead(-1.5 + 0.5 * i, 3.4, 0.3, 4.2)), ...Array.from({ length: 5 }, (_, i) => roundHead(-0.9 + 0.45 * i, 4.5, 0.3, 5.2))];
    for (const sz of [-1, 1]) {
      pierced(ag, { at: [X, 0, sz * s], len: 2 * s - 0.02, h: y0 + s - 0.1, t: 0.2, along: 'x', holes: tymp, pal: 'base', name: "Dinding timpanon: jendela di atas galeri dan arkade lorong samping" });
      for (const sx of [-1, 1]) part(ag, box(1.0, y0 + 0.6, 2.4, 0.03), { pal: 'paper', name: "Pilar penopang (satu dari empat, di luar)", pos: [X + sx * s, (y0 + 0.6) / 2, sz * (s + 1.6)] });
      part(ag, box(4 * s, y0 - 0.6, 2.2, 0.02), { pal: 'paper', name: "Lorong samping dan galeri (utara dan selatan)", pos: [X, (y0 - 0.6) / 2, sz * (s + 1.6)], mat: shadeMat('paper', { opacity: 0.25 }) });
    }
    const pg = A('pendentives', "Pendentif", "empat segitiga melengkung: persegi di bawah, lingkaran di atas");
    const pend = pendentives(pg, { at: [X, y0, 0], s, pal: 'red', name: "Pendentif" });
    const dg = A('dome', "Kubah", `selebar sekitar ${M.HAGIA.d} m, ${M.HAGIA.windows} jendela mengelilingi dasarnya`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * i / M.HAGIA.windows; part(dgrp, box(0.12, 0.45, 0.2, 0.01), { pal: 'paper', name: "Pilar di antara jendela", pos: [X + s * Math.sin(a), y0 + s + 0.22, s * Math.cos(a)], rot: [0, a, 0] }); }
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * (i + 0.5) / M.HAGIA.windows; part(dgrp, box(0.1, 0.35, 0.16, 0.01), { pal: 'paper', name: "Penopang di kaki kubah", pos: [X + (s + 0.12) * Math.sin(a), y0 + s + 0.17, (s + 0.12) * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, y0 + s + 0.45, 0], r: s + 0.08, k: 0.8, name: "Kubah", open: true });
    const hg = A('halfdomes', 'Half-domes', "timur dan barat, merentangkan ruang menjadi nave yang panjang");
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (const sx of [-1, 1]) {
      part(hg, new THREE.SphereGeometry(s, 28, 12, sx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "Setengah kubah", pos: [X + sx * s, y0, 0], mat: hm });
      // the exedrae: smaller half-domes on columns, opening off each half-dome on the diagonals (and the apse, east)
      for (const a of sx > 0 ? [-Math.PI / 4, 0, Math.PI / 4] : [-Math.PI / 4, Math.PI / 4]) {
        const cx = X + sx * (s + 0.82 * s * Math.cos(a)), cz = 0.82 * s * Math.sin(a), r = 0.42 * s, face = Math.atan2(sx * Math.cos(a), Math.sin(a));
        part(hg, new THREE.SphereGeometry(r, 18, 8, face - Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: a === 0 ? "Apsis (timur)" : "Eksedra", pos: [cx, y0 - 0.6, cz], mat: hm });
        part(hg, new THREE.CylinderGeometry(r, r, y0 - 0.6, 18, 1, true, face - Math.PI / 2, Math.PI), { pal: 'paper', name: a === 0 ? "Apsis (timur)" : "Dinding eksedra, di atas kolom", pos: [cx, (y0 - 0.6) / 2, cz], mat: hm });
      }
    }
    part(hg, box(1.6, y0 - 0.4, 4 * s + 0.6, 0.02), { pal: 'paper', name: "Narteks (aula masuk, barat)", pos: [X - 2 * s - 1.4, (y0 - 0.4) / 2, 0], mat: shadeMat('paper', { opacity: 0.35 }) });
    const mg = A('minarets', "Menara", `ditambahkan setelah penaklukan Utsmaniyah pada ${M.HAGIA.mosque}`);
    const mins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const g = new THREE.Group(); g.position.set(X + a * (2 * s + 1.4), 0, b * (s + 2.9)); mg.add(g); part(g, cyl(0.2, 7, 16), { pal: 'blue', name: "Menara masjid", pos: [0, 3.5, 0] }); part(g, cyl(0.3, 0.1, 16), { pal: 'blue', name: "Balkon menara", pos: [0, 5.6, 0] }); part(g, new THREE.ConeGeometry(0.24, 0.9, 16), { pal: 'blue', name: "Penutup menara", pos: [0, 7.45, 0] }); return g; });
    labels.push(mark('pendentive', () => V(X + s * 0.8, y0 + s * 0.55, s * 0.8)), mark('dome', () => V(X, y0 + 2 * s + 1.2, 0), 'axis'), mark('half-dome', () => V(X + 2 * s, y0 + 1.6, 0), 'axis'), mark('minaret', () => V(X + 2 * s + 1.4, 8.3, s + 2.9), 'axis'), mark('buttress', () => V(X - s, y0 + 1.1, s + 2.4), 'axis'));
    ups.push(s0 => {
      const u = M.U(s0, 'hagia'), out = 1 - smooth(0.88, 0.97, u);
      pend.scale.y = Math.max(smooth(0.08, 0.28, u) * out, 1e-3); pend.visible = pend.scale.y > 0.01;
      dgrp.position.y = 5 * (1 - smooth(0.3, 0.5, u) * out); grow(dgrp, smooth(0.28, 0.32, u) * (1 - smooth(0.95, 0.99, u)));
      for (const g of mins) grow(g, smooth(0.6, 0.75, u) * (1 - smooth(0.84, 0.9, u)));
    });
  }

  // ---------- 3.2 the Great Mosque of Córdoba: a forest of columns under double arches, enlarged in stages ----------
  {
    SC = 'cordoba';
    const X = ST.cordoba, nx = 7, sp = 1.15, nz = [5, 7, 9, 11], d = 0.22;
    ground(root, { at: [X, 0, -2.3], w: 11, d: 16.4, name: "Lantai ruang salat" });
    const ag = A('arches', "Lengkung ganda", "lengkung tapal kuda di bawah, lengkung bundar di atas, bata merah dan batu putih");
    const cgp = A('columns', "Pilar", `batang-batang Romawi dan Visigoth yang dipakai ulang; ${M.CORDOBA.columns} masih berdiri hari ini`);
    const stages = nz.map((n, k) => {
      const z0 = k ? -(nz[k - 1] - 1) * sp : sp, z1 = -(n - 1) * sp, red = [], white = [], cols = [];
      for (let i = 0; i < nx; i++) {
        const x = X + (i - (nx - 1) / 2) * sp;
        for (let j = k ? nz[k - 1] : 0; j < n; j++) { const z = -j * sp + sp; cols.push(cyl(0.09, 1.3, 10).translate(x, 0.65, z), box(0.24, 0.8, 0.24, 0.01).translate(x, 1.7, z)); }
        for (let j = k ? nz[k - 1] - 1 : 0; j < n - 1; j++) {
          const zc = -j * sp + sp - sp / 2;
          voussoirs(sp / 2 - 0.12, sp / 2 + 0.06, 0.4, 9, d).forEach((g, v) => (v % 2 ? white : red).push(g.translate(x, 1.42, zc)));
          voussoirs(sp / 2 - 0.12, sp / 2 + 0.06, 0, 7, d).forEach((g, v) => (v % 2 ? white : red).push(g.translate(x, 2.1, zc)));
        }
      }
      const g = new THREE.Group(); root.add(g);
      const parts = [part(ag, merge(red), { pal: 'red', tone: 'mid', name: "Voussoir bata merah" }), part(ag, merge(white), { pal: 'paper', tone: 'mid', name: "Voussoir batu putih" }), part(cgp, merge(cols), { pal: 'paper', tone: 'mid', name: "Kolom, dan pilar di atasnya yang menopang lengkung atas" })];
      for (const p of parts) p.userData.home = null;
      return { parts, z0, z1 };
    });
    // the Court of the Oranges in front (north): walled, planted in rows of orange trees, the hall open to it
    const crt = A('court', "Halaman Jeruk", "halaman untuk bersuci; arkade aula dahulu terbuka ke arahnya");
    walls(crt, [[-nx * sp / 2, 1.7], [-nx * sp / 2, 5.2], [nx * sp / 2, 5.2], [nx * sp / 2, 1.7]], { at: [X, 0, 0], h: 0.9, t: 0.2, pal: 'paper', name: "Dinding halaman" });
    const trees = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = X - 2.9 + 1.16 * i, z = 2.4 + 1.1 * j; trees.push(cyl(0.04, 0.4, 6).translate(x, 0.2, z), new THREE.SphereGeometry(0.26, 10, 8).translate(x, 0.6, z)); }
    part(crt, merge(trees), { pal: 'base', name: "Pohon jeruk, berderet-deret" });
    part(crt, box(0.9, 0.06, 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "Air mancur untuk bersuci", pos: [X, 0.05, 3.5] });
    const mgp = A('mihrab', "Mihrab", "relung pada dinding kiblat, ditambahkan pada masa al-Hakam II, dengan mosaik Bizantium");
    const zq = -(nz[3] - 1) * sp - 0.6;
    part(mgp, box(nx * sp, 2.7, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "Dinding kiblat", pos: [X, 1.35, zq] });
    arch(mgp, { at: [X, 0, zq + 0.2], w: 0.8, h: 1.5, t: 0.2, d: 0.2, pal: 'blue', name: "Mihrab" });
    labels.push(mark("lengkung ganda", () => V(X - 2.5, 3.3, 1.2)), mark('mihrab', () => V(X, 2.2, zq + 0.3), 'axis'), mark("dinding kiblat", () => V(X + 3.8, 3, zq), 'axis'));
    ups.push(s => { const u = M.U(s, 'cordoba'); stages.forEach((st, k) => { const v = k ? smooth(0.1 + 0.18 * k, 0.2 + 0.18 * k, u) * (1 - smooth(0.92, 0.98, u)) : 1; for (const p of st.parts) { p.visible = v > 0.01; p.scale.y = Math.max(v, 1e-3); } }); });
  }

  // ---------- 3.2 Donatello's David: contrapposto, hips and shoulders tilted against each other ----------
  {
    SC = 'david';
    // Bargello, 158 cm: a slender nude boy in a wide-brimmed shepherd's hat wreathed with laurel, long hair; weight on
    // the right leg, the left foot up on Goliath's severed head; left hand on the hip, a stone in it; the right hand
    // holding Goliath's huge sword, its tip on the ground; on a laurel-wreath base
    const g0 = turntable(root, ST.david), dg = A('david', W(69).title, `${W(69).artist} · perunggu, ${M.DAVID.cm} cm`);
    g0.add(dg);
    part(dg, new THREE.TorusGeometry(0.62, 0.1, 8, 28).rotateX(Math.PI / 2), { pal: 'base', name: "Alas, karangan daun salam", pos: [0, 0.1, 0] });
    const m = mannequin(dg, { at: [0, 0.1, 0], s: 2.3, name: "David" });
    pose(m, { hip: 0.14, shoulder: -0.1, armR: 0.15, foreR: 0.25, head: -0.4, lean: 0.03 });
    // the free (left) leg lifted onto the head; the left arm bent, hand on the hip
    m.legs[1].hip.rotation.x = -0.45; m.legs[1].knee.rotation.x = 0.75; m.legs[1].hip.rotation.z = 0.12;
    m.arms[1].sh.rotation.set(0.15, 0, 0.75); m.arms[1].el.rotation.set(0, 0, -2.1);
    m.neck.rotation.x = 0.35;
    part(m.pelvis, box(0.75, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Garis pinggul" }).userData.home = null;
    part(m.chest, box(0.85, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Garis bahu", pos: [0, 0.48 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.SphereGeometry(0.115 * m.k, 16, 10).scale(1, 0.9, 1), { pal: 'paper', name: "Rambut panjang, jatuh sampai bahu", pos: [0, 0.12 * m.k, -0.02] }).userData.home = null;
    part(m.neck, cyl(0.3 * m.k, 0.03, 24), { pal: 'paper', name: "Topi gembala, dengan tepi lebar", pos: [0, 0.22 * m.k, 0] }).userData.home = null;
    part(m.neck, cyl(0.1 * m.k, 0.12 * m.k, 16, 0.12 * m.k), { pal: 'paper', name: "Topi gembala, dikalungi daun salam", pos: [0, 0.27 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.TorusGeometry(0.12 * m.k, 0.02, 6, 16).rotateX(Math.PI / 2), { pal: 'dark', name: "Karangan daun salam di sekeliling topi", pos: [0, 0.24 * m.k, 0] }).userData.home = null;
    const sw = new THREE.Group(); sw.position.set(0, -0.3 * m.k, 0); sw.rotation.x = -0.25; m.arms[0].el.add(sw);
    part(sw, box(0.06, 1.0, 0.1, 0.01), { pal: 'dark', name: "Pedang Goliat (bilah)", pos: [0, -0.45, 0.02] }).userData.home = null;
    part(sw, box(0.3, 0.05, 0.06, 0.01), { pal: 'dark', name: "Pedang Goliat (gagang)", pos: [0, 0.07, 0] }).userData.home = null;
    const gg = A('goliath', "kepala Goliat", "di bawah kaki Daud, sayap helm menjulur di sepanjang kakinya");
    g0.add(gg);
    part(gg, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'blue', name: "kepala Goliat", pos: [0.18, 0.38, 0.32] });
    part(gg, new THREE.SphereGeometry(0.26, 18, 10, 0, TAU, 0, Math.PI / 2), { pal: 'blue', name: "Helm Goliat", pos: [0.18, 0.44, 0.28] });
    part(gg, box(0.04, 0.7, 0.18, 0.01), { pal: 'blue', name: "Sayap helm, menyentuh kaki Daud", pos: [0.2, 0.85, 0.12], rot: [0.2, 0, -0.1] });
    labels.push(mark('hips', () => m.pelvis.getWorldPosition(T1).add(V(0.7, 0, 0))), mark('shoulders', () => m.chest.getWorldPosition(T2).add(V(0.7, 0.55, 0))), mark("Goliat", () => V(ST.david + 0.9, 0.5, 0.4), 'axis'));
    ups.push(s => { g0.rotation.y = 0.6 * Math.sin(M.turn(s, 'david')); });
  }

  // ---------- 3.2 Palazzo Rucellai: three storeys of pilasters, the orders stacked as on the Colosseum ----------
  {
    SC = 'rucellai';
    // Via della Vigna Nuova: seven bays (five built first, two added), eight pilasters a storey; the ground floor with two
    // doors and small square windows set high, the upper floors with paired arched windows (bifore) under a round arch;
    // smooth stone scored into blocks; friezes between storeys (the Rucellai sail), a heavy cornice; a stone bench along
    // the street, its back in a diamond net (opus reticulatum)
    const X = ST.rucellai, fw = 6, sh = 1.9, bw = (fw - 0.4) / 7;
    ground(root, { at: [X + 1.5, 0, 0], w: 12, d: 5, name: "Jalan" });
    const fg = A('facade', "Fasad", "batu halus dengan sambungan bergores, jendela berlengkung, kornis berat");
    const og = A('orders', "Pilaster", "Tuscan di bawah, kapital rancangan Alberti sendiri di tengah, Korintus di atas");
    const bifora = new THREE.ExtrudeGeometry(new THREE.Shape(roundHead(0, 0, 0.44, 0.95).map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.05, bevelEnabled: false, curveSegments: 6 });
    const st = ['doric', 'ionic', 'corinthian'].map((order, k) => {
      const all = [part(fg, box(fw, sh, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "Dinding (batu, dengan sambungan bergores)", pos: [X, k * sh + sh / 2, 0] })];
      for (let j = 1; j < 5; j++) all.push(part(fg, box(fw - 0.02, 0.012, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "Sambungan bergores", pos: [X, k * sh + j * sh / 5, 0.16] }));
      const pil = Array.from({ length: 8 }, (_, i) => column(og, { at: [X - fw / 2 + 0.2 + i * bw, k * sh, 0.18], h: sh - 0.2, r: 0.07, order, pal: 'red', name: `Pilaster (${["Tuscan", "Kapital rancangan Alberti sendiri", "Korintus"][k]})` }));
      for (let i = 0; i < 7; i++) {
        const cx = X - fw / 2 + 0.2 + (i + 0.5) * bw;
        if (!k) { if (i === 1 || i === 5) all.push(part(fg, box(0.4, 1.15, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Pintu, di bawah arsitrave datar", pos: [cx, 0.58, 0.17] })); else all.push(part(fg, box(0.22, 0.22, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "Jendela persegi kecil, dipasang tinggi", pos: [cx, 1.35, 0.17] })); }
        else { all.push(part(fg, bifora, { pal: 'dark', tone: 'lo', name: "Bifora: jendela melengkung yang dibagi dua", pos: [cx, k * sh + 0.45, 0.15] })); all.push(part(fg, box(0.03, 0.55, 0.03, 0.005), { pal: 'paper', name: "Kolom kecil yang membagi jendela", pos: [cx, k * sh + 0.72, 0.22] })); }
      }
      all.push(part(fg, box(fw + 0.1, 0.12, 0.4, 0.01), { pal: 'base', name: "Entablatur (friz dengan layar Rucellai)", pos: [X, (k + 1) * sh - 0.06, 0.05] }));
      for (const p of all) { p.userData.home = null; p.userData.y0 = p.position.y; } for (const c of pil) c.traverse(o => o.userData && (o.userData.home = null));
      return { all, pil, k };
    });
    const cor = part(fg, box(fw + 0.5, 0.3, 0.7, 0.02), { pal: 'paper', name: "Kornis", pos: [X, 3 * sh + 0.15, 0.15] }); cor.userData.home = null;
    part(fg, box(fw, 0.25, 0.35, 0.01), { pal: 'base', name: "Bangku batu di sepanjang jalan (panca), sandarannya dalam opus reticulatum", pos: [X, 0.12, 0.45] });
    const cg = A('colosseum', "Orde bertumpuk Colosseum", "model kuno: lengkung dibingkai orde Tuscan, Ionia, Korintus");
    for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) arch(cg, { at: [X + fw / 2 + 1.5 + i * 1.1, k * 1.3, 0], w: 0.7, h: 1.1, t: 0.2, d: 0.3, pal: 'blue', name: "Arkade Colosseum (Romawi, 80 M)" });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) part(cg, box(0.1, 1.1, 0.06, 0.01), { pal: 'blue', name: `Setengah kolom Colosseum (${["Tuscan", "Ionik", "Korintus"][k]})`, pos: [X + fw / 2 + 0.95 + i * 1.1, k * 1.3 + 0.55, 0.18] });
    part(cg, box(2.4, 0.9, 0.3, 0.01), { pal: 'blue', name: "Attik Colosseum, dengan pilaster Korintus", pos: [X + fw / 2 + 2.05, 4.35, 0] });
    labels.push(mark("Korintus", () => V(X - fw / 2 - 0.9, 2.5 * sh, 0.3), 'axis'), mark("Kapital Alberti", () => V(X - fw / 2 - 0.9, 1.5 * sh, 0.3), 'axis'), mark("Tuscan", () => V(X - fw / 2 - 0.9, 0.5 * sh, 0.3), 'axis'), mark("Colosseum", () => V(X + fw / 2 + 2, 5.2, 0)));
    ups.push(s => {
      // the storeys lift apart and settle back: the stack of orders read one level at a time
      const lift = 0.9 * bump(0.25, 0.85, M.U(s, 'rucellai'), 0.15);
      for (const { all, pil, k } of st) { for (const p of all) p.position.y = p.userData.y0 + k * lift; for (const c of pil) c.position.y = k * sh + k * lift; }
      cor.position.y = 3 * sh + 0.15 + 3 * lift;
    });
  }

  // ---------- 3.2 Dürer's Adam and Eve: two ideal figures in contrapposto, measured; the four humours at their feet ----------
  {
    SC = 'durer';
    // the engraving, about 25 × 19 cm: Adam at the left holding a rowan branch with a parrot, the tablet signed
    // “ALBERTUS DURER NORICUS FACIEBAT 1504” hanging from it; Eve at the right taking the fig from the serpent coiled on the
    // tree between them; at their feet a cat and a mouse, behind them a rabbit, an elk and an ox; a goat on a crag far off
    const X = ST.durer;
    const pan = easel(root, X, { w: 3.6, h: 4, z: -1.2, name: "Ukiran (hutan, gelap di belakang para figur)" });
    cell(root, pan, [0.03, 0.03, 0.97, 0.97], { pal: 'ink', tone: 'lo', name: "Latar belakang hutan gelap", d: 0.01, lift: 0.04 });
    sil(root, pan, [[0.86, 0.3], [0.97, 0.3], [0.97, 0.8], [0.92, 0.85], [0.88, 0.7]], { pal: 'dark', name: "Sebuah tebing curam, seekor kambing di puncaknya", lift: 0.06 });
    const fg = A('figures', "Adam dan Hawa", "proporsi ideal dari patung kuno, detail khas Eropa Utara pada setiap helai rambut");
    const ad = mannequin(fg, { at: [X - 0.75, 0.3, 0], s: 2.6, name: "Adam" }), ev = mannequin(fg, { at: [X + 0.75, 0.3, 0], s: 2.45, name: "Hawa" });
    part(fg, cyl(0.12, 3.3, 12, 0.16), { pal: 'dark', name: "Pohon Pengetahuan (pohon ara)", pos: [X, 1.95, -0.3] });
    part(fg, new THREE.TorusGeometry(0.16, 0.04, 6, 16).rotateX(Math.PI / 2), { pal: 'ink', name: "Ular, melilit pohon", pos: [X, 2.6, -0.3] });
    part(fg, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', name: "Buah ara, berpindah dari ular ke Hawa", pos: [X + 0.35, 2.75, -0.1] });
    const br = rod(fg, { r: 0.025, pal: 'dark', name: "Ranting rowan (Pohon Kehidupan) di tangan Adam" }); setRod(br, V(X - 1.3, 1.9, 0.1), V(X - 1.6, 3.6, -0.2));
    part(fg, box(0.42, 0.26, 0.03, 0.01), { pal: 'paper', name: "Prasasti: “ALBERTUS DURER NORICUS FACIEBAT 1504”", pos: [X - 1.55, 3.0, -0.15] });
    part(fg, box(0.12, 0.2, 0.1, 0.03), { pal: 'dark', name: "Seekor burung beo di dahan", pos: [X - 1.58, 3.5, -0.1] });
    const gg = A('grid', "Proporsi terukur", "tubuh yang ditata dengan sistem rasio");
    for (let i = 0; i <= 8; i++) { const r = rod(gg, { r: 0.012, pal: 'red', name: "Garis proporsi" }); setRod(r, V(X - 1.6, 0.3 + 2.6 * i / 8, 0.25), V(X + 1.6, 0.3 + 2.6 * i / 8, 0.25)); }
    const hg = A('humours', "Empat cairan tubuh", "kucing, kelinci, rusa besar, dan sapi jantan: koleris, sanguinis, melankolis, flegmatis");
    const beast = (x, z, w, h, d, nm, horn) => { const g = new THREE.Group(); g.position.set(X + x, 0.3, z); hg.add(g); part(g, box(w, h, d, 0.04), { pal: 'blue', name: nm, pos: [0, h / 2 + 0.06, 0] }); part(g, box(w * 0.35, h * 0.55, d * 0.45, 0.03), { pal: 'blue', name: nm, pos: [w * 0.55, h * 0.9, 0] }); if (horn) for (const sz of [-1, 1]) part(g, box(0.04, horn, 0.04, 0.01), { pal: 'blue', name: nm, pos: [w * 0.55, h * 1.1 + horn / 2, sz * d * 0.25] }); return g; };
    beast(0.2, 0.7, 0.4, 0.2, 0.18, "Kucing (koleris), mengintai tikus");
    part(hg, box(0.1, 0.06, 0.06, 0.02), { pal: 'blue', name: "Tikus (mangsa Adam, mangsa iblis)", pos: [X - 0.4, 0.34, 0.75] });
    beast(-1.25, 0.2, 0.3, 0.18, 0.15, "Kelinci (sanguinis)");
    beast(-1.7, -0.7, 0.6, 0.5, 0.25, "Rusa besar (melankolis)", 0.35);
    beast(1.55, -0.7, 0.7, 0.45, 0.3, "Sapi jantan (flegmatis)", 0.15);
    labels.push(mark("Adam", () => V(X - 0.75, 3.3, 0), 'axis'), mark("Hawa", () => V(X + 0.75, 3.2, 0), 'axis'), mark("garis proporsi", () => V(X + 2.3, 2.9, 0.25)), mark('humours', () => V(X + 2.1, 0.5, 0.9), 'axis'), mark('tablet', () => V(X - 1.55, 3.35, -0.1), 'axis'));
    ups.push(s => { const k = sweep(M.U(s, 'durer')); pose(ad, { hip: -0.12, shoulder: 0.08, armR: 0.3 + 0.9 * k, foreR: 0.3, armL: 0.6, foreL: 0.7, head: 0.3 }); pose(ev, { hip: 0.12, shoulder: -0.08, armL: 0.3 + 0.8 * k, foreL: 0.5, armR: 0.2, foreR: 0.8, head: -0.3 }); });
  }

  // ---------- 3.2 the Mosque of Selim II: one dome on eight piers, four slender minarets at true scale ----------
  {
    SC = 'selim';
    // Edirne, 1568–1575: a square prayer hall, the dome 31.28 m across on eight piers, small half-domes (exedrae) in the
    // four corners of the octagon, eight buttress turrets round the dome's foot; a porticoed courtyard on the north side
    // with a fountain; the four minarets at the corners of the hall, about 71 m, each with three balconies
    const X = ST.selim, R = 3.2, hp = 3.6, k = 2 * R / M.SELIM.d;
    ground(root, { at: [X, 0, 2.5], w: 16, d: 19, name: "Halaman dan tanah" });
    const pg = A('piers', `${M.SELIM.piers} piers`, "segi delapan penyangga: ruang di bawahnya terbuka ke segala arah");
    for (let i = 0; i < M.SELIM.piers; i++) { const a = TAU * i / M.SELIM.piers; part(pg, box(0.5, hp, 0.5, 0.03), { pal: 'paper', name: "Pilar", pos: [X + R * Math.sin(a), hp / 2, R * Math.cos(a)], rot: [0, a, 0] }); }
    part(pg, new THREE.TorusGeometry(R, 0.16, 8, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "Cincin lengkung yang menopang kubah", pos: [X, hp, 0] });
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (let i = 0; i < 4; i++) { const a = TAU * (i + 0.5) / 4; part(pg, new THREE.SphereGeometry(1.4, 16, 8, a - Math.PI / 2 + Math.PI, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "Eksedra: setengah kubah di sudut segi delapan", pos: [X + (R + 0.4) * Math.sin(a), hp - 0.9, (R + 0.4) * Math.cos(a)], mat: hm }); }
    const wm = shadeMat('paper', { opacity: 0.18 });
    for (const [x, z, w, d] of [[0, -4.4, 8.8, 0.2], [-4.4, 0, 0.2, 8.8], [4.4, 0, 0.2, 8.8]]) part(pg, box(w, hp - 0.6, d, 0.01), { pal: 'paper', name: "Dinding luar, dilubangi jendela", pos: [X + x, (hp - 0.6) / 2, z], mat: wm });
    const dg = A('dome', "Kubah", `selebar ${M.SELIM.d} m, jawaban Sinan terhadap Hagia Sophia`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    part(dgrp, new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.6, 40, 1, true), { pal: 'red', name: "Drum, dikelilingi jendela", pos: [X, hp + 0.4, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(dgrp, cyl(0.28, 1.4, 12), { pal: 'red', name: "Menara penopang (bobotnya menahan dorongan kubah)", pos: [X + (R + 0.4) * Math.sin(a), hp + 0.6, (R + 0.4) * Math.cos(a)] }); part(dgrp, new THREE.ConeGeometry(0.3, 0.6, 12), { pal: 'red', name: "Penutup menara", pos: [X + (R + 0.4) * Math.sin(a), hp + 1.6, (R + 0.4) * Math.cos(a)] }); }
    dome(dgrp, { at: [X, hp + 0.7, 0], r: R, k: 0.8, pal: 'red', name: "Kubah", open: true });
    part(dgrp, cyl(0.12, 0.6, 8), { pal: 'red', name: "Puncak kubah", pos: [X, hp + 0.7 + 0.8 * R + 0.3, 0] });
    const fg = A('platform', "Panggung muazin", "di bawah pusat kubah, dengan air mancur di bawahnya");
    part(fg, box(1.4, 0.9, 1.4, 0.03), { pal: 'blue', name: "Panggung muazin (müezzin mahfili)", pos: [X, 0.45, 0] });
    for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) part(fg, cyl(0.06, 0.9, 8), { pal: 'blue', name: "Kolom pelataran", pos: [X + dx, 0.45, dz] });
    part(fg, cyl(0.25, 0.3, 12), { pal: 'blue', name: "Air mancur kecil di bawah pelataran", pos: [X, 0.15, 0] });
    // the courtyard: a portico of small domes on three sides, the şadırvan (ablution fountain) in the middle
    const cg = A('court', "Halaman dalam", "serambi berkubah-kubah kecil di sekeliling air mancur untuk wudu");
    const cd = [];
    for (let i = 0; i < 5; i++) for (const [x, z] of [[-3.6 + 1.8 * i, 11], [-4.4, 5.2 + 1.45 * i], [4.4, 5.2 + 1.45 * i]]) { if (i === 4 && Math.abs(x) > 4) continue; cd.push(new THREE.SphereGeometry(0.6, 12, 6, 0, TAU, 0, Math.PI / 2).translate(X + x, 1.4, z), box(1.4, 1.4, 1.2, 0.01).translate(X + x, 0.7, z)); }
    part(cg, merge(cd), { pal: 'paper', name: "Serambi berkubah-kubah kecil" });
    part(cg, cyl(0.8, 0.6, 12), { pal: 'base', name: "Şadırvan (air mancur wudu)", pos: [X, 0.3, 7.6] });
    const mg = A('minarets', `${M.SELIM.minarets} minarets`, `setinggi sekitar ${M.SELIM.mh} m, masing-masing dengan tiga balkon`);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const H = M.SELIM.mh * k; part(mg, cyl(0.22, H, 16, 0.18), { pal: 'paper', name: "Menara masjid", pos: [X + a * 4.8, H / 2, b * 4.8] }); part(mg, new THREE.ConeGeometry(0.22, 1.2, 16), { pal: 'dark', name: "Kerucut berlapis timbal", pos: [X + a * 4.8, H + 0.6, b * 4.8] }); for (let j = 1; j <= 3; j++) part(mg, cyl(0.36, 0.1, 16), { pal: 'paper', name: "Balkon", pos: [X + a * 4.8, H * (0.5 + 0.13 * j), b * 4.8] }); }
    labels.push(mark('dome', () => V(X, hp + 3.8 + dgrp.position.y, 0)), mark('platform', () => V(X, 1.3, 0), 'axis'), mark('minaret', () => V(X + 4.8, M.SELIM.mh * k + 1.6, 4.8), 'axis'), mark('courtyard', () => V(X - 4.4, 2.4, 9), 'axis'));
    ups.push(s => { dgrp.position.y = 3.5 * bump(0.25, 0.8, M.U(s, 'selim'), 0.15); });
  }

  // ---------- 3.2 Angel with Arquebus: an angel in a Spanish courtier's dress, going through a musketeer's drill ----------
  {
    SC = 'angel';
    // the Calamarca series (La Paz), about 160 × 110 cm: the angel standing full length on a strip of ground under a
    // cloudy sky, wings spread behind, a wide hat heaped with plumes, a lace collar, a gold-embroidered coat flaring
    // over breeches, the arquebus held up across the body as in a drill; the name ASIEL TIMOR DEI lettered below.
    // The pose comes from Jacob de Gheyn's engraved drill book (The Exercise of Arms, 1607), set beside it.
    const X = ST.angel, src = easel(root, X - 2.2, { w: 1.6, h: 2.2, z: -1, name: "Ukiran Belanda tentang latihan senapan lontak (sumber pose)", pal: 'board' });
    const sg = A('source', "Sumbernya", "buku panduan latihan cetakan dari Belanda menyediakan pose-posenya");
    cell(sg, src, [0.05, 0.05, 0.95, 0.95], { pal: 'base', tone: 'lo', name: "Lembaran cetak ukir", d: 0.01, lift: 0.04 });
    fig(sg, src, [0.5, 0.08], 0.8, { w: 0.8, pal: 'blue', name: "Penembak senapan (ukiran), dalam posisi yang sama", lift: 0.06, extra: [[[-0.15, 1.0], [0.25, 1.0], [0.18, 1.05], [-0.1, 1.05]]] });
    const pan = easel(root, X + 0.6, { w: 2.2, h: 3.1, name: "Kanvas (cat minyak di atas kanvas)" });
    const ag = A('angel', "Malaikat Asiel Timor Dei", "topi berbulu, renda, mantel bersulam: seorang bangsawan istana");
    cell(ag, pan, [0.03, 0.03, 0.97, 0.16], { pal: 'base', tone: 'mid', name: "Tanah, cakrawala rendah", lift: 0.04, d: 0.02 });
    for (const [u, v] of [[0.15, 0.85], [0.82, 0.78], [0.3, 0.66]]) sil(ag, pan, circ([u, v], 0.12, 0.04, 12), { pal: 'base', tone: 'mid', name: "Awan", lift: 0.04, d: 0.02 });
    sil(ag, pan, [[0.45, 0.6], [0.12, 0.84], [0.06, 0.7], [0.3, 0.5]], { pal: 'base', name: "Sayap (kiri)", lift: 0.05 });
    sil(ag, pan, [[0.55, 0.6], [0.88, 0.84], [0.94, 0.7], [0.7, 0.5]], { pal: 'base', name: "Sayap (kanan)", lift: 0.05 });
    fig(ag, pan, [0.5, 0.1], 0.74, { w: 1.25, pal: 'dark', name: "Sang malaikat: mantel bersulam yang mengembang di atas celana pendek dan stoking", lift: 0.07 });
    sil(ag, pan, [[0.42, 0.7], [0.58, 0.7], [0.56, 0.73], [0.44, 0.73]], { pal: 'paper', name: "Kerah renda", lift: 0.12 });
    sil(ag, pan, [[0.36, 0.83], [0.64, 0.83], [0.6, 0.86], [0.4, 0.86]], { pal: 'ink', name: "Topi bertepi lebar", lift: 0.12 });
    sil(ag, pan, [[0.42, 0.85], [0.38, 0.97], [0.5, 0.9], [0.6, 0.98], [0.58, 0.85]], { pal: 'dark', name: "Bulu-bulu yang menumpuk di atas topi", lift: 0.12 });
    cell(ag, pan, [0.2, 0.03, 0.8, 0.08], { pal: 'paper', name: "Tulisan: “ASIEL TIMOR DEI” (takut akan Allah)", lift: 0.08, d: 0.02 });
    const qg = A('arquebus', "Arquebus", "senapan sumbu: prajurit surga dipersenjatai seperti prajurit raja");
    const gun = guide(qg, pan, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "Arquebus (senapan sumbu)", r: 0.04, lift: 0.18 });
    const gun2 = guide(qg, src, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "Senapan yang sama, dalam ukiran", r: 0.03, lift: 0.14 });
    labels.push(mark('arquebus', () => pan.P(0.85, 0.82, 0.3)), mark("sumber buku panduan latihan", () => src.P(0.5, 1.1, 0.2), 'axis'), mark("ASIEL TIMOR DEI", () => pan.P(0.5, -0.05, 0.2), 'tick'));
    ups.push(s => {
      // the drill: the gun swings from shouldered (upright) to presented (across the body) and back
      const k = sweep(M.U(s, 'angel')), a = 1.25 - 0.75 * k, c = [0.5, 0.52], L2 = 0.3;
      const ends2 = [[c[0] - L2 * Math.cos(a) * 0.7, c[1] - L2 * Math.sin(a)], [c[0] + L2 * Math.cos(a) * 0.7, c[1] + L2 * Math.sin(a)]];
      gun.set(...ends2); gun2.set(...ends2);
    });
  }

  // ---------- 3.3 San Vitale: an octagon in an octagon, the dome on its core; mosaics in the apse ----------
  {
    SC = 'vitale';
    // Ravenna, 526–547: a central octagon on eight piers, seven of its sides opening in two-storey curved exedrae of
    // columns into the ambulatory and gallery, the eighth into the chancel and apse (east), where Justinian and Theodora
    // face each other in mosaic; outside, a tall octagonal drum under a tiled pyramid roof; the narthex set askew between
    // two round stair towers
    const X = ST.vitale, r1 = 2.2, r2 = 4.2, oct = r => Array.from({ length: 9 }, (_, i) => [r * Math.cos(TAU * (i + 0.5) / 8), r * Math.sin(TAU * (i + 0.5) / 8)]);
    ground(root, { at: [X, 0, 0.5], w: 13, d: 13, name: "Tanah" });
    const og = A('ambulatory', "Ambulatorium dan galeri", "jalan segi delapan mengelilingi inti, galeri perempuan di atasnya");
    const outer = oct(r2).filter(([x, z]) => !(z < -1 && Math.abs(x) < 1.8));
    walls(og, outer.slice(0, outer.length), { at: [X, 0, 0], h: 2.6, pal: 'paper', name: "Dinding luar (bata)" });
    walls(og, oct(3.2), { at: [X, 1.8, 0], h: 0.1, t: 1.8, pal: 'base', name: "Lantai galeri (matroneum)" });
    const cg = A('core', "Inti berkubah", "delapan pilar, kubah dinaikkan di atas tambur");
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(cg, box(0.4, 3.6, 0.4, 0.02), { pal: 'paper', name: "Pilar", pos: [X + r1 * Math.cos(a), 1.8, r1 * Math.sin(a)], rot: [0, -a, 0] }); }
    // the seven exedrae: half-cylinders bulging out between the piers, three columns in each of their two storeys
    const em = shadeMat('paper', { opacity: 0.55 }).clone(); em.side = THREE.DoubleSide; const ecol = [];
    for (let i = 0; i < 8; i++) {
      if (i === 6) continue;
      const a = TAU * i / 8, c = r1 * Math.cos(Math.PI / 8), r = r1 * Math.sin(Math.PI / 8) - 0.15;
      part(cg, new THREE.CylinderGeometry(r, r, 3.4, 16, 1, true, Math.PI / 2 - a - Math.PI / 2, Math.PI), { pal: 'paper', name: "Eksedra: layar kolom melengkung, dua lantai", pos: [X + c * Math.cos(a), 1.7, c * Math.sin(a)], mat: em });
      for (const y of [0.85, 2.65]) for (const t of [-0.6, 0, 0.6]) { const b = a + t; ecol.push(cyl(0.05, y < 1 ? 1.7 : 1.3, 8).translate(X + c * Math.cos(a) + r * Math.cos(b), y, c * Math.sin(a) + r * Math.sin(b))); }
    }
    part(cg, merge(ecol), { pal: 'paper', name: "Kolom eksedra (kapital keranjang berukir)" });
    const dgrp = new THREE.Group(); cg.add(dgrp);
    part(dgrp, cyl(r1 + 0.2, 1, 8).rotateY(Math.PI / 8), { pal: 'paper', name: "Tambur segi delapan, dengan jendela", pos: [X, 4.1, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.5, 0.6, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "Jendela drum", pos: [X + (r1 + 0.15) * Math.cos(a), 4.1, (r1 + 0.15) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    dome(dgrp, { at: [X, 4.6, 0], r: r1, k: 0.75, name: "Kubah (dibangun dari tabung tanah liat ringan)" });
    part(dgrp, new THREE.ConeGeometry(r1 + 0.45, 1.3, 8).rotateY(Math.PI / 8), { pal: 'base', name: "Atap piramida berubin di atas drum", pos: [X, 5.25, 0], mat: shadeMat('base', { opacity: 0.3 }) });
    const mg = A('mosaics', "Justinianus dan Teodora", "dua panel mosaik yang berhadapan melintasi apsis");
    for (const sx of [-1, 1]) { part(root, box(0.2, 3, 2.4, 0.01), { pal: 'paper', name: "Dinding koor", pos: [X + sx * 1.6, 1.5, -r2 - 0.6] }); part(mg, box(0.06, 1.3, 1.8, 0.01), { pal: 'red', name: sx < 0 ? "Justinianus dan para pengiringnya, membawa roti untuk Ekaristi (mosaik)" : "Teodora dan para pengiringnya, membawa anggur (mosaik)", pos: [X + sx * 1.47, 1.8, -r2 - 0.6] }); }
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(root, new THREE.CylinderGeometry(1.6, 1.6, 3, 20, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "Apsis (Kristus di atas bola dunia dalam setengah kubahnya)", pos: [X, 1.5, -r2 - 1.8], mat: apm });
    part(root, new THREE.CylinderGeometry(1.8, 1.8, 3, 6, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "Apsis, berbentuk poligon di bagian luar", pos: [X, 1.5, -r2 - 1.8], mat: shadeMat('paper', { opacity: 0.3 }) });
    const ng = A('narthex', "Narteks", "serambi masuk, dipasang miring terhadap sumbu");
    const nx = new THREE.Group(); nx.position.set(X + 0.8, 0, r2 + 1.0); nx.rotation.y = 0.4; ng.add(nx);
    part(nx, box(4.4, 2.2, 1.2, 0.02), { pal: 'blue', name: "Narteks (dipasang miring)", pos: [0, 1.1, 0] });
    for (const sx of [-1, 1]) part(nx, cyl(0.5, 3.4, 16), { pal: 'blue', name: "Menara tangga bundar", pos: [sx * 2.5, 1.7, 0] });
    labels.push(mark("Justinianus", () => V(X - 1.5, 3.0, -r2 - 0.6)), mark("Teodora", () => V(X + 1.5, 3.0, -r2 - 0.6)), mark('narthex', () => V(X + 1.6, 3.6, r2 + 1.2), 'axis'), mark('ambulatory', () => V(X - r2, 3, 0), 'axis'), mark('exedra', () => V(X + 2.3, 3.7, 0), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'vitale'), 0.15); });
  }

  // ---------- 3.3 the Merovingian fibulae: a pair of brooches, garnets set in cells of gold ----------
  {
    SC = 'fibulae';
    // Musée d'Archéologie nationale, each about 10 cm long: a semicircular head plate edged with loops, a high bow, a
    // long foot plate tapering to an animal head; garnets in rows of gold cells down the foot and fanning across the
    // head, filigree between; the pair mirror each other
    const g0 = turntable(root, ST.fibulae, { r: 2 });
    const fg = A('fibulae', "Sepasang fibula berkait", "perak berlapis emas, filigri: bros yang mengancingkan pakaian");
    const gg = A('garnets', "Garnet", "batu potong yang dipasang dalam sekat (cloisonné)");
    g0.add(fg, gg);
    const foot = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.28, 0], [0.28, 0], [0.2, 1.5], [0.08, 1.75], [-0.08, 1.75], [-0.2, 1.5]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.1, bevelEnabled: false }).rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(sx * 0.7, 0.15, 0); g.rotation.y = sx * 0.12; fg.add(g);
      const g2 = new THREE.Group(); g2.position.copy(g.position); g2.rotation.copy(g.rotation); gg.add(g2);
      part(g, new THREE.CylinderGeometry(0.55, 0.55, 0.12, 24, 1, false, -Math.PI / 2, Math.PI), { pal: 'paper', name: "Pelat kepala (setengah lingkaran)", pos: [0, 0, -1] });
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 7; part(g, new THREE.TorusGeometry(0.08, 0.03, 8, 14).rotateX(Math.PI / 2), { pal: 'paper', name: "Simpul di sekeliling pelat kepala", pos: [0.62 * Math.sin(a), 0, -1 - 0.62 * Math.cos(a)] }); }
      part(g, new THREE.TorusGeometry(0.3, 0.09, 8, 16, Math.PI).rotateY(Math.PI / 2), { pal: 'paper', name: "Busur (melengkung, jarum di bawahnya)", pos: [0, 0, -0.68] });
      part(g, foot, { pal: 'paper', name: "Pelat kaki, meruncing", pos: [0, 0.05, -0.38] });
      part(g, new THREE.ConeGeometry(0.16, 0.4, 4).rotateX(Math.PI / 2), { pal: 'paper', name: "Kepala hewan di ujungnya", pos: [0, 0, 1.55] });
      for (let i = 0; i < 2; i++) part(g, box(0.035, 0.02, 1.4, 0.005), { pal: 'dark', name: "Filigri (kawat emas terpilin)", pos: [(i ? 1 : -1) * 0.17, 0.08, 0.35], rot: [0, (i ? -1 : 1) * 0.05, 0] });
      // garnets: lozenges down the foot, a fan of cells on the head plate, one in the animal's eye
      for (let i = 0; i < 5; i++) part(g2, new THREE.CylinderGeometry(0.1, 0.1, 0.06, 4), { pal: 'red', tone: 'hi', name: "Garnet dalam sel emas (belah ketupat)", pos: [0, 0.09, -0.2 + 0.32 * i] });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 5; part(g2, box(0.08, 0.06, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "Garnet dalam sel, menyebar seperti kipas", pos: [0.32 * Math.sin(a), 0.08, -1 - 0.32 * Math.cos(a)], rot: [0, a, 0] }); }
      part(g2, cyl(0.06, 0.06, 6), { pal: 'red', tone: 'hi', name: "Garnet: mata binatang itu", pos: [0, 0.09, 1.45] });
    }
    labels.push(mark('garnets', () => V(ST.fibulae, 1.2, 0.5)), mark("pelat kepala", () => V(ST.fibulae - 2, 0.6, -1), 'axis'), mark("pelat kaki", () => V(ST.fibulae + 2, 0.6, 0.8), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'fibulae'); });
  }

  // ---------- 3.3 the Lindisfarne Gospels: a cross laid over a carpet of interlace ----------
  {
    SC = 'lindisfarne';
    // the cross-carpet page before Matthew (f. 26v), about 34 × 25 cm: a framed field of knotted birds and dogs, over it a
    // cross outlined in red with a ring at its crossing and widened ends; a border of interlace round the whole
    const X = ST.lindisfarne, pan = easel(root, X, { w: 3, h: 4.2, name: "Halaman vellum" });
    const ig = A('interlace', "Jalinan", "pita, burung, dan anjing yang dianyam saling menyilang di atas dan di bawah");
    cell(ig, pan, [0.08, 0.06, 0.92, 0.94], { pal: 'base', name: "Permadani jalinan", d: 0.02, lift: 0.04 });
    outline(ig, pan, [[0.06, 0.04], [0.94, 0.04], [0.94, 0.96], [0.06, 0.96]], { pal: 'ink', name: "Kusen", r: 0.02, lift: 0.08 });
    outline(ig, pan, [[0.1, 0.08], [0.9, 0.08], [0.9, 0.92], [0.1, 0.92]], { pal: 'ink', name: "Kusen", r: 0.012, lift: 0.08 });
    for (let i = -6; i <= 6; i++) { const c = i * 0.12; guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.max(0.08, 0.08 - c)], [Math.min(0.9, 0.9 + c), Math.min(0.92, 0.92 - c)], { pal: 'blue', name: "Pita jalinan", r: 0.012, lift: 0.08 }); guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.min(0.92, 0.92 + c)], [Math.min(0.9, 0.9 + c), Math.max(0.08, 0.08 + c)], { pal: 'blue', name: "Pita jalinan", r: 0.012, lift: 0.08 }); }
    for (const [u, v] of [[0.25, 0.3], [0.75, 0.3], [0.25, 0.86], [0.75, 0.86]]) sil(ig, pan, [[u - 0.06, v - 0.02], [u + 0.05, v - 0.03], [u + 0.07, v + 0.02], [u + 0.03, v + 0.04], [u - 0.02, v + 0.01], [u - 0.07, v + 0.03]], { pal: 'dark', name: "Seekor burung, lehernya terikat dalam anyaman jalin", lift: 0.1 });
    const cg = A('cross', "Salib", "garis lengkungnya diletakkan di atas jalinan: halaman permadani");
    const a = 0.1, b = 0.075, e = 0.04, P = [[0.5 - a - e, 0.86], [0.5 + a + e, 0.86], [0.5 + a, 0.8], [0.5 + a, 0.6 + b], [0.82, 0.6 + b], [0.86, 0.6 + b + e], [0.86, 0.6 - b - e], [0.82, 0.6 - b], [0.5 + a, 0.6 - b], [0.5 + a, 0.2], [0.5 + a + e, 0.14], [0.5 - a - e, 0.14], [0.5 - a, 0.2], [0.5 - a, 0.6 - b], [0.18, 0.6 - b], [0.14, 0.6 - b - e], [0.14, 0.6 + b + e], [0.18, 0.6 + b], [0.5 - a, 0.6 + b], [0.5 - a, 0.8]];
    sil(cg, pan, P, { pal: 'paper', tone: 'mid', name: "Salib, diisi dengan anyaman jalinnya sendiri", lift: 0.1, d: 0.02 });
    outline(cg, pan, P, { pal: 'red', name: "Garis tepi salib (titik-titik merah, seperti dalam naskah)", r: 0.035, lift: 0.14 });
    ring(cg, pan, [0.5, 0.6], 0.07, 0.05, { pal: 'red', name: "Cincin di titik persilangan", r: 0.025, lift: 0.14 }, 16);
    const bead = dot(ig, { r: 0.08, pal: 'blue', name: "Mengikuti satu pita" }); bead.userData.home = null;
    const dia = [[0.2, 0.5], [0.5, 0.88], [0.8, 0.5], [0.5, 0.12]];
    labels.push(mark('cross', () => pan.P(0.5, 0.99, 0.3)), mark('interlace', () => pan.P(1.05, 0.3, 0.2), 'axis'));
    ups.push(s => { const f = 4 * M.U(s, 'lindisfarne'), i = Math.floor(f) % 4, t = f - Math.floor(f), p = dia[i], q = dia[(i + 1) % 4]; bead.position.copy(pan.P(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, 0.2)); });
  }

  // ---------- 3.3 the Pyxis of al-Mughira: a carved ivory box, four lobed medallions, an inscription round the lid ----------
  {
    SC = 'pyxis';
    // Louvre, 968, about 16 cm high and 8 cm across: a cylinder cut from a tusk under a domed lid; four eight-lobed
    // medallions round the body (a court scene of al-Mughira with a lute player and a fan bearer; lions attacking bulls;
    // men gathering dates; falconers), the ground between them dense with leaves, birds and animals; a band of Kufic
    // round the base of the lid
    const g0 = turntable(root, ST.pyxis, { r: 1.4 });
    const pg = A('pyxis', W(57).title, "dipahat dari sebagian gading gajah");
    g0.add(pg);
    part(pg, cyl(0.9, 1.6, 40), { pal: 'paper', name: "Badan gading", pos: [0, 0.8, 0] });
    for (const y of [0.06, 1.54]) part(pg, new THREE.TorusGeometry(0.91, 0.04, 6, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "Tepi berprofil", pos: [0, y, 0] });
    const leaf = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const a = TAU * (i + 0.5) / 4 + (j - 1) * 0.18, y = 0.35 + 0.45 * j; leaf.push(new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.6, 0.5).translate(0.91 * Math.sin(a), y, 0.91 * Math.cos(a))); }
    part(pg, merge(leaf), { pal: 'base', name: "Daun, burung, dan binatang berukir di antara medalion" });
    const lid = new THREE.Group(); pg.add(lid);
    part(lid, new THREE.SphereGeometry(0.92, 32, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'paper', name: "Tutup berkubah (diukir dengan sulur anggur)" }); part(lid, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'paper', name: "Kenop", pos: [0, 0.55, 0] });
    const ig = A('inscription', "Prasasti", "Tulisan Kufi mengelilingi tutupnya, memberkati al-Mughira");
    g0.add(ig);
    const band = part(ig, cyl(0.94, 0.16, 40), { pal: 'blue', name: "Pita prasasti (Kufi)" }); band.userData.home = null;
    const mg = A('medallions', "Empat medali bergelombang", "adegan istana, singa menyerang banteng, pemburu dengan elang");
    g0.add(mg);
    const scenes = ["Adegan istana: al-Mughira duduk, seorang pemain kecapi dan seorang pembawa kipas", "Dua singa menyerang dua banteng", "Pria berkuda memetik kurma", "Dua pemburu elang berkuda"];
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(0.92 * Math.sin(a), 0.8, 0.92 * Math.cos(a)); g.rotation.y = a; mg.add(g);
      for (let j = 0; j < 8; j++) { const b = TAU * j / 8; part(g, new THREE.TorusGeometry(0.1, 0.025, 6, 10, Math.PI).rotateZ(b - Math.PI / 2), { pal: 'red', tone: 'hi', name: "Medali berlobus delapan", pos: [0.32 * Math.cos(b), 0.32 * Math.sin(b), 0.01] }); }
      for (const dx of i ? [-0.11, 0.11] : [-0.16, 0, 0.16]) part(g, box(0.1, i ? 0.22 : 0.26, 0.05, 0.02), { pal: 'red', name: scenes[i], pos: [dx, -0.02, 0.02] });
    }
    labels.push(mark('medallion', () => V(ST.pyxis, 2.1, 1.2)), mark('inscription', () => V(ST.pyxis + 1.5, 2.2 + lid.position.y - 1.6, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'pyxis'), up = 1.6 + 0.8 * bump(0.5, 0.9, u, 0.12); g0.rotation.y = M.turn(s, 'pyxis'); lid.position.y = up; band.position.y = up - 0.02; });
  }

  // ---------- 3.3 the Bayeux Tapestry: a long embroidered strip passing by, its borders and its scenes ----------
  {
    SC = 'bayeux';
    // wool embroidered on linen, about 68.38 m × 50 cm: a main frieze between two narrow borders of beasts, fables and,
    // in the battle, the dead; read left to right from Harold's oath to Hastings, with Latin captions above; the
    // figures in profile, horses and ships in outline
    const X = ST.bayeux, L = 24, H = 1.6;
    ground(root, { at: [X, 0, 0], w: 16, d: 4, name: "Layar" });
    const strip = new THREE.Group(); root.add(strip);
    const sg = A('strip', "Sebuah pita sulaman", `panjang sekitar ${M.BAYEUX.m} m dan tinggi ${M.BAYEUX.cm} cm: wol di atas linen`); strip.add(sg);
    part(sg, box(L, H, 0.06, 0.01), { pal: 'board', name: "Dasar linen" });
    const sh = (pts, x, y, sc = 1, flip = 1) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(x + flip * a * sc, y + b * sc))), { depth: 0.04, bevelEnabled: false });
    const HORSE = [[-0.3, 0], [-0.26, 0], [-0.22, 0.2], [0.18, 0.2], [0.22, 0], [0.26, 0], [0.26, 0.3], [0.38, 0.48], [0.34, 0.52], [0.2, 0.36], [-0.28, 0.36], [-0.36, 0.22]];
    const RIDER = [[-0.06, 0.34], [0.08, 0.34], [0.06, 0.6], [0.09, 0.62], [0.05, 0.7], [-0.03, 0.7], [-0.05, 0.6]];
    const SHIP = [[-0.7, 0.2], [0.7, 0.2], [0.9, 0.55], [0.75, 0.3], [-0.75, 0.3], [-0.9, 0.55]];
    const MAN = [[-0.06, 0], [0.06, 0], [0.05, 0.3], [0.07, 0.45], [0.03, 0.5], [0.04, 0.58], [-0.04, 0.58], [-0.03, 0.5], [-0.07, 0.45], [-0.05, 0.3]];
    const y0 = -H / 2 + 0.3, plain = [], red = [];
    // the run of scenes (x along the strip): men at court, Harold's oath, the comet, the fleet, the meal, the cavalry
    for (let i = 0; i < 6; i++) plain.push(sh(MAN, -L / 2 + 0.8 + i * 0.32, y0, 1.25));
    for (let i = 0; i < 3; i++) plain.push(sh(HORSE, -L / 2 + 3.4 + i * 0.85, y0, 1.1), sh(RIDER, -L / 2 + 3.4 + i * 0.85, y0, 1.1));
    for (let i = 0; i < 4; i++) plain.push(sh(MAN, -L / 2 + 6.4 + i * 0.35, y0, 1.25));
    for (let i = 0; i < 3; i++) plain.push(sh(SHIP, -L / 2 + 12.6 + i * 1.3, y0 - 0.12, 0.7), sh([[-0.01, 0.3], [0.01, 0.3], [0.01, 0.9], [-0.01, 0.9]], -L / 2 + 12.6 + i * 1.3, y0 - 0.12, 0.7));
    red.push(sh([[-0.2, 0], [0.2, 0.05], [0.4, -0.05], [0.1, -0.05], [-0.15, -0.08]], -L / 2 + 0.45 * L, H / 2 - 0.55, 1.2), sh(circ([0, 0], 0.08, 0.08, 10), -L / 2 + 0.45 * L - 0.24, H / 2 - 0.55, 1));
    for (let i = 0; i < 4; i++) red.push(sh(MAN, -L / 2 + 0.66 * L - 0.6 + 0.4 * i, y0 + 0.25, 1.1));
    red.push(sh([[-0.9, 0.22], [0.9, 0.22], [0.9, 0.28], [-0.9, 0.28]], -L / 2 + 0.66 * L, y0 + 0.25, 1));
    for (let i = 0; i < 4; i++) red.push(sh(HORSE, -L / 2 + 0.82 * L - 1.2 + 0.8 * i, y0, 1.15), sh(RIDER, -L / 2 + 0.82 * L - 1.2 + 0.8 * i, y0, 1.15));
    for (let i = 0; i < 4; i++) plain.push(sh(MAN, -L / 2 + 0.92 * L + i * 0.35, y0, 1.25));
    part(sg, merge(plain), { pal: 'dark', tone: 'hi', name: "Sosok, kuda, dan kapal bersulam (wol, jahitan baring dan tambatan)", pos: [0, 0, 0.04] });
    for (let i = 0; i < 40; i++) part(sg, box(0.12, 0.06, 0.03, 0.005), { pal: 'dark', name: "Keterangan Latin (“HIC …”, di sini …)", pos: [-L / 2 + 0.5 + i * 0.6, H / 2 - 0.4, 0.04] });
    const bg = A('borders', "Bingkai tepi", "hewan, dongeng, dan dalam pertempuran, orang-orang yang tewas");
    strip.add(bg);
    for (const sy of [-1, 1]) part(bg, box(L, 0.25, 0.08, 0.01), { pal: 'blue', name: "Bingkai tepi", pos: [0, sy * (H / 2 - 0.13), 0.04] });
    const beasts = []; for (let i = 0; i < 48; i++) beasts.push(sh(HORSE, -L / 2 + 0.3 + i * 0.5, 0, 0.32, i % 2 ? 1 : -1).translate(0, (i % 4 < 2 ? 1 : -1) * (H / 2 - 0.13) - 0.06, 0));
    part(bg, merge(beasts), { pal: 'blue', tone: 'hi', name: "Binatang dan dongeng di pinggiran", pos: [0, 0, 0.08] });
    const cg = A('scenes', "Adegan", "dari sumpah Harold hingga Pertempuran Hastings, dengan keterangan berbahasa Latin");
    strip.add(cg);
    part(cg, merge(red), { pal: 'red', tone: 'hi', name: "Adegan: komet Halley, Santapan Pertama, serangan pasukan berkuda", pos: [0, 0, 0.05] });
    const SCN = [[0.45, "Komet Halley"], [0.66, "Santapan pertama"], [0.82, "Serangan kavaleri"]];
    labels.push(...SCN.map(([f, nm]) => mark(nm, () => strip.localToWorld(T1.set(-L / 2 + f * L, H / 2 + 0.3, 0)).clone())));
    ups.push(s => { strip.position.set(X + L / 2 - 6 - (L - 12) * sweep(M.U(s, 'bayeux')), 1.4, 0); strip.updateMatrixWorld(true); });
  }

  // ---------- 3.3 the Pazzi Chapel: a dome on pendentives over a square, grey stone ordering white walls ----------
  {
    SC = 'pazzi';
    // Santa Croce, Florence: a hall about 18 × 11 m, a square centre under a ribbed dome on pendentives (twelve ribs, a
    // ring of round windows, a lantern), barrel-vaulted arms either side, a small domed altar chapel (scarsella) behind;
    // in front a portico of six Corinthian columns, an arch in the middle, an attic above
    const X = ST.pazzi, s = 1.7, H = 2.6, Wz = 2 * s, Lx = Wz * 18 / 11;
    ground(root, { at: [X, 0, 0.6], w: 10, d: 8, name: "Tanah" });
    const hg = A('hall', "Aula", "sebuah persegi panjang: pusat berbentuk bujur sangkar, lengan berkubah tong di kedua sisi");
    part(hg, box(Lx, H, 0.2, 0.01), { pal: 'paper', name: "Dinding belakang (plester putih)", pos: [X, H / 2, -Wz / 2] });
    for (const sx of [-1, 1]) { part(hg, box(0.2, H, Wz, 0.01), { pal: 'paper', name: "Dinding ujung", pos: [X + sx * Lx / 2, H / 2, 0] }); vault(hg, { at: [X + sx * (s + (Lx / 2 - s) / 2), H, 0], w: Wz, len: Lx / 2 - s, name: "Kubah tong" }).rotation.y = Math.PI / 2; }
    for (const sx of [-1, 1]) arch(hg, { at: [X + sx * s, H, 0], w: Wz, h: s, t: 0.25, d: 0.3, name: "Lengkung yang membingkai bujur sangkar" }).rotation.y = Math.PI / 2;
    pendentives(hg, { at: [X, H, 0], s, pal: 'paper', name: "Pendentif" });
    // the scarsella behind the back wall: a small square altar chapel with its own little dome
    part(hg, box(1.4, H, 1.2, 0.02), { pal: 'paper', name: "Scarsella (kapel altar)", pos: [X, H / 2, -Wz / 2 - 0.7], mat: shadeMat('paper', { opacity: 0.5 }) });
    dome(hg, { at: [X, H, -Wz / 2 - 0.7], r: 0.6, k: 0.8, name: "Kubah scarsella" });
    const pg = A('pilasters', "Pietra serena", "pilaster dan bingkai profil dari batu abu-abu yang menandai geometri");
    for (let i = 0; i < 8; i++) part(pg, box(0.18, H, 0.06, 0.01), { pal: 'dark', name: "Pilaster (pietra serena)", pos: [X - Lx / 2 + 0.4 + i * (Lx - 0.8) / 7, H / 2, -Wz / 2 + 0.13] });
    part(pg, box(Lx, 0.2, 0.08, 0.01), { pal: 'dark', name: "Entablatur (pietra serena)", pos: [X, H - 0.1, -Wz / 2 + 0.14] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(s, 0.05, 6, 24, Math.PI).rotateY(Math.PI / 2), { pal: 'dark', name: "Profil lengkung (pietra serena)", pos: [X + sx * s, H, 0] });
    // the portico: six columns, the central bay arched, an attic above, a small dome over the middle bay
    const portico = new THREE.Group(); hg.add(portico); const pz = Wz / 2 + 1.0;
    for (const x of [-2.6, -1.85, -0.75, 0.75, 1.85, 2.6]) column(portico, { at: [X + x, 0, pz], h: H * 0.85, r: 0.09, order: 'corinthian', name: "Kolom serambi (Korintus)" });
    part(portico, box(5.6, 0.9, 0.3, 0.02), { pal: 'paper', name: "Attik di atas serambi (panel pietra serena)", pos: [X, H * 0.85 + 0.45, pz], mat: shadeMat('paper', { opacity: 0.3 }) });
    part(portico, box(5.6, 0.1, 1.2, 0.01), { pal: 'base', name: "Atap serambi", pos: [X, H * 0.85 + 0.95, pz - 0.5], mat: shadeMat('base', { opacity: 0.35 }) });
    arch(portico, { at: [X, H * 0.85 - 0.2, pz], w: 1.4, h: 0.9, t: 0.12, d: 0.32, name: "Lengkung tengah serambi" });
    const rg = A('roundels', "Medali bundar", "terakota berglasir karya Luca della Robbia: Para Penginjil dan Rasul");
    for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2; part(rg, new THREE.TorusGeometry(0.28, 0.05, 8, 24), { pal: 'blue', name: "Medali bundar seorang Penginjil", pos: [X + 1.35 * Math.cos(a), H + 0.6, 1.35 * Math.sin(a)], rot: [-Math.PI / 4, -a + Math.PI / 2, 0] }); }
    for (let i = 0; i < 5; i++) part(rg, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'blue', name: "Medali bundar seorang Rasul", pos: [X - Lx / 2 + 0.8 + i * (Lx - 1.6) / 4, H - 0.7, -Wz / 2 + 0.15] });
    const dg = A('dome', "Kubah", "berrusuk, di atas cincin jendela, di atas bujur sangkar");
    const dgrp = new THREE.Group(); dg.add(dgrp); drum(dgrp, { at: [X, H + s, 0], r: s, h: 0.35, pal: 'red', name: "Cincin dengan jendela bundar" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(0.06, 0.02, 6, 10), { pal: 'paper', name: "Jendela bundar (oculus)", pos: [X + (s + 0.01) * Math.sin(a + 0.26), H + s + 0.18, (s + 0.01) * Math.cos(a + 0.26)], rot: [0, a + 0.26, 0] }); }
    dome(dgrp, { at: [X, H + s + 0.35, 0], r: s, k: 0.75, pal: 'red', name: "Kubah" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(s + 0.02, 0.035, 6, 20, Math.PI / 2).scale(1, 0.75, 1).rotateY(-a), { pal: 'red', tone: 'hi', name: "Rusuk (dua belas, kubah payung)", pos: [X, H + s + 0.35, 0] }); }
    part(dgrp, cyl(0.25, 0.45, 12), { pal: 'paper', name: "Lentera", pos: [X, H + s + 0.35 + 0.75 * s + 0.2, 0] });
    labels.push(mark('dome', () => V(X, H + 2 * s + 0.9 + dgrp.position.y, 0)), mark("pietra serena", () => V(X - Lx / 2 - 0.4, H, -Wz / 2), 'axis'), mark('roundels', () => V(X + 2.6, H + 1.2, 0.8), 'axis'), mark('portico', () => V(X - 2.6, H + 1.4, pz), 'axis'));
    ups.push(s0 => { dgrp.position.y = 2.6 * bump(0.25, 0.8, M.U(s0, 'pazzi'), 0.15); });
  }

  // ---------- 3.3 the School of Athens: orthogonals drawn in to a vanishing point between Plato and Aristotle ----------
  {
    SC = 'athens';
    // Stanza della Segnatura, about 5 × 7.7 m, a lunette: three coffered barrel vaults receding under a dome, statues of
    // Apollo (left) and Athena (right) in niches; Plato and Aristotle at the top of the steps in the centre, groups to
    // either side; on the steps Diogenes sprawls, in front Heraclitus leans on a block, Pythagoras writes at the lower
    // left, Euclid bends over a slate at the lower right
    const X = ST.athens, pan = easel(root, X, { w: 5.4, h: 3.6, name: "Dinding (fresko)" });
    const pg = A('athens', W(76).title, `${W(76).artist} · ${W(76).date}`);
    outline(pg, pan, [...circ([0.5, 0.62], 0.5, 0.38, 20, 0, Math.PI), [0, 0.03], [1, 0.03]], { pal: 'ink', name: "Bingkai lengkung lunet", r: 0.016 });
    for (const k of [0, 1, 2]) { const w = 0.36 - 0.11 * k, b = 0.36 + 0.06 * k, t = 0.92 - 0.12 * k; outline(pg, pan, [[0.5 - w, b], [0.5 - w, t - w * 0.6], ...circ([0.5, t - w * 0.6], w, w * 0.6, 10, Math.PI, 0).slice(1, -1), [0.5 + w, t - w * 0.6], [0.5 + w, b]], { pal: 'ink', name: "Lengkung berkoffer (kubah tong seperti Santo Petrus karya Bramante)", r: 0.012 }); }
    for (const [u, nm] of [[0.1, "Patung Apollo, dalam relung"], [0.9, "Patung Athena, dalam relung"]]) { cell(pg, pan, [u - 0.04, 0.4, u + 0.04, 0.68], { pal: 'base', name: "Relung", lift: 0.04 }); fig(pg, pan, [u, 0.42], 0.22, { pose: 'nude', pal: 'dark', name: nm, lift: 0.06 }); }
    cell(pg, pan, [0.03, 0.27, 0.97, 0.34], { pal: 'base', name: "Langkah-langkahnya", lift: 0.04 });
    for (let i = 0; i < 16; i++) { const u = 0.12 + 0.05 * i + (i > 7 ? 0.06 : 0); if (Math.abs(u - 0.5) < 0.05) continue; fig(pg, pan, [u, 0.34], 0.17 + 0.02 * (i % 2), { lean: (i % 3 - 1) * 0.15, pal: 'dark', name: i < 8 ? "Seorang filsuf (kelompok Sokrates, di kiri)" : "Seorang filsuf (di kanan)", lift: 0.06 }); }
    fig(pg, pan, [0.385, 0.27], 0.2, { pose: 'sit', flip: true, w: 1.2, pal: 'ink', name: "Herakleitos (potret Michelangelo), bersandar pada sebuah balok", lift: 0.08 });
    fig(pg, pan, [0.6, 0.29], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.1, pal: 'dark', name: "Diogenes, berbaring di tangga", lift: 0.08 });
    for (const [u, pose, nm] of [[0.13, 'sit', "Pythagoras, menulis dalam sebuah buku"], [0.2, 'stand', "Hypatia (?) dan lainnya di sekeliling Pythagoras"], [0.26, 'stand', "Seorang pengikut Pythagoras"], [0.72, 'kneel', "Euklides (potret Bramante), membungkuk di atas sebuah papan tulis"], [0.79, 'kneel', "Murid-murid memperhatikan Euklides"], [0.86, 'stand', "Ptolemeus dan Zoroaster, dengan bola dunia; Raphael di tepi"]]) fig(pg, pan, [u, 0.04], pose === 'stand' ? 0.22 : 0.18, { pose, pal: 'dark', name: nm, lift: 0.06 });
    fig(pg, pan, [0.478, 0.34], 0.19, { pal: 'base', name: "Plato (potret Leonardo), memegang Timaeus", lift: 0.08 });
    fig(pg, pan, [0.522, 0.34], 0.19, { pal: 'base', name: "Aristoteles, memegang Etika", lift: 0.08 });
    const vg = A('vp', "Perspektif satu titik", "setiap garis yang menjauh bertemu di antara kedua filsuf");
    const VP = [0.5, 0.42], from = [[0, 0.05], [0, 0.6], [0, 0.95], [1, 0.05], [1, 0.6], [1, 0.95], [0.2, 0], [0.8, 0]];
    const gs = from.map(a => ({ a, g: guide(vg, pan, a, a, { pal: 'red', name: "Ortogonal", r: 0.018, lift: 0.16 }) }));
    pt(vg, pan, VP, { name: "Titik hilang", r: 0.06 });
    const gg = A('gestures', "Plato dan Aristoteles", "Plato menunjuk ke atas pada yang ideal; Aristoteles menahan tangannya mendatar di atas dunia");
    guide(gg, pan, [0.475, 0.48], [0.47, 0.6], { pal: 'blue', name: "Plato menunjuk ke atas", r: 0.025, lift: 0.18 }); guide(gg, pan, [0.525, 0.46], [0.58, 0.45], { pal: 'blue', name: "Tangan Aristoteles, mendatar", r: 0.025, lift: 0.18 });
    labels.push(mark("titik hilang", () => pan.P(0.5, 0.2, 0.3)), mark("Plato · Aristoteles", () => pan.P(0.5, 0.66, 0.3), 'axis'), mark("Herakleitos", () => pan.P(0.38, 0.0, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'athens'), k = smooth(0.05, 0.45, u) * (1 - smooth(0.88, 0.98, u)); for (const { a, g } of gs) g.set(a, [a[0] + (VP[0] - a[0]) * k + 1e-3, a[1] + (VP[1] - a[1]) * k]); });
  }

  // ---------- 3.3 Venus of Urbino: a reclining diagonal, a room split in two, a gaze straight at us ----------
  {
    SC = 'urbino';
    // Uffizi, about 119 × 165 cm: Venus on a couch across the lower half, head at the left, roses in her right hand, a
    // little dog asleep at her feet; a dark green curtain behind the left half; the right half opens into a room with a
    // tiled floor, a maid standing and a girl kneeling at a cassone, a window with a myrtle at the back
    const X = ST.urbino, pan = easel(root, X, { w: 5, h: 3.6, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('urbino', W(80).title, `${W(80).artist} · ${W(80).date}`);
    cell(pg, pan, [0.02, 0.38, 0.5, 0.98], { pal: 'ink', tone: 'mid', name: "Tirai hijau tua di belakangnya", lift: 0.04 });
    sil(pg, pan, [[0.5, 0.38], [0.98, 0.38], [0.98, 0.5], [0.5, 0.6]], { pal: 'base', tone: 'mid', name: "Lantai berubin, dalam perspektif", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.82, 0.62, 0.95, 0.95], { pal: 'paper', name: "Jendela di belakang, tanaman mirtus di ambang jendela (kesetiaan dalam cinta)", lift: 0.04 });
    cell(pg, pan, [0.03, 0.04, 0.97, 0.3], { pal: 'dark', tone: 'mid', name: "Dipan: kasur merah", lift: 0.04 });
    sil(pg, pan, [[0.03, 0.26], [0.97, 0.26], [0.97, 0.36], [0.6, 0.38], [0.2, 0.44], [0.08, 0.5], [0.03, 0.46]], { pal: 'paper', name: "Seprai dan bantal putih", lift: 0.07 });
    fig(pg, pan, [0.82, 0.34], 0.66, { pose: 'nude', rot: Math.PI / 2 - 0.18, w: 1.1, pal: 'dark', name: "Venus, berbaring, menatap lurus ke depan", lift: 0.1 });
    sil(pg, pan, circ([0.83, 0.39], 0.035, 0.025, 10), { pal: 'dark', name: "Anjing kecil yang tertidur (kesetiaan)", lift: 0.13 });
    disc(pg, pan, [0.24, 0.42], 0.025, { pal: 'dark', name: "Mawar di tangannya", lift: 0.14 });
    const rg = A('room', "Ruangan di baliknya", "dua pelayan di dekat cassone (peti pernikahan)");
    fig(rg, pan, [0.67, 0.5], 0.3, { pal: 'blue', name: "Pelayan, berdiri", lift: 0.05 });
    fig(rg, pan, [0.77, 0.48], 0.2, { pose: 'kneel', pal: 'blue', name: "Gadis berlutut di depan cassone (peti pernikahan)", lift: 0.05 });
    cell(rg, pan, [0.72, 0.46, 0.86, 0.52], { pal: 'blue', tone: 'hi', name: "Cassone (peti pernikahan)", lift: 0.05 });
    const vg = A('pose', "Pose", "diagonal panjang dari kepala hingga kaki; ia menatap lurus ke depan");
    guide(vg, pan, [0.16, 0.54], [0.85, 0.35], { pal: 'red', name: "Diagonal tubuh yang berbaring", lift: 0.2 });
    guide(vg, pan, [0.5, 0.38], [0.5, 0.98], { pal: 'ink', name: "Tepi tirai, yang membelah lukisan", r: 0.015, lift: 0.12 });
    const gz = rod(vg, { r: 0.03, pal: 'red', name: "Tatapannya, keluar ke arah penonton" });
    labels.push(mark('diagonal', () => pan.P(0.5, 0.62, 0.3)), mark('maids', () => pan.P(0.73, 0.88, 0.2), 'axis'));
    ups.push(s => { const k = bump(0.15, 0.9, M.U(s, 'urbino'), 0.2); setRod(gz, pan.P(0.15, 0.56, 0.2), pan.P(0.15, 0.56, 0.2 + 4 * k)); gz.visible = k > 0.01; });
  }

  // ---------- 3.3 the Calling of Saint Matthew: a beam of light across a dark room, Christ's hand under it ----------
  {
    SC = 'matthew';
    // Contarelli Chapel, about 322 × 340 cm: a bare dark wall with one shuttered window; at the left a table, five men in
    // modern dress counting money (a youth bent over the coins, an old man with spectacles, bearded Matthew pointing to
    // himself, a boy with his back to us, a swordsman turning); at the right Christ, half hidden by Peter, reaching out;
    // a beam of light slanting in from the upper right above his hand
    const X = ST.matthew, pan = easel(root, X, { w: 4.4, h: 4.2, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('matthew', W(85).title, `${W(85).artist} · ${W(85).date}`);
    cell(pg, pan, [0.02, 0.02, 0.98, 0.98], { pal: 'dark', tone: 'lo', name: "Dinding gelap (tenebrisme)", d: 0.01, lift: 0.03 });
    cell(pg, pan, [0.36, 0.62, 0.66, 0.9], { pal: 'base', tone: 'mid', name: "Jendela, kaca kertas berminyaknya gelap", lift: 0.05, d: 0.02 });
    guide(pg, pan, [0.51, 0.62], [0.51, 0.9], { pal: 'ink', name: "Bingkai jendela", r: 0.012, lift: 0.08 }); guide(pg, pan, [0.36, 0.76], [0.66, 0.76], { pal: 'ink', name: "Bingkai jendela", r: 0.012, lift: 0.08 });
    cell(pg, pan, [0.04, 0.2, 0.56, 0.3], { pal: 'base', name: "Meja, dengan koin di atasnya", lift: 0.06 });
    for (const [u, v, h, o, nm] of [[0.08, 0.28, 0.26, { pose: 'sit', lean: 0.25 }, "Seorang pemuda membungkuk di atas koin"], [0.17, 0.3, 0.36, {}, "Seorang lelaki tua berkacamata"], [0.29, 0.28, 0.32, { pose: 'sit' }, "Matius (berjenggot), menunjuk dirinya sendiri"], [0.37, 0.06, 0.3, { pose: 'back' }, "Seorang anak laki-laki di bangku, membelakangi kita"], [0.47, 0.28, 0.3, { pose: 'sit', flip: true }, "Seorang pemuda dengan pedang, berbalik ke arah Kristus"]])
      fig(pg, pan, [u, v], h, { ...o, pal: 'paper', name: nm, lift: 0.08 });
    const cg = A('christ', "Kristus dan Petrus", "di sebelah kanan, setengah tersembunyi; tangan Kristus terulur seperti tangan Adam di langit-langit Sistina");
    fig(cg, pan, [0.82, 0.04], 0.66, { flip: true, w: 0.9, pal: 'base', name: "Kristus, bertelanjang kaki, halo tipis", lift: 0.06 });
    ring(cg, pan, [0.81, 0.66], 0.03, 0.012, { pal: 'paper', name: "Lingkaran cahaya", r: 0.008, lift: 0.1 }, 12);
    fig(cg, pan, [0.71, 0.03], 0.5, { pose: 'back', w: 0.9, pal: 'paper', name: "Petrus, setengah membelakangi kita", lift: 0.1 });
    guide(cg, pan, [0.78, 0.56], [0.6, 0.6], { pal: 'blue', name: "tangan Kristus yang menunjuk", r: 0.03, lift: 0.18 });
    const lg = A('light', "Berkas cahaya", "dari kanan atas, arah jendela kapel yang sebenarnya");
    const bm = guide(lg, pan, [0.98, 0.95], [0.98, 0.95], { pal: 'red', name: "Berkas cahaya", r: 0.08, lift: 0.2 });
    labels.push(mark('light', () => pan.P(0.85, 1.03, 0.3)), mark("Matius", () => pan.P(0.29, 0.66, 0.3), 'axis'), mark("Kristus", () => pan.P(0.85, 0.76, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.05, 0.45, M.U(s, 'matthew')) * (1 - smooth(0.88, 0.98, M.U(s, 'matthew'))); bm.set([0.98, 0.95], [0.98 - 0.7 * k, 0.95 - 0.45 * k]); });
  }

  // ---------- 3.3 Rembrandt's etching: a needle through the ground, acid biting the lines, the print reversed ----------
  {
    SC = 'rembrandt';
    // Self-Portrait with Saskia, 1636, about 10.4 × 9.5 cm: Rembrandt in the foreground at the left in a soft beret with a
    // plume, looking out, drawing at a table; Saskia smaller, seated behind him at the right. The plate is drawn as it
    // must be, reversed; the print turns it round.
    const X = ST.rembrandt;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "Meja kerja" });
    const pg = A('plate', "Pelat tembaga", "dilapisi lapisan tahan asam");
    const pan = panel(pg, { at: [X - 1.4, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'dark', name: "Pelat tembaga di bawah lapisannya", flat: true }); pan.group.updateMatrixWorld(true);
    // the drawing, as strokes in plate coordinates (mirrored, as the etcher draws it): beret and plume, face, shoulders,
    // the drawing hand, the table edge; Saskia's head, veil and shoulders behind
    const poly = (pts, close) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]).slice(0, close ? pts.length : pts.length - 1);
    const mir = ([u, v]) => [1 - u, v], ov = (c, r, s, n = 8) => circ(c, r, s, n);
    const R = [
      ...poly([[0.52, 0.78], [0.64, 0.86], [0.8, 0.86], [0.88, 0.8], [0.8, 0.76], [0.6, 0.75]], true),
      ...poly([[0.66, 0.86], [0.6, 0.95], [0.54, 0.93]]),
      ...poly(ov([0.7, 0.66], 0.08, 0.1), true),
      ...poly([[0.5, 0.2], [0.55, 0.45], [0.62, 0.54], [0.78, 0.54], [0.9, 0.42], [0.95, 0.2]]),
      ...poly([[0.55, 0.32], [0.45, 0.26], [0.36, 0.24]]),
      ...poly([[0.05, 0.18], [0.95, 0.18]]),
      ...poly(ov([0.3, 0.6], 0.05, 0.065), true),
      ...poly([[0.22, 0.66], [0.3, 0.74], [0.38, 0.66]]),
      ...poly([[0.2, 0.3], [0.22, 0.48], [0.3, 0.52], [0.38, 0.48], [0.4, 0.3]]),
    ];
    const S = R.map(([a, b]) => [mir(a), mir(b)]);
    const lg = A('lines', "Garis yang digores menembus lapisan", "Rembrandt menggambar di meja, Saskia di belakangnya");
    const st = S.map(([a, b]) => ({ a, b, g: guide(lg, pan, a, a, { pal: 'red', name: "Garis yang digambar dengan jarum", r: 0.018, lift: 0.02 }) }));
    const needle = rod(pg, { r: 0.025, pal: 'ink', name: "Jarum etsa" });
    const ag = A('acid', "Rendaman asam", "asam menggigit tembaga hanya di tempat jarum memotong lapisan");
    const acid = part(ag, box(2.8, 0.3, 2.6, 0.03), { pal: 'blue', name: "Rendaman asam", mat: shadeMat('blue', { opacity: 0.4 }) }); acid.userData.home = null;
    const prg = A('print', "Cetakan", "diberi tinta, dilap, ditekan ke kertas lembap: gambar keluar terbalik");
    const pr = panel(prg, { at: [X + 1.6, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'board', name: "Kertas", flat: true }); pr.group.updateMatrixWorld(true);
    const ps = R.map(([a, b]) => guide(prg, pr, a, b, { pal: 'ink', name: "Garis cetakan (terbalik: Rembrandt di sebelah kiri)", r: 0.018, lift: 0.02 }));
    labels.push(mark('plate', () => pan.P(0.5, -0.1, 0.5), 'axis'), mark("cetakan (terbalik)", () => pr.P(0.5, -0.1, 0.5), 'axis'), mark('needle', () => needle.position.clone().add(V(0, 0.6, 0))));
    ups.push(s => {
      const u = M.U(s, 'rembrandt'), f = S.length * smooth(0.03, 0.5, u), out = 1 - smooth(0.93, 0.99, u);
      let tip = st[0].a;
      st.forEach(({ a, b, g }, i) => { const t = Math.min(Math.max(f - i, 0), 1) * out; const e = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; g.set(a, [e[0] + 1e-4, e[1]]); g.visible = t > 0.01; if (f > i) tip = e; });
      const p = pan.P(...tip, 0.02); setRod(needle, p, p.clone().add(V(0.3, 1.2, 0.3))); needle.visible = u < 0.52;
      const b = bump(0.55, 0.8, u, 0.06); acid.position.set(X - 1.4, 0.15, 0); grow(acid, b);
      const pk = smooth(0.82, 0.88, u) * out; ps.forEach(g => g.visible = pk > 0.5);
    });
  }

  // ---------- 3.3 the biombo: a folding screen opening and closing, battle on the front, a hunt on the back ----------
  {
    SC = 'biombo';
    // Brooklyn Museum, about 230 × 275 cm: the Japanese folding screen (byōbu) made in New Spain. Front: the siege of
    // Belgrade, the walled city on its hill across the top, the Danube, Imperial troops and cannon below; back: a hunt,
    // riders and dogs in a landscape; borders of flowers; the scenes set with mother-of-pearl (enconchado)
    const X = ST.biombo, n = 6, lw = 1, lh = 3.2;
    ground(root, { at: [X, 0, 0], w: 10, d: 6, name: "Lantai" });
    const g0 = new THREE.Group(); g0.position.set(X, 0, 0); root.add(g0);
    const sg = A('screen', "Sebuah biombo (layar lipat)", "byōbu Jepang, dibuat di Meksiko: cat minyak di atas kayu dengan mutiara");
    g0.add(sg);
    const leaves = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); sg.add(g);
      const P = (nm, pal, x, y, w, h, z = 0.06) => part(g, box(w, h, 0.02, 0.005), { pal, name: nm, pos: [x, y, z] }).userData.home = null;
      part(g, box(lw, lh, 0.08, 0.01), { pal: 'paper', name: "Daun layar", pos: [lw / 2, lh / 2 + 0.05, 0] }).userData.home = null;
      P("Depan: Pengepungan Beograd (1688)", 'red', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, 0.05);
      P("Beograd: kota berbenteng di atas bukitnya", 'paper', lw / 2, lh - 0.55, lw - 0.16, 0.35, 0.07);
      for (let k = 0; k < 2; k++) P("Menara tembok kota", 'paper', 0.25 + 0.5 * k, lh - 0.3, 0.12, 0.25, 0.07);
      P("Sungai Danube", 'board', lw / 2, lh - 1.0, lw - 0.16, 0.12, 0.07);
      for (let k = 0; k < 3; k++) { P("Tentara dan meriam kekaisaran", 'ink', 0.2 + 0.3 * k, 0.9 + 0.5 * ((i + k) % 3), 0.1, 0.22, 0.07); P("Tentara dan meriam kekaisaran", 'ink', 0.25 + 0.3 * k, 1.05 + 0.5 * ((i + k + 1) % 3), 0.18, 0.08, 0.07); }
      P("Belakang: adegan perburuan", 'blue', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, -0.05);
      for (let k = 0; k < 2; k++) P("Seorang penunggang kuda dan anjing pemburu dalam perburuan", 'paper', 0.3 + 0.4 * k, 1 + 0.8 * ((i + k) % 2), 0.28, 0.14, -0.07);
      P("Pinggiran bunga-bunga", 'base', lw / 2, 0.25, lw - 0.06, 0.1, 0.06); P("Pinggiran bunga-bunga", 'base', lw / 2, lh - 0.05, lw - 0.06, 0.1, 0.06);
      for (let k = 0; k < 4; k++) part(g, cyl(0.05, 0.02, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', name: "Tatahan mutiara (enconchado)", pos: [0.15 + 0.7 * rand(), 0.5 + 2.4 * rand(), 0.08] }).userData.home = null;
      return g;
    });
    labels.push(mark("depan: pertempuran", () => V(X, lh + 0.8, 1)), mark("belakang: perburuan", () => V(X + 2, lh + 0.6, -1), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'biombo'), th = 0.25 + 0.9 * bump(0.15, 0.5, u, 0.12), pts = [V(0, 0, 0)];
      for (let i = 0; i < n; i++) { const a = i % 2 ? th : -th; leaves[i].rotation.y = a; pts.push(pts[i].clone().add(V(lw * Math.cos(a), 0, -lw * Math.sin(a)))); }
      const c = pts[n].clone().multiplyScalar(0.5); leaves.forEach((g, i) => g.position.copy(pts[i]).sub(c));
      g0.rotation.y = Math.PI * bump(0.55, 0.95, u, 0.12);
    });
  }

  // ---------- 3.4 the Sinai icon: angels look up to God's hand, saints look at us, Mary looks away ----------
  {
    SC = 'theotokos';
    // Saint Catherine's, Sinai, about 68.5 × 49.7 cm: Mary enthroned at the centre, the child on her lap, a red cushion
    // on a jewelled throne; Saint Theodore (bearded) at the left and Saint George at the right, standing, each holding a
    // cross; behind, two angels turned up toward the hand of God reaching down in a beam of light; a shallow niche
    const X = ST.theotokos, pan = easel(root, X, { w: 2.8, h: 3.9, name: "Panel kayu (enkaustik)" });
    const ig = A('icon', W(54).title, `enkaustik di atas kayu · ${W(54).date}`);
    sil(ig, pan, [...circ([0.5, 0.62], 0.42, 0.3, 16, 0, Math.PI), [0.08, 0.04], [0.92, 0.04]], { pal: 'base', tone: 'mid', name: "Relung dangkal (eksedra) di belakang para sosok", lift: 0.02, d: 0.01 });
    cell(ig, pan, [0.33, 0.06, 0.67, 0.5], { pal: 'dark', name: "Takhta bertatahkan permata", lift: 0.05 });
    fig(ig, pan, [0.5, 0.08], 0.68, { pose: 'sit', w: 1.3, pal: 'ink', name: "Sang Perawan, bertakhta (Theotokos, “Pembawa Allah”)", lift: 0.08 });
    disc(ig, pan, [0.5, 0.61], 0.09, { pal: 'base', tone: 'hi', name: "Halo Maria", lift: 0.06 });
    fig(ig, pan, [0.5, 0.3], 0.22, { pose: 'sit', pal: 'base', name: "Anak Kristus di pangkuannya, memberkati", lift: 0.12 });
    for (const [u, nm] of [[0.17, "Santo Theodore (berjenggot, santo prajurit), memegang salib"], [0.83, "Santo George (santo prajurit), memegang salib"]]) {
      fig(ig, pan, [u, 0.03], 0.7, { w: 0.75, pal: 'dark', name: nm, lift: 0.07 });
      disc(ig, pan, [u, 0.67], 0.065, { pal: 'base', tone: 'hi', name: "Lingkaran cahaya", lift: 0.05 });
      guide(ig, pan, [u + 0.03, 0.4], [u + 0.03, 0.52], { pal: 'ink', name: "Salib martir", r: 0.01, lift: 0.14 });
    }
    for (const u of [0.31, 0.69]) { fig(ig, pan, [u, 0.68], 0.22, { lean: u < 0.5 ? 0.25 : -0.25, w: 0.9, pal: 'paper', name: "Malaikat, menengadah (tembus pandang, halus)", lift: 0.06 }); disc(ig, pan, [u + (u < 0.5 ? 0.04 : -0.04), 0.88], 0.05, { pal: 'base', name: "Lingkaran cahaya", lift: 0.05 }); }
    sil(ig, pan, [[0.47, 0.98], [0.53, 0.98], [0.52, 0.93], [0.48, 0.93]], { pal: 'ink', name: "Tangan Allah", lift: 0.08 });
    guide(ig, pan, [0.5, 0.93], [0.5, 0.75], { pal: 'paper', name: "Berkas cahaya dari tangan Allah", r: 0.02, lift: 0.1 });
    const gg = A('gazes', "Tatapan para malaikat", "ke atas, ke tangan Allah");
    const gs = [[0.31, 0.86], [0.69, 0.86]].map(a => ({ a, g: guide(gg, pan, a, a, { pal: 'red', name: "Tatapan seorang malaikat, ke atas ke tangan Allah", r: 0.02, lift: 0.16 }) }));
    const mg = A('mary', "Tatapan Maria", "bukan pada sang anak, bukan pada kita: ke samping");
    const mgz = guide(mg, pan, [0.5, 0.62], [0.5, 0.62], { pal: 'blue', name: "Tatapan Maria ke samping", r: 0.02, lift: 0.16 });
    const saints = [0.17, 0.83].map(u => rod(ig, { r: 0.02, pal: 'ink', name: "Tatapan seorang santo, lurus ke penonton" }));
    labels.push(mark("tangan Allah", () => pan.P(0.5, 1.03, 0.3), 'axis'), mark("malaikat menengadah", () => pan.P(0.5, 0.86, 0.3)), mark("Maria menatap ke samping", () => pan.P(0.2, 0.6, 0.4), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'theotokos'), a = smooth(0.05, 0.3, u), b = smooth(0.35, 0.6, u), c = smooth(0.6, 0.85, u), o = 1 - smooth(0.92, 0.99, u);
      gs.forEach(({ a: p, g }) => g.set(p, [p[0] + (0.5 - p[0]) * a * o + 1e-3, p[1] + (0.95 - p[1]) * a * o]));
      mgz.set([0.5, 0.62], [0.5 - 0.22 * b * o - 1e-3, 0.62 - 0.04 * b * o]);
      [0.17, 0.83].forEach((x, i) => { setRod(saints[i], pan.P(x, 0.66, 0.16), pan.P(x, 0.66, 0.16 + 3 * c * o)); saints[i].visible = c * o > 0.01; });
    });
  }

  // ---------- 3.4 Sainte-Foy at Conques: a pilgrimage church whose aisles and ambulatory let crowds circle the relics ----------
  {
    SC = 'conques';
    const X = ST.conques, h = 0.9;
    ground(root, { at: [X, 0, 0.5], w: 12, d: 13, name: "Tanah" });
    const cg = A('church', "Denah ziarah", "nave dan lorong samping, transept, apsis yang dikelilingi ambulatorium");
    walls(cg, [[-1.8, 5], [-1.8, 1], [-4.2, 1], [-4.2, -1], [-1.8, -1], [-1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "Dinding luar" });
    walls(cg, [[1.8, 5], [1.8, 1], [4.2, 1], [4.2, -1], [1.8, -1], [1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "Dinding luar" });
    walls(cg, [[-1.8, 5], [1.8, 5]], { at: [X, 0, 0], h: h + 0.6, pal: 'paper', name: "Fasad barat (tympanum Penghakiman Terakhir di atas pintu)" });
    const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(cg, new THREE.CylinderGeometry(1.8, 1.8, h, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "Dinding ambulatorium", pos: [X, h / 2, -2.2], mat: am });
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "Pilar arkade nave (kubah tong di atas, galeri di atas lorong samping)", pos: [X + sx * 1, 0.8, 4.2 - i * 1.2] });
    for (let i = 0; i < 5; i++) { const a = Math.PI * (i + 0.5) / 5; part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "Pilar di sekeliling apsis", pos: [X + Math.cos(a), 0.8, -2.2 - Math.sin(a)] }); }
    const chg = A('chapels', "Kapel-kapel radial", "apsis kecil yang terbuka dari ambulatorium, masing-masing dengan altar dan relik");
    for (let i = 0; i < 3; i++) { const a = Math.PI / 4 + Math.PI / 4 * i; part(chg, new THREE.CylinderGeometry(0.6, 0.6, h, 16, 1, false, 0, TAU), { pal: 'paper', name: "Kapel radial", pos: [X - 2.3 * Math.cos(a), h / 2, -2.2 - 2.3 * Math.sin(a)] }); }
    for (const sx of [-1, 1]) part(chg, cyl(0.5, h, 16), { pal: 'paper', name: "Kapel pada transept", pos: [X + sx * 3, h / 2, -1.5] });
    // the towers: two at the west front, an octagonal lantern tower over the crossing (see-through, so the plan reads)
    for (const sx of [-1, 1]) { part(cg, box(1.1, 2.4, 1.1, 0.02), { pal: 'paper', name: "Menara barat", pos: [X + sx * 1.3, 1.2, 4.6], mat: shadeMat('paper', { opacity: 0.55 }) }); part(cg, new THREE.ConeGeometry(0.8, 0.9, 4).rotateY(Math.PI / 4), { pal: 'paper', name: "Atap menara barat", pos: [X + sx * 1.3, 2.85, 4.6] }); }
    part(cg, cyl(0.9, 2.2, 8), { pal: 'paper', name: "Menara persilangan (lentera segi delapan)", pos: [X, 1.1, 0], mat: shadeMat('paper', { opacity: 0.25 }) });
    part(cg, box(1.5, 0.08, 0.6, 0.01), { pal: 'dark', name: "Timpanon Penghakiman Terakhir di atas pintu barat", pos: [X, h + 0.35, 5.2] });
    const rg = A('reliquary', "Wadah relik Sainte Foy", "emas dan perak di atas inti kayu, bertatahkan permata");
    part(rg, box(0.6, 0.4, 0.6, 0.02), { pal: 'blue', name: "Altar", pos: [X, 0.2, -2.2] });
    const rq = mannequin(rg, { at: [X, 0.4, -2.2], s: 0.8, pal: 'blue', name: "Patung wadah relik" }); pose(rq, { sit: 1, armL: 0.6, armR: 0.6, foreL: 0.6, foreR: 0.6 });
    part(rg, box(0.5, 0.45, 0.4, 0.02), { pal: 'blue', name: "Takhta", pos: [X, 0.62, -2.35] });
    part(rq.neck, cyl(0.1, 0.08, 10), { pal: 'blue', tone: 'hi', name: "Mahkota, bertatahkan permata", pos: [0, 0.2 * rq.k, 0] }).userData.home = null;
    const pg = A('path', "Jalur para peziarah", "menyusuri satu lorong, mengelilingi ambulatorium melewati kapel-kapel, turun melalui lorong yang lain");
    const loop = [[-1.4, 4.6], [-1.4, -2.2], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - Math.PI * i / 8; return [1.4 * Math.cos(a), -2.2 - 1.4 * Math.sin(a)]; }), [1.4, -2.2], [1.4, 4.6]];
    const seg = loop.map((p, i) => Math.hypot(...[0, 1].map(j => loop[(i + 1) % loop.length][j] - p[j]))), tot = seg.reduce((a, b) => a + b);
    const at = d => { d = ((d % tot) + tot) % tot; for (let i = 0; i < loop.length; i++) { if (d <= seg[i]) { const p = loop[i], q = loop[(i + 1) % loop.length], t = d / seg[i]; return V(X + p[0] + (q[0] - p[0]) * t, 0.2, p[1] + (q[1] - p[1]) * t); } d -= seg[i]; } return V(X, 0.2, 0); };
    const pil = Array.from({ length: 8 }, () => { const d = dot(pg, { r: 0.13, pal: 'red', name: "Peziarah" }); d.userData.home = null; return d; });
    labels.push(mark('pilgrims', () => V(X - 1.4, 0.7, 3)), mark('reliquary', () => V(X, 1.6, -2.2), 'axis'), mark('ambulatory', () => V(X + 1.6, 1.2, -3.6), 'axis'), mark("kapel radial", () => V(X - 2.6, 1.3, -4.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'conques'); pil.forEach((d, i) => d.position.copy(at(tot * (u + i / 8)))); });
  }

  // ---------- 3.4 the Bibles moralisées: roundels in two columns, each Bible scene paired with its moral ----------
  {
    SC = 'bible';
    // the CED's two images, each from a different manuscript (both about 37.5 × 26 cm). Left, the dedication page
    // (Morgan Library M.240): under trefoil arches, Blanche of Castile and the young Louis IX enthroned above, a cleric
    // and a scribe at work below, the scribe's page already laid out in roundels. Right, an Apocalypse page: eight
    // roundels on gold in two columns, text beside each, each Bible scene above its moral
    const X = ST.bible, pan = easel(root, X + 1.8, { w: 3, h: 4.2, name: "Halaman vellum" });
    const dpan = easel(root, X - 1.8, { w: 3, h: 4.2, name: "Halaman perkamen (persembahan)" });
    const dg = A('dedication', "Halaman persembahan", "Blanche dari Kastilia dan Louis IX di atas; seorang rohaniwan dan seorang penyalin di bawah");
    cell(dg, dpan, [0.06, 0.04, 0.94, 0.96], { pal: 'dark', tone: 'lo', name: "Latar daun emas", lift: 0.04, d: 0.01 });
    for (const [v0, v1] of [[0.5, 0.95], [0.05, 0.5]]) for (const u of [0.28, 0.72]) { outline(dg, dpan, [[u - 0.2, v0 + 0.02], [u - 0.2, v1 - 0.12], ...circ([u, v1 - 0.12], 0.2, 0.1, 9, Math.PI, 0).slice(1, -1), [u + 0.2, v1 - 0.12], [u + 0.2, v0 + 0.02]], { pal: 'paper', name: "Lengkung trefoil di bawah kanopi bermenara", r: 0.012, lift: 0.08 }); }
    fig(dg, dpan, [0.28, 0.53], 0.34, { pose: 'sit', w: 1.3, pal: 'paper', name: "Blanche dari Kastilia, ibu suri, bertakhta", lift: 0.07 });
    fig(dg, dpan, [0.72, 0.53], 0.34, { pose: 'sit', flip: true, w: 1.3, pal: 'base', name: "Louis IX, raja muda, bermahkota", lift: 0.07 });
    fig(dg, dpan, [0.25, 0.08], 0.34, { pose: 'sit', w: 1.2, pal: 'paper', name: "Seorang rohaniwan, mengajar", lift: 0.07 });
    fig(dg, dpan, [0.66, 0.08], 0.3, { pose: 'sit', flip: true, pal: 'base', name: "Seorang penyalin di mejanya", lift: 0.07 });
    cell(dg, dpan, [0.76, 0.2, 0.9, 0.38], { pal: 'paper', name: "Halaman yang sedang ia buat: medalion dalam dua kolom", lift: 0.08 });
    for (const [u, v] of [[0.8, 0.33], [0.86, 0.33], [0.8, 0.25], [0.86, 0.25]]) disc(dg, dpan, [u, v], 0.025, { pal: 'dark', name: "Medalion (pada halaman penyalin)", lift: 0.11 });
    const pg = A('page', "Sebuah halaman Bible moralisée", "delapan bundaran, teks di samping masing-masing, latar emas");
    cell(pg, pan, [0.04, 0.03, 0.96, 0.97], { pal: 'base', tone: 'lo', name: "Latar daun emas", lift: 0.03, d: 0.01 });
    for (const u of [0.36, 0.84]) for (let r = 0; r < 4; r++) for (let l = 0; l < 4; l++) cell(pg, pan, [u - 0.08, 0.1 + r * 0.235 + l * 0.03, u + 0.08, 0.115 + r * 0.235 + l * 0.03], { pal: 'dark', tone: 'mid', name: "Teks: bagian Alkitab atau pesan moralnya", d: 0.01, lift: 0.05 });
    const bg = A('bible', "Adegan Alkitab", "bundaran atas dari setiap pasangan");
    const mg = A('moral', "Pesan moral", "bundaran bawah: apa yang diajarkan bagian itu");
    const R = []; for (const u of [0.17, 0.65]) for (let r = 0; r < 4; r++) {
      const v = 0.85 - r * 0.235, bib = r % 2 === 0;
      ring(bib ? bg : mg, pan, [u, v], 0.14, 0.1, { pal: bib ? 'red' : 'blue', name: bib ? "Bundaran: sebuah adegan Alkitab" : "Bundaran: pelajaran moralnya", r: 0.022, lift: 0.12 }, 18);
      const m = cell(pg, pan, [u - 0.1, v - 0.07, u + 0.1, v + 0.07], { pal: 'paper', name: "Bundaran berlukis" }); m.userData.home = null; R.push(m);
      for (const du of [-0.05, 0, 0.05]) fig(pg, pan, [u + du, v - 0.065], 0.11, { pal: 'dark', name: bib ? "Sosok-sosok Apokalips (penglihatan Santo Yohanes)" : "Sosok-sosok pesan moral: rohaniwan, raja, pendosa", lift: 0.1, d: 0.015 });
    }
    labels.push(mark("Alkitab", () => pan.P(-0.06, 0.85, 0.2)), mark('moral', () => pan.P(-0.06, 0.62, 0.2), 'axis'), mark("Blanche · Louis IX", () => dpan.P(0.5, 1.03, 0.2), 'axis'), mark('scribe', () => dpan.P(0.72, -0.04, 0.2), 'axis'));
    ups.push(s => { const f = 4 * M.U(s, 'bible'), p = Math.floor(f) % 4; R.forEach((m, i) => grow(m, Math.floor(i / 2) === p ? 1 : 0.6)); });
  }

  // ---------- 3.4 the Röttgen Pietà: Mary seated, the small, rigid body of Christ across her lap ----------
  {
    SC = 'rottgen';
    // Bonn, painted wood, about 88 cm: Mary on a bench, her cloak a heavy mass over her knees, her veiled head bent, face
    // twisted in grief; Christ's body shrunken and stiff across her lap, the head with its crown of thorns fallen back
    // at her right, the arms hanging, the ribs and the wounds swollen with blood
    const g0 = turntable(root, ST.rottgen), mg = A('mary', "Maria", `kayu berlukis, sekitar ${M.ROTTGEN.cm} cm: seorang ibu dalam duka`);
    g0.add(mg);
    part(mg, box(1.2, 0.8, 0.9, 0.04), { pal: 'base', name: "Meja kerja", pos: [0, 0.4, -0.15] });
    const m = mannequin(mg, { at: [0, 0.2, -0.1], s: 2.2, name: "Maria" }); pose(m, { sit: 1, armL: 0.9, armR: 0.6, foreL: 0.6, foreR: 0.8, head: 0.2 }); m.neck.rotation.x = 0.45;
    part(mg, box(0.95, 0.75, 0.22, 0.06), { pal: 'paper', name: "Jubah Maria, jatuh berat dari lututnya", pos: [0, 0.48, 0.62], rot: [0.12, 0, 0] });
    part(m.neck, new THREE.SphereGeometry(0.15 * m.k, 16, 10, 0, TAU, 0, Math.PI * 0.6).scale(1, 1.2, 1), { pal: 'paper', name: "Kerudung dan wimple", pos: [0, 0.14 * m.k, -0.01] }).userData.home = null;
    const cg = A('christ', "Kristus yang wafat", "mengerut, kaku, luka-luka membengkak oleh darah: gambar yang dibuat untuk menumbuhkan empati");
    g0.add(cg);
    const c = mannequin(cg, { at: [0.65, 1.15, 0.45], s: 1.3, pal: 'red', name: "Kristus" }); c.group.rotation.z = Math.PI / 2 + 0.3; pose(c, { armL: -0.15, armR: 0.25, head: 0.2 }); c.neck.rotation.z = 0.7;
    c.legs.forEach(l => l.knee.rotation.x = 0.5);
    part(c.neck, new THREE.TorusGeometry(0.1 * c.k, 0.025, 6, 14).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Mahkota duri", pos: [0, 0.18 * c.k, 0] }).userData.home = null;
    for (let i = 0; i < 4; i++) part(c.chest, box(0.32 * c.k, 0.015, 0.03, 0.005), { pal: 'red', tone: 'hi', name: "Tulang rusuk tampak menembus kulit", pos: [0, (0.15 + 0.08 * i) * c.k, 0.11 * c.k] }).userData.home = null;
    labels.push(mark("Kristus", () => V(ST.rottgen, 2.1, 0.6)), mark("Maria", () => V(ST.rottgen, 3.0, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'rottgen')); });
  }

  // ---------- 3.4 the Last Supper: every orthogonal meets at Christ's head; the apostles react in groups of three ----------
  {
    SC = 'supper';
    // Santa Maria delle Grazie, about 460 × 880 cm: a long table across the front of a coffered room, four tapestries
    // down each side wall, three windows in the back wall (the middle one, with a curved pediment, behind Christ); three
    // lunettes with the Sforza arms above; Christ in the middle, a triangle, the twelve in four groups of three
    const X = ST.supper, pan = easel(root, X, { w: 6, h: 6 * M.SUPPER.h / M.SUPPER.w, z: -0.5, name: "Dinding refektori (tempera dan minyak di atas plester kering)" });
    const pg = A('supper', W(73).title, `${W(73).artist} · sekitar ${M.SUPPER.h} × ${M.SUPPER.w} cm`);
    sil(pg, pan, [[0.08, 0.15], [0.35, 0.4], [0.65, 0.4], [0.92, 0.15], [0.92, 0.8], [0.65, 0.65], [0.35, 0.65], [0.08, 0.8]], { pal: 'base', tone: 'lo', name: "Ruangan, menjauh (dinding belakang dan dinding samping)", lift: 0.02, d: 0.01 });
    for (let i = 0; i < 4; i++) for (const sd of [0, 1]) { const a = 0.1 + 0.06 * i, b = a + 0.045, y = t => 0.15 + (t - 0.08) * (0.25 / 0.27); const pts = [[a, y(a) + 0.08], [b, y(b) + 0.08], [b, 0.8 - (b - 0.08) * (0.15 / 0.27) - 0.06], [a, 0.8 - (a - 0.08) * (0.15 / 0.27) - 0.06]]; sil(pg, pan, sd ? pts.map(([u, v]) => [1 - u, v]) : pts, { pal: 'dark', tone: 'mid', name: "Permadani pada dinding samping", lift: 0.03, d: 0.01 }); }
    for (const [u, w] of [[0.41, 0.05], [0.5, 0.08], [0.59, 0.05]]) cell(pg, pan, [u - w / 2, 0.45, u + w / 2, 0.62], { pal: 'paper', tone: 'mid', name: u === 0.5 ? "Jendela di belakang Kristus (halo alami), pedimen melengkung di atasnya" : "Jendela pada dinding belakang", lift: 0.04 });
    for (const u of [0.25, 0.5, 0.75]) sil(pg, pan, circ([u, 0.82], 0.11, 0.17, 12, 0, Math.PI).concat([[u - 0.11, 0.82]]), { pal: 'dark', tone: 'lo', name: "Lunet dengan lambang Sforza", lift: 0.03, d: 0.01 });
    cell(pg, pan, [0.06, 0.12, 0.94, 0.28], { pal: 'paper', name: "Meja panjang, taplak putih", lift: 0.08 });
    fig(pg, pan, [0.5, 0.2], 0.36, { w: 1.6, pal: 'red', name: "Kristus, lengan terentang di atas meja", lift: 0.06 });
    const gg = A('groups', "Empat kelompok yang masing-masing terdiri dari tiga orang", "para rasul tersentak mendengar “Salah seorang dari kamu akan mengkhianati Aku”");
    const grp = Array.from({ length: M.SUPPER.groups }, (_, i) => { const u0 = [0.1, 0.27, 0.58, 0.75][i], g = new THREE.Group(); gg.add(g);
      for (let j = 0; j < 3; j++) { const m = fig(g, pan, [u0 + 0.025 + j * 0.05, 0.2], 0.3 + 0.03 * ((i + j) % 2), { lean: (j - 1) * 0.15 * (i < 2 ? 1 : -1), pal: 'blue', name: i === 1 && j === 0 ? "Yudas, dalam bayangan, menggenggam sebuah kantong" : i === 1 ? "Petrus dan Yohanes" : "Seorang rasul", lift: 0.05 }); m.userData.home = null; }
      return { g, i }; });
    const vg = A('vp', "Perspektif satu titik", "titik hilang di kepala Kristus");
    const VP = [0.5, 0.55];
    for (const a of [[0, 0.95], [0, 0.75], [0, 0.55], [1, 0.95], [1, 0.75], [1, 0.55], [0.2, 1], [0.8, 1]]) guide(vg, pan, a, VP, { pal: 'red', name: "Ortogonal (kotak-kotak langit-langit, gantungan dinding)", r: 0.015, lift: 0.14 });
    outline(vg, pan, [[0.42, 0.24], [0.58, 0.24], [0.5, 0.55]], { pal: 'red', name: "Kristus, segitiga yang stabil", r: 0.025, lift: 0.16 });
    labels.push(mark("Kristus", () => pan.P(0.5, 0.88, 0.3)), mark("kelompok yang masing-masing tiga orang", () => pan.P(0.17, 0.58, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'supper'); for (const { g, i } of grp) { const side = i < 2 ? -1 : 1, ph = Math.abs(i - 1.5); g.position.x = side * 0.012 * pan.w * Math.max(0, Math.sin(TAU * u - ph)); } });
  }

  // ---------- 3.4 the Isenheim Altarpiece: the wings open in two stages, Crucifixion to Nativity to the carved shrine ----------
  {
    SC = 'isenheim';
    // Unterlinden Museum, Colmar. Closed: the Crucifixion across the two outer wings (Christ huge and twisted, Mary held by
    // John and the kneeling Magdalene at the left, John the Baptist pointing at the right, a lamb at his feet), Saints
    // Sebastian and Anthony on fixed wings at the sides, the Lamentation on the predella. First opening: the Annunciation,
    // the angels' concert and the Nativity, the Resurrection. Second: the carved shrine, Anthony enthroned between
    // Augustine and Jerome.
    const X = ST.isenheim, Wd = 4, H = 3, y0 = 0.9;
    part(root, box(Wd, 0.7, 0.6, 0.02), { pal: 'base', name: "Predella: Ratapan", pos: [X, 0.55, 0] });
    const pl = panel(root, { at: [X, 0.25, 0.31], w: Wd - 0.2, h: 0.55, frame: 0, pal: 'base', name: "Predella: Ratapan", ex: [0, 0, 0] }); pl.group.updateMatrixWorld(true);
    fig(root, pl, [0.62, 0.3], 1.0, { pose: 'nude', rot: Math.PI / 2, w: 0.8, pal: 'dark', name: "Kristus yang wafat, dibaringkan untuk dimakamkan", lift: 0.03 });
    for (const sx of [-1, 1]) { const fp = panel(root, { at: [X + sx * (Wd / 2 + 0.4), y0 + 0.4, -0.05], w: 0.7, h: 2.2, pal: 'board', name: sx < 0 ? "Sayap tetap: Santo Sebastian, dipanah" : "Sayap tetap: Santo Antonius", ex: [0, 0, 0] }); fp.group.updateMatrixWorld(true); fig(root, fp, [0.5, 0.05], 0.85, { pose: sx < 0 ? 'nude' : 'stand', pal: 'dark', name: sx < 0 ? "Santo Sebastian, dipanah" : "Santo Antonius, seorang iblis di jendela", lift: 0.04 }); }
    const sg = A('shrine', "Tempat pemujaan berukir", "Santo Antonius bertakhta di antara Agustinus dan Hieronimus");
    part(sg, box(Wd, H, 0.5, 0.02), { pal: 'paper', name: "Tempat pemujaan", pos: [X, y0 + H / 2, -0.3] });
    for (const x of [-1.2, 0, 1.2]) { const m = mannequin(sg, { at: [X + x, y0, 0], s: x ? 1.3 : 1.6, name: x ? (x < 0 ? "Santo Agustinus (berukir)" : "Santo Hieronimus, dengan singanya (berukir)") : "Santo Antonius (berukir, bersepuh emas)" }); pose(m, { sit: x ? 0 : 1 }); }
    // a wing: a hinged group with a painted face front and back, each a panel carrying its scene
    const wing = (key, z, front, back) => [-1, 1].map(sx => {
      const p = new THREE.Group(); p.position.set(X + sx * Wd / 2, y0, z); key.add(p);
      part(p, box(Wd / 2, H, 0.08, 0.01), { pal: 'paper', name: "Sayap", pos: [-sx * Wd / 4, H / 2, 0] }).userData.home = null;
      const f = panel(p, { at: [-sx * Wd / 4, 0.1, 0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: front.pal, name: front.name, ex: [0, 0, 0] });
      const b = panel(p, { at: [-sx * Wd / 4, 0.1, -0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: back.pal, name: back.name, ex: [0, 0, 0] }); b.group.rotation.y = Math.PI;
      p.updateMatrixWorld(true); front.draw(p, f, sx); back.draw(p, b, sx); p.traverse(o => o.userData && (o.userData.home = null));
      return p;
    });
    const ig = A('first', "Pembukaan pertama", "Kabar Sukacita, konser malaikat dan Kelahiran, Kebangkitan");
    const inner = wing(ig, 0.3,
      { pal: 'blue', name: "Konser malaikat dan Kelahiran", draw: (p, q, sx) => sx < 0 ? [0.25, 0.5, 0.75].forEach(u => fig(p, q, [u, 0.1], 0.5, { pal: 'paper', name: "Seorang malaikat memainkan viola (konser)", lift: 0.04 })) : (fig(p, q, [0.4, 0.08], 0.45, { pose: 'sit', pal: 'paper', name: "Maria memangku anak Kristus (Kelahiran)", lift: 0.04 }), disc(p, q, [0.7, 0.85], 0.1, { pal: 'paper', name: "Allah Bapa dalam pancaran cahaya", lift: 0.04 })) },
      { pal: 'base', name: "Bagian belakang sayap dalam (Antonius dan Paulus; Pencobaan Antonius)", draw: (p, q, sx) => fig(p, q, [0.5, 0.08], 0.5, { pose: sx < 0 ? 'sit' : 'stand', pal: 'dark', name: sx < 0 ? "Santo Antonius mengunjungi Santo Paulus sang pertapa" : "Santo Antonius disiksa oleh iblis-iblis", lift: 0.04 }) });
    const og = A('closed', "Tertutup: Penyaliban", "tubuh yang penuh luka, seperti para pasien sendiri");
    const outer = wing(og, 0.45,
      { pal: 'red', name: "Penyaliban", draw: (p, q, sx) => { if (sx < 0) { sil(p, q, [[0.86, 0.05], [0.92, 0.05], [0.92, 0.98], [0.86, 0.98]], { pal: 'ink', name: "Salib", lift: 0.03 }); sil(p, q, [[0.2, 0.8], [1, 0.82], [1, 0.86], [0.2, 0.85]], { pal: 'ink', name: "Palang salib, melengkung di bawah beban tubuhnya", lift: 0.03 }); fig(p, q, [0.89, 0.25], 0.62, { pose: 'nude', w: 1.3, pal: 'dark', name: "Kristus, raksasa dan terpuntir, penuh luka", lift: 0.06, extra: [[[-0.1, 0.82], [-0.75, 0.95], [-0.75, 0.9], [-0.1, 0.76]]] }); fig(p, q, [0.25, 0.05], 0.55, { lean: 0.2, pal: 'paper', name: "Maria, pingsan, ditopang Yohanes", lift: 0.05 }); fig(p, q, [0.6, 0.05], 0.3, { pose: 'kneel', pal: 'paper', name: "Maria Magdalena, berlutut, meremas-remas tangannya", lift: 0.05 }); } else { fig(p, q, [0.45, 0.05], 0.62, { pal: 'paper', name: "Yohanes Pembaptis, menunjuk Kristus", lift: 0.05, extra: [[[-0.08, 0.72], [-0.4, 0.8], [-0.4, 0.76], [-0.08, 0.66]]] }); sil(p, q, circ([0.75, 0.1], 0.07, 0.05, 10), { pal: 'paper', name: "Anak Domba Allah, dengan salib", lift: 0.05 }); } } },
      { pal: 'blue', name: "Bagian belakang sayap luar (Kabar Sukacita; Kebangkitan)", draw: (p, q, sx) => sx < 0 ? (fig(p, q, [0.3, 0.08], 0.55, { pose: 'kneel', pal: 'paper', name: "Maria pada Kabar Sukacita", lift: 0.04 }), fig(p, q, [0.7, 0.3], 0.55, { lean: -0.2, pal: 'paper', name: "Gabriel, melesat masuk", lift: 0.04 })) : (disc(p, q, [0.5, 0.65], 0.25, { pal: 'paper', name: "Kristus yang bangkit dalam halo yang menyala (Kebangkitan)", lift: 0.04 }), fig(p, q, [0.3, 0.05], 0.25, { pose: 'back', pal: 'dark', name: "Seorang prajurit, terjungkal", lift: 0.06 })) });
    labels.push(mark("tertutup: Penyaliban", () => V(X, y0 + H + 0.5, 0.5)), mark('shrine', () => V(X + Wd / 2 + 0.5, y0 + H, 0), 'axis'), mark("Ratapan", () => V(X, 0.05, 0.6), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'isenheim'), o = smooth(0.12, 0.27, u) * (1 - smooth(0.86, 0.96, u)), i = smooth(0.45, 0.6, u) * (1 - smooth(0.78, 0.86, u));
      outer.forEach((p, k) => p.rotation.y = (k ? 1 : -1) * Math.PI * 0.97 * o);
      inner.forEach((p, k) => p.rotation.y = (k ? 1 : -1) * Math.PI * 0.9 * i);
    });
  }

  // ---------- 3.4 Rubens: Henri IV falls for a portrait, the gods approving from above ----------
  {
    SC = 'rubens';
    // Louvre, about 394 × 295 cm: Henri IV in armour at the left, France in a helmet behind him, his hand on his chest as
    // he gazes at the portrait of Marie held up by Cupid and Hymen; Jupiter and Juno on clouds above with the eagle and
    // peacocks; two cupids playing with his helmet and shield at the lower left; a smoking landscape (war ended) at the right
    const X = ST.rubens, pan = easel(root, X, { w: 3, h: 4.4, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('rubens', W(86).title, `${W(86).artist} · ${W(86).date}`);
    sil(pg, pan, [[0.5, 0.03], [0.97, 0.03], [0.97, 0.3], [0.8, 0.36], [0.6, 0.3]], { pal: 'base', tone: 'mid', name: "Sebuah lanskap, asap perang yang memudar", lift: 0.03, d: 0.01 });
    fig(pg, pan, [0.32, 0.18], 0.62, { pal: 'base', name: "Prancis, dipersonifikasikan, berhelm, menasihatinya", lift: 0.05 });
    fig(pg, pan, [0.2, 0.04], 0.68, { w: 1.2, pal: 'ink', name: "Henri IV, berbaju zirah", lift: 0.08 });
    fig(pg, pan, [0.1, 0.02], 0.14, { pose: 'sit', pal: 'base', name: "Seorang cupid bermain dengan helm Henri", lift: 0.1 });
    fig(pg, pan, [0.25, 0.02], 0.13, { pose: 'sit', flip: true, pal: 'base', name: "Seorang cupid bermain dengan perisainya", lift: 0.1 });
    fig(pg, pan, [0.52, 0.18], 0.36, { pose: 'nude', lean: 0.15, pal: 'dark', name: "Cupid, mengangkat potret", lift: 0.05 });
    fig(pg, pan, [0.8, 0.12], 0.52, { lean: -0.12, pal: 'dark', name: "Hymen, dewa pernikahan, mengangkat potret", lift: 0.05 });
    const gg = A('gods', "Yupiter dan Juno", "para dewa langit, memberkati perjodohan itu");
    sil(gg, pan, [...circ([0.65, 0.84], 0.32, 0.1, 14)], { pal: 'paper', tone: 'mid', name: "Awan", lift: 0.04 });
    fig(gg, pan, [0.55, 0.8], 0.17, { pose: 'sit', pal: 'blue', name: "Jupiter, dengan elangnya", lift: 0.07 });
    fig(gg, pan, [0.75, 0.8], 0.16, { pose: 'sit', flip: true, pal: 'blue', name: "Juno, dengan merak-meraknya", lift: 0.07 });
    const qg = A('portrait', "Potret itu", "Marie de’ Medici, diperlihatkan kepada sang raja: tokoh utama siklus ini");
    const por = cell(qg, pan, [0.5, 0.45, 0.72, 0.68], { pal: 'red', name: "Potret Marie de’ Medici", lift: 0.12 }); por.userData.home = null;
    const gz = guide(qg, pan, [0.25, 0.65], [0.6, 0.56], { pal: 'red', name: "Tatapan Henri, terpaku pada potret", r: 0.02, lift: 0.17 });
    labels.push(mark('portrait', () => pan.P(0.62, 0.75, 0.3)), mark("Yupiter dan Juno", () => pan.P(0.65, 1.04, 0.2), 'axis'), mark("Henri IV", () => pan.P(0.2, -0.05, 0.3), 'axis'));
    ups.push(s => { const k = sweep(M.U(s, 'rubens')), cu = 0.61 - 0.08 * k; por.position.copy(pan.P(cu, 0.565, 0.14)); gz.set([0.25, 0.65], [cu - 0.02, 0.57]); });
  }

  // ---------- 3.4 Versailles: the palace on one axis from the town through the king's room to the canal; the sun along it ----------
  {
    SC = 'versailles';
    // a plan at about 1 unit = 150 m, east (+x) to west: three avenues fanning into the Place d'Armes from the town; the
    // courtyards narrowing to the Marble Court and the king's bedroom at the centre; the garden front with the Hall of
    // Mirrors (about 73 m) and the long north and south wings (the garden front is about 670 m); the parterres, the
    // Latona fountain, the Royal Walk (Tapis Vert), the Apollo fountain, and the Grand Canal (about 1,670 m long, its
    // cross arm about 1,070 m)
    const X = ST.versailles, k = 1 / 150;
    ground(root, { at: [X - 4, 0, 0], w: 30, d: 12, name: "Taman" });
    const pg = A('palace', "Istana", `Le Vau dari 1669, Hardouin-Mansart dari 1678; istana dipindahkan pada ${M.MIRRORS.court}`);
    // the main block in a U round the courts, the wings north and south of it (x, z, w, d)
    for (const [x, z, w, d, nm] of [[0, 0, 0.4, 0.72, "Fasad taman bangunan utama (Galeri Cermin di balik jendela-jendelanya)"], [0.6, -0.42, 0.9, 0.22, "Bangunan utama, sisi utara Halaman Marmer"], [0.6, 0.42, 0.9, 0.22, "Bangunan utama, sisi selatan Halaman Marmer"], [0.9, 0, 0.3, 0.4, "Kamar tidur raja, di tengah Halaman Marmer"],
      [0.25, -1.36, 0.42, 1.95, "Sayap utara"], [0.25, 1.36, 0.42, 1.95, "Sayap selatan (sayap para pangeran)"], [1.6, -1.0, 0.8, 0.25, "Sayap para menteri"], [1.6, 1.0, 0.8, 0.25, "Sayap para menteri"]])
      part(pg, box(w, nm.startsWith('The king') ? 0.7 : 0.5, d, 0.02), { pal: nm.startsWith('The king') ? 'red' : 'paper', name: nm, pos: [X + x, (nm.startsWith('The king') ? 0.7 : 0.5) / 2, z] });
    for (let i = 0; i < M.MIRRORS.arches; i++) part(pg, box(0.03, 0.3, 0.02, 0.005), { pal: 'dark', name: "Lengkung bercermin Galeri Cermin (menghadap jendela)", pos: [X - 0.21, 0.25, (i / (M.MIRRORS.arches - 1) - 0.5) * M.MIRRORS.m * k] });
    slab(pg, [[1.05, -0.3], [2.6, -1.2], [2.6, 1.2], [1.05, 0.3]], { at: [X, 0.01, 0], h: 0.04, pal: 'base', name: "Halaman-halaman, menyempit menuju raja" });
    for (const [a, z1] of [[0, 0], [1, -3.2], [-1, 3.2]]) { const r = rod(pg, { r: 0.12, pal: 'base', name: "Jalan raya dari kota (jalan raya Paris, Saint-Cloud, Sceaux)" }); setRod(r, V(X + 2.8, 0.03, 0), V(X + 8.5, 0.03, z1)); }
    for (let i = 0; i < 2; i++) for (const sz of [-1, 1]) part(pg, box(1.0, 0.04, 1.3, 0.01), { pal: 'base', tone: 'lo', name: "Parterre (petak geometris yang dipangkas)", pos: [X - 0.9 - i * 1.1, 0.02, sz * 0.9] });
    part(pg, cyl(0.35, 0.06, 20), { pal: 'paper', name: "Air mancur Latona", pos: [X - 2.3, 0.03, 0] });
    part(pg, box(2.2, 0.04, 0.45, 0.01), { pal: 'base', name: "Jalan Kerajaan (Tapis Vert), hamparan rumput di sumbu", pos: [X - 3.6, 0.02, 0] });
    for (const sz of [-1, 1]) part(pg, box(2.6, 0.5, 3.0, 0.02), { pal: 'base', tone: 'lo', name: "Bosquet: rimbunan pohon yang dipotong oleh jalan setapak", pos: [X - 3.6, 0.25, sz * 1.9] });
    const cg = A('canal', "Terusan Besar", "salib air di ujung sumbu yang jauh");
    part(cg, cyl(0.45, 0.06, 20), { pal: 'blue', name: "Air mancur Apollo (dewa matahari yang muncul dari air)", pos: [X - 5, 0.03, 0] });
    part(cg, box(1670 * k, 0.05, 62 * k * 1.6, 0.01), { pal: 'blue', name: "Kanal Besar", pos: [X - 5.4 - 1670 * k / 2, 0.03, 0] }); part(cg, box(0.5, 0.05, 1070 * k, 0.01), { pal: 'blue', name: "Kanal Besar (lengan salib)", pos: [X - 5.4 - 0.33 * 1670 * k, 0.03, 0] });
    const ag = A('axis', "Sumbu", "kota, halaman, kamar tidur raja, taman, kanal, matahari terbenam");
    const ax = rod(ag, { r: 0.05, pal: 'red', name: "Sumbu timur–barat" }); setRod(ax, V(X + 8.5, 0.12, 0), V(X - 17.5, 0.12, 0));
    const sun = part(ag, new THREE.SphereGeometry(0.45, 20, 14), { pal: 'red', tone: 'lit', name: "Matahari: lambang Louis XIV" }); sun.userData.home = null;
    labels.push(mark("kamar tidur raja", () => V(X + 1.1, 1.3, 0), 'axis'), mark("Hall of Mirrors", () => V(X - 0.3, 1.0, -0.6), 'axis'), mark("Kanal Besar", () => V(X - 12, 0.4, 3.8), 'axis'), mark('town', () => V(X + 7, 0.4, 2), 'axis'), mark('E', () => V(X + 9, 0.3, 0), 'axis'), mark('W', () => V(X - 18, 0.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'versailles'), p = M.sunU(u); sun.position.set(X + 7 - 24 * p, 0.4 + 5 * Math.sin(Math.PI * p), 0); grow(sun, ends(u, 0.05)); });
  }

  // ---------- 3.4 the Virgin of Guadalupe: a mandorla of rays, four apparition scenes in the corners ----------
  {
    SC = 'guadalupe';
    // Miguel González, 1698, enconchado (about 100 × 70 cm): the Virgin standing, head bowed to her right, hands joined,
    // her starry mantle falling in a long triangle; a crescent moon and an angel with spread wings at her feet; a
    // mandorla of golden rays; four oval scenes of the apparitions to Juan Diego in the corners, flowers between;
    // flecks of mother-of-pearl set into the paint
    const X = ST.guadalupe, pan = easel(root, X, { w: 3, h: 4.2, name: "Panel (cat minyak dan tatahan kerang mutiara di atas kayu)" });
    const pg = A('guadalupe', W(95).title, `${W(95).artist} · ${W(95).date.split('.')[0]}`);
    sil(pg, pan, [[0.36, 0.2], [0.64, 0.2], [0.6, 0.5], [0.57, 0.68], [0.53, 0.77], [0.47, 0.77], [0.43, 0.68], [0.4, 0.5]], { pal: 'dark', name: "Mantel biru kehijauan bertabur bintang", lift: 0.06 });
    sil(pg, pan, [[0.44, 0.22], [0.56, 0.22], [0.54, 0.6], [0.46, 0.6]], { pal: 'base', name: "Jubah merah muda dengan bunga-bunga emas", lift: 0.09 });
    sil(pg, pan, circ([0.51, 0.73], 0.035, 0.03, 12), { pal: 'base', name: "Wajahnya, menunduk ke sisi kanannya", lift: 0.1 });
    sil(pg, pan, [[0.49, 0.5], [0.52, 0.5], [0.51, 0.6]], { pal: 'paper', name: "Tangan terkatup dalam doa", lift: 0.13 });
    sil(pg, pan, [...circ([0.5, 0.21], 0.1, 0.05, 12, Math.PI, TAU), [0.58, 0.19], ...circ([0.5, 0.2], 0.08, 0.03, 10, 0, -Math.PI).slice(1, -1), [0.42, 0.19]], { pal: 'ink', name: "Bulan sabit", lift: 0.07 });
    fig(pg, pan, [0.5, 0.06], 0.12, { pal: 'paper', name: "Seorang malaikat menyangga bulan dan mantelnya", lift: 0.08, extra: [[[-0.1, 0.7], [-0.9, 1.0], [-0.8, 0.6]], [[0.1, 0.7], [0.9, 1.0], [0.8, 0.6]]] });
    let sd = 3; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) disc(pg, pan, [0.06 + 0.88 * rn(), 0.04 + 0.92 * rn()], 0.012, { pal: 'paper', name: "Tatahan mutiara (enconchado)", lift: 0.05, d: 0.01 });
    const mg = A('mandorla', "Mandorla", "tubuh cahaya mengelilinginya: sinar ke segala arah");
    ring(mg, pan, [0.5, 0.5], 0.18, 0.33, { pal: 'red', name: "Mandorla", r: 0.022, lift: 0.12 }, 24);
    for (let i = 0; i < 28; i++) { const a = TAU * i / 28; guide(mg, pan, [0.5 + 0.19 * Math.cos(a), 0.5 + 0.35 * Math.sin(a)], [0.5 + (i % 2 ? 0.23 : 0.26) * Math.cos(a), 0.5 + (i % 2 ? 0.41 : 0.45) * Math.sin(a)], { pal: 'red', name: "Sinar cahaya", r: 0.012, lift: 0.12 }); }
    const sg = A('scenes', "Penampakan", "Kisah Juan Diego dalam empat adegan di sudut");
    const SC4 = ["Juan Diego bertemu Sang Perawan di bukit Tepeyac", "Sang Perawan menampakkan diri lagi kepadanya", "Ia menyuruhnya memetik mawar", "Ia membuka jubahnya di hadapan uskup: gambarnya muncul"];
    const sc = [[0.14, 0.86], [0.86, 0.86], [0.14, 0.14], [0.86, 0.14]].map(([u, v], i) => { const g = new THREE.Group(); sg.add(g); sil(g, pan, circ([u, v], 0.11, 0.08, 16), { pal: 'blue', name: SC4[i], lift: 0.04 }); fig(g, pan, [u - 0.04, v - 0.06], 0.1, { pose: 'kneel', pal: 'paper', name: "Juan Diego", lift: 0.08 }); fig(g, pan, [u + 0.04, v - 0.06], 0.12, { pal: i === 3 ? 'ink' : 'paper', name: i === 3 ? "Uskup Zumárraga" : "Sang Perawan yang menampakkan diri", lift: 0.08 }); g.children.forEach(m => m.userData.home = null); return g; });
    labels.push(mark('mandorla', () => pan.P(0.5, 1.02, 0.3)), mark('apparitions', () => pan.P(1.08, 0.88, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'guadalupe'); sc.forEach((g, i) => { const k = smooth(0.08 + 0.18 * i, 0.16 + 0.18 * i, u) * (1 - smooth(0.93, 0.99, u)); g.visible = k > 0.02; g.position.z = 0.3 * (1 - k); }); });
  }

  // ---------- 3.4 a casta painting: a family, and the label that names the mixture ----------
  {
    SC = 'casta';
    // attributed to Juan Rodríguez Juárez, c. 1715, about 81 × 105 cm: the Spanish father at the left in a European coat,
    // the Indigenous mother at the right in a huipil, their mestizo child between them; an interior opening onto a
    // landscape behind; the inscription naming the mixture lettered across the canvas
    const X = ST.casta, pan = easel(root, X, { w: 3.4, h: 2.8, name: "Kanvas (cat minyak di atas kanvas)" });
    const pg = A('casta', W(97).title, `${W(97).artist} · ${W(97).date}`);
    cell(pg, pan, [0.4, 0.3, 0.98, 0.8], { pal: 'base', tone: 'lo', name: "Sebuah lanskap terlihat di luar ruangan", lift: 0.03, d: 0.01 });
    sil(pg, pan, [[0.4, 0.3], [0.55, 0.42], [0.7, 0.38], [0.85, 0.48], [0.98, 0.42], [0.98, 0.3]], { pal: 'paper', tone: 'mid', name: "Perbukitan", lift: 0.05, d: 0.01 });
    fig(pg, pan, [0.22, 0.03], 0.75, { w: 1.15, pal: 'ink', name: "Ayah berkebangsaan Spanyol, dengan mantel Eropa, dasi leher, dan wig", lift: 0.07, extra: [[[0.08, 0.6], [0.35, 0.5], [0.35, 0.46], [0.08, 0.54]]] });
    fig(pg, pan, [0.76, 0.03], 0.7, { w: 1.4, pal: 'dark', name: "Ibu pribumi, dengan huipil bersulam", lift: 0.07 });
    cell(pg, pan, [0.67, 0.28, 0.85, 0.48], { pal: 'paper', name: "Panel bersulam pada huipil", lift: 0.12 });
    fig(pg, pan, [0.49, 0.03], 0.4, { pal: 'base', name: "Anak mereka: seorang mestizo", lift: 0.09 });
    const lg = A('label', "Label", "prasasti yang menyebut orang tua dan kategori anak itu");
    cell(lg, pan, [0.1, 0.85, 0.9, 0.95], { pal: 'blue', name: "Prasasti: “De Español y de India, produce Mestizo”", lift: 0.05 });
    const fg = A('family', "Segitiga keluarga", "ayah, ibu, anak: keluarga yang diidealkan dan tertib");
    const tri = outline(fg, pan, [[0.22, 0.7], [0.76, 0.65], [0.49, 0.38]], { pal: 'red', name: "Segitiga keluarga itu", r: 0.025, lift: 0.16 });
    labels.push(mark('child', () => pan.P(0.49, 0.47, 0.3)), mark('label', () => pan.P(0.5, 1.04, 0.2), 'axis'));
    ups.push(s => { const k = bump(0.1, 0.92, M.U(s, 'casta'), 0.2); tri.forEach(g => grow(g, k)); });
  }

  // ---------- 3.4 Marriage A-la-Mode: six scenes in a row, the second pulled forward ----------
  {
    SC = 'hogarth';
    // National Gallery, London, about 70 × 91 cm: a drawing room after a night of cards; the young viscount slumped in a
    // chair at the centre, hands in his pockets, a lady's cap poking out of one (the dog sniffs it), a broken sword on the
    // floor; his wife stretching in her chair at the right; the steward leaving at the left with unpaid bills, hand raised;
    // a mantelpiece crowded with ornaments and a painting of Cupid behind the husband; an archway at the right to a back
    // room with columns and pictures, a servant yawning among the overturned chairs
    const X = ST.hogarth, n = M.HOGARTH.series;
    const sg = A('series', `Serangkaian ${n}`, `enam lukisan, diukir dan dijual sebagai cetakan sejak ${M.HOGARTH.prints}`);
    const small = Array.from({ length: n }, (_, i) => { const p = panel(sg, { at: [X - 3.75 + i * 1.5, 3.2, -1.6], w: 1.3, h: 1, name: `Adegan ${i + 1}` }); p.group.updateMatrixWorld(true); [0.25, 0.5, 0.75].forEach(u => fig(sg, p, [u + 0.05 * Math.sin(i + u * 9), 0.08], 0.5 + 0.1 * ((i + u * 4) % 2), { w: 1.2, pal: 'dark', name: `Adegan ${i + 1}: ${["Perjanjian Pernikahan", "The Tête à Tête", "Pemeriksaan", "Dandan", "Pemandian", "Kematian Sang Nyonya"][i]}`, lift: 0.04, d: 0.02 })); return p; });
    const hl = Array.from({ length: 4 }, () => rod(sg, { r: 0.04, pal: 'red', name: "Kisahnya, adegan demi adegan" }));
    const pan = easel(root, X, { w: 3.6, h: 2.8, z: 0.6, name: "The Tête à Tête (cat minyak di atas kanvas)" });
    const tg = A('tete', "The Tête à Tête", "pagi berikutnya: suami dan istri, masing-masing memandang ke arah lain");
    sil(tg, pan, [[0.62, 0.3], [0.98, 0.3], [0.98, 0.95], [0.62, 0.95], [0.62, 0.85], [0.8, 0.85], [0.8, 0.85]], { pal: 'base', tone: 'lo', name: "Ruang belakang melalui sebuah lengkung", lift: 0.02, d: 0.01 });
    for (const u of [0.68, 0.76, 0.84, 0.92]) cell(tg, pan, [u - 0.012, 0.32, u + 0.012, 0.85], { pal: 'paper', name: "Kolom ruang belakang", lift: 0.04 });
    fig(tg, pan, [0.87, 0.32], 0.26, { pal: 'dark', name: "Seorang pelayan menguap di antara kursi-kursi yang terbalik", lift: 0.06 });
    cell(tg, pan, [0.22, 0.5, 0.56, 0.58], { pal: 'dark', name: "Rak perapian penuh hiasan dan sebuah jam", lift: 0.04 });
    cell(tg, pan, [0.3, 0.62, 0.48, 0.9], { pal: 'base', name: "Lukisan Cupid di tengah reruntuhan, di atas perapian", lift: 0.04 });
    fig(tg, pan, [0.46, 0.05], 0.42, { pose: 'sit', rot: -0.25, w: 1.2, pal: 'ink', name: "Sang viscount muda, terkulai; topi perempuan di sakunya", lift: 0.08 });
    fig(tg, pan, [0.68, 0.05], 0.44, { pose: 'sit', flip: true, w: 1.3, pal: 'dark', name: "Istrinya, meregangkan badan setelah semalam bermain kartu", lift: 0.08, extra: [[[0.08, 0.6], [0.3, 0.85], [0.26, 0.88], [0.04, 0.66]]] });
    sil(tg, pan, circ([0.4, 0.06], 0.035, 0.025, 10), { pal: 'dark', name: "Seekor anjing mengendus topi", lift: 0.1 });
    sil(tg, pan, [[0.28, 0.04], [0.36, 0.08], [0.355, 0.09], [0.275, 0.05]], { pal: 'ink', name: "Pedangnya, patah di lantai", lift: 0.08 });
    const gz = [[[0.47, 0.4], [0.38, 0.6]], [[0.69, 0.43], [0.85, 0.62]]].map(([a, b]) => guide(tg, pan, a, b, { pal: 'red', name: "Tatapan yang menjauh dari yang lain", r: 0.02, lift: 0.16 }));
    const stg = A('steward', "Pengurus rumah tangga", "pergi membawa setumpuk tagihan yang belum dibayar, tangan terangkat putus asa");
    fig(stg, pan, [0.12, 0.05], 0.6, { lean: -0.15, pal: 'blue', name: "Pengurus rumah tangga dengan tagihan yang belum dibayar", lift: 0.07, extra: [[[0.06, 0.75], [0.25, 0.95], [0.21, 0.98], [0.02, 0.8]]] });
    labels.push(mark("suami · istri", () => pan.P(0.58, 0.97, 0.3)), mark('steward', () => pan.P(0.14, 0.72, 0.3), 'axis'), mark("rangkaian lukisan", () => V(X, 4.5, -1.6), 'axis'));
    ups.push(s => { const f = Math.min(n - 1, Math.floor(n * smooth(0.02, 0.8, M.U(s, 'hogarth')))), p = small[f], c = [[0, 0], [1, 0], [1, 1], [0, 1]]; hl.forEach((r, k) => setRod(r, p.P(...c[k], 0.1), p.P(...c[(k + 1) % 4], 0.1))); });
  }

  // ---------- 3.5 the Arnolfini Portrait: several vanishing points, a mirror that shows two more people ----------
  {
    SC = 'arnolfini';
    // National Gallery, London, about 82 × 60 cm: Giovanni Arnolfini at the left in a huge black hat and fur-trimmed cloak,
    // his right hand raised; his wife at the right in a green dress gathered up before her, a white headdress; the window
    // at the left with oranges on the sill and chest; the bed with red hangings at the right; a brass chandelier with one
    // candle lit; the convex mirror on the back wall, the signature above it; a little dog, and pattens on the floor
    const X = ST.arnolfini, pan = easel(root, X, { w: 2.6, h: 3.6, z: -1.2, name: "Panel (cat minyak di atas kayu)" });
    const pg = A('arnolfini', W(68).title, `${W(68).artist} · ${W(68).date}`);
    sil(pg, pan, [[0, 0], [1, 0], [0.82, 0.35], [0.12, 0.38]], { pal: 'base', tone: 'mid', name: "Papan lantai, menjauh", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.0, 0.5, 0.12, 0.95], { pal: 'paper', name: "Jendela, daun jendelanya terbuka", lift: 0.04 });
    cell(pg, pan, [0.02, 0.38, 0.14, 0.46], { pal: 'dark', name: "Peti di bawah jendela, jeruk di atasnya dan di ambang jendela (kemewahan)", lift: 0.05 });
    sil(pg, pan, [[0.7, 0.08], [1, 0.05], [1, 0.95], [0.78, 0.92], [0.74, 0.6]], { pal: 'dark', tone: 'mid', name: "Ranjang dengan tirai merah", lift: 0.04 });
    fig(pg, pan, [0.3, 0.06], 0.74, { w: 1.2, pal: 'ink', name: "Giovanni Arnolfini, tangan terangkat", lift: 0.08, extra: [[[0.1, 0.7], [0.22, 0.78], [0.2, 0.8], [0.08, 0.74]]] });
    sil(pg, pan, [[0.2, 0.76], [0.4, 0.76], [0.37, 0.86], [0.23, 0.86]], { pal: 'ink', name: "Topi jerami hitam yang sangat besar", lift: 0.12 });
    fig(pg, pan, [0.63, 0.05], 0.68, { w: 1.7, lean: -0.05, pal: 'dark', name: "Istrinya, dalam gaun hijau yang disingsingkan di depannya", lift: 0.08 });
    sil(pg, pan, circ([0.6, 0.68], 0.06, 0.035, 12), { pal: 'paper', name: "Hiasan kepala putih", lift: 0.12 });
    cell(pg, pan, [0.44, 0.03, 0.54, 0.1], { pal: 'dark', name: "Seekor anjing kecil (kesetiaan, atau sekadar hewan peliharaan)", lift: 0.1 });
    cell(pg, pan, [0.06, 0.03, 0.14, 0.06], { pal: 'ink', name: "Pattens (sepatu luar kayu), dilepas", lift: 0.1 });
    sil(pg, pan, [[0.44, 0.88], [0.56, 0.88], [0.6, 0.96], [0.5, 0.92], [0.4, 0.96]], { pal: 'dark', name: "Lampu gantung kuningan, satu lilin menyala", lift: 0.06 });
    const vg = A('perspective', "Perspektif dengan mata", "garis-garisnya bertemu di beberapa titik, bukan satu");
    const vps = [[0.5, 0.42], [0.47, 0.5], [0.54, 0.47]];
    [[[0, 0.02], 0], [[0.3, 0], 0], [[1, 0.05], 0], [[0, 0.95], 1], [[0.1, 0.62], 1], [[1, 0.98], 2], [[1, 0.8], 2]].forEach(([a, k]) => guide(vg, pan, a, vps[k], { pal: 'red', name: "Ortogonal", r: 0.014, lift: 0.16 }));
    vps.forEach(p => pt(vg, pan, p, { name: "Sebuah titik hilang", r: 0.04 }));
    const mg = A('mirror', "Cermin cembung", "dua sosok di ambang pintu, di tempat penonton berdiri");
    part(mg, cyl(0.2, 0.05, 24).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Cermin cembung, dibingkai sepuluh adegan Sengsara", pos: pan.P(0.5, 0.58, 0.12).toArray() });
    const wit = [-0.3, 0.3].map(dx => { const m = part(mg, cyl(0.2, 1.4, 16, 0.14), { pal: 'blue', name: "Seorang saksi di ambang pintu (hanya terlihat di cermin)", pos: [X + dx, 1, 3] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.018, pal: 'blue', name: "Pemantulan" }));
    labels.push(mark('mirror', () => pan.P(0.5, 0.7, 0.3)), mark('witnesses?', () => V(X, 2.1, 3), 'axis'), mark("“Johannes de eyck fuit hic 1434”", () => pan.P(0.5, 0.67, 0.2).add(V(0, 0.25, 0)), 'tick'));
    ups.push(s => { const k = bump(0.15, 0.9, M.U(s, 'arnolfini'), 0.2); wit.forEach((m, i) => { grow(m, k); setRod(rays[i], pan.P(0.5, 0.58, 0.14), m.position.clone().add(V(0, 0.6, 0))); rays[i].visible = k > 0.05; }); });
  }

  // ---------- 3.5 the Codex Mendoza frontispiece: the eagle on the cactus, the canals, the border of years ----------
  {
    SC = 'mendoza';
    // Bodleian MS Arch. Selden. A. 1, folio 2r (about 32 × 22 cm): a border of 51 blue year signs; inside, the island city
    // quartered by waterways in a blue X; at the centre the eagle on a nopal growing from a rock, a shield and arrows below
    // it; the ten founders seated on reed mats in the quarters, Tenoch (left of centre) among them; a skull rack at the
    // right; below, the first conquests: two warriors subduing Colhuacan and Tenayuca, their temples toppling
    const X = ST.mendoza, pan = easel(root, X, { w: 3, h: 4.2, name: "Halaman kertas (tinta dan warna)" });
    const pg = A('page', "Pendirian Tenochtitlan", `${M.MENDOZA.founded}: seekor elang di atas kaktus di atas batu di danau`);
    outline(pg, pan, [[0.1, 0.3], [0.9, 0.3], [0.9, 0.9], [0.1, 0.9]], { pal: 'blue', name: "Danau di sekeliling kota pulau", r: 0.02, lift: 0.06 });
    sil(pg, pan, [[0.45, 0.47], [0.55, 0.47], [0.53, 0.52], [0.47, 0.52]], { pal: 'dark', name: "Sebuah batu (glif tetl)", lift: 0.06 });
    for (const [u, v, r] of [[0.5, 0.56, 0.035], [0.46, 0.6, 0.03], [0.54, 0.6, 0.03]]) disc(pg, pan, [u, v], r * 0.6, { pal: 'base', name: "Lempeng kaktus nopal (tenochtli)", lift: 0.08 });
    sil(pg, pan, [[0.45, 0.63], [0.5, 0.62], [0.56, 0.66], [0.6, 0.72], [0.53, 0.69], [0.52, 0.73], [0.48, 0.7], [0.4, 0.72], [0.44, 0.66]], { pal: 'ink', name: "Sang elang, sayap terentang, di atas kaktus", lift: 0.1 });
    disc(pg, pan, [0.5, 0.41], 0.04, { pal: 'paper', name: "Perisai dan anak panah (perang, penaklukan)", lift: 0.07 });
    const fd = [[0.25, 0.4], [0.2, 0.52], [0.25, 0.64], [0.35, 0.74], [0.65, 0.74], [0.75, 0.64], [0.8, 0.52], [0.75, 0.4], [0.35, 0.33], [0.65, 0.33]];
    fd.slice(0, M.MENDOZA.founders).forEach(([u, v], i) => { cell(pg, pan, [u - 0.035, v - 0.035, u + 0.035, v - 0.025], { pal: 'base', name: "Tikar buluh (kursi kekuasaan)", lift: 0.05 }); fig(pg, pan, [u, v - 0.025], 0.07, { pose: 'sit', flip: u > 0.5, w: 1.2, pal: i === 1 ? 'ink' : 'dark', name: i === 1 ? "Tenoch, pemimpin para pendiri" : "Salah satu pendiri", lift: 0.06 }); });
    sil(pg, pan, [[0.6, 0.45], [0.68, 0.45], [0.68, 0.55], [0.6, 0.55]], { pal: 'base', name: "Rak tengkorak (tzompantli)", lift: 0.05 });
    for (let k = 0; k < 3; k++) guide(pg, pan, [0.6, 0.47 + 0.035 * k], [0.68, 0.47 + 0.035 * k], { pal: 'ink', name: "Rak tengkorak (tzompantli)", r: 0.008, lift: 0.1 });
    cell(pg, pan, [0.1, 0.12, 0.9, 0.27], { pal: 'base', tone: 'lo', name: "Di bawah: penaklukan-penaklukan pertama", lift: 0.04, d: 0.01 });
    for (const [u, fl] of [[0.3, false], [0.7, true]]) { fig(pg, pan, [u - 0.06, 0.13], 0.12, { flip: fl, lean: 0.2, pal: 'dark', name: "Seorang prajurit Mexica dengan perisai dan gada", lift: 0.07 }); fig(pg, pan, [u + 0.02, 0.13], 0.07, { pose: 'kneel', pal: 'base', name: "Seorang musuh yang kalah", lift: 0.07 }); sil(pg, pan, [[u + 0.06, 0.14], [u + 0.13, 0.15], [u + 0.12, 0.2], [u + 0.08, 0.21]], { pal: 'ink', name: u < 0.5 ? "Colhuacan: kuilnya runtuh, terbakar" : "Tenayuca: kuilnya runtuh, terbakar", lift: 0.07 }); }
    const cg = A('canals', "Saluran-saluran air", "air yang melintasi kota menjadi empat bagian");
    guide(cg, pan, [0.12, 0.31], [0.88, 0.88], { pal: 'blue', name: "Saluran air", r: 0.02, lift: 0.08 }); guide(cg, pan, [0.12, 0.88], [0.88, 0.31], { pal: 'blue', name: "Saluran air", r: 0.02, lift: 0.08 });
    const yg = A('years', `${M.MENDOZA.years} lambang tahun`, "bingkai menghitung tahun-tahun pemerintahan sang pendiri");
    const N = M.MENDOZA.years, side = [17, 9, 17, 8], pos = [];
    for (let i = 0; i < side[0]; i++) pos.push([0.05, 0.95 - 0.9 * i / (side[0] - 1)]);
    for (let i = 1; i <= side[1]; i++) pos.push([0.05 + 0.9 * i / (side[1] + 1), 0.05]);
    for (let i = 0; i < side[2]; i++) pos.push([0.95, 0.05 + 0.9 * i / (side[2] - 1)]);
    for (let i = 1; i <= side[3]; i++) pos.push([0.95 - 0.9 * i / (side[3] + 1), 0.95]);
    pos.forEach(([u, v]) => cell(pg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'base', name: "Lambang tahun" }));
    const ys = pos.map(([u, v]) => { const m = cell(yg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'red', name: "Lambang tahun (dihitung)", lift: 0.06 }); m.userData.home = null; return m; });
    let y = 0;
    labels.push(mark("elang di atas kaktus", () => pan.P(0.5, 0.78, 0.3)), { ...mark('', () => pan.P(0.5, -0.06, 0.2), 'board'), text: () => `${y} dari ${N} tahun` });
    ups.push(s => { const u = M.U(s, 'mendoza'); y = M.mendozaYears(u); const o = 1 - smooth(0.93, 0.99, u); ys.forEach((m, i) => grow(m, i < y ? o : 0)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
