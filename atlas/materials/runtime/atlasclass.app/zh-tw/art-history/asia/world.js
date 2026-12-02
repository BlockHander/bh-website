// The figure for South, East, and Southeast Asia, 300 BCE–1980 CE: one scene per page along +x, the camera flying
// between them. Colour code. The cover (the region): each work rises, red, at its site when the clock reaches its date.
// On every other page red is the work's one idea and blue the thing set against it: the crown's tree-shaped uprights
// red, its antlers blue; the vases' dated inscriptions red, the cobalt dragons blue; Sin Sukju's rank badge red, the
// triangle of his seated body blue; Korin's red plum red, the stream blue; the Great Wave red, Mount Fuji blue; the
// pilgrim walking round Sanchi red, its gateways blue; the soldier assembled from parts red; Lady Dai and her soul red,
// the bi disc blue; Todai-ji's Buddha red, the Nio guardians blue; Lakshmana's sanctum tower red, its corner shrines
// blue; Fan Kuan's travelers red, the mountain blue; Shiva red, his ring of fire blue; the burning palace red, the
// riders leaving blue; the Forbidden City's axis red, its moat blue; Mao red, the copies blue; Longmen's Buddha red, its
// guardians blue; the Borobudur pilgrim red, the 72 stupas blue; Angkor Wat's five towers red, its moat blue; the
// book Jahangir hands the shaikh red, the kings blue; the Taj Mahal's tomb red, the garden's water blue; the Ryoan-ji
// rock hidden from the seat red, the lines of sight blue. Every loop closes on its scene's run.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { part, box, cyl, shadeMat, liveTube, lines, TONE, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, pyramid, walls, panel, guide, outline, patch, grow, vault, slab } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

// each scene's place along +x, from the room it needs
const ORDER = [['map', 0], ['crown', 60], ['vases', 18], ['sukju', 18], ['korin', 20], ['wave', 22], ['sanchi', 24], ['warriors', 28],
  ['dai', 26], ['todaiji', 26], ['lakshmana', 30], ['fankuan', 26], ['nataraja', 20], ['sanjo', 26], ['forbidden', 30], ['mao', 30],
  ['longmen', 26], ['borobudur', 32], ['angkor', 34], ['jahangir', 30], ['taj', 26], ['ryoanji', 36]];
export const ST = {}; { let x = 0; for (const [k, w] of ORDER) { x += w; ST[k] = x; } }
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V();

// where the cover map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = { map: { key: 'asia', x: ST.map, width: 46, crop: [64, 148, -12, 50] } };
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k], cosR, lonC, latC };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "陸地" }); };

// ---------- local helpers ----------
function turntable(root, X, { r = 1.6, name = "底座", z = 0 } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, z] });
  const g = new THREE.Group(); g.position.set(X, 0.2, z); root.add(g); return g;
}
// give a part its own material, so it can fade
const own = m => { m.material = m.material.clone(); m.material.transparent = true; return m; };
const alpha = (m, a) => { m.material.uniforms.uOpacity.value = a; m.visible = a > 0.01; };
// draw a guide from a toward b, a fraction t of the way
const drawTo = (g, a, b, t) => { g.visible = t > 0.01; if (g.visible) g.set(a, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); };
// a polyline of guides drawn to t ∈ [0, 1] along its length (a curve, a closed outline)
function polyGuide(parent, pan, pts, o) {
  const segs = pts.slice(1).map((p, i) => guide(parent, pan, pts[i], p, o));
  const L = segs.map((_, i) => Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0);
  return { segs, set(t) { let d = t * tot; segs.forEach((s, i) => { drawTo(s, pts[i], pts[i + 1], Math.min(Math.max(d / L[i], 0), 1)); d -= L[i]; }); } };
}
// many copies of one shape: put(x, y, z, s, sy) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a growing trail (a tube through the points so far)
function trail(parent, n, { pal = 'red', r = 0.035, name = "路徑" } = {}) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const q = Array.from({ length: n + 1 }, () => V());
  m.draw = (f, u) => { m.visible = u > 0.004; if (!m.visible) return; for (let i = 0; i <= n; i++) f(u * i / n, q[i]); geo.update(q); };
  m.visible = false; return m;
}
// a lotus-bud or curving tower: a lathe of a convex profile, `sides` faces (4 for a square tower)
function tower(parent, { at = [0, 0, 0], r = 0.5, h = 2, sides = 4, bulge = 0.25, pal = 'paper', tone = 'mid', name = "塔", ex = [0, 0.4, 0] } = {}) {
  const prof = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return new THREE.Vector2(Math.max(r * (1 - t) * (1 + bulge * Math.sin(Math.PI * t)), 0.001), h * t); });
  const m = part(parent, new THREE.LatheGeometry(prof, sides, Math.PI / 4), { pal, tone, name, pos: at, ex });
  part(parent, new THREE.SphereGeometry(r * 0.32, 16, 8).scale(1, 0.45, 1), { pal, tone, name: `${name}：頂冠圓盤(amalaka)`, pos: [at[0], at[1] + h, at[2]], ex });
  return m;
}
const disc = (r, n = 40) => Array.from({ length: n }, (_, i) => [Math.cos(TAU * i / n) * r, Math.sin(TAU * i / n) * r]);
// an ellipse on a panel, centred (u, v), radius ru across and rv up (in panel fractions)
const oval = (u, v, ru, rv, n = 28, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 < TAU ? n - 1 : n); return [u + ru * Math.cos(a), v + rv * Math.sin(a)]; });
// a smooth closed (or open) line through [u, v] points
const sm = (pts, n = 48, closed = true) => new THREE.CatmullRomCurve3(pts.map(([u, v]) => V(u, v, 0)), closed, 'centripetal').getPoints(n).map(p => [p.x, p.y]);
// a shape painted on a panel: the outline [[u, v], …] cut from a sheet and laid a little off its face (a figure, a hill, a
// field of colour). smooth: round the outline through its points. Placed in the panel's frame, then handed to `parent`.
function blob(parent, pan, pts, { pal = 'base', tone = 'mid', name = "面積", lift = 0.03, d = 0.03, smooth: s = false, hole } = {}) {
  const q = s ? sm(pts, s === true ? 48 : s) : pts, uv = ([u, v]) => new THREE.Vector2((u - 0.5) * pan.w, v * pan.h);
  const shape = new THREE.Shape(q.map(uv));
  if (hole) shape.holes.push(new THREE.Path(hole.map(uv)));
  const m = part(pan.group, new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 3 }), { pal, tone, name, pos: [0, 0, 0.03 + lift] });
  if (parent !== pan.group) { pan.group.updateWorldMatrix(true, false); parent.attach(m); m.userData.home = m.position.clone(); }
  return m;
}
// a static cylinder from point a to b (a limb, a pole, a branch)
function strut(parent, a, b, r, o = {}) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), m = part(parent, cyl(r, d.length(), 10, o.r2 ?? r), { tone: 'mid', ...o, pos: A.clone().add(B).multiplyScalar(0.5).toArray() });
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m;
}
// a hipped roof: a w × d eave rectangle rising h to a ridge along x (ridge 0: a pyramid roof); flat-shaded planes
function hipGeo(w, d, h, ridge = Math.max(w - d, 0)) {
  const a = w / 2, b = d / 2, r = ridge / 2, P = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-r, h, 0], [r, h, 0]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3));
  g.setIndex([3, 2, 5, 3, 5, 4, 1, 0, 4, 1, 4, 5, 2, 1, 5, 0, 3, 4, 0, 1, 2, 0, 2, 3]);
  const n = g.toNonIndexed(); n.computeVertexNormals(); return n;
}
// an East Asian roof: a thin eave slab and a hipped roof over it, (w × d) at the eave; double: a second, smaller tier above
function roof(parent, { at, w, d, h, ridge, pal = 'base', tone = 'mid', name = "屋頂", ex = [0, 0.4, 0], double = false, gap = 0.6 }) {
  const out = [part(parent, box(w, h * 0.08, d, 0.01), { pal, tone, name: `${name}:屋簷`, pos: [at[0], at[1] + h * 0.04, at[2]], ex }),
    part(parent, hipGeo(w, d, h, ridge), { pal, tone, name, pos: [at[0], at[1] + h * 0.08, at[2]], ex })];
  if (double) out.push(...roof(parent, { at: [at[0], at[1] + h * gap, at[2]], w: w * 0.8, d: d * 0.72, h: h * 0.9, ridge: ridge === undefined ? undefined : ridge * 0.8, pal, tone, name: `${name},上層`, ex: [ex[0], ex[1] + 0.3, ex[2]] }));
  return out;
}
// a solid of revolution from [[r, y], …] (bottom to top)
const lathe = (prof, seg = 40) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-3), y)), seg);
// a seated Buddha in meditation, s ≈ its height: crossed legs, robed body, head with the ushnisha, a hand raised or in the lap
function buddha(parent, { at = [0, 0, 0], s = 1, pal = 'paper', tone = 'mid', name = "佛像", mudra = 'abhaya', ex = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const o = (nm, e = ex) => ({ pal, tone, name: `${name}: ${nm}`, ex: e });
  part(g, new THREE.SphereGeometry(0.5 * s, 28, 14).scale(1, 0.3, 0.62), { ...o("雙腿以蓮花坐姿盤起"), pos: [0, 0.13 * s, 0.06 * s] });
  part(g, cyl(0.26 * s, 0.5 * s, 24, 0.3 * s).scale(1, 1, 0.66), { ...o("身穿僧袍"), pos: [0, 0.42 * s, 0] });
  part(g, new THREE.SphereGeometry(0.3 * s, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.32, 0.66), { ...o('shoulders'), pos: [0, 0.67 * s, 0] });
  part(g, cyl(0.06 * s, 0.08 * s, 12), { ...o("頸部,有三道褶紋"), pos: [0, 0.74 * s, 0] });
  part(g, new THREE.SphereGeometry(0.13 * s, 22, 14).scale(0.92, 1.08, 1), { ...o('head'), pos: [0, 0.88 * s, 0.01 * s] });
  part(g, new THREE.SphereGeometry(0.075 * s, 16, 10), { ...o("肉髻(智慧的頭頂隆起)"), pos: [0, 1.0 * s, 0] });
  for (const sx of [-1, 1]) part(g, box(0.035 * s, 0.14 * s, 0.05 * s, 0.01), { ...o("長耳垂"), pos: [sx * 0.125 * s, 0.84 * s, 0] });
  const sh = 0.29 * s, y = 0.64 * s;
  for (const sx of [-1, 1]) {
    const el = [sx * 0.33 * s, 0.36 * s, 0.1 * s]; strut(g, [sx * sh, y, 0], el, 0.065 * s, { ...o('arm'), r2: 0.075 * s });
    const raise = mudra === 'abhaya' && sx < 0, hand = raise ? [sx * 0.3 * s, 0.6 * s, 0.26 * s] : mudra === 'dhyana' ? [sx * 0.07 * s, 0.24 * s, 0.24 * s] : [sx * 0.36 * s, 0.2 * s, 0.32 * s];
    strut(g, el, hand, 0.05 * s, o('forearm'));
    part(g, box(raise ? 0.09 * s : 0.11 * s, raise ? 0.13 * s : 0.04 * s, raise ? 0.03 * s : 0.09 * s, 0.01), { ...o(raise ? "右手上舉:「無畏」(施無畏印,abhaya)" : mudra === 'dhyana' ? "雙手置於膝上:禪定" : "手放在膝上,掌心向外:施予"), pos: hand });
  }
  return g;
}
// a standing figure in the round, s its height, facing +z (a disciple, a bodhisattva, a king, a guardian): a robe that
// flares to the feet, a body, a head; kind adds what tells them apart (crown, armour, bare chest and raised fist)
function standing(parent, { at = [0, 0, 0], s = 1, rotY = 0, pal = 'paper', tone = 'mid', name = "人物", kind = 'monk', side = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.y = rotY; parent.add(g);
  const o = nm => ({ pal, tone, name: `${name}: ${nm}` });
  const wide = kind === 'guardian' || kind === 'king' ? 1.25 : 1;
  part(g, cyl(0.2 * s * wide, 0.52 * s, 20, 0.15 * s * wide).scale(1, 1, 0.75), { ...o(kind === 'guardian' ? "裙襬,向外飄起" : 'robe'), pos: [0, 0.26 * s, 0] });
  part(g, cyl(0.15 * s * wide, 0.3 * s, 20, 0.18 * s * wide).scale(1, 1, 0.65), { ...o(kind === 'king' ? 'armour' : kind === 'guardian' ? "裸露、肌肉結實的胸膛" : "上衣袍"), pos: [0, 0.67 * s, 0] });
  part(g, new THREE.SphereGeometry(0.085 * s, 18, 12).scale(0.95, 1.1, 1), { ...o('head'), pos: [0, 0.9 * s, 0] });
  if (kind === 'bodhisattva') part(g, cyl(0.06 * s, 0.12 * s, 12, 0.08 * s), { ...o('crown'), pos: [0, 1.02 * s, 0] });
  if (kind === 'king') { part(g, box(0.48 * s, 0.05 * s, 0.2 * s, 0.01), { ...o("肩甲"), pos: [0, 0.8 * s, 0] }); part(g, cyl(0.05 * s, 0.1 * s, 12, 0.07 * s), { ...o('helmet'), pos: [0, 1.01 * s, 0] });
    part(g, new THREE.SphereGeometry(0.16 * s, 14, 8).scale(1.4, 0.45, 1), { ...o("腳下踩著的惡魔"), pos: [0, 0.02 * s, 0.05 * s] }); }
  if (kind === 'guardian') strut(g, [-0.2 * s, 0.6 * s, 0.05 * s], [0.26 * s, 0.45 * s, 0.25 * s], 0.012 * s, { pal, name: `${name}:飄揚的披巾` });
  // arms: monks and bodhisattvas hold them close; a king a hand on the hip; a guardian one fist raised, the other down
  for (const sx of [-1, 1]) {
    const shp = [sx * 0.16 * s * wide, 0.8 * s, 0], up = kind === 'guardian' && sx === side;
    const el = up ? [sx * 0.3 * s, 0.92 * s, 0.05 * s] : [sx * 0.2 * s * wide, 0.6 * s, 0.05 * s], hd = up ? [sx * 0.3 * s, 1.08 * s, 0.1 * s] : kind === 'king' && sx === side ? [sx * 0.1 * s, 0.52 * s, 0.1 * s] : [sx * 0.08 * s, 0.55 * s, 0.14 * s];
    strut(g, shp, el, 0.04 * s, o('arm')); strut(g, el, hd, 0.035 * s, o('forearm'));
    part(g, new THREE.SphereGeometry(0.035 * s * (up ? 1.4 : 1), 10, 8), { ...o(up ? "拳頭,高舉" : 'hand'), pos: hd });
  }
  return g;
}
// clip a polygon to the strip x0 ≤ x ≤ x1 (Sutherland–Hodgman): a shape spanning a folding screen, cut panel by panel
function clipX(poly, x0, x1) {
  const cut = (pts, inside, at) => { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = inside(p), b = inside(q); if (a) out.push(p); if (a !== b) out.push(at(p, q)); }); return out; };
  const at = x => (p, q) => [x, p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])];
  return cut(cut(poly, p => p[0] >= x0, at(x0)), p => p[0] <= x1, at(x1));
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's 21 works, each rising at its site when the clock reaches its date ----------
  {
    const map = mapOf(root, 'map');
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title.replace(/ \(.*/, ''), sub: `${w.place || w.culture || w.artist} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: 'red', name: w.title, s: 2.6 }) };
    });
    let year = M.MAP.from;
    // label offsets (world units) where pins crowd: Kyoto, Agra, the Wei valley
    const NUDGE = { 203: [0.2, -1.2], 207: [1.5, 0.1], 210: [-1.5, 0.4], 211: [1.0, 0.3], 197: [0.3, 1.2], 208: [-1.2, -0.3], 209: [1.3, -0.4], 193: [0.9, 0.5], 201: [-1.1, 0.1], 195: [0.6, -0.6], 200: [1.3, 0.5], 206: [0.9, 0], 205: [-1.1, -0.4], 196: [0.9, 0.4], 194: [-1.2, 0], 212: [1.1, 0.3] };
    labels.push(...pins.map(({ n, w }) => mark(`${n}`, () => year >= w.y[0] ? map.P(...M.SITE[n], 0.9).add(V(...(NUDGE[n] ? [NUDGE[n][0], 0, NUDGE[n][1]] : [0, 0, -0.6]))) : null, 'axis')),
      { ...mark('', () => map.P(68, -6, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 40, p.w.y[0] + 40, year));
      map.flush();
    });
  }

  // ---------- 8.1 the Silla crown: a gold band, three tree-shaped uprights, two antlers, jades and spangles hung all over ----------
  {
    // 1 unit = 10 cm: the band about 17 cm across, the whole 27.3 cm high (model.js); the long pendants hang below the band
    const H = M.CROWN.cm / 10, R = 0.85, BH = 0.32, polar = (a, r = R) => [r * Math.sin(a), r * Math.cos(a)];
    const g0 = turntable(root, ST.crown, { r: 1.5 }), Y0 = 1.7;
    part(root, cyl(0.1, Y0 - 0.2, 16), { pal: 'base', tone: 'lo', name: "博物館展台", pos: [ST.crown, 0.2 + (Y0 - 0.2) / 2, 0] });
    const bg = asm('band', g0, { title: "頭帶", sub: "金片，沖壓並掛上葉片" });
    const dbl = m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; return m; };
    dbl(part(bg, new THREE.CylinderGeometry(R, R, BH, 64, 1, true), { pal: 'paper', tone: 'mid', name: "金頭帶", pos: [0, BH / 2, 0] }));
    for (const y of [0.02, BH - 0.02]) part(bg, new THREE.TorusGeometry(R, 0.018, 6, 64).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "冠帶上的壓點邊飾", pos: [0, y, 0] });
    // spangles: small gold discs on twisted wire, all over band and uprights, so the crown trembled and glittered
    const spg = swarm(bg, cyl(0.045, 0.012, 12).rotateX(Math.PI / 2), 220, { pal: 'paper', tone: 'lo', name: "繞在扭絞金屬絲上的金箔飾片" });
    spg.begin();
    for (let i = 0; i < 40; i++) { const [x, z] = polar(TAU * i / 40 + 0.08, R + 0.03); spg.put(x, BH / 2, z); }
    const tg = asm('trees', g0, { title: `${M.CROWN.trees} 根樹形直立飾`, sub: "三層枝條,位於正面與兩側" });
    const ag = asm('antlers', g0, { title: `${M.CROWN.antlers} 根鹿角形直立飾`, sub: "位於後方" });
    const jg = asm('jades', g0, { title: "逗號形玉(曲玉，gogok)", sub: "從直立飾和頭帶上垂掛" });
    const jadeGeo = new THREE.TorusGeometry(0.055, 0.032, 8, 12, Math.PI * 1.3);
    const jade = (p, x, y, z, a = 0) => part(p, jadeGeo, { pal: 'dark', tone: 'mid', name: "逗號形玉(曲玉，gogok)", pos: [x, y, z], rot: [0, a, 2.2], ex: [x * 0.4, 0, z * 0.4] });
    // a flat gold strip from (x0, y0) to (x1, y1) in an upright's own plane
    const strip = (p, x0, y0, x1, y1, w, pal, name) => { const L = Math.hypot(x1 - x0, y1 - y0); return part(p, box(w, L + w, 0.025, 0.008), { pal, tone: 'hi', name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rot: [0, 0, -Math.atan2(x1 - x0, y1 - y0)], ex: [0, 0.5, 0] }); };
    const bud = (p, x, y, pal, name) => part(p, cyl(0.07, 0.025, 16).rotateX(Math.PI / 2), { pal, tone: 'hi', name, pos: [x, y, 0], ex: [0, 0.5, 0] });
    // the trees: a stem with three tiers of branches angled up and turned straight, each ending in a bud (the 出 shape)
    const TH = H - BH - 0.05, tiers = [0.42, 0.95, 1.48];
    for (const a of [-1.05, 0, 1.05]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; tg.add(up);
      strip(up, 0, 0, 0, TH, 0.1, 'red', "直立的樹幹"); bud(up, 0, TH + 0.04, 'red', "頂端的花苞");
      for (const y of tiers) for (const sx of [-1, 1]) {
        strip(up, 0, y, sx * 0.24, y + 0.2, 0.07, 'red', "樹形直立飾的枝"); strip(up, sx * 0.24, y + 0.2, sx * 0.26, y + 0.46, 0.07, 'red', "樹形直立飾的枝");
        bud(up, sx * 0.26, y + 0.5, 'red', "枝條末端的花苞");
        spg.put(x + Math.cos(a) * sx * 0.27, BH + y + 0.08, z - Math.sin(a) * sx * 0.27);
      }
      for (const [k, y] of [[-1, 0.3], [1, 0.75], [-1, 1.25], [1, 1.7]]) jade(jg, x + Math.cos(a) * k * 0.13 + Math.sin(a) * 0.05, BH + y, z - Math.sin(a) * k * 0.13 + Math.cos(a) * 0.05, a);
    }
    // the antlers: a stem forking outward, tines up
    for (const a of [Math.PI - 0.6, Math.PI + 0.6]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; ag.add(up);
      const s = a < Math.PI ? 1 : -1;
      strip(up, 0, 0, s * 0.12, 1.2, 0.1, 'blue', "鹿角形直立飾");
      for (const [y, L, k] of [[0.3, 0.42, 1], [0.6, 0.36, -1], [0.85, 0.38, 1], [1.05, 0.3, -1]]) { const x0 = s * 0.12 * y / 1.2; strip(up, x0, y, x0 + k * s * L * 0.55, y + L, 0.06, 'blue', "鹿角的叉"); bud(up, x0 + k * s * L * 0.55, y + L + 0.02, 'blue', "叉角的尖端"); }
      jade(jg, x + Math.sin(a) * 0.06, BH + 0.5, z + Math.cos(a) * 0.06, a);
    }
    // jades round the band, and the two long pendants at each temple: chains of leaf spangles ending in a jade
    for (let i = 0; i < 14; i++) { const [x, z] = polar(TAU * i / 14 + 0.22, R + 0.05); jade(jg, x, BH * 0.45, z, TAU * i / 14); }
    for (const a of [-TAU / 4, TAU / 4]) for (const k of [-1, 1]) {
      const [x, z] = polar(a + k * 0.18, R + 0.05), n = 8;
      for (let j = 0; j < n; j++) part(bg, new THREE.SphereGeometry(0.05, 10, 8).scale(0.7, 1.3, 0.35), { pal: 'paper', tone: 'mid', name: "垂飾:一串葉形飾片", pos: [x, -0.08 - 0.15 * j, z], rot: [0, a, 0] });
      jade(jg, x, -0.08 - 0.15 * n, z, a);
    }
    spg.end();
    g0.position.y = Y0;
    labels.push(mark('tree', () => V(ST.crown, Y0 + H + 0.45, 0.9)), mark('antlers', () => V(ST.crown - 1.7, Y0 + 1.5, -0.5), 'axis'), mark('pendants', () => V(ST.crown + 1.5, Y0 - 0.9, 0.3), 'axis'));
    ups.push(s => { g0.rotation.y = M.turn(s, 'crown'); });
  }

  // ---------- 8.1 the David Vases: a pair, a cobalt dragon round each body, a dated inscription on each neck ----------
  {
    // 1 unit = 20 cm (about 63.5 cm high, model.js): a slender baluster on a foot, a tall neck flaring to the mouth,
    // elephant-head handles (their rings now lost); painted in bands, foot to mouth: lotus panels, waves, the dragon,
    // a peony scroll on the shoulder, phoenixes and the inscription on the neck, plantain leaves at the mouth
    const S = M.VASES.cm / 20, prof = [[0.36, 0], [0.38, 0.06], [0.33, 0.12], [0.42, 0.3], [0.54, 0.62], [0.6, 0.95], [0.59, 1.25], [0.5, 1.6], [0.32, 1.92],
      [0.22, 2.12], [0.2, 2.4], [0.23, 2.72], [0.3, 2.98], [0.37, S], [0.33, S], [0.27, 3.0]].map(([r, y]) => [r, y * S / 3.175]);
    const radAt = y => { for (let i = 1; i < 14; i++) if (y <= prof[i][1]) { const a = prof[i - 1], b = prof[i], t = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } return prof[13][0]; };
    const dg = asm('dragons', root, { title: "雲間的龍", sub: "以鈷料畫在釉下" });
    const ig = asm('inscription', root, { title: "題銘", sub: `年代皆為 ${M.VASES.year}` });
    // a band's rim: a thin ring standing proud of the glaze at height y
    const rim = (p, y, name = "各帶之間的邊界線") => part(p, new THREE.TorusGeometry(radAt(y) + 0.008, 0.012, 6, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name, pos: [0, y, 0] });
    const pair = [-1, 1].map(sx => {
      const g0 = turntable(root, ST.vases + sx * 1.6, { r: 0.95 }), vg = asm(`vase${sx > 0 ? 'R' : 'L'}`, g0, { title: `大維德瓶之一`, sub: `${work(204).medium} · 約 ${M.VASES.cm} cm` });
      part(vg, lathe(prof, 56), { pal: 'paper', tone: 'mid', name: "白瓷瓶" });
      for (const y of [0.5, 0.64, 1.58, 1.92, 2.62]) rim(vg, y);
      // lotus panels round the foot, plantain leaves round the mouth: small pointed tabs
      for (let i = 0; i < 12; i++) { const a = TAU * i / 12, r = radAt(0.32) + 0.012; part(vg, new THREE.CircleGeometry(0.1, 3).scale(0.9, 1.5, 1), { pal: 'dark', tone: 'lo', name: "繞著底部的蓮花紋飾面", pos: [r * Math.sin(a), 0.3, r * Math.cos(a)], rot: [-0.25, a, Math.PI / 2] }); }
      for (let i = 0; i < 10; i++) { const a = TAU * i / 10 + 0.3, y = 2.92, r = radAt(y) + 0.012; part(vg, new THREE.CircleGeometry(0.07, 3).scale(0.8, 1.9, 1), { pal: 'dark', tone: 'lo', name: "繞著口緣的蕉葉紋", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0.35, a, Math.PI / 2] }); }
      // waves below, peony scroll above, phoenixes on the neck: low beads of cobalt
      for (const [y, n, nm] of [[0.56, 26, "波浪紋帶"], [1.75, 22, "肩部的牡丹卷草紋"], [2.32, 12, "頸部的雲間鳳凰"]]) for (let i = 0; i < n; i++) { const a = TAU * i / n, r = radAt(y) + 0.01; part(vg, new THREE.SphereGeometry(0.026, 8, 6).scale(1.6, 0.8, 0.5), { pal: 'dark', tone: 'faint', name: nm, pos: [r * Math.sin(a), y + 0.03 * Math.sin(5 * a), r * Math.cos(a)], rot: [0, a, 0] }); }
      // the handles: an elephant's head on each side of the neck, trunk curling down
      for (const hx of [-1, 1]) {
        const y = 2.48, r = radAt(y);
        part(vg, new THREE.SphereGeometry(0.1, 14, 10).scale(0.9, 1, 1.1), { pal: 'paper', tone: 'mid', name: "把手:象頭", pos: [hx * (r + 0.06), y, 0] });
        part(vg, new THREE.TorusGeometry(0.07, 0.025, 8, 14, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "象鼻(原本穿著一個環)", pos: [hx * (r + 0.13), y - 0.08, 0], rot: [0, Math.PI / 2, hx > 0 ? -1.4 : 1.4] });
        for (const ez of [-1, 1]) part(vg, box(0.03, 0.12, 0.1, 0.01), { pal: 'paper', tone: 'mid', name: "象耳", pos: [hx * (r + 0.02), y + 0.02, ez * 0.08] });
      }
      // the dragon: a body winding once and a half round the vase, rising and falling, head, legs and clouds
      const dgp = new THREE.Group(); dg.add(dgp);
      const y0 = 0.7, y1 = 1.5, pts = Array.from({ length: 60 }, (_, i) => { const t = i / 59, a = sx * (-1.1 + 1.45 * TAU * t), y = y0 + (y1 - y0) * (0.5 + 0.42 * Math.sin(3.4 * Math.PI * t)), r = radAt(y) + 0.025; return V(r * Math.sin(a), y, r * Math.cos(a)); });
      part(dgp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.06, 8).scale(1, 1, 1), { pal: 'blue', tone: 'hi', name: "龍身,有鱗(釉下鈷藍)" });
      const hd = pts[59]; part(dgp, new THREE.SphereGeometry(0.09, 12, 10).scale(1.4, 1, 0.8), { pal: 'blue', tone: 'hi', name: "龍頭,有角,張口", pos: hd.toArray(), rot: [0, Math.atan2(hd.x, hd.z), 0] });
      for (const t of [0.18, 0.3, 0.62, 0.74]) { const p = pts[Math.round(59 * t)], n = V(p.x, 0, p.z).normalize(); strut(dgp, p.toArray(), p.clone().add(V(0, -0.14, 0)).addScaledVector(n, 0.02).toArray(), 0.022, { pal: 'blue', tone: 'hi', name: "四爪的龍腿" }); }
      for (let i = 0; i < 9; i++) { const a = sx * (0.9 + TAU * i / 9), y = y0 + (i % 3) * 0.3 + 0.05, r = radAt(y) + 0.015; part(dgp, new THREE.SphereGeometry(0.06, 10, 6).scale(1.4, 0.7, 0.4), { pal: 'blue', tone: 'mid', name: "雲", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0, a, 0] }); }
      // the inscription: a vertical panel on the neck, between the handles
      const igp = new THREE.Group(); ig.add(igp); const yi = 2.2, ri = radAt(yi) + 0.02;
      part(igp, box(0.17, 0.42, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "題銘區：獻者、道觀與年代", pos: [0, yi, ri] });
      return { g0, dgp, igp };
    });
    labels.push(mark("有年代的題銘", () => V(ST.vases, 3.75, 1.0)), mark('dragon', () => V(ST.vases + 2.9, 1.3, 0), 'axis'));
    ups.push(s => {
      const a = 0.9 * Math.sin(M.turn(s, 'vases'));
      for (const p of pair) { p.g0.rotation.y = -Math.sign(p.g0.position.x - ST.vases) * a; for (const g of [p.dgp, p.igp]) { g.position.copy(p.g0.position); g.rotation.y = p.g0.rotation.y; } }
    });
  }

  // ---------- 8.1 Sin Sukju: a hanging scroll; the seated official as a triangle, his rank badge at its heart ----------
  {
    // the hanging scroll, about 167 × 109.5 cm: the sitter fills it, full length on a draped chair, turned a little to his
    // right; gauze hat with wings, green robe of office, belt, badge, hands joined in the sleeves, feet on a footstool, a mat
    const X = ST.sukju, pan = panel(root, { at: [X, 0.2, 0], w: 2.6, h: 4.0, frame: 0.08, pal: 'board', name: "掛軸(絹本墨與色)" });
    part(root, cyl(0.05, 3.1, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "掛軸的軸桿", pos: [X, 0.16, 0.05] });
    const fg = asm('sitter', root, { title: "申叔舟，坐像", sub: "全身，穿官服，坐在椅子上" });
    blob(fg, pan, [[0.1, 0.0], [0.9, 0.0], [0.86, 0.09], [0.14, 0.09]], { pal: 'base', name: "有花紋的蓆子(地面)" });
    for (let k = 1; k < 8; k++) guide(fg, pan, [0.1 + 0.1 * k - 0.04, 0.005], [0.1 + 0.1 * k + 0.04, 0.085], { pal: 'dark', r: 0.008, name: "蓆子上的花紋" });
    blob(fg, pan, [[0.2, 0.62], [0.26, 0.62], [0.27, 0.8], [0.21, 0.8]], { pal: 'base', name: "椅背,蓋著椅帔" }); blob(fg, pan, [[0.74, 0.62], [0.8, 0.62], [0.79, 0.8], [0.73, 0.8]], { pal: 'base', name: "椅背,蓋著椅帔" });
    blob(fg, pan, [[0.2, 0.1], [0.24, 0.1], [0.24, 0.32], [0.2, 0.32]], { pal: 'base', name: "椅腳" }); blob(fg, pan, [[0.76, 0.1], [0.8, 0.1], [0.8, 0.32], [0.76, 0.32]], { pal: 'base', name: "椅腳" });
    blob(fg, pan, [[0.34, 0.07], [0.66, 0.07], [0.64, 0.12], [0.36, 0.12]], { pal: 'base', name: "腳凳" });
    // the robe: shoulders, great sleeves, the skirt spreading to the feet
    blob(fg, pan, [[0.45, 0.745], [0.55, 0.745], [0.66, 0.71], [0.72, 0.64], [0.75, 0.52], [0.73, 0.4], [0.7, 0.34], [0.74, 0.25], [0.76, 0.13], [0.6, 0.12], [0.5, 0.13], [0.4, 0.12], [0.24, 0.13], [0.26, 0.25], [0.3, 0.34], [0.27, 0.4], [0.25, 0.52], [0.28, 0.64], [0.34, 0.71]], { pal: 'dark', tone: 'mid', name: "綠色官服(團領,dallyeong)", smooth: 64 });
    for (const [a, b] of [[[0.36, 0.14], [0.37, 0.38]], [[0.64, 0.14], [0.63, 0.38]], [[0.44, 0.14], [0.45, 0.36]], [[0.56, 0.14], [0.55, 0.36]]]) guide(fg, pan, a, b, { pal: 'ink', r: 0.008, name: "官服的衣褶" });
    blob(fg, pan, sm([[0.37, 0.43], [0.5, 0.4], [0.63, 0.43], [0.62, 0.48], [0.5, 0.46], [0.38, 0.48]], 32), { pal: 'dark', name: "兩袖在手上相合", lift: 0.06 });
    blob(fg, pan, sm([[0.33, 0.53], [0.5, 0.505], [0.67, 0.53], [0.67, 0.555], [0.5, 0.53], [0.33, 0.555]], 32), { pal: 'ink', name: "品級腰帶(硬挺,從身體向外撐開)", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.72], [0.53, 0.72], [0.5, 0.68]], { pal: 'paper', name: "內衣的衣領", lift: 0.06 });
    // the head: face, beard, the hat of black gauze with its two flat wings
    blob(fg, pan, oval(0.495, 0.8, 0.055, 0.052), { pal: 'paper', tone: 'mid', name: "面", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.765], [0.52, 0.765], [0.5, 0.735]], { pal: 'dark', name: "鬍鬚", lift: 0.08 });
    blob(fg, pan, sm([[0.44, 0.84], [0.55, 0.84], [0.555, 0.875], [0.53, 0.885], [0.53, 0.925], [0.5, 0.94], [0.47, 0.925], [0.47, 0.885], [0.44, 0.875]], 40), { pal: 'ink', name: "黑紗帽(烏紗帽,samo)", lift: 0.06 });
    for (const sx of [-1, 1]) blob(fg, pan, oval(0.5 + sx * 0.12, 0.885, 0.07, 0.014), { pal: 'ink', name: "帽翅", lift: 0.06 });
    const bdg = asm('badge', root, { title: "品級補子", sub: "雲間的一對鳥：畫中人的品級" });
    const badge = patch(bdg, pan, [0.43, 0.57, 0.57, 0.67], { pal: 'red', tone: 'hi', name: "胸前的品級補子", lift: 0.08 }); badge.userData.home = null;
    for (const sx of [-1, 1]) blob(bdg, pan, oval(0.5 + sx * 0.03, 0.62, 0.022, 0.012), { pal: 'paper', name: "胸背補子上的鳥(鵝或鶴)", lift: 0.13 });
    const tg = asm('triangle', root, { title: "穩定的三角形", sub: "帽子在頂端，長袍向下展開到地面" });
    const T = [[0.5, 0.95], [0.2, 0.08], [0.8, 0.08]], tri = polyGuide(tg, pan, [...T, T[0]], { pal: 'blue', r: 0.03, name: "坐姿人像的三角形", lift: 0.16 });
    const ax = guide(tg, pan, [0.5, 0.02], [0.5, 0.97], { pal: 'ink', r: 0.012, name: "中軸", lift: 0.16 });
    labels.push(mark("品級補子", () => pan.P(0.78, 0.6, 0.3)), mark('hat', () => pan.P(0.75, 0.92, 0.2), 'axis'));
    ups.push(s => { const [a, b, c] = M.sukjuDraw(M.U(s, 'sukju')); tri.set(a); drawTo(ax, [0.5, 0.02], [0.5, 0.97], b); grow(badge, 0.6 + 0.4 * c); });
  }

  // ---------- 8.1 Korin's screens: two two-panel screens that fold; white plum left, red plum right, the stream between ----------
  {
    const X = ST.korin, pw = 1.6, ph = pw * 2 * M.KORIN.h / M.KORIN.w;
    const sg = asm('screens', root, { title: "一對雙扇屏風", sub: `每面 ${M.KORIN.h} × ${M.KORIN.w} cm，紙本金箔` });
    const pans = [0, 1, 2, 3].map(i => panel(sg, { at: [0, 0, 0], w: pw, h: ph, frame: 0.04, pal: 'base', name: `屏風扇 ${i + 1}(金箔)` }));
    // each painted thing's assembly rides in its panel's group, so it folds with the panel. The composition is drawn in
    // one coordinate across the pair (U 0–4, a panel each) and cut panel by panel, so a trunk or the stream runs across folds.
    const wg = asm('whiteplum', pans[0].group, { title: "白梅，左屏", sub: "一棵老樹幹,有垂入(tarashikomi)形成的斑駁" });
    const rg = asm('redplum', pans[3].group, { title: "紅梅，右屏", sub: "一棵幼樹,從上緣長出" });
    const stg = asm('stream', pans[1].group, { title: "溪流", sub: "銀箔，如今已變暗，呈旋轉的帶狀" });
    const stg2 = asm('streamR', pans[2].group, { title: "溪流，右岸", sub: "朝我們而來時逐漸變寬" });
    const G = [wg, stg, stg2, rg];
    const across = (poly, o, only) => pans.forEach((p, i) => { if (only && !only.includes(i)) return; const c = clipX(poly, i, i + 1); if (c.length > 2) blob(G[i], p, c.map(([U, v]) => [U - i, v]), o); });
    const lineAcross = (pts, o) => pts.slice(1).forEach((b, k) => { const a = pts[k], i = Math.min(Math.floor((a[0] + b[0]) / 2), 3); guide(G[i], pans[i], [a[0] - i, a[1]], [b[0] - i, b[1]], o); });
    // the stream: narrow where it rises at the top between the screens, swelling, then spreading wide along the bottom
    const stream = sm([[1.9, 1.0], [2.12, 1.0], [2.2, 0.86], [2.1, 0.7], [2.18, 0.52], [2.5, 0.36], [2.9, 0.16], [3.05, 0.0], [1.0, 0.0], [1.2, 0.18], [1.55, 0.34], [1.72, 0.52], [1.62, 0.7], [1.78, 0.86]], 80);
    across(stream, { pal: 'blue', tone: 'mid', name: "溪流（銀箔，已氧化發黑）" });
    // its swirling bands: curved lines drawn in the dark silver
    for (const [y, k] of [[0.9, 0.08], [0.75, 0.1], [0.6, 0.16], [0.45, 0.26], [0.3, 0.4], [0.16, 0.55], [0.05, 0.75]]) lineAcross(sm(Array.from({ length: 7 }, (_, j) => [2.0 + (j / 6 - 0.5) * 2 * k * 1.6 + 0.05 * Math.sin(9 * y), y + 0.035 * Math.sin(j * 1.7 + y * 9)]), 24, false), { pal: 'paper', r: 0.012, name: "水中的漩渦", lift: 0.08 });
    // the old white plum: the trunk climbs from the bottom left and leaves the top; a branch dips back down toward the stream
    const trunkW = sm([[0.0, 0.0], [0.34, 0.0], [0.3, 0.2], [0.36, 0.42], [0.26, 0.62], [0.18, 0.78], [0.28, 1.0], [0.08, 1.0], [0.04, 0.78], [0.12, 0.6], [0.16, 0.42], [0.08, 0.2], [0.0, 0.12]], 60);
    across(trunkW, { pal: 'dark', name: "白梅的樹幹(tarashikomi:在濕的顏色上滴入墨)" }, [0]);
    const brW = [[0.24, 1.0], [0.5, 0.92], [0.78, 0.76], [1.02, 0.6], [1.2, 0.5], [1.36, 0.46]];
    brW.slice(1).forEach((b, k) => { const a = brW[k], t = 0.035 * (1 - k / 6); across([[a[0], a[1] - t], [b[0], b[1] - t * 0.8], [b[0], b[1] + t * 0.8], [a[0], a[1] + t]], { pal: 'dark', name: "白梅的枝條" }, [0, 1]); });
    // the mottling: pale pools left as the ink dried
    for (const [u, v, r] of [[0.18, 0.15, 0.04], [0.22, 0.4, 0.035], [0.16, 0.7, 0.03], [0.14, 0.88, 0.03]]) blob(wg, pans[0], oval(u, v, r, r * 0.6), { pal: 'base', name: "垂入(tarashikomi)形成的墨池", lift: 0.07 });
    const blossoms = (g, p, pts, pal, name) => pts.forEach(([u, v]) => blob(g, p, oval(u, v, 0.022, 0.014, 10), { pal, tone: 'hi', name, lift: 0.08 }));
    blossoms(wg, pans[0], [[0.42, 0.95], [0.6, 0.86], [0.7, 0.82], [0.86, 0.7], [0.94, 0.66], [0.32, 0.68], [0.4, 0.5], [0.5, 0.88]], 'paper', "白花");
    blossoms(stg, pans[1], [[0.06, 0.6], [0.2, 0.5], [0.3, 0.44], [0.36, 0.5]], 'paper', "白花");
    // the young red plum: a straight trunk up from the bottom right, out of the top; a branch bends back over the stream, shoots straight up
    const trunkR = sm([[3.5, 0.0], [3.66, 0.0], [3.6, 0.3], [3.66, 0.6], [3.6, 0.82], [3.66, 1.0], [3.54, 1.0], [3.5, 0.82], [3.54, 0.6], [3.48, 0.3]], 50);
    across(trunkR, { pal: 'dark', name: "紅梅的樹幹" }, [3]);
    const brR = [[3.54, 0.66], [3.3, 0.76], [3.06, 0.74], [2.84, 0.66], [2.68, 0.58]];
    brR.slice(1).forEach((b, k) => { const a = brR[k], t = 0.028 * (1 - k / 5); across([[b[0], b[1] - t * 0.8], [a[0], a[1] - t], [a[0], a[1] + t], [b[0], b[1] + t * 0.8]], { pal: 'dark', name: "紅梅的枝條" }, [2, 3]); });
    for (const [U, v, L] of [[3.36, 0.74, 0.18], [3.12, 0.75, 0.14], [2.9, 0.68, 0.16], [3.58, 0.4, 0.12]]) { const i = Math.floor(U); guide(i === 3 ? rg : stg2, pans[i], [U - i, v], [U - i + 0.01, v + L], { pal: 'dark', r: 0.012, name: "嫩芽,筆直向上" }); }
    blossoms(rg, pans[3], [[0.3, 0.76], [0.42, 0.9], [0.56, 0.72], [0.66, 0.5], [0.4, 0.62], [0.12, 0.86], [0.6, 0.94], [0.22, 0.7]], 'red', "紅花");
    blossoms(stg2, pans[2], [[0.86, 0.72], [0.74, 0.66], [0.94, 0.86]], 'red', "紅花");
    labels.push(mark("紅梅", () => pans[3].P(0.5, 1.08, 0.2)), mark("白梅", () => pans[0].P(0.5, 1.08, 0.2)), mark('stream', () => pans[1].P(1, 1.08, 0.2), 'axis'));
    ups.push(s => {
      const th = 0.55 * (1 - M.foldU(M.U(s, 'korin')));
      // zigzag: each panel turned ±θ from the line of the screen, hinged edge to edge; a small gap between the screens
      const rs = [th, -th, th, -th], W = 4 * pw * Math.cos(th) + 0.08;
      let x = X - W / 2, z = 0;
      pans.forEach((p, i) => {
        if (i === 2) x += 0.08;
        const r = rs[i], dx = Math.cos(r), dz = -Math.sin(r);
        p.group.rotation.y = r; p.group.position.set(x + dx * pw / 2, 0, z + dz * pw / 2 + 0.6);
        x += dx * pw; z += dz * pw;
      });
    });
  }

  // ---------- 8.1 the Great Wave: the wave's curve rising over the boats, Fuji small beneath its claw ----------
  {
    // the oban print, 25.7 × 37.9 cm: the great wave rears up on the left and curls right, its lip breaking into claws
    // of foam; a small wave in front echoes Fuji's cone; Fuji, low and small, sits in the trough; three boats; the
    // title cartouche top left
    const X = ST.wave, w = 4.6, pan = panel(root, { at: [X, 0.3, 0], w, h: w * M.WAVE.h / M.WAVE.w, frame: 0.08, pal: 'board', name: "版畫（大判，橫幅風景）" });
    const wg = asm('wave', root, { title: "巨浪", sub: "浪頭在船上方碎成爪狀" });
    const sea = [[0, 0.3], [0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69],
      [0.565, 0.72], [0.535, 0.79], [0.49, 0.81], [0.44, 0.76], [0.4, 0.64], [0.375, 0.5], [0.375, 0.38], [0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3],
      [0.6, 0.2], [0.7, 0.19], [0.79, 0.28], [0.87, 0.38], [0.94, 0.42], [1, 0.38]];
    blob(wg, pan, [[0, 0], ...sm(sea, 140, false), [1, 0]], { pal: 'dark', name: "海:普魯士藍,浪內最深" });
    // the foam along its crest and lip
    blob(wg, pan, sm([[0.13, 0.7], [0.24, 0.835], [0.35, 0.925], [0.46, 0.95], [0.55, 0.915], [0.62, 0.82], [0.6, 0.79], [0.54, 0.87], [0.45, 0.91], [0.35, 0.88], [0.24, 0.8], [0.15, 0.68]], 60), { pal: 'paper', tone: 'hi', name: "浪頂的泡沫", lift: 0.08 });
    // the claws: fingers of foam hanging from the lip
    for (let k = 0; k < 9; k++) { const u = 0.5 + 0.016 * k, v = 0.83 - 0.025 * Math.abs(k - 5); blob(wg, pan, [[u, v], [u + 0.018, v + 0.01], [u + 0.012, v - 0.06 - 0.015 * (k % 3)]], { pal: 'paper', tone: 'hi', name: "泡沫形成的爪", lift: 0.09 }); }
    // spray: flecks of foam falling, which read as snow over Fuji
    let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 22; k++) { const u = 0.52 + 0.2 * rnd(), v = 0.42 + 0.3 * rnd(); blob(wg, pan, oval(u, v, 0.006, 0.009, 6), { pal: 'paper', tone: 'lo', name: "一點浪花", lift: 0.1 }); }
    const big = polyGuide(wg, pan, [[0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69], [0.565, 0.72]], { pal: 'red', r: 0.045, name: "巨浪的弧線", lift: 0.14 });
    const small = polyGuide(wg, pan, [[0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3], [0.6, 0.2]], { pal: 'red', r: 0.03, name: "前景的浪（呼應富士山的錐形）", lift: 0.14 });
    blob(wg, pan, sm([[0.47, 0.3], [0.515, 0.375], [0.535, 0.33], [0.505, 0.33]], 20), { pal: 'paper', tone: 'hi', name: "小浪上的泡沫", lift: 0.08 });
    const fg = asm('fuji', root, { title: "富士山", sub: "小而靜止，被浪框住" });
    blob(fg, pan, [[0.58, 0.2], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.76, 0.2]], { pal: 'blue', name: "富士山", lift: 0.02 });
    blob(fg, pan, [[0.627, 0.3], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.71, 0.3], [0.69, 0.31], [0.675, 0.29], [0.66, 0.31], [0.64, 0.29]], { pal: 'paper', tone: 'hi', name: "雪頂", lift: 0.05 });
    // three boats, long and pale, rowers bent low (a row of dark heads), riding the slopes of the waves
    const bg = asm('boats', root, { title: "三艘船", sub: "快速的貨運船（押送船，oshiokuri-bune），划手低伏著身子" });
    for (const [u0, v0, u1, v1] of [[0.06, 0.26, 0.34, 0.4], [0.33, 0.1, 0.6, 0.16], [0.66, 0.36, 0.96, 0.27]]) {
      const n = [-(v1 - v0) * 0.25, (u1 - u0) * 0.25], L = Math.hypot(...n), k = 0.03 / L;
      blob(bg, pan, [[u0, v0], [u1, v1], [u1 + n[0] * k, v1 + n[1] * k * 1.3], [u0 + n[0] * k, v0 + n[1] * k * 1.3]], { pal: 'base', name: "船(押送船,oshiokuri-bune)", lift: 0.05 });
      for (let j = 1; j < 8; j++) { const t = j / 8; blob(bg, pan, oval(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t + 0.045, 0.008, 0.012, 8), { pal: 'ink', name: "划船者,身體壓得很低", lift: 0.09 }); }
    }
    // the sky darkening at the top, a cloud behind Fuji, the cartouche and signature at top left
    blob(root, pan, [[0, 0.9], [1, 0.9], [1, 1], [0, 1]], { pal: 'base', tone: 'faint', name: "天空,越往上越深", lift: 0 });
    blob(root, pan, sm([[0.66, 0.42], [0.76, 0.46], [0.88, 0.45], [0.82, 0.42]], 24), { pal: 'base', tone: 'lo', name: "雲", lift: 0.01 });
    blob(root, pan, [[0.02, 0.83], [0.1, 0.83], [0.1, 0.97], [0.02, 0.97]], { pal: 'base', name: "題名框:富嶽三十六景", lift: 0.04 });
    blob(root, pan, [[0.11, 0.86], [0.135, 0.86], [0.135, 0.97], [0.11, 0.97]], { pal: 'base', name: "簽名:Hokusai aratame Iitsu hitsu", lift: 0.04 });
    labels.push(mark("浪", () => pan.P(0.3, 1.05, 0.2)), mark("富士山", () => pan.P(0.8, 0.3, 0.2), 'axis'), mark('boats', () => pan.P(0.2, 0.18, 0.2), 'axis'));
    ups.push(s => { const t = M.waveDraw(M.U(s, 'wave')); big.set(t); small.set(smooth(0.6, 1, t)); });
  }

  // ---------- 8.2 Sanchi: the stupa, its railing and four gateways; a pilgrim walking once round, clockwise ----------
  {
    // 1 unit = 8 m: the drum terrace (medhi) 36.6 m across with its own railing and a double stair on the south; the dome
    // (anda) rising to about 16.5 m with the harmika and three parasols; the ground railing (vedika) round the path,
    // opened at the four cardinal points, each opening fronted by a gateway (torana) about 8.5 m high
    const X = ST.sanchi, K = 8, Rm = M.SANCHI.d / 2 / K, Hm = 0.42, Rd = Rm - 0.2, Kd = 0.6, Rr = Rm + 0.62, Rw = Rm + 0.32;
    ground(root, { at: [X, 0, 0], w: 8.4, d: 8.4, name: "桑奇的山頂" });
    const sg = asm('stupa', root, { title: "桑奇大塔", sub: `寬 ${M.SANCHI.d} m，高 ${M.SANCHI.h} m` });
    part(sg, cyl(Rm, Hm, 64), { pal: 'paper', tone: 'mid', name: "大塔:鼓形平台(medhi),上層的繞行步道", pos: [X, Hm / 2, 0] });
    part(sg, new THREE.SphereGeometry(Rd, 64, 24, 0, TAU, 0, Math.PI / 2).scale(1, Kd, 1), { pal: 'paper', tone: 'mid', name: "大塔:覆缽(anda),實心,其下供奉舍利", pos: [X, Hm, 0], ex: [0, 0.3, 0] });
    const yt = Hm + Rd * Kd;
    part(sg, box(0.5, 0.06, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: "大塔:方箱(harmika)的底座", pos: [X, yt + 0.03, 0], ex: [0, 0.6, 0] });
    for (const [x, z, w, d] of [[0, 0.22, 0.5, 0.05], [0, -0.22, 0.5, 0.05], [0.22, 0, 0.05, 0.4], [-0.22, 0, 0.05, 0.4]]) part(sg, box(w, 0.18, d, 0.01), { pal: 'paper', tone: 'mid', name: "大塔:頂部的欄杆(harmika)", pos: [X + x, yt + 0.15, z], ex: [0, 0.6, 0] });
    part(sg, cyl(0.025, 0.55, 8), { pal: 'dark', tone: 'mid', name: "大塔:塔刹的桿(yasti)", pos: [X, yt + 0.3, 0], ex: [0, 0.8, 0] });
    [0.24, 0.19, 0.14].forEach((r, i) => part(sg, cyl(r, 0.025, 28, r * 0.8), { pal: 'paper', tone: 'mid', name: "大塔:傘蓋(chattra),三層", pos: [X, yt + 0.28 + 0.12 * i, 0], ex: [0, 0.8, 0] }));
    // the double stair on the south side of the terrace, and the terrace's own railing
    for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) part(sg, box(0.5, (k + 1) * Hm / 5, 0.12, 0.005), { pal: 'paper', tone: 'lo', name: "通往平台的雙向階梯(南側)", pos: [X + sx * (0.32 + 0.1 * k), (k + 1) * Hm / 10, Rm + 0.05] });
    const posts = swarm(sg, box(0.035, 0.16, 0.035, 0.005), 200, { pal: 'paper', tone: 'lo', name: "平台欄杆的立柱" });
    posts.begin(); for (let i = 0; i < 90; i++) { const a = TAU * i / 90; posts.put(X + (Rm - 0.05) * Math.sin(a), Hm + 0.08, -(Rm - 0.05) * Math.cos(a)); }
    part(sg, new THREE.TorusGeometry(Rm - 0.05, 0.02, 6, 96).rotateX(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "平台欄杆,上橫欄", pos: [X, Hm + 0.16, 0] });
    // the ground railing: posts, three lens-shaped crossbars (suchi), a rounded coping; opened at the four gates
    const vg = asm('railing', root, { title: "欄楯（vedika）", sub: "圍出環繞圓頂的步道" });
    const gap = 0.24, VH = 3.2 / K;
    for (let q = 0; q < 4; q++) {
      const a0 = TAU * q / 4 + gap, len = TAU / 4 - 2 * gap;
      for (const [y, r] of [[VH * 0.3, 0.02], [VH * 0.5, 0.02], [VH * 0.7, 0.02], [VH, 0.04]]) {
        const m = part(vg, new THREE.TorusGeometry(Rr, r, 6, 40, len).rotateX(Math.PI / 2), { pal: 'paper', tone: r > 0.03 ? 'mid' : 'lo', name: r > 0.03 ? "欄杆的笠石" : "欄杆的橫桿(suchi)", pos: [X, y, 0] });
        m.rotation.y = Math.PI / 2 - a0;   // the torus arc starts on +x (bearing 90°); turn it to begin at bearing a0
      }
      for (let i = 0; i <= 14; i++) { const a = a0 + len * i / 14; posts.put(X + Rr * Math.sin(a), VH / 2, -Rr * Math.cos(a), 1.3, VH / 0.16); }
    }
    posts.end();
    const tg = asm('gates', root, { title: `${M.SANCHI.gates} 座塔門（torana）`, sub: "位於四個方位，雕有佛陀的生平" });
    const TH = 8.5 / K;
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(X + (Rr + 0.18) * Math.sin(a), 0, -(Rr + 0.18) * Math.cos(a)); g.rotation.y = -a; tg.add(g);
      const o = (name, ex = [0, 0, 0]) => ({ pal: 'blue', tone: 'mid', name, ex });
      for (const sx of [-1, 1]) {
        part(g, box(0.08, TH * 0.56, 0.08, 0.01), { ...o("塔門的門柱,分格雕刻"), pos: [sx * 0.26, TH * 0.28, 0] });
        part(g, box(0.13, 0.08, 0.11, 0.01), { ...o("柱頭:四頭大象(或獅子,或侏儒)"), pos: [sx * 0.26, TH * 0.6, 0] });
        strut(g, [sx * 0.31, TH * 0.56, 0.02], [sx * 0.44, TH * 0.68, 0.02], 0.018, o("托架人像:樹下的藥叉女(yakshi)"));
        part(g, box(0.06, TH * 0.32, 0.06, 0.01), { ...o("橫桿之間的立柱"), pos: [sx * 0.26, TH * 0.8, 0] });
        part(g, new THREE.SphereGeometry(0.035, 10, 8), { ...o("三寶標誌(triratna),即三寶", [0, 0.4, 0]), pos: [sx * 0.26, TH + 0.04, 0] });
      }
      // three architraves, a little curved, their ends rolled into spirals, small uprights between them
      for (let k = 0; k < 3; k++) {
        const y = TH * (0.66 + 0.15 * k), L = 0.92;
        const bar = part(g, new THREE.TorusGeometry(4, 0.035, 6, 24, L / 4).rotateZ(Math.PI / 2 - L / 8), { ...o("橫梁(楣樑),雕刻著佛陀的生平", [0, 0.25 * (k + 1), 0]), pos: [0, y - 4 + 0.035, 0] });
        bar.scale.z = 1.2;
        for (const sx of [-1, 1]) part(g, cyl(0.05, 0.05, 14).rotateX(Math.PI / 2), { ...o("橫梁的螺旋形末端", [0, 0.25 * (k + 1), 0]), pos: [sx * L / 2, y + 0.005, 0] });
        if (k < 2) for (const x of [-0.13, 0, 0.13]) part(g, box(0.03, TH * 0.1, 0.04, 0.005), { ...o("橫桿之間的小立柱"), pos: [x, y + TH * 0.075, 0] });
      }
      part(g, new THREE.TorusGeometry(0.06, 0.015, 6, 20), { ...o("法輪(dharmachakra)", [0, 0.9, 0]), pos: [0, TH + 0.08, 0] });
    }
    const pg = asm('pilgrim', root, { title: "一位朝聖者繞行", sub: "順時針，塔永遠在右手邊（pradakshina）" });
    const pil = part(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "朝聖者" }); pil.userData.home = null;
    const at = (b, v) => v.set(X + Rw * Math.sin(b * Math.PI / 180), 0.05, -Rw * Math.cos(b * Math.PI / 180));
    const tr = trail(pg, 120, { r: 0.03, name: "目前已走過的路徑" });
    labels.push(mark("東門", () => V(X + Rr + 0.6, 1.5, 0), 'axis'), mark('N', () => V(X, 0.2, -4.3), 'axis'), mark('pilgrim', () => pil.position.clone().add(V(0, 0.45, 0))), mark("覆缽(anda)", () => V(X - 1.0, yt + 0.4, 0), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'sanchi'), b = M.walkBearing(u);
      at(b, pil.position); pil.position.y = 0.14;
      tr.draw((f, q) => at(90 + (b - 90) * f, q), (b - 90) / 360 * (1 - smooth(0.95, 1, u)));
    });
  }

  // ---------- 8.2 the terra cotta army: rank on rank in the corridors of pit 1, and one soldier assembled from parts ----------
  {
    // pit 1 (about 230 × 62 m) is cut into 11 east–west corridors by 10 rammed-earth walls; the army faces east (+x): three
    // ranks of vanguard across the east end, then infantry four abreast down each corridor, with chariots (horses of
    // terra cotta, the wooden cars long perished) among them, and a file down each side facing outward. A stretch of the
    // pit is drawn, 1 unit = 4 m; the soldier in front is drawn about five times larger.
    const X = ST.warriors, Z0 = -3.6, WD = M.ARMY.pit[1] / 4 * 0.6, NC = 11, pc = WD / NC, x0 = X - 6.2, x1 = X + 4.4, xv = X + 5.0;
    ground(root, { at: [X, 0, Z0 + 1.6], w: 14.5, d: WD + 5.5, name: "1 號坑的地面" });
    const ag = asm('army', root, { title: "1 號坑中的軍隊", sub: `此坑估計約有 ${M.n0(M.ARMY.pit1)} 尊俑，面向東方` });
    const nonIdx = gs => mergeGeometries(gs.map(g => g.index ? g.toNonIndexed() : g));
    const figGeo = nonIdx([cyl(0.075, 0.2, 10).translate(0, 0.12, 0), cyl(0.11, 0.16, 10, 0.095).translate(0, 0.28, 0), cyl(0.09, 0.12, 10, 0.1).translate(0, 0.41, 0),
      new THREE.SphereGeometry(0.045, 10, 8).translate(0, 0.515, 0), new THREE.SphereGeometry(0.018, 6, 4).translate(0, 0.56, -0.025), new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10).translate(0, 0.01, 0)]);
    const figs = swarm(ag, figGeo, 1600, { pal: 'base', tone: 'lo', name: "陶俑兵士,與真人等大" });
    const horseGeo = nonIdx([cyl(0.06, 0.24, 10).rotateZ(Math.PI / 2).translate(0, 0.24, 0), cyl(0.03, 0.16, 8).rotateZ(-0.7).translate(0.15, 0.32, 0), new THREE.SphereGeometry(0.035, 8, 6).scale(1.6, 1, 1).translate(0.22, 0.38, 0),
      ...[[-0.08, -0.03], [-0.08, 0.03], [0.08, -0.03], [0.08, 0.03]].map(([x, z]) => cyl(0.016, 0.2, 6).translate(x, 0.1, z))]);
    const horses = swarm(ag, horseGeo, 60, { pal: 'base', tone: 'lo', name: "戰車馬隊中的陶馬" });
    const cars = swarm(ag, cyl(0.16, 0.04, 16), 20, { pal: 'paper', tone: 'faint', name: "木製戰車的痕跡(已朽壞)" });
    figs.begin(); horses.begin(); cars.begin();
    const zc = c => Z0 - WD / 2 + pc * (c + 0.5), CHAR = [[2, 2.6], [4, 0.6], [6, 2.6], [8, 0.6], [4, -3.4], [6, -1.4], [2, -1.4], [8, -3.4]];
    for (let c = 0; c < NC; c++) {
      const outer = c === 0 || c === NC - 1, files = outer ? [0] : [-1.5, -0.5, 0.5, 1.5];
      for (let x = x0 + 0.2; x < x1; x += 0.3) {
        const ch = CHAR.find(([cc, xx]) => cc === c && x > X + xx - 0.45 && x < X + xx + 0.45);
        if (ch) continue;
        for (const f of files) figs.put(x, 0, zc(c) + f * pc * 0.2);
      }
    }
    for (const [c, xx] of CHAR) { for (let k = 0; k < 4; k++) horses.put(X + xx + 0.2, 0, zc(c) + (k - 1.5) * 0.09); cars.put(X + xx - 0.12, 0.2, zc(c)); }
    for (let r = 0; r < 3; r++) for (let z = Z0 - WD / 2 + 0.15; z < Z0 + WD / 2; z += 0.28) figs.put(xv + r * 0.3, 0, z);
    figs.end(); horses.end(); cars.end();
    // the rammed-earth walls between the corridors (roofed with timber, then earth, in the original), and the pit's sides
    for (let j = 1; j < NC; j++) part(ag, box(x1 - x0, 0.42, 0.14, 0.02), { pal: 'paper', tone: 'lo', name: "夯土隔牆", pos: [(x0 + x1) / 2, 0.21, Z0 - WD / 2 + pc * j] });
    for (const s of [-1, 1]) part(ag, box(x1 - x0 + 1.6, 0.6, 0.1, 0.02), { pal: 'base', tone: 'faint', name: "坑道的側壁", pos: [(x0 + x1) / 2 + 0.8, 0.3, Z0 + s * (WD / 2 + 0.08)] });
    // the soldier: the six parts of model.js, each a group that drops into place
    const sgp = asm('soldier', root, { title: "一尊俑，由部件組成", sub: `真人大小，約 ${M.ARMY.m} m：模具製成的部件，臉部以手工修整` });
    const SX = X + 2.4, SZ = 3.0, groups = M.PARTS.map(() => { const g = new THREE.Group(); sgp.add(g); return g; });
    const p = (i, geo, pos, name, rot) => part(groups[i], geo, { pal: 'red', tone: 'hi', name: `${M.PARTS[i]}: ${name}`, pos, rot });
    p(0, box(0.75, 0.1, 0.6, 0.02), [0, 0.05, 0], "方形底座");
    for (const sx of [-1, 1]) p(0, box(0.15, 0.08, 0.3, 0.03), [sx * 0.13, 0.14, 0.04], "方頭鞋");
    for (const sx of [-1, 1]) { p(1, cyl(0.085, 0.46, 14, 0.095), [sx * 0.13, 0.41, 0], "腿,實心,承載重量"); for (const y of [0.3, 0.42, 0.54]) p(1, new THREE.TorusGeometry(0.09, 0.012, 6, 16).rotateX(Math.PI / 2), [sx * 0.13, y, 0], "纏繞在脛部的綁腿"); }
    p(2, cyl(0.34, 0.5, 24, 0.29).scale(1, 1, 0.8), [0, 0.86, 0], "及膝的長袍");
    p(2, box(0.62, 0.62, 0.42, 0.08), [0, 1.42, 0], "小甲片組成的鎧甲");
    p(2, new THREE.TorusGeometry(0.3, 0.025, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.75), [0, 1.12, 0], 'belt');
    p(2, new THREE.TorusGeometry(0.12, 0.04, 8, 18).rotateX(Math.PI / 2), [0, 1.74, 0], "頸部的圍巾");
    const studs = swarm(groups[2], new THREE.SphereGeometry(0.022, 6, 4), 30, { pal: 'red', tone: 'mid', name: `${M.PARTS[2]}:鎧甲甲片的鉚釘` });
    studs.begin(); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) studs.put(-0.22 + 0.11 * c, 1.18 + 0.11 * r, 0.215); studs.end();
    for (const sx of [-1, 1]) {
      const sh = [sx * 0.36, 1.62, 0], el = [sx * 0.43, 1.22, 0.06], hd = sx < 0 ? [sx * 0.26, 1.18, 0.4] : [sx * 0.45, 0.88, 0.12];
      p(3, box(0.22, 0.1, 0.32, 0.03), [sx * 0.38, 1.68, 0], "肩甲", [0, 0, sx * 0.45]);
      strut(groups[3], sh, el, 0.085, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}:上臂,穿著寬袖`, r2: 0.1 });
      strut(groups[3], el, hd, 0.07, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}:前臂` });
      p(4, new THREE.SphereGeometry(0.075, 12, 10), hd, sx < 0 ? "拳頭,握著已經遺失的長矛" : "手,張開");
    }
    p(5, cyl(0.07, 0.14, 12), [0, 1.82, 0], 'neck');
    p(5, new THREE.SphereGeometry(0.17, 20, 14).scale(0.9, 1.05, 1), [0, 2.0, 0], "頭部,臉由手工修整完成");
    p(5, new THREE.SphereGeometry(0.07, 12, 10), [-0.08, 2.17, -0.04], "髮髻,在頭的右側");
    p(5, box(0.03, 0.06, 0.05, 0.01), [0, 1.99, 0.16], 'nose'); p(5, box(0.12, 0.02, 0.03, 0.005), [0, 1.93, 0.15], 'moustache');
    for (const sx of [-1, 1]) p(5, box(0.03, 0.08, 0.05, 0.01), [sx * 0.155, 2.0, 0], 'ear');
    groups.forEach(g => { g.position.set(SX, 0, SZ); });
    labels.push(mark("一尊俑，逐件組裝", () => V(SX + 1.4, 2.9, SZ)), mark("1 號坑", () => V(X - 6.4, 0.9, Z0 - WD / 2), 'axis'), mark("東 →", () => V(X + 6.4, 0.5, Z0), 'axis'), mark('vanguard', () => V(xv + 0.3, 0.9, Z0 + WD / 2 + 0.3), 'axis'));
    ups.push(s => {
      const b = M.buildU(M.U(s, 'warriors'));
      groups.forEach((g, i) => { g.visible = b[i] > 0.01; g.position.y = (1 - b[i]) * 2.5; });
    });
  }

  // ---------- 8.2 the banner of Lady Dai: a T of silk in three realms; her soul rising from her portrait to heaven ----------
  {
    // the T: 205 cm long, the crossbar about 92 cm wide, the stem about 47.7 cm (Hunan Museum); 1 unit = 41 cm. Heaven in
    // the crossbar; the gate of heaven; under a canopy, Lady Dai with her attendants on a platform; the bi disc with two
    // dragons threaded through it; the funeral below; the underworld giant on two great fish at the foot
    const X = ST.dai, k = 5 / M.DAI.cm, top = panel(root, { at: [X, 0.2 + 3.35, 0], w: 92 * k, h: 1.65, frame: 0, pal: 'board', name: "帛畫，橫幅（天界）" });
    const low = panel(root, { at: [X, 0.2, 0], w: 47.7 * k, h: 3.35, frame: 0, pal: 'board', name: "帛畫，長幅" });
    part(root, cyl(0.03, 92 * k + 0.2, 10).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "吊繩的桿", pos: [X, 5.22, 0.02] });
    for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) strut(root, [X + sx * (46 * k - 0.06 - 0.06 * j), 3.56, 0.03], [X + sx * (46 * k - 0.06 - 0.06 * j), 3.0 - 0.06 * j, 0.03], 0.012, { pal: 'dark', name: "從橫桿垂下的流蘇" });
    for (let j = 0; j < 4; j++) strut(root, [X - 0.18 + 0.12 * j, 0.22, 0.03], [X - 0.18 + 0.12 * j, 0.02, 0.03], 0.012, { pal: 'dark', name: "底端的流蘇" });
    const hg = asm('heaven', root, { title: "天界", sub: "有烏鴉的太陽、有蟾蜍的月亮、蛇身神" });
    const ar = top.h / top.w;   // to draw circles on the crossbar
    blob(hg, top, oval(0.84, 0.8, 0.075, 0.075 / ar), { pal: 'base', name: "太陽" }); blob(hg, top, oval(0.84, 0.8, 0.03, 0.04 / ar, 10), { pal: 'ink', name: "太陽中的烏鴉", lift: 0.06 });
    // the fusang tree under the sun, its branches carrying eight more suns
    polyGuide(hg, top, sm([[0.74, 0.1], [0.8, 0.3], [0.76, 0.48], [0.86, 0.62], [0.92, 0.7]], 20, false), { pal: 'dark', r: 0.015, name: "扶桑樹" }).set(1);
    for (const [u, v] of [[0.71, 0.22], [0.86, 0.3], [0.7, 0.42], [0.88, 0.5], [0.78, 0.58], [0.93, 0.4], [0.66, 0.32], [0.82, 0.18]]) blob(hg, top, oval(u, v, 0.022, 0.022 / ar, 10), { pal: 'base', name: "八個較小太陽之一" });
    blob(hg, top, [...oval(0.16, 0.8, 0.07, 0.07 / ar, 16, -1.6, 1.6), ...oval(0.185, 0.8, 0.05, 0.06 / ar, 14, 1.4, -1.4)], { pal: 'base', name: "新月" });
    blob(hg, top, oval(0.15, 0.8, 0.022, 0.03 / ar, 10), { pal: 'ink', name: "月亮上的蟾蜍(和一隻兔)", lift: 0.06 });
    blob(hg, top, sm([[0.2, 0.42], [0.26, 0.5], [0.24, 0.66], [0.2, 0.62], [0.16, 0.5]], 20), { pal: 'dark', name: "一名女子(嫦娥)在龍翼上向月亮伸手" });
    blob(hg, top, sm([[0.47, 0.82], [0.53, 0.82], [0.535, 0.95], [0.5, 0.98], [0.465, 0.95]], 20), { pal: 'dark', name: "天界之神,人首" });
    polyGuide(hg, top, sm([[0.5, 0.82], [0.56, 0.7], [0.5, 0.6], [0.42, 0.66], [0.44, 0.78], [0.38, 0.84]], 30, false), { pal: 'dark', r: 0.03, name: "神的蛇身,盤繞" }).set(1);
    for (const sx of [-1, 1]) polyGuide(hg, top, sm([[0.5 + sx * 0.08, 0.3], [0.5 + sx * 0.18, 0.42], [0.5 + sx * 0.3, 0.3], [0.5 + sx * 0.38, 0.4], [0.5 + sx * 0.42, 0.56]], 30, false), { pal: 'dark', r: 0.028, name: "天界的有翼龍" }).set(1);
    blob(hg, top, sm([[0.47, 0.06], [0.53, 0.06], [0.545, 0.2], [0.5, 0.24], [0.455, 0.2]], 20), { pal: 'dark', name: "一口銅鐘,由兩名騎著野獸的騎者敲擊" });
    blob(hg, low, [[0.2, 0.93], [0.26, 0.93], [0.26, 1.0], [0.2, 1.0]], { pal: 'dark', name: "天門:一根柱子" }); blob(hg, low, [[0.74, 0.93], [0.8, 0.93], [0.8, 1.0], [0.74, 1.0]], { pal: 'dark', name: "天門:一根柱子" });
    for (const sx of [-1, 1]) blob(hg, low, sm([[0.5 + sx * 0.06, 0.935], [0.5 + sx * 0.16, 0.935], [0.5 + sx * 0.15, 0.985], [0.5 + sx * 0.09, 0.99]], 16), { pal: 'base', name: "天界守門人,坐姿" });
    // Lady Dai: in profile facing left, leaning on a staff; three women behind her, two men kneeling before her
    const lg = asm('lady', root, { title: "軑侯夫人（辛追）", sub: "拄著手杖，身邊有侍從與跪著的官員" });
    blob(lg, low, sm([[0.47, 0.66], [0.6, 0.66], [0.6, 0.71], [0.57, 0.76], [0.565, 0.8], [0.545, 0.82], [0.525, 0.8], [0.52, 0.76], [0.49, 0.71]], 40), { pal: 'red', tone: 'hi', name: "軑侯夫人(Lady Dai),身穿有花紋的長袍" });
    guide(lg, low, [0.46, 0.66], [0.47, 0.76], { pal: 'ink', r: 0.012, name: "她的手杖" });
    for (const u of [0.66, 0.74, 0.82]) blob(lg, low, sm([[u - 0.03, 0.66], [u + 0.03, 0.66], [u + 0.025, 0.74], [u, 0.775], [u - 0.025, 0.74]], 16), { pal: 'base', name: "侍從,她家中的一名女子" });
    for (const u of [0.22, 0.34]) blob(lg, low, sm([[u - 0.04, 0.66], [u + 0.04, 0.66], [u + 0.03, 0.71], [u + 0.01, 0.73], [u - 0.03, 0.7]], 16), { pal: 'base', name: "跪著的男子,獻上供品" });
    blob(lg, low, [[0.14, 0.64], [0.86, 0.64], [0.84, 0.66], [0.16, 0.66]], { pal: 'dark', name: "她所站的平台" });
    blob(lg, low, sm([[0.24, 0.85], [0.5, 0.88], [0.76, 0.85], [0.7, 0.83], [0.5, 0.855], [0.3, 0.83]], 30), { pal: 'base', name: "華蓋(huagai)" });
    blob(lg, low, sm([[0.44, 0.88], [0.5, 0.92], [0.56, 0.88], [0.5, 0.89]], 16), { pal: 'dark', name: "華蓋上展翅的鳥", lift: 0.06 });
    // the bi disc and the two dragons whose bodies thread through it, rising from the depths to the canopy
    const bdg = asm('bi', root, { title: "璧", sub: "一個玉璧，穿過兩條龍：連結各界的樞紐" });
    const ab = low.h / low.w;
    blob(bdg, low, oval(0.5, 0.56, 0.11, 0.11 / ab, 28), { pal: 'blue', name: "璧（玉）", hole: oval(0.5, 0.56, 0.045, 0.045 / ab, 20) });
    for (const sx of [-1, 1]) polyGuide(bdg, low, sm([[0.5 - sx * 0.2, 0.26], [0.5 - sx * 0.36, 0.36], [0.5 - sx * 0.22, 0.48], [0.5, 0.56], [0.5 + sx * 0.24, 0.64], [0.5 + sx * 0.36, 0.74], [0.5 + sx * 0.3, 0.84]], 50, false), { pal: 'blue', r: 0.03, name: "穿過玉璧的龍", lift: 0.08 }).set(1);
    for (const sx of [-1, 1]) blob(bdg, low, oval(0.5 + sx * 0.3, 0.85, 0.035, 0.015, 12), { pal: 'blue', name: "華蓋下的龍首", lift: 0.08 });
    // the world of the living: a chime of jade hung below the disc, the funeral feast with vessels and mourners
    const eg = asm('funeral', root, { title: "人間", sub: "送葬者，以及為亡者陳列的祭器" });
    blob(eg, low, sm([[0.2, 0.47], [0.5, 0.5], [0.8, 0.47], [0.76, 0.44], [0.5, 0.46], [0.24, 0.44]], 30), { pal: 'base', name: "掛有玉磬的帷幔" });
    for (const u of [0.32, 0.5, 0.68]) guide(eg, low, [u, 0.46], [u, 0.42], { pal: 'dark', r: 0.01, name: "玉佩" });
    blob(eg, low, [[0.16, 0.3], [0.84, 0.3], [0.84, 0.315], [0.16, 0.315]], { pal: 'dark', name: "喪禮廳堂的地面" });
    for (const u of [0.22, 0.3, 0.38, 0.62, 0.7, 0.78]) blob(eg, low, sm([[u - 0.03, 0.315], [u + 0.03, 0.315], [u + 0.02, 0.37], [u, 0.39], [u - 0.02, 0.37]], 14), { pal: 'base', name: "哀悼者,成排坐著" });
    for (const [u, w] of [[0.46, 0.035], [0.54, 0.035], [0.5, 0.025]]) blob(eg, low, sm([[u - w, 0.315], [u + w, 0.315], [u + w, 0.35], [u, 0.36], [u - w, 0.35]], 14), { pal: 'dark', name: "盛供品的禮器(鼎或壺)" });
    blob(eg, low, oval(0.5, 0.33, 0.05, 0.02, 14), { pal: 'paper', name: "軑侯夫人的遺體,以裹屍布包裹(一種解讀)", lift: 0.06 });
    // the underworld: a giant holding up the earth, standing on two great fish, serpents and beasts about him
    const ug = asm('under', root, { title: "冥界", sub: "一位巨人托起大地，站在魚與蛇身上" });
    blob(ug, low, [[0.14, 0.25], [0.86, 0.25], [0.86, 0.27], [0.14, 0.27]], { pal: 'dark', name: "大地,一塊由下方托起的木板" });
    blob(ug, low, sm([[0.42, 0.08], [0.58, 0.08], [0.6, 0.18], [0.66, 0.25], [0.6, 0.24], [0.53, 0.2], [0.47, 0.2], [0.4, 0.24], [0.34, 0.25], [0.4, 0.18]], 40), { pal: 'dark', name: "托起大地的巨人" });
    for (const sx of [-1, 1]) blob(ug, low, sm([[0.5, 0.06], [0.5 + sx * 0.2, 0.03], [0.5 + sx * 0.4, 0.07], [0.5 + sx * 0.44, 0.03], [0.5 + sx * 0.42, 0.0], [0.5 + sx * 0.2, 0.0]], 24), { pal: 'base', name: "大魚(鯨)" });
    for (const sx of [-1, 1]) polyGuide(ug, low, sm([[0.5 + sx * 0.1, 0.07], [0.5 + sx * 0.2, 0.14], [0.5 + sx * 0.3, 0.1], [0.5 + sx * 0.38, 0.18]], 20, false), { pal: 'dark', r: 0.012, name: "紅蛇" }).set(1);
    const sgp = asm('soul', root, { title: "她的靈魂之旅", sub: "一種解讀：帛畫引導她向上升至天界" });
    const soul = part(sgp, new THREE.SphereGeometry(0.1, 16, 10), { pal: 'red', tone: 'hi', name: "軑侯夫人的靈魂" }); soul.userData.home = null;
    const path = [low.P(0.54, 0.74, 0.2), low.P(0.5, 0.97, 0.2), top.P(0.5, 0.3, 0.2), top.P(0.5, 0.75, 0.2)];
    for (const [nm, P] of [['heaven', top.P(1.08, 0.5)], ["生者", low.P(1.3, 0.55)], ['underworld', low.P(1.3, 0.12)]]) labels.push(mark(nm, () => P, 'axis'));
    labels.push(mark("軑侯夫人", () => low.P(0.08, 0.72, 0.2)));
    ups.push(s => {
      const kk = M.soulU(M.U(s, 'dai')), t = kk * 3, i = Math.min(Math.floor(t), 2);
      soul.position.copy(path[i]).lerp(path[i + 1], t - i); soul.visible = kk > 0.01 && kk < 0.999;
    });
  }

  // ---------- 8.2 Todai-ji: the Great Buddha Hall cut open, its first width as a ghost; the Nandaimon and its Nio ----------
  {
    // 1 unit = 10 m. The hall (1709): about 57 m across the front (seven bays), 50 m deep, about 47 m high: a skirt roof
    // (mokoshi) round the lower storey with a curved gable (karahafu) over the front, then the great hipped roof with gilt
    // ridge-end ornaments (shibi). Its front wall is drawn as glass to show the Buddha. The Great South Gate (about 29 ×
    // 11 m, five bays, two roofs; its Nio facing each other across the passage) stands much farther south than drawn here.
    const X = ST.todaiji, w = M.TODAI.wide / 10, d = 5.0, S = 1 / 10, y0 = 0.18, h1 = 1.75, h2 = 1.3, gz = 5.2;
    ground(root, { at: [X, 0, 2.2], w: 13, d: 12.5, name: "寺院範圍，奈良" });
    const hg = asm('hall', root, { title: "大佛殿（Daibutsuden）", sub: `重建於 ${M.TODAI.rebuilt}，寬約 ${M.TODAI.wide} m` });
    const glass = shadeMat('paper', { opacity: 0.2 });
    part(hg, box(w + 0.6, y0, d + 0.6, 0.02), { pal: 'base', tone: 'mid', name: "石造平台", pos: [X, y0 / 2, 0] });
    part(hg, box(w, h1, d, 0.02), { pal: 'paper', tone: 'lo', name: "下層(剖開以露出佛像)", pos: [X, y0 + h1 / 2, 0], mat: glass });
    const cols = swarm(hg, cyl(0.07, h1, 12), 40, { pal: 'paper', tone: 'lo', name: "柱(正面七開間)" });
    cols.begin(); for (let i = 0; i <= 7; i++) { const x = X - w / 2 + w * i / 7; cols.put(x, y0 + h1 / 2, d / 2); cols.put(x, y0 + h1 / 2, -d / 2); } cols.end();
    // the skirt roof round the lower storey: a frame of four sloping eaves, open over the middle
    for (const [x, z, sw, sd, rx, rz] of [[0, d / 2 + 0.35, w + 1.3, 0.8, 0.35, 0], [0, -d / 2 - 0.35, w + 1.3, 0.8, -0.35, 0], [w / 2 + 0.35, 0, 0.8, d, 0, -0.35], [-w / 2 - 0.35, 0, 0.8, d, 0, 0.35]])
      part(hg, box(sw, 0.1, sd, 0.02), { pal: 'base', tone: 'mid', name: "裳階屋頂(mokoshi),覆瓦", pos: [X + x, y0 + h1 + 0.05, z], rot: [rx, 0, rz], ex: [0, 0.4, 0] });
    const kara = vault(hg, { at: [X, y0 + h1 + 0.05, d / 2 + 0.55], w: 1.5, len: 1.0, t: 0.12, pal: 'base', name: "正面上方的曲線山牆(唐破風,karahafu)" });
    kara.scale.y = 0.55;
    part(hg, box(1.0, 0.08, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: "窗(開啟以露出佛的面容)", pos: [X, y0 + h1 + 0.62, d / 2 + 0.02] });
    part(hg, box(w - 0.9, h2, d - 1.0, 0.02), { pal: 'paper', tone: 'lo', name: "上層樓", pos: [X, y0 + h1 + h2 / 2, 0], mat: glass });
    const ry = y0 + h1 + h2;
    roof(hg, { at: [X, ry, 0], w: w + 0.9, d: d + 0.7, h: 1.45, ridge: w - 2.2, name: "大型歇山頂(陶瓦)" });
    for (const sx of [-1, 1]) part(hg, box(0.12, 0.38, 0.2, 0.03), { pal: 'paper', tone: 'hi', name: "鍍金的鴟尾裝飾(shibi)", pos: [X + sx * (w - 2.2) / 2, ry + 1.45 + 0.2, 0], rot: [0, 0, -sx * 0.25], ex: [0, 0.8, 0] });
    const og = asm('oldhall', root, { title: "最初的大殿（752）", sub: `寬約 ${M.TODAI.wideOld} m：重建的這座較窄` });
    const ghost = own(part(og, box(M.TODAI.wideOld / 10, ry + 1.4, d + 0.2, 0.02), { pal: 'dark', tone: 'faint', name: "最初大殿的輪廓", pos: [X, (ry + 1.4) / 2, 0], mat: shadeMat('dark', { opacity: 0.12 }) }));
    // the Buddha: about 15 m seated, on a lotus throne of upturned petals, before a great halo of small Buddhas
    const bg = asm('buddha', root, { title: "大佛（毘盧遮那佛）", sub: `青銅鑄造，約 ${M.TODAI.buddha} m，開眼於 ${M.TODAI.eye}` });
    const bz = -0.5;
    part(bg, cyl(1.05, 0.3, 32, 0.85), { pal: 'base', tone: 'mid', name: "蓮花座:花瓣上刻有佛世界", pos: [X, y0 + 0.15, bz] });
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16; part(bg, new THREE.SphereGeometry(0.2, 10, 6).scale(1, 0.55, 0.4), { pal: 'base', tone: 'lo', name: "蓮花瓣", pos: [X + 1.0 * Math.sin(a), y0 + 0.22, bz + 1.0 * Math.cos(a)], rot: [0.5, a, 0] }); }
    buddha(bg, { at: [X, y0 + 0.3, bz], s: M.TODAI.buddha * S, pal: 'red', name: "大佛" });
    part(bg, cyl(1.35, 0.05, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "光背(mandorla),嵌有小佛", pos: [X, y0 + 1.4, bz - 0.55] });
    for (let i = 0; i < 14; i++) { const a = Math.PI * (0.05 + 0.9 * i / 13) - Math.PI / 2 + Math.PI / 2; part(bg, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'base', tone: 'lo', name: "光背上的小佛", pos: [X + 1.15 * Math.cos(a), y0 + 1.4 + 1.15 * Math.sin(a), bz - 0.5] }); }
    // the Great South Gate: columns through two storeys, two hipped roofs; the Nio in the bays facing the passage
    const gg = asm('nandaimon', root, { title: "南大門（Nandaimon）", sub: "重建於 12 世紀末" });
    const GW = 2.9, GD = 1.1;
    for (let i = 0; i < 6; i++) for (const zz of [-GD / 2, 0, GD / 2]) part(gg, cyl(0.05, 1.95, 10), { pal: 'paper', tone: 'mid', name: "柱,貫穿上下兩層", pos: [X - GW / 2 + GW * i / 5, 0.975, gz + zz] });
    for (const y of [0.9, 1.5]) for (const zz of [-GD / 2, GD / 2]) part(gg, box(GW + 0.1, 0.05, 0.05, 0.01), { pal: 'paper', tone: 'lo', name: "貫穿各柱的穿插枋(大佛樣)", pos: [X, y, gz + zz] });
    roof(gg, { at: [X, 1.15, gz], w: GW + 0.7, d: GD + 0.8, h: 0.3, ridge: GW, name: "門的下層屋頂" });
    roof(gg, { at: [X, 1.95, gz], w: GW + 0.8, d: GD + 0.9, h: 0.6, ridge: GW - 0.4, name: "門的上層屋頂" });
    const ng = asm('nio', root, { title: "仁王護法", sub: `運慶、快慶與慶派，${M.TODAI.nioYear}：約 ${M.TODAI.nio} m` });
    for (const sx of [-1, 1]) { part(ng, box(0.32, 0.08, 0.32, 0.01), { pal: 'base', tone: 'mid', name: "岩石形的底座", pos: [X + sx * 0.88, 0.04, gz] }); standing(ng, { at: [X + sx * 0.88, 0.08, gz], s: M.TODAI.nio * S, rotY: -sx * Math.PI / 2, pal: 'blue', kind: 'guardian', side: sx > 0 ? -1 : 1, name: sx < 0 ? "仁王像,張口(阿形,Agyo)" : "仁王像,閉口(吽形,Ungyo)" }); }
    labels.push(mark("大佛", () => V(X, 3.0, bz)), mark("最初的大殿", () => V(X - M.TODAI.wideOld / 20 + 0.6, ry + 1.7, d / 2), 'axis'), mark("仁王", () => V(X + 0.9, 1.2, gz + 0.6), 'axis'), mark("南門", () => V(X - 2.3, 2.4, gz), 'axis'));
    ups.push(s => { alpha(ghost, 0.18 * M.ghostU(M.U(s, 'todaiji'))); });
  }

  // ---------- 8.2 the Lakshmana temple: on its platform, roofs rising in steps to the tower over the sanctum ----------
  {
    // 1 unit ≈ 5 m. On a high platform (jagati) with a shrine at each corner, the temple runs east (+x, the entrance) to
    // west: porch, hall, great hall with balconied windows, vestibule, and the sanctum in its ambulatory, all on a
    // moulded base, the walls banded with sculpture; the roofs are stacks of tiers, each higher than the last, up to the
    // curved tower (shikhara) clustered with smaller spires (urushringas)
    const X = ST.lakshmana, J = 0.55, yb = J + 0.4, yw = yb + 1.05;
    ground(root, { at: [X, 0, 0], w: 13, d: 8, name: "卡朱拉霍" });
    const pg = asm('platform', root, { title: "高台基（jagati）", sub: "環繞神廟的步道" });
    part(pg, box(10, J * 0.6, 6.0, 0.02), { pal: 'base', tone: 'mid', name: "平台(jagati),其下層有線腳裝飾", pos: [X, J * 0.3, 0] });
    part(pg, box(9.6, J * 0.4, 5.6, 0.02), { pal: 'base', tone: 'mid', name: "台基（jagati）", pos: [X, J * 0.8, 0] });
    for (let k = 0; k < 5; k++) part(pg, box(0.25, J * (k + 1) / 5, 1.1, 0.01), { pal: 'base', tone: 'lo', name: "自東側而上的階梯", pos: [X + 6.2 - 0.25 * k, J * (k + 1) / 10, 0] });
    // the compartments, east to west: [name, x0, x1, half-width, open?]
    const AS = [];
    const C = [['porch', 2.1, 2.9, 0.6, 1], ['hall', 1.2, 2.1, 0.85, 1], ["大殿", -0.3, 1.2, 1.35, 1], ['vestibule', -0.8, -0.3, 0.85, 0], ['sanctum', -2.9, -0.8, 1.3, 0]];
    const body = new THREE.Group(); root.add(body);
    part(body, box(5.9, 0.22, 2.9, 0.02), { pal: 'paper', tone: 'mid', name: "線腳底座(adhisthana)", pos: [X - 0.05, J + 0.11, 0] });
    const niches = swarm(body, box(0.09, 0.2, 0.04, 0.01), 400, { pal: 'paper', tone: 'faint', name: "牆帶上的雕刻人像:諸神、天女、成雙的男女" });
    niches.begin();
    C.forEach(([nm, a, b, hw, open], i) => {
      const xm = X + (a + b) / 2, L = b - a, g = i === 4 ? asm('shikhara', root, { title: "聖室與它的塔（shikhara）", sub: "神龕室（garbhagriha）位於一座塔尖山脈之下" }) : asm(`roof${i}`, root, { title: M.LAK.roofs[i], sub: "屋頂比前一層再高一階" });
      AS[i] = g;
      part(g, box(L, yb - J - 0.22, hw * 2 + 0.1, 0.01), { pal: 'paper', tone: 'mid', name: `${M.LAK.roofs[i]}:線腳底座`, pos: [xm, J + 0.22 + (yb - J - 0.22) / 2, 0] });
      part(g, box(L, yw - yb, hw * 2, 0.02), { pal: i === 4 ? 'red' : 'paper', tone: 'mid', name: i === 4 ? "聖室(garbhagriha),供奉毘濕奴,四周環繞著繞行廊" : `${M.LAK.roofs[i]}：有雕刻的牆面`, pos: [xm, (yb + yw) / 2, 0] });
      for (const sz of [-1, 1]) {
        if (open || i === 4) {
          const bw = Math.min(L * 0.8, 1.0), x = i === 4 ? X - 1.85 : xm;
          part(g, box(bw, 0.32, 0.22, 0.01), { pal: 'paper', tone: 'mid', name: "陽台欄牆,附有斜靠背座(kakshasana)", pos: [x, yb + 0.2, sz * (hw + 0.1)], rot: [sz * 0.25, 0, 0] });
          part(g, box(bw - 0.1, 0.5, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "陽台的敞開窗口", pos: [x, yb + 0.62, sz * (hw + 0.005)] });
          part(g, box(bw + 0.25, 0.05, 0.42, 0.01), { pal: 'paper', tone: 'mid', name: "陽台上方的簷(chhadya)", pos: [x, yw - 0.1, sz * (hw + 0.12)], rot: [-sz * 0.3, 0, 0] });
        }
        if (!open) for (const y of [yb + 0.25, yb + 0.65]) for (let x = a + 0.12; x < b - 0.05; x += 0.13) if (i !== 4 || Math.abs(X + x - (X - 1.85)) > 0.6) niches.put(X + x, y, sz * (hw + 0.02));
      }
    });
    // the roofs: tiers stacked into pyramids, a bell and a ribbed disc (amalaka) on each; the last, the shikhara
    const bell = (g, x, y, r, name) => { part(g, lathe([[r, 0], [r * 0.7, r * 0.5], [r * 0.45, r * 0.8], [0, r * 0.85]], 20), { pal: 'paper', tone: 'mid', name: `${name}:鐘形頂部`, pos: [x, y, 0] }); part(g, new THREE.SphereGeometry(r * 0.4, 16, 8).scale(1, 0.4, 1), { pal: 'paper', tone: 'mid', name: `${name}:有稜的圓盤(amalaka)`, pos: [x, y + r * 0.9, 0] }); };
    const tiers = (g, x, w, d, h, n, name) => { for (let k = 0; k < n; k++) { const f = 1 - 0.72 * k / n; part(g, box(w * f, h / n * 0.62, d * f, 0.01), { pal: 'paper', tone: 'mid', name: `${name}:層層疊起的金字塔形屋頂`, pos: [x, yw + h * (k + 0.31) / n, 0] }); } bell(g, x, yw + h, Math.min(w, d) * 0.22, name); return yw + h + Math.min(w, d) * 0.22; };
    const peaks = [[X + 6.4, J]];
    [[0.95, 1.4, 0.55, 4], [1.0, 2.0, 0.95, 6], [1.6, 3.0, 1.5, 8], [0.6, 1.9, 1.75, 7]].forEach(([w, d, h, n], i) => { const [, a, b] = C[i], x = X + (a + b) / 2; peaks.push([x, tiers(AS[i], x, w, d, h, n, M.LAK.roofs[i])]); });
    // the shikhara: a curved square tower, banded by storeys, clustered with half-spires on its faces and at its corners
    const sg = AS[4], xs = X - 1.85, Hs = 3.3, Rs = 1.45;
    tower(sg, { at: [xs, yw, 0], r: Rs, h: Hs, bulge: 0.12, pal: 'red', name: "塔（shikhara）", ex: [0, 0.5, 0] });
    for (let k = 1; k < 9; k++) { const t = k / 9, hs = Rs * (1 - t) * (1 + 0.12 * Math.sin(Math.PI * t)) * Math.SQRT1_2 * 2 + 0.05; part(sg, box(hs, 0.04, hs, 0.005), { pal: 'red', tone: 'hi', name: "塔的層次線", pos: [xs, yw + Hs * t, 0], ex: [0, 0.5, 0] }); }
    for (const [ox, oz, hh, rr] of [[-0.85, 0, 0.62, 0.7], [0, 0.85, 0.62, 0.7], [0, -0.85, 0.62, 0.7], [-0.95, 0.95, 0.4, 0.45], [-0.95, -0.95, 0.4, 0.45], [0.95, 0.95, 0.4, 0.45], [0.95, -0.95, 0.4, 0.45], [-1.15, 0, 0.36, 0.42], [0, 1.15, 0.36, 0.42], [0, -1.15, 0.36, 0.42]])
      tower(sg, { at: [xs + ox, yw, oz], r: rr, h: Hs * hh, bulge: 0.15, pal: 'red', name: "較小的塔尖（urushringa）", ex: [ox * 0.4, 0.3, oz * 0.4] });
    part(sg, new THREE.ConeGeometry(0.1, 0.3, 12), { pal: 'red', tone: 'hi', name: "頂飾(kalasha),一只水罐", pos: [xs, yw + Hs + 0.3, 0], ex: [0, 0.7, 0] });
    peaks.push([xs, yw + Hs + 0.45]);
    niches.end();
    const cg = asm('corners', root, { title: "四座角落神龕", sub: "連同主殿共五座神龕：五廟式（panchayatana）布局" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 4.2, z = sz * 2.25;
      part(cg, box(0.8, 0.18, 0.8, 0.02), { pal: 'blue', tone: 'mid', name: "角落神龕:基座", pos: [x, J + 0.09, z] });
      part(cg, box(0.6, 0.5, 0.6, 0.02), { pal: 'blue', tone: 'mid', name: "角落神龕:聖室", pos: [x, J + 0.43, z] });
      part(cg, box(0.3, 0.32, 0.25, 0.02), { pal: 'blue', tone: 'mid', name: "角落神龕:門廊", pos: [x + 0.42, J + 0.34, z] });
      tower(cg, { at: [x, J + 0.68, z], r: 0.42, h: 0.85, bulge: 0.12, pal: 'blue', name: "角落神龕：塔" });
    }
    // the roofline: a red line climbing from the steps over each roof in turn to the top of the tower
    const lg = asm('roofline', root, { title: "逐級升高的屋頂", sub: "像一列朝向須彌山的山峰" });
    const tr = trail(lg, 160, { r: 0.04, name: "山頂上方的線條" });
    const at = (c, q) => { const i = Math.min(Math.floor(c), peaks.length - 2), f = c - i, [x0, y0] = peaks[i], [x1, y1] = peaks[i + 1]; return q.set(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + 0.12, 0); };
    labels.push(mark('shikhara', () => V(xs, yw + Hs + 1.0, 0)), mark("東側入口", () => V(X + 6.6, 0.8, 0.9), 'axis'), mark("角落神龕", () => V(X + 4.2, 2.4, 2.25), 'axis'));
    ups.push(s => { const r = M.riseU(M.U(s, 'lakshmana')), c = r.reduce((a, b) => a + b, 0); tr.draw((f, q) => at(c * f, q), c / 5 > 0.004 ? 1 : 0); });
  }

  // ---------- 8.2 Fan Kuan: a tall scroll; the mountain fills the top, the travelers tiny at the foot ----------
  {
    // 206.3 × 103.3 cm: boulders across the foot; a ridge of trees in the middle with a temple roof showing at the right
    // and the mule train coming along the path below it; a band of mist; then the great mountain wall rising to the top,
    // shrubs along its crest, a thin waterfall down its right side, lower peaks either side
    const X = ST.fankuan, pan = panel(root, { at: [X, 0.2, 0], w: 2.3, h: 2.3 * M.FAN.h / M.FAN.w, frame: 0.07, pal: 'board', name: "掛軸(絹本墨與色)" });
    const fg = asm('foreground', root, { title: "前景的巨石", sub: "近處，位於底部邊緣" });
    blob(fg, pan, [[0, 0], [0.62, 0], [0.58, 0.06], [0.48, 0.12], [0.36, 0.16], [0.22, 0.17], [0.1, 0.14], [0, 0.15]], { pal: 'dark', name: "山腳下的大巨石", smooth: 50 });
    blob(fg, pan, [[0.6, 0], [1, 0], [1, 0.08], [0.86, 0.1], [0.72, 0.07]], { pal: 'dark', name: "巨石", smooth: 30 });
    blob(fg, pan, [[0.02, 0.15], [0.08, 0.15], [0.07, 0.24], [0.03, 0.26]], { pal: 'base', name: "在岩石間傾瀉而下的溪流", lift: 0.05 });
    const mg = asm('middle', root, { title: "中景", sub: "山脊上的樹木，其間有一座寺廟屋頂" });
    blob(mg, pan, [[0.28, 0.2], [0.5, 0.21], [0.75, 0.22], [1, 0.24], [1, 0.36], [0.92, 0.4], [0.82, 0.37], [0.7, 0.39], [0.6, 0.35], [0.5, 0.36], [0.42, 0.3], [0.32, 0.27]], { pal: 'dark', tone: 'mid', name: "岩石與樹木構成的山脊", smooth: 60 });
    let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 16; k++) { const u = 0.36 + 0.62 * rnd(), v = 0.32 + 0.06 * rnd(); blob(mg, pan, oval(u, v, 0.022, 0.03, 10), { pal: 'ink', name: "樹冠,點狀的葉叢", lift: 0.05 }); }
    blob(mg, pan, [[0.74, 0.38], [0.84, 0.38], [0.82, 0.405], [0.76, 0.405]], { pal: 'base', name: "樹林間的寺廟屋頂", lift: 0.08 });
    blob(mg, pan, [[0.4, 0.19], [1, 0.2], [1, 0.215], [0.4, 0.205]], { pal: 'base', name: "路徑", lift: 0.05 });
    const mt = asm('mountain', root, { title: "巨大的山", sub: "在一帶雲霧後方升起，占滿卷軸的三分之二" });
    blob(mt, pan, [[0.0, 0.46], [0.04, 0.6], [0.12, 0.64], [0.2, 0.6], [0.24, 0.48]], { pal: 'base', name: "較低的山峰,左側", smooth: 30 });
    blob(mt, pan, [[0.76, 0.48], [0.82, 0.62], [0.92, 0.66], [1, 0.6], [1, 0.46]], { pal: 'base', name: "較低的山峰,右側", smooth: 30 });
    const main = [[0.12, 0.46], [0.15, 0.62], [0.2, 0.8], [0.24, 0.9], [0.32, 0.95], [0.44, 0.97], [0.56, 0.96], [0.68, 0.93], [0.76, 0.86], [0.8, 0.72], [0.84, 0.46]];
    blob(mt, pan, [...main], { pal: 'dark', tone: 'mid', name: "主峰,一面岩壁", smooth: 60, lift: 0.05 });
    const peak = polyGuide(mt, pan, sm(main, 40, false), { pal: 'blue', r: 0.028, name: "主峰輪廓", lift: 0.12 });
    // the texture strokes (raindrop dots and short vertical strokes) down the face, the shrubs on the crest
    for (let k = 0; k < 34; k++) { const u = 0.2 + 0.58 * rnd(), v = 0.5 + 0.36 * rnd(), L = 0.03 + 0.05 * rnd(); guide(mt, pan, [u, v], [u + 0.004, v - L], { pal: 'ink', r: 0.007, name: "皴法(雨點皴)", lift: 0.1 }); }
    for (let k = 0; k < 22; k++) { const t = k / 21, p = sm(main, 40, false)[Math.round(6 + 26 * t)]; blob(mt, pan, oval(p[0], p[1] - 0.005, 0.014, 0.012, 8), { pal: 'ink', name: "山頂上的灌木", lift: 0.1 }); }
    blob(mt, pan, [[0.69, 0.84], [0.705, 0.84], [0.7, 0.58], [0.688, 0.58]], { pal: 'paper', tone: 'hi', name: "一道細細的瀑布", lift: 0.1 });
    blob(mt, pan, [[0.0, 0.4], [1, 0.4], [1, 0.47], [0, 0.47]], { pal: 'board', tone: 'faint', name: "一帶薄霧", lift: 0.0 });
    const tg = asm('travelers', root, { title: "旅人", sub: "右下方的一支驢隊；簽名藏在旁邊的樹叢中" });
    const mules = [0, 1, 2, 3, 4].map(i => { const m = blob(tg, pan, i ? [[0, 0.215], [0.028, 0.215], [0.03, 0.235], [0.036, 0.245], [0.03, 0.25], [0.022, 0.236], [0.004, 0.236], [0, 0.25]] : [[0.006, 0.215], [0.018, 0.215], [0.02, 0.245], [0.012, 0.255], [0.004, 0.245]], { pal: 'red', tone: 'hi', name: i ? "騾子,載滿貨物" : "手持杖的旅人", lift: 0.08 }); m.userData.home = null; m.userData.x0 = m.position.x; return m; });
    labels.push(mark('travelers', () => pan.P(0.84, 0.13, 0.3)), mark('mist', () => pan.P(1.12, 0.43, 0.1), 'axis'), mark("山", () => pan.P(0.5, 1.03, 0.2), 'axis'), mark('waterfall', () => pan.P(0.84, 0.7, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'fankuan'); peak.set(smooth(0.05, 0.5, u) * (1 - smooth(0.92, 1, u)));
      const k = M.muleU(u); mules.forEach((m, i) => m.position.x = m.userData.x0 + (0.72 - 0.28 * k + 0.045 * i) * pan.w);
    });
  }

  // ---------- 8.2 Nataraja: Shiva dancing in a ring of fire, one foot on the dwarf of ignorance, the other raised ----------
  {
    // the Chola type: Shiva on his bent right leg, its foot on Apasmara lying on a double lotus; the left leg lifted and
    // swung out; four arms (drum, fire, "fear not", the trunk-like arm pointing to the raised foot); locks of hair flying
    // out level from a tall crown, Ganga caught in them; an arch of fire rising from the pedestal; a rectangular base with
    // lugs for the carrying poles
    const X = ST.nataraja, cy = 2.1, cz = -0.25;
    const pg = asm('pedestal', root, { title: "蓮花座", sub: "用桿子抬著遊行" });
    part(pg, box(2.7, 0.28, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "基座,側面有線腳", pos: [X, 0.14, 0] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(0.1, 0.03, 8, 16), { pal: 'base', tone: 'mid', name: "穿抬桿用的耳環", pos: [X + sx * 1.42, 0.14, 0], rot: [0, Math.PI / 2, 0] });
    part(pg, cyl(0.95, 0.14, 40, 0.8), { pal: 'base', tone: 'mid', name: "蓮花座:花瓣向下", pos: [X, 0.35, 0] });
    part(pg, cyl(0.8, 0.14, 40, 0.95), { pal: 'base', tone: 'mid', name: "蓮花座:花瓣向上", pos: [X, 0.49, 0] });
    const top = 0.56;
    const rg = asm('ring', root, { title: "火環(prabhamandala)", sub: "宇宙，創造也毀滅" });
    const ring = new THREE.Group(); ring.position.set(X, cy, cz); rg.add(ring);
    const a0 = -0.62, arc = Math.PI + 1.24, R = 1.55;
    part(ring, new THREE.TorusGeometry(R, 0.055, 10, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'hi', name: "火環" });
    part(ring, new THREE.TorusGeometry(R - 0.14, 0.03, 8, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'mid', name: "內環" });
    for (let i = 0; i < 34; i++) { const a = a0 + arc * (i + 0.5) / 34; for (const [da, l, s] of [[0, 0.26, 0.07], [-0.05, 0.16, 0.045], [0.05, 0.16, 0.045]]) part(ring, new THREE.ConeGeometry(s, l, 6), { pal: 'blue', tone: 'mid', name: "火焰,三叉", pos: [(R + l / 2) * Math.cos(a + da), (R + l / 2) * Math.sin(a + da), 0], rot: [0, 0, a + da - Math.PI / 2] }); }
    // the ring's two feet: makara (sea-monster) heads on the pedestal, the arch rising from their mouths
    for (const sx of [-1, 1]) { const e = [sx * R * Math.cos(a0), cy + R * Math.sin(a0), cz]; strut(rg, [X + e[0], e[1], cz], [X + e[0], top, cz], 0.05, { pal: 'blue', name: "環的立柱" }); part(rg, box(0.24, 0.16, 0.18, 0.04), { pal: 'blue', tone: 'mid', name: "摩羯頭(makara),環自其口中升起", pos: [X + e[0] + sx * 0.05, top + 0.1, cz] }); }
    // Shiva, built in the pose (1 unit ≈ the figure's 1/2.4)
    const sg = asm('shiva', root, { title: "舞王濕婆", sub: "四隻手臂，一隻腳抬起：創造、毀滅、保護、解脫" });
    const fig = new THREE.Group(); fig.position.set(X, 0, 0); sg.add(fig);
    const o = name => ({ pal: 'red', tone: 'mid', name: `濕婆:${name}` });
    const L = (a, b, r, nm, r2) => strut(fig, a, b, r, { ...o(nm), r2 });
    const hipR = [-0.13, 1.82, 0], kneeR = [-0.42, 1.36, 0.1], footR = [-0.2, 0.98, 0.08], hipL = [0.13, 1.82, 0], kneeL = [0.6, 1.68, 0.16], footL = [0.95, 1.3, 0.14];
    L(hipR, kneeR, 0.1, "右腿,彎曲,承載重量", 0.12); L(kneeR, footR, 0.075, "右脛", 0.09);
    part(fig, box(0.12, 0.06, 0.24, 0.03), { ...o("右腳,踩在阿帕斯馬拉(Apasmara)身上"), pos: [footR[0], footR[1] - 0.02, footR[2] + 0.06] });
    L(hipL, kneeL, 0.1, "左腿,抬起並向外甩出", 0.12); L(kneeL, footL, 0.075, "左脛", 0.09);
    part(fig, box(0.06, 0.2, 0.12, 0.03), { ...o("抬起的左腳,朝下指"), pos: [footL[0] + 0.03, footL[1] - 0.08, footL[2]], rot: [0, 0, 0.4] });
    part(fig, cyl(0.2, 0.22, 20, 0.17).scale(1, 1, 0.75), { ...o("短腰布(dhoti),繫著腰帶"), pos: [0, 1.88, 0] });
    part(fig, cyl(0.13, 0.5, 20, 0.22).scale(1, 1, 0.65), { ...o("軀幹,腰身纖細"), pos: [0, 2.24, 0] });
    part(fig, new THREE.TorusGeometry(0.17, 0.02, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.7), { ...o("聖線與項鍊"), pos: [0, 2.4, 0.02] });
    part(fig, cyl(0.06, 0.12, 12), { ...o('neck'), pos: [0, 2.54, 0] });
    part(fig, new THREE.SphereGeometry(0.14, 20, 14).scale(0.9, 1.1, 0.95), { ...o("頭部,平靜,額上有第三隻眼"), pos: [0, 2.72, 0] });
    part(fig, cyl(0.07, 0.3, 14, 0.12), { ...o("髮辮冠(jata mukuta)"), pos: [0, 2.98, -0.02] });
    part(fig, new THREE.CircleGeometry(0.2, 16, 0, Math.PI), { ...o("扇形冠飾,上有骷髏與新月"), pos: [0, 3.08, -0.05] });
    const sh = [-0.25, 2.44, 0], shL = [0.25, 2.44, 0];
    L(sh, [-0.6, 2.5, -0.06], 0.05, "右上臂(後方)"); L([-0.6, 2.5, -0.06], [-0.66, 2.86, -0.06], 0.04, "右上前臂");
    part(fig, cyl(0.07, 0.07, 12, 0.03), { ...o("右上手持鼓(damaru):創造"), pos: [-0.66, 2.95, -0.06] }); part(fig, cyl(0.03, 0.07, 12, 0.07), { ...o("右上手持鼓(damaru):創造"), pos: [-0.66, 3.02, -0.06] });
    L(shL, [0.6, 2.5, -0.06], 0.05, "左上臂(後方)"); L([0.6, 2.5, -0.06], [0.7, 2.82, -0.06], 0.04, "左上前臂");
    part(fig, new THREE.ConeGeometry(0.07, 0.22, 10), { ...o("左上掌中的火焰:毀滅"), pos: [0.72, 2.97, -0.06] });
    L(sh, [-0.44, 2.16, 0.16], 0.05, "右下臂"); L([-0.44, 2.16, 0.16], [-0.36, 2.44, 0.36], 0.04, "右下前臂,纏繞著一條眼鏡蛇");
    part(fig, box(0.1, 0.14, 0.03, 0.01), { ...o("右下手,掌心向外:「無畏」(施無畏印,abhaya)"), pos: [-0.35, 2.52, 0.38] });
    part(fig, new THREE.TorusGeometry(0.05, 0.015, 6, 14), { ...o("纏繞在前臂上的眼鏡蛇"), pos: [-0.4, 2.3, 0.27], rot: [1.2, 0, 0] });
    L(shL, [0.14, 2.24, 0.34], 0.05, "左下臂,橫擺過胸前"); L([0.14, 2.24, 0.34], [0.52, 2.08, 0.32], 0.04, "左下前臂,如象鼻(象手式,gajahasta)");
    part(fig, box(0.06, 0.15, 0.08, 0.02), { ...o("左下手,朝抬起的腳下垂:解脫"), pos: [0.58, 2.0, 0.32], rot: [0, 0, 0.5] });
    // the locks, flying out level on both sides as he spins; Ganga, a tiny figure, caught in those on his right
    const locks = [-1, 1].flatMap(sx => [0, 1, 2, 3, 4].map(k => { const r = rod(sg, { r: 0.018, pal: 'red', name: "飛揚的髮絲" }); r.userData.home = null; return { r, sx, k }; }));
    const ganga = part(sg, new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1.6, 0.6), { pal: 'red', tone: 'hi', name: "恆河女神甘伽(Ganga),在他的髮間" }); ganga.userData.home = null;
    const sash = rod(sg, { r: 0.03, pal: 'red', name: "腰帶,從腰間飄出" });
    const dg = asm('apasmara', root, { title: "阿帕斯馬拉，無知的侏儒", sub: "被右腳踩住" });
    part(dg, cyl(0.13, 0.75, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "阿帕斯馬拉,躺在蓮花上", pos: [X - 0.15, top + 0.17, 0.1] });
    part(dg, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'dark', tone: 'mid', name: "阿帕斯馬拉的頭,向上看", pos: [X + 0.32, top + 0.22, 0.12] });
    strut(dg, [X + 0.2, top + 0.24, 0.16], [X + 0.05, top + 0.42, 0.22], 0.03, { pal: 'dark', name: "阿帕斯馬拉的手臂,握著一條蛇" });
    labels.push(mark("抬起的腳", () => V(X + 1.3, 1.25, 0.3)), mark("火環", () => V(X + 1.9, cy + 1.3, 0), 'axis'), mark("阿帕斯馬拉", () => V(X - 1.0, 0.65, 0.4), 'axis'), mark('drum', () => V(X - 0.95, 3.15, 0), 'axis'));
    const P0 = V(), P1 = V();
    ups.push(s => {
      const w = M.swayU(M.U(s, 'nataraja'));
      fig.rotation.set(0, 0.12 * w, 0.02 * w);
      ring.rotation.z = 0.03 * w;
      fig.updateWorldMatrix(true, false);
      const hd = fig.localToWorld(P0.set(0, 2.82, -0.04));
      for (const { r, sx, k } of locks) { P1.set(hd.x + sx * (0.75 + 0.06 * k), hd.y + 0.2 - 0.12 * k + 0.07 * w * sx, hd.z - 0.05); setRod(r, hd, P1); }
      ganga.position.set(hd.x - 0.55, hd.y + 0.08 - 0.03 * w, hd.z);
      const wa = fig.localToWorld(P0.set(-0.15, 1.9, 0)); setRod(sash, wa, P1.set(wa.x - 0.75, wa.y + 0.15 + 0.06 * w, wa.z - 0.1));
    });
  }

  // ---------- 8.2 Night Attack: the handscroll opened an arm's length at a time, right to left, to the burning palace ----------
  {
    // laid on a low table, 41.3 × 700.3 cm. Right end: courtiers' ox-carriages and runners rushing in; then warriors
    // massing at the gate; the centre: the palace (roofs seen from above at a slant) in flames and smoke, fighting in
    // the courtyards; then the army riding off to the left with the retired emperor's carriage; at the left end, a lone
    // rider. Figures are flat silhouettes on the paper, as painted; each stretch fades with the reading window.
    const X = ST.sanjo, L = 14, Hs = L * M.SANJO.h / M.SANJO.w, y = 0.45, win = M.ARM / M.SANJO.w * L * 2.2;   // the window drawn a little wider than an arm's length, to read
    const P = (u, v = 0.5, lift = 0) => V(X + (u - 0.5) * L, y + lift, -(v - 0.5) * Hs);
    ground(root, { at: [X, y - 0.1, 0], w: L + 2, d: 3, name: "矮桌" });
    const sg = asm('scroll', root, { title: "手卷", sub: `${M.SANJO.h} × ${M.SANJO.w} cm(畫面)，由右向左閱讀` });
    const NT = 56, tiles = Array.from({ length: NT }, (_, i) => { const t = own(part(sg, box(L / NT * 1.01, 0.04, Hs, 0.005), { pal: 'board', tone: 'faint', name: "卷軸的紙", pos: P((i + 0.5) / NT).toArray() })); return { t, u: (i + 0.5) / NT }; });
    // silhouettes, in units of their height, facing left (+x right, +y up the painting)
    const SH = {
      rider: [[-0.55, 0.62], [-0.42, 0.78], [-0.3, 0.62], [-0.12, 0.66], [-0.08, 1.0], [-0.02, 1.12], [0.06, 1.0], [0.1, 0.7], [0.4, 0.68], [0.55, 0.55], [0.5, 0.45], [0.42, 0.45], [0.42, 0.0], [0.34, 0.0], [0.32, 0.38], [-0.2, 0.38], [-0.24, 0.0], [-0.32, 0.0], [-0.32, 0.45], [-0.42, 0.6], [-0.52, 0.52]],
      man: [[-0.1, 0], [0.04, 0], [0.06, 0.5], [0.14, 0.7], [0.05, 0.8], [0.06, 0.98], [-0.06, 0.98], [-0.05, 0.8], [-0.16, 0.6], [-0.08, 0.5]],
      cart: [[-0.5, 0.18], [0.35, 0.18], [0.35, 0.78], [0.45, 0.9], [-0.62, 0.9], [-0.5, 0.78]],
      wheel: oval(0, 0.2, 0.22, 0.22, 14),
      flame: [[-0.3, 0], [0.3, 0], [0.2, 0.4], [0.32, 0.62], [0.1, 0.55], [0.08, 1.0], [-0.06, 0.6], [-0.22, 0.8], [-0.16, 0.4]],
      smoke: oval(0, 0.5, 0.6, 0.45, 18),
      roof: [[-0.6, 0], [0.4, 0], [0.7, 0.45], [-0.3, 0.45]],
    };
    const bins = new Map();
    // put a silhouette at (u, v) of height h (world units), flipped for rightward, into its assembly's bin
    const put = (key, pal, sh, u, v, h, flip = 1) => {
      const geo = new THREE.ExtrudeGeometry(new THREE.Shape(SH[sh].map(([a, b]) => new THREE.Vector2(a * h * flip, b * h))), { depth: 0.015, bevelEnabled: false }).rotateX(-Math.PI / 2);
      const p = P(u, v, 0.025 + (pal === 'red' ? 0.01 : 0)); geo.translate(p.x, p.y, p.z);
      const k = `${key}|${pal}|${Math.min(Math.floor(u * 24), 23)}`; if (!bins.has(k)) bins.set(k, []); bins.get(k).push(geo.toNonIndexed());
    };
    let seed = 13; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hf = 0.16;   // a figure's height
    // the opening: carriages, runners, riders hurrying left toward the palace
    for (let i = 0; i < 4; i++) { const u = 0.86 + 0.035 * i, v = 0.3 + 0.13 * (i % 3); put('arrival', 'base', 'cart', u, v, hf * 1.3); put('arrival', 'dark', 'wheel', u, v, hf * 1.3); }
    for (let i = 0; i < 16; i++) put('arrival', 'dark', 'man', 0.82 + 0.17 * rnd(), 0.1 + 0.75 * rnd(), hf * 0.8);
    for (let i = 0; i < 8; i++) put('arrival', 'base', 'rider', 0.8 + 0.08 * rnd(), 0.15 + 0.7 * rnd(), hf);
    // the palace: roofs at a slant, flames and smoke boiling up to the top edge
    for (const [u, v, s] of [[0.47, 0.2, 0.5], [0.53, 0.42, 0.6], [0.6, 0.25, 0.55], [0.57, 0.62, 0.4], [0.5, 0.6, 0.35], [0.64, 0.5, 0.4]]) put('fire', 'paper', 'roof', u, v, s);
    for (let i = 0; i < 16; i++) put('fire', 'red', 'flame', 0.46 + 0.2 * rnd(), 0.45 + 0.28 * rnd(), 0.22 + 0.18 * rnd());
    for (let i = 0; i < 9; i++) put('fire', 'dark', 'smoke', 0.45 + 0.22 * rnd(), 0.72 + 0.2 * rnd(), 0.25 + 0.12 * rnd());
    // fighting in the courtyards and at the gates
    for (let i = 0; i < 34; i++) { const u = rnd() < 0.5 ? 0.33 + 0.12 * rnd() : 0.66 + 0.13 * rnd(); put('combat', 'ink', 'man', u, 0.08 + 0.5 * rnd(), hf * 0.8, rnd() < 0.5 ? 1 : -1); }
    for (let i = 0; i < 10; i++) put('combat', 'base', 'rider', 0.68 + 0.1 * rnd(), 0.1 + 0.7 * rnd(), hf, rnd() < 0.3 ? -1 : 1);
    // the army rides off to the left with the emperor's carriage; a lone rider at the end
    for (let i = 0; i < 34; i++) put('riders', 'blue', 'rider', 0.05 + 0.25 * rnd(), 0.12 + 0.6 * rnd(), hf);
    put('riders', 'blue', 'cart', 0.2, 0.42, hf * 1.4); put('riders', 'dark', 'wheel', 0.2, 0.42, hf * 1.4);
    put('riders', 'blue', 'rider', 0.015, 0.35, hf);
    const G = { arrival: asm('arrival', root, { title: "開頭：騎士與車馬疾馳而入", sub: "右端，閱讀從這裡開始" }),
      fire: asm('fire', root, { title: "燃燒的三條殿", sub: "高潮：火焰、濃煙、上皇被擄走" }),
      combat: asm('combat', root, { title: "庭院中的戰鬥", sub: "弓箭手、刀劍、死者" }),
      riders: asm('riders', root, { title: "軍隊馳去", sub: "向左，這是故事推進的方向" }) };
    const NAME = { arrival: "牛車、車夫與騎者", fire: "燃燒的宮殿:屋頂、火焰與濃煙", combat: "交戰的武士", riders: "騎馬離去的武士" };
    const content = [...bins].map(([k, gs]) => { const [key, pal, b] = k.split('|'); const m = own(part(G[key], mergeGeometries(gs), { pal, tone: 'mid', name: NAME[key] })); return { m, u: (+b + 0.5) / 24 }; });
    const rl = asm('rollers', root, { title: "兩個卷軸", sub: "左手展開新的場景，右手捲起已讀過的" });
    const roll = [0, 1].map(() => { const m = part(rl, cyl(0.2, Hs + 0.1, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "捲起的卷軸" }); m.userData.home = null; return m; });
    labels.push(mark("← 閱讀", () => P(0.98, 1.6, 0.3), 'axis'), mark('fire', () => P(0.56, 1.3, 0.5)), mark("騎士離去", () => P(0.15, -0.3, 0.3), 'axis'), mark("車駕抵達", () => P(0.9, -0.3, 0.3), 'axis'));
    ups.push(s => {
      const k = M.scrollU(M.U(s, 'sanjo')), wu = win / L, c = 1 - wu / 2 - k * (1 - wu), a = c - wu / 2, b = c + wu / 2;
      const f = u => (u >= a - 0.02 && u <= b + 0.02 ? 1 : 0.3);
      for (const { t, u } of tiles) alpha(t, f(u)); for (const { m, u } of content) alpha(m, f(u));
      roll[0].position.copy(P(a, 0.5, 0.15)); roll[0].scale.setScalar(0.5 + 0.8 * Math.sqrt(a));
      roll[1].position.copy(P(b, 0.5, 0.15)); roll[1].scale.setScalar(0.5 + 0.8 * Math.sqrt(1 - b));
    });
  }

  // ---------- 8.2 the Forbidden City: moat, wall, and the halls strung on the north–south axis; a visitor walking it ----------
  {
    // 1 unit = 100 m, heights doubled to read. South (+z) to north: the U-shaped Meridian Gate with its five pavilions; the
    // bow of the Golden Water River and its five bridges; the Gate of Supreme Harmony; the great court; the three halls on
    // their three-tiered marble terrace; the inner court's gate and palaces on a terrace of their own, the six eastern and
    // six western palaces either side; the Imperial Garden; the Gate of Divine Prowess in the north wall. Hall sizes are
    // their real ones; their places on the axis are approximate (model.js).
    const X = ST.forbidden, Lz = M.FORB.long / 100, Wx = M.FORB.wide / 100, mw = M.FORB.moat / 100, Z = f => -f * Lz, Hk = 2 / 100;
    ground(root, { at: [X, 0, 0.6], w: Wx + 3, d: Lz + 4.2, name: "北京" });
    const mg = asm('moat', root, { title: "護城河", sub: `寬 ${M.FORB.moat} m` });
    for (const [x, z, w, d] of [[0, -(Lz / 2 + mw / 2 + 0.1), Wx + 2 * mw + 0.2, mw], [0, Lz / 2 + mw / 2 + 0.1, Wx + 2 * mw + 0.2, mw], [-(Wx / 2 + mw / 2 + 0.1), 0, mw, Lz + 0.2], [Wx / 2 + mw / 2 + 0.1, 0, mw, Lz + 0.2]])
      part(mg, box(w, 0.04, d, 0.01), { pal: 'blue', tone: 'mid', name: "護城河", pos: [X + x, 0.02, z] });
    const wg = asm('wall', root, { title: "牆", sub: `高 ${M.FORB.wall} m，四個角各有一座角樓` });
    walls(wg, [[-Wx / 2, -Lz / 2], [Wx / 2, -Lz / 2], [Wx / 2, Lz / 2], [-Wx / 2, Lz / 2], [-Wx / 2, -Lz / 2]], { at: [X, 0, 0], h: M.FORB.wall * Hk, t: 0.08, pal: 'base', name: "宮牆(紅色,上覆黃瓦)" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { part(wg, box(0.22, 0.12, 0.22, 0.02), { pal: 'base', tone: 'mid', name: "角樓", pos: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.06, sz * Lz / 2] }); roof(wg, { at: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.12, sz * Lz / 2], w: 0.3, d: 0.3, h: 0.12, ridge: 0, name: "角樓:多重屋脊的屋頂" }); }
    // a hall: a terrace, a body, a hipped roof (double-eaved for the greatest); w × d in metres
    const hall = (g, z, w, d, hb, name, { dbl = false, base = 0, pyr = false, dx = 0 } = {}) => {
      const W = w / 100, D = d / 100, H = hb * Hk;
      part(g, box(W, H, D, 0.01), { pal: 'paper', tone: 'mid', name, pos: [X + dx, base + H / 2, z] });
      roof(g, { at: [X + dx, base + H, z], w: W + 0.06, d: D + 0.06, h: H * 0.9, ridge: pyr ? 0 : W - D, double: dbl, name: `${name}:屋頂(黃色琉璃瓦)` });
    };
    const A = Object.fromEntries(M.AXIS.map(a => [a.key, asm(a.key, root, { title: a.name, sub: a.court })]));
    // the Meridian Gate: a U of red walls opening south, a hall on top and four pavilions on the wings
    {
      const g = A.wumen, z = Z(M.AXIS[0].z), y = 0.2;
      part(g, box(1.27, y, 0.4, 0.01), { pal: 'base', tone: 'mid', name: "午門:位於五個門洞上方的平台", pos: [X, y / 2, z] });
      for (const sx of [-1, 1]) part(g, box(0.28, y, 0.95, 0.01), { pal: 'base', tone: 'mid', name: "午門:向南伸出的雁翅樓", pos: [X + sx * 0.5, y / 2, z + 0.6] });
      hall(g, z, 60, 25, 10, "午門:正殿", { dbl: true, base: y });
      for (const sx of [-1, 1]) for (const dz of [0.25, 1.0]) { part(g, box(0.16, 0.06, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: "雁翅樓上的亭子", pos: [X + sx * 0.5, y + 0.03, z + dz] }); roof(g, { at: [X + sx * 0.5, y + 0.06, z + dz], w: 0.2, d: 0.2, h: 0.1, ridge: 0, name: "亭子屋頂" }); }
    }
    // the Golden Water River's bow and its five bridges, between the Meridian Gate and the Gate of Supreme Harmony
    const zr = Z(-0.4), river = Array.from({ length: 30 }, (_, i) => { const t = i / 29, x = -1.6 + 3.2 * t; return V(X + x, 0.03, zr - 0.25 * (1 - (x / 1.6) ** 2)); });
    part(mg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(river), 60, 0.05, 6), { pal: 'blue', tone: 'mid', name: "內金水河" });
    for (let i = -2; i <= 2; i++) part(mg, box(0.08, 0.04, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "漢白玉橋(五座)", pos: [X + i * 0.12, 0.06, zr - 0.25 * (1 - (i * 0.12 / 1.6) ** 2)] });
    hall(A.gate, Z(M.AXIS[1].z), 48, 24, 12, "太和門", { base: 0.04 });
    // the outer court: its galleries enclose the great square; the three halls on the 土-shaped terrace
    const sides = asm('sides', root, { title: "配殿與迴廊", sub: "在軸線兩側成對稱排列" });
    const zT = Z(M.AXIS[2].z), zB = Z(M.AXIS[4].z);
    walls(sides, [[-1.0, Z(M.AXIS[1].z) + 0.05], [-1.0, zB - 0.35], [1.0, zB - 0.35], [1.0, Z(M.AXIS[1].z) + 0.05]], { at: [X, 0, 0], h: 0.1, t: 0.12, pal: 'paper', name: "外廷四周的迴廊" });
    for (const sx of [-1, 1]) for (const z of [Z(-0.22), zT]) part(sides, box(0.25, 0.14, 0.4, 0.01), { pal: 'paper', tone: 'lo', name: "廣場旁的配殿", pos: [X + sx * 0.88, 0.07, z] });
    const tg = A.taihe;
    [[2.3, 0.08], [2.15, 0.16], [2.0, 0.24]].forEach(([w, y], i) => { part(tg, box(w, 0.08, zT - zB + 0.75 - 0.1 * i, 0.01), { pal: 'paper', tone: 'mid', name: `漢白玉台基,第 ${i + 1} 層`, pos: [X, y - 0.04, (zT + zB) / 2 + 0.05] }); part(tg, box(w * 0.6, 0.08, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: `漢白玉台基,第 ${i + 1} 層`, pos: [X, y - 0.04, zT + 0.35] }); });
    hall(tg, zT, 64, 37, 13, "太和殿", { dbl: true, base: 0.24 });
    hall(A.zhonghe, Z(M.AXIS[3].z), 24, 24, 9, "中和殿", { base: 0.24, pyr: true });
    hall(A.baohe, zB, 50, 24, 11, "保和殿", { dbl: true, base: 0.24 });
    // the inner court: its gate, the two palaces and the small hall between them, on one terrace; the six palaces each side
    const zq = Z(M.AXIS[5].z), zk = Z(M.AXIS[6].z);
    part(A.qianqing, box(1.0, 0.06, zq - zk + 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "內廷的台基", pos: [X, 0.03, (zq + zk) / 2] });
    hall(A.qianqing, zq + 0.45, 30, 15, 8, "乾清門", { base: 0.02 });
    hall(A.qianqing, zq, 45, 20, 12, "乾清宮", { dbl: true, base: 0.06 });
    hall(A.kunning, (zq + zk) / 2, 15, 15, 7, "交泰殿", { base: 0.06, pyr: true });
    hall(A.kunning, zk, 45, 20, 11, "坤寧宮", { dbl: true, base: 0.06 });
    walls(sides, [[-0.6, zq + 0.55], [-0.6, zk - 0.3], [0.6, zk - 0.3], [0.6, zq + 0.55], [-0.6, zq + 0.55]], { at: [X, 0, 0], h: 0.08, t: 0.06, pal: 'paper', name: "內廷的牆" });
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = X + sx * (0.9 + 0.5 * i), z = zq + 0.3 - 0.45 * j; walls(sides, [[-0.2, -0.18], [0.2, -0.18], [0.2, 0.18], [-0.2, 0.18], [-0.2, -0.18]], { at: [x, 0, z], h: 0.05, t: 0.03, pal: 'paper', name: sx < 0 ? "西六宮之一" : "東六宮之一" }); part(sides, box(0.26, 0.06, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "宮殿", pos: [x, 0.03, z - 0.04] }); }
    for (const sx of [-1, 1]) { const x = X + sx * 2.3; walls(sides, [[-0.45, -0.6], [0.45, -0.6], [0.45, 0.6], [-0.45, 0.6], [-0.45, -0.6]], { at: [x, 0, Z(-0.24)], h: 0.06, t: 0.04, pal: 'paper', name: sx < 0 ? "武英殿及其庭院" : "文華殿及其庭院" }); hall(sides, Z(-0.24), 40, 20, 8, sx < 0 ? "武英殿" : "文華殿", { dx: sx * 2.3 }); }
    // the Imperial Garden, its pavilions and trees, and the Gate of Divine Prowess in the north wall
    const gz = Z(M.AXIS[7].z);
    part(A.garden, box(1.3, 0.03, 0.9, 0.01), { pal: 'base', tone: 'lo', name: "御花園", pos: [X, 0.015, gz] });
    for (const [x, z] of [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2], [0, 0]]) { part(A.garden, box(0.12, 0.05, 0.12, 0.01), { pal: 'paper', tone: 'mid', name: "御花園亭子", pos: [X + x, 0.055, gz + z] }); }
    const trees = swarm(A.garden, new THREE.SphereGeometry(0.035, 8, 6), 40, { pal: 'dark', tone: 'lo', name: "古柏" }); trees.begin(); for (let i = 0; i < 24; i++) trees.put(X - 0.6 + 1.2 * ((i * 7) % 24) / 23, 0.06, gz - 0.4 + 0.8 * ((i * 5) % 12) / 11); trees.end();
    hall(A.garden, -Lz / 2 + 0.05, 40, 15, 12, "神武門(北門)", { dbl: true, base: M.FORB.wall * Hk * 0.6 });
    // the axis and a visitor walking it
    const ag = asm('axis', root, { title: "南北軸線", sub: "從午門穿過各殿，通向皇帝的寢宮" });
    const ax = rod(ag, { r: 0.035, pal: 'red', name: "中軸" }); setRod(ax, V(X, 0.03, Lz / 2 + 1.4), V(X, 0.03, -Lz / 2 - 0.4));
    const walker = part(ag, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "一名向北行走的訪客" }); walker.userData.home = null;
    let here = M.AXIS[0];
    labels.push(mark('N', () => V(X, 0.2, -Lz / 2 - 0.9), 'axis'), mark("午門", () => V(X + 1.6, 0.4, Z(M.AXIS[0].z) + 0.8), 'axis'), mark("太和殿", () => V(X + 2.0, 0.8, zT)), mark("御花園", () => V(X - 1.6, 0.3, gz), 'axis'),
      { ...mark('', () => V(X - Wx / 2 - 1.2, 0.3, Lz / 2 + 1.4), 'board'), text: () => `${here.name} · ${here.court}` });
    ups.push(s => { const z = M.walkZ(M.U(s, 'forbidden')); here = M.placeOn(z); walker.position.set(X + 0.15, 0.62, -z * Lz); });
  }

  // ---------- 8.2 Chairman Mao en Route to Anyuan: the striding figure, and copies stacking toward 900 million ----------
  {
    // the painting: Mao, young, full length and centred, walks toward us down a mountain path, an oiled-paper umbrella
    // under his right arm, his left fist clenched; his long gown and hair blown back; clouds parting across the sky
    // behind him; the horizon set low so we look up at him
    const X = ST.mao, pan = panel(root, { at: [X - 2, 0.2, 0], w: 2.6, h: 3.7, frame: 0.08, pal: 'board', name: "被複製成石版畫的畫作" });
    const mg = asm('mao', root, { title: "28 歲的毛", sub: `前往安源礦區的路上，${M.MAO.walk}：長袍、一把傘` });
    blob(mg, pan, [[0.4, 0.07], [0.47, 0.06], [0.5, 0.1], [0.53, 0.06], [0.62, 0.07], [0.66, 0.24], [0.66, 0.42], [0.64, 0.56], [0.67, 0.64], [0.63, 0.7], [0.56, 0.73], [0.44, 0.73], [0.37, 0.7], [0.34, 0.62], [0.36, 0.5], [0.35, 0.3], [0.37, 0.16]], { pal: 'red', tone: 'hi', name: "毛澤東身穿長衫,衣袂隨風飄動", smooth: 70 });
    blob(mg, pan, [[0.66, 0.24], [0.73, 0.2], [0.72, 0.3], [0.66, 0.36]], { pal: 'red', tone: 'mid', name: "長衫下襬,向後飄起", smooth: 20 });
    blob(mg, pan, oval(0.5, 0.79, 0.055, 0.06), { pal: 'paper', tone: 'mid', name: "頭抬起，望向前方", lift: 0.05 });
    blob(mg, pan, sm([[0.44, 0.81], [0.5, 0.86], [0.57, 0.84], [0.58, 0.8], [0.55, 0.82], [0.47, 0.8]], 24), { pal: 'ink', name: "頭髮,被風向後吹起", lift: 0.07 });
    blob(mg, pan, oval(0.65, 0.5, 0.025, 0.025, 12), { pal: 'paper', name: "左拳,緊握:決心", lift: 0.06 });
    blob(mg, pan, [[0.4, 0.5], [0.46, 0.53], [0.46, 0.58], [0.38, 0.55]], { pal: 'red', tone: 'mid', name: "右臂,握著雨傘", lift: 0.05 });
    guide(mg, pan, [0.32, 0.22], [0.43, 0.6], { pal: 'dark', r: 0.03, name: "油紙傘,收起", lift: 0.1 });
    for (const sx of [-1, 1]) blob(mg, pan, oval(0.5 + sx * 0.04, 0.065, 0.03, 0.012, 10), { pal: 'ink', name: "布鞋", lift: 0.05 });
    const sgp = asm('setting', root, { title: "場景", sub: "群山與雲在他身後散開；從下方仰視" });
    blob(sgp, pan, [[0, 0.16], [0.14, 0.24], [0.26, 0.2], [0.34, 0.26], [0.66, 0.26], [0.76, 0.2], [0.88, 0.25], [1, 0.2], [1, 0.12], [0, 0.12]], { pal: 'base', name: "群山,低低地立於地平線上", smooth: 50, lift: 0 });
    blob(sgp, pan, [[0, 0], [1, 0], [1, 0.12], [0.7, 0.1], [0.56, 0.04], [0.44, 0.04], [0.3, 0.1], [0, 0.12]], { pal: 'dark', name: "腳下崎嶇的山路" });
    for (const [pts, nm] of [[[[0, 0.8], [0.2, 0.86], [0.38, 0.8], [0.3, 0.94], [0, 0.96]], "雲,分開"], [[[1, 0.66], [0.82, 0.72], [0.7, 0.88], [0.86, 0.9], [1, 0.84]], "雲,分開"], [[[0.08, 0.5], [0.2, 0.56], [0.28, 0.48], [0.14, 0.44]], "飄移的雲"], [[[0.78, 0.44], [0.9, 0.5], [0.98, 0.44], [0.86, 0.4]], "飄移的雲"]])
      blob(sgp, pan, pts, { pal: 'base', name: nm, smooth: 30, lift: 0.01 });
    guide(sgp, pan, [0, 0.22], [1, 0.22], { pal: 'ink', r: 0.012, name: "低地平線：觀者仰望著他", lift: 0.12 });
    const cg = asm('copies', root, { title: "複本", sub: `印製了約 ${M.MAO.copies / 1e6} 百萬份` });
    const SHEETS = 30, sheets = Array.from({ length: SHEETS }, (_, i) => { const m = part(cg, box(1.3, 0.05, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: `複本(此處每張紙代表 ${M.MAO.copies / SHEETS / 1e6} 百萬)`, pos: [X + 1.8, 0.05 + i * 0.07, 0.4] }); m.userData.home = null; return m; });
    // the top sheet carries the image too, small: a red figure on it
    const icon = part(cg, box(0.32, 0.02, 0.9, 0.01), { pal: 'red', tone: 'mid', name: "這幅圖像,每一份複製品上都有" }); icon.userData.home = null;
    let n = 0;
    labels.push(mark("毛", () => pan.P(0.5, 0.96, 0.2)), mark('umbrella', () => pan.P(0.16, 0.36, 0.2), 'axis'), { ...mark('', () => V(X + 1.8, 2.8, 0.4), 'board'), text: () => `${M.n0(Math.round(n / 1e6))} 百萬份複本` });
    ups.push(s => { const k = M.copiesU(M.U(s, 'mao')); n = k * M.MAO.copies; let top = 0; sheets.forEach((m, i) => { m.visible = k * SHEETS > i + 0.02; if (m.visible) top = i; }); icon.visible = k > 0.01; icon.position.set(X + 1.8, 0.05 + top * 0.07 + 0.035, 0.4); });
  }

  // ---------- 8.3 Longmen: the cliff of niches, and the Fengxian group, ranked by size from the Buddha outward ----------
  {
    // the Fengxian niche (1 unit = 4 m): open to the sky, cut about 36 m wide into the cliff; the seated Vairocana against
    // the back wall before a pointed halo of flames and small Buddhas; beside him the disciples Kasyapa and Ananda, then
    // two bodhisattvas; on the side walls, turned in, two heavenly kings trampling demons and two muscled guardians.
    // Their heights follow the rank of model.js (NINE). Small caves and niches pock the cliff either side.
    const X = ST.longmen, U = 4, T = 0.35, zb = -2.7, HV = M.LONG.vairocana / U;
    const cl = asm('cliff', root, { title: "伊河沿岸的崖壁", sub: `${M.n0(M.LONG.caves)} 個洞窟和龕，約 ${M.n0(M.LONG.statues)} 尊造像` });
    part(cl, box(5.4, 7, 0.8, 0.05), { pal: 'base', tone: 'lo', name: "壁龕後壁", pos: [X, 3.5, zb - 0.4] });
    for (const sx of [-1, 1]) {
      const w = part(cl, box(0.8, 7, 4.6, 0.05), { pal: 'base', tone: 'lo', name: "壁龕側壁", pos: [X + sx * 3.75, 3.5, zb + 1.9] }); w.rotation.y = sx * 0.5;
      part(cl, box(7, 7, 1.0, 0.05), { pal: 'base', tone: 'lo', name: "石灰岩崖壁", pos: [X + sx * 8.6, 3.5, zb + 1.3] });
    }
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const nich = swarm(cl, box(0.24, 0.3, 0.06, 0.01), 200, { pal: 'dark', tone: 'faint', name: "小洞窟或龕" });
    nich.begin(); for (let i = 0; i < 200; i++) { const sx = rand() < 0.5 ? -1 : 1, x = X + sx * (5.4 + 6.4 * rand()), y = 0.4 + 6.2 * rand(); nich.put(x, y, zb + 1.82, 0.5 + 0.9 * rand()); } nich.end();
    part(cl, box(11, T, 6, 0.03), { pal: 'paper', tone: 'lo', name: "奉先寺壁龕的地面", pos: [X, T / 2, zb + 2.6] });
    part(root, box(26, 0.04, 2.4, 0.01), { pal: 'dark', tone: 'faint', name: "伊河", pos: [X, 0.02, 4.4], mat: shadeMat('dark', { opacity: 0.16 }) });
    const bg = asm('vairocana', root, { title: "盧舍那佛", sub: `約 ${M.LONG.vairocana} m，完成於 ${M.LONG.done}` });
    part(bg, cyl(1.5, 0.7, 8, 1.7), { pal: 'base', tone: 'mid', name: "八角形蓮花座", pos: [X, T + 0.35, zb + 0.9] });
    buddha(bg, { at: [X, T + 0.7, zb + 0.9], s: HV - 0.7 - 0.1, pal: 'red', name: "盧舍那佛", mudra: 'dhyana' });
    // the halo: a pointed leaf of carved flames on the back wall, a round head-halo inside it
    const leaf = new THREE.Shape(); leaf.moveTo(-2.1, 0); leaf.quadraticCurveTo(-2.4, 4.0, 0, 6.4); leaf.quadraticCurveTo(2.4, 4.0, 2.1, 0); leaf.lineTo(-2.1, 0);
    part(bg, new THREE.ExtrudeGeometry(leaf, { depth: 0.08, bevelEnabled: false }), { pal: 'base', tone: 'mid', name: "火焰光背(mandorla),刻在崖壁上", pos: [X, T + 0.3, zb + 0.02] });
    part(bg, new THREE.TorusGeometry(0.95, 0.06, 8, 40), { pal: 'base', tone: 'mid', name: "頭光,中央有一朵蓮花", pos: [X, T + 0.7 + (HV - 0.8) * 0.88, zb + 0.14] });
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 0.7 * i / 8); part(bg, new THREE.SphereGeometry(0.14, 10, 8), { pal: 'base', tone: 'lo', name: "光背上的小坐佛", pos: [X + 1.75 * Math.cos(a), T + 3.0 + 2.2 * Math.sin(a), zb + 0.14] }); }
    // the flanking figures, mirrored: [key, title, sub, kind, x, z, turn]
    const G = [['disciples', "弟子", "迦葉與阿難，僧人", 'monk', 1.75, zb + 0.8, 0], ['bodhisattvas', "菩薩", "戴冠並佩戴珠寶", 'bodhisattva', 2.75, zb + 0.95, 0.15],
      ['kings', "天王", "身披鎧甲,腳踏惡魔", 'king', 3.4, zb + 2.0, 0.5], ['guardians', "護法", "肌肉飽滿，怒目而視", 'guardian', 4.15, zb + 3.3, 0.55]];
    const bars = [];
    G.forEach(([key, title, sub, kind, x, z, turn], i) => {
      const g = asm(key, root, { title, sub }), h = HV * M.NINE[i + 1].h;
      for (const sx of [-1, 1]) standing(g, { at: [X + sx * x, T, z], s: h * (kind === 'king' ? 0.94 : 1), rotY: -sx * turn, pal: key === 'guardians' ? 'blue' : 'paper', kind, side: -sx, name: kind === 'monk' ? (sx < 0 ? "迦葉,年長的弟子" : "阿難,年輕的弟子") : M.NINE[i + 1].name.replace(/s$/, '') });
    });
    // the ranking shown: a measuring rod beside each rank in turn, rising to its height
    const rg = asm('ranks', root, { title: "依大小排序", sub: "佛像最大,每向外一級就更小" });
    [[0, 0], ...G.map(([, , , , x, z], i) => [x, z, i + 1])].forEach(([x, z, i = 0]) => { for (const sx of i ? [-1, 1] : [1]) { const r = rod(rg, { r: 0.05, pal: i ? 'ink' : 'red', name: i ? `${M.NINE[i].name.toLowerCase()}的高度` : "佛的高度" }); bars.push({ r, x: X + sx * (x + (i ? 0.55 : 1.4)), z: z + (i ? 0.25 : zb + 2.6), h: HV * M.NINE[i].h, i }); } });
    labels.push(mark("盧舍那佛", () => V(X, HV + 2.6, zb + 0.4)), mark('guardian', () => V(X + 4.4, HV * 0.6 + 0.8, zb + 3.3), 'axis'), mark("伊河", () => V(X + 8, 0.2, 4.4), 'axis'), mark("天王", () => V(X - 3.9, HV * 0.6 + 0.8, zb + 2.0), 'axis'));
    ups.push(s => { const r = M.riseNine(M.U(s, 'longmen')); for (const b of bars) setRod(b.r, V(b.x, T, b.z), V(b.x, T + Math.max(r[b.i], 1e-3) * b.h, b.z)); });
  }

  // ---------- 8.3 Borobudur: nine terraces, a pilgrim circling each gallery clockwise on the climb to the top ----------
  {
    // 1 unit ≈ 13.7 m (the base about 123 m square). The foot (its reliefs covered by a later base); five square
    // terraces with corners stepped in twice, each edged by a balustrade crowned with niches holding Buddhas, making
    // the galleries of reliefs; a stair up the middle of each side; three round terraces with 32, 24 and 16 bell-shaped
    // perforated stupas; the great stupa at the top. The round terraces are about 51, 38 and 26 m across.
    const X = ST.borobudur, SQ = [9.0, 8.2, 7.4, 6.7, 6.0, 5.4], h = 0.28, RD = [51, 38, 26].map(d => d / 2 / 13.7), hr = 0.2, RING = RD.map(r => r - 0.22);
    ground(root, { at: [X, 0, 0], w: 12, d: 12, name: "紀念碑下的山丘" });
    const redent = (w, c = 0.28) => { const k = w / 2, q = [[k, -(k - 2 * c)], [k, k - 2 * c], [k - c, k - 2 * c], [k - c, k - c], [k - 2 * c, k - c], [k - 2 * c, k]], out = []; for (let r = 0; r < 4; r++) for (const p of q) { let [x, z] = p; for (let j = 0; j < r; j++) [x, z] = [-z, x]; out.push([x, z]); } return out; };
    const kg = asm('kama', root, { title: M.REALM3[0], sub: "基座：其因果浮雕被覆蓋" });
    const rg = asm('rupa', root, { title: M.REALM3[1], sub: "五層方形平台，設有浮雕迴廊" });
    let y = 0; const top = [];
    SQ.forEach((w, i) => { slab(i ? rg : kg, redent(w, i ? 0.28 : 0.34), { at: [X, y, 0], h, pal: i ? 'paper' : 'dark', tone: 'mid', name: i ? `方形平台 ${i + 1},其牆面刻有浮雕` : "隱藏的基座(欲界浮雕,被包覆)", ex: [0, 0.3 * i, 0] }); y += h; top.push(y); });
    // balustrades on terraces 1–5 (round the outer edge of each gallery), crowned with niches
    const niche = swarm(rg, mergeGeometries([box(0.12, 0.1, 0.1, 0.01).toNonIndexed(), new THREE.ConeGeometry(0.05, 0.1, 6).translate(0, 0.1, 0).toNonIndexed()]), 700, { pal: 'paper', tone: 'faint', name: "欄楯上的壁龕,內有一尊佛(共 432 尊)" });
    niche.begin();
    for (let i = 0; i < 5; i++) {
      const pts = redent(SQ[i] - 0.12, 0.28); walls(rg, [...pts, pts[0]], { at: [X, top[i], 0], h: 0.16, t: 0.06, pal: 'paper', name: `迴廊 ${i + 1} 的欄楯` });
      pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.floor(L / 0.32); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; niche.put(X + p[0] + (q[0] - p[0]) * t, top[i] + 0.16, p[1] + (q[1] - p[1]) * t); } });
    }
    niche.end();
    // a stair up the middle of each side, through a gateway at each level
    for (let r = 0; r < 4; r++) for (let i = 0; i < SQ.length; i++) {
      const d = SQ[i] / 2 + 0.12, [x, z] = [[d, 0], [0, d], [-d, 0], [0, -d]][r], sw = r % 2 ? [0.42, 0.3] : [0.3, 0.42];
      part(rg, box(sw[0], top[i] + 0.02, sw[1], 0.01), { pal: 'paper', tone: 'lo', name: "階梯,四座之一,從中央直上", pos: [X + x, (top[i] + 0.02) / 2, z] });
    }
    const ag = asm('arupa', root, { title: M.REALM3[2], sub: `三層圓形平台，${M.STUPAS} 座鏤空窣堵波` });
    const yr = [];
    RD.forEach((r, i) => { part(ag, cyl(r, hr, 64), { pal: 'paper', tone: 'mid', name: `第 ${i + 1} 層圓形平台`, pos: [X, y + hr / 2, 0], ex: [0, 0.3 * (i + 6), 0] }); y += hr; yr.push(y); });
    const sg = asm('stupas', root, { title: `${M.STUPAS} 座鏤空窣堵波`, sub: `三層圓形平台上的 ${M.BORO.round.join(', ')}，各自安放一尊佛` });
    const bellGeo = mergeGeometries([cyl(0.13, 0.04, 16).translate(0, 0.02, 0), lathe([[0.13, 0], [0.13, 0.1], [0.1, 0.2], [0.04, 0.25], [0, 0.26]], 16).translate(0, 0.04, 0), box(0.07, 0.05, 0.07, 0.005).translate(0, 0.32, 0), new THREE.ConeGeometry(0.025, 0.12, 8).translate(0, 0.4, 0)].map(g => g.index ? g.toNonIndexed() : g));
    const bells = swarm(sg, bellGeo, M.STUPAS, { pal: 'blue', tone: 'mid', name: "穿孔的窣堵波,石製格子(內有一尊佛)" });
    bells.begin(); M.BORO.round.forEach((n, i) => { for (let k = 0; k < n; k++) { const a = TAU * k / n; bells.put(X + RING[i] * Math.sin(a), yr[i], RING[i] * Math.cos(a)); } }); bells.end();
    part(ag, new THREE.SphereGeometry(0.58, 32, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1), { pal: 'paper', tone: 'mid', name: "中央大窣堵波", pos: [X, y, 0] });
    part(ag, box(0.24, 0.14, 0.24, 0.01), { pal: 'paper', tone: 'mid', name: "塔尖的方形基座(harmika)", pos: [X, y + 0.58, 0] });
    part(ag, new THREE.ConeGeometry(0.07, 0.5, 8), { pal: 'paper', tone: 'mid', name: "中央窣堵波的塔尖", pos: [X, y + 0.9, 0] });
    // the walk: on level i (0–4 the galleries on top of terraces 1–5, 5–7 the round terraces) once round clockwise from the east
    const corner = (s, a) => { const L = [[s, 0], [s, s], [-s, s], [-s, -s], [s, -s], [s, 0]], seg = [0.5, 1, 1, 1, 0.5], tot = 4; let d = a * tot; for (let i = 0; i < 5; i++) { if (d <= seg[i] || i === 4) { const f = Math.min(d / seg[i], 1); return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; } d -= seg[i]; } return L[0]; };
    const lvlPt = (lvl, a) => {
      if (lvl < 5) { const s = (SQ[lvl] + SQ[lvl + 1]) / 4 - 0.12; const [x, z] = corner(s, a); return [x, top[lvl], z]; }
      const i = lvl - 5, r = (RING[i] + RD[i]) / 2 + 0.02, b = TAU * a;
      return [r * Math.cos(b), yr[i], r * Math.sin(b)];   // from the east (+x) toward the south (+z): clockwise from above
    };
    const pathAt = (v, out) => {
      const lvl = Math.min(Math.floor(v), M.LEVELS - 1), f = Math.min(v - lvl, 1), a = Math.min(f / 0.9, 1);
      let p = lvlPt(lvl, a);
      if (f > 0.9 && lvl < M.LEVELS - 1) { const q = lvlPt(lvl + 1, 0), g = (f - 0.9) / 0.1; p = p.map((c, j) => c + (q[j] - c) * g); }
      return out.set(X + p[0], p[1] + 0.1, p[2]);
    };
    const pgp = asm('climber', root, { title: "朝聖者的攀登", sub: "順時針繞行每一層，從欲界經色界到無色界" });
    const pil = part(pgp, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "朝聖者" }); pil.userData.home = null;
    const tr = trail(pgp, 400, { r: 0.03, name: "到目前為止走過的路" });
    let lvl = 0;
    labels.push(mark('pilgrim', () => pil.position.clone().add(V(0, 0.5, 0))), mark("72 座窣堵波", () => V(X - 2.4, yr[0] + 0.8, -1.6), 'axis'),
      { ...mark('', () => V(X - 5.4, 0.3, 5.6), 'board'), text: () => `第 ${lvl + 2} 層 · ${M.REALM3[M.realmOf(lvl)].split(',')[0]}` });
    ups.push(s => {
      const u = M.U(s, 'borobudur'), v = smooth(0.03, 0.95, u) * M.LEVELS * 0.9999;
      lvl = Math.min(Math.floor(v), M.LEVELS - 1);
      pathAt(v, pil.position); pil.visible = u < 0.985;
      tr.draw((f, q) => pathAt(v * f, q), v / M.LEVELS * (1 - smooth(0.96, 0.985, u)) + 1e-9);
    });
  }

  // ---------- 8.3 Angkor Wat: the temple-mountain built in stages, moat outward, five towers at its heart ----------
  {
    // facing west (−x). The temple is drawn at 1 unit = 30 m; the wall and moat round it are pulled in to fit (their
    // real sizes are in the text). Moat; outer wall with the long west gate (three towers); the causeway with its naga
    // balustrades, libraries and pools; the first gallery (about 215 × 187 m, the reliefs) with corner pavilions and the
    // cross-shaped cloister to the second; the second gallery; the third, raised about 13 m on a steep base with stairs
    // on every side; five lotus-bud towers in a quincunx, the central one about 65 m above the ground.
    const X = ST.angkor, K = 30, OX = 15.6, OZ = 13.2, mw = 1.0;
    ground(root, { at: [X, 0, 0], w: OX + 1.4, d: OZ + 1.4, name: "吳哥平原" });
    const st = M.STAGES.map(() => { const g = new THREE.Group(); root.add(g); return g; });
    const mg = asm('ocean', root, { title: "護城河", sub: `寬 ${M.ANGKOR.moat} m：環繞世界之山的海洋` }); mg.add(st[0]);
    for (const [x, z, w, d] of [[0, -(OZ - mw) / 2, OX, mw], [0, (OZ - mw) / 2, OX, mw], [-(OX - mw) / 2, 0, mw, OZ - 2 * mw], [(OX - mw) / 2, 0, mw, OZ - 2 * mw]])
      part(st[0], box(w, 0.05, d, 0.01), { pal: 'blue', tone: 'mid', name: "護城河", pos: [X + x, 0.025, z] });
    const wg = asm('enclosure', root, { title: "外牆", sub: `${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m，門在西側` }); wg.add(st[1]);
    const ow = OX - 2 * mw - 0.8, od = OZ - 2 * mw - 0.8;
    walls(st[1], [[-ow / 2, -od / 2], [ow / 2, -od / 2], [ow / 2, od / 2], [-ow / 2, od / 2], [-ow / 2, -od / 2]], { at: [X, 0, 0], h: 0.2, t: 0.1, name: "外圍牆(紅土)" });
    part(st[1], box(0.5, 0.3, 3.4, 0.02), { pal: 'paper', tone: 'mid', name: "西門(gopura),一條長長的迴廊", pos: [X - ow / 2, 0.15, 0] });
    // causeway: from across the moat, through the gate, to the temple; libraries and pools either side
    part(st[1], box(OX / 2 - 3.6, 0.07, 0.36, 0.01), { pal: 'paper', tone: 'mid', name: "堤道,兩側有那伽欄杆", pos: [X - OX / 4 - 1.8, 0.035, 0] });
    for (const s of [-1, 1]) { part(st[1], box(OX / 2 - 3.6, 0.06, 0.03, 0.005), { pal: 'paper', tone: 'lo', name: "那伽(蛇神)欄杆", pos: [X - OX / 4 - 1.8, 0.1, s * 0.18] }); part(st[1], box(0.5, 0.2, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "圖書館", pos: [X - 4.6, 0.1, s * 1.5] }); part(st[1], box(0.7, 0.03, 0.5, 0.01), { pal: 'dark', tone: 'lo', name: "位址池", pos: [X - 5.3, 0.015, s * 1.7] }); }
    // the three galleries: each a roofed walkway round a rectangle, raised on a base, higher than the last
    const gal = (g, w, d, y0, hb, hw, name) => { part(g, box(w + 0.2, hb, d + 0.2, 0.01), { pal: 'paper', tone: 'mid', name: `${name}：底座`, pos: [X, y0 + hb / 2, 0] }); const P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2], [-w / 2, -d / 2]];
      walls(g, P, { at: [X, y0 + hb, 0], h: hw, t: 0.22, pal: 'paper', name: `${name}:列柱步道` }); walls(g, P, { at: [X, y0 + hb + hw, 0], h: 0.06, t: 0.3, pal: 'base', name: `${name}:疊澀屋頂` }); return y0 + hb; };
    const gg = asm('galleries', root, { title: "三層迴廊,層層升高", sub: "第一層刻著〈攪動乳海〉" });
    [st[2], st[3], st[4]].forEach(g => gg.add(g));
    const y1 = gal(st[2], 215 / K, 187 / K, 0, 0.12, 0.2, "第一迴廊:長幅浮雕");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(st[2], box(0.4, 0.34, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "第一迴廊的角亭", pos: [X + sx * 215 / K / 2, y1 + 0.17, sz * 187 / K / 2] });
    part(st[2], box(0.5, 0.36, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "第一迴廊的西入口", pos: [X - 215 / K / 2, y1 + 0.18, 0] });
    for (const z of [-0.45, 0.45]) part(st[2], box(1.5, 0.2, 0.16, 0.01), { pal: 'paper', tone: 'lo', name: "十字形迴廊(Preah Poan)", pos: [X - 2.55, y1 + 0.1, z] });
    part(st[2], box(0.16, 0.2, 1.4, 0.01), { pal: 'paper', tone: 'lo', name: "十字形迴廊(Preah Poan)", pos: [X - 2.55, y1 + 0.1, 0] });
    const y2 = gal(st[3], 115 / K, 100 / K, 0, 0.32, 0.2, "第二迴廊");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) tower(st[3], { at: [X + sx * 115 / K / 2, y2 + 0.2, sz * 100 / K / 2], r: 0.18, h: 0.4, sides: 12, bulge: 0.4, pal: 'paper', name: "第二迴廊的角塔" });
    const y3 = gal(st[4], 60 / K, 60 / K, y2, 13 / K, 0.2, "第三迴廊(Bakan),位於陡峭的基座上");
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const o of [-0.35, 0, 0.35]) { const along = dx ? [0, o] : [o, 0]; part(st[4], box(dx ? 0.36 : 0.14, 13 / K, dx ? 0.14 : 0.36, 0.01), { pal: 'paper', tone: 'lo', name: "通往第三層的陡峭階梯", pos: [X + dx * (30 / K + 0.15) + along[1] * 0 + along[0], y2 + 13 / K / 2, dz * (30 / K + 0.15) + along[1]] }); }
    // the towers: lotus buds of stacked tiers, the central one rising over the shrine
    const tg = asm('towers', root, { title: `${M.ANGKOR.towers} 座塔,呈梅花形排列`, sub: `須彌山的群峰;中央主塔高約 ${M.ANGKOR.tower} m` }); tg.add(st[5]);
    const bud = (x, z, r, h, name) => { part(st[5], lathe(Array.from({ length: 13 }, (_, i) => { const t = i / 12, tier = Math.floor(t * 6) / 6; return [r * (1 - 0.85 * t) * (1 + 0.35 * Math.sin(Math.PI * Math.min(t * 1.2, 1))) * (1 - 0.06 * (t * 6 - Math.floor(t * 6))), h * t]; }), 16), { pal: 'red', tone: 'hi', name, pos: [X + x, y3, z] }); part(st[5], box(r * 1.7, 0.2, r * 1.7, 0.01), { pal: 'red', tone: 'mid', name: `${name}：底座`, pos: [X + x, y3 + 0.1, z] }); };
    bud(0, 0, 0.36, M.ANGKOR.tower / K - y3, "中央塔,位於毗濕奴神殿之上");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bud(sx * 30 / K, sz * 30 / K, 0.22, (M.ANGKOR.tower / K - y3) * 0.7, "角樓");
    labels.push(mark("中央塔", () => V(X, M.ANGKOR.tower / K + 0.5, 0)), mark('moat', () => V(X + OX / 2 - 0.4, 0.3, OZ / 2 + 0.3), 'axis'), mark("西側入口", () => V(X - OX / 2 - 0.6, 0.4, 0.6), 'axis'), mark("第一迴廊", () => V(X + 3.6, 0.7, 187 / K / 2 + 0.3), 'axis'));
    ups.push(s => { const r = M.stageU(M.U(s, 'angkor')); r[0] = 1; st.forEach((g, i) => { g.scale.set(1, Math.max(r[i], 1e-3), 1); g.visible = r[i] > 0.01; }); });
  }

  // ---------- 8.3 Jahangir: the emperor on his hourglass throne turning to the shaikh; the kings below, waiting ----------
  {
    // 25.3 × 18 cm: Jahangir, in profile facing left, sits on an hourglass throne against a huge halo of sun and crescent
    // moon, handing a book to the white-bearded shaikh; below the shaikh, the Ottoman sultan and James I; at the bottom
    // left Bichitr himself, holding up a painting; two putti write on the hourglass's base, two fly away above; a carpet
    const X = ST.jahangir, pan = panel(root, { at: [X, 0.2, 0], w: 2.8, h: 2.8 * M.JAH.h / M.JAH.w, frame: 0.1, pal: 'board', name: "畫冊頁" });
    const ar = pan.h / pan.w;
    outline(root, pan, [[0.03, 0.02], [0.97, 0.02], [0.97, 0.98], [0.03, 0.98]], { pal: 'dark', r: 0.01, name: "繪畫的界線邊框", lift: 0.03 });
    const jg = asm('jahangir', root, { title: "賈汗吉爾", sub: "坐在沙漏形寶座上,身後有日月構成的光環" });
    blob(jg, pan, oval(0.68, 0.74, 0.22, 0.22 / ar, 40), { pal: 'base', tone: 'mid', name: "光環:太陽,金光閃耀", lift: 0.01 });
    blob(jg, pan, [...oval(0.68, 0.7, 0.2, 0.2 / ar, 20, Math.PI * 1.15, Math.PI * 1.85), ...oval(0.68, 0.66, 0.16, 0.13 / ar, 20, Math.PI * 1.8, Math.PI * 1.2)], { pal: 'paper', tone: 'mid', name: "光環中的新月", lift: 0.04 });
    blob(jg, pan, sm([[0.6, 0.53], [0.84, 0.53], [0.83, 0.58], [0.76, 0.6], [0.74, 0.7], [0.71, 0.72], [0.67, 0.71], [0.65, 0.66], [0.62, 0.6]], 40), { pal: 'dark', tone: 'hi', name: "賈漢吉爾,盤腿而坐", lift: 0.06 });
    blob(jg, pan, oval(0.685, 0.745, 0.035, 0.03, 16), { pal: 'paper', tone: 'hi', name: "賈漢吉爾的頭,側面像,戴著頭巾", lift: 0.08 });
    blob(jg, pan, [[0.66, 0.68], [0.6, 0.66], [0.6, 0.64], [0.67, 0.65]], { pal: 'dark', tone: 'hi', name: "賈漢吉爾的手臂,遞出書", lift: 0.08 });
    // the hourglass: two bulbs in a frame, its sands running out (the reign); a carpet under it
    blob(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.68, 0.33]], { pal: 'paper', name: "沙漏寶座:上球體", lift: 0.04 });
    blob(jg, pan, [[0.68, 0.33], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14]], { pal: 'base', name: "沙漏寶座:下球體,沙", lift: 0.04 });
    outline(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14], [0.68, 0.33]], { pal: 'ink', r: 0.014, name: "沙漏寶座", lift: 0.08 });
    for (const u of [0.58, 0.82]) guide(jg, pan, [u, 0.12], [u, 0.54], { pal: 'dark', r: 0.014, name: "寶座框架的立柱", lift: 0.06 });
    blob(jg, pan, [[0.32, 0.03], [0.96, 0.03], [0.96, 0.12], [0.32, 0.12]], { pal: 'dark', name: "地毯,有花紋", lift: 0.02 });
    // the left column: the shaikh, the sultan, King James, Bichitr
    const fig = (g, u, v, pal, name, hat) => { blob(g, pan, sm([[u - 0.09, v], [u + 0.09, v], [u + 0.08, v + 0.1], [u + 0.04, v + 0.14], [u - 0.04, v + 0.14], [u - 0.08, v + 0.1]], 30), { pal, name, lift: 0.05 }); blob(g, pan, oval(u + 0.01, v + 0.17, 0.035, 0.028, 14), { pal: 'paper', name: `${name}:臉`, lift: 0.07 }); if (hat) blob(g, pan, hat(u, v + 0.17), { pal: 'dark', name: `${name}:頭飾`, lift: 0.09 }); };
    const sh = asm('shaikh', root, { title: M.SITTERS[0], sub: "接過書本:皇帝偏愛他" });
    fig(sh, 0.38, 0.62, 'dark', M.SITTERS[0], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(sh, pan, [[0.37, 0.765], [0.41, 0.765], [0.395, 0.72]], { pal: 'paper', tone: 'hi', name: "謝赫的白鬍鬚", lift: 0.1 });
    const kg = asm('rulers', root, { title: "諸王", sub: "一位鄂圖曼蘇丹與英格蘭的詹姆斯一世,被冷落一旁" });
    fig(kg, 0.28, 0.42, 'blue', M.SITTERS[1], (u, v) => oval(u + 0.01, v + 0.035, 0.045, 0.025, 14));
    fig(kg, 0.3, 0.22, 'blue', M.SITTERS[2], (u, v) => [[u - 0.04, v + 0.02], [u + 0.06, v + 0.02], [u + 0.045, v + 0.07], [u - 0.025, v + 0.07]]);
    const bi = asm('bichitr', root, { title: "比奇特本人", sub: "在畫面底部,手持一幅畫:自畫像" });
    fig(bi, 0.14, 0.04, 'dark', M.SITTERS[3], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(bi, pan, [[0.2, 0.08], [0.28, 0.08], [0.28, 0.15], [0.2, 0.15]], { pal: 'paper', name: "比奇特(Bichitr)所獻的畫(馬與大象)", lift: 0.09 });
    const pu = asm('putti', root, { title: "四個小天使", sub: "借自歐洲版畫的丘比特:兩個在上方,兩個在沙漏旁" });
    for (const [u, v, nm] of [[0.12, 0.9, "向上射箭的丘比特小童(putto)"], [0.86, 0.92, "遮住雙眼、弓已折斷的丘比特小童"], [0.55, 0.16, "在沙漏上書寫的丘比特小童"], [0.86, 0.16, "在沙漏上書寫的丘比特小童"]]) blob(pu, pan, sm([[u - 0.035, v - 0.03], [u + 0.035, v - 0.03], [u + 0.03, v + 0.02], [u, v + 0.045], [u - 0.03, v + 0.02]], 16), { pal: 'base', name: nm, lift: 0.06 });
    const bkg = asm('book', root, { title: "書", sub: "由皇帝遞給蘇菲派聖者" });
    const gaze = guide(bkg, pan, [0.67, 0.745], [0.42, 0.79], { pal: 'red', r: 0.02, name: "皇帝望向謝赫的目光", lift: 0.12 });
    const book = part(bkg, box(0.12, 0.09, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "書" }); book.userData.home = null;
    labels.push(mark("書", () => pan.P(0.5, 0.86, 0.3)), mark('kings', () => pan.P(-0.1, 0.4, 0.2), 'axis'), mark('hourglass', () => pan.P(1.12, 0.3, 0.2), 'axis'), mark("比奇特", () => pan.P(-0.08, 0.1, 0.2), 'axis'));
    ups.push(s => { const k = M.bookU(M.U(s, 'jahangir')); book.position.copy(pan.P(0.6 - 0.14 * k, 0.65 + 0.02 * k, 0.12)); gaze.visible = M.U(s, 'jahangir') > 0.1; });
  }

  // ---------- 8.3 the Taj Mahal: the four-part garden and its water, the tomb at the far end by the river ----------
  {
    // 1 unit ≈ 50 m. The garden (about 300 m square) entered by the great gate on the south; four quarters, each in four,
    // split by water channels lined with cypresses, a raised marble pool at the centre. At the north end, on a terrace by
    // the Yamuna: the tomb on its marble plinth (about 95 m square), four minarets at the plinth's corners, the mosque to
    // the west and its twin, the guest hall, to the east. The tomb: a square with chamfered corners, a great arched portal
    // (pishtaq) on each face with smaller arches stacked either side, a bulbous dome on a drum, four domed kiosks, a finial.
    const X = ST.taj, G = 6.0, zT = -G / 2 - 1.15;
    ground(root, { at: [X, 0, -1.2], w: G + 3, d: G + 5.4, name: "阿格拉" });
    part(root, box(G + 3, 0.04, 1.2, 0.01), { pal: 'dark', tone: 'faint', name: "亞穆納河", pos: [X, 0.02, zT - 1.95], mat: shadeMat('dark', { opacity: 0.16 }) });
    part(root, box(G + 0.6, 0.08, 2.1, 0.01), { pal: 'base', tone: 'lo', name: "臨河平台(紅砂岩)", pos: [X, 0.04, zT] });
    const wg = asm('water', root, { title: "花園的水", sub: "水道把查爾巴格分成四塊,中央有一座水池" });
    part(wg, box(0.22, 0.06, G, 0.01), { pal: 'blue', tone: 'mid', name: "南北向水道", pos: [X, 0.04, 0] }); part(wg, box(G, 0.06, 0.22, 0.01), { pal: 'blue', tone: 'mid', name: "東西向水道", pos: [X, 0.04, 0] });
    part(wg, box(0.9, 0.12, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "水池的高起漢白玉平台", pos: [X, 0.06, 0] });
    part(wg, box(0.62, 0.05, 0.62, 0.01), { pal: 'blue', tone: 'mid', name: "中央水池(al-Kawthar)", pos: [X, 0.13, 0] });
    const gg = asm('charbagh', root, { title: "查爾巴格", sub: "四個區塊,每塊再分成四份" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const a of [-1, 1]) for (const b of [-1, 1]) part(gg, box(G / 4 - 0.22, 0.04, G / 4 - 0.22, 0.01), { pal: 'base', tone: 'lo', name: "花圃(下沉式,原本種有花與果樹)", pos: [X + sx * G / 4 + a * G / 8, 0.02, sz * G / 4 + b * G / 8] });
    const cyp = swarm(gg, new THREE.ConeGeometry(0.07, 0.34, 8).translate(0, 0.17, 0), 60, { pal: 'dark', tone: 'lo', name: "柏樹(沿水道的林蔭道)" });
    cyp.begin(); for (let i = 0; i < 12; i++) for (const sx of [-1, 1]) { const z = -G / 2 + 0.35 + (G - 0.7) * i / 11; if (Math.abs(z) > 0.6) cyp.put(X + sx * 0.3, 0, z); } cyp.end();
    walls(gg, [[-G / 2, -G / 2], [G / 2, -G / 2], [G / 2, G / 2], [-G / 2, G / 2], [-G / 2, -G / 2]], { at: [X, 0, 0], h: 0.22, t: 0.08, pal: 'base', name: "花園圍牆(紅砂岩)" });
    for (const [sx, sz] of [[-1, 1], [1, 1]]) { part(gg, cyl(0.16, 0.34, 8), { pal: 'base', tone: 'mid', name: "角亭", pos: [X + sx * G / 2, 0.17, sz * G / 2] }); }
    // the great gate: a block with a central arch, small domed kiosks along its top, a tower at each corner
    part(gg, box(1.3, 0.6, 0.55, 0.02), { pal: 'base', tone: 'mid', name: "大門(darwaza),紅砂岩", pos: [X, 0.3, G / 2] });
    part(gg, box(0.36, 0.42, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "大門:門拱", pos: [X, 0.25, G / 2 - 0.28] });
    for (let i = 0; i < 11; i++) part(gg, new THREE.SphereGeometry(0.035, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "門上的圓頂小亭(每邊十一座)", pos: [X - 0.45 + 0.09 * i, 0.6, G / 2 - 0.2] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { part(gg, cyl(0.06, 0.66, 8), { pal: 'base', tone: 'mid', name: "大門的角塔", pos: [X + sx * 0.65, 0.33, G / 2 + sz * 0.27] }); part(gg, new THREE.SphereGeometry(0.06, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "大門角塔上的小亭", pos: [X + sx * 0.65, 0.66, G / 2 + sz * 0.27] }); }
    // the tomb (red), on its plinth
    const tg = asm('tomb', root, { title: "慕塔芝·瑪哈之墓", sub: `白色大理石鑲嵌寶石;到頂飾約 ${M.TAJ.h} m` });
    const P0 = 0.08, ph = 6.7 / 50, PW = 95 / 50, TW = 57 / 50, c = 0.2, th = 0.66, yb = P0 + ph;
    part(tg, box(PW, ph, PW, 0.01), { pal: 'paper', tone: 'mid', name: "漢白玉基座", pos: [X, P0 + ph / 2, zT] });
    const k = TW / 2, oct = [[k - c, -k], [k, -k + c], [k, k - c], [k - c, k], [-k + c, k], [-k, k - c], [-k, -k + c], [-k + c, -k]];
    slab(tg, oct, { at: [X, yb, zT], h: th, pal: 'red', tone: 'hi', name: "陵墓:四角削去的方形" });
    // the arches: on each face a great portal in a raised frame, two smaller arches stacked either side; more on the chamfers
    const archShape = (w, hh) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, hh * 0.68); s.quadraticCurveTo(-w / 2, hh * 0.9, 0, hh); s.quadraticCurveTo(w / 2, hh * 0.9, w / 2, hh * 0.68); s.lineTo(w / 2, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };
    for (let f = 0; f < 4; f++) {
      const a = f * Math.PI / 2, n = V(Math.sin(a), 0, Math.cos(a)), t = V(Math.cos(a), 0, -Math.sin(a));
      const at = (along, y, out) => [X + n.x * (k + out) + t.x * along, yb + y, zT + n.z * (k + out) + t.z * along];
      part(tg, box(0.48, th + 0.06, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "大門廊(pishtaq),以書法裝飾為框", pos: at(0, (th + 0.06) / 2, 0.02), rot: [0, a, 0] });
      part(tg, archShape(0.3, 0.48), { pal: 'ink', tone: 'mid', name: "門廊的尖拱", pos: at(0, 0.04, 0.04), rot: [0, a, 0] });
      for (const s of [-1, 1]) for (const y of [0.04, 0.36]) part(tg, archShape(0.16, 0.24), { pal: 'ink', tone: 'mid', name: "較小的拱,上下疊兩層", pos: at(s * 0.37, y, 0.005), rot: [0, a, 0] });
      const ca = a + Math.PI / 4, cn = V(Math.sin(ca), 0, Math.cos(ca)), cr = (k - c / 2) * Math.SQRT2 - c * 0.2;
      for (const y of [0.04, 0.36]) part(tg, archShape(0.14, 0.24), { pal: 'ink', tone: 'mid', name: "削角處的拱", pos: [X + cn.x * cr, yb + y, zT + cn.z * cr], rot: [0, ca, 0] });
    }
    const yt = yb + th;
    part(tg, cyl(0.37, 0.16, 32), { pal: 'red', tone: 'hi', name: "圓頂下的鼓座", pos: [X, yt + 0.08, zT] });
    part(tg, lathe([[0.37, 0], [0.43, 0.1], [0.46, 0.2], [0.43, 0.32], [0.33, 0.42], [0.18, 0.5], [0.05, 0.55], [0.0, 0.56]], 40), { pal: 'red', tone: 'hi', name: "洋蔥形圓頂,比鼓座更寬地鼓起", pos: [X, yt + 0.16, zT] });
    part(tg, lathe([[0.08, 0], [0.06, 0.04], [0.02, 0.06], [0, 0.07]], 16), { pal: 'red', tone: 'hi', name: "圓頂上的倒蓮花", pos: [X, yt + 0.7, zT] });
    part(tg, cyl(0.012, M.TAJ.h / 50 - (yt + 0.77), 8), { pal: 'red', tone: 'hi', name: "頂飾(鍍金)", pos: [X, (yt + 0.77 + M.TAJ.h / 50) / 2, zT] });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 0.38, z = zT + sz * 0.38;
      part(tg, cyl(0.11, 0.04, 8), { pal: 'red', tone: 'hi', name: "Chhatri(圓頂小亭):基座", pos: [x, yt + 0.02, z] });
      for (let i = 0; i < 8; i++) { const b = TAU * i / 8; part(tg, cyl(0.008, 0.14, 6), { pal: 'red', tone: 'hi', name: "Chhatri:柱", pos: [x + 0.09 * Math.cos(b), yt + 0.11, z + 0.09 * Math.sin(b)] }); }
      part(tg, new THREE.SphereGeometry(0.11, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "Chhatri:小圓頂", pos: [x, yt + 0.18, z] });
    }
    const mg = asm('minarets', root, { title: "四座宣禮塔", sub: "位於基座四角,微微向外傾斜" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * (PW / 2 - 0.08), z = zT + sz * (PW / 2 - 0.08), mh = 0.8, g = new THREE.Group(); g.position.set(x, yb, z); g.rotation.set(sz * 0.012, 0, -sx * 0.012); mg.add(g);
      part(g, cyl(0.055, mh, 14, 0.04), { pal: 'paper', tone: 'mid', name: "宣禮塔,逐漸收細", pos: [0, mh / 2, 0] });
      for (const y of [0.27, 0.53, mh]) part(g, cyl(0.08, 0.025, 14), { pal: 'paper', tone: 'mid', name: "宣禮塔的陽台", pos: [0, y, 0] });
      part(g, new THREE.SphereGeometry(0.06, 12, 6, 0, TAU, 0, Math.PI / 2).scale(1, 1.3, 1), { pal: 'paper', tone: 'mid', name: "宣禮塔頂的小亭", pos: [0, mh + 0.08, 0] });
    }
    const fl = asm('flank', root, { title: "清真寺與迎賓廳", sub: "互為鏡像,分居陵墓的西側與東側" });
    for (const sx of [-1, 1]) {
      const x = X + sx * 2.45, nm = sx < 0 ? "清真寺(西)" : "賓客廳(東側),與之成對的另一座";
      part(fl, box(1.15, 0.36, 0.5, 0.02), { pal: 'base', tone: 'mid', name: `${nm},紅砂岩`, pos: [x, 0.08 + 0.18, zT] });
      part(fl, box(0.36, 0.46, 0.06, 0.01), { pal: 'base', tone: 'mid', name: `${nm}:中央門廊`, pos: [x, 0.08 + 0.23, zT + 0.27] });
      for (const dx of [-0.36, 0, 0.36]) part(fl, new THREE.SphereGeometry(dx ? 0.1 : 0.14, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.25, 1), { pal: 'paper', tone: 'mid', name: `${nm}：圓頂`, pos: [x + dx, 0.44, zT] });
    }
    const vis = asm('visitor', root, { title: "一位訪客", sub: "從南門進入,陵墓就在花園另一端" });
    const v = part(vis, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'dark', tone: 'hi', name: "訪客" }); v.userData.home = null;
    labels.push(mark('tomb', () => V(X, 2.1, zT)), mark('pool', () => V(X + 1.0, 0.4, 0.5), 'axis'), mark("亞穆納河", () => V(X + 3.6, 0.2, zT - 1.95), 'axis'), mark('gate', () => V(X + 1.2, 0.8, G / 2), 'axis'), mark('mosque', () => V(X - 2.45, 0.9, zT), 'axis'));
    ups.push(s => { const kk = M.tajWalk(M.U(s, 'taj')); v.position.set(X + 0.45, 0.12, G / 2 + 0.2 - (G / 2 + 0.2 - (zT + 1.3)) * kk); });
  }

  // ---------- 8.4 Ryoan-ji: fifteen rocks on raked gravel; walk the veranda and at least one is always hidden ----------
  {
    // about 25 × 10 m of white gravel, raked in straight lines and in rings round each group of rocks; the rocks low and
    // irregular, each group in a cushion of moss; the low earthen wall on the far (south) and west sides capped with a
    // little tiled roof; the veranda of the abbot's hall along the north side, where the viewer sits
    const X = ST.ryoanji, W = M.RYO.w, D = M.RYO.d, Z0 = M.RYO.veranda;
    const gg = asm('gravel', root, { title: "耙過的白色碎石", sub: `約 ${W} × ${D} m:枯山水` });
    part(gg, box(W, 0.08, D, 0.01), { pal: 'board', tone: 'faint', name: "耙過的碎石", pos: [X, 0.04, 0] });
    const seg = [], inRing = (x, z) => M.ROCKS.some(([rx, rz, r]) => Math.hypot(x - rx, z - rz) < r * 2.3);
    for (let z = -D / 2 + 0.25; z < D / 2; z += 0.3) { let on = false, x0 = 0; for (let x = -W / 2; x <= W / 2 + 1e-6; x += 0.1) { const ok = x < W / 2 - 0.05 && !inRing(x, z); if (ok && !on) { on = true; x0 = x; } if (!ok && on) { on = false; seg.push(X + x0, 0.085, z, X + x, 0.085, z); } } }
    for (const [x, z, r] of M.ROCKS) for (const k of [1.5, 1.9, 2.3]) { const n = 28; for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; seg.push(X + x + r * k * Math.cos(a), 0.09, z + r * k * Math.sin(a), X + x + r * k * Math.cos(b), 0.09, z + r * k * Math.sin(b)); } }
    lines(gg, seg, COLOR.lo);
    const ewg = asm('earthwall', root, { title: "土牆", sub: "黏土摻入油,油滲出時留下斑痕" });
    walls(ewg, [[-W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]], { at: [X, 0, 0], h: 1.6, t: 0.3, pal: 'base', name: "夯土牆(油污黏土)" });
    for (const [x, z, L, ry] of [[-W / 2, 0, D + 0.3, Math.PI / 2], [0, D / 2, W + 0.3, 0]]) part(ewg, hipGeo(L, 0.7, 0.3, L - 0.2), { pal: 'dark', tone: 'mid', name: "牆頂的瓦屋頂", pos: [X + x, 1.6, z], rot: [0, ry, 0] });
    const vg = asm('veranda', root, { title: "方丈室的迴廊", sub: "坐著觀賞庭園的位置" });
    part(vg, box(W + 1, 0.5, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "迴廊(木板)", pos: [X, 0.25, Z0 - 0.3] });
    part(vg, box(W + 1, 0.15, 0.4, 0.02), { pal: 'paper', tone: 'lo', name: "通往庭園的台階", pos: [X, 0.08, Z0 + 0.6] });
    const rg = asm('rocks', root, { title: `${M.RYO.rocks} 塊石頭,分成五組`, sub: `${M.RYO.groups.join(', ')},置於苔蘚之中` });
    const paper = shadeMat('paper'), red = shadeMat('red');
    let seed = 21; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const rockGeo = r => { const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.75 + 0.45 * rnd(); p.setXYZ(i, p.getX(i) * k * 1.15, Math.max(p.getY(i), -0.1 * r) * k * 0.62, p.getZ(i) * k * 0.9); } g.computeVertexNormals(); return g; };
    const rocks = M.ROCKS.map(([x, z, r], j) => {
      part(rg, new THREE.CylinderGeometry(r * 1.35, r * 1.45, 0.05, 16), { pal: 'base', tone: 'lo', name: "岩石周圍的青苔", pos: [X + x, 0.1, z] });
      const m = part(rg, rockGeo(r), { pal: 'paper', tone: 'mid', name: `石頭 ${j + 1}`, pos: [X + x, 0.12, z], rot: [0, TAU * rnd(), 0] }); m.userData.home = null; return m;
    });
    const sgp = asm('sight', root, { title: "坐著的觀者與視線", sub: "從迴廊上任何一個座位看,至少有一塊石頭被擋住" });
    const eye = part(sgp, new THREE.SphereGeometry(0.22, 14, 10), { pal: 'blue', tone: 'hi', name: "觀者,坐在迴廊上" }); eye.userData.home = null;
    const rays = M.ROCKS.map(() => { const r = rod(sgp, { r: 0.025, pal: 'blue', name: "視線" }); r.userData.home = null; return r; });
    let hid = [];
    const tgt = V();
    labels.push({ ...mark('', () => V(X - W / 2, 0.3, Z0 - 1.6), 'board'), text: () => `看得到 ${M.RYO.rocks} 塊石頭中的 ${M.RYO.rocks - hid.length} 塊` }, mark('veranda', () => V(X + W / 2 + 1.2, 0.6, Z0), 'axis'),
      mark('hidden', () => hid.length ? rocks[hid[0]].position.clone().add(V(0, 1.0, 0)) : null));
    ups.push(s => {
      const vx = M.viewX(M.U(s, 'ryoanji')); hid = M.hiddenFrom(vx);
      eye.position.set(X + vx, 0.75, Z0);
      rocks.forEach((m, j) => { const h = hid.includes(j); m.material = h ? red : paper; rays[j].visible = !h; if (!h) setRod(rays[j], eye.position, tgt.copy(m.position).setY(0.3)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
