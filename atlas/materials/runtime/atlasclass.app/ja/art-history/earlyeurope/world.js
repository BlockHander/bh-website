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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "陸" }); };

// ---------- local shapes ----------
// a board standing on the ground at x (a painting, a page, a print); matrices updated so guides can be placed at once
function easel(root, X, { w = 4, h = 3, z = 0, y = 0.3, name = "絵画", pal = 'board', frame = 0.08, flat = false, parent = root } = {}) {
  if (!flat) part(root, box(w + 1.2, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "スタンド", pos: [X, 0.25, z] });
  const pan = panel(parent, { at: [X, flat ? 0.05 : y, z], w, h, frame, pal, name, flat });
  pan.group.updateMatrixWorld(true);
  return pan;
}
// a block on a panel, but in any (identity-placed) group, so one panel's areas can belong to different assemblies
function cell(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "面積", lift = 0.03, d = 0.04, rz = 0 } = {}) {
  const g = pan.group, c = pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2 - 0.03);
  const m = part(parent, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: c.toArray(), rot: [g.rotation.x, g.rotation.y, g.rotation.z + rz] });
  return m;
}
// a ring on a panel (a roundel, a mandorla): an n-sided outline of radii (ru, rv) in panel fractions
const ring = (parent, pan, [u, v], ru, rv, o = {}, n = 20) => outline(parent, pan, Array.from({ length: n }, (_, i) => [u + ru * Math.cos(TAU * i / n), v + rv * Math.sin(TAU * i / n)]), o);
// a straight beam between two points in the xy plane (at depth z): a flying buttress, a beam of a balance
function beam(parent, [x0, y0], [x1, y1], { z = 0, w = 0.3, h = 0.25, pal = 'paper', tone = 'mid', name = "はり" } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  return part(parent, box(len, h, w, 0.02), { pal, tone, name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, z], rot: [0, 0, Math.atan2(y1 - y0, x1 - x0)] });
}
// an equilateral pointed vault (span w, shell t) extruded len along z: the Gothic nave's
function pointedVault(parent, { at = [0, 0, 0], w = 4, t = 0.15, len = 8, pal = 'paper', tone = 'mid', name = "リブ・ヴォールト", opacity } = {}) {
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
function pendentives(parent, { at = [0, 0, 0], s = 2, pal = 'red', tone = 'mid', name = "ペンデンティヴ", n = 14 } = {}) {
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
function turntable(root, X, { r = 1.6, name = "台座" } = {}) {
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
function sil(parent, pan, polys, { pal = 'base', tone = 'hi', name = "面積", lift = 0.04, d = 0.04 } = {}) {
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
function pierced(parent, { at = [0, 0, 0], len = 2, h = 2, t = 0.3, holes = [], along = 'z', pal = 'paper', tone = 'mid', name = "壁", ex = [0, 0, 0], mat } = {}) {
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
function flyer(parent, [x0, y0], [x1, y1], { z = 0, w = 0.28, t = 0.22, pal = 'red', tone = 'mid', name = "飛び梁" } = {}) {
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
      mark("アメリカ大陸", () => maps.am.P(-100, -22, 0.2), 'axis'), mark("ヨーロッパ", () => maps.eu.P(-10, 58, 0.2), 'axis'));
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
    ground(root, { at: [X, 0, -0.5], w: 12, d: 9, name: "凝灰岩（やわらかな火山岩）" });
    const gg = A('galleries', "坑道とロクルス", "凝灰岩に掘られた通路。死者は棚状の壁龕に葬られる");
    const segs = [[[-5, -0.6], [-2.5, -0.6]], [[-1.5, -0.6], [1.5, -0.6]], [[2.5, -0.6], [5, -0.6]], [[-5, 0.6], [-2.5, 0.6]], [[-1.5, 0.6], [5, 0.6]],
      [[-2.5, 0.6], [-2.5, 3.2]], [[-1.5, 0.6], [-1.5, 3.2]], [[-2.5, -0.6], [-2.5, -3.2]], [[-1.5, -0.6], [-1.5, -3.2]], [[1.5, -0.6], [1.5, -2.2]], [[2.5, -0.6], [2.5, -2.2]]];
    // loculi: stacked shelf graves, four rows, in every gallery wall (one merged mesh)
    const loc = [];
    for (const sg of segs) {
      walls(gg, sg, { at: [X, 0, 0], h, t: 0.3, pal: 'paper', tone: 'mid', name: "坑道の壁（凝灰岩）" });
      const [[x0, z0], [x1, z1]] = sg, len = Math.hypot(x1 - x0, z1 - z0), nx = Math.floor(len / 0.62), along = x0 === x1 ? 'z' : 'x';
      for (let i = 0; i < nx; i++) for (let r = 0; r < 4; r++) {
        const t = (i + 0.5) / nx, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, lw = 0.42 + 0.08 * ((i + r) % 2);
        for (const sd of [-1, 1]) loc.push(box(along === 'x' ? lw : 0.04, 0.18, along === 'x' ? 0.04 : lw, 0.01).translate(X + x + (along === 'z' ? sd * 0.16 : 0), 0.22 + r * 0.33, z + (along === 'x' ? sd * 0.16 : 0)));
      }
    }
    part(gg, merge(loc), { pal: 'dark', tone: 'lo', name: "ロクルス（棚状の墓。瓦または大理石でふさぐ）" });
    // the stair down from the Via Salaria at the gallery's west end
    for (let i = 0; i < 6; i++) part(gg, box(0.32, h - i * 0.25, 1.1, 0.01), { pal: 'paper', tone: 'lo', name: "地上から下りる階段", pos: [X - 6.55 + i * 0.32, (h - i * 0.25) / 2, 0] });
    // the cubiculum: a small vaulted room, an orant on its back wall, the Good Shepherd on its side wall
    const cg = A('cubiculum', "クビクルム", "フレスコで描かれた、小さな家族の埋葬室");
    walls(cg, [[0.6, -2.2], [0.6, -4.6], [3.4, -4.6], [3.4, -2.2], [2.5, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "クビクルムのフレスコの壁" });
    walls(cg, [[1.5, -2.2], [0.6, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "クビクルムのフレスコの壁" });
    vault(cg, { at: [X + 2, h, -3.4], w: 2.8, len: 2.4, t: 0.08, pal: 'red', name: "ヴォールト天井、彩色されている", opacity: 0.15 });
    for (const sx of [-1, 1]) part(cg, box(0.3, 0.45, 2.1, 0.02), { pal: 'paper', name: "ベンチ（葬送の食事のための）", pos: [X + 2 + sx * 1.1, 0.22, -3.4] });
    const back = panel(cg, { at: [X + 2, 0.5, -4.44], w: 2.2, h: 0.95, frame: 0, pal: 'paper', name: "奥の壁のリュネット", ex: [0, 0, 0] }); back.group.updateMatrixWorld(true);
    fig(cg, back, [0.5, 0.05], 0.85, { pal: 'ink', name: "オランス：腕を上げて祈る女性", extra: [[[-0.08, 0.78], [-0.3, 0.98], [-0.36, 0.93], [-0.12, 0.7]], [[0.08, 0.78], [0.3, 0.98], [0.36, 0.93], [0.12, 0.7]]] });
    const side = panel(cg, { at: [X + 3.25, 0.4, -3.4], w: 1.4, h: 1, frame: 0, pal: 'paper', name: "側壁の絵画", ex: [0, 0, 0] }); side.group.rotation.y = -Math.PI / 2; side.group.updateMatrixWorld(true);
    ring(cg, side, [0.5, 0.52], 0.33, 0.46, { pal: 'ink', name: "円形画面", r: 0.018 }, 18);
    fig(cg, side, [0.5, 0.12], 0.72, { pal: 'ink', name: "善き羊飼い、肩に羊を担いでいる", extra: [[[-0.24, 0.8], [0.24, 0.8], [0.22, 0.9], [-0.22, 0.9]]] });
    const lamp = part(root, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'lit', name: "オイルランプ" }); lamp.userData.home = null;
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
    ground(root, { at: [X, 0, 0], w: 14, d: L + 3, name: "地面" });
    const ng = A('nave', "身廊：アーケード、トリフォリウム、高窓", `高さ約${M.CHARTRES.vault} mのリブ・ヴォールト`);
    pointedVault(ng, { at: [X, H, 0], w: 4, len: L, name: "尖頭リブ・ヴォールト", opacity: 0.85 });
    const roof = gable(ng, { at: [X, H + 0.3, 0], w: 4.9, d: L, h: 4.6, name: "ヴォールトの上の木造屋根", ex: [0, 0.6, 0] }); roof.material = shadeMat('paper', { opacity: 0.1 });
    const ag = A('aisles', "側廊", "低く、ヴォールトがかかり、壁はステンドグラスで開かれている");
    const bg = A('buttress', "飛び梁", "ヴォールトの外向きの推力を外側の支柱に伝える半アーチ");
    // each bay of the nave wall: a pointed arcade arch, four triforium openings, two lancets under a small rose
    const bayHoles = [lancet(0, 0, bay - 0.5, aH), ...[-0.45, -0.15, 0.15, 0.45].map(c => [[c - 0.09, 3.2], [c + 0.09, 3.2], [c + 0.09, 3.65], [c - 0.09, 3.65]]),
      lancet(-0.29, 3.95, 0.4, 5.45), lancet(0.29, 3.95, 0.4, 5.45), circ([0, 5.72], 0.2, 0.2, 14)];
    for (let i = 0; i < nb; i++) {
      const z = -L / 2 + bay / 2 + i * bay;
      for (const sx of [-1, 1]) {
        pierced(ng, { at: [X + sx * 2.15, 0, z], len: bay, h: H, t: 0.3, holes: bayHoles, name: "身廊の壁：アーケード、トリフォリウム、高窓（ステンドグラス）", ex: [sx * 0.4, 0, 0] });
        pierced(ag, { at: [X + sx * 4, 0, z], len: bay, h: aH + 0.2, t: 0.25, holes: [lancet(0, 0.8, 0.55, 2.6)], name: "側廊の壁、ステンドグラスの窓が開いている", ex: [sx * 0.4, 0, 0] });
        pointedVault(ag, { at: [X + sx * 3.07, 1.35, z], w: 1.62, t: 0.08, len: bay, name: "側廊のヴォールト", opacity: 0.85 });
      }
    }
    for (const sx of [-1, 1]) {
      beam(ag, [X + sx * 4.15, 3.25], [X + sx * 2.3, 3.85], { w: L, h: 0.08, pal: 'base', name: "側廊の屋根" });
      for (let i = 0; i <= nb; i++) part(ng, cyl(0.07, H, 10), { pal: 'paper', name: "柱からヴォールトのリブへ立ち上がる円柱", pos: [X + sx * 1.95, H / 2, -L / 2 + i * bay] });
    }
    // buttress piers at every bay division, two flyers each, a pinnacle on top
    for (let i = 0; i <= nb; i++) {
      const z = -L / 2 + i * bay;
      for (const sx of [-1, 1]) {
        part(bg, box(1.4, 3.3, 0.5, 0.03), { pal: 'red', name: "控え壁の柱（下部）", pos: [X + sx * 4.7, 1.65, z] });
        part(bg, box(0.7, 3.2, 0.5, 0.03), { pal: 'red', name: "控え壁の支柱", pos: [X + sx * 5.05, 4.9, z] });
        part(bg, new THREE.ConeGeometry(0.3, 1.2, 4).rotateY(Math.PI / 4), { pal: 'red', name: "小尖塔（その重さが柱を安定させる）", pos: [X + sx * 5.05, 7.1, z] });
        flyer(bg, [X + sx * 4.72, 5.7], [X + sx * 2.32, 6.6], { z, name: "飛び梁（上部の梁）" });
        flyer(bg, [X + sx * 4.72, 4.5], [X + sx * 2.32, 5.25], { z, w: 0.24, t: 0.2, name: "飛び梁（下側の梁）" });
      }
    }
    // the west wall seen from inside: the rose window over three lancets, the Royal Portal's three doors below
    pierced(ng, { at: [X, 0, -L / 2 - 0.15], len: 4.6, h: H + 3.4, t: 0.3, along: 'x', name: "西の壁：バラ窓、ランセット窓、王の扉口",
      holes: [circ([0, 7.3], 1.25, 1.25, 28), lancet(-0.95, 3.6, 0.6, 5.6), lancet(0, 3.6, 0.6, 5.6), lancet(0.95, 3.6, 0.6, 5.6), roundHead(-1.4, 0, 0.6, 1.7), roundHead(0, 0, 0.75, 2), roundHead(1.4, 0, 0.6, 1.7)] });
    part(ng, new THREE.TorusGeometry(0.5, 0.05, 6, 24), { pal: 'paper', name: "バラ窓：トレーサリー", pos: [X, 7.3, -L / 2 - 0.15] });
    for (let k = 0; k < 12; k++) beam(ng, [X + 0.5 * Math.cos(TAU * k / 12), 7.3 + 0.5 * Math.sin(TAU * k / 12)], [X + 1.25 * Math.cos(TAU * k / 12), 7.3 + 1.25 * Math.sin(TAU * k / 12)], { z: -L / 2 - 0.15, w: 0.1, h: 0.06, name: "バラ窓：トレーサリー" });
    const th = [-1, 1].map(() => arrow(root, 'blue', { name: "ヴォールトの推力" })), back = [-1, 1].map(() => arrow(root, 'red', { name: "押し返す控え壁" }));
    labels.push(mark("飛び梁", () => V(X + 4.4, 7.9, L / 2)), mark('clerestory', () => V(X - 2.3, 5, L / 2 + 0.2), 'axis'), mark('triforium', () => V(X - 2.3, 3.45, L / 2 + 0.2), 'axis'), mark('arcade', () => V(X - 2.3, 1.6, L / 2 + 0.2), 'axis'), mark("バラ窓", () => V(X, H + 4.2, -L / 2), 'axis'));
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
    ground(root, { at: [X + 1.6, 0, 0], w: L + 6, d: Wd + 4, name: "地面" });
    const cg = A('chapel', "礼拝堂", `パドヴァ、${M.ARENA.consecrated}年献堂。簡素なレンガの箱`);
    part(cg, box(L, Hh, 0.15, 0.01), { pal: 'paper', tone: 'mid', name: "北の壁（窓なし：すべてフレスコ）", pos: [X, Hh / 2, -Wd / 2] });
    // the entrance (west) wall with the Last Judgment over a triple window; the chancel arch at the altar end
    pierced(cg, { at: [X - L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 0.5, 1.1), lancet(-0.25, 2.2, 0.16, 2.6), lancet(0, 2.2, 0.16, 2.7), lancet(0.25, 2.2, 0.16, 2.6)], name: "入口の壁：最後の審判" });
    pierced(cg, { at: [X + L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 1.3, 2.3)], name: "内陣アーチ：受胎告知、その上に玉座の神" });
    part(cg, box(L, 0.6, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "南の壁（切り取り、背の高い窓六つ）", pos: [X, 0.3, Wd / 2] });
    const vg = A('vault', "樽型ヴォールト", "青く塗られ、金の星がちりばめられている");
    vault(vg, { at: [X, Hh, 0], w: Wd, len: L, pal: 'blue', name: "樽型ヴォールト、星のある青", opacity: 0.45 }).rotation.y = Math.PI / 2;
    const pan = easel(root, X, { w: L - 0.4, h: Hh - 0.2, z: -Wd / 2 + 0.1, y: 0.1, frame: 0, pal: 'paper', name: "北の壁" });
    const tg = A('tiers', "三つの段の物語", "ヨアキムとアンナ、聖母、そしてキリストの生涯と受難");
    const cells = [];
    for (let t = 0; t < tiers; t++) for (let i = 0; i < per; i++) {
      const v0 = 0.72 - t * 0.25, u0 = 0.03 + i * 0.16, lam = t === tiers - 1 && i === per - 2;
      cells.push({ m: lam ? null : cell(tg, pan, [u0, v0, u0 + 0.14, v0 + 0.21], { pal: 'base', name: "フレスコの一場面" }), lam, u0, v0 });
      // in every scene, a few figures on a ground line: Giotto's solid, weighty people
      if (!lam) for (let f = 0; f < 3; f++) fig(tg, pan, [u0 + 0.03 + f * 0.04 + (i % 2) * 0.01, v0 + 0.02], 0.12, { pal: 'dark', tone: 'lo', name: "フレスコ画の場面の人物たち", lift: 0.08, d: 0.01 });
    }
    for (let i = 0; i < per; i++) cell(tg, pan, [0.03 + i * 0.16, 0.03, 0.17 + i * 0.16, 0.18], { pal: 'dark', tone: 'lo', name: "美徳と悪徳（腰壁のグリザイユ）" });
    const lg = A('lamentation', "キリストの哀悼", "ジョット、フレスコ、1305年ごろ");
    const lc = cells.find(c => c.lam);
    cell(lg, pan, [lc.u0, lc.v0, lc.u0 + 0.14, lc.v0 + 0.21], { pal: 'red', name: "キリストの哀悼（フレスコ）" });
    // the Lamentation large: the ridge falling right to left to Christ's head, mourners round him, two seen from
    // behind, John flinging his arms back, ten angels wailing in the sky
    const lp = easel(root, X + L / 2 + 2.3, { w: 2.8, h: 2.6, z: 0.4, name: "拡大した「キリストの哀悼」", parent: lg });
    sil(lg, lp, [[0.18, 0.3], [0.95, 0.72], [1, 0.72], [1, 0.02], [0.18, 0.02]], { pal: 'paper', tone: 'lo', name: "岩だらけの丘の斜面", lift: 0.01, d: 0.01 });
    sil(lg, lp, [[0.78, 0.63], [0.8, 0.63], [0.81, 0.9], [0.86, 0.95], [0.85, 0.96], [0.8, 0.92], [0.79, 0.96], [0.78, 0.96]], { pal: 'dark', name: "葉のない木（枯れた知恵の木）", lift: 0.02 });
    guide(lg, lp, [0.95, 0.72], [0.18, 0.3], { pal: 'red', name: "キリストの頭へと傾斜する岩の稜線", lift: 0.14, r: 0.025 });
    fig(lg, lp, [0.36, 0.1], 0.3, { pose: 'nude', rot: Math.PI / 2, w: 0.9, pal: 'paper', name: "死せるキリスト、嘆く人々の膝に横たえられている", lift: 0.06 });
    fig(lg, lp, [0.13, 0.04], 0.26, { pose: 'sit', flip: true, lean: 0.1, pal: 'red', name: "マリア、息子の頭を抱いている", lift: 0.05 });
    fig(lg, lp, [0.08, 0.0], 0.24, { pose: 'back', pal: 'ink', name: "後ろ姿の嘆く人", lift: 0.12 });
    fig(lg, lp, [0.32, 0.0], 0.22, { pose: 'back', pal: 'ink', name: "後ろ姿の嘆く人", lift: 0.12 });
    fig(lg, lp, [0.44, 0.06], 0.18, { pose: 'kneel', pal: 'dark', name: "マグダラのマリア、キリストの足元に", lift: 0.05 });
    fig(lg, lp, [0.55, 0.06], 0.32, { lean: -0.25, pal: 'dark', name: "聖ヨハネ、両腕を後ろへ投げ出している", lift: 0.05, extra: [[[-0.08, 0.75], [-0.42, 0.88], [-0.44, 0.83], [-0.1, 0.68]], [[0.08, 0.75], [0.36, 0.95], [0.4, 0.9], [0.1, 0.68]]] });
    for (const [u, hh] of [[0.68, 0.36], [0.8, 0.37], [0.9, 0.34], [0.05, 0.36], [0.2, 0.33]]) fig(lg, lp, [u, 0.06], hh, { pal: 'dark', name: "立っている嘆く人", lift: 0.03 });
    for (let i = 0; i < 10; i++) { const u = 0.08 + 0.065 * i + 0.02 * Math.sin(i * 2.3), v = 0.72 + 0.17 * ((i * 7) % 5) / 4; sil(lg, lp, circ([u, v], 0.035, 0.03, 10).concat([[u + 0.03, v - 0.02], [u + 0.08, v - 0.05], [u + 0.04, v - 0.03]]), { pal: 'dark', tone: 'mid', name: "泣き叫ぶ天使", lift: 0.03 }); }
    const cur = dot(root, { r: 0.12, pal: 'red', name: "読む順序" }); cur.userData.home = null;
    labels.push(mark("キリストの哀悼", () => pan.P(lc.u0 + 0.07, lc.v0 - 0.02, 0.3)), mark('vault', () => V(X, Hh + 1.5, 0), 'axis'), mark('dado', () => pan.P(-0.02, 0.1, 0.2), 'axis'), mark('ridge', () => lp.P(0.8, 0.82, 0.3)), mark("内陣アーチ", () => V(X + L / 2, Hh + 0.3, 0.6), 'axis'));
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
    const X = ST.haggadah, pan = easel(root, X, { w: 3.4, h: 4.2, name: "全面ミニアチュール（金箔の地）" });
    const hg = A('haggadah', "1ページに四つの場面", `全面ミニアチュール${M.HAGGADAH.pages}枚、それぞれ${M.HAGGADAH.cells}区画`);
    const R = [[0.52, 0.52, 0.95, 0.95], [0.05, 0.52, 0.48, 0.95], [0.52, 0.05, 0.95, 0.48], [0.05, 0.05, 0.48, 0.48]];
    // the figures in each compartment: [u within, height, pose, lean], and what stands among them
    const CAST = [
      [[0.12, 0.62, 'stand', 0.1], [0.32, 0.6, 'stand', -0.1], [0.62, 0.66, 'sit', 0], [0.82, 0.6, 'stand', 0.15]],
      [[0.12, 0.64, 'sit', 0], [0.4, 0.6, 'stand', 0.12], [0.6, 0.58, 'stand', 0.12], [0.8, 0.6, 'stand', 0.12]],
      [[0.15, 0.6, 'stand', 0.2], [0.35, 0.6, 'stand', -0.2], [0.55, 0.6, 'stand', 0.2], [0.75, 0.6, 'stand', -0.2]],
      [[0.15, 0.6, 'stand', 0.05], [0.4, 0.4, 'kneel', 0], [0.65, 0.6, 'stand', -0.1], [0.85, 0.58, 'stand', 0]],
    ];
    R.forEach(([u0, v0, u1, v1], i) => {
      cell(hg, pan, [u0, v0, u1, v1], { pal: 'dark', tone: 'lo', name: `場面${i + 1}（金地、ダイヤパターンの打ち出し）`, d: 0.02 });
      outline(hg, pan, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], { pal: 'dark', name: "彩色された枠", r: 0.016, lift: 0.07 });
      cell(hg, pan, [u0, v0, u1, v0 + 0.06], { pal: 'base', tone: 'lo', name: "地面の帯", lift: 0.05, d: 0.02 });
      for (const [f, hh, pose, lean] of CAST[i]) fig(hg, pan, [u0 + (u1 - u0) * f, v0 + 0.05], (v1 - v0) * hh, { pose, lean, w: 0.8, pal: 'paper', lift: 0.1, name: ["ファラオの前のモーセとアロン（災厄）", "玉座のファラオ、去っていくイスラエルの民", "ミリアムとタンバリンで踊る女たち", "過越祭のために掃除しパンを焼く一家"][i] });
    });
    // a throne and a house: the settings of two of the scenes
    sil(hg, pan, [[0.53, 0.58], [0.6, 0.58], [0.6, 0.8], [0.53, 0.86]], { pal: 'ink', name: "ファラオの玉座", lift: 0.06 });
    sil(hg, pan, [[0.38, 0.1], [0.47, 0.1], [0.47, 0.3], [0.425, 0.36], [0.38, 0.3]], { pal: 'base', name: "過越祭のために掃除されている家", lift: 0.06 });
    const og = A('order', "右から左へ", "場面はヘブライ語と同じ向きに読む");
    const fr = Array.from({ length: 4 }, () => guide(og, pan, [0, 0], [0, 0], { pal: 'red', name: "読む順序", lift: 0.16, r: 0.035 }));
    labels.push(...R.map((r, i) => mark(`${i + 1}`, () => pan.P((r[0] + r[2]) / 2, r[3] - 0.04, 0.3), 'tick')), mark("右から左へ読む", () => pan.P(0.5, 1.06, 0.2)));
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
    slab(root, [[-cw / 2 - 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, cd / 2 + 0.8], [-cw / 2 - 0.8, cd / 2 + 0.8]], { at: [X, 0, 0], h: 0.1, pal: 'base', name: "中庭の床" });
    const cg = A('court', "獅子の中庭", `庭のある中庭を囲む細い大理石の円柱${M.LIONS.columns}本`);
    const per = 2 * (cw + cd), cols = [], side = { n: [], s: [], e: [], w: [] };
    for (let i = 0; i < M.LIONS.columns; i++) {
      let d = per * i / M.LIONS.columns, x, z, sd;
      if (d < cw) { x = -cw / 2 + d; z = -cd / 2; sd = 'n'; } else if ((d -= cw) < cd) { x = cw / 2; z = -cd / 2 + d; sd = 'e'; } else if ((d -= cd) < cw) { x = cw / 2 - d; z = cd / 2; sd = 's'; } else { d -= cw; x = -cw / 2; z = cd / 2 - d; sd = 'w'; }
      cols.push(cyl(0.04, ch, 8).translate(X + x, 0.1 + ch / 2, z), box(0.12, 0.08, 0.12, 0.01).translate(X + x, 0.1 + ch + 0.04, z)); side[sd].push(sd === 'n' || sd === 's' ? x : z);
    }
    part(cg, merge(cols), { pal: 'paper', tone: 'mid', name: "大理石の円柱（細く、単独と対になったもの）" });
    // the arcade on each side: a band of stucco whose underside is a run of stilted arches, one between each pair of columns
    const band = (xs, len) => { const s = new THREE.Shape(); xs = [...xs].sort((a, b) => a - b); s.moveTo(-len / 2, top); s.lineTo(len / 2, top); s.lineTo(len / 2, ch + 0.15);
      for (let i = xs.length - 1; i > 0; i--) { const a = xs[i], b = xs[i - 1], r = (a - b) / 2; for (let k = 0; k <= 6; k++) s.lineTo(a - r + r * Math.cos(Math.PI * k / 6), ch + 0.18 + r * 0.6 + r * Math.sin(Math.PI * k / 6)); }
      s.lineTo(-len / 2, ch + 0.15); s.lineTo(-len / 2, top); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).translate(0, 0, -0.125); };
    for (const sz of [-1, 1]) part(cg, band(side[sz < 0 ? 'n' : 's'], cw + 0.2), { pal: 'paper', tone: 'mid', name: "アーケード：彫刻された漆喰の持ち上げアーチ（ムカルナスと格子）", pos: [X, 0.1, sz * cd / 2], ex: [0, 0.6, 0] });
    for (const sx of [-1, 1]) part(cg, band(side[sx < 0 ? 'w' : 'e'].map(z => -z), cd + 0.2).rotateY(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "アーケード：彫刻された漆喰の持ち上げアーチ（ムカルナスと格子）", pos: [X + sx * cw / 2, 0.1, 0], ex: [0, 0.6, 0] });
    // gallery roofs, the halls' walls behind, and the two pavilions jutting in at the short ends
    for (const sz of [-1]) { beam(cg, [X - cw / 2 - 0.6, top + 0.1], [X + cw / 2 + 0.6, top + 0.1], { z: sz * (cd / 2 + 0.45), w: 1.1, h: 0.12, pal: 'base', name: "瓦葺きの回廊の屋根" }); part(cg, box(cw + 1.6, top + 0.4, 0.2, 0.01), { pal: 'base', tone: 'lo', name: sz < 0 ? "二姉妹の間（北）の壁" : "アベンセラヘスの間（南）の壁", pos: [X, (top + 0.4) / 2, sz * (cd / 2 + 1)], ...(sz > 0 ? { mat: shadeMat('base', { opacity: 0.2 }) } : {}) }); }
    for (const sx of [-1, 1]) {
      const px = X + sx * (cw / 2 - 0.55);
      for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) part(cg, cyl(0.045, ch, 8), { pal: 'paper', name: "亭の円柱", pos: [px + dx, 0.1 + ch / 2, dz] });
      part(cg, box(1.1, top - ch - 0.1, 1.1, 0.01), { pal: 'paper', name: "亭（内部にムカルナスのドーム）", pos: [px, (top + ch) / 2 + 0.1, 0] });
      part(cg, new THREE.ConeGeometry(0.85, 0.7, 4).rotateY(Math.PI / 4), { pal: 'base', name: "亭のピラミッド形の屋根", pos: [px, top + 0.5, 0] });
    }
    const fg = A('fountain', "獅子の噴水", `${M.LIONS.lions}頭の大理石の獅子に支えられた水盤`);
    part(fg, cyl(0.55, 0.16, 12), { pal: 'red', tone: 'hi', name: "十二角形の水盤、縁に詩が彫られている", pos: [X, 0.66, 0], ex: [0, 0.5, 0] });
    part(fg, cyl(0.12, 0.25, 12), { pal: 'red', name: "水盤の脚", pos: [X, 0.45, 0] });
    for (let i = 0; i < M.LIONS.lions; i++) {
      const a = TAU * i / M.LIONS.lions, g = new THREE.Group(); g.position.set(X + 0.42 * Math.sin(a), 0.1, 0.42 * Math.cos(a)); g.rotation.y = a; fg.add(g);
      part(g, box(0.12, 0.2, 0.24, 0.03), { pal: 'red', name: "ライオン（胴体）", pos: [0, 0.12, -0.02] }); part(g, box(0.15, 0.17, 0.12, 0.03), { pal: 'red', name: "ライオン（頭とたてがみ、外向き）", pos: [0, 0.27, 0.1] });
      for (const sx of [-1, 1]) part(g, box(0.035, 0.12, 0.035, 0.01), { pal: 'red', name: "ライオン（脚）", pos: [sx * 0.04, 0.06, 0.12] });
    }
    const wg = A('channels', "四本の水路", "四つの広間へ流れ出る水：楽園の四つの川");
    const dirs = [[1, 0, cw / 2], [-1, 0, cw / 2], [0, 1, cd / 2], [0, -1, cd / 2]];
    for (const [dx, dz, l] of dirs) part(wg, box(dx ? l - 0.6 : 0.16, 0.05, dz ? l - 0.6 : 0.16, 0.01), { pal: 'blue', tone: 'mid', name: "水路", pos: [X + dx * (l + 0.6) / 2, 0.13, dz * (l + 0.6) / 2] });
    const drops = dirs.flatMap(d => [0, 1, 2].map(k => { const m = part(wg, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "流れる水" }); m.userData.home = null; return { m, d, k }; }));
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
    part(root, box(cw + 2 * ww + 1.4, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "スタンド", pos: [X, 0.25, 0] });
    const ctr = A('center', "中央パネル：受胎告知", "フランドルの中流家庭の部屋");
    const pan = panel(ctr, { at: [X, y0, 0], w: cw, h: ch, name: "中央パネル（板に油彩）" }); pan.group.updateMatrixWorld(true);
    sil(ctr, pan, [[0, 0], [1, 0], [0.86, 0.5], [0.1, 0.52]], { pal: 'base', tone: 'lo', name: "タイルの床、こちらへ傾けて描いている", lift: 0.0, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.5], [0.56, 0.74]]) { cell(ctr, pan, [u0, 0.68, u1, 0.95], { pal: 'paper', name: "窓（格子の雨戸、空が見える）", lift: 0.04, d: 0.02 }); guide(ctr, pan, [(u0 + u1) / 2, 0.68], [(u0 + u1) / 2, 0.95], { pal: 'dark', name: "窓の中桟", r: 0.012, lift: 0.05 }); }
    disc(ctr, pan, [0.13, 0.86], 0.06, { pal: 'paper', name: "小さな丸窓", lift: 0.03 });
    sil(ctr, pan, [[0.74, 0.12], [0.98, 0.18], [0.98, 0.42], [0.74, 0.36]], { pal: 'dark', tone: 'lo', name: "暖炉のそばの長いベンチ", lift: 0.02 });
    fig(ctr, pan, [0.22, 0.1], 0.5, { pose: 'kneel', flip: true, pal: 'dark', name: "ガブリエル、ひざまずき、白い衣", lift: 0.05, extra: [[[-0.02, 0.6], [-0.3, 0.95], [-0.36, 0.9], [-0.1, 0.52]]] });
    fig(ctr, pan, [0.72, 0.1], 0.42, { pose: 'sit', w: 1.6, pal: 'ink', name: "マリア、本を読み、赤い衣で床に座っている", lift: 0.06 });
    sil(ctr, pan, [...circ([0.47, 0.34], 0.12, 0.05, 16)], { pal: 'paper', name: "丸いテーブル", lift: 0.05 });
    sil(ctr, pan, [[0.46, 0.34], [0.48, 0.34], [0.49, 0.12], [0.45, 0.12]], { pal: 'paper', name: "テーブルの脚", lift: 0.04 });
    sil(ctr, pan, [[0.4, 0.37], [0.44, 0.37], [0.45, 0.44], [0.39, 0.44]], { pal: 'dark', name: "ユリを挿した水差し（マリアの純潔）", lift: 0.08 });
    guide(ctr, pan, [0.42, 0.44], [0.41, 0.56], { pal: 'dark', name: "ユリ", r: 0.012, lift: 0.08 });
    guide(ctr, pan, [0.52, 0.37], [0.52, 0.45], { pal: 'ink', name: "消えたばかりのろうそく", r: 0.014, lift: 0.08 });
    const rg = A('rays', "窓からの光線", "十字架を担う小さなキリストの子が、その光に乗って滑り込んでくる");
    guide(rg, pan, [0.14, 0.86], [0.62, 0.6], { pal: 'red', name: "光線", lift: 0.12 });
    const kid = dot(rg, { r: 0.07, pal: 'red', name: "十字架を担うキリストの子" }); kid.userData.home = null;
    const wg = A('wings', "翼部", "左：ひざまずく寄進者たち、右：ヨセフの工房");
    const wing = (sx, nm) => { const p = new THREE.Group(); p.position.set(X + sx * (cw / 2 + 0.05), y0, 0); wg.add(p); const q = panel(p, { at: [sx * ww / 2, 0, 0], w: ww, h: ch * 0.92, name: nm }); p.updateMatrixWorld(true); return { p, q }; };
    const L = wing(-1, "左翼：扉のところでひざまずく寄進者たち"), R = wing(1, "右翼：ねずみ捕りを作るヨセフ");
    // left: a walled garden, the donors kneeling before the open door of the room, a messenger at the gate behind
    sil(L.p, L.q, [[0, 0.62], [1, 0.62], [1, 0.68], [0, 0.68]], { pal: 'dark', tone: 'lo', name: "庭園の壁", lift: 0.02 });
    sil(L.p, L.q, [[0.78, 0.1], [1, 0.1], [1, 0.85], [0.78, 0.8]], { pal: 'dark', tone: 'mid', name: "部屋に通じる開いた扉", lift: 0.02 });
    fig(L.p, L.q, [0.3, 0.08], 0.42, { pose: 'kneel', pal: 'blue', name: "寄進者ヤン・インゲルブレヒト、ひざまずいている", lift: 0.05 });
    fig(L.p, L.q, [0.58, 0.08], 0.38, { pose: 'kneel', pal: 'blue', name: "その妻、ロザリオを持ってひざまずいている", lift: 0.05 });
    fig(L.p, L.q, [0.15, 0.62], 0.24, { pal: 'dark', name: "町の門の使者", lift: 0.04 });
    // right: Joseph at his bench, a mousetrap on the sill of the window that opens on the town square
    cell(R.p, R.q, [0.45, 0.62, 0.95, 0.9], { pal: 'paper', name: "町の広場に面した窓", lift: 0.04, d: 0.02 });
    sil(R.p, R.q, [[0.05, 0.3], [0.85, 0.34], [0.85, 0.38], [0.05, 0.34]], { pal: 'dark', name: "作業台、道具がのっている", lift: 0.03 });
    fig(R.p, R.q, [0.3, 0.06], 0.52, { pose: 'sit', pal: 'dark', name: "大工のヨセフ、穴を開けている", lift: 0.05 });
    cell(R.p, R.q, [0.58, 0.58, 0.72, 0.64], { pal: 'ink', name: "窓台のネズミ捕り（悪魔を捕らえる餌としてのキリスト）", lift: 0.05 });
    labels.push(mark('rays', () => pan.P(0.3, 0.92, 0.3)), mark('donors', () => L.p.localToWorld(T1.set(-ww / 2, ch, 0.2)), 'axis'), mark("ヨセフ", () => R.p.localToWorld(T2.set(ww / 2, ch, 0.2)), 'axis'), mark("マリア", () => pan.P(0.75, 0.6, 0.3), 'axis'), mark("ガブリエル", () => pan.P(0.2, 0.66, 0.3), 'axis'));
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
    const X = ST.lippi, pan = easel(root, X, { w: 2.6, h: 3.9, name: "パネル（板にテンペラ）" });
    const lg = A('lippi', W(71).title, `${W(71).artist} · ${W(71).date}`);
    const bg = A('window', "窓", "額縁の中の額縁、風景に向かって開く");
    cell(bg, pan, [0.06, 0.4, 0.94, 0.95], { pal: 'blue', tone: 'lo', name: "窓から見える風景", d: 0.01, lift: 0.03 });
    sil(bg, pan, [[0.06, 0.4], [0.06, 0.62], [0.16, 0.7], [0.24, 0.63], [0.34, 0.78], [0.42, 0.66], [0.5, 0.6], [0.66, 0.66], [0.76, 0.58], [0.86, 0.72], [0.94, 0.64], [0.94, 0.4]], { pal: 'paper', tone: 'mid', name: "岩山、川、城壁のある町", lift: 0.02, d: 0.01 });
    outline(bg, pan, [[0.06, 0.4], [0.94, 0.4], [0.94, 0.95], [0.06, 0.95]], { pal: 'blue', name: "窓枠（彩色した石）", r: 0.035 });
    sil(lg, pan, [[0.42, 0.02], [0.9, 0.02], [0.86, 0.3], [0.78, 0.5], [0.72, 0.62], [0.64, 0.64], [0.6, 0.6], [0.52, 0.5], [0.45, 0.52], [0.43, 0.47], [0.52, 0.42], [0.5, 0.3]], { pal: 'ink', name: "マリア、横顔、手を合わせて祈っている", lift: 0.06 });
    disc(lg, pan, [0.63, 0.72], 0.065, { pal: 'ink', name: "マリアの頭、子のほうを向いている", lift: 0.06 });
    sil(lg, pan, circ([0.66, 0.77], 0.08, 0.035, 12), { pal: 'dark', name: "ベールと真珠の頭飾り", lift: 0.12 });
    sil(lg, pan, [[0.88, 0.02], [0.98, 0.02], [0.98, 0.38], [0.88, 0.38]], { pal: 'dark', tone: 'mid', name: "椅子に彫られた肘掛け", lift: 0.05 });
    fig(lg, pan, [0.32, 0.22], 0.3, { pose: 'nude', lean: 0.35, pal: 'paper', name: "母に手を伸ばす幼子キリスト", lift: 0.1, extra: [[[0.06, 0.78], [0.38, 0.86], [0.36, 0.9], [0.04, 0.84]]] });
    fig(lg, pan, [0.42, 0.0], 0.28, { pal: 'dark', name: "子を支える天使", lift: 0.08 });
    fig(lg, pan, [0.17, 0.0], 0.34, { pal: 'paper', name: "鑑賞者に向かってにやりと笑う天使", lift: 0.12 });
    const gg = A('gaze', "天使の視線", "絵の外、こちらへ向けられている");
    const gz = rod(gg, { r: 0.035, pal: 'red', name: "鑑賞者に向けられた天使の視線" });
    labels.push(mark('angel', () => pan.P(0.12, 0.38, 0.3)), mark('window', () => pan.P(0.8, 1.02, 0.2), 'axis'), mark("マリア", () => pan.P(0.75, 0.88, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.1, 0.5, M.U(s, 'lippi')) * (1 - smooth(0.85, 0.98, M.U(s, 'lippi'))); setRod(gz, pan.P(0.17, 0.31, 0.2), pan.P(0.17, 0.31, 0.2 + 4 * k)); gz.visible = k > 0.01; });
  }

  // ---------- 3.1 Birth of Venus: the figure's axis and the tilt of hips and shoulders; the winds' breath ----------
  {
    SC = 'venus';
    // Uffizi, about 172.5 × 278.5 cm: Venus on the shell at the centre, the two winds entwined at the upper left, the
    // Hora on the shore at the right with a cloak, orange trees at the right edge, a high horizon over a pale sea
    const X = ST.venus, pan = easel(root, X, { w: 5.4, h: 3.4, name: "カンヴァス（カンヴァスにテンペラ）" });
    const pg = A('panel', W(72).title, `${W(72).artist} · ${W(72).date}`);
    cell(pg, pan, [0.02, 0.03, 0.8, 0.68], { pal: 'base', tone: 'lo', name: "海（様式化されたV字形の波）", d: 0.01, lift: 0.03 });
    sil(pg, pan, [[0.68, 0.03], [0.98, 0.03], [0.98, 0.62], [0.9, 0.6], [0.84, 0.4], [0.78, 0.25], [0.7, 0.12]], { pal: 'dark', tone: 'mid', name: "右手の岸", lift: 0.02, d: 0.02 });
    for (const u of [0.85, 0.92]) { sil(pg, pan, [[u - 0.006, 0.55], [u + 0.006, 0.55], [u + 0.006, 0.97], [u - 0.006, 0.97]], { pal: 'ink', name: "オレンジの木の幹", lift: 0.05 }); disc(pg, pan, [u, 0.88], 0.1, { pal: 'dark', name: "オレンジの木（メディチ家の木）", lift: 0.04 }); }
    sil(pg, pan, [[0.4, 0.04], [0.6, 0.04], [0.62, 0.1], [0.57, 0.18], [0.5, 0.21], [0.43, 0.18], [0.38, 0.1]], { pal: 'paper', name: "ホタテ貝", lift: 0.05 });
    fig(pg, pan, [0.5, 0.12], 0.8, { pose: 'nude', w: 0.85, lean: -0.04, pal: 'dark', name: "ヴィーナス", lift: 0.08, extra: [[[0.04, 0.95], [0.12, 0.9], [0.14, 0.62], [0.1, 0.45], [0.06, 0.62], [0.06, 0.88]]] });
    fig(pg, pan, [0.78, 0.18], 0.68, { lean: -0.18, pal: 'base', name: "外套を差し出すホーラ（季節の女神）", lift: 0.06, extra: [[[-0.1, 0.72], [-0.5, 0.82], [-0.56, 0.48], [-0.42, 0.3], [-0.12, 0.5]]] });
    const vg = A('venus', "恥じらいのヴィーナス（ウェヌス・プディカ）", "古代の彫像の型にみられる慎み深いポーズ、体重を片脚にかける");
    guide(vg, pan, [0.505, 0.13], [0.49, 0.93], { pal: 'red', name: "人物の軸", lift: 0.16 });
    guide(vg, pan, [0.465, 0.48], [0.545, 0.51], { pal: 'red', name: "傾いた腰", lift: 0.16 }); guide(vg, pan, [0.46, 0.77], [0.54, 0.745], { pal: 'red', name: "反対側に傾いた肩", lift: 0.16 });
    const wg = A('winds', "風", "ゼフュロスともう一柱の風が彼女を岸へ吹き寄せる");
    // the two winds, wrapped together and flying in on a diagonal, wings spread behind them
    sil(wg, pan, [[0.04, 0.6], [0.12, 0.66], [0.22, 0.74], [0.3, 0.8], [0.32, 0.86], [0.27, 0.9], [0.18, 0.86], [0.08, 0.78], [0.03, 0.68]], { pal: 'blue', tone: 'hi', name: "ゼフィロスと仲間の風、からみ合っている", lift: 0.06 });
    sil(wg, pan, [[0.1, 0.8], [0.06, 0.97], [0.16, 0.9], [0.2, 0.98], [0.22, 0.84]], { pal: 'blue', tone: 'mid', name: "両翼", lift: 0.05 });
    for (let i = 0; i < 6; i++) disc(wg, pan, [0.3 + 0.025 * i, 0.55 + 0.06 * Math.sin(i * 2.1)], 0.018, { pal: 'blue', tone: 'mid', name: "降るバラ", lift: 0.05 });
    const br = [0, 1, 2].map(k => guide(wg, pan, [0, 0], [0, 0], { pal: 'blue', name: "風の息", r: 0.02, lift: 0.1 }));
    labels.push(mark('axis', () => pan.P(0.5, 1.0, 0.3)), mark('winds', () => pan.P(0.17, 1.02, 0.2), 'axis'), mark("ホーラ", () => pan.P(0.8, 0.95, 0.3), 'axis'), mark('shell', () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'venus'); br.forEach((g, k) => { const f = M.frac(u * 2 + k / 3), a = [0.3 + 0.02 * k, 0.8 - 0.04 * k]; g.set(a, [a[0] + 0.12 * Math.sin(Math.PI * f) + 0.01, a[1] - 0.06 * Math.sin(Math.PI * f)]); }); });
  }

  // ---------- 3.1 the Sistine Chapel: the ceiling's nine scenes lit in the order they were painted, door to altar ----------
  {
    SC = 'sistine';
    // the chapel is about 40.9 × 13.4 m and 20.7 m high; six tall windows a side; on the ceiling, nine Genesis scenes
    // alternating small (framed by four ignudi) and large down the centre, twelve seers on thrones (five a side and one
    // at each end), spandrels between them, four corner pendentives
    const X = ST.sistine, L = 10, Wd = 3.3, Hh = 5;
    ground(root, { at: [X, 0, 0], w: L + 2, d: Wd + 3, name: "礼拝堂の床" });
    const wg = A('chapel', "礼拝堂", "シクストゥス4世のために建てられた。長さ約40 m、高さはその半分");
    const win = Array.from({ length: 6 }, (_, i) => roundHead(-L / 2 + L * (i + 0.5) / 6, 3.3, 0.7, 4.5));
    pierced(wg, { at: [X, 0, -Wd / 2], len: L, h: Hh, t: 0.12, along: 'x', holes: win, tone: 'lo', name: "側壁：モーセとキリストのフレスコの上に六つの窓" });
    part(wg, box(L, Hh, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "側壁（切り取り）", pos: [X, Hh / 2, Wd / 2], mat: shadeMat('paper', { opacity: 0.12 }) });
    part(wg, box(L - 0.1, 0.9, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "彩色された幕（いちばん下の帯）", pos: [X, 1.05, -Wd / 2 + 0.08] });
    for (let i = 0; i < 6; i++) part(wg, box(L / 6 - 0.2, 1.1, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "モーセの生涯のフレスコ（ボッティチェリ、ペルジーノほか）", pos: [X - L / 2 + L * (i + 0.5) / 6, 2.2, -Wd / 2 + 0.08] });
    part(wg, box(0.3, 1, Wd, 0.01), { pal: 'paper', tone: 'lo', name: "礼拝堂を仕切る大理石の仕切り（カンチェッラータ）", pos: [X + 1, 0.5, 0], mat: shadeMat('paper', { opacity: 0.5 }) });
    const jg = A('judgment', "最後の審判", `祭壇壁、${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`);
    const jp = panel(jg, { at: [X - L / 2, 0, 0], w: Wd, h: Hh, frame: 0, pal: 'board', name: "最後の審判（祭壇壁）" }); jp.group.rotation.y = Math.PI / 2; jp.group.updateMatrixWorld(true);
    // Christ the judge high in the centre with Mary, saints wheeling round him, the dead rising at the lower left, the
    // damned falling at the right, Charon's boat at the bottom right, angels with the cross and column in the lunettes
    cell(jg, jp, [0.02, 0.15, 0.98, 0.86], { pal: 'blue', tone: 'lo', name: "空（ラピスラズリの青）", d: 0.01, lift: 0.03 });
    ring(jg, jp, [0.5, 0.6], 0.3, 0.17, { pal: 'blue', name: "キリストを囲む聖人たちの輪", r: 0.015 }, 24);
    fig(jg, jp, [0.5, 0.56], 0.14, { pose: 'nude', w: 1.3, pal: 'ink', name: "裁き主キリスト、右腕を上げている", lift: 0.08, extra: [[[0.08, 0.78], [0.3, 0.98], [0.34, 0.94], [0.1, 0.7]]] });
    fig(jg, jp, [0.565, 0.56], 0.1, { pose: 'sit', flip: true, pal: 'dark', name: "マリア、顔をそむけている", lift: 0.08 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.12 + 0.07 * i, 0.18 + 0.05 * i], 0.08, { pose: 'nude', lean: 0.3, pal: 'dark', name: "審判に向けてよみがえる死者", lift: 0.05 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.62 + 0.06 * i, 0.42 - 0.045 * i], 0.08, { pose: 'nude', rot: 2.6, pal: 'dark', name: "地獄へ落ちる罪人たち", lift: 0.05 });
    sil(jg, jp, [[0.66, 0.02], [0.96, 0.02], [0.98, 0.1], [0.62, 0.1]], { pal: 'ink', name: "罪人たちを渡すカロンの舟", lift: 0.05 });
    for (const u of [0.25, 0.75]) sil(jg, jp, circ([u, 0.92], 0.2, 0.07, 14, 0, Math.PI).concat([[u - 0.2, 0.92]]), { pal: 'dark', tone: 'mid', name: "リュネット：十字架と柱を持つ天使", lift: 0.04 });
    const cpan = panel(root, { at: [X, Hh, 0], w: L, h: Wd, frame: 0.05, pal: 'board', name: "天井（上から見たところ。ヴォールトを平らに展開）", flat: true }); cpan.group.updateMatrixWorld(true);
    const cg = A('ceiling', "創世記の九つの場面", `${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}、ユリウス2世のために`);
    // nine scenes from the altar (u = 0) to the door: small, large, small … the small ones ringed by four ignudi
    const sw = [0.07, 0.125], x0 = 0.06, gap = (0.88 - 5 * sw[0] - 4 * sw[1]) / 8; let x = x0;
    const sc = M.GENESIS9.map((nm, i) => { const w = sw[i % 2], u0 = x; x += w + gap; const m = cell(cg, cpan, [u0, 0.33, u0 + w, 0.67], { pal: 'red', name: nm }); m.userData.home = null; return { m, u0, w }; });
    const sg = A('seers', `預言者${M.SISTINE.prophets}人とシビュラ${M.SISTINE.sibyls}人`, "縁に沿って座り、キリストの到来を予言した");
    sc.forEach(({ u0, w }, i) => { if (i % 2 === 0) for (const [du, v] of [[0, 0.26], [w, 0.26], [0, 0.74], [w, 0.74]]) disc(sg, cpan, [u0 + du, v], 0.035, { pal: 'dark', tone: 'mid', name: "イニュード（場面を縁取る裸の青年）", lift: 0.03, d: 0.02 }); });
    for (let i = 0; i < 5; i++) for (const v of [0.04, 0.8]) cell(sg, cpan, [0.13 + i * 0.17, v, 0.21 + i * 0.17, v + 0.16], { pal: 'blue', name: "玉座の預言者または巫女（デルフォイの巫女もそのひとり）" });
    for (const u of [0.0, 0.94]) cell(sg, cpan, [u + 0.01, 0.38, u + 0.05, 0.62], { pal: 'blue', name: u ? "ゼカリヤ、扉の上" : "ヨナ、祭壇の上" });
    for (let i = 0; i < 4; i++) for (const sv of [0, 1]) sil(sg, cpan, sv ? [[0.215 + i * 0.17, 1], [0.295 + i * 0.17, 1], [0.255 + i * 0.17, 0.83]] : [[0.215 + i * 0.17, 0], [0.295 + i * 0.17, 0], [0.255 + i * 0.17, 0.17]], { pal: 'dark', tone: 'mid', name: "窓の上のスパンドレル：キリストの祖先たち", lift: 0.02, d: 0.02 });
    for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) sil(cg, cpan, [[u, v], [u ? u - 0.1 : 0.1, v], [u, v ? v - 0.3 : 0.3]], { pal: 'dark', tone: 'lo', name: "隅のペンデンティヴ：イスラエルの救い（ダビデとゴリアテ、ユディト、青銅の蛇、ハマン）", lift: 0.02, d: 0.02 });
    labels.push(mark("祭壇壁：最後の審判", () => V(X - L / 2, Hh + 0.6, 0)), mark('entrance', () => V(X + L / 2, 0.4, 2.2), 'axis'), mark("アダムの創造", () => cpan.P(sc[3].u0 + sc[3].w / 2, 0.75, 0.4), 'axis'), mark("大洪水", () => cpan.P(sc[7].u0 + sc[7].w / 2, 0.75, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'sistine'); sc.forEach(({ m }, i) => grow(m, smooth(0.05 + 0.08 * (8 - i), 0.12 + 0.08 * (8 - i), u) * (1 - smooth(0.94, 1, u)))); });
  }

  // ---------- 3.1 Pontormo: figures circling an empty centre, no ground, no cross, no tomb ----------
  {
    SC = 'pontormo';
    // Capponi Chapel, about 313 × 192 cm: a crouching youth on tiptoe at the bottom, the body of Christ slanting from his
    // arms up to the left, Mary swooning at the upper right among the women, a small cloud at the upper left, Pontormo's
    // own face at the right edge; the figures stack up the panel round a hole of empty space
    const X = ST.pontormo, pan = easel(root, X, { w: 2.6, h: 4.2, name: "パネル（板に油彩）" });
    const pg = A('pontormo', W(78).title, `${W(78).artist} · ${W(78).date}`);
    for (const [u, v, h, o] of [[0.14, 0.06, 0.42, { lean: 0.15 }], [0.38, 0.5, 0.36, { lean: 0.2 }], [0.56, 0.6, 0.32, { lean: -0.1 }], [0.82, 0.42, 0.42, { lean: -0.2 }], [0.28, 0.62, 0.3, { lean: 0.15 }], [0.74, 0.7, 0.28, {}], [0.9, 0.08, 0.36, { lean: -0.1 }]])
      fig(pg, pan, [u, v], h, { ...o, w: 0.85, pal: 'dark', name: "嘆く人（引き伸ばされた体、淡く刺激的なピンクと青）", lift: 0.05 });
    fig(pg, pan, [0.66, 0.36], 0.46, { lean: 0.25, w: 0.9, pal: 'ink', name: "気を失うマリア", lift: 0.08 });
    fig(pg, pan, [0.46, 0.0], 0.3, { pose: 'kneel', w: 1.2, pal: 'paper', name: "つま先立ちでしゃがみ、こちらを見る青年", lift: 0.12 });
    disc(pg, pan, [0.93, 0.74], 0.045, { pal: 'dark', name: "右端のポントルモ自身", lift: 0.06 });
    sil(pg, pan, circ([0.2, 0.9], 0.13, 0.05, 14), { pal: 'paper', tone: 'mid', name: "小さな雲：唯一の背景", lift: 0.03 });
    const cg = A('christ', "キリストの身体", "斜めに掲げられ、十字架も墓も見えない");
    fig(cg, pan, [0.5, 0.26], 0.42, { pose: 'nude', rot: 1.25, pal: 'red', name: "死せるキリスト", lift: 0.1 });
    const vg = A('void', "空虚な中心", "目が主題を探すところに、何もない");
    ring(vg, pan, [0.5, 0.5], 0.1, 0.06, { pal: 'blue', name: "空虚な中心", r: 0.02 });
    const eye = dot(vg, { r: 0.06, pal: 'blue', name: "視線、空虚な中心をめぐる" }); eye.userData.home = null;
    labels.push(mark("地面がない", () => pan.P(0.5, -0.04, 0.3), 'axis'), mark("キリスト", () => pan.P(0.15, 0.48, 0.3)), mark("空虚な中心", () => pan.P(0.5, 0.6, 0.3), 'axis'), mark("マリア", () => pan.P(0.75, 0.62, 0.3), 'axis'));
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
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "印刷台" });
    const pan = easel(root, X, { w: 4.4, h: 3.2, flat: true, frame: 0.04, name: "紙の1枚" });
    const pg = A('print', "版画：律法と恩寵", "木版画、下に活版印刷の聖書の句");
    const law = cell(pg, pan, [0.03, 0.25, 0.49, 0.97], { pal: 'blue', tone: 'lo', name: "律法（左）：モーセ、死、悪魔が男を地獄へ追い立てる", d: 0.01 });
    const grace = cell(pg, pan, [0.51, 0.25, 0.97, 0.97], { pal: 'red', tone: 'lo', name: "恩寵（右）：洗礼者ヨハネが男を十字架のキリストへ導く", d: 0.01 });
    const text = Array.from({ length: 6 }, (_, i) => cell(pg, pan, [0.05 + i * 0.152, 0.04, 0.18 + i * 0.152, 0.2], { pal: 'base', name: "活版印刷の文字：ドイツ語の聖書の句", d: 0.01 }));
    for (const m of [law, grace, ...text]) m.userData.home = null;
    const bits = [
      sil(pg, pan, [[0.49, 0.25], [0.51, 0.25], [0.51, 0.97], [0.49, 0.97]], { pal: 'ink', name: "木：左は枯れ、右は葉をつけている" }),
      ...[[0.42, 0.85], [0.38, 0.75], [0.44, 0.65]].map(([u, v]) => sil(pg, pan, [[0.49, v - 0.04], [u, v], [0.49, v - 0.02]], { pal: 'ink', name: "葉のない枝（律法）" })),
      disc(pg, pan, [0.6, 0.8], 0.12, { pal: 'red', tone: 'hi', name: "葉の茂った樹冠（恩寵）" }),
      sil(pg, pan, circ([0.15, 0.88], 0.1, 0.06, 12, 0, Math.PI).concat([[0.05, 0.88]]), { pal: 'blue', name: "虹に座る裁き主キリスト" }),
      fig(pg, pan, [0.33, 0.62], 0.13, { pose: 'nude', pal: 'blue', name: "果実を取るアダムとエバ" }),
      fig(pg, pan, [0.38, 0.27], 0.28, { pal: 'blue', name: "板を持つモーセと預言者たち" }),
      fig(pg, pan, [0.22, 0.27], 0.26, { pose: 'nude', lean: -0.3, pal: 'ink', name: "地獄へ追い立てられる裸の男" }),
      fig(pg, pan, [0.28, 0.27], 0.26, { pose: 'nude', w: 0.7, pal: 'blue', name: "死（骸骨）と悪魔、男を追い立てる" }),
      sil(pg, pan, [[0.04, 0.26], [0.16, 0.26], [0.15, 0.36], [0.12, 0.31], [0.1, 0.4], [0.07, 0.32], [0.05, 0.38]], { pal: 'blue', name: "地獄の炎" }),
      sil(pg, pan, [[0.795, 0.4], [0.805, 0.4], [0.805, 0.92], [0.795, 0.92]], { pal: 'ink', name: "十字架" }),
      sil(pg, pan, [[0.76, 0.84], [0.84, 0.84], [0.84, 0.855], [0.76, 0.855]], { pal: 'ink', name: "十字架" }),
      fig(pg, pan, [0.8, 0.72], 0.16, { pose: 'nude', pal: 'red', name: "十字架のキリスト" }),
      fig(pg, pan, [0.6, 0.27], 0.3, { pal: 'red', name: "洗礼者ヨハネ、男に十字架を指し示す", extra: [[[0.08, 0.75], [0.42, 0.85], [0.42, 0.8], [0.1, 0.68]]] }),
      fig(pg, pan, [0.7, 0.27], 0.27, { pose: 'nude', pal: 'ink', name: "恩寵によって救われた同じ男" }),
      sil(pg, pan, [[0.85, 0.27], [0.95, 0.27], [0.95, 0.35], [0.85, 0.35]], { pal: 'red', name: "墓、死と悪魔の上によみがえったキリスト" }),
    ];
    const bg = A('block', "木版", "線を残してほかを彫り去り、インクをつけて刷る");
    const blk = part(bg, box(4.2, 0.4, 2.4, 0.03), { pal: 'paper', tone: 'mid', name: "版木（ナシなどのきめ細かい木）" }); blk.userData.home = null;
    labels.push(mark("法", () => pan.P(0.25, 1.06, 0.6)), mark("恩寵", () => pan.P(0.75, 1.06, 0.6)), mark('woodblock', () => blk.position.clone().add(V(0, 0.5, 0)), 'axis'));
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
    ground(root, { at: [X, 0, 0], w: 12, d: 13, name: "地面" });
    const ng = A('nave', "広い身廊が一つ", "側廊はなく、すべての目が祭壇と説教壇に向かう");
    slab(ng, [[-nw / 2, nz0], [nw / 2, nz0], [nw / 2, nz1], [-nw / 2, nz1]], { at: [X, 0.02, 0], h: 0.08, pal: 'red', name: "身廊の床" });
    const wg = A('walls', "ラテン十字", `ヴィニョーラの平面、${M.GESU.plan}：身廊、袖廊、後陣`);
    walls(wg, [[-nw / 2 - 1, nz0], [-nw / 2 - 1, -3.5], [-1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "外壁" });
    walls(wg, [[nw / 2 + 1, nz0], [nw / 2 + 1, -3.5], [1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "外壁" });
    const ap = new THREE.CylinderGeometry(1.5, 1.5, h, 24, 1, true, Math.PI / 2, Math.PI); const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(wg, ap, { pal: 'paper', name: "後陣（主祭壇）", pos: [X, h / 2, -3.5], mat: am });
    for (const [x, z] of [[-1.5, -0.5], [1.5, -0.5], [-1.5, -3.5], [1.5, -3.5]]) part(wg, box(0.5, h, 0.5, 0.02), { pal: 'paper', name: "交差部の柱", pos: [X + x, h / 2, z] });
    const cg = A('chapels', "側礼拝堂", `左右にそれぞれ${M.GESU.chapels}、控え壁の間に`);
    for (const sx of [-1, 1]) for (let i = 0; i <= M.GESU.chapels; i++) { const z = nz0 - i * (nz0 - nz1) / M.GESU.chapels; part(cg, box(1, h, 0.15, 0.01), { pal: 'blue', name: "礼拝堂の間の壁", pos: [X + sx * (nw / 2 + 0.5), h / 2, z] }); }
    for (const sx of [-1, 1]) for (let i = 0; i < M.GESU.chapels; i++) part(cg, box(0.9, 0.06, (nz0 - nz1) / M.GESU.chapels - 0.2, 0.01), { pal: 'blue', tone: 'lo', name: "側礼拝堂", pos: [X + sx * (nw / 2 + 0.5), 0.04, nz0 - (i + 0.5) * (nz0 - nz1) / M.GESU.chapels] });
    for (const sx of [-1, 1]) part(cg, box(0.9, 0.06, 2.4, 0.01), { pal: 'blue', tone: 'lo', name: "袖廊の礼拝堂（左に聖イグナチオ）", pos: [X + sx * (nw / 2 + 0.5), 0.04, -2] });
    const dg = A('dome', "交差部の上のドーム", "祭壇に降り注ぐ光");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dr = drum(dgrp, { at: [X, h, -2], r: 1.4, h: 0.8, name: "窓のあるドラム" });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.3, 0.45, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "ドラムの窓", pos: [X + 1.42 * Math.sin(a), h + 0.4, -2 + 1.42 * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, h + 0.8, -2], r: 1.4, name: "ドーム" });
    part(dgrp, cyl(0.25, 0.5, 12), { pal: 'paper', name: "ランタン(頂塔)", pos: [X, h + 2.45, -2] });
    const fg = A('facade', "ファサード", "デッラ・ポルタ：渦巻きでつながれた二層");
    const zf = nz0 + 0.15, fz = zf + 0.17;
    part(fg, box(nw + 2.2, 2.6, 0.3, 0.02), { pal: 'paper', name: "ファサードの下層", pos: [X, 1.3, zf] });
    part(fg, box(nw + 2.4, 0.18, 0.4, 0.01), { pal: 'paper', name: "階と階のあいだのエンタブラチュア", pos: [X, 2.65, zf] });
    part(fg, box(nw, 1.6, 0.3, 0.02), { pal: 'paper', name: "ファサードの上層", pos: [X, 3.54, zf] });
    for (const x of [-2.4, -2.1, -1.0, -0.7, 0.7, 1.0, 2.1, 2.4]) part(fg, box(0.16, 2.5, 0.06, 0.01), { pal: 'base', name: "対になった付け柱（コリント式）", pos: [X + x, 1.25, fz] });
    for (const x of [-1.35, -1.05, 1.05, 1.35]) part(fg, box(0.14, 1.5, 0.06, 0.01), { pal: 'base', name: "上階の付け柱", pos: [X + x, 3.5, fz] });
    part(fg, box(0.75, 1.3, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "正面の扉", pos: [X, 0.65, fz] });
    gable(fg, { at: [X, 1.42, fz], w: 1.2, d: 0.12, h: 0.3, name: "扉の上の三角形のペディメント" });
    part(fg, new THREE.CylinderGeometry(0.62, 0.62, 0.1, 20, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), { pal: 'paper', name: "それを囲む弓形のペディメント", pos: [X, 1.9, fz + 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.4, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "壁龕", pos: [X + sx * 1.55, 1.3, fz] }); part(fg, box(0.4, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "脇の扉", pos: [X + sx * 1.55, 0.45, fz] }); }
    part(fg, box(0.6, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "上階の窓", pos: [X, 3.4, fz] });
    for (const sx of [-1, 1]) part(fg, new THREE.CylinderGeometry(0.7, 0.7, 0.28, 20, 1, false, sx > 0 ? 0 : Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2), { pal: 'paper', name: "層をつなぐ渦巻き（ヴォリュート）", pos: [X + sx * (nw / 2), 2.74, zf] });
    gable(fg, { at: [X, 4.34, zf], w: nw + 0.3, d: 0.3, h: 0.6, name: "ペディメント" });
    const gg = A('ceiling', "ガウッリの天井画", `${M.GESU.ceiling}：人物像が枠からあふれ出す`);
    outline(gg, { P: (u, v, l) => V(X - 1 + 2 * u, h + 1.6, 3 - 2.6 * v) }, [[0, 0], [1, 0], [1, 1], [0, 1]], { pal: 'ink', name: "天井画の枠", r: 0.03 });
    part(gg, new THREE.SphereGeometry(0.22, 16, 10), { pal: 'paper', tone: 'hi', name: "光に包まれたイエスの名（IHS）", pos: [X, h + 1.6, 1.7] });
    const spill = Array.from({ length: 10 }, (_, i) => { const m = part(gg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'dark', tone: 'mid', name: "枠からあふれ出す、描かれた人物とスタッコの人物" }); m.userData.home = null; return { m, a: TAU * i / 10 }; });
    labels.push(mark('nave', () => V(X, 0.4, 2.2)), mark('chapels', () => V(X - 3.2, h + 0.3, 2.8), 'axis'), mark('dome', () => V(X, h + 3.3 + dgrp.position.y, -2), 'axis'), mark("天井画の枠", () => V(X + 1.6, h + 1.8, 1.7), 'axis'), mark('facade', () => V(X + 2.6, 3.6, nz0 + 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'gesu'), k = sweep(u); dgrp.position.y = 2.2 * bump(0.55, 0.95, u, 0.12); for (const { m, a } of spill) m.position.set(X + (0.5 + 0.9 * k) * Math.cos(a), h + 1.65, 1.7 + (0.6 + 1 * k) * Math.sin(a)); });
  }

  // ---------- 3.1 Hunters in the Snow: the diagonal down into the valley, skaters on the ice ----------
  {
    SC = 'bruegel';
    // Vienna, about 117 × 162 cm: a snowy hilltop at the lower left with the inn and its fire, the hunters and dogs
    // walking away from us past a row of bare trees that steps down the slope, the valley with frozen ponds, a village
    // and a mill below, jagged mountains at the right, a grey-green sky, a magpie in flight
    const X = ST.bruegel, pan = easel(root, X, { w: 4.8, h: 3.5, name: "パネル（板に油彩）" });
    const pg = A('bruegel', W(83).title, `${W(83).artist} · ${W(83).date}`);
    sil(pg, pan, [[0.02, 0.02], [0.02, 0.58], [0.2, 0.55], [0.4, 0.45], [0.58, 0.32], [0.66, 0.24], [0.62, 0.02]], { pal: 'paper', tone: 'hi', name: "雪をかぶった丘の頂", lift: 0.02, d: 0.02 });
    sil(pg, pan, [[0.5, 0.42], [0.62, 0.55], [0.68, 0.5], [0.74, 0.66], [0.8, 0.6], [0.86, 0.72], [0.92, 0.62], [0.98, 0.68], [0.98, 0.42]], { pal: 'dark', tone: 'mid', name: "ぎざぎざの山々（想像上のアルプスの山脈）", lift: 0.01, d: 0.01 });
    sil(pg, pan, [[0.03, 0.55], [0.17, 0.53], [0.17, 0.67], [0.1, 0.74], [0.03, 0.68]], { pal: 'dark', name: "宿屋（看板が斜めに掛かっている）", lift: 0.05 });
    sil(pg, pan, [[0.19, 0.53], [0.25, 0.53], [0.22, 0.6]], { pal: 'ink', name: "宿屋の前の火、そのまわりの人々", lift: 0.05 });
    for (const [u, v, t] of [[0.13, 0.55, 0.98], [0.24, 0.5, 0.92], [0.34, 0.45, 0.85], [0.44, 0.38, 0.76], [0.53, 0.32, 0.66]]) { guide(pg, pan, [u, v], [u, t], { pal: 'ink', name: "葉のない木", r: 0.014, lift: 0.08 }); for (let k = 1; k < 4; k++) guide(pg, pan, [u, v + (t - v) * k / 4], [u + 0.03 * (k % 2 ? 1 : -1), v + (t - v) * k / 4 + 0.06], { pal: 'ink', name: "葉のない木", r: 0.006, lift: 0.08 }); }
    for (let i = 0; i < 6; i++) sil(pg, pan, [[0.6 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.34], [0.62 + 0.06 * i, 0.37], [0.6 + 0.06 * i, 0.34]], { pal: 'dark', name: "村の家", lift: 0.03 });
    sil(pg, pan, [[0.9, 0.25], [0.96, 0.25], [0.96, 0.36], [0.93, 0.4], [0.9, 0.36]], { pal: 'dark', name: "水車小屋、水車は凍っている", lift: 0.03 });
    sil(pg, pan, [[0.6, 0.78], [0.64, 0.76], [0.68, 0.79], [0.64, 0.775]], { pal: 'ink', name: "飛ぶカササギ", lift: 0.04 });
    const hg = A('hunters', "狩人たち", "疲れた足取りで、たった一匹のキツネを持ち帰る");
    guide(hg, pan, [0.04, 0.5], [0.6, 0.3], { pal: 'red', name: "視線が谷へ下りていく対角線", lift: 0.14 });
    for (const [u, v] of [[0.2, 0.49], [0.27, 0.465], [0.33, 0.44]]) fig(hg, pan, [u, v], 0.13, { flip: true, w: 0.9, pal: 'red', name: "狩人、肩に槍をかついでいる", lift: 0.06, extra: [[[-0.25, 0.6], [0.3, 1.1], [0.27, 1.12], [-0.27, 0.62]]] });
    for (let i = 0; i < 5; i++) sil(hg, pan, [[0.17 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.52 - 0.016 * i], [0.17 + 0.045 * i, 0.52 - 0.016 * i]], { pal: 'red', name: "猟犬、うなだれている", lift: 0.06 });
    const hun = [0, 1, 2].map(() => { const d = dot(hg, { r: 0.07, pal: 'red', name: "視線、狩人たちを追って下りていく" }); d.userData.home = null; return d; });
    const sg = A('skaters', "池でスケートをする人々", "下に広がる村の暮らし");
    for (const [u, v] of [[0.66, 0.12], [0.84, 0.18]]) cell(sg, pan, [u - 0.13, v - 0.07, u + 0.13, v + 0.07], { pal: 'blue', tone: 'lo', name: "凍った池", d: 0.02, lift: 0.04 });
    const sk = [0, 1, 2, 3, 4, 5].map(() => { const d = dot(sg, { r: 0.045, pal: 'blue', name: "スケーター" }); d.userData.home = null; return d; });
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
    ground(root, { at: [X + 2.5, 0, 0], w: 13, d: 8, name: "地面" });
    const pg = A('plan', "計画", "底辺を共有する二つの正三角形と、それを囲んで描かれた楕円");
    part(pg, cyl(1, 0.06, 48).scale(a, 1, b), { pal: 'base', tone: 'lo', name: "楕円の床", pos: [X, 0.04, 0] });
    for (const [x, z, sc] of [[a, 0, 0.55], [-a, 0, 0.55], [0, b, 0.7], [0, -b, 0.7]]) part(pg, cyl(sc, 0.06, 24), { pal: 'base', tone: 'lo', name: x ? "側礼拝堂" : "祭壇と入口のベイ", pos: [X + x * 0.92, 0.035, z * 0.92] });
    const t = a * 0.95, hgt = t * Math.sqrt(3) / 2;
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, -hgt * 0.92]], { pal: 'red', name: "正三角形" });
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, hgt * 0.92]], { pal: 'red', name: "正三角形" });
    const dg = A('dome', "楕円のドーム", "十字形・八角形・六角形のコファー（格間）が、上るにつれて小さくなる");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dm = shadeMat('paper', { opacity: 0.55 }).clone(); dm.side = THREE.DoubleSide;
    part(dgrp, new THREE.CylinderGeometry(1, 1, 2.2, 40, 1, true).scale(a, 1, b), { pal: 'paper', name: "壁（手前の半分は透かして表示）", pos: [X, 1.1, 0], mat: dm });
    for (let i = 0; i < 16; i++) { const p = TAU * i / 16; part(dgrp, cyl(0.07, 2.0, 10), { pal: 'paper', name: "楕円を囲む柱（十六本）", pos: [X + 0.94 * a * Math.cos(p), 1.0, 0.94 * b * Math.sin(p)] }); }
    part(dgrp, new THREE.SphereGeometry(1, 36, 14, 0, TAU, 0, Math.PI / 2).scale(a, 1.1, b), { pal: 'paper', name: "楕円のドーム", pos: [X, 2.2, 0], mat: dm });
    for (let r = 0; r < 4; r++) { const th = 0.25 + r * 0.3, n = 16 - 3 * r; for (let i = 0; i < n; i++) { const p = TAU * (i + 0.5 * (r % 2)) / n; part(dgrp, box(0.22 - 0.04 * r, 0.16 - 0.03 * r, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "コファー（頂部ほど小さく、ドームが高く見える）", pos: [X + 1.0 * a * Math.cos(th) * Math.cos(p), 2.2 + 1.1 * Math.sin(th), 1.0 * b * Math.cos(th) * Math.sin(p)], rot: [0, -p + Math.PI / 2, 0] }); } }
    part(dgrp, cyl(0.3, 0.4, 16), { pal: 'paper', name: "ランタン(頂塔)", pos: [X, 3.5, 0] });
    const fg = A('facade', "ファサード", "凹、凸、凹：壁そのものが動いている");
    // the storeys as curves in plan: z(x) out toward the street; each a run of short wall segments, columns on the curve
    const n = 24, fw = 4.4, FX = X + 5, lo = x => 0.45 * Math.cos(TAU * x / fw), hi = x => Math.abs(x) < 0.45 ? 0.05 + 0.25 * Math.cos(Math.PI * x / 0.9) : -0.5 * (2 * Math.abs(x) / fw) ** 2 + 0.1;
    const storey = (z, y0, hh, nm) => { for (let i = 0; i < n; i++) { const x0 = -fw / 2 + fw * i / n, x1 = x0 + fw / n; part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, hh, 0.2, 0.01), { pal: 'blue', name: nm, pos: [FX + (x0 + x1) / 2, y0 + hh / 2, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, 0.18, 0.36, 0.01), { pal: 'paper', name: "曲線に沿うエンタブラチュア", pos: [FX + (x0 + x1) / 2, y0 + hh + 0.09, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); } };
    storey(lo, 0, 2.0, "下階：凹、凸、凹"); storey(hi, 2.18, 1.6, "上階：奥へ曲がり、中央に小さな凸の祠");
    for (const x of [-1.9, -0.75, 0.75, 1.9]) { column(fg, { at: [FX + x, 0, lo(x) + 0.2], h: 2.0, r: 0.1, order: 'corinthian', name: "大オーダーの柱（下階）" }); column(fg, { at: [FX + x, 2.18, hi(x) + 0.2], h: 1.6, r: 0.08, order: 'corinthian', name: "円柱（上層）" }); }
    part(fg, box(0.6, 1.1, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "ドア", pos: [FX, 0.55, lo(0) + 0.12] });
    part(fg, new THREE.TorusGeometry(0.42, 0.07, 8, 24).scale(1, 1.3, 1), { pal: 'paper', name: "天使が支える楕円形のメダイヨン", pos: [FX, 4.25, 0.2] });
    labels.push(mark("二つの三角形", () => V(X, 0.4, -1.8)), mark("楕円のドーム", () => V(X + a + 0.4, 3.4 + dgrp.position.y, 0), 'axis'), mark("ファサード（平面図の横）", () => V(FX, 5, 0.5), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'sancarlo'), 0.15); });
  }

  // ---------- 3.1 the Ecstasy of Saint Teresa: the saint and the angel lit from a hidden window; the Cornaro in their boxes ----------
  {
    SC = 'teresa';
    // Cornaro Chapel, Santa Maria della Vittoria: the group (about 3.5 m) in a shallow niche framed by paired columns of
    // coloured marble and a broken, outward-bowing pediment; Teresa swooning back on a cloud, one bare foot hanging, a
    // mass of rippling habit; the angel standing over her, smiling, an arrow in his raised right hand
    const X = ST.teresa;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "礼拝堂の床" });
    part(root, box(4, 4.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "祭壇上のニッチ", pos: [X, 2.3, -1.2] });
    part(root, box(2.6, 0.9, 0.9, 0.02), { pal: 'paper', name: "祭壇", pos: [X, 0.45, -0.3] });
    for (const sx of [-1, 1]) for (const dz of [-0.7, -0.2]) column(root, { at: [X + sx * (dz < -0.5 ? 1.7 : 1.5), 0.9, dz], h: 3.2, r: 0.13, order: 'corinthian', name: "円柱（色大理石）" });
    part(root, box(4, 0.3, 1, 0.02), { pal: 'paper', name: "エンタブラチュア", pos: [X, 4.25, -0.5] });
    for (const sx of [-1, 1]) beam(root, [X + sx * 2.0, 4.4], [X + sx * 0.8, 4.9], { z: -0.3, w: 0.9, h: 0.25, name: "分断されたペディメント、外へ張り出している" });
    const tg = A('teresa', "聖テレジアと天使", "雲の上の大理石像");
    part(tg, new THREE.SphereGeometry(1, 20, 12).scale(1.2, 0.35, 0.6), { pal: 'paper', name: "雲", pos: [X - 0.1, 1.45, -0.6] });
    // Teresa: the habit a heavy mass slumping back to the left, the head thrown back, a hand and a bare foot hanging
    part(tg, new THREE.SphereGeometry(1, 20, 14).scale(0.75, 0.45, 0.45).rotateZ(0.5), { pal: 'paper', name: "聖テレサの修道服、波打っている", pos: [X - 0.45, 1.95, -0.55] });
    part(tg, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'paper', name: "聖テレサ、頭をのけぞらせ、目を閉じている", pos: [X - 1.12, 2.3, -0.5] });
    part(tg, cyl(0.04, 0.5, 8), { pal: 'paper', name: "彼女の左手、力なく垂れている", pos: [X - 0.75, 1.75, -0.2], rot: [0, 0, 0.3] });
    part(tg, box(0.1, 0.35, 0.12, 0.03), { pal: 'paper', name: "彼女の素足、雲の下に垂れている", pos: [X + 0.2, 1.15, -0.2], rot: [0, 0, -0.3] });
    const ag = mannequin(tg, { at: [X + 0.6, 1.6, -0.5], s: 1.7, name: "Angel" }); pose(ag, { armR: 1.2, foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 });
    part(ag.pelvis, new THREE.ConeGeometry(0.28, 0.6, 16), { pal: 'paper', name: "天使のチュニック、ひだとなって垂れている", pos: [0, -0.15, 0] }).userData.home = null;
    for (const sx of [-1, 1]) part(ag.chest, box(0.06, 0.7, 0.4, 0.03), { pal: 'paper', name: "主翼", pos: [sx * 0.12, 0.35, -0.22], rot: [0.4, sx * 0.4, sx * 0.25] }).userData.home = null;
    const spear = part(ag.arms[1].el, cyl(0.02, 0.8, 8), { pal: 'dark', name: "金の矢", pos: [0, -0.4 * ag.k, 0.15] }); spear.rotation.x = 1.2;
    const lg = A('light', "隠れた窓", "上からの実際の光が群像に降り、金メッキ青銅の光線がそれに呼応する");
    const beamR = rod(lg, { r: 0.09, pal: 'red', name: "隠れた窓からの光" }); setRod(beamR, V(X, 5.4, -0.9), V(X - 0.3, 2.2, -0.6));
    part(lg, box(0.9, 0.12, 0.6, 0.02), { pal: 'red', name: "ペディメントの背後に隠された窓（黄色いガラス）", pos: [X, 5.45, -0.9] });
    for (let i = 0; i < 9; i++) { const a = -0.6 + 1.2 * i / 8, r = rod(lg, { r: 0.015, pal: 'red', name: "金メッキ青銅の光線" }); setRod(r, V(X, 4.1, -1.0), V(X + 2.2 * Math.sin(a), 4.1 - 2.2 * Math.cos(a), -1.0)); }
    const cg = A('cornaro', "コルナロ家の人々", "劇場の観客のように、両側の壁の桟敷にいる");
    for (const sx of [-1, 1]) { part(cg, box(0.4, 1.2, 2, 0.02), { pal: 'blue', tone: 'mid', name: "劇場の桟敷", pos: [X + sx * 3.8, 2.6, 0.4] }); for (let k = 0; k < 4; k++) { part(cg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'blue', tone: 'mid', name: "コルナロ家の枢機卿", pos: [X + sx * 3.55, 3.4, -0.3 + 0.45 * k] }); part(cg, box(0.25, 0.3, 0.3, 0.05), { pal: 'blue', tone: 'mid', name: "コルナロ家の枢機卿", pos: [X + sx * 3.55, 3.12, -0.3 + 0.45 * k] }); } }
    labels.push(mark("隠れた窓", () => V(X, 5.8, -0.9)), mark("コルナロ家", () => V(X - 3.8, 3.9, 0.4), 'axis'), mark('angel', () => V(X + 0.9, 3.4, -0.4), 'axis'), mark("テレサ", () => V(X - 1.2, 2.9, -0.4), 'axis'));
    ups.push(s => { pose(ag, { armR: 1.0 + 0.5 * sweep(M.U(s, 'teresa')), foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 }); });
  }

  // ---------- 3.1 Las Meninas: the room's orthogonals to the doorway; the mirror shows who stands where we stand ----------
  {
    SC = 'meninas';
    // Prado, about 318 × 276 cm: the back of a huge canvas at the left, Velázquez beside it; the Infanta at the centre
    // between two maids, the dwarfs and the dog at the right; a nun and a guard in shadow behind; on the back wall dark
    // paintings, the mirror, and the lit doorway with José Nieto on the stairs; windows down the right wall
    const X = ST.meninas, pan = easel(root, X, { w: 3.6, h: 4.2, z: -1.5, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('meninas', W(91).title, `${W(91).artist} · ${W(91).date}`);
    sil(pg, pan, [[0.0, 0.62], [1, 0.62], [1, 1], [0, 1]], { pal: 'dark', tone: 'lo', name: "部屋の暗い上半分", lift: 0.0, d: 0.01 });
    sil(pg, pan, [[0.75, 0.3], [1, 0.12], [1, 0.95], [0.75, 0.68]], { pal: 'base', tone: 'mid', name: "右の壁、その窓が部屋を照らす", lift: 0.02, d: 0.01 });
    for (const [a, b] of [[0.82, 0.88], [0.92, 0.98]]) sil(pg, pan, [[a, 0.45 - (a - 0.75) * 0.7], [b, 0.45 - (b - 0.75) * 0.7], [b, 0.62 + (b - 0.75) * 0.6], [a, 0.62 + (a - 0.75) * 0.6]], { pal: 'paper', name: "窓", lift: 0.03, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.43], [0.47, 0.58]]) cell(pg, pan, [u0, 0.66, u1, 0.8], { pal: 'ink', name: "奥の壁の絵（ルーベンスにもとづく模写）", lift: 0.04, d: 0.02 });
    cell(pg, pan, [0.02, 0.03, 0.27, 0.93], { pal: 'dark', name: "ベラスケスが描いている巨大なカンヴァスの裏側", lift: 0.05 });
    fig(pg, pan, [0.32, 0.12], 0.52, { w: 0.8, pal: 'ink', name: "ベラスケス、筆とパレットを手に、胸にサンティアゴ騎士団の十字", lift: 0.06 });
    fig(pg, pan, [0.5, 0.06], 0.36, { w: 1.6, pal: 'paper', name: "王女マルガリータ・テレサ", lift: 0.08 });
    fig(pg, pan, [0.39, 0.06], 0.32, { pose: 'kneel', flip: true, w: 1.3, pal: 'base', name: "ひざまずいて飲み物を差し出す女官", lift: 0.07 });
    fig(pg, pan, [0.62, 0.06], 0.38, { lean: -0.1, w: 1.5, pal: 'base', name: "お辞儀をする女官", lift: 0.07 });
    fig(pg, pan, [0.75, 0.06], 0.29, { w: 1.5, pal: 'dark', name: "マリバルボラ、小人", lift: 0.07 });
    fig(pg, pan, [0.86, 0.06], 0.22, { lean: 0.15, pal: 'dark', name: "ニコラシート、小人、足を犬にのせている", lift: 0.07 });
    sil(pg, pan, [[0.78, 0.02], [0.98, 0.02], [0.98, 0.09], [0.82, 0.1]], { pal: 'ink', name: "横たわるマスティフ犬", lift: 0.09 });
    for (const u of [0.66, 0.72]) fig(pg, pan, [u, 0.22], 0.3, { pal: 'dark', tone: 'mid', name: u < 0.7 ? "影のなかの修道女（付き添い）" : "影のなかの護衛", lift: 0.04 });
    cell(pg, pan, [0.56, 0.36, 0.64, 0.6], { pal: 'paper', name: "開いた扉、背後に光", lift: 0.04, d: 0.02 });
    fig(pg, pan, [0.6, 0.4], 0.16, { pal: 'ink', name: "階段にいるホセ・ニエト", lift: 0.07 });
    const vg = A('vp', "視点", "部屋の線が開いた扉で交わる");
    for (const [a, b] of [[[1, 0.95], [0.6, 0.48]], [[1, 0.62], [0.6, 0.48]], [[1, 0.12], [0.6, 0.48]], [[0.3, 1], [0.6, 0.48]], [[0.75, 1], [0.6, 0.48]]]) guide(vg, pan, a, b, { pal: 'red', name: "直交線", r: 0.018, lift: 0.14 });
    pt(vg, pan, [0.6, 0.48], { name: "消失点、戸口にある", r: 0.07 });
    const mg = A('mirror', "鏡", "国王フェリペ4世と王妃マリアナ。鑑賞者が立つ場所に立っている");
    cell(mg, pan, [0.45, 0.45, 0.51, 0.56], { pal: 'blue', name: "国王と王妃を映す鏡", lift: 0.05 });
    const royals = [-0.35, 0.35].map(dx => { const m = part(mg, cyl(0.25, 1.6, 16, 0.18), { pal: 'blue', name: dx < 0 ? "国王フェリペ4世（鏡の中にだけ見える）" : "王妃マリアナ（鏡の中にだけ見える）", pos: [X + dx, 1.1, 3.5] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.02, pal: 'blue', name: "反射" })), looks = [0, 1].map(() => rod(pg, { r: 0.015, pal: 'ink', name: "国王と王妃へ向けられた視線" }));
    labels.push(mark('mirror', () => pan.P(0.48, 0.62, 0.3)), mark("国王と王妃？", () => V(X, 2.4, 3.5), 'axis'), mark("消失点", () => pan.P(0.75, 0.52, 0.3), 'axis'), mark("王女", () => pan.P(0.5, -0.04, 0.3), 'axis'));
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
    const X = ST.vermeer, pan = easel(root, X, { w: 3, h: 3.4, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('vermeer', W(92).title, `${W(92).artist} · ${W(92).date}`);
    cell(pg, pan, [0.02, 0.58, 0.14, 0.97], { pal: 'paper', name: "窓、光は左から差す", lift: 0.04 });
    sil(pg, pan, [[0.02, 0.97], [0.18, 0.97], [0.14, 0.6], [0.1, 0.55], [0.12, 0.8]], { pal: 'dark', name: "カーテン（オレンジ色）", lift: 0.06 });
    cell(pg, pan, [0.2, 0.6, 0.32, 0.72], { pal: 'dark', name: "壁の鏡", lift: 0.04 });
    sil(pg, pan, [[0.0, 0.02], [0.48, 0.02], [0.52, 0.3], [0.44, 0.4], [0.0, 0.42]], { pal: 'base', tone: 'hi', name: "机：積み上げた青い布、箱、真珠と金", lift: 0.05 });
    for (const [u, v] of [[0.15, 0.42], [0.28, 0.43], [0.36, 0.41]]) disc(pg, pan, [u, v], 0.025, { pal: 'paper', name: "机の上の真珠と金貨", lift: 0.09 });
    fig(pg, pan, [0.6, 0.02], 0.74, { flip: true, w: 0.95, pal: 'ink', name: "毛皮飾りのついた青い上着を着た女性", lift: 0.07, extra: [[[-0.1, 0.62], [-0.22, 0.58], [-0.21, 0.55], [-0.08, 0.57]]] });
    sil(pg, pan, circ([0.6, 0.7], 0.055, 0.035, 12), { pal: 'paper', name: "白い帽子とフード", lift: 0.12 });
    const jg = A('judgment', "最後の審判", "彼女の背後の壁にある絵：魂を裁くキリスト");
    cell(jg, pan, [0.42, 0.55, 0.98, 0.97], { pal: 'blue', name: "最後の審判の絵", lift: 0.04 });
    outline(jg, pan, [[0.42, 0.55], [0.98, 0.55], [0.98, 0.97], [0.42, 0.97]], { pal: 'ink', name: "その黒い額縁", r: 0.02 });
    fig(jg, pan, [0.71, 0.82], 0.11, { pose: 'sit', pal: 'blue', tone: 'hi', name: "裁きのなかのキリスト、腕を上げている", lift: 0.06 });
    for (let i = 0; i < 5; i++) disc(jg, pan, [0.5 + 0.11 * i, 0.62 + 0.03 * (i % 2)], 0.02, { pal: 'blue', tone: 'hi', name: "昇り降りする魂", lift: 0.06 });
    const bg = A('balance', "はかり", "空で、水平に保たれ、画面の中心にある");
    guide(bg, pan, [0.55, 0.05], [0.55, 0.97], { pal: 'red', name: "天秤と裁くキリストを貫く垂直線", r: 0.015, lift: 0.16 });
    const piv = new THREE.Group(); piv.position.copy(pan.P(0.47, 0.56, 0.3)); bg.add(piv);
    const bm = part(piv, box(0.6, 0.03, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "天秤の竿" }); bm.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(bg, cyl(0.1, 0.03, 16), { pal: 'red', tone: 'hi', name: "皿（空）" }); p.userData.home = null; return { p, sx }; });
    labels.push(mark('balance', () => pan.P(0.3, 0.5, 0.4)), mark("最後の審判", () => pan.P(0.7, 1.02, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'vermeer'), a = 0.25 * Math.sin(TAU * 3 * u) * (1 - smooth(0, 0.6, u)); piv.rotation.z = a; for (const { p, sx } of pans) { p.position.copy(piv.position).add(V(sx * 0.3 * Math.cos(a), sx * 0.3 * Math.sin(a) - 0.25, 0)); } });
  }

  // ---------- 3.1 Ruysch: fruit on a forest floor, insects crawling over it ----------
  {
    SC = 'ruysch';
    // Uffizi, about 89 × 79 cm: against a dark wood, a mossy bank piled with a split pomegranate, peaches, plums, bunches
    // of white and purple grapes, a cob of maize and ears of wheat rising at the left; butterflies, ants, a beetle
    const X = ST.ruysch;
    part(root, box(5, 3.6, 0.2, 0.02), { pal: 'dark', tone: 'lo', name: "絵の暗い地", pos: [X, 2.1, -1.2] });
    part(root, box(5, 0.5, 2.2, 0.05), { pal: 'base', tone: 'mid', name: "森の地面（苔むした岩棚）", pos: [X, 0.25, 0] });
    const fg = A('fruit', "果物と穀物", "ブドウ、モモ、割れたザクロ、小麦：熟れて、まさに腐ろうとしている");
    const fr = [[-1.5, 0.45, 0.3, "桃"], [-0.6, 0.38, 0.5, "桃"], [0.4, 0.5, 0.2, "割れたザクロ"], [1.3, 0.35, 0.4, "スモモ"], [0.0, 0.28, 0.85, "スモモ"], [-1.0, 0.25, 0.9, "イチジク"]];
    for (const [x, r, z, nm] of fr) part(fg, new THREE.SphereGeometry(r, 20, 14), { pal: nm.startsWith('A pomegranate') ? 'dark' : 'paper', name: nm, pos: [X + x, 0.5 + r, z - 0.3] });
    part(fg, new THREE.SphereGeometry(0.42, 16, 10, 0, 1.2), { pal: 'ink', name: "ザクロの中の種", pos: [X + 0.4, 1.0, -0.06], rot: [0, 0.2, 0] });
    // two bunches of grapes, hanging over the front of the bank: berries packed into a cone
    for (const [cx, pal, nm] of [[-0.2, 'ink', "紫のブドウ"], [0.95, 'paper', "白いブドウ"]]) {
      const gs = []; for (let i = 0; i < 26; i++) { const t = i / 26, a = i * 2.4, rr = 0.32 * (1 - t); gs.push(new THREE.SphereGeometry(0.09, 10, 8).translate(X + cx + rr * Math.cos(a), 1.0 - 0.8 * t, 0.7 + rr * Math.sin(a))); }
      part(fg, merge(gs), { pal, name: nm });
    }
    part(fg, cyl(0.12, 1.2, 12, 0.09), { pal: 'base', name: "トウモロコシの穂軸", pos: [X - 1.9, 1.0, 0.2], rot: [0, 0, -0.5] });
    for (let i = 0; i < 6; i++) { const m = rod(fg, { r: 0.02, pal: 'dark', name: "麦の穂" }); setRod(m, V(X - 1.7, 0.5, -0.4), V(X - 2.1 + 0.25 * i, 2.8 + 0.2 * Math.sin(i), -0.5)); part(fg, cyl(0.05, 0.3, 8), { pal: 'dark', name: "麦の穂", pos: [X - 2.1 + 0.25 * i, 2.95 + 0.2 * Math.sin(i), -0.5], rot: [0, 0, 0.1 * (i - 2.5)] }); }
    for (let i = 0; i < 4; i++) part(fg, box(0.5, 0.02, 0.25, 0.01), { pal: 'base', name: "葉", pos: [X - 1.2 + 0.8 * i, 0.55, 0.85], rot: [0.3, i, 0] });
    const ig = A('insects', "昆虫", "チョウ、アリ、甲虫：自然の注意深い観察と、過ぎていく時間");
    const bugs = fr.slice(0, 4).map(([x, r, z], i) => { const d = dot(ig, { r: 0.06, pal: 'red', name: "昆虫" }); d.userData.home = null; return { d, c: V(X + x, 0.5 + r, z - 0.3), r: r + 0.04, i }; });
    const fly = new THREE.Group(); ig.add(fly);
    for (const sx of [-1, 1]) part(fly, new THREE.CircleGeometry(0.18, 12).rotateX(-Math.PI / 2).scale(1, 1, 0.8), { pal: 'red', tone: 'hi', name: "チョウ", pos: [sx * 0.15, 0, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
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
    ground(root, { at: [X, 0, 0], w: 10, d: L + 3, name: "地面" });
    const cg = A('colonnade', "二列の柱廊", `溝彫りのあるコリント式円柱${M.SABINA.columns}本、古い建物から再利用（スポリア）`);
    const zs = Array.from({ length: nc }, (_, i) => -L / 2 + 0.9 + i * (L - 1.5) / (nc - 1));
    for (const sx of [-1, 1]) for (const z of zs) column(cg, { at: [X + sx * nw / 2, 0, z], h: cH, r: 0.11, order: 'corinthian', name: "コリント式円柱（スポリア）" });
    const ng = A('nave', "身廊とクリアストーリー（高窓層）", "窓の開いた高い壁が、身廊を上から照らす");
    // the nave wall: its underside a run of round arches springing from the column tops, the clerestory windows above
    const wall = () => { const s = new THREE.Shape(), a = -L / 2 + 0.3, b = L / 2; s.moveTo(a, H); s.lineTo(b, H); s.lineTo(b, cH);
      for (let i = nc - 1; i > 0; i--) { const z1 = zs[i], z0 = zs[i - 1], r = (z1 - z0) / 2 - 0.1; s.lineTo(z1 - 0.1, cH); for (let k = 0; k <= 8; k++) s.lineTo(z0 + 0.1 + r + r * Math.cos(Math.PI * k / 8), cH + r * Math.sin(Math.PI * k / 8)); }
      s.lineTo(a, cH); s.lineTo(a, H);
      for (let i = 0; i < 11; i++) s.holes.push(new THREE.Path(roundHead(-L / 2 + 1 + i * (L - 1.6) / 10, cH + 0.9, 0.4, H - 0.25).map(([x, y]) => new THREE.Vector2(x, y))));
      return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.1).rotateY(-Math.PI / 2); };
    for (const sx of [-1, 1]) part(ng, wall(), { pal: 'red', tone: 'mid', name: "身廊の壁：下にアーケード、上に高窓", pos: [X + sx * nw / 2, 0, 0] });
    const ag = A('aisles', "側廊", "より低く、片流れの屋根をかける");
    for (const sx of [-1, 1]) { part(ag, box(0.2, cH + 0.6, L - 0.6, 0.01), { pal: 'paper', tone: 'mid', name: "側廊の外壁（飾りのないレンガ）", pos: [X + sx * (nw / 2 + aw), (cH + 0.6) / 2, 0.3], mat: sx > 0 ? shadeMat('paper', { opacity: 0.2 }) : undefined }); if (sx < 0) beam(ag, [X - nw / 2 - aw - 0.15, cH + 0.6], [X - nw / 2 - 0.1, cH + 1.3], { z: 0.3, w: L - 0.6, h: 0.08, pal: 'base', name: "片流れの側廊の屋根" }); }
    const apg = A('apse', "後陣", "奥にあり、祭壇が置かれる");
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(apg, new THREE.CylinderGeometry(nw / 2, nw / 2, H - 0.6, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "後陣", pos: [X, (H - 0.6) / 2, -L / 2 + 0.3], mat: apm });
    part(apg, new THREE.SphereGeometry(nw / 2, 24, 10, Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "アプスの半ドーム", pos: [X, H - 0.6, -L / 2 + 0.3], mat: apm });
    for (let i = 0; i < 3; i++) { const a = Math.PI * (i + 1) / 4; part(apg, box(0.3, 0.8, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "アプスの窓", pos: [X - (nw / 2 - 0.02) * Math.cos(a), 2.4, -L / 2 + 0.3 - (nw / 2 - 0.02) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    part(apg, box(nw + 2 * aw + 0.2, cH + 0.4, 1.2, 0.02), { pal: 'paper', name: "ナルテクス（入口の玄関、彫刻された木の扉）", pos: [X, (cH + 0.4) / 2, L / 2 + 0.9], mat: shadeMat('paper', { opacity: 0.35 }) });
    const rg = A('roof', "木造の屋根", "身廊にかかる木造のトラス屋根");
    const roof = gable(rg, { at: [X, H, 0.3], w: nw + 0.6, d: L - 0.6, h: 1, name: "木の屋根", ex: [0, 0, 0] }); roof.userData.home = null;
    const light = Array.from({ length: 4 }, (_, i) => { const r = rod(ng, { r: 0.04, pal: 'red', name: "高窓からの光" }); setRod(r, V(X - nw / 2, H - 0.8, -L / 2 + 1.4 + i * 2.4), V(X + 0.4, 0.05, -L / 2 + 1.4 + i * 2.4)); return r; });
    labels.push(mark('clerestory', () => V(X - nw / 2 - 0.4, H + 0.3, L / 2 - 1)), mark('colonnade', () => V(X + nw / 2, cH + 0.2, L / 2 + 0.2), 'axis'), mark('apse', () => V(X, H, -L / 2), 'axis'));
    ups.push(s => { roof.position.y = H + 2.5 * bump(0.15, 0.85, M.U(s, 'sabina'), 0.15); });
  }

  // ---------- 3.2 the Vienna Genesis: text above, picture below, Rebecca shown again and again along one path ----------
  {
    SC = 'genesis';
    // folio 7r, Rebecca and Eliezer at the Well: purple vellum, Greek uncials in silver across the top; below, on the
    // purple, the walled city of Nahor at the left, Rebecca walking down a colonnaded road with a jar on her shoulder,
    // the nymph of the spring lying by the water, Rebecca again giving Eliezer a drink, his ten camels at the right
    const X = ST.genesis, pan = easel(root, X, { w: 4, h: 3.6, name: "紫に染めた上質皮紙のページ", pal: 'dark' });
    const pg = A('page', "ウィーン創世記のページ", "上に銀文字のギリシア語本文、下に絵");
    for (let i = 0; i < 5; i++) cell(pg, pan, [0.06, 0.66 + i * 0.06, 0.94, 0.685 + i * 0.06], { pal: 'paper', tone: 'mid', name: "銀インクの本文（創世記24章）", d: 0.01, lift: 0.04 });
    sil(pg, pan, [[0.03, 0.12], [0.2, 0.12], [0.2, 0.42], [0.17, 0.42], [0.17, 0.48], [0.13, 0.48], [0.13, 0.42], [0.1, 0.42], [0.1, 0.48], [0.06, 0.48], [0.06, 0.42], [0.03, 0.42]], { pal: 'paper', name: "城壁に囲まれたナホルの町、門は開いている", lift: 0.04 });
    cell(pg, pan, [0.09, 0.12, 0.14, 0.26], { pal: 'ink', name: "町の門", lift: 0.09, d: 0.01 });
    const path = [[0.15, 0.4], [0.3, 0.3], [0.45, 0.22], [0.65, 0.18]];
    for (let i = 0; i < 6; i++) { const u = 0.2 + 0.045 * i, v = 0.37 - 0.03 * i; sil(pg, pan, [[u, v], [u + 0.008, v], [u + 0.008, v + 0.09], [u, v + 0.09]], { pal: 'paper', name: "列柱のある道", lift: 0.04 }); }
    for (let i = 0; i < 3; i++) guide(pg, pan, path[i], path[i + 1], { pal: 'paper', name: "リベカの道、柱廊のある道", r: 0.012, lift: 0.04 });
    fig(pg, pan, [0.33, 0.28], 0.18, { pal: 'paper', name: "レベカ、肩に水がめ（再び描かれている）", lift: 0.06 });
    fig(pg, pan, [0.63, 0.16], 0.2, { pal: 'paper', name: "レベカ、エリエゼルに水がめから水を飲ませる", lift: 0.06 });
    fig(pg, pan, [0.7, 0.16], 0.21, { lean: -0.2, pal: 'base', name: "エリエゼル、アブラハムの僕、水を飲んでいる", lift: 0.06 });
    for (let i = 0; i < 5; i++) { const u = 0.76 + 0.045 * i, v = 0.14 + 0.05 * (i % 2); sil(pg, pan, [[u, v], [u + 0.005, v], [u + 0.008, v + 0.05], [u + 0.04, v + 0.05], [u + 0.045, v], [u + 0.05, v], [u + 0.05, v + 0.09], [u + 0.065, v + 0.12], [u + 0.07, v + 0.11], [u + 0.045, v + 0.08], [u + 0.035, v + 0.1], [u + 0.015, v + 0.1], [u, v + 0.07]], { pal: 'base', name: "エリエゼルの十頭のラクダのうちの一頭", lift: 0.05 }); }
    const ng = A('nymph', "泉", "横たわるニンフ、水を古典的に擬人化したもの");
    fig(ng, pan, [0.56, 0.08], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.15, pal: 'blue', name: "泉のニンフ、水がめのそばに横たわる", lift: 0.06 });
    sil(ng, pan, [[0.38, 0.05], [0.6, 0.05], [0.58, 0.08], [0.4, 0.08]], { pal: 'blue', tone: 'mid', name: "泉の水", lift: 0.04 });
    const rg = A('rebecca', "連続的叙述", "一人の人物が、複数の瞬間に、一枚の絵の中にいる");
    const reb = dot(rg, { r: 0.1, pal: 'red', name: "町から井戸へ歩くリベカ" }); reb.userData.home = null;
    labels.push(mark("レベッカ", () => reb.position.clone().add(V(0, 0.35, 0))), mark('nymph', () => pan.P(0.47, 0.0, 0.3), 'axis'), mark('text', () => pan.P(1.03, 0.82, 0.2), 'axis'), mark('camels', () => pan.P(0.86, 0.32, 0.3), 'axis'));
    ups.push(s => { const f = 3 * smooth(0.05, 0.9, M.U(s, 'genesis')), i = Math.min(2, Math.floor(f)), t = f - i; reb.position.copy(pan.P(path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t + 0.08, 0.2)); grow(reb, ends(M.U(s, 'genesis'), 0.04)); });
  }

  // ---------- 3.2 Hagia Sophia: piers and arches, the pendentives that make a circle of a square, the dome on its windows ----------
  {
    SC = 'hagia';
    // the plan is about 71 × 77 m; the central square about 31 m a side under the dome. East and west, half-domes as wide
    // as the square, each opening into smaller exedrae; north and south, the great arches filled by tympanum walls with
    // rows of windows over the gallery and aisle arcades, propped by four huge buttress piers outside
    const X = ST.hagia, s = 2.6, y0 = 3.2;
    ground(root, { at: [X, 0, 0], w: 18, d: 12, name: "地面" });
    const ag = A('arches', "四つの支柱と四つの大アーチ", "ドームが覆うべき正方形");
    for (let q = 0; q < 4; q++) { const a = arch(ag, { at: [0, 0, 0], w: 2 * s, h: y0 + s, t: 0.5, d: 0.6, name: "支柱の上の大アーチ" }); const ang = q * Math.PI / 2; a.position.set(X + s * Math.sin(ang), 0, s * Math.cos(ang)); a.rotation.y = ang; }
    // north and south: the tympanum walls, windows in the lunette over the gallery and aisle arcades
    const tymp = [...Array.from({ length: 5 }, (_, i) => roundHead(-1.6 + 0.8 * i, 0.15, 0.45, 1.5)), ...Array.from({ length: 7 }, (_, i) => roundHead(-1.8 + 0.6 * i, 1.9, 0.35, 2.9)),
      ...Array.from({ length: 7 }, (_, i) => roundHead(-1.5 + 0.5 * i, 3.4, 0.3, 4.2)), ...Array.from({ length: 5 }, (_, i) => roundHead(-0.9 + 0.45 * i, 4.5, 0.3, 5.2))];
    for (const sz of [-1, 1]) {
      pierced(ag, { at: [X, 0, sz * s], len: 2 * s - 0.02, h: y0 + s - 0.1, t: 0.2, along: 'x', holes: tymp, pal: 'base', name: "ティンパナムの壁：ギャラリーと側廊のアーケードの上の窓" });
      for (const sx of [-1, 1]) part(ag, box(1.0, y0 + 0.6, 2.4, 0.03), { pal: 'paper', name: "控え壁の柱（外側の四本のうちのひとつ）", pos: [X + sx * s, (y0 + 0.6) / 2, sz * (s + 1.6)] });
      part(ag, box(4 * s, y0 - 0.6, 2.2, 0.02), { pal: 'paper', name: "側廊とギャラリー（北と南）", pos: [X, (y0 - 0.6) / 2, sz * (s + 1.6)], mat: shadeMat('paper', { opacity: 0.25 }) });
    }
    const pg = A('pendentives', "ペンデンティヴ", "四つの曲面三角形：下は正方形、上は円");
    const pend = pendentives(pg, { at: [X, y0, 0], s, pal: 'red', name: "ペンデンティヴ" });
    const dg = A('dome', "ドーム", `直径約${M.HAGIA.d} m、基部のまわりに窓${M.HAGIA.windows}か所`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * i / M.HAGIA.windows; part(dgrp, box(0.12, 0.45, 0.2, 0.01), { pal: 'paper', name: "窓と窓の間の支柱", pos: [X + s * Math.sin(a), y0 + s + 0.22, s * Math.cos(a)], rot: [0, a, 0] }); }
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * (i + 0.5) / M.HAGIA.windows; part(dgrp, box(0.1, 0.35, 0.16, 0.01), { pal: 'paper', name: "ドームの足元の控え壁", pos: [X + (s + 0.12) * Math.sin(a), y0 + s + 0.17, (s + 0.12) * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, y0 + s + 0.45, 0], r: s + 0.08, k: 0.8, name: "ドーム", open: true });
    const hg = A('halfdomes', 'Half-domes', "東と西に、空間を細長い身廊へと引き伸ばす");
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (const sx of [-1, 1]) {
      part(hg, new THREE.SphereGeometry(s, 28, 12, sx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "半ドーム", pos: [X + sx * s, y0, 0], mat: hm });
      // the exedrae: smaller half-domes on columns, opening off each half-dome on the diagonals (and the apse, east)
      for (const a of sx > 0 ? [-Math.PI / 4, 0, Math.PI / 4] : [-Math.PI / 4, Math.PI / 4]) {
        const cx = X + sx * (s + 0.82 * s * Math.cos(a)), cz = 0.82 * s * Math.sin(a), r = 0.42 * s, face = Math.atan2(sx * Math.cos(a), Math.sin(a));
        part(hg, new THREE.SphereGeometry(r, 18, 8, face - Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: a === 0 ? "アプス（東）" : "エクセドラ", pos: [cx, y0 - 0.6, cz], mat: hm });
        part(hg, new THREE.CylinderGeometry(r, r, y0 - 0.6, 18, 1, true, face - Math.PI / 2, Math.PI), { pal: 'paper', name: a === 0 ? "アプス（東）" : "エクセドラの壁、柱の上", pos: [cx, (y0 - 0.6) / 2, cz], mat: hm });
      }
    }
    part(hg, box(1.6, y0 - 0.4, 4 * s + 0.6, 0.02), { pal: 'paper', name: "ナルテクス（入口の広間、西）", pos: [X - 2 * s - 1.4, (y0 - 0.4) / 2, 0], mat: shadeMat('paper', { opacity: 0.35 }) });
    const mg = A('minarets', "尖塔", `${M.HAGIA.mosque}年のオスマン帝国による征服後に付け加えられた`);
    const mins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const g = new THREE.Group(); g.position.set(X + a * (2 * s + 1.4), 0, b * (s + 2.9)); mg.add(g); part(g, cyl(0.2, 7, 16), { pal: 'blue', name: "ミナレット", pos: [0, 3.5, 0] }); part(g, cyl(0.3, 0.1, 16), { pal: 'blue', name: "ミナレットのバルコニー", pos: [0, 5.6, 0] }); part(g, new THREE.ConeGeometry(0.24, 0.9, 16), { pal: 'blue', name: "ミナレットの先端", pos: [0, 7.45, 0] }); return g; });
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
    ground(root, { at: [X, 0, -2.3], w: 11, d: 16.4, name: "礼拝室の床" });
    const ag = A('arches', "二重アーチ", "下は馬蹄形アーチ、上は半円アーチ、赤いレンガと白い石");
    const cgp = A('columns', "柱", `再利用されたローマや西ゴートの柱身。現在も${M.CORDOBA.columns}本が立つ`);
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
      const parts = [part(ag, merge(red), { pal: 'red', tone: 'mid', name: "赤いレンガの迫石" }), part(ag, merge(white), { pal: 'paper', tone: 'mid', name: "白い石の迫石" }), part(cgp, merge(cols), { pal: 'paper', tone: 'mid', name: "円柱と、その上で上段のアーチを支える支柱" })];
      for (const p of parts) p.userData.home = null;
      return { parts, z0, z1 };
    });
    // the Court of the Oranges in front (north): walled, planted in rows of orange trees, the hall open to it
    const crt = A('court', "オレンジの中庭", "清めのための中庭。広間のアーケードはかつてここに向かって開いていた");
    walls(crt, [[-nx * sp / 2, 1.7], [-nx * sp / 2, 5.2], [nx * sp / 2, 5.2], [nx * sp / 2, 1.7]], { at: [X, 0, 0], h: 0.9, t: 0.2, pal: 'paper', name: "中庭の壁" });
    const trees = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = X - 2.9 + 1.16 * i, z = 2.4 + 1.1 * j; trees.push(cyl(0.04, 0.4, 6).translate(x, 0.2, z), new THREE.SphereGeometry(0.26, 10, 8).translate(x, 0.6, z)); }
    part(crt, merge(trees), { pal: 'base', name: "列をなすオレンジの木" });
    part(crt, box(0.9, 0.06, 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "清めのための噴水", pos: [X, 0.05, 3.5] });
    const mgp = A('mihrab', "ミフラーブ", "キブラ壁の壁龕。ハカム2世のもとで付け加えられ、ビザンティンのモザイクで飾られる");
    const zq = -(nz[3] - 1) * sp - 0.6;
    part(mgp, box(nx * sp, 2.7, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "キブラ壁", pos: [X, 1.35, zq] });
    arch(mgp, { at: [X, 0, zq + 0.2], w: 0.8, h: 1.5, t: 0.2, d: 0.2, pal: 'blue', name: "ミフラーブ" });
    labels.push(mark("二重アーチ", () => V(X - 2.5, 3.3, 1.2)), mark('mihrab', () => V(X, 2.2, zq + 0.3), 'axis'), mark("キブラ壁", () => V(X + 3.8, 3, zq), 'axis'));
    ups.push(s => { const u = M.U(s, 'cordoba'); stages.forEach((st, k) => { const v = k ? smooth(0.1 + 0.18 * k, 0.2 + 0.18 * k, u) * (1 - smooth(0.92, 0.98, u)) : 1; for (const p of st.parts) { p.visible = v > 0.01; p.scale.y = Math.max(v, 1e-3); } }); });
  }

  // ---------- 3.2 Donatello's David: contrapposto, hips and shoulders tilted against each other ----------
  {
    SC = 'david';
    // Bargello, 158 cm: a slender nude boy in a wide-brimmed shepherd's hat wreathed with laurel, long hair; weight on
    // the right leg, the left foot up on Goliath's severed head; left hand on the hip, a stone in it; the right hand
    // holding Goliath's huge sword, its tip on the ground; on a laurel-wreath base
    const g0 = turntable(root, ST.david), dg = A('david', W(69).title, `${W(69).artist} · ブロンズ、${M.DAVID.cm} cm`);
    g0.add(dg);
    part(dg, new THREE.TorusGeometry(0.62, 0.1, 8, 28).rotateX(Math.PI / 2), { pal: 'base', name: "台座、月桂冠", pos: [0, 0.1, 0] });
    const m = mannequin(dg, { at: [0, 0.1, 0], s: 2.3, name: "ダヴィデ" });
    pose(m, { hip: 0.14, shoulder: -0.1, armR: 0.15, foreR: 0.25, head: -0.4, lean: 0.03 });
    // the free (left) leg lifted onto the head; the left arm bent, hand on the hip
    m.legs[1].hip.rotation.x = -0.45; m.legs[1].knee.rotation.x = 0.75; m.legs[1].hip.rotation.z = 0.12;
    m.arms[1].sh.rotation.set(0.15, 0, 0.75); m.arms[1].el.rotation.set(0, 0, -2.1);
    m.neck.rotation.x = 0.35;
    part(m.pelvis, box(0.75, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "腰の線" }).userData.home = null;
    part(m.chest, box(0.85, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "肩の線", pos: [0, 0.48 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.SphereGeometry(0.115 * m.k, 16, 10).scale(1, 0.9, 1), { pal: 'paper', name: "肩まで垂れる長い髪", pos: [0, 0.12 * m.k, -0.02] }).userData.home = null;
    part(m.neck, cyl(0.3 * m.k, 0.03, 24), { pal: 'paper', name: "羊飼いの帽子、広いつば", pos: [0, 0.22 * m.k, 0] }).userData.home = null;
    part(m.neck, cyl(0.1 * m.k, 0.12 * m.k, 16, 0.12 * m.k), { pal: 'paper', name: "月桂樹の冠をかぶった羊飼いの帽子", pos: [0, 0.27 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.TorusGeometry(0.12 * m.k, 0.02, 6, 16).rotateX(Math.PI / 2), { pal: 'dark', name: "帽子のまわりの月桂冠", pos: [0, 0.24 * m.k, 0] }).userData.home = null;
    const sw = new THREE.Group(); sw.position.set(0, -0.3 * m.k, 0); sw.rotation.x = -0.25; m.arms[0].el.add(sw);
    part(sw, box(0.06, 1.0, 0.1, 0.01), { pal: 'dark', name: "ゴリアテの剣（刃）", pos: [0, -0.45, 0.02] }).userData.home = null;
    part(sw, box(0.3, 0.05, 0.06, 0.01), { pal: 'dark', name: "ゴリアテの剣（柄）", pos: [0, 0.07, 0] }).userData.home = null;
    const gg = A('goliath', "ゴリアテの首", "ダヴィデの足の下、兜の翼が脚に沿って伸びる");
    g0.add(gg);
    part(gg, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'blue', name: "ゴリアテの首", pos: [0.18, 0.38, 0.32] });
    part(gg, new THREE.SphereGeometry(0.26, 18, 10, 0, TAU, 0, Math.PI / 2), { pal: 'blue', name: "ゴリアテの兜", pos: [0.18, 0.44, 0.28] });
    part(gg, box(0.04, 0.7, 0.18, 0.01), { pal: 'blue', name: "兜の翼、ダビデの脚をかすめている", pos: [0.2, 0.85, 0.12], rot: [0.2, 0, -0.1] });
    labels.push(mark('hips', () => m.pelvis.getWorldPosition(T1).add(V(0.7, 0, 0))), mark('shoulders', () => m.chest.getWorldPosition(T2).add(V(0.7, 0.55, 0))), mark("ゴリアテ", () => V(ST.david + 0.9, 0.5, 0.4), 'axis'));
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
    ground(root, { at: [X + 1.5, 0, 0], w: 12, d: 5, name: "通り" });
    const fg = A('facade', "ファサード", "滑らかな石に刻んだ目地、アーチ窓、重厚なコーニス");
    const og = A('orders', "ピラスター", "下はトスカーナ式、中段はアルベルティ自身が設計した柱頭、上はコリント式");
    const bifora = new THREE.ExtrudeGeometry(new THREE.Shape(roundHead(0, 0, 0.44, 0.95).map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.05, bevelEnabled: false, curveSegments: 6 });
    const st = ['doric', 'ionic', 'corinthian'].map((order, k) => {
      const all = [part(fg, box(fw, sh, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "壁（目地を刻んだ石）", pos: [X, k * sh + sh / 2, 0] })];
      for (let j = 1; j < 5; j++) all.push(part(fg, box(fw - 0.02, 0.012, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "線刻の継ぎ目", pos: [X, k * sh + j * sh / 5, 0.16] }));
      const pil = Array.from({ length: 8 }, (_, i) => column(og, { at: [X - fw / 2 + 0.2 + i * bw, k * sh, 0.18], h: sh - 0.2, r: 0.07, order, pal: 'red', name: `ピラスター（${["トスカーナ式", "アルベルティ独自の柱頭", "コリント式"][k]}）` }));
      for (let i = 0; i < 7; i++) {
        const cx = X - fw / 2 + 0.2 + (i + 0.5) * bw;
        if (!k) { if (i === 1 || i === 5) all.push(part(fg, box(0.4, 1.15, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "平らな楣（まぐさ）の下の扉", pos: [cx, 0.58, 0.17] })); else all.push(part(fg, box(0.22, 0.22, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "高い位置にある小さな四角い窓", pos: [cx, 1.35, 0.17] })); }
        else { all.push(part(fg, bifora, { pal: 'dark', tone: 'lo', name: "ビフォラ：二つに分けられたアーチ窓", pos: [cx, k * sh + 0.45, 0.15] })); all.push(part(fg, box(0.03, 0.55, 0.03, 0.005), { pal: 'paper', name: "窓を分ける小円柱", pos: [cx, k * sh + 0.72, 0.22] })); }
      }
      all.push(part(fg, box(fw + 0.1, 0.12, 0.4, 0.01), { pal: 'base', name: "エンタブラチュア（ルチェライ家の帆の紋章のフリーズ）", pos: [X, (k + 1) * sh - 0.06, 0.05] }));
      for (const p of all) { p.userData.home = null; p.userData.y0 = p.position.y; } for (const c of pil) c.traverse(o => o.userData && (o.userData.home = null));
      return { all, pil, k };
    });
    const cor = part(fg, box(fw + 0.5, 0.3, 0.7, 0.02), { pal: 'paper', name: "コーニス", pos: [X, 3 * sh + 0.15, 0.15] }); cor.userData.home = null;
    part(fg, box(fw, 0.25, 0.35, 0.01), { pal: 'base', name: "通りに沿った石のベンチ（パンカ）、背は網目積み（オプス・レティクラトゥム）", pos: [X, 0.12, 0.45] });
    const cg = A('colosseum', "コロッセウムの重ねられたオーダー", "古代の手本：トスカーナ式、イオニア式、コリント式に縁取られたアーチ");
    for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) arch(cg, { at: [X + fw / 2 + 1.5 + i * 1.1, k * 1.3, 0], w: 0.7, h: 1.1, t: 0.2, d: 0.3, pal: 'blue', name: "コロッセウムのアーケード（ローマ、80 CE）" });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) part(cg, box(0.1, 1.1, 0.06, 0.01), { pal: 'blue', name: `コロッセウムの半円柱（${["トスカーナ式", "イオニア式", "コリント式"][k]}）`, pos: [X + fw / 2 + 0.95 + i * 1.1, k * 1.3 + 0.55, 0.18] });
    part(cg, box(2.4, 0.9, 0.3, 0.01), { pal: 'blue', name: "コリント式の付け柱のあるコロッセウムの最上階（アティック）", pos: [X + fw / 2 + 2.05, 4.35, 0] });
    labels.push(mark("コリント式", () => V(X - fw / 2 - 0.9, 2.5 * sh, 0.3), 'axis'), mark("アルベルティの柱頭", () => V(X - fw / 2 - 0.9, 1.5 * sh, 0.3), 'axis'), mark("トスカーナ式", () => V(X - fw / 2 - 0.9, 0.5 * sh, 0.3), 'axis'), mark("コロッセウム", () => V(X + fw / 2 + 2, 5.2, 0)));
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
    const pan = easel(root, X, { w: 3.6, h: 4, z: -1.2, name: "版画（森、人物の背後は暗い）" });
    cell(root, pan, [0.03, 0.03, 0.97, 0.97], { pal: 'ink', tone: 'lo', name: "暗い森の背景", d: 0.01, lift: 0.04 });
    sil(root, pan, [[0.86, 0.3], [0.97, 0.3], [0.97, 0.8], [0.92, 0.85], [0.88, 0.7]], { pal: 'dark', name: "岩山、頂にヤギ", lift: 0.06 });
    const fg = A('figures', "アダムとイヴ", "古代彫刻に学んだ理想的な比例、髪の一本一本まで描く北方の細密さ");
    const ad = mannequin(fg, { at: [X - 0.75, 0.3, 0], s: 2.6, name: "アダム" }), ev = mannequin(fg, { at: [X + 0.75, 0.3, 0], s: 2.45, name: "イヴ" });
    part(fg, cyl(0.12, 3.3, 12, 0.16), { pal: 'dark', name: "知恵の木（イチジク）", pos: [X, 1.95, -0.3] });
    part(fg, new THREE.TorusGeometry(0.16, 0.04, 6, 16).rotateX(Math.PI / 2), { pal: 'ink', name: "木に巻きつく蛇", pos: [X, 2.6, -0.3] });
    part(fg, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', name: "蛇からイブへ渡るイチジク", pos: [X + 0.35, 2.75, -0.1] });
    const br = rod(fg, { r: 0.025, pal: 'dark', name: "アダムの手にあるナナカマドの枝（生命の木）" }); setRod(br, V(X - 1.3, 1.9, 0.1), V(X - 1.6, 3.6, -0.2));
    part(fg, box(0.42, 0.26, 0.03, 0.01), { pal: 'paper', name: "銘板：「ALBERTUS DURER NORICUS FACIEBAT 1504」", pos: [X - 1.55, 3.0, -0.15] });
    part(fg, box(0.12, 0.2, 0.1, 0.03), { pal: 'dark', name: "枝にとまるオウム", pos: [X - 1.58, 3.5, -0.1] });
    const gg = A('grid', "測られた比例", "比率の体系で組み立てられた身体");
    for (let i = 0; i <= 8; i++) { const r = rod(gg, { r: 0.012, pal: 'red', name: "比例線" }); setRod(r, V(X - 1.6, 0.3 + 2.6 * i / 8, 0.25), V(X + 1.6, 0.3 + 2.6 * i / 8, 0.25)); }
    const hg = A('humours', "四体液", "猫、ウサギ、ヘラジカ、雄牛：胆汁質、多血質、憂鬱質、粘液質");
    const beast = (x, z, w, h, d, nm, horn) => { const g = new THREE.Group(); g.position.set(X + x, 0.3, z); hg.add(g); part(g, box(w, h, d, 0.04), { pal: 'blue', name: nm, pos: [0, h / 2 + 0.06, 0] }); part(g, box(w * 0.35, h * 0.55, d * 0.45, 0.03), { pal: 'blue', name: nm, pos: [w * 0.55, h * 0.9, 0] }); if (horn) for (const sz of [-1, 1]) part(g, box(0.04, horn, 0.04, 0.01), { pal: 'blue', name: nm, pos: [w * 0.55, h * 1.1 + horn / 2, sz * d * 0.25] }); return g; };
    beast(0.2, 0.7, 0.4, 0.2, 0.18, "ネコ（胆汁質）、ネズミを狙っている");
    part(hg, box(0.1, 0.06, 0.06, 0.02), { pal: 'blue', name: "ネズミ（アダムの獲物、悪魔の獲物）", pos: [X - 0.4, 0.34, 0.75] });
    beast(-1.25, 0.2, 0.3, 0.18, 0.15, "ウサギ（多血質）");
    beast(-1.7, -0.7, 0.6, 0.5, 0.25, "ヘラジカ（憂鬱質）", 0.35);
    beast(1.55, -0.7, 0.7, 0.45, 0.3, "雄牛（粘液質）", 0.15);
    labels.push(mark("アダム", () => V(X - 0.75, 3.3, 0), 'axis'), mark("イヴ", () => V(X + 0.75, 3.2, 0), 'axis'), mark("比例線", () => V(X + 2.3, 2.9, 0.25)), mark('humours', () => V(X + 2.1, 0.5, 0.9), 'axis'), mark('tablet', () => V(X - 1.55, 3.35, -0.1), 'axis'));
    ups.push(s => { const k = sweep(M.U(s, 'durer')); pose(ad, { hip: -0.12, shoulder: 0.08, armR: 0.3 + 0.9 * k, foreR: 0.3, armL: 0.6, foreL: 0.7, head: 0.3 }); pose(ev, { hip: 0.12, shoulder: -0.08, armL: 0.3 + 0.8 * k, foreL: 0.5, armR: 0.2, foreR: 0.8, head: -0.3 }); });
  }

  // ---------- 3.2 the Mosque of Selim II: one dome on eight piers, four slender minarets at true scale ----------
  {
    SC = 'selim';
    // Edirne, 1568–1575: a square prayer hall, the dome 31.28 m across on eight piers, small half-domes (exedrae) in the
    // four corners of the octagon, eight buttress turrets round the dome's foot; a porticoed courtyard on the north side
    // with a fountain; the four minarets at the corners of the hall, about 71 m, each with three balconies
    const X = ST.selim, R = 3.2, hp = 3.6, k = 2 * R / M.SELIM.d;
    ground(root, { at: [X, 0, 2.5], w: 16, d: 19, name: "中庭と地面" });
    const pg = A('piers', `${M.SELIM.piers} piers`, "八角形に配された支え：その下の空間はあらゆる方向に開く");
    for (let i = 0; i < M.SELIM.piers; i++) { const a = TAU * i / M.SELIM.piers; part(pg, box(0.5, hp, 0.5, 0.03), { pal: 'paper', name: "支柱", pos: [X + R * Math.sin(a), hp / 2, R * Math.cos(a)], rot: [0, a, 0] }); }
    part(pg, new THREE.TorusGeometry(R, 0.16, 8, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "ドームを支えるアーチの環", pos: [X, hp, 0] });
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (let i = 0; i < 4; i++) { const a = TAU * (i + 0.5) / 4; part(pg, new THREE.SphereGeometry(1.4, 16, 8, a - Math.PI / 2 + Math.PI, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "エクセドラ：八角形の隅にある半ドーム", pos: [X + (R + 0.4) * Math.sin(a), hp - 0.9, (R + 0.4) * Math.cos(a)], mat: hm }); }
    const wm = shadeMat('paper', { opacity: 0.18 });
    for (const [x, z, w, d] of [[0, -4.4, 8.8, 0.2], [-4.4, 0, 0.2, 8.8], [4.4, 0, 0.2, 8.8]]) part(pg, box(w, hp - 0.6, d, 0.01), { pal: 'paper', name: "窓の開いた外壁", pos: [X + x, (hp - 0.6) / 2, z], mat: wm });
    const dg = A('dome', "ドーム", `直径${M.SELIM.d} m、ハギア・ソフィアに対するシナンの答え`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    part(dgrp, new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.6, 40, 1, true), { pal: 'red', name: "ドラム、窓が周囲を巡る", pos: [X, hp + 0.4, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(dgrp, cyl(0.28, 1.4, 12), { pal: 'red', name: "控え壁の小塔（その重さがドームの推力を抑える）", pos: [X + (R + 0.4) * Math.sin(a), hp + 0.6, (R + 0.4) * Math.cos(a)] }); part(dgrp, new THREE.ConeGeometry(0.3, 0.6, 12), { pal: 'red', name: "小塔の頂", pos: [X + (R + 0.4) * Math.sin(a), hp + 1.6, (R + 0.4) * Math.cos(a)] }); }
    dome(dgrp, { at: [X, hp + 0.7, 0], r: R, k: 0.8, pal: 'red', name: "ドーム", open: true });
    part(dgrp, cyl(0.12, 0.6, 8), { pal: 'red', name: "頂華", pos: [X, hp + 0.7 + 0.8 * R + 0.3, 0] });
    const fg = A('platform', "ムエッジン（礼拝告知係）の台", "ドームの中央の下にあり、その下に噴水がある");
    part(fg, box(1.4, 0.9, 1.4, 0.03), { pal: 'blue', name: "ムエッジンの台（müezzin mahfili）", pos: [X, 0.45, 0] });
    for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) part(fg, cyl(0.06, 0.9, 8), { pal: 'blue', name: "基壇の円柱", pos: [X + dx, 0.45, dz] });
    part(fg, cyl(0.25, 0.3, 12), { pal: 'blue', name: "基壇の下の小さな噴水", pos: [X, 0.15, 0] });
    // the courtyard: a portico of small domes on three sides, the şadırvan (ablution fountain) in the middle
    const cg = A('court', "中庭", "清めのための噴水を囲む小さなドームの列柱廊");
    const cd = [];
    for (let i = 0; i < 5; i++) for (const [x, z] of [[-3.6 + 1.8 * i, 11], [-4.4, 5.2 + 1.45 * i], [4.4, 5.2 + 1.45 * i]]) { if (i === 4 && Math.abs(x) > 4) continue; cd.push(new THREE.SphereGeometry(0.6, 12, 6, 0, TAU, 0, Math.PI / 2).translate(X + x, 1.4, z), box(1.4, 1.4, 1.2, 0.01).translate(X + x, 0.7, z)); }
    part(cg, merge(cd), { pal: 'paper', name: "小さなドームの列柱廊" });
    part(cg, cyl(0.8, 0.6, 12), { pal: 'base', name: "シャドゥルヴァン（清めの噴水）", pos: [X, 0.3, 7.6] });
    const mg = A('minarets', `${M.SELIM.minarets} minarets`, `高さ約${M.SELIM.mh} m、それぞれバルコニーが三つ`);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const H = M.SELIM.mh * k; part(mg, cyl(0.22, H, 16, 0.18), { pal: 'paper', name: "ミナレット", pos: [X + a * 4.8, H / 2, b * 4.8] }); part(mg, new THREE.ConeGeometry(0.22, 1.2, 16), { pal: 'dark', name: "鉛でおおわれた円錐", pos: [X + a * 4.8, H + 0.6, b * 4.8] }); for (let j = 1; j <= 3; j++) part(mg, cyl(0.36, 0.1, 16), { pal: 'paper', name: "バルコニー", pos: [X + a * 4.8, H * (0.5 + 0.13 * j), b * 4.8] }); }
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
    const X = ST.angel, src = easel(root, X - 2.2, { w: 1.6, h: 2.2, z: -1, name: "火縄銃の教練を描いたオランダの版画（ポーズの出典）", pal: 'board' });
    const sg = A('source', "波源", "オランダで印刷された教練書がポーズの手本になった");
    cell(sg, src, [0.05, 0.05, 0.95, 0.95], { pal: 'base', tone: 'lo', name: "版画の紙", d: 0.01, lift: 0.04 });
    fig(sg, src, [0.5, 0.08], 0.8, { w: 0.8, pal: 'blue', name: "マスケット銃兵（版画）、同じ姿勢", lift: 0.06, extra: [[[-0.15, 1.0], [0.25, 1.0], [0.18, 1.05], [-0.1, 1.05]]] });
    const pan = easel(root, X + 0.6, { w: 2.2, h: 3.1, name: "カンヴァス（カンヴァスに油彩）" });
    const ag = A('angel', "天使アシエル・ティモル・デイ", "羽根飾りの帽子、レース、刺繍の上着：宮廷の貴族");
    cell(ag, pan, [0.03, 0.03, 0.97, 0.16], { pal: 'base', tone: 'mid', name: "地面、低い地平線", lift: 0.04, d: 0.02 });
    for (const [u, v] of [[0.15, 0.85], [0.82, 0.78], [0.3, 0.66]]) sil(ag, pan, circ([u, v], 0.12, 0.04, 12), { pal: 'base', tone: 'mid', name: "雲", lift: 0.04, d: 0.02 });
    sil(ag, pan, [[0.45, 0.6], [0.12, 0.84], [0.06, 0.7], [0.3, 0.5]], { pal: 'base', name: "翼（左）", lift: 0.05 });
    sil(ag, pan, [[0.55, 0.6], [0.88, 0.84], [0.94, 0.7], [0.7, 0.5]], { pal: 'base', name: "翼（右）", lift: 0.05 });
    fig(ag, pan, [0.5, 0.1], 0.74, { w: 1.25, pal: 'dark', name: "天使：刺繡のある上着が、半ズボンと靴下の上に広がる", lift: 0.07 });
    sil(ag, pan, [[0.42, 0.7], [0.58, 0.7], [0.56, 0.73], [0.44, 0.73]], { pal: 'paper', name: "レースの襟", lift: 0.12 });
    sil(ag, pan, [[0.36, 0.83], [0.64, 0.83], [0.6, 0.86], [0.4, 0.86]], { pal: 'ink', name: "つばの広い帽子", lift: 0.12 });
    sil(ag, pan, [[0.42, 0.85], [0.38, 0.97], [0.5, 0.9], [0.6, 0.98], [0.58, 0.85]], { pal: 'dark', name: "帽子に盛られた羽根飾り", lift: 0.12 });
    cell(ag, pan, [0.2, 0.03, 0.8, 0.08], { pal: 'paper', name: "銘文：「ASIEL TIMOR DEI」（神への畏れ）", lift: 0.08, d: 0.02 });
    const qg = A('arquebus', "アルケブス（火縄銃）", "火縄式の銃：天の兵士も王の兵士と同じように武装している");
    const gun = guide(qg, pan, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "アルケブス（火縄銃）", r: 0.04, lift: 0.18 });
    const gun2 = guide(qg, src, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "版画の中の同じマスケット銃", r: 0.03, lift: 0.14 });
    labels.push(mark('arquebus', () => pan.P(0.85, 0.82, 0.3)), mark("教練書という出典", () => src.P(0.5, 1.1, 0.2), 'axis'), mark("ASIEL TIMOR DEI", () => pan.P(0.5, -0.05, 0.2), 'tick'));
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
    ground(root, { at: [X, 0, 0.5], w: 13, d: 13, name: "地面" });
    const og = A('ambulatory', "周歩廊と階上廊", "中心部を囲む八角形の通路、その上に女性用の階上廊");
    const outer = oct(r2).filter(([x, z]) => !(z < -1 && Math.abs(x) < 1.8));
    walls(og, outer.slice(0, outer.length), { at: [X, 0, 0], h: 2.6, pal: 'paper', name: "外壁（レンガ）" });
    walls(og, oct(3.2), { at: [X, 1.8, 0], h: 0.1, t: 1.8, pal: 'base', name: "階上廊の床（マトロネウム）" });
    const cg = A('core', "ドームのある中心部", "八本の支柱、ドラムの上に持ち上げられたドーム");
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(cg, box(0.4, 3.6, 0.4, 0.02), { pal: 'paper', name: "支柱", pos: [X + r1 * Math.cos(a), 1.8, r1 * Math.sin(a)], rot: [0, -a, 0] }); }
    // the seven exedrae: half-cylinders bulging out between the piers, three columns in each of their two storeys
    const em = shadeMat('paper', { opacity: 0.55 }).clone(); em.side = THREE.DoubleSide; const ecol = [];
    for (let i = 0; i < 8; i++) {
      if (i === 6) continue;
      const a = TAU * i / 8, c = r1 * Math.cos(Math.PI / 8), r = r1 * Math.sin(Math.PI / 8) - 0.15;
      part(cg, new THREE.CylinderGeometry(r, r, 3.4, 16, 1, true, Math.PI / 2 - a - Math.PI / 2, Math.PI), { pal: 'paper', name: "エクセドラ：円柱による曲面の仕切り、二層", pos: [X + c * Math.cos(a), 1.7, c * Math.sin(a)], mat: em });
      for (const y of [0.85, 2.65]) for (const t of [-0.6, 0, 0.6]) { const b = a + t; ecol.push(cyl(0.05, y < 1 ? 1.7 : 1.3, 8).translate(X + c * Math.cos(a) + r * Math.cos(b), y, c * Math.sin(a) + r * Math.sin(b))); }
    }
    part(cg, merge(ecol), { pal: 'paper', name: "エクセドラの円柱（かごを彫った柱頭）" });
    const dgrp = new THREE.Group(); cg.add(dgrp);
    part(dgrp, cyl(r1 + 0.2, 1, 8).rotateY(Math.PI / 8), { pal: 'paper', name: "窓のある八角形のドラム", pos: [X, 4.1, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.5, 0.6, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "ドラムの窓", pos: [X + (r1 + 0.15) * Math.cos(a), 4.1, (r1 + 0.15) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    dome(dgrp, { at: [X, 4.6, 0], r: r1, k: 0.75, name: "ドーム（軽い粘土管で造られている）" });
    part(dgrp, new THREE.ConeGeometry(r1 + 0.45, 1.3, 8).rotateY(Math.PI / 8), { pal: 'base', name: "ドラムの上の瓦葺きのピラミッド形屋根", pos: [X, 5.25, 0], mat: shadeMat('base', { opacity: 0.3 }) });
    const mg = A('mosaics', "ユスティニアヌスとテオドラ", "後陣をはさんで向かい合う二枚のモザイク画");
    for (const sx of [-1, 1]) { part(root, box(0.2, 3, 2.4, 0.01), { pal: 'paper', name: "内陣の壁", pos: [X + sx * 1.6, 1.5, -r2 - 0.6] }); part(mg, box(0.06, 1.3, 1.8, 0.01), { pal: 'red', name: sx < 0 ? "聖餐のパンを捧げるユスティニアヌスと廷臣たち（モザイク）" : "ぶどう酒を捧げるテオドラと侍女たち（モザイク）", pos: [X + sx * 1.47, 1.8, -r2 - 0.6] }); }
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(root, new THREE.CylinderGeometry(1.6, 1.6, 3, 20, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "アプス（半ドームに地球儀に座るキリスト）", pos: [X, 1.5, -r2 - 1.8], mat: apm });
    part(root, new THREE.CylinderGeometry(1.8, 1.8, 3, 6, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "アプス、外側は多角形", pos: [X, 1.5, -r2 - 1.8], mat: shadeMat('paper', { opacity: 0.3 }) });
    const ng = A('narthex', "ナルテクス", "入口の玄関廊で、軸に対して斜めに置かれている");
    const nx = new THREE.Group(); nx.position.set(X + 0.8, 0, r2 + 1.0); nx.rotation.y = 0.4; ng.add(nx);
    part(nx, box(4.4, 2.2, 1.2, 0.02), { pal: 'blue', name: "ナルテクス（斜めに配置）", pos: [0, 1.1, 0] });
    for (const sx of [-1, 1]) part(nx, cyl(0.5, 3.4, 16), { pal: 'blue', name: "円形の階段塔", pos: [sx * 2.5, 1.7, 0] });
    labels.push(mark("ユスティニアヌス", () => V(X - 1.5, 3.0, -r2 - 0.6)), mark("テオドラ", () => V(X + 1.5, 3.0, -r2 - 0.6)), mark('narthex', () => V(X + 1.6, 3.6, r2 + 1.2), 'axis'), mark('ambulatory', () => V(X - r2, 3, 0), 'axis'), mark('exedra', () => V(X + 2.3, 3.7, 0), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'vitale'), 0.15); });
  }

  // ---------- 3.3 the Merovingian fibulae: a pair of brooches, garnets set in cells of gold ----------
  {
    SC = 'fibulae';
    // Musée d'Archéologie nationale, each about 10 cm long: a semicircular head plate edged with loops, a high bow, a
    // long foot plate tapering to an animal head; garnets in rows of gold cells down the foot and fanning across the
    // head, filigree between; the pair mirror each other
    const g0 = turntable(root, ST.fibulae, { r: 2 });
    const fg = A('fibulae', "一対の輪状フィブラ", "金メッキの銀、線細工：衣服を留めるブローチ");
    const gg = A('garnets', "ガーネット", "小区画にはめ込まれたカット石（七宝・クロワゾネ）");
    g0.add(fg, gg);
    const foot = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.28, 0], [0.28, 0], [0.2, 1.5], [0.08, 1.75], [-0.08, 1.75], [-0.2, 1.5]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.1, bevelEnabled: false }).rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(sx * 0.7, 0.15, 0); g.rotation.y = sx * 0.12; fg.add(g);
      const g2 = new THREE.Group(); g2.position.copy(g.position); g2.rotation.copy(g.rotation); gg.add(g2);
      part(g, new THREE.CylinderGeometry(0.55, 0.55, 0.12, 24, 1, false, -Math.PI / 2, Math.PI), { pal: 'paper', name: "頭板（半円形）", pos: [0, 0, -1] });
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 7; part(g, new THREE.TorusGeometry(0.08, 0.03, 8, 14).rotateX(Math.PI / 2), { pal: 'paper', name: "頭部板を囲む輪", pos: [0.62 * Math.sin(a), 0, -1 - 0.62 * Math.cos(a)] }); }
      part(g, new THREE.TorusGeometry(0.3, 0.09, 8, 16, Math.PI).rotateY(Math.PI / 2), { pal: 'paper', name: "弓部（アーチ形、その下にピン）", pos: [0, 0, -0.68] });
      part(g, foot, { pal: 'paper', name: "足板、先細り", pos: [0, 0.05, -0.38] });
      part(g, new THREE.ConeGeometry(0.16, 0.4, 4).rotateX(Math.PI / 2), { pal: 'paper', name: "先端の動物の頭", pos: [0, 0, 1.55] });
      for (let i = 0; i < 2; i++) part(g, box(0.035, 0.02, 1.4, 0.005), { pal: 'dark', name: "フィリグリー（よじった金線）", pos: [(i ? 1 : -1) * 0.17, 0.08, 0.35], rot: [0, (i ? -1 : 1) * 0.05, 0] });
      // garnets: lozenges down the foot, a fan of cells on the head plate, one in the animal's eye
      for (let i = 0; i < 5; i++) part(g2, new THREE.CylinderGeometry(0.1, 0.1, 0.06, 4), { pal: 'red', tone: 'hi', name: "金の枠に収めたガーネット（菱形）", pos: [0, 0.09, -0.2 + 0.32 * i] });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 5; part(g2, box(0.08, 0.06, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "枠に収めたガーネット、扇状に広がる", pos: [0.32 * Math.sin(a), 0.08, -1 - 0.32 * Math.cos(a)], rot: [0, a, 0] }); }
      part(g2, cyl(0.06, 0.06, 6), { pal: 'red', tone: 'hi', name: "ガーネット：動物の目", pos: [0, 0.09, 1.45] });
    }
    labels.push(mark('garnets', () => V(ST.fibulae, 1.2, 0.5)), mark("頭部板", () => V(ST.fibulae - 2, 0.6, -1), 'axis'), mark("足板", () => V(ST.fibulae + 2, 0.6, 0.8), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'fibulae'); });
  }

  // ---------- 3.3 the Lindisfarne Gospels: a cross laid over a carpet of interlace ----------
  {
    SC = 'lindisfarne';
    // the cross-carpet page before Matthew (f. 26v), about 34 × 25 cm: a framed field of knotted birds and dogs, over it a
    // cross outlined in red with a ring at its crossing and widened ends; a border of interlace round the whole
    const X = ST.lindisfarne, pan = easel(root, X, { w: 3, h: 4.2, name: "上質皮紙のページ" });
    const ig = A('interlace', "組紐文様（インターレース）", "リボン、鳥、犬が上下に絡み合って結ばれている");
    cell(ig, pan, [0.08, 0.06, 0.92, 0.94], { pal: 'base', name: "組紐文様の絨毯", d: 0.02, lift: 0.04 });
    outline(ig, pan, [[0.06, 0.04], [0.94, 0.04], [0.94, 0.96], [0.06, 0.96]], { pal: 'ink', name: "枠", r: 0.02, lift: 0.08 });
    outline(ig, pan, [[0.1, 0.08], [0.9, 0.08], [0.9, 0.92], [0.1, 0.92]], { pal: 'ink', name: "枠", r: 0.012, lift: 0.08 });
    for (let i = -6; i <= 6; i++) { const c = i * 0.12; guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.max(0.08, 0.08 - c)], [Math.min(0.9, 0.9 + c), Math.min(0.92, 0.92 - c)], { pal: 'blue', name: "組紐文様のリボン", r: 0.012, lift: 0.08 }); guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.min(0.92, 0.92 + c)], [Math.min(0.9, 0.9 + c), Math.max(0.08, 0.08 + c)], { pal: 'blue', name: "組紐文様のリボン", r: 0.012, lift: 0.08 }); }
    for (const [u, v] of [[0.25, 0.3], [0.75, 0.3], [0.25, 0.86], [0.75, 0.86]]) sil(ig, pan, [[u - 0.06, v - 0.02], [u + 0.05, v - 0.03], [u + 0.07, v + 0.02], [u + 0.03, v + 0.04], [u - 0.02, v + 0.01], [u - 0.07, v + 0.03]], { pal: 'dark', name: "鳥、首が組紐文に結ばれている", lift: 0.1 });
    const cg = A('cross', "十字架", "その輪郭が組紐文様の上に重ねられている：絨毯ページ");
    const a = 0.1, b = 0.075, e = 0.04, P = [[0.5 - a - e, 0.86], [0.5 + a + e, 0.86], [0.5 + a, 0.8], [0.5 + a, 0.6 + b], [0.82, 0.6 + b], [0.86, 0.6 + b + e], [0.86, 0.6 - b - e], [0.82, 0.6 - b], [0.5 + a, 0.6 - b], [0.5 + a, 0.2], [0.5 + a + e, 0.14], [0.5 - a - e, 0.14], [0.5 - a, 0.2], [0.5 - a, 0.6 - b], [0.18, 0.6 - b], [0.14, 0.6 - b - e], [0.14, 0.6 + b + e], [0.18, 0.6 + b], [0.5 - a, 0.6 + b], [0.5 - a, 0.8]];
    sil(cg, pan, P, { pal: 'paper', tone: 'mid', name: "十字架、それ自体の組紐文で満たされている", lift: 0.1, d: 0.02 });
    outline(cg, pan, P, { pal: 'red', name: "十字架の輪郭（写本と同じ赤い点）", r: 0.035, lift: 0.14 });
    ring(cg, pan, [0.5, 0.6], 0.07, 0.05, { pal: 'red', name: "交差部の輪", r: 0.025, lift: 0.14 }, 16);
    const bead = dot(ig, { r: 0.08, pal: 'blue', name: "一本のリボンをたどる" }); bead.userData.home = null;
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
    const pg = A('pyxis', W(57).title, "象牙の一部から彫り出されている");
    g0.add(pg);
    part(pg, cyl(0.9, 1.6, 40), { pal: 'paper', name: "象牙の本体", pos: [0, 0.8, 0] });
    for (const y of [0.06, 1.54]) part(pg, new THREE.TorusGeometry(0.91, 0.04, 6, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "刳形のある縁", pos: [0, y, 0] });
    const leaf = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const a = TAU * (i + 0.5) / 4 + (j - 1) * 0.18, y = 0.35 + 0.45 * j; leaf.push(new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.6, 0.5).translate(0.91 * Math.sin(a), y, 0.91 * Math.cos(a))); }
    part(pg, merge(leaf), { pal: 'base', name: "メダイヨンのあいだに彫られた葉、鳥、動物" });
    const lid = new THREE.Group(); pg.add(lid);
    part(lid, new THREE.SphereGeometry(0.92, 32, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'paper', name: "ドーム形の蓋（ブドウの蔓が彫られている）" }); part(lid, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'paper', name: "つまみ", pos: [0, 0.55, 0] });
    const ig = A('inscription', "銘文", "蓋のまわりのクーフィー体の文字、アル＝ムギーラを祝福する");
    g0.add(ig);
    const band = part(ig, cyl(0.94, 0.16, 40), { pal: 'blue', name: "銘文の帯（クーフィー体）" }); band.userData.home = null;
    const mg = A('medallions', "四つの葉形のメダイヨン", "宮廷の場面、牛を襲うライオン、鷹匠");
    g0.add(mg);
    const scenes = ["宮廷の場面：座るアル・ムギーラ、リュート奏者、扇を持つ者", "二頭の牛を襲う二頭のライオン", "馬に乗ってナツメヤシを集める男たち", "馬に乗った二人の鷹匠"];
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(0.92 * Math.sin(a), 0.8, 0.92 * Math.cos(a)); g.rotation.y = a; mg.add(g);
      for (let j = 0; j < 8; j++) { const b = TAU * j / 8; part(g, new THREE.TorusGeometry(0.1, 0.025, 6, 10, Math.PI).rotateZ(b - Math.PI / 2), { pal: 'red', tone: 'hi', name: "八つ葉形のメダイヨン", pos: [0.32 * Math.cos(b), 0.32 * Math.sin(b), 0.01] }); }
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
    ground(root, { at: [X, 0, 0], w: 16, d: 4, name: "表示部" });
    const strip = new THREE.Group(); root.add(strip);
    const sg = A('strip', "刺繍された帯", `長さ約${M.BAYEUX.m} m、高さ${M.BAYEUX.cm} cm：亜麻布に羊毛`); strip.add(sg);
    part(sg, box(L, H, 0.06, 0.01), { pal: 'board', name: "亜麻布の地" });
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
    part(sg, merge(plain), { pal: 'dark', tone: 'hi', name: "刺繡された人物、馬、船（羊毛、敷き留め刺繡と留め刺繡）", pos: [0, 0, 0.04] });
    for (let i = 0; i < 40; i++) part(sg, box(0.12, 0.06, 0.03, 0.005), { pal: 'dark', name: "ラテン語の説明文（「HIC …」、ここに…）", pos: [-L / 2 + 0.5 + i * 0.6, H / 2 - 0.4, 0.04] });
    const bg = A('borders', "縁取り", "動物、寓話、そして戦闘の場面では死者たち");
    strip.add(bg);
    for (const sy of [-1, 1]) part(bg, box(L, 0.25, 0.08, 0.01), { pal: 'blue', name: "縁取り", pos: [0, sy * (H / 2 - 0.13), 0.04] });
    const beasts = []; for (let i = 0; i < 48; i++) beasts.push(sh(HORSE, -L / 2 + 0.3 + i * 0.5, 0, 0.32, i % 2 ? 1 : -1).translate(0, (i % 4 < 2 ? 1 : -1) * (H / 2 - 0.13) - 0.06, 0));
    part(bg, merge(beasts), { pal: 'blue', tone: 'hi', name: "縁取りの動物と寓話", pos: [0, 0, 0.08] });
    const cg = A('scenes', "場面", "ハロルドの誓いからヘイスティングズの戦いまで、ラテン語の説明文つき");
    strip.add(cg);
    part(cg, merge(red), { pal: 'red', tone: 'hi', name: "場面：ハレー彗星、最初の食事、騎兵の攻撃", pos: [0, 0, 0.05] });
    const SCN = [[0.45, "ハレー彗星"], [0.66, "最初の食事"], [0.82, "騎兵の突撃"]];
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
    ground(root, { at: [X, 0, 0.6], w: 10, d: 8, name: "地面" });
    const hg = A('hall', "広間", "長方形：中央は正方形、その両側にトンネル・ヴォールトの腕部");
    part(hg, box(Lx, H, 0.2, 0.01), { pal: 'paper', name: "奥の壁（白い漆喰）", pos: [X, H / 2, -Wz / 2] });
    for (const sx of [-1, 1]) { part(hg, box(0.2, H, Wz, 0.01), { pal: 'paper', name: "端の壁", pos: [X + sx * Lx / 2, H / 2, 0] }); vault(hg, { at: [X + sx * (s + (Lx / 2 - s) / 2), H, 0], w: Wz, len: Lx / 2 - s, name: "トンネル・ヴォールト" }).rotation.y = Math.PI / 2; }
    for (const sx of [-1, 1]) arch(hg, { at: [X + sx * s, H, 0], w: Wz, h: s, t: 0.25, d: 0.3, name: "正方形を縁取るアーチ" }).rotation.y = Math.PI / 2;
    pendentives(hg, { at: [X, H, 0], s, pal: 'paper', name: "ペンデンティヴ" });
    // the scarsella behind the back wall: a small square altar chapel with its own little dome
    part(hg, box(1.4, H, 1.2, 0.02), { pal: 'paper', name: "スカルセラ（祭壇の礼拝堂）", pos: [X, H / 2, -Wz / 2 - 0.7], mat: shadeMat('paper', { opacity: 0.5 }) });
    dome(hg, { at: [X, H, -Wz / 2 - 0.7], r: 0.6, k: 0.8, name: "スカルセラのドーム" });
    const pg = A('pilasters', "ピエトラ・セレーナ", "幾何学を際立たせる灰色の石のピラスターとモールディング");
    for (let i = 0; i < 8; i++) part(pg, box(0.18, H, 0.06, 0.01), { pal: 'dark', name: "ピラスター（ピエトラ・セレーナ）", pos: [X - Lx / 2 + 0.4 + i * (Lx - 0.8) / 7, H / 2, -Wz / 2 + 0.13] });
    part(pg, box(Lx, 0.2, 0.08, 0.01), { pal: 'dark', name: "エンタブラチュア（ピエトラ・セレーナ）", pos: [X, H - 0.1, -Wz / 2 + 0.14] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(s, 0.05, 6, 24, Math.PI).rotateY(Math.PI / 2), { pal: 'dark', name: "アーチの刳形（ピエトラ・セレーナ）", pos: [X + sx * s, H, 0] });
    // the portico: six columns, the central bay arched, an attic above, a small dome over the middle bay
    const portico = new THREE.Group(); hg.add(portico); const pz = Wz / 2 + 1.0;
    for (const x of [-2.6, -1.85, -0.75, 0.75, 1.85, 2.6]) column(portico, { at: [X + x, 0, pz], h: H * 0.85, r: 0.09, order: 'corinthian', name: "ポルティコの円柱（コリント式）" });
    part(portico, box(5.6, 0.9, 0.3, 0.02), { pal: 'paper', name: "ポルティコの上のアティック（ピエトラ・セレーナのパネル）", pos: [X, H * 0.85 + 0.45, pz], mat: shadeMat('paper', { opacity: 0.3 }) });
    part(portico, box(5.6, 0.1, 1.2, 0.01), { pal: 'base', name: "ポルティコの屋根", pos: [X, H * 0.85 + 0.95, pz - 0.5], mat: shadeMat('base', { opacity: 0.35 }) });
    arch(portico, { at: [X, H * 0.85 - 0.2, pz], w: 1.4, h: 0.9, t: 0.12, d: 0.32, name: "ポルティコの中央のアーチ" });
    const rg = A('roundels', "円形メダイヨン", "ルカ・デッラ・ロッビアによる施釉テラコッタ：福音書記者と使徒");
    for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2; part(rg, new THREE.TorusGeometry(0.28, 0.05, 8, 24), { pal: 'blue', name: "福音書記者の円形メダイヨン", pos: [X + 1.35 * Math.cos(a), H + 0.6, 1.35 * Math.sin(a)], rot: [-Math.PI / 4, -a + Math.PI / 2, 0] }); }
    for (let i = 0; i < 5; i++) part(rg, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'blue', name: "使徒の円形メダイヨン", pos: [X - Lx / 2 + 0.8 + i * (Lx - 1.6) / 4, H - 0.7, -Wz / 2 + 0.15] });
    const dg = A('dome', "ドーム", "リブがあり、窓の環の上、正方形の上にかかる");
    const dgrp = new THREE.Group(); dg.add(dgrp); drum(dgrp, { at: [X, H + s, 0], r: s, h: 0.35, pal: 'red', name: "丸窓のある環" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(0.06, 0.02, 6, 10), { pal: 'paper', name: "円窓（オクルス）", pos: [X + (s + 0.01) * Math.sin(a + 0.26), H + s + 0.18, (s + 0.01) * Math.cos(a + 0.26)], rot: [0, a + 0.26, 0] }); }
    dome(dgrp, { at: [X, H + s + 0.35, 0], r: s, k: 0.75, pal: 'red', name: "ドーム" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(s + 0.02, 0.035, 6, 20, Math.PI / 2).scale(1, 0.75, 1).rotateY(-a), { pal: 'red', tone: 'hi', name: "リブ（十二本、傘形ドーム）", pos: [X, H + s + 0.35, 0] }); }
    part(dgrp, cyl(0.25, 0.45, 12), { pal: 'paper', name: "ランタン(頂塔)", pos: [X, H + s + 0.35 + 0.75 * s + 0.2, 0] });
    labels.push(mark('dome', () => V(X, H + 2 * s + 0.9 + dgrp.position.y, 0)), mark("ピエトラ・セレーナ", () => V(X - Lx / 2 - 0.4, H, -Wz / 2), 'axis'), mark('roundels', () => V(X + 2.6, H + 1.2, 0.8), 'axis'), mark('portico', () => V(X - 2.6, H + 1.4, pz), 'axis'));
    ups.push(s0 => { dgrp.position.y = 2.6 * bump(0.25, 0.8, M.U(s0, 'pazzi'), 0.15); });
  }

  // ---------- 3.3 the School of Athens: orthogonals drawn in to a vanishing point between Plato and Aristotle ----------
  {
    SC = 'athens';
    // Stanza della Segnatura, about 5 × 7.7 m, a lunette: three coffered barrel vaults receding under a dome, statues of
    // Apollo (left) and Athena (right) in niches; Plato and Aristotle at the top of the steps in the centre, groups to
    // either side; on the steps Diogenes sprawls, in front Heraclitus leans on a block, Pythagoras writes at the lower
    // left, Euclid bends over a slate at the lower right
    const X = ST.athens, pan = easel(root, X, { w: 5.4, h: 3.6, name: "壁（フレスコ）" });
    const pg = A('athens', W(76).title, `${W(76).artist} · ${W(76).date}`);
    outline(pg, pan, [...circ([0.5, 0.62], 0.5, 0.38, 20, 0, Math.PI), [0, 0.03], [1, 0.03]], { pal: 'ink', name: "リュネットのアーチ形の枠", r: 0.016 });
    for (const k of [0, 1, 2]) { const w = 0.36 - 0.11 * k, b = 0.36 + 0.06 * k, t = 0.92 - 0.12 * k; outline(pg, pan, [[0.5 - w, b], [0.5 - w, t - w * 0.6], ...circ([0.5, t - w * 0.6], w, w * 0.6, 10, Math.PI, 0).slice(1, -1), [0.5 + w, t - w * 0.6], [0.5 + w, b]], { pal: 'ink', name: "コファーのあるアーチ（ブラマンテのサン・ピエトロのようなトンネル・ヴォールト）", r: 0.012 }); }
    for (const [u, nm] of [[0.1, "壁龕のなかのアポロンの像"], [0.9, "壁龕のなかのアテナの像"]]) { cell(pg, pan, [u - 0.04, 0.4, u + 0.04, 0.68], { pal: 'base', name: "壁龕", lift: 0.04 }); fig(pg, pan, [u, 0.42], 0.22, { pose: 'nude', pal: 'dark', name: nm, lift: 0.06 }); }
    cell(pg, pan, [0.03, 0.27, 0.97, 0.34], { pal: 'base', name: "段階", lift: 0.04 });
    for (let i = 0; i < 16; i++) { const u = 0.12 + 0.05 * i + (i > 7 ? 0.06 : 0); if (Math.abs(u - 0.5) < 0.05) continue; fig(pg, pan, [u, 0.34], 0.17 + 0.02 * (i % 2), { lean: (i % 3 - 1) * 0.15, pal: 'dark', name: i < 8 ? "哲学者（左にソクラテスの一団）" : "哲学者（右）", lift: 0.06 }); }
    fig(pg, pan, [0.385, 0.27], 0.2, { pose: 'sit', flip: true, w: 1.2, pal: 'ink', name: "ヘラクレイトス（ミケランジェロの肖像）、石の塊にもたれている", lift: 0.08 });
    fig(pg, pan, [0.6, 0.29], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.1, pal: 'dark', name: "ディオゲネス、階段に寝そべっている", lift: 0.08 });
    for (const [u, pose, nm] of [[0.13, 'sit', "ピタゴラス、本に書いている"], [0.2, 'stand', "ヒュパティア（？）とピタゴラスを囲む人々"], [0.26, 'stand', "ピタゴラスの弟子"], [0.72, 'kneel', "エウクレイデス（ブラマンテの肖像）、石板にかがみ込んでいる"], [0.79, 'kneel', "エウクレイデスを見つめる学生たち"], [0.86, 'stand', "天球儀を持つプトレマイオスとゾロアスター、端にラファエロ"]]) fig(pg, pan, [u, 0.04], pose === 'stand' ? 0.22 : 0.18, { pose, pal: 'dark', name: nm, lift: 0.06 });
    fig(pg, pan, [0.478, 0.34], 0.19, { pal: 'base', name: "プラトン（レオナルドの肖像）、『ティマイオス』を持っている", lift: 0.08 });
    fig(pg, pan, [0.522, 0.34], 0.19, { pal: 'base', name: "アリストテレス、『倫理学』を持っている", lift: 0.08 });
    const vg = A('vp', "1点透視図法", "奥へ向かうすべての線が、二人の哲学者の間で交わる");
    const VP = [0.5, 0.42], from = [[0, 0.05], [0, 0.6], [0, 0.95], [1, 0.05], [1, 0.6], [1, 0.95], [0.2, 0], [0.8, 0]];
    const gs = from.map(a => ({ a, g: guide(vg, pan, a, a, { pal: 'red', name: "直交線", r: 0.018, lift: 0.16 }) }));
    pt(vg, pan, VP, { name: "消失点", r: 0.06 });
    const gg = A('gestures', "プラトンとアリストテレス", "プラトンは理想を指して上を示し、アリストテレスは手を水平にして世界の上にかざす");
    guide(gg, pan, [0.475, 0.48], [0.47, 0.6], { pal: 'blue', name: "上を指すプラトン", r: 0.025, lift: 0.18 }); guide(gg, pan, [0.525, 0.46], [0.58, 0.45], { pal: 'blue', name: "水平なアリストテレスの手", r: 0.025, lift: 0.18 });
    labels.push(mark("消失点", () => pan.P(0.5, 0.2, 0.3)), mark("プラトン · アリストテレス", () => pan.P(0.5, 0.66, 0.3), 'axis'), mark("ヘラクレイトス", () => pan.P(0.38, 0.0, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'athens'), k = smooth(0.05, 0.45, u) * (1 - smooth(0.88, 0.98, u)); for (const { a, g } of gs) g.set(a, [a[0] + (VP[0] - a[0]) * k + 1e-3, a[1] + (VP[1] - a[1]) * k]); });
  }

  // ---------- 3.3 Venus of Urbino: a reclining diagonal, a room split in two, a gaze straight at us ----------
  {
    SC = 'urbino';
    // Uffizi, about 119 × 165 cm: Venus on a couch across the lower half, head at the left, roses in her right hand, a
    // little dog asleep at her feet; a dark green curtain behind the left half; the right half opens into a room with a
    // tiled floor, a maid standing and a girl kneeling at a cassone, a window with a myrtle at the back
    const X = ST.urbino, pan = easel(root, X, { w: 5, h: 3.6, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('urbino', W(80).title, `${W(80).artist} · ${W(80).date}`);
    cell(pg, pan, [0.02, 0.38, 0.5, 0.98], { pal: 'ink', tone: 'mid', name: "背後の濃い緑のカーテン", lift: 0.04 });
    sil(pg, pan, [[0.5, 0.38], [0.98, 0.38], [0.98, 0.5], [0.5, 0.6]], { pal: 'base', tone: 'mid', name: "遠近法で描かれたタイルの床", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.82, 0.62, 0.95, 0.95], { pal: 'paper', name: "奥の窓、窓台にミルトス（愛の貞節）", lift: 0.04 });
    cell(pg, pan, [0.03, 0.04, 0.97, 0.3], { pal: 'dark', tone: 'mid', name: "寝椅子：赤いマットレス", lift: 0.04 });
    sil(pg, pan, [[0.03, 0.26], [0.97, 0.26], [0.97, 0.36], [0.6, 0.38], [0.2, 0.44], [0.08, 0.5], [0.03, 0.46]], { pal: 'paper', name: "白いシーツとクッション", lift: 0.07 });
    fig(pg, pan, [0.82, 0.34], 0.66, { pose: 'nude', rot: Math.PI / 2 - 0.18, w: 1.1, pal: 'dark', name: "ヴィーナス、横たわり、まっすぐこちらを見ている", lift: 0.1 });
    sil(pg, pan, circ([0.83, 0.39], 0.035, 0.025, 10), { pal: 'dark', name: "眠る小さな犬（貞節）", lift: 0.13 });
    disc(pg, pan, [0.24, 0.42], 0.025, { pal: 'dark', name: "手に持つバラ", lift: 0.14 });
    const rg = A('room', "その向こうの部屋", "カッソーネ（婚礼用の長持）のそばの二人の侍女");
    fig(rg, pan, [0.67, 0.5], 0.3, { pal: 'blue', name: "侍女、立っている", lift: 0.05 });
    fig(rg, pan, [0.77, 0.48], 0.2, { pose: 'kneel', pal: 'blue', name: "カッソーネ（婚礼用の長持）の前にひざまずく少女", lift: 0.05 });
    cell(rg, pan, [0.72, 0.46, 0.86, 0.52], { pal: 'blue', tone: 'hi', name: "カッソーネ（婚礼用の長持）", lift: 0.05 });
    const vg = A('pose', "ポーズ", "頭から足まで続く長い対角線。彼女はまっすぐこちらを見る");
    guide(vg, pan, [0.16, 0.54], [0.85, 0.35], { pal: 'red', name: "横たわる身体の対角線", lift: 0.2 });
    guide(vg, pan, [0.5, 0.38], [0.5, 0.98], { pal: 'ink', name: "画面を分けるカーテンの端", r: 0.015, lift: 0.12 });
    const gz = rod(vg, { r: 0.03, pal: 'red', name: "鑑賞者に向けられた彼女の視線" });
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
    const X = ST.matthew, pan = easel(root, X, { w: 4.4, h: 4.2, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('matthew', W(85).title, `${W(85).artist} · ${W(85).date}`);
    cell(pg, pan, [0.02, 0.02, 0.98, 0.98], { pal: 'dark', tone: 'lo', name: "暗い壁（テネブリズム）", d: 0.01, lift: 0.03 });
    cell(pg, pan, [0.36, 0.62, 0.66, 0.9], { pal: 'base', tone: 'mid', name: "窓、油紙の窓ガラスは暗い", lift: 0.05, d: 0.02 });
    guide(pg, pan, [0.51, 0.62], [0.51, 0.9], { pal: 'ink', name: "窓枠", r: 0.012, lift: 0.08 }); guide(pg, pan, [0.36, 0.76], [0.66, 0.76], { pal: 'ink', name: "窓枠", r: 0.012, lift: 0.08 });
    cell(pg, pan, [0.04, 0.2, 0.56, 0.3], { pal: 'base', name: "机、硬貨がのっている", lift: 0.06 });
    for (const [u, v, h, o, nm] of [[0.08, 0.28, 0.26, { pose: 'sit', lean: 0.25 }, "硬貨の上にかがむ青年"], [0.17, 0.3, 0.36, {}, "眼鏡をかけた老人"], [0.29, 0.28, 0.32, { pose: 'sit' }, "マタイ（ひげあり）、自分を指さしている"], [0.37, 0.06, 0.3, { pose: 'back' }, "スツールに座る少年、こちらに背を向けている"], [0.47, 0.28, 0.3, { pose: 'sit', flip: true }, "剣をもつ青年、キリストのほうを向いている"]])
      fig(pg, pan, [u, v], h, { ...o, pal: 'paper', name: nm, lift: 0.08 });
    const cg = A('christ', "キリストとペテロ", "右側に半ば隠れている。キリストの手は、システィーナ礼拝堂天井画のアダムの手のように伸びる");
    fig(cg, pan, [0.82, 0.04], 0.66, { flip: true, w: 0.9, pal: 'base', name: "キリスト、裸足、細い光輪", lift: 0.06 });
    ring(cg, pan, [0.81, 0.66], 0.03, 0.012, { pal: 'paper', name: "光背", r: 0.008, lift: 0.1 }, 12);
    fig(cg, pan, [0.71, 0.03], 0.5, { pose: 'back', w: 0.9, pal: 'paper', name: "ペトロ、背をなかばこちらに向けている", lift: 0.1 });
    guide(cg, pan, [0.78, 0.56], [0.6, 0.6], { pal: 'blue', name: "キリストの指さす手", r: 0.03, lift: 0.18 });
    const lg = A('light', "光の筋", "右上から差す。礼拝堂の実際の窓と同じ方向");
    const bm = guide(lg, pan, [0.98, 0.95], [0.98, 0.95], { pal: 'red', name: "光の筋", r: 0.08, lift: 0.2 });
    labels.push(mark('light', () => pan.P(0.85, 1.03, 0.3)), mark("マタイ", () => pan.P(0.29, 0.66, 0.3), 'axis'), mark("キリスト", () => pan.P(0.85, 0.76, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.05, 0.45, M.U(s, 'matthew')) * (1 - smooth(0.88, 0.98, M.U(s, 'matthew'))); bm.set([0.98, 0.95], [0.98 - 0.7 * k, 0.95 - 0.45 * k]); });
  }

  // ---------- 3.3 Rembrandt's etching: a needle through the ground, acid biting the lines, the print reversed ----------
  {
    SC = 'rembrandt';
    // Self-Portrait with Saskia, 1636, about 10.4 × 9.5 cm: Rembrandt in the foreground at the left in a soft beret with a
    // plume, looking out, drawing at a table; Saskia smaller, seated behind him at the right. The plate is drawn as it
    // must be, reversed; the print turns it round.
    const X = ST.rembrandt;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "作業台" });
    const pg = A('plate', "銅版", "耐酸性のグラウンド（防蝕剤）で覆われている");
    const pan = panel(pg, { at: [X - 1.4, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'dark', name: "グラウンドをかけた銅版", flat: true }); pan.group.updateMatrixWorld(true);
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
    const lg = A('lines', "グラウンドを引っかいて描いた線", "机で素描するレンブラント、その後ろにサスキア");
    const st = S.map(([a, b]) => ({ a, b, g: guide(lg, pan, a, a, { pal: 'red', name: "針で描いた線", r: 0.018, lift: 0.02 }) }));
    const needle = rod(pg, { r: 0.025, pal: 'ink', name: "エッチング針" });
    const ag = A('acid', "酸の浴", "酸は、針がグラウンドを削ったところだけ銅を腐食する");
    const acid = part(ag, box(2.8, 0.3, 2.6, 0.03), { pal: 'blue', name: "酸の浴", mat: shadeMat('blue', { opacity: 0.4 }) }); acid.userData.home = null;
    const prg = A('print', "印刷", "インクをつけ、拭き取り、湿らせた紙に押し当てる：像は左右反転して刷り上がる");
    const pr = panel(prg, { at: [X + 1.6, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'board', name: "記録紙", flat: true }); pr.group.updateMatrixWorld(true);
    const ps = R.map(([a, b]) => guide(prg, pr, a, b, { pal: 'ink', name: "印刷された線（反転して戻した場合：左にレンブラント）", r: 0.018, lift: 0.02 }));
    labels.push(mark('plate', () => pan.P(0.5, -0.1, 0.5), 'axis'), mark("刷り（反転）", () => pr.P(0.5, -0.1, 0.5), 'axis'), mark('needle', () => needle.position.clone().add(V(0, 0.6, 0))));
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
    ground(root, { at: [X, 0, 0], w: 10, d: 6, name: "床" });
    const g0 = new THREE.Group(); g0.position.set(X, 0, 0); root.add(g0);
    const sg = A('screen', "ビオンボ（折りたたみ屏風）", "日本の屏風をメキシコで制作したもの：板に油彩と螺鈿");
    g0.add(sg);
    const leaves = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); sg.add(g);
      const P = (nm, pal, x, y, w, h, z = 0.06) => part(g, box(w, h, 0.02, 0.005), { pal, name: nm, pos: [x, y, z] }).userData.home = null;
      part(g, box(lw, lh, 0.08, 0.01), { pal: 'paper', name: "屏風の一扇", pos: [lw / 2, lh / 2 + 0.05, 0] }).userData.home = null;
      P("表：ベオグラード包囲（1688）", 'red', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, 0.05);
      P("ベオグラード：丘の上の城壁都市", 'paper', lw / 2, lh - 0.55, lw - 0.16, 0.35, 0.07);
      for (let k = 0; k < 2; k++) P("城壁の塔", 'paper', 0.25 + 0.5 * k, lh - 0.3, 0.12, 0.25, 0.07);
      P("ドナウ川", 'board', lw / 2, lh - 1.0, lw - 0.16, 0.12, 0.07);
      for (let k = 0; k < 3; k++) { P("帝国の兵士と大砲", 'ink', 0.2 + 0.3 * k, 0.9 + 0.5 * ((i + k) % 3), 0.1, 0.22, 0.07); P("帝国の兵士と大砲", 'ink', 0.25 + 0.3 * k, 1.05 + 0.5 * ((i + k + 1) % 3), 0.18, 0.08, 0.07); }
      P("裏：狩猟の場面", 'blue', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, -0.05);
      for (let k = 0; k < 2; k++) P("狩りの騎手と猟犬", 'paper', 0.3 + 0.4 * k, 1 + 0.8 * ((i + k) % 2), 0.28, 0.14, -0.07);
      P("花の縁取り", 'base', lw / 2, 0.25, lw - 0.06, 0.1, 0.06); P("花の縁取り", 'base', lw / 2, lh - 0.05, lw - 0.06, 0.1, 0.06);
      for (let k = 0; k < 4; k++) part(g, cyl(0.05, 0.02, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', name: "螺鈿の象嵌（エンコンチャード）", pos: [0.15 + 0.7 * rand(), 0.5 + 2.4 * rand(), 0.08] }).userData.home = null;
      return g;
    });
    labels.push(mark("表：戦闘", () => V(X, lh + 0.8, 1)), mark("裏：狩り", () => V(X + 2, lh + 0.6, -1), 'axis'));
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
    const X = ST.theotokos, pan = easel(root, X, { w: 2.8, h: 3.9, name: "木のパネル（蠟画）" });
    const ig = A('icon', W(54).title, `板に蠟画（エンカウスティック） · ${W(54).date}`);
    sil(ig, pan, [...circ([0.5, 0.62], 0.42, 0.3, 16, 0, Math.PI), [0.08, 0.04], [0.92, 0.04]], { pal: 'base', tone: 'mid', name: "人物の背後の浅い壁龕（エクセドラ）", lift: 0.02, d: 0.01 });
    cell(ig, pan, [0.33, 0.06, 0.67, 0.5], { pal: 'dark', name: "宝石をちりばめた玉座", lift: 0.05 });
    fig(ig, pan, [0.5, 0.08], 0.68, { pose: 'sit', w: 1.3, pal: 'ink', name: "玉座の聖母（テオトコス、「神の母」）", lift: 0.08 });
    disc(ig, pan, [0.5, 0.61], 0.09, { pal: 'base', tone: 'hi', name: "マリアの光輪", lift: 0.06 });
    fig(ig, pan, [0.5, 0.3], 0.22, { pose: 'sit', pal: 'base', name: "膝の上で祝福する幼子キリスト", lift: 0.12 });
    for (const [u, nm] of [[0.17, "聖テオドロス（ひげあり、軍人聖人）、十字架を持つ"], [0.83, "聖ゲオルギオス（軍人聖人）、十字架を持つ"]]) {
      fig(ig, pan, [u, 0.03], 0.7, { w: 0.75, pal: 'dark', name: nm, lift: 0.07 });
      disc(ig, pan, [u, 0.67], 0.065, { pal: 'base', tone: 'hi', name: "光背", lift: 0.05 });
      guide(ig, pan, [u + 0.03, 0.4], [u + 0.03, 0.52], { pal: 'ink', name: "殉教者の十字架", r: 0.01, lift: 0.14 });
    }
    for (const u of [0.31, 0.69]) { fig(ig, pan, [u, 0.68], 0.22, { lean: u < 0.5 ? 0.25 : -0.25, w: 0.9, pal: 'paper', name: "天使、見上げている（半透明で、この世のものとは思えない）", lift: 0.06 }); disc(ig, pan, [u + (u < 0.5 ? 0.04 : -0.04), 0.88], 0.05, { pal: 'base', name: "光背", lift: 0.05 }); }
    sil(ig, pan, [[0.47, 0.98], [0.53, 0.98], [0.52, 0.93], [0.48, 0.93]], { pal: 'ink', name: "神の手", lift: 0.08 });
    guide(ig, pan, [0.5, 0.93], [0.5, 0.75], { pal: 'paper', name: "神の手から射す光の筋", r: 0.02, lift: 0.1 });
    const gg = A('gazes', "天使たちの視線", "上へ、神の手に向かう");
    const gs = [[0.31, 0.86], [0.69, 0.86]].map(a => ({ a, g: guide(gg, pan, a, a, { pal: 'red', name: "神の手を見上げる天使の視線", r: 0.02, lift: 0.16 }) }));
    const mg = A('mary', "マリアの視線", "子にも私たちにも向けられていない：脇を向く");
    const mgz = guide(mg, pan, [0.5, 0.62], [0.5, 0.62], { pal: 'blue', name: "マリアの横向きの視線", r: 0.02, lift: 0.16 });
    const saints = [0.17, 0.83].map(u => rod(ig, { r: 0.02, pal: 'ink', name: "鑑賞者にまっすぐ向けられた聖人の視線" }));
    labels.push(mark("神の手", () => pan.P(0.5, 1.03, 0.3), 'axis'), mark("天使は見上げる", () => pan.P(0.5, 0.86, 0.3)), mark("マリアは脇を見る", () => pan.P(0.2, 0.6, 0.4), 'axis'));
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
    ground(root, { at: [X, 0, 0.5], w: 12, d: 13, name: "地面" });
    const cg = A('church', "巡礼路型の平面", "身廊と側廊、袖廊、周歩廊に囲まれた後陣");
    walls(cg, [[-1.8, 5], [-1.8, 1], [-4.2, 1], [-4.2, -1], [-1.8, -1], [-1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "外壁" });
    walls(cg, [[1.8, 5], [1.8, 1], [4.2, 1], [4.2, -1], [1.8, -1], [1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "外壁" });
    walls(cg, [[-1.8, 5], [1.8, 5]], { at: [X, 0, 0], h: h + 0.6, pal: 'paper', name: "西正面（扉の上に最後の審判のタンパン）" });
    const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(cg, new THREE.CylinderGeometry(1.8, 1.8, h, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "周歩廊の壁", pos: [X, h / 2, -2.2], mat: am });
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "身廊アーケードの支柱（上にトンネル・ヴォールト、側廊の上に階上廊）", pos: [X + sx * 1, 0.8, 4.2 - i * 1.2] });
    for (let i = 0; i < 5; i++) { const a = Math.PI * (i + 0.5) / 5; part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "後陣を囲む支柱", pos: [X + Math.cos(a), 0.8, -2.2 - Math.sin(a)] }); }
    const chg = A('chapels', "放射状の礼拝室", "周歩廊から開く小さな後陣で、それぞれに祭壇と聖遺物がある");
    for (let i = 0; i < 3; i++) { const a = Math.PI / 4 + Math.PI / 4 * i; part(chg, new THREE.CylinderGeometry(0.6, 0.6, h, 16, 1, false, 0, TAU), { pal: 'paper', name: "放射状の礼拝室", pos: [X - 2.3 * Math.cos(a), h / 2, -2.2 - 2.3 * Math.sin(a)] }); }
    for (const sx of [-1, 1]) part(chg, cyl(0.5, h, 16), { pal: 'paper', name: "袖廊の礼拝室", pos: [X + sx * 3, h / 2, -1.5] });
    // the towers: two at the west front, an octagonal lantern tower over the crossing (see-through, so the plan reads)
    for (const sx of [-1, 1]) { part(cg, box(1.1, 2.4, 1.1, 0.02), { pal: 'paper', name: "西塔", pos: [X + sx * 1.3, 1.2, 4.6], mat: shadeMat('paper', { opacity: 0.55 }) }); part(cg, new THREE.ConeGeometry(0.8, 0.9, 4).rotateY(Math.PI / 4), { pal: 'paper', name: "西塔の屋根", pos: [X + sx * 1.3, 2.85, 4.6] }); }
    part(cg, cyl(0.9, 2.2, 8), { pal: 'paper', name: "交差部の塔（八角形のランタン）", pos: [X, 1.1, 0], mat: shadeMat('paper', { opacity: 0.25 }) });
    part(cg, box(1.5, 0.08, 0.6, 0.01), { pal: 'dark', name: "西の扉の上の最後の審判のティンパナム", pos: [X, h + 0.35, 5.2] });
    const rg = A('reliquary', "サント・フォワの聖遺物箱", "木の芯の上に金と銀、宝石をちりばめる");
    part(rg, box(0.6, 0.4, 0.6, 0.02), { pal: 'blue', name: "祭壇", pos: [X, 0.2, -2.2] });
    const rq = mannequin(rg, { at: [X, 0.4, -2.2], s: 0.8, pal: 'blue', name: "聖遺物箱の像" }); pose(rq, { sit: 1, armL: 0.6, armR: 0.6, foreL: 0.6, foreR: 0.6 });
    part(rg, box(0.5, 0.45, 0.4, 0.02), { pal: 'blue', name: "玉座", pos: [X, 0.62, -2.35] });
    part(rq.neck, cyl(0.1, 0.08, 10), { pal: 'blue', tone: 'hi', name: "宝石をちりばめた冠", pos: [0, 0.2 * rq.k, 0] }).userData.home = null;
    const pg = A('path', "巡礼者の道", "一方の側廊を進み、礼拝室の前を通って周歩廊をめぐり、もう一方の側廊を戻る");
    const loop = [[-1.4, 4.6], [-1.4, -2.2], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - Math.PI * i / 8; return [1.4 * Math.cos(a), -2.2 - 1.4 * Math.sin(a)]; }), [1.4, -2.2], [1.4, 4.6]];
    const seg = loop.map((p, i) => Math.hypot(...[0, 1].map(j => loop[(i + 1) % loop.length][j] - p[j]))), tot = seg.reduce((a, b) => a + b);
    const at = d => { d = ((d % tot) + tot) % tot; for (let i = 0; i < loop.length; i++) { if (d <= seg[i]) { const p = loop[i], q = loop[(i + 1) % loop.length], t = d / seg[i]; return V(X + p[0] + (q[0] - p[0]) * t, 0.2, p[1] + (q[1] - p[1]) * t); } d -= seg[i]; } return V(X, 0.2, 0); };
    const pil = Array.from({ length: 8 }, () => { const d = dot(pg, { r: 0.13, pal: 'red', name: "巡礼者" }); d.userData.home = null; return d; });
    labels.push(mark('pilgrims', () => V(X - 1.4, 0.7, 3)), mark('reliquary', () => V(X, 1.6, -2.2), 'axis'), mark('ambulatory', () => V(X + 1.6, 1.2, -3.6), 'axis'), mark("放射状の礼拝室", () => V(X - 2.6, 1.3, -4.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'conques'); pil.forEach((d, i) => d.position.copy(at(tot * (u + i / 8)))); });
  }

  // ---------- 3.4 the Bibles moralisées: roundels in two columns, each Bible scene paired with its moral ----------
  {
    SC = 'bible';
    // the CED's two images, each from a different manuscript (both about 37.5 × 26 cm). Left, the dedication page
    // (Morgan Library M.240): under trefoil arches, Blanche of Castile and the young Louis IX enthroned above, a cleric
    // and a scribe at work below, the scribe's page already laid out in roundels. Right, an Apocalypse page: eight
    // roundels on gold in two columns, text beside each, each Bible scene above its moral
    const X = ST.bible, pan = easel(root, X + 1.8, { w: 3, h: 4.2, name: "上質皮紙のページ" });
    const dpan = easel(root, X - 1.8, { w: 3, h: 4.2, name: "ヴェラム（子牛皮紙）のページ（献呈）" });
    const dg = A('dedication', "献呈ページ", "上にブランシュ・ド・カスティーユとルイ9世、下に聖職者と写字生");
    cell(dg, dpan, [0.06, 0.04, 0.94, 0.96], { pal: 'dark', tone: 'lo', name: "金箔の地", lift: 0.04, d: 0.01 });
    for (const [v0, v1] of [[0.5, 0.95], [0.05, 0.5]]) for (const u of [0.28, 0.72]) { outline(dg, dpan, [[u - 0.2, v0 + 0.02], [u - 0.2, v1 - 0.12], ...circ([u, v1 - 0.12], 0.2, 0.1, 9, Math.PI, 0).slice(1, -1), [u + 0.2, v1 - 0.12], [u + 0.2, v0 + 0.02]], { pal: 'paper', name: "小塔のある天蓋の下の三葉形アーチ", r: 0.012, lift: 0.08 }); }
    fig(dg, dpan, [0.28, 0.53], 0.34, { pose: 'sit', w: 1.3, pal: 'paper', name: "玉座の王母ブランシュ・ド・カスティーユ", lift: 0.07 });
    fig(dg, dpan, [0.72, 0.53], 0.34, { pose: 'sit', flip: true, w: 1.3, pal: 'base', name: "若き王ルイ9世、王冠をつけている", lift: 0.07 });
    fig(dg, dpan, [0.25, 0.08], 0.34, { pose: 'sit', w: 1.2, pal: 'paper', name: "指示する聖職者", lift: 0.07 });
    fig(dg, dpan, [0.66, 0.08], 0.3, { pose: 'sit', flip: true, pal: 'base', name: "机に向かう写字生", lift: 0.07 });
    cell(dg, dpan, [0.76, 0.2, 0.9, 0.38], { pal: 'paper', name: "彼が制作中のページ：二列の円形画面", lift: 0.08 });
    for (const [u, v] of [[0.8, 0.33], [0.86, 0.33], [0.8, 0.25], [0.86, 0.25]]) disc(dg, dpan, [u, v], 0.025, { pal: 'dark', name: "円形画面（写字生のページ）", lift: 0.11 });
    const pg = A('page', "教訓聖書のページ", "円形画面八つ、それぞれの横に本文、金地");
    cell(pg, pan, [0.04, 0.03, 0.96, 0.97], { pal: 'base', tone: 'lo', name: "金箔の地", lift: 0.03, d: 0.01 });
    for (const u of [0.36, 0.84]) for (let r = 0; r < 4; r++) for (let l = 0; l < 4; l++) cell(pg, pan, [u - 0.08, 0.1 + r * 0.235 + l * 0.03, u + 0.08, 0.115 + r * 0.235 + l * 0.03], { pal: 'dark', tone: 'mid', name: "本文：聖書の箇所またはその教訓", d: 0.01, lift: 0.05 });
    const bg = A('bible', "聖書の場面", "各対の上の円形画面");
    const mg = A('moral', "教訓", "下の円形画面：その箇所が教えること");
    const R = []; for (const u of [0.17, 0.65]) for (let r = 0; r < 4; r++) {
      const v = 0.85 - r * 0.235, bib = r % 2 === 0;
      ring(bib ? bg : mg, pan, [u, v], 0.14, 0.1, { pal: bib ? 'red' : 'blue', name: bib ? "円形画面：聖書の場面" : "円形画面：その教訓", r: 0.022, lift: 0.12 }, 18);
      const m = cell(pg, pan, [u - 0.1, v - 0.07, u + 0.1, v + 0.07], { pal: 'paper', name: "彩色された円形画面" }); m.userData.home = null; R.push(m);
      for (const du of [-0.05, 0, 0.05]) fig(pg, pan, [u + du, v - 0.065], 0.11, { pal: 'dark', name: bib ? "黙示録の人物たち（聖ヨハネの幻視）" : "教訓の人物たち：聖職者、王、罪人", lift: 0.1, d: 0.015 });
    }
    labels.push(mark("聖書", () => pan.P(-0.06, 0.85, 0.2)), mark('moral', () => pan.P(-0.06, 0.62, 0.2), 'axis'), mark("ブランシュ · ルイ9世", () => dpan.P(0.5, 1.03, 0.2), 'axis'), mark('scribe', () => dpan.P(0.72, -0.04, 0.2), 'axis'));
    ups.push(s => { const f = 4 * M.U(s, 'bible'), p = Math.floor(f) % 4; R.forEach((m, i) => grow(m, Math.floor(i / 2) === p ? 1 : 0.6)); });
  }

  // ---------- 3.4 the Röttgen Pietà: Mary seated, the small, rigid body of Christ across her lap ----------
  {
    SC = 'rottgen';
    // Bonn, painted wood, about 88 cm: Mary on a bench, her cloak a heavy mass over her knees, her veiled head bent, face
    // twisted in grief; Christ's body shrunken and stiff across her lap, the head with its crown of thorns fallen back
    // at her right, the arms hanging, the ribs and the wounds swollen with blood
    const g0 = turntable(root, ST.rottgen), mg = A('mary', "マリア", `彩色された木、約${M.ROTTGEN.cm} cm：悲しむ母`);
    g0.add(mg);
    part(mg, box(1.2, 0.8, 0.9, 0.04), { pal: 'base', name: "実験台", pos: [0, 0.4, -0.15] });
    const m = mannequin(mg, { at: [0, 0.2, -0.1], s: 2.2, name: "マリア" }); pose(m, { sit: 1, armL: 0.9, armR: 0.6, foreL: 0.6, foreR: 0.8, head: 0.2 }); m.neck.rotation.x = 0.45;
    part(mg, box(0.95, 0.75, 0.22, 0.06), { pal: 'paper', name: "マリアの外套、膝から重く垂れている", pos: [0, 0.48, 0.62], rot: [0.12, 0, 0] });
    part(m.neck, new THREE.SphereGeometry(0.15 * m.k, 16, 10, 0, TAU, 0, Math.PI * 0.6).scale(1, 1.2, 1), { pal: 'paper', name: "ベールとウィンプル", pos: [0, 0.14 * m.k, -0.01] }).userData.home = null;
    const cg = A('christ', "死せるキリスト", "縮こまり、硬直し、傷は血で腫れている：共感を呼び起こすために作られた像");
    g0.add(cg);
    const c = mannequin(cg, { at: [0.65, 1.15, 0.45], s: 1.3, pal: 'red', name: "キリスト" }); c.group.rotation.z = Math.PI / 2 + 0.3; pose(c, { armL: -0.15, armR: 0.25, head: 0.2 }); c.neck.rotation.z = 0.7;
    c.legs.forEach(l => l.knee.rotation.x = 0.5);
    part(c.neck, new THREE.TorusGeometry(0.1 * c.k, 0.025, 6, 14).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "いばらの冠", pos: [0, 0.18 * c.k, 0] }).userData.home = null;
    for (let i = 0; i < 4; i++) part(c.chest, box(0.32 * c.k, 0.015, 0.03, 0.005), { pal: 'red', tone: 'hi', name: "皮膚から浮き出た肋骨", pos: [0, (0.15 + 0.08 * i) * c.k, 0.11 * c.k] }).userData.home = null;
    labels.push(mark("キリスト", () => V(ST.rottgen, 2.1, 0.6)), mark("マリア", () => V(ST.rottgen, 3.0, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'rottgen')); });
  }

  // ---------- 3.4 the Last Supper: every orthogonal meets at Christ's head; the apostles react in groups of three ----------
  {
    SC = 'supper';
    // Santa Maria delle Grazie, about 460 × 880 cm: a long table across the front of a coffered room, four tapestries
    // down each side wall, three windows in the back wall (the middle one, with a curved pediment, behind Christ); three
    // lunettes with the Sforza arms above; Christ in the middle, a triangle, the twelve in four groups of three
    const X = ST.supper, pan = easel(root, X, { w: 6, h: 6 * M.SUPPER.h / M.SUPPER.w, z: -0.5, name: "食堂の壁（乾いた漆喰にテンペラと油彩）" });
    const pg = A('supper', W(73).title, `${W(73).artist} · 約${M.SUPPER.h} × ${M.SUPPER.w} cm`);
    sil(pg, pan, [[0.08, 0.15], [0.35, 0.4], [0.65, 0.4], [0.92, 0.15], [0.92, 0.8], [0.65, 0.65], [0.35, 0.65], [0.08, 0.8]], { pal: 'base', tone: 'lo', name: "後退していく部屋（奥の壁と側壁）", lift: 0.02, d: 0.01 });
    for (let i = 0; i < 4; i++) for (const sd of [0, 1]) { const a = 0.1 + 0.06 * i, b = a + 0.045, y = t => 0.15 + (t - 0.08) * (0.25 / 0.27); const pts = [[a, y(a) + 0.08], [b, y(b) + 0.08], [b, 0.8 - (b - 0.08) * (0.15 / 0.27) - 0.06], [a, 0.8 - (a - 0.08) * (0.15 / 0.27) - 0.06]]; sil(pg, pan, sd ? pts.map(([u, v]) => [1 - u, v]) : pts, { pal: 'dark', tone: 'mid', name: "側壁のタペストリー", lift: 0.03, d: 0.01 }); }
    for (const [u, w] of [[0.41, 0.05], [0.5, 0.08], [0.59, 0.05]]) cell(pg, pan, [u - w / 2, 0.45, u + w / 2, 0.62], { pal: 'paper', tone: 'mid', name: u === 0.5 ? "キリストの背後の窓（自然な光輪）、その上に曲線のペディメント" : "奥の壁の窓", lift: 0.04 });
    for (const u of [0.25, 0.5, 0.75]) sil(pg, pan, circ([u, 0.82], 0.11, 0.17, 12, 0, Math.PI).concat([[u - 0.11, 0.82]]), { pal: 'dark', tone: 'lo', name: "スフォルツァ家の紋章のあるリュネット", lift: 0.03, d: 0.01 });
    cell(pg, pan, [0.06, 0.12, 0.94, 0.28], { pal: 'paper', name: "白い布をかけた長いテーブル", lift: 0.08 });
    fig(pg, pan, [0.5, 0.2], 0.36, { w: 1.6, pal: 'red', name: "キリスト、テーブルの上に両腕を広げている", lift: 0.06 });
    const gg = A('groups', "三人ずつ四つの組", "使徒たちは「あなたがたのうちの一人が私を裏切る」という言葉にたじろぐ");
    const grp = Array.from({ length: M.SUPPER.groups }, (_, i) => { const u0 = [0.1, 0.27, 0.58, 0.75][i], g = new THREE.Group(); gg.add(g);
      for (let j = 0; j < 3; j++) { const m = fig(g, pan, [u0 + 0.025 + j * 0.05, 0.2], 0.3 + 0.03 * ((i + j) % 2), { lean: (j - 1) * 0.15 * (i < 2 ? 1 : -1), pal: 'blue', name: i === 1 && j === 0 ? "ユダ、影のなか、財布を握りしめている" : i === 1 ? "ペトロとヨハネ" : "使徒のひとり", lift: 0.05 }); m.userData.home = null; }
      return { g, i }; });
    const vg = A('vp', "1点透視図法", "キリストの頭にある消失点");
    const VP = [0.5, 0.55];
    for (const a of [[0, 0.95], [0, 0.75], [0, 0.55], [1, 0.95], [1, 0.75], [1, 0.55], [0.2, 1], [0.8, 1]]) guide(vg, pan, a, VP, { pal: 'red', name: "直交線（天井のコファー、壁のタペストリー）", r: 0.015, lift: 0.14 });
    outline(vg, pan, [[0.42, 0.24], [0.58, 0.24], [0.5, 0.55]], { pal: 'red', name: "キリスト、安定した三角形", r: 0.025, lift: 0.16 });
    labels.push(mark("キリスト", () => pan.P(0.5, 0.88, 0.3)), mark("三人ずつの組", () => pan.P(0.17, 0.58, 0.3), 'axis'));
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
    part(root, box(Wd, 0.7, 0.6, 0.02), { pal: 'base', name: "プレデッラ：キリストの哀悼", pos: [X, 0.55, 0] });
    const pl = panel(root, { at: [X, 0.25, 0.31], w: Wd - 0.2, h: 0.55, frame: 0, pal: 'base', name: "プレデッラ：キリストの哀悼", ex: [0, 0, 0] }); pl.group.updateMatrixWorld(true);
    fig(root, pl, [0.62, 0.3], 1.0, { pose: 'nude', rot: Math.PI / 2, w: 0.8, pal: 'dark', name: "墓に納められるために横たえられた死せるキリスト", lift: 0.03 });
    for (const sx of [-1, 1]) { const fp = panel(root, { at: [X + sx * (Wd / 2 + 0.4), y0 + 0.4, -0.05], w: 0.7, h: 2.2, pal: 'board', name: sx < 0 ? "固定翼：矢で射られた聖セバスティアヌス" : "固定翼：聖アントニウス", ex: [0, 0, 0] }); fp.group.updateMatrixWorld(true); fig(root, fp, [0.5, 0.05], 0.85, { pose: sx < 0 ? 'nude' : 'stand', pal: 'dark', name: sx < 0 ? "矢で射られた聖セバスティアヌス" : "聖アントニウス、窓辺に悪魔", lift: 0.04 }); }
    const sg = A('shrine', "彫刻された龕", "アウグスティヌスとヒエロニムスの間に座す聖アントニウス");
    part(sg, box(Wd, H, 0.5, 0.02), { pal: 'paper', name: "龕", pos: [X, y0 + H / 2, -0.3] });
    for (const x of [-1.2, 0, 1.2]) { const m = mannequin(sg, { at: [X + x, y0, 0], s: x ? 1.3 : 1.6, name: x ? (x < 0 ? "聖アウグスティヌス（彫刻）" : "獅子を連れた聖ヒエロニムス（彫刻）") : "聖アントニウス（彫刻、金箔）" }); pose(m, { sit: x ? 0 : 1 }); }
    // a wing: a hinged group with a painted face front and back, each a panel carrying its scene
    const wing = (key, z, front, back) => [-1, 1].map(sx => {
      const p = new THREE.Group(); p.position.set(X + sx * Wd / 2, y0, z); key.add(p);
      part(p, box(Wd / 2, H, 0.08, 0.01), { pal: 'paper', name: "主翼", pos: [-sx * Wd / 4, H / 2, 0] }).userData.home = null;
      const f = panel(p, { at: [-sx * Wd / 4, 0.1, 0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: front.pal, name: front.name, ex: [0, 0, 0] });
      const b = panel(p, { at: [-sx * Wd / 4, 0.1, -0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: back.pal, name: back.name, ex: [0, 0, 0] }); b.group.rotation.y = Math.PI;
      p.updateMatrixWorld(true); front.draw(p, f, sx); back.draw(p, b, sx); p.traverse(o => o.userData && (o.userData.home = null));
      return p;
    });
    const ig = A('first', "最初の開き", "受胎告知、天使の合奏とキリストの降誕、復活");
    const inner = wing(ig, 0.3,
      { pal: 'blue', name: "天使の合奏とキリストの降誕", draw: (p, q, sx) => sx < 0 ? [0.25, 0.5, 0.75].forEach(u => fig(p, q, [u, 0.1], 0.5, { pal: 'paper', name: "ヴィオルを奏でる天使（合奏）", lift: 0.04 })) : (fig(p, q, [0.4, 0.08], 0.45, { pose: 'sit', pal: 'paper', name: "幼子キリストを抱くマリア（降誕）", lift: 0.04 }), disc(p, q, [0.7, 0.85], 0.1, { pal: 'paper', name: "光の爆発のなかの父なる神", lift: 0.04 })) },
      { pal: 'base', name: "内側の翼の裏（アントニウスとパウロ、聖アントニウスの誘惑）", draw: (p, q, sx) => fig(p, q, [0.5, 0.08], 0.5, { pose: sx < 0 ? 'sit' : 'stand', pal: 'dark', name: sx < 0 ? "隠修士パウロを訪ねる聖アントニウス" : "悪魔に苦しめられる聖アントニウス", lift: 0.04 }) });
    const og = A('closed', "閉じた状態：磔刑", "患者たち自身のように、できものに覆われた身体");
    const outer = wing(og, 0.45,
      { pal: 'red', name: "磔刑", draw: (p, q, sx) => { if (sx < 0) { sil(p, q, [[0.86, 0.05], [0.92, 0.05], [0.92, 0.98], [0.86, 0.98]], { pal: 'ink', name: "十字架", lift: 0.03 }); sil(p, q, [[0.2, 0.8], [1, 0.82], [1, 0.86], [0.2, 0.85]], { pal: 'ink', name: "横木、彼の重みでたわんでいる", lift: 0.03 }); fig(p, q, [0.89, 0.25], 0.62, { pose: 'nude', w: 1.3, pal: 'dark', name: "キリスト、巨大でねじれ、全身に傷がある", lift: 0.06, extra: [[[-0.1, 0.82], [-0.75, 0.95], [-0.75, 0.9], [-0.1, 0.76]]] }); fig(p, q, [0.25, 0.05], 0.55, { lean: 0.2, pal: 'paper', name: "気を失うマリア、ヨハネに支えられている", lift: 0.05 }); fig(p, q, [0.6, 0.05], 0.3, { pose: 'kneel', pal: 'paper', name: "マグダラのマリア、ひざまずき、手を揉みしぼっている", lift: 0.05 }); } else { fig(p, q, [0.45, 0.05], 0.62, { pal: 'paper', name: "洗礼者ヨハネ、キリストを指さしている", lift: 0.05, extra: [[[-0.08, 0.72], [-0.4, 0.8], [-0.4, 0.76], [-0.08, 0.66]]] }); sil(p, q, circ([0.75, 0.1], 0.07, 0.05, 10), { pal: 'paper', name: "十字架をもつ神の子羊", lift: 0.05 }); } } },
      { pal: 'blue', name: "外側の翼の裏（受胎告知、復活）", draw: (p, q, sx) => sx < 0 ? (fig(p, q, [0.3, 0.08], 0.55, { pose: 'kneel', pal: 'paper', name: "受胎告知のマリア", lift: 0.04 }), fig(p, q, [0.7, 0.3], 0.55, { lean: -0.2, pal: 'paper', name: "ガブリエル、舞い込んでくる", lift: 0.04 })) : (disc(p, q, [0.5, 0.65], 0.25, { pal: 'paper', name: "燃える光輪のなかのよみがえったキリスト（復活）", lift: 0.04 }), fig(p, q, [0.3, 0.05], 0.25, { pose: 'back', pal: 'dark', name: "打ち倒された兵士", lift: 0.06 })) });
    labels.push(mark("閉じた状態：磔刑", () => V(X, y0 + H + 0.5, 0.5)), mark('shrine', () => V(X + Wd / 2 + 0.5, y0 + H, 0), 'axis'), mark("キリストの哀悼", () => V(X, 0.05, 0.6), 'axis'));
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
    const X = ST.rubens, pan = easel(root, X, { w: 3, h: 4.4, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('rubens', W(86).title, `${W(86).artist} · ${W(86).date}`);
    sil(pg, pan, [[0.5, 0.03], [0.97, 0.03], [0.97, 0.3], [0.8, 0.36], [0.6, 0.3]], { pal: 'base', tone: 'mid', name: "風景、戦の煙が消えていく", lift: 0.03, d: 0.01 });
    fig(pg, pan, [0.32, 0.18], 0.62, { pal: 'base', name: "兜をかぶった擬人像のフランス、彼に助言している", lift: 0.05 });
    fig(pg, pan, [0.2, 0.04], 0.68, { w: 1.2, pal: 'ink', name: "甲冑姿のアンリ4世", lift: 0.08 });
    fig(pg, pan, [0.1, 0.02], 0.14, { pose: 'sit', pal: 'base', name: "アンリの兜で遊ぶキューピッド", lift: 0.1 });
    fig(pg, pan, [0.25, 0.02], 0.13, { pose: 'sit', flip: true, pal: 'base', name: "彼の盾で遊ぶキューピッド", lift: 0.1 });
    fig(pg, pan, [0.52, 0.18], 0.36, { pose: 'nude', lean: 0.15, pal: 'dark', name: "肖像を掲げるキューピッド", lift: 0.05 });
    fig(pg, pan, [0.8, 0.12], 0.52, { lean: -0.12, pal: 'dark', name: "結婚の神ヒュメナイオス、肖像を掲げている", lift: 0.05 });
    const gg = A('gods', "ユピテルとユノ", "天上の神々が、この縁組を祝福する");
    sil(gg, pan, [...circ([0.65, 0.84], 0.32, 0.1, 14)], { pal: 'paper', tone: 'mid', name: "雲", lift: 0.04 });
    fig(gg, pan, [0.55, 0.8], 0.17, { pose: 'sit', pal: 'blue', name: "鷲を連れたユピテル", lift: 0.07 });
    fig(gg, pan, [0.75, 0.8], 0.16, { pose: 'sit', flip: true, pal: 'blue', name: "孔雀を連れたユノ", lift: 0.07 });
    const qg = A('portrait', "肖像画", "王に見せられるマリー・ド・メディシス：連作のヒロイン");
    const por = cell(qg, pan, [0.5, 0.45, 0.72, 0.68], { pal: 'red', name: "マリー・ド・メディシスの肖像", lift: 0.12 }); por.userData.home = null;
    const gz = guide(qg, pan, [0.25, 0.65], [0.6, 0.56], { pal: 'red', name: "肖像に注がれるアンリの視線", r: 0.02, lift: 0.17 });
    labels.push(mark('portrait', () => pan.P(0.62, 0.75, 0.3)), mark("ユピテルとユノ", () => pan.P(0.65, 1.04, 0.2), 'axis'), mark("アンリ4世", () => pan.P(0.2, -0.05, 0.3), 'axis'));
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
    ground(root, { at: [X - 4, 0, 0], w: 30, d: 12, name: "庭園" });
    const pg = A('palace', "宮殿", `1669年からル・ヴォー、1678年からアルドゥアン＝マンサール。宮廷は${M.MIRRORS.court}に移った`);
    // the main block in a U round the courts, the wings north and south of it (x, z, w, d)
    for (const [x, z, w, d, nm] of [[0, 0, 0.4, 0.72, "本館の庭園側正面（窓の奥に鏡の間）"], [0.6, -0.42, 0.9, 0.22, "本館、大理石の中庭の北側"], [0.6, 0.42, 0.9, 0.22, "本館、大理石の中庭の南側"], [0.9, 0, 0.3, 0.4, "大理石の中庭の中央にある王の寝室"],
      [0.25, -1.36, 0.42, 1.95, "北翼"], [0.25, 1.36, 0.42, 1.95, "南翼（王子たちの翼）"], [1.6, -1.0, 0.8, 0.25, "大臣たちの翼"], [1.6, 1.0, 0.8, 0.25, "大臣たちの翼"]])
      part(pg, box(w, nm.startsWith('The king') ? 0.7 : 0.5, d, 0.02), { pal: nm.startsWith('The king') ? 'red' : 'paper', name: nm, pos: [X + x, (nm.startsWith('The king') ? 0.7 : 0.5) / 2, z] });
    for (let i = 0; i < M.MIRRORS.arches; i++) part(pg, box(0.03, 0.3, 0.02, 0.005), { pal: 'dark', name: "鏡の間の鏡張りのアーチ（窓の向かいにある）", pos: [X - 0.21, 0.25, (i / (M.MIRRORS.arches - 1) - 0.5) * M.MIRRORS.m * k] });
    slab(pg, [[1.05, -0.3], [2.6, -1.2], [2.6, 1.2], [1.05, 0.3]], { at: [X, 0.01, 0], h: 0.04, pal: 'base', name: "王へ向かって狭まっていく中庭" });
    for (const [a, z1] of [[0, 0], [1, -3.2], [-1, 3.2]]) { const r = rod(pg, { r: 0.12, pal: 'base', name: "町からの並木道（パリ、サン＝クルー、ソーの並木道）" }); setRod(r, V(X + 2.8, 0.03, 0), V(X + 8.5, 0.03, z1)); }
    for (let i = 0; i < 2; i++) for (const sz of [-1, 1]) part(pg, box(1.0, 0.04, 1.3, 0.01), { pal: 'base', tone: 'lo', name: "パルテール（刈り込まれた幾何学的な花壇）", pos: [X - 0.9 - i * 1.1, 0.02, sz * 0.9] });
    part(pg, cyl(0.35, 0.06, 20), { pal: 'paper', name: "ラトナの噴水", pos: [X - 2.3, 0.03, 0] });
    part(pg, box(2.2, 0.04, 0.45, 0.01), { pal: 'base', name: "王の散歩道（タピ・ヴェール）、軸線上の芝生", pos: [X - 3.6, 0.02, 0] });
    for (const sz of [-1, 1]) part(pg, box(2.6, 0.5, 3.0, 0.02), { pal: 'base', tone: 'lo', name: "ボスケ：小道で区切られた木立", pos: [X - 3.6, 0.25, sz * 1.9] });
    const cg = A('canal', "大運河", "軸の先にある水の十字");
    part(cg, cyl(0.45, 0.06, 20), { pal: 'blue', name: "アポロンの噴水（水から昇る太陽神）", pos: [X - 5, 0.03, 0] });
    part(cg, box(1670 * k, 0.05, 62 * k * 1.6, 0.01), { pal: 'blue', name: "大運河", pos: [X - 5.4 - 1670 * k / 2, 0.03, 0] }); part(cg, box(0.5, 0.05, 1070 * k, 0.01), { pal: 'blue', name: "大運河（十字の横の腕）", pos: [X - 5.4 - 0.33 * 1670 * k, 0.03, 0] });
    const ag = A('axis', "軸", "町、中庭、王の寝室、庭園、運河、沈む太陽");
    const ax = rod(ag, { r: 0.05, pal: 'red', name: "東西の軸" }); setRod(ax, V(X + 8.5, 0.12, 0), V(X - 17.5, 0.12, 0));
    const sun = part(ag, new THREE.SphereGeometry(0.45, 20, 14), { pal: 'red', tone: 'lit', name: "太陽：ルイ14世の紋章" }); sun.userData.home = null;
    labels.push(mark("王の寝室", () => V(X + 1.1, 1.3, 0), 'axis'), mark("鏡の間", () => V(X - 0.3, 1.0, -0.6), 'axis'), mark("大運河", () => V(X - 12, 0.4, 3.8), 'axis'), mark('town', () => V(X + 7, 0.4, 2), 'axis'), mark('E', () => V(X + 9, 0.3, 0), 'axis'), mark('W', () => V(X - 18, 0.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'versailles'), p = M.sunU(u); sun.position.set(X + 7 - 24 * p, 0.4 + 5 * Math.sin(Math.PI * p), 0); grow(sun, ends(u, 0.05)); });
  }

  // ---------- 3.4 the Virgin of Guadalupe: a mandorla of rays, four apparition scenes in the corners ----------
  {
    SC = 'guadalupe';
    // Miguel González, 1698, enconchado (about 100 × 70 cm): the Virgin standing, head bowed to her right, hands joined,
    // her starry mantle falling in a long triangle; a crescent moon and an angel with spread wings at her feet; a
    // mandorla of golden rays; four oval scenes of the apparitions to Juan Diego in the corners, flowers between;
    // flecks of mother-of-pearl set into the paint
    const X = ST.guadalupe, pan = easel(root, X, { w: 3, h: 4.2, name: "パネル（板に油彩と螺鈿の象嵌）" });
    const pg = A('guadalupe', W(95).title, `${W(95).artist} · ${W(95).date.split('.')[0]}`);
    sil(pg, pan, [[0.36, 0.2], [0.64, 0.2], [0.6, 0.5], [0.57, 0.68], [0.53, 0.77], [0.47, 0.77], [0.43, 0.68], [0.4, 0.5]], { pal: 'dark', name: "星をちりばめた青緑の外套", lift: 0.06 });
    sil(pg, pan, [[0.44, 0.22], [0.56, 0.22], [0.54, 0.6], [0.46, 0.6]], { pal: 'base', name: "金の花をあしらったバラ色の衣", lift: 0.09 });
    sil(pg, pan, circ([0.51, 0.73], 0.035, 0.03, 12), { pal: 'base', name: "彼女の顔、右へ伏せている", lift: 0.1 });
    sil(pg, pan, [[0.49, 0.5], [0.52, 0.5], [0.51, 0.6]], { pal: 'paper', name: "祈りに合わせた手", lift: 0.13 });
    sil(pg, pan, [...circ([0.5, 0.21], 0.1, 0.05, 12, Math.PI, TAU), [0.58, 0.19], ...circ([0.5, 0.2], 0.08, 0.03, 10, 0, -Math.PI).slice(1, -1), [0.42, 0.19]], { pal: 'ink', name: "三日月", lift: 0.07 });
    fig(pg, pan, [0.5, 0.06], 0.12, { pal: 'paper', name: "月と外套を支える天使", lift: 0.08, extra: [[[-0.1, 0.7], [-0.9, 1.0], [-0.8, 0.6]], [[0.1, 0.7], [0.9, 1.0], [0.8, 0.6]]] });
    let sd = 3; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) disc(pg, pan, [0.06 + 0.88 * rn(), 0.04 + 0.92 * rn()], 0.012, { pal: 'paper', name: "螺鈿の象嵌（エンコンチャード）", lift: 0.05, d: 0.01 });
    const mg = A('mandorla', "マンドルラ", "彼女を包む光の身体：まわり一面に光線");
    ring(mg, pan, [0.5, 0.5], 0.18, 0.33, { pal: 'red', name: "マンドルラ", r: 0.022, lift: 0.12 }, 24);
    for (let i = 0; i < 28; i++) { const a = TAU * i / 28; guide(mg, pan, [0.5 + 0.19 * Math.cos(a), 0.5 + 0.35 * Math.sin(a)], [0.5 + (i % 2 ? 0.23 : 0.26) * Math.cos(a), 0.5 + (i % 2 ? 0.41 : 0.45) * Math.sin(a)], { pal: 'red', name: "光線", r: 0.012, lift: 0.12 }); }
    const sg = A('scenes', "出現", "四隅の場面で語られるフアン・ディエゴの物語");
    const SC4 = ["フアン・ディエゴ、テペヤクの丘で聖母に会う", "聖母が再び彼の前に現れる", "聖母は彼にバラを摘みに行かせる", "司教の前で外套を開くと、彼女の像が現れる"];
    const sc = [[0.14, 0.86], [0.86, 0.86], [0.14, 0.14], [0.86, 0.14]].map(([u, v], i) => { const g = new THREE.Group(); sg.add(g); sil(g, pan, circ([u, v], 0.11, 0.08, 16), { pal: 'blue', name: SC4[i], lift: 0.04 }); fig(g, pan, [u - 0.04, v - 0.06], 0.1, { pose: 'kneel', pal: 'paper', name: "フアン・ディエゴ", lift: 0.08 }); fig(g, pan, [u + 0.04, v - 0.06], 0.12, { pal: i === 3 ? 'ink' : 'paper', name: i === 3 ? "司教スマラガ" : "現れる聖母", lift: 0.08 }); g.children.forEach(m => m.userData.home = null); return g; });
    labels.push(mark('mandorla', () => pan.P(0.5, 1.02, 0.3)), mark('apparitions', () => pan.P(1.08, 0.88, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'guadalupe'); sc.forEach((g, i) => { const k = smooth(0.08 + 0.18 * i, 0.16 + 0.18 * i, u) * (1 - smooth(0.93, 0.99, u)); g.visible = k > 0.02; g.position.z = 0.3 * (1 - k); }); });
  }

  // ---------- 3.4 a casta painting: a family, and the label that names the mixture ----------
  {
    SC = 'casta';
    // attributed to Juan Rodríguez Juárez, c. 1715, about 81 × 105 cm: the Spanish father at the left in a European coat,
    // the Indigenous mother at the right in a huipil, their mestizo child between them; an interior opening onto a
    // landscape behind; the inscription naming the mixture lettered across the canvas
    const X = ST.casta, pan = easel(root, X, { w: 3.4, h: 2.8, name: "カンヴァス（カンヴァスに油彩）" });
    const pg = A('casta', W(97).title, `${W(97).artist} · ${W(97).date}`);
    cell(pg, pan, [0.4, 0.3, 0.98, 0.8], { pal: 'base', tone: 'lo', name: "部屋の向こうに見える風景", lift: 0.03, d: 0.01 });
    sil(pg, pan, [[0.4, 0.3], [0.55, 0.42], [0.7, 0.38], [0.85, 0.48], [0.98, 0.42], [0.98, 0.3]], { pal: 'paper', tone: 'mid', name: "丘", lift: 0.05, d: 0.01 });
    fig(pg, pan, [0.22, 0.03], 0.75, { w: 1.15, pal: 'ink', name: "スペイン人の父、ヨーロッパ風の上着、クラヴァット、かつら", lift: 0.07, extra: [[[0.08, 0.6], [0.35, 0.5], [0.35, 0.46], [0.08, 0.54]]] });
    fig(pg, pan, [0.76, 0.03], 0.7, { w: 1.4, pal: 'dark', name: "先住民の母、刺繡のあるウイピル", lift: 0.07 });
    cell(pg, pan, [0.67, 0.28, 0.85, 0.48], { pal: 'paper', name: "ウイピルの刺繡のパネル", lift: 0.12 });
    fig(pg, pan, [0.49, 0.03], 0.4, { pal: 'base', name: "二人の子：メスティーソ", lift: 0.09 });
    const lg = A('label', "ラベル", "両親と子の区分を記した銘文");
    cell(lg, pan, [0.1, 0.85, 0.9, 0.95], { pal: 'blue', name: "銘文：「De Español y de India, produce Mestizo」", lift: 0.05 });
    const fg = A('family', "家族の三角形", "父、母、子：理想化された、秩序ある家族");
    const tri = outline(fg, pan, [[0.22, 0.7], [0.76, 0.65], [0.49, 0.38]], { pal: 'red', name: "家族の三角形", r: 0.025, lift: 0.16 });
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
    const sg = A('series', `${n}点の連作`, `六点の絵画、${M.HOGARTH.prints}から版画にして販売`);
    const small = Array.from({ length: n }, (_, i) => { const p = panel(sg, { at: [X - 3.75 + i * 1.5, 3.2, -1.6], w: 1.3, h: 1, name: `場面${i + 1}` }); p.group.updateMatrixWorld(true); [0.25, 0.5, 0.75].forEach(u => fig(sg, p, [u + 0.05 * Math.sin(i + u * 9), 0.08], 0.5 + 0.1 * ((i + u * 4) % 2), { w: 1.2, pal: 'dark', name: `場面${i + 1}：${["結婚の契約", "当世風結婚：差し向かい", "診察", "身支度", "浴場", "伯爵夫人の死"][i]}`, lift: 0.04, d: 0.02 })); return p; });
    const hl = Array.from({ length: 4 }, () => rod(sg, { r: 0.04, pal: 'red', name: "場面ごとの物語" }));
    const pan = easel(root, X, { w: 3.6, h: 2.8, z: 0.6, name: "当世風結婚：差し向かい（カンヴァスに油彩）" });
    const tg = A('tete', "当世風結婚：差し向かい", "翌朝：夫と妻、それぞれ別の方を見ている");
    sil(tg, pan, [[0.62, 0.3], [0.98, 0.3], [0.98, 0.95], [0.62, 0.95], [0.62, 0.85], [0.8, 0.85], [0.8, 0.85]], { pal: 'base', tone: 'lo', name: "アーチ越しに見える奥の部屋", lift: 0.02, d: 0.01 });
    for (const u of [0.68, 0.76, 0.84, 0.92]) cell(tg, pan, [u - 0.012, 0.32, u + 0.012, 0.85], { pal: 'paper', name: "奥の部屋の柱", lift: 0.04 });
    fig(tg, pan, [0.87, 0.32], 0.26, { pal: 'dark', name: "倒れた椅子のあいだであくびをする召使い", lift: 0.06 });
    cell(tg, pan, [0.22, 0.5, 0.56, 0.58], { pal: 'dark', name: "飾り物と時計でいっぱいの暖炉の棚", lift: 0.04 });
    cell(tg, pan, [0.3, 0.62, 0.48, 0.9], { pal: 'base', name: "暖炉の上の、廃墟のなかのキューピッドの絵", lift: 0.04 });
    fig(tg, pan, [0.46, 0.05], 0.42, { pose: 'sit', rot: -0.25, w: 1.2, pal: 'ink', name: "うなだれた若い子爵、ポケットに女性の帽子", lift: 0.08 });
    fig(tg, pan, [0.68, 0.05], 0.44, { pose: 'sit', flip: true, w: 1.3, pal: 'dark', name: "カード遊びの一夜のあとで伸びをする妻", lift: 0.08, extra: [[[0.08, 0.6], [0.3, 0.85], [0.26, 0.88], [0.04, 0.66]]] });
    sil(tg, pan, circ([0.4, 0.06], 0.035, 0.025, 10), { pal: 'dark', name: "帽子の匂いを嗅ぐ犬", lift: 0.1 });
    sil(tg, pan, [[0.28, 0.04], [0.36, 0.08], [0.355, 0.09], [0.275, 0.05]], { pal: 'ink', name: "床に落ちた折れた剣", lift: 0.08 });
    const gz = [[[0.47, 0.4], [0.38, 0.6]], [[0.69, 0.43], [0.85, 0.62]]].map(([a, b]) => guide(tg, pan, a, b, { pal: 'red', name: "相手から背けられた視線", r: 0.02, lift: 0.16 }));
    const stg = A('steward', "執事", "未払いの請求書の束を持って去り、絶望して片手を上げる");
    fig(stg, pan, [0.12, 0.05], 0.6, { lean: -0.15, pal: 'blue', name: "未払いの請求書を持つ執事", lift: 0.07, extra: [[[0.06, 0.75], [0.25, 0.95], [0.21, 0.98], [0.02, 0.8]]] });
    labels.push(mark("夫 · 妻", () => pan.P(0.58, 0.97, 0.3)), mark('steward', () => pan.P(0.14, 0.72, 0.3), 'axis'), mark("連作", () => V(X, 4.5, -1.6), 'axis'));
    ups.push(s => { const f = Math.min(n - 1, Math.floor(n * smooth(0.02, 0.8, M.U(s, 'hogarth')))), p = small[f], c = [[0, 0], [1, 0], [1, 1], [0, 1]]; hl.forEach((r, k) => setRod(r, p.P(...c[k], 0.1), p.P(...c[(k + 1) % 4], 0.1))); });
  }

  // ---------- 3.5 the Arnolfini Portrait: several vanishing points, a mirror that shows two more people ----------
  {
    SC = 'arnolfini';
    // National Gallery, London, about 82 × 60 cm: Giovanni Arnolfini at the left in a huge black hat and fur-trimmed cloak,
    // his right hand raised; his wife at the right in a green dress gathered up before her, a white headdress; the window
    // at the left with oranges on the sill and chest; the bed with red hangings at the right; a brass chandelier with one
    // candle lit; the convex mirror on the back wall, the signature above it; a little dog, and pattens on the floor
    const X = ST.arnolfini, pan = easel(root, X, { w: 2.6, h: 3.6, z: -1.2, name: "パネル（板に油彩）" });
    const pg = A('arnolfini', W(68).title, `${W(68).artist} · ${W(68).date}`);
    sil(pg, pan, [[0, 0], [1, 0], [0.82, 0.35], [0.12, 0.38]], { pal: 'base', tone: 'mid', name: "後退していく床板", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.0, 0.5, 0.12, 0.95], { pal: 'paper', name: "窓、よろい戸が開いている", lift: 0.04 });
    cell(pg, pan, [0.02, 0.38, 0.14, 0.46], { pal: 'dark', name: "窓の下の長持、その上と窓台にオレンジ（贅沢）", lift: 0.05 });
    sil(pg, pan, [[0.7, 0.08], [1, 0.05], [1, 0.95], [0.78, 0.92], [0.74, 0.6]], { pal: 'dark', tone: 'mid', name: "赤い垂れ布のあるベッド", lift: 0.04 });
    fig(pg, pan, [0.3, 0.06], 0.74, { w: 1.2, pal: 'ink', name: "手を上げるジョヴァンニ・アルノルフィーニ", lift: 0.08, extra: [[[0.1, 0.7], [0.22, 0.78], [0.2, 0.8], [0.08, 0.74]]] });
    sil(pg, pan, [[0.2, 0.76], [0.4, 0.76], [0.37, 0.86], [0.23, 0.86]], { pal: 'ink', name: "巨大な黒い麦わら帽子", lift: 0.12 });
    fig(pg, pan, [0.63, 0.05], 0.68, { w: 1.7, lean: -0.05, pal: 'dark', name: "彼の妻、緑のドレスを前でたくし上げている", lift: 0.08 });
    sil(pg, pan, circ([0.6, 0.68], 0.06, 0.035, 12), { pal: 'paper', name: "白い頭飾り", lift: 0.12 });
    cell(pg, pan, [0.44, 0.03, 0.54, 0.1], { pal: 'dark', name: "小さな犬（貞節、あるいは単なるペット）", lift: 0.1 });
    cell(pg, pan, [0.06, 0.03, 0.14, 0.06], { pal: 'ink', name: "パテン（木製の上履き）、脱いである", lift: 0.1 });
    sil(pg, pan, [[0.44, 0.88], [0.56, 0.88], [0.6, 0.96], [0.5, 0.92], [0.4, 0.96]], { pal: 'dark', name: "真鍮のシャンデリア、蠟燭は一本だけ灯っている", lift: 0.06 });
    const vg = A('perspective', "目で測った遠近法", "線は一点ではなく複数の点で交わる");
    const vps = [[0.5, 0.42], [0.47, 0.5], [0.54, 0.47]];
    [[[0, 0.02], 0], [[0.3, 0], 0], [[1, 0.05], 0], [[0, 0.95], 1], [[0.1, 0.62], 1], [[1, 0.98], 2], [[1, 0.8], 2]].forEach(([a, k]) => guide(vg, pan, a, vps[k], { pal: 'red', name: "直交線", r: 0.014, lift: 0.16 }));
    vps.forEach(p => pt(vg, pan, p, { name: "消失点", r: 0.04 }));
    const mg = A('mirror', "凸面鏡", "鑑賞者の立つ場所にあたる戸口の二人の人物");
    part(mg, cyl(0.2, 0.05, 24).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "キリストの受難の十の場面で縁取られた凸面鏡", pos: pan.P(0.5, 0.58, 0.12).toArray() });
    const wit = [-0.3, 0.3].map(dx => { const m = part(mg, cyl(0.2, 1.4, 16, 0.14), { pal: 'blue', name: "戸口の目撃者（鏡の中にだけ見える）", pos: [X + dx, 1, 3] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.018, pal: 'blue', name: "反射" }));
    labels.push(mark('mirror', () => pan.P(0.5, 0.7, 0.3)), mark('witnesses?', () => V(X, 2.1, 3), 'axis'), mark("「Johannes de eyck fuit hic 1434」", () => pan.P(0.5, 0.67, 0.2).add(V(0, 0.25, 0)), 'tick'));
    ups.push(s => { const k = bump(0.15, 0.9, M.U(s, 'arnolfini'), 0.2); wit.forEach((m, i) => { grow(m, k); setRod(rays[i], pan.P(0.5, 0.58, 0.14), m.position.clone().add(V(0, 0.6, 0))); rays[i].visible = k > 0.05; }); });
  }

  // ---------- 3.5 the Codex Mendoza frontispiece: the eagle on the cactus, the canals, the border of years ----------
  {
    SC = 'mendoza';
    // Bodleian MS Arch. Selden. A. 1, folio 2r (about 32 × 22 cm): a border of 51 blue year signs; inside, the island city
    // quartered by waterways in a blue X; at the centre the eagle on a nopal growing from a rock, a shield and arrows below
    // it; the ten founders seated on reed mats in the quarters, Tenoch (left of centre) among them; a skull rack at the
    // right; below, the first conquests: two warriors subduing Colhuacan and Tenayuca, their temples toppling
    const X = ST.mendoza, pan = easel(root, X, { w: 3, h: 4.2, name: "紙のページ（インクと彩色）" });
    const pg = A('page', "テノチティトランの建設", `${M.MENDOZA.founded}：湖の岩の上のサボテンにとまる鷲`);
    outline(pg, pan, [[0.1, 0.3], [0.9, 0.3], [0.9, 0.9], [0.1, 0.9]], { pal: 'blue', name: "島の都市を囲む湖", r: 0.02, lift: 0.06 });
    sil(pg, pan, [[0.45, 0.47], [0.55, 0.47], [0.53, 0.52], [0.47, 0.52]], { pal: 'dark', name: "岩（文字記号 tetl）", lift: 0.06 });
    for (const [u, v, r] of [[0.5, 0.56, 0.035], [0.46, 0.6, 0.03], [0.54, 0.6, 0.03]]) disc(pg, pan, [u, v], r * 0.6, { pal: 'base', name: "ノパル・サボテンの葉（テノチトリ）", lift: 0.08 });
    sil(pg, pan, [[0.45, 0.63], [0.5, 0.62], [0.56, 0.66], [0.6, 0.72], [0.53, 0.69], [0.52, 0.73], [0.48, 0.7], [0.4, 0.72], [0.44, 0.66]], { pal: 'ink', name: "サボテンの上の、翼を広げた鷲", lift: 0.1 });
    disc(pg, pan, [0.5, 0.41], 0.04, { pal: 'paper', name: "盾と矢（戦、征服）", lift: 0.07 });
    const fd = [[0.25, 0.4], [0.2, 0.52], [0.25, 0.64], [0.35, 0.74], [0.65, 0.74], [0.75, 0.64], [0.8, 0.52], [0.75, 0.4], [0.35, 0.33], [0.65, 0.33]];
    fd.slice(0, M.MENDOZA.founders).forEach(([u, v], i) => { cell(pg, pan, [u - 0.035, v - 0.035, u + 0.035, v - 0.025], { pal: 'base', name: "葦のむしろ（権威の座）", lift: 0.05 }); fig(pg, pan, [u, v - 0.025], 0.07, { pose: 'sit', flip: u > 0.5, w: 1.2, pal: i === 1 ? 'ink' : 'dark', name: i === 1 ? "建設者たちの指導者テノチ" : "建設者の一人", lift: 0.06 }); });
    sil(pg, pan, [[0.6, 0.45], [0.68, 0.45], [0.68, 0.55], [0.6, 0.55]], { pal: 'base', name: "頭蓋骨の棚（ツォンパントリ）", lift: 0.05 });
    for (let k = 0; k < 3; k++) guide(pg, pan, [0.6, 0.47 + 0.035 * k], [0.68, 0.47 + 0.035 * k], { pal: 'ink', name: "頭蓋骨の棚（ツォンパントリ）", r: 0.008, lift: 0.1 });
    cell(pg, pan, [0.1, 0.12, 0.9, 0.27], { pal: 'base', tone: 'lo', name: "下：最初の征服", lift: 0.04, d: 0.01 });
    for (const [u, fl] of [[0.3, false], [0.7, true]]) { fig(pg, pan, [u - 0.06, 0.13], 0.12, { flip: fl, lean: 0.2, pal: 'dark', name: "盾と棍棒を持つメシーカの戦士", lift: 0.07 }); fig(pg, pan, [u + 0.02, 0.13], 0.07, { pose: 'kneel', pal: 'base', name: "打ち負かされた敵", lift: 0.07 }); sil(pg, pan, [[u + 0.06, 0.14], [u + 0.13, 0.15], [u + 0.12, 0.2], [u + 0.08, 0.21]], { pal: 'ink', name: u < 0.5 ? "コルワカン：神殿が倒れ、燃えている" : "テナユカ：神殿が倒れ、燃えている", lift: 0.07 }); }
    const cg = A('canals', "運河", "都市を横切って四つの地区に分ける水");
    guide(cg, pan, [0.12, 0.31], [0.88, 0.88], { pal: 'blue', name: "運河", r: 0.02, lift: 0.08 }); guide(cg, pan, [0.12, 0.88], [0.88, 0.31], { pal: 'blue', name: "運河", r: 0.02, lift: 0.08 });
    const yg = A('years', `年の記号${M.MENDOZA.years}個`, "縁取りは建設者の統治の年数を数えている");
    const N = M.MENDOZA.years, side = [17, 9, 17, 8], pos = [];
    for (let i = 0; i < side[0]; i++) pos.push([0.05, 0.95 - 0.9 * i / (side[0] - 1)]);
    for (let i = 1; i <= side[1]; i++) pos.push([0.05 + 0.9 * i / (side[1] + 1), 0.05]);
    for (let i = 0; i < side[2]; i++) pos.push([0.95, 0.05 + 0.9 * i / (side[2] - 1)]);
    for (let i = 1; i <= side[3]; i++) pos.push([0.95 - 0.9 * i / (side[3] + 1), 0.95]);
    pos.forEach(([u, v]) => cell(pg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'base', name: "年の記号" }));
    const ys = pos.map(([u, v]) => { const m = cell(yg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'red', name: "年の記号（数えられたもの）", lift: 0.06 }); m.userData.home = null; return m; });
    let y = 0;
    labels.push(mark("サボテンにとまる鷲", () => pan.P(0.5, 0.78, 0.3)), { ...mark('', () => pan.P(0.5, -0.06, 0.2), 'board'), text: () => `${N}年中${y}年` });
    ups.push(s => { const u = M.U(s, 'mendoza'); y = M.mendozaYears(u); const o = 1 - smooth(0.93, 0.99, u); ys.forEach((m, i) => grow(m, i < y ? o : 0)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
