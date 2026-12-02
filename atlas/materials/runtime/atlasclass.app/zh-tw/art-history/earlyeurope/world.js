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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "陸地" }); };

// ---------- local shapes ----------
// a board standing on the ground at x (a painting, a page, a print); matrices updated so guides can be placed at once
function easel(root, X, { w = 4, h = 3, z = 0, y = 0.3, name = "畫作", pal = 'board', frame = 0.08, flat = false, parent = root } = {}) {
  if (!flat) part(root, box(w + 1.2, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "支架", pos: [X, 0.25, z] });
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
function beam(parent, [x0, y0], [x1, y1], { z = 0, w = 0.3, h = 0.25, pal = 'paper', tone = 'mid', name = "橫樑" } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  return part(parent, box(len, h, w, 0.02), { pal, tone, name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, z], rot: [0, 0, Math.atan2(y1 - y0, x1 - x0)] });
}
// an equilateral pointed vault (span w, shell t) extruded len along z: the Gothic nave's
function pointedVault(parent, { at = [0, 0, 0], w = 4, t = 0.15, len = 8, pal = 'paper', tone = 'mid', name = "肋拱頂", opacity } = {}) {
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
function pendentives(parent, { at = [0, 0, 0], s = 2, pal = 'red', tone = 'mid', name = "帆拱", n = 14 } = {}) {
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
function turntable(root, X, { r = 1.6, name = "底座" } = {}) {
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
function pierced(parent, { at = [0, 0, 0], len = 2, h = 2, t = 0.3, holes = [], along = 'z', pal = 'paper', tone = 'mid', name = "牆", ex = [0, 0, 0], mat } = {}) {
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
function flyer(parent, [x0, y0], [x1, y1], { z = 0, w = 0.28, t = 0.22, pal = 'red', tone = 'mid', name = "飛扶壁" } = {}) {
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
      mark("美洲", () => maps.am.P(-100, -22, 0.2), 'axis'), mark("歐洲", () => maps.eu.P(-10, 58, 0.2), 'axis'));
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
    ground(root, { at: [X, 0, -0.5], w: 12, d: 9, name: "凝灰岩(柔軟的火山岩)" });
    const gg = A('galleries', "長廊與墓龕", "在凝灰岩中挖出的走廊,死者葬在層架般的壁龕裡");
    const segs = [[[-5, -0.6], [-2.5, -0.6]], [[-1.5, -0.6], [1.5, -0.6]], [[2.5, -0.6], [5, -0.6]], [[-5, 0.6], [-2.5, 0.6]], [[-1.5, 0.6], [5, 0.6]],
      [[-2.5, 0.6], [-2.5, 3.2]], [[-1.5, 0.6], [-1.5, 3.2]], [[-2.5, -0.6], [-2.5, -3.2]], [[-1.5, -0.6], [-1.5, -3.2]], [[1.5, -0.6], [1.5, -2.2]], [[2.5, -0.6], [2.5, -2.2]]];
    // loculi: stacked shelf graves, four rows, in every gallery wall (one merged mesh)
    const loc = [];
    for (const sg of segs) {
      walls(gg, sg, { at: [X, 0, 0], h, t: 0.3, pal: 'paper', tone: 'mid', name: "長廊牆壁(凝灰岩)" });
      const [[x0, z0], [x1, z1]] = sg, len = Math.hypot(x1 - x0, z1 - z0), nx = Math.floor(len / 0.62), along = x0 === x1 ? 'z' : 'x';
      for (let i = 0; i < nx; i++) for (let r = 0; r < 4; r++) {
        const t = (i + 0.5) / nx, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, lw = 0.42 + 0.08 * ((i + r) % 2);
        for (const sd of [-1, 1]) loc.push(box(along === 'x' ? lw : 0.04, 0.18, along === 'x' ? 0.04 : lw, 0.01).translate(X + x + (along === 'z' ? sd * 0.16 : 0), 0.22 + r * 0.33, z + (along === 'x' ? sd * 0.16 : 0)));
      }
    }
    part(gg, merge(loc), { pal: 'dark', tone: 'lo', name: "墓龕(層架式墓穴,以瓦片或大理石封起)" });
    // the stair down from the Via Salaria at the gallery's west end
    for (let i = 0; i < 6; i++) part(gg, box(0.32, h - i * 0.25, 1.1, 0.01), { pal: 'paper', tone: 'lo', name: "從地面通往下方的階梯", pos: [X - 6.55 + i * 0.32, (h - i * 0.25) / 2, 0] });
    // the cubiculum: a small vaulted room, an orant on its back wall, the Good Shepherd on its side wall
    const cg = A('cubiculum', "一間墓室", "一間小型的家族墓室,以壁畫裝飾");
    walls(cg, [[0.6, -2.2], [0.6, -4.6], [3.4, -4.6], [3.4, -2.2], [2.5, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "墓室的壁畫牆面" });
    walls(cg, [[1.5, -2.2], [0.6, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "墓室的壁畫牆面" });
    vault(cg, { at: [X + 2, h, -3.4], w: 2.8, len: 2.4, t: 0.08, pal: 'red', name: "拱頂天花板,有彩繪", opacity: 0.15 });
    for (const sx of [-1, 1]) part(cg, box(0.3, 0.45, 2.1, 0.02), { pal: 'paper', name: "長凳(供喪葬餐宴使用)", pos: [X + 2 + sx * 1.1, 0.22, -3.4] });
    const back = panel(cg, { at: [X + 2, 0.5, -4.44], w: 2.2, h: 0.95, frame: 0, pal: 'paper', name: "後牆上的半圓壁", ex: [0, 0, 0] }); back.group.updateMatrixWorld(true);
    fig(cg, back, [0.5, 0.05], 0.85, { pal: 'ink', name: "祈禱者(orant):一名女子在祈禱,雙臂高舉", extra: [[[-0.08, 0.78], [-0.3, 0.98], [-0.36, 0.93], [-0.12, 0.7]], [[0.08, 0.78], [0.3, 0.98], [0.36, 0.93], [0.12, 0.7]]] });
    const side = panel(cg, { at: [X + 3.25, 0.4, -3.4], w: 1.4, h: 1, frame: 0, pal: 'paper', name: "側牆壁畫", ex: [0, 0, 0] }); side.group.rotation.y = -Math.PI / 2; side.group.updateMatrixWorld(true);
    ring(cg, side, [0.5, 0.52], 0.33, 0.46, { pal: 'ink', name: "圓形框", r: 0.018 }, 18);
    fig(cg, side, [0.5, 0.12], 0.72, { pal: 'ink', name: "善牧人,肩上扛著一隻羊", extra: [[[-0.24, 0.8], [0.24, 0.8], [0.22, 0.9], [-0.22, 0.9]]] });
    const lamp = part(root, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'lit', name: "一盞油燈" }); lamp.userData.home = null;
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
    const ng = A('nave', "中殿:拱廊、三拱廊、高側窗", `肋拱頂高約 ${M.CHARTRES.vault} m`);
    pointedVault(ng, { at: [X, H, 0], w: 4, len: L, name: "尖形肋拱頂", opacity: 0.85 });
    const roof = gable(ng, { at: [X, H + 0.3, 0], w: 4.9, d: L, h: 4.6, name: "拱頂上的木屋頂", ex: [0, 0.6, 0] }); roof.material = shadeMat('paper', { opacity: 0.1 });
    const ag = A('aisles', "側廊", "較矮、有拱頂,牆面開著彩繪玻璃");
    const bg = A('buttress', "飛扶壁", "半拱把拱頂向外的側推力傳到外側的支墩上");
    // each bay of the nave wall: a pointed arcade arch, four triforium openings, two lancets under a small rose
    const bayHoles = [lancet(0, 0, bay - 0.5, aH), ...[-0.45, -0.15, 0.15, 0.45].map(c => [[c - 0.09, 3.2], [c + 0.09, 3.2], [c + 0.09, 3.65], [c - 0.09, 3.65]]),
      lancet(-0.29, 3.95, 0.4, 5.45), lancet(0.29, 3.95, 0.4, 5.45), circ([0, 5.72], 0.2, 0.2, 14)];
    for (let i = 0; i < nb; i++) {
      const z = -L / 2 + bay / 2 + i * bay;
      for (const sx of [-1, 1]) {
        pierced(ng, { at: [X + sx * 2.15, 0, z], len: bay, h: H, t: 0.3, holes: bayHoles, name: "中殿牆面:拱廊、三拱廊、高側窗(彩繪玻璃)", ex: [sx * 0.4, 0, 0] });
        pierced(ag, { at: [X + sx * 4, 0, z], len: bay, h: aH + 0.2, t: 0.25, holes: [lancet(0, 0.8, 0.55, 2.6)], name: "側廊牆面,開有彩繪玻璃窗", ex: [sx * 0.4, 0, 0] });
        pointedVault(ag, { at: [X + sx * 3.07, 1.35, z], w: 1.62, t: 0.08, len: bay, name: "側廊拱頂", opacity: 0.85 });
      }
    }
    for (const sx of [-1, 1]) {
      beam(ag, [X + sx * 4.15, 3.25], [X + sx * 2.3, 3.85], { w: L, h: 0.08, pal: 'base', name: "側廊屋頂" });
      for (let i = 0; i <= nb; i++) part(ng, cyl(0.07, H, 10), { pal: 'paper', name: "從墩柱升向拱頂肋的柱束", pos: [X + sx * 1.95, H / 2, -L / 2 + i * bay] });
    }
    // buttress piers at every bay division, two flyers each, a pinnacle on top
    for (let i = 0; i <= nb; i++) {
      const z = -L / 2 + i * bay;
      for (const sx of [-1, 1]) {
        part(bg, box(1.4, 3.3, 0.5, 0.03), { pal: 'red', name: "扶壁墩(下部)", pos: [X + sx * 4.7, 1.65, z] });
        part(bg, box(0.7, 3.2, 0.5, 0.03), { pal: 'red', name: "扶壁支墩", pos: [X + sx * 5.05, 4.9, z] });
        part(bg, new THREE.ConeGeometry(0.3, 1.2, 4).rotateY(Math.PI / 4), { pal: 'red', name: "小尖塔(其重量使墩柱穩固)", pos: [X + sx * 5.05, 7.1, z] });
        flyer(bg, [X + sx * 4.72, 5.7], [X + sx * 2.32, 6.6], { z, name: "飛扶壁(上方的飛券)" });
        flyer(bg, [X + sx * 4.72, 4.5], [X + sx * 2.32, 5.25], { z, w: 0.24, t: 0.2, name: "飛扶壁(下層拱)" });
      }
    }
    // the west wall seen from inside: the rose window over three lancets, the Royal Portal's three doors below
    pierced(ng, { at: [X, 0, -L / 2 - 0.15], len: 4.6, h: H + 3.4, t: 0.3, along: 'x', name: "西牆:玫瑰窗、尖拱窗、王者門廊",
      holes: [circ([0, 7.3], 1.25, 1.25, 28), lancet(-0.95, 3.6, 0.6, 5.6), lancet(0, 3.6, 0.6, 5.6), lancet(0.95, 3.6, 0.6, 5.6), roundHead(-1.4, 0, 0.6, 1.7), roundHead(0, 0, 0.75, 2), roundHead(1.4, 0, 0.6, 1.7)] });
    part(ng, new THREE.TorusGeometry(0.5, 0.05, 6, 24), { pal: 'paper', name: "玫瑰窗:窗花格", pos: [X, 7.3, -L / 2 - 0.15] });
    for (let k = 0; k < 12; k++) beam(ng, [X + 0.5 * Math.cos(TAU * k / 12), 7.3 + 0.5 * Math.sin(TAU * k / 12)], [X + 1.25 * Math.cos(TAU * k / 12), 7.3 + 1.25 * Math.sin(TAU * k / 12)], { z: -L / 2 - 0.15, w: 0.1, h: 0.06, name: "玫瑰窗:窗花格" });
    const th = [-1, 1].map(() => arrow(root, 'blue', { name: "拱頂的側推力" })), back = [-1, 1].map(() => arrow(root, 'red', { name: "頂回去的扶壁" }));
    labels.push(mark("飛扶壁", () => V(X + 4.4, 7.9, L / 2)), mark('clerestory', () => V(X - 2.3, 5, L / 2 + 0.2), 'axis'), mark('triforium', () => V(X - 2.3, 3.45, L / 2 + 0.2), 'axis'), mark('arcade', () => V(X - 2.3, 1.6, L / 2 + 0.2), 'axis'), mark("玫瑰窗", () => V(X, H + 4.2, -L / 2), 'axis'));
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
    const cg = A('chapel', "禮拜堂", `帕多瓦,${M.ARENA.consecrated} 年奉獻:一個樸素的磚造長方體`);
    part(cg, box(L, Hh, 0.15, 0.01), { pal: 'paper', tone: 'mid', name: "北牆(沒有窗戶:全是壁畫)", pos: [X, Hh / 2, -Wd / 2] });
    // the entrance (west) wall with the Last Judgment over a triple window; the chancel arch at the altar end
    pierced(cg, { at: [X - L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 0.5, 1.1), lancet(-0.25, 2.2, 0.16, 2.6), lancet(0, 2.2, 0.16, 2.7), lancet(0.25, 2.2, 0.16, 2.6)], name: "入口牆:最後的審判" });
    pierced(cg, { at: [X + L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 1.3, 2.3)], name: "聖壇拱:天使報喜,上方是端坐寶座的上帝" });
    part(cg, box(L, 0.6, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "南牆(剖開;六扇高窗)", pos: [X, 0.3, Wd / 2] });
    const vg = A('vault', "筒形拱頂", "漆成藍色,綴著金星");
    vault(vg, { at: [X, Hh, 0], w: Wd, len: L, pal: 'blue', name: "筒形拱頂,藍底綴星", opacity: 0.45 }).rotation.y = Math.PI / 2;
    const pan = easel(root, X, { w: L - 0.4, h: Hh - 0.2, z: -Wd / 2 + 0.1, y: 0.1, frame: 0, pal: 'paper', name: "北牆" });
    const tg = A('tiers', "三層敘事", "約阿希姆與安娜、聖母,然後是基督的生平與受難");
    const cells = [];
    for (let t = 0; t < tiers; t++) for (let i = 0; i < per; i++) {
      const v0 = 0.72 - t * 0.25, u0 = 0.03 + i * 0.16, lam = t === tiers - 1 && i === per - 2;
      cells.push({ m: lam ? null : cell(tg, pan, [u0, v0, u0 + 0.14, v0 + 0.21], { pal: 'base', name: "一幅壁畫場景" }), lam, u0, v0 });
      // in every scene, a few figures on a ground line: Giotto's solid, weighty people
      if (!lam) for (let f = 0; f < 3; f++) fig(tg, pan, [u0 + 0.03 + f * 0.04 + (i % 2) * 0.01, v0 + 0.02], 0.12, { pal: 'dark', tone: 'lo', name: "壁畫場景中的人物", lift: 0.08, d: 0.01 });
    }
    for (let i = 0; i < per; i++) cell(tg, pan, [0.03 + i * 0.16, 0.03, 0.17 + i * 0.16, 0.18], { pal: 'dark', tone: 'lo', name: "美德與惡行(灰色單色畫,位於牆裙)" });
    const lg = A('lamentation', "〈哀悼基督〉", "喬托,壁畫,約 1305");
    const lc = cells.find(c => c.lam);
    cell(lg, pan, [lc.u0, lc.v0, lc.u0 + 0.14, lc.v0 + 0.21], { pal: 'red', name: "〈哀悼基督〉(壁畫)" });
    // the Lamentation large: the ridge falling right to left to Christ's head, mourners round him, two seen from
    // behind, John flinging his arms back, ten angels wailing in the sky
    const lp = easel(root, X + L / 2 + 2.3, { w: 2.8, h: 2.6, z: 0.4, name: "哀悼基督(The Lamentation),放大", parent: lg });
    sil(lg, lp, [[0.18, 0.3], [0.95, 0.72], [1, 0.72], [1, 0.02], [0.18, 0.02]], { pal: 'paper', tone: 'lo', name: "岩石山坡", lift: 0.01, d: 0.01 });
    sil(lg, lp, [[0.78, 0.63], [0.8, 0.63], [0.81, 0.9], [0.86, 0.95], [0.85, 0.96], [0.8, 0.92], [0.79, 0.96], [0.78, 0.96]], { pal: 'dark', name: "無葉的樹(知識樹,已枯死)", lift: 0.02 });
    guide(lg, lp, [0.95, 0.72], [0.18, 0.3], { pal: 'red', name: "岩石山脊,向下斜到基督的頭部", lift: 0.14, r: 0.025 });
    fig(lg, lp, [0.36, 0.1], 0.3, { pose: 'nude', rot: Math.PI / 2, w: 0.9, pal: 'paper', name: "死去的基督,橫臥在哀悼者的膝上", lift: 0.06 });
    fig(lg, lp, [0.13, 0.04], 0.26, { pose: 'sit', flip: true, lean: 0.1, pal: 'red', name: "聖母瑪利亞,抱著兒子的頭", lift: 0.05 });
    fig(lg, lp, [0.08, 0.0], 0.24, { pose: 'back', pal: 'ink', name: "一位背對我們的哀悼者", lift: 0.12 });
    fig(lg, lp, [0.32, 0.0], 0.22, { pose: 'back', pal: 'ink', name: "一位背對我們的哀悼者", lift: 0.12 });
    fig(lg, lp, [0.44, 0.06], 0.18, { pose: 'kneel', pal: 'dark', name: "抹大拉的馬利亞,在基督腳邊", lift: 0.05 });
    fig(lg, lp, [0.55, 0.06], 0.32, { lean: -0.25, pal: 'dark', name: "聖約翰,雙臂向後甩開", lift: 0.05, extra: [[[-0.08, 0.75], [-0.42, 0.88], [-0.44, 0.83], [-0.1, 0.68]], [[0.08, 0.75], [0.36, 0.95], [0.4, 0.9], [0.1, 0.68]]] });
    for (const [u, hh] of [[0.68, 0.36], [0.8, 0.37], [0.9, 0.34], [0.05, 0.36], [0.2, 0.33]]) fig(lg, lp, [u, 0.06], hh, { pal: 'dark', name: "一位站立的哀悼者", lift: 0.03 });
    for (let i = 0; i < 10; i++) { const u = 0.08 + 0.065 * i + 0.02 * Math.sin(i * 2.3), v = 0.72 + 0.17 * ((i * 7) % 5) / 4; sil(lg, lp, circ([u, v], 0.035, 0.03, 10).concat([[u + 0.03, v - 0.02], [u + 0.08, v - 0.05], [u + 0.04, v - 0.03]]), { pal: 'dark', tone: 'mid', name: "一位哀號的天使", lift: 0.03 }); }
    const cur = dot(root, { r: 0.12, pal: 'red', name: "閱讀順序" }); cur.userData.home = null;
    labels.push(mark("〈哀悼基督〉", () => pan.P(lc.u0 + 0.07, lc.v0 - 0.02, 0.3)), mark('vault', () => V(X, Hh + 1.5, 0), 'axis'), mark('dado', () => pan.P(-0.02, 0.1, 0.2), 'axis'), mark('ridge', () => lp.P(0.8, 0.82, 0.3)), mark("聖壇拱", () => V(X + L / 2, Hh + 0.3, 0.6), 'axis'));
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
    const X = ST.haggadah, pan = easel(root, X, { w: 3.4, h: 4.2, name: "滿頁的細密畫(金箔底)" });
    const hg = A('haggadah', "一頁四個場景", `${M.HAGGADAH.pages} 幅滿頁細密畫,每幅分成 ${M.HAGGADAH.cells} 格`);
    const R = [[0.52, 0.52, 0.95, 0.95], [0.05, 0.52, 0.48, 0.95], [0.52, 0.05, 0.95, 0.48], [0.05, 0.05, 0.48, 0.48]];
    // the figures in each compartment: [u within, height, pose, lean], and what stands among them
    const CAST = [
      [[0.12, 0.62, 'stand', 0.1], [0.32, 0.6, 'stand', -0.1], [0.62, 0.66, 'sit', 0], [0.82, 0.6, 'stand', 0.15]],
      [[0.12, 0.64, 'sit', 0], [0.4, 0.6, 'stand', 0.12], [0.6, 0.58, 'stand', 0.12], [0.8, 0.6, 'stand', 0.12]],
      [[0.15, 0.6, 'stand', 0.2], [0.35, 0.6, 'stand', -0.2], [0.55, 0.6, 'stand', 0.2], [0.75, 0.6, 'stand', -0.2]],
      [[0.15, 0.6, 'stand', 0.05], [0.4, 0.4, 'kneel', 0], [0.65, 0.6, 'stand', -0.1], [0.85, 0.58, 'stand', 0]],
    ];
    R.forEach(([u0, v0, u1, v1], i) => {
      cell(hg, pan, [u0, v0, u1, v1], { pal: 'dark', tone: 'lo', name: `場景 ${i + 1}(金底,以菱格紋壓花)`, d: 0.02 });
      outline(hg, pan, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], { pal: 'dark', name: "彩繪畫框", r: 0.016, lift: 0.07 });
      cell(hg, pan, [u0, v0, u1, v0 + 0.06], { pal: 'base', tone: 'lo', name: "底部帶狀區", lift: 0.05, d: 0.02 });
      for (const [f, hh, pose, lean] of CAST[i]) fig(hg, pan, [u0 + (u1 - u0) * f, v0 + 0.05], (v1 - v0) * hh, { pose, lean, w: 0.8, pal: 'paper', lift: 0.1, name: ["摩西與亞倫在法老面前(一場災難)", "法老端坐寶座,以色列人離去", "米利暗與女子們持手鼓起舞", "一戶人家為逾越節打掃與烘焙"][i] });
    });
    // a throne and a house: the settings of two of the scenes
    sil(hg, pan, [[0.53, 0.58], [0.6, 0.58], [0.6, 0.8], [0.53, 0.86]], { pal: 'ink', name: "法老的寶座", lift: 0.06 });
    sil(hg, pan, [[0.38, 0.1], [0.47, 0.1], [0.47, 0.3], [0.425, 0.36], [0.38, 0.3]], { pal: 'base', name: "為逾越節打掃的房子", lift: 0.06 });
    const og = A('order', "由右到左", "場景的閱讀方式如同閱讀希伯來文");
    const fr = Array.from({ length: 4 }, () => guide(og, pan, [0, 0], [0, 0], { pal: 'red', name: "閱讀順序", lift: 0.16, r: 0.035 }));
    labels.push(...R.map((r, i) => mark(`${i + 1}`, () => pan.P((r[0] + r[2]) / 2, r[3] - 0.04, 0.3), 'tick')), mark("由右到左閱讀", () => pan.P(0.5, 1.06, 0.2)));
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
    slab(root, [[-cw / 2 - 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, cd / 2 + 0.8], [-cw / 2 - 0.8, cd / 2 + 0.8]], { at: [X, 0, 0], h: 0.1, pal: 'base', name: "庭院地面" });
    const cg = A('court', "獅子庭院", `${M.LIONS.columns} 根細長的大理石圓柱圍著一座花園庭院`);
    const per = 2 * (cw + cd), cols = [], side = { n: [], s: [], e: [], w: [] };
    for (let i = 0; i < M.LIONS.columns; i++) {
      let d = per * i / M.LIONS.columns, x, z, sd;
      if (d < cw) { x = -cw / 2 + d; z = -cd / 2; sd = 'n'; } else if ((d -= cw) < cd) { x = cw / 2; z = -cd / 2 + d; sd = 'e'; } else if ((d -= cd) < cw) { x = cw / 2 - d; z = cd / 2; sd = 's'; } else { d -= cw; x = -cw / 2; z = cd / 2 - d; sd = 'w'; }
      cols.push(cyl(0.04, ch, 8).translate(X + x, 0.1 + ch / 2, z), box(0.12, 0.08, 0.12, 0.01).translate(X + x, 0.1 + ch + 0.04, z)); side[sd].push(sd === 'n' || sd === 's' ? x : z);
    }
    part(cg, merge(cols), { pal: 'paper', tone: 'mid', name: "大理石柱(纖細,單柱與成對柱)" });
    // the arcade on each side: a band of stucco whose underside is a run of stilted arches, one between each pair of columns
    const band = (xs, len) => { const s = new THREE.Shape(); xs = [...xs].sort((a, b) => a - b); s.moveTo(-len / 2, top); s.lineTo(len / 2, top); s.lineTo(len / 2, ch + 0.15);
      for (let i = xs.length - 1; i > 0; i--) { const a = xs[i], b = xs[i - 1], r = (a - b) / 2; for (let k = 0; k <= 6; k++) s.lineTo(a - r + r * Math.cos(Math.PI * k / 6), ch + 0.18 + r * 0.6 + r * Math.sin(Math.PI * k / 6)); }
      s.lineTo(-len / 2, ch + 0.15); s.lineTo(-len / 2, top); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).translate(0, 0, -0.125); };
    for (const sz of [-1, 1]) part(cg, band(side[sz < 0 ? 'n' : 's'], cw + 0.2), { pal: 'paper', tone: 'mid', name: "拱廊:雕花灰泥的馬蹄形拱(鐘乳石飾與格子)", pos: [X, 0.1, sz * cd / 2], ex: [0, 0.6, 0] });
    for (const sx of [-1, 1]) part(cg, band(side[sx < 0 ? 'w' : 'e'].map(z => -z), cd + 0.2).rotateY(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "拱廊:雕花灰泥的馬蹄形拱(鐘乳石飾與格子)", pos: [X + sx * cw / 2, 0.1, 0], ex: [0, 0.6, 0] });
    // gallery roofs, the halls' walls behind, and the two pavilions jutting in at the short ends
    for (const sz of [-1]) { beam(cg, [X - cw / 2 - 0.6, top + 0.1], [X + cw / 2 + 0.6, top + 0.1], { z: sz * (cd / 2 + 0.45), w: 1.1, h: 0.12, pal: 'base', name: "有瓦的迴廊屋頂" }); part(cg, box(cw + 1.6, top + 0.4, 0.2, 0.01), { pal: 'base', tone: 'lo', name: sz < 0 ? "雙姊妹廳(北側)的牆面" : "阿本塞拉赫廳(南側)的牆面", pos: [X, (top + 0.4) / 2, sz * (cd / 2 + 1)], ...(sz > 0 ? { mat: shadeMat('base', { opacity: 0.2 }) } : {}) }); }
    for (const sx of [-1, 1]) {
      const px = X + sx * (cw / 2 - 0.55);
      for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) part(cg, cyl(0.045, ch, 8), { pal: 'paper', name: "亭子的柱", pos: [px + dx, 0.1 + ch / 2, dz] });
      part(cg, box(1.1, top - ch - 0.1, 1.1, 0.01), { pal: 'paper', name: "亭子(內有鐘乳石飾圓頂)", pos: [px, (top + ch) / 2 + 0.1, 0] });
      part(cg, new THREE.ConeGeometry(0.85, 0.7, 4).rotateY(Math.PI / 4), { pal: 'base', name: "亭子的金字塔形屋頂", pos: [px, top + 0.5, 0] });
    }
    const fg = A('fountain', "獅子噴泉", `立在 ${M.LIONS.lions} 隻大理石獅子上的水盆`);
    part(fg, cyl(0.55, 0.16, 12), { pal: 'red', tone: 'hi', name: "十二邊形水盆,盆緣刻有一首詩", pos: [X, 0.66, 0], ex: [0, 0.5, 0] });
    part(fg, cyl(0.12, 0.25, 12), { pal: 'red', name: "水盆的柱身", pos: [X, 0.45, 0] });
    for (let i = 0; i < M.LIONS.lions; i++) {
      const a = TAU * i / M.LIONS.lions, g = new THREE.Group(); g.position.set(X + 0.42 * Math.sin(a), 0.1, 0.42 * Math.cos(a)); g.rotation.y = a; fg.add(g);
      part(g, box(0.12, 0.2, 0.24, 0.03), { pal: 'red', name: "獅子(身體)", pos: [0, 0.12, -0.02] }); part(g, box(0.15, 0.17, 0.12, 0.03), { pal: 'red', name: "獅子(頭與鬃毛,朝外)", pos: [0, 0.27, 0.1] });
      for (const sx of [-1, 1]) part(g, box(0.035, 0.12, 0.035, 0.01), { pal: 'red', name: "獅子(腿)", pos: [sx * 0.04, 0.06, 0.12] });
    }
    const wg = A('channels', "四條水渠", "水流向四座廳堂:天堂的四條河流");
    const dirs = [[1, 0, cw / 2], [-1, 0, cw / 2], [0, 1, cd / 2], [0, -1, cd / 2]];
    for (const [dx, dz, l] of dirs) part(wg, box(dx ? l - 0.6 : 0.16, 0.05, dz ? l - 0.6 : 0.16, 0.01), { pal: 'blue', tone: 'mid', name: "水渠", pos: [X + dx * (l + 0.6) / 2, 0.13, dz * (l + 0.6) / 2] });
    const drops = dirs.flatMap(d => [0, 1, 2].map(k => { const m = part(wg, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "流水" }); m.userData.home = null; return { m, d, k }; }));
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
    part(root, box(cw + 2 * ww + 1.4, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "支架", pos: [X, 0.25, 0] });
    const ctr = A('center', "中間的畫板:天使報喜", "佛蘭德中產階級的房間");
    const pan = panel(ctr, { at: [X, y0, 0], w: cw, h: ch, name: "中間的畫板(木板油畫)" }); pan.group.updateMatrixWorld(true);
    sil(ctr, pan, [[0, 0], [1, 0], [0.86, 0.5], [0.1, 0.52]], { pal: 'base', tone: 'lo', name: "磁磚地面,向我們這邊傾斜", lift: 0.0, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.5], [0.56, 0.74]]) { cell(ctr, pan, [u0, 0.68, u1, 0.95], { pal: 'paper', name: "窗戶(格子百葉窗,可見天空)", lift: 0.04, d: 0.02 }); guide(ctr, pan, [(u0 + u1) / 2, 0.68], [(u0 + u1) / 2, 0.95], { pal: 'dark', name: "窗櫺", r: 0.012, lift: 0.05 }); }
    disc(ctr, pan, [0.13, 0.86], 0.06, { pal: 'paper', name: "小圓窗", lift: 0.03 });
    sil(ctr, pan, [[0.74, 0.12], [0.98, 0.18], [0.98, 0.42], [0.74, 0.36]], { pal: 'dark', tone: 'lo', name: "壁爐旁的長凳", lift: 0.02 });
    fig(ctr, pan, [0.22, 0.1], 0.5, { pose: 'kneel', flip: true, pal: 'dark', name: "加百列,跪著,身穿白衣", lift: 0.05, extra: [[[-0.02, 0.6], [-0.3, 0.95], [-0.36, 0.9], [-0.1, 0.52]]] });
    fig(ctr, pan, [0.72, 0.1], 0.42, { pose: 'sit', w: 1.6, pal: 'ink', name: "瑪利亞,正在閱讀,身穿紅袍坐在地上", lift: 0.06 });
    sil(ctr, pan, [...circ([0.47, 0.34], 0.12, 0.05, 16)], { pal: 'paper', name: "圓桌", lift: 0.05 });
    sil(ctr, pan, [[0.46, 0.34], [0.48, 0.34], [0.49, 0.12], [0.45, 0.12]], { pal: 'paper', name: "桌腳", lift: 0.04 });
    sil(ctr, pan, [[0.4, 0.37], [0.44, 0.37], [0.45, 0.44], [0.39, 0.44]], { pal: 'dark', name: "百合花瓶(瑪利亞的純潔)", lift: 0.08 });
    guide(ctr, pan, [0.42, 0.44], [0.41, 0.56], { pal: 'dark', name: "百合花", r: 0.012, lift: 0.08 });
    guide(ctr, pan, [0.52, 0.37], [0.52, 0.45], { pal: 'ink', name: "一支剛熄滅的蠟燭", r: 0.014, lift: 0.08 });
    const rg = A('rays', "窗口射入的光線", "一個攜著十字架的小基督沿著光線滑進來");
    guide(rg, pan, [0.14, 0.86], [0.62, 0.6], { pal: 'red', name: "光線", lift: 0.12 });
    const kid = dot(rg, { r: 0.07, pal: 'red', name: "攜著十字架的小基督" }); kid.userData.home = null;
    const wg = A('wings', "兩翼", "左:跪著的捐贈人;右:約瑟的工作坊");
    const wing = (sx, nm) => { const p = new THREE.Group(); p.position.set(X + sx * (cw / 2 + 0.05), y0, 0); wg.add(p); const q = panel(p, { at: [sx * ww / 2, 0, 0], w: ww, h: ch * 0.92, name: nm }); p.updateMatrixWorld(true); return { p, q }; };
    const L = wing(-1, "左翼:捐贈人跪在門邊"), R = wing(1, "右翼:約瑟在做捕鼠器");
    // left: a walled garden, the donors kneeling before the open door of the room, a messenger at the gate behind
    sil(L.p, L.q, [[0, 0.62], [1, 0.62], [1, 0.68], [0, 0.68]], { pal: 'dark', tone: 'lo', name: "花園圍牆", lift: 0.02 });
    sil(L.p, L.q, [[0.78, 0.1], [1, 0.1], [1, 0.85], [0.78, 0.8]], { pal: 'dark', tone: 'mid', name: "通向房間的敞開門", lift: 0.02 });
    fig(L.p, L.q, [0.3, 0.08], 0.42, { pose: 'kneel', pal: 'blue', name: "捐贈者揚·英格爾布雷希特(Jan Ingelbrecht),跪著", lift: 0.05 });
    fig(L.p, L.q, [0.58, 0.08], 0.38, { pose: 'kneel', pal: 'blue', name: "他的妻子,手持玫瑰念珠跪著", lift: 0.05 });
    fig(L.p, L.q, [0.15, 0.62], 0.24, { pal: 'dark', name: "城門口的信使", lift: 0.04 });
    // right: Joseph at his bench, a mousetrap on the sill of the window that opens on the town square
    cell(R.p, R.q, [0.45, 0.62, 0.95, 0.9], { pal: 'paper', name: "面向城鎮廣場的窗", lift: 0.04, d: 0.02 });
    sil(R.p, R.q, [[0.05, 0.3], [0.85, 0.34], [0.85, 0.38], [0.05, 0.34]], { pal: 'dark', name: "工作台,上面有工具", lift: 0.03 });
    fig(R.p, R.q, [0.3, 0.06], 0.52, { pose: 'sit', pal: 'dark', name: "約瑟,一位木匠,正在鑽孔", lift: 0.05 });
    cell(R.p, R.q, [0.58, 0.58, 0.72, 0.64], { pal: 'ink', name: "窗台上的捕鼠器(基督是誘捕魔鬼的餌)", lift: 0.05 });
    labels.push(mark('rays', () => pan.P(0.3, 0.92, 0.3)), mark('donors', () => L.p.localToWorld(T1.set(-ww / 2, ch, 0.2)), 'axis'), mark("約瑟", () => R.p.localToWorld(T2.set(ww / 2, ch, 0.2)), 'axis'), mark("瑪利亞", () => pan.P(0.75, 0.6, 0.3), 'axis'), mark("加百列", () => pan.P(0.2, 0.66, 0.3), 'axis'));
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
    const X = ST.lippi, pan = easel(root, X, { w: 2.6, h: 3.9, name: "畫板(木板蛋彩)" });
    const lg = A('lippi', W(71).title, `${W(71).artist} · ${W(71).date}`);
    const bg = A('window', "窗", "框中有框,通向一片風景");
    cell(bg, pan, [0.06, 0.4, 0.94, 0.95], { pal: 'blue', tone: 'lo', name: "透過窗戶看到的風景", d: 0.01, lift: 0.03 });
    sil(bg, pan, [[0.06, 0.4], [0.06, 0.62], [0.16, 0.7], [0.24, 0.63], [0.34, 0.78], [0.42, 0.66], [0.5, 0.6], [0.66, 0.66], [0.76, 0.58], [0.86, 0.72], [0.94, 0.64], [0.94, 0.4]], { pal: 'paper', tone: 'mid', name: "岩石山丘、河流與有城牆的城鎮", lift: 0.02, d: 0.01 });
    outline(bg, pan, [[0.06, 0.4], [0.94, 0.4], [0.94, 0.95], [0.06, 0.95]], { pal: 'blue', name: "窗框(彩繪石材)", r: 0.035 });
    sil(lg, pan, [[0.42, 0.02], [0.9, 0.02], [0.86, 0.3], [0.78, 0.5], [0.72, 0.62], [0.64, 0.64], [0.6, 0.6], [0.52, 0.5], [0.45, 0.52], [0.43, 0.47], [0.52, 0.42], [0.5, 0.3]], { pal: 'ink', name: "瑪利亞,側面像,雙手合十祈禱", lift: 0.06 });
    disc(lg, pan, [0.63, 0.72], 0.065, { pal: 'ink', name: "瑪利亞的頭,轉向孩子", lift: 0.06 });
    sil(lg, pan, circ([0.66, 0.77], 0.08, 0.035, 12), { pal: 'dark', name: "面紗與珍珠頭飾", lift: 0.12 });
    sil(lg, pan, [[0.88, 0.02], [0.98, 0.02], [0.98, 0.38], [0.88, 0.38]], { pal: 'dark', tone: 'mid', name: "她座椅上雕刻的扶手", lift: 0.05 });
    fig(lg, pan, [0.32, 0.22], 0.3, { pose: 'nude', lean: 0.35, pal: 'paper', name: "基督聖嬰,向母親伸出手", lift: 0.1, extra: [[[0.06, 0.78], [0.38, 0.86], [0.36, 0.9], [0.04, 0.84]]] });
    fig(lg, pan, [0.42, 0.0], 0.28, { pal: 'dark', name: "一位天使托著孩子", lift: 0.08 });
    fig(lg, pan, [0.17, 0.0], 0.34, { pal: 'paper', name: "一位天使,朝觀者咧嘴而笑", lift: 0.12 });
    const gg = A('gaze', "天使的目光", "望出畫外,望向我們");
    const gz = rod(gg, { r: 0.035, pal: 'red', name: "天使的目光,望向觀者" });
    labels.push(mark('angel', () => pan.P(0.12, 0.38, 0.3)), mark('window', () => pan.P(0.8, 1.02, 0.2), 'axis'), mark("瑪利亞", () => pan.P(0.75, 0.88, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.1, 0.5, M.U(s, 'lippi')) * (1 - smooth(0.85, 0.98, M.U(s, 'lippi'))); setRod(gz, pan.P(0.17, 0.31, 0.2), pan.P(0.17, 0.31, 0.2 + 4 * k)); gz.visible = k > 0.01; });
  }

  // ---------- 3.1 Birth of Venus: the figure's axis and the tilt of hips and shoulders; the winds' breath ----------
  {
    SC = 'venus';
    // Uffizi, about 172.5 × 278.5 cm: Venus on the shell at the centre, the two winds entwined at the upper left, the
    // Hora on the shore at the right with a cloak, orange trees at the right edge, a high horizon over a pale sea
    const X = ST.venus, pan = easel(root, X, { w: 5.4, h: 3.4, name: "畫布(畫布蛋彩)" });
    const pg = A('panel', W(72).title, `${W(72).artist} · ${W(72).date}`);
    cell(pg, pan, [0.02, 0.03, 0.8, 0.68], { pal: 'base', tone: 'lo', name: "海(風格化的 V 形波浪)", d: 0.01, lift: 0.03 });
    sil(pg, pan, [[0.68, 0.03], [0.98, 0.03], [0.98, 0.62], [0.9, 0.6], [0.84, 0.4], [0.78, 0.25], [0.7, 0.12]], { pal: 'dark', tone: 'mid', name: "右邊的岸", lift: 0.02, d: 0.02 });
    for (const u of [0.85, 0.92]) { sil(pg, pan, [[u - 0.006, 0.55], [u + 0.006, 0.55], [u + 0.006, 0.97], [u - 0.006, 0.97]], { pal: 'ink', name: "橙樹樹幹", lift: 0.05 }); disc(pg, pan, [u, 0.88], 0.1, { pal: 'dark', name: "橙樹(梅迪奇家族之樹)", lift: 0.04 }); }
    sil(pg, pan, [[0.4, 0.04], [0.6, 0.04], [0.62, 0.1], [0.57, 0.18], [0.5, 0.21], [0.43, 0.18], [0.38, 0.1]], { pal: 'paper', name: "扇貝殼", lift: 0.05 });
    fig(pg, pan, [0.5, 0.12], 0.8, { pose: 'nude', w: 0.85, lean: -0.04, pal: 'dark', name: "維納斯", lift: 0.08, extra: [[[0.04, 0.95], [0.12, 0.9], [0.14, 0.62], [0.1, 0.45], [0.06, 0.62], [0.06, 0.88]]] });
    fig(pg, pan, [0.78, 0.18], 0.68, { lean: -0.18, pal: 'base', name: "一位時序女神(季節),遞出斗篷", lift: 0.06, extra: [[[-0.1, 0.72], [-0.5, 0.82], [-0.56, 0.48], [-0.42, 0.3], [-0.12, 0.5]]] });
    const vg = A('venus', "端莊維納斯", "古代雕像類型的端莊姿勢,重心落在一條腿上");
    guide(vg, pan, [0.505, 0.13], [0.49, 0.93], { pal: 'red', name: "人物的軸線", lift: 0.16 });
    guide(vg, pan, [0.465, 0.48], [0.545, 0.51], { pal: 'red', name: "臀部,傾斜", lift: 0.16 }); guide(vg, pan, [0.46, 0.77], [0.54, 0.745], { pal: 'red', name: "肩膀,向另一邊傾斜", lift: 0.16 });
    const wg = A('winds', "風神", "澤費羅斯與一位同伴把她吹送上岸");
    // the two winds, wrapped together and flying in on a diagonal, wings spread behind them
    sil(wg, pan, [[0.04, 0.6], [0.12, 0.66], [0.22, 0.74], [0.3, 0.8], [0.32, 0.86], [0.27, 0.9], [0.18, 0.86], [0.08, 0.78], [0.03, 0.68]], { pal: 'blue', tone: 'hi', name: "西風神(Zephyr)與一位同伴風神,相互纏繞", lift: 0.06 });
    sil(wg, pan, [[0.1, 0.8], [0.06, 0.97], [0.16, 0.9], [0.2, 0.98], [0.22, 0.84]], { pal: 'blue', tone: 'mid', name: "側翼", lift: 0.05 });
    for (let i = 0; i < 6; i++) disc(wg, pan, [0.3 + 0.025 * i, 0.55 + 0.06 * Math.sin(i * 2.1)], 0.018, { pal: 'blue', tone: 'mid', name: "飄落的玫瑰", lift: 0.05 });
    const br = [0, 1, 2].map(k => guide(wg, pan, [0, 0], [0, 0], { pal: 'blue', name: "風神的氣息", r: 0.02, lift: 0.1 }));
    labels.push(mark('axis', () => pan.P(0.5, 1.0, 0.3)), mark('winds', () => pan.P(0.17, 1.02, 0.2), 'axis'), mark("時序女神", () => pan.P(0.8, 0.95, 0.3), 'axis'), mark('shell', () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'venus'); br.forEach((g, k) => { const f = M.frac(u * 2 + k / 3), a = [0.3 + 0.02 * k, 0.8 - 0.04 * k]; g.set(a, [a[0] + 0.12 * Math.sin(Math.PI * f) + 0.01, a[1] - 0.06 * Math.sin(Math.PI * f)]); }); });
  }

  // ---------- 3.1 the Sistine Chapel: the ceiling's nine scenes lit in the order they were painted, door to altar ----------
  {
    SC = 'sistine';
    // the chapel is about 40.9 × 13.4 m and 20.7 m high; six tall windows a side; on the ceiling, nine Genesis scenes
    // alternating small (framed by four ignudi) and large down the centre, twelve seers on thrones (five a side and one
    // at each end), spandrels between them, four corner pendentives
    const X = ST.sistine, L = 10, Wd = 3.3, Hh = 5;
    ground(root, { at: [X, 0, 0], w: L + 2, d: Wd + 3, name: "禮拜堂地面" });
    const wg = A('chapel', "禮拜堂", "為西斯都四世而建;長約 40 公尺,高度為長度的一半");
    const win = Array.from({ length: 6 }, (_, i) => roundHead(-L / 2 + L * (i + 0.5) / 6, 3.3, 0.7, 4.5));
    pierced(wg, { at: [X, 0, -Wd / 2], len: L, h: Hh, t: 0.12, along: 'x', holes: win, tone: 'lo', name: "側牆:摩西與基督壁畫之上的六扇窗" });
    part(wg, box(L, Hh, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "側牆(剖開)", pos: [X, Hh / 2, Wd / 2], mat: shadeMat('paper', { opacity: 0.12 }) });
    part(wg, box(L - 0.1, 0.9, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "彩繪帷幔(最下方的帶狀區)", pos: [X, 1.05, -Wd / 2 + 0.08] });
    for (let i = 0; i < 6; i++) part(wg, box(L / 6 - 0.2, 1.1, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "摩西生平壁畫(波提切利、佩魯吉諾等人)", pos: [X - L / 2 + L * (i + 0.5) / 6, 2.2, -Wd / 2 + 0.08] });
    part(wg, box(0.3, 1, Wd, 0.01), { pal: 'paper', tone: 'lo', name: "分隔禮拜堂的大理石屏欄(cancellata)", pos: [X + 1, 0.5, 0], mat: shadeMat('paper', { opacity: 0.5 }) });
    const jg = A('judgment', "最後的審判", `祭壇牆,${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]} 年`);
    const jp = panel(jg, { at: [X - L / 2, 0, 0], w: Wd, h: Hh, frame: 0, pal: 'board', name: "最後的審判(祭壇牆)" }); jp.group.rotation.y = Math.PI / 2; jp.group.updateMatrixWorld(true);
    // Christ the judge high in the centre with Mary, saints wheeling round him, the dead rising at the lower left, the
    // damned falling at the right, Charon's boat at the bottom right, angels with the cross and column in the lunettes
    cell(jg, jp, [0.02, 0.15, 0.98, 0.86], { pal: 'blue', tone: 'lo', name: "天空(青金石藍)", d: 0.01, lift: 0.03 });
    ring(jg, jp, [0.5, 0.6], 0.3, 0.17, { pal: 'blue', name: "環繞基督的聖徒之輪", r: 0.015 }, 24);
    fig(jg, jp, [0.5, 0.56], 0.14, { pose: 'nude', w: 1.3, pal: 'ink', name: "審判者基督,右臂高舉", lift: 0.08, extra: [[[0.08, 0.78], [0.3, 0.98], [0.34, 0.94], [0.1, 0.7]]] });
    fig(jg, jp, [0.565, 0.56], 0.1, { pose: 'sit', flip: true, pal: 'dark', name: "瑪利亞,轉過身去", lift: 0.08 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.12 + 0.07 * i, 0.18 + 0.05 * i], 0.08, { pose: 'nude', lean: 0.3, pal: 'dark', name: "從死裡復活接受審判的人", lift: 0.05 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.62 + 0.06 * i, 0.42 - 0.045 * i], 0.08, { pose: 'nude', rot: 2.6, pal: 'dark', name: "墮入地獄的被詛咒者", lift: 0.05 });
    sil(jg, jp, [[0.66, 0.02], [0.96, 0.02], [0.98, 0.1], [0.62, 0.1]], { pal: 'ink', name: "卡戎(Charon)的船,正在渡送被詛咒者", lift: 0.05 });
    for (const u of [0.25, 0.75]) sil(jg, jp, circ([u, 0.92], 0.2, 0.07, 14, 0, Math.PI).concat([[u - 0.2, 0.92]]), { pal: 'dark', tone: 'mid', name: "半圓壁:天使捧著十字架與圓柱", lift: 0.04 });
    const cpan = panel(root, { at: [X, Hh, 0], w: L, h: Wd, frame: 0.05, pal: 'board', name: "天花板(從上方看,拱頂被攤平)", flat: true }); cpan.group.updateMatrixWorld(true);
    const cg = A('ceiling', "九幅創世記場景", `${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]} 年,為尤利烏斯二世而作`);
    // nine scenes from the altar (u = 0) to the door: small, large, small … the small ones ringed by four ignudi
    const sw = [0.07, 0.125], x0 = 0.06, gap = (0.88 - 5 * sw[0] - 4 * sw[1]) / 8; let x = x0;
    const sc = M.GENESIS9.map((nm, i) => { const w = sw[i % 2], u0 = x; x += w + gap; const m = cell(cg, cpan, [u0, 0.33, u0 + w, 0.67], { pal: 'red', name: nm }); m.userData.home = null; return { m, u0, w }; });
    const sg = A('seers', `${M.SISTINE.prophets} 位先知和 ${M.SISTINE.sibyls} 位女先知`, "坐在邊緣,預告了基督的來臨");
    sc.forEach(({ u0, w }, i) => { if (i % 2 === 0) for (const [du, v] of [[0, 0.26], [w, 0.26], [0, 0.74], [w, 0.74]]) disc(sg, cpan, [u0 + du, v], 0.035, { pal: 'dark', tone: 'mid', name: "裸體青年像(ignudo,框住場景的裸體青年)", lift: 0.03, d: 0.02 }); });
    for (let i = 0; i < 5; i++) for (const v of [0.04, 0.8]) cell(sg, cpan, [0.13 + i * 0.17, v, 0.21 + i * 0.17, v + 0.16], { pal: 'blue', name: "坐在寶座上的先知或女先知(德爾斐女先知也在其中)" });
    for (const u of [0.0, 0.94]) cell(sg, cpan, [u + 0.01, 0.38, u + 0.05, 0.62], { pal: 'blue', name: u ? "撒迦利亞,在門上方" : "約拿,在祭壇上方" });
    for (let i = 0; i < 4; i++) for (const sv of [0, 1]) sil(sg, cpan, sv ? [[0.215 + i * 0.17, 1], [0.295 + i * 0.17, 1], [0.255 + i * 0.17, 0.83]] : [[0.215 + i * 0.17, 0], [0.295 + i * 0.17, 0], [0.255 + i * 0.17, 0.17]], { pal: 'dark', tone: 'mid', name: "窗上方的拱肩:基督的祖先", lift: 0.02, d: 0.02 });
    for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) sil(cg, cpan, [[u, v], [u ? u - 0.1 : 0.1, v], [u, v ? v - 0.3 : 0.3]], { pal: 'dark', tone: 'lo', name: "角落的穹隅:以色列的一次拯救(大衛與歌利亞、猶滴、銅蛇、哈曼)", lift: 0.02, d: 0.02 });
    labels.push(mark("祭壇牆:最後的審判", () => V(X - L / 2, Hh + 0.6, 0)), mark('entrance', () => V(X + L / 2, 0.4, 2.2), 'axis'), mark("創造亞當", () => cpan.P(sc[3].u0 + sc[3].w / 2, 0.75, 0.4), 'axis'), mark("大洪水", () => cpan.P(sc[7].u0 + sc[7].w / 2, 0.75, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'sistine'); sc.forEach(({ m }, i) => grow(m, smooth(0.05 + 0.08 * (8 - i), 0.12 + 0.08 * (8 - i), u) * (1 - smooth(0.94, 1, u)))); });
  }

  // ---------- 3.1 Pontormo: figures circling an empty centre, no ground, no cross, no tomb ----------
  {
    SC = 'pontormo';
    // Capponi Chapel, about 313 × 192 cm: a crouching youth on tiptoe at the bottom, the body of Christ slanting from his
    // arms up to the left, Mary swooning at the upper right among the women, a small cloud at the upper left, Pontormo's
    // own face at the right edge; the figures stack up the panel round a hole of empty space
    const X = ST.pontormo, pan = easel(root, X, { w: 2.6, h: 4.2, name: "畫板(木板油畫)" });
    const pg = A('pontormo', W(78).title, `${W(78).artist} · ${W(78).date}`);
    for (const [u, v, h, o] of [[0.14, 0.06, 0.42, { lean: 0.15 }], [0.38, 0.5, 0.36, { lean: 0.2 }], [0.56, 0.6, 0.32, { lean: -0.1 }], [0.82, 0.42, 0.42, { lean: -0.2 }], [0.28, 0.62, 0.3, { lean: 0.15 }], [0.74, 0.7, 0.28, {}], [0.9, 0.08, 0.36, { lean: -0.1 }]])
      fig(pg, pan, [u, v], h, { ...o, w: 0.85, pal: 'dark', name: "一位哀悼者(身形修長,著淡而刺眼的粉紅與藍色)", lift: 0.05 });
    fig(pg, pan, [0.66, 0.36], 0.46, { lean: 0.25, w: 0.9, pal: 'ink', name: "瑪利亞,昏厥", lift: 0.08 });
    fig(pg, pan, [0.46, 0.0], 0.3, { pose: 'kneel', w: 1.2, pal: 'paper', name: "一位踮腳蹲伏的青年,望向我們", lift: 0.12 });
    disc(pg, pan, [0.93, 0.74], 0.045, { pal: 'dark', name: "蓬托莫本人,在右邊緣", lift: 0.06 });
    sil(pg, pan, circ([0.2, 0.9], 0.13, 0.05, 14), { pal: 'paper', tone: 'mid', name: "一朵小雲:唯一的背景", lift: 0.03 });
    const cg = A('christ', "基督的身體", "斜斜托起,沒有十字架,也看不到墓穴");
    fig(cg, pan, [0.5, 0.26], 0.42, { pose: 'nude', rot: 1.25, pal: 'red', name: "死去的基督", lift: 0.1 });
    const vg = A('void', "空蕩的中心", "眼睛期待看到主題之處,卻什麼也沒有");
    ring(vg, pan, [0.5, 0.5], 0.1, 0.06, { pal: 'blue', name: "空蕩的中心", r: 0.02 });
    const eye = dot(vg, { r: 0.06, pal: 'blue', name: "視線繞著空蕩的中心打轉" }); eye.userData.home = null;
    labels.push(mark("沒有地面", () => pan.P(0.5, -0.04, 0.3), 'axis'), mark("基督", () => pan.P(0.15, 0.48, 0.3)), mark("空蕩的中心", () => pan.P(0.5, 0.6, 0.3), 'axis'), mark("瑪利亞", () => pan.P(0.75, 0.62, 0.3), 'axis'));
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
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "印刷桌" });
    const pan = easel(root, X, { w: 4.4, h: 3.2, flat: true, frame: 0.04, name: "紙張" });
    const pg = A('print', "版畫:律法與恩典", "木刻版畫,下方附活版印刷的聖經經文");
    const law = cell(pg, pan, [0.03, 0.25, 0.49, 0.97], { pal: 'blue', tone: 'lo', name: "律法(左):摩西、死亡與魔鬼把一個人趕向地獄", d: 0.01 });
    const grace = cell(pg, pan, [0.51, 0.25, 0.97, 0.97], { pal: 'red', tone: 'lo', name: "恩典(右):施洗約翰指引那人看向被釘十字架的基督", d: 0.01 });
    const text = Array.from({ length: 6 }, (_, i) => cell(pg, pan, [0.05 + i * 0.152, 0.04, 0.18 + i * 0.152, 0.2], { pal: 'base', name: "活版印刷文字:德文聖經經文", d: 0.01 }));
    for (const m of [law, grace, ...text]) m.userData.home = null;
    const bits = [
      sil(pg, pan, [[0.49, 0.25], [0.51, 0.25], [0.51, 0.97], [0.49, 0.97]], { pal: 'ink', name: "樹:左邊枯死,右邊長葉" }),
      ...[[0.42, 0.85], [0.38, 0.75], [0.44, 0.65]].map(([u, v]) => sil(pg, pan, [[0.49, v - 0.04], [u, v], [0.49, v - 0.02]], { pal: 'ink', name: "光禿的枝條(律法)" })),
      disc(pg, pan, [0.6, 0.8], 0.12, { pal: 'red', tone: 'hi', name: "枝葉繁茂的樹冠(恩典)" }),
      sil(pg, pan, circ([0.15, 0.88], 0.1, 0.06, 12, 0, Math.PI).concat([[0.05, 0.88]]), { pal: 'blue', name: "坐在彩虹上的審判者基督" }),
      fig(pg, pan, [0.33, 0.62], 0.13, { pose: 'nude', pal: 'blue', name: "亞當與夏娃,摘取果實" }),
      fig(pg, pan, [0.38, 0.27], 0.28, { pal: 'blue', name: "拿著法版的摩西與先知們" }),
      fig(pg, pan, [0.22, 0.27], 0.26, { pose: 'nude', lean: -0.3, pal: 'ink', name: "一個赤裸的男人,被驅趕向地獄" }),
      fig(pg, pan, [0.28, 0.27], 0.26, { pose: 'nude', w: 0.7, pal: 'blue', name: "死亡(骷髏)與魔鬼,驅趕著他" }),
      sil(pg, pan, [[0.04, 0.26], [0.16, 0.26], [0.15, 0.36], [0.12, 0.31], [0.1, 0.4], [0.07, 0.32], [0.05, 0.38]], { pal: 'blue', name: "地獄的火焰" }),
      sil(pg, pan, [[0.795, 0.4], [0.805, 0.4], [0.805, 0.92], [0.795, 0.92]], { pal: 'ink', name: "十字架" }),
      sil(pg, pan, [[0.76, 0.84], [0.84, 0.84], [0.84, 0.855], [0.76, 0.855]], { pal: 'ink', name: "十字架" }),
      fig(pg, pan, [0.8, 0.72], 0.16, { pose: 'nude', pal: 'red', name: "被釘十字架的基督" }),
      fig(pg, pan, [0.6, 0.27], 0.3, { pal: 'red', name: "施洗者約翰,指引那人看向十字架", extra: [[[0.08, 0.75], [0.42, 0.85], [0.42, 0.8], [0.1, 0.68]]] }),
      fig(pg, pan, [0.7, 0.27], 0.27, { pose: 'nude', pal: 'ink', name: "同一個人,因恩典得救" }),
      sil(pg, pan, [[0.85, 0.27], [0.95, 0.27], [0.95, 0.35], [0.85, 0.35]], { pal: 'red', name: "墓穴,復活的基督凌駕於死亡與魔鬼之上" }),
    ];
    const bg = A('block', "木版", "留下的線條,其餘刻掉,上墨並壓印");
    const blk = part(bg, box(4.2, 0.4, 2.4, 0.03), { pal: 'paper', tone: 'mid', name: "木版(梨木或其他細紋木材)" }); blk.userData.home = null;
    labels.push(mark("法律", () => pan.P(0.25, 1.06, 0.6)), mark("恩典", () => pan.P(0.75, 1.06, 0.6)), mark('woodblock', () => blk.position.clone().add(V(0, 0.5, 0)), 'axis'));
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
    const ng = A('nave', "一個寬闊的中殿", "沒有側廊:每雙眼睛都望向祭壇和講道壇");
    slab(ng, [[-nw / 2, nz0], [nw / 2, nz0], [nw / 2, nz1], [-nw / 2, nz1]], { at: [X, 0.02, 0], h: 0.08, pal: 'red', name: "中殿地面" });
    const wg = A('walls', "拉丁十字", `維尼奧拉的平面,${M.GESU.plan} 年:中殿、耳堂、後殿`);
    walls(wg, [[-nw / 2 - 1, nz0], [-nw / 2 - 1, -3.5], [-1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "外牆" });
    walls(wg, [[nw / 2 + 1, nz0], [nw / 2 + 1, -3.5], [1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "外牆" });
    const ap = new THREE.CylinderGeometry(1.5, 1.5, h, 24, 1, true, Math.PI / 2, Math.PI); const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(wg, ap, { pal: 'paper', name: "後殿(主祭壇)", pos: [X, h / 2, -3.5], mat: am });
    for (const [x, z] of [[-1.5, -0.5], [1.5, -0.5], [-1.5, -3.5], [1.5, -3.5]]) part(wg, box(0.5, h, 0.5, 0.02), { pal: 'paper', name: "交叉處墩柱", pos: [X + x, h / 2, z] });
    const cg = A('chapels', "側禮拜室", `每側 ${M.GESU.chapels} 間,位於扶壁牆之間`);
    for (const sx of [-1, 1]) for (let i = 0; i <= M.GESU.chapels; i++) { const z = nz0 - i * (nz0 - nz1) / M.GESU.chapels; part(cg, box(1, h, 0.15, 0.01), { pal: 'blue', name: "禮拜室之間的牆", pos: [X + sx * (nw / 2 + 0.5), h / 2, z] }); }
    for (const sx of [-1, 1]) for (let i = 0; i < M.GESU.chapels; i++) part(cg, box(0.9, 0.06, (nz0 - nz1) / M.GESU.chapels - 0.2, 0.01), { pal: 'blue', tone: 'lo', name: "側禮拜室", pos: [X + sx * (nw / 2 + 0.5), 0.04, nz0 - (i + 0.5) * (nz0 - nz1) / M.GESU.chapels] });
    for (const sx of [-1, 1]) part(cg, box(0.9, 0.06, 2.4, 0.01), { pal: 'blue', tone: 'lo', name: "耳堂禮拜堂(左側是聖依納爵)", pos: [X + sx * (nw / 2 + 0.5), 0.04, -2] });
    const dg = A('dome', "十字交叉處上方的穹頂", "光落在祭壇上");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dr = drum(dgrp, { at: [X, h, -2], r: 1.4, h: 0.8, name: "鼓座,有窗戶" });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.3, 0.45, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "鼓座窗", pos: [X + 1.42 * Math.sin(a), h + 0.4, -2 + 1.42 * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, h + 0.8, -2], r: 1.4, name: "圓頂" });
    part(dgrp, cyl(0.25, 0.5, 12), { pal: 'paper', name: "採光亭", pos: [X, h + 2.45, -2] });
    const fg = A('facade', "立面", "德拉波爾塔:兩層以渦卷相連");
    const zf = nz0 + 0.15, fz = zf + 0.17;
    part(fg, box(nw + 2.2, 2.6, 0.3, 0.02), { pal: 'paper', name: "立面下層", pos: [X, 1.3, zf] });
    part(fg, box(nw + 2.4, 0.18, 0.4, 0.01), { pal: 'paper', name: "各層之間的檐部", pos: [X, 2.65, zf] });
    part(fg, box(nw, 1.6, 0.3, 0.02), { pal: 'paper', name: "立面上層", pos: [X, 3.54, zf] });
    for (const x of [-2.4, -2.1, -1.0, -0.7, 0.7, 1.0, 2.1, 2.4]) part(fg, box(0.16, 2.5, 0.06, 0.01), { pal: 'base', name: "成對壁柱(科林斯式)", pos: [X + x, 1.25, fz] });
    for (const x of [-1.35, -1.05, 1.05, 1.35]) part(fg, box(0.14, 1.5, 0.06, 0.01), { pal: 'base', name: "上層的壁柱", pos: [X + x, 3.5, fz] });
    part(fg, box(0.75, 1.3, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "正門", pos: [X, 0.65, fz] });
    gable(fg, { at: [X, 1.42, fz], w: 1.2, d: 0.12, h: 0.3, name: "門上方的三角形山牆" });
    part(fg, new THREE.CylinderGeometry(0.62, 0.62, 0.1, 20, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), { pal: 'paper', name: "圍著它的弧形山牆", pos: [X, 1.9, fz + 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.4, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "壁龕", pos: [X + sx * 1.55, 1.3, fz] }); part(fg, box(0.4, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "側門", pos: [X + sx * 1.55, 0.45, fz] }); }
    part(fg, box(0.6, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "上層的窗", pos: [X, 3.4, fz] });
    for (const sx of [-1, 1]) part(fg, new THREE.CylinderGeometry(0.7, 0.7, 0.28, 20, 1, false, sx > 0 ? 0 : Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2), { pal: 'paper', name: "連接兩層的渦卷(volute)", pos: [X + sx * (nw / 2), 2.74, zf] });
    gable(fg, { at: [X, 4.34, zf], w: nw + 0.3, d: 0.3, h: 0.6, name: "山形牆" });
    const gg = A('ceiling', "高利的天花板", `${M.GESU.ceiling} 年:人物溢出畫框`);
    outline(gg, { P: (u, v, l) => V(X - 1 + 2 * u, h + 1.6, 3 - 2.6 * v) }, [[0, 0], [1, 0], [1, 1], [0, 1]], { pal: 'ink', name: "天花板畫的畫框", r: 0.03 });
    part(gg, new THREE.SphereGeometry(0.22, 16, 10), { pal: 'paper', tone: 'hi', name: "光芒中的耶穌之名(IHS)", pos: [X, h + 1.6, 1.7] });
    const spill = Array.from({ length: 10 }, (_, i) => { const m = part(gg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'dark', tone: 'mid', name: "彩繪與灰泥塑造的人物,溢出畫框" }); m.userData.home = null; return { m, a: TAU * i / 10 }; });
    labels.push(mark('nave', () => V(X, 0.4, 2.2)), mark('chapels', () => V(X - 3.2, h + 0.3, 2.8), 'axis'), mark('dome', () => V(X, h + 3.3 + dgrp.position.y, -2), 'axis'), mark("天花板畫框", () => V(X + 1.6, h + 1.8, 1.7), 'axis'), mark('facade', () => V(X + 2.6, 3.6, nz0 + 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'gesu'), k = sweep(u); dgrp.position.y = 2.2 * bump(0.55, 0.95, u, 0.12); for (const { m, a } of spill) m.position.set(X + (0.5 + 0.9 * k) * Math.cos(a), h + 1.65, 1.7 + (0.6 + 1 * k) * Math.sin(a)); });
  }

  // ---------- 3.1 Hunters in the Snow: the diagonal down into the valley, skaters on the ice ----------
  {
    SC = 'bruegel';
    // Vienna, about 117 × 162 cm: a snowy hilltop at the lower left with the inn and its fire, the hunters and dogs
    // walking away from us past a row of bare trees that steps down the slope, the valley with frozen ponds, a village
    // and a mill below, jagged mountains at the right, a grey-green sky, a magpie in flight
    const X = ST.bruegel, pan = easel(root, X, { w: 4.8, h: 3.5, name: "畫板(木板油畫)" });
    const pg = A('bruegel', W(83).title, `${W(83).artist} · ${W(83).date}`);
    sil(pg, pan, [[0.02, 0.02], [0.02, 0.58], [0.2, 0.55], [0.4, 0.45], [0.58, 0.32], [0.66, 0.24], [0.62, 0.02]], { pal: 'paper', tone: 'hi', name: "積雪的山頭", lift: 0.02, d: 0.02 });
    sil(pg, pan, [[0.5, 0.42], [0.62, 0.55], [0.68, 0.5], [0.74, 0.66], [0.8, 0.6], [0.86, 0.72], [0.92, 0.62], [0.98, 0.68], [0.98, 0.42]], { pal: 'dark', tone: 'mid', name: "鋸齒狀的群山(想像中的阿爾卑斯山脈)", lift: 0.01, d: 0.01 });
    sil(pg, pan, [[0.03, 0.55], [0.17, 0.53], [0.17, 0.67], [0.1, 0.74], [0.03, 0.68]], { pal: 'dark', name: "客棧(招牌歪斜地掛著)", lift: 0.05 });
    sil(pg, pan, [[0.19, 0.53], [0.25, 0.53], [0.22, 0.6]], { pal: 'ink', name: "客棧前的火堆,人們圍在旁邊", lift: 0.05 });
    for (const [u, v, t] of [[0.13, 0.55, 0.98], [0.24, 0.5, 0.92], [0.34, 0.45, 0.85], [0.44, 0.38, 0.76], [0.53, 0.32, 0.66]]) { guide(pg, pan, [u, v], [u, t], { pal: 'ink', name: "光禿的樹", r: 0.014, lift: 0.08 }); for (let k = 1; k < 4; k++) guide(pg, pan, [u, v + (t - v) * k / 4], [u + 0.03 * (k % 2 ? 1 : -1), v + (t - v) * k / 4 + 0.06], { pal: 'ink', name: "光禿的樹", r: 0.006, lift: 0.08 }); }
    for (let i = 0; i < 6; i++) sil(pg, pan, [[0.6 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.34], [0.62 + 0.06 * i, 0.37], [0.6 + 0.06 * i, 0.34]], { pal: 'dark', name: "村莊的房子", lift: 0.03 });
    sil(pg, pan, [[0.9, 0.25], [0.96, 0.25], [0.96, 0.36], [0.93, 0.4], [0.9, 0.36]], { pal: 'dark', name: "磨坊,水車已結凍", lift: 0.03 });
    sil(pg, pan, [[0.6, 0.78], [0.64, 0.76], [0.68, 0.79], [0.64, 0.775]], { pal: 'ink', name: "一隻飛翔的喜鵲", lift: 0.04 });
    const hg = A('hunters', "獵人", "疲憊地帶著一隻狐狸回家");
    guide(hg, pan, [0.04, 0.5], [0.6, 0.3], { pal: 'red', name: "視線沿著這條斜線向下進入山谷", lift: 0.14 });
    for (const [u, v] of [[0.2, 0.49], [0.27, 0.465], [0.33, 0.44]]) fig(hg, pan, [u, v], 0.13, { flip: true, w: 0.9, pal: 'red', name: "獵人,肩上扛著長矛", lift: 0.06, extra: [[[-0.25, 0.6], [0.3, 1.1], [0.27, 1.12], [-0.27, 0.62]]] });
    for (let i = 0; i < 5; i++) sil(hg, pan, [[0.17 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.52 - 0.016 * i], [0.17 + 0.045 * i, 0.52 - 0.016 * i]], { pal: 'red', name: "獵犬,低著頭", lift: 0.06 });
    const hun = [0, 1, 2].map(() => { const d = dot(hg, { r: 0.07, pal: 'red', name: "視線隨著獵人往下走" }); d.userData.home = null; return d; });
    const sg = A('skaters', "池塘上的溜冰者", "下方的村莊生活");
    for (const [u, v] of [[0.66, 0.12], [0.84, 0.18]]) cell(sg, pan, [u - 0.13, v - 0.07, u + 0.13, v + 0.07], { pal: 'blue', tone: 'lo', name: "結冰的池塘", d: 0.02, lift: 0.04 });
    const sk = [0, 1, 2, 3, 4, 5].map(() => { const d = dot(sg, { r: 0.045, pal: 'blue', name: "溜冰者" }); d.userData.home = null; return d; });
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
    const pg = A('plan', "計畫", "兩個共用一邊的正三角形,外面畫一個橢圓");
    part(pg, cyl(1, 0.06, 48).scale(a, 1, b), { pal: 'base', tone: 'lo', name: "橢圓形地面", pos: [X, 0.04, 0] });
    for (const [x, z, sc] of [[a, 0, 0.55], [-a, 0, 0.55], [0, b, 0.7], [0, -b, 0.7]]) part(pg, cyl(sc, 0.06, 24), { pal: 'base', tone: 'lo', name: x ? "側禮拜室" : "祭壇與入口開間", pos: [X + x * 0.92, 0.035, z * 0.92] });
    const t = a * 0.95, hgt = t * Math.sqrt(3) / 2;
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, -hgt * 0.92]], { pal: 'red', name: "正三角形" });
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, hgt * 0.92]], { pal: 'red', name: "正三角形" });
    const dg = A('dome', "橢圓穹頂", "十字、八邊形與六邊形的凹格,愈往上愈小");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dm = shadeMat('paper', { opacity: 0.55 }).clone(); dm.side = THREE.DoubleSide;
    part(dgrp, new THREE.CylinderGeometry(1, 1, 2.2, 40, 1, true).scale(a, 1, b), { pal: 'paper', name: "牆壁(近側的一半透明)", pos: [X, 1.1, 0], mat: dm });
    for (let i = 0; i < 16; i++) { const p = TAU * i / 16; part(dgrp, cyl(0.07, 2.0, 10), { pal: 'paper', name: "橢圓形周圍的柱(十六根)", pos: [X + 0.94 * a * Math.cos(p), 1.0, 0.94 * b * Math.sin(p)] }); }
    part(dgrp, new THREE.SphereGeometry(1, 36, 14, 0, TAU, 0, Math.PI / 2).scale(a, 1.1, b), { pal: 'paper', name: "橢圓穹頂", pos: [X, 2.2, 0], mat: dm });
    for (let r = 0; r < 4; r++) { const th = 0.25 + r * 0.3, n = 16 - 3 * r; for (let i = 0; i < n; i++) { const p = TAU * (i + 0.5 * (r % 2)) / n; part(dgrp, box(0.22 - 0.04 * r, 0.16 - 0.03 * r, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "凹格(愈往上愈小,使穹頂看起來更高)", pos: [X + 1.0 * a * Math.cos(th) * Math.cos(p), 2.2 + 1.1 * Math.sin(th), 1.0 * b * Math.cos(th) * Math.sin(p)], rot: [0, -p + Math.PI / 2, 0] }); } }
    part(dgrp, cyl(0.3, 0.4, 16), { pal: 'paper', name: "採光亭", pos: [X, 3.5, 0] });
    const fg = A('facade', "立面", "凹、凸、凹:牆面本身在流動");
    // the storeys as curves in plan: z(x) out toward the street; each a run of short wall segments, columns on the curve
    const n = 24, fw = 4.4, FX = X + 5, lo = x => 0.45 * Math.cos(TAU * x / fw), hi = x => Math.abs(x) < 0.45 ? 0.05 + 0.25 * Math.cos(Math.PI * x / 0.9) : -0.5 * (2 * Math.abs(x) / fw) ** 2 + 0.1;
    const storey = (z, y0, hh, nm) => { for (let i = 0; i < n; i++) { const x0 = -fw / 2 + fw * i / n, x1 = x0 + fw / n; part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, hh, 0.2, 0.01), { pal: 'blue', name: nm, pos: [FX + (x0 + x1) / 2, y0 + hh / 2, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, 0.18, 0.36, 0.01), { pal: 'paper', name: "檐部,順著曲線", pos: [FX + (x0 + x1) / 2, y0 + hh + 0.09, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); } };
    storey(lo, 0, 2.0, "下層:凹、凸、凹"); storey(hi, 2.18, 1.6, "上層:向後彎曲,中央有一座小而凸出的神龕");
    for (const x of [-1.9, -0.75, 0.75, 1.9]) { column(fg, { at: [FX + x, 0, lo(x) + 0.2], h: 2.0, r: 0.1, order: 'corinthian', name: "巨柱(下層)" }); column(fg, { at: [FX + x, 2.18, hi(x) + 0.2], h: 1.6, r: 0.08, order: 'corinthian', name: "柱(上層)" }); }
    part(fg, box(0.6, 1.1, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "門", pos: [FX, 0.55, lo(0) + 0.12] });
    part(fg, new THREE.TorusGeometry(0.42, 0.07, 8, 24).scale(1, 1.3, 1), { pal: 'paper', name: "由天使托著的橢圓形圓牌", pos: [FX, 4.25, 0.2] });
    labels.push(mark("兩個三角形", () => V(X, 0.4, -1.8)), mark("橢圓穹頂", () => V(X + a + 0.4, 3.4 + dgrp.position.y, 0), 'axis'), mark("立面(平面圖旁)", () => V(FX, 5, 0.5), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'sancarlo'), 0.15); });
  }

  // ---------- 3.1 the Ecstasy of Saint Teresa: the saint and the angel lit from a hidden window; the Cornaro in their boxes ----------
  {
    SC = 'teresa';
    // Cornaro Chapel, Santa Maria della Vittoria: the group (about 3.5 m) in a shallow niche framed by paired columns of
    // coloured marble and a broken, outward-bowing pediment; Teresa swooning back on a cloud, one bare foot hanging, a
    // mass of rippling habit; the angel standing over her, smiling, an arrow in his raised right hand
    const X = ST.teresa;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "禮拜堂地面" });
    part(root, box(4, 4.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "祭壇上方的壁龕", pos: [X, 2.3, -1.2] });
    part(root, box(2.6, 0.9, 0.9, 0.02), { pal: 'paper', name: "祭壇", pos: [X, 0.45, -0.3] });
    for (const sx of [-1, 1]) for (const dz of [-0.7, -0.2]) column(root, { at: [X + sx * (dz < -0.5 ? 1.7 : 1.5), 0.9, dz], h: 3.2, r: 0.13, order: 'corinthian', name: "柱子(彩色大理石)" });
    part(root, box(4, 0.3, 1, 0.02), { pal: 'paper', name: "柱上楣構", pos: [X, 4.25, -0.5] });
    for (const sx of [-1, 1]) beam(root, [X + sx * 2.0, 4.4], [X + sx * 0.8, 4.9], { z: -0.3, w: 0.9, h: 0.25, name: "斷裂山牆,向外鼓起" });
    const tg = A('teresa', "聖德蘭與天使", "大理石,在雲上");
    part(tg, new THREE.SphereGeometry(1, 20, 12).scale(1.2, 0.35, 0.6), { pal: 'paper', name: "雲", pos: [X - 0.1, 1.45, -0.6] });
    // Teresa: the habit a heavy mass slumping back to the left, the head thrown back, a hand and a bare foot hanging
    part(tg, new THREE.SphereGeometry(1, 20, 14).scale(0.75, 0.45, 0.45).rotateZ(0.5), { pal: 'paper', name: "聖德蘭的修會服,泛起波紋", pos: [X - 0.45, 1.95, -0.55] });
    part(tg, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'paper', name: "聖德蘭,頭向後仰,雙眼緊閉", pos: [X - 1.12, 2.3, -0.5] });
    part(tg, cyl(0.04, 0.5, 8), { pal: 'paper', name: "她的左手,軟軟垂下", pos: [X - 0.75, 1.75, -0.2], rot: [0, 0, 0.3] });
    part(tg, box(0.1, 0.35, 0.12, 0.03), { pal: 'paper', name: "她的赤腳,垂在雲下", pos: [X + 0.2, 1.15, -0.2], rot: [0, 0, -0.3] });
    const ag = mannequin(tg, { at: [X + 0.6, 1.6, -0.5], s: 1.7, name: "Angel" }); pose(ag, { armR: 1.2, foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 });
    part(ag.pelvis, new THREE.ConeGeometry(0.28, 0.6, 16), { pal: 'paper', name: "天使的長袍,垂成衣褶", pos: [0, -0.15, 0] }).userData.home = null;
    for (const sx of [-1, 1]) part(ag.chest, box(0.06, 0.7, 0.4, 0.03), { pal: 'paper', name: "機翼", pos: [sx * 0.12, 0.35, -0.22], rot: [0.4, sx * 0.4, sx * 0.25] }).userData.home = null;
    const spear = part(ag.arms[1].el, cyl(0.02, 0.8, 8), { pal: 'dark', name: "金箭", pos: [0, -0.4 * ag.k, 0.15] }); spear.rotation.x = 1.2;
    const lg = A('light', "隱藏的窗", "來自上方的真實光線落在群像上,鍍金青銅的光芒與之呼應");
    const beamR = rod(lg, { r: 0.09, pal: 'red', name: "來自隱藏窗戶的光" }); setRod(beamR, V(X, 5.4, -0.9), V(X - 0.3, 2.2, -0.6));
    part(lg, box(0.9, 0.12, 0.6, 0.02), { pal: 'red', name: "山牆後方隱藏的窗(黃色玻璃)", pos: [X, 5.45, -0.9] });
    for (let i = 0; i < 9; i++) { const a = -0.6 + 1.2 * i / 8, r = rod(lg, { r: 0.015, pal: 'red', name: "鍍金青銅的光芒" }); setRod(r, V(X, 4.1, -1.0), V(X + 2.2 * Math.sin(a), 4.1 - 2.2 * Math.cos(a), -1.0)); }
    const cg = A('cornaro', "科爾納羅家族", "坐在兩側牆上的包廂裡,像劇院的觀眾");
    for (const sx of [-1, 1]) { part(cg, box(0.4, 1.2, 2, 0.02), { pal: 'blue', tone: 'mid', name: "劇院包廂", pos: [X + sx * 3.8, 2.6, 0.4] }); for (let k = 0; k < 4; k++) { part(cg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'blue', tone: 'mid', name: "科爾納羅家族的一位樞機主教", pos: [X + sx * 3.55, 3.4, -0.3 + 0.45 * k] }); part(cg, box(0.25, 0.3, 0.3, 0.05), { pal: 'blue', tone: 'mid', name: "科爾納羅家族的一位樞機主教", pos: [X + sx * 3.55, 3.12, -0.3 + 0.45 * k] }); } }
    labels.push(mark("隱藏的窗", () => V(X, 5.8, -0.9)), mark("科爾納羅家族", () => V(X - 3.8, 3.9, 0.4), 'axis'), mark('angel', () => V(X + 0.9, 3.4, -0.4), 'axis'), mark("德蘭", () => V(X - 1.2, 2.9, -0.4), 'axis'));
    ups.push(s => { pose(ag, { armR: 1.0 + 0.5 * sweep(M.U(s, 'teresa')), foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 }); });
  }

  // ---------- 3.1 Las Meninas: the room's orthogonals to the doorway; the mirror shows who stands where we stand ----------
  {
    SC = 'meninas';
    // Prado, about 318 × 276 cm: the back of a huge canvas at the left, Velázquez beside it; the Infanta at the centre
    // between two maids, the dwarfs and the dog at the right; a nun and a guard in shadow behind; on the back wall dark
    // paintings, the mirror, and the lit doorway with José Nieto on the stairs; windows down the right wall
    const X = ST.meninas, pan = easel(root, X, { w: 3.6, h: 4.2, z: -1.5, name: "畫布(畫布油畫)" });
    const pg = A('meninas', W(91).title, `${W(91).artist} · ${W(91).date}`);
    sil(pg, pan, [[0.0, 0.62], [1, 0.62], [1, 1], [0, 1]], { pal: 'dark', tone: 'lo', name: "房間昏暗的上半部", lift: 0.0, d: 0.01 });
    sil(pg, pan, [[0.75, 0.3], [1, 0.12], [1, 0.95], [0.75, 0.68]], { pal: 'base', tone: 'mid', name: "右牆,其窗戶照亮房間", lift: 0.02, d: 0.01 });
    for (const [a, b] of [[0.82, 0.88], [0.92, 0.98]]) sil(pg, pan, [[a, 0.45 - (a - 0.75) * 0.7], [b, 0.45 - (b - 0.75) * 0.7], [b, 0.62 + (b - 0.75) * 0.6], [a, 0.62 + (a - 0.75) * 0.6]], { pal: 'paper', name: "車窗", lift: 0.03, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.43], [0.47, 0.58]]) cell(pg, pan, [u0, 0.66, u1, 0.8], { pal: 'ink', name: "後牆上的畫(魯本斯作品的複製品)", lift: 0.04, d: 0.02 });
    cell(pg, pan, [0.02, 0.03, 0.27, 0.93], { pal: 'dark', name: "委拉斯開茲正在畫的那幅巨大畫布的背面", lift: 0.05 });
    fig(pg, pan, [0.32, 0.12], 0.52, { w: 0.8, pal: 'ink', name: "委拉斯奎茲,手持畫筆與調色盤,胸前有聖地牙哥十字", lift: 0.06 });
    fig(pg, pan, [0.5, 0.06], 0.36, { w: 1.6, pal: 'paper', name: "瑪格麗特·德蕾莎公主(Infanta Margarita Teresa)", lift: 0.08 });
    fig(pg, pan, [0.39, 0.06], 0.32, { pose: 'kneel', flip: true, w: 1.3, pal: 'base', name: "一名宮廷侍女,跪著奉上飲料", lift: 0.07 });
    fig(pg, pan, [0.62, 0.06], 0.38, { lean: -0.1, w: 1.5, pal: 'base', name: "一名宮廷侍女,行屈膝禮", lift: 0.07 });
    fig(pg, pan, [0.75, 0.06], 0.29, { w: 1.5, pal: 'dark', name: "瑪麗巴爾博拉(Maribárbola),一名侏儒", lift: 0.07 });
    fig(pg, pan, [0.86, 0.06], 0.22, { lean: 0.15, pal: 'dark', name: "尼可拉西托(Nicolasito),一名侏儒,腳踩在狗身上", lift: 0.07 });
    sil(pg, pan, [[0.78, 0.02], [0.98, 0.02], [0.98, 0.09], [0.82, 0.1]], { pal: 'ink', name: "一隻獒犬,趴臥著", lift: 0.09 });
    for (const u of [0.66, 0.72]) fig(pg, pan, [u, 0.22], 0.3, { pal: 'dark', tone: 'mid', name: u < 0.7 ? "一名修女(監護人),處於陰影中" : "一名衛士,處於陰影中", lift: 0.04 });
    cell(pg, pan, [0.56, 0.36, 0.64, 0.6], { pal: 'paper', name: "敞開的門,後方有光", lift: 0.04, d: 0.02 });
    fig(pg, pan, [0.6, 0.4], 0.16, { pal: 'ink', name: "樓梯上的荷西·涅托(José Nieto)", lift: 0.07 });
    const vg = A('vp', "觀點", "房間的線條交會於敞開的門");
    for (const [a, b] of [[[1, 0.95], [0.6, 0.48]], [[1, 0.62], [0.6, 0.48]], [[1, 0.12], [0.6, 0.48]], [[0.3, 1], [0.6, 0.48]], [[0.75, 1], [0.6, 0.48]]]) guide(vg, pan, a, b, { pal: 'red', name: "正交線", r: 0.018, lift: 0.14 });
    pt(vg, pan, [0.6, 0.48], { name: "消失點,在門口", r: 0.07 });
    const mg = A('mirror', "鏡子", "腓力四世國王與瑪麗安娜王后,站在觀者所站之處");
    cell(mg, pan, [0.45, 0.45, 0.51, 0.56], { pal: 'blue', name: "映出國王與王后的鏡子", lift: 0.05 });
    const royals = [-0.35, 0.35].map(dx => { const m = part(mg, cyl(0.25, 1.6, 16, 0.18), { pal: 'blue', name: dx < 0 ? "腓力四世國王(只出現在鏡中)" : "瑪麗安娜王后(只出現在鏡中)", pos: [X + dx, 1.1, 3.5] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.02, pal: 'blue', name: "反射" })), looks = [0, 1].map(() => rod(pg, { r: 0.015, pal: 'ink', name: "望向國王與王后的目光" }));
    labels.push(mark('mirror', () => pan.P(0.48, 0.62, 0.3)), mark("國王與王后?", () => V(X, 2.4, 3.5), 'axis'), mark("消失點", () => pan.P(0.75, 0.52, 0.3), 'axis'), mark("公主", () => pan.P(0.5, -0.04, 0.3), 'axis'));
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
    const X = ST.vermeer, pan = easel(root, X, { w: 3, h: 3.4, name: "畫布(畫布油畫)" });
    const pg = A('vermeer', W(92).title, `${W(92).artist} · ${W(92).date}`);
    cell(pg, pan, [0.02, 0.58, 0.14, 0.97], { pal: 'paper', name: "窗戶,光從左邊灑下", lift: 0.04 });
    sil(pg, pan, [[0.02, 0.97], [0.18, 0.97], [0.14, 0.6], [0.1, 0.55], [0.12, 0.8]], { pal: 'dark', name: "窗簾(橙色)", lift: 0.06 });
    cell(pg, pan, [0.2, 0.6, 0.32, 0.72], { pal: 'dark', name: "牆上的鏡子", lift: 0.04 });
    sil(pg, pan, [[0.0, 0.02], [0.48, 0.02], [0.52, 0.3], [0.44, 0.4], [0.0, 0.42]], { pal: 'base', tone: 'hi', name: "桌子:堆起的藍色布料、盒子、珍珠與黃金", lift: 0.05 });
    for (const [u, v] of [[0.15, 0.42], [0.28, 0.43], [0.36, 0.41]]) disc(pg, pan, [u, v], 0.025, { pal: 'paper', name: "桌上的珍珠與金幣", lift: 0.09 });
    fig(pg, pan, [0.6, 0.02], 0.74, { flip: true, w: 0.95, pal: 'ink', name: "女子,身穿鑲毛皮邊的藍色外套", lift: 0.07, extra: [[[-0.1, 0.62], [-0.22, 0.58], [-0.21, 0.55], [-0.08, 0.57]]] });
    sil(pg, pan, circ([0.6, 0.7], 0.055, 0.035, 12), { pal: 'paper', name: "白帽與頭巾", lift: 0.12 });
    const jg = A('judgment', "一幅最後的審判", "她身後牆上的畫:基督審判靈魂");
    cell(jg, pan, [0.42, 0.55, 0.98, 0.97], { pal: 'blue', name: "最後的審判畫", lift: 0.04 });
    outline(jg, pan, [[0.42, 0.55], [0.98, 0.55], [0.98, 0.97], [0.42, 0.97]], { pal: 'ink', name: "它的黑色畫框", r: 0.02 });
    fig(jg, pan, [0.71, 0.82], 0.11, { pose: 'sit', pal: 'blue', tone: 'hi', name: "審判中的基督,雙臂高舉", lift: 0.06 });
    for (let i = 0; i < 5; i++) disc(jg, pan, [0.5 + 0.11 * i, 0.62 + 0.03 * (i % 2)], 0.02, { pal: 'blue', tone: 'hi', name: "上升與墜落的靈魂", lift: 0.06 });
    const bg = A('balance', "天平", "空的,保持水平,位於畫面中央");
    guide(bg, pan, [0.55, 0.05], [0.55, 0.97], { pal: 'red', name: "穿過天平與審判者基督的垂直線", r: 0.015, lift: 0.16 });
    const piv = new THREE.Group(); piv.position.copy(pan.P(0.47, 0.56, 0.3)); bg.add(piv);
    const bm = part(piv, box(0.6, 0.03, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "天平的橫樑" }); bm.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(bg, cyl(0.1, 0.03, 16), { pal: 'red', tone: 'hi', name: "秤盤(空的)" }); p.userData.home = null; return { p, sx }; });
    labels.push(mark('balance', () => pan.P(0.3, 0.5, 0.4)), mark("最後的審判", () => pan.P(0.7, 1.02, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'vermeer'), a = 0.25 * Math.sin(TAU * 3 * u) * (1 - smooth(0, 0.6, u)); piv.rotation.z = a; for (const { p, sx } of pans) { p.position.copy(piv.position).add(V(sx * 0.3 * Math.cos(a), sx * 0.3 * Math.sin(a) - 0.25, 0)); } });
  }

  // ---------- 3.1 Ruysch: fruit on a forest floor, insects crawling over it ----------
  {
    SC = 'ruysch';
    // Uffizi, about 89 × 79 cm: against a dark wood, a mossy bank piled with a split pomegranate, peaches, plums, bunches
    // of white and purple grapes, a cob of maize and ears of wheat rising at the left; butterflies, ants, a beetle
    const X = ST.ruysch;
    part(root, box(5, 3.6, 0.2, 0.02), { pal: 'dark', tone: 'lo', name: "畫作的深色背景", pos: [X, 2.1, -1.2] });
    part(root, box(5, 0.5, 2.2, 0.05), { pal: 'base', tone: 'mid', name: "森林地面(長滿青苔的壁架)", pos: [X, 0.25, 0] });
    const fg = A('fruit', "水果與穀物", "葡萄、桃子、裂開的石榴、麥子:成熟,即將腐壞");
    const fr = [[-1.5, 0.45, 0.3, "一顆桃子"], [-0.6, 0.38, 0.5, "一顆桃子"], [0.4, 0.5, 0.2, "一顆裂開的石榴"], [1.3, 0.35, 0.4, "一顆李子"], [0.0, 0.28, 0.85, "一顆李子"], [-1.0, 0.25, 0.9, "一顆無花果"]];
    for (const [x, r, z, nm] of fr) part(fg, new THREE.SphereGeometry(r, 20, 14), { pal: nm.startsWith('A pomegranate') ? 'dark' : 'paper', name: nm, pos: [X + x, 0.5 + r, z - 0.3] });
    part(fg, new THREE.SphereGeometry(0.42, 16, 10, 0, 1.2), { pal: 'ink', name: "石榴裡的籽", pos: [X + 0.4, 1.0, -0.06], rot: [0, 0.2, 0] });
    // two bunches of grapes, hanging over the front of the bank: berries packed into a cone
    for (const [cx, pal, nm] of [[-0.2, 'ink', "紫葡萄"], [0.95, 'paper', "白葡萄"]]) {
      const gs = []; for (let i = 0; i < 26; i++) { const t = i / 26, a = i * 2.4, rr = 0.32 * (1 - t); gs.push(new THREE.SphereGeometry(0.09, 10, 8).translate(X + cx + rr * Math.cos(a), 1.0 - 0.8 * t, 0.7 + rr * Math.sin(a))); }
      part(fg, merge(gs), { pal, name: nm });
    }
    part(fg, cyl(0.12, 1.2, 12, 0.09), { pal: 'base', name: "一根玉米穗", pos: [X - 1.9, 1.0, 0.2], rot: [0, 0, -0.5] });
    for (let i = 0; i < 6; i++) { const m = rod(fg, { r: 0.02, pal: 'dark', name: "麥穗" }); setRod(m, V(X - 1.7, 0.5, -0.4), V(X - 2.1 + 0.25 * i, 2.8 + 0.2 * Math.sin(i), -0.5)); part(fg, cyl(0.05, 0.3, 8), { pal: 'dark', name: "麥穗", pos: [X - 2.1 + 0.25 * i, 2.95 + 0.2 * Math.sin(i), -0.5], rot: [0, 0, 0.1 * (i - 2.5)] }); }
    for (let i = 0; i < 4; i++) part(fg, box(0.5, 0.02, 0.25, 0.01), { pal: 'base', name: "葉", pos: [X - 1.2 + 0.8 * i, 0.55, 0.85], rot: [0.3, i, 0] });
    const ig = A('insects', "昆蟲", "蝴蝶、螞蟻、甲蟲:對自然的細心研究,以及時間的流逝");
    const bugs = fr.slice(0, 4).map(([x, r, z], i) => { const d = dot(ig, { r: 0.06, pal: 'red', name: "昆蟲" }); d.userData.home = null; return { d, c: V(X + x, 0.5 + r, z - 0.3), r: r + 0.04, i }; });
    const fly = new THREE.Group(); ig.add(fly);
    for (const sx of [-1, 1]) part(fly, new THREE.CircleGeometry(0.18, 12).rotateX(-Math.PI / 2).scale(1, 1, 0.8), { pal: 'red', tone: 'hi', name: "蝴蝶", pos: [sx * 0.15, 0, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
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
    const cg = A('colonnade', "兩排柱廊", `${M.SABINA.columns} 根有凹槽的科林斯柱,取自舊建築(再利用構件,spolia)`);
    const zs = Array.from({ length: nc }, (_, i) => -L / 2 + 0.9 + i * (L - 1.5) / (nc - 1));
    for (const sx of [-1, 1]) for (const z of zs) column(cg, { at: [X + sx * nw / 2, 0, z], h: cH, r: 0.11, order: 'corinthian', name: "科林斯柱(再利用構件)" });
    const ng = A('nave', "中殿與高側窗", "高牆開有窗戶,從上方照亮中殿");
    // the nave wall: its underside a run of round arches springing from the column tops, the clerestory windows above
    const wall = () => { const s = new THREE.Shape(), a = -L / 2 + 0.3, b = L / 2; s.moveTo(a, H); s.lineTo(b, H); s.lineTo(b, cH);
      for (let i = nc - 1; i > 0; i--) { const z1 = zs[i], z0 = zs[i - 1], r = (z1 - z0) / 2 - 0.1; s.lineTo(z1 - 0.1, cH); for (let k = 0; k <= 8; k++) s.lineTo(z0 + 0.1 + r + r * Math.cos(Math.PI * k / 8), cH + r * Math.sin(Math.PI * k / 8)); }
      s.lineTo(a, cH); s.lineTo(a, H);
      for (let i = 0; i < 11; i++) s.holes.push(new THREE.Path(roundHead(-L / 2 + 1 + i * (L - 1.6) / 10, cH + 0.9, 0.4, H - 0.25).map(([x, y]) => new THREE.Vector2(x, y))));
      return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.1).rotateY(-Math.PI / 2); };
    for (const sx of [-1, 1]) part(ng, wall(), { pal: 'red', tone: 'mid', name: "中殿牆面:下方是拱廊,上方是高側窗", pos: [X + sx * nw / 2, 0, 0] });
    const ag = A('aisles', "側廊", "較低,覆以單坡屋頂");
    for (const sx of [-1, 1]) { part(ag, box(0.2, cH + 0.6, L - 0.6, 0.01), { pal: 'paper', tone: 'mid', name: "側廊的外牆(樸素的磚)", pos: [X + sx * (nw / 2 + aw), (cH + 0.6) / 2, 0.3], mat: sx > 0 ? shadeMat('paper', { opacity: 0.2 }) : undefined }); if (sx < 0) beam(ag, [X - nw / 2 - aw - 0.15, cH + 0.6], [X - nw / 2 - 0.1, cH + 1.3], { z: 0.3, w: L - 0.6, h: 0.08, pal: 'base', name: "單坡的側廊屋頂" }); }
    const apg = A('apse', "後殿", "在最遠端,祭壇所在之處");
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(apg, new THREE.CylinderGeometry(nw / 2, nw / 2, H - 0.6, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "後殿", pos: [X, (H - 0.6) / 2, -L / 2 + 0.3], mat: apm });
    part(apg, new THREE.SphereGeometry(nw / 2, 24, 10, Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "後殿上方的半圓頂", pos: [X, H - 0.6, -L / 2 + 0.3], mat: apm });
    for (let i = 0; i < 3; i++) { const a = Math.PI * (i + 1) / 4; part(apg, box(0.3, 0.8, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "後殿窗", pos: [X - (nw / 2 - 0.02) * Math.cos(a), 2.4, -L / 2 + 0.3 - (nw / 2 - 0.02) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    part(apg, box(nw + 2 * aw + 0.2, cH + 0.4, 1.2, 0.02), { pal: 'paper', name: "前廊(入口門廊;雕刻的木門)", pos: [X, (cH + 0.4) / 2, L / 2 + 0.9], mat: shadeMat('paper', { opacity: 0.35 }) });
    const rg = A('roof', "木構屋頂", "中殿上方的木桁架屋頂");
    const roof = gable(rg, { at: [X, H, 0.3], w: nw + 0.6, d: L - 0.6, h: 1, name: "木屋頂", ex: [0, 0, 0] }); roof.userData.home = null;
    const light = Array.from({ length: 4 }, (_, i) => { const r = rod(ng, { r: 0.04, pal: 'red', name: "來自高側窗的光" }); setRod(r, V(X - nw / 2, H - 0.8, -L / 2 + 1.4 + i * 2.4), V(X + 0.4, 0.05, -L / 2 + 1.4 + i * 2.4)); return r; });
    labels.push(mark('clerestory', () => V(X - nw / 2 - 0.4, H + 0.3, L / 2 - 1)), mark('colonnade', () => V(X + nw / 2, cH + 0.2, L / 2 + 0.2), 'axis'), mark('apse', () => V(X, H, -L / 2), 'axis'));
    ups.push(s => { roof.position.y = H + 2.5 * bump(0.15, 0.85, M.U(s, 'sabina'), 0.15); });
  }

  // ---------- 3.2 the Vienna Genesis: text above, picture below, Rebecca shown again and again along one path ----------
  {
    SC = 'genesis';
    // folio 7r, Rebecca and Eliezer at the Well: purple vellum, Greek uncials in silver across the top; below, on the
    // purple, the walled city of Nahor at the left, Rebecca walking down a colonnaded road with a jar on her shoulder,
    // the nymph of the spring lying by the water, Rebecca again giving Eliezer a drink, his ten camels at the right
    const X = ST.genesis, pan = easel(root, X, { w: 4, h: 3.6, name: "染成紫色的羊皮紙頁", pal: 'dark' });
    const pg = A('page', "《維也納創世記》的一頁", "上方是銀色的希臘文,下方是圖畫");
    for (let i = 0; i < 5; i++) cell(pg, pan, [0.06, 0.66 + i * 0.06, 0.94, 0.685 + i * 0.06], { pal: 'paper', tone: 'mid', name: "銀墨文字(創世記 24 章)", d: 0.01, lift: 0.04 });
    sil(pg, pan, [[0.03, 0.12], [0.2, 0.12], [0.2, 0.42], [0.17, 0.42], [0.17, 0.48], [0.13, 0.48], [0.13, 0.42], [0.1, 0.42], [0.1, 0.48], [0.06, 0.48], [0.06, 0.42], [0.03, 0.42]], { pal: 'paper', name: "拿鶴(Nahor)的城牆城市,城門敞開", lift: 0.04 });
    cell(pg, pan, [0.09, 0.12, 0.14, 0.26], { pal: 'ink', name: "城門", lift: 0.09, d: 0.01 });
    const path = [[0.15, 0.4], [0.3, 0.3], [0.45, 0.22], [0.65, 0.18]];
    for (let i = 0; i < 6; i++) { const u = 0.2 + 0.045 * i, v = 0.37 - 0.03 * i; sil(pg, pan, [[u, v], [u + 0.008, v], [u + 0.008, v + 0.09], [u, v + 0.09]], { pal: 'paper', name: "列柱大道", lift: 0.04 }); }
    for (let i = 0; i < 3; i++) guide(pg, pan, path[i], path[i + 1], { pal: 'paper', name: "利百加的路徑,一條有柱廊的路", r: 0.012, lift: 0.04 });
    fig(pg, pan, [0.33, 0.28], 0.18, { pal: 'paper', name: "利百加,肩上扛著水罐(再次出現)", lift: 0.06 });
    fig(pg, pan, [0.63, 0.16], 0.2, { pal: 'paper', name: "利百加,用她的水罐給以利以謝水喝", lift: 0.06 });
    fig(pg, pan, [0.7, 0.16], 0.21, { lean: -0.2, pal: 'base', name: "以利以謝,亞伯拉罕的僕人,正在喝水", lift: 0.06 });
    for (let i = 0; i < 5; i++) { const u = 0.76 + 0.045 * i, v = 0.14 + 0.05 * (i % 2); sil(pg, pan, [[u, v], [u + 0.005, v], [u + 0.008, v + 0.05], [u + 0.04, v + 0.05], [u + 0.045, v], [u + 0.05, v], [u + 0.05, v + 0.09], [u + 0.065, v + 0.12], [u + 0.07, v + 0.11], [u + 0.045, v + 0.08], [u + 0.035, v + 0.1], [u + 0.015, v + 0.1], [u, v + 0.07]], { pal: 'base', name: "以利以謝的十頭駱駝之一", lift: 0.05 }); }
    const ng = A('nymph', "泉水", "一位斜倚的寧芙,是水的古典擬人化");
    fig(ng, pan, [0.56, 0.08], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.15, pal: 'blue', name: "泉水寧芙,倚靠在她的水罐旁", lift: 0.06 });
    sil(ng, pan, [[0.38, 0.05], [0.6, 0.05], [0.58, 0.08], [0.4, 0.08]], { pal: 'blue', tone: 'mid', name: "泉水", lift: 0.04 });
    const rg = A('rebecca', "連續敘事", "一個人物,數個時刻,在同一幅畫中");
    const reb = dot(rg, { r: 0.1, pal: 'red', name: "利百加,從城中走向井邊" }); reb.userData.home = null;
    labels.push(mark("利百加", () => reb.position.clone().add(V(0, 0.35, 0))), mark('nymph', () => pan.P(0.47, 0.0, 0.3), 'axis'), mark('text', () => pan.P(1.03, 0.82, 0.2), 'axis'), mark('camels', () => pan.P(0.86, 0.32, 0.3), 'axis'));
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
    const ag = A('arches', "四個墩柱和四個大拱", "穹頂必須覆蓋的方形");
    for (let q = 0; q < 4; q++) { const a = arch(ag, { at: [0, 0, 0], w: 2 * s, h: y0 + s, t: 0.5, d: 0.6, name: "墩柱上的大拱" }); const ang = q * Math.PI / 2; a.position.set(X + s * Math.sin(ang), 0, s * Math.cos(ang)); a.rotation.y = ang; }
    // north and south: the tympanum walls, windows in the lunette over the gallery and aisle arcades
    const tymp = [...Array.from({ length: 5 }, (_, i) => roundHead(-1.6 + 0.8 * i, 0.15, 0.45, 1.5)), ...Array.from({ length: 7 }, (_, i) => roundHead(-1.8 + 0.6 * i, 1.9, 0.35, 2.9)),
      ...Array.from({ length: 7 }, (_, i) => roundHead(-1.5 + 0.5 * i, 3.4, 0.3, 4.2)), ...Array.from({ length: 5 }, (_, i) => roundHead(-0.9 + 0.45 * i, 4.5, 0.3, 5.2))];
    for (const sz of [-1, 1]) {
      pierced(ag, { at: [X, 0, sz * s], len: 2 * s - 0.02, h: y0 + s - 0.1, t: 0.2, along: 'x', holes: tymp, pal: 'base', name: "弓形牆:迴廊上方的窗與側廊拱廊" });
      for (const sx of [-1, 1]) part(ag, box(1.0, y0 + 0.6, 2.4, 0.03), { pal: 'paper', name: "扶壁墩(四座之一,位於外側)", pos: [X + sx * s, (y0 + 0.6) / 2, sz * (s + 1.6)] });
      part(ag, box(4 * s, y0 - 0.6, 2.2, 0.02), { pal: 'paper', name: "側廊與迴廊(北側與南側)", pos: [X, (y0 - 0.6) / 2, sz * (s + 1.6)], mat: shadeMat('paper', { opacity: 0.25 }) });
    }
    const pg = A('pendentives', "穹隅", "四個弧形三角:下方是方形,上方是圓形");
    const pend = pendentives(pg, { at: [X, y0, 0], s, pal: 'red', name: "帆拱" });
    const dg = A('dome', "穹頂", `寬約 ${M.HAGIA.d} 公尺,底部一圈有 ${M.HAGIA.windows} 扇窗戶`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * i / M.HAGIA.windows; part(dgrp, box(0.12, 0.45, 0.2, 0.01), { pal: 'paper', name: "窗戶之間的墩柱", pos: [X + s * Math.sin(a), y0 + s + 0.22, s * Math.cos(a)], rot: [0, a, 0] }); }
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * (i + 0.5) / M.HAGIA.windows; part(dgrp, box(0.1, 0.35, 0.16, 0.01), { pal: 'paper', name: "圓頂底部的扶壁", pos: [X + (s + 0.12) * Math.sin(a), y0 + s + 0.17, (s + 0.12) * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, y0 + s + 0.45, 0], r: s + 0.08, k: 0.8, name: "圓頂", open: true });
    const hg = A('halfdomes', 'Half-domes', "東西兩側,把空間拉長成長長的中殿");
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (const sx of [-1, 1]) {
      part(hg, new THREE.SphereGeometry(s, 28, 12, sx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "半圓頂", pos: [X + sx * s, y0, 0], mat: hm });
      // the exedrae: smaller half-domes on columns, opening off each half-dome on the diagonals (and the apse, east)
      for (const a of sx > 0 ? [-Math.PI / 4, 0, Math.PI / 4] : [-Math.PI / 4, Math.PI / 4]) {
        const cx = X + sx * (s + 0.82 * s * Math.cos(a)), cz = 0.82 * s * Math.sin(a), r = 0.42 * s, face = Math.atan2(sx * Math.cos(a), Math.sin(a));
        part(hg, new THREE.SphereGeometry(r, 18, 8, face - Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: a === 0 ? "後殿(東側)" : "半圓壁龕(exedra)", pos: [cx, y0 - 0.6, cz], mat: hm });
        part(hg, new THREE.CylinderGeometry(r, r, y0 - 0.6, 18, 1, true, face - Math.PI / 2, Math.PI), { pal: 'paper', name: a === 0 ? "後殿(東側)" : "半圓壁龕的牆,立於柱上", pos: [cx, (y0 - 0.6) / 2, cz], mat: hm });
      }
    }
    part(hg, box(1.6, y0 - 0.4, 4 * s + 0.6, 0.02), { pal: 'paper', name: "前廊(入口大廳,西側)", pos: [X - 2 * s - 1.4, (y0 - 0.4) / 2, 0], mat: shadeMat('paper', { opacity: 0.35 }) });
    const mg = A('minarets', "宣禮塔", `${M.HAGIA.mosque} 年鄂圖曼征服之後加建`);
    const mins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const g = new THREE.Group(); g.position.set(X + a * (2 * s + 1.4), 0, b * (s + 2.9)); mg.add(g); part(g, cyl(0.2, 7, 16), { pal: 'blue', name: "宣禮塔", pos: [0, 3.5, 0] }); part(g, cyl(0.3, 0.1, 16), { pal: 'blue', name: "宣禮塔陽台", pos: [0, 5.6, 0] }); part(g, new THREE.ConeGeometry(0.24, 0.9, 16), { pal: 'blue', name: "宣禮塔尖頂", pos: [0, 7.45, 0] }); return g; });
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
    ground(root, { at: [X, 0, -2.3], w: 11, d: 16.4, name: "禮拜大廳地面" });
    const ag = A('arches', "雙層拱", "下層為馬蹄形拱,上層為圓拱,紅磚與白石交替");
    const cgp = A('columns', "圓柱", `再利用的羅馬與西哥德時期柱身;至今仍有 ${M.CORDOBA.columns} 根`);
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
      const parts = [part(ag, merge(red), { pal: 'red', tone: 'mid', name: "紅磚拱石" }), part(ag, merge(white), { pal: 'paper', tone: 'mid', name: "白石拱石" }), part(cgp, merge(cols), { pal: 'paper', tone: 'mid', name: "柱子,以及其上承載上層拱的墩" })];
      for (const p of parts) p.userData.home = null;
      return { parts, z0, z1 };
    });
    // the Court of the Oranges in front (north): walled, planted in rows of orange trees, the hall open to it
    const crt = A('court', "橙樹院", "供小淨用的庭院;大殿的拱廊原本通向這裡");
    walls(crt, [[-nx * sp / 2, 1.7], [-nx * sp / 2, 5.2], [nx * sp / 2, 5.2], [nx * sp / 2, 1.7]], { at: [X, 0, 0], h: 0.9, t: 0.2, pal: 'paper', name: "庭院牆" });
    const trees = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = X - 2.9 + 1.16 * i, z = 2.4 + 1.1 * j; trees.push(cyl(0.04, 0.4, 6).translate(x, 0.2, z), new THREE.SphereGeometry(0.26, 10, 8).translate(x, 0.6, z)); }
    part(crt, merge(trees), { pal: 'base', name: "成排的橙樹" });
    part(crt, box(0.9, 0.06, 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "供小淨用的噴泉", pos: [X, 0.05, 3.5] });
    const mgp = A('mihrab', "米哈拉布", "基卜拉牆上的壁龕,在哈卡姆二世時期加建,飾有拜占庭鑲嵌畫");
    const zq = -(nz[3] - 1) * sp - 0.6;
    part(mgp, box(nx * sp, 2.7, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "基卜拉牆", pos: [X, 1.35, zq] });
    arch(mgp, { at: [X, 0, zq + 0.2], w: 0.8, h: 1.5, t: 0.2, d: 0.2, pal: 'blue', name: "米哈拉布" });
    labels.push(mark("雙層拱", () => V(X - 2.5, 3.3, 1.2)), mark('mihrab', () => V(X, 2.2, zq + 0.3), 'axis'), mark("基卜拉牆", () => V(X + 3.8, 3, zq), 'axis'));
    ups.push(s => { const u = M.U(s, 'cordoba'); stages.forEach((st, k) => { const v = k ? smooth(0.1 + 0.18 * k, 0.2 + 0.18 * k, u) * (1 - smooth(0.92, 0.98, u)) : 1; for (const p of st.parts) { p.visible = v > 0.01; p.scale.y = Math.max(v, 1e-3); } }); });
  }

  // ---------- 3.2 Donatello's David: contrapposto, hips and shoulders tilted against each other ----------
  {
    SC = 'david';
    // Bargello, 158 cm: a slender nude boy in a wide-brimmed shepherd's hat wreathed with laurel, long hair; weight on
    // the right leg, the left foot up on Goliath's severed head; left hand on the hip, a stone in it; the right hand
    // holding Goliath's huge sword, its tip on the ground; on a laurel-wreath base
    const g0 = turntable(root, ST.david), dg = A('david', W(69).title, `${W(69).artist} · 青銅,${M.DAVID.cm} 公分`);
    g0.add(dg);
    part(dg, new THREE.TorusGeometry(0.62, 0.1, 8, 28).rotateX(Math.PI / 2), { pal: 'base', name: "底座,一個月桂花環", pos: [0, 0.1, 0] });
    const m = mannequin(dg, { at: [0, 0.1, 0], s: 2.3, name: "《大衛》" });
    pose(m, { hip: 0.14, shoulder: -0.1, armR: 0.15, foreR: 0.25, head: -0.4, lean: 0.03 });
    // the free (left) leg lifted onto the head; the left arm bent, hand on the hip
    m.legs[1].hip.rotation.x = -0.45; m.legs[1].knee.rotation.x = 0.75; m.legs[1].hip.rotation.z = 0.12;
    m.arms[1].sh.rotation.set(0.15, 0, 0.75); m.arms[1].el.rotation.set(0, 0, -2.1);
    m.neck.rotation.x = 0.35;
    part(m.pelvis, box(0.75, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "臀部的線" }).userData.home = null;
    part(m.chest, box(0.85, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "肩膀的線", pos: [0, 0.48 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.SphereGeometry(0.115 * m.k, 16, 10).scale(1, 0.9, 1), { pal: 'paper', name: "長髮,垂到肩上", pos: [0, 0.12 * m.k, -0.02] }).userData.home = null;
    part(m.neck, cyl(0.3 * m.k, 0.03, 24), { pal: 'paper', name: "牧羊人的帽子,帽簷寬大", pos: [0, 0.22 * m.k, 0] }).userData.home = null;
    part(m.neck, cyl(0.1 * m.k, 0.12 * m.k, 16, 0.12 * m.k), { pal: 'paper', name: "牧羊人的帽子,纏著桂冠", pos: [0, 0.27 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.TorusGeometry(0.12 * m.k, 0.02, 6, 16).rotateX(Math.PI / 2), { pal: 'dark', name: "帽子周圍的月桂花環", pos: [0, 0.24 * m.k, 0] }).userData.home = null;
    const sw = new THREE.Group(); sw.position.set(0, -0.3 * m.k, 0); sw.rotation.x = -0.25; m.arms[0].el.add(sw);
    part(sw, box(0.06, 1.0, 0.1, 0.01), { pal: 'dark', name: "歌利亞的劍(劍身)", pos: [0, -0.45, 0.02] }).userData.home = null;
    part(sw, box(0.3, 0.05, 0.06, 0.01), { pal: 'dark', name: "歌利亞的劍(劍柄)", pos: [0, 0.07, 0] }).userData.home = null;
    const gg = A('goliath', "歌利亞的頭", "在大衛腳下,頭盔的一片翼沿著他的腿向上");
    g0.add(gg);
    part(gg, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'blue', name: "歌利亞的頭", pos: [0.18, 0.38, 0.32] });
    part(gg, new THREE.SphereGeometry(0.26, 18, 10, 0, TAU, 0, Math.PI / 2), { pal: 'blue', name: "歌利亞的頭盔", pos: [0.18, 0.44, 0.28] });
    part(gg, box(0.04, 0.7, 0.18, 0.01), { pal: 'blue', name: "頭盔的翼,擦過大衛的腿", pos: [0.2, 0.85, 0.12], rot: [0.2, 0, -0.1] });
    labels.push(mark('hips', () => m.pelvis.getWorldPosition(T1).add(V(0.7, 0, 0))), mark('shoulders', () => m.chest.getWorldPosition(T2).add(V(0.7, 0.55, 0))), mark("歌利亞", () => V(ST.david + 0.9, 0.5, 0.4), 'axis'));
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
    ground(root, { at: [X + 1.5, 0, 0], w: 12, d: 5, name: "街道" });
    const fg = A('facade', "立面", "平滑的石材與刻出的接縫、拱窗、厚重的檐口");
    const og = A('orders', "壁柱", "下層為托斯卡尼式,中層為阿伯提自行設計的柱頭,上層為科林斯式");
    const bifora = new THREE.ExtrudeGeometry(new THREE.Shape(roundHead(0, 0, 0.44, 0.95).map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.05, bevelEnabled: false, curveSegments: 6 });
    const st = ['doric', 'ionic', 'corinthian'].map((order, k) => {
      const all = [part(fg, box(fw, sh, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "牆面(石材,刻有接縫線)", pos: [X, k * sh + sh / 2, 0] })];
      for (let j = 1; j < 5; j++) all.push(part(fg, box(fw - 0.02, 0.012, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "刻線接縫", pos: [X, k * sh + j * sh / 5, 0.16] }));
      const pil = Array.from({ length: 8 }, (_, i) => column(og, { at: [X - fw / 2 + 0.2 + i * bw, k * sh, 0.18], h: sh - 0.2, r: 0.07, order, pal: 'red', name: `壁柱(${["托斯卡尼式", "阿伯提自創的柱頭", "科林斯式"][k]})` }));
      for (let i = 0; i < 7; i++) {
        const cx = X - fw / 2 + 0.2 + (i + 0.5) * bw;
        if (!k) { if (i === 1 || i === 5) all.push(part(fg, box(0.4, 1.15, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "門,上方是平直的門楣", pos: [cx, 0.58, 0.17] })); else all.push(part(fg, box(0.22, 0.22, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "小方窗,開在高處", pos: [cx, 1.35, 0.17] })); }
        else { all.push(part(fg, bifora, { pal: 'dark', tone: 'lo', name: "雙拱窗(bifora):被一分為二的拱形窗", pos: [cx, k * sh + 0.45, 0.15] })); all.push(part(fg, box(0.03, 0.55, 0.03, 0.005), { pal: 'paper', name: "分隔窗戶的小柱", pos: [cx, k * sh + 0.72, 0.22] })); }
      }
      all.push(part(fg, box(fw + 0.1, 0.12, 0.4, 0.01), { pal: 'base', name: "檐部(飾帶上有魯切萊家族的帆形徽記)", pos: [X, (k + 1) * sh - 0.06, 0.05] }));
      for (const p of all) { p.userData.home = null; p.userData.y0 = p.position.y; } for (const c of pil) c.traverse(o => o.userData && (o.userData.home = null));
      return { all, pil, k };
    });
    const cor = part(fg, box(fw + 0.5, 0.3, 0.7, 0.02), { pal: 'paper', name: "檐口", pos: [X, 3 * sh + 0.15, 0.15] }); cor.userData.home = null;
    part(fg, box(fw, 0.25, 0.35, 0.01), { pal: 'base', name: "沿街的石長凳(panca),椅背為網狀砌石(opus reticulatum)", pos: [X, 0.12, 0.45] });
    const cg = A('colosseum', "羅馬競技場的疊柱式", "古代範本:拱門由托斯卡尼式、愛奧尼亞式、科林斯式柱式框住");
    for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) arch(cg, { at: [X + fw / 2 + 1.5 + i * 1.1, k * 1.3, 0], w: 0.7, h: 1.1, t: 0.2, d: 0.3, pal: 'blue', name: "羅馬競技場拱廊(羅馬,80 CE)" });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) part(cg, box(0.1, 1.1, 0.06, 0.01), { pal: 'blue', name: `羅馬競技場半圓柱(${["托斯卡尼式", "愛奧尼亞式", "科林斯式"][k]})`, pos: [X + fw / 2 + 0.95 + i * 1.1, k * 1.3 + 0.55, 0.18] });
    part(cg, box(2.4, 0.9, 0.3, 0.01), { pal: 'blue', name: "羅馬競技場頂層,有科林斯式壁柱", pos: [X + fw / 2 + 2.05, 4.35, 0] });
    labels.push(mark("科林斯式", () => V(X - fw / 2 - 0.9, 2.5 * sh, 0.3), 'axis'), mark("阿伯提的柱頭", () => V(X - fw / 2 - 0.9, 1.5 * sh, 0.3), 'axis'), mark("托斯卡尼式", () => V(X - fw / 2 - 0.9, 0.5 * sh, 0.3), 'axis'), mark("羅馬競技場", () => V(X + fw / 2 + 2, 5.2, 0)));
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
    const pan = easel(root, X, { w: 3.6, h: 4, z: -1.2, name: "版畫(森林,人物後方一片幽暗)" });
    cell(root, pan, [0.03, 0.03, 0.97, 0.97], { pal: 'ink', tone: 'lo', name: "幽暗的森林背景", d: 0.01, lift: 0.04 });
    sil(root, pan, [[0.86, 0.3], [0.97, 0.3], [0.97, 0.8], [0.92, 0.85], [0.88, 0.7]], { pal: 'dark', name: "一座峭壁,頂上有一隻山羊", lift: 0.06 });
    const fg = A('figures', "《亞當與夏娃》", "比例取自古代雕像的理想比例,每一根頭髮都有北方式的細節");
    const ad = mannequin(fg, { at: [X - 0.75, 0.3, 0], s: 2.6, name: "亞當" }), ev = mannequin(fg, { at: [X + 0.75, 0.3, 0], s: 2.45, name: "夏娃" });
    part(fg, cyl(0.12, 3.3, 12, 0.16), { pal: 'dark', name: "知識樹(一棵無花果樹)", pos: [X, 1.95, -0.3] });
    part(fg, new THREE.TorusGeometry(0.16, 0.04, 6, 16).rotateX(Math.PI / 2), { pal: 'ink', name: "蛇,盤繞在樹上", pos: [X, 2.6, -0.3] });
    part(fg, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', name: "無花果,從蛇傳到夏娃手中", pos: [X + 0.35, 2.75, -0.1] });
    const br = rod(fg, { r: 0.025, pal: 'dark', name: "亞當手中的花楸枝(生命樹)" }); setRod(br, V(X - 1.3, 1.9, 0.1), V(X - 1.6, 3.6, -0.2));
    part(fg, box(0.42, 0.26, 0.03, 0.01), { pal: 'paper', name: "牌子:「ALBERTUS DURER NORICUS FACIEBAT 1504」", pos: [X - 1.55, 3.0, -0.15] });
    part(fg, box(0.12, 0.2, 0.1, 0.03), { pal: 'dark', name: "樹枝上的一隻鸚鵡", pos: [X - 1.58, 3.5, -0.1] });
    const gg = A('grid', "經過測量的比例", "以一套比例系統安排身體");
    for (let i = 0; i <= 8; i++) { const r = rod(gg, { r: 0.012, pal: 'red', name: "比例線" }); setRod(r, V(X - 1.6, 0.3 + 2.6 * i / 8, 0.25), V(X + 1.6, 0.3 + 2.6 * i / 8, 0.25)); }
    const hg = A('humours', "四種體液", "貓、兔、麋鹿與牛:膽汁質、多血質、憂鬱質、黏液質");
    const beast = (x, z, w, h, d, nm, horn) => { const g = new THREE.Group(); g.position.set(X + x, 0.3, z); hg.add(g); part(g, box(w, h, d, 0.04), { pal: 'blue', name: nm, pos: [0, h / 2 + 0.06, 0] }); part(g, box(w * 0.35, h * 0.55, d * 0.45, 0.03), { pal: 'blue', name: nm, pos: [w * 0.55, h * 0.9, 0] }); if (horn) for (const sz of [-1, 1]) part(g, box(0.04, horn, 0.04, 0.01), { pal: 'blue', name: nm, pos: [w * 0.55, h * 1.1 + horn / 2, sz * d * 0.25] }); return g; };
    beast(0.2, 0.7, 0.4, 0.2, 0.18, "貓(膽汁質),伺機撲向老鼠");
    part(hg, box(0.1, 0.06, 0.06, 0.02), { pal: 'blue', name: "老鼠(亞當的獵物,也是魔鬼的)", pos: [X - 0.4, 0.34, 0.75] });
    beast(-1.25, 0.2, 0.3, 0.18, 0.15, "兔(多血質)");
    beast(-1.7, -0.7, 0.6, 0.5, 0.25, "麋鹿(憂鬱質)", 0.35);
    beast(1.55, -0.7, 0.7, 0.45, 0.3, "牛(黏液質)", 0.15);
    labels.push(mark("亞當", () => V(X - 0.75, 3.3, 0), 'axis'), mark("夏娃", () => V(X + 0.75, 3.2, 0), 'axis'), mark("比例線", () => V(X + 2.3, 2.9, 0.25)), mark('humours', () => V(X + 2.1, 0.5, 0.9), 'axis'), mark('tablet', () => V(X - 1.55, 3.35, -0.1), 'axis'));
    ups.push(s => { const k = sweep(M.U(s, 'durer')); pose(ad, { hip: -0.12, shoulder: 0.08, armR: 0.3 + 0.9 * k, foreR: 0.3, armL: 0.6, foreL: 0.7, head: 0.3 }); pose(ev, { hip: 0.12, shoulder: -0.08, armL: 0.3 + 0.8 * k, foreL: 0.5, armR: 0.2, foreR: 0.8, head: -0.3 }); });
  }

  // ---------- 3.2 the Mosque of Selim II: one dome on eight piers, four slender minarets at true scale ----------
  {
    SC = 'selim';
    // Edirne, 1568–1575: a square prayer hall, the dome 31.28 m across on eight piers, small half-domes (exedrae) in the
    // four corners of the octagon, eight buttress turrets round the dome's foot; a porticoed courtyard on the north side
    // with a fountain; the four minarets at the corners of the hall, about 71 m, each with three balconies
    const X = ST.selim, R = 3.2, hp = 3.6, k = 2 * R / M.SELIM.d;
    ground(root, { at: [X, 0, 2.5], w: 16, d: 19, name: "庭院與地面" });
    const pg = A('piers', `${M.SELIM.piers} piers`, "由八個支撐構成的八邊形:下方的空間朝四面八方敞開");
    for (let i = 0; i < M.SELIM.piers; i++) { const a = TAU * i / M.SELIM.piers; part(pg, box(0.5, hp, 0.5, 0.03), { pal: 'paper', name: "墩柱", pos: [X + R * Math.sin(a), hp / 2, R * Math.cos(a)], rot: [0, a, 0] }); }
    part(pg, new THREE.TorusGeometry(R, 0.16, 8, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "承載圓頂的拱圈", pos: [X, hp, 0] });
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (let i = 0; i < 4; i++) { const a = TAU * (i + 0.5) / 4; part(pg, new THREE.SphereGeometry(1.4, 16, 8, a - Math.PI / 2 + Math.PI, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "半圓壁龕(exedra):八角形一角上的半圓頂", pos: [X + (R + 0.4) * Math.sin(a), hp - 0.9, (R + 0.4) * Math.cos(a)], mat: hm }); }
    const wm = shadeMat('paper', { opacity: 0.18 });
    for (const [x, z, w, d] of [[0, -4.4, 8.8, 0.2], [-4.4, 0, 0.2, 8.8], [4.4, 0, 0.2, 8.8]]) part(pg, box(w, hp - 0.6, d, 0.01), { pal: 'paper', name: "外牆,開有窗戶", pos: [X + x, (hp - 0.6) / 2, z], mat: wm });
    const dg = A('dome', "穹頂", `寬 ${M.SELIM.d} 公尺,是希南對聖索菲亞大教堂的回應`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    part(dgrp, new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.6, 40, 1, true), { pal: 'red', name: "鼓座,一圈窗戶環繞", pos: [X, hp + 0.4, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(dgrp, cyl(0.28, 1.4, 12), { pal: 'red', name: "扶壁塔樓(其重量抵住圓頂的側推力)", pos: [X + (R + 0.4) * Math.sin(a), hp + 0.6, (R + 0.4) * Math.cos(a)] }); part(dgrp, new THREE.ConeGeometry(0.3, 0.6, 12), { pal: 'red', name: "塔樓頂蓋", pos: [X + (R + 0.4) * Math.sin(a), hp + 1.6, (R + 0.4) * Math.cos(a)] }); }
    dome(dgrp, { at: [X, hp + 0.7, 0], r: R, k: 0.8, pal: 'red', name: "圓頂", open: true });
    part(dgrp, cyl(0.12, 0.6, 8), { pal: 'red', name: "頂飾", pos: [X, hp + 0.7 + 0.8 * R + 0.3, 0] });
    const fg = A('platform', "宣禮員平台", "位於圓頂中央下方,其下有一座噴泉");
    part(fg, box(1.4, 0.9, 1.4, 0.03), { pal: 'blue', name: "宣禮員平台(müezzin mahfili)", pos: [X, 0.45, 0] });
    for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) part(fg, cyl(0.06, 0.9, 8), { pal: 'blue', name: "平台柱", pos: [X + dx, 0.45, dz] });
    part(fg, cyl(0.25, 0.3, 12), { pal: 'blue', name: "平台下方的小噴泉", pos: [X, 0.15, 0] });
    // the courtyard: a portico of small domes on three sides, the şadırvan (ablution fountain) in the middle
    const cg = A('court', "庭院", "小圓頂列柱廊環繞著供小淨用的噴泉");
    const cd = [];
    for (let i = 0; i < 5; i++) for (const [x, z] of [[-3.6 + 1.8 * i, 11], [-4.4, 5.2 + 1.45 * i], [4.4, 5.2 + 1.45 * i]]) { if (i === 4 && Math.abs(x) > 4) continue; cd.push(new THREE.SphereGeometry(0.6, 12, 6, 0, TAU, 0, Math.PI / 2).translate(X + x, 1.4, z), box(1.4, 1.4, 1.2, 0.01).translate(X + x, 0.7, z)); }
    part(cg, merge(cd), { pal: 'paper', name: "小圓頂列柱廊" });
    part(cg, cyl(0.8, 0.6, 12), { pal: 'base', name: "Şadırvan(小淨噴泉)", pos: [X, 0.3, 7.6] });
    const mg = A('minarets', `${M.SELIM.minarets} minarets`, `高約 ${M.SELIM.mh} 公尺,各有三層陽台`);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const H = M.SELIM.mh * k; part(mg, cyl(0.22, H, 16, 0.18), { pal: 'paper', name: "宣禮塔", pos: [X + a * 4.8, H / 2, b * 4.8] }); part(mg, new THREE.ConeGeometry(0.22, 1.2, 16), { pal: 'dark', name: "鉛皮覆蓋的錐頂", pos: [X + a * 4.8, H + 0.6, b * 4.8] }); for (let j = 1; j <= 3; j++) part(mg, cyl(0.36, 0.1, 16), { pal: 'paper', name: "陽台", pos: [X + a * 4.8, H * (0.5 + 0.13 * j), b * 4.8] }); }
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
    const X = ST.angel, src = easel(root, X - 2.2, { w: 1.6, h: 2.2, z: -1, name: "荷蘭的火槍操練版畫(姿勢的來源)", pal: 'board' });
    const sg = A('source', "波源", "荷蘭印行的操練手冊提供了這些姿勢");
    cell(sg, src, [0.05, 0.05, 0.95, 0.95], { pal: 'base', tone: 'lo', name: "雕版印刷紙頁", d: 0.01, lift: 0.04 });
    fig(sg, src, [0.5, 0.08], 0.8, { w: 0.8, pal: 'blue', name: "火槍手(版畫),姿勢相同", lift: 0.06, extra: [[[-0.15, 1.0], [0.25, 1.0], [0.18, 1.05], [-0.1, 1.05]]] });
    const pan = easel(root, X + 0.6, { w: 2.2, h: 3.1, name: "畫布(畫布油畫)" });
    const ag = A('angel', "天使阿西耶爾・蒂莫・戴(Asiel Timor Dei)", "羽毛帽、蕾絲、刺繡外套:一位宮廷貴族");
    cell(ag, pan, [0.03, 0.03, 0.97, 0.16], { pal: 'base', tone: 'mid', name: "地面,低低的地平線", lift: 0.04, d: 0.02 });
    for (const [u, v] of [[0.15, 0.85], [0.82, 0.78], [0.3, 0.66]]) sil(ag, pan, circ([u, v], 0.12, 0.04, 12), { pal: 'base', tone: 'mid', name: "雲", lift: 0.04, d: 0.02 });
    sil(ag, pan, [[0.45, 0.6], [0.12, 0.84], [0.06, 0.7], [0.3, 0.5]], { pal: 'base', name: "翅膀(左)", lift: 0.05 });
    sil(ag, pan, [[0.55, 0.6], [0.88, 0.84], [0.94, 0.7], [0.7, 0.5]], { pal: 'base', name: "翅膀(右)", lift: 0.05 });
    fig(ag, pan, [0.5, 0.1], 0.74, { w: 1.25, pal: 'dark', name: "天使:刺繡外套在馬褲與長襪上展開", lift: 0.07 });
    sil(ag, pan, [[0.42, 0.7], [0.58, 0.7], [0.56, 0.73], [0.44, 0.73]], { pal: 'paper', name: "蕾絲領", lift: 0.12 });
    sil(ag, pan, [[0.36, 0.83], [0.64, 0.83], [0.6, 0.86], [0.4, 0.86]], { pal: 'ink', name: "寬邊帽", lift: 0.12 });
    sil(ag, pan, [[0.42, 0.85], [0.38, 0.97], [0.5, 0.9], [0.6, 0.98], [0.58, 0.85]], { pal: 'dark', name: "帽上堆起的羽飾", lift: 0.12 });
    cell(ag, pan, [0.2, 0.03, 0.8, 0.08], { pal: 'paper', name: "銘文:「ASIEL TIMOR DEI」(敬畏上帝)", lift: 0.08, d: 0.02 });
    const qg = A('arquebus', "火繩槍", "火繩槍:天上的士兵與國王的軍隊配備相同");
    const gun = guide(qg, pan, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "火繩槍(火繩式槍)", r: 0.04, lift: 0.18 });
    const gun2 = guide(qg, src, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "版畫中的同一支火槍", r: 0.03, lift: 0.14 });
    labels.push(mark('arquebus', () => pan.P(0.85, 0.82, 0.3)), mark("操練手冊的出處", () => src.P(0.5, 1.1, 0.2), 'axis'), mark("ASIEL TIMOR DEI", () => pan.P(0.5, -0.05, 0.2), 'tick'));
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
    const og = A('ambulatory', "環形迴廊與樓廊", "環繞核心的八角形步道,上方為女性專用樓廊");
    const outer = oct(r2).filter(([x, z]) => !(z < -1 && Math.abs(x) < 1.8));
    walls(og, outer.slice(0, outer.length), { at: [X, 0, 0], h: 2.6, pal: 'paper', name: "外牆(磚造)" });
    walls(og, oct(3.2), { at: [X, 1.8, 0], h: 0.1, t: 1.8, pal: 'base', name: "樓廊地面(matroneum)" });
    const cg = A('core', "圓頂核心", "八根墩柱,圓頂架在鼓座上");
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(cg, box(0.4, 3.6, 0.4, 0.02), { pal: 'paper', name: "墩柱", pos: [X + r1 * Math.cos(a), 1.8, r1 * Math.sin(a)], rot: [0, -a, 0] }); }
    // the seven exedrae: half-cylinders bulging out between the piers, three columns in each of their two storeys
    const em = shadeMat('paper', { opacity: 0.55 }).clone(); em.side = THREE.DoubleSide; const ecol = [];
    for (let i = 0; i < 8; i++) {
      if (i === 6) continue;
      const a = TAU * i / 8, c = r1 * Math.cos(Math.PI / 8), r = r1 * Math.sin(Math.PI / 8) - 0.15;
      part(cg, new THREE.CylinderGeometry(r, r, 3.4, 16, 1, true, Math.PI / 2 - a - Math.PI / 2, Math.PI), { pal: 'paper', name: "半圓壁龕(exedra):弧形列柱屏,兩層", pos: [X + c * Math.cos(a), 1.7, c * Math.sin(a)], mat: em });
      for (const y of [0.85, 2.65]) for (const t of [-0.6, 0, 0.6]) { const b = a + t; ecol.push(cyl(0.05, y < 1 ? 1.7 : 1.3, 8).translate(X + c * Math.cos(a) + r * Math.cos(b), y, c * Math.sin(a) + r * Math.sin(b))); }
    }
    part(cg, merge(ecol), { pal: 'paper', name: "半圓壁龕的柱(雕刻籃式柱頭)" });
    const dgrp = new THREE.Group(); cg.add(dgrp);
    part(dgrp, cyl(r1 + 0.2, 1, 8).rotateY(Math.PI / 8), { pal: 'paper', name: "八角形鼓座,開有窗戶", pos: [X, 4.1, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.5, 0.6, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "鼓座窗", pos: [X + (r1 + 0.15) * Math.cos(a), 4.1, (r1 + 0.15) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    dome(dgrp, { at: [X, 4.6, 0], r: r1, k: 0.75, name: "圓頂(以輕質陶管砌成)" });
    part(dgrp, new THREE.ConeGeometry(r1 + 0.45, 1.3, 8).rotateY(Math.PI / 8), { pal: 'base', name: "鼓座上的瓦片金字塔形屋頂", pos: [X, 5.25, 0], mat: shadeMat('base', { opacity: 0.3 }) });
    const mg = A('mosaics', "查士丁尼與狄奧多拉", "兩幅鑲嵌畫在後殿兩側相對");
    for (const sx of [-1, 1]) { part(root, box(0.2, 3, 2.4, 0.01), { pal: 'paper', name: "聖壇牆", pos: [X + sx * 1.6, 1.5, -r2 - 0.6] }); part(mg, box(0.06, 1.3, 1.8, 0.01), { pal: 'red', name: sx < 0 ? "查士丁尼與他的朝臣,捧著聖餐用的麵包(鑲嵌畫)" : "狄奧多拉與她的侍從,捧著酒(鑲嵌畫)", pos: [X + sx * 1.47, 1.8, -r2 - 0.6] }); }
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(root, new THREE.CylinderGeometry(1.6, 1.6, 3, 20, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "後殿(其半圓頂中,基督立於球體上)", pos: [X, 1.5, -r2 - 1.8], mat: apm });
    part(root, new THREE.CylinderGeometry(1.8, 1.8, 3, 6, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "後殿,外側呈多邊形", pos: [X, 1.5, -r2 - 1.8], mat: shadeMat('paper', { opacity: 0.3 }) });
    const ng = A('narthex', "前廊", "入口門廊,與中軸線斜向相交");
    const nx = new THREE.Group(); nx.position.set(X + 0.8, 0, r2 + 1.0); nx.rotation.y = 0.4; ng.add(nx);
    part(nx, box(4.4, 2.2, 1.2, 0.02), { pal: 'blue', name: "前廊(歪斜設置)", pos: [0, 1.1, 0] });
    for (const sx of [-1, 1]) part(nx, cyl(0.5, 3.4, 16), { pal: 'blue', name: "圓形樓梯塔", pos: [sx * 2.5, 1.7, 0] });
    labels.push(mark("查士丁尼", () => V(X - 1.5, 3.0, -r2 - 0.6)), mark("狄奧多拉", () => V(X + 1.5, 3.0, -r2 - 0.6)), mark('narthex', () => V(X + 1.6, 3.6, r2 + 1.2), 'axis'), mark('ambulatory', () => V(X - r2, 3, 0), 'axis'), mark('exedra', () => V(X + 2.3, 3.7, 0), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'vitale'), 0.15); });
  }

  // ---------- 3.3 the Merovingian fibulae: a pair of brooches, garnets set in cells of gold ----------
  {
    SC = 'fibulae';
    // Musée d'Archéologie nationale, each about 10 cm long: a semicircular head plate edged with loops, a high bow, a
    // long foot plate tapering to an animal head; garnets in rows of gold cells down the foot and fanning across the
    // head, filigree between; the pair mirror each other
    const g0 = turntable(root, ST.fibulae, { r: 2 });
    const fg = A('fibulae', "一對環形扣針", "鎏銀、金屬絲細工:用來扣住衣物的胸針");
    const gg = A('garnets', "石榴石", "切割過的寶石嵌在小格中(景泰藍工藝,cloisonné)");
    g0.add(fg, gg);
    const foot = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.28, 0], [0.28, 0], [0.2, 1.5], [0.08, 1.75], [-0.08, 1.75], [-0.2, 1.5]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.1, bevelEnabled: false }).rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(sx * 0.7, 0.15, 0); g.rotation.y = sx * 0.12; fg.add(g);
      const g2 = new THREE.Group(); g2.position.copy(g.position); g2.rotation.copy(g.rotation); gg.add(g2);
      part(g, new THREE.CylinderGeometry(0.55, 0.55, 0.12, 24, 1, false, -Math.PI / 2, Math.PI), { pal: 'paper', name: "頭板(半圓形)", pos: [0, 0, -1] });
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 7; part(g, new THREE.TorusGeometry(0.08, 0.03, 8, 14).rotateX(Math.PI / 2), { pal: 'paper', name: "環繞頭板的環圈", pos: [0.62 * Math.sin(a), 0, -1 - 0.62 * Math.cos(a)] }); }
      part(g, new THREE.TorusGeometry(0.3, 0.09, 8, 16, Math.PI).rotateY(Math.PI / 2), { pal: 'paper', name: "弓部(呈拱形,別針在其下方)", pos: [0, 0, -0.68] });
      part(g, foot, { pal: 'paper', name: "足板,逐漸收細", pos: [0, 0.05, -0.38] });
      part(g, new THREE.ConeGeometry(0.16, 0.4, 4).rotateX(Math.PI / 2), { pal: 'paper', name: "尖端的動物頭", pos: [0, 0, 1.55] });
      for (let i = 0; i < 2; i++) part(g, box(0.035, 0.02, 1.4, 0.005), { pal: 'dark', name: "金銀絲細工(扭絞的金線)", pos: [(i ? 1 : -1) * 0.17, 0.08, 0.35], rot: [0, (i ? -1 : 1) * 0.05, 0] });
      // garnets: lozenges down the foot, a fan of cells on the head plate, one in the animal's eye
      for (let i = 0; i < 5; i++) part(g2, new THREE.CylinderGeometry(0.1, 0.1, 0.06, 4), { pal: 'red', tone: 'hi', name: "金格中的石榴石(菱形)", pos: [0, 0.09, -0.2 + 0.32 * i] });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 5; part(g2, box(0.08, 0.06, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "格中的石榴石,向外呈扇形展開", pos: [0.32 * Math.sin(a), 0.08, -1 - 0.32 * Math.cos(a)], rot: [0, a, 0] }); }
      part(g2, cyl(0.06, 0.06, 6), { pal: 'red', tone: 'hi', name: "石榴石:動物的眼睛", pos: [0, 0.09, 1.45] });
    }
    labels.push(mark('garnets', () => V(ST.fibulae, 1.2, 0.5)), mark("頭板", () => V(ST.fibulae - 2, 0.6, -1), 'axis'), mark("足板", () => V(ST.fibulae + 2, 0.6, 0.8), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'fibulae'); });
  }

  // ---------- 3.3 the Lindisfarne Gospels: a cross laid over a carpet of interlace ----------
  {
    SC = 'lindisfarne';
    // the cross-carpet page before Matthew (f. 26v), about 34 × 25 cm: a framed field of knotted birds and dogs, over it a
    // cross outlined in red with a ring at its crossing and widened ends; a border of interlace round the whole
    const X = ST.lindisfarne, pan = easel(root, X, { w: 3, h: 4.2, name: "犢皮紙頁面" });
    const ig = A('interlace', "交織紋", "緞帶、鳥與狗相互上下交纏打結");
    cell(ig, pan, [0.08, 0.06, 0.92, 0.94], { pal: 'base', name: "交織紋地毯頁", d: 0.02, lift: 0.04 });
    outline(ig, pan, [[0.06, 0.04], [0.94, 0.04], [0.94, 0.96], [0.06, 0.96]], { pal: 'ink', name: "門框", r: 0.02, lift: 0.08 });
    outline(ig, pan, [[0.1, 0.08], [0.9, 0.08], [0.9, 0.92], [0.1, 0.92]], { pal: 'ink', name: "門框", r: 0.012, lift: 0.08 });
    for (let i = -6; i <= 6; i++) { const c = i * 0.12; guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.max(0.08, 0.08 - c)], [Math.min(0.9, 0.9 + c), Math.min(0.92, 0.92 - c)], { pal: 'blue', name: "交織紋緞帶", r: 0.012, lift: 0.08 }); guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.min(0.92, 0.92 + c)], [Math.min(0.9, 0.9 + c), Math.max(0.08, 0.08 + c)], { pal: 'blue', name: "交織紋緞帶", r: 0.012, lift: 0.08 }); }
    for (const [u, v] of [[0.25, 0.3], [0.75, 0.3], [0.25, 0.86], [0.75, 0.86]]) sil(ig, pan, [[u - 0.06, v - 0.02], [u + 0.05, v - 0.03], [u + 0.07, v + 0.02], [u + 0.03, v + 0.04], [u - 0.02, v + 0.01], [u - 0.07, v + 0.03]], { pal: 'dark', name: "一隻鳥,頸部打結,融入交織紋中", lift: 0.1 });
    const cg = A('cross', "十字架", "十字架的輪廓疊在交織紋上:地毯頁");
    const a = 0.1, b = 0.075, e = 0.04, P = [[0.5 - a - e, 0.86], [0.5 + a + e, 0.86], [0.5 + a, 0.8], [0.5 + a, 0.6 + b], [0.82, 0.6 + b], [0.86, 0.6 + b + e], [0.86, 0.6 - b - e], [0.82, 0.6 - b], [0.5 + a, 0.6 - b], [0.5 + a, 0.2], [0.5 + a + e, 0.14], [0.5 - a - e, 0.14], [0.5 - a, 0.2], [0.5 - a, 0.6 - b], [0.18, 0.6 - b], [0.14, 0.6 - b - e], [0.14, 0.6 + b + e], [0.18, 0.6 + b], [0.5 - a, 0.6 + b], [0.5 - a, 0.8]];
    sil(cg, pan, P, { pal: 'paper', tone: 'mid', name: "十字,內部填滿它自己的交織紋", lift: 0.1, d: 0.02 });
    outline(cg, pan, P, { pal: 'red', name: "十字的輪廓(紅點,如同手抄本中所示)", r: 0.035, lift: 0.14 });
    ring(cg, pan, [0.5, 0.6], 0.07, 0.05, { pal: 'red', name: "交叉處的環", r: 0.025, lift: 0.14 }, 16);
    const bead = dot(ig, { r: 0.08, pal: 'blue', name: "追隨一條緞帶" }); bead.userData.home = null;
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
    const pg = A('pyxis', W(57).title, "取自一段象牙雕刻而成");
    g0.add(pg);
    part(pg, cyl(0.9, 1.6, 40), { pal: 'paper', name: "象牙器身", pos: [0, 0.8, 0] });
    for (const y of [0.06, 1.54]) part(pg, new THREE.TorusGeometry(0.91, 0.04, 6, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "線腳邊緣", pos: [0, y, 0] });
    const leaf = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const a = TAU * (i + 0.5) / 4 + (j - 1) * 0.18, y = 0.35 + 0.45 * j; leaf.push(new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.6, 0.5).translate(0.91 * Math.sin(a), y, 0.91 * Math.cos(a))); }
    part(pg, merge(leaf), { pal: 'base', name: "圓形飾之間雕刻的葉子、鳥與動物" });
    const lid = new THREE.Group(); pg.add(lid);
    part(lid, new THREE.SphereGeometry(0.92, 32, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'paper', name: "圓頂蓋(雕刻葡萄藤)" }); part(lid, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'paper', name: "旋鈕", pos: [0, 0.55, 0] });
    const ig = A('inscription', "銘文", "蓋子周圍的庫法體文字,為穆吉拉祈福");
    g0.add(ig);
    const band = part(ig, cyl(0.94, 0.16, 40), { pal: 'blue', name: "銘文帶(庫法體)" }); band.userData.home = null;
    const mg = A('medallions', "四個瓣形圓章", "宮廷場景、獅子攻擊公牛、馴鷹人");
    g0.add(mg);
    const scenes = ["宮廷場景:穆吉拉(al-Mughira)坐著,一名琉特琴演奏者與一名持扇者", "兩隻獅子攻擊兩頭公牛", "騎馬採收椰棗的人", "兩名騎馬的獵鷹人"];
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(0.92 * Math.sin(a), 0.8, 0.92 * Math.cos(a)); g.rotation.y = a; mg.add(g);
      for (let j = 0; j < 8; j++) { const b = TAU * j / 8; part(g, new THREE.TorusGeometry(0.1, 0.025, 6, 10, Math.PI).rotateZ(b - Math.PI / 2), { pal: 'red', tone: 'hi', name: "八瓣圓形章飾", pos: [0.32 * Math.cos(b), 0.32 * Math.sin(b), 0.01] }); }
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
    ground(root, { at: [X, 0, 0], w: 16, d: 4, name: "顯示器" });
    const strip = new THREE.Group(); root.add(strip);
    const sg = A('strip', "一條刺繡帶", `長約 ${M.BAYEUX.m} 公尺、高 ${M.BAYEUX.cm} 公分:麻布上的羊毛線繡`); strip.add(sg);
    part(sg, box(L, H, 0.06, 0.01), { pal: 'board', name: "麻布底" });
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
    part(sg, merge(plain), { pal: 'dark', tone: 'hi', name: "刺繡的人物、馬與船(羊毛線,鋪線與固定針法)", pos: [0, 0, 0.04] });
    for (let i = 0; i < 40; i++) part(sg, box(0.12, 0.06, 0.03, 0.005), { pal: 'dark', name: "拉丁文說明文字(「HIC …」,此處…)", pos: [-L / 2 + 0.5 + i * 0.6, H / 2 - 0.4, 0.04] });
    const bg = A('borders', "邊飾", "動物、寓言,以及戰役中的死者");
    strip.add(bg);
    for (const sy of [-1, 1]) part(bg, box(L, 0.25, 0.08, 0.01), { pal: 'blue', name: "邊飾", pos: [0, sy * (H / 2 - 0.13), 0.04] });
    const beasts = []; for (let i = 0; i < 48; i++) beasts.push(sh(HORSE, -L / 2 + 0.3 + i * 0.5, 0, 0.32, i % 2 ? 1 : -1).translate(0, (i % 4 < 2 ? 1 : -1) * (H / 2 - 0.13) - 0.06, 0));
    part(bg, merge(beasts), { pal: 'blue', tone: 'hi', name: "邊飾中的野獸與寓言", pos: [0, 0, 0.08] });
    const cg = A('scenes', "場景", "從哈羅德的誓言到黑斯廷斯戰役,附有拉丁文說明");
    strip.add(cg);
    part(cg, merge(red), { pal: 'red', tone: 'hi', name: "場景:哈雷彗星、第一餐、騎兵衝鋒", pos: [0, 0, 0.05] });
    const SCN = [[0.45, "哈雷彗星"], [0.66, "第一餐"], [0.82, "騎兵攻擊"]];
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
    const hg = A('hall', "大廳", "一個長方形:中央為方形,兩側各有一條筒形拱頂的側翼");
    part(hg, box(Lx, H, 0.2, 0.01), { pal: 'paper', name: "後牆(白色灰泥)", pos: [X, H / 2, -Wz / 2] });
    for (const sx of [-1, 1]) { part(hg, box(0.2, H, Wz, 0.01), { pal: 'paper', name: "端牆", pos: [X + sx * Lx / 2, H / 2, 0] }); vault(hg, { at: [X + sx * (s + (Lx / 2 - s) / 2), H, 0], w: Wz, len: Lx / 2 - s, name: "筒形拱頂" }).rotation.y = Math.PI / 2; }
    for (const sx of [-1, 1]) arch(hg, { at: [X + sx * s, H, 0], w: Wz, h: s, t: 0.25, d: 0.3, name: "框住方形的拱" }).rotation.y = Math.PI / 2;
    pendentives(hg, { at: [X, H, 0], s, pal: 'paper', name: "帆拱" });
    // the scarsella behind the back wall: a small square altar chapel with its own little dome
    part(hg, box(1.4, H, 1.2, 0.02), { pal: 'paper', name: "小禮拜堂 Scarsella(祭壇禮拜堂)", pos: [X, H / 2, -Wz / 2 - 0.7], mat: shadeMat('paper', { opacity: 0.5 }) });
    dome(hg, { at: [X, H, -Wz / 2 - 0.7], r: 0.6, k: 0.8, name: "Scarsella 圓頂" });
    const pg = A('pilasters', "灰砂岩(pietra serena)", "灰色石材的壁柱與線腳,標出幾何結構");
    for (let i = 0; i < 8; i++) part(pg, box(0.18, H, 0.06, 0.01), { pal: 'dark', name: "壁柱(灰砂岩)", pos: [X - Lx / 2 + 0.4 + i * (Lx - 0.8) / 7, H / 2, -Wz / 2 + 0.13] });
    part(pg, box(Lx, 0.2, 0.08, 0.01), { pal: 'dark', name: "簷部(pietra serena)", pos: [X, H - 0.1, -Wz / 2 + 0.14] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(s, 0.05, 6, 24, Math.PI).rotateY(Math.PI / 2), { pal: 'dark', name: "拱的線腳(灰砂岩 pietra serena)", pos: [X + sx * s, H, 0] });
    // the portico: six columns, the central bay arched, an attic above, a small dome over the middle bay
    const portico = new THREE.Group(); hg.add(portico); const pz = Wz / 2 + 1.0;
    for (const x of [-2.6, -1.85, -0.75, 0.75, 1.85, 2.6]) column(portico, { at: [X + x, 0, pz], h: H * 0.85, r: 0.09, order: 'corinthian', name: "柱廊柱(科林斯式)" });
    part(portico, box(5.6, 0.9, 0.3, 0.02), { pal: 'paper', name: "柱廊上方的頂層(灰砂岩 pietra serena 鑲板)", pos: [X, H * 0.85 + 0.45, pz], mat: shadeMat('paper', { opacity: 0.3 }) });
    part(portico, box(5.6, 0.1, 1.2, 0.01), { pal: 'base', name: "柱廊屋頂", pos: [X, H * 0.85 + 0.95, pz - 0.5], mat: shadeMat('base', { opacity: 0.35 }) });
    arch(portico, { at: [X, H * 0.85 - 0.2, pz], w: 1.4, h: 0.9, t: 0.12, d: 0.32, name: "柱廊的中央拱" });
    const rg = A('roundels', "圓形浮雕", "盧卡·德拉·羅比亞的釉彩赤陶:福音書作者與使徒");
    for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2; part(rg, new THREE.TorusGeometry(0.28, 0.05, 8, 24), { pal: 'blue', name: "福音書作者的圓形浮雕", pos: [X + 1.35 * Math.cos(a), H + 0.6, 1.35 * Math.sin(a)], rot: [-Math.PI / 4, -a + Math.PI / 2, 0] }); }
    for (let i = 0; i < 5; i++) part(rg, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'blue', name: "使徒的圓形浮雕", pos: [X - Lx / 2 + 0.8 + i * (Lx - 1.6) / 4, H - 0.7, -Wz / 2 + 0.15] });
    const dg = A('dome', "穹頂", "有肋拱,立在一圈窗戶上,位於方形空間之上");
    const dgrp = new THREE.Group(); dg.add(dgrp); drum(dgrp, { at: [X, H + s, 0], r: s, h: 0.35, pal: 'red', name: "有圓窗的環" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(0.06, 0.02, 6, 10), { pal: 'paper', name: "圓窗(oculus)", pos: [X + (s + 0.01) * Math.sin(a + 0.26), H + s + 0.18, (s + 0.01) * Math.cos(a + 0.26)], rot: [0, a + 0.26, 0] }); }
    dome(dgrp, { at: [X, H + s + 0.35, 0], r: s, k: 0.75, pal: 'red', name: "圓頂" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(s + 0.02, 0.035, 6, 20, Math.PI / 2).scale(1, 0.75, 1).rotateY(-a), { pal: 'red', tone: 'hi', name: "肋(十二根,傘形圓頂)", pos: [X, H + s + 0.35, 0] }); }
    part(dgrp, cyl(0.25, 0.45, 12), { pal: 'paper', name: "採光亭", pos: [X, H + s + 0.35 + 0.75 * s + 0.2, 0] });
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
    const X = ST.athens, pan = easel(root, X, { w: 5.4, h: 3.6, name: "牆面(濕壁畫)" });
    const pg = A('athens', W(76).title, `${W(76).artist} · ${W(76).date}`);
    outline(pg, pan, [...circ([0.5, 0.62], 0.5, 0.38, 20, 0, Math.PI), [0, 0.03], [1, 0.03]], { pal: 'ink', name: "半圓壁的拱形框", r: 0.016 });
    for (const k of [0, 1, 2]) { const w = 0.36 - 0.11 * k, b = 0.36 + 0.06 * k, t = 0.92 - 0.12 * k; outline(pg, pan, [[0.5 - w, b], [0.5 - w, t - w * 0.6], ...circ([0.5, t - w * 0.6], w, w * 0.6, 10, Math.PI, 0).slice(1, -1), [0.5 + w, t - w * 0.6], [0.5 + w, b]], { pal: 'ink', name: "藻井拱(像伯拉孟特設計的聖彼得大教堂那樣的筒形拱頂)", r: 0.012 }); }
    for (const [u, nm] of [[0.1, "阿波羅雕像,在壁龕中"], [0.9, "雅典娜雕像,在壁龕中"]]) { cell(pg, pan, [u - 0.04, 0.4, u + 0.04, 0.68], { pal: 'base', name: "壁龕", lift: 0.04 }); fig(pg, pan, [u, 0.42], 0.22, { pose: 'nude', pal: 'dark', name: nm, lift: 0.06 }); }
    cell(pg, pan, [0.03, 0.27, 0.97, 0.34], { pal: 'base', name: "各階段", lift: 0.04 });
    for (let i = 0; i < 16; i++) { const u = 0.12 + 0.05 * i + (i > 7 ? 0.06 : 0); if (Math.abs(u - 0.5) < 0.05) continue; fig(pg, pan, [u, 0.34], 0.17 + 0.02 * (i % 2), { lean: (i % 3 - 1) * 0.15, pal: 'dark', name: i < 8 ? "一位哲學家(蘇格拉底那一群,在左側)" : "一位哲學家(在右側)", lift: 0.06 }); }
    fig(pg, pan, [0.385, 0.27], 0.2, { pose: 'sit', flip: true, w: 1.2, pal: 'ink', name: "赫拉克利特(米開朗基羅的肖像),倚在石塊上", lift: 0.08 });
    fig(pg, pan, [0.6, 0.29], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.1, pal: 'dark', name: "第歐根尼,隨意躺在台階上", lift: 0.08 });
    for (const [u, pose, nm] of [[0.13, 'sit', "畢達哥拉斯,在書上書寫"], [0.2, 'stand', "海帕提婭(?)與其他人圍繞著畢達哥拉斯"], [0.26, 'stand', "畢達哥拉斯的追隨者"], [0.72, 'kneel', "歐幾里得(布拉曼特的肖像),彎身看著石板"], [0.79, 'kneel', "觀看歐幾里得的學生們"], [0.86, 'stand', "托勒密與瑣羅亞斯德,手持天球儀;拉斐爾在邊緣"]]) fig(pg, pan, [u, 0.04], pose === 'stand' ? 0.22 : 0.18, { pose, pal: 'dark', name: nm, lift: 0.06 });
    fig(pg, pan, [0.478, 0.34], 0.19, { pal: 'base', name: "柏拉圖(達文西的肖像),手持《蒂邁歐篇》", lift: 0.08 });
    fig(pg, pan, [0.522, 0.34], 0.19, { pal: 'base', name: "亞里斯多德,手持《倫理學》", lift: 0.08 });
    const vg = A('vp', "一點透視", "所有後退的線都在兩位哲學家之間相交");
    const VP = [0.5, 0.42], from = [[0, 0.05], [0, 0.6], [0, 0.95], [1, 0.05], [1, 0.6], [1, 0.95], [0.2, 0], [0.8, 0]];
    const gs = from.map(a => ({ a, g: guide(vg, pan, a, a, { pal: 'red', name: "正交線", r: 0.018, lift: 0.16 }) }));
    pt(vg, pan, VP, { name: "消失點", r: 0.06 });
    const gg = A('gestures', "柏拉圖與亞里斯多德", "柏拉圖指向上方的理型;亞里斯多德的手平放在世界之上");
    guide(gg, pan, [0.475, 0.48], [0.47, 0.6], { pal: 'blue', name: "柏拉圖指向上方", r: 0.025, lift: 0.18 }); guide(gg, pan, [0.525, 0.46], [0.58, 0.45], { pal: 'blue', name: "亞里斯多德的手,平放", r: 0.025, lift: 0.18 });
    labels.push(mark("消失點", () => pan.P(0.5, 0.2, 0.3)), mark("柏拉圖 · 亞里斯多德", () => pan.P(0.5, 0.66, 0.3), 'axis'), mark("赫拉克利特", () => pan.P(0.38, 0.0, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'athens'), k = smooth(0.05, 0.45, u) * (1 - smooth(0.88, 0.98, u)); for (const { a, g } of gs) g.set(a, [a[0] + (VP[0] - a[0]) * k + 1e-3, a[1] + (VP[1] - a[1]) * k]); });
  }

  // ---------- 3.3 Venus of Urbino: a reclining diagonal, a room split in two, a gaze straight at us ----------
  {
    SC = 'urbino';
    // Uffizi, about 119 × 165 cm: Venus on a couch across the lower half, head at the left, roses in her right hand, a
    // little dog asleep at her feet; a dark green curtain behind the left half; the right half opens into a room with a
    // tiled floor, a maid standing and a girl kneeling at a cassone, a window with a myrtle at the back
    const X = ST.urbino, pan = easel(root, X, { w: 5, h: 3.6, name: "畫布(畫布油畫)" });
    const pg = A('urbino', W(80).title, `${W(80).artist} · ${W(80).date}`);
    cell(pg, pan, [0.02, 0.38, 0.5, 0.98], { pal: 'ink', tone: 'mid', name: "她身後的深綠色帷幔", lift: 0.04 });
    sil(pg, pan, [[0.5, 0.38], [0.98, 0.38], [0.98, 0.5], [0.5, 0.6]], { pal: 'base', tone: 'mid', name: "磁磚地面,採透視法", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.82, 0.62, 0.95, 0.95], { pal: 'paper', name: "後方的窗戶,窗台上有一盆桃金孃(愛情的忠貞)", lift: 0.04 });
    cell(pg, pan, [0.03, 0.04, 0.97, 0.3], { pal: 'dark', tone: 'mid', name: "長榻:紅色床墊", lift: 0.04 });
    sil(pg, pan, [[0.03, 0.26], [0.97, 0.26], [0.97, 0.36], [0.6, 0.38], [0.2, 0.44], [0.08, 0.5], [0.03, 0.46]], { pal: 'paper', name: "白色床單與枕頭", lift: 0.07 });
    fig(pg, pan, [0.82, 0.34], 0.66, { pose: 'nude', rot: Math.PI / 2 - 0.18, w: 1.1, pal: 'dark', name: "維納斯,斜倚著,直視前方", lift: 0.1 });
    sil(pg, pan, circ([0.83, 0.39], 0.035, 0.025, 10), { pal: 'dark', name: "睡著的小狗(忠貞)", lift: 0.13 });
    disc(pg, pan, [0.24, 0.42], 0.025, { pal: 'dark', name: "她手中的玫瑰", lift: 0.14 });
    const rg = A('room', "後方的房間", "兩名侍女在嫁妝箱(cassone)旁");
    fig(rg, pan, [0.67, 0.5], 0.3, { pal: 'blue', name: "女僕,站立", lift: 0.05 });
    fig(rg, pan, [0.77, 0.48], 0.2, { pose: 'kneel', pal: 'blue', name: "跪在嫁妝箱(cassone)旁的少女", lift: 0.05 });
    cell(rg, pan, [0.72, 0.46, 0.86, 0.52], { pal: 'blue', tone: 'hi', name: "嫁妝箱(cassone)", lift: 0.05 });
    const vg = A('pose', "姿勢", "從頭到腳的一條長對角線;她直視前方");
    guide(vg, pan, [0.16, 0.54], [0.85, 0.35], { pal: 'red', name: "斜倚身體的對角線", lift: 0.2 });
    guide(vg, pan, [0.5, 0.38], [0.5, 0.98], { pal: 'ink', name: "帷幔的邊緣,把畫面一分為二", r: 0.015, lift: 0.12 });
    const gz = rod(vg, { r: 0.03, pal: 'red', name: "她的目光,望向觀者" });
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
    const X = ST.matthew, pan = easel(root, X, { w: 4.4, h: 4.2, name: "畫布(畫布油畫)" });
    const pg = A('matthew', W(85).title, `${W(85).artist} · ${W(85).date}`);
    cell(pg, pan, [0.02, 0.02, 0.98, 0.98], { pal: 'dark', tone: 'lo', name: "深色的牆(暗色調主義,tenebrism)", d: 0.01, lift: 0.03 });
    cell(pg, pan, [0.36, 0.62, 0.66, 0.9], { pal: 'base', tone: 'mid', name: "窗戶,油紙窗格昏暗", lift: 0.05, d: 0.02 });
    guide(pg, pan, [0.51, 0.62], [0.51, 0.9], { pal: 'ink', name: "窗框", r: 0.012, lift: 0.08 }); guide(pg, pan, [0.36, 0.76], [0.66, 0.76], { pal: 'ink', name: "窗框", r: 0.012, lift: 0.08 });
    cell(pg, pan, [0.04, 0.2, 0.56, 0.3], { pal: 'base', name: "桌子,上面有硬幣", lift: 0.06 });
    for (const [u, v, h, o, nm] of [[0.08, 0.28, 0.26, { pose: 'sit', lean: 0.25 }, "一名青年,彎身看著硬幣"], [0.17, 0.3, 0.36, {}, "一位戴眼鏡的老人"], [0.29, 0.28, 0.32, { pose: 'sit' }, "馬太(留著鬍鬚),指著自己"], [0.37, 0.06, 0.3, { pose: 'back' }, "坐在凳子上的男孩,背對我們"], [0.47, 0.28, 0.3, { pose: 'sit', flip: true }, "一名佩劍的青年,轉向基督"]])
      fig(pg, pan, [u, v], h, { ...o, pal: 'paper', name: nm, lift: 0.08 });
    const cg = A('christ', "基督與彼得", "在右側,半被遮住;基督的手伸出,像西斯汀禮拜堂天頂畫中的亞當");
    fig(cg, pan, [0.82, 0.04], 0.66, { flip: true, w: 0.9, pal: 'base', name: "基督,赤腳,頭光很淡", lift: 0.06 });
    ring(cg, pan, [0.81, 0.66], 0.03, 0.012, { pal: 'paper', name: "光背", r: 0.008, lift: 0.1 }, 12);
    fig(cg, pan, [0.71, 0.03], 0.5, { pose: 'back', w: 0.9, pal: 'paper', name: "彼得,半背對著我們", lift: 0.1 });
    guide(cg, pan, [0.78, 0.56], [0.6, 0.6], { pal: 'blue', name: "基督指著的手", r: 0.03, lift: 0.18 });
    const lg = A('light', "光束", "從右上方射入,正是禮拜堂真實窗戶的方向");
    const bm = guide(lg, pan, [0.98, 0.95], [0.98, 0.95], { pal: 'red', name: "光束", r: 0.08, lift: 0.2 });
    labels.push(mark('light', () => pan.P(0.85, 1.03, 0.3)), mark("馬太", () => pan.P(0.29, 0.66, 0.3), 'axis'), mark("基督", () => pan.P(0.85, 0.76, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.05, 0.45, M.U(s, 'matthew')) * (1 - smooth(0.88, 0.98, M.U(s, 'matthew'))); bm.set([0.98, 0.95], [0.98 - 0.7 * k, 0.95 - 0.45 * k]); });
  }

  // ---------- 3.3 Rembrandt's etching: a needle through the ground, acid biting the lines, the print reversed ----------
  {
    SC = 'rembrandt';
    // Self-Portrait with Saskia, 1636, about 10.4 × 9.5 cm: Rembrandt in the foreground at the left in a soft beret with a
    // plume, looking out, drawing at a table; Saskia smaller, seated behind him at the right. The plate is drawn as it
    // must be, reversed; the print turns it round.
    const X = ST.rembrandt;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "工作台" });
    const pg = A('plate', "銅版", "塗上耐酸的底層");
    const pan = panel(pg, { at: [X - 1.4, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'dark', name: "塗了底層的銅版", flat: true }); pan.group.updateMatrixWorld(true);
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
    const lg = A('lines', "穿過底層刮出的線條", "林布蘭在桌前繪圖,莎斯姬亞在他身後");
    const st = S.map(([a, b]) => ({ a, b, g: guide(lg, pan, a, a, { pal: 'red', name: "用針畫出的線條", r: 0.018, lift: 0.02 }) }));
    const needle = rod(pg, { r: 0.025, pal: 'ink', name: "蝕刻針" });
    const ag = A('acid', "酸液槽", "酸液只腐蝕針劃開底層之處的銅");
    const acid = part(ag, box(2.8, 0.3, 2.6, 0.03), { pal: 'blue', name: "酸液槽", mat: shadeMat('blue', { opacity: 0.4 }) }); acid.userData.home = null;
    const prg = A('print', "列印品", "上墨、擦拭,壓印在濕紙上:圖像會左右反轉");
    const pr = panel(prg, { at: [X + 1.6, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'board', name: "紙帶", flat: true }); pr.group.updateMatrixWorld(true);
    const ps = R.map(([a, b]) => guide(prg, pr, a, b, { pal: 'ink', name: "印刷線條(反轉回來:林布蘭在左側)", r: 0.018, lift: 0.02 }));
    labels.push(mark('plate', () => pan.P(0.5, -0.1, 0.5), 'axis'), mark("版畫(反轉)", () => pr.P(0.5, -0.1, 0.5), 'axis'), mark('needle', () => needle.position.clone().add(V(0, 0.6, 0))));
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
    ground(root, { at: [X, 0, 0], w: 10, d: 6, name: "地板" });
    const g0 = new THREE.Group(); g0.position.set(X, 0, 0); root.add(g0);
    const sg = A('screen', "一件 biombo(折疊屏風)", "日本的屏風(byōbu),在墨西哥製作:木板油畫,鑲嵌珍珠母");
    g0.add(sg);
    const leaves = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); sg.add(g);
      const P = (nm, pal, x, y, w, h, z = 0.06) => part(g, box(w, h, 0.02, 0.005), { pal, name: nm, pos: [x, y, z] }).userData.home = null;
      part(g, box(lw, lh, 0.08, 0.01), { pal: 'paper', name: "屏風的一扇", pos: [lw / 2, lh / 2 + 0.05, 0] }).userData.home = null;
      P("正面:圍攻貝爾格勒(1688)", 'red', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, 0.05);
      P("貝爾格勒:山丘上的城牆城市", 'paper', lw / 2, lh - 0.55, lw - 0.16, 0.35, 0.07);
      for (let k = 0; k < 2; k++) P("城牆的塔樓", 'paper', 0.25 + 0.5 * k, lh - 0.3, 0.12, 0.25, 0.07);
      P("多瑙河", 'board', lw / 2, lh - 1.0, lw - 0.16, 0.12, 0.07);
      for (let k = 0; k < 3; k++) { P("帝國軍隊的士兵與大砲", 'ink', 0.2 + 0.3 * k, 0.9 + 0.5 * ((i + k) % 3), 0.1, 0.22, 0.07); P("帝國軍隊的士兵與大砲", 'ink', 0.25 + 0.3 * k, 1.05 + 0.5 * ((i + k + 1) % 3), 0.18, 0.08, 0.07); }
      P("背面:狩獵場景", 'blue', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, -0.05);
      for (let k = 0; k < 2; k++) P("狩獵中的騎士與獵犬", 'paper', 0.3 + 0.4 * k, 1 + 0.8 * ((i + k) % 2), 0.28, 0.14, -0.07);
      P("花卉邊飾", 'base', lw / 2, 0.25, lw - 0.06, 0.1, 0.06); P("花卉邊飾", 'base', lw / 2, lh - 0.05, lw - 0.06, 0.1, 0.06);
      for (let k = 0; k < 4; k++) part(g, cyl(0.05, 0.02, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', name: "珍珠母鑲嵌(enconchado)", pos: [0.15 + 0.7 * rand(), 0.5 + 2.4 * rand(), 0.08] }).userData.home = null;
      return g;
    });
    labels.push(mark("正面:戰役", () => V(X, lh + 0.8, 1)), mark("背面:狩獵", () => V(X + 2, lh + 0.6, -1), 'axis'));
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
    const X = ST.theotokos, pan = easel(root, X, { w: 2.8, h: 3.9, name: "木板(蠟畫)" });
    const ig = A('icon', W(54).title, `木板蠟畫 · ${W(54).date}`);
    sil(ig, pan, [...circ([0.5, 0.62], 0.42, 0.3, 16, 0, Math.PI), [0.08, 0.04], [0.92, 0.04]], { pal: 'base', tone: 'mid', name: "人物身後的淺壁龕(半圓壁龕,exedra)", lift: 0.02, d: 0.01 });
    cell(ig, pan, [0.33, 0.06, 0.67, 0.5], { pal: 'dark', name: "鑲寶石的寶座", lift: 0.05 });
    fig(ig, pan, [0.5, 0.08], 0.68, { pose: 'sit', w: 1.3, pal: 'ink', name: "端坐寶座的聖母(Theotokos,「天主之母」)", lift: 0.08 });
    disc(ig, pan, [0.5, 0.61], 0.09, { pal: 'base', tone: 'hi', name: "瑪利亞的光環", lift: 0.06 });
    fig(ig, pan, [0.5, 0.3], 0.22, { pose: 'sit', pal: 'base', name: "坐在她膝上的基督聖嬰,正在祝福", lift: 0.12 });
    for (const [u, nm] of [[0.17, "聖狄奧多爾(留鬍鬚,軍人聖者),手持十字架"], [0.83, "聖喬治(軍人聖者),手持十字架"]]) {
      fig(ig, pan, [u, 0.03], 0.7, { w: 0.75, pal: 'dark', name: nm, lift: 0.07 });
      disc(ig, pan, [u, 0.67], 0.065, { pal: 'base', tone: 'hi', name: "光背", lift: 0.05 });
      guide(ig, pan, [u + 0.03, 0.4], [u + 0.03, 0.52], { pal: 'ink', name: "殉道者的十字架", r: 0.01, lift: 0.14 });
    }
    for (const u of [0.31, 0.69]) { fig(ig, pan, [u, 0.68], 0.22, { lean: u < 0.5 ? 0.25 : -0.25, w: 0.9, pal: 'paper', name: "天使,向上看(半透明,飄逸)", lift: 0.06 }); disc(ig, pan, [u + (u < 0.5 ? 0.04 : -0.04), 0.88], 0.05, { pal: 'base', name: "光背", lift: 0.05 }); }
    sil(ig, pan, [[0.47, 0.98], [0.53, 0.98], [0.52, 0.93], [0.48, 0.93]], { pal: 'ink', name: "上帝之手", lift: 0.08 });
    guide(ig, pan, [0.5, 0.93], [0.5, 0.75], { pal: 'paper', name: "從上帝之手射出的光束", r: 0.02, lift: 0.1 });
    const gg = A('gazes', "天使們的目光", "向上,望著上帝之手");
    const gs = [[0.31, 0.86], [0.69, 0.86]].map(a => ({ a, g: guide(gg, pan, a, a, { pal: 'red', name: "一位天使的目光,向上望著上帝之手", r: 0.02, lift: 0.16 }) }));
    const mg = A('mary', "瑪利亞的目光", "不是看著孩子,也不是看著我們:看向一旁");
    const mgz = guide(mg, pan, [0.5, 0.62], [0.5, 0.62], { pal: 'blue', name: "瑪利亞的側視", r: 0.02, lift: 0.16 });
    const saints = [0.17, 0.83].map(u => rod(ig, { r: 0.02, pal: 'ink', name: "一位聖徒的目光,直視觀者" }));
    labels.push(mark("上帝之手", () => pan.P(0.5, 1.03, 0.3), 'axis'), mark("天使向上看", () => pan.P(0.5, 0.86, 0.3)), mark("瑪利亞看向一旁", () => pan.P(0.2, 0.6, 0.4), 'axis'));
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
    const cg = A('church', "朝聖教堂的平面", "中殿與側廊、袖廊、環繞著迴廊的後殿");
    walls(cg, [[-1.8, 5], [-1.8, 1], [-4.2, 1], [-4.2, -1], [-1.8, -1], [-1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "外牆" });
    walls(cg, [[1.8, 5], [1.8, 1], [4.2, 1], [4.2, -1], [1.8, -1], [1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "外牆" });
    walls(cg, [[-1.8, 5], [1.8, 5]], { at: [X, 0, 0], h: h + 0.6, pal: 'paper', name: "西立面(門上方是最後審判的門楣半圓壁)" });
    const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(cg, new THREE.CylinderGeometry(1.8, 1.8, h, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "迴廊的牆", pos: [X, h / 2, -2.2], mat: am });
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "中殿拱廊的墩柱(上方是筒形拱頂,側廊上方是樓廊)", pos: [X + sx * 1, 0.8, 4.2 - i * 1.2] });
    for (let i = 0; i < 5; i++) { const a = Math.PI * (i + 0.5) / 5; part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "環繞後殿的墩柱", pos: [X + Math.cos(a), 0.8, -2.2 - Math.sin(a)] }); }
    const chg = A('chapels', "放射狀禮拜堂", "從迴廊向外開出的小後殿,每間都有祭壇和聖髑");
    for (let i = 0; i < 3; i++) { const a = Math.PI / 4 + Math.PI / 4 * i; part(chg, new THREE.CylinderGeometry(0.6, 0.6, h, 16, 1, false, 0, TAU), { pal: 'paper', name: "放射狀禮拜堂", pos: [X - 2.3 * Math.cos(a), h / 2, -2.2 - 2.3 * Math.sin(a)] }); }
    for (const sx of [-1, 1]) part(chg, cyl(0.5, h, 16), { pal: 'paper', name: "袖廊上的禮拜堂", pos: [X + sx * 3, h / 2, -1.5] });
    // the towers: two at the west front, an octagonal lantern tower over the crossing (see-through, so the plan reads)
    for (const sx of [-1, 1]) { part(cg, box(1.1, 2.4, 1.1, 0.02), { pal: 'paper', name: "西塔", pos: [X + sx * 1.3, 1.2, 4.6], mat: shadeMat('paper', { opacity: 0.55 }) }); part(cg, new THREE.ConeGeometry(0.8, 0.9, 4).rotateY(Math.PI / 4), { pal: 'paper', name: "西塔屋頂", pos: [X + sx * 1.3, 2.85, 4.6] }); }
    part(cg, cyl(0.9, 2.2, 8), { pal: 'paper', name: "交叉處塔樓(八角形採光塔)", pos: [X, 1.1, 0], mat: shadeMat('paper', { opacity: 0.25 }) });
    part(cg, box(1.5, 0.08, 0.6, 0.01), { pal: 'dark', name: "西門上方的最後審判山牆面(tympanum)", pos: [X, h + 0.35, 5.2] });
    const rg = A('reliquary', "聖弗瓦(Sainte Foy)的聖髑盒", "木芯外包金和銀,鑲嵌寶石");
    part(rg, box(0.6, 0.4, 0.6, 0.02), { pal: 'blue', name: "祭壇", pos: [X, 0.2, -2.2] });
    const rq = mannequin(rg, { at: [X, 0.4, -2.2], s: 0.8, pal: 'blue', name: "聖髑雕像" }); pose(rq, { sit: 1, armL: 0.6, armR: 0.6, foreL: 0.6, foreR: 0.6 });
    part(rg, box(0.5, 0.45, 0.4, 0.02), { pal: 'blue', name: "王座", pos: [X, 0.62, -2.35] });
    part(rq.neck, cyl(0.1, 0.08, 10), { pal: 'blue', tone: 'hi', name: "鑲滿寶石的冠", pos: [0, 0.2 * rq.k, 0] }).userData.home = null;
    const pg = A('path', "朝聖者的路線", "沿著一側側廊走上去,繞過迴廊經過各禮拜堂,再沿另一側側廊走下來");
    const loop = [[-1.4, 4.6], [-1.4, -2.2], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - Math.PI * i / 8; return [1.4 * Math.cos(a), -2.2 - 1.4 * Math.sin(a)]; }), [1.4, -2.2], [1.4, 4.6]];
    const seg = loop.map((p, i) => Math.hypot(...[0, 1].map(j => loop[(i + 1) % loop.length][j] - p[j]))), tot = seg.reduce((a, b) => a + b);
    const at = d => { d = ((d % tot) + tot) % tot; for (let i = 0; i < loop.length; i++) { if (d <= seg[i]) { const p = loop[i], q = loop[(i + 1) % loop.length], t = d / seg[i]; return V(X + p[0] + (q[0] - p[0]) * t, 0.2, p[1] + (q[1] - p[1]) * t); } d -= seg[i]; } return V(X, 0.2, 0); };
    const pil = Array.from({ length: 8 }, () => { const d = dot(pg, { r: 0.13, pal: 'red', name: "朝聖者" }); d.userData.home = null; return d; });
    labels.push(mark('pilgrims', () => V(X - 1.4, 0.7, 3)), mark('reliquary', () => V(X, 1.6, -2.2), 'axis'), mark('ambulatory', () => V(X + 1.6, 1.2, -3.6), 'axis'), mark("放射狀禮拜堂", () => V(X - 2.6, 1.3, -4.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'conques'); pil.forEach((d, i) => d.position.copy(at(tot * (u + i / 8)))); });
  }

  // ---------- 3.4 the Bibles moralisées: roundels in two columns, each Bible scene paired with its moral ----------
  {
    SC = 'bible';
    // the CED's two images, each from a different manuscript (both about 37.5 × 26 cm). Left, the dedication page
    // (Morgan Library M.240): under trefoil arches, Blanche of Castile and the young Louis IX enthroned above, a cleric
    // and a scribe at work below, the scribe's page already laid out in roundels. Right, an Apocalypse page: eight
    // roundels on gold in two columns, text beside each, each Bible scene above its moral
    const X = ST.bible, pan = easel(root, X + 1.8, { w: 3, h: 4.2, name: "犢皮紙頁面" });
    const dpan = easel(root, X - 1.8, { w: 3, h: 4.2, name: "犢皮紙頁(獻辭頁)" });
    const dg = A('dedication', "獻辭頁", "上方是卡斯提爾的布蘭卡與路易九世;下方是一名神職人員與一位抄寫員");
    cell(dg, dpan, [0.06, 0.04, 0.94, 0.96], { pal: 'dark', tone: 'lo', name: "金箔底", lift: 0.04, d: 0.01 });
    for (const [v0, v1] of [[0.5, 0.95], [0.05, 0.5]]) for (const u of [0.28, 0.72]) { outline(dg, dpan, [[u - 0.2, v0 + 0.02], [u - 0.2, v1 - 0.12], ...circ([u, v1 - 0.12], 0.2, 0.1, 9, Math.PI, 0).slice(1, -1), [u + 0.2, v1 - 0.12], [u + 0.2, v0 + 0.02]], { pal: 'paper', name: "帶塔樓華蓋下的三葉拱", r: 0.012, lift: 0.08 }); }
    fig(dg, dpan, [0.28, 0.53], 0.34, { pose: 'sit', w: 1.3, pal: 'paper', name: "卡斯提爾的布蘭卡,王太后,端坐寶座", lift: 0.07 });
    fig(dg, dpan, [0.72, 0.53], 0.34, { pose: 'sit', flip: true, w: 1.3, pal: 'base', name: "路易九世,年輕的國王,戴著王冠", lift: 0.07 });
    fig(dg, dpan, [0.25, 0.08], 0.34, { pose: 'sit', w: 1.2, pal: 'paper', name: "一名神職人員,正在指導", lift: 0.07 });
    fig(dg, dpan, [0.66, 0.08], 0.3, { pose: 'sit', flip: true, pal: 'base', name: "一位抄寫員在書桌前", lift: 0.07 });
    cell(dg, dpan, [0.76, 0.2, 0.9, 0.38], { pal: 'paper', name: "他正在製作的書頁:分兩欄的圓形框", lift: 0.08 });
    for (const [u, v] of [[0.8, 0.33], [0.86, 0.33], [0.8, 0.25], [0.86, 0.25]]) disc(dg, dpan, [u, v], 0.025, { pal: 'dark', name: "圓形框(位於抄寫員的書頁上)", lift: 0.11 });
    const pg = A('page', "《道德化聖經》(Bible moralisée)的一頁", "八個圓形畫框,每個旁邊有文字,金色底");
    cell(pg, pan, [0.04, 0.03, 0.96, 0.97], { pal: 'base', tone: 'lo', name: "金箔底", lift: 0.03, d: 0.01 });
    for (const u of [0.36, 0.84]) for (let r = 0; r < 4; r++) for (let l = 0; l < 4; l++) cell(pg, pan, [u - 0.08, 0.1 + r * 0.235 + l * 0.03, u + 0.08, 0.115 + r * 0.235 + l * 0.03], { pal: 'dark', tone: 'mid', name: "文字:聖經經文或其寓意", d: 0.01, lift: 0.05 });
    const bg = A('bible', "聖經場景", "每一對中上方的圓形畫框");
    const mg = A('moral', "寓意", "下方的圓形畫框:這段經文教導的內容");
    const R = []; for (const u of [0.17, 0.65]) for (let r = 0; r < 4; r++) {
      const v = 0.85 - r * 0.235, bib = r % 2 === 0;
      ring(bib ? bg : mg, pan, [u, v], 0.14, 0.1, { pal: bib ? 'red' : 'blue', name: bib ? "圓形畫框:一個聖經場景" : "圓形畫框:它的道德教訓", r: 0.022, lift: 0.12 }, 18);
      const m = cell(pg, pan, [u - 0.1, v - 0.07, u + 0.1, v + 0.07], { pal: 'paper', name: "彩繪圓形畫框" }); m.userData.home = null; R.push(m);
      for (const du of [-0.05, 0, 0.05]) fig(pg, pan, [u + du, v - 0.065], 0.11, { pal: 'dark', name: bib ? "《啟示錄》中的人物(聖約翰的異象)" : "寓意中的人物:神職人員、國王、罪人", lift: 0.1, d: 0.015 });
    }
    labels.push(mark("聖經", () => pan.P(-0.06, 0.85, 0.2)), mark('moral', () => pan.P(-0.06, 0.62, 0.2), 'axis'), mark("布蘭卡 · 路易九世", () => dpan.P(0.5, 1.03, 0.2), 'axis'), mark('scribe', () => dpan.P(0.72, -0.04, 0.2), 'axis'));
    ups.push(s => { const f = 4 * M.U(s, 'bible'), p = Math.floor(f) % 4; R.forEach((m, i) => grow(m, Math.floor(i / 2) === p ? 1 : 0.6)); });
  }

  // ---------- 3.4 the Röttgen Pietà: Mary seated, the small, rigid body of Christ across her lap ----------
  {
    SC = 'rottgen';
    // Bonn, painted wood, about 88 cm: Mary on a bench, her cloak a heavy mass over her knees, her veiled head bent, face
    // twisted in grief; Christ's body shrunken and stiff across her lap, the head with its crown of thorns fallen back
    // at her right, the arms hanging, the ribs and the wounds swollen with blood
    const g0 = turntable(root, ST.rottgen), mg = A('mary', "瑪利亞", `彩繪木雕,約 ${M.ROTTGEN.cm} 公分:一位悲痛的母親`);
    g0.add(mg);
    part(mg, box(1.2, 0.8, 0.9, 0.04), { pal: 'base', name: "實驗桌", pos: [0, 0.4, -0.15] });
    const m = mannequin(mg, { at: [0, 0.2, -0.1], s: 2.2, name: "瑪利亞" }); pose(m, { sit: 1, armL: 0.9, armR: 0.6, foreL: 0.6, foreR: 0.8, head: 0.2 }); m.neck.rotation.x = 0.45;
    part(mg, box(0.95, 0.75, 0.22, 0.06), { pal: 'paper', name: "瑪利亞的斗篷,從膝上沉重地垂落", pos: [0, 0.48, 0.62], rot: [0.12, 0, 0] });
    part(m.neck, new THREE.SphereGeometry(0.15 * m.k, 16, 10, 0, TAU, 0, Math.PI * 0.6).scale(1, 1.2, 1), { pal: 'paper', name: "面紗與頭巾", pos: [0, 0.14 * m.k, -0.01] }).userData.home = null;
    const cg = A('christ', "死去的基督", "乾癟、僵硬,傷口因血而腫脹:為了引發同理心而作的形象");
    g0.add(cg);
    const c = mannequin(cg, { at: [0.65, 1.15, 0.45], s: 1.3, pal: 'red', name: "基督" }); c.group.rotation.z = Math.PI / 2 + 0.3; pose(c, { armL: -0.15, armR: 0.25, head: 0.2 }); c.neck.rotation.z = 0.7;
    c.legs.forEach(l => l.knee.rotation.x = 0.5);
    part(c.neck, new THREE.TorusGeometry(0.1 * c.k, 0.025, 6, 14).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "荊棘冠", pos: [0, 0.18 * c.k, 0] }).userData.home = null;
    for (let i = 0; i < 4; i++) part(c.chest, box(0.32 * c.k, 0.015, 0.03, 0.005), { pal: 'red', tone: 'hi', name: "肋骨透出皮膚", pos: [0, (0.15 + 0.08 * i) * c.k, 0.11 * c.k] }).userData.home = null;
    labels.push(mark("基督", () => V(ST.rottgen, 2.1, 0.6)), mark("瑪利亞", () => V(ST.rottgen, 3.0, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'rottgen')); });
  }

  // ---------- 3.4 the Last Supper: every orthogonal meets at Christ's head; the apostles react in groups of three ----------
  {
    SC = 'supper';
    // Santa Maria delle Grazie, about 460 × 880 cm: a long table across the front of a coffered room, four tapestries
    // down each side wall, three windows in the back wall (the middle one, with a curved pediment, behind Christ); three
    // lunettes with the Sforza arms above; Christ in the middle, a triangle, the twelve in four groups of three
    const X = ST.supper, pan = easel(root, X, { w: 6, h: 6 * M.SUPPER.h / M.SUPPER.w, z: -0.5, name: "食堂牆面(乾灰泥上的蛋彩與油彩)" });
    const pg = A('supper', W(73).title, `${W(73).artist} · 約 ${M.SUPPER.h} × ${M.SUPPER.w} 公分`);
    sil(pg, pan, [[0.08, 0.15], [0.35, 0.4], [0.65, 0.4], [0.92, 0.15], [0.92, 0.8], [0.65, 0.65], [0.35, 0.65], [0.08, 0.8]], { pal: 'base', tone: 'lo', name: "房間,向遠處退去(後牆與側牆)", lift: 0.02, d: 0.01 });
    for (let i = 0; i < 4; i++) for (const sd of [0, 1]) { const a = 0.1 + 0.06 * i, b = a + 0.045, y = t => 0.15 + (t - 0.08) * (0.25 / 0.27); const pts = [[a, y(a) + 0.08], [b, y(b) + 0.08], [b, 0.8 - (b - 0.08) * (0.15 / 0.27) - 0.06], [a, 0.8 - (a - 0.08) * (0.15 / 0.27) - 0.06]]; sil(pg, pan, sd ? pts.map(([u, v]) => [1 - u, v]) : pts, { pal: 'dark', tone: 'mid', name: "側牆上的掛毯", lift: 0.03, d: 0.01 }); }
    for (const [u, w] of [[0.41, 0.05], [0.5, 0.08], [0.59, 0.05]]) cell(pg, pan, [u - w / 2, 0.45, u + w / 2, 0.62], { pal: 'paper', tone: 'mid', name: u === 0.5 ? "基督身後的窗(天然的光環),上方有弧形山牆" : "後牆上的窗", lift: 0.04 });
    for (const u of [0.25, 0.5, 0.75]) sil(pg, pan, circ([u, 0.82], 0.11, 0.17, 12, 0, Math.PI).concat([[u - 0.11, 0.82]]), { pal: 'dark', tone: 'lo', name: "繪有斯福爾札家徽的半圓壁", lift: 0.03, d: 0.01 });
    cell(pg, pan, [0.06, 0.12, 0.94, 0.28], { pal: 'paper', name: "長桌,鋪著白色桌布", lift: 0.08 });
    fig(pg, pan, [0.5, 0.2], 0.36, { w: 1.6, pal: 'red', name: "基督,雙臂張開在桌上", lift: 0.06 });
    const gg = A('groups', "四組,每組三人", "使徒們聽到「你們當中有一個人要出賣我」而向後退縮");
    const grp = Array.from({ length: M.SUPPER.groups }, (_, i) => { const u0 = [0.1, 0.27, 0.58, 0.75][i], g = new THREE.Group(); gg.add(g);
      for (let j = 0; j < 3; j++) { const m = fig(g, pan, [u0 + 0.025 + j * 0.05, 0.2], 0.3 + 0.03 * ((i + j) % 2), { lean: (j - 1) * 0.15 * (i < 2 ? 1 : -1), pal: 'blue', name: i === 1 && j === 0 ? "猶大,處於陰影中,緊握著錢袋" : i === 1 ? "彼得與約翰" : "一位使徒", lift: 0.05 }); m.userData.home = null; }
      return { g, i }; });
    const vg = A('vp', "一點透視", "消失點位於基督的頭部");
    const VP = [0.5, 0.55];
    for (const a of [[0, 0.95], [0, 0.75], [0, 0.55], [1, 0.95], [1, 0.75], [1, 0.55], [0.2, 1], [0.8, 1]]) guide(vg, pan, a, VP, { pal: 'red', name: "正交線(天花板藻井、牆上掛飾)", r: 0.015, lift: 0.14 });
    outline(vg, pan, [[0.42, 0.24], [0.58, 0.24], [0.5, 0.55]], { pal: 'red', name: "基督,一個穩定的三角形", r: 0.025, lift: 0.16 });
    labels.push(mark("基督", () => pan.P(0.5, 0.88, 0.3)), mark("三人一組", () => pan.P(0.17, 0.58, 0.3), 'axis'));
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
    part(root, box(Wd, 0.7, 0.6, 0.02), { pal: 'base', name: "祭壇基座畫:哀悼基督", pos: [X, 0.55, 0] });
    const pl = panel(root, { at: [X, 0.25, 0.31], w: Wd - 0.2, h: 0.55, frame: 0, pal: 'base', name: "祭壇基座畫:哀悼基督", ex: [0, 0, 0] }); pl.group.updateMatrixWorld(true);
    fig(root, pl, [0.62, 0.3], 1.0, { pose: 'nude', rot: Math.PI / 2, w: 0.8, pal: 'dark', name: "死去的基督,被安放待葬", lift: 0.03 });
    for (const sx of [-1, 1]) { const fp = panel(root, { at: [X + sx * (Wd / 2 + 0.4), y0 + 0.4, -0.05], w: 0.7, h: 2.2, pal: 'board', name: sx < 0 ? "固定的側翼:被箭射中的聖賽巴斯蒂安" : "固定的側翼:聖安東尼", ex: [0, 0, 0] }); fp.group.updateMatrixWorld(true); fig(root, fp, [0.5, 0.05], 0.85, { pose: sx < 0 ? 'nude' : 'stand', pal: 'dark', name: sx < 0 ? "聖賽巴斯蒂安,被箭射中" : "聖安東尼,窗邊有一隻惡魔", lift: 0.04 }); }
    const sg = A('shrine', "雕刻的神龕", "聖安東尼坐在寶座上,兩旁是奧古斯丁與耶柔米");
    part(sg, box(Wd, H, 0.5, 0.02), { pal: 'paper', name: "神龕", pos: [X, y0 + H / 2, -0.3] });
    for (const x of [-1.2, 0, 1.2]) { const m = mannequin(sg, { at: [X + x, y0, 0], s: x ? 1.3 : 1.6, name: x ? (x < 0 ? "聖奧古斯丁(雕刻)" : "聖哲羅姆,帶著他的獅子(雕刻)") : "聖安東尼(雕刻,鍍金)" }); pose(m, { sit: x ? 0 : 1 }); }
    // a wing: a hinged group with a painted face front and back, each a panel carrying its scene
    const wing = (key, z, front, back) => [-1, 1].map(sx => {
      const p = new THREE.Group(); p.position.set(X + sx * Wd / 2, y0, z); key.add(p);
      part(p, box(Wd / 2, H, 0.08, 0.01), { pal: 'paper', name: "機翼", pos: [-sx * Wd / 4, H / 2, 0] }).userData.home = null;
      const f = panel(p, { at: [-sx * Wd / 4, 0.1, 0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: front.pal, name: front.name, ex: [0, 0, 0] });
      const b = panel(p, { at: [-sx * Wd / 4, 0.1, -0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: back.pal, name: back.name, ex: [0, 0, 0] }); b.group.rotation.y = Math.PI;
      p.updateMatrixWorld(true); front.draw(p, f, sx); back.draw(p, b, sx); p.traverse(o => o.userData && (o.userData.home = null));
      return p;
    });
    const ig = A('first', "第一次開啟", "天使報喜、天使音樂會與基督誕生、復活");
    const inner = wing(ig, 0.3,
      { pal: 'blue', name: "天使音樂會與基督誕生", draw: (p, q, sx) => sx < 0 ? [0.25, 0.5, 0.75].forEach(u => fig(p, q, [u, 0.1], 0.5, { pal: 'paper', name: "一位演奏古提琴的天使(音樂會)", lift: 0.04 })) : (fig(p, q, [0.4, 0.08], 0.45, { pose: 'sit', pal: 'paper', name: "瑪利亞抱著基督聖嬰(基督誕生)", lift: 0.04 }), disc(p, q, [0.7, 0.85], 0.1, { pal: 'paper', name: "聖父上帝,置身於迸發的光芒中", lift: 0.04 })) },
      { pal: 'base', name: "內側翼板的背面(安東尼與保羅;聖安東尼的誘惑)", draw: (p, q, sx) => fig(p, q, [0.5, 0.08], 0.5, { pose: sx < 0 ? 'sit' : 'stand', pal: 'dark', name: sx < 0 ? "聖安東尼拜訪隱士聖保羅" : "聖安東尼受到惡魔折磨", lift: 0.04 }) });
    const og = A('closed', "闔上時:受難圖", "身體布滿瘡,如同病人自己的身體");
    const outer = wing(og, 0.45,
      { pal: 'red', name: "受難圖", draw: (p, q, sx) => { if (sx < 0) { sil(p, q, [[0.86, 0.05], [0.92, 0.05], [0.92, 0.98], [0.86, 0.98]], { pal: 'ink', name: "十字架", lift: 0.03 }); sil(p, q, [[0.2, 0.8], [1, 0.82], [1, 0.86], [0.2, 0.85]], { pal: 'ink', name: "十字架的橫木,在他的重量下彎曲", lift: 0.03 }); fig(p, q, [0.89, 0.25], 0.62, { pose: 'nude', w: 1.3, pal: 'dark', name: "基督,身形巨大而扭曲,滿身瘡口", lift: 0.06, extra: [[[-0.1, 0.82], [-0.75, 0.95], [-0.75, 0.9], [-0.1, 0.76]]] }); fig(p, q, [0.25, 0.05], 0.55, { lean: 0.2, pal: 'paper', name: "瑪利亞,昏厥,被約翰扶住", lift: 0.05 }); fig(p, q, [0.6, 0.05], 0.3, { pose: 'kneel', pal: 'paper', name: "抹大拉的馬利亞,跪著,絞扭著雙手", lift: 0.05 }); } else { fig(p, q, [0.45, 0.05], 0.62, { pal: 'paper', name: "施洗者約翰,指向基督", lift: 0.05, extra: [[[-0.08, 0.72], [-0.4, 0.8], [-0.4, 0.76], [-0.08, 0.66]]] }); sil(p, q, circ([0.75, 0.1], 0.07, 0.05, 10), { pal: 'paper', name: "神的羔羊,帶著十字架", lift: 0.05 }); } } },
      { pal: 'blue', name: "外側翼板的背面(天使報喜;復活)", draw: (p, q, sx) => sx < 0 ? (fig(p, q, [0.3, 0.08], 0.55, { pose: 'kneel', pal: 'paper', name: "天使報喜中的瑪利亞", lift: 0.04 }), fig(p, q, [0.7, 0.3], 0.55, { lean: -0.2, pal: 'paper', name: "加百列,疾飛而入", lift: 0.04 })) : (disc(p, q, [0.5, 0.65], 0.25, { pal: 'paper', name: "身處熾烈光環中的復活基督(復活)", lift: 0.04 }), fig(p, q, [0.3, 0.05], 0.25, { pose: 'back', pal: 'dark', name: "一名士兵,被擊倒", lift: 0.06 })) });
    labels.push(mark("闔上:受難圖", () => V(X, y0 + H + 0.5, 0.5)), mark('shrine', () => V(X + Wd / 2 + 0.5, y0 + H, 0), 'axis'), mark("〈哀悼基督〉", () => V(X, 0.05, 0.6), 'axis'));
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
    const X = ST.rubens, pan = easel(root, X, { w: 3, h: 4.4, name: "畫布(畫布油畫)" });
    const pg = A('rubens', W(86).title, `${W(86).artist} · ${W(86).date}`);
    sil(pg, pan, [[0.5, 0.03], [0.97, 0.03], [0.97, 0.3], [0.8, 0.36], [0.6, 0.3]], { pal: 'base', tone: 'mid', name: "一片風景,戰爭的硝煙逐漸消散", lift: 0.03, d: 0.01 });
    fig(pg, pan, [0.32, 0.18], 0.62, { pal: 'base', name: "法蘭西的擬人像,戴著頭盔,向他進言", lift: 0.05 });
    fig(pg, pan, [0.2, 0.04], 0.68, { w: 1.2, pal: 'ink', name: "亨利四世,身穿盔甲", lift: 0.08 });
    fig(pg, pan, [0.1, 0.02], 0.14, { pose: 'sit', pal: 'base', name: "一個丘比特在把玩亨利的頭盔", lift: 0.1 });
    fig(pg, pan, [0.25, 0.02], 0.13, { pose: 'sit', flip: true, pal: 'base', name: "一個丘比特在把玩他的盾牌", lift: 0.1 });
    fig(pg, pan, [0.52, 0.18], 0.36, { pose: 'nude', lean: 0.15, pal: 'dark', name: "丘比特,高舉著肖像", lift: 0.05 });
    fig(pg, pan, [0.8, 0.12], 0.52, { lean: -0.12, pal: 'dark', name: "婚姻之神許門(Hymen),高舉著肖像", lift: 0.05 });
    const gg = A('gods', "朱庇特與朱諾", "諸天之神,為這樁婚事祝福");
    sil(gg, pan, [...circ([0.65, 0.84], 0.32, 0.1, 14)], { pal: 'paper', tone: 'mid', name: "雲", lift: 0.04 });
    fig(gg, pan, [0.55, 0.8], 0.17, { pose: 'sit', pal: 'blue', name: "朱庇特,與他的老鷹", lift: 0.07 });
    fig(gg, pan, [0.75, 0.8], 0.16, { pose: 'sit', flip: true, pal: 'blue', name: "朱諾,與她的孔雀", lift: 0.07 });
    const qg = A('portrait', "肖像", "瑪麗·德·梅迪奇,被呈給國王看:這組系列畫的女主角");
    const por = cell(qg, pan, [0.5, 0.45, 0.72, 0.68], { pal: 'red', name: "瑪麗·德·梅迪奇的肖像", lift: 0.12 }); por.userData.home = null;
    const gz = guide(qg, pan, [0.25, 0.65], [0.6, 0.56], { pal: 'red', name: "亨利的目光,緊盯著肖像", r: 0.02, lift: 0.17 });
    labels.push(mark('portrait', () => pan.P(0.62, 0.75, 0.3)), mark("朱庇特與朱諾", () => pan.P(0.65, 1.04, 0.2), 'axis'), mark("亨利四世", () => pan.P(0.2, -0.05, 0.3), 'axis'));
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
    ground(root, { at: [X - 4, 0, 0], w: 30, d: 12, name: "花園" });
    const pg = A('palace', "宮殿", `1669 年起由勒沃負責,1678 年起由哈杜安-孟莎負責;宮廷於 ${M.MIRRORS.court} 年遷入`);
    // the main block in a U round the courts, the wings north and south of it (x, z, w, d)
    for (const [x, z, w, d, nm] of [[0, 0, 0.4, 0.72, "主體建築的花園正面(鏡廳位於窗戶後方)"], [0.6, -0.42, 0.9, 0.22, "主體建築,大理石庭院的北側"], [0.6, 0.42, 0.9, 0.22, "主體建築,大理石庭院的南側"], [0.9, 0, 0.3, 0.4, "國王的寢室,位於大理石庭院的中心"],
      [0.25, -1.36, 0.42, 1.95, "北翼"], [0.25, 1.36, 0.42, 1.95, "南翼(王子們的側翼)"], [1.6, -1.0, 0.8, 0.25, "大臣們的側翼"], [1.6, 1.0, 0.8, 0.25, "大臣們的側翼"]])
      part(pg, box(w, nm.startsWith('The king') ? 0.7 : 0.5, d, 0.02), { pal: nm.startsWith('The king') ? 'red' : 'paper', name: nm, pos: [X + x, (nm.startsWith('The king') ? 0.7 : 0.5) / 2, z] });
    for (let i = 0; i < M.MIRRORS.arches; i++) part(pg, box(0.03, 0.3, 0.02, 0.005), { pal: 'dark', name: "鏡廳的鏡面拱(正對著一扇窗)", pos: [X - 0.21, 0.25, (i / (M.MIRRORS.arches - 1) - 0.5) * M.MIRRORS.m * k] });
    slab(pg, [[1.05, -0.3], [2.6, -1.2], [2.6, 1.2], [1.05, 0.3]], { at: [X, 0.01, 0], h: 0.04, pal: 'base', name: "庭院向國王所在處逐漸收窄" });
    for (const [a, z1] of [[0, 0], [1, -3.2], [-1, 3.2]]) { const r = rod(pg, { r: 0.12, pal: 'base', name: "從城鎮通來的林蔭大道(通往巴黎、聖克盧、索鎮的大道)" }); setRod(r, V(X + 2.8, 0.03, 0), V(X + 8.5, 0.03, z1)); }
    for (let i = 0; i < 2; i++) for (const sz of [-1, 1]) part(pg, box(1.0, 0.04, 1.3, 0.01), { pal: 'base', tone: 'lo', name: "花壇(修剪整齊的幾何形花圃)", pos: [X - 0.9 - i * 1.1, 0.02, sz * 0.9] });
    part(pg, cyl(0.35, 0.06, 20), { pal: 'paper', name: "拉朵娜噴泉", pos: [X - 2.3, 0.03, 0] });
    part(pg, box(2.2, 0.04, 0.45, 0.01), { pal: 'base', name: "皇家步道(綠毯,Tapis Vert),位於軸線上的草坪", pos: [X - 3.6, 0.02, 0] });
    for (const sz of [-1, 1]) part(pg, box(2.6, 0.5, 3.0, 0.02), { pal: 'base', tone: 'lo', name: "樹叢園(bosquets):被小徑切開的小樹林", pos: [X - 3.6, 0.25, sz * 1.9] });
    const cg = A('canal', "大運河", "位於軸線遠端的十字形水道");
    part(cg, cyl(0.45, 0.06, 20), { pal: 'blue', name: "阿波羅噴泉(太陽神從水中升起)", pos: [X - 5, 0.03, 0] });
    part(cg, box(1670 * k, 0.05, 62 * k * 1.6, 0.01), { pal: 'blue', name: "大運河", pos: [X - 5.4 - 1670 * k / 2, 0.03, 0] }); part(cg, box(0.5, 0.05, 1070 * k, 0.01), { pal: 'blue', name: "大運河(十字的橫臂)", pos: [X - 5.4 - 0.33 * 1670 * k, 0.03, 0] });
    const ag = A('axis', "軸線", "城鎮、庭院、國王的臥室、花園、運河、落日");
    const ax = rod(ag, { r: 0.05, pal: 'red', name: "東西向軸線" }); setRod(ax, V(X + 8.5, 0.12, 0), V(X - 17.5, 0.12, 0));
    const sun = part(ag, new THREE.SphereGeometry(0.45, 20, 14), { pal: 'red', tone: 'lit', name: "太陽:路易十四的徽記" }); sun.userData.home = null;
    labels.push(mark("國王的臥室", () => V(X + 1.1, 1.3, 0), 'axis'), mark("鏡廳", () => V(X - 0.3, 1.0, -0.6), 'axis'), mark("大運河", () => V(X - 12, 0.4, 3.8), 'axis'), mark('town', () => V(X + 7, 0.4, 2), 'axis'), mark('E', () => V(X + 9, 0.3, 0), 'axis'), mark('W', () => V(X - 18, 0.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'versailles'), p = M.sunU(u); sun.position.set(X + 7 - 24 * p, 0.4 + 5 * Math.sin(Math.PI * p), 0); grow(sun, ends(u, 0.05)); });
  }

  // ---------- 3.4 the Virgin of Guadalupe: a mandorla of rays, four apparition scenes in the corners ----------
  {
    SC = 'guadalupe';
    // Miguel González, 1698, enconchado (about 100 × 70 cm): the Virgin standing, head bowed to her right, hands joined,
    // her starry mantle falling in a long triangle; a crescent moon and an angel with spread wings at her feet; a
    // mandorla of golden rays; four oval scenes of the apparitions to Juan Diego in the corners, flowers between;
    // flecks of mother-of-pearl set into the paint
    const X = ST.guadalupe, pan = easel(root, X, { w: 3, h: 4.2, name: "嵌板(木上油彩與珍珠母貝鑲嵌)" });
    const pg = A('guadalupe', W(95).title, `${W(95).artist} · ${W(95).date.split('.')[0]}`);
    sil(pg, pan, [[0.36, 0.2], [0.64, 0.2], [0.6, 0.5], [0.57, 0.68], [0.53, 0.77], [0.47, 0.77], [0.43, 0.68], [0.4, 0.5]], { pal: 'dark', name: "綴滿星辰的藍綠色披風", lift: 0.06 });
    sil(pg, pan, [[0.44, 0.22], [0.56, 0.22], [0.54, 0.6], [0.46, 0.6]], { pal: 'base', name: "繡有金花的玫瑰色長袍", lift: 0.09 });
    sil(pg, pan, circ([0.51, 0.73], 0.035, 0.03, 12), { pal: 'base', name: "她的臉,朝她的右側低垂", lift: 0.1 });
    sil(pg, pan, [[0.49, 0.5], [0.52, 0.5], [0.51, 0.6]], { pal: 'paper', name: "雙手合十祈禱", lift: 0.13 });
    sil(pg, pan, [...circ([0.5, 0.21], 0.1, 0.05, 12, Math.PI, TAU), [0.58, 0.19], ...circ([0.5, 0.2], 0.08, 0.03, 10, 0, -Math.PI).slice(1, -1), [0.42, 0.19]], { pal: 'ink', name: "新月", lift: 0.07 });
    fig(pg, pan, [0.5, 0.06], 0.12, { pal: 'paper', name: "一位天使托著月亮與她的披風", lift: 0.08, extra: [[[-0.1, 0.7], [-0.9, 1.0], [-0.8, 0.6]], [[0.1, 0.7], [0.9, 1.0], [0.8, 0.6]]] });
    let sd = 3; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) disc(pg, pan, [0.06 + 0.88 * rn(), 0.04 + 0.92 * rn()], 0.012, { pal: 'paper', name: "珍珠母鑲嵌(enconchado)", lift: 0.05, d: 0.01 });
    const mg = A('mandorla', "杏仁形光環", "環繞她的光之身體:四周都是光芒");
    ring(mg, pan, [0.5, 0.5], 0.18, 0.33, { pal: 'red', name: "杏仁形光環", r: 0.022, lift: 0.12 }, 24);
    for (let i = 0; i < 28; i++) { const a = TAU * i / 28; guide(mg, pan, [0.5 + 0.19 * Math.cos(a), 0.5 + 0.35 * Math.sin(a)], [0.5 + (i % 2 ? 0.23 : 0.26) * Math.cos(a), 0.5 + (i % 2 ? 0.41 : 0.45) * Math.sin(a)], { pal: 'red', name: "光線", r: 0.012, lift: 0.12 }); }
    const sg = A('scenes', "顯現的景象", "胡安·迭戈的故事,畫在四個角落的場景中");
    const SC4 = ["胡安·迭戈(Juan Diego)在特佩亞克山丘遇見聖母", "聖母再次向他顯現", "她要他去採玫瑰", "他在主教面前攤開斗篷:她的像顯現出來"];
    const sc = [[0.14, 0.86], [0.86, 0.86], [0.14, 0.14], [0.86, 0.14]].map(([u, v], i) => { const g = new THREE.Group(); sg.add(g); sil(g, pan, circ([u, v], 0.11, 0.08, 16), { pal: 'blue', name: SC4[i], lift: 0.04 }); fig(g, pan, [u - 0.04, v - 0.06], 0.1, { pose: 'kneel', pal: 'paper', name: "胡安·迭戈", lift: 0.08 }); fig(g, pan, [u + 0.04, v - 0.06], 0.12, { pal: i === 3 ? 'ink' : 'paper', name: i === 3 ? "主教蘇馬拉加(Zumárraga)" : "顯現的聖母", lift: 0.08 }); g.children.forEach(m => m.userData.home = null); return g; });
    labels.push(mark('mandorla', () => pan.P(0.5, 1.02, 0.3)), mark('apparitions', () => pan.P(1.08, 0.88, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'guadalupe'); sc.forEach((g, i) => { const k = smooth(0.08 + 0.18 * i, 0.16 + 0.18 * i, u) * (1 - smooth(0.93, 0.99, u)); g.visible = k > 0.02; g.position.z = 0.3 * (1 - k); }); });
  }

  // ---------- 3.4 a casta painting: a family, and the label that names the mixture ----------
  {
    SC = 'casta';
    // attributed to Juan Rodríguez Juárez, c. 1715, about 81 × 105 cm: the Spanish father at the left in a European coat,
    // the Indigenous mother at the right in a huipil, their mestizo child between them; an interior opening onto a
    // landscape behind; the inscription naming the mixture lettered across the canvas
    const X = ST.casta, pan = easel(root, X, { w: 3.4, h: 2.8, name: "畫布(畫布油畫)" });
    const pg = A('casta', W(97).title, `${W(97).artist} · ${W(97).date}`);
    cell(pg, pan, [0.4, 0.3, 0.98, 0.8], { pal: 'base', tone: 'lo', name: "房間外所見的風景", lift: 0.03, d: 0.01 });
    sil(pg, pan, [[0.4, 0.3], [0.55, 0.42], [0.7, 0.38], [0.85, 0.48], [0.98, 0.42], [0.98, 0.3]], { pal: 'paper', tone: 'mid', name: "丘陵", lift: 0.05, d: 0.01 });
    fig(pg, pan, [0.22, 0.03], 0.75, { w: 1.15, pal: 'ink', name: "西班牙父親,身穿歐式外套、領巾與假髮", lift: 0.07, extra: [[[0.08, 0.6], [0.35, 0.5], [0.35, 0.46], [0.08, 0.54]]] });
    fig(pg, pan, [0.76, 0.03], 0.7, { w: 1.4, pal: 'dark', name: "原住民母親,身穿刺繡 huipil", lift: 0.07 });
    cell(pg, pan, [0.67, 0.28, 0.85, 0.48], { pal: 'paper', name: "huipil 上的刺繡嵌片", lift: 0.12 });
    fig(pg, pan, [0.49, 0.03], 0.4, { pal: 'base', name: "他們的孩子:梅斯蒂索人", lift: 0.09 });
    const lg = A('label', "標籤", "寫明父母與孩子類別的銘文");
    cell(lg, pan, [0.1, 0.85, 0.9, 0.95], { pal: 'blue', name: "銘文:“De Español y de India, produce Mestizo”", lift: 0.05 });
    const fg = A('family', "家庭的三角形", "父親、母親、孩子:一個理想化、井然有序的家庭");
    const tri = outline(fg, pan, [[0.22, 0.7], [0.76, 0.65], [0.49, 0.38]], { pal: 'red', name: "這個家庭的三角形", r: 0.025, lift: 0.16 });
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
    const sg = A('series', `一組共 ${n} 幅`, `六幅畫作,從 ${M.HOGARTH.prints} 年起被製成版畫出售`);
    const small = Array.from({ length: n }, (_, i) => { const p = panel(sg, { at: [X - 3.75 + i * 1.5, 3.2, -1.6], w: 1.3, h: 1, name: `場景 ${i + 1}` }); p.group.updateMatrixWorld(true); [0.25, 0.5, 0.75].forEach(u => fig(sg, p, [u + 0.05 * Math.sin(i + u * 9), 0.08], 0.5 + 0.1 * ((i + u * 4) % 2), { w: 1.2, pal: 'dark', name: `場景 ${i + 1}:${["婚約", "Tête à Tête", "檢視", "梳妝", "浴場", "夫人之死"][i]}`, lift: 0.04, d: 0.02 })); return p; });
    const hl = Array.from({ length: 4 }, () => rod(sg, { r: 0.04, pal: 'red', name: "故事,一景接一景" }));
    const pan = easel(root, X, { w: 3.6, h: 2.8, z: 0.6, name: "Tête à Tête(油彩,畫布)" });
    const tg = A('tete', "Tête à Tête", "隔天早晨:丈夫與妻子各自望向別處");
    sil(tg, pan, [[0.62, 0.3], [0.98, 0.3], [0.98, 0.95], [0.62, 0.95], [0.62, 0.85], [0.8, 0.85], [0.8, 0.85]], { pal: 'base', tone: 'lo', name: "拱門後方的後室", lift: 0.02, d: 0.01 });
    for (const u of [0.68, 0.76, 0.84, 0.92]) cell(tg, pan, [u - 0.012, 0.32, u + 0.012, 0.85], { pal: 'paper', name: "後室的柱", lift: 0.04 });
    fig(tg, pan, [0.87, 0.32], 0.26, { pal: 'dark', name: "一名僕人在翻倒的椅子間打呵欠", lift: 0.06 });
    cell(tg, pan, [0.22, 0.5, 0.56, 0.58], { pal: 'dark', name: "壁爐台上擺滿裝飾品與一座時鐘", lift: 0.04 });
    cell(tg, pan, [0.3, 0.62, 0.48, 0.9], { pal: 'base', name: "壁爐上方畫著廢墟中的丘比特", lift: 0.04 });
    fig(tg, pan, [0.46, 0.05], 0.42, { pose: 'sit', rot: -0.25, w: 1.2, pal: 'ink', name: "年輕的子爵癱坐著;口袋裡有一頂女人的帽子", lift: 0.08 });
    fig(tg, pan, [0.68, 0.05], 0.44, { pose: 'sit', flip: true, w: 1.3, pal: 'dark', name: "他的妻子,打了一夜牌後伸著懶腰", lift: 0.08, extra: [[[0.08, 0.6], [0.3, 0.85], [0.26, 0.88], [0.04, 0.66]]] });
    sil(tg, pan, circ([0.4, 0.06], 0.035, 0.025, 10), { pal: 'dark', name: "一隻狗正在嗅帽子", lift: 0.1 });
    sil(tg, pan, [[0.28, 0.04], [0.36, 0.08], [0.355, 0.09], [0.275, 0.05]], { pal: 'ink', name: "他的劍,折斷在地板上", lift: 0.08 });
    const gz = [[[0.47, 0.4], [0.38, 0.6]], [[0.69, 0.43], [0.85, 0.62]]].map(([a, b]) => guide(tg, pan, a, b, { pal: 'red', name: "一道目光,從對方身上移開", r: 0.02, lift: 0.16 }));
    const stg = A('steward', "管家", "帶著一疊未付的帳單離開,舉手表示絕望");
    fig(stg, pan, [0.12, 0.05], 0.6, { lean: -0.15, pal: 'blue', name: "拿著未付帳單的管家", lift: 0.07, extra: [[[0.06, 0.75], [0.25, 0.95], [0.21, 0.98], [0.02, 0.8]]] });
    labels.push(mark("丈夫 · 妻子", () => pan.P(0.58, 0.97, 0.3)), mark('steward', () => pan.P(0.14, 0.72, 0.3), 'axis'), mark("這個系列", () => V(X, 4.5, -1.6), 'axis'));
    ups.push(s => { const f = Math.min(n - 1, Math.floor(n * smooth(0.02, 0.8, M.U(s, 'hogarth')))), p = small[f], c = [[0, 0], [1, 0], [1, 1], [0, 1]]; hl.forEach((r, k) => setRod(r, p.P(...c[k], 0.1), p.P(...c[(k + 1) % 4], 0.1))); });
  }

  // ---------- 3.5 the Arnolfini Portrait: several vanishing points, a mirror that shows two more people ----------
  {
    SC = 'arnolfini';
    // National Gallery, London, about 82 × 60 cm: Giovanni Arnolfini at the left in a huge black hat and fur-trimmed cloak,
    // his right hand raised; his wife at the right in a green dress gathered up before her, a white headdress; the window
    // at the left with oranges on the sill and chest; the bed with red hangings at the right; a brass chandelier with one
    // candle lit; the convex mirror on the back wall, the signature above it; a little dog, and pattens on the floor
    const X = ST.arnolfini, pan = easel(root, X, { w: 2.6, h: 3.6, z: -1.2, name: "畫板(木板油畫)" });
    const pg = A('arnolfini', W(68).title, `${W(68).artist} · ${W(68).date}`);
    sil(pg, pan, [[0, 0], [1, 0], [0.82, 0.35], [0.12, 0.38]], { pal: 'base', tone: 'mid', name: "地板,向遠處退去", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.0, 0.5, 0.12, 0.95], { pal: 'paper', name: "窗戶,百葉窗敞開", lift: 0.04 });
    cell(pg, pan, [0.02, 0.38, 0.14, 0.46], { pal: 'dark', name: "窗下的箱子,上面和窗台上擺著柳橙(奢華)", lift: 0.05 });
    sil(pg, pan, [[0.7, 0.08], [1, 0.05], [1, 0.95], [0.78, 0.92], [0.74, 0.6]], { pal: 'dark', tone: 'mid', name: "掛著紅色帷幔的床", lift: 0.04 });
    fig(pg, pan, [0.3, 0.06], 0.74, { w: 1.2, pal: 'ink', name: "喬瓦尼·阿諾菲尼,舉著手", lift: 0.08, extra: [[[0.1, 0.7], [0.22, 0.78], [0.2, 0.8], [0.08, 0.74]]] });
    sil(pg, pan, [[0.2, 0.76], [0.4, 0.76], [0.37, 0.86], [0.23, 0.86]], { pal: 'ink', name: "一頂巨大的黑色草帽", lift: 0.12 });
    fig(pg, pan, [0.63, 0.05], 0.68, { w: 1.7, lean: -0.05, pal: 'dark', name: "他的妻子,身穿綠色洋裝,裙襬在身前撩起", lift: 0.08 });
    sil(pg, pan, circ([0.6, 0.68], 0.06, 0.035, 12), { pal: 'paper', name: "白色頭飾", lift: 0.12 });
    cell(pg, pan, [0.44, 0.03, 0.54, 0.1], { pal: 'dark', name: "一隻小狗(忠誠,或單純是寵物)", lift: 0.1 });
    cell(pg, pan, [0.06, 0.03, 0.14, 0.06], { pal: 'ink', name: "木底套鞋(pattens),已脫下", lift: 0.1 });
    sil(pg, pan, [[0.44, 0.88], [0.56, 0.88], [0.6, 0.96], [0.5, 0.92], [0.4, 0.96]], { pal: 'dark', name: "黃銅吊燈,點著一支蠟燭", lift: 0.06 });
    const vg = A('perspective', "憑目測的透視", "線條在好幾個點交會,而不是一個點");
    const vps = [[0.5, 0.42], [0.47, 0.5], [0.54, 0.47]];
    [[[0, 0.02], 0], [[0.3, 0], 0], [[1, 0.05], 0], [[0, 0.95], 1], [[0.1, 0.62], 1], [[1, 0.98], 2], [[1, 0.8], 2]].forEach(([a, k]) => guide(vg, pan, a, vps[k], { pal: 'red', name: "正交線", r: 0.014, lift: 0.16 }));
    vps.forEach(p => pt(vg, pan, p, { name: "一個消失點", r: 0.04 }));
    const mg = A('mirror', "凸面鏡", "門口的兩個人影,也就是觀者所站的位置");
    part(mg, cyl(0.2, 0.05, 24).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "凸面鏡,四周環繞著十個受難場景", pos: pan.P(0.5, 0.58, 0.12).toArray() });
    const wit = [-0.3, 0.3].map(dx => { const m = part(mg, cyl(0.2, 1.4, 16, 0.14), { pal: 'blue', name: "門口的一位見證者(只在鏡中可見)", pos: [X + dx, 1, 3] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.018, pal: 'blue', name: "反射" }));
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
    const X = ST.mendoza, pan = easel(root, X, { w: 3, h: 4.2, name: "紙頁(墨與顏料)" });
    const pg = A('page', "特諾奇提特蘭的建城", `${M.MENDOZA.founded}:湖中岩石上的仙人掌上有一隻鷹`);
    outline(pg, pan, [[0.1, 0.3], [0.9, 0.3], [0.9, 0.9], [0.1, 0.9]], { pal: 'blue', name: "環繞島嶼城市的湖", r: 0.02, lift: 0.06 });
    sil(pg, pan, [[0.45, 0.47], [0.55, 0.47], [0.53, 0.52], [0.47, 0.52]], { pal: 'dark', name: "一塊岩石(象形符號 tetl)", lift: 0.06 });
    for (const [u, v, r] of [[0.5, 0.56, 0.035], [0.46, 0.6, 0.03], [0.54, 0.6, 0.03]]) disc(pg, pan, [u, v], r * 0.6, { pal: 'base', name: "仙人掌葉片(tenochtli)", lift: 0.08 });
    sil(pg, pan, [[0.45, 0.63], [0.5, 0.62], [0.56, 0.66], [0.6, 0.72], [0.53, 0.69], [0.52, 0.73], [0.48, 0.7], [0.4, 0.72], [0.44, 0.66]], { pal: 'ink', name: "老鷹,展開雙翼,停在仙人掌上", lift: 0.1 });
    disc(pg, pan, [0.5, 0.41], 0.04, { pal: 'paper', name: "盾牌與箭(戰爭、征服)", lift: 0.07 });
    const fd = [[0.25, 0.4], [0.2, 0.52], [0.25, 0.64], [0.35, 0.74], [0.65, 0.74], [0.75, 0.64], [0.8, 0.52], [0.75, 0.4], [0.35, 0.33], [0.65, 0.33]];
    fd.slice(0, M.MENDOZA.founders).forEach(([u, v], i) => { cell(pg, pan, [u - 0.035, v - 0.035, u + 0.035, v - 0.025], { pal: 'base', name: "蘆葦蓆(權威的座位)", lift: 0.05 }); fig(pg, pan, [u, v - 0.025], 0.07, { pose: 'sit', flip: u > 0.5, w: 1.2, pal: i === 1 ? 'ink' : 'dark', name: i === 1 ? "特諾奇,建城者的領袖" : "其中一位建城者", lift: 0.06 }); });
    sil(pg, pan, [[0.6, 0.45], [0.68, 0.45], [0.68, 0.55], [0.6, 0.55]], { pal: 'base', name: "頭骨架(tzompantli)", lift: 0.05 });
    for (let k = 0; k < 3; k++) guide(pg, pan, [0.6, 0.47 + 0.035 * k], [0.68, 0.47 + 0.035 * k], { pal: 'ink', name: "頭骨架(tzompantli)", r: 0.008, lift: 0.1 });
    cell(pg, pan, [0.1, 0.12, 0.9, 0.27], { pal: 'base', tone: 'lo', name: "下方:最初的征服", lift: 0.04, d: 0.01 });
    for (const [u, fl] of [[0.3, false], [0.7, true]]) { fig(pg, pan, [u - 0.06, 0.13], 0.12, { flip: fl, lean: 0.2, pal: 'dark', name: "一名墨西卡戰士,持盾與棍棒", lift: 0.07 }); fig(pg, pan, [u + 0.02, 0.13], 0.07, { pose: 'kneel', pal: 'base', name: "一名戰敗的敵人", lift: 0.07 }); sil(pg, pan, [[u + 0.06, 0.14], [u + 0.13, 0.15], [u + 0.12, 0.2], [u + 0.08, 0.21]], { pal: 'ink', name: u < 0.5 ? "科爾瓦坎(Colhuacan):其神廟傾倒,陷入火海" : "特納尤卡(Tenayuca):其神廟傾倒,陷入火海", lift: 0.07 }); }
    const cg = A('canals', "運河", "水道把城市分成四個部分");
    guide(cg, pan, [0.12, 0.31], [0.88, 0.88], { pal: 'blue', name: "運河", r: 0.02, lift: 0.08 }); guide(cg, pan, [0.12, 0.88], [0.88, 0.31], { pal: 'blue', name: "運河", r: 0.02, lift: 0.08 });
    const yg = A('years', `${M.MENDOZA.years} 個年份符號`, "邊框數算建城者統治的年數");
    const N = M.MENDOZA.years, side = [17, 9, 17, 8], pos = [];
    for (let i = 0; i < side[0]; i++) pos.push([0.05, 0.95 - 0.9 * i / (side[0] - 1)]);
    for (let i = 1; i <= side[1]; i++) pos.push([0.05 + 0.9 * i / (side[1] + 1), 0.05]);
    for (let i = 0; i < side[2]; i++) pos.push([0.95, 0.05 + 0.9 * i / (side[2] - 1)]);
    for (let i = 1; i <= side[3]; i++) pos.push([0.95 - 0.9 * i / (side[3] + 1), 0.95]);
    pos.forEach(([u, v]) => cell(pg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'base', name: "年份符號" }));
    const ys = pos.map(([u, v]) => { const m = cell(yg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'red', name: "年份符號(已數算)", lift: 0.06 }); m.userData.home = null; return m; });
    let y = 0;
    labels.push(mark("仙人掌上的鷹", () => pan.P(0.5, 0.78, 0.3)), { ...mark('', () => pan.P(0.5, -0.06, 0.2), 'board'), text: () => `${N} 年中的第 ${y} 年` });
    ups.push(s => { const u = M.U(s, 'mendoza'); y = M.mendozaYears(u); const o = 1 - smooth(0.93, 0.99, u); ys.forEach((m, i) => grow(m, i < y ? o : 0)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
