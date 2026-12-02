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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "육지" }); };

// ---------- local shapes ----------
// a board standing on the ground at x (a painting, a page, a print); matrices updated so guides can be placed at once
function easel(root, X, { w = 4, h = 3, z = 0, y = 0.3, name = "그림", pal = 'board', frame = 0.08, flat = false, parent = root } = {}) {
  if (!flat) part(root, box(w + 1.2, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "받침대", pos: [X, 0.25, z] });
  const pan = panel(parent, { at: [X, flat ? 0.05 : y, z], w, h, frame, pal, name, flat });
  pan.group.updateMatrixWorld(true);
  return pan;
}
// a block on a panel, but in any (identity-placed) group, so one panel's areas can belong to different assemblies
function cell(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "넓이", lift = 0.03, d = 0.04, rz = 0 } = {}) {
  const g = pan.group, c = pan.P((u0 + u1) / 2, (v0 + v1) / 2, lift + d / 2 - 0.03);
  const m = part(parent, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: c.toArray(), rot: [g.rotation.x, g.rotation.y, g.rotation.z + rz] });
  return m;
}
// a ring on a panel (a roundel, a mandorla): an n-sided outline of radii (ru, rv) in panel fractions
const ring = (parent, pan, [u, v], ru, rv, o = {}, n = 20) => outline(parent, pan, Array.from({ length: n }, (_, i) => [u + ru * Math.cos(TAU * i / n), v + rv * Math.sin(TAU * i / n)]), o);
// a straight beam between two points in the xy plane (at depth z): a flying buttress, a beam of a balance
function beam(parent, [x0, y0], [x1, y1], { z = 0, w = 0.3, h = 0.25, pal = 'paper', tone = 'mid', name = "보" } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  return part(parent, box(len, h, w, 0.02), { pal, tone, name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, z], rot: [0, 0, Math.atan2(y1 - y0, x1 - x0)] });
}
// an equilateral pointed vault (span w, shell t) extruded len along z: the Gothic nave's
function pointedVault(parent, { at = [0, 0, 0], w = 4, t = 0.15, len = 8, pal = 'paper', tone = 'mid', name = "리브 볼트", opacity } = {}) {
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
function pendentives(parent, { at = [0, 0, 0], s = 2, pal = 'red', tone = 'mid', name = "펜던티브", n = 14 } = {}) {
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
function turntable(root, X, { r = 1.6, name = "받침대" } = {}) {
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
function sil(parent, pan, polys, { pal = 'base', tone = 'hi', name = "넓이", lift = 0.04, d = 0.04 } = {}) {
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
function pierced(parent, { at = [0, 0, 0], len = 2, h = 2, t = 0.3, holes = [], along = 'z', pal = 'paper', tone = 'mid', name = "벽", ex = [0, 0, 0], mat } = {}) {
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
function flyer(parent, [x0, y0], [x1, y1], { z = 0, w = 0.28, t = 0.22, pal = 'red', tone = 'mid', name = "공중 버팀벽" } = {}) {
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
      mark("아메리카", () => maps.am.P(-100, -22, 0.2), 'axis'), mark("유럽", () => maps.eu.P(-10, 58, 0.2), 'axis'));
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
    ground(root, { at: [X, 0, -0.5], w: 12, d: 9, name: "응회암(무른 화산암)" });
    const gg = A('galleries', "회랑과 로쿨루스", "응회암을 파서 낸 통로, 죽은 이는 선반 모양 벽감에 안치");
    const segs = [[[-5, -0.6], [-2.5, -0.6]], [[-1.5, -0.6], [1.5, -0.6]], [[2.5, -0.6], [5, -0.6]], [[-5, 0.6], [-2.5, 0.6]], [[-1.5, 0.6], [5, 0.6]],
      [[-2.5, 0.6], [-2.5, 3.2]], [[-1.5, 0.6], [-1.5, 3.2]], [[-2.5, -0.6], [-2.5, -3.2]], [[-1.5, -0.6], [-1.5, -3.2]], [[1.5, -0.6], [1.5, -2.2]], [[2.5, -0.6], [2.5, -2.2]]];
    // loculi: stacked shelf graves, four rows, in every gallery wall (one merged mesh)
    const loc = [];
    for (const sg of segs) {
      walls(gg, sg, { at: [X, 0, 0], h, t: 0.3, pal: 'paper', tone: 'mid', name: "회랑 벽(응회암)" });
      const [[x0, z0], [x1, z1]] = sg, len = Math.hypot(x1 - x0, z1 - z0), nx = Math.floor(len / 0.62), along = x0 === x1 ? 'z' : 'x';
      for (let i = 0; i < nx; i++) for (let r = 0; r < 4; r++) {
        const t = (i + 0.5) / nx, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, lw = 0.42 + 0.08 * ((i + r) % 2);
        for (const sd of [-1, 1]) loc.push(box(along === 'x' ? lw : 0.04, 0.18, along === 'x' ? 0.04 : lw, 0.01).translate(X + x + (along === 'z' ? sd * 0.16 : 0), 0.22 + r * 0.33, z + (along === 'x' ? sd * 0.16 : 0)));
      }
    }
    part(gg, merge(loc), { pal: 'dark', tone: 'lo', name: "로쿨루스(타일이나 대리석으로 봉한 선반 무덤)" });
    // the stair down from the Via Salaria at the gallery's west end
    for (let i = 0; i < 6; i++) part(gg, box(0.32, h - i * 0.25, 1.1, 0.01), { pal: 'paper', tone: 'lo', name: "지상에서 내려가는 계단", pos: [X - 6.55 + i * 0.32, (h - i * 0.25) / 2, 0] });
    // the cubiculum: a small vaulted room, an orant on its back wall, the Good Shepherd on its side wall
    const cg = A('cubiculum', "쿠비쿨룸", "프레스코를 그린 작은 가족 매장실");
    walls(cg, [[0.6, -2.2], [0.6, -4.6], [3.4, -4.6], [3.4, -2.2], [2.5, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "쿠비쿨룸의 프레스코 벽" });
    walls(cg, [[1.5, -2.2], [0.6, -2.2]], { at: [X, 0, 0], h, t: 0.25, pal: 'red', tone: 'mid', name: "쿠비쿨룸의 프레스코 벽" });
    vault(cg, { at: [X + 2, h, -3.4], w: 2.8, len: 2.4, t: 0.08, pal: 'red', name: "채색한 둥근 천장", opacity: 0.15 });
    for (const sx of [-1, 1]) part(cg, box(0.3, 0.45, 2.1, 0.02), { pal: 'paper', name: "(장례 식사를 위한) 벤치", pos: [X + 2 + sx * 1.1, 0.22, -3.4] });
    const back = panel(cg, { at: [X + 2, 0.5, -4.44], w: 2.2, h: 0.95, frame: 0, pal: 'paper', name: "뒷벽의 반월창", ex: [0, 0, 0] }); back.group.updateMatrixWorld(true);
    fig(cg, back, [0.5, 0.05], 0.85, { pal: 'ink', name: "오란스: 두 팔을 들고 기도하는 여인", extra: [[[-0.08, 0.78], [-0.3, 0.98], [-0.36, 0.93], [-0.12, 0.7]], [[0.08, 0.78], [0.3, 0.98], [0.36, 0.93], [0.12, 0.7]]] });
    const side = panel(cg, { at: [X + 3.25, 0.4, -3.4], w: 1.4, h: 1, frame: 0, pal: 'paper', name: "측벽화", ex: [0, 0, 0] }); side.group.rotation.y = -Math.PI / 2; side.group.updateMatrixWorld(true);
    ring(cg, side, [0.5, 0.52], 0.33, 0.46, { pal: 'ink', name: "원형 메달리온", r: 0.018 }, 18);
    fig(cg, side, [0.5, 0.12], 0.72, { pal: 'ink', name: "어깨에 양을 걸친 선한 목자", extra: [[[-0.24, 0.8], [0.24, 0.8], [0.22, 0.9], [-0.22, 0.9]]] });
    const lamp = part(root, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'lit', name: "기름 등잔" }); lamp.userData.home = null;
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
    ground(root, { at: [X, 0, 0], w: 14, d: L + 3, name: "땅" });
    const ng = A('nave', "신랑: 아케이드, 트리포리움, 고창", `리브 볼트 높이 약 ${M.CHARTRES.vault} m`);
    pointedVault(ng, { at: [X, H, 0], w: 4, len: L, name: "뾰족한 리브 볼트", opacity: 0.85 });
    const roof = gable(ng, { at: [X, H + 0.3, 0], w: 4.9, d: L, h: 4.6, name: "둥근 천장 위의 목조 지붕", ex: [0, 0.6, 0] }); roof.material = shadeMat('paper', { opacity: 0.1 });
    const ag = A('aisles', "측랑", "더 낮고, 볼트가 얹혔으며, 벽에는 스테인드글라스가 열려 있다");
    const bg = A('buttress', "공중 버팀벽", "볼트의 바깥쪽 횡압력을 바깥의 기둥으로 전하는 반아치");
    // each bay of the nave wall: a pointed arcade arch, four triforium openings, two lancets under a small rose
    const bayHoles = [lancet(0, 0, bay - 0.5, aH), ...[-0.45, -0.15, 0.15, 0.45].map(c => [[c - 0.09, 3.2], [c + 0.09, 3.2], [c + 0.09, 3.65], [c - 0.09, 3.65]]),
      lancet(-0.29, 3.95, 0.4, 5.45), lancet(0.29, 3.95, 0.4, 5.45), circ([0, 5.72], 0.2, 0.2, 14)];
    for (let i = 0; i < nb; i++) {
      const z = -L / 2 + bay / 2 + i * bay;
      for (const sx of [-1, 1]) {
        pierced(ng, { at: [X + sx * 2.15, 0, z], len: bay, h: H, t: 0.3, holes: bayHoles, name: "신랑 벽: 아케이드, 트리포리움, 클리어스토리(스테인드글라스)", ex: [sx * 0.4, 0, 0] });
        pierced(ag, { at: [X + sx * 4, 0, z], len: bay, h: aH + 0.2, t: 0.25, holes: [lancet(0, 0.8, 0.55, 2.6)], name: "스테인드글라스 창을 낸 측랑 벽", ex: [sx * 0.4, 0, 0] });
        pointedVault(ag, { at: [X + sx * 3.07, 1.35, z], w: 1.62, t: 0.08, len: bay, name: "측랑 둥근 천장", opacity: 0.85 });
      }
    }
    for (const sx of [-1, 1]) {
      beam(ag, [X + sx * 4.15, 3.25], [X + sx * 2.3, 3.85], { w: L, h: 0.08, pal: 'base', name: "측랑 지붕" });
      for (let i = 0; i <= nb; i++) part(ng, cyl(0.07, H, 10), { pal: 'paper', name: "기둥에서 둥근 천장의 리브로 솟은 샤프트", pos: [X + sx * 1.95, H / 2, -L / 2 + i * bay] });
    }
    // buttress piers at every bay division, two flyers each, a pinnacle on top
    for (let i = 0; i <= nb; i++) {
      const z = -L / 2 + i * bay;
      for (const sx of [-1, 1]) {
        part(bg, box(1.4, 3.3, 0.5, 0.03), { pal: 'red', name: "(아래쪽) 버트레스 기둥", pos: [X + sx * 4.7, 1.65, z] });
        part(bg, box(0.7, 3.2, 0.5, 0.03), { pal: 'red', name: "버팀벽 기둥", pos: [X + sx * 5.05, 4.9, z] });
        part(bg, new THREE.ConeGeometry(0.3, 1.2, 4).rotateY(Math.PI / 4), { pal: 'red', name: "(무게로 기둥을 안정시키는) 피너클", pos: [X + sx * 5.05, 7.1, z] });
        flyer(bg, [X + sx * 4.72, 5.7], [X + sx * 2.32, 6.6], { z, name: "플라잉 버트레스(위쪽 플라이어)" });
        flyer(bg, [X + sx * 4.72, 4.5], [X + sx * 2.32, 5.25], { z, w: 0.24, t: 0.2, name: "공중 버팀벽(아래쪽 아치)" });
      }
    }
    // the west wall seen from inside: the rose window over three lancets, the Royal Portal's three doors below
    pierced(ng, { at: [X, 0, -L / 2 - 0.15], len: 4.6, h: H + 3.4, t: 0.3, along: 'x', name: "서쪽 벽: 장미창, 랜싯 창, 왕의 문",
      holes: [circ([0, 7.3], 1.25, 1.25, 28), lancet(-0.95, 3.6, 0.6, 5.6), lancet(0, 3.6, 0.6, 5.6), lancet(0.95, 3.6, 0.6, 5.6), roundHead(-1.4, 0, 0.6, 1.7), roundHead(0, 0, 0.75, 2), roundHead(1.4, 0, 0.6, 1.7)] });
    part(ng, new THREE.TorusGeometry(0.5, 0.05, 6, 24), { pal: 'paper', name: "장미창: 트레이서리", pos: [X, 7.3, -L / 2 - 0.15] });
    for (let k = 0; k < 12; k++) beam(ng, [X + 0.5 * Math.cos(TAU * k / 12), 7.3 + 0.5 * Math.sin(TAU * k / 12)], [X + 1.25 * Math.cos(TAU * k / 12), 7.3 + 1.25 * Math.sin(TAU * k / 12)], { z: -L / 2 - 0.15, w: 0.1, h: 0.06, name: "장미창: 트레이서리" });
    const th = [-1, 1].map(() => arrow(root, 'blue', { name: "볼트의 횡압력" })), back = [-1, 1].map(() => arrow(root, 'red', { name: "되받아 미는 버팀벽" }));
    labels.push(mark("공중 버팀벽", () => V(X + 4.4, 7.9, L / 2)), mark('clerestory', () => V(X - 2.3, 5, L / 2 + 0.2), 'axis'), mark('triforium', () => V(X - 2.3, 3.45, L / 2 + 0.2), 'axis'), mark('arcade', () => V(X - 2.3, 1.6, L / 2 + 0.2), 'axis'), mark("장미창", () => V(X, H + 4.2, -L / 2), 'axis'));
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
    ground(root, { at: [X + 1.6, 0, 0], w: L + 6, d: Wd + 4, name: "땅" });
    const cg = A('chapel', "예배당", `파도바, ${M.ARENA.consecrated}년 봉헌: 소박한 벽돌 상자`);
    part(cg, box(L, Hh, 0.15, 0.01), { pal: 'paper', tone: 'mid', name: "북쪽 벽(창 없음: 전부 프레스코)", pos: [X, Hh / 2, -Wd / 2] });
    // the entrance (west) wall with the Last Judgment over a triple window; the chancel arch at the altar end
    pierced(cg, { at: [X - L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 0.5, 1.1), lancet(-0.25, 2.2, 0.16, 2.6), lancet(0, 2.2, 0.16, 2.7), lancet(0.25, 2.2, 0.16, 2.6)], name: "입구 벽: 최후의 심판" });
    pierced(cg, { at: [X + L / 2, 0, 0], len: Wd, h: Hh, t: 0.15, holes: [roundHead(0, 0, 1.3, 2.3)], name: "제단 앞 아치: 수태고지, 그 위에 왕좌에 앉은 하느님" });
    part(cg, box(L, 0.6, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "남쪽 벽(잘라 낸 모습, 높은 창 여섯 개)", pos: [X, 0.3, Wd / 2] });
    const vg = A('vault', "원통 볼트", "파랗게 칠하고 금별을 박았다");
    vault(vg, { at: [X, Hh, 0], w: Wd, len: L, pal: 'blue', name: "원통 볼트, 별이 있는 파랑", opacity: 0.45 }).rotation.y = Math.PI / 2;
    const pan = easel(root, X, { w: L - 0.4, h: Hh - 0.2, z: -Wd / 2 + 0.1, y: 0.1, frame: 0, pal: 'paper', name: "북쪽 벽" });
    const tg = A('tiers', "서사의 세 단", "요아킴과 안나, 성모, 이어서 그리스도의 생애와 수난");
    const cells = [];
    for (let t = 0; t < tiers; t++) for (let i = 0; i < per; i++) {
      const v0 = 0.72 - t * 0.25, u0 = 0.03 + i * 0.16, lam = t === tiers - 1 && i === per - 2;
      cells.push({ m: lam ? null : cell(tg, pan, [u0, v0, u0 + 0.14, v0 + 0.21], { pal: 'base', name: "프레스코 장면 하나" }), lam, u0, v0 });
      // in every scene, a few figures on a ground line: Giotto's solid, weighty people
      if (!lam) for (let f = 0; f < 3; f++) fig(tg, pan, [u0 + 0.03 + f * 0.04 + (i % 2) * 0.01, v0 + 0.02], 0.12, { pal: 'dark', tone: 'lo', name: "프레스코 장면 속의 인물들", lift: 0.08, d: 0.01 });
    }
    for (let i = 0; i < per; i++) cell(tg, pan, [0.03 + i * 0.16, 0.03, 0.17 + i * 0.16, 0.18], { pal: 'dark', tone: 'lo', name: "미덕과 악덕(그리자유, 징두리 부분)" });
    const lg = A('lamentation', "애도", "조토, 프레스코, 1305년경");
    const lc = cells.find(c => c.lam);
    cell(lg, pan, [lc.u0, lc.v0, lc.u0 + 0.14, lc.v0 + 0.21], { pal: 'red', name: "애도(프레스코)" });
    // the Lamentation large: the ridge falling right to left to Christ's head, mourners round him, two seen from
    // behind, John flinging his arms back, ten angels wailing in the sky
    const lp = easel(root, X + L / 2 + 2.3, { w: 2.8, h: 2.6, z: 0.4, name: "확대한 애도", parent: lg });
    sil(lg, lp, [[0.18, 0.3], [0.95, 0.72], [1, 0.72], [1, 0.02], [0.18, 0.02]], { pal: 'paper', tone: 'lo', name: "바위투성이 언덕", lift: 0.01, d: 0.01 });
    sil(lg, lp, [[0.78, 0.63], [0.8, 0.63], [0.81, 0.9], [0.86, 0.95], [0.85, 0.96], [0.8, 0.92], [0.79, 0.96], [0.78, 0.96]], { pal: 'dark', name: "잎이 없는 나무(죽은 지식의 나무)", lift: 0.02 });
    guide(lg, lp, [0.95, 0.72], [0.18, 0.3], { pal: 'red', name: "그리스도의 머리로 비스듬히 내려가는 바위 능선", lift: 0.14, r: 0.025 });
    fig(lg, lp, [0.36, 0.1], 0.3, { pose: 'nude', rot: Math.PI / 2, w: 0.9, pal: 'paper', name: "애도하는 이들의 무릎에 누운 죽은 그리스도", lift: 0.06 });
    fig(lg, lp, [0.13, 0.04], 0.26, { pose: 'sit', flip: true, lean: 0.1, pal: 'red', name: "아들의 머리를 감싸 안은 마리아", lift: 0.05 });
    fig(lg, lp, [0.08, 0.0], 0.24, { pose: 'back', pal: 'ink', name: "뒷모습의 애도자", lift: 0.12 });
    fig(lg, lp, [0.32, 0.0], 0.22, { pose: 'back', pal: 'ink', name: "뒷모습의 애도자", lift: 0.12 });
    fig(lg, lp, [0.44, 0.06], 0.18, { pose: 'kneel', pal: 'dark', name: "그리스도의 발치의 막달라 마리아", lift: 0.05 });
    fig(lg, lp, [0.55, 0.06], 0.32, { lean: -0.25, pal: 'dark', name: "두 팔을 뒤로 내던지는 성 요한", lift: 0.05, extra: [[[-0.08, 0.75], [-0.42, 0.88], [-0.44, 0.83], [-0.1, 0.68]], [[0.08, 0.75], [0.36, 0.95], [0.4, 0.9], [0.1, 0.68]]] });
    for (const [u, hh] of [[0.68, 0.36], [0.8, 0.37], [0.9, 0.34], [0.05, 0.36], [0.2, 0.33]]) fig(lg, lp, [u, 0.06], hh, { pal: 'dark', name: "서 있는 애도자", lift: 0.03 });
    for (let i = 0; i < 10; i++) { const u = 0.08 + 0.065 * i + 0.02 * Math.sin(i * 2.3), v = 0.72 + 0.17 * ((i * 7) % 5) / 4; sil(lg, lp, circ([u, v], 0.035, 0.03, 10).concat([[u + 0.03, v - 0.02], [u + 0.08, v - 0.05], [u + 0.04, v - 0.03]]), { pal: 'dark', tone: 'mid', name: "통곡하는 천사", lift: 0.03 }); }
    const cur = dot(root, { r: 0.12, pal: 'red', name: "읽는 순서" }); cur.userData.home = null;
    labels.push(mark("애도", () => pan.P(lc.u0 + 0.07, lc.v0 - 0.02, 0.3)), mark('vault', () => V(X, Hh + 1.5, 0), 'axis'), mark('dado', () => pan.P(-0.02, 0.1, 0.2), 'axis'), mark('ridge', () => lp.P(0.8, 0.82, 0.3)), mark("제단 앞 아치", () => V(X + L / 2, Hh + 0.3, 0.6), 'axis'));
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
    const X = ST.haggadah, pan = easel(root, X, { w: 3.4, h: 4.2, name: "전면 세밀화(금박 바탕)" });
    const hg = A('haggadah', "한 쪽에 네 장면", `전면 세밀화 ${M.HAGGADAH.pages}장, 각각 ${M.HAGGADAH.cells}칸으로 나뉨`);
    const R = [[0.52, 0.52, 0.95, 0.95], [0.05, 0.52, 0.48, 0.95], [0.52, 0.05, 0.95, 0.48], [0.05, 0.05, 0.48, 0.48]];
    // the figures in each compartment: [u within, height, pose, lean], and what stands among them
    const CAST = [
      [[0.12, 0.62, 'stand', 0.1], [0.32, 0.6, 'stand', -0.1], [0.62, 0.66, 'sit', 0], [0.82, 0.6, 'stand', 0.15]],
      [[0.12, 0.64, 'sit', 0], [0.4, 0.6, 'stand', 0.12], [0.6, 0.58, 'stand', 0.12], [0.8, 0.6, 'stand', 0.12]],
      [[0.15, 0.6, 'stand', 0.2], [0.35, 0.6, 'stand', -0.2], [0.55, 0.6, 'stand', 0.2], [0.75, 0.6, 'stand', -0.2]],
      [[0.15, 0.6, 'stand', 0.05], [0.4, 0.4, 'kneel', 0], [0.65, 0.6, 'stand', -0.1], [0.85, 0.58, 'stand', 0]],
    ];
    R.forEach(([u0, v0, u1, v1], i) => {
      cell(hg, pan, [u0, v0, u1, v1], { pal: 'dark', tone: 'lo', name: `장면 ${i + 1}(금박 바탕, 마름모 무늬로 새김)`, d: 0.02 });
      outline(hg, pan, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], { pal: 'dark', name: "채색한 틀", r: 0.016, lift: 0.07 });
      cell(hg, pan, [u0, v0, u1, v0 + 0.06], { pal: 'base', tone: 'lo', name: "바닥 띠", lift: 0.05, d: 0.02 });
      for (const [f, hh, pose, lean] of CAST[i]) fig(hg, pan, [u0 + (u1 - u0) * f, v0 + 0.05], (v1 - v0) * hh, { pose, lean, w: 0.8, pal: 'paper', lift: 0.1, name: ["파라오 앞의 모세와 아론(재앙 하나)", "왕좌에 앉은 파라오, 떠나는 이스라엘 사람들", "미리암과 탬버린을 치며 춤추는 여인들", "유월절을 위해 쓸고 굽는 한 가정"][i] });
    });
    // a throne and a house: the settings of two of the scenes
    sil(hg, pan, [[0.53, 0.58], [0.6, 0.58], [0.6, 0.8], [0.53, 0.86]], { pal: 'ink', name: "파라오의 옥좌", lift: 0.06 });
    sil(hg, pan, [[0.38, 0.1], [0.47, 0.1], [0.47, 0.3], [0.425, 0.36], [0.38, 0.3]], { pal: 'base', name: "유월절을 위해 청소하는 집", lift: 0.06 });
    const og = A('order', "오른쪽에서 왼쪽으로", "장면은 히브리어를 읽는 방식으로 읽는다");
    const fr = Array.from({ length: 4 }, () => guide(og, pan, [0, 0], [0, 0], { pal: 'red', name: "읽는 순서", lift: 0.16, r: 0.035 }));
    labels.push(...R.map((r, i) => mark(`${i + 1}`, () => pan.P((r[0] + r[2]) / 2, r[3] - 0.04, 0.3), 'tick')), mark("오른쪽에서 왼쪽으로 읽기", () => pan.P(0.5, 1.06, 0.2)));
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
    slab(root, [[-cw / 2 - 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, -cd / 2 - 0.8], [cw / 2 + 0.8, cd / 2 + 0.8], [-cw / 2 - 0.8, cd / 2 + 0.8]], { at: [X, 0, 0], h: 0.1, pal: 'base', name: "중정 바닥" });
    const cg = A('court', "사자의 정원", `정원 중정을 둘러싼 가는 대리석 기둥 ${M.LIONS.columns}개`);
    const per = 2 * (cw + cd), cols = [], side = { n: [], s: [], e: [], w: [] };
    for (let i = 0; i < M.LIONS.columns; i++) {
      let d = per * i / M.LIONS.columns, x, z, sd;
      if (d < cw) { x = -cw / 2 + d; z = -cd / 2; sd = 'n'; } else if ((d -= cw) < cd) { x = cw / 2; z = -cd / 2 + d; sd = 'e'; } else if ((d -= cd) < cw) { x = cw / 2 - d; z = cd / 2; sd = 's'; } else { d -= cw; x = -cw / 2; z = cd / 2 - d; sd = 'w'; }
      cols.push(cyl(0.04, ch, 8).translate(X + x, 0.1 + ch / 2, z), box(0.12, 0.08, 0.12, 0.01).translate(X + x, 0.1 + ch + 0.04, z)); side[sd].push(sd === 'n' || sd === 's' ? x : z);
    }
    part(cg, merge(cols), { pal: 'paper', tone: 'mid', name: "대리석 기둥(가느다란 외기둥과 쌍기둥)" });
    // the arcade on each side: a band of stucco whose underside is a run of stilted arches, one between each pair of columns
    const band = (xs, len) => { const s = new THREE.Shape(); xs = [...xs].sort((a, b) => a - b); s.moveTo(-len / 2, top); s.lineTo(len / 2, top); s.lineTo(len / 2, ch + 0.15);
      for (let i = xs.length - 1; i > 0; i--) { const a = xs[i], b = xs[i - 1], r = (a - b) / 2; for (let k = 0; k <= 6; k++) s.lineTo(a - r + r * Math.cos(Math.PI * k / 6), ch + 0.18 + r * 0.6 + r * Math.sin(Math.PI * k / 6)); }
      s.lineTo(-len / 2, ch + 0.15); s.lineTo(-len / 2, top); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).translate(0, 0, -0.125); };
    for (const sz of [-1, 1]) part(cg, band(side[sz < 0 ? 'n' : 's'], cw + 0.2), { pal: 'paper', tone: 'mid', name: "아케이드: 조각한 스투코(무카르나스와 격자)의 말굽형 아치", pos: [X, 0.1, sz * cd / 2], ex: [0, 0.6, 0] });
    for (const sx of [-1, 1]) part(cg, band(side[sx < 0 ? 'w' : 'e'].map(z => -z), cd + 0.2).rotateY(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "아케이드: 조각한 스투코(무카르나스와 격자)의 말굽형 아치", pos: [X + sx * cw / 2, 0.1, 0], ex: [0, 0.6, 0] });
    // gallery roofs, the halls' walls behind, and the two pavilions jutting in at the short ends
    for (const sz of [-1]) { beam(cg, [X - cw / 2 - 0.6, top + 0.1], [X + cw / 2 + 0.6, top + 0.1], { z: sz * (cd / 2 + 0.45), w: 1.1, h: 0.12, pal: 'base', name: "기와를 얹은 회랑 지붕" }); part(cg, box(cw + 1.6, top + 0.4, 0.2, 0.01), { pal: 'base', tone: 'lo', name: sz < 0 ? "두 자매의 방 벽(북쪽)" : "아벤세라헤스의 방 벽(남쪽)", pos: [X, (top + 0.4) / 2, sz * (cd / 2 + 1)], ...(sz > 0 ? { mat: shadeMat('base', { opacity: 0.2 }) } : {}) }); }
    for (const sx of [-1, 1]) {
      const px = X + sx * (cw / 2 - 0.55);
      for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) part(cg, cyl(0.045, ch, 8), { pal: 'paper', name: "정자 기둥", pos: [px + dx, 0.1 + ch / 2, dz] });
      part(cg, box(1.1, top - ch - 0.1, 1.1, 0.01), { pal: 'paper', name: "정자(안에 무카르나스 돔)", pos: [px, (top + ch) / 2 + 0.1, 0] });
      part(cg, new THREE.ConeGeometry(0.85, 0.7, 4).rotateY(Math.PI / 4), { pal: 'base', name: "정자의 피라미드형 지붕", pos: [px, top + 0.5, 0] });
    }
    const fg = A('fountain', "사자의 분수", `대리석 사자 ${M.LIONS.lions}마리가 받친 수반`);
    part(fg, cyl(0.55, 0.16, 12), { pal: 'red', tone: 'hi', name: "가장자리에 시가 새겨진 열두 변 수반", pos: [X, 0.66, 0], ex: [0, 0.5, 0] });
    part(fg, cyl(0.12, 0.25, 12), { pal: 'red', name: "수반의 받침대", pos: [X, 0.45, 0] });
    for (let i = 0; i < M.LIONS.lions; i++) {
      const a = TAU * i / M.LIONS.lions, g = new THREE.Group(); g.position.set(X + 0.42 * Math.sin(a), 0.1, 0.42 * Math.cos(a)); g.rotation.y = a; fg.add(g);
      part(g, box(0.12, 0.2, 0.24, 0.03), { pal: 'red', name: "사자(몸)", pos: [0, 0.12, -0.02] }); part(g, box(0.15, 0.17, 0.12, 0.03), { pal: 'red', name: "사자(머리와 갈기, 바깥을 향함)", pos: [0, 0.27, 0.1] });
      for (const sx of [-1, 1]) part(g, box(0.035, 0.12, 0.035, 0.01), { pal: 'red', name: "사자(다리)", pos: [sx * 0.04, 0.06, 0.12] });
    }
    const wg = A('channels', "수로 네 개", "네 개의 홀로 흘러나가는 물: 낙원의 네 강");
    const dirs = [[1, 0, cw / 2], [-1, 0, cw / 2], [0, 1, cd / 2], [0, -1, cd / 2]];
    for (const [dx, dz, l] of dirs) part(wg, box(dx ? l - 0.6 : 0.16, 0.05, dz ? l - 0.6 : 0.16, 0.01), { pal: 'blue', tone: 'mid', name: "수로", pos: [X + dx * (l + 0.6) / 2, 0.13, dz * (l + 0.6) / 2] });
    const drops = dirs.flatMap(d => [0, 1, 2].map(k => { const m = part(wg, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "흐르는 물" }); m.userData.home = null; return { m, d, k }; }));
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
    part(root, box(cw + 2 * ww + 1.4, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "받침대", pos: [X, 0.25, 0] });
    const ctr = A('center', "가운데 패널: 수태고지", "플랑드르 중산층의 방");
    const pan = panel(ctr, { at: [X, y0, 0], w: cw, h: ch, name: "가운데 패널(나무에 유채)" }); pan.group.updateMatrixWorld(true);
    sil(ctr, pan, [[0, 0], [1, 0], [0.86, 0.5], [0.1, 0.52]], { pal: 'base', tone: 'lo', name: "우리 쪽으로 기울여 그린 타일 바닥", lift: 0.0, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.5], [0.56, 0.74]]) { cell(ctr, pan, [u0, 0.68, u1, 0.95], { pal: 'paper', name: "창(격자 덧문, 하늘이 보임)", lift: 0.04, d: 0.02 }); guide(ctr, pan, [(u0 + u1) / 2, 0.68], [(u0 + u1) / 2, 0.95], { pal: 'dark', name: "창의 중간 문설주", r: 0.012, lift: 0.05 }); }
    disc(ctr, pan, [0.13, 0.86], 0.06, { pal: 'paper', name: "작은 둥근 창", lift: 0.03 });
    sil(ctr, pan, [[0.74, 0.12], [0.98, 0.18], [0.98, 0.42], [0.74, 0.36]], { pal: 'dark', tone: 'lo', name: "벽난로 옆 긴 벤치", lift: 0.02 });
    fig(ctr, pan, [0.22, 0.1], 0.5, { pose: 'kneel', flip: true, pal: 'dark', name: "무릎을 꿇은 흰옷의 가브리엘", lift: 0.05, extra: [[[-0.02, 0.6], [-0.3, 0.95], [-0.36, 0.9], [-0.1, 0.52]]] });
    fig(ctr, pan, [0.72, 0.1], 0.42, { pose: 'sit', w: 1.6, pal: 'ink', name: "붉은 옷을 입고 바닥에 앉아 책을 읽는 마리아", lift: 0.06 });
    sil(ctr, pan, [...circ([0.47, 0.34], 0.12, 0.05, 16)], { pal: 'paper', name: "둥근 탁자", lift: 0.05 });
    sil(ctr, pan, [[0.46, 0.34], [0.48, 0.34], [0.49, 0.12], [0.45, 0.12]], { pal: 'paper', name: "탁자 다리", lift: 0.04 });
    sil(ctr, pan, [[0.4, 0.37], [0.44, 0.37], [0.45, 0.44], [0.39, 0.44]], { pal: 'dark', name: "백합을 꽂은 항아리(마리아의 순결)", lift: 0.08 });
    guide(ctr, pan, [0.42, 0.44], [0.41, 0.56], { pal: 'dark', name: "백합", r: 0.012, lift: 0.08 });
    guide(ctr, pan, [0.52, 0.37], [0.52, 0.45], { pal: 'ink', name: "방금 불어 끈 촛불", r: 0.014, lift: 0.08 });
    const rg = A('rays', "창에서 들어오는 광선", "십자가를 진 아주 작은 그리스도 아기가 그 위를 타고 미끄러져 들어온다");
    guide(rg, pan, [0.14, 0.86], [0.62, 0.6], { pal: 'red', name: "빛줄기", lift: 0.12 });
    const kid = dot(rg, { r: 0.07, pal: 'red', name: "십자가를 진 그리스도 아기" }); kid.userData.home = null;
    const wg = A('wings', "날개 패널", "왼쪽: 무릎 꿇은 기증자들, 오른쪽: 요셉의 작업장");
    const wing = (sx, nm) => { const p = new THREE.Group(); p.position.set(X + sx * (cw / 2 + 0.05), y0, 0); wg.add(p); const q = panel(p, { at: [sx * ww / 2, 0, 0], w: ww, h: ch * 0.92, name: nm }); p.updateMatrixWorld(true); return { p, q }; };
    const L = wing(-1, "왼쪽 날개: 문가에 무릎 꿇은 기증자들"), R = wing(1, "오른쪽 날개: 쥐덫을 만드는 요셉");
    // left: a walled garden, the donors kneeling before the open door of the room, a messenger at the gate behind
    sil(L.p, L.q, [[0, 0.62], [1, 0.62], [1, 0.68], [0, 0.68]], { pal: 'dark', tone: 'lo', name: "정원 담", lift: 0.02 });
    sil(L.p, L.q, [[0.78, 0.1], [1, 0.1], [1, 0.85], [0.78, 0.8]], { pal: 'dark', tone: 'mid', name: "방으로 열린 문", lift: 0.02 });
    fig(L.p, L.q, [0.3, 0.08], 0.42, { pose: 'kneel', pal: 'blue', name: "무릎 꿇은 기증자 얀 잉겔브레흐트", lift: 0.05 });
    fig(L.p, L.q, [0.58, 0.08], 0.38, { pose: 'kneel', pal: 'blue', name: "묵주를 들고 무릎 꿇은 그의 아내", lift: 0.05 });
    fig(L.p, L.q, [0.15, 0.62], 0.24, { pal: 'dark', name: "도시 성문의 전령", lift: 0.04 });
    // right: Joseph at his bench, a mousetrap on the sill of the window that opens on the town square
    cell(R.p, R.q, [0.45, 0.62, 0.95, 0.9], { pal: 'paper', name: "도시 광장으로 난 창", lift: 0.04, d: 0.02 });
    sil(R.p, R.q, [[0.05, 0.3], [0.85, 0.34], [0.85, 0.38], [0.05, 0.34]], { pal: 'dark', name: "도구가 놓인 작업대", lift: 0.03 });
    fig(R.p, R.q, [0.3, 0.06], 0.52, { pose: 'sit', pal: 'dark', name: "구멍을 뚫는 목수 요셉", lift: 0.05 });
    cell(R.p, R.q, [0.58, 0.58, 0.72, 0.64], { pal: 'ink', name: "창턱의 쥐덫(악마를 잡는 미끼로서의 그리스도)", lift: 0.05 });
    labels.push(mark('rays', () => pan.P(0.3, 0.92, 0.3)), mark('donors', () => L.p.localToWorld(T1.set(-ww / 2, ch, 0.2)), 'axis'), mark("요셉", () => R.p.localToWorld(T2.set(ww / 2, ch, 0.2)), 'axis'), mark("마리아", () => pan.P(0.75, 0.6, 0.3), 'axis'), mark("가브리엘", () => pan.P(0.2, 0.66, 0.3), 'axis'));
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
    const X = ST.lippi, pan = easel(root, X, { w: 2.6, h: 3.9, name: "패널(나무에 템페라)" });
    const lg = A('lippi', W(71).title, `${W(71).artist} · ${W(71).date}`);
    const bg = A('window', "창", "틀 안의 틀, 풍경을 향해 열려 있다");
    cell(bg, pan, [0.06, 0.4, 0.94, 0.95], { pal: 'blue', tone: 'lo', name: "창을 통해 보이는 풍경", d: 0.01, lift: 0.03 });
    sil(bg, pan, [[0.06, 0.4], [0.06, 0.62], [0.16, 0.7], [0.24, 0.63], [0.34, 0.78], [0.42, 0.66], [0.5, 0.6], [0.66, 0.66], [0.76, 0.58], [0.86, 0.72], [0.94, 0.64], [0.94, 0.4]], { pal: 'paper', tone: 'mid', name: "바위 언덕, 강, 성벽 도시", lift: 0.02, d: 0.01 });
    outline(bg, pan, [[0.06, 0.4], [0.94, 0.4], [0.94, 0.95], [0.06, 0.95]], { pal: 'blue', name: "창틀(채색한 석재)", r: 0.035 });
    sil(lg, pan, [[0.42, 0.02], [0.9, 0.02], [0.86, 0.3], [0.78, 0.5], [0.72, 0.62], [0.64, 0.64], [0.6, 0.6], [0.52, 0.5], [0.45, 0.52], [0.43, 0.47], [0.52, 0.42], [0.5, 0.3]], { pal: 'ink', name: "옆모습으로 두 손을 모아 기도하는 마리아", lift: 0.06 });
    disc(lg, pan, [0.63, 0.72], 0.065, { pal: 'ink', name: "아이 쪽으로 돌린 마리아의 머리", lift: 0.06 });
    sil(lg, pan, circ([0.66, 0.77], 0.08, 0.035, 12), { pal: 'dark', name: "베일과 진주 머리 장식", lift: 0.12 });
    sil(lg, pan, [[0.88, 0.02], [0.98, 0.02], [0.98, 0.38], [0.88, 0.38]], { pal: 'dark', tone: 'mid', name: "의자의 조각한 팔걸이", lift: 0.05 });
    fig(lg, pan, [0.32, 0.22], 0.3, { pose: 'nude', lean: 0.35, pal: 'paper', name: "어머니에게 손을 뻗는 아기 그리스도", lift: 0.1, extra: [[[0.06, 0.78], [0.38, 0.86], [0.36, 0.9], [0.04, 0.84]]] });
    fig(lg, pan, [0.42, 0.0], 0.28, { pal: 'dark', name: "아이를 받쳐 든 천사", lift: 0.08 });
    fig(lg, pan, [0.17, 0.0], 0.34, { pal: 'paper', name: "보는 이를 향해 씩 웃는 천사", lift: 0.12 });
    const gg = A('gaze', "천사의 시선", "그림 밖, 우리를 향해");
    const gz = rod(gg, { r: 0.035, pal: 'red', name: "보는 이를 향한 천사의 시선" });
    labels.push(mark('angel', () => pan.P(0.12, 0.38, 0.3)), mark('window', () => pan.P(0.8, 1.02, 0.2), 'axis'), mark("마리아", () => pan.P(0.75, 0.88, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.1, 0.5, M.U(s, 'lippi')) * (1 - smooth(0.85, 0.98, M.U(s, 'lippi'))); setRod(gz, pan.P(0.17, 0.31, 0.2), pan.P(0.17, 0.31, 0.2 + 4 * k)); gz.visible = k > 0.01; });
  }

  // ---------- 3.1 Birth of Venus: the figure's axis and the tilt of hips and shoulders; the winds' breath ----------
  {
    SC = 'venus';
    // Uffizi, about 172.5 × 278.5 cm: Venus on the shell at the centre, the two winds entwined at the upper left, the
    // Hora on the shore at the right with a cloak, orange trees at the right edge, a high horizon over a pale sea
    const X = ST.venus, pan = easel(root, X, { w: 5.4, h: 3.4, name: "캔버스(캔버스에 템페라)" });
    const pg = A('panel', W(72).title, `${W(72).artist} · ${W(72).date}`);
    cell(pg, pan, [0.02, 0.03, 0.8, 0.68], { pal: 'base', tone: 'lo', name: "바다(양식화한 V자 물결)", d: 0.01, lift: 0.03 });
    sil(pg, pan, [[0.68, 0.03], [0.98, 0.03], [0.98, 0.62], [0.9, 0.6], [0.84, 0.4], [0.78, 0.25], [0.7, 0.12]], { pal: 'dark', tone: 'mid', name: "오른쪽의 해안", lift: 0.02, d: 0.02 });
    for (const u of [0.85, 0.92]) { sil(pg, pan, [[u - 0.006, 0.55], [u + 0.006, 0.55], [u + 0.006, 0.97], [u - 0.006, 0.97]], { pal: 'ink', name: "오렌지 나무 줄기", lift: 0.05 }); disc(pg, pan, [u, 0.88], 0.1, { pal: 'dark', name: "오렌지 나무(메디치가의 나무)", lift: 0.04 }); }
    sil(pg, pan, [[0.4, 0.04], [0.6, 0.04], [0.62, 0.1], [0.57, 0.18], [0.5, 0.21], [0.43, 0.18], [0.38, 0.1]], { pal: 'paper', name: "가리비 조개", lift: 0.05 });
    fig(pg, pan, [0.5, 0.12], 0.8, { pose: 'nude', w: 0.85, lean: -0.04, pal: 'dark', name: "비너스", lift: 0.08, extra: [[[0.04, 0.95], [0.12, 0.9], [0.14, 0.62], [0.1, 0.45], [0.06, 0.62], [0.06, 0.88]]] });
    fig(pg, pan, [0.78, 0.18], 0.68, { lean: -0.18, pal: 'base', name: "망토를 내밀고 있는 호라이(계절의 여신)", lift: 0.06, extra: [[[-0.1, 0.72], [-0.5, 0.82], [-0.56, 0.48], [-0.42, 0.3], [-0.12, 0.5]]] });
    const vg = A('venus', "정숙한 비너스", "한쪽 다리에 무게를 실은 고대 조각 유형의 정숙한 자세");
    guide(vg, pan, [0.505, 0.13], [0.49, 0.93], { pal: 'red', name: "인물의 축", lift: 0.16 });
    guide(vg, pan, [0.465, 0.48], [0.545, 0.51], { pal: 'red', name: "기울어진 엉덩이", lift: 0.16 }); guide(vg, pan, [0.46, 0.77], [0.54, 0.745], { pal: 'red', name: "반대쪽으로 기울어진 어깨", lift: 0.16 });
    const wg = A('winds', "바람들", "제피로스와 동료 바람이 그를 해안으로 불어 보낸다");
    // the two winds, wrapped together and flying in on a diagonal, wings spread behind them
    sil(wg, pan, [[0.04, 0.6], [0.12, 0.66], [0.22, 0.74], [0.3, 0.8], [0.32, 0.86], [0.27, 0.9], [0.18, 0.86], [0.08, 0.78], [0.03, 0.68]], { pal: 'blue', tone: 'hi', name: "서로 얽힌 제피로스와 동료 바람", lift: 0.06 });
    sil(wg, pan, [[0.1, 0.8], [0.06, 0.97], [0.16, 0.9], [0.2, 0.98], [0.22, 0.84]], { pal: 'blue', tone: 'mid', name: "날개", lift: 0.05 });
    for (let i = 0; i < 6; i++) disc(wg, pan, [0.3 + 0.025 * i, 0.55 + 0.06 * Math.sin(i * 2.1)], 0.018, { pal: 'blue', tone: 'mid', name: "떨어지는 장미", lift: 0.05 });
    const br = [0, 1, 2].map(k => guide(wg, pan, [0, 0], [0, 0], { pal: 'blue', name: "바람의 숨결", r: 0.02, lift: 0.1 }));
    labels.push(mark('axis', () => pan.P(0.5, 1.0, 0.3)), mark('winds', () => pan.P(0.17, 1.02, 0.2), 'axis'), mark("호라이", () => pan.P(0.8, 0.95, 0.3), 'axis'), mark('shell', () => pan.P(0.5, -0.04, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'venus'); br.forEach((g, k) => { const f = M.frac(u * 2 + k / 3), a = [0.3 + 0.02 * k, 0.8 - 0.04 * k]; g.set(a, [a[0] + 0.12 * Math.sin(Math.PI * f) + 0.01, a[1] - 0.06 * Math.sin(Math.PI * f)]); }); });
  }

  // ---------- 3.1 the Sistine Chapel: the ceiling's nine scenes lit in the order they were painted, door to altar ----------
  {
    SC = 'sistine';
    // the chapel is about 40.9 × 13.4 m and 20.7 m high; six tall windows a side; on the ceiling, nine Genesis scenes
    // alternating small (framed by four ignudi) and large down the centre, twelve seers on thrones (five a side and one
    // at each end), spandrels between them, four corner pendentives
    const X = ST.sistine, L = 10, Wd = 3.3, Hh = 5;
    ground(root, { at: [X, 0, 0], w: L + 2, d: Wd + 3, name: "예배당 바닥" });
    const wg = A('chapel', "예배당", "식스토 4세를 위해 지음, 길이 약 40 m, 높이는 그 절반");
    const win = Array.from({ length: 6 }, (_, i) => roundHead(-L / 2 + L * (i + 0.5) / 6, 3.3, 0.7, 4.5));
    pierced(wg, { at: [X, 0, -Wd / 2], len: L, h: Hh, t: 0.12, along: 'x', holes: win, tone: 'lo', name: "측벽: 모세와 그리스도의 프레스코 위의 창 여섯 개" });
    part(wg, box(L, Hh, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "측벽(잘라 낸 모습)", pos: [X, Hh / 2, Wd / 2], mat: shadeMat('paper', { opacity: 0.12 }) });
    part(wg, box(L - 0.1, 0.9, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "채색한 휘장(가장 아래 띠)", pos: [X, 1.05, -Wd / 2 + 0.08] });
    for (let i = 0; i < 6; i++) part(wg, box(L / 6 - 0.2, 1.1, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "모세의 생애 프레스코(보티첼리, 페루지노 등)", pos: [X - L / 2 + L * (i + 0.5) / 6, 2.2, -Wd / 2 + 0.08] });
    part(wg, box(0.3, 1, Wd, 0.01), { pal: 'paper', tone: 'lo', name: "예배당을 나누는 대리석 칸막이(칸첼라타)", pos: [X + 1, 0.5, 0], mat: shadeMat('paper', { opacity: 0.5 }) });
    const jg = A('judgment', "최후의 심판", `제단 벽, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`);
    const jp = panel(jg, { at: [X - L / 2, 0, 0], w: Wd, h: Hh, frame: 0, pal: 'board', name: "최후의 심판(제단 벽)" }); jp.group.rotation.y = Math.PI / 2; jp.group.updateMatrixWorld(true);
    // Christ the judge high in the centre with Mary, saints wheeling round him, the dead rising at the lower left, the
    // damned falling at the right, Charon's boat at the bottom right, angels with the cross and column in the lunettes
    cell(jg, jp, [0.02, 0.15, 0.98, 0.86], { pal: 'blue', tone: 'lo', name: "하늘(청금석 파랑)", d: 0.01, lift: 0.03 });
    ring(jg, jp, [0.5, 0.6], 0.3, 0.17, { pal: 'blue', name: "그리스도를 둘러싼 성인들의 원", r: 0.015 }, 24);
    fig(jg, jp, [0.5, 0.56], 0.14, { pose: 'nude', w: 1.3, pal: 'ink', name: "심판자 그리스도, 오른팔을 치켜듦", lift: 0.08, extra: [[[0.08, 0.78], [0.3, 0.98], [0.34, 0.94], [0.1, 0.7]]] });
    fig(jg, jp, [0.565, 0.56], 0.1, { pose: 'sit', flip: true, pal: 'dark', name: "고개를 돌리는 마리아", lift: 0.08 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.12 + 0.07 * i, 0.18 + 0.05 * i], 0.08, { pose: 'nude', lean: 0.3, pal: 'dark', name: "심판을 향해 일어나는 죽은 자들", lift: 0.05 });
    for (let i = 0; i < 6; i++) fig(jg, jp, [0.62 + 0.06 * i, 0.42 - 0.045 * i], 0.08, { pose: 'nude', rot: 2.6, pal: 'dark', name: "지옥으로 떨어지는 저주받은 자들", lift: 0.05 });
    sil(jg, jp, [[0.66, 0.02], [0.96, 0.02], [0.98, 0.1], [0.62, 0.1]], { pal: 'ink', name: "저주받은 자들을 실어 나르는 카론의 배", lift: 0.05 });
    for (const u of [0.25, 0.75]) sil(jg, jp, circ([u, 0.92], 0.2, 0.07, 14, 0, Math.PI).concat([[u - 0.2, 0.92]]), { pal: 'dark', tone: 'mid', name: "반월창: 십자가와 기둥을 든 천사들", lift: 0.04 });
    const cpan = panel(root, { at: [X, Hh, 0], w: L, h: Wd, frame: 0.05, pal: 'board', name: "천장(위에서 본 모습, 볼트를 평평하게 편 것)", flat: true }); cpan.group.updateMatrixWorld(true);
    const cg = A('ceiling', "창세기의 아홉 장면", `율리우스 2세를 위해, ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}`);
    // nine scenes from the altar (u = 0) to the door: small, large, small … the small ones ringed by four ignudi
    const sw = [0.07, 0.125], x0 = 0.06, gap = (0.88 - 5 * sw[0] - 4 * sw[1]) / 8; let x = x0;
    const sc = M.GENESIS9.map((nm, i) => { const w = sw[i % 2], u0 = x; x += w + gap; const m = cell(cg, cpan, [u0, 0.33, u0 + w, 0.67], { pal: 'red', name: nm }); m.userData.home = null; return { m, u0, w }; });
    const sg = A('seers', `예언자 ${M.SISTINE.prophets}명과 시빌라 ${M.SISTINE.sibyls}명`, "가장자리를 따라 앉아 그리스도의 오심을 예언한 이들");
    sc.forEach(({ u0, w }, i) => { if (i % 2 === 0) for (const [du, v] of [[0, 0.26], [w, 0.26], [0, 0.74], [w, 0.74]]) disc(sg, cpan, [u0 + du, v], 0.035, { pal: 'dark', tone: 'mid', name: "이그누도(장면을 감싸는 벌거벗은 청년)", lift: 0.03, d: 0.02 }); });
    for (let i = 0; i < 5; i++) for (const v of [0.04, 0.8]) cell(sg, cpan, [0.13 + i * 0.17, v, 0.21 + i * 0.17, v + 0.16], { pal: 'blue', name: "왕좌에 앉은 예언자 또는 무녀(델포이의 무녀 포함)" });
    for (const u of [0.0, 0.94]) cell(sg, cpan, [u + 0.01, 0.38, u + 0.05, 0.62], { pal: 'blue', name: u ? "문 위의 즈가리야" : "제단 위의 요나" });
    for (let i = 0; i < 4; i++) for (const sv of [0, 1]) sil(sg, cpan, sv ? [[0.215 + i * 0.17, 1], [0.295 + i * 0.17, 1], [0.255 + i * 0.17, 0.83]] : [[0.215 + i * 0.17, 0], [0.295 + i * 0.17, 0], [0.255 + i * 0.17, 0.17]], { pal: 'dark', tone: 'mid', name: "창 위의 스팬드럴: 그리스도의 조상들", lift: 0.02, d: 0.02 });
    for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) sil(cg, cpan, [[u, v], [u ? u - 0.1 : 0.1, v], [u, v ? v - 0.3 : 0.3]], { pal: 'dark', tone: 'lo', name: "모서리 펜덴티브: 이스라엘의 구원(다윗과 골리앗, 유딧, 구리 뱀, 하만)", lift: 0.02, d: 0.02 });
    labels.push(mark("제단 벽: 최후의 심판", () => V(X - L / 2, Hh + 0.6, 0)), mark('entrance', () => V(X + L / 2, 0.4, 2.2), 'axis'), mark("아담의 창조", () => cpan.P(sc[3].u0 + sc[3].w / 2, 0.75, 0.4), 'axis'), mark("대홍수", () => cpan.P(sc[7].u0 + sc[7].w / 2, 0.75, 0.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'sistine'); sc.forEach(({ m }, i) => grow(m, smooth(0.05 + 0.08 * (8 - i), 0.12 + 0.08 * (8 - i), u) * (1 - smooth(0.94, 1, u)))); });
  }

  // ---------- 3.1 Pontormo: figures circling an empty centre, no ground, no cross, no tomb ----------
  {
    SC = 'pontormo';
    // Capponi Chapel, about 313 × 192 cm: a crouching youth on tiptoe at the bottom, the body of Christ slanting from his
    // arms up to the left, Mary swooning at the upper right among the women, a small cloud at the upper left, Pontormo's
    // own face at the right edge; the figures stack up the panel round a hole of empty space
    const X = ST.pontormo, pan = easel(root, X, { w: 2.6, h: 4.2, name: "패널(나무에 유채)" });
    const pg = A('pontormo', W(78).title, `${W(78).artist} · ${W(78).date}`);
    for (const [u, v, h, o] of [[0.14, 0.06, 0.42, { lean: 0.15 }], [0.38, 0.5, 0.36, { lean: 0.2 }], [0.56, 0.6, 0.32, { lean: -0.1 }], [0.82, 0.42, 0.42, { lean: -0.2 }], [0.28, 0.62, 0.3, { lean: 0.15 }], [0.74, 0.7, 0.28, {}], [0.9, 0.08, 0.36, { lean: -0.1 }]])
      fig(pg, pan, [u, v], h, { ...o, w: 0.85, pal: 'dark', name: "애도하는 이(길게 늘인 모습, 연하고 신랄한 분홍과 파랑)", lift: 0.05 });
    fig(pg, pan, [0.66, 0.36], 0.46, { lean: 0.25, w: 0.9, pal: 'ink', name: "기절하는 마리아", lift: 0.08 });
    fig(pg, pan, [0.46, 0.0], 0.3, { pose: 'kneel', w: 1.2, pal: 'paper', name: "발끝으로 웅크려 앉아 우리를 내다보는 청년", lift: 0.12 });
    disc(pg, pan, [0.93, 0.74], 0.045, { pal: 'dark', name: "오른쪽 끝에 있는 폰토르모 자신", lift: 0.06 });
    sil(pg, pan, circ([0.2, 0.9], 0.13, 0.05, 14), { pal: 'paper', tone: 'mid', name: "작은 구름: 유일한 배경", lift: 0.03 });
    const cg = A('christ', "그리스도의 몸", "십자가도 무덤도 보이지 않고 비스듬히 들어 올려져 있다");
    fig(cg, pan, [0.5, 0.26], 0.42, { pose: 'nude', rot: 1.25, pal: 'red', name: "죽은 그리스도", lift: 0.1 });
    const vg = A('void', "텅 빈 중심", "눈이 주제를 기대하는 곳에 아무것도 없다");
    ring(vg, pan, [0.5, 0.5], 0.1, 0.06, { pal: 'blue', name: "텅 빈 중심", r: 0.02 });
    const eye = dot(vg, { r: 0.06, pal: 'blue', name: "텅 빈 중심을 맴도는 시선" }); eye.userData.home = null;
    labels.push(mark("땅이 없다", () => pan.P(0.5, -0.04, 0.3), 'axis'), mark("그리스도", () => pan.P(0.15, 0.48, 0.3)), mark("텅 빈 중심", () => pan.P(0.5, 0.6, 0.3), 'axis'), mark("마리아", () => pan.P(0.75, 0.62, 0.3), 'axis'));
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
    ground(root, { at: [X, 0, 0], w: 8, d: 6, name: "인쇄대" });
    const pan = easel(root, X, { w: 4.4, h: 3.2, flat: true, frame: 0.04, name: "종이 한 장" });
    const pg = A('print', "판화: 율법과 은총", "목판화, 아래에는 활판으로 찍은 성서 구절");
    const law = cell(pg, pan, [0.03, 0.25, 0.49, 0.97], { pal: 'blue', tone: 'lo', name: "율법(왼쪽): 모세, 죽음과 악마가 한 남자를 지옥으로 몬다", d: 0.01 });
    const grace = cell(pg, pan, [0.51, 0.25, 0.97, 0.97], { pal: 'red', tone: 'lo', name: "은총(오른쪽): 세례자 요한이 그 남자에게 십자가에 못 박힌 그리스도를 가리킨다", d: 0.01 });
    const text = Array.from({ length: 6 }, (_, i) => cell(pg, pan, [0.05 + i * 0.152, 0.04, 0.18 + i * 0.152, 0.2], { pal: 'base', name: "활판 인쇄 글: 독일어 성서 구절", d: 0.01 }));
    for (const m of [law, grace, ...text]) m.userData.home = null;
    const bits = [
      sil(pg, pan, [[0.49, 0.25], [0.51, 0.25], [0.51, 0.97], [0.49, 0.97]], { pal: 'ink', name: "나무: 왼쪽은 죽었고 오른쪽은 잎이 돋았다" }),
      ...[[0.42, 0.85], [0.38, 0.75], [0.44, 0.65]].map(([u, v]) => sil(pg, pan, [[0.49, v - 0.04], [u, v], [0.49, v - 0.02]], { pal: 'ink', name: "잎 없는 가지(율법)" })),
      disc(pg, pan, [0.6, 0.8], 0.12, { pal: 'red', tone: 'hi', name: "잎이 무성한 가지(은총)" }),
      sil(pg, pan, circ([0.15, 0.88], 0.1, 0.06, 12, 0, Math.PI).concat([[0.05, 0.88]]), { pal: 'blue', name: "무지개 위의 심판자 그리스도" }),
      fig(pg, pan, [0.33, 0.62], 0.13, { pose: 'nude', pal: 'blue', name: "열매를 따는 아담과 이브" }),
      fig(pg, pan, [0.38, 0.27], 0.28, { pal: 'blue', name: "석판을 든 모세와 예언자들" }),
      fig(pg, pan, [0.22, 0.27], 0.26, { pose: 'nude', lean: -0.3, pal: 'ink', name: "지옥으로 내몰리는 벌거벗은 남자" }),
      fig(pg, pan, [0.28, 0.27], 0.26, { pose: 'nude', w: 0.7, pal: 'blue', name: "그를 몰아가는 죽음(해골)과 악마" }),
      sil(pg, pan, [[0.04, 0.26], [0.16, 0.26], [0.15, 0.36], [0.12, 0.31], [0.1, 0.4], [0.07, 0.32], [0.05, 0.38]], { pal: 'blue', name: "지옥의 불길" }),
      sil(pg, pan, [[0.795, 0.4], [0.805, 0.4], [0.805, 0.92], [0.795, 0.92]], { pal: 'ink', name: "십자가" }),
      sil(pg, pan, [[0.76, 0.84], [0.84, 0.84], [0.84, 0.855], [0.76, 0.855]], { pal: 'ink', name: "십자가" }),
      fig(pg, pan, [0.8, 0.72], 0.16, { pose: 'nude', pal: 'red', name: "십자가에 달린 그리스도" }),
      fig(pg, pan, [0.6, 0.27], 0.3, { pal: 'red', name: "남자에게 십자가를 가리키는 세례자 요한", extra: [[[0.08, 0.75], [0.42, 0.85], [0.42, 0.8], [0.1, 0.68]]] }),
      fig(pg, pan, [0.7, 0.27], 0.27, { pose: 'nude', pal: 'ink', name: "은총으로 구원받은 같은 남자" }),
      sil(pg, pan, [[0.85, 0.27], [0.95, 0.27], [0.95, 0.35], [0.85, 0.35]], { pal: 'red', name: "무덤, 죽음과 악마 위에 부활한 그리스도" }),
    ];
    const bg = A('block', "목판", "선만 남기고 나머지는 깎아 낸 뒤 먹을 묻혀 찍는다");
    const blk = part(bg, box(4.2, 0.4, 2.4, 0.03), { pal: 'paper', tone: 'mid', name: "목판(배나무 또는 결이 고운 다른 나무)" }); blk.userData.home = null;
    labels.push(mark("법", () => pan.P(0.25, 1.06, 0.6)), mark("은총", () => pan.P(0.75, 1.06, 0.6)), mark('woodblock', () => blk.position.clone().add(V(0, 0.5, 0)), 'axis'));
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
    ground(root, { at: [X, 0, 0], w: 12, d: 13, name: "땅" });
    const ng = A('nave', "넓은 신랑 하나", "측랑이 없다: 모든 눈이 제단과 설교단을 향한다");
    slab(ng, [[-nw / 2, nz0], [nw / 2, nz0], [nw / 2, nz1], [-nw / 2, nz1]], { at: [X, 0.02, 0], h: 0.08, pal: 'red', name: "신랑 바닥" });
    const wg = A('walls', "라틴 십자형", `비뇰라의 평면, ${M.GESU.plan}: 신랑, 수랑, 앱스`);
    walls(wg, [[-nw / 2 - 1, nz0], [-nw / 2 - 1, -3.5], [-1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "바깥 성벽" });
    walls(wg, [[nw / 2 + 1, nz0], [nw / 2 + 1, -3.5], [1.5, -3.5]], { at: [X, 0, 0], h, pal: 'paper', name: "바깥 성벽" });
    const ap = new THREE.CylinderGeometry(1.5, 1.5, h, 24, 1, true, Math.PI / 2, Math.PI); const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(wg, ap, { pal: 'paper', name: "앱스(주제단)", pos: [X, h / 2, -3.5], mat: am });
    for (const [x, z] of [[-1.5, -0.5], [1.5, -0.5], [-1.5, -3.5], [1.5, -3.5]]) part(wg, box(0.5, h, 0.5, 0.02), { pal: 'paper', name: "교차부 기둥", pos: [X + x, h / 2, z] });
    const cg = A('chapels', "측면 예배실", `버팀벽 사이에 한쪽 ${M.GESU.chapels}개`);
    for (const sx of [-1, 1]) for (let i = 0; i <= M.GESU.chapels; i++) { const z = nz0 - i * (nz0 - nz1) / M.GESU.chapels; part(cg, box(1, h, 0.15, 0.01), { pal: 'blue', name: "예배실 사이의 벽", pos: [X + sx * (nw / 2 + 0.5), h / 2, z] }); }
    for (const sx of [-1, 1]) for (let i = 0; i < M.GESU.chapels; i++) part(cg, box(0.9, 0.06, (nz0 - nz1) / M.GESU.chapels - 0.2, 0.01), { pal: 'blue', tone: 'lo', name: "측면 예배실", pos: [X + sx * (nw / 2 + 0.5), 0.04, nz0 - (i + 0.5) * (nz0 - nz1) / M.GESU.chapels] });
    for (const sx of [-1, 1]) part(cg, box(0.9, 0.06, 2.4, 0.01), { pal: 'blue', tone: 'lo', name: "익랑 예배당(왼쪽에 성 이냐시오)", pos: [X + sx * (nw / 2 + 0.5), 0.04, -2] });
    const dg = A('dome', "교차부 위의 돔", "제단에 떨어지는 빛");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dr = drum(dgrp, { at: [X, h, -2], r: 1.4, h: 0.8, name: "창이 있는 원통부" });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.3, 0.45, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "돔 받침의 창", pos: [X + 1.42 * Math.sin(a), h + 0.4, -2 + 1.42 * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, h + 0.8, -2], r: 1.4, name: "돔" });
    part(dgrp, cyl(0.25, 0.5, 12), { pal: 'paper', name: "채광탑", pos: [X, h + 2.45, -2] });
    const fg = A('facade', "파사드", "델라 포르타: 소용돌이 장식으로 이어진 두 층");
    const zf = nz0 + 0.15, fz = zf + 0.17;
    part(fg, box(nw + 2.2, 2.6, 0.3, 0.02), { pal: 'paper', name: "파사드 아래층", pos: [X, 1.3, zf] });
    part(fg, box(nw + 2.4, 0.18, 0.4, 0.01), { pal: 'paper', name: "층 사이의 엔타블러처", pos: [X, 2.65, zf] });
    part(fg, box(nw, 1.6, 0.3, 0.02), { pal: 'paper', name: "파사드 위층", pos: [X, 3.54, zf] });
    for (const x of [-2.4, -2.1, -1.0, -0.7, 0.7, 1.0, 2.1, 2.4]) part(fg, box(0.16, 2.5, 0.06, 0.01), { pal: 'base', name: "(코린트식) 쌍 벽기둥", pos: [X + x, 1.25, fz] });
    for (const x of [-1.35, -1.05, 1.05, 1.35]) part(fg, box(0.14, 1.5, 0.06, 0.01), { pal: 'base', name: "위층의 벽기둥", pos: [X + x, 3.5, fz] });
    part(fg, box(0.75, 1.3, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "정문", pos: [X, 0.65, fz] });
    gable(fg, { at: [X, 1.42, fz], w: 1.2, d: 0.12, h: 0.3, name: "문 위의 삼각형 페디먼트" });
    part(fg, new THREE.CylinderGeometry(0.62, 0.62, 0.1, 20, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), { pal: 'paper', name: "그것을 감싼 활꼴 페디먼트", pos: [X, 1.9, fz + 0.02] });
    for (const sx of [-1, 1]) { part(fg, box(0.4, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "벽감", pos: [X + sx * 1.55, 1.3, fz] }); part(fg, box(0.4, 0.9, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "옆문", pos: [X + sx * 1.55, 0.45, fz] }); }
    part(fg, box(0.6, 0.8, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "위층의 창", pos: [X, 3.4, fz] });
    for (const sx of [-1, 1]) part(fg, new THREE.CylinderGeometry(0.7, 0.7, 0.28, 20, 1, false, sx > 0 ? 0 : Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2), { pal: 'paper', name: "층을 잇는 소용돌이 장식(볼류트)", pos: [X + sx * (nw / 2), 2.74, zf] });
    gable(fg, { at: [X, 4.34, zf], w: nw + 0.3, d: 0.3, h: 0.6, name: "페디먼트" });
    const gg = A('ceiling', "가울리의 천장", `${M.GESU.ceiling}: 인물들이 틀 밖으로 넘쳐 나온다`);
    outline(gg, { P: (u, v, l) => V(X - 1 + 2 * u, h + 1.6, 3 - 2.6 * v) }, [[0, 0], [1, 0], [1, 1], [0, 1]], { pal: 'ink', name: "천장화의 틀", r: 0.03 });
    part(gg, new THREE.SphereGeometry(0.22, 16, 10), { pal: 'paper', tone: 'hi', name: "빛이 쏟아지는 속의 예수의 이름(IHS)", pos: [X, h + 1.6, 1.7] });
    const spill = Array.from({ length: 10 }, (_, i) => { const m = part(gg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'dark', tone: 'mid', name: "틀 밖으로 넘쳐 나오는 그림과 스투코 인물들" }); m.userData.home = null; return { m, a: TAU * i / 10 }; });
    labels.push(mark('nave', () => V(X, 0.4, 2.2)), mark('chapels', () => V(X - 3.2, h + 0.3, 2.8), 'axis'), mark('dome', () => V(X, h + 3.3 + dgrp.position.y, -2), 'axis'), mark("천장 틀", () => V(X + 1.6, h + 1.8, 1.7), 'axis'), mark('facade', () => V(X + 2.6, 3.6, nz0 + 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'gesu'), k = sweep(u); dgrp.position.y = 2.2 * bump(0.55, 0.95, u, 0.12); for (const { m, a } of spill) m.position.set(X + (0.5 + 0.9 * k) * Math.cos(a), h + 1.65, 1.7 + (0.6 + 1 * k) * Math.sin(a)); });
  }

  // ---------- 3.1 Hunters in the Snow: the diagonal down into the valley, skaters on the ice ----------
  {
    SC = 'bruegel';
    // Vienna, about 117 × 162 cm: a snowy hilltop at the lower left with the inn and its fire, the hunters and dogs
    // walking away from us past a row of bare trees that steps down the slope, the valley with frozen ponds, a village
    // and a mill below, jagged mountains at the right, a grey-green sky, a magpie in flight
    const X = ST.bruegel, pan = easel(root, X, { w: 4.8, h: 3.5, name: "패널(나무에 유채)" });
    const pg = A('bruegel', W(83).title, `${W(83).artist} · ${W(83).date}`);
    sil(pg, pan, [[0.02, 0.02], [0.02, 0.58], [0.2, 0.55], [0.4, 0.45], [0.58, 0.32], [0.66, 0.24], [0.62, 0.02]], { pal: 'paper', tone: 'hi', name: "눈 덮인 언덕 꼭대기", lift: 0.02, d: 0.02 });
    sil(pg, pan, [[0.5, 0.42], [0.62, 0.55], [0.68, 0.5], [0.74, 0.66], [0.8, 0.6], [0.86, 0.72], [0.92, 0.62], [0.98, 0.68], [0.98, 0.42]], { pal: 'dark', tone: 'mid', name: "들쭉날쭉한 산들(상상 속의 알프스 산맥)", lift: 0.01, d: 0.01 });
    sil(pg, pan, [[0.03, 0.55], [0.17, 0.53], [0.17, 0.67], [0.1, 0.74], [0.03, 0.68]], { pal: 'dark', name: "여관(비스듬히 걸린 간판)", lift: 0.05 });
    sil(pg, pan, [[0.19, 0.53], [0.25, 0.53], [0.22, 0.6]], { pal: 'ink', name: "여관 앞의 불과 그 둘레의 사람들", lift: 0.05 });
    for (const [u, v, t] of [[0.13, 0.55, 0.98], [0.24, 0.5, 0.92], [0.34, 0.45, 0.85], [0.44, 0.38, 0.76], [0.53, 0.32, 0.66]]) { guide(pg, pan, [u, v], [u, t], { pal: 'ink', name: "앙상한 나무", r: 0.014, lift: 0.08 }); for (let k = 1; k < 4; k++) guide(pg, pan, [u, v + (t - v) * k / 4], [u + 0.03 * (k % 2 ? 1 : -1), v + (t - v) * k / 4 + 0.06], { pal: 'ink', name: "앙상한 나무", r: 0.006, lift: 0.08 }); }
    for (let i = 0; i < 6; i++) sil(pg, pan, [[0.6 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.3], [0.64 + 0.06 * i, 0.34], [0.62 + 0.06 * i, 0.37], [0.6 + 0.06 * i, 0.34]], { pal: 'dark', name: "마을의 집", lift: 0.03 });
    sil(pg, pan, [[0.9, 0.25], [0.96, 0.25], [0.96, 0.36], [0.93, 0.4], [0.9, 0.36]], { pal: 'dark', name: "물레방아가 얼어붙은 방앗간", lift: 0.03 });
    sil(pg, pan, [[0.6, 0.78], [0.64, 0.76], [0.68, 0.79], [0.64, 0.775]], { pal: 'ink', name: "날아가는 까치", lift: 0.04 });
    const hg = A('hunters', "사냥꾼들", "지친 채 여우 한 마리만 들고 돌아온다");
    guide(hg, pan, [0.04, 0.5], [0.6, 0.3], { pal: 'red', name: "시선이 계곡 아래로 따라 내려가는 대각선", lift: 0.14 });
    for (const [u, v] of [[0.2, 0.49], [0.27, 0.465], [0.33, 0.44]]) fig(hg, pan, [u, v], 0.13, { flip: true, w: 0.9, pal: 'red', name: "창을 어깨에 멘 사냥꾼", lift: 0.06, extra: [[[-0.25, 0.6], [0.3, 1.1], [0.27, 1.12], [-0.27, 0.62]]] });
    for (let i = 0; i < 5; i++) sil(hg, pan, [[0.17 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.5 - 0.016 * i], [0.2 + 0.045 * i, 0.52 - 0.016 * i], [0.17 + 0.045 * i, 0.52 - 0.016 * i]], { pal: 'red', name: "고개를 숙인 사냥개", lift: 0.06 });
    const hun = [0, 1, 2].map(() => { const d = dot(hg, { r: 0.07, pal: 'red', name: "사냥꾼들을 따라 내려가는 시선" }); d.userData.home = null; return d; });
    const sg = A('skaters', "연못 위의 스케이트 타는 사람들", "아래쪽 마을의 삶");
    for (const [u, v] of [[0.66, 0.12], [0.84, 0.18]]) cell(sg, pan, [u - 0.13, v - 0.07, u + 0.13, v + 0.07], { pal: 'blue', tone: 'lo', name: "얼어붙은 연못", d: 0.02, lift: 0.04 });
    const sk = [0, 1, 2, 3, 4, 5].map(() => { const d = dot(sg, { r: 0.045, pal: 'blue', name: "스케이터" }); d.userData.home = null; return d; });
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
    ground(root, { at: [X + 2.5, 0, 0], w: 13, d: 8, name: "땅" });
    const pg = A('plan', "계획", "밑변을 공유하는 두 정삼각형과 그 둘레에 그린 타원");
    part(pg, cyl(1, 0.06, 48).scale(a, 1, b), { pal: 'base', tone: 'lo', name: "타원형 바닥", pos: [X, 0.04, 0] });
    for (const [x, z, sc] of [[a, 0, 0.55], [-a, 0, 0.55], [0, b, 0.7], [0, -b, 0.7]]) part(pg, cyl(sc, 0.06, 24), { pal: 'base', tone: 'lo', name: x ? "측면 예배실" : "제단과 입구 베이", pos: [X + x * 0.92, 0.035, z * 0.92] });
    const t = a * 0.95, hgt = t * Math.sqrt(3) / 2;
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, -hgt * 0.92]], { pal: 'red', name: "정삼각형" });
    outline(pg, { P: (u, v) => V(X + u, 0.12, v) }, [[-t / 2, 0], [t / 2, 0], [0, hgt * 0.92]], { pal: 'red', name: "정삼각형" });
    const dg = A('dome', "타원형 돔", "십자, 팔각형, 육각형 격자 천장 장식, 올라갈수록 작아진다");
    const dgrp = new THREE.Group(); dg.add(dgrp);
    const dm = shadeMat('paper', { opacity: 0.55 }).clone(); dm.side = THREE.DoubleSide;
    part(dgrp, new THREE.CylinderGeometry(1, 1, 2.2, 40, 1, true).scale(a, 1, b), { pal: 'paper', name: "벽(가까운 쪽 절반은 투명하게)", pos: [X, 1.1, 0], mat: dm });
    for (let i = 0; i < 16; i++) { const p = TAU * i / 16; part(dgrp, cyl(0.07, 2.0, 10), { pal: 'paper', name: "타원을 둘러싼 기둥(열여섯 개)", pos: [X + 0.94 * a * Math.cos(p), 1.0, 0.94 * b * Math.sin(p)] }); }
    part(dgrp, new THREE.SphereGeometry(1, 36, 14, 0, TAU, 0, Math.PI / 2).scale(a, 1.1, b), { pal: 'paper', name: "타원형 돔", pos: [X, 2.2, 0], mat: dm });
    for (let r = 0; r < 4; r++) { const th = 0.25 + r * 0.3, n = 16 - 3 * r; for (let i = 0; i < n; i++) { const p = TAU * (i + 0.5 * (r % 2)) / n; part(dgrp, box(0.22 - 0.04 * r, 0.16 - 0.03 * r, 0.04, 0.01), { pal: 'base', tone: 'mid', name: "격자 장식(위로 갈수록 작아 돔이 더 높아 보인다)", pos: [X + 1.0 * a * Math.cos(th) * Math.cos(p), 2.2 + 1.1 * Math.sin(th), 1.0 * b * Math.cos(th) * Math.sin(p)], rot: [0, -p + Math.PI / 2, 0] }); } }
    part(dgrp, cyl(0.3, 0.4, 16), { pal: 'paper', name: "채광탑", pos: [X, 3.5, 0] });
    const fg = A('facade', "파사드", "오목, 볼록, 오목: 움직이는 벽 그 자체");
    // the storeys as curves in plan: z(x) out toward the street; each a run of short wall segments, columns on the curve
    const n = 24, fw = 4.4, FX = X + 5, lo = x => 0.45 * Math.cos(TAU * x / fw), hi = x => Math.abs(x) < 0.45 ? 0.05 + 0.25 * Math.cos(Math.PI * x / 0.9) : -0.5 * (2 * Math.abs(x) / fw) ** 2 + 0.1;
    const storey = (z, y0, hh, nm) => { for (let i = 0; i < n; i++) { const x0 = -fw / 2 + fw * i / n, x1 = x0 + fw / n; part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, hh, 0.2, 0.01), { pal: 'blue', name: nm, pos: [FX + (x0 + x1) / 2, y0 + hh / 2, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); part(fg, box(Math.hypot(x1 - x0, z(x1) - z(x0)) + 0.02, 0.18, 0.36, 0.01), { pal: 'paper', name: "곡선을 따르는 엔타블러처", pos: [FX + (x0 + x1) / 2, y0 + hh + 0.09, (z(x0) + z(x1)) / 2], rot: [0, -Math.atan2(z(x1) - z(x0), x1 - x0), 0] }); } };
    storey(lo, 0, 2.0, "아래층: 오목, 볼록, 오목"); storey(hi, 2.18, 1.6, "위층: 뒤로 휘어 있고, 한가운데에 작은 볼록한 사당");
    for (const x of [-1.9, -0.75, 0.75, 1.9]) { column(fg, { at: [FX + x, 0, lo(x) + 0.2], h: 2.0, r: 0.1, order: 'corinthian', name: "(아래층) 자이언트 오더 기둥" }); column(fg, { at: [FX + x, 2.18, hi(x) + 0.2], h: 1.6, r: 0.08, order: 'corinthian', name: "기둥(위층)" }); }
    part(fg, box(0.6, 1.1, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "문", pos: [FX, 0.55, lo(0) + 0.12] });
    part(fg, new THREE.TorusGeometry(0.42, 0.07, 8, 24).scale(1, 1.3, 1), { pal: 'paper', name: "천사들이 든 타원형 메달리온", pos: [FX, 4.25, 0.2] });
    labels.push(mark("두 삼각형", () => V(X, 0.4, -1.8)), mark("타원형 돔", () => V(X + a + 0.4, 3.4 + dgrp.position.y, 0), 'axis'), mark("파사드(평면 옆)", () => V(FX, 5, 0.5), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'sancarlo'), 0.15); });
  }

  // ---------- 3.1 the Ecstasy of Saint Teresa: the saint and the angel lit from a hidden window; the Cornaro in their boxes ----------
  {
    SC = 'teresa';
    // Cornaro Chapel, Santa Maria della Vittoria: the group (about 3.5 m) in a shallow niche framed by paired columns of
    // coloured marble and a broken, outward-bowing pediment; Teresa swooning back on a cloud, one bare foot hanging, a
    // mass of rippling habit; the angel standing over her, smiling, an arrow in his raised right hand
    const X = ST.teresa;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "예배당 바닥" });
    part(root, box(4, 4.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "제단 위의 벽감", pos: [X, 2.3, -1.2] });
    part(root, box(2.6, 0.9, 0.9, 0.02), { pal: 'paper', name: "제단", pos: [X, 0.45, -0.3] });
    for (const sx of [-1, 1]) for (const dz of [-0.7, -0.2]) column(root, { at: [X + sx * (dz < -0.5 ? 1.7 : 1.5), 0.9, dz], h: 3.2, r: 0.13, order: 'corinthian', name: "기둥(색 대리석)" });
    part(root, box(4, 0.3, 1, 0.02), { pal: 'paper', name: "엔타블러처", pos: [X, 4.25, -0.5] });
    for (const sx of [-1, 1]) beam(root, [X + sx * 2.0, 4.4], [X + sx * 0.8, 4.9], { z: -0.3, w: 0.9, h: 0.25, name: "바깥으로 휜 깨진 페디먼트" });
    const tg = A('teresa', "성녀 테레사와 천사", "대리석, 구름 위에");
    part(tg, new THREE.SphereGeometry(1, 20, 12).scale(1.2, 0.35, 0.6), { pal: 'paper', name: "구름", pos: [X - 0.1, 1.45, -0.6] });
    // Teresa: the habit a heavy mass slumping back to the left, the head thrown back, a hand and a bare foot hanging
    part(tg, new THREE.SphereGeometry(1, 20, 14).scale(0.75, 0.45, 0.45).rotateZ(0.5), { pal: 'paper', name: "물결치는 성녀 테레사의 수도복", pos: [X - 0.45, 1.95, -0.55] });
    part(tg, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'paper', name: "머리를 젖히고 눈을 감은 성녀 테레사", pos: [X - 1.12, 2.3, -0.5] });
    part(tg, cyl(0.04, 0.5, 8), { pal: 'paper', name: "힘없이 늘어진 그녀의 왼손", pos: [X - 0.75, 1.75, -0.2], rot: [0, 0, 0.3] });
    part(tg, box(0.1, 0.35, 0.12, 0.03), { pal: 'paper', name: "구름 아래로 늘어진 그녀의 맨발", pos: [X + 0.2, 1.15, -0.2], rot: [0, 0, -0.3] });
    const ag = mannequin(tg, { at: [X + 0.6, 1.6, -0.5], s: 1.7, name: "Angel" }); pose(ag, { armR: 1.2, foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 });
    part(ag.pelvis, new THREE.ConeGeometry(0.28, 0.6, 16), { pal: 'paper', name: "주름져 흘러내리는 천사의 튜닉", pos: [0, -0.15, 0] }).userData.home = null;
    for (const sx of [-1, 1]) part(ag.chest, box(0.06, 0.7, 0.4, 0.03), { pal: 'paper', name: "날개", pos: [sx * 0.12, 0.35, -0.22], rot: [0.4, sx * 0.4, sx * 0.25] }).userData.home = null;
    const spear = part(ag.arms[1].el, cyl(0.02, 0.8, 8), { pal: 'dark', name: "금빛 화살", pos: [0, -0.4 * ag.k, 0.15] }); spear.rotation.x = 1.2;
    const lg = A('light', "숨은 창", "위에서 실제 빛이 이 군상 위로 떨어지고, 도금한 청동 광선이 이를 되울린다");
    const beamR = rod(lg, { r: 0.09, pal: 'red', name: "숨은 창에서 오는 빛" }); setRod(beamR, V(X, 5.4, -0.9), V(X - 0.3, 2.2, -0.6));
    part(lg, box(0.9, 0.12, 0.6, 0.02), { pal: 'red', name: "페디먼트 뒤에 숨은 창(노란 유리)", pos: [X, 5.45, -0.9] });
    for (let i = 0; i < 9; i++) { const a = -0.6 + 1.2 * i / 8, r = rod(lg, { r: 0.015, pal: 'red', name: "도금한 청동 광선" }); setRod(r, V(X, 4.1, -1.0), V(X + 2.2 * Math.sin(a), 4.1 - 2.2 * Math.cos(a), -1.0)); }
    const cg = A('cornaro', "코르나로 가문", "극장 관객처럼 측면 벽의 칸막이석에 있다");
    for (const sx of [-1, 1]) { part(cg, box(0.4, 1.2, 2, 0.02), { pal: 'blue', tone: 'mid', name: "극장의 칸막이석", pos: [X + sx * 3.8, 2.6, 0.4] }); for (let k = 0; k < 4; k++) { part(cg, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'blue', tone: 'mid', name: "코르나로 가문의 추기경", pos: [X + sx * 3.55, 3.4, -0.3 + 0.45 * k] }); part(cg, box(0.25, 0.3, 0.3, 0.05), { pal: 'blue', tone: 'mid', name: "코르나로 가문의 추기경", pos: [X + sx * 3.55, 3.12, -0.3 + 0.45 * k] }); } }
    labels.push(mark("숨은 창", () => V(X, 5.8, -0.9)), mark("코르나로", () => V(X - 3.8, 3.9, 0.4), 'axis'), mark('angel', () => V(X + 0.9, 3.4, -0.4), 'axis'), mark("테레사", () => V(X - 1.2, 2.9, -0.4), 'axis'));
    ups.push(s => { pose(ag, { armR: 1.0 + 0.5 * sweep(M.U(s, 'teresa')), foreR: 0.4, hip: 0.08, shoulder: -0.06, head: -0.4 }); });
  }

  // ---------- 3.1 Las Meninas: the room's orthogonals to the doorway; the mirror shows who stands where we stand ----------
  {
    SC = 'meninas';
    // Prado, about 318 × 276 cm: the back of a huge canvas at the left, Velázquez beside it; the Infanta at the centre
    // between two maids, the dwarfs and the dog at the right; a nun and a guard in shadow behind; on the back wall dark
    // paintings, the mirror, and the lit doorway with José Nieto on the stairs; windows down the right wall
    const X = ST.meninas, pan = easel(root, X, { w: 3.6, h: 4.2, z: -1.5, name: "캔버스(캔버스에 유채)" });
    const pg = A('meninas', W(91).title, `${W(91).artist} · ${W(91).date}`);
    sil(pg, pan, [[0.0, 0.62], [1, 0.62], [1, 1], [0, 1]], { pal: 'dark', tone: 'lo', name: "방의 어두운 위쪽 절반", lift: 0.0, d: 0.01 });
    sil(pg, pan, [[0.75, 0.3], [1, 0.12], [1, 0.95], [0.75, 0.68]], { pal: 'base', tone: 'mid', name: "방을 밝히는 창이 있는 오른쪽 벽", lift: 0.02, d: 0.01 });
    for (const [a, b] of [[0.82, 0.88], [0.92, 0.98]]) sil(pg, pan, [[a, 0.45 - (a - 0.75) * 0.7], [b, 0.45 - (b - 0.75) * 0.7], [b, 0.62 + (b - 0.75) * 0.6], [a, 0.62 + (a - 0.75) * 0.6]], { pal: 'paper', name: "창문", lift: 0.03, d: 0.01 });
    for (const [u0, u1] of [[0.32, 0.43], [0.47, 0.58]]) cell(pg, pan, [u0, 0.66, u1, 0.8], { pal: 'ink', name: "뒷벽의 그림(루벤스를 따른 모사)", lift: 0.04, d: 0.02 });
    cell(pg, pan, [0.02, 0.03, 0.27, 0.93], { pal: 'dark', name: "벨라스케스가 그리고 있는 거대한 캔버스의 뒷면", lift: 0.05 });
    fig(pg, pan, [0.32, 0.12], 0.52, { w: 0.8, pal: 'ink', name: "붓과 팔레트를 들고 가슴에 산티아고 십자가를 단 벨라스케스", lift: 0.06 });
    fig(pg, pan, [0.5, 0.06], 0.36, { w: 1.6, pal: 'paper', name: "마르가리타 테레사 공주", lift: 0.08 });
    fig(pg, pan, [0.39, 0.06], 0.32, { pose: 'kneel', flip: true, w: 1.3, pal: 'base', name: "무릎을 꿇고 음료를 바치는 시녀", lift: 0.07 });
    fig(pg, pan, [0.62, 0.06], 0.38, { lean: -0.1, w: 1.5, pal: 'base', name: "무릎을 굽혀 인사하는 시녀", lift: 0.07 });
    fig(pg, pan, [0.75, 0.06], 0.29, { w: 1.5, pal: 'dark', name: "난쟁이 마리바르볼라", lift: 0.07 });
    fig(pg, pan, [0.86, 0.06], 0.22, { lean: 0.15, pal: 'dark', name: "개에 발을 얹은 난쟁이 니콜라시토", lift: 0.07 });
    sil(pg, pan, [[0.78, 0.02], [0.98, 0.02], [0.98, 0.09], [0.82, 0.1]], { pal: 'ink', name: "누워 있는 마스티프", lift: 0.09 });
    for (const u of [0.66, 0.72]) fig(pg, pan, [u, 0.22], 0.3, { pal: 'dark', tone: 'mid', name: u < 0.7 ? "그늘 속의 수녀(보호자)" : "그늘 속의 경비병", lift: 0.04 });
    cell(pg, pan, [0.56, 0.36, 0.64, 0.6], { pal: 'paper', name: "열린 문, 그 뒤의 빛", lift: 0.04, d: 0.02 });
    fig(pg, pan, [0.6, 0.4], 0.16, { pal: 'ink', name: "계단 위의 호세 니에토", lift: 0.07 });
    const vg = A('vp', "관점", "방의 선들이 열린 문에서 만난다");
    for (const [a, b] of [[[1, 0.95], [0.6, 0.48]], [[1, 0.62], [0.6, 0.48]], [[1, 0.12], [0.6, 0.48]], [[0.3, 1], [0.6, 0.48]], [[0.75, 1], [0.6, 0.48]]]) guide(vg, pan, a, b, { pal: 'red', name: "직교선", r: 0.018, lift: 0.14 });
    pt(vg, pan, [0.6, 0.48], { name: "소실점, 출입구에", r: 0.07 });
    const mg = A('mirror', "거울", "보는 이가 서 있는 자리에 서 있는 펠리페 4세 왕과 마리아나 왕비");
    cell(mg, pan, [0.45, 0.45, 0.51, 0.56], { pal: 'blue', name: "왕과 왕비를 비추는 거울", lift: 0.05 });
    const royals = [-0.35, 0.35].map(dx => { const m = part(mg, cyl(0.25, 1.6, 16, 0.18), { pal: 'blue', name: dx < 0 ? "펠리페 4세 왕(거울에서만 보임)" : "마리아나 왕비(거울에서만 보임)", pos: [X + dx, 1.1, 3.5] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.02, pal: 'blue', name: "반사" })), looks = [0, 1].map(() => rod(pg, { r: 0.015, pal: 'ink', name: "왕과 왕비를 향한 시선" }));
    labels.push(mark('mirror', () => pan.P(0.48, 0.62, 0.3)), mark("왕과 왕비?", () => V(X, 2.4, 3.5), 'axis'), mark("소실점", () => pan.P(0.75, 0.52, 0.3), 'axis'), mark("공주", () => pan.P(0.5, -0.04, 0.3), 'axis'));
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
    const X = ST.vermeer, pan = easel(root, X, { w: 3, h: 3.4, name: "캔버스(캔버스에 유채)" });
    const pg = A('vermeer', W(92).title, `${W(92).artist} · ${W(92).date}`);
    cell(pg, pan, [0.02, 0.58, 0.14, 0.97], { pal: 'paper', name: "창, 왼쪽에서 들어오는 빛", lift: 0.04 });
    sil(pg, pan, [[0.02, 0.97], [0.18, 0.97], [0.14, 0.6], [0.1, 0.55], [0.12, 0.8]], { pal: 'dark', name: "(주황색) 커튼", lift: 0.06 });
    cell(pg, pan, [0.2, 0.6, 0.32, 0.72], { pal: 'dark', name: "벽의 거울", lift: 0.04 });
    sil(pg, pan, [[0.0, 0.02], [0.48, 0.02], [0.52, 0.3], [0.44, 0.4], [0.0, 0.42]], { pal: 'base', tone: 'hi', name: "탁자: 쌓아 올린 푸른 천, 상자들, 진주와 금", lift: 0.05 });
    for (const [u, v] of [[0.15, 0.42], [0.28, 0.43], [0.36, 0.41]]) disc(pg, pan, [u, v], 0.025, { pal: 'paper', name: "탁자 위의 진주와 금화", lift: 0.09 });
    fig(pg, pan, [0.6, 0.02], 0.74, { flip: true, w: 0.95, pal: 'ink', name: "모피로 단을 댄 푸른 재킷을 입은 여인", lift: 0.07, extra: [[[-0.1, 0.62], [-0.22, 0.58], [-0.21, 0.55], [-0.08, 0.57]]] });
    sil(pg, pan, circ([0.6, 0.7], 0.055, 0.035, 12), { pal: 'paper', name: "흰 모자와 두건", lift: 0.12 });
    const jg = A('judgment', "최후의 심판", "그의 뒤 벽에 걸린 그림: 영혼들을 심판하는 그리스도");
    cell(jg, pan, [0.42, 0.55, 0.98, 0.97], { pal: 'blue', name: "최후의 심판 그림", lift: 0.04 });
    outline(jg, pan, [[0.42, 0.55], [0.98, 0.55], [0.98, 0.97], [0.42, 0.97]], { pal: 'ink', name: "그 검은 틀", r: 0.02 });
    fig(jg, pan, [0.71, 0.82], 0.11, { pose: 'sit', pal: 'blue', tone: 'hi', name: "심판하는 그리스도, 두 팔을 들어 올림", lift: 0.06 });
    for (let i = 0; i < 5; i++) disc(jg, pan, [0.5 + 0.11 * i, 0.62 + 0.03 * (i % 2)], 0.02, { pal: 'blue', tone: 'hi', name: "오르내리는 영혼들", lift: 0.06 });
    const bg = A('balance', "저울", "텅 비어 수평을 이룬 채 그림의 중앙에");
    guide(bg, pan, [0.55, 0.05], [0.55, 0.97], { pal: 'red', name: "저울과 심판하는 그리스도를 지나는 수직선", r: 0.015, lift: 0.16 });
    const piv = new THREE.Group(); piv.position.copy(pan.P(0.47, 0.56, 0.3)); bg.add(piv);
    const bm = part(piv, box(0.6, 0.03, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "저울대" }); bm.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(bg, cyl(0.1, 0.03, 16), { pal: 'red', tone: 'hi', name: "접시(비어 있음)" }); p.userData.home = null; return { p, sx }; });
    labels.push(mark('balance', () => pan.P(0.3, 0.5, 0.4)), mark("최후의 심판", () => pan.P(0.7, 1.02, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'vermeer'), a = 0.25 * Math.sin(TAU * 3 * u) * (1 - smooth(0, 0.6, u)); piv.rotation.z = a; for (const { p, sx } of pans) { p.position.copy(piv.position).add(V(sx * 0.3 * Math.cos(a), sx * 0.3 * Math.sin(a) - 0.25, 0)); } });
  }

  // ---------- 3.1 Ruysch: fruit on a forest floor, insects crawling over it ----------
  {
    SC = 'ruysch';
    // Uffizi, about 89 × 79 cm: against a dark wood, a mossy bank piled with a split pomegranate, peaches, plums, bunches
    // of white and purple grapes, a cob of maize and ears of wheat rising at the left; butterflies, ants, a beetle
    const X = ST.ruysch;
    part(root, box(5, 3.6, 0.2, 0.02), { pal: 'dark', tone: 'lo', name: "그림의 어두운 바탕", pos: [X, 2.1, -1.2] });
    part(root, box(5, 0.5, 2.2, 0.05), { pal: 'base', tone: 'mid', name: "숲 바닥(이끼 낀 선반)", pos: [X, 0.25, 0] });
    const fg = A('fruit', "과일과 곡식", "포도, 복숭아, 쪼개진 석류, 밀: 잘 익어 곧 썩을 것들");
    const fr = [[-1.5, 0.45, 0.3, "복숭아"], [-0.6, 0.38, 0.5, "복숭아"], [0.4, 0.5, 0.2, "쪼개진 석류"], [1.3, 0.35, 0.4, "자두"], [0.0, 0.28, 0.85, "자두"], [-1.0, 0.25, 0.9, "무화과"]];
    for (const [x, r, z, nm] of fr) part(fg, new THREE.SphereGeometry(r, 20, 14), { pal: nm.startsWith('A pomegranate') ? 'dark' : 'paper', name: nm, pos: [X + x, 0.5 + r, z - 0.3] });
    part(fg, new THREE.SphereGeometry(0.42, 16, 10, 0, 1.2), { pal: 'ink', name: "석류 속의 씨", pos: [X + 0.4, 1.0, -0.06], rot: [0, 0.2, 0] });
    // two bunches of grapes, hanging over the front of the bank: berries packed into a cone
    for (const [cx, pal, nm] of [[-0.2, 'ink', "보라색 포도"], [0.95, 'paper', "흰 포도"]]) {
      const gs = []; for (let i = 0; i < 26; i++) { const t = i / 26, a = i * 2.4, rr = 0.32 * (1 - t); gs.push(new THREE.SphereGeometry(0.09, 10, 8).translate(X + cx + rr * Math.cos(a), 1.0 - 0.8 * t, 0.7 + rr * Math.sin(a))); }
      part(fg, merge(gs), { pal, name: nm });
    }
    part(fg, cyl(0.12, 1.2, 12, 0.09), { pal: 'base', name: "옥수수 이삭", pos: [X - 1.9, 1.0, 0.2], rot: [0, 0, -0.5] });
    for (let i = 0; i < 6; i++) { const m = rod(fg, { r: 0.02, pal: 'dark', name: "밀 이삭" }); setRod(m, V(X - 1.7, 0.5, -0.4), V(X - 2.1 + 0.25 * i, 2.8 + 0.2 * Math.sin(i), -0.5)); part(fg, cyl(0.05, 0.3, 8), { pal: 'dark', name: "밀 이삭", pos: [X - 2.1 + 0.25 * i, 2.95 + 0.2 * Math.sin(i), -0.5], rot: [0, 0, 0.1 * (i - 2.5)] }); }
    for (let i = 0; i < 4; i++) part(fg, box(0.5, 0.02, 0.25, 0.01), { pal: 'base', name: "잎", pos: [X - 1.2 + 0.8 * i, 0.55, 0.85], rot: [0.3, i, 0] });
    const ig = A('insects', "곤충들", "나비, 개미, 딱정벌레: 자연에 대한 세심한 관찰, 그리고 흘러가는 시간");
    const bugs = fr.slice(0, 4).map(([x, r, z], i) => { const d = dot(ig, { r: 0.06, pal: 'red', name: "곤충" }); d.userData.home = null; return { d, c: V(X + x, 0.5 + r, z - 0.3), r: r + 0.04, i }; });
    const fly = new THREE.Group(); ig.add(fly);
    for (const sx of [-1, 1]) part(fly, new THREE.CircleGeometry(0.18, 12).rotateX(-Math.PI / 2).scale(1, 1, 0.8), { pal: 'red', tone: 'hi', name: "나비", pos: [sx * 0.15, 0, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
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
    ground(root, { at: [X, 0, 0], w: 10, d: L + 3, name: "땅" });
    const cg = A('colonnade', "열주 두 줄", `오래된 건물에서 가져와 다시 쓴 홈이 파인 코린트식 기둥 ${M.SABINA.columns}개(스폴리아)`);
    const zs = Array.from({ length: nc }, (_, i) => -L / 2 + 0.9 + i * (L - 1.5) / (nc - 1));
    for (const sx of [-1, 1]) for (const z of zs) column(cg, { at: [X + sx * nw / 2, 0, z], h: cH, r: 0.11, order: 'corinthian', name: "코린트식 기둥(스폴리아)" });
    const ng = A('nave', "신랑과 고창", "창이 뚫린 높은 벽이 위에서 신랑을 비춘다");
    // the nave wall: its underside a run of round arches springing from the column tops, the clerestory windows above
    const wall = () => { const s = new THREE.Shape(), a = -L / 2 + 0.3, b = L / 2; s.moveTo(a, H); s.lineTo(b, H); s.lineTo(b, cH);
      for (let i = nc - 1; i > 0; i--) { const z1 = zs[i], z0 = zs[i - 1], r = (z1 - z0) / 2 - 0.1; s.lineTo(z1 - 0.1, cH); for (let k = 0; k <= 8; k++) s.lineTo(z0 + 0.1 + r + r * Math.cos(Math.PI * k / 8), cH + r * Math.sin(Math.PI * k / 8)); }
      s.lineTo(a, cH); s.lineTo(a, H);
      for (let i = 0; i < 11; i++) s.holes.push(new THREE.Path(roundHead(-L / 2 + 1 + i * (L - 1.6) / 10, cH + 0.9, 0.4, H - 0.25).map(([x, y]) => new THREE.Vector2(x, y))));
      return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.1).rotateY(-Math.PI / 2); };
    for (const sx of [-1, 1]) part(ng, wall(), { pal: 'red', tone: 'mid', name: "신랑 벽: 아래에 아케이드, 위에 클리어스토리 창", pos: [X + sx * nw / 2, 0, 0] });
    const ag = A('aisles', "측랑", "더 낮고, 외쪽 지붕을 얹었다");
    for (const sx of [-1, 1]) { part(ag, box(0.2, cH + 0.6, L - 0.6, 0.01), { pal: 'paper', tone: 'mid', name: "측랑의 바깥 벽(소박한 벽돌)", pos: [X + sx * (nw / 2 + aw), (cH + 0.6) / 2, 0.3], mat: sx > 0 ? shadeMat('paper', { opacity: 0.2 }) : undefined }); if (sx < 0) beam(ag, [X - nw / 2 - aw - 0.15, cH + 0.6], [X - nw / 2 - 0.1, cH + 1.3], { z: 0.3, w: L - 0.6, h: 0.08, pal: 'base', name: "덧붙여 지은 측랑 지붕" }); }
    const apg = A('apse', "앱스", "제단이 놓인 맨 안쪽");
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(apg, new THREE.CylinderGeometry(nw / 2, nw / 2, H - 0.6, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "앱스", pos: [X, (H - 0.6) / 2, -L / 2 + 0.3], mat: apm });
    part(apg, new THREE.SphereGeometry(nw / 2, 24, 10, Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "앱스 위의 반돔", pos: [X, H - 0.6, -L / 2 + 0.3], mat: apm });
    for (let i = 0; i < 3; i++) { const a = Math.PI * (i + 1) / 4; part(apg, box(0.3, 0.8, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "앱스 창", pos: [X - (nw / 2 - 0.02) * Math.cos(a), 2.4, -L / 2 + 0.3 - (nw / 2 - 0.02) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    part(apg, box(nw + 2 * aw + 0.2, cH + 0.4, 1.2, 0.02), { pal: 'paper', name: "나르텍스(입구 현관, 조각한 목문)", pos: [X, (cH + 0.4) / 2, L / 2 + 0.9], mat: shadeMat('paper', { opacity: 0.35 }) });
    const rg = A('roof', "목조 지붕", "신랑 위에 얹은 목조 트러스 지붕");
    const roof = gable(rg, { at: [X, H, 0.3], w: nw + 0.6, d: L - 0.6, h: 1, name: "목조 지붕", ex: [0, 0, 0] }); roof.userData.home = null;
    const light = Array.from({ length: 4 }, (_, i) => { const r = rod(ng, { r: 0.04, pal: 'red', name: "고창에서 오는 빛" }); setRod(r, V(X - nw / 2, H - 0.8, -L / 2 + 1.4 + i * 2.4), V(X + 0.4, 0.05, -L / 2 + 1.4 + i * 2.4)); return r; });
    labels.push(mark('clerestory', () => V(X - nw / 2 - 0.4, H + 0.3, L / 2 - 1)), mark('colonnade', () => V(X + nw / 2, cH + 0.2, L / 2 + 0.2), 'axis'), mark('apse', () => V(X, H, -L / 2), 'axis'));
    ups.push(s => { roof.position.y = H + 2.5 * bump(0.15, 0.85, M.U(s, 'sabina'), 0.15); });
  }

  // ---------- 3.2 the Vienna Genesis: text above, picture below, Rebecca shown again and again along one path ----------
  {
    SC = 'genesis';
    // folio 7r, Rebecca and Eliezer at the Well: purple vellum, Greek uncials in silver across the top; below, on the
    // purple, the walled city of Nahor at the left, Rebecca walking down a colonnaded road with a jar on her shoulder,
    // the nymph of the spring lying by the water, Rebecca again giving Eliezer a drink, his ten camels at the right
    const X = ST.genesis, pan = easel(root, X, { w: 4, h: 3.6, name: "자주색으로 물들인 양피지 쪽", pal: 'dark' });
    const pg = A('page', "빈 창세기의 한 쪽", "위에는 은색 그리스어 글, 아래에는 그림");
    for (let i = 0; i < 5; i++) cell(pg, pan, [0.06, 0.66 + i * 0.06, 0.94, 0.685 + i * 0.06], { pal: 'paper', tone: 'mid', name: "은색 잉크로 쓴 글(창세기 24장)", d: 0.01, lift: 0.04 });
    sil(pg, pan, [[0.03, 0.12], [0.2, 0.12], [0.2, 0.42], [0.17, 0.42], [0.17, 0.48], [0.13, 0.48], [0.13, 0.42], [0.1, 0.42], [0.1, 0.48], [0.06, 0.48], [0.06, 0.42], [0.03, 0.42]], { pal: 'paper', name: "성문이 열린 성벽 도시 나홀", lift: 0.04 });
    cell(pg, pan, [0.09, 0.12, 0.14, 0.26], { pal: 'ink', name: "도시의 성문", lift: 0.09, d: 0.01 });
    const path = [[0.15, 0.4], [0.3, 0.3], [0.45, 0.22], [0.65, 0.18]];
    for (let i = 0; i < 6; i++) { const u = 0.2 + 0.045 * i, v = 0.37 - 0.03 * i; sil(pg, pan, [[u, v], [u + 0.008, v], [u + 0.008, v + 0.09], [u, v + 0.09]], { pal: 'paper', name: "기둥이 늘어선 길", lift: 0.04 }); }
    for (let i = 0; i < 3; i++) guide(pg, pan, path[i], path[i + 1], { pal: 'paper', name: "리브가의 길, 열주가 늘어선 길", r: 0.012, lift: 0.04 });
    fig(pg, pan, [0.33, 0.28], 0.18, { pal: 'paper', name: "어깨에 항아리를 멘 리브가(다시 나타남)", lift: 0.06 });
    fig(pg, pan, [0.63, 0.16], 0.2, { pal: 'paper', name: "항아리로 엘리에셀에게 물을 주는 리브가", lift: 0.06 });
    fig(pg, pan, [0.7, 0.16], 0.21, { lean: -0.2, pal: 'base', name: "물을 마시는 아브라함의 종 엘리에셀", lift: 0.06 });
    for (let i = 0; i < 5; i++) { const u = 0.76 + 0.045 * i, v = 0.14 + 0.05 * (i % 2); sil(pg, pan, [[u, v], [u + 0.005, v], [u + 0.008, v + 0.05], [u + 0.04, v + 0.05], [u + 0.045, v], [u + 0.05, v], [u + 0.05, v + 0.09], [u + 0.065, v + 0.12], [u + 0.07, v + 0.11], [u + 0.045, v + 0.08], [u + 0.035, v + 0.1], [u + 0.015, v + 0.1], [u, v + 0.07]], { pal: 'base', name: "엘리에셀의 낙타 열 마리 중 한 마리", lift: 0.05 }); }
    const ng = A('nymph', "샘", "기대어 누운 님프, 물을 고전 양식으로 의인화한 것");
    fig(ng, pan, [0.56, 0.08], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.15, pal: 'blue', name: "항아리 곁에 기대어 누운 샘의 님프", lift: 0.06 });
    sil(ng, pan, [[0.38, 0.05], [0.6, 0.05], [0.58, 0.08], [0.4, 0.08]], { pal: 'blue', tone: 'mid', name: "샘물", lift: 0.04 });
    const rg = A('rebecca', "연속 서사", "한 인물이 한 그림 속에서 여러 순간에");
    const reb = dot(rg, { r: 0.1, pal: 'red', name: "도시에서 우물로 걸어가는 리브가" }); reb.userData.home = null;
    labels.push(mark("리브가", () => reb.position.clone().add(V(0, 0.35, 0))), mark('nymph', () => pan.P(0.47, 0.0, 0.3), 'axis'), mark('text', () => pan.P(1.03, 0.82, 0.2), 'axis'), mark('camels', () => pan.P(0.86, 0.32, 0.3), 'axis'));
    ups.push(s => { const f = 3 * smooth(0.05, 0.9, M.U(s, 'genesis')), i = Math.min(2, Math.floor(f)), t = f - i; reb.position.copy(pan.P(path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t + 0.08, 0.2)); grow(reb, ends(M.U(s, 'genesis'), 0.04)); });
  }

  // ---------- 3.2 Hagia Sophia: piers and arches, the pendentives that make a circle of a square, the dome on its windows ----------
  {
    SC = 'hagia';
    // the plan is about 71 × 77 m; the central square about 31 m a side under the dome. East and west, half-domes as wide
    // as the square, each opening into smaller exedrae; north and south, the great arches filled by tympanum walls with
    // rows of windows over the gallery and aisle arcades, propped by four huge buttress piers outside
    const X = ST.hagia, s = 2.6, y0 = 3.2;
    ground(root, { at: [X, 0, 0], w: 18, d: 12, name: "땅" });
    const ag = A('arches', "기둥 네 개와 큰 아치 네 개", "돔이 덮어야 하는 정사각형");
    for (let q = 0; q < 4; q++) { const a = arch(ag, { at: [0, 0, 0], w: 2 * s, h: y0 + s, t: 0.5, d: 0.6, name: "기둥 위에 얹힌 큰 아치" }); const ang = q * Math.PI / 2; a.position.set(X + s * Math.sin(ang), 0, s * Math.cos(ang)); a.rotation.y = ang; }
    // north and south: the tympanum walls, windows in the lunette over the gallery and aisle arcades
    const tymp = [...Array.from({ length: 5 }, (_, i) => roundHead(-1.6 + 0.8 * i, 0.15, 0.45, 1.5)), ...Array.from({ length: 7 }, (_, i) => roundHead(-1.8 + 0.6 * i, 1.9, 0.35, 2.9)),
      ...Array.from({ length: 7 }, (_, i) => roundHead(-1.5 + 0.5 * i, 3.4, 0.3, 4.2)), ...Array.from({ length: 5 }, (_, i) => roundHead(-0.9 + 0.45 * i, 4.5, 0.3, 5.2))];
    for (const sz of [-1, 1]) {
      pierced(ag, { at: [X, 0, sz * s], len: 2 * s - 0.02, h: y0 + s - 0.1, t: 0.2, along: 'x', holes: tymp, pal: 'base', name: "팀파눔 벽: 회랑과 측랑 아케이드 위의 창" });
      for (const sx of [-1, 1]) part(ag, box(1.0, y0 + 0.6, 2.4, 0.03), { pal: 'paper', name: "(바깥 네 개 중 하나) 버트레스 기둥", pos: [X + sx * s, (y0 + 0.6) / 2, sz * (s + 1.6)] });
      part(ag, box(4 * s, y0 - 0.6, 2.2, 0.02), { pal: 'paper', name: "측랑과 회랑(북쪽과 남쪽)", pos: [X, (y0 - 0.6) / 2, sz * (s + 1.6)], mat: shadeMat('paper', { opacity: 0.25 }) });
    }
    const pg = A('pendentives', "펜던티브", "굽은 삼각형 네 개: 아래는 정사각형, 위는 원");
    const pend = pendentives(pg, { at: [X, y0, 0], s, pal: 'red', name: "펜던티브" });
    const dg = A('dome', "돔", `지름 약 ${M.HAGIA.d} m, 밑부분에 창 ${M.HAGIA.windows}개`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * i / M.HAGIA.windows; part(dgrp, box(0.12, 0.45, 0.2, 0.01), { pal: 'paper', name: "창 사이의 기둥", pos: [X + s * Math.sin(a), y0 + s + 0.22, s * Math.cos(a)], rot: [0, a, 0] }); }
    for (let i = 0; i < M.HAGIA.windows; i++) { const a = TAU * (i + 0.5) / M.HAGIA.windows; part(dgrp, box(0.1, 0.35, 0.16, 0.01), { pal: 'paper', name: "돔 아래의 버트레스", pos: [X + (s + 0.12) * Math.sin(a), y0 + s + 0.17, (s + 0.12) * Math.cos(a)], rot: [0, a, 0] }); }
    dome(dgrp, { at: [X, y0 + s + 0.45, 0], r: s + 0.08, k: 0.8, name: "돔", open: true });
    const hg = A('halfdomes', 'Half-domes', "동쪽과 서쪽에서 공간을 긴 신랑으로 늘인다");
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (const sx of [-1, 1]) {
      part(hg, new THREE.SphereGeometry(s, 28, 12, sx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "반원 돔", pos: [X + sx * s, y0, 0], mat: hm });
      // the exedrae: smaller half-domes on columns, opening off each half-dome on the diagonals (and the apse, east)
      for (const a of sx > 0 ? [-Math.PI / 4, 0, Math.PI / 4] : [-Math.PI / 4, Math.PI / 4]) {
        const cx = X + sx * (s + 0.82 * s * Math.cos(a)), cz = 0.82 * s * Math.sin(a), r = 0.42 * s, face = Math.atan2(sx * Math.cos(a), Math.sin(a));
        part(hg, new THREE.SphereGeometry(r, 18, 8, face - Math.PI / 2, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: a === 0 ? "앱스(동쪽)" : "엑세드라", pos: [cx, y0 - 0.6, cz], mat: hm });
        part(hg, new THREE.CylinderGeometry(r, r, y0 - 0.6, 18, 1, true, face - Math.PI / 2, Math.PI), { pal: 'paper', name: a === 0 ? "앱스(동쪽)" : "기둥 위의 엑세드라 벽", pos: [cx, (y0 - 0.6) / 2, cz], mat: hm });
      }
    }
    part(hg, box(1.6, y0 - 0.4, 4 * s + 0.6, 0.02), { pal: 'paper', name: "나르텍스(입구 홀, 서쪽)", pos: [X - 2 * s - 1.4, (y0 - 0.4) / 2, 0], mat: shadeMat('paper', { opacity: 0.35 }) });
    const mg = A('minarets', "미나레트", `${M.HAGIA.mosque}년 오스만 정복 뒤에 더해짐`);
    const mins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const g = new THREE.Group(); g.position.set(X + a * (2 * s + 1.4), 0, b * (s + 2.9)); mg.add(g); part(g, cyl(0.2, 7, 16), { pal: 'blue', name: "미나렛", pos: [0, 3.5, 0] }); part(g, cyl(0.3, 0.1, 16), { pal: 'blue', name: "미나레트 발코니", pos: [0, 5.6, 0] }); part(g, new THREE.ConeGeometry(0.24, 0.9, 16), { pal: 'blue', name: "미너렛 지붕", pos: [0, 7.45, 0] }); return g; });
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
    ground(root, { at: [X, 0, -2.3], w: 11, d: 16.4, name: "예배당 바닥" });
    const ag = A('arches', "이중 아치", "아래는 말굽 아치, 위는 둥근 아치, 붉은 벽돌과 흰 돌");
    const cgp = A('columns', "기둥", `재사용한 로마와 서고트의 기둥 몸체, 오늘날 ${M.CORDOBA.columns}개가 남아 있다`);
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
      const parts = [part(ag, merge(red), { pal: 'red', tone: 'mid', name: "붉은 벽돌 홍예석" }), part(ag, merge(white), { pal: 'paper', tone: 'mid', name: "흰 돌 홍예석" }), part(cgp, merge(cols), { pal: 'paper', tone: 'mid', name: "기둥과, 그 위에서 위층 아치를 떠받치는 지주" })];
      for (const p of parts) p.userData.home = null;
      return { parts, z0, z1 };
    });
    // the Court of the Oranges in front (north): walled, planted in rows of orange trees, the hall open to it
    const crt = A('court', "오렌지 안뜰", "세정을 위한 안뜰. 홀의 아케이드가 한때 이곳으로 열려 있었다");
    walls(crt, [[-nx * sp / 2, 1.7], [-nx * sp / 2, 5.2], [nx * sp / 2, 5.2], [nx * sp / 2, 1.7]], { at: [X, 0, 0], h: 0.9, t: 0.2, pal: 'paper', name: "안뜰 담" });
    const trees = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = X - 2.9 + 1.16 * i, z = 2.4 + 1.1 * j; trees.push(cyl(0.04, 0.4, 6).translate(x, 0.2, z), new THREE.SphereGeometry(0.26, 10, 8).translate(x, 0.6, z)); }
    part(crt, merge(trees), { pal: 'base', name: "줄지어 선 오렌지 나무" });
    part(crt, box(0.9, 0.06, 0.9, 0.01), { pal: 'blue', tone: 'lo', name: "세정을 위한 분수", pos: [X, 0.05, 3.5] });
    const mgp = A('mihrab', "미흐라브", "알하캄 2세 때 키블라 벽에 더해진 벽감으로, 비잔티움 모자이크로 장식되었다");
    const zq = -(nz[3] - 1) * sp - 0.6;
    part(mgp, box(nx * sp, 2.7, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "키블라 벽", pos: [X, 1.35, zq] });
    arch(mgp, { at: [X, 0, zq + 0.2], w: 0.8, h: 1.5, t: 0.2, d: 0.2, pal: 'blue', name: "미흐라브" });
    labels.push(mark("이중 아치", () => V(X - 2.5, 3.3, 1.2)), mark('mihrab', () => V(X, 2.2, zq + 0.3), 'axis'), mark("키블라 벽", () => V(X + 3.8, 3, zq), 'axis'));
    ups.push(s => { const u = M.U(s, 'cordoba'); stages.forEach((st, k) => { const v = k ? smooth(0.1 + 0.18 * k, 0.2 + 0.18 * k, u) * (1 - smooth(0.92, 0.98, u)) : 1; for (const p of st.parts) { p.visible = v > 0.01; p.scale.y = Math.max(v, 1e-3); } }); });
  }

  // ---------- 3.2 Donatello's David: contrapposto, hips and shoulders tilted against each other ----------
  {
    SC = 'david';
    // Bargello, 158 cm: a slender nude boy in a wide-brimmed shepherd's hat wreathed with laurel, long hair; weight on
    // the right leg, the left foot up on Goliath's severed head; left hand on the hip, a stone in it; the right hand
    // holding Goliath's huge sword, its tip on the ground; on a laurel-wreath base
    const g0 = turntable(root, ST.david), dg = A('david', W(69).title, `${W(69).artist} · 청동, ${M.DAVID.cm} cm`);
    g0.add(dg);
    part(dg, new THREE.TorusGeometry(0.62, 0.1, 8, 28).rotateX(Math.PI / 2), { pal: 'base', name: "받침, 월계관", pos: [0, 0.1, 0] });
    const m = mannequin(dg, { at: [0, 0.1, 0], s: 2.3, name: "다비드" });
    pose(m, { hip: 0.14, shoulder: -0.1, armR: 0.15, foreR: 0.25, head: -0.4, lean: 0.03 });
    // the free (left) leg lifted onto the head; the left arm bent, hand on the hip
    m.legs[1].hip.rotation.x = -0.45; m.legs[1].knee.rotation.x = 0.75; m.legs[1].hip.rotation.z = 0.12;
    m.arms[1].sh.rotation.set(0.15, 0, 0.75); m.arms[1].el.rotation.set(0, 0, -2.1);
    m.neck.rotation.x = 0.35;
    part(m.pelvis, box(0.75, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "엉덩이의 선" }).userData.home = null;
    part(m.chest, box(0.85, 0.04, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "어깨의 선", pos: [0, 0.48 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.SphereGeometry(0.115 * m.k, 16, 10).scale(1, 0.9, 1), { pal: 'paper', name: "어깨까지 내려오는 긴 머리", pos: [0, 0.12 * m.k, -0.02] }).userData.home = null;
    part(m.neck, cyl(0.3 * m.k, 0.03, 24), { pal: 'paper', name: "챙이 넓은 목동의 모자", pos: [0, 0.22 * m.k, 0] }).userData.home = null;
    part(m.neck, cyl(0.1 * m.k, 0.12 * m.k, 16, 0.12 * m.k), { pal: 'paper', name: "월계관을 두른 목동의 모자", pos: [0, 0.27 * m.k, 0] }).userData.home = null;
    part(m.neck, new THREE.TorusGeometry(0.12 * m.k, 0.02, 6, 16).rotateX(Math.PI / 2), { pal: 'dark', name: "모자를 두른 월계관", pos: [0, 0.24 * m.k, 0] }).userData.home = null;
    const sw = new THREE.Group(); sw.position.set(0, -0.3 * m.k, 0); sw.rotation.x = -0.25; m.arms[0].el.add(sw);
    part(sw, box(0.06, 1.0, 0.1, 0.01), { pal: 'dark', name: "골리앗의 칼(칼날)", pos: [0, -0.45, 0.02] }).userData.home = null;
    part(sw, box(0.3, 0.05, 0.06, 0.01), { pal: 'dark', name: "골리앗의 칼(칼자루)", pos: [0, 0.07, 0] }).userData.home = null;
    const gg = A('goliath', "골리앗의 머리", "다윗의 발 아래, 투구의 날개 하나가 그의 다리 위로 올라와 있다");
    g0.add(gg);
    part(gg, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'blue', name: "골리앗의 머리", pos: [0.18, 0.38, 0.32] });
    part(gg, new THREE.SphereGeometry(0.26, 18, 10, 0, TAU, 0, Math.PI / 2), { pal: 'blue', name: "골리앗의 투구", pos: [0.18, 0.44, 0.28] });
    part(gg, box(0.04, 0.7, 0.18, 0.01), { pal: 'blue', name: "다윗의 다리를 스치는 투구의 날개", pos: [0.2, 0.85, 0.12], rot: [0.2, 0, -0.1] });
    labels.push(mark('hips', () => m.pelvis.getWorldPosition(T1).add(V(0.7, 0, 0))), mark('shoulders', () => m.chest.getWorldPosition(T2).add(V(0.7, 0.55, 0))), mark("골리앗", () => V(ST.david + 0.9, 0.5, 0.4), 'axis'));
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
    ground(root, { at: [X + 1.5, 0, 0], w: 12, d: 5, name: "거리" });
    const fg = A('facade', "파사드", "줄눈을 새긴 매끈한 돌, 아치형 창, 묵직한 코니스");
    const og = A('orders', "벽기둥", "아래는 투스카나식, 가운데는 알베르티가 직접 설계한 주두, 위는 코린토스식");
    const bifora = new THREE.ExtrudeGeometry(new THREE.Shape(roundHead(0, 0, 0.44, 0.95).map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.05, bevelEnabled: false, curveSegments: 6 });
    const st = ['doric', 'ionic', 'corinthian'].map((order, k) => {
      const all = [part(fg, box(fw, sh, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "벽(줄눈을 새긴 돌)", pos: [X, k * sh + sh / 2, 0] })];
      for (let j = 1; j < 5; j++) all.push(part(fg, box(fw - 0.02, 0.012, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "홈을 판 이음매", pos: [X, k * sh + j * sh / 5, 0.16] }));
      const pil = Array.from({ length: 8 }, (_, i) => column(og, { at: [X - fw / 2 + 0.2 + i * bw, k * sh, 0.18], h: sh - 0.2, r: 0.07, order, pal: 'red', name: `벽기둥(${["투스카나식", "알베르티 고유의 주두", "코린토스식"][k]})` }));
      for (let i = 0; i < 7; i++) {
        const cx = X - fw / 2 + 0.2 + (i + 0.5) * bw;
        if (!k) { if (i === 1 || i === 5) all.push(part(fg, box(0.4, 1.15, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "평평한 인방 아래의 문", pos: [cx, 0.58, 0.17] })); else all.push(part(fg, box(0.22, 0.22, 0.05, 0.01), { pal: 'dark', tone: 'lo', name: "높은 곳에 낸 작은 정사각형 창", pos: [cx, 1.35, 0.17] })); }
        else { all.push(part(fg, bifora, { pal: 'dark', tone: 'lo', name: "비포라: 둘로 나뉜 아치형 창", pos: [cx, k * sh + 0.45, 0.15] })); all.push(part(fg, box(0.03, 0.55, 0.03, 0.005), { pal: 'paper', name: "창을 가르는 작은 기둥", pos: [cx, k * sh + 0.72, 0.22] })); }
      }
      all.push(part(fg, box(fw + 0.1, 0.12, 0.4, 0.01), { pal: 'base', name: "엔타블러처(루첼라이 돛 문양의 프리즈)", pos: [X, (k + 1) * sh - 0.06, 0.05] }));
      for (const p of all) { p.userData.home = null; p.userData.y0 = p.position.y; } for (const c of pil) c.traverse(o => o.userData && (o.userData.home = null));
      return { all, pil, k };
    });
    const cor = part(fg, box(fw + 0.5, 0.3, 0.7, 0.02), { pal: 'paper', name: "코니스", pos: [X, 3 * sh + 0.15, 0.15] }); cor.userData.home = null;
    part(fg, box(fw, 0.25, 0.35, 0.01), { pal: 'base', name: "거리를 따라 놓인 돌 벤치(판카), 등받이는 오푸스 레티쿨라툼", pos: [X, 0.12, 0.45] });
    const cg = A('colosseum', "콜로세움의 층층이 쌓인 오더", "고대의 본보기: 투스카나식, 이오니아식, 코린토스식 기둥으로 틀을 짠 아치");
    for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) arch(cg, { at: [X + fw / 2 + 1.5 + i * 1.1, k * 1.3, 0], w: 0.7, h: 1.1, t: 0.2, d: 0.3, pal: 'blue', name: "콜로세움 아케이드(로마, 서기 80년)" });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) part(cg, box(0.1, 1.1, 0.06, 0.01), { pal: 'blue', name: `콜로세움의 반원기둥(${["투스카나식", "이오니아식", "코린토스식"][k]})`, pos: [X + fw / 2 + 0.95 + i * 1.1, k * 1.3 + 0.55, 0.18] });
    part(cg, box(2.4, 0.9, 0.3, 0.01), { pal: 'blue', name: "코린트식 벽기둥이 있는 콜로세움의 최상층", pos: [X + fw / 2 + 2.05, 4.35, 0] });
    labels.push(mark("코린토스식", () => V(X - fw / 2 - 0.9, 2.5 * sh, 0.3), 'axis'), mark("알베르티의 주두", () => V(X - fw / 2 - 0.9, 1.5 * sh, 0.3), 'axis'), mark("투스카나식", () => V(X - fw / 2 - 0.9, 0.5 * sh, 0.3), 'axis'), mark("콜로세움", () => V(X + fw / 2 + 2, 5.2, 0)));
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
    const pan = easel(root, X, { w: 3.6, h: 4, z: -1.2, name: "판화(인물 뒤로 어두운 숲)" });
    cell(root, pan, [0.03, 0.03, 0.97, 0.97], { pal: 'ink', tone: 'lo', name: "어두운 숲 배경", d: 0.01, lift: 0.04 });
    sil(root, pan, [[0.86, 0.3], [0.97, 0.3], [0.97, 0.8], [0.92, 0.85], [0.88, 0.7]], { pal: 'dark', name: "바위 절벽, 꼭대기의 염소", lift: 0.06 });
    const fg = A('figures', "아담과 하와", "고대 조각에서 가져온 이상적 비례, 머리카락 한 올마다 담긴 북유럽의 세부 묘사");
    const ad = mannequin(fg, { at: [X - 0.75, 0.3, 0], s: 2.6, name: "아담" }), ev = mannequin(fg, { at: [X + 0.75, 0.3, 0], s: 2.45, name: "이브" });
    part(fg, cyl(0.12, 3.3, 12, 0.16), { pal: 'dark', name: "지식의 나무(무화과나무)", pos: [X, 1.95, -0.3] });
    part(fg, new THREE.TorusGeometry(0.16, 0.04, 6, 16).rotateX(Math.PI / 2), { pal: 'ink', name: "나무를 휘감은 뱀", pos: [X, 2.6, -0.3] });
    part(fg, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', name: "뱀에게서 이브에게 건네지는 무화과", pos: [X + 0.35, 2.75, -0.1] });
    const br = rod(fg, { r: 0.025, pal: 'dark', name: "아담의 손에 든 마가목 가지(생명의 나무)" }); setRod(br, V(X - 1.3, 1.9, 0.1), V(X - 1.6, 3.6, -0.2));
    part(fg, box(0.42, 0.26, 0.03, 0.01), { pal: 'paper', name: "명판: “ALBERTUS DURER NORICUS FACIEBAT 1504”", pos: [X - 1.55, 3.0, -0.15] });
    part(fg, box(0.12, 0.2, 0.1, 0.03), { pal: 'dark', name: "가지 위의 앵무새", pos: [X - 1.58, 3.5, -0.1] });
    const gg = A('grid', "측정된 비례", "비율의 체계로 구성한 몸");
    for (let i = 0; i <= 8; i++) { const r = rod(gg, { r: 0.012, pal: 'red', name: "비례선" }); setRod(r, V(X - 1.6, 0.3 + 2.6 * i / 8, 0.25), V(X + 1.6, 0.3 + 2.6 * i / 8, 0.25)); }
    const hg = A('humours', "네 체액", "고양이, 토끼, 엘크, 소: 담즙질, 다혈질, 우울질, 점액질");
    const beast = (x, z, w, h, d, nm, horn) => { const g = new THREE.Group(); g.position.set(X + x, 0.3, z); hg.add(g); part(g, box(w, h, d, 0.04), { pal: 'blue', name: nm, pos: [0, h / 2 + 0.06, 0] }); part(g, box(w * 0.35, h * 0.55, d * 0.45, 0.03), { pal: 'blue', name: nm, pos: [w * 0.55, h * 0.9, 0] }); if (horn) for (const sz of [-1, 1]) part(g, box(0.04, horn, 0.04, 0.01), { pal: 'blue', name: nm, pos: [w * 0.55, h * 1.1 + horn / 2, sz * d * 0.25] }); return g; };
    beast(0.2, 0.7, 0.4, 0.2, 0.18, "생쥐를 노리는 고양이(담즙질)");
    part(hg, box(0.1, 0.06, 0.06, 0.02), { pal: 'blue', name: "생쥐(아담의 먹잇감, 악마의 먹잇감)", pos: [X - 0.4, 0.34, 0.75] });
    beast(-1.25, 0.2, 0.3, 0.18, 0.15, "토끼(다혈질)");
    beast(-1.7, -0.7, 0.6, 0.5, 0.25, "엘크(우울질)", 0.35);
    beast(1.55, -0.7, 0.7, 0.45, 0.3, "소(점액질)", 0.15);
    labels.push(mark("아담", () => V(X - 0.75, 3.3, 0), 'axis'), mark("이브", () => V(X + 0.75, 3.2, 0), 'axis'), mark("비례선", () => V(X + 2.3, 2.9, 0.25)), mark('humours', () => V(X + 2.1, 0.5, 0.9), 'axis'), mark('tablet', () => V(X - 1.55, 3.35, -0.1), 'axis'));
    ups.push(s => { const k = sweep(M.U(s, 'durer')); pose(ad, { hip: -0.12, shoulder: 0.08, armR: 0.3 + 0.9 * k, foreR: 0.3, armL: 0.6, foreL: 0.7, head: 0.3 }); pose(ev, { hip: 0.12, shoulder: -0.08, armL: 0.3 + 0.8 * k, foreL: 0.5, armR: 0.2, foreR: 0.8, head: -0.3 }); });
  }

  // ---------- 3.2 the Mosque of Selim II: one dome on eight piers, four slender minarets at true scale ----------
  {
    SC = 'selim';
    // Edirne, 1568–1575: a square prayer hall, the dome 31.28 m across on eight piers, small half-domes (exedrae) in the
    // four corners of the octagon, eight buttress turrets round the dome's foot; a porticoed courtyard on the north side
    // with a fountain; the four minarets at the corners of the hall, about 71 m, each with three balconies
    const X = ST.selim, R = 3.2, hp = 3.6, k = 2 * R / M.SELIM.d;
    ground(root, { at: [X, 0, 2.5], w: 16, d: 19, name: "안뜰과 바닥" });
    const pg = A('piers', `${M.SELIM.piers} piers`, "팔각형으로 놓인 지지대: 그 아래 공간이 사방으로 열린다");
    for (let i = 0; i < M.SELIM.piers; i++) { const a = TAU * i / M.SELIM.piers; part(pg, box(0.5, hp, 0.5, 0.03), { pal: 'paper', name: "지주", pos: [X + R * Math.sin(a), hp / 2, R * Math.cos(a)], rot: [0, a, 0] }); }
    part(pg, new THREE.TorusGeometry(R, 0.16, 8, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "돔을 떠받치는 아치의 고리", pos: [X, hp, 0] });
    const hm = shadeMat('paper').clone(); hm.side = THREE.DoubleSide;
    for (let i = 0; i < 4; i++) { const a = TAU * (i + 0.5) / 4; part(pg, new THREE.SphereGeometry(1.4, 16, 8, a - Math.PI / 2 + Math.PI, Math.PI, 0, Math.PI / 2), { pal: 'paper', name: "엑세드라: 팔각형 모서리의 반돔", pos: [X + (R + 0.4) * Math.sin(a), hp - 0.9, (R + 0.4) * Math.cos(a)], mat: hm }); }
    const wm = shadeMat('paper', { opacity: 0.18 });
    for (const [x, z, w, d] of [[0, -4.4, 8.8, 0.2], [-4.4, 0, 0.2, 8.8], [4.4, 0, 0.2, 8.8]]) part(pg, box(w, hp - 0.6, d, 0.01), { pal: 'paper', name: "창이 뚫린 바깥 벽", pos: [X + x, (hp - 0.6) / 2, z], mat: wm });
    const dg = A('dome', "돔", `지름 ${M.SELIM.d} m, 하기아 소피아에 대한 시난의 응답`);
    const dgrp = new THREE.Group(); dg.add(dgrp);
    part(dgrp, new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.6, 40, 1, true), { pal: 'red', name: "창이 둘러싼 돔 받침", pos: [X, hp + 0.4, 0], mat: (() => { const m = shadeMat('red').clone(); m.side = THREE.DoubleSide; return m; })() });
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(dgrp, cyl(0.28, 1.4, 12), { pal: 'red', name: "버트레스 탑(그 무게가 돔의 추력을 누름)", pos: [X + (R + 0.4) * Math.sin(a), hp + 0.6, (R + 0.4) * Math.cos(a)] }); part(dgrp, new THREE.ConeGeometry(0.3, 0.6, 12), { pal: 'red', name: "탑의 지붕", pos: [X + (R + 0.4) * Math.sin(a), hp + 1.6, (R + 0.4) * Math.cos(a)] }); }
    dome(dgrp, { at: [X, hp + 0.7, 0], r: R, k: 0.8, pal: 'red', name: "돔", open: true });
    part(dgrp, cyl(0.12, 0.6, 8), { pal: 'red', name: "꼭대기 장식", pos: [X, hp + 0.7 + 0.8 * R + 0.3, 0] });
    const fg = A('platform', "무에진의 단", "돔 중앙 아래, 그 밑에는 분수가 있다");
    part(fg, box(1.4, 0.9, 1.4, 0.03), { pal: 'blue', name: "무에진의 단(müezzin mahfili)", pos: [X, 0.45, 0] });
    for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) part(fg, cyl(0.06, 0.9, 8), { pal: 'blue', name: "단상 기둥", pos: [X + dx, 0.45, dz] });
    part(fg, cyl(0.25, 0.3, 12), { pal: 'blue', name: "단상 아래의 작은 분수", pos: [X, 0.15, 0] });
    // the courtyard: a portico of small domes on three sides, the şadırvan (ablution fountain) in the middle
    const cg = A('court', "안뜰", "세정을 위한 분수를 둘러싼 작은 돔들의 주랑");
    const cd = [];
    for (let i = 0; i < 5; i++) for (const [x, z] of [[-3.6 + 1.8 * i, 11], [-4.4, 5.2 + 1.45 * i], [4.4, 5.2 + 1.45 * i]]) { if (i === 4 && Math.abs(x) > 4) continue; cd.push(new THREE.SphereGeometry(0.6, 12, 6, 0, TAU, 0, Math.PI / 2).translate(X + x, 1.4, z), box(1.4, 1.4, 1.2, 0.01).translate(X + x, 0.7, z)); }
    part(cg, merge(cd), { pal: 'paper', name: "작은 돔들의 주랑" });
    part(cg, cyl(0.8, 0.6, 12), { pal: 'base', name: "샤드르반(세정 분수)", pos: [X, 0.3, 7.6] });
    const mg = A('minarets', `${M.SELIM.minarets} minarets`, `높이 약 ${M.SELIM.mh} m, 각각 발코니 세 개가 있다`);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const H = M.SELIM.mh * k; part(mg, cyl(0.22, H, 16, 0.18), { pal: 'paper', name: "미나렛", pos: [X + a * 4.8, H / 2, b * 4.8] }); part(mg, new THREE.ConeGeometry(0.22, 1.2, 16), { pal: 'dark', name: "납으로 덮은 원뿔", pos: [X + a * 4.8, H + 0.6, b * 4.8] }); for (let j = 1; j <= 3; j++) part(mg, cyl(0.36, 0.1, 16), { pal: 'paper', name: "발코니", pos: [X + a * 4.8, H * (0.5 + 0.13 * j), b * 4.8] }); }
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
    const X = ST.angel, src = easel(root, X - 2.2, { w: 1.6, h: 2.2, z: -1, name: "머스킷 훈련의 네덜란드 판화(자세의 원천)", pal: 'board' });
    const sg = A('source', "음원", "네덜란드에서 인쇄된 훈련 교본이 자세를 제공했다");
    cell(sg, src, [0.05, 0.05, 0.95, 0.95], { pal: 'base', tone: 'lo', name: "판화 인쇄 용지", d: 0.01, lift: 0.04 });
    fig(sg, src, [0.5, 0.08], 0.8, { w: 0.8, pal: 'blue', name: "같은 자세의 (판화 속) 총사", lift: 0.06, extra: [[[-0.15, 1.0], [0.25, 1.0], [0.18, 1.05], [-0.1, 1.05]]] });
    const pan = easel(root, X + 0.6, { w: 2.2, h: 3.1, name: "캔버스(캔버스에 유채)" });
    const ag = A('angel', "천사 아시엘 티모르 데이", "깃털 모자, 레이스, 수놓은 웃옷: 궁정의 귀족");
    cell(ag, pan, [0.03, 0.03, 0.97, 0.16], { pal: 'base', tone: 'mid', name: "지평선이 낮은 바탕", lift: 0.04, d: 0.02 });
    for (const [u, v] of [[0.15, 0.85], [0.82, 0.78], [0.3, 0.66]]) sil(ag, pan, circ([u, v], 0.12, 0.04, 12), { pal: 'base', tone: 'mid', name: "구름", lift: 0.04, d: 0.02 });
    sil(ag, pan, [[0.45, 0.6], [0.12, 0.84], [0.06, 0.7], [0.3, 0.5]], { pal: 'base', name: "날개(왼쪽)", lift: 0.05 });
    sil(ag, pan, [[0.55, 0.6], [0.88, 0.84], [0.94, 0.7], [0.7, 0.5]], { pal: 'base', name: "날개(오른쪽)", lift: 0.05 });
    fig(ag, pan, [0.5, 0.1], 0.74, { w: 1.25, pal: 'dark', name: "천사: 반바지와 스타킹 위로 펼쳐진 수놓은 외투", lift: 0.07 });
    sil(ag, pan, [[0.42, 0.7], [0.58, 0.7], [0.56, 0.73], [0.44, 0.73]], { pal: 'paper', name: "레이스 칼라", lift: 0.12 });
    sil(ag, pan, [[0.36, 0.83], [0.64, 0.83], [0.6, 0.86], [0.4, 0.86]], { pal: 'ink', name: "챙이 넓은 모자", lift: 0.12 });
    sil(ag, pan, [[0.42, 0.85], [0.38, 0.97], [0.5, 0.9], [0.6, 0.98], [0.58, 0.85]], { pal: 'dark', name: "모자 위에 수북이 얹은 깃털", lift: 0.12 });
    cell(ag, pan, [0.2, 0.03, 0.8, 0.08], { pal: 'paper', name: "명문: “ASIEL TIMOR DEI”(하느님을 경외함)", lift: 0.08, d: 0.02 });
    const qg = A('arquebus', "아르케부스", "화승총: 하늘의 군사가 왕의 군사처럼 무장했다");
    const gun = guide(qg, pan, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "아르케부스(화승총)", r: 0.04, lift: 0.18 });
    const gun2 = guide(qg, src, [0.3, 0.4], [0.75, 0.75], { pal: 'red', name: "판화 속의 같은 머스킷 총", r: 0.03, lift: 0.14 });
    labels.push(mark('arquebus', () => pan.P(0.85, 0.82, 0.3)), mark("훈련 교본 출처", () => src.P(0.5, 1.1, 0.2), 'axis'), mark("ASIEL TIMOR DEI", () => pan.P(0.5, -0.05, 0.2), 'tick'));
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
    ground(root, { at: [X, 0, 0.5], w: 13, d: 13, name: "땅" });
    const og = A('ambulatory', "주보랑과 갤러리", "중심부를 도는 팔각형 통로와 그 위의 여성용 갤러리");
    const outer = oct(r2).filter(([x, z]) => !(z < -1 && Math.abs(x) < 1.8));
    walls(og, outer.slice(0, outer.length), { at: [X, 0, 0], h: 2.6, pal: 'paper', name: "바깥 벽(벽돌)" });
    walls(og, oct(3.2), { at: [X, 1.8, 0], h: 0.1, t: 1.8, pal: 'base', name: "갤러리 바닥(마트로네움)" });
    const cg = A('core', "돔이 덮인 중심부", "기둥 여덟 개, 드럼 위로 솟은 돔");
    for (let i = 0; i < 8; i++) { const a = TAU * (i + 0.5) / 8; part(cg, box(0.4, 3.6, 0.4, 0.02), { pal: 'paper', name: "지주", pos: [X + r1 * Math.cos(a), 1.8, r1 * Math.sin(a)], rot: [0, -a, 0] }); }
    // the seven exedrae: half-cylinders bulging out between the piers, three columns in each of their two storeys
    const em = shadeMat('paper', { opacity: 0.55 }).clone(); em.side = THREE.DoubleSide; const ecol = [];
    for (let i = 0; i < 8; i++) {
      if (i === 6) continue;
      const a = TAU * i / 8, c = r1 * Math.cos(Math.PI / 8), r = r1 * Math.sin(Math.PI / 8) - 0.15;
      part(cg, new THREE.CylinderGeometry(r, r, 3.4, 16, 1, true, Math.PI / 2 - a - Math.PI / 2, Math.PI), { pal: 'paper', name: "엑세드라: 2층으로 이루어진 곡선 기둥 가림막", pos: [X + c * Math.cos(a), 1.7, c * Math.sin(a)], mat: em });
      for (const y of [0.85, 2.65]) for (const t of [-0.6, 0, 0.6]) { const b = a + t; ecol.push(cyl(0.05, y < 1 ? 1.7 : 1.3, 8).translate(X + c * Math.cos(a) + r * Math.cos(b), y, c * Math.sin(a) + r * Math.sin(b))); }
    }
    part(cg, merge(ecol), { pal: 'paper', name: "엑세드라의 기둥(바구니 모양 주두를 조각함)" });
    const dgrp = new THREE.Group(); cg.add(dgrp);
    part(dgrp, cyl(r1 + 0.2, 1, 8).rotateY(Math.PI / 8), { pal: 'paper', name: "창이 있는 팔각형 드럼", pos: [X, 4.1, 0] });
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8; part(dgrp, box(0.5, 0.6, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "돔 받침의 창", pos: [X + (r1 + 0.15) * Math.cos(a), 4.1, (r1 + 0.15) * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] }); }
    dome(dgrp, { at: [X, 4.6, 0], r: r1, k: 0.75, name: "돔(가벼운 점토 관으로 지음)" });
    part(dgrp, new THREE.ConeGeometry(r1 + 0.45, 1.3, 8).rotateY(Math.PI / 8), { pal: 'base', name: "돔 받침 위의 기와 피라미드형 지붕", pos: [X, 5.25, 0], mat: shadeMat('base', { opacity: 0.3 }) });
    const mg = A('mosaics', "유스티니아누스와 테오도라", "후진을 사이에 두고 마주 보는 두 모자이크 패널");
    for (const sx of [-1, 1]) { part(root, box(0.2, 3, 2.4, 0.01), { pal: 'paper', name: "성소 벽", pos: [X + sx * 1.6, 1.5, -r2 - 0.6] }); part(mg, box(0.06, 1.3, 1.8, 0.01), { pal: 'red', name: sx < 0 ? "성찬용 빵을 든 유스티니아누스와 그의 신하들(모자이크)" : "포도주를 든 테오도라와 그녀의 시종들(모자이크)", pos: [X + sx * 1.47, 1.8, -r2 - 0.6] }); }
    const apm = shadeMat('paper').clone(); apm.side = THREE.DoubleSide;
    part(root, new THREE.CylinderGeometry(1.6, 1.6, 3, 20, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "앱스(반돔 속에 지구본 위의 그리스도)", pos: [X, 1.5, -r2 - 1.8], mat: apm });
    part(root, new THREE.CylinderGeometry(1.8, 1.8, 3, 6, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "바깥이 다각형인 앱스", pos: [X, 1.5, -r2 - 1.8], mat: shadeMat('paper', { opacity: 0.3 }) });
    const ng = A('narthex', "나르텍스", "축에 비스듬히 놓인 입구 현관");
    const nx = new THREE.Group(); nx.position.set(X + 0.8, 0, r2 + 1.0); nx.rotation.y = 0.4; ng.add(nx);
    part(nx, box(4.4, 2.2, 1.2, 0.02), { pal: 'blue', name: "나르텍스(비스듬히 놓임)", pos: [0, 1.1, 0] });
    for (const sx of [-1, 1]) part(nx, cyl(0.5, 3.4, 16), { pal: 'blue', name: "둥근 계단탑", pos: [sx * 2.5, 1.7, 0] });
    labels.push(mark("유스티니아누스", () => V(X - 1.5, 3.0, -r2 - 0.6)), mark("테오도라", () => V(X + 1.5, 3.0, -r2 - 0.6)), mark('narthex', () => V(X + 1.6, 3.6, r2 + 1.2), 'axis'), mark('ambulatory', () => V(X - r2, 3, 0), 'axis'), mark('exedra', () => V(X + 2.3, 3.7, 0), 'axis'));
    ups.push(s => { dgrp.position.y = 3 * bump(0.2, 0.75, M.U(s, 'vitale'), 0.15); });
  }

  // ---------- 3.3 the Merovingian fibulae: a pair of brooches, garnets set in cells of gold ----------
  {
    SC = 'fibulae';
    // Musée d'Archéologie nationale, each about 10 cm long: a semicircular head plate edged with loops, a high bow, a
    // long foot plate tapering to an animal head; garnets in rows of gold cells down the foot and fanning across the
    // head, filigree between; the pair mirror each other
    const g0 = turntable(root, ST.fibulae, { r: 2 });
    const fg = A('fibulae', "고리 모양 피불라 한 쌍", "도금한 은과 필리그리: 옷을 여미던 브로치");
    const gg = A('garnets', "석류석", "칸막이에 박아 넣은 세공 보석(클루아조네)");
    g0.add(fg, gg);
    const foot = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.28, 0], [0.28, 0], [0.2, 1.5], [0.08, 1.75], [-0.08, 1.75], [-0.2, 1.5]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.1, bevelEnabled: false }).rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(sx * 0.7, 0.15, 0); g.rotation.y = sx * 0.12; fg.add(g);
      const g2 = new THREE.Group(); g2.position.copy(g.position); g2.rotation.copy(g.rotation); gg.add(g2);
      part(g, new THREE.CylinderGeometry(0.55, 0.55, 0.12, 24, 1, false, -Math.PI / 2, Math.PI), { pal: 'paper', name: "머리판(반원형)", pos: [0, 0, -1] });
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 7; part(g, new THREE.TorusGeometry(0.08, 0.03, 8, 14).rotateX(Math.PI / 2), { pal: 'paper', name: "머리판을 두른 고리", pos: [0.62 * Math.sin(a), 0, -1 - 0.62 * Math.cos(a)] }); }
      part(g, new THREE.TorusGeometry(0.3, 0.09, 8, 16, Math.PI).rotateY(Math.PI / 2), { pal: 'paper', name: "활(아치형, 그 아래에 핀)", pos: [0, 0, -0.68] });
      part(g, foot, { pal: 'paper', name: "끝이 가늘어지는 발판", pos: [0, 0.05, -0.38] });
      part(g, new THREE.ConeGeometry(0.16, 0.4, 4).rotateX(Math.PI / 2), { pal: 'paper', name: "끝의 동물 머리", pos: [0, 0, 1.55] });
      for (let i = 0; i < 2; i++) part(g, box(0.035, 0.02, 1.4, 0.005), { pal: 'dark', name: "필리그리(꼰 금선)", pos: [(i ? 1 : -1) * 0.17, 0.08, 0.35], rot: [0, (i ? -1 : 1) * 0.05, 0] });
      // garnets: lozenges down the foot, a fan of cells on the head plate, one in the animal's eye
      for (let i = 0; i < 5; i++) part(g2, new THREE.CylinderGeometry(0.1, 0.1, 0.06, 4), { pal: 'red', tone: 'hi', name: "금 칸막이 속의 석류석(마름모꼴)", pos: [0, 0.09, -0.2 + 0.32 * i] });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI * (i + 0.5) / 5; part(g2, box(0.08, 0.06, 0.18, 0.01), { pal: 'red', tone: 'hi', name: "부챗살로 퍼지는 칸 속의 석류석", pos: [0.32 * Math.sin(a), 0.08, -1 - 0.32 * Math.cos(a)], rot: [0, a, 0] }); }
      part(g2, cyl(0.06, 0.06, 6), { pal: 'red', tone: 'hi', name: "석류석: 동물의 눈", pos: [0, 0.09, 1.45] });
    }
    labels.push(mark('garnets', () => V(ST.fibulae, 1.2, 0.5)), mark("머리판", () => V(ST.fibulae - 2, 0.6, -1), 'axis'), mark("발판", () => V(ST.fibulae + 2, 0.6, 0.8), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'fibulae'); });
  }

  // ---------- 3.3 the Lindisfarne Gospels: a cross laid over a carpet of interlace ----------
  {
    SC = 'lindisfarne';
    // the cross-carpet page before Matthew (f. 26v), about 34 × 25 cm: a framed field of knotted birds and dogs, over it a
    // cross outlined in red with a ring at its crossing and widened ends; a border of interlace round the whole
    const X = ST.lindisfarne, pan = easel(root, X, { w: 3, h: 4.2, name: "독피지 쪽" });
    const ig = A('interlace', "인터레이스", "리본, 새, 개가 서로 위아래로 얽혀 있다");
    cell(ig, pan, [0.08, 0.06, 0.92, 0.94], { pal: 'base', name: "인터레이스의 카펫", d: 0.02, lift: 0.04 });
    outline(ig, pan, [[0.06, 0.04], [0.94, 0.04], [0.94, 0.96], [0.06, 0.96]], { pal: 'ink', name: "문틀", r: 0.02, lift: 0.08 });
    outline(ig, pan, [[0.1, 0.08], [0.9, 0.08], [0.9, 0.92], [0.1, 0.92]], { pal: 'ink', name: "문틀", r: 0.012, lift: 0.08 });
    for (let i = -6; i <= 6; i++) { const c = i * 0.12; guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.max(0.08, 0.08 - c)], [Math.min(0.9, 0.9 + c), Math.min(0.92, 0.92 - c)], { pal: 'blue', name: "인터레이스 리본", r: 0.012, lift: 0.08 }); guide(ig, pan, [Math.max(0.1, 0.1 + c), Math.min(0.92, 0.92 + c)], [Math.min(0.9, 0.9 + c), Math.max(0.08, 0.08 + c)], { pal: 'blue', name: "인터레이스 리본", r: 0.012, lift: 0.08 }); }
    for (const [u, v] of [[0.25, 0.3], [0.75, 0.3], [0.25, 0.86], [0.75, 0.86]]) sil(ig, pan, [[u - 0.06, v - 0.02], [u + 0.05, v - 0.03], [u + 0.07, v + 0.02], [u + 0.03, v + 0.04], [u - 0.02, v + 0.01], [u - 0.07, v + 0.03]], { pal: 'dark', name: "얽힘무늬에 목이 매듭지어진 새", lift: 0.1 });
    const cg = A('cross', "십자가", "인터레이스 위에 겹쳐진 윤곽: 카펫 쪽");
    const a = 0.1, b = 0.075, e = 0.04, P = [[0.5 - a - e, 0.86], [0.5 + a + e, 0.86], [0.5 + a, 0.8], [0.5 + a, 0.6 + b], [0.82, 0.6 + b], [0.86, 0.6 + b + e], [0.86, 0.6 - b - e], [0.82, 0.6 - b], [0.5 + a, 0.6 - b], [0.5 + a, 0.2], [0.5 + a + e, 0.14], [0.5 - a - e, 0.14], [0.5 - a, 0.2], [0.5 - a, 0.6 - b], [0.18, 0.6 - b], [0.14, 0.6 - b - e], [0.14, 0.6 + b + e], [0.18, 0.6 + b], [0.5 - a, 0.6 + b], [0.5 - a, 0.8]];
    sil(cg, pan, P, { pal: 'paper', tone: 'mid', name: "자신의 얽힘무늬로 채워진 십자가", lift: 0.1, d: 0.02 });
    outline(cg, pan, P, { pal: 'red', name: "십자가의 윤곽(필사본처럼 붉은 점)", r: 0.035, lift: 0.14 });
    ring(cg, pan, [0.5, 0.6], 0.07, 0.05, { pal: 'red', name: "교차부의 고리", r: 0.025, lift: 0.14 }, 16);
    const bead = dot(ig, { r: 0.08, pal: 'blue', name: "리본 하나를 따라가기" }); bead.userData.home = null;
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
    const pg = A('pyxis', W(57).title, "코끼리 상아의 한 부분에서 깎아 냈다");
    g0.add(pg);
    part(pg, cyl(0.9, 1.6, 40), { pal: 'paper', name: "상아 몸체", pos: [0, 0.8, 0] });
    for (const y of [0.06, 1.54]) part(pg, new THREE.TorusGeometry(0.91, 0.04, 6, 40).rotateX(Math.PI / 2), { pal: 'paper', name: "몰딩을 한 테두리", pos: [0, y, 0] });
    const leaf = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const a = TAU * (i + 0.5) / 4 + (j - 1) * 0.18, y = 0.35 + 0.45 * j; leaf.push(new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.6, 0.5).translate(0.91 * Math.sin(a), y, 0.91 * Math.cos(a))); }
    part(pg, merge(leaf), { pal: 'base', name: "메달리온 사이에 새긴 잎, 새, 동물" });
    const lid = new THREE.Group(); pg.add(lid);
    part(lid, new THREE.SphereGeometry(0.92, 32, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'paper', name: "돔 모양 뚜껑(덩굴을 새김)" }); part(lid, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'paper', name: "손잡이", pos: [0, 0.55, 0] });
    const ig = A('inscription', "명문", "뚜껑을 두른 쿠파체로, 알무기라를 축복한다");
    g0.add(ig);
    const band = part(ig, cyl(0.94, 0.16, 40), { pal: 'blue', name: "명문 띠(쿠파체)" }); band.userData.home = null;
    const mg = A('medallions', "팔엽형 메달리온 네 개", "궁정 장면, 황소를 공격하는 사자, 매 사냥꾼");
    g0.add(mg);
    const scenes = ["궁정 장면: 앉은 알무기라, 류트 연주자, 부채 든 시종", "사자 두 마리가 황소 두 마리를 공격함", "말을 타고 대추야자를 따는 남자들", "말을 탄 매 사냥꾼 둘"];
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(0.92 * Math.sin(a), 0.8, 0.92 * Math.cos(a)); g.rotation.y = a; mg.add(g);
      for (let j = 0; j < 8; j++) { const b = TAU * j / 8; part(g, new THREE.TorusGeometry(0.1, 0.025, 6, 10, Math.PI).rotateZ(b - Math.PI / 2), { pal: 'red', tone: 'hi', name: "여덟 갈래 메달리온", pos: [0.32 * Math.cos(b), 0.32 * Math.sin(b), 0.01] }); }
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
    ground(root, { at: [X, 0, 0], w: 16, d: 4, name: "표시창" });
    const strip = new THREE.Group(); root.add(strip);
    const sg = A('strip', "수놓은 띠", `길이 약 ${M.BAYEUX.m} m, 높이 ${M.BAYEUX.cm} cm: 아마포 위의 양모`); strip.add(sg);
    part(sg, box(L, H, 0.06, 0.01), { pal: 'board', name: "아마포 바탕" });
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
    part(sg, merge(plain), { pal: 'dark', tone: 'hi', name: "수놓은 인물, 말, 배(양모, 놓은 수와 고정 수)", pos: [0, 0, 0.04] });
    for (let i = 0; i < 40; i++) part(sg, box(0.12, 0.06, 0.03, 0.005), { pal: 'dark', name: "라틴어 설명(“HIC …”, 여기에 …)", pos: [-L / 2 + 0.5 + i * 0.6, H / 2 - 0.4, 0.04] });
    const bg = A('borders', "가장자리", "동물, 우화, 그리고 전투 장면에서는 죽은 이들");
    strip.add(bg);
    for (const sy of [-1, 1]) part(bg, box(L, 0.25, 0.08, 0.01), { pal: 'blue', name: "가장자리", pos: [0, sy * (H / 2 - 0.13), 0.04] });
    const beasts = []; for (let i = 0; i < 48; i++) beasts.push(sh(HORSE, -L / 2 + 0.3 + i * 0.5, 0, 0.32, i % 2 ? 1 : -1).translate(0, (i % 4 < 2 ? 1 : -1) * (H / 2 - 0.13) - 0.06, 0));
    part(bg, merge(beasts), { pal: 'blue', tone: 'hi', name: "가장자리의 짐승과 우화", pos: [0, 0, 0.08] });
    const cg = A('scenes', "장면들", "해럴드의 맹세에서 헤이스팅스 전투까지, 라틴어 설명이 붙어 있다");
    strip.add(cg);
    part(cg, merge(red), { pal: 'red', tone: 'hi', name: "장면: 핼리 혜성, 첫 식사, 기병의 공격", pos: [0, 0, 0.05] });
    const SCN = [[0.45, "핼리 혜성"], [0.66, "첫 식사"], [0.82, "기병 돌격"]];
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
    ground(root, { at: [X, 0, 0.6], w: 10, d: 8, name: "땅" });
    const hg = A('hall', "홀", "직사각형: 정사각형 중앙부와 양옆의 원통 볼트 날개");
    part(hg, box(Lx, H, 0.2, 0.01), { pal: 'paper', name: "뒷벽(흰 회벽)", pos: [X, H / 2, -Wz / 2] });
    for (const sx of [-1, 1]) { part(hg, box(0.2, H, Wz, 0.01), { pal: 'paper', name: "끝 벽", pos: [X + sx * Lx / 2, H / 2, 0] }); vault(hg, { at: [X + sx * (s + (Lx / 2 - s) / 2), H, 0], w: Wz, len: Lx / 2 - s, name: "원통 볼트" }).rotation.y = Math.PI / 2; }
    for (const sx of [-1, 1]) arch(hg, { at: [X + sx * s, H, 0], w: Wz, h: s, t: 0.25, d: 0.3, name: "정사각형을 감싼 아치" }).rotation.y = Math.PI / 2;
    pendentives(hg, { at: [X, H, 0], s, pal: 'paper', name: "펜던티브" });
    // the scarsella behind the back wall: a small square altar chapel with its own little dome
    part(hg, box(1.4, H, 1.2, 0.02), { pal: 'paper', name: "스카르셀라(제단 예배소)", pos: [X, H / 2, -Wz / 2 - 0.7], mat: shadeMat('paper', { opacity: 0.5 }) });
    dome(hg, { at: [X, H, -Wz / 2 - 0.7], r: 0.6, k: 0.8, name: "스카르셀라 돔" });
    const pg = A('pilasters', "피에트라 세레나", "기하학을 드러내는 회색 돌 벽기둥과 몰딩");
    for (let i = 0; i < 8; i++) part(pg, box(0.18, H, 0.06, 0.01), { pal: 'dark', name: "벽기둥(피에트라 세레나)", pos: [X - Lx / 2 + 0.4 + i * (Lx - 0.8) / 7, H / 2, -Wz / 2 + 0.13] });
    part(pg, box(Lx, 0.2, 0.08, 0.01), { pal: 'dark', name: "엔타블러처(피에트라 세레나)", pos: [X, H - 0.1, -Wz / 2 + 0.14] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(s, 0.05, 6, 24, Math.PI).rotateY(Math.PI / 2), { pal: 'dark', name: "아치 몰딩(피에트라 세레나)", pos: [X + sx * s, H, 0] });
    // the portico: six columns, the central bay arched, an attic above, a small dome over the middle bay
    const portico = new THREE.Group(); hg.add(portico); const pz = Wz / 2 + 1.0;
    for (const x of [-2.6, -1.85, -0.75, 0.75, 1.85, 2.6]) column(portico, { at: [X + x, 0, pz], h: H * 0.85, r: 0.09, order: 'corinthian', name: "주랑 기둥(코린트식)" });
    part(portico, box(5.6, 0.9, 0.3, 0.02), { pal: 'paper', name: "주랑 위의 아틱(피에트라 세레나 패널)", pos: [X, H * 0.85 + 0.45, pz], mat: shadeMat('paper', { opacity: 0.3 }) });
    part(portico, box(5.6, 0.1, 1.2, 0.01), { pal: 'base', name: "주랑 지붕", pos: [X, H * 0.85 + 0.95, pz - 0.5], mat: shadeMat('base', { opacity: 0.35 }) });
    arch(portico, { at: [X, H * 0.85 - 0.2, pz], w: 1.4, h: 0.9, t: 0.12, d: 0.32, name: "주랑의 중앙 아치" });
    const rg = A('roundels', "원형 장식", "루카 델라 로비아의 유약 바른 테라코타: 복음서 저자들과 사도들");
    for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2; part(rg, new THREE.TorusGeometry(0.28, 0.05, 8, 24), { pal: 'blue', name: "복음서 저자의 원형 장식", pos: [X + 1.35 * Math.cos(a), H + 0.6, 1.35 * Math.sin(a)], rot: [-Math.PI / 4, -a + Math.PI / 2, 0] }); }
    for (let i = 0; i < 5; i++) part(rg, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'blue', name: "사도의 원형 장식", pos: [X - Lx / 2 + 0.8 + i * (Lx - 1.6) / 4, H - 0.7, -Wz / 2 + 0.15] });
    const dg = A('dome', "돔", "리브가 있고, 창의 고리 위에, 정사각형 위에 얹힌");
    const dgrp = new THREE.Group(); dg.add(dgrp); drum(dgrp, { at: [X, H + s, 0], r: s, h: 0.35, pal: 'red', name: "둥근 창이 있는 고리" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(0.06, 0.02, 6, 10), { pal: 'paper', name: "둥근 창(오쿨루스)", pos: [X + (s + 0.01) * Math.sin(a + 0.26), H + s + 0.18, (s + 0.01) * Math.cos(a + 0.26)], rot: [0, a + 0.26, 0] }); }
    dome(dgrp, { at: [X, H + s + 0.35, 0], r: s, k: 0.75, pal: 'red', name: "돔" });
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12; part(dgrp, new THREE.TorusGeometry(s + 0.02, 0.035, 6, 20, Math.PI / 2).scale(1, 0.75, 1).rotateY(-a), { pal: 'red', tone: 'hi', name: "우산형 돔의 리브(열두 개)", pos: [X, H + s + 0.35, 0] }); }
    part(dgrp, cyl(0.25, 0.45, 12), { pal: 'paper', name: "채광탑", pos: [X, H + s + 0.35 + 0.75 * s + 0.2, 0] });
    labels.push(mark('dome', () => V(X, H + 2 * s + 0.9 + dgrp.position.y, 0)), mark("피에트라 세레나", () => V(X - Lx / 2 - 0.4, H, -Wz / 2), 'axis'), mark('roundels', () => V(X + 2.6, H + 1.2, 0.8), 'axis'), mark('portico', () => V(X - 2.6, H + 1.4, pz), 'axis'));
    ups.push(s0 => { dgrp.position.y = 2.6 * bump(0.25, 0.8, M.U(s0, 'pazzi'), 0.15); });
  }

  // ---------- 3.3 the School of Athens: orthogonals drawn in to a vanishing point between Plato and Aristotle ----------
  {
    SC = 'athens';
    // Stanza della Segnatura, about 5 × 7.7 m, a lunette: three coffered barrel vaults receding under a dome, statues of
    // Apollo (left) and Athena (right) in niches; Plato and Aristotle at the top of the steps in the centre, groups to
    // either side; on the steps Diogenes sprawls, in front Heraclitus leans on a block, Pythagoras writes at the lower
    // left, Euclid bends over a slate at the lower right
    const X = ST.athens, pan = easel(root, X, { w: 5.4, h: 3.6, name: "벽(프레스코)" });
    const pg = A('athens', W(76).title, `${W(76).artist} · ${W(76).date}`);
    outline(pg, pan, [...circ([0.5, 0.62], 0.5, 0.38, 20, 0, Math.PI), [0, 0.03], [1, 0.03]], { pal: 'ink', name: "반월창의 아치형 틀", r: 0.016 });
    for (const k of [0, 1, 2]) { const w = 0.36 - 0.11 * k, b = 0.36 + 0.06 * k, t = 0.92 - 0.12 * k; outline(pg, pan, [[0.5 - w, b], [0.5 - w, t - w * 0.6], ...circ([0.5, t - w * 0.6], w, w * 0.6, 10, Math.PI, 0).slice(1, -1), [0.5 + w, t - w * 0.6], [0.5 + w, b]], { pal: 'ink', name: "격자 장식 아치(브라만테의 성 베드로 대성당 같은 원통 볼트)", r: 0.012 }); }
    for (const [u, nm] of [[0.1, "벽감 속의 아폴론상"], [0.9, "벽감 속의 아테나상"]]) { cell(pg, pan, [u - 0.04, 0.4, u + 0.04, 0.68], { pal: 'base', name: "벽감", lift: 0.04 }); fig(pg, pan, [u, 0.42], 0.22, { pose: 'nude', pal: 'dark', name: nm, lift: 0.06 }); }
    cell(pg, pan, [0.03, 0.27, 0.97, 0.34], { pal: 'base', name: "단계", lift: 0.04 });
    for (let i = 0; i < 16; i++) { const u = 0.12 + 0.05 * i + (i > 7 ? 0.06 : 0); if (Math.abs(u - 0.5) < 0.05) continue; fig(pg, pan, [u, 0.34], 0.17 + 0.02 * (i % 2), { lean: (i % 3 - 1) * 0.15, pal: 'dark', name: i < 8 ? "철학자(왼쪽, 소크라테스 무리)" : "철학자(오른쪽)", lift: 0.06 }); }
    fig(pg, pan, [0.385, 0.27], 0.2, { pose: 'sit', flip: true, w: 1.2, pal: 'ink', name: "블록에 기댄 헤라클레이토스(미켈란젤로의 초상)", lift: 0.08 });
    fig(pg, pan, [0.6, 0.29], 0.16, { pose: 'nude', rot: Math.PI / 2 - 0.1, pal: 'dark', name: "계단에 드러누운 디오게네스", lift: 0.08 });
    for (const [u, pose, nm] of [[0.13, 'sit', "책에 글을 쓰는 피타고라스"], [0.2, 'stand', "피타고라스 주위의 히파티아(?)와 다른 사람들"], [0.26, 'stand', "피타고라스의 추종자"], [0.72, 'kneel', "석판 위로 몸을 숙인 에우클레이데스(브라만테의 초상)"], [0.79, 'kneel', "에우클레이데스를 지켜보는 학생들"], [0.86, 'stand', "지구본을 든 프톨레마이오스와 조로아스터, 가장자리의 라파엘로"]]) fig(pg, pan, [u, 0.04], pose === 'stand' ? 0.22 : 0.18, { pose, pal: 'dark', name: nm, lift: 0.06 });
    fig(pg, pan, [0.478, 0.34], 0.19, { pal: 'base', name: "티마이오스를 든 플라톤(레오나르도의 초상)", lift: 0.08 });
    fig(pg, pan, [0.522, 0.34], 0.19, { pal: 'base', name: "윤리학을 든 아리스토텔레스", lift: 0.08 });
    const vg = A('vp', "1점 투시", "뒤로 물러나는 모든 선이 두 철학자 사이에서 만난다");
    const VP = [0.5, 0.42], from = [[0, 0.05], [0, 0.6], [0, 0.95], [1, 0.05], [1, 0.6], [1, 0.95], [0.2, 0], [0.8, 0]];
    const gs = from.map(a => ({ a, g: guide(vg, pan, a, a, { pal: 'red', name: "직교선", r: 0.018, lift: 0.16 }) }));
    pt(vg, pan, VP, { name: "소실점", r: 0.06 });
    const gg = A('gestures', "플라톤과 아리스토텔레스", "플라톤은 이상을 향해 위를 가리키고, 아리스토텔레스는 손바닥을 땅 위에 편평하게 편다");
    guide(gg, pan, [0.475, 0.48], [0.47, 0.6], { pal: 'blue', name: "위를 가리키는 플라톤", r: 0.025, lift: 0.18 }); guide(gg, pan, [0.525, 0.46], [0.58, 0.45], { pal: 'blue', name: "편평한 아리스토텔레스의 손", r: 0.025, lift: 0.18 });
    labels.push(mark("소실점", () => pan.P(0.5, 0.2, 0.3)), mark("플라톤 · 아리스토텔레스", () => pan.P(0.5, 0.66, 0.3), 'axis'), mark("헤라클레이토스", () => pan.P(0.38, 0.0, 0.3), 'axis'));
    ups.push(s => { const u = M.U(s, 'athens'), k = smooth(0.05, 0.45, u) * (1 - smooth(0.88, 0.98, u)); for (const { a, g } of gs) g.set(a, [a[0] + (VP[0] - a[0]) * k + 1e-3, a[1] + (VP[1] - a[1]) * k]); });
  }

  // ---------- 3.3 Venus of Urbino: a reclining diagonal, a room split in two, a gaze straight at us ----------
  {
    SC = 'urbino';
    // Uffizi, about 119 × 165 cm: Venus on a couch across the lower half, head at the left, roses in her right hand, a
    // little dog asleep at her feet; a dark green curtain behind the left half; the right half opens into a room with a
    // tiled floor, a maid standing and a girl kneeling at a cassone, a window with a myrtle at the back
    const X = ST.urbino, pan = easel(root, X, { w: 5, h: 3.6, name: "캔버스(캔버스에 유채)" });
    const pg = A('urbino', W(80).title, `${W(80).artist} · ${W(80).date}`);
    cell(pg, pan, [0.02, 0.38, 0.5, 0.98], { pal: 'ink', tone: 'mid', name: "그녀 뒤의 짙은 녹색 커튼", lift: 0.04 });
    sil(pg, pan, [[0.5, 0.38], [0.98, 0.38], [0.98, 0.5], [0.5, 0.6]], { pal: 'base', tone: 'mid', name: "원근법으로 그린 타일 바닥", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.82, 0.62, 0.95, 0.95], { pal: 'paper', name: "뒤쪽 창, 창턱의 도금양(사랑의 변치 않음)", lift: 0.04 });
    cell(pg, pan, [0.03, 0.04, 0.97, 0.3], { pal: 'dark', tone: 'mid', name: "긴 의자: 붉은 매트리스", lift: 0.04 });
    sil(pg, pan, [[0.03, 0.26], [0.97, 0.26], [0.97, 0.36], [0.6, 0.38], [0.2, 0.44], [0.08, 0.5], [0.03, 0.46]], { pal: 'paper', name: "흰 시트와 베개", lift: 0.07 });
    fig(pg, pan, [0.82, 0.34], 0.66, { pose: 'nude', rot: Math.PI / 2 - 0.18, w: 1.1, pal: 'dark', name: "비스듬히 누워 정면을 바라보는 비너스", lift: 0.1 });
    sil(pg, pan, circ([0.83, 0.39], 0.035, 0.025, 10), { pal: 'dark', name: "잠든 작은 개(정절)", lift: 0.13 });
    disc(pg, pan, [0.24, 0.42], 0.025, { pal: 'dark', name: "그녀의 손에 든 장미", lift: 0.14 });
    const rg = A('room', "저편의 방", "카소네(혼례 상자) 앞의 하녀 둘");
    fig(rg, pan, [0.67, 0.5], 0.3, { pal: 'blue', name: "서 있는 하녀", lift: 0.05 });
    fig(rg, pan, [0.77, 0.48], 0.2, { pose: 'kneel', pal: 'blue', name: "카소네(혼례 함) 앞에 무릎 꿇은 소녀", lift: 0.05 });
    cell(rg, pan, [0.72, 0.46, 0.86, 0.52], { pal: 'blue', tone: 'hi', name: "카소네(혼례 함)", lift: 0.05 });
    const vg = A('pose', "자세", "머리에서 발까지 이어지는 긴 대각선, 그는 정면을 곧바로 바라본다");
    guide(vg, pan, [0.16, 0.54], [0.85, 0.35], { pal: 'red', name: "기대어 누운 몸의 대각선", lift: 0.2 });
    guide(vg, pan, [0.5, 0.38], [0.5, 0.98], { pal: 'ink', name: "그림을 가르는 커튼의 가장자리", r: 0.015, lift: 0.12 });
    const gz = rod(vg, { r: 0.03, pal: 'red', name: "보는 이를 향한 그의 시선" });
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
    const X = ST.matthew, pan = easel(root, X, { w: 4.4, h: 4.2, name: "캔버스(캔버스에 유채)" });
    const pg = A('matthew', W(85).title, `${W(85).artist} · ${W(85).date}`);
    cell(pg, pan, [0.02, 0.02, 0.98, 0.98], { pal: 'dark', tone: 'lo', name: "어두운 벽(테네브리즘)", d: 0.01, lift: 0.03 });
    cell(pg, pan, [0.36, 0.62, 0.66, 0.9], { pal: 'base', tone: 'mid', name: "기름종이 창살이 어두운 창", lift: 0.05, d: 0.02 });
    guide(pg, pan, [0.51, 0.62], [0.51, 0.9], { pal: 'ink', name: "창틀", r: 0.012, lift: 0.08 }); guide(pg, pan, [0.36, 0.76], [0.66, 0.76], { pal: 'ink', name: "창틀", r: 0.012, lift: 0.08 });
    cell(pg, pan, [0.04, 0.2, 0.56, 0.3], { pal: 'base', name: "동전이 놓인 탁자", lift: 0.06 });
    for (const [u, v, h, o, nm] of [[0.08, 0.28, 0.26, { pose: 'sit', lean: 0.25 }, "동전 위로 몸을 숙인 청년"], [0.17, 0.3, 0.36, {}, "안경을 쓴 노인"], [0.29, 0.28, 0.32, { pose: 'sit' }, "자신을 가리키는 (수염 난) 마태"], [0.37, 0.06, 0.3, { pose: 'back' }, "등을 보이고 걸상에 앉은 소년"], [0.47, 0.28, 0.3, { pose: 'sit', flip: true }, "그리스도를 향해 돌아서는 칼 찬 청년"]])
      fig(pg, pan, [u, v], h, { ...o, pal: 'paper', name: nm, lift: 0.08 });
    const cg = A('christ', "그리스도와 베드로", "오른쪽에 반쯤 가려져 있다. 그리스도의 손은 시스티나 천장의 아담처럼 뻗는다");
    fig(cg, pan, [0.82, 0.04], 0.66, { flip: true, w: 0.9, pal: 'base', name: "맨발에 가는 후광을 두른 그리스도", lift: 0.06 });
    ring(cg, pan, [0.81, 0.66], 0.03, 0.012, { pal: 'paper', name: "광배", r: 0.008, lift: 0.1 }, 12);
    fig(cg, pan, [0.71, 0.03], 0.5, { pose: 'back', w: 0.9, pal: 'paper', name: "몸을 반쯤 돌려 등을 보이는 베드로", lift: 0.1 });
    guide(cg, pan, [0.78, 0.56], [0.6, 0.6], { pal: 'blue', name: "가리키는 그리스도의 손", r: 0.03, lift: 0.18 });
    const lg = A('light', "빛줄기", "오른쪽 위에서, 예배당의 실제 창이 있는 방향");
    const bm = guide(lg, pan, [0.98, 0.95], [0.98, 0.95], { pal: 'red', name: "빛줄기", r: 0.08, lift: 0.2 });
    labels.push(mark('light', () => pan.P(0.85, 1.03, 0.3)), mark("마태오", () => pan.P(0.29, 0.66, 0.3), 'axis'), mark("그리스도", () => pan.P(0.85, 0.76, 0.3), 'axis'));
    ups.push(s => { const k = smooth(0.05, 0.45, M.U(s, 'matthew')) * (1 - smooth(0.88, 0.98, M.U(s, 'matthew'))); bm.set([0.98, 0.95], [0.98 - 0.7 * k, 0.95 - 0.45 * k]); });
  }

  // ---------- 3.3 Rembrandt's etching: a needle through the ground, acid biting the lines, the print reversed ----------
  {
    SC = 'rembrandt';
    // Self-Portrait with Saskia, 1636, about 10.4 × 9.5 cm: Rembrandt in the foreground at the left in a soft beret with a
    // plume, looking out, drawing at a table; Saskia smaller, seated behind him at the right. The plate is drawn as it
    // must be, reversed; the print turns it round.
    const X = ST.rembrandt;
    ground(root, { at: [X, 0, 0], w: 9, d: 6, name: "작업대" });
    const pg = A('plate', "구리판", "내산성 바탕을 입힘");
    const pan = panel(pg, { at: [X - 1.4, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'dark', name: "바탕을 입힌 구리판", flat: true }); pan.group.updateMatrixWorld(true);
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
    const lg = A('lines', "바탕을 뚫고 긁은 선", "탁자에서 그림을 그리는 렘브란트, 그 뒤의 사스키아");
    const st = S.map(([a, b]) => ({ a, b, g: guide(lg, pan, a, a, { pal: 'red', name: "바늘로 그은 선", r: 0.018, lift: 0.02 }) }));
    const needle = rod(pg, { r: 0.025, pal: 'ink', name: "에칭 바늘" });
    const ag = A('acid', "산 용액", "산은 바늘이 바탕을 뚫은 곳에서만 구리를 부식시킨다");
    const acid = part(ag, box(2.8, 0.3, 2.6, 0.03), { pal: 'blue', name: "산 용액", mat: shadeMat('blue', { opacity: 0.4 }) }); acid.userData.home = null;
    const prg = A('print', "인쇄물", "먹을 묻혀 닦은 뒤 젖은 종이에 눌러 찍는다: 이미지는 좌우가 뒤집혀 나온다");
    const pr = panel(prg, { at: [X + 1.6, 0.06, 0], w: 2.4, h: 2.2, frame: 0, pal: 'board', name: "종이", flat: true }); pr.group.updateMatrixWorld(true);
    const ps = R.map(([a, b]) => guide(prg, pr, a, b, { pal: 'ink', name: "인쇄된 선(뒤집힌 모습: 렘브란트가 왼쪽)", r: 0.018, lift: 0.02 }));
    labels.push(mark('plate', () => pan.P(0.5, -0.1, 0.5), 'axis'), mark("판화(좌우 반전)", () => pr.P(0.5, -0.1, 0.5), 'axis'), mark('needle', () => needle.position.clone().add(V(0, 0.6, 0))));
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
    ground(root, { at: [X, 0, 0], w: 10, d: 6, name: "바닥" });
    const g0 = new THREE.Group(); g0.position.set(X, 0, 0); root.add(g0);
    const sg = A('screen', "비옴보(접이식 병풍)", "멕시코에서 만든 일본의 병풍: 나무에 유채와 자개");
    g0.add(sg);
    const leaves = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); sg.add(g);
      const P = (nm, pal, x, y, w, h, z = 0.06) => part(g, box(w, h, 0.02, 0.005), { pal, name: nm, pos: [x, y, z] }).userData.home = null;
      part(g, box(lw, lh, 0.08, 0.01), { pal: 'paper', name: "병풍의 한 폭", pos: [lw / 2, lh / 2 + 0.05, 0] }).userData.home = null;
      P("앞면: 베오그라드 공성(1688)", 'red', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, 0.05);
      P("베오그라드: 언덕 위의 성벽 도시", 'paper', lw / 2, lh - 0.55, lw - 0.16, 0.35, 0.07);
      for (let k = 0; k < 2; k++) P("도시 성벽의 탑", 'paper', 0.25 + 0.5 * k, lh - 0.3, 0.12, 0.25, 0.07);
      P("도나우강", 'board', lw / 2, lh - 1.0, lw - 0.16, 0.12, 0.07);
      for (let k = 0; k < 3; k++) { P("제국의 병사와 대포", 'ink', 0.2 + 0.3 * k, 0.9 + 0.5 * ((i + k) % 3), 0.1, 0.22, 0.07); P("제국의 병사와 대포", 'ink', 0.25 + 0.3 * k, 1.05 + 0.5 * ((i + k + 1) % 3), 0.18, 0.08, 0.07); }
      P("뒷면: 사냥 장면", 'blue', lw / 2, lh / 2 + 0.15, lw - 0.16, lh - 0.5, -0.05);
      for (let k = 0; k < 2; k++) P("사냥하는 기수와 사냥개", 'paper', 0.3 + 0.4 * k, 1 + 0.8 * ((i + k) % 2), 0.28, 0.14, -0.07);
      P("꽃 테두리", 'base', lw / 2, 0.25, lw - 0.06, 0.1, 0.06); P("꽃 테두리", 'base', lw / 2, lh - 0.05, lw - 0.06, 0.1, 0.06);
      for (let k = 0; k < 4; k++) part(g, cyl(0.05, 0.02, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', name: "자개 상감(엔콘차도)", pos: [0.15 + 0.7 * rand(), 0.5 + 2.4 * rand(), 0.08] }).userData.home = null;
      return g;
    });
    labels.push(mark("앞면: 전투", () => V(X, lh + 0.8, 1)), mark("뒷면: 사냥", () => V(X + 2, lh + 0.6, -1), 'axis'));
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
    const X = ST.theotokos, pan = easel(root, X, { w: 2.8, h: 3.9, name: "목판(납화)" });
    const ig = A('icon', W(54).title, `나무에 납화 · ${W(54).date}`);
    sil(ig, pan, [...circ([0.5, 0.62], 0.42, 0.3, 16, 0, Math.PI), [0.08, 0.04], [0.92, 0.04]], { pal: 'base', tone: 'mid', name: "인물들 뒤의 얕은 벽감(엑세드라)", lift: 0.02, d: 0.01 });
    cell(ig, pan, [0.33, 0.06, 0.67, 0.5], { pal: 'dark', name: "보석으로 장식한 옥좌", lift: 0.05 });
    fig(ig, pan, [0.5, 0.08], 0.68, { pose: 'sit', w: 1.3, pal: 'ink', name: "옥좌에 앉은 성모(테오토코스, “하느님을 낳은 이”)", lift: 0.08 });
    disc(ig, pan, [0.5, 0.61], 0.09, { pal: 'base', tone: 'hi', name: "마리아의 후광", lift: 0.06 });
    fig(ig, pan, [0.5, 0.3], 0.22, { pose: 'sit', pal: 'base', name: "무릎 위에서 축복하는 아기 그리스도", lift: 0.12 });
    for (const [u, nm] of [[0.17, "십자가를 든 (수염 난 군인 성인) 성 테오도로스"], [0.83, "십자가를 든 (군인 성인) 성 게오르기오스"]]) {
      fig(ig, pan, [u, 0.03], 0.7, { w: 0.75, pal: 'dark', name: nm, lift: 0.07 });
      disc(ig, pan, [u, 0.67], 0.065, { pal: 'base', tone: 'hi', name: "광배", lift: 0.05 });
      guide(ig, pan, [u + 0.03, 0.4], [u + 0.03, 0.52], { pal: 'ink', name: "순교자의 십자가", r: 0.01, lift: 0.14 });
    }
    for (const u of [0.31, 0.69]) { fig(ig, pan, [u, 0.68], 0.22, { lean: u < 0.5 ? 0.25 : -0.25, w: 0.9, pal: 'paper', name: "위를 올려다보는 천사(투명하고 영묘함)", lift: 0.06 }); disc(ig, pan, [u + (u < 0.5 ? 0.04 : -0.04), 0.88], 0.05, { pal: 'base', name: "광배", lift: 0.05 }); }
    sil(ig, pan, [[0.47, 0.98], [0.53, 0.98], [0.52, 0.93], [0.48, 0.93]], { pal: 'ink', name: "하느님의 손", lift: 0.08 });
    guide(ig, pan, [0.5, 0.93], [0.5, 0.75], { pal: 'paper', name: "하느님의 손에서 나오는 빛줄기", r: 0.02, lift: 0.1 });
    const gg = A('gazes', "천사들의 시선", "위로, 하느님의 손을 향해");
    const gs = [[0.31, 0.86], [0.69, 0.86]].map(a => ({ a, g: guide(gg, pan, a, a, { pal: 'red', name: "하느님의 손을 올려다보는 천사의 시선", r: 0.02, lift: 0.16 }) }));
    const mg = A('mary', "마리아의 시선", "아기도, 우리도 아닌 옆을 본다");
    const mgz = guide(mg, pan, [0.5, 0.62], [0.5, 0.62], { pal: 'blue', name: "마리아의 옆을 향한 시선", r: 0.02, lift: 0.16 });
    const saints = [0.17, 0.83].map(u => rod(ig, { r: 0.02, pal: 'ink', name: "보는 이를 곧바로 향한 성인의 시선" }));
    labels.push(mark("하느님의 손", () => pan.P(0.5, 1.03, 0.3), 'axis'), mark("천사들이 올려다본다", () => pan.P(0.5, 0.86, 0.3)), mark("마리아는 옆을 본다", () => pan.P(0.2, 0.6, 0.4), 'axis'));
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
    ground(root, { at: [X, 0, 0.5], w: 12, d: 13, name: "땅" });
    const cg = A('church', "순례 성당의 평면", "신랑과 측랑, 수랑, 회랑이 둘러싼 앱스");
    walls(cg, [[-1.8, 5], [-1.8, 1], [-4.2, 1], [-4.2, -1], [-1.8, -1], [-1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "바깥 성벽" });
    walls(cg, [[1.8, 5], [1.8, 1], [4.2, 1], [4.2, -1], [1.8, -1], [1.8, -2.2]], { at: [X, 0, 0], h, pal: 'paper', name: "바깥 성벽" });
    walls(cg, [[-1.8, 5], [1.8, 5]], { at: [X, 0, 0], h: h + 0.6, pal: 'paper', name: "서쪽 정면(문 위의 최후의 심판 팀파눔)" });
    const am = shadeMat('paper').clone(); am.side = THREE.DoubleSide;
    part(cg, new THREE.CylinderGeometry(1.8, 1.8, h, 24, 1, true, Math.PI / 2, Math.PI), { pal: 'paper', name: "회랑 벽", pos: [X, h / 2, -2.2], mat: am });
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "신랑 아케이드의 기둥(위에는 원통 볼트, 측랑 위에는 갤러리)", pos: [X + sx * 1, 0.8, 4.2 - i * 1.2] });
    for (let i = 0; i < 5; i++) { const a = Math.PI * (i + 0.5) / 5; part(cg, box(0.22, 1.6, 0.22, 0.02), { pal: 'base', name: "앱스를 도는 기둥", pos: [X + Math.cos(a), 0.8, -2.2 - Math.sin(a)] }); }
    const chg = A('chapels', "방사형 예배실", "회랑에서 열리는 작은 앱스, 각각 제단과 성유물이 있다");
    for (let i = 0; i < 3; i++) { const a = Math.PI / 4 + Math.PI / 4 * i; part(chg, new THREE.CylinderGeometry(0.6, 0.6, h, 16, 1, false, 0, TAU), { pal: 'paper', name: "방사형 예배실", pos: [X - 2.3 * Math.cos(a), h / 2, -2.2 - 2.3 * Math.sin(a)] }); }
    for (const sx of [-1, 1]) part(chg, cyl(0.5, h, 16), { pal: 'paper', name: "수랑의 예배실", pos: [X + sx * 3, h / 2, -1.5] });
    // the towers: two at the west front, an octagonal lantern tower over the crossing (see-through, so the plan reads)
    for (const sx of [-1, 1]) { part(cg, box(1.1, 2.4, 1.1, 0.02), { pal: 'paper', name: "서쪽 탑", pos: [X + sx * 1.3, 1.2, 4.6], mat: shadeMat('paper', { opacity: 0.55 }) }); part(cg, new THREE.ConeGeometry(0.8, 0.9, 4).rotateY(Math.PI / 4), { pal: 'paper', name: "서쪽 탑 지붕", pos: [X + sx * 1.3, 2.85, 4.6] }); }
    part(cg, cyl(0.9, 2.2, 8), { pal: 'paper', name: "교차부 탑(팔각형 랜턴)", pos: [X, 1.1, 0], mat: shadeMat('paper', { opacity: 0.25 }) });
    part(cg, box(1.5, 0.08, 0.6, 0.01), { pal: 'dark', name: "서쪽 문 위의 최후의 심판 팀파눔", pos: [X, h + 0.35, 5.2] });
    const rg = A('reliquary', "생트푸아의 성유물함", "나무 심 위의 금과 은, 보석을 박았다");
    part(rg, box(0.6, 0.4, 0.6, 0.02), { pal: 'blue', name: "제단", pos: [X, 0.2, -2.2] });
    const rq = mannequin(rg, { at: [X, 0.4, -2.2], s: 0.8, pal: 'blue', name: "성유물 조각상" }); pose(rq, { sit: 1, armL: 0.6, armR: 0.6, foreL: 0.6, foreR: 0.6 });
    part(rg, box(0.5, 0.45, 0.4, 0.02), { pal: 'blue', name: "왕좌", pos: [X, 0.62, -2.35] });
    part(rq.neck, cyl(0.1, 0.08, 10), { pal: 'blue', tone: 'hi', name: "보석을 박은 왕관", pos: [0, 0.2 * rq.k, 0] }).userData.home = null;
    const pg = A('path', "순례자의 길", "한쪽 측랑을 올라 예배실들을 지나 회랑을 돌고 다른 쪽 측랑을 내려간다");
    const loop = [[-1.4, 4.6], [-1.4, -2.2], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - Math.PI * i / 8; return [1.4 * Math.cos(a), -2.2 - 1.4 * Math.sin(a)]; }), [1.4, -2.2], [1.4, 4.6]];
    const seg = loop.map((p, i) => Math.hypot(...[0, 1].map(j => loop[(i + 1) % loop.length][j] - p[j]))), tot = seg.reduce((a, b) => a + b);
    const at = d => { d = ((d % tot) + tot) % tot; for (let i = 0; i < loop.length; i++) { if (d <= seg[i]) { const p = loop[i], q = loop[(i + 1) % loop.length], t = d / seg[i]; return V(X + p[0] + (q[0] - p[0]) * t, 0.2, p[1] + (q[1] - p[1]) * t); } d -= seg[i]; } return V(X, 0.2, 0); };
    const pil = Array.from({ length: 8 }, () => { const d = dot(pg, { r: 0.13, pal: 'red', name: "순례자" }); d.userData.home = null; return d; });
    labels.push(mark('pilgrims', () => V(X - 1.4, 0.7, 3)), mark('reliquary', () => V(X, 1.6, -2.2), 'axis'), mark('ambulatory', () => V(X + 1.6, 1.2, -3.6), 'axis'), mark("방사형 예배실", () => V(X - 2.6, 1.3, -4.4), 'axis'));
    ups.push(s => { const u = M.U(s, 'conques'); pil.forEach((d, i) => d.position.copy(at(tot * (u + i / 8)))); });
  }

  // ---------- 3.4 the Bibles moralisées: roundels in two columns, each Bible scene paired with its moral ----------
  {
    SC = 'bible';
    // the CED's two images, each from a different manuscript (both about 37.5 × 26 cm). Left, the dedication page
    // (Morgan Library M.240): under trefoil arches, Blanche of Castile and the young Louis IX enthroned above, a cleric
    // and a scribe at work below, the scribe's page already laid out in roundels. Right, an Apocalypse page: eight
    // roundels on gold in two columns, text beside each, each Bible scene above its moral
    const X = ST.bible, pan = easel(root, X + 1.8, { w: 3, h: 4.2, name: "독피지 쪽" });
    const dpan = easel(root, X - 1.8, { w: 3, h: 4.2, name: "송아지 피지 쪽(헌정)" });
    const dg = A('dedication', "헌정 페이지", "위에는 카스티야의 블랑슈와 루이 9세, 아래에는 성직자와 필경사");
    cell(dg, dpan, [0.06, 0.04, 0.94, 0.96], { pal: 'dark', tone: 'lo', name: "금박 바탕", lift: 0.04, d: 0.01 });
    for (const [v0, v1] of [[0.5, 0.95], [0.05, 0.5]]) for (const u of [0.28, 0.72]) { outline(dg, dpan, [[u - 0.2, v0 + 0.02], [u - 0.2, v1 - 0.12], ...circ([u, v1 - 0.12], 0.2, 0.1, 9, Math.PI, 0).slice(1, -1), [u + 0.2, v1 - 0.12], [u + 0.2, v0 + 0.02]], { pal: 'paper', name: "탑이 달린 닫집 아래의 세잎 아치", r: 0.012, lift: 0.08 }); }
    fig(dg, dpan, [0.28, 0.53], 0.34, { pose: 'sit', w: 1.3, pal: 'paper', name: "왕좌에 앉은 왕비 어머니 카스티야의 블랑슈", lift: 0.07 });
    fig(dg, dpan, [0.72, 0.53], 0.34, { pose: 'sit', flip: true, w: 1.3, pal: 'base', name: "관을 쓴 어린 왕 루이 9세", lift: 0.07 });
    fig(dg, dpan, [0.25, 0.08], 0.34, { pose: 'sit', w: 1.2, pal: 'paper', name: "가르치는 성직자", lift: 0.07 });
    fig(dg, dpan, [0.66, 0.08], 0.3, { pose: 'sit', flip: true, pal: 'base', name: "책상 앞의 필경사", lift: 0.07 });
    cell(dg, dpan, [0.76, 0.2, 0.9, 0.38], { pal: 'paper', name: "그가 만드는 쪽: 두 단으로 나열된 메달리온", lift: 0.08 });
    for (const [u, v] of [[0.8, 0.33], [0.86, 0.33], [0.8, 0.25], [0.86, 0.25]]) disc(dg, dpan, [u, v], 0.025, { pal: 'dark', name: "(필경사의 쪽에 있는) 메달리온", lift: 0.11 });
    const pg = A('page', "교훈 성서의 한 쪽", "원형 장식 여덟 개, 각각 곁에 글, 금 바탕");
    cell(pg, pan, [0.04, 0.03, 0.96, 0.97], { pal: 'base', tone: 'lo', name: "금박 바탕", lift: 0.03, d: 0.01 });
    for (const u of [0.36, 0.84]) for (let r = 0; r < 4; r++) for (let l = 0; l < 4; l++) cell(pg, pan, [u - 0.08, 0.1 + r * 0.235 + l * 0.03, u + 0.08, 0.115 + r * 0.235 + l * 0.03], { pal: 'dark', tone: 'mid', name: "글: 성서 구절 또는 그 교훈", d: 0.01, lift: 0.05 });
    const bg = A('bible', "성서의 장면", "각 쌍의 위쪽 원형 틀");
    const mg = A('moral', "교훈", "아래쪽 원형 틀: 그 구절이 가르치는 것");
    const R = []; for (const u of [0.17, 0.65]) for (let r = 0; r < 4; r++) {
      const v = 0.85 - r * 0.235, bib = r % 2 === 0;
      ring(bib ? bg : mg, pan, [u, v], 0.14, 0.1, { pal: bib ? 'red' : 'blue', name: bib ? "원형 틀: 성서의 장면" : "원형 틀: 그 도덕적 교훈", r: 0.022, lift: 0.12 }, 18);
      const m = cell(pg, pan, [u - 0.1, v - 0.07, u + 0.1, v + 0.07], { pal: 'paper', name: "채색한 원형 틀" }); m.userData.home = null; R.push(m);
      for (const du of [-0.05, 0, 0.05]) fig(pg, pan, [u + du, v - 0.065], 0.11, { pal: 'dark', name: bib ? "묵시록의 인물들(성 요한의 환시)" : "교훈의 인물들: 성직자, 왕, 죄인", lift: 0.1, d: 0.015 });
    }
    labels.push(mark("성서", () => pan.P(-0.06, 0.85, 0.2)), mark('moral', () => pan.P(-0.06, 0.62, 0.2), 'axis'), mark("블랑슈 · 루이 9세", () => dpan.P(0.5, 1.03, 0.2), 'axis'), mark('scribe', () => dpan.P(0.72, -0.04, 0.2), 'axis'));
    ups.push(s => { const f = 4 * M.U(s, 'bible'), p = Math.floor(f) % 4; R.forEach((m, i) => grow(m, Math.floor(i / 2) === p ? 1 : 0.6)); });
  }

  // ---------- 3.4 the Röttgen Pietà: Mary seated, the small, rigid body of Christ across her lap ----------
  {
    SC = 'rottgen';
    // Bonn, painted wood, about 88 cm: Mary on a bench, her cloak a heavy mass over her knees, her veiled head bent, face
    // twisted in grief; Christ's body shrunken and stiff across her lap, the head with its crown of thorns fallen back
    // at her right, the arms hanging, the ribs and the wounds swollen with blood
    const g0 = turntable(root, ST.rottgen), mg = A('mary', "마리아", `채색한 나무, 약 ${M.ROTTGEN.cm} cm: 슬픔에 잠긴 어머니`);
    g0.add(mg);
    part(mg, box(1.2, 0.8, 0.9, 0.04), { pal: 'base', name: "실험대", pos: [0, 0.4, -0.15] });
    const m = mannequin(mg, { at: [0, 0.2, -0.1], s: 2.2, name: "마리아" }); pose(m, { sit: 1, armL: 0.9, armR: 0.6, foreL: 0.6, foreR: 0.8, head: 0.2 }); m.neck.rotation.x = 0.45;
    part(mg, box(0.95, 0.75, 0.22, 0.06), { pal: 'paper', name: "무릎에서 무겁게 흘러내리는 마리아의 망토", pos: [0, 0.48, 0.62], rot: [0.12, 0, 0] });
    part(m.neck, new THREE.SphereGeometry(0.15 * m.k, 16, 10, 0, TAU, 0, Math.PI * 0.6).scale(1, 1.2, 1), { pal: 'paper', name: "베일과 윔플", pos: [0, 0.14 * m.k, -0.01] }).userData.home = null;
    const cg = A('christ', "죽은 그리스도", "쪼그라들고 뻣뻣하며 상처가 피로 부은 모습: 공감을 위해 만든 이미지");
    g0.add(cg);
    const c = mannequin(cg, { at: [0.65, 1.15, 0.45], s: 1.3, pal: 'red', name: "그리스도" }); c.group.rotation.z = Math.PI / 2 + 0.3; pose(c, { armL: -0.15, armR: 0.25, head: 0.2 }); c.neck.rotation.z = 0.7;
    c.legs.forEach(l => l.knee.rotation.x = 0.5);
    part(c.neck, new THREE.TorusGeometry(0.1 * c.k, 0.025, 6, 14).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "가시관", pos: [0, 0.18 * c.k, 0] }).userData.home = null;
    for (let i = 0; i < 4; i++) part(c.chest, box(0.32 * c.k, 0.015, 0.03, 0.005), { pal: 'red', tone: 'hi', name: "피부 위로 드러난 갈비뼈", pos: [0, (0.15 + 0.08 * i) * c.k, 0.11 * c.k] }).userData.home = null;
    labels.push(mark("그리스도", () => V(ST.rottgen, 2.1, 0.6)), mark("마리아", () => V(ST.rottgen, 3.0, 0), 'axis'));
    ups.push(s => { g0.rotation.y = 0.7 * Math.sin(M.turn(s, 'rottgen')); });
  }

  // ---------- 3.4 the Last Supper: every orthogonal meets at Christ's head; the apostles react in groups of three ----------
  {
    SC = 'supper';
    // Santa Maria delle Grazie, about 460 × 880 cm: a long table across the front of a coffered room, four tapestries
    // down each side wall, three windows in the back wall (the middle one, with a curved pediment, behind Christ); three
    // lunettes with the Sforza arms above; Christ in the middle, a triangle, the twelve in four groups of three
    const X = ST.supper, pan = easel(root, X, { w: 6, h: 6 * M.SUPPER.h / M.SUPPER.w, z: -0.5, name: "식당 벽(마른 회벽 위의 템페라와 유화)" });
    const pg = A('supper', W(73).title, `${W(73).artist} · 약 ${M.SUPPER.h} × ${M.SUPPER.w} cm`);
    sil(pg, pan, [[0.08, 0.15], [0.35, 0.4], [0.65, 0.4], [0.92, 0.15], [0.92, 0.8], [0.65, 0.65], [0.35, 0.65], [0.08, 0.8]], { pal: 'base', tone: 'lo', name: "뒤로 물러나는 방(뒷벽과 옆벽)", lift: 0.02, d: 0.01 });
    for (let i = 0; i < 4; i++) for (const sd of [0, 1]) { const a = 0.1 + 0.06 * i, b = a + 0.045, y = t => 0.15 + (t - 0.08) * (0.25 / 0.27); const pts = [[a, y(a) + 0.08], [b, y(b) + 0.08], [b, 0.8 - (b - 0.08) * (0.15 / 0.27) - 0.06], [a, 0.8 - (a - 0.08) * (0.15 / 0.27) - 0.06]]; sil(pg, pan, sd ? pts.map(([u, v]) => [1 - u, v]) : pts, { pal: 'dark', tone: 'mid', name: "옆벽의 태피스트리", lift: 0.03, d: 0.01 }); }
    for (const [u, w] of [[0.41, 0.05], [0.5, 0.08], [0.59, 0.05]]) cell(pg, pan, [u - w / 2, 0.45, u + w / 2, 0.62], { pal: 'paper', tone: 'mid', name: u === 0.5 ? "그리스도 뒤의 창(자연스러운 후광), 그 위의 곡선 페디먼트" : "뒷벽의 창", lift: 0.04 });
    for (const u of [0.25, 0.5, 0.75]) sil(pg, pan, circ([u, 0.82], 0.11, 0.17, 12, 0, Math.PI).concat([[u - 0.11, 0.82]]), { pal: 'dark', tone: 'lo', name: "스포르차 문장이 있는 반월창", lift: 0.03, d: 0.01 });
    cell(pg, pan, [0.06, 0.12, 0.94, 0.28], { pal: 'paper', name: "흰 천을 덮은 긴 탁자", lift: 0.08 });
    fig(pg, pan, [0.5, 0.2], 0.36, { w: 1.6, pal: 'red', name: "탁자 위에 두 팔을 벌린 그리스도", lift: 0.06 });
    const gg = A('groups', "세 명씩 네 무리", "제자들이 “너희 중 한 사람이 나를 배반할 것이다”라는 말에 뒤로 물러선다");
    const grp = Array.from({ length: M.SUPPER.groups }, (_, i) => { const u0 = [0.1, 0.27, 0.58, 0.75][i], g = new THREE.Group(); gg.add(g);
      for (let j = 0; j < 3; j++) { const m = fig(g, pan, [u0 + 0.025 + j * 0.05, 0.2], 0.3 + 0.03 * ((i + j) % 2), { lean: (j - 1) * 0.15 * (i < 2 ? 1 : -1), pal: 'blue', name: i === 1 && j === 0 ? "그늘 속에서 돈주머니를 움켜쥔 유다" : i === 1 ? "베드로와 요한" : "사도 한 명", lift: 0.05 }); m.userData.home = null; }
      return { g, i }; });
    const vg = A('vp', "1점 투시", "그리스도의 머리에 있는 소실점");
    const VP = [0.5, 0.55];
    for (const a of [[0, 0.95], [0, 0.75], [0, 0.55], [1, 0.95], [1, 0.75], [1, 0.55], [0.2, 1], [0.8, 1]]) guide(vg, pan, a, VP, { pal: 'red', name: "직교선(천장 격간, 벽걸이)", r: 0.015, lift: 0.14 });
    outline(vg, pan, [[0.42, 0.24], [0.58, 0.24], [0.5, 0.55]], { pal: 'red', name: "그리스도, 안정된 삼각형", r: 0.025, lift: 0.16 });
    labels.push(mark("그리스도", () => pan.P(0.5, 0.88, 0.3)), mark("세 명씩의 무리", () => pan.P(0.17, 0.58, 0.3), 'axis'));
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
    part(root, box(Wd, 0.7, 0.6, 0.02), { pal: 'base', name: "프레델라: 애도", pos: [X, 0.55, 0] });
    const pl = panel(root, { at: [X, 0.25, 0.31], w: Wd - 0.2, h: 0.55, frame: 0, pal: 'base', name: "프레델라: 애도", ex: [0, 0, 0] }); pl.group.updateMatrixWorld(true);
    fig(root, pl, [0.62, 0.3], 1.0, { pose: 'nude', rot: Math.PI / 2, w: 0.8, pal: 'dark', name: "무덤을 위해 눕혀진 죽은 그리스도", lift: 0.03 });
    for (const sx of [-1, 1]) { const fp = panel(root, { at: [X + sx * (Wd / 2 + 0.4), y0 + 0.4, -0.05], w: 0.7, h: 2.2, pal: 'board', name: sx < 0 ? "고정 날개: 화살에 맞은 성 세바스티아누스" : "고정 날개: 성 안토니오", ex: [0, 0, 0] }); fp.group.updateMatrixWorld(true); fig(root, fp, [0.5, 0.05], 0.85, { pose: sx < 0 ? 'nude' : 'stand', pal: 'dark', name: sx < 0 ? "화살에 맞은 성 세바스티아누스" : "창가에 악마가 있는 성 안토니오", lift: 0.04 }); }
    const sg = A('shrine', "조각 감실", "아우구스티누스와 히에로니무스 사이에 옥좌에 앉은 성 안토니우스");
    part(sg, box(Wd, H, 0.5, 0.02), { pal: 'paper', name: "감실", pos: [X, y0 + H / 2, -0.3] });
    for (const x of [-1.2, 0, 1.2]) { const m = mannequin(sg, { at: [X + x, y0, 0], s: x ? 1.3 : 1.6, name: x ? (x < 0 ? "성 아우구스티누스(조각)" : "사자와 함께 있는 성 히에로니무스(조각)") : "성 안토니우스(조각, 금박)" }); pose(m, { sit: x ? 0 : 1 }); }
    // a wing: a hinged group with a painted face front and back, each a panel carrying its scene
    const wing = (key, z, front, back) => [-1, 1].map(sx => {
      const p = new THREE.Group(); p.position.set(X + sx * Wd / 2, y0, z); key.add(p);
      part(p, box(Wd / 2, H, 0.08, 0.01), { pal: 'paper', name: "날개", pos: [-sx * Wd / 4, H / 2, 0] }).userData.home = null;
      const f = panel(p, { at: [-sx * Wd / 4, 0.1, 0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: front.pal, name: front.name, ex: [0, 0, 0] });
      const b = panel(p, { at: [-sx * Wd / 4, 0.1, -0.05], w: Wd / 2 - 0.15, h: H - 0.2, frame: 0, pal: back.pal, name: back.name, ex: [0, 0, 0] }); b.group.rotation.y = Math.PI;
      p.updateMatrixWorld(true); front.draw(p, f, sx); back.draw(p, b, sx); p.traverse(o => o.userData && (o.userData.home = null));
      return p;
    });
    const ig = A('first', "첫 번째 열림", "수태고지, 천사들의 합주와 예수 탄생, 부활");
    const inner = wing(ig, 0.3,
      { pal: 'blue', name: "천사들의 합주와 예수 탄생", draw: (p, q, sx) => sx < 0 ? [0.25, 0.5, 0.75].forEach(u => fig(p, q, [u, 0.1], 0.5, { pal: 'paper', name: "비올을 연주하는 천사(음악회)", lift: 0.04 })) : (fig(p, q, [0.4, 0.08], 0.45, { pose: 'sit', pal: 'paper', name: "아기 그리스도를 안은 마리아(탄생)", lift: 0.04 }), disc(p, q, [0.7, 0.85], 0.1, { pal: 'paper', name: "빛이 터져 나오는 속의 하느님 아버지", lift: 0.04 })) },
      { pal: 'base', name: "안쪽 날개의 뒷면(안토니오와 바오로, 안토니오의 유혹)", draw: (p, q, sx) => fig(p, q, [0.5, 0.08], 0.5, { pose: sx < 0 ? 'sit' : 'stand', pal: 'dark', name: sx < 0 ? "은수자 성 바오로를 찾아가는 성 안토니오" : "악마들에게 시달리는 성 안토니오", lift: 0.04 }) });
    const og = A('closed', "닫힌 상태: 십자가형", "환자들의 몸처럼 종기로 덮인 몸");
    const outer = wing(og, 0.45,
      { pal: 'red', name: "십자가형", draw: (p, q, sx) => { if (sx < 0) { sil(p, q, [[0.86, 0.05], [0.92, 0.05], [0.92, 0.98], [0.86, 0.98]], { pal: 'ink', name: "십자가", lift: 0.03 }); sil(p, q, [[0.2, 0.8], [1, 0.82], [1, 0.86], [0.2, 0.85]], { pal: 'ink', name: "그의 무게에 휜 가로대", lift: 0.03 }); fig(p, q, [0.89, 0.25], 0.62, { pose: 'nude', w: 1.3, pal: 'dark', name: "거대하고 뒤틀린 몸에 종기가 뒤덮인 그리스도", lift: 0.06, extra: [[[-0.1, 0.82], [-0.75, 0.95], [-0.75, 0.9], [-0.1, 0.76]]] }); fig(p, q, [0.25, 0.05], 0.55, { lean: 0.2, pal: 'paper', name: "기절해 요한에게 안긴 마리아", lift: 0.05 }); fig(p, q, [0.6, 0.05], 0.3, { pose: 'kneel', pal: 'paper', name: "무릎을 꿇고 손을 쥐어짜는 막달라 마리아", lift: 0.05 }); } else { fig(p, q, [0.45, 0.05], 0.62, { pal: 'paper', name: "그리스도를 가리키는 세례자 요한", lift: 0.05, extra: [[[-0.08, 0.72], [-0.4, 0.8], [-0.4, 0.76], [-0.08, 0.66]]] }); sil(p, q, circ([0.75, 0.1], 0.07, 0.05, 10), { pal: 'paper', name: "십자가와 함께 있는 하느님의 어린 양", lift: 0.05 }); } } },
      { pal: 'blue', name: "바깥 날개의 뒷면(수태고지, 부활)", draw: (p, q, sx) => sx < 0 ? (fig(p, q, [0.3, 0.08], 0.55, { pose: 'kneel', pal: 'paper', name: "수태고지의 마리아", lift: 0.04 }), fig(p, q, [0.7, 0.3], 0.55, { lean: -0.2, pal: 'paper', name: "날아 들어오는 가브리엘", lift: 0.04 })) : (disc(p, q, [0.5, 0.65], 0.25, { pal: 'paper', name: "타오르는 후광 속의 부활한 그리스도(부활)", lift: 0.04 }), fig(p, q, [0.3, 0.05], 0.25, { pose: 'back', pal: 'dark', name: "쓰러진 병사", lift: 0.06 })) });
    labels.push(mark("닫힘: 십자가형", () => V(X, y0 + H + 0.5, 0.5)), mark('shrine', () => V(X + Wd / 2 + 0.5, y0 + H, 0), 'axis'), mark("애도", () => V(X, 0.05, 0.6), 'axis'));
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
    const X = ST.rubens, pan = easel(root, X, { w: 3, h: 4.4, name: "캔버스(캔버스에 유채)" });
    const pg = A('rubens', W(86).title, `${W(86).artist} · ${W(86).date}`);
    sil(pg, pan, [[0.5, 0.03], [0.97, 0.03], [0.97, 0.3], [0.8, 0.36], [0.6, 0.3]], { pal: 'base', tone: 'mid', name: "전쟁의 연기가 잦아드는 풍경", lift: 0.03, d: 0.01 });
    fig(pg, pan, [0.32, 0.18], 0.62, { pal: 'base', name: "투구를 쓴 의인화된 프랑스, 그에게 조언함", lift: 0.05 });
    fig(pg, pan, [0.2, 0.04], 0.68, { w: 1.2, pal: 'ink', name: "갑옷을 입은 앙리 4세", lift: 0.08 });
    fig(pg, pan, [0.1, 0.02], 0.14, { pose: 'sit', pal: 'base', name: "앙리의 투구를 가지고 노는 큐피드", lift: 0.1 });
    fig(pg, pan, [0.25, 0.02], 0.13, { pose: 'sit', flip: true, pal: 'base', name: "그의 방패를 가지고 노는 큐피드", lift: 0.1 });
    fig(pg, pan, [0.52, 0.18], 0.36, { pose: 'nude', lean: 0.15, pal: 'dark', name: "초상화를 들어 올린 큐피드", lift: 0.05 });
    fig(pg, pan, [0.8, 0.12], 0.52, { lean: -0.12, pal: 'dark', name: "초상화를 든 혼인의 신 히멘", lift: 0.05 });
    const gg = A('gods', "유피테르와 유노", "하늘의 신들이 이 혼인을 축복한다");
    sil(gg, pan, [...circ([0.65, 0.84], 0.32, 0.1, 14)], { pal: 'paper', tone: 'mid', name: "구름", lift: 0.04 });
    fig(gg, pan, [0.55, 0.8], 0.17, { pose: 'sit', pal: 'blue', name: "독수리를 거느린 유피테르", lift: 0.07 });
    fig(gg, pan, [0.75, 0.8], 0.16, { pose: 'sit', flip: true, pal: 'blue', name: "공작을 거느린 유노", lift: 0.07 });
    const qg = A('portrait', "초상화", "왕에게 보이는 마리 드 메디시스: 연작의 여주인공");
    const por = cell(qg, pan, [0.5, 0.45, 0.72, 0.68], { pal: 'red', name: "마리 드 메디시스의 초상화", lift: 0.12 }); por.userData.home = null;
    const gz = guide(qg, pan, [0.25, 0.65], [0.6, 0.56], { pal: 'red', name: "초상화에 고정된 앙리의 시선", r: 0.02, lift: 0.17 });
    labels.push(mark('portrait', () => pan.P(0.62, 0.75, 0.3)), mark("유피테르와 유노", () => pan.P(0.65, 1.04, 0.2), 'axis'), mark("앙리 4세", () => pan.P(0.2, -0.05, 0.3), 'axis'));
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
    ground(root, { at: [X - 4, 0, 0], w: 30, d: 12, name: "정원" });
    const pg = A('palace', "궁전", `르보는 1669년부터, 아르두앵 망사르는 1678년부터. 궁정은 ${M.MIRRORS.court}년에 옮겨 갔다`);
    // the main block in a U round the courts, the wings north and south of it (x, z, w, d)
    for (const [x, z, w, d, nm] of [[0, 0, 0.4, 0.72, "본관의 정원 쪽 정면(창 뒤로 거울의 방)"], [0.6, -0.42, 0.9, 0.22, "대리석 안뜰 북쪽의 본관"], [0.6, 0.42, 0.9, 0.22, "대리석 안뜰 남쪽의 본관"], [0.9, 0, 0.3, 0.4, "대리석 안뜰 한가운데에 있는 왕의 침실"],
      [0.25, -1.36, 0.42, 1.95, "북쪽 날개"], [0.25, 1.36, 0.42, 1.95, "남쪽 날개(왕자들의 날개)"], [1.6, -1.0, 0.8, 0.25, "대신들의 날개"], [1.6, 1.0, 0.8, 0.25, "대신들의 날개"]])
      part(pg, box(w, nm.startsWith('The king') ? 0.7 : 0.5, d, 0.02), { pal: nm.startsWith('The king') ? 'red' : 'paper', name: nm, pos: [X + x, (nm.startsWith('The king') ? 0.7 : 0.5) / 2, z] });
    for (let i = 0; i < M.MIRRORS.arches; i++) part(pg, box(0.03, 0.3, 0.02, 0.005), { pal: 'dark', name: "거울의 방의 거울 아치(창과 마주 봄)", pos: [X - 0.21, 0.25, (i / (M.MIRRORS.arches - 1) - 0.5) * M.MIRRORS.m * k] });
    slab(pg, [[1.05, -0.3], [2.6, -1.2], [2.6, 1.2], [1.05, 0.3]], { at: [X, 0.01, 0], h: 0.04, pal: 'base', name: "왕을 향해 좁아지는 안뜰들" });
    for (const [a, z1] of [[0, 0], [1, -3.2], [-1, 3.2]]) { const r = rod(pg, { r: 0.12, pal: 'base', name: "도시에서 오는 길(파리, 생클루, 소의 길)" }); setRod(r, V(X + 2.8, 0.03, 0), V(X + 8.5, 0.03, z1)); }
    for (let i = 0; i < 2; i++) for (const sz of [-1, 1]) part(pg, box(1.0, 0.04, 1.3, 0.01), { pal: 'base', tone: 'lo', name: "파르테르(다듬은 기하학적 화단)", pos: [X - 0.9 - i * 1.1, 0.02, sz * 0.9] });
    part(pg, cyl(0.35, 0.06, 20), { pal: 'paper', name: "라토나 분수", pos: [X - 2.3, 0.03, 0] });
    part(pg, box(2.2, 0.04, 0.45, 0.01), { pal: 'base', name: "축을 따라 난 잔디밭, 왕의 산책로(타피 베르)", pos: [X - 3.6, 0.02, 0] });
    for (const sz of [-1, 1]) part(pg, box(2.6, 0.5, 3.0, 0.02), { pal: 'base', tone: 'lo', name: "보스케: 길이 가르는 숲", pos: [X - 3.6, 0.25, sz * 1.9] });
    const cg = A('canal', "대운하", "축의 먼 끝에 있는 물의 십자");
    part(cg, cyl(0.45, 0.06, 20), { pal: 'blue', name: "아폴론 분수(물에서 떠오르는 태양신)", pos: [X - 5, 0.03, 0] });
    part(cg, box(1670 * k, 0.05, 62 * k * 1.6, 0.01), { pal: 'blue', name: "대운하", pos: [X - 5.4 - 1670 * k / 2, 0.03, 0] }); part(cg, box(0.5, 0.05, 1070 * k, 0.01), { pal: 'blue', name: "대운하(십자의 가로 팔)", pos: [X - 5.4 - 0.33 * 1670 * k, 0.03, 0] });
    const ag = A('axis', "축", "마을, 안뜰, 왕의 침실, 정원, 운하, 지는 해");
    const ax = rod(ag, { r: 0.05, pal: 'red', name: "동서 축" }); setRod(ax, V(X + 8.5, 0.12, 0), V(X - 17.5, 0.12, 0));
    const sun = part(ag, new THREE.SphereGeometry(0.45, 20, 14), { pal: 'red', tone: 'lit', name: "태양: 루이 14세의 상징" }); sun.userData.home = null;
    labels.push(mark("왕의 침실", () => V(X + 1.1, 1.3, 0), 'axis'), mark("거울의 방", () => V(X - 0.3, 1.0, -0.6), 'axis'), mark("대운하", () => V(X - 12, 0.4, 3.8), 'axis'), mark('town', () => V(X + 7, 0.4, 2), 'axis'), mark('E', () => V(X + 9, 0.3, 0), 'axis'), mark('W', () => V(X - 18, 0.3, 0), 'axis'));
    ups.push(s => { const u = M.U(s, 'versailles'), p = M.sunU(u); sun.position.set(X + 7 - 24 * p, 0.4 + 5 * Math.sin(Math.PI * p), 0); grow(sun, ends(u, 0.05)); });
  }

  // ---------- 3.4 the Virgin of Guadalupe: a mandorla of rays, four apparition scenes in the corners ----------
  {
    SC = 'guadalupe';
    // Miguel González, 1698, enconchado (about 100 × 70 cm): the Virgin standing, head bowed to her right, hands joined,
    // her starry mantle falling in a long triangle; a crescent moon and an angel with spread wings at her feet; a
    // mandorla of golden rays; four oval scenes of the apparitions to Juan Diego in the corners, flowers between;
    // flecks of mother-of-pearl set into the paint
    const X = ST.guadalupe, pan = easel(root, X, { w: 3, h: 4.2, name: "패널(나무 위의 유화와 자개 상감)" });
    const pg = A('guadalupe', W(95).title, `${W(95).artist} · ${W(95).date.split('.')[0]}`);
    sil(pg, pan, [[0.36, 0.2], [0.64, 0.2], [0.6, 0.5], [0.57, 0.68], [0.53, 0.77], [0.47, 0.77], [0.43, 0.68], [0.4, 0.5]], { pal: 'dark', name: "별이 총총한 청록색 망토", lift: 0.06 });
    sil(pg, pan, [[0.44, 0.22], [0.56, 0.22], [0.54, 0.6], [0.46, 0.6]], { pal: 'base', name: "금빛 꽃무늬의 장밋빛 옷", lift: 0.09 });
    sil(pg, pan, circ([0.51, 0.73], 0.035, 0.03, 12), { pal: 'base', name: "오른쪽으로 숙인 그녀의 얼굴", lift: 0.1 });
    sil(pg, pan, [[0.49, 0.5], [0.52, 0.5], [0.51, 0.6]], { pal: 'paper', name: "모아 쥔 기도하는 손", lift: 0.13 });
    sil(pg, pan, [...circ([0.5, 0.21], 0.1, 0.05, 12, Math.PI, TAU), [0.58, 0.19], ...circ([0.5, 0.2], 0.08, 0.03, 10, 0, -Math.PI).slice(1, -1), [0.42, 0.19]], { pal: 'ink', name: "초승달", lift: 0.07 });
    fig(pg, pan, [0.5, 0.06], 0.12, { pal: 'paper', name: "달과 그녀의 망토를 받쳐 든 천사", lift: 0.08, extra: [[[-0.1, 0.7], [-0.9, 1.0], [-0.8, 0.6]], [[0.1, 0.7], [0.9, 1.0], [0.8, 0.6]]] });
    let sd = 3; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) disc(pg, pan, [0.06 + 0.88 * rn(), 0.04 + 0.92 * rn()], 0.012, { pal: 'paper', name: "자개 상감(엔콘차도)", lift: 0.05, d: 0.01 });
    const mg = A('mandorla', "만돌라", "그녀를 둘러싼 빛의 몸: 사방으로 뻗은 광선");
    ring(mg, pan, [0.5, 0.5], 0.18, 0.33, { pal: 'red', name: "만돌라", r: 0.022, lift: 0.12 }, 24);
    for (let i = 0; i < 28; i++) { const a = TAU * i / 28; guide(mg, pan, [0.5 + 0.19 * Math.cos(a), 0.5 + 0.35 * Math.sin(a)], [0.5 + (i % 2 ? 0.23 : 0.26) * Math.cos(a), 0.5 + (i % 2 ? 0.41 : 0.45) * Math.sin(a)], { pal: 'red', name: "빛줄기", r: 0.012, lift: 0.12 }); }
    const sg = A('scenes', "발현", "네 귀퉁이 장면에 담은 후안 디에고의 이야기");
    const SC4 = ["테페야크 언덕에서 성모를 만나는 후안 디에고", "성모가 그에게 다시 나타남", "그녀가 그에게 장미를 모아 오라고 시킴", "주교 앞에서 망토를 펼치니 그녀의 모습이 나타남"];
    const sc = [[0.14, 0.86], [0.86, 0.86], [0.14, 0.14], [0.86, 0.14]].map(([u, v], i) => { const g = new THREE.Group(); sg.add(g); sil(g, pan, circ([u, v], 0.11, 0.08, 16), { pal: 'blue', name: SC4[i], lift: 0.04 }); fig(g, pan, [u - 0.04, v - 0.06], 0.1, { pose: 'kneel', pal: 'paper', name: "후안 디에고", lift: 0.08 }); fig(g, pan, [u + 0.04, v - 0.06], 0.12, { pal: i === 3 ? 'ink' : 'paper', name: i === 3 ? "수마라가 주교" : "나타나는 성모", lift: 0.08 }); g.children.forEach(m => m.userData.home = null); return g; });
    labels.push(mark('mandorla', () => pan.P(0.5, 1.02, 0.3)), mark('apparitions', () => pan.P(1.08, 0.88, 0.2), 'axis'));
    ups.push(s => { const u = M.U(s, 'guadalupe'); sc.forEach((g, i) => { const k = smooth(0.08 + 0.18 * i, 0.16 + 0.18 * i, u) * (1 - smooth(0.93, 0.99, u)); g.visible = k > 0.02; g.position.z = 0.3 * (1 - k); }); });
  }

  // ---------- 3.4 a casta painting: a family, and the label that names the mixture ----------
  {
    SC = 'casta';
    // attributed to Juan Rodríguez Juárez, c. 1715, about 81 × 105 cm: the Spanish father at the left in a European coat,
    // the Indigenous mother at the right in a huipil, their mestizo child between them; an interior opening onto a
    // landscape behind; the inscription naming the mixture lettered across the canvas
    const X = ST.casta, pan = easel(root, X, { w: 3.4, h: 2.8, name: "캔버스(캔버스에 유채)" });
    const pg = A('casta', W(97).title, `${W(97).artist} · ${W(97).date}`);
    cell(pg, pan, [0.4, 0.3, 0.98, 0.8], { pal: 'base', tone: 'lo', name: "방 너머로 보이는 풍경", lift: 0.03, d: 0.01 });
    sil(pg, pan, [[0.4, 0.3], [0.55, 0.42], [0.7, 0.38], [0.85, 0.48], [0.98, 0.42], [0.98, 0.3]], { pal: 'paper', tone: 'mid', name: "언덕", lift: 0.05, d: 0.01 });
    fig(pg, pan, [0.22, 0.03], 0.75, { w: 1.15, pal: 'ink', name: "유럽식 외투, 크라바트, 가발 차림의 스페인인 아버지", lift: 0.07, extra: [[[0.08, 0.6], [0.35, 0.5], [0.35, 0.46], [0.08, 0.54]]] });
    fig(pg, pan, [0.76, 0.03], 0.7, { w: 1.4, pal: 'dark', name: "수놓은 우이필을 입은 원주민 어머니", lift: 0.07 });
    cell(pg, pan, [0.67, 0.28, 0.85, 0.48], { pal: 'paper', name: "우이필의 수놓은 자수 판", lift: 0.12 });
    fig(pg, pan, [0.49, 0.03], 0.4, { pal: 'base', name: "그들의 자식: 메스티소", lift: 0.09 });
    const lg = A('label', "꼬리표", "부모와 아이의 범주를 밝히는 글귀");
    cell(lg, pan, [0.1, 0.85, 0.9, 0.95], { pal: 'blue', name: "글귀: “De Español y de India, produce Mestizo”", lift: 0.05 });
    const fg = A('family', "가족의 삼각형", "아버지, 어머니, 아이: 이상화된 질서 있는 가족");
    const tri = outline(fg, pan, [[0.22, 0.7], [0.76, 0.65], [0.49, 0.38]], { pal: 'red', name: "가족의 삼각형", r: 0.025, lift: 0.16 });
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
    const sg = A('series', `${n}점의 연작`, `그림 여섯 점, ${M.HOGARTH.prints}부터 판화로 새겨 판매`);
    const small = Array.from({ length: n }, (_, i) => { const p = panel(sg, { at: [X - 3.75 + i * 1.5, 3.2, -1.6], w: 1.3, h: 1, name: `장면 ${i + 1}` }); p.group.updateMatrixWorld(true); [0.25, 0.5, 0.75].forEach(u => fig(sg, p, [u + 0.05 * Math.sin(i + u * 9), 0.08], 0.5 + 0.1 * ((i + u * 4) % 2), { w: 1.2, pal: 'dark', name: `장면 ${i + 1}: ${["혼인 계약", "티타테트", "검사", "화장", "목욕탕", "부인의 죽음"][i]}`, lift: 0.04, d: 0.02 })); return p; });
    const hl = Array.from({ length: 4 }, () => rod(sg, { r: 0.04, pal: 'red', name: "장면별로 보는 이야기" }));
    const pan = easel(root, X, { w: 3.6, h: 2.8, z: 0.6, name: "티타테트(캔버스에 유채)" });
    const tg = A('tete', "티타테트", "다음 날 아침: 남편과 아내, 각자 다른 곳을 본다");
    sil(tg, pan, [[0.62, 0.3], [0.98, 0.3], [0.98, 0.95], [0.62, 0.95], [0.62, 0.85], [0.8, 0.85], [0.8, 0.85]], { pal: 'base', tone: 'lo', name: "아치 너머로 보이는 안쪽 방", lift: 0.02, d: 0.01 });
    for (const u of [0.68, 0.76, 0.84, 0.92]) cell(tg, pan, [u - 0.012, 0.32, u + 0.012, 0.85], { pal: 'paper', name: "안쪽 방의 기둥", lift: 0.04 });
    fig(tg, pan, [0.87, 0.32], 0.26, { pal: 'dark', name: "쓰러진 의자들 사이에서 하품하는 하인", lift: 0.06 });
    cell(tg, pan, [0.22, 0.5, 0.56, 0.58], { pal: 'dark', name: "장식품과 시계로 빽빽한 벽난로 선반", lift: 0.04 });
    cell(tg, pan, [0.3, 0.62, 0.48, 0.9], { pal: 'base', name: "벽난로 위, 폐허 속 큐피드를 그린 그림", lift: 0.04 });
    fig(tg, pan, [0.46, 0.05], 0.42, { pose: 'sit', rot: -0.25, w: 1.2, pal: 'ink', name: "축 늘어진 젊은 자작, 주머니에 든 여자의 모자", lift: 0.08 });
    fig(tg, pan, [0.68, 0.05], 0.44, { pose: 'sit', flip: true, w: 1.3, pal: 'dark', name: "카드놀이를 한 밤이 지나 기지개를 켜는 그의 아내", lift: 0.08, extra: [[[0.08, 0.6], [0.3, 0.85], [0.26, 0.88], [0.04, 0.66]]] });
    sil(tg, pan, circ([0.4, 0.06], 0.035, 0.025, 10), { pal: 'dark', name: "모자 냄새를 맡는 개", lift: 0.1 });
    sil(tg, pan, [[0.28, 0.04], [0.36, 0.08], [0.355, 0.09], [0.275, 0.05]], { pal: 'ink', name: "바닥에 부러진 그의 칼", lift: 0.08 });
    const gz = [[[0.47, 0.4], [0.38, 0.6]], [[0.69, 0.43], [0.85, 0.62]]].map(([a, b]) => guide(tg, pan, a, b, { pal: 'red', name: "서로에게서 돌아선 시선", r: 0.02, lift: 0.16 }));
    const stg = A('steward', "집사", "갚지 못한 청구서 뭉치를 들고 절망에 빠져 손을 들며 떠난다");
    fig(stg, pan, [0.12, 0.05], 0.6, { lean: -0.15, pal: 'blue', name: "갚지 못한 청구서를 든 집사", lift: 0.07, extra: [[[0.06, 0.75], [0.25, 0.95], [0.21, 0.98], [0.02, 0.8]]] });
    labels.push(mark("남편 · 아내", () => pan.P(0.58, 0.97, 0.3)), mark('steward', () => pan.P(0.14, 0.72, 0.3), 'axis'), mark("연작", () => V(X, 4.5, -1.6), 'axis'));
    ups.push(s => { const f = Math.min(n - 1, Math.floor(n * smooth(0.02, 0.8, M.U(s, 'hogarth')))), p = small[f], c = [[0, 0], [1, 0], [1, 1], [0, 1]]; hl.forEach((r, k) => setRod(r, p.P(...c[k], 0.1), p.P(...c[(k + 1) % 4], 0.1))); });
  }

  // ---------- 3.5 the Arnolfini Portrait: several vanishing points, a mirror that shows two more people ----------
  {
    SC = 'arnolfini';
    // National Gallery, London, about 82 × 60 cm: Giovanni Arnolfini at the left in a huge black hat and fur-trimmed cloak,
    // his right hand raised; his wife at the right in a green dress gathered up before her, a white headdress; the window
    // at the left with oranges on the sill and chest; the bed with red hangings at the right; a brass chandelier with one
    // candle lit; the convex mirror on the back wall, the signature above it; a little dog, and pattens on the floor
    const X = ST.arnolfini, pan = easel(root, X, { w: 2.6, h: 3.6, z: -1.2, name: "패널(나무에 유채)" });
    const pg = A('arnolfini', W(68).title, `${W(68).artist} · ${W(68).date}`);
    sil(pg, pan, [[0, 0], [1, 0], [0.82, 0.35], [0.12, 0.38]], { pal: 'base', tone: 'mid', name: "멀어지는 마룻바닥", lift: 0.02, d: 0.01 });
    cell(pg, pan, [0.0, 0.5, 0.12, 0.95], { pal: 'paper', name: "덧문이 열린 창", lift: 0.04 });
    cell(pg, pan, [0.02, 0.38, 0.14, 0.46], { pal: 'dark', name: "창 아래의 궤, 그 위와 창턱에 놓인 오렌지(사치)", lift: 0.05 });
    sil(pg, pan, [[0.7, 0.08], [1, 0.05], [1, 0.95], [0.78, 0.92], [0.74, 0.6]], { pal: 'dark', tone: 'mid', name: "붉은 휘장을 두른 침대", lift: 0.04 });
    fig(pg, pan, [0.3, 0.06], 0.74, { w: 1.2, pal: 'ink', name: "손을 든 조반니 아르놀피니", lift: 0.08, extra: [[[0.1, 0.7], [0.22, 0.78], [0.2, 0.8], [0.08, 0.74]]] });
    sil(pg, pan, [[0.2, 0.76], [0.4, 0.76], [0.37, 0.86], [0.23, 0.86]], { pal: 'ink', name: "커다란 검은 밀짚모자", lift: 0.12 });
    fig(pg, pan, [0.63, 0.05], 0.68, { w: 1.7, lean: -0.05, pal: 'dark', name: "앞으로 걷어 올린 초록 드레스를 입은 그의 아내", lift: 0.08 });
    sil(pg, pan, circ([0.6, 0.68], 0.06, 0.035, 12), { pal: 'paper', name: "흰 머리 장식", lift: 0.12 });
    cell(pg, pan, [0.44, 0.03, 0.54, 0.1], { pal: 'dark', name: "작은 개(충실함, 또는 그냥 애완동물)", lift: 0.1 });
    cell(pg, pan, [0.06, 0.03, 0.14, 0.06], { pal: 'ink', name: "벗어 놓은 패튼(나무 덧신)", lift: 0.1 });
    sil(pg, pan, [[0.44, 0.88], [0.56, 0.88], [0.6, 0.96], [0.5, 0.92], [0.4, 0.96]], { pal: 'dark', name: "촛불 하나가 켜진 놋쇠 샹들리에", lift: 0.06 });
    const vg = A('perspective', "눈대중으로 만든 원근법", "선들이 한 점이 아니라 여러 점에서 만난다");
    const vps = [[0.5, 0.42], [0.47, 0.5], [0.54, 0.47]];
    [[[0, 0.02], 0], [[0.3, 0], 0], [[1, 0.05], 0], [[0, 0.95], 1], [[0.1, 0.62], 1], [[1, 0.98], 2], [[1, 0.8], 2]].forEach(([a, k]) => guide(vg, pan, a, vps[k], { pal: 'red', name: "직교선", r: 0.014, lift: 0.16 }));
    vps.forEach(p => pt(vg, pan, p, { name: "소실점", r: 0.04 }));
    const mg = A('mirror', "볼록 거울", "문간의 두 인물, 보는 이가 선 자리");
    part(mg, cyl(0.2, 0.05, 24).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "수난의 장면 열 개로 둘러싼 볼록 거울", pos: pan.P(0.5, 0.58, 0.12).toArray() });
    const wit = [-0.3, 0.3].map(dx => { const m = part(mg, cyl(0.2, 1.4, 16, 0.14), { pal: 'blue', name: "문간의 증인(거울에서만 보임)", pos: [X + dx, 1, 3] }); m.userData.home = null; return m; });
    const rays = [0, 1].map(() => rod(mg, { r: 0.018, pal: 'blue', name: "반사" }));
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
    const X = ST.mendoza, pan = easel(root, X, { w: 3, h: 4.2, name: "종이 쪽(잉크와 채색)" });
    const pg = A('page', "테노치티틀란의 건설", `${M.MENDOZA.founded}년: 호수의 바위 위 선인장에 앉은 독수리`);
    outline(pg, pan, [[0.1, 0.3], [0.9, 0.3], [0.9, 0.9], [0.1, 0.9]], { pal: 'blue', name: "섬 도시를 둘러싼 호수", r: 0.02, lift: 0.06 });
    sil(pg, pan, [[0.45, 0.47], [0.55, 0.47], [0.53, 0.52], [0.47, 0.52]], { pal: 'dark', name: "바위(문자 테틀)", lift: 0.06 });
    for (const [u, v, r] of [[0.5, 0.56, 0.035], [0.46, 0.6, 0.03], [0.54, 0.6, 0.03]]) disc(pg, pan, [u, v], r * 0.6, { pal: 'base', name: "노팔 선인장 잎(테노치틀리)", lift: 0.08 });
    sil(pg, pan, [[0.45, 0.63], [0.5, 0.62], [0.56, 0.66], [0.6, 0.72], [0.53, 0.69], [0.52, 0.73], [0.48, 0.7], [0.4, 0.72], [0.44, 0.66]], { pal: 'ink', name: "선인장 위에 날개를 펼친 독수리", lift: 0.1 });
    disc(pg, pan, [0.5, 0.41], 0.04, { pal: 'paper', name: "방패와 화살(전쟁, 정복)", lift: 0.07 });
    const fd = [[0.25, 0.4], [0.2, 0.52], [0.25, 0.64], [0.35, 0.74], [0.65, 0.74], [0.75, 0.64], [0.8, 0.52], [0.75, 0.4], [0.35, 0.33], [0.65, 0.33]];
    fd.slice(0, M.MENDOZA.founders).forEach(([u, v], i) => { cell(pg, pan, [u - 0.035, v - 0.035, u + 0.035, v - 0.025], { pal: 'base', name: "갈대 돗자리(권위의 자리)", lift: 0.05 }); fig(pg, pan, [u, v - 0.025], 0.07, { pose: 'sit', flip: u > 0.5, w: 1.2, pal: i === 1 ? 'ink' : 'dark', name: i === 1 ? "건설자들의 지도자 테노치" : "건설자 중 한 명", lift: 0.06 }); });
    sil(pg, pan, [[0.6, 0.45], [0.68, 0.45], [0.68, 0.55], [0.6, 0.55]], { pal: 'base', name: "해골 선반(촘판틀리)", lift: 0.05 });
    for (let k = 0; k < 3; k++) guide(pg, pan, [0.6, 0.47 + 0.035 * k], [0.68, 0.47 + 0.035 * k], { pal: 'ink', name: "해골 선반(촘판틀리)", r: 0.008, lift: 0.1 });
    cell(pg, pan, [0.1, 0.12, 0.9, 0.27], { pal: 'base', tone: 'lo', name: "아래: 최초의 정복들", lift: 0.04, d: 0.01 });
    for (const [u, fl] of [[0.3, false], [0.7, true]]) { fig(pg, pan, [u - 0.06, 0.13], 0.12, { flip: fl, lean: 0.2, pal: 'dark', name: "방패와 곤봉을 든 메히카 전사", lift: 0.07 }); fig(pg, pan, [u + 0.02, 0.13], 0.07, { pose: 'kneel', pal: 'base', name: "패배한 적", lift: 0.07 }); sil(pg, pan, [[u + 0.06, 0.14], [u + 0.13, 0.15], [u + 0.12, 0.2], [u + 0.08, 0.21]], { pal: 'ink', name: u < 0.5 ? "콜우아칸: 불타며 무너지는 신전" : "테나유카: 불타며 무너지는 신전", lift: 0.07 }); }
    const cg = A('canals', "운하", "도시를 가로질러 네 구역으로 나누는 물길");
    guide(cg, pan, [0.12, 0.31], [0.88, 0.88], { pal: 'blue', name: "운하", r: 0.02, lift: 0.08 }); guide(cg, pan, [0.12, 0.88], [0.88, 0.31], { pal: 'blue', name: "운하", r: 0.02, lift: 0.08 });
    const yg = A('years', `${M.MENDOZA.years}개의 해 표지`, "테두리가 건국자의 통치 햇수를 센다");
    const N = M.MENDOZA.years, side = [17, 9, 17, 8], pos = [];
    for (let i = 0; i < side[0]; i++) pos.push([0.05, 0.95 - 0.9 * i / (side[0] - 1)]);
    for (let i = 1; i <= side[1]; i++) pos.push([0.05 + 0.9 * i / (side[1] + 1), 0.05]);
    for (let i = 0; i < side[2]; i++) pos.push([0.95, 0.05 + 0.9 * i / (side[2] - 1)]);
    for (let i = 1; i <= side[3]; i++) pos.push([0.95 - 0.9 * i / (side[3] + 1), 0.95]);
    pos.forEach(([u, v]) => cell(pg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'base', name: "연도 기호" }));
    const ys = pos.map(([u, v]) => { const m = cell(yg, pan, [u - 0.035, v - 0.022, u + 0.035, v + 0.022], { pal: 'red', name: "연도 기호(센 것)", lift: 0.06 }); m.userData.home = null; return m; });
    let y = 0;
    labels.push(mark("선인장 위의 독수리", () => pan.P(0.5, 0.78, 0.3)), { ...mark('', () => pan.P(0.5, -0.06, 0.2), 'board'), text: () => `${N}년 중 ${y}년` });
    ups.push(s => { const u = M.U(s, 'mendoza'); y = M.mendozaYears(u); const o = 1 - smooth(0.93, 0.99, u); ys.forEach((m, i) => grow(m, i < y ? o : 0)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
