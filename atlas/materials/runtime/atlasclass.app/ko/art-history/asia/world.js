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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "육지" }); };

// ---------- local helpers ----------
function turntable(root, X, { r = 1.6, name = "받침대", z = 0 } = {}) {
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
function trail(parent, n, { pal = 'red', r = 0.035, name = "경로" } = {}) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const q = Array.from({ length: n + 1 }, () => V());
  m.draw = (f, u) => { m.visible = u > 0.004; if (!m.visible) return; for (let i = 0; i <= n; i++) f(u * i / n, q[i]); geo.update(q); };
  m.visible = false; return m;
}
// a lotus-bud or curving tower: a lathe of a convex profile, `sides` faces (4 for a square tower)
function tower(parent, { at = [0, 0, 0], r = 0.5, h = 2, sides = 4, bulge = 0.25, pal = 'paper', tone = 'mid', name = "탑", ex = [0, 0.4, 0] } = {}) {
  const prof = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return new THREE.Vector2(Math.max(r * (1 - t) * (1 + bulge * Math.sin(Math.PI * t)), 0.001), h * t); });
  const m = part(parent, new THREE.LatheGeometry(prof, sides, Math.PI / 4), { pal, tone, name, pos: at, ex });
  part(parent, new THREE.SphereGeometry(r * 0.32, 16, 8).scale(1, 0.45, 1), { pal, tone, name: `${name}: 꼭대기의 원반(아말라카)`, pos: [at[0], at[1] + h, at[2]], ex });
  return m;
}
const disc = (r, n = 40) => Array.from({ length: n }, (_, i) => [Math.cos(TAU * i / n) * r, Math.sin(TAU * i / n) * r]);
// an ellipse on a panel, centred (u, v), radius ru across and rv up (in panel fractions)
const oval = (u, v, ru, rv, n = 28, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 < TAU ? n - 1 : n); return [u + ru * Math.cos(a), v + rv * Math.sin(a)]; });
// a smooth closed (or open) line through [u, v] points
const sm = (pts, n = 48, closed = true) => new THREE.CatmullRomCurve3(pts.map(([u, v]) => V(u, v, 0)), closed, 'centripetal').getPoints(n).map(p => [p.x, p.y]);
// a shape painted on a panel: the outline [[u, v], …] cut from a sheet and laid a little off its face (a figure, a hill, a
// field of colour). smooth: round the outline through its points. Placed in the panel's frame, then handed to `parent`.
function blob(parent, pan, pts, { pal = 'base', tone = 'mid', name = "넓이", lift = 0.03, d = 0.03, smooth: s = false, hole } = {}) {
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
function roof(parent, { at, w, d, h, ridge, pal = 'base', tone = 'mid', name = "지붕", ex = [0, 0.4, 0], double = false, gap = 0.6 }) {
  const out = [part(parent, box(w, h * 0.08, d, 0.01), { pal, tone, name: `${name}: 처마`, pos: [at[0], at[1] + h * 0.04, at[2]], ex }),
    part(parent, hipGeo(w, d, h, ridge), { pal, tone, name, pos: [at[0], at[1] + h * 0.08, at[2]], ex })];
  if (double) out.push(...roof(parent, { at: [at[0], at[1] + h * gap, at[2]], w: w * 0.8, d: d * 0.72, h: h * 0.9, ridge: ridge === undefined ? undefined : ridge * 0.8, pal, tone, name: `${name}, 위층`, ex: [ex[0], ex[1] + 0.3, ex[2]] }));
  return out;
}
// a solid of revolution from [[r, y], …] (bottom to top)
const lathe = (prof, seg = 40) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-3), y)), seg);
// a seated Buddha in meditation, s ≈ its height: crossed legs, robed body, head with the ushnisha, a hand raised or in the lap
function buddha(parent, { at = [0, 0, 0], s = 1, pal = 'paper', tone = 'mid', name = "부처", mudra = 'abhaya', ex = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const o = (nm, e = ex) => ({ pal, tone, name: `${name}: ${nm}`, ex: e });
  part(g, new THREE.SphereGeometry(0.5 * s, 28, 14).scale(1, 0.3, 0.62), { ...o("연꽃 자세로 꼰 다리"), pos: [0, 0.13 * s, 0.06 * s] });
  part(g, cyl(0.26 * s, 0.5 * s, 24, 0.3 * s).scale(1, 1, 0.66), { ...o("승려의 법의를 입은 몸"), pos: [0, 0.42 * s, 0] });
  part(g, new THREE.SphereGeometry(0.3 * s, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.32, 0.66), { ...o('shoulders'), pos: [0, 0.67 * s, 0] });
  part(g, cyl(0.06 * s, 0.08 * s, 12), { ...o("목, 세 겹의 주름"), pos: [0, 0.74 * s, 0] });
  part(g, new THREE.SphereGeometry(0.13 * s, 22, 14).scale(0.92, 1.08, 1), { ...o('head'), pos: [0, 0.88 * s, 0.01 * s] });
  part(g, new THREE.SphereGeometry(0.075 * s, 16, 10), { ...o("육계(지혜를 나타내는 머리의 혹)"), pos: [0, 1.0 * s, 0] });
  for (const sx of [-1, 1]) part(g, box(0.035 * s, 0.14 * s, 0.05 * s, 0.01), { ...o("긴 귓불"), pos: [sx * 0.125 * s, 0.84 * s, 0] });
  const sh = 0.29 * s, y = 0.64 * s;
  for (const sx of [-1, 1]) {
    const el = [sx * 0.33 * s, 0.36 * s, 0.1 * s]; strut(g, [sx * sh, y, 0], el, 0.065 * s, { ...o('arm'), r2: 0.075 * s });
    const raise = mudra === 'abhaya' && sx < 0, hand = raise ? [sx * 0.3 * s, 0.6 * s, 0.26 * s] : mudra === 'dhyana' ? [sx * 0.07 * s, 0.24 * s, 0.24 * s] : [sx * 0.36 * s, 0.2 * s, 0.32 * s];
    strut(g, el, hand, 0.05 * s, o('forearm'));
    part(g, box(raise ? 0.09 * s : 0.11 * s, raise ? 0.13 * s : 0.04 * s, raise ? 0.03 * s : 0.09 * s, 0.01), { ...o(raise ? "들어 올린 오른손: “두려워 말라”(시무외인)" : mudra === 'dhyana' ? "무릎 위의 손: 선정" : "무릎 위에 얹고 손바닥을 밖으로 향한 손: 베풂"), pos: hand });
  }
  return g;
}
// a standing figure in the round, s its height, facing +z (a disciple, a bodhisattva, a king, a guardian): a robe that
// flares to the feet, a body, a head; kind adds what tells them apart (crown, armour, bare chest and raised fist)
function standing(parent, { at = [0, 0, 0], s = 1, rotY = 0, pal = 'paper', tone = 'mid', name = "인물", kind = 'monk', side = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.y = rotY; parent.add(g);
  const o = nm => ({ pal, tone, name: `${name}: ${nm}` });
  const wide = kind === 'guardian' || kind === 'king' ? 1.25 : 1;
  part(g, cyl(0.2 * s * wide, 0.52 * s, 20, 0.15 * s * wide).scale(1, 1, 0.75), { ...o(kind === 'guardian' ? "바람에 부푼 치마" : 'robe'), pos: [0, 0.26 * s, 0] });
  part(g, cyl(0.15 * s * wide, 0.3 * s, 20, 0.18 * s * wide).scale(1, 1, 0.65), { ...o(kind === 'king' ? 'armour' : kind === 'guardian' ? "드러난 근육질의 가슴" : "윗옷"), pos: [0, 0.67 * s, 0] });
  part(g, new THREE.SphereGeometry(0.085 * s, 18, 12).scale(0.95, 1.1, 1), { ...o('head'), pos: [0, 0.9 * s, 0] });
  if (kind === 'bodhisattva') part(g, cyl(0.06 * s, 0.12 * s, 12, 0.08 * s), { ...o('crown'), pos: [0, 1.02 * s, 0] });
  if (kind === 'king') { part(g, box(0.48 * s, 0.05 * s, 0.2 * s, 0.01), { ...o("어깨 보호대"), pos: [0, 0.8 * s, 0] }); part(g, cyl(0.05 * s, 0.1 * s, 12, 0.07 * s), { ...o('helmet'), pos: [0, 1.01 * s, 0] });
    part(g, new THREE.SphereGeometry(0.16 * s, 14, 8).scale(1.4, 0.45, 1), { ...o("발밑에 짓밟힌 악귀"), pos: [0, 0.02 * s, 0.05 * s] }); }
  if (kind === 'guardian') strut(g, [-0.2 * s, 0.6 * s, 0.05 * s], [0.26 * s, 0.45 * s, 0.25 * s], 0.012 * s, { pal, name: `${name}: 날리는 스카프` });
  // arms: monks and bodhisattvas hold them close; a king a hand on the hip; a guardian one fist raised, the other down
  for (const sx of [-1, 1]) {
    const shp = [sx * 0.16 * s * wide, 0.8 * s, 0], up = kind === 'guardian' && sx === side;
    const el = up ? [sx * 0.3 * s, 0.92 * s, 0.05 * s] : [sx * 0.2 * s * wide, 0.6 * s, 0.05 * s], hd = up ? [sx * 0.3 * s, 1.08 * s, 0.1 * s] : kind === 'king' && sx === side ? [sx * 0.1 * s, 0.52 * s, 0.1 * s] : [sx * 0.08 * s, 0.55 * s, 0.14 * s];
    strut(g, shp, el, 0.04 * s, o('arm')); strut(g, el, hd, 0.035 * s, o('forearm'));
    part(g, new THREE.SphereGeometry(0.035 * s * (up ? 1.4 : 1), 10, 8), { ...o(up ? "치켜든 주먹" : 'hand'), pos: hd });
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
    part(root, cyl(0.1, Y0 - 0.2, 16), { pal: 'base', tone: 'lo', name: "박물관 받침대", pos: [ST.crown, 0.2 + (Y0 - 0.2) / 2, 0] });
    const bg = asm('band', g0, { title: "머리띠", sub: "얇은 금판, 두드려 무늬를 내고 장식을 매닮" });
    const dbl = m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; return m; };
    dbl(part(bg, new THREE.CylinderGeometry(R, R, BH, 64, 1, true), { pal: 'paper', tone: 'mid', name: "금 머리띠", pos: [0, BH / 2, 0] }));
    for (const y of [0.02, BH - 0.02]) part(bg, new THREE.TorusGeometry(R, 0.018, 6, 64).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "띠의 타출 테두리", pos: [0, y, 0] });
    // spangles: small gold discs on twisted wire, all over band and uprights, so the crown trembled and glittered
    const spg = swarm(bg, cyl(0.045, 0.012, 12).rotateX(Math.PI / 2), 220, { pal: 'paper', tone: 'lo', name: "꼰 철사에 매단 금 장식 조각" });
    spg.begin();
    for (let i = 0; i < 40; i++) { const [x, z] = polar(TAU * i / 40 + 0.08, R + 0.03); spg.put(x, BH / 2, z); }
    const tg = asm('trees', g0, { title: `나무 모양의 곧은 장식 ${M.CROWN.trees}개`, sub: "앞면과 옆면의 가지 세 층" });
    const ag = asm('antlers', g0, { title: `사슴뿔 모양의 곧은 장식 ${M.CROWN.antlers}개`, sub: "뒤쪽에" });
    const jg = asm('jades', g0, { title: "곡옥(곡 모양 옥)", sub: "곧은 장식과 띠에 매달림" });
    const jadeGeo = new THREE.TorusGeometry(0.055, 0.032, 8, 12, Math.PI * 1.3);
    const jade = (p, x, y, z, a = 0) => part(p, jadeGeo, { pal: 'dark', tone: 'mid', name: "곡옥(곡 모양 옥)", pos: [x, y, z], rot: [0, a, 2.2], ex: [x * 0.4, 0, z * 0.4] });
    // a flat gold strip from (x0, y0) to (x1, y1) in an upright's own plane
    const strip = (p, x0, y0, x1, y1, w, pal, name) => { const L = Math.hypot(x1 - x0, y1 - y0); return part(p, box(w, L + w, 0.025, 0.008), { pal, tone: 'hi', name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rot: [0, 0, -Math.atan2(x1 - x0, y1 - y0)], ex: [0, 0.5, 0] }); };
    const bud = (p, x, y, pal, name) => part(p, cyl(0.07, 0.025, 16).rotateX(Math.PI / 2), { pal, tone: 'hi', name, pos: [x, y, 0], ex: [0, 0.5, 0] });
    // the trees: a stem with three tiers of branches angled up and turned straight, each ending in a bud (the 出 shape)
    const TH = H - BH - 0.05, tiers = [0.42, 0.95, 1.48];
    for (const a of [-1.05, 0, 1.05]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; tg.add(up);
      strip(up, 0, 0, 0, TH, 0.1, 'red', "곧게 선 나무 줄기"); bud(up, 0, TH + 0.04, 'red', "끝의 꽃봉오리");
      for (const y of tiers) for (const sx of [-1, 1]) {
        strip(up, 0, y, sx * 0.24, y + 0.2, 0.07, 'red', "나무 모양 장식의 가지"); strip(up, sx * 0.24, y + 0.2, sx * 0.26, y + 0.46, 0.07, 'red', "나무 모양 장식의 가지");
        bud(up, sx * 0.26, y + 0.5, 'red', "가지 끝의 꽃봉오리");
        spg.put(x + Math.cos(a) * sx * 0.27, BH + y + 0.08, z - Math.sin(a) * sx * 0.27);
      }
      for (const [k, y] of [[-1, 0.3], [1, 0.75], [-1, 1.25], [1, 1.7]]) jade(jg, x + Math.cos(a) * k * 0.13 + Math.sin(a) * 0.05, BH + y, z - Math.sin(a) * k * 0.13 + Math.cos(a) * 0.05, a);
    }
    // the antlers: a stem forking outward, tines up
    for (const a of [Math.PI - 0.6, Math.PI + 0.6]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; ag.add(up);
      const s = a < Math.PI ? 1 : -1;
      strip(up, 0, 0, s * 0.12, 1.2, 0.1, 'blue', "사슴뿔 모양의 곧은 장식");
      for (const [y, L, k] of [[0.3, 0.42, 1], [0.6, 0.36, -1], [0.85, 0.38, 1], [1.05, 0.3, -1]]) { const x0 = s * 0.12 * y / 1.2; strip(up, x0, y, x0 + k * s * L * 0.55, y + L, 0.06, 'blue', "사슴뿔의 가지"); bud(up, x0 + k * s * L * 0.55, y + L + 0.02, 'blue', "가지 끝"); }
      jade(jg, x + Math.sin(a) * 0.06, BH + 0.5, z + Math.cos(a) * 0.06, a);
    }
    // jades round the band, and the two long pendants at each temple: chains of leaf spangles ending in a jade
    for (let i = 0; i < 14; i++) { const [x, z] = polar(TAU * i / 14 + 0.22, R + 0.05); jade(jg, x, BH * 0.45, z, TAU * i / 14); }
    for (const a of [-TAU / 4, TAU / 4]) for (const k of [-1, 1]) {
      const [x, z] = polar(a + k * 0.18, R + 0.05), n = 8;
      for (let j = 0; j < n; j++) part(bg, new THREE.SphereGeometry(0.05, 10, 8).scale(0.7, 1.3, 0.35), { pal: 'paper', tone: 'mid', name: "펜던트: 잎 모양 장식 조각을 이은 사슬", pos: [x, -0.08 - 0.15 * j, z], rot: [0, a, 0] });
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
    const dg = asm('dragons', root, { title: "구름 사이의 용", sub: "유약 아래 코발트로 그림" });
    const ig = asm('inscription', root, { title: "명문", sub: `각각 ${M.VASES.year}의 날짜가 적힘` });
    // a band's rim: a thin ring standing proud of the glaze at height y
    const rim = (p, y, name = "띠와 띠 사이의 경계선") => part(p, new THREE.TorusGeometry(radAt(y) + 0.008, 0.012, 6, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name, pos: [0, y, 0] });
    const pair = [-1, 1].map(sx => {
      const g0 = turntable(root, ST.vases + sx * 1.6, { r: 0.95 }), vg = asm(`vase${sx > 0 ? 'R' : 'L'}`, g0, { title: `데이비드 화병 중 하나`, sub: `${work(204).medium} · 약 ${M.VASES.cm} cm` });
      part(vg, lathe(prof, 56), { pal: 'paper', tone: 'mid', name: "백자 병" });
      for (const y of [0.5, 0.64, 1.58, 1.92, 2.62]) rim(vg, y);
      // lotus panels round the foot, plantain leaves round the mouth: small pointed tabs
      for (let i = 0; i < 12; i++) { const a = TAU * i / 12, r = radAt(0.32) + 0.012; part(vg, new THREE.CircleGeometry(0.1, 3).scale(0.9, 1.5, 1), { pal: 'dark', tone: 'lo', name: "굽 둘레의 연꽃잎 무늬", pos: [r * Math.sin(a), 0.3, r * Math.cos(a)], rot: [-0.25, a, Math.PI / 2] }); }
      for (let i = 0; i < 10; i++) { const a = TAU * i / 10 + 0.3, y = 2.92, r = radAt(y) + 0.012; part(vg, new THREE.CircleGeometry(0.07, 3).scale(0.8, 1.9, 1), { pal: 'dark', tone: 'lo', name: "아가리 둘레의 파초잎 무늬", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0.35, a, Math.PI / 2] }); }
      // waves below, peony scroll above, phoenixes on the neck: low beads of cobalt
      for (const [y, n, nm] of [[0.56, 26, "물결 무늬 띠"], [1.75, 22, "어깨의 모란 덩굴무늬"], [2.32, 12, "목의 구름 속 봉황"]]) for (let i = 0; i < n; i++) { const a = TAU * i / n, r = radAt(y) + 0.01; part(vg, new THREE.SphereGeometry(0.026, 8, 6).scale(1.6, 0.8, 0.5), { pal: 'dark', tone: 'faint', name: nm, pos: [r * Math.sin(a), y + 0.03 * Math.sin(5 * a), r * Math.cos(a)], rot: [0, a, 0] }); }
      // the handles: an elephant's head on each side of the neck, trunk curling down
      for (const hx of [-1, 1]) {
        const y = 2.48, r = radAt(y);
        part(vg, new THREE.SphereGeometry(0.1, 14, 10).scale(0.9, 1, 1.1), { pal: 'paper', tone: 'mid', name: "손잡이: 코끼리 머리", pos: [hx * (r + 0.06), y, 0] });
        part(vg, new THREE.TorusGeometry(0.07, 0.025, 8, 14, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "코끼리의 코(본래 고리를 물고 있었음)", pos: [hx * (r + 0.13), y - 0.08, 0], rot: [0, Math.PI / 2, hx > 0 ? -1.4 : 1.4] });
        for (const ez of [-1, 1]) part(vg, box(0.03, 0.12, 0.1, 0.01), { pal: 'paper', tone: 'mid', name: "코끼리의 귀", pos: [hx * (r + 0.02), y + 0.02, ez * 0.08] });
      }
      // the dragon: a body winding once and a half round the vase, rising and falling, head, legs and clouds
      const dgp = new THREE.Group(); dg.add(dgp);
      const y0 = 0.7, y1 = 1.5, pts = Array.from({ length: 60 }, (_, i) => { const t = i / 59, a = sx * (-1.1 + 1.45 * TAU * t), y = y0 + (y1 - y0) * (0.5 + 0.42 * Math.sin(3.4 * Math.PI * t)), r = radAt(y) + 0.025; return V(r * Math.sin(a), y, r * Math.cos(a)); });
      part(dgp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.06, 8).scale(1, 1, 1), { pal: 'blue', tone: 'hi', name: "비늘 덮인 용의 몸(코발트 유하채)" });
      const hd = pts[59]; part(dgp, new THREE.SphereGeometry(0.09, 12, 10).scale(1.4, 1, 0.8), { pal: 'blue', tone: 'hi', name: "뿔 달린 용의 머리, 벌린 입", pos: hd.toArray(), rot: [0, Math.atan2(hd.x, hd.z), 0] });
      for (const t of [0.18, 0.3, 0.62, 0.74]) { const p = pts[Math.round(59 * t)], n = V(p.x, 0, p.z).normalize(); strut(dgp, p.toArray(), p.clone().add(V(0, -0.14, 0)).addScaledVector(n, 0.02).toArray(), 0.022, { pal: 'blue', tone: 'hi', name: "발톱 네 개의 다리" }); }
      for (let i = 0; i < 9; i++) { const a = sx * (0.9 + TAU * i / 9), y = y0 + (i % 3) * 0.3 + 0.05, r = radAt(y) + 0.015; part(dgp, new THREE.SphereGeometry(0.06, 10, 6).scale(1.4, 0.7, 0.4), { pal: 'blue', tone: 'mid', name: "구름", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0, a, 0] }); }
      // the inscription: a vertical panel on the neck, between the handles
      const igp = new THREE.Group(); ig.add(igp); const yi = 2.2, ri = radAt(yi) + 0.02;
      part(igp, box(0.17, 0.42, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "명문 패널: 시주자, 사원, 날짜", pos: [0, yi, ri] });
      return { g0, dgp, igp };
    });
    labels.push(mark("날짜가 적힌 명문", () => V(ST.vases, 3.75, 1.0)), mark('dragon', () => V(ST.vases + 2.9, 1.3, 0), 'axis'));
    ups.push(s => {
      const a = 0.9 * Math.sin(M.turn(s, 'vases'));
      for (const p of pair) { p.g0.rotation.y = -Math.sign(p.g0.position.x - ST.vases) * a; for (const g of [p.dgp, p.igp]) { g.position.copy(p.g0.position); g.rotation.y = p.g0.rotation.y; } }
    });
  }

  // ---------- 8.1 Sin Sukju: a hanging scroll; the seated official as a triangle, his rank badge at its heart ----------
  {
    // the hanging scroll, about 167 × 109.5 cm: the sitter fills it, full length on a draped chair, turned a little to his
    // right; gauze hat with wings, green robe of office, belt, badge, hands joined in the sleeves, feet on a footstool, a mat
    const X = ST.sukju, pan = panel(root, { at: [X, 0.2, 0], w: 2.6, h: 4.0, frame: 0.08, pal: 'board', name: "족자(비단에 먹과 채색)" });
    part(root, cyl(0.05, 3.1, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "걸개 그림의 축", pos: [X, 0.16, 0.05] });
    const fg = asm('sitter', root, { title: "앉은 신숙주", sub: "전신, 관복 차림으로 의자에 앉음" });
    blob(fg, pan, [[0.1, 0.0], [0.9, 0.0], [0.86, 0.09], [0.14, 0.09]], { pal: 'base', name: "무늬가 있는 돗자리(바닥)" });
    for (let k = 1; k < 8; k++) guide(fg, pan, [0.1 + 0.1 * k - 0.04, 0.005], [0.1 + 0.1 * k + 0.04, 0.085], { pal: 'dark', r: 0.008, name: "돗자리의 무늬" });
    blob(fg, pan, [[0.2, 0.62], [0.26, 0.62], [0.27, 0.8], [0.21, 0.8]], { pal: 'base', name: "천에 덮인 의자 등받이" }); blob(fg, pan, [[0.74, 0.62], [0.8, 0.62], [0.79, 0.8], [0.73, 0.8]], { pal: 'base', name: "천에 덮인 의자 등받이" });
    blob(fg, pan, [[0.2, 0.1], [0.24, 0.1], [0.24, 0.32], [0.2, 0.32]], { pal: 'base', name: "의자 다리" }); blob(fg, pan, [[0.76, 0.1], [0.8, 0.1], [0.8, 0.32], [0.76, 0.32]], { pal: 'base', name: "의자 다리" });
    blob(fg, pan, [[0.34, 0.07], [0.66, 0.07], [0.64, 0.12], [0.36, 0.12]], { pal: 'base', name: "발받침" });
    // the robe: shoulders, great sleeves, the skirt spreading to the feet
    blob(fg, pan, [[0.45, 0.745], [0.55, 0.745], [0.66, 0.71], [0.72, 0.64], [0.75, 0.52], [0.73, 0.4], [0.7, 0.34], [0.74, 0.25], [0.76, 0.13], [0.6, 0.12], [0.5, 0.13], [0.4, 0.12], [0.24, 0.13], [0.26, 0.25], [0.3, 0.34], [0.27, 0.4], [0.25, 0.52], [0.28, 0.64], [0.34, 0.71]], { pal: 'dark', tone: 'mid', name: "녹색 관복(단령)", smooth: 64 });
    for (const [a, b] of [[[0.36, 0.14], [0.37, 0.38]], [[0.64, 0.14], [0.63, 0.38]], [[0.44, 0.14], [0.45, 0.36]], [[0.56, 0.14], [0.55, 0.36]]]) guide(fg, pan, a, b, { pal: 'ink', r: 0.008, name: "관복의 주름" });
    blob(fg, pan, sm([[0.37, 0.43], [0.5, 0.4], [0.63, 0.43], [0.62, 0.48], [0.5, 0.46], [0.38, 0.48]], 32), { pal: 'dark', name: "손 위에서 맞닿은 소매", lift: 0.06 });
    blob(fg, pan, sm([[0.33, 0.53], [0.5, 0.505], [0.67, 0.53], [0.67, 0.555], [0.5, 0.53], [0.33, 0.555]], 32), { pal: 'ink', name: "품계를 나타내는 띠(빳빳하게 몸에서 떨어져 있음)", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.72], [0.53, 0.72], [0.5, 0.68]], { pal: 'paper', name: "속옷의 깃", lift: 0.06 });
    // the head: face, beard, the hat of black gauze with its two flat wings
    blob(fg, pan, oval(0.495, 0.8, 0.055, 0.052), { pal: 'paper', tone: 'mid', name: "면", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.765], [0.52, 0.765], [0.5, 0.735]], { pal: 'dark', name: "수염", lift: 0.08 });
    blob(fg, pan, sm([[0.44, 0.84], [0.55, 0.84], [0.555, 0.875], [0.53, 0.885], [0.53, 0.925], [0.5, 0.94], [0.47, 0.925], [0.47, 0.885], [0.44, 0.875]], 40), { pal: 'ink', name: "검은 비단 사모(紗帽)", lift: 0.06 });
    for (const sx of [-1, 1]) blob(fg, pan, oval(0.5 + sx * 0.12, 0.885, 0.07, 0.014), { pal: 'ink', name: "사모의 뿔", lift: 0.06 });
    const bdg = asm('badge', root, { title: "흉배", sub: "구름 사이의 한 쌍의 새: 초상 인물의 품계" });
    const badge = patch(bdg, pan, [0.43, 0.57, 0.57, 0.67], { pal: 'red', tone: 'hi', name: "가슴의 흉배", lift: 0.08 }); badge.userData.home = null;
    for (const sx of [-1, 1]) blob(bdg, pan, oval(0.5 + sx * 0.03, 0.62, 0.022, 0.012), { pal: 'paper', name: "흉배 속의 새(기러기 또는 학)", lift: 0.13 });
    const tg = asm('triangle', root, { title: "안정된 삼각형", sub: "꼭대기에 모자, 바닥까지 퍼지는 도포" });
    const T = [[0.5, 0.95], [0.2, 0.08], [0.8, 0.08]], tri = polyGuide(tg, pan, [...T, T[0]], { pal: 'blue', r: 0.03, name: "앉은 인물이 이루는 삼각형", lift: 0.16 });
    const ax = guide(tg, pan, [0.5, 0.02], [0.5, 0.97], { pal: 'ink', r: 0.012, name: "중심축", lift: 0.16 });
    labels.push(mark("흉배", () => pan.P(0.78, 0.6, 0.3)), mark('hat', () => pan.P(0.75, 0.92, 0.2), 'axis'));
    ups.push(s => { const [a, b, c] = M.sukjuDraw(M.U(s, 'sukju')); tri.set(a); drawTo(ax, [0.5, 0.02], [0.5, 0.97], b); grow(badge, 0.6 + 0.4 * c); });
  }

  // ---------- 8.1 Korin's screens: two two-panel screens that fold; white plum left, red plum right, the stream between ----------
  {
    const X = ST.korin, pw = 1.6, ph = pw * 2 * M.KORIN.h / M.KORIN.w;
    const sg = asm('screens', root, { title: "두 폭짜리 병풍 한 쌍", sub: `각각 ${M.KORIN.h} × ${M.KORIN.w} cm, 종이에 금박` });
    const pans = [0, 1, 2, 3].map(i => panel(sg, { at: [0, 0, 0], w: pw, h: ph, frame: 0.04, pal: 'base', name: `병풍 폭 ${i + 1}(금박)` }));
    // each painted thing's assembly rides in its panel's group, so it folds with the panel. The composition is drawn in
    // one coordinate across the pair (U 0–4, a panel each) and cut panel by panel, so a trunk or the stream runs across folds.
    const wg = asm('whiteplum', pans[0].group, { title: "백매, 왼쪽 병풍", sub: "타라시코미로 얼룩진 늙은 줄기" });
    const rg = asm('redplum', pans[3].group, { title: "홍매, 오른쪽 병풍", sub: "윗부분 가장자리에서 솟아오르는 어린 나무" });
    const stg = asm('stream', pans[1].group, { title: "하천", sub: "소용돌이 띠 모양의 은박, 지금은 검게 변함" });
    const stg2 = asm('streamR', pans[2].group, { title: "시냇물, 오른쪽 기슭", sub: "이쪽으로 올수록 넓어진다" });
    const G = [wg, stg, stg2, rg];
    const across = (poly, o, only) => pans.forEach((p, i) => { if (only && !only.includes(i)) return; const c = clipX(poly, i, i + 1); if (c.length > 2) blob(G[i], p, c.map(([U, v]) => [U - i, v]), o); });
    const lineAcross = (pts, o) => pts.slice(1).forEach((b, k) => { const a = pts[k], i = Math.min(Math.floor((a[0] + b[0]) / 2), 3); guide(G[i], pans[i], [a[0] - i, a[1]], [b[0] - i, b[1]], o); });
    // the stream: narrow where it rises at the top between the screens, swelling, then spreading wide along the bottom
    const stream = sm([[1.9, 1.0], [2.12, 1.0], [2.2, 0.86], [2.1, 0.7], [2.18, 0.52], [2.5, 0.36], [2.9, 0.16], [3.05, 0.0], [1.0, 0.0], [1.2, 0.18], [1.55, 0.34], [1.72, 0.52], [1.62, 0.7], [1.78, 0.86]], 80);
    across(stream, { pal: 'blue', tone: 'mid', name: "시냇물(은박, 변색됨)" });
    // its swirling bands: curved lines drawn in the dark silver
    for (const [y, k] of [[0.9, 0.08], [0.75, 0.1], [0.6, 0.16], [0.45, 0.26], [0.3, 0.4], [0.16, 0.55], [0.05, 0.75]]) lineAcross(sm(Array.from({ length: 7 }, (_, j) => [2.0 + (j / 6 - 0.5) * 2 * k * 1.6 + 0.05 * Math.sin(9 * y), y + 0.035 * Math.sin(j * 1.7 + y * 9)]), 24, false), { pal: 'paper', r: 0.012, name: "물속의 소용돌이", lift: 0.08 });
    // the old white plum: the trunk climbs from the bottom left and leaves the top; a branch dips back down toward the stream
    const trunkW = sm([[0.0, 0.0], [0.34, 0.0], [0.3, 0.2], [0.36, 0.42], [0.26, 0.62], [0.18, 0.78], [0.28, 1.0], [0.08, 1.0], [0.04, 0.78], [0.12, 0.6], [0.16, 0.42], [0.08, 0.2], [0.0, 0.12]], 60);
    across(trunkW, { pal: 'dark', name: "흰 매화의 줄기(타라시코미: 젖은 색 위에 먹을 떨어뜨리는 기법)" }, [0]);
    const brW = [[0.24, 1.0], [0.5, 0.92], [0.78, 0.76], [1.02, 0.6], [1.2, 0.5], [1.36, 0.46]];
    brW.slice(1).forEach((b, k) => { const a = brW[k], t = 0.035 * (1 - k / 6); across([[a[0], a[1] - t], [b[0], b[1] - t * 0.8], [b[0], b[1] + t * 0.8], [a[0], a[1] + t]], { pal: 'dark', name: "흰 매화의 가지" }, [0, 1]); });
    // the mottling: pale pools left as the ink dried
    for (const [u, v, r] of [[0.18, 0.15, 0.04], [0.22, 0.4, 0.035], [0.16, 0.7, 0.03], [0.14, 0.88, 0.03]]) blob(wg, pans[0], oval(u, v, r, r * 0.6), { pal: 'base', name: "타라시코미 번짐", lift: 0.07 });
    const blossoms = (g, p, pts, pal, name) => pts.forEach(([u, v]) => blob(g, p, oval(u, v, 0.022, 0.014, 10), { pal, tone: 'hi', name, lift: 0.08 }));
    blossoms(wg, pans[0], [[0.42, 0.95], [0.6, 0.86], [0.7, 0.82], [0.86, 0.7], [0.94, 0.66], [0.32, 0.68], [0.4, 0.5], [0.5, 0.88]], 'paper', "흰 꽃");
    blossoms(stg, pans[1], [[0.06, 0.6], [0.2, 0.5], [0.3, 0.44], [0.36, 0.5]], 'paper', "흰 꽃");
    // the young red plum: a straight trunk up from the bottom right, out of the top; a branch bends back over the stream, shoots straight up
    const trunkR = sm([[3.5, 0.0], [3.66, 0.0], [3.6, 0.3], [3.66, 0.6], [3.6, 0.82], [3.66, 1.0], [3.54, 1.0], [3.5, 0.82], [3.54, 0.6], [3.48, 0.3]], 50);
    across(trunkR, { pal: 'dark', name: "붉은 매화의 줄기" }, [3]);
    const brR = [[3.54, 0.66], [3.3, 0.76], [3.06, 0.74], [2.84, 0.66], [2.68, 0.58]];
    brR.slice(1).forEach((b, k) => { const a = brR[k], t = 0.028 * (1 - k / 5); across([[b[0], b[1] - t * 0.8], [a[0], a[1] - t], [a[0], a[1] + t], [b[0], b[1] + t * 0.8]], { pal: 'dark', name: "붉은 매화의 가지" }, [2, 3]); });
    for (const [U, v, L] of [[3.36, 0.74, 0.18], [3.12, 0.75, 0.14], [2.9, 0.68, 0.16], [3.58, 0.4, 0.12]]) { const i = Math.floor(U); guide(i === 3 ? rg : stg2, pans[i], [U - i, v], [U - i + 0.01, v + L], { pal: 'dark', r: 0.012, name: "곧게 솟은 어린 싹" }); }
    blossoms(rg, pans[3], [[0.3, 0.76], [0.42, 0.9], [0.56, 0.72], [0.66, 0.5], [0.4, 0.62], [0.12, 0.86], [0.6, 0.94], [0.22, 0.7]], 'red', "붉은 꽃");
    blossoms(stg2, pans[2], [[0.86, 0.72], [0.74, 0.66], [0.94, 0.86]], 'red', "붉은 꽃");
    labels.push(mark("홍매", () => pans[3].P(0.5, 1.08, 0.2)), mark("백매", () => pans[0].P(0.5, 1.08, 0.2)), mark('stream', () => pans[1].P(1, 1.08, 0.2), 'axis'));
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
    const X = ST.wave, w = 4.6, pan = panel(root, { at: [X, 0.3, 0], w, h: w * M.WAVE.h / M.WAVE.w, frame: 0.08, pal: 'board', name: "판화(오반, 가로형)" });
    const wg = asm('wave', root, { title: "거대한 파도", sub: "마루가 배 위에서 발톱처럼 부서진다" });
    const sea = [[0, 0.3], [0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69],
      [0.565, 0.72], [0.535, 0.79], [0.49, 0.81], [0.44, 0.76], [0.4, 0.64], [0.375, 0.5], [0.375, 0.38], [0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3],
      [0.6, 0.2], [0.7, 0.19], [0.79, 0.28], [0.87, 0.38], [0.94, 0.42], [1, 0.38]];
    blob(wg, pan, [[0, 0], ...sm(sea, 140, false), [1, 0]], { pal: 'dark', name: "바다: 프러시안 블루, 파도 안쪽이 가장 짙음" });
    // the foam along its crest and lip
    blob(wg, pan, sm([[0.13, 0.7], [0.24, 0.835], [0.35, 0.925], [0.46, 0.95], [0.55, 0.915], [0.62, 0.82], [0.6, 0.79], [0.54, 0.87], [0.45, 0.91], [0.35, 0.88], [0.24, 0.8], [0.15, 0.68]], 60), { pal: 'paper', tone: 'hi', name: "물마루를 따라 이는 거품", lift: 0.08 });
    // the claws: fingers of foam hanging from the lip
    for (let k = 0; k < 9; k++) { const u = 0.5 + 0.016 * k, v = 0.83 - 0.025 * Math.abs(k - 5); blob(wg, pan, [[u, v], [u + 0.018, v + 0.01], [u + 0.012, v - 0.06 - 0.015 * (k % 3)]], { pal: 'paper', tone: 'hi', name: "거품의 발톱", lift: 0.09 }); }
    // spray: flecks of foam falling, which read as snow over Fuji
    let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 22; k++) { const u = 0.52 + 0.2 * rnd(), v = 0.42 + 0.3 * rnd(); blob(wg, pan, oval(u, v, 0.006, 0.009, 6), { pal: 'paper', tone: 'lo', name: "물보라 조각", lift: 0.1 }); }
    const big = polyGuide(wg, pan, [[0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69], [0.565, 0.72]], { pal: 'red', r: 0.045, name: "거대한 파도의 곡선", lift: 0.14 });
    const small = polyGuide(wg, pan, [[0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3], [0.6, 0.2]], { pal: 'red', r: 0.03, name: "앞쪽 파도(후지산의 원뿔을 되풀이)", lift: 0.14 });
    blob(wg, pan, sm([[0.47, 0.3], [0.515, 0.375], [0.535, 0.33], [0.505, 0.33]], 20), { pal: 'paper', tone: 'hi', name: "작은 파도의 거품", lift: 0.08 });
    const fg = asm('fuji', root, { title: "후지산", sub: "작고 고요하게, 파도에 둘러싸여" });
    blob(fg, pan, [[0.58, 0.2], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.76, 0.2]], { pal: 'blue', name: "후지산", lift: 0.02 });
    blob(fg, pan, [[0.627, 0.3], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.71, 0.3], [0.69, 0.31], [0.675, 0.29], [0.66, 0.31], [0.64, 0.29]], { pal: 'paper', tone: 'hi', name: "눈 덮인 꼭대기", lift: 0.05 });
    // three boats, long and pale, rowers bent low (a row of dark heads), riding the slopes of the waves
    const bg = asm('boats', root, { title: "배 세 척", sub: "빠른 화물선(오시오쿠리부네), 노잡이들이 몸을 낮게 숙였다" });
    for (const [u0, v0, u1, v1] of [[0.06, 0.26, 0.34, 0.4], [0.33, 0.1, 0.6, 0.16], [0.66, 0.36, 0.96, 0.27]]) {
      const n = [-(v1 - v0) * 0.25, (u1 - u0) * 0.25], L = Math.hypot(...n), k = 0.03 / L;
      blob(bg, pan, [[u0, v0], [u1, v1], [u1 + n[0] * k, v1 + n[1] * k * 1.3], [u0 + n[0] * k, v0 + n[1] * k * 1.3]], { pal: 'base', name: "배(오시오쿠리부네)", lift: 0.05 });
      for (let j = 1; j < 8; j++) { const t = j / 8; blob(bg, pan, oval(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t + 0.045, 0.008, 0.012, 8), { pal: 'ink', name: "몸을 낮게 숙인 노꾼", lift: 0.09 }); }
    }
    // the sky darkening at the top, a cloud behind Fuji, the cartouche and signature at top left
    blob(root, pan, [[0, 0.9], [1, 0.9], [1, 1], [0, 1]], { pal: 'base', tone: 'faint', name: "하늘, 위로 갈수록 어두움", lift: 0 });
    blob(root, pan, sm([[0.66, 0.42], [0.76, 0.46], [0.88, 0.45], [0.82, 0.42]], 24), { pal: 'base', tone: 'lo', name: "구름", lift: 0.01 });
    blob(root, pan, [[0.02, 0.83], [0.1, 0.83], [0.1, 0.97], [0.02, 0.97]], { pal: 'base', name: "제목 카르투슈: 후가쿠 삼십육경", lift: 0.04 });
    blob(root, pan, [[0.11, 0.86], [0.135, 0.86], [0.135, 0.97], [0.11, 0.97]], { pal: 'base', name: "서명: 호쿠사이 아라타메 이쓰 히쓰", lift: 0.04 });
    labels.push(mark("파도", () => pan.P(0.3, 1.05, 0.2)), mark("후지산", () => pan.P(0.8, 0.3, 0.2), 'axis'), mark('boats', () => pan.P(0.2, 0.18, 0.2), 'axis'));
    ups.push(s => { const t = M.waveDraw(M.U(s, 'wave')); big.set(t); small.set(smooth(0.6, 1, t)); });
  }

  // ---------- 8.2 Sanchi: the stupa, its railing and four gateways; a pilgrim walking once round, clockwise ----------
  {
    // 1 unit = 8 m: the drum terrace (medhi) 36.6 m across with its own railing and a double stair on the south; the dome
    // (anda) rising to about 16.5 m with the harmika and three parasols; the ground railing (vedika) round the path,
    // opened at the four cardinal points, each opening fronted by a gateway (torana) about 8.5 m high
    const X = ST.sanchi, K = 8, Rm = M.SANCHI.d / 2 / K, Hm = 0.42, Rd = Rm - 0.2, Kd = 0.6, Rr = Rm + 0.62, Rw = Rm + 0.32;
    ground(root, { at: [X, 0, 0], w: 8.4, d: 8.4, name: "산치의 언덕 꼭대기" });
    const sg = asm('stupa', root, { title: "산치 대탑", sub: `지름 ${M.SANCHI.d} m, 높이 ${M.SANCHI.h} m` });
    part(sg, cyl(Rm, Hm, 64), { pal: 'paper', tone: 'mid', name: "대탑: 북 모양 기단(메디), 위쪽 길", pos: [X, Hm / 2, 0] });
    part(sg, new THREE.SphereGeometry(Rd, 64, 24, 0, TAU, 0, Math.PI / 2).scale(1, Kd, 1), { pal: 'paper', tone: 'mid', name: "대탑: 반구형 돔(안다), 속이 찬 구조, 사리를 덮음", pos: [X, Hm, 0], ex: [0, 0.3, 0] });
    const yt = Hm + Rd * Kd;
    part(sg, box(0.5, 0.06, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: "대탑: 하르미카의 밑부분", pos: [X, yt + 0.03, 0], ex: [0, 0.6, 0] });
    for (const [x, z, w, d] of [[0, 0.22, 0.5, 0.05], [0, -0.22, 0.5, 0.05], [0.22, 0, 0.05, 0.4], [-0.22, 0, 0.05, 0.4]]) part(sg, box(w, 0.18, d, 0.01), { pal: 'paper', tone: 'mid', name: "대탑: 꼭대기의 난간(하르미카)", pos: [X + x, yt + 0.15, z], ex: [0, 0.6, 0] });
    part(sg, cyl(0.025, 0.55, 8), { pal: 'dark', tone: 'mid', name: "대탑: 마스트(야스티)", pos: [X, yt + 0.3, 0], ex: [0, 0.8, 0] });
    [0.24, 0.19, 0.14].forEach((r, i) => part(sg, cyl(r, 0.025, 28, r * 0.8), { pal: 'paper', tone: 'mid', name: "대탑: 일산(차트라) 셋", pos: [X, yt + 0.28 + 0.12 * i, 0], ex: [0, 0.8, 0] }));
    // the double stair on the south side of the terrace, and the terrace's own railing
    for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) part(sg, box(0.5, (k + 1) * Hm / 5, 0.12, 0.005), { pal: 'paper', tone: 'lo', name: "기단(남쪽)으로 오르는 이중 계단", pos: [X + sx * (0.32 + 0.1 * k), (k + 1) * Hm / 10, Rm + 0.05] });
    const posts = swarm(sg, box(0.035, 0.16, 0.035, 0.005), 200, { pal: 'paper', tone: 'lo', name: "기단 난간의 기둥" });
    posts.begin(); for (let i = 0; i < 90; i++) { const a = TAU * i / 90; posts.put(X + (Rm - 0.05) * Math.sin(a), Hm + 0.08, -(Rm - 0.05) * Math.cos(a)); }
    part(sg, new THREE.TorusGeometry(Rm - 0.05, 0.02, 6, 96).rotateX(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "기단 난간, 윗가로대", pos: [X, Hm + 0.16, 0] });
    // the ground railing: posts, three lens-shaped crossbars (suchi), a rounded coping; opened at the four gates
    const vg = asm('railing', root, { title: "난간(베디카)", sub: "돔 둘레의 길을 에워싼다" });
    const gap = 0.24, VH = 3.2 / K;
    for (let q = 0; q < 4; q++) {
      const a0 = TAU * q / 4 + gap, len = TAU / 4 - 2 * gap;
      for (const [y, r] of [[VH * 0.3, 0.02], [VH * 0.5, 0.02], [VH * 0.7, 0.02], [VH, 0.04]]) {
        const m = part(vg, new THREE.TorusGeometry(Rr, r, 6, 40, len).rotateX(Math.PI / 2), { pal: 'paper', tone: r > 0.03 ? 'mid' : 'lo', name: r > 0.03 ? "난간 갓돌" : "난간 가로대(수치)", pos: [X, y, 0] });
        m.rotation.y = Math.PI / 2 - a0;   // the torus arc starts on +x (bearing 90°); turn it to begin at bearing a0
      }
      for (let i = 0; i <= 14; i++) { const a = a0 + len * i / 14; posts.put(X + Rr * Math.sin(a), VH / 2, -Rr * Math.cos(a), 1.3, VH / 0.16); }
    }
    posts.end();
    const tg = asm('gates', root, { title: `문 ${M.SANCHI.gates}개(토라나)`, sub: "동서남북에 서서 부처의 생애를 새겼다" });
    const TH = 8.5 / K;
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(X + (Rr + 0.18) * Math.sin(a), 0, -(Rr + 0.18) * Math.cos(a)); g.rotation.y = -a; tg.add(g);
      const o = (name, ex = [0, 0, 0]) => ({ pal: 'blue', tone: 'mid', name, ex });
      for (const sx of [-1, 1]) {
        part(g, box(0.08, TH * 0.56, 0.08, 0.01), { ...o("패널로 새긴 문 기둥"), pos: [sx * 0.26, TH * 0.28, 0] });
        part(g, box(0.13, 0.08, 0.11, 0.01), { ...o("기둥머리: 코끼리 네 마리(또는 사자, 또는 난쟁이)"), pos: [sx * 0.26, TH * 0.6, 0] });
        strut(g, [sx * 0.31, TH * 0.56, 0.02], [sx * 0.44, TH * 0.68, 0.02], 0.018, o("브래킷 인물: 나무 아래의 야크쉬"));
        part(g, box(0.06, TH * 0.32, 0.06, 0.01), { ...o("가로대 사이의 세로대"), pos: [sx * 0.26, TH * 0.8, 0] });
        part(g, new THREE.SphereGeometry(0.035, 10, 8), { ...o("트리라트나, 삼보", [0, 0.4, 0]), pos: [sx * 0.26, TH + 0.04, 0] });
      }
      // three architraves, a little curved, their ends rolled into spirals, small uprights between them
      for (let k = 0; k < 3; k++) {
        const y = TH * (0.66 + 0.15 * k), L = 0.92;
        const bar = part(g, new THREE.TorusGeometry(4, 0.035, 6, 24, L / 4).rotateZ(Math.PI / 2 - L / 8), { ...o("가로대(아키트레이브), 부처의 생애를 새김", [0, 0.25 * (k + 1), 0]), pos: [0, y - 4 + 0.035, 0] });
        bar.scale.z = 1.2;
        for (const sx of [-1, 1]) part(g, cyl(0.05, 0.05, 14).rotateX(Math.PI / 2), { ...o("가로대의 소용돌이 끝", [0, 0.25 * (k + 1), 0]), pos: [sx * L / 2, y + 0.005, 0] });
        if (k < 2) for (const x of [-0.13, 0, 0.13]) part(g, box(0.03, TH * 0.1, 0.04, 0.005), { ...o("가로대 사이의 작은 세로대"), pos: [x, y + TH * 0.075, 0] });
      }
      part(g, new THREE.TorusGeometry(0.06, 0.015, 6, 20), { ...o("법륜(다르마차크라)", [0, 0.9, 0]), pos: [0, TH + 0.08, 0] });
    }
    const pg = asm('pilgrim', root, { title: "돌아가는 순례자", sub: "시계 방향으로, 스투파를 늘 오른쪽에 두고(프라닥시나)" });
    const pil = part(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "순례자" }); pil.userData.home = null;
    const at = (b, v) => v.set(X + Rw * Math.sin(b * Math.PI / 180), 0.05, -Rw * Math.cos(b * Math.PI / 180));
    const tr = trail(pg, 120, { r: 0.03, name: "지금까지 걸은 길" });
    labels.push(mark("동문", () => V(X + Rr + 0.6, 1.5, 0), 'axis'), mark('N', () => V(X, 0.2, -4.3), 'axis'), mark('pilgrim', () => pil.position.clone().add(V(0, 0.45, 0))), mark("돔(안다)", () => V(X - 1.0, yt + 0.4, 0), 'axis'));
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
    ground(root, { at: [X, 0, Z0 + 1.6], w: 14.5, d: WD + 5.5, name: "1호갱의 바닥" });
    const ag = asm('army', root, { title: "1호갱의 군대", sub: `이 갱에 약 ${M.n0(M.ARMY.pit1)}점의 인물상이 있는 것으로 추정되며 동쪽을 향한다` });
    const nonIdx = gs => mergeGeometries(gs.map(g => g.index ? g.toNonIndexed() : g));
    const figGeo = nonIdx([cyl(0.075, 0.2, 10).translate(0, 0.12, 0), cyl(0.11, 0.16, 10, 0.095).translate(0, 0.28, 0), cyl(0.09, 0.12, 10, 0.1).translate(0, 0.41, 0),
      new THREE.SphereGeometry(0.045, 10, 8).translate(0, 0.515, 0), new THREE.SphereGeometry(0.018, 6, 4).translate(0, 0.56, -0.025), new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10).translate(0, 0.01, 0)]);
    const figs = swarm(ag, figGeo, 1600, { pal: 'base', tone: 'lo', name: "병마용 병사, 실물 크기" });
    const horseGeo = nonIdx([cyl(0.06, 0.24, 10).rotateZ(Math.PI / 2).translate(0, 0.24, 0), cyl(0.03, 0.16, 8).rotateZ(-0.7).translate(0.15, 0.32, 0), new THREE.SphereGeometry(0.035, 8, 6).scale(1.6, 1, 1).translate(0.22, 0.38, 0),
      ...[[-0.08, -0.03], [-0.08, 0.03], [0.08, -0.03], [0.08, 0.03]].map(([x, z]) => cyl(0.016, 0.2, 6).translate(x, 0.1, z))]);
    const horses = swarm(ag, horseGeo, 60, { pal: 'base', tone: 'lo', name: "병마용 전차를 끄는 말" });
    const cars = swarm(ag, cyl(0.16, 0.04, 16), 20, { pal: 'paper', tone: 'faint', name: "나무 전차의 흔적(썩어 없어짐)" });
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
    for (let j = 1; j < NC; j++) part(ag, box(x1 - x0, 0.42, 0.14, 0.02), { pal: 'paper', tone: 'lo', name: "판축 칸막이벽", pos: [(x0 + x1) / 2, 0.21, Z0 - WD / 2 + pc * j] });
    for (const s of [-1, 1]) part(ag, box(x1 - x0 + 1.6, 0.6, 0.1, 0.02), { pal: 'base', tone: 'faint', name: "구덩이의 측면", pos: [(x0 + x1) / 2 + 0.8, 0.3, Z0 + s * (WD / 2 + 0.08)] });
    // the soldier: the six parts of model.js, each a group that drops into place
    const sgp = asm('soldier', root, { title: "부품으로 만든 병사 한 점", sub: `실물 크기, 약 ${M.ARMY.m} m: 틀로 만든 부품, 얼굴은 손으로 마무리` });
    const SX = X + 2.4, SZ = 3.0, groups = M.PARTS.map(() => { const g = new THREE.Group(); sgp.add(g); return g; });
    const p = (i, geo, pos, name, rot) => part(groups[i], geo, { pal: 'red', tone: 'hi', name: `${M.PARTS[i]}: ${name}`, pos, rot });
    p(0, box(0.75, 0.1, 0.6, 0.02), [0, 0.05, 0], "네모난 대좌");
    for (const sx of [-1, 1]) p(0, box(0.15, 0.08, 0.3, 0.03), [sx * 0.13, 0.14, 0.04], "앞이 네모난 신발");
    for (const sx of [-1, 1]) { p(1, cyl(0.085, 0.46, 14, 0.095), [sx * 0.13, 0.41, 0], "다리, 속이 차 있어 무게를 지탱함"); for (const y of [0.3, 0.42, 0.54]) p(1, new THREE.TorusGeometry(0.09, 0.012, 6, 16).rotateX(Math.PI / 2), [sx * 0.13, y, 0], "정강이를 감은 각반"); }
    p(2, cyl(0.34, 0.5, 24, 0.29).scale(1, 1, 0.8), [0, 0.86, 0], "무릎 길이의 겉옷");
    p(2, box(0.62, 0.62, 0.42, 0.08), [0, 1.42, 0], "작은 판으로 이은 갑옷");
    p(2, new THREE.TorusGeometry(0.3, 0.025, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.75), [0, 1.12, 0], 'belt');
    p(2, new THREE.TorusGeometry(0.12, 0.04, 8, 18).rotateX(Math.PI / 2), [0, 1.74, 0], "목의 스카프");
    const studs = swarm(groups[2], new THREE.SphereGeometry(0.022, 6, 4), 30, { pal: 'red', tone: 'mid', name: `${M.PARTS[2]}: 갑옷 판의 대갈못` });
    studs.begin(); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) studs.put(-0.22 + 0.11 * c, 1.18 + 0.11 * r, 0.215); studs.end();
    for (const sx of [-1, 1]) {
      const sh = [sx * 0.36, 1.62, 0], el = [sx * 0.43, 1.22, 0.06], hd = sx < 0 ? [sx * 0.26, 1.18, 0.4] : [sx * 0.45, 0.88, 0.12];
      p(3, box(0.22, 0.1, 0.32, 0.03), [sx * 0.38, 1.68, 0], "어깨 보호대", [0, 0, sx * 0.45]);
      strut(groups[3], sh, el, 0.085, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}: 넓은 소매 속의 윗팔`, r2: 0.1 });
      strut(groups[3], el, hd, 0.07, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}: 팔뚝` });
      p(4, new THREE.SphereGeometry(0.075, 12, 10), hd, sx < 0 ? "사라진 창을 쥐고 있던 주먹" : "편 손");
    }
    p(5, cyl(0.07, 0.14, 12), [0, 1.82, 0], 'neck');
    p(5, new THREE.SphereGeometry(0.17, 20, 14).scale(0.9, 1.05, 1), [0, 2.0, 0], "머리, 얼굴은 손으로 마무리함");
    p(5, new THREE.SphereGeometry(0.07, 12, 10), [-0.08, 2.17, -0.04], "머리 오른쪽의 상투");
    p(5, box(0.03, 0.06, 0.05, 0.01), [0, 1.99, 0.16], 'nose'); p(5, box(0.12, 0.02, 0.03, 0.005), [0, 1.93, 0.15], 'moustache');
    for (const sx of [-1, 1]) p(5, box(0.03, 0.08, 0.05, 0.01), [sx * 0.155, 2.0, 0], 'ear');
    groups.forEach(g => { g.position.set(SX, 0, SZ); });
    labels.push(mark("병사 한 점, 부품별로", () => V(SX + 1.4, 2.9, SZ)), mark("갱 1", () => V(X - 6.4, 0.9, Z0 - WD / 2), 'axis'), mark("동쪽 →", () => V(X + 6.4, 0.5, Z0), 'axis'), mark('vanguard', () => V(xv + 0.3, 0.9, Z0 + WD / 2 + 0.3), 'axis'));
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
    const X = ST.dai, k = 5 / M.DAI.cm, top = panel(root, { at: [X, 0.2 + 3.35, 0], w: 92 * k, h: 1.65, frame: 0, pal: 'board', name: "백화, 가로대(천상)" });
    const low = panel(root, { at: [X, 0.2, 0], w: 47.7 * k, h: 3.35, frame: 0, pal: 'board', name: "백화, 긴 폭" });
    part(root, cyl(0.03, 92 * k + 0.2, 10).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "걸린 줄의 막대", pos: [X, 5.22, 0.02] });
    for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) strut(root, [X + sx * (46 * k - 0.06 - 0.06 * j), 3.56, 0.03], [X + sx * (46 * k - 0.06 - 0.06 * j), 3.0 - 0.06 * j, 0.03], 0.012, { pal: 'dark', name: "가로대에 매달린 술" });
    for (let j = 0; j < 4; j++) strut(root, [X - 0.18 + 0.12 * j, 0.22, 0.03], [X - 0.18 + 0.12 * j, 0.02, 0.03], 0.012, { pal: 'dark', name: "아래쪽의 술" });
    const hg = asm('heaven', root, { title: "천상", sub: "까마귀가 있는 해, 두꺼비가 있는 달, 뱀의 몸을 한 신" });
    const ar = top.h / top.w;   // to draw circles on the crossbar
    blob(hg, top, oval(0.84, 0.8, 0.075, 0.075 / ar), { pal: 'base', name: "태양" }); blob(hg, top, oval(0.84, 0.8, 0.03, 0.04 / ar, 10), { pal: 'ink', name: "해 속의 까마귀", lift: 0.06 });
    // the fusang tree under the sun, its branches carrying eight more suns
    polyGuide(hg, top, sm([[0.74, 0.1], [0.8, 0.3], [0.76, 0.48], [0.86, 0.62], [0.92, 0.7]], 20, false), { pal: 'dark', r: 0.015, name: "부상나무" }).set(1);
    for (const [u, v] of [[0.71, 0.22], [0.86, 0.3], [0.7, 0.42], [0.88, 0.5], [0.78, 0.58], [0.93, 0.4], [0.66, 0.32], [0.82, 0.18]]) blob(hg, top, oval(u, v, 0.022, 0.022 / ar, 10), { pal: 'base', name: "작은 해 여덟 개 중 하나" });
    blob(hg, top, [...oval(0.16, 0.8, 0.07, 0.07 / ar, 16, -1.6, 1.6), ...oval(0.185, 0.8, 0.05, 0.06 / ar, 14, 1.4, -1.4)], { pal: 'base', name: "초승달" });
    blob(hg, top, oval(0.15, 0.8, 0.022, 0.03 / ar, 10), { pal: 'ink', name: "달 속의 두꺼비(와 토끼)", lift: 0.06 });
    blob(hg, top, sm([[0.2, 0.42], [0.26, 0.5], [0.24, 0.66], [0.2, 0.62], [0.16, 0.5]], 20), { pal: 'dark', name: "용의 날개 위에서 달을 향해 손을 뻗는 여인(항아)" });
    blob(hg, top, sm([[0.47, 0.82], [0.53, 0.82], [0.535, 0.95], [0.5, 0.98], [0.465, 0.95]], 20), { pal: 'dark', name: "하늘의 신, 사람 머리" });
    polyGuide(hg, top, sm([[0.5, 0.82], [0.56, 0.7], [0.5, 0.6], [0.42, 0.66], [0.44, 0.78], [0.38, 0.84]], 30, false), { pal: 'dark', r: 0.03, name: "신의 똬리 튼 뱀 몸" }).set(1);
    for (const sx of [-1, 1]) polyGuide(hg, top, sm([[0.5 + sx * 0.08, 0.3], [0.5 + sx * 0.18, 0.42], [0.5 + sx * 0.3, 0.3], [0.5 + sx * 0.38, 0.4], [0.5 + sx * 0.42, 0.56]], 30, false), { pal: 'dark', r: 0.028, name: "하늘의 날개 달린 용" }).set(1);
    blob(hg, top, sm([[0.47, 0.06], [0.53, 0.06], [0.545, 0.2], [0.5, 0.24], [0.455, 0.2]], 20), { pal: 'dark', name: "기수 둘이 짐승 위에서 치는 청동 종" });
    blob(hg, low, [[0.2, 0.93], [0.26, 0.93], [0.26, 1.0], [0.2, 1.0]], { pal: 'dark', name: "하늘의 문: 기둥" }); blob(hg, low, [[0.74, 0.93], [0.8, 0.93], [0.8, 1.0], [0.74, 1.0]], { pal: 'dark', name: "하늘의 문: 기둥" });
    for (const sx of [-1, 1]) blob(hg, low, sm([[0.5 + sx * 0.06, 0.935], [0.5 + sx * 0.16, 0.935], [0.5 + sx * 0.15, 0.985], [0.5 + sx * 0.09, 0.99]], 16), { pal: 'base', name: "앉아 있는 하늘의 문지기" });
    // Lady Dai: in profile facing left, leaning on a staff; three women behind her, two men kneeling before her
    const lg = asm('lady', root, { title: "대부인(신추)", sub: "지팡이를 짚고 시종들과 무릎 꿇은 관리들과 함께" });
    blob(lg, low, sm([[0.47, 0.66], [0.6, 0.66], [0.6, 0.71], [0.57, 0.76], [0.565, 0.8], [0.545, 0.82], [0.525, 0.8], [0.52, 0.76], [0.49, 0.71]], 40), { pal: 'red', tone: 'hi', name: "긴 무늬 옷을 입은 대부인" });
    guide(lg, low, [0.46, 0.66], [0.47, 0.76], { pal: 'ink', r: 0.012, name: "그녀의 지팡이" });
    for (const u of [0.66, 0.74, 0.82]) blob(lg, low, sm([[u - 0.03, 0.66], [u + 0.03, 0.66], [u + 0.025, 0.74], [u, 0.775], [u - 0.025, 0.74]], 16), { pal: 'base', name: "시종, 그녀 집안의 여인" });
    for (const u of [0.22, 0.34]) blob(lg, low, sm([[u - 0.04, 0.66], [u + 0.04, 0.66], [u + 0.03, 0.71], [u + 0.01, 0.73], [u - 0.03, 0.7]], 16), { pal: 'base', name: "꿇어앉아 공물을 바치는 남자" });
    blob(lg, low, [[0.14, 0.64], [0.86, 0.64], [0.84, 0.66], [0.16, 0.66]], { pal: 'dark', name: "그가 선 단" });
    blob(lg, low, sm([[0.24, 0.85], [0.5, 0.88], [0.76, 0.85], [0.7, 0.83], [0.5, 0.855], [0.3, 0.83]], 30), { pal: 'base', name: "덮개(화개)" });
    blob(lg, low, sm([[0.44, 0.88], [0.5, 0.92], [0.56, 0.88], [0.5, 0.89]], 16), { pal: 'dark', name: "덮개 위의 날개를 편 새", lift: 0.06 });
    // the bi disc and the two dragons whose bodies thread through it, rising from the depths to the canopy
    const bdg = asm('bi', root, { title: "벽 원반", sub: "용 두 마리가 꿰어 있는 옥 원반: 세계들을 잇는 고리" });
    const ab = low.h / low.w;
    blob(bdg, low, oval(0.5, 0.56, 0.11, 0.11 / ab, 28), { pal: 'blue', name: "벽 원반(옥)", hole: oval(0.5, 0.56, 0.045, 0.045 / ab, 20) });
    for (const sx of [-1, 1]) polyGuide(bdg, low, sm([[0.5 - sx * 0.2, 0.26], [0.5 - sx * 0.36, 0.36], [0.5 - sx * 0.22, 0.48], [0.5, 0.56], [0.5 + sx * 0.24, 0.64], [0.5 + sx * 0.36, 0.74], [0.5 + sx * 0.3, 0.84]], 50, false), { pal: 'blue', r: 0.03, name: "원반에 꿰어진 용", lift: 0.08 }).set(1);
    for (const sx of [-1, 1]) blob(bdg, low, oval(0.5 + sx * 0.3, 0.85, 0.035, 0.015, 12), { pal: 'blue', name: "덮개 아래의 용머리", lift: 0.08 });
    // the world of the living: a chime of jade hung below the disc, the funeral feast with vessels and mourners
    const eg = asm('funeral', root, { title: "산 자의 세계", sub: "죽은 이를 위해 차려 놓은 조문객들과 제기" });
    blob(eg, low, sm([[0.2, 0.47], [0.5, 0.5], [0.8, 0.47], [0.76, 0.44], [0.5, 0.46], [0.24, 0.44]], 30), { pal: 'base', name: "옥 편경을 매단 휘장" });
    for (const u of [0.32, 0.5, 0.68]) guide(eg, low, [u, 0.46], [u, 0.42], { pal: 'dark', r: 0.01, name: "옥 패옥" });
    blob(eg, low, [[0.16, 0.3], [0.84, 0.3], [0.84, 0.315], [0.16, 0.315]], { pal: 'dark', name: "장례식장의 바닥" });
    for (const u of [0.22, 0.3, 0.38, 0.62, 0.7, 0.78]) blob(eg, low, sm([[u - 0.03, 0.315], [u + 0.03, 0.315], [u + 0.02, 0.37], [u, 0.39], [u - 0.02, 0.37]], 14), { pal: 'base', name: "줄지어 앉은 조문객" });
    for (const [u, w] of [[0.46, 0.035], [0.54, 0.035], [0.5, 0.025]]) blob(eg, low, sm([[u - w, 0.315], [u + w, 0.315], [u + w, 0.35], [u, 0.36], [u - w, 0.35]], 14), { pal: 'dark', name: "제물을 담는 의례 그릇(정 또는 호)" });
    blob(eg, low, oval(0.5, 0.33, 0.05, 0.02, 14), { pal: 'paper', name: "수의로 싼 대부인의 몸(한 가지 해석)", lift: 0.06 });
    // the underworld: a giant holding up the earth, standing on two great fish, serpents and beasts about him
    const ug = asm('under', root, { title: "지하 세계", sub: "물고기와 뱀 위에 서서 땅을 떠받치는 거인" });
    blob(ug, low, [[0.14, 0.25], [0.86, 0.25], [0.86, 0.27], [0.14, 0.27]], { pal: 'dark', name: "아래에서 받쳐 든 널빤지, 대지" });
    blob(ug, low, sm([[0.42, 0.08], [0.58, 0.08], [0.6, 0.18], [0.66, 0.25], [0.6, 0.24], [0.53, 0.2], [0.47, 0.2], [0.4, 0.24], [0.34, 0.25], [0.4, 0.18]], 40), { pal: 'dark', name: "땅을 떠받치는 거인" });
    for (const sx of [-1, 1]) blob(ug, low, sm([[0.5, 0.06], [0.5 + sx * 0.2, 0.03], [0.5 + sx * 0.4, 0.07], [0.5 + sx * 0.44, 0.03], [0.5 + sx * 0.42, 0.0], [0.5 + sx * 0.2, 0.0]], 24), { pal: 'base', name: "커다란 물고기(고래)" });
    for (const sx of [-1, 1]) polyGuide(ug, low, sm([[0.5 + sx * 0.1, 0.07], [0.5 + sx * 0.2, 0.14], [0.5 + sx * 0.3, 0.1], [0.5 + sx * 0.38, 0.18]], 20, false), { pal: 'dark', r: 0.012, name: "붉은 뱀" }).set(1);
    const sgp = asm('soul', root, { title: "그의 영혼의 여정", sub: "한 가지 해석: 백화가 그를 하늘로 위로 인도한다" });
    const soul = part(sgp, new THREE.SphereGeometry(0.1, 16, 10), { pal: 'red', tone: 'hi', name: "대부인의 영혼" }); soul.userData.home = null;
    const path = [low.P(0.54, 0.74, 0.2), low.P(0.5, 0.97, 0.2), top.P(0.5, 0.3, 0.2), top.P(0.5, 0.75, 0.2)];
    for (const [nm, P] of [['heaven', top.P(1.08, 0.5)], ["산 자들", low.P(1.3, 0.55)], ['underworld', low.P(1.3, 0.12)]]) labels.push(mark(nm, () => P, 'axis'));
    labels.push(mark("대부인", () => low.P(0.08, 0.72, 0.2)));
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
    ground(root, { at: [X, 0, 2.2], w: 13, d: 12.5, name: "나라의 사찰 경내" });
    const hg = asm('hall', root, { title: "대불전(Daibutsuden)", sub: `${M.TODAI.rebuilt}년 재건, 너비 약 ${M.TODAI.wide} m` });
    const glass = shadeMat('paper', { opacity: 0.2 });
    part(hg, box(w + 0.6, y0, d + 0.6, 0.02), { pal: 'base', tone: 'mid', name: "석조 기단", pos: [X, y0 / 2, 0] });
    part(hg, box(w, h1, d, 0.02), { pal: 'paper', tone: 'lo', name: "아래층(부처가 보이도록 절개함)", pos: [X, y0 + h1 / 2, 0], mat: glass });
    const cols = swarm(hg, cyl(0.07, h1, 12), 40, { pal: 'paper', tone: 'lo', name: "기둥(정면 일곱 칸)" });
    cols.begin(); for (let i = 0; i <= 7; i++) { const x = X - w / 2 + w * i / 7; cols.put(x, y0 + h1 / 2, d / 2); cols.put(x, y0 + h1 / 2, -d / 2); } cols.end();
    // the skirt roof round the lower storey: a frame of four sloping eaves, open over the middle
    for (const [x, z, sw, sd, rx, rz] of [[0, d / 2 + 0.35, w + 1.3, 0.8, 0.35, 0], [0, -d / 2 - 0.35, w + 1.3, 0.8, -0.35, 0], [w / 2 + 0.35, 0, 0.8, d, 0, -0.35], [-w / 2 - 0.35, 0, 0.8, d, 0, 0.35]])
      part(hg, box(sw, 0.1, sd, 0.02), { pal: 'base', tone: 'mid', name: "치마지붕(모코시), 기와를 얹음", pos: [X + x, y0 + h1 + 0.05, z], rot: [rx, 0, rz], ex: [0, 0.4, 0] });
    const kara = vault(hg, { at: [X, y0 + h1 + 0.05, d / 2 + 0.55], w: 1.5, len: 1.0, t: 0.12, pal: 'base', name: "정면 위의 곡선 박공(가라하후)" });
    kara.scale.y = 0.55;
    part(hg, box(1.0, 0.08, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: "창(부처의 얼굴이 보이도록 열어 놓음)", pos: [X, y0 + h1 + 0.62, d / 2 + 0.02] });
    part(hg, box(w - 0.9, h2, d - 1.0, 0.02), { pal: 'paper', tone: 'lo', name: "위층", pos: [X, y0 + h1 + h2 / 2, 0], mat: glass });
    const ry = y0 + h1 + h2;
    roof(hg, { at: [X, ry, 0], w: w + 0.9, d: d + 0.7, h: 1.45, ridge: w - 2.2, name: "커다란 팔작지붕(도기 기와)" });
    for (const sx of [-1, 1]) part(hg, box(0.12, 0.38, 0.2, 0.03), { pal: 'paper', tone: 'hi', name: "금칠한 치미 장식(시비)", pos: [X + sx * (w - 2.2) / 2, ry + 1.45 + 0.2, 0], rot: [0, 0, -sx * 0.25], ex: [0, 0.8, 0] });
    const og = asm('oldhall', root, { title: "처음의 불전(752)", sub: `너비 약 ${M.TODAI.wideOld} m: 재건된 것은 더 좁았다` });
    const ghost = own(part(og, box(M.TODAI.wideOld / 10, ry + 1.4, d + 0.2, 0.02), { pal: 'dark', tone: 'faint', name: "처음 불전의 윤곽", pos: [X, (ry + 1.4) / 2, 0], mat: shadeMat('dark', { opacity: 0.12 }) }));
    // the Buddha: about 15 m seated, on a lotus throne of upturned petals, before a great halo of small Buddhas
    const bg = asm('buddha', root, { title: "대불(비로자나불)", sub: `청동 주조, 약 ${M.TODAI.buddha} m, 눈은 ${M.TODAI.eye}년에 개안` });
    const bz = -0.5;
    part(bg, cyl(1.05, 0.3, 32, 0.85), { pal: 'base', tone: 'mid', name: "연화좌: 불세계를 새긴 꽃잎", pos: [X, y0 + 0.15, bz] });
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16; part(bg, new THREE.SphereGeometry(0.2, 10, 6).scale(1, 0.55, 0.4), { pal: 'base', tone: 'lo', name: "연꽃잎", pos: [X + 1.0 * Math.sin(a), y0 + 0.22, bz + 1.0 * Math.cos(a)], rot: [0.5, a, 0] }); }
    buddha(bg, { at: [X, y0 + 0.3, bz], s: M.TODAI.buddha * S, pal: 'red', name: "대불" });
    part(bg, cyl(1.35, 0.05, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "작은 부처를 박은 광배(만도라)", pos: [X, y0 + 1.4, bz - 0.55] });
    for (let i = 0; i < 14; i++) { const a = Math.PI * (0.05 + 0.9 * i / 13) - Math.PI / 2 + Math.PI / 2; part(bg, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'base', tone: 'lo', name: "광배 위의 작은 부처", pos: [X + 1.15 * Math.cos(a), y0 + 1.4 + 1.15 * Math.sin(a), bz - 0.5] }); }
    // the Great South Gate: columns through two storeys, two hipped roofs; the Nio in the bays facing the passage
    const gg = asm('nandaimon', root, { title: "남쪽의 큰 문(난다이몬)", sub: "12세기 말에 재건" });
    const GW = 2.9, GD = 1.1;
    for (let i = 0; i < 6; i++) for (const zz of [-GD / 2, 0, GD / 2]) part(gg, cyl(0.05, 1.95, 10), { pal: 'paper', tone: 'mid', name: "두 층을 관통해 솟은 기둥", pos: [X - GW / 2 + GW * i / 5, 0.975, gz + zz] });
    for (const y of [0.9, 1.5]) for (const zz of [-GD / 2, GD / 2]) part(gg, box(GW + 0.1, 0.05, 0.05, 0.01), { pal: 'paper', tone: 'lo', name: "기둥을 꿰뚫는 보(다이부쓰요)", pos: [X, y, gz + zz] });
    roof(gg, { at: [X, 1.15, gz], w: GW + 0.7, d: GD + 0.8, h: 0.3, ridge: GW, name: "문의 아래층 지붕" });
    roof(gg, { at: [X, 1.95, gz], w: GW + 0.8, d: GD + 0.9, h: 0.6, ridge: GW - 0.4, name: "문의 위층 지붕" });
    const ng = asm('nio', root, { title: "인왕 수호신", sub: `운케이, 가이케이와 게이파, ${M.TODAI.nioYear}년: 약 ${M.TODAI.nio} m` });
    for (const sx of [-1, 1]) { part(ng, box(0.32, 0.08, 0.32, 0.01), { pal: 'base', tone: 'mid', name: "바위 모양 받침", pos: [X + sx * 0.88, 0.04, gz] }); standing(ng, { at: [X + sx * 0.88, 0.08, gz], s: M.TODAI.nio * S, rotY: -sx * Math.PI / 2, pal: 'blue', kind: 'guardian', side: sx > 0 ? -1 : 1, name: sx < 0 ? "입을 벌린 인왕(아교)" : "입을 다문 인왕(운교)" }); }
    labels.push(mark("대불", () => V(X, 3.0, bz)), mark("처음 불전", () => V(X - M.TODAI.wideOld / 20 + 0.6, ry + 1.7, d / 2), 'axis'), mark("인왕", () => V(X + 0.9, 1.2, gz + 0.6), 'axis'), mark("남문", () => V(X - 2.3, 2.4, gz), 'axis'));
    ups.push(s => { alpha(ghost, 0.18 * M.ghostU(M.U(s, 'todaiji'))); });
  }

  // ---------- 8.2 the Lakshmana temple: on its platform, roofs rising in steps to the tower over the sanctum ----------
  {
    // 1 unit ≈ 5 m. On a high platform (jagati) with a shrine at each corner, the temple runs east (+x, the entrance) to
    // west: porch, hall, great hall with balconied windows, vestibule, and the sanctum in its ambulatory, all on a
    // moulded base, the walls banded with sculpture; the roofs are stacks of tiers, each higher than the last, up to the
    // curved tower (shikhara) clustered with smaller spires (urushringas)
    const X = ST.lakshmana, J = 0.55, yb = J + 0.4, yw = yb + 1.05;
    ground(root, { at: [X, 0, 0], w: 13, d: 8, name: "카주라호" });
    const pg = asm('platform', root, { title: "높은 기단(자가티)", sub: "사원을 도는 통로" });
    part(pg, box(10, J * 0.6, 6.0, 0.02), { pal: 'base', tone: 'mid', name: "기단(자가티), 몰딩이 있는 아랫단", pos: [X, J * 0.3, 0] });
    part(pg, box(9.6, J * 0.4, 5.6, 0.02), { pal: 'base', tone: 'mid', name: "기단(자가티)", pos: [X, J * 0.8, 0] });
    for (let k = 0; k < 5; k++) part(pg, box(0.25, J * (k + 1) / 5, 1.1, 0.01), { pal: 'base', tone: 'lo', name: "동쪽에서 오르는 계단", pos: [X + 6.2 - 0.25 * k, J * (k + 1) / 10, 0] });
    // the compartments, east to west: [name, x0, x1, half-width, open?]
    const AS = [];
    const C = [['porch', 2.1, 2.9, 0.6, 1], ['hall', 1.2, 2.1, 0.85, 1], ["대회당", -0.3, 1.2, 1.35, 1], ['vestibule', -0.8, -0.3, 0.85, 0], ['sanctum', -2.9, -0.8, 1.3, 0]];
    const body = new THREE.Group(); root.add(body);
    part(body, box(5.9, 0.22, 2.9, 0.02), { pal: 'paper', tone: 'mid', name: "몰딩이 있는 기초(아디슈타나)", pos: [X - 0.05, J + 0.11, 0] });
    const niches = swarm(body, box(0.09, 0.2, 0.04, 0.01), 400, { pal: 'paper', tone: 'faint', name: "벽 띠에 새긴 인물: 신, 아프사라스, 연인" });
    niches.begin();
    C.forEach(([nm, a, b, hw, open], i) => {
      const xm = X + (a + b) / 2, L = b - a, g = i === 4 ? asm('shikhara', root, { title: "성소와 그 탑(시카라)", sub: "첨탑의 산 아래 자궁실(가르바그리하)" }) : asm(`roof${i}`, root, { title: M.LAK.roofs[i], sub: "지붕이 앞의 것보다 한 단 높음" });
      AS[i] = g;
      part(g, box(L, yb - J - 0.22, hw * 2 + 0.1, 0.01), { pal: 'paper', tone: 'mid', name: `${M.LAK.roofs[i]}: 몰딩이 있는 기초`, pos: [xm, J + 0.22 + (yb - J - 0.22) / 2, 0] });
      part(g, box(L, yw - yb, hw * 2, 0.02), { pal: i === 4 ? 'red' : 'paper', tone: 'mid', name: i === 4 ? "회랑에 둘러싸여 비슈누를 모신 성소(가르바그리하)" : `${M.LAK.roofs[i]}: 조각이 있는 벽`, pos: [xm, (yb + yw) / 2, 0] });
      for (const sz of [-1, 1]) {
        if (open || i === 4) {
          const bw = Math.min(L * 0.8, 1.0), x = i === 4 ? X - 1.85 : xm;
          part(g, box(bw, 0.32, 0.22, 0.01), { pal: 'paper', tone: 'mid', name: "기울어진 등받이(카크샤사나)가 있는 발코니 난간", pos: [x, yb + 0.2, sz * (hw + 0.1)], rot: [sz * 0.25, 0, 0] });
          part(g, box(bw - 0.1, 0.5, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "발코니의 열린 창", pos: [x, yb + 0.62, sz * (hw + 0.005)] });
          part(g, box(bw + 0.25, 0.05, 0.42, 0.01), { pal: 'paper', tone: 'mid', name: "발코니 위의 처마(챠디아)", pos: [x, yw - 0.1, sz * (hw + 0.12)], rot: [-sz * 0.3, 0, 0] });
        }
        if (!open) for (const y of [yb + 0.25, yb + 0.65]) for (let x = a + 0.12; x < b - 0.05; x += 0.13) if (i !== 4 || Math.abs(X + x - (X - 1.85)) > 0.6) niches.put(X + x, y, sz * (hw + 0.02));
      }
    });
    // the roofs: tiers stacked into pyramids, a bell and a ribbed disc (amalaka) on each; the last, the shikhara
    const bell = (g, x, y, r, name) => { part(g, lathe([[r, 0], [r * 0.7, r * 0.5], [r * 0.45, r * 0.8], [0, r * 0.85]], 20), { pal: 'paper', tone: 'mid', name: `${name}: 종 모양의 꼭대기`, pos: [x, y, 0] }); part(g, new THREE.SphereGeometry(r * 0.4, 16, 8).scale(1, 0.4, 1), { pal: 'paper', tone: 'mid', name: `${name}: 홈이 팬 원반(아말라카)`, pos: [x, y + r * 0.9, 0] }); };
    const tiers = (g, x, w, d, h, n, name) => { for (let k = 0; k < n; k++) { const f = 1 - 0.72 * k / n; part(g, box(w * f, h / n * 0.62, d * f, 0.01), { pal: 'paper', tone: 'mid', name: `${name}: 층층이 쌓은 피라미드형 지붕`, pos: [x, yw + h * (k + 0.31) / n, 0] }); } bell(g, x, yw + h, Math.min(w, d) * 0.22, name); return yw + h + Math.min(w, d) * 0.22; };
    const peaks = [[X + 6.4, J]];
    [[0.95, 1.4, 0.55, 4], [1.0, 2.0, 0.95, 6], [1.6, 3.0, 1.5, 8], [0.6, 1.9, 1.75, 7]].forEach(([w, d, h, n], i) => { const [, a, b] = C[i], x = X + (a + b) / 2; peaks.push([x, tiers(AS[i], x, w, d, h, n, M.LAK.roofs[i])]); });
    // the shikhara: a curved square tower, banded by storeys, clustered with half-spires on its faces and at its corners
    const sg = AS[4], xs = X - 1.85, Hs = 3.3, Rs = 1.45;
    tower(sg, { at: [xs, yw, 0], r: Rs, h: Hs, bulge: 0.12, pal: 'red', name: "탑(시카라)", ex: [0, 0.5, 0] });
    for (let k = 1; k < 9; k++) { const t = k / 9, hs = Rs * (1 - t) * (1 + 0.12 * Math.sin(Math.PI * t)) * Math.SQRT1_2 * 2 + 0.05; part(sg, box(hs, 0.04, hs, 0.005), { pal: 'red', tone: 'hi', name: "탑의 층 경계선", pos: [xs, yw + Hs * t, 0], ex: [0, 0.5, 0] }); }
    for (const [ox, oz, hh, rr] of [[-0.85, 0, 0.62, 0.7], [0, 0.85, 0.62, 0.7], [0, -0.85, 0.62, 0.7], [-0.95, 0.95, 0.4, 0.45], [-0.95, -0.95, 0.4, 0.45], [0.95, 0.95, 0.4, 0.45], [0.95, -0.95, 0.4, 0.45], [-1.15, 0, 0.36, 0.42], [0, 1.15, 0.36, 0.42], [0, -1.15, 0.36, 0.42]])
      tower(sg, { at: [xs + ox, yw, oz], r: rr, h: Hs * hh, bulge: 0.15, pal: 'red', name: "작은 첨탑(우루슝가)", ex: [ox * 0.4, 0.3, oz * 0.4] });
    part(sg, new THREE.ConeGeometry(0.1, 0.3, 12), { pal: 'red', tone: 'hi', name: "물 항아리 모양의 첨두 장식(칼라샤)", pos: [xs, yw + Hs + 0.3, 0], ex: [0, 0.7, 0] });
    peaks.push([xs, yw + Hs + 0.45]);
    niches.end();
    const cg = asm('corners', root, { title: "모서리 사당 네 개", sub: "본당과 함께 다섯 사당: 판차야타나 배치" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 4.2, z = sz * 2.25;
      part(cg, box(0.8, 0.18, 0.8, 0.02), { pal: 'blue', tone: 'mid', name: "모서리 사당: 기단", pos: [x, J + 0.09, z] });
      part(cg, box(0.6, 0.5, 0.6, 0.02), { pal: 'blue', tone: 'mid', name: "모서리 사당: 성소", pos: [x, J + 0.43, z] });
      part(cg, box(0.3, 0.32, 0.25, 0.02), { pal: 'blue', tone: 'mid', name: "모서리 사당: 현관", pos: [x + 0.42, J + 0.34, z] });
      tower(cg, { at: [x, J + 0.68, z], r: 0.42, h: 0.85, bulge: 0.12, pal: 'blue', name: "모서리 사당: 탑" });
    }
    // the roofline: a red line climbing from the steps over each roof in turn to the top of the tower
    const lg = asm('roofline', root, { title: "솟아오르는 지붕들", sub: "메루산을 향한 산맥처럼" });
    const tr = trail(lg, 160, { r: 0.04, name: "봉우리들 위로 이어진 선" });
    const at = (c, q) => { const i = Math.min(Math.floor(c), peaks.length - 2), f = c - i, [x0, y0] = peaks[i], [x1, y1] = peaks[i + 1]; return q.set(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + 0.12, 0); };
    labels.push(mark('shikhara', () => V(xs, yw + Hs + 1.0, 0)), mark("동쪽 입구", () => V(X + 6.6, 0.8, 0.9), 'axis'), mark("모서리 사당", () => V(X + 4.2, 2.4, 2.25), 'axis'));
    ups.push(s => { const r = M.riseU(M.U(s, 'lakshmana')), c = r.reduce((a, b) => a + b, 0); tr.draw((f, q) => at(c * f, q), c / 5 > 0.004 ? 1 : 0); });
  }

  // ---------- 8.2 Fan Kuan: a tall scroll; the mountain fills the top, the travelers tiny at the foot ----------
  {
    // 206.3 × 103.3 cm: boulders across the foot; a ridge of trees in the middle with a temple roof showing at the right
    // and the mule train coming along the path below it; a band of mist; then the great mountain wall rising to the top,
    // shrubs along its crest, a thin waterfall down its right side, lower peaks either side
    const X = ST.fankuan, pan = panel(root, { at: [X, 0.2, 0], w: 2.3, h: 2.3 * M.FAN.h / M.FAN.w, frame: 0.07, pal: 'board', name: "족자(비단에 먹과 채색)" });
    const fg = asm('foreground', root, { title: "앞쪽의 바위들", sub: "가까이, 아래쪽 가장자리" });
    blob(fg, pan, [[0, 0], [0.62, 0], [0.58, 0.06], [0.48, 0.12], [0.36, 0.16], [0.22, 0.17], [0.1, 0.14], [0, 0.15]], { pal: 'dark', name: "발치의 커다란 바위들", smooth: 50 });
    blob(fg, pan, [[0.6, 0], [1, 0], [1, 0.08], [0.86, 0.1], [0.72, 0.07]], { pal: 'dark', name: "바위", smooth: 30 });
    blob(fg, pan, [[0.02, 0.15], [0.08, 0.15], [0.07, 0.24], [0.03, 0.26]], { pal: 'base', name: "바위 사이로 떨어지는 시냇물", lift: 0.05 });
    const mg = asm('middle', root, { title: "중경", sub: "능선 위의 나무들과 그 사이의 사찰 지붕" });
    blob(mg, pan, [[0.28, 0.2], [0.5, 0.21], [0.75, 0.22], [1, 0.24], [1, 0.36], [0.92, 0.4], [0.82, 0.37], [0.7, 0.39], [0.6, 0.35], [0.5, 0.36], [0.42, 0.3], [0.32, 0.27]], { pal: 'dark', tone: 'mid', name: "바위와 나무의 능선", smooth: 60 });
    let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 16; k++) { const u = 0.36 + 0.62 * rnd(), v = 0.32 + 0.06 * rnd(); blob(mg, pan, oval(u, v, 0.022, 0.03, 10), { pal: 'ink', name: "나무의 수관, 점으로 찍은 잎", lift: 0.05 }); }
    blob(mg, pan, [[0.74, 0.38], [0.84, 0.38], [0.82, 0.405], [0.76, 0.405]], { pal: 'base', name: "나무 사이의 사찰 지붕", lift: 0.08 });
    blob(mg, pan, [[0.4, 0.19], [1, 0.2], [1, 0.215], [0.4, 0.205]], { pal: 'base', name: "경로", lift: 0.05 });
    const mt = asm('mountain', root, { title: "거대한 산", sub: "안개 띠 뒤에서 솟아 두루마리의 삼분의 이를 채움" });
    blob(mt, pan, [[0.0, 0.46], [0.04, 0.6], [0.12, 0.64], [0.2, 0.6], [0.24, 0.48]], { pal: 'base', name: "왼쪽의 낮은 봉우리", smooth: 30 });
    blob(mt, pan, [[0.76, 0.48], [0.82, 0.62], [0.92, 0.66], [1, 0.6], [1, 0.46]], { pal: 'base', name: "오른쪽의 낮은 봉우리", smooth: 30 });
    const main = [[0.12, 0.46], [0.15, 0.62], [0.2, 0.8], [0.24, 0.9], [0.32, 0.95], [0.44, 0.97], [0.56, 0.96], [0.68, 0.93], [0.76, 0.86], [0.8, 0.72], [0.84, 0.46]];
    blob(mt, pan, [...main], { pal: 'dark', tone: 'mid', name: "바위벽 같은 주봉", smooth: 60, lift: 0.05 });
    const peak = polyGuide(mt, pan, sm(main, 40, false), { pal: 'blue', r: 0.028, name: "주봉의 윤곽", lift: 0.12 });
    // the texture strokes (raindrop dots and short vertical strokes) down the face, the shrubs on the crest
    for (let k = 0; k < 34; k++) { const u = 0.2 + 0.58 * rnd(), v = 0.5 + 0.36 * rnd(), L = 0.03 + 0.05 * rnd(); guide(mt, pan, [u, v], [u + 0.004, v - L], { pal: 'ink', r: 0.007, name: "질감을 나타내는 준법(우점준)", lift: 0.1 }); }
    for (let k = 0; k < 22; k++) { const t = k / 21, p = sm(main, 40, false)[Math.round(6 + 26 * t)]; blob(mt, pan, oval(p[0], p[1] - 0.005, 0.014, 0.012, 8), { pal: 'ink', name: "산마루의 관목", lift: 0.1 }); }
    blob(mt, pan, [[0.69, 0.84], [0.705, 0.84], [0.7, 0.58], [0.688, 0.58]], { pal: 'paper', tone: 'hi', name: "가는 폭포", lift: 0.1 });
    blob(mt, pan, [[0.0, 0.4], [1, 0.4], [1, 0.47], [0, 0.47]], { pal: 'board', tone: 'faint', name: "안개 띠", lift: 0.0 });
    const tg = asm('travelers', root, { title: "나그네들", sub: "오른쪽 아래의 노새 행렬. 그 옆 나무 사이에 숨은 서명" });
    const mules = [0, 1, 2, 3, 4].map(i => { const m = blob(tg, pan, i ? [[0, 0.215], [0.028, 0.215], [0.03, 0.235], [0.036, 0.245], [0.03, 0.25], [0.022, 0.236], [0.004, 0.236], [0, 0.25]] : [[0.006, 0.215], [0.018, 0.215], [0.02, 0.245], [0.012, 0.255], [0.004, 0.245]], { pal: 'red', tone: 'hi', name: i ? "짐을 실은 노새" : "지팡이를 든 나그네", lift: 0.08 }); m.userData.home = null; m.userData.x0 = m.position.x; return m; });
    labels.push(mark('travelers', () => pan.P(0.84, 0.13, 0.3)), mark('mist', () => pan.P(1.12, 0.43, 0.1), 'axis'), mark("산", () => pan.P(0.5, 1.03, 0.2), 'axis'), mark('waterfall', () => pan.P(0.84, 0.7, 0.2), 'axis'));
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
    const pg = asm('pedestal', root, { title: "연꽃 받침", sub: "행렬에서 장대에 얹어 옮김" });
    part(pg, box(2.7, 0.28, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "몰딩으로 장식한 측면이 있는 받침", pos: [X, 0.14, 0] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(0.1, 0.03, 8, 16), { pal: 'base', tone: 'mid', name: "운반용 장대를 끼우는 고리", pos: [X + sx * 1.42, 0.14, 0], rot: [0, Math.PI / 2, 0] });
    part(pg, cyl(0.95, 0.14, 40, 0.8), { pal: 'base', tone: 'mid', name: "연화대: 아래로 향한 꽃잎", pos: [X, 0.35, 0] });
    part(pg, cyl(0.8, 0.14, 40, 0.95), { pal: 'base', tone: 'mid', name: "연화대: 위로 향한 꽃잎", pos: [X, 0.49, 0] });
    const top = 0.56;
    const rg = asm('ring', root, { title: "불의 고리(프라바만달라)", sub: "만들어졌다 사라지는 우주" });
    const ring = new THREE.Group(); ring.position.set(X, cy, cz); rg.add(ring);
    const a0 = -0.62, arc = Math.PI + 1.24, R = 1.55;
    part(ring, new THREE.TorusGeometry(R, 0.055, 10, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'hi', name: "불의 고리" });
    part(ring, new THREE.TorusGeometry(R - 0.14, 0.03, 8, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'mid', name: "안쪽 고리" });
    for (let i = 0; i < 34; i++) { const a = a0 + arc * (i + 0.5) / 34; for (const [da, l, s] of [[0, 0.26, 0.07], [-0.05, 0.16, 0.045], [0.05, 0.16, 0.045]]) part(ring, new THREE.ConeGeometry(s, l, 6), { pal: 'blue', tone: 'mid', name: "세 갈래 불꽃", pos: [(R + l / 2) * Math.cos(a + da), (R + l / 2) * Math.sin(a + da), 0], rot: [0, 0, a + da - Math.PI / 2] }); }
    // the ring's two feet: makara (sea-monster) heads on the pedestal, the arch rising from their mouths
    for (const sx of [-1, 1]) { const e = [sx * R * Math.cos(a0), cy + R * Math.sin(a0), cz]; strut(rg, [X + e[0], e[1], cz], [X + e[0], top, cz], 0.05, { pal: 'blue', name: "고리의 세로대" }); part(rg, box(0.24, 0.16, 0.18, 0.04), { pal: 'blue', tone: 'mid', name: "마카라의 머리, 입에서 솟아오르는 고리", pos: [X + e[0] + sx * 0.05, top + 0.1, cz] }); }
    // Shiva, built in the pose (1 unit ≈ the figure's 1/2.4)
    const sg = asm('shiva', root, { title: "춤의 왕 시바", sub: "팔 넷, 한 발을 들어 올림: 창조, 파괴, 보호, 해탈" });
    const fig = new THREE.Group(); fig.position.set(X, 0, 0); sg.add(fig);
    const o = name => ({ pal: 'red', tone: 'mid', name: `시바: ${name}` });
    const L = (a, b, r, nm, r2) => strut(fig, a, b, r, { ...o(nm), r2 });
    const hipR = [-0.13, 1.82, 0], kneeR = [-0.42, 1.36, 0.1], footR = [-0.2, 0.98, 0.08], hipL = [0.13, 1.82, 0], kneeL = [0.6, 1.68, 0.16], footL = [0.95, 1.3, 0.14];
    L(hipR, kneeR, 0.1, "굽혀서 무게를 지탱하는 오른쪽 다리", 0.12); L(kneeR, footR, 0.075, "오른쪽 정강이", 0.09);
    part(fig, box(0.12, 0.06, 0.24, 0.03), { ...o("아파스마라를 딛고 선 오른발"), pos: [footR[0], footR[1] - 0.02, footR[2] + 0.06] });
    L(hipL, kneeL, 0.1, "들어 올려 바깥으로 휘두른 왼쪽 다리", 0.12); L(kneeL, footL, 0.075, "왼쪽 정강이", 0.09);
    part(fig, box(0.06, 0.2, 0.12, 0.03), { ...o("아래를 가리키며 든 왼발"), pos: [footL[0] + 0.03, footL[1] - 0.08, footL[2]], rot: [0, 0, 0.4] });
    part(fig, cyl(0.2, 0.22, 20, 0.17).scale(1, 1, 0.75), { ...o("허리띠를 맨 짧은 허리 두르개(도티)"), pos: [0, 1.88, 0] });
    part(fig, cyl(0.13, 0.5, 20, 0.22).scale(1, 1, 0.65), { ...o("잘록한 허리의 상체"), pos: [0, 2.24, 0] });
    part(fig, new THREE.TorusGeometry(0.17, 0.02, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.7), { ...o("성스러운 실과 목걸이"), pos: [0, 2.4, 0.02] });
    part(fig, cyl(0.06, 0.12, 12), { ...o('neck'), pos: [0, 2.54, 0] });
    part(fig, new THREE.SphereGeometry(0.14, 20, 14).scale(0.9, 1.1, 0.95), { ...o("이마에 제3의 눈이 있는 평온한 머리"), pos: [0, 2.72, 0] });
    part(fig, cyl(0.07, 0.3, 14, 0.12), { ...o("엉킨 머리카락 관(자타 무쿠타)"), pos: [0, 2.98, -0.02] });
    part(fig, new THREE.CircleGeometry(0.2, 16, 0, Math.PI), { ...o("해골과 초승달이 달린 부채꼴 장식"), pos: [0, 3.08, -0.05] });
    const sh = [-0.25, 2.44, 0], shL = [0.25, 2.44, 0];
    L(sh, [-0.6, 2.5, -0.06], 0.05, "오른쪽 윗팔(뒤쪽)"); L([-0.6, 2.5, -0.06], [-0.66, 2.86, -0.06], 0.04, "오른쪽 윗팔 아랫부분");
    part(fig, cyl(0.07, 0.07, 12, 0.03), { ...o("오른쪽 윗손에 든 북(다마루): 창조"), pos: [-0.66, 2.95, -0.06] }); part(fig, cyl(0.03, 0.07, 12, 0.07), { ...o("오른쪽 윗손에 든 북(다마루): 창조"), pos: [-0.66, 3.02, -0.06] });
    L(shL, [0.6, 2.5, -0.06], 0.05, "왼쪽 윗팔(뒤쪽)"); L([0.6, 2.5, -0.06], [0.7, 2.82, -0.06], 0.04, "왼쪽 윗팔 아랫부분");
    part(fig, new THREE.ConeGeometry(0.07, 0.22, 10), { ...o("왼쪽 윗손바닥 위의 불: 파괴"), pos: [0.72, 2.97, -0.06] });
    L(sh, [-0.44, 2.16, 0.16], 0.05, "오른쪽 아랫팔"); L([-0.44, 2.16, 0.16], [-0.36, 2.44, 0.36], 0.04, "코브라가 감긴 오른쪽 아랫팔 아랫부분");
    part(fig, box(0.1, 0.14, 0.03, 0.01), { ...o("손바닥을 밖으로 향한 오른쪽 아랫손: “두려워 말라”(아바야)"), pos: [-0.35, 2.52, 0.38] });
    part(fig, new THREE.TorusGeometry(0.05, 0.015, 6, 14), { ...o("팔뚝에 감긴 코브라"), pos: [-0.4, 2.3, 0.27], rot: [1.2, 0, 0] });
    L(shL, [0.14, 2.24, 0.34], 0.05, "가슴을 가로질러 휘두른 왼쪽 아랫팔"); L([0.14, 2.24, 0.34], [0.52, 2.08, 0.32], 0.04, "코끼리 코 같은 왼쪽 아랫팔 아랫부분(가자하스타)");
    part(fig, box(0.06, 0.15, 0.08, 0.02), { ...o("든 발을 향해 늘어뜨린 왼쪽 아랫손: 해탈"), pos: [0.58, 2.0, 0.32], rot: [0, 0, 0.5] });
    // the locks, flying out level on both sides as he spins; Ganga, a tiny figure, caught in those on his right
    const locks = [-1, 1].flatMap(sx => [0, 1, 2, 3, 4].map(k => { const r = rod(sg, { r: 0.018, pal: 'red', name: "날리는 머리카락" }); r.userData.home = null; return { r, sx, k }; }));
    const ganga = part(sg, new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1.6, 0.6), { pal: 'red', tone: 'hi', name: "그의 머리카락 속의 강의 여신 강가" }); ganga.userData.home = null;
    const sash = rod(sg, { r: 0.03, pal: 'red', name: "허리에서 흩날리는 띠" });
    const dg = asm('apasmara', root, { title: "아파스마라, 무지의 난쟁이", sub: "오른발에 짓밟힘" });
    part(dg, cyl(0.13, 0.75, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "연꽃 위에 누운 아파스마라", pos: [X - 0.15, top + 0.17, 0.1] });
    part(dg, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'dark', tone: 'mid', name: "위를 올려다보는 아파스마라의 머리", pos: [X + 0.32, top + 0.22, 0.12] });
    strut(dg, [X + 0.2, top + 0.24, 0.16], [X + 0.05, top + 0.42, 0.22], 0.03, { pal: 'dark', name: "뱀을 쥔 아파스마라의 팔" });
    labels.push(mark("들어 올린 발", () => V(X + 1.3, 1.25, 0.3)), mark("불의 고리", () => V(X + 1.9, cy + 1.3, 0), 'axis'), mark("아파스마라", () => V(X - 1.0, 0.65, 0.4), 'axis'), mark('drum', () => V(X - 0.95, 3.15, 0), 'axis'));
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
    ground(root, { at: [X, y - 0.1, 0], w: L + 2, d: 3, name: "낮은 탁자" });
    const sg = asm('scroll', root, { title: "두루마리", sub: `${M.SANJO.h} × ${M.SANJO.w} cm(그림), 오른쪽에서 왼쪽으로 읽음` });
    const NT = 56, tiles = Array.from({ length: NT }, (_, i) => { const t = own(part(sg, box(L / NT * 1.01, 0.04, Hs, 0.005), { pal: 'board', tone: 'faint', name: "두루마리의 종이", pos: P((i + 0.5) / NT).toArray() })); return { t, u: (i + 0.5) / NT }; });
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
    const G = { arrival: asm('arrival', root, { title: "시작: 달려 들어오는 기수들과 수레", sub: "읽기가 시작되는 오른쪽 끝" }),
      fire: asm('fire', root, { title: "불타는 산조 궁전", sub: "절정: 불길, 연기, 상황의 납치" }),
      combat: asm('combat', root, { title: "뜰에서의 싸움", sub: "궁수, 칼, 죽은 이들" }),
      riders: asm('riders', root, { title: "군대가 떠난다", sub: "왼쪽으로, 이야기가 흘러가는 방향" }) };
    const NAME = { arrival: "소달구지, 달리는 사람들과 기수들", fire: "불타는 궁전: 지붕, 불, 연기", combat: "싸우는 무사들", riders: "말을 타고 달아나는 사무라이" };
    const content = [...bins].map(([k, gs]) => { const [key, pal, b] = k.split('|'); const m = own(part(G[key], mergeGeometries(gs), { pal, tone: 'mid', name: NAME[key] })); return { m, u: (+b + 0.5) / 24 }; });
    const rl = asm('rollers', root, { title: "두 개의 축", sub: "왼손은 새 장면을 펼치고 오른손은 읽은 부분을 만다" });
    const roll = [0, 1].map(() => { const m = part(rl, cyl(0.2, Hs + 0.1, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "말린 두루마리" }); m.userData.home = null; return m; });
    labels.push(mark("← 읽는 방향", () => P(0.98, 1.6, 0.3), 'axis'), mark('fire', () => P(0.56, 1.3, 0.5)), mark("기수들이 떠남", () => P(0.15, -0.3, 0.3), 'axis'), mark("달구지가 도착한다", () => P(0.9, -0.3, 0.3), 'axis'));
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
    ground(root, { at: [X, 0, 0.6], w: Wx + 3, d: Lz + 4.2, name: "베이징" });
    const mg = asm('moat', root, { title: "해자", sub: `폭 ${M.FORB.moat} m` });
    for (const [x, z, w, d] of [[0, -(Lz / 2 + mw / 2 + 0.1), Wx + 2 * mw + 0.2, mw], [0, Lz / 2 + mw / 2 + 0.1, Wx + 2 * mw + 0.2, mw], [-(Wx / 2 + mw / 2 + 0.1), 0, mw, Lz + 0.2], [Wx / 2 + mw / 2 + 0.1, 0, mw, Lz + 0.2]])
      part(mg, box(w, 0.04, d, 0.01), { pal: 'blue', tone: 'mid', name: "해자", pos: [X + x, 0.02, z] });
    const wg = asm('wall', root, { title: "벽", sub: `높이 ${M.FORB.wall} m, 모서리마다 망루` });
    walls(wg, [[-Wx / 2, -Lz / 2], [Wx / 2, -Lz / 2], [Wx / 2, Lz / 2], [-Wx / 2, Lz / 2], [-Wx / 2, -Lz / 2]], { at: [X, 0, 0], h: M.FORB.wall * Hk, t: 0.08, pal: 'base', name: "궁궐 담(붉은색, 노란 기와 아래)" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { part(wg, box(0.22, 0.12, 0.22, 0.02), { pal: 'base', tone: 'mid', name: "모서리 망루", pos: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.06, sz * Lz / 2] }); roof(wg, { at: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.12, sz * Lz / 2], w: 0.3, d: 0.3, h: 0.12, ridge: 0, name: "모퉁이 망루: 여러 용마루가 있는 지붕" }); }
    // a hall: a terrace, a body, a hipped roof (double-eaved for the greatest); w × d in metres
    const hall = (g, z, w, d, hb, name, { dbl = false, base = 0, pyr = false, dx = 0 } = {}) => {
      const W = w / 100, D = d / 100, H = hb * Hk;
      part(g, box(W, H, D, 0.01), { pal: 'paper', tone: 'mid', name, pos: [X + dx, base + H / 2, z] });
      roof(g, { at: [X + dx, base + H, z], w: W + 0.06, d: D + 0.06, h: H * 0.9, ridge: pyr ? 0 : W - D, double: dbl, name: `${name}: 지붕(노란 유약 기와)` });
    };
    const A = Object.fromEntries(M.AXIS.map(a => [a.key, asm(a.key, root, { title: a.name, sub: a.court })]));
    // the Meridian Gate: a U of red walls opening south, a hall on top and four pavilions on the wings
    {
      const g = A.wumen, z = Z(M.AXIS[0].z), y = 0.2;
      part(g, box(1.27, y, 0.4, 0.01), { pal: 'base', tone: 'mid', name: "오문(午門): 다섯 개의 문 위의 대", pos: [X, y / 2, z] });
      for (const sx of [-1, 1]) part(g, box(0.28, y, 0.95, 0.01), { pal: 'base', tone: 'mid', name: "오문: 남쪽으로 뻗은 날개 건물", pos: [X + sx * 0.5, y / 2, z + 0.6] });
      hall(g, z, 60, 25, 10, "오문: 본전", { dbl: true, base: y });
      for (const sx of [-1, 1]) for (const dz of [0.25, 1.0]) { part(g, box(0.16, 0.06, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: "날개 건물 위의 누각", pos: [X + sx * 0.5, y + 0.03, z + dz] }); roof(g, { at: [X + sx * 0.5, y + 0.06, z + dz], w: 0.2, d: 0.2, h: 0.1, ridge: 0, name: "누각 지붕" }); }
    }
    // the Golden Water River's bow and its five bridges, between the Meridian Gate and the Gate of Supreme Harmony
    const zr = Z(-0.4), river = Array.from({ length: 30 }, (_, i) => { const t = i / 29, x = -1.6 + 3.2 * t; return V(X + x, 0.03, zr - 0.25 * (1 - (x / 1.6) ** 2)); });
    part(mg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(river), 60, 0.05, 6), { pal: 'blue', tone: 'mid', name: "내금수하" });
    for (let i = -2; i <= 2; i++) part(mg, box(0.08, 0.04, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "대리석 다리(다섯 개)", pos: [X + i * 0.12, 0.06, zr - 0.25 * (1 - (i * 0.12 / 1.6) ** 2)] });
    hall(A.gate, Z(M.AXIS[1].z), 48, 24, 12, "태화문", { base: 0.04 });
    // the outer court: its galleries enclose the great square; the three halls on the 土-shaped terrace
    const sides = asm('sides', root, { title: "곁채와 회랑", sub: "축의 양쪽에 거울처럼 짝을 이룸" });
    const zT = Z(M.AXIS[2].z), zB = Z(M.AXIS[4].z);
    walls(sides, [[-1.0, Z(M.AXIS[1].z) + 0.05], [-1.0, zB - 0.35], [1.0, zB - 0.35], [1.0, Z(M.AXIS[1].z) + 0.05]], { at: [X, 0, 0], h: 0.1, t: 0.12, pal: 'paper', name: "바깥 마당을 둘러싼 회랑" });
    for (const sx of [-1, 1]) for (const z of [Z(-0.22), zT]) part(sides, box(0.25, 0.14, 0.4, 0.01), { pal: 'paper', tone: 'lo', name: "마당에 면한 곁채", pos: [X + sx * 0.88, 0.07, z] });
    const tg = A.taihe;
    [[2.3, 0.08], [2.15, 0.16], [2.0, 0.24]].forEach(([w, y], i) => { part(tg, box(w, 0.08, zT - zB + 0.75 - 0.1 * i, 0.01), { pal: 'paper', tone: 'mid', name: `대리석 기단, ${i + 1}층`, pos: [X, y - 0.04, (zT + zB) / 2 + 0.05] }); part(tg, box(w * 0.6, 0.08, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: `대리석 기단, ${i + 1}층`, pos: [X, y - 0.04, zT + 0.35] }); });
    hall(tg, zT, 64, 37, 13, "태화전", { dbl: true, base: 0.24 });
    hall(A.zhonghe, Z(M.AXIS[3].z), 24, 24, 9, "중화전", { base: 0.24, pyr: true });
    hall(A.baohe, zB, 50, 24, 11, "보화전", { dbl: true, base: 0.24 });
    // the inner court: its gate, the two palaces and the small hall between them, on one terrace; the six palaces each side
    const zq = Z(M.AXIS[5].z), zk = Z(M.AXIS[6].z);
    part(A.qianqing, box(1.0, 0.06, zq - zk + 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "안마당의 기단", pos: [X, 0.03, (zq + zk) / 2] });
    hall(A.qianqing, zq + 0.45, 30, 15, 8, "건청문(乾淸門)", { base: 0.02 });
    hall(A.qianqing, zq, 45, 20, 12, "건청궁", { dbl: true, base: 0.06 });
    hall(A.kunning, (zq + zk) / 2, 15, 15, 7, "교태전(交泰殿)", { base: 0.06, pyr: true });
    hall(A.kunning, zk, 45, 20, 11, "곤녕궁", { dbl: true, base: 0.06 });
    walls(sides, [[-0.6, zq + 0.55], [-0.6, zk - 0.3], [0.6, zk - 0.3], [0.6, zq + 0.55], [-0.6, zq + 0.55]], { at: [X, 0, 0], h: 0.08, t: 0.06, pal: 'paper', name: "안마당의 담" });
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = X + sx * (0.9 + 0.5 * i), z = zq + 0.3 - 0.45 * j; walls(sides, [[-0.2, -0.18], [0.2, -0.18], [0.2, 0.18], [-0.2, 0.18], [-0.2, -0.18]], { at: [x, 0, z], h: 0.05, t: 0.03, pal: 'paper', name: sx < 0 ? "서육궁 중 하나" : "동육궁 중 하나" }); part(sides, box(0.26, 0.06, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "궁전 건물", pos: [x, 0.03, z - 0.04] }); }
    for (const sx of [-1, 1]) { const x = X + sx * 2.3; walls(sides, [[-0.45, -0.6], [0.45, -0.6], [0.45, 0.6], [-0.45, 0.6], [-0.45, -0.6]], { at: [x, 0, Z(-0.24)], h: 0.06, t: 0.04, pal: 'paper', name: sx < 0 ? "무영전(武英殿)의 마당" : "문화전(文華殿)의 마당" }); hall(sides, Z(-0.24), 40, 20, 8, sx < 0 ? "무영전" : "문화전", { dx: sx * 2.3 }); }
    // the Imperial Garden, its pavilions and trees, and the Gate of Divine Prowess in the north wall
    const gz = Z(M.AXIS[7].z);
    part(A.garden, box(1.3, 0.03, 0.9, 0.01), { pal: 'base', tone: 'lo', name: "어화원", pos: [X, 0.015, gz] });
    for (const [x, z] of [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2], [0, 0]]) { part(A.garden, box(0.12, 0.05, 0.12, 0.01), { pal: 'paper', tone: 'mid', name: "정원의 정자", pos: [X + x, 0.055, gz + z] }); }
    const trees = swarm(A.garden, new THREE.SphereGeometry(0.035, 8, 6), 40, { pal: 'dark', tone: 'lo', name: "늙은 측백나무" }); trees.begin(); for (let i = 0; i < 24; i++) trees.put(X - 0.6 + 1.2 * ((i * 7) % 24) / 23, 0.06, gz - 0.4 + 0.8 * ((i * 5) % 12) / 11); trees.end();
    hall(A.garden, -Lz / 2 + 0.05, 40, 15, 12, "신무문(神武門, 북문)", { dbl: true, base: M.FORB.wall * Hk * 0.6 });
    // the axis and a visitor walking it
    const ag = asm('axis', root, { title: "남북 축", sub: "오문에서 전각들을 지나 황제의 궁전까지" });
    const ax = rod(ag, { r: 0.035, pal: 'red', name: "중심축" }); setRod(ax, V(X, 0.03, Lz / 2 + 1.4), V(X, 0.03, -Lz / 2 - 0.4));
    const walker = part(ag, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "북쪽으로 걷는 방문객" }); walker.userData.home = null;
    let here = M.AXIS[0];
    labels.push(mark('N', () => V(X, 0.2, -Lz / 2 - 0.9), 'axis'), mark("오문", () => V(X + 1.6, 0.4, Z(M.AXIS[0].z) + 0.8), 'axis'), mark("태화전", () => V(X + 2.0, 0.8, zT)), mark("어화원", () => V(X - 1.6, 0.3, gz), 'axis'),
      { ...mark('', () => V(X - Wx / 2 - 1.2, 0.3, Lz / 2 + 1.4), 'board'), text: () => `${here.name} · ${here.court}` });
    ups.push(s => { const z = M.walkZ(M.U(s, 'forbidden')); here = M.placeOn(z); walker.position.set(X + 0.15, 0.62, -z * Lz); });
  }

  // ---------- 8.2 Chairman Mao en Route to Anyuan: the striding figure, and copies stacking toward 900 million ----------
  {
    // the painting: Mao, young, full length and centred, walks toward us down a mountain path, an oiled-paper umbrella
    // under his right arm, his left fist clenched; his long gown and hair blown back; clouds parting across the sky
    // behind him; the horizon set low so we look up at him
    const X = ST.mao, pan = panel(root, { at: [X - 2, 0.2, 0], w: 2.6, h: 3.7, frame: 0.08, pal: 'board', name: "석판화로 복제된 그림" });
    const mg = asm('mao', root, { title: "28세의 마오", sub: `안위안 탄광으로 걸어가는 모습, ${M.MAO.walk}: 긴 두루마기, 우산` });
    blob(mg, pan, [[0.4, 0.07], [0.47, 0.06], [0.5, 0.1], [0.53, 0.06], [0.62, 0.07], [0.66, 0.24], [0.66, 0.42], [0.64, 0.56], [0.67, 0.64], [0.63, 0.7], [0.56, 0.73], [0.44, 0.73], [0.37, 0.7], [0.34, 0.62], [0.36, 0.5], [0.35, 0.3], [0.37, 0.16]], { pal: 'red', tone: 'hi', name: "바람에 날리는 긴 선비 도포 차림의 마오", smooth: 70 });
    blob(mg, pan, [[0.66, 0.24], [0.73, 0.2], [0.72, 0.3], [0.66, 0.36]], { pal: 'red', tone: 'mid', name: "바람에 뒤로 날린 도포 자락", smooth: 20 });
    blob(mg, pan, oval(0.5, 0.79, 0.055, 0.06), { pal: 'paper', tone: 'mid', name: "고개를 들고 앞을 바라보는 머리", lift: 0.05 });
    blob(mg, pan, sm([[0.44, 0.81], [0.5, 0.86], [0.57, 0.84], [0.58, 0.8], [0.55, 0.82], [0.47, 0.8]], 24), { pal: 'ink', name: "바람에 뒤로 넘어간 머리카락", lift: 0.07 });
    blob(mg, pan, oval(0.65, 0.5, 0.025, 0.025, 12), { pal: 'paper', name: "꽉 쥔 왼쪽 주먹: 결의", lift: 0.06 });
    blob(mg, pan, [[0.4, 0.5], [0.46, 0.53], [0.46, 0.58], [0.38, 0.55]], { pal: 'red', tone: 'mid', name: "우산을 든 오른팔", lift: 0.05 });
    guide(mg, pan, [0.32, 0.22], [0.43, 0.6], { pal: 'dark', r: 0.03, name: "접은 기름종이 우산", lift: 0.1 });
    for (const sx of [-1, 1]) blob(mg, pan, oval(0.5 + sx * 0.04, 0.065, 0.03, 0.012, 10), { pal: 'ink', name: "천 신발", lift: 0.05 });
    const sgp = asm('setting', root, { title: "배경", sub: "그의 뒤로 갈라지는 산과 구름. 아래에서 올려다본 시점" });
    blob(sgp, pan, [[0, 0.16], [0.14, 0.24], [0.26, 0.2], [0.34, 0.26], [0.66, 0.26], [0.76, 0.2], [0.88, 0.25], [1, 0.2], [1, 0.12], [0, 0.12]], { pal: 'base', name: "지평선 낮게 깔린 산들", smooth: 50, lift: 0 });
    blob(sgp, pan, [[0, 0], [1, 0], [1, 0.12], [0.7, 0.1], [0.56, 0.04], [0.44, 0.04], [0.3, 0.1], [0, 0.12]], { pal: 'dark', name: "발밑의 바위투성이 산길" });
    for (const [pts, nm] of [[[[0, 0.8], [0.2, 0.86], [0.38, 0.8], [0.3, 0.94], [0, 0.96]], "갈라지는 구름"], [[[1, 0.66], [0.82, 0.72], [0.7, 0.88], [0.86, 0.9], [1, 0.84]], "갈라지는 구름"], [[[0.08, 0.5], [0.2, 0.56], [0.28, 0.48], [0.14, 0.44]], "흘러가는 구름"], [[[0.78, 0.44], [0.9, 0.5], [0.98, 0.44], [0.86, 0.4]], "흘러가는 구름"]])
      blob(sgp, pan, pts, { pal: 'base', name: nm, smooth: 30, lift: 0.01 });
    guide(sgp, pan, [0, 0.22], [1, 0.22], { pal: 'ink', r: 0.012, name: "낮은 지평선: 관람자가 그를 올려다봄", lift: 0.12 });
    const cg = asm('copies', root, { title: "인쇄물", sub: `약 ${M.MAO.copies / 1e6}백만 장 인쇄` });
    const SHEETS = 30, sheets = Array.from({ length: SHEETS }, (_, i) => { const m = part(cg, box(1.3, 0.05, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: `인쇄물(여기서 한 장은 ${M.MAO.copies / SHEETS / 1e6}백만 장을 뜻함)`, pos: [X + 1.8, 0.05 + i * 0.07, 0.4] }); m.userData.home = null; return m; });
    // the top sheet carries the image too, small: a red figure on it
    const icon = part(cg, box(0.32, 0.02, 0.9, 0.01), { pal: 'red', tone: 'mid', name: "모든 사본에 담긴 이미지" }); icon.userData.home = null;
    let n = 0;
    labels.push(mark("마오", () => pan.P(0.5, 0.96, 0.2)), mark('umbrella', () => pan.P(0.16, 0.36, 0.2), 'axis'), { ...mark('', () => V(X + 1.8, 2.8, 0.4), 'board'), text: () => `${M.n0(Math.round(n / 1e6))}백만 장` });
    ups.push(s => { const k = M.copiesU(M.U(s, 'mao')); n = k * M.MAO.copies; let top = 0; sheets.forEach((m, i) => { m.visible = k * SHEETS > i + 0.02; if (m.visible) top = i; }); icon.visible = k > 0.01; icon.position.set(X + 1.8, 0.05 + top * 0.07 + 0.035, 0.4); });
  }

  // ---------- 8.3 Longmen: the cliff of niches, and the Fengxian group, ranked by size from the Buddha outward ----------
  {
    // the Fengxian niche (1 unit = 4 m): open to the sky, cut about 36 m wide into the cliff; the seated Vairocana against
    // the back wall before a pointed halo of flames and small Buddhas; beside him the disciples Kasyapa and Ananda, then
    // two bodhisattvas; on the side walls, turned in, two heavenly kings trampling demons and two muscled guardians.
    // Their heights follow the rank of model.js (NINE). Small caves and niches pock the cliff either side.
    const X = ST.longmen, U = 4, T = 0.35, zb = -2.7, HV = M.LONG.vairocana / U;
    const cl = asm('cliff', root, { title: "이허강변의 절벽", sub: `석굴과 감실 ${M.n0(M.LONG.caves)}개, 조상 약 ${M.n0(M.LONG.statues)}구` });
    part(cl, box(5.4, 7, 0.8, 0.05), { pal: 'base', tone: 'lo', name: "감실의 뒷벽", pos: [X, 3.5, zb - 0.4] });
    for (const sx of [-1, 1]) {
      const w = part(cl, box(0.8, 7, 4.6, 0.05), { pal: 'base', tone: 'lo', name: "감실의 옆벽", pos: [X + sx * 3.75, 3.5, zb + 1.9] }); w.rotation.y = sx * 0.5;
      part(cl, box(7, 7, 1.0, 0.05), { pal: 'base', tone: 'lo', name: "석회암 절벽", pos: [X + sx * 8.6, 3.5, zb + 1.3] });
    }
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const nich = swarm(cl, box(0.24, 0.3, 0.06, 0.01), 200, { pal: 'dark', tone: 'faint', name: "작은 석굴 또는 감실" });
    nich.begin(); for (let i = 0; i < 200; i++) { const sx = rand() < 0.5 ? -1 : 1, x = X + sx * (5.4 + 6.4 * rand()), y = 0.4 + 6.2 * rand(); nich.put(x, y, zb + 1.82, 0.5 + 0.9 * rand()); } nich.end();
    part(cl, box(11, T, 6, 0.03), { pal: 'paper', tone: 'lo', name: "봉선사 감실의 바닥", pos: [X, T / 2, zb + 2.6] });
    part(root, box(26, 0.04, 2.4, 0.01), { pal: 'dark', tone: 'faint', name: "이허강", pos: [X, 0.02, 4.4], mat: shadeMat('dark', { opacity: 0.16 }) });
    const bg = asm('vairocana', root, { title: "비로자나불", sub: `약 ${M.LONG.vairocana} m, ${M.LONG.done}에 완성` });
    part(bg, cyl(1.5, 0.7, 8, 1.7), { pal: 'base', tone: 'mid', name: "팔각형 연화좌", pos: [X, T + 0.35, zb + 0.9] });
    buddha(bg, { at: [X, T + 0.7, zb + 0.9], s: HV - 0.7 - 0.1, pal: 'red', name: "비로자나불", mudra: 'dhyana' });
    // the halo: a pointed leaf of carved flames on the back wall, a round head-halo inside it
    const leaf = new THREE.Shape(); leaf.moveTo(-2.1, 0); leaf.quadraticCurveTo(-2.4, 4.0, 0, 6.4); leaf.quadraticCurveTo(2.4, 4.0, 2.1, 0); leaf.lineTo(-2.1, 0);
    part(bg, new THREE.ExtrudeGeometry(leaf, { depth: 0.08, bevelEnabled: false }), { pal: 'base', tone: 'mid', name: "절벽에 새긴 불꽃 광배(만도라)", pos: [X, T + 0.3, zb + 0.02] });
    part(bg, new THREE.TorusGeometry(0.95, 0.06, 8, 40), { pal: 'base', tone: 'mid', name: "가운데에 연꽃이 있는 두광", pos: [X, T + 0.7 + (HV - 0.8) * 0.88, zb + 0.14] });
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 0.7 * i / 8); part(bg, new THREE.SphereGeometry(0.14, 10, 8), { pal: 'base', tone: 'lo', name: "광배 위의 앉은 작은 부처", pos: [X + 1.75 * Math.cos(a), T + 3.0 + 2.2 * Math.sin(a), zb + 0.14] }); }
    // the flanking figures, mirrored: [key, title, sub, kind, x, z, turn]
    const G = [['disciples', "제자들", "승려 가섭과 아난", 'monk', 1.75, zb + 0.8, 0], ['bodhisattvas', "보살들", "관과 보석으로 장식함", 'bodhisattva', 2.75, zb + 0.95, 0.15],
      ['kings', "천왕들", "갑옷을 입고 악귀를 짓밟고 있음", 'king', 3.4, zb + 2.0, 0.5], ['guardians', "수호신들", "근육질, 눈을 부릅뜸", 'guardian', 4.15, zb + 3.3, 0.55]];
    const bars = [];
    G.forEach(([key, title, sub, kind, x, z, turn], i) => {
      const g = asm(key, root, { title, sub }), h = HV * M.NINE[i + 1].h;
      for (const sx of [-1, 1]) standing(g, { at: [X + sx * x, T, z], s: h * (kind === 'king' ? 0.94 : 1), rotY: -sx * turn, pal: key === 'guardians' ? 'blue' : 'paper', kind, side: -sx, name: kind === 'monk' ? (sx < 0 ? "연장자 제자 가섭" : "연소자 제자 아난") : M.NINE[i + 1].name.replace(/s$/, '') });
    });
    // the ranking shown: a measuring rod beside each rank in turn, rising to its height
    const rg = asm('ranks', root, { title: "크기순 배열", sub: "부처가 가장 크고 바깥 줄로 갈수록 작아짐" });
    [[0, 0], ...G.map(([, , , , x, z], i) => [x, z, i + 1])].forEach(([x, z, i = 0]) => { for (const sx of i ? [-1, 1] : [1]) { const r = rod(rg, { r: 0.05, pal: i ? 'ink' : 'red', name: i ? `${M.NINE[i].name.toLowerCase()}의 높이` : "부처의 높이" }); bars.push({ r, x: X + sx * (x + (i ? 0.55 : 1.4)), z: z + (i ? 0.25 : zb + 2.6), h: HV * M.NINE[i].h, i }); } });
    labels.push(mark("비로자나불", () => V(X, HV + 2.6, zb + 0.4)), mark('guardian', () => V(X + 4.4, HV * 0.6 + 0.8, zb + 3.3), 'axis'), mark("이허강", () => V(X + 8, 0.2, 4.4), 'axis'), mark("천왕", () => V(X - 3.9, HV * 0.6 + 0.8, zb + 2.0), 'axis'));
    ups.push(s => { const r = M.riseNine(M.U(s, 'longmen')); for (const b of bars) setRod(b.r, V(b.x, T, b.z), V(b.x, T + Math.max(r[b.i], 1e-3) * b.h, b.z)); });
  }

  // ---------- 8.3 Borobudur: nine terraces, a pilgrim circling each gallery clockwise on the climb to the top ----------
  {
    // 1 unit ≈ 13.7 m (the base about 123 m square). The foot (its reliefs covered by a later base); five square
    // terraces with corners stepped in twice, each edged by a balustrade crowned with niches holding Buddhas, making
    // the galleries of reliefs; a stair up the middle of each side; three round terraces with 32, 24 and 16 bell-shaped
    // perforated stupas; the great stupa at the top. The round terraces are about 51, 38 and 26 m across.
    const X = ST.borobudur, SQ = [9.0, 8.2, 7.4, 6.7, 6.0, 5.4], h = 0.28, RD = [51, 38, 26].map(d => d / 2 / 13.7), hr = 0.2, RING = RD.map(r => r - 0.22);
    ground(root, { at: [X, 0, 0], w: 12, d: 12, name: "기념물 아래의 언덕" });
    const redent = (w, c = 0.28) => { const k = w / 2, q = [[k, -(k - 2 * c)], [k, k - 2 * c], [k - c, k - 2 * c], [k - c, k - c], [k - 2 * c, k - c], [k - 2 * c, k]], out = []; for (let r = 0; r < 4; r++) for (const p of q) { let [x, z] = p; for (let j = 0; j < r; j++) [x, z] = [-z, x]; out.push([x, z]); } return out; };
    const kg = asm('kama', root, { title: M.REALM3[0], sub: "밑부분: 인과를 새긴 부조가 가려짐" });
    const rg = asm('rupa', root, { title: M.REALM3[1], sub: "부조 회랑이 있는 사각 단 다섯 개" });
    let y = 0; const top = [];
    SQ.forEach((w, i) => { slab(i ? rg : kg, redent(w, i ? 0.28 : 0.34), { at: [X, y, 0], h, pal: i ? 'paper' : 'dark', tone: 'mid', name: i ? `네모난 기단 ${i + 1}, 부조를 새긴 벽` : "감춰진 기단부(욕계 부조, 덮여 있음)", ex: [0, 0.3 * i, 0] }); y += h; top.push(y); });
    // balustrades on terraces 1–5 (round the outer edge of each gallery), crowned with niches
    const niche = swarm(rg, mergeGeometries([box(0.12, 0.1, 0.1, 0.01).toNonIndexed(), new THREE.ConeGeometry(0.05, 0.1, 6).translate(0, 0.1, 0).toNonIndexed()]), 700, { pal: 'paper', tone: 'faint', name: "난간의 감실, 안에 부처가 있음(모두 432개)" });
    niche.begin();
    for (let i = 0; i < 5; i++) {
      const pts = redent(SQ[i] - 0.12, 0.28); walls(rg, [...pts, pts[0]], { at: [X, top[i], 0], h: 0.16, t: 0.06, pal: 'paper', name: `회랑 ${i + 1}의 난간` });
      pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.floor(L / 0.32); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; niche.put(X + p[0] + (q[0] - p[0]) * t, top[i] + 0.16, p[1] + (q[1] - p[1]) * t); } });
    }
    niche.end();
    // a stair up the middle of each side, through a gateway at each level
    for (let r = 0; r < 4; r++) for (let i = 0; i < SQ.length; i++) {
      const d = SQ[i] / 2 + 0.12, [x, z] = [[d, 0], [0, d], [-d, 0], [0, -d]][r], sw = r % 2 ? [0.42, 0.3] : [0.3, 0.42];
      part(rg, box(sw[0], top[i] + 0.02, sw[1], 0.01), { pal: 'paper', tone: 'lo', name: "네 계단 중 하나, 중앙으로 곧게 오름", pos: [X + x, (top[i] + 0.02) / 2, z] });
    }
    const ag = asm('arupa', root, { title: M.REALM3[2], sub: `세 개의 원형 단, 구멍 뚫린 스투파 ${M.STUPAS}기` });
    const yr = [];
    RD.forEach((r, i) => { part(ag, cyl(r, hr, 64), { pal: 'paper', tone: 'mid', name: `원형 단 ${i + 1}`, pos: [X, y + hr / 2, 0], ex: [0, 0.3 * (i + 6), 0] }); y += hr; yr.push(y); });
    const sg = asm('stupas', root, { title: `구멍 뚫린 스투파 ${M.STUPAS}기`, sub: `세 원형 단 위의 ${M.BORO.round.join(', ')}기, 각각 부처 한 분을 모심` });
    const bellGeo = mergeGeometries([cyl(0.13, 0.04, 16).translate(0, 0.02, 0), lathe([[0.13, 0], [0.13, 0.1], [0.1, 0.2], [0.04, 0.25], [0, 0.26]], 16).translate(0, 0.04, 0), box(0.07, 0.05, 0.07, 0.005).translate(0, 0.32, 0), new THREE.ConeGeometry(0.025, 0.12, 8).translate(0, 0.4, 0)].map(g => g.index ? g.toNonIndexed() : g));
    const bells = swarm(sg, bellGeo, M.STUPAS, { pal: 'blue', tone: 'mid', name: "구멍이 뚫린 스투파, 돌 격자(안에 부처가 있음)" });
    bells.begin(); M.BORO.round.forEach((n, i) => { for (let k = 0; k < n; k++) { const a = TAU * k / n; bells.put(X + RING[i] * Math.sin(a), yr[i], RING[i] * Math.cos(a)); } }); bells.end();
    part(ag, new THREE.SphereGeometry(0.58, 32, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1), { pal: 'paper', tone: 'mid', name: "중앙의 대탑", pos: [X, y, 0] });
    part(ag, box(0.24, 0.14, 0.24, 0.01), { pal: 'paper', tone: 'mid', name: "첨탑의 네모난 밑부분(하르미카)", pos: [X, y + 0.58, 0] });
    part(ag, new THREE.ConeGeometry(0.07, 0.5, 8), { pal: 'paper', tone: 'mid', name: "중앙 스투파의 첨탑", pos: [X, y + 0.9, 0] });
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
    const pgp = asm('climber', root, { title: "순례자의 오름길", sub: "단마다 시계 방향으로 돌며, 욕계에서 색계를 지나 무색계로" });
    const pil = part(pgp, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "순례자" }); pil.userData.home = null;
    const tr = trail(pgp, 400, { r: 0.03, name: "지금까지 걸은 길" });
    let lvl = 0;
    labels.push(mark('pilgrim', () => pil.position.clone().add(V(0, 0.5, 0))), mark("스투파 72기", () => V(X - 2.4, yr[0] + 0.8, -1.6), 'axis'),
      { ...mark('', () => V(X - 5.4, 0.3, 5.6), 'board'), text: () => `${lvl + 2}층 · ${M.REALM3[M.realmOf(lvl)].split(',')[0]}` });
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
    ground(root, { at: [X, 0, 0], w: OX + 1.4, d: OZ + 1.4, name: "앙코르 평원" });
    const st = M.STAGES.map(() => { const g = new THREE.Group(); root.add(g); return g; });
    const mg = asm('ocean', root, { title: "해자", sub: `너비 ${M.ANGKOR.moat} m: 세계의 산을 둘러싼 바다` }); mg.add(st[0]);
    for (const [x, z, w, d] of [[0, -(OZ - mw) / 2, OX, mw], [0, (OZ - mw) / 2, OX, mw], [-(OX - mw) / 2, 0, mw, OZ - 2 * mw], [(OX - mw) / 2, 0, mw, OZ - 2 * mw]])
      part(st[0], box(w, 0.05, d, 0.01), { pal: 'blue', tone: 'mid', name: "해자", pos: [X + x, 0.025, z] });
    const wg = asm('enclosure', root, { title: "바깥 성벽", sub: `${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, 문은 서쪽` }); wg.add(st[1]);
    const ow = OX - 2 * mw - 0.8, od = OZ - 2 * mw - 0.8;
    walls(st[1], [[-ow / 2, -od / 2], [ow / 2, -od / 2], [ow / 2, od / 2], [-ow / 2, od / 2], [-ow / 2, -od / 2]], { at: [X, 0, 0], h: 0.2, t: 0.1, name: "바깥 담(라테라이트)" });
    part(st[1], box(0.5, 0.3, 3.4, 0.02), { pal: 'paper', tone: 'mid', name: "서문(고푸라), 긴 회랑", pos: [X - ow / 2, 0.15, 0] });
    // causeway: from across the moat, through the gate, to the temple; libraries and pools either side
    part(st[1], box(OX / 2 - 3.6, 0.07, 0.36, 0.01), { pal: 'paper', tone: 'mid', name: "나가 난간이 가장자리를 두른 둑길", pos: [X - OX / 4 - 1.8, 0.035, 0] });
    for (const s of [-1, 1]) { part(st[1], box(OX / 2 - 3.6, 0.06, 0.03, 0.005), { pal: 'paper', tone: 'lo', name: "나가(뱀) 난간", pos: [X - OX / 4 - 1.8, 0.1, s * 0.18] }); part(st[1], box(0.5, 0.2, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "도서관", pos: [X - 4.6, 0.1, s * 1.5] }); part(st[1], box(0.7, 0.03, 0.5, 0.01), { pal: 'dark', tone: 'lo', name: "풀", pos: [X - 5.3, 0.015, s * 1.7] }); }
    // the three galleries: each a roofed walkway round a rectangle, raised on a base, higher than the last
    const gal = (g, w, d, y0, hb, hw, name) => { part(g, box(w + 0.2, hb, d + 0.2, 0.01), { pal: 'paper', tone: 'mid', name: `${name}: 받침`, pos: [X, y0 + hb / 2, 0] }); const P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2], [-w / 2, -d / 2]];
      walls(g, P, { at: [X, y0 + hb, 0], h: hw, t: 0.22, pal: 'paper', name: `${name}: 기둥이 늘어선 보행로` }); walls(g, P, { at: [X, y0 + hb + hw, 0], h: 0.06, t: 0.3, pal: 'base', name: `${name}: 내쌓기 지붕` }); return y0 + hb; };
    const gg = asm('galleries', root, { title: "회랑 세 개, 갈수록 높아진다", sub: "첫 번째 회랑에는 우유 바다 휘젓기가 새겨져 있다" });
    [st[2], st[3], st[4]].forEach(g => gg.add(g));
    const y1 = gal(st[2], 215 / K, 187 / K, 0, 0.12, 0.2, "첫째 회랑: 긴 부조");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(st[2], box(0.4, 0.34, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "첫째 회랑의 모퉁이 누각", pos: [X + sx * 215 / K / 2, y1 + 0.17, sz * 187 / K / 2] });
    part(st[2], box(0.5, 0.36, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "첫째 회랑의 서쪽 입구", pos: [X - 215 / K / 2, y1 + 0.18, 0] });
    for (const z of [-0.45, 0.45]) part(st[2], box(1.5, 0.2, 0.16, 0.01), { pal: 'paper', tone: 'lo', name: "십자형 회랑(프레아 포안)", pos: [X - 2.55, y1 + 0.1, z] });
    part(st[2], box(0.16, 0.2, 1.4, 0.01), { pal: 'paper', tone: 'lo', name: "십자형 회랑(프레아 포안)", pos: [X - 2.55, y1 + 0.1, 0] });
    const y2 = gal(st[3], 115 / K, 100 / K, 0, 0.32, 0.2, "제2회랑");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) tower(st[3], { at: [X + sx * 115 / K / 2, y2 + 0.2, sz * 100 / K / 2], r: 0.18, h: 0.4, sides: 12, bulge: 0.4, pal: 'paper', name: "둘째 회랑의 모퉁이 탑" });
    const y3 = gal(st[4], 60 / K, 60 / K, y2, 13 / K, 0.2, "가파른 기단 위의 셋째 회랑(바칸)");
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const o of [-0.35, 0, 0.35]) { const along = dx ? [0, o] : [o, 0]; part(st[4], box(dx ? 0.36 : 0.14, 13 / K, dx ? 0.14 : 0.36, 0.01), { pal: 'paper', tone: 'lo', name: "셋째 층으로 오르는 가파른 계단", pos: [X + dx * (30 / K + 0.15) + along[1] * 0 + along[0], y2 + 13 / K / 2, dz * (30 / K + 0.15) + along[1]] }); }
    // the towers: lotus buds of stacked tiers, the central one rising over the shrine
    const tg = asm('towers', root, { title: `오점형으로 배치한 탑 ${M.ANGKOR.towers}개`, sub: `메루산의 봉우리들, 가운데 탑은 높이 약 ${M.ANGKOR.tower} m` }); tg.add(st[5]);
    const bud = (x, z, r, h, name) => { part(st[5], lathe(Array.from({ length: 13 }, (_, i) => { const t = i / 12, tier = Math.floor(t * 6) / 6; return [r * (1 - 0.85 * t) * (1 + 0.35 * Math.sin(Math.PI * Math.min(t * 1.2, 1))) * (1 - 0.06 * (t * 6 - Math.floor(t * 6))), h * t]; }), 16), { pal: 'red', tone: 'hi', name, pos: [X + x, y3, z] }); part(st[5], box(r * 1.7, 0.2, r * 1.7, 0.01), { pal: 'red', tone: 'mid', name: `${name}: 받침`, pos: [X + x, y3 + 0.1, z] }); };
    bud(0, 0, 0.36, M.ANGKOR.tower / K - y3, "비슈누 사당 위의 중앙 탑");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bud(sx * 30 / K, sz * 30 / K, 0.22, (M.ANGKOR.tower / K - y3) * 0.7, "모서리 망루");
    labels.push(mark("중앙 탑", () => V(X, M.ANGKOR.tower / K + 0.5, 0)), mark('moat', () => V(X + OX / 2 - 0.4, 0.3, OZ / 2 + 0.3), 'axis'), mark("서쪽 입구", () => V(X - OX / 2 - 0.6, 0.4, 0.6), 'axis'), mark("첫째 회랑", () => V(X + 3.6, 0.7, 187 / K / 2 + 0.3), 'axis'));
    ups.push(s => { const r = M.stageU(M.U(s, 'angkor')); r[0] = 1; st.forEach((g, i) => { g.scale.set(1, Math.max(r[i], 1e-3), 1); g.visible = r[i] > 0.01; }); });
  }

  // ---------- 8.3 Jahangir: the emperor on his hourglass throne turning to the shaikh; the kings below, waiting ----------
  {
    // 25.3 × 18 cm: Jahangir, in profile facing left, sits on an hourglass throne against a huge halo of sun and crescent
    // moon, handing a book to the white-bearded shaikh; below the shaikh, the Ottoman sultan and James I; at the bottom
    // left Bichitr himself, holding up a painting; two putti write on the hourglass's base, two fly away above; a carpet
    const X = ST.jahangir, pan = panel(root, { at: [X, 0.2, 0], w: 2.8, h: 2.8 * M.JAH.h / M.JAH.w, frame: 0.1, pal: 'board', name: "화첩 한 장" });
    const ar = pan.h / pan.w;
    outline(root, pan, [[0.03, 0.02], [0.97, 0.02], [0.97, 0.98], [0.03, 0.98]], { pal: 'dark', r: 0.01, name: "그림의 괘선 테두리", lift: 0.03 });
    const jg = asm('jahangir', root, { title: "자항기르", sub: "모래시계 위의 옥좌에 앉았고, 뒤에는 해와 달의 후광" });
    blob(jg, pan, oval(0.68, 0.74, 0.22, 0.22 / ar, 40), { pal: 'base', tone: 'mid', name: "광배: 해, 눈부신 금빛", lift: 0.01 });
    blob(jg, pan, [...oval(0.68, 0.7, 0.2, 0.2 / ar, 20, Math.PI * 1.15, Math.PI * 1.85), ...oval(0.68, 0.66, 0.16, 0.13 / ar, 20, Math.PI * 1.8, Math.PI * 1.2)], { pal: 'paper', tone: 'mid', name: "광배 속의 초승달", lift: 0.04 });
    blob(jg, pan, sm([[0.6, 0.53], [0.84, 0.53], [0.83, 0.58], [0.76, 0.6], [0.74, 0.7], [0.71, 0.72], [0.67, 0.71], [0.65, 0.66], [0.62, 0.6]], 40), { pal: 'dark', tone: 'hi', name: "책상다리로 앉은 자한기르", lift: 0.06 });
    blob(jg, pan, oval(0.685, 0.745, 0.035, 0.03, 16), { pal: 'paper', tone: 'hi', name: "터번을 쓴 옆모습의 자한기르 머리", lift: 0.08 });
    blob(jg, pan, [[0.66, 0.68], [0.6, 0.66], [0.6, 0.64], [0.67, 0.65]], { pal: 'dark', tone: 'hi', name: "책을 내미는 자한기르의 팔", lift: 0.08 });
    // the hourglass: two bulbs in a frame, its sands running out (the reign); a carpet under it
    blob(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.68, 0.33]], { pal: 'paper', name: "모래시계 옥좌: 위쪽 구", lift: 0.04 });
    blob(jg, pan, [[0.68, 0.33], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14]], { pal: 'base', name: "모래시계 옥좌: 아래쪽 구, 모래", lift: 0.04 });
    outline(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14], [0.68, 0.33]], { pal: 'ink', r: 0.014, name: "모래시계 옥좌", lift: 0.08 });
    for (const u of [0.58, 0.82]) guide(jg, pan, [u, 0.12], [u, 0.54], { pal: 'dark', r: 0.014, name: "옥좌 틀의 기둥", lift: 0.06 });
    blob(jg, pan, [[0.32, 0.03], [0.96, 0.03], [0.96, 0.12], [0.32, 0.12]], { pal: 'dark', name: "무늬가 있는 카펫", lift: 0.02 });
    // the left column: the shaikh, the sultan, King James, Bichitr
    const fig = (g, u, v, pal, name, hat) => { blob(g, pan, sm([[u - 0.09, v], [u + 0.09, v], [u + 0.08, v + 0.1], [u + 0.04, v + 0.14], [u - 0.04, v + 0.14], [u - 0.08, v + 0.1]], 30), { pal, name, lift: 0.05 }); blob(g, pan, oval(u + 0.01, v + 0.17, 0.035, 0.028, 14), { pal: 'paper', name: `${name}: 얼굴`, lift: 0.07 }); if (hat) blob(g, pan, hat(u, v + 0.17), { pal: 'dark', name: `${name}: 머리 장식`, lift: 0.09 }); };
    const sh = asm('shaikh', root, { title: M.SITTERS[0], sub: "책을 받는다: 황제가 그를 더 좋아한다" });
    fig(sh, 0.38, 0.62, 'dark', M.SITTERS[0], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(sh, pan, [[0.37, 0.765], [0.41, 0.765], [0.395, 0.72]], { pal: 'paper', tone: 'hi', name: "셰이크의 흰 수염", lift: 0.1 });
    const kg = asm('rulers', root, { title: "왕들", sub: "외면당한 오스만 술탄과 잉글랜드의 제임스 1세" });
    fig(kg, 0.28, 0.42, 'blue', M.SITTERS[1], (u, v) => oval(u + 0.01, v + 0.035, 0.045, 0.025, 14));
    fig(kg, 0.3, 0.22, 'blue', M.SITTERS[2], (u, v) => [[u - 0.04, v + 0.02], [u + 0.06, v + 0.02], [u + 0.045, v + 0.07], [u - 0.025, v + 0.07]]);
    const bi = asm('bichitr', root, { title: "비치트르 자신", sub: "맨 아래에서 그림을 들고 있음: 자화상" });
    fig(bi, 0.14, 0.04, 'dark', M.SITTERS[3], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(bi, pan, [[0.2, 0.08], [0.28, 0.08], [0.28, 0.15], [0.2, 0.15]], { pal: 'paper', name: "비치트르가 바치는 그림(말과 코끼리)", lift: 0.09 });
    const pu = asm('putti', root, { title: "푸토 네 명", sub: "유럽 판화에서 빌려 온 큐피드: 둘은 위에, 둘은 모래시계 쪽에" });
    for (const [u, v, nm] of [[0.12, 0.9, "화살을 위로 쏘는 푸토"], [0.86, 0.92, "활이 부러져 눈을 가린 푸토"], [0.55, 0.16, "모래시계에 글을 쓰는 푸토"], [0.86, 0.16, "모래시계에 글을 쓰는 푸토"]]) blob(pu, pan, sm([[u - 0.035, v - 0.03], [u + 0.035, v - 0.03], [u + 0.03, v + 0.02], [u, v + 0.045], [u - 0.03, v + 0.02]], 16), { pal: 'base', name: nm, lift: 0.06 });
    const bkg = asm('book', root, { title: "책", sub: "황제에게서 수피 교도에게 건네진다" });
    const gaze = guide(bkg, pan, [0.67, 0.745], [0.42, 0.79], { pal: 'red', r: 0.02, name: "셰이크를 향한 황제의 시선", lift: 0.12 });
    const book = part(bkg, box(0.12, 0.09, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "책" }); book.userData.home = null;
    labels.push(mark("책", () => pan.P(0.5, 0.86, 0.3)), mark('kings', () => pan.P(-0.1, 0.4, 0.2), 'axis'), mark('hourglass', () => pan.P(1.12, 0.3, 0.2), 'axis'), mark("비치트르", () => pan.P(-0.08, 0.1, 0.2), 'axis'));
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
    ground(root, { at: [X, 0, -1.2], w: G + 3, d: G + 5.4, name: "아그라" });
    part(root, box(G + 3, 0.04, 1.2, 0.01), { pal: 'dark', tone: 'faint', name: "야무나강", pos: [X, 0.02, zT - 1.95], mat: shadeMat('dark', { opacity: 0.16 }) });
    part(root, box(G + 0.6, 0.08, 2.1, 0.01), { pal: 'base', tone: 'lo', name: "강변 테라스(붉은 사암)", pos: [X, 0.04, zT] });
    const wg = asm('water', root, { title: "정원의 물", sub: "수로가 차르바그를 네 부분으로 나누고, 가운데에 연못" });
    part(wg, box(0.22, 0.06, G, 0.01), { pal: 'blue', tone: 'mid', name: "남북 수로", pos: [X, 0.04, 0] }); part(wg, box(G, 0.06, 0.22, 0.01), { pal: 'blue', tone: 'mid', name: "동서 수로", pos: [X, 0.04, 0] });
    part(wg, box(0.9, 0.12, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "연못의 높인 대리석 단", pos: [X, 0.06, 0] });
    part(wg, box(0.62, 0.05, 0.62, 0.01), { pal: 'blue', tone: 'mid', name: "중앙 연못(알카우타르)", pos: [X, 0.13, 0] });
    const gg = asm('charbagh', root, { title: "차르바그", sub: "네 구역, 각각 다시 네 칸으로 나뉨" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const a of [-1, 1]) for (const b of [-1, 1]) part(gg, box(G / 4 - 0.22, 0.04, G / 4 - 0.22, 0.01), { pal: 'base', tone: 'lo', name: "화단(낮게 꺼져 있으며, 본래 꽃과 과일나무를 심었음)", pos: [X + sx * G / 4 + a * G / 8, 0.02, sz * G / 4 + b * G / 8] });
    const cyp = swarm(gg, new THREE.ConeGeometry(0.07, 0.34, 8).translate(0, 0.17, 0), 60, { pal: 'dark', tone: 'lo', name: "측백나무(물가를 따라 늘어선 길)" });
    cyp.begin(); for (let i = 0; i < 12; i++) for (const sx of [-1, 1]) { const z = -G / 2 + 0.35 + (G - 0.7) * i / 11; if (Math.abs(z) > 0.6) cyp.put(X + sx * 0.3, 0, z); } cyp.end();
    walls(gg, [[-G / 2, -G / 2], [G / 2, -G / 2], [G / 2, G / 2], [-G / 2, G / 2], [-G / 2, -G / 2]], { at: [X, 0, 0], h: 0.22, t: 0.08, pal: 'base', name: "정원 담(붉은 사암)" });
    for (const [sx, sz] of [[-1, 1], [1, 1]]) { part(gg, cyl(0.16, 0.34, 8), { pal: 'base', tone: 'mid', name: "모퉁이 정자", pos: [X + sx * G / 2, 0.17, sz * G / 2] }); }
    // the great gate: a block with a central arch, small domed kiosks along its top, a tower at each corner
    part(gg, box(1.3, 0.6, 0.55, 0.02), { pal: 'base', tone: 'mid', name: "붉은 사암으로 지은 대문(다르와자)", pos: [X, 0.3, G / 2] });
    part(gg, box(0.36, 0.42, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "대문: 아치", pos: [X, 0.25, G / 2 - 0.28] });
    for (let i = 0; i < 11; i++) part(gg, new THREE.SphereGeometry(0.035, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "대문 위의 작은 돔 정자(한 변에 열하나)", pos: [X - 0.45 + 0.09 * i, 0.6, G / 2 - 0.2] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { part(gg, cyl(0.06, 0.66, 8), { pal: 'base', tone: 'mid', name: "대문의 모퉁이 탑", pos: [X + sx * 0.65, 0.33, G / 2 + sz * 0.27] }); part(gg, new THREE.SphereGeometry(0.06, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "대문 모퉁이 탑 위의 정자", pos: [X + sx * 0.65, 0.66, G / 2 + sz * 0.27] }); }
    // the tomb (red), on its plinth
    const tg = asm('tomb', root, { title: "뭄타즈 마할의 묘", sub: `보석을 박은 백색 대리석, 꼭대기 장식까지 약 ${M.TAJ.h} m` });
    const P0 = 0.08, ph = 6.7 / 50, PW = 95 / 50, TW = 57 / 50, c = 0.2, th = 0.66, yb = P0 + ph;
    part(tg, box(PW, ph, PW, 0.01), { pal: 'paper', tone: 'mid', name: "대리석 대좌", pos: [X, P0 + ph / 2, zT] });
    const k = TW / 2, oct = [[k - c, -k], [k, -k + c], [k, k - c], [k - c, k], [-k + c, k], [-k, k - c], [-k, -k + c], [-k + c, -k]];
    slab(tg, oct, { at: [X, yb, zT], h: th, pal: 'red', tone: 'hi', name: "무덤: 모서리를 깎은 정사각형" });
    // the arches: on each face a great portal in a raised frame, two smaller arches stacked either side; more on the chamfers
    const archShape = (w, hh) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, hh * 0.68); s.quadraticCurveTo(-w / 2, hh * 0.9, 0, hh); s.quadraticCurveTo(w / 2, hh * 0.9, w / 2, hh * 0.68); s.lineTo(w / 2, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };
    for (let f = 0; f < 4; f++) {
      const a = f * Math.PI / 2, n = V(Math.sin(a), 0, Math.cos(a)), t = V(Math.cos(a), 0, -Math.sin(a));
      const at = (along, y, out) => [X + n.x * (k + out) + t.x * along, yb + y, zT + n.z * (k + out) + t.z * along];
      part(tg, box(0.48, th + 0.06, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "서예로 둘러싼 큰 입구(피슈타크)", pos: at(0, (th + 0.06) / 2, 0.02), rot: [0, a, 0] });
      part(tg, archShape(0.3, 0.48), { pal: 'ink', tone: 'mid', name: "입구의 뾰족 아치", pos: at(0, 0.04, 0.04), rot: [0, a, 0] });
      for (const s of [-1, 1]) for (const y of [0.04, 0.36]) part(tg, archShape(0.16, 0.24), { pal: 'ink', tone: 'mid', name: "이층으로 쌓은 더 작은 아치", pos: at(s * 0.37, y, 0.005), rot: [0, a, 0] });
      const ca = a + Math.PI / 4, cn = V(Math.sin(ca), 0, Math.cos(ca)), cr = (k - c / 2) * Math.SQRT2 - c * 0.2;
      for (const y of [0.04, 0.36]) part(tg, archShape(0.14, 0.24), { pal: 'ink', tone: 'mid', name: "깎은 모서리의 아치", pos: [X + cn.x * cr, yb + y, zT + cn.z * cr], rot: [0, ca, 0] });
    }
    const yt = yb + th;
    part(tg, cyl(0.37, 0.16, 32), { pal: 'red', tone: 'hi', name: "돔 아래의 원통부", pos: [X, yt + 0.08, zT] });
    part(tg, lathe([[0.37, 0], [0.43, 0.1], [0.46, 0.2], [0.43, 0.32], [0.33, 0.42], [0.18, 0.5], [0.05, 0.55], [0.0, 0.56]], 40), { pal: 'red', tone: 'hi', name: "북 부분보다 넓게 부푼 양파형 돔", pos: [X, yt + 0.16, zT] });
    part(tg, lathe([[0.08, 0], [0.06, 0.04], [0.02, 0.06], [0, 0.07]], 16), { pal: 'red', tone: 'hi', name: "돔 위의 거꾸로 된 연꽃", pos: [X, yt + 0.7, zT] });
    part(tg, cyl(0.012, M.TAJ.h / 50 - (yt + 0.77), 8), { pal: 'red', tone: 'hi', name: "첨두 장식(금칠)", pos: [X, (yt + 0.77 + M.TAJ.h / 50) / 2, zT] });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 0.38, z = zT + sz * 0.38;
      part(tg, cyl(0.11, 0.04, 8), { pal: 'red', tone: 'hi', name: "차트리(돔 정자): 받침", pos: [x, yt + 0.02, z] });
      for (let i = 0; i < 8; i++) { const b = TAU * i / 8; part(tg, cyl(0.008, 0.14, 6), { pal: 'red', tone: 'hi', name: "차트리: 기둥", pos: [x + 0.09 * Math.cos(b), yt + 0.11, z + 0.09 * Math.sin(b)] }); }
      part(tg, new THREE.SphereGeometry(0.11, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "차트리: 작은 돔", pos: [x, yt + 0.18, z] });
    }
    const mg = asm('minarets', root, { title: "미너렛 네 개", sub: "기단 모서리에서 약간 바깥으로 기울어 있다" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * (PW / 2 - 0.08), z = zT + sz * (PW / 2 - 0.08), mh = 0.8, g = new THREE.Group(); g.position.set(x, yb, z); g.rotation.set(sz * 0.012, 0, -sx * 0.012); mg.add(g);
      part(g, cyl(0.055, mh, 14, 0.04), { pal: 'paper', tone: 'mid', name: "끝으로 갈수록 가늘어지는 미나레트", pos: [0, mh / 2, 0] });
      for (const y of [0.27, 0.53, mh]) part(g, cyl(0.08, 0.025, 14), { pal: 'paper', tone: 'mid', name: "미나레트의 발코니", pos: [0, y, 0] });
      part(g, new THREE.SphereGeometry(0.06, 12, 6, 0, TAU, 0, Math.PI / 2).scale(1, 1.3, 1), { pal: 'paper', tone: 'mid', name: "미나레트 꼭대기의 정자", pos: [0, mh + 0.08, 0] });
    }
    const fl = asm('flank', root, { title: "모스크와 영빈관", sub: "묘를 기준으로 서쪽과 동쪽에 마주 선 거울상" });
    for (const sx of [-1, 1]) {
      const x = X + sx * 2.45, nm = sx < 0 ? "모스크(서쪽)" : "손님방(동쪽), 쌍둥이 건물";
      part(fl, box(1.15, 0.36, 0.5, 0.02), { pal: 'base', tone: 'mid', name: `${nm}, 붉은 사암`, pos: [x, 0.08 + 0.18, zT] });
      part(fl, box(0.36, 0.46, 0.06, 0.01), { pal: 'base', tone: 'mid', name: `${nm}: 중앙 입구`, pos: [x, 0.08 + 0.23, zT + 0.27] });
      for (const dx of [-0.36, 0, 0.36]) part(fl, new THREE.SphereGeometry(dx ? 0.1 : 0.14, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.25, 1), { pal: 'paper', tone: 'mid', name: `${nm}: 돔`, pos: [x + dx, 0.44, zT] });
    }
    const vis = asm('visitor', root, { title: "방문객", sub: "남문으로 들어서면 정원 건너편에 묘가 보인다" });
    const v = part(vis, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'dark', tone: 'hi', name: "방문객" }); v.userData.home = null;
    labels.push(mark('tomb', () => V(X, 2.1, zT)), mark('pool', () => V(X + 1.0, 0.4, 0.5), 'axis'), mark("야무나강", () => V(X + 3.6, 0.2, zT - 1.95), 'axis'), mark('gate', () => V(X + 1.2, 0.8, G / 2), 'axis'), mark('mosque', () => V(X - 2.45, 0.9, zT), 'axis'));
    ups.push(s => { const kk = M.tajWalk(M.U(s, 'taj')); v.position.set(X + 0.45, 0.12, G / 2 + 0.2 - (G / 2 + 0.2 - (zT + 1.3)) * kk); });
  }

  // ---------- 8.4 Ryoan-ji: fifteen rocks on raked gravel; walk the veranda and at least one is always hidden ----------
  {
    // about 25 × 10 m of white gravel, raked in straight lines and in rings round each group of rocks; the rocks low and
    // irregular, each group in a cushion of moss; the low earthen wall on the far (south) and west sides capped with a
    // little tiled roof; the veranda of the abbot's hall along the north side, where the viewer sits
    const X = ST.ryoanji, W = M.RYO.w, D = M.RYO.d, Z0 = M.RYO.veranda;
    const gg = asm('gravel', root, { title: "갈퀴질한 흰 자갈", sub: `약 ${W} × ${D} m: 마른 산수(가레산스이)` });
    part(gg, box(W, 0.08, D, 0.01), { pal: 'board', tone: 'faint', name: "갈퀴질한 자갈", pos: [X, 0.04, 0] });
    const seg = [], inRing = (x, z) => M.ROCKS.some(([rx, rz, r]) => Math.hypot(x - rx, z - rz) < r * 2.3);
    for (let z = -D / 2 + 0.25; z < D / 2; z += 0.3) { let on = false, x0 = 0; for (let x = -W / 2; x <= W / 2 + 1e-6; x += 0.1) { const ok = x < W / 2 - 0.05 && !inRing(x, z); if (ok && !on) { on = true; x0 = x; } if (!ok && on) { on = false; seg.push(X + x0, 0.085, z, X + x, 0.085, z); } } }
    for (const [x, z, r] of M.ROCKS) for (const k of [1.5, 1.9, 2.3]) { const n = 28; for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; seg.push(X + x + r * k * Math.cos(a), 0.09, z + r * k * Math.sin(a), X + x + r * k * Math.cos(b), 0.09, z + r * k * Math.sin(b)); } }
    lines(gg, seg, COLOR.lo);
    const ewg = asm('earthwall', root, { title: "흙담", sub: "기름을 섞은 점토, 기름이 스며 나오며 얼룩진다" });
    walls(ewg, [[-W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]], { at: [X, 0, 0], h: 1.6, t: 0.3, pal: 'base', name: "흙벽(기름 얼룩진 점토)" });
    for (const [x, z, L, ry] of [[-W / 2, 0, D + 0.3, Math.PI / 2], [0, D / 2, W + 0.3, 0]]) part(ewg, hipGeo(L, 0.7, 0.3, L - 0.2), { pal: 'dark', tone: 'mid', name: "벽을 덮은 기와지붕", pos: [X + x, 1.6, z], rot: [0, ry, 0] });
    const vg = asm('veranda', root, { title: "방장 건물의 마루", sub: "정원을 앉아서 바라보는 자리" });
    part(vg, box(W + 1, 0.5, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "베란다(나무 판)", pos: [X, 0.25, Z0 - 0.3] });
    part(vg, box(W + 1, 0.15, 0.4, 0.02), { pal: 'paper', tone: 'lo', name: "정원으로 내려가는 계단", pos: [X, 0.08, Z0 + 0.6] });
    const rg = asm('rocks', root, { title: `다섯 무리로 놓인 바위 ${M.RYO.rocks}개`, sub: `${M.RYO.groups.join(', ')}, 이끼 속에 놓임` });
    const paper = shadeMat('paper'), red = shadeMat('red');
    let seed = 21; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const rockGeo = r => { const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.75 + 0.45 * rnd(); p.setXYZ(i, p.getX(i) * k * 1.15, Math.max(p.getY(i), -0.1 * r) * k * 0.62, p.getZ(i) * k * 0.9); } g.computeVertexNormals(); return g; };
    const rocks = M.ROCKS.map(([x, z, r], j) => {
      part(rg, new THREE.CylinderGeometry(r * 1.35, r * 1.45, 0.05, 16), { pal: 'base', tone: 'lo', name: "바위 둘레의 이끼", pos: [X + x, 0.1, z] });
      const m = part(rg, rockGeo(r), { pal: 'paper', tone: 'mid', name: `바위 ${j + 1}`, pos: [X + x, 0.12, z], rot: [0, TAU * rnd(), 0] }); m.userData.home = null; return m;
    });
    const sgp = asm('sight', root, { title: "앉은 관람객과 시선", sub: "마루 어느 자리에서도 바위 하나 이상이 가려진다" });
    const eye = part(sgp, new THREE.SphereGeometry(0.22, 14, 10), { pal: 'blue', tone: 'hi', name: "마루에 앉은 관람객" }); eye.userData.home = null;
    const rays = M.ROCKS.map(() => { const r = rod(sgp, { r: 0.025, pal: 'blue', name: "시선" }); r.userData.home = null; return r; });
    let hid = [];
    const tgt = V();
    labels.push({ ...mark('', () => V(X - W / 2, 0.3, Z0 - 1.6), 'board'), text: () => `바위 ${M.RYO.rocks}개 중 ${M.RYO.rocks - hid.length}개가 보임` }, mark('veranda', () => V(X + W / 2 + 1.2, 0.6, Z0), 'axis'),
      mark('hidden', () => hid.length ? rocks[hid[0]].position.clone().add(V(0, 1.0, 0)) : null));
    ups.push(s => {
      const vx = M.viewX(M.U(s, 'ryoanji')); hid = M.hiddenFrom(vx);
      eye.position.set(X + vx, 0.75, Z0);
      rocks.forEach((m, j) => { const h = hid.includes(j); m.material = h ? red : paper; rays[j].visible = !h; if (!h) setRod(rays[j], eye.position, tgt.copy(m.position).setY(0.3)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
