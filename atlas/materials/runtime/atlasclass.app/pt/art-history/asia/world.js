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
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Terra" }); };

// ---------- local helpers ----------
function turntable(root, X, { r = 1.6, name = "Pedestal", z = 0 } = {}) {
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
function trail(parent, n, { pal = 'red', r = 0.035, name = "Caminho" } = {}) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const q = Array.from({ length: n + 1 }, () => V());
  m.draw = (f, u) => { m.visible = u > 0.004; if (!m.visible) return; for (let i = 0; i <= n; i++) f(u * i / n, q[i]); geo.update(q); };
  m.visible = false; return m;
}
// a lotus-bud or curving tower: a lathe of a convex profile, `sides` faces (4 for a square tower)
function tower(parent, { at = [0, 0, 0], r = 0.5, h = 2, sides = 4, bulge = 0.25, pal = 'paper', tone = 'mid', name = "Torre", ex = [0, 0.4, 0] } = {}) {
  const prof = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return new THREE.Vector2(Math.max(r * (1 - t) * (1 + bulge * Math.sin(Math.PI * t)), 0.001), h * t); });
  const m = part(parent, new THREE.LatheGeometry(prof, sides, Math.PI / 4), { pal, tone, name, pos: at, ex });
  part(parent, new THREE.SphereGeometry(r * 0.32, 16, 8).scale(1, 0.45, 1), { pal, tone, name: `${name}: disco de coroamento (amalaka)`, pos: [at[0], at[1] + h, at[2]], ex });
  return m;
}
const disc = (r, n = 40) => Array.from({ length: n }, (_, i) => [Math.cos(TAU * i / n) * r, Math.sin(TAU * i / n) * r]);
// an ellipse on a panel, centred (u, v), radius ru across and rv up (in panel fractions)
const oval = (u, v, ru, rv, n = 28, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 < TAU ? n - 1 : n); return [u + ru * Math.cos(a), v + rv * Math.sin(a)]; });
// a smooth closed (or open) line through [u, v] points
const sm = (pts, n = 48, closed = true) => new THREE.CatmullRomCurve3(pts.map(([u, v]) => V(u, v, 0)), closed, 'centripetal').getPoints(n).map(p => [p.x, p.y]);
// a shape painted on a panel: the outline [[u, v], …] cut from a sheet and laid a little off its face (a figure, a hill, a
// field of colour). smooth: round the outline through its points. Placed in the panel's frame, then handed to `parent`.
function blob(parent, pan, pts, { pal = 'base', tone = 'mid', name = "Área", lift = 0.03, d = 0.03, smooth: s = false, hole } = {}) {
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
function roof(parent, { at, w, d, h, ridge, pal = 'base', tone = 'mid', name = "Telhado", ex = [0, 0.4, 0], double = false, gap = 0.6 }) {
  const out = [part(parent, box(w, h * 0.08, d, 0.01), { pal, tone, name: `${name}: beirais`, pos: [at[0], at[1] + h * 0.04, at[2]], ex }),
    part(parent, hipGeo(w, d, h, ridge), { pal, tone, name, pos: [at[0], at[1] + h * 0.08, at[2]], ex })];
  if (double) out.push(...roof(parent, { at: [at[0], at[1] + h * gap, at[2]], w: w * 0.8, d: d * 0.72, h: h * 0.9, ridge: ridge === undefined ? undefined : ridge * 0.8, pal, tone, name: `${name}, nível superior`, ex: [ex[0], ex[1] + 0.3, ex[2]] }));
  return out;
}
// a solid of revolution from [[r, y], …] (bottom to top)
const lathe = (prof, seg = 40) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-3), y)), seg);
// a seated Buddha in meditation, s ≈ its height: crossed legs, robed body, head with the ushnisha, a hand raised or in the lap
function buddha(parent, { at = [0, 0, 0], s = 1, pal = 'paper', tone = 'mid', name = "Buda", mudra = 'abhaya', ex = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const o = (nm, e = ex) => ({ pal, tone, name: `${name}: ${nm}`, ex: e });
  part(g, new THREE.SphereGeometry(0.5 * s, 28, 14).scale(1, 0.3, 0.62), { ...o("pernas cruzadas na posição de lótus"), pos: [0, 0.13 * s, 0.06 * s] });
  part(g, cyl(0.26 * s, 0.5 * s, 24, 0.3 * s).scale(1, 1, 0.66), { ...o("corpo em um hábito de monge"), pos: [0, 0.42 * s, 0] });
  part(g, new THREE.SphereGeometry(0.3 * s, 24, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.32, 0.66), { ...o('shoulders'), pos: [0, 0.67 * s, 0] });
  part(g, cyl(0.06 * s, 0.08 * s, 12), { ...o("pescoço, com três dobras"), pos: [0, 0.74 * s, 0] });
  part(g, new THREE.SphereGeometry(0.13 * s, 22, 14).scale(0.92, 1.08, 1), { ...o('head'), pos: [0, 0.88 * s, 0.01 * s] });
  part(g, new THREE.SphereGeometry(0.075 * s, 16, 10), { ...o("ushnisha (a protuberância craniana da sabedoria)"), pos: [0, 1.0 * s, 0] });
  for (const sx of [-1, 1]) part(g, box(0.035 * s, 0.14 * s, 0.05 * s, 0.01), { ...o("lóbulos das orelhas alongados"), pos: [sx * 0.125 * s, 0.84 * s, 0] });
  const sh = 0.29 * s, y = 0.64 * s;
  for (const sx of [-1, 1]) {
    const el = [sx * 0.33 * s, 0.36 * s, 0.1 * s]; strut(g, [sx * sh, y, 0], el, 0.065 * s, { ...o('arm'), r2: 0.075 * s });
    const raise = mudra === 'abhaya' && sx < 0, hand = raise ? [sx * 0.3 * s, 0.6 * s, 0.26 * s] : mudra === 'dhyana' ? [sx * 0.07 * s, 0.24 * s, 0.24 * s] : [sx * 0.36 * s, 0.2 * s, 0.32 * s];
    strut(g, el, hand, 0.05 * s, o('forearm'));
    part(g, box(raise ? 0.09 * s : 0.11 * s, raise ? 0.13 * s : 0.04 * s, raise ? 0.03 * s : 0.09 * s, 0.01), { ...o(raise ? "mão direita erguida: “não temas” (abhaya)" : mudra === 'dhyana' ? "mãos no colo: meditação" : "mão no joelho, palma para fora: dádiva"), pos: hand });
  }
  return g;
}
// a standing figure in the round, s its height, facing +z (a disciple, a bodhisattva, a king, a guardian): a robe that
// flares to the feet, a body, a head; kind adds what tells them apart (crown, armour, bare chest and raised fist)
function standing(parent, { at = [0, 0, 0], s = 1, rotY = 0, pal = 'paper', tone = 'mid', name = "Figura", kind = 'monk', side = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.y = rotY; parent.add(g);
  const o = nm => ({ pal, tone, name: `${name}: ${nm}` });
  const wide = kind === 'guardian' || kind === 'king' ? 1.25 : 1;
  part(g, cyl(0.2 * s * wide, 0.52 * s, 20, 0.15 * s * wide).scale(1, 1, 0.75), { ...o(kind === 'guardian' ? "saia, solta ao vento" : 'robe'), pos: [0, 0.26 * s, 0] });
  part(g, cyl(0.15 * s * wide, 0.3 * s, 20, 0.18 * s * wide).scale(1, 1, 0.65), { ...o(kind === 'king' ? 'armour' : kind === 'guardian' ? "peito nu e musculoso" : "manto superior"), pos: [0, 0.67 * s, 0] });
  part(g, new THREE.SphereGeometry(0.085 * s, 18, 12).scale(0.95, 1.1, 1), { ...o('head'), pos: [0, 0.9 * s, 0] });
  if (kind === 'bodhisattva') part(g, cyl(0.06 * s, 0.12 * s, 12, 0.08 * s), { ...o('crown'), pos: [0, 1.02 * s, 0] });
  if (kind === 'king') { part(g, box(0.48 * s, 0.05 * s, 0.2 * s, 0.01), { ...o("ombreiras"), pos: [0, 0.8 * s, 0] }); part(g, cyl(0.05 * s, 0.1 * s, 12, 0.07 * s), { ...o('helmet'), pos: [0, 1.01 * s, 0] });
    part(g, new THREE.SphereGeometry(0.16 * s, 14, 8).scale(1.4, 0.45, 1), { ...o("demônio pisoteado"), pos: [0, 0.02 * s, 0.05 * s] }); }
  if (kind === 'guardian') strut(g, [-0.2 * s, 0.6 * s, 0.05 * s], [0.26 * s, 0.45 * s, 0.25 * s], 0.012 * s, { pal, name: `${name}: echarpe, esvoaçante` });
  // arms: monks and bodhisattvas hold them close; a king a hand on the hip; a guardian one fist raised, the other down
  for (const sx of [-1, 1]) {
    const shp = [sx * 0.16 * s * wide, 0.8 * s, 0], up = kind === 'guardian' && sx === side;
    const el = up ? [sx * 0.3 * s, 0.92 * s, 0.05 * s] : [sx * 0.2 * s * wide, 0.6 * s, 0.05 * s], hd = up ? [sx * 0.3 * s, 1.08 * s, 0.1 * s] : kind === 'king' && sx === side ? [sx * 0.1 * s, 0.52 * s, 0.1 * s] : [sx * 0.08 * s, 0.55 * s, 0.14 * s];
    strut(g, shp, el, 0.04 * s, o('arm')); strut(g, el, hd, 0.035 * s, o('forearm'));
    part(g, new THREE.SphereGeometry(0.035 * s * (up ? 1.4 : 1), 10, 8), { ...o(up ? "punho erguido" : 'hand'), pos: hd });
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
    part(root, cyl(0.1, Y0 - 0.2, 16), { pal: 'base', tone: 'lo', name: "Suporte de museu", pos: [ST.crown, 0.2 + (Y0 - 0.2) / 2, 0] });
    const bg = asm('band', g0, { title: "A faixa de cabeça", sub: "folha de ouro, perfurada e enfeitada com lantejoulas" });
    const dbl = m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; return m; };
    dbl(part(bg, new THREE.CylinderGeometry(R, R, BH, 64, 1, true), { pal: 'paper', tone: 'mid', name: "Faixa de cabeça de ouro", pos: [0, BH / 2, 0] }));
    for (const y of [0.02, BH - 0.02]) part(bg, new THREE.TorusGeometry(R, 0.018, 6, 64).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Borda perfurada da faixa", pos: [0, y, 0] });
    // spangles: small gold discs on twisted wire, all over band and uprights, so the crown trembled and glittered
    const spg = swarm(bg, cyl(0.045, 0.012, 12).rotateX(Math.PI / 2), 220, { pal: 'paper', tone: 'lo', name: "Lantejoula de ouro em arame trançado" });
    spg.begin();
    for (let i = 0; i < 40; i++) { const [x, z] = polar(TAU * i / 40 + 0.08, R + 0.03); spg.put(x, BH / 2, z); }
    const tg = asm('trees', g0, { title: `${M.CROWN.trees} hastes em forma de árvore`, sub: "três níveis de galhos, na frente e nos lados" });
    const ag = asm('antlers', g0, { title: `${M.CROWN.antlers} hastes em forma de chifres`, sub: "atrás" });
    const jg = asm('jades', g0, { title: "Jades em forma de vírgula (gogok)", sub: "pendurados nas hastes e na faixa" });
    const jadeGeo = new THREE.TorusGeometry(0.055, 0.032, 8, 12, Math.PI * 1.3);
    const jade = (p, x, y, z, a = 0) => part(p, jadeGeo, { pal: 'dark', tone: 'mid', name: "Jade em forma de vírgula (gogok)", pos: [x, y, z], rot: [0, a, 2.2], ex: [x * 0.4, 0, z * 0.4] });
    // a flat gold strip from (x0, y0) to (x1, y1) in an upright's own plane
    const strip = (p, x0, y0, x1, y1, w, pal, name) => { const L = Math.hypot(x1 - x0, y1 - y0); return part(p, box(w, L + w, 0.025, 0.008), { pal, tone: 'hi', name, pos: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rot: [0, 0, -Math.atan2(x1 - x0, y1 - y0)], ex: [0, 0.5, 0] }); };
    const bud = (p, x, y, pal, name) => part(p, cyl(0.07, 0.025, 16).rotateX(Math.PI / 2), { pal, tone: 'hi', name, pos: [x, y, 0], ex: [0, 0.5, 0] });
    // the trees: a stem with three tiers of branches angled up and turned straight, each ending in a bud (the 出 shape)
    const TH = H - BH - 0.05, tiers = [0.42, 0.95, 1.48];
    for (const a of [-1.05, 0, 1.05]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; tg.add(up);
      strip(up, 0, 0, 0, TH, 0.1, 'red', "Tronco da árvore ereto"); bud(up, 0, TH + 0.04, 'red', "Botão na ponta");
      for (const y of tiers) for (const sx of [-1, 1]) {
        strip(up, 0, y, sx * 0.24, y + 0.2, 0.07, 'red', "Galho da haste em forma de árvore"); strip(up, sx * 0.24, y + 0.2, sx * 0.26, y + 0.46, 0.07, 'red', "Galho da haste em forma de árvore");
        bud(up, sx * 0.26, y + 0.5, 'red', "Botão na ponta de um galho");
        spg.put(x + Math.cos(a) * sx * 0.27, BH + y + 0.08, z - Math.sin(a) * sx * 0.27);
      }
      for (const [k, y] of [[-1, 0.3], [1, 0.75], [-1, 1.25], [1, 1.7]]) jade(jg, x + Math.cos(a) * k * 0.13 + Math.sin(a) * 0.05, BH + y, z - Math.sin(a) * k * 0.13 + Math.cos(a) * 0.05, a);
    }
    // the antlers: a stem forking outward, tines up
    for (const a of [Math.PI - 0.6, Math.PI + 0.6]) {
      const [x, z] = polar(a, R + 0.02), up = new THREE.Group(); up.position.set(x, BH - 0.05, z); up.rotation.y = a; ag.add(up);
      const s = a < Math.PI ? 1 : -1;
      strip(up, 0, 0, s * 0.12, 1.2, 0.1, 'blue', "Haste em forma de chifre");
      for (const [y, L, k] of [[0.3, 0.42, 1], [0.6, 0.36, -1], [0.85, 0.38, 1], [1.05, 0.3, -1]]) { const x0 = s * 0.12 * y / 1.2; strip(up, x0, y, x0 + k * s * L * 0.55, y + L, 0.06, 'blue', "Ponta do chifre"); bud(up, x0 + k * s * L * 0.55, y + L + 0.02, 'blue', "Ponta de uma haste"); }
      jade(jg, x + Math.sin(a) * 0.06, BH + 0.5, z + Math.cos(a) * 0.06, a);
    }
    // jades round the band, and the two long pendants at each temple: chains of leaf spangles ending in a jade
    for (let i = 0; i < 14; i++) { const [x, z] = polar(TAU * i / 14 + 0.22, R + 0.05); jade(jg, x, BH * 0.45, z, TAU * i / 14); }
    for (const a of [-TAU / 4, TAU / 4]) for (const k of [-1, 1]) {
      const [x, z] = polar(a + k * 0.18, R + 0.05), n = 8;
      for (let j = 0; j < n; j++) part(bg, new THREE.SphereGeometry(0.05, 10, 8).scale(0.7, 1.3, 0.35), { pal: 'paper', tone: 'mid', name: "Pingente: uma corrente de lantejoulas em forma de folha", pos: [x, -0.08 - 0.15 * j, z], rot: [0, a, 0] });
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
    const dg = asm('dragons', root, { title: "Dragões entre nuvens", sub: "pintados em cobalto sob o vidrado" });
    const ig = asm('inscription', root, { title: "As inscrições", sub: `cada uma datada de ${M.VASES.year}` });
    // a band's rim: a thin ring standing proud of the glaze at height y
    const rim = (p, y, name = "Linha de borda entre faixas") => part(p, new THREE.TorusGeometry(radAt(y) + 0.008, 0.012, 6, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name, pos: [0, y, 0] });
    const pair = [-1, 1].map(sx => {
      const g0 = turntable(root, ST.vases + sx * 1.6, { r: 0.95 }), vg = asm(`vase${sx > 0 ? 'R' : 'L'}`, g0, { title: `Um dos Vasos David`, sub: `${work(204).medium} · cerca de ${M.VASES.cm} cm` });
      part(vg, lathe(prof, 56), { pal: 'paper', tone: 'mid', name: "Vaso de porcelana branca" });
      for (const y of [0.5, 0.64, 1.58, 1.92, 2.62]) rim(vg, y);
      // lotus panels round the foot, plantain leaves round the mouth: small pointed tabs
      for (let i = 0; i < 12; i++) { const a = TAU * i / 12, r = radAt(0.32) + 0.012; part(vg, new THREE.CircleGeometry(0.1, 3).scale(0.9, 1.5, 1), { pal: 'dark', tone: 'lo', name: "Painel de lótus em volta do pé", pos: [r * Math.sin(a), 0.3, r * Math.cos(a)], rot: [-0.25, a, Math.PI / 2] }); }
      for (let i = 0; i < 10; i++) { const a = TAU * i / 10 + 0.3, y = 2.92, r = radAt(y) + 0.012; part(vg, new THREE.CircleGeometry(0.07, 3).scale(0.8, 1.9, 1), { pal: 'dark', tone: 'lo', name: "Folha de bananeira em volta da boca", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0.35, a, Math.PI / 2] }); }
      // waves below, peony scroll above, phoenixes on the neck: low beads of cobalt
      for (const [y, n, nm] of [[0.56, 26, "Faixa de ondas"], [1.75, 22, "Rolo de peônias no ombro"], [2.32, 12, "Fênix entre nuvens, no pescoço"]]) for (let i = 0; i < n; i++) { const a = TAU * i / n, r = radAt(y) + 0.01; part(vg, new THREE.SphereGeometry(0.026, 8, 6).scale(1.6, 0.8, 0.5), { pal: 'dark', tone: 'faint', name: nm, pos: [r * Math.sin(a), y + 0.03 * Math.sin(5 * a), r * Math.cos(a)], rot: [0, a, 0] }); }
      // the handles: an elephant's head on each side of the neck, trunk curling down
      for (const hx of [-1, 1]) {
        const y = 2.48, r = radAt(y);
        part(vg, new THREE.SphereGeometry(0.1, 14, 10).scale(0.9, 1, 1.1), { pal: 'paper', tone: 'mid', name: "Alça: uma cabeça de elefante", pos: [hx * (r + 0.06), y, 0] });
        part(vg, new THREE.TorusGeometry(0.07, 0.025, 8, 14, Math.PI * 1.2), { pal: 'paper', tone: 'mid', name: "Tromba do elefante (antes segurava um anel)", pos: [hx * (r + 0.13), y - 0.08, 0], rot: [0, Math.PI / 2, hx > 0 ? -1.4 : 1.4] });
        for (const ez of [-1, 1]) part(vg, box(0.03, 0.12, 0.1, 0.01), { pal: 'paper', tone: 'mid', name: "Orelha do elefante", pos: [hx * (r + 0.02), y + 0.02, ez * 0.08] });
      }
      // the dragon: a body winding once and a half round the vase, rising and falling, head, legs and clouds
      const dgp = new THREE.Group(); dg.add(dgp);
      const y0 = 0.7, y1 = 1.5, pts = Array.from({ length: 60 }, (_, i) => { const t = i / 59, a = sx * (-1.1 + 1.45 * TAU * t), y = y0 + (y1 - y0) * (0.5 + 0.42 * Math.sin(3.4 * Math.PI * t)), r = radAt(y) + 0.025; return V(r * Math.sin(a), y, r * Math.cos(a)); });
      part(dgp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.06, 8).scale(1, 1, 1), { pal: 'blue', tone: 'hi', name: "Corpo do dragão, com escamas (pintura cobalto sob o esmalte)" });
      const hd = pts[59]; part(dgp, new THREE.SphereGeometry(0.09, 12, 10).scale(1.4, 1, 0.8), { pal: 'blue', tone: 'hi', name: "Cabeça do dragão, com chifres e mandíbulas abertas", pos: hd.toArray(), rot: [0, Math.atan2(hd.x, hd.z), 0] });
      for (const t of [0.18, 0.3, 0.62, 0.74]) { const p = pts[Math.round(59 * t)], n = V(p.x, 0, p.z).normalize(); strut(dgp, p.toArray(), p.clone().add(V(0, -0.14, 0)).addScaledVector(n, 0.02).toArray(), 0.022, { pal: 'blue', tone: 'hi', name: "Pata de quatro garras" }); }
      for (let i = 0; i < 9; i++) { const a = sx * (0.9 + TAU * i / 9), y = y0 + (i % 3) * 0.3 + 0.05, r = radAt(y) + 0.015; part(dgp, new THREE.SphereGeometry(0.06, 10, 6).scale(1.4, 0.7, 0.4), { pal: 'blue', tone: 'mid', name: "Nuvem", pos: [r * Math.sin(a), y, r * Math.cos(a)], rot: [0, a, 0] }); }
      // the inscription: a vertical panel on the neck, between the handles
      const igp = new THREE.Group(); ig.add(igp); const yi = 2.2, ri = radAt(yi) + 0.02;
      part(igp, box(0.17, 0.42, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "Painel da inscrição: o doador, o templo e a data", pos: [0, yi, ri] });
      return { g0, dgp, igp };
    });
    labels.push(mark("inscrição datada", () => V(ST.vases, 3.75, 1.0)), mark('dragon', () => V(ST.vases + 2.9, 1.3, 0), 'axis'));
    ups.push(s => {
      const a = 0.9 * Math.sin(M.turn(s, 'vases'));
      for (const p of pair) { p.g0.rotation.y = -Math.sign(p.g0.position.x - ST.vases) * a; for (const g of [p.dgp, p.igp]) { g.position.copy(p.g0.position); g.rotation.y = p.g0.rotation.y; } }
    });
  }

  // ---------- 8.1 Sin Sukju: a hanging scroll; the seated official as a triangle, his rank badge at its heart ----------
  {
    // the hanging scroll, about 167 × 109.5 cm: the sitter fills it, full length on a draped chair, turned a little to his
    // right; gauze hat with wings, green robe of office, belt, badge, hands joined in the sleeves, feet on a footstool, a mat
    const X = ST.sukju, pan = panel(root, { at: [X, 0.2, 0], w: 2.6, h: 4.0, frame: 0.08, pal: 'board', name: "Rolo vertical (tinta e cor sobre seda)" });
    part(root, cyl(0.05, 3.1, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Rolo do pergaminho suspenso", pos: [X, 0.16, 0.05] });
    const fg = asm('sitter', root, { title: "Sin Sukju, sentado", sub: "de corpo inteiro, em vestes oficiais, numa cadeira" });
    blob(fg, pan, [[0.1, 0.0], [0.9, 0.0], [0.86, 0.09], [0.14, 0.09]], { pal: 'base', name: "Esteira estampada (o piso)" });
    for (let k = 1; k < 8; k++) guide(fg, pan, [0.1 + 0.1 * k - 0.04, 0.005], [0.1 + 0.1 * k + 0.04, 0.085], { pal: 'dark', r: 0.008, name: "Padrão da esteira" });
    blob(fg, pan, [[0.2, 0.62], [0.26, 0.62], [0.27, 0.8], [0.21, 0.8]], { pal: 'base', name: "Encosto da cadeira, sob o tecido" }); blob(fg, pan, [[0.74, 0.62], [0.8, 0.62], [0.79, 0.8], [0.73, 0.8]], { pal: 'base', name: "Encosto da cadeira, sob o tecido" });
    blob(fg, pan, [[0.2, 0.1], [0.24, 0.1], [0.24, 0.32], [0.2, 0.32]], { pal: 'base', name: "Perna da cadeira" }); blob(fg, pan, [[0.76, 0.1], [0.8, 0.1], [0.8, 0.32], [0.76, 0.32]], { pal: 'base', name: "Perna da cadeira" });
    blob(fg, pan, [[0.34, 0.07], [0.66, 0.07], [0.64, 0.12], [0.36, 0.12]], { pal: 'base', name: "Apoio para os pés" });
    // the robe: shoulders, great sleeves, the skirt spreading to the feet
    blob(fg, pan, [[0.45, 0.745], [0.55, 0.745], [0.66, 0.71], [0.72, 0.64], [0.75, 0.52], [0.73, 0.4], [0.7, 0.34], [0.74, 0.25], [0.76, 0.13], [0.6, 0.12], [0.5, 0.13], [0.4, 0.12], [0.24, 0.13], [0.26, 0.25], [0.3, 0.34], [0.27, 0.4], [0.25, 0.52], [0.28, 0.64], [0.34, 0.71]], { pal: 'dark', tone: 'mid', name: "Túnica verde de ofício (dallyeong)", smooth: 64 });
    for (const [a, b] of [[[0.36, 0.14], [0.37, 0.38]], [[0.64, 0.14], [0.63, 0.38]], [[0.44, 0.14], [0.45, 0.36]], [[0.56, 0.14], [0.55, 0.36]]]) guide(fg, pan, a, b, { pal: 'ink', r: 0.008, name: "Prega da túnica" });
    blob(fg, pan, sm([[0.37, 0.43], [0.5, 0.4], [0.63, 0.43], [0.62, 0.48], [0.5, 0.46], [0.38, 0.48]], 32), { pal: 'dark', name: "Mangas se encontrando sobre as mãos", lift: 0.06 });
    blob(fg, pan, sm([[0.33, 0.53], [0.5, 0.505], [0.67, 0.53], [0.67, 0.555], [0.5, 0.53], [0.33, 0.555]], 32), { pal: 'ink', name: "Cinto de posto (rígido, afastado do corpo)", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.72], [0.53, 0.72], [0.5, 0.68]], { pal: 'paper', name: "Gola da túnica interna", lift: 0.06 });
    // the head: face, beard, the hat of black gauze with its two flat wings
    blob(fg, pan, oval(0.495, 0.8, 0.055, 0.052), { pal: 'paper', tone: 'mid', name: "Face", lift: 0.06 });
    blob(fg, pan, [[0.47, 0.765], [0.52, 0.765], [0.5, 0.735]], { pal: 'dark', name: "Barba", lift: 0.08 });
    blob(fg, pan, sm([[0.44, 0.84], [0.55, 0.84], [0.555, 0.875], [0.53, 0.885], [0.53, 0.925], [0.5, 0.94], [0.47, 0.925], [0.47, 0.885], [0.44, 0.875]], 40), { pal: 'ink', name: "Chapéu de gaze preta (samo)", lift: 0.06 });
    for (const sx of [-1, 1]) blob(fg, pan, oval(0.5 + sx * 0.12, 0.885, 0.07, 0.014), { pal: 'ink', name: "Asa do chapéu", lift: 0.06 });
    const bdg = asm('badge', root, { title: "O emblema de posto", sub: "um par de aves entre nuvens: o posto do retratado" });
    const badge = patch(bdg, pan, [0.43, 0.57, 0.57, 0.67], { pal: 'red', tone: 'hi', name: "Emblema de posto no peito", lift: 0.08 }); badge.userData.home = null;
    for (const sx of [-1, 1]) blob(bdg, pan, oval(0.5 + sx * 0.03, 0.62, 0.022, 0.012), { pal: 'paper', name: "Ave (um ganso ou um grou) no emblema", lift: 0.13 });
    const tg = asm('triangle', root, { title: "Um triângulo estável", sub: "chapéu no ápice, manto que se abre até o chão" });
    const T = [[0.5, 0.95], [0.2, 0.08], [0.8, 0.08]], tri = polyGuide(tg, pan, [...T, T[0]], { pal: 'blue', r: 0.03, name: "Triângulo da figura sentada", lift: 0.16 });
    const ax = guide(tg, pan, [0.5, 0.02], [0.5, 0.97], { pal: 'ink', r: 0.012, name: "Eixo central", lift: 0.16 });
    labels.push(mark("insígnia de posto", () => pan.P(0.78, 0.6, 0.3)), mark('hat', () => pan.P(0.75, 0.92, 0.2), 'axis'));
    ups.push(s => { const [a, b, c] = M.sukjuDraw(M.U(s, 'sukju')); tri.set(a); drawTo(ax, [0.5, 0.02], [0.5, 0.97], b); grow(badge, 0.6 + 0.4 * c); });
  }

  // ---------- 8.1 Korin's screens: two two-panel screens that fold; white plum left, red plum right, the stream between ----------
  {
    const X = ST.korin, pw = 1.6, ph = pw * 2 * M.KORIN.h / M.KORIN.w;
    const sg = asm('screens', root, { title: "Um par de biombos de dois painéis", sub: `cada um com ${M.KORIN.h} × ${M.KORIN.w} cm, folha de ouro sobre papel` });
    const pans = [0, 1, 2, 3].map(i => panel(sg, { at: [0, 0, 0], w: pw, h: ph, frame: 0.04, pal: 'base', name: `Painel do biombo ${i + 1} (folha de ouro)` }));
    // each painted thing's assembly rides in its panel's group, so it folds with the panel. The composition is drawn in
    // one coordinate across the pair (U 0–4, a panel each) and cut panel by panel, so a trunk or the stream runs across folds.
    const wg = asm('whiteplum', pans[0].group, { title: "Ameixeira branca, biombo da esquerda", sub: "um tronco velho, manchado por tarashikomi" });
    const rg = asm('redplum', pans[3].group, { title: "Ameixeira vermelha, biombo da direita", sub: "uma árvore jovem surgindo da borda superior" });
    const stg = asm('stream', pans[1].group, { title: "O riacho", sub: "folha de prata, hoje escurecida, em faixas sinuosas" });
    const stg2 = asm('streamR', pans[2].group, { title: "O riacho, margem direita", sub: "alargando-se à medida que vem em nossa direção" });
    const G = [wg, stg, stg2, rg];
    const across = (poly, o, only) => pans.forEach((p, i) => { if (only && !only.includes(i)) return; const c = clipX(poly, i, i + 1); if (c.length > 2) blob(G[i], p, c.map(([U, v]) => [U - i, v]), o); });
    const lineAcross = (pts, o) => pts.slice(1).forEach((b, k) => { const a = pts[k], i = Math.min(Math.floor((a[0] + b[0]) / 2), 3); guide(G[i], pans[i], [a[0] - i, a[1]], [b[0] - i, b[1]], o); });
    // the stream: narrow where it rises at the top between the screens, swelling, then spreading wide along the bottom
    const stream = sm([[1.9, 1.0], [2.12, 1.0], [2.2, 0.86], [2.1, 0.7], [2.18, 0.52], [2.5, 0.36], [2.9, 0.16], [3.05, 0.0], [1.0, 0.0], [1.2, 0.18], [1.55, 0.34], [1.72, 0.52], [1.62, 0.7], [1.78, 0.86]], 80);
    across(stream, { pal: 'blue', tone: 'mid', name: "Riacho (folha de prata, oxidada)" });
    // its swirling bands: curved lines drawn in the dark silver
    for (const [y, k] of [[0.9, 0.08], [0.75, 0.1], [0.6, 0.16], [0.45, 0.26], [0.3, 0.4], [0.16, 0.55], [0.05, 0.75]]) lineAcross(sm(Array.from({ length: 7 }, (_, j) => [2.0 + (j / 6 - 0.5) * 2 * k * 1.6 + 0.05 * Math.sin(9 * y), y + 0.035 * Math.sin(j * 1.7 + y * 9)]), 24, false), { pal: 'paper', r: 0.012, name: "Redemoinho na água", lift: 0.08 });
    // the old white plum: the trunk climbs from the bottom left and leaves the top; a branch dips back down toward the stream
    const trunkW = sm([[0.0, 0.0], [0.34, 0.0], [0.3, 0.2], [0.36, 0.42], [0.26, 0.62], [0.18, 0.78], [0.28, 1.0], [0.08, 1.0], [0.04, 0.78], [0.12, 0.6], [0.16, 0.42], [0.08, 0.2], [0.0, 0.12]], 60);
    across(trunkW, { pal: 'dark', name: "Tronco da ameixeira branca (tarashikomi: tinta pingada na cor ainda úmida)" }, [0]);
    const brW = [[0.24, 1.0], [0.5, 0.92], [0.78, 0.76], [1.02, 0.6], [1.2, 0.5], [1.36, 0.46]];
    brW.slice(1).forEach((b, k) => { const a = brW[k], t = 0.035 * (1 - k / 6); across([[a[0], a[1] - t], [b[0], b[1] - t * 0.8], [b[0], b[1] + t * 0.8], [a[0], a[1] + t]], { pal: 'dark', name: "Galho da ameixeira branca" }, [0, 1]); });
    // the mottling: pale pools left as the ink dried
    for (const [u, v, r] of [[0.18, 0.15, 0.04], [0.22, 0.4, 0.035], [0.16, 0.7, 0.03], [0.14, 0.88, 0.03]]) blob(wg, pans[0], oval(u, v, r, r * 0.6), { pal: 'base', name: "Poça de tarashikomi", lift: 0.07 });
    const blossoms = (g, p, pts, pal, name) => pts.forEach(([u, v]) => blob(g, p, oval(u, v, 0.022, 0.014, 10), { pal, tone: 'hi', name, lift: 0.08 }));
    blossoms(wg, pans[0], [[0.42, 0.95], [0.6, 0.86], [0.7, 0.82], [0.86, 0.7], [0.94, 0.66], [0.32, 0.68], [0.4, 0.5], [0.5, 0.88]], 'paper', "Flor branca");
    blossoms(stg, pans[1], [[0.06, 0.6], [0.2, 0.5], [0.3, 0.44], [0.36, 0.5]], 'paper', "Flor branca");
    // the young red plum: a straight trunk up from the bottom right, out of the top; a branch bends back over the stream, shoots straight up
    const trunkR = sm([[3.5, 0.0], [3.66, 0.0], [3.6, 0.3], [3.66, 0.6], [3.6, 0.82], [3.66, 1.0], [3.54, 1.0], [3.5, 0.82], [3.54, 0.6], [3.48, 0.3]], 50);
    across(trunkR, { pal: 'dark', name: "Tronco da ameixeira vermelha" }, [3]);
    const brR = [[3.54, 0.66], [3.3, 0.76], [3.06, 0.74], [2.84, 0.66], [2.68, 0.58]];
    brR.slice(1).forEach((b, k) => { const a = brR[k], t = 0.028 * (1 - k / 5); across([[b[0], b[1] - t * 0.8], [a[0], a[1] - t], [a[0], a[1] + t], [b[0], b[1] + t * 0.8]], { pal: 'dark', name: "Galho da ameixeira vermelha" }, [2, 3]); });
    for (const [U, v, L] of [[3.36, 0.74, 0.18], [3.12, 0.75, 0.14], [2.9, 0.68, 0.16], [3.58, 0.4, 0.12]]) { const i = Math.floor(U); guide(i === 3 ? rg : stg2, pans[i], [U - i, v], [U - i + 0.01, v + L], { pal: 'dark', r: 0.012, name: "Broto jovem, reto para cima" }); }
    blossoms(rg, pans[3], [[0.3, 0.76], [0.42, 0.9], [0.56, 0.72], [0.66, 0.5], [0.4, 0.62], [0.12, 0.86], [0.6, 0.94], [0.22, 0.7]], 'red', "Flor vermelha");
    blossoms(stg2, pans[2], [[0.86, 0.72], [0.74, 0.66], [0.94, 0.86]], 'red', "Flor vermelha");
    labels.push(mark("ameixeira vermelha", () => pans[3].P(0.5, 1.08, 0.2)), mark("ameixeira branca", () => pans[0].P(0.5, 1.08, 0.2)), mark('stream', () => pans[1].P(1, 1.08, 0.2), 'axis'));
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
    const X = ST.wave, w = 4.6, pan = panel(root, { at: [X, 0.3, 0], w, h: w * M.WAVE.h / M.WAVE.w, frame: 0.08, pal: 'board', name: "A estampa (oban, paisagem)" });
    const wg = asm('wave', root, { title: "A grande onda", sub: "sua crista se quebrando em garras sobre os barcos" });
    const sea = [[0, 0.3], [0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69],
      [0.565, 0.72], [0.535, 0.79], [0.49, 0.81], [0.44, 0.76], [0.4, 0.64], [0.375, 0.5], [0.375, 0.38], [0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3],
      [0.6, 0.2], [0.7, 0.19], [0.79, 0.28], [0.87, 0.38], [0.94, 0.42], [1, 0.38]];
    blob(wg, pan, [[0, 0], ...sm(sea, 140, false), [1, 0]], { pal: 'dark', name: "O mar: azul-da-prússia, mais escuro por dentro da onda" });
    // the foam along its crest and lip
    blob(wg, pan, sm([[0.13, 0.7], [0.24, 0.835], [0.35, 0.925], [0.46, 0.95], [0.55, 0.915], [0.62, 0.82], [0.6, 0.79], [0.54, 0.87], [0.45, 0.91], [0.35, 0.88], [0.24, 0.8], [0.15, 0.68]], 60), { pal: 'paper', tone: 'hi', name: "Espuma ao longo da crista", lift: 0.08 });
    // the claws: fingers of foam hanging from the lip
    for (let k = 0; k < 9; k++) { const u = 0.5 + 0.016 * k, v = 0.83 - 0.025 * Math.abs(k - 5); blob(wg, pan, [[u, v], [u + 0.018, v + 0.01], [u + 0.012, v - 0.06 - 0.015 * (k % 3)]], { pal: 'paper', tone: 'hi', name: "Garra de espuma", lift: 0.09 }); }
    // spray: flecks of foam falling, which read as snow over Fuji
    let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 22; k++) { const u = 0.52 + 0.2 * rnd(), v = 0.42 + 0.3 * rnd(); blob(wg, pan, oval(u, v, 0.006, 0.009, 6), { pal: 'paper', tone: 'lo', name: "Respingo de borrifo", lift: 0.1 }); }
    const big = polyGuide(wg, pan, [[0.05, 0.52], [0.13, 0.7], [0.23, 0.84], [0.34, 0.93], [0.45, 0.955], [0.54, 0.92], [0.6, 0.85], [0.635, 0.76], [0.6, 0.69], [0.565, 0.72]], { pal: 'red', r: 0.045, name: "Curva da grande onda", lift: 0.14 });
    const small = polyGuide(wg, pan, [[0.41, 0.29], [0.47, 0.27], [0.515, 0.36], [0.55, 0.3], [0.6, 0.2]], { pal: 'red', r: 0.03, name: "Onda em primeiro plano (ecoando o cone do Fuji)", lift: 0.14 });
    blob(wg, pan, sm([[0.47, 0.3], [0.515, 0.375], [0.535, 0.33], [0.505, 0.33]], 20), { pal: 'paper', tone: 'hi', name: "Espuma na onda pequena", lift: 0.08 });
    const fg = asm('fuji', root, { title: "Monte Fuji", sub: "pequeno e imóvel, emoldurado pela onda" });
    blob(fg, pan, [[0.58, 0.2], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.76, 0.2]], { pal: 'blue', name: "Monte Fuji", lift: 0.02 });
    blob(fg, pan, [[0.627, 0.3], [0.645, 0.335], [0.668, 0.355], [0.69, 0.335], [0.71, 0.3], [0.69, 0.31], [0.675, 0.29], [0.66, 0.31], [0.64, 0.29]], { pal: 'paper', tone: 'hi', name: "Cume nevado", lift: 0.05 });
    // three boats, long and pale, rowers bent low (a row of dark heads), riding the slopes of the waves
    const bg = asm('boats', root, { title: "Três barcos", sub: "barcos de carga rápidos (oshiokuri-bune), com os remadores curvados" });
    for (const [u0, v0, u1, v1] of [[0.06, 0.26, 0.34, 0.4], [0.33, 0.1, 0.6, 0.16], [0.66, 0.36, 0.96, 0.27]]) {
      const n = [-(v1 - v0) * 0.25, (u1 - u0) * 0.25], L = Math.hypot(...n), k = 0.03 / L;
      blob(bg, pan, [[u0, v0], [u1, v1], [u1 + n[0] * k, v1 + n[1] * k * 1.3], [u0 + n[0] * k, v0 + n[1] * k * 1.3]], { pal: 'base', name: "Barco (oshiokuri-bune)", lift: 0.05 });
      for (let j = 1; j < 8; j++) { const t = j / 8; blob(bg, pan, oval(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t + 0.045, 0.008, 0.012, 8), { pal: 'ink', name: "Remador, curvado para baixo", lift: 0.09 }); }
    }
    // the sky darkening at the top, a cloud behind Fuji, the cartouche and signature at top left
    blob(root, pan, [[0, 0.9], [1, 0.9], [1, 1], [0, 1]], { pal: 'base', tone: 'faint', name: "Céu, mais escuro em direção ao topo", lift: 0 });
    blob(root, pan, sm([[0.66, 0.42], [0.76, 0.46], [0.88, 0.45], [0.82, 0.42]], 24), { pal: 'base', tone: 'lo', name: "Nuvem", lift: 0.01 });
    blob(root, pan, [[0.02, 0.83], [0.1, 0.83], [0.1, 0.97], [0.02, 0.97]], { pal: 'base', name: "Cartela do título: Trinta e seis vistas do monte Fuji", lift: 0.04 });
    blob(root, pan, [[0.11, 0.86], [0.135, 0.86], [0.135, 0.97], [0.11, 0.97]], { pal: 'base', name: "Assinatura: Hokusai aratame Iitsu hitsu", lift: 0.04 });
    labels.push(mark("a onda", () => pan.P(0.3, 1.05, 0.2)), mark("Fuji", () => pan.P(0.8, 0.3, 0.2), 'axis'), mark('boats', () => pan.P(0.2, 0.18, 0.2), 'axis'));
    ups.push(s => { const t = M.waveDraw(M.U(s, 'wave')); big.set(t); small.set(smooth(0.6, 1, t)); });
  }

  // ---------- 8.2 Sanchi: the stupa, its railing and four gateways; a pilgrim walking once round, clockwise ----------
  {
    // 1 unit = 8 m: the drum terrace (medhi) 36.6 m across with its own railing and a double stair on the south; the dome
    // (anda) rising to about 16.5 m with the harmika and three parasols; the ground railing (vedika) round the path,
    // opened at the four cardinal points, each opening fronted by a gateway (torana) about 8.5 m high
    const X = ST.sanchi, K = 8, Rm = M.SANCHI.d / 2 / K, Hm = 0.42, Rd = Rm - 0.2, Kd = 0.6, Rr = Rm + 0.62, Rw = Rm + 0.32;
    ground(root, { at: [X, 0, 0], w: 8.4, d: 8.4, name: "O topo da colina em Sanchi" });
    const sg = asm('stupa', root, { title: "A Grande Stupa", sub: `${M.SANCHI.d} m de diâmetro, ${M.SANCHI.h} m de altura` });
    part(sg, cyl(Rm, Hm, 64), { pal: 'paper', tone: 'mid', name: "Grande Stupa: terraço do tambor (medhi), um caminho superior", pos: [X, Hm / 2, 0] });
    part(sg, new THREE.SphereGeometry(Rd, 64, 24, 0, TAU, 0, Math.PI / 2).scale(1, Kd, 1), { pal: 'paper', tone: 'mid', name: "Grande Stupa: domo (anda), maciço, sobre relíquias", pos: [X, Hm, 0], ex: [0, 0.3, 0] });
    const yt = Hm + Rd * Kd;
    part(sg, box(0.5, 0.06, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: "Grande Stupa: base da harmika", pos: [X, yt + 0.03, 0], ex: [0, 0.6, 0] });
    for (const [x, z, w, d] of [[0, 0.22, 0.5, 0.05], [0, -0.22, 0.5, 0.05], [0.22, 0, 0.05, 0.4], [-0.22, 0, 0.05, 0.4]]) part(sg, box(w, 0.18, d, 0.01), { pal: 'paper', tone: 'mid', name: "Grande Stupa: balaustrada no topo (harmika)", pos: [X + x, yt + 0.15, z], ex: [0, 0.6, 0] });
    part(sg, cyl(0.025, 0.55, 8), { pal: 'dark', tone: 'mid', name: "Grande Stupa: mastro (yasti)", pos: [X, yt + 0.3, 0], ex: [0, 0.8, 0] });
    [0.24, 0.19, 0.14].forEach((r, i) => part(sg, cyl(r, 0.025, 28, r * 0.8), { pal: 'paper', tone: 'mid', name: "Grande Stupa: guarda-sóis (chattra), três", pos: [X, yt + 0.28 + 0.12 * i, 0], ex: [0, 0.8, 0] }));
    // the double stair on the south side of the terrace, and the terrace's own railing
    for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) part(sg, box(0.5, (k + 1) * Hm / 5, 0.12, 0.005), { pal: 'paper', tone: 'lo', name: "Escada dupla até o terraço (sul)", pos: [X + sx * (0.32 + 0.1 * k), (k + 1) * Hm / 10, Rm + 0.05] });
    const posts = swarm(sg, box(0.035, 0.16, 0.035, 0.005), 200, { pal: 'paper', tone: 'lo', name: "Poste da balaustrada do terraço" });
    posts.begin(); for (let i = 0; i < 90; i++) { const a = TAU * i / 90; posts.put(X + (Rm - 0.05) * Math.sin(a), Hm + 0.08, -(Rm - 0.05) * Math.cos(a)); }
    part(sg, new THREE.TorusGeometry(Rm - 0.05, 0.02, 6, 96).rotateX(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "Balaustrada do terraço, corrimão superior", pos: [X, Hm + 0.16, 0] });
    // the ground railing: posts, three lens-shaped crossbars (suchi), a rounded coping; opened at the four gates
    const vg = asm('railing', root, { title: "A balaustrada (vedika)", sub: "cercando o caminho em volta da cúpula" });
    const gap = 0.24, VH = 3.2 / K;
    for (let q = 0; q < 4; q++) {
      const a0 = TAU * q / 4 + gap, len = TAU / 4 - 2 * gap;
      for (const [y, r] of [[VH * 0.3, 0.02], [VH * 0.5, 0.02], [VH * 0.7, 0.02], [VH, 0.04]]) {
        const m = part(vg, new THREE.TorusGeometry(Rr, r, 6, 40, len).rotateX(Math.PI / 2), { pal: 'paper', tone: r > 0.03 ? 'mid' : 'lo', name: r > 0.03 ? "Capeamento da balaustrada" : "Travessa da balaustrada (suchi)", pos: [X, y, 0] });
        m.rotation.y = Math.PI / 2 - a0;   // the torus arc starts on +x (bearing 90°); turn it to begin at bearing a0
      }
      for (let i = 0; i <= 14; i++) { const a = a0 + len * i / 14; posts.put(X + Rr * Math.sin(a), VH / 2, -Rr * Math.cos(a), 1.3, VH / 0.16); }
    }
    posts.end();
    const tg = asm('gates', root, { title: `${M.SANCHI.gates} portais (toranas)`, sub: "nos pontos cardeais, esculpidos com as vidas do Buda" });
    const TH = 8.5 / K;
    for (let i = 0; i < 4; i++) {
      const a = TAU * i / 4, g = new THREE.Group(); g.position.set(X + (Rr + 0.18) * Math.sin(a), 0, -(Rr + 0.18) * Math.cos(a)); g.rotation.y = -a; tg.add(g);
      const o = (name, ex = [0, 0, 0]) => ({ pal: 'blue', tone: 'mid', name, ex });
      for (const sx of [-1, 1]) {
        part(g, box(0.08, TH * 0.56, 0.08, 0.01), { ...o("Pilar do portal, esculpido em painéis"), pos: [sx * 0.26, TH * 0.28, 0] });
        part(g, box(0.13, 0.08, 0.11, 0.01), { ...o("Capitel: quatro elefantes (ou leões, ou anões)"), pos: [sx * 0.26, TH * 0.6, 0] });
        strut(g, [sx * 0.31, TH * 0.56, 0.02], [sx * 0.44, TH * 0.68, 0.02], 0.018, o("Figura de mísula: uma yakshi sob uma árvore"));
        part(g, box(0.06, TH * 0.32, 0.06, 0.01), { ...o("Montante entre as travessas"), pos: [sx * 0.26, TH * 0.8, 0] });
        part(g, new THREE.SphereGeometry(0.035, 10, 8), { ...o("Triratna, as três joias", [0, 0.4, 0]), pos: [sx * 0.26, TH + 0.04, 0] });
      }
      // three architraves, a little curved, their ends rolled into spirals, small uprights between them
      for (let k = 0; k < 3; k++) {
        const y = TH * (0.66 + 0.15 * k), L = 0.92;
        const bar = part(g, new THREE.TorusGeometry(4, 0.035, 6, 24, L / 4).rotateZ(Math.PI / 2 - L / 8), { ...o("Travessa (arquitrave), esculpida com as vidas do Buda", [0, 0.25 * (k + 1), 0]), pos: [0, y - 4 + 0.035, 0] });
        bar.scale.z = 1.2;
        for (const sx of [-1, 1]) part(g, cyl(0.05, 0.05, 14).rotateX(Math.PI / 2), { ...o("Ponta em espiral da travessa", [0, 0.25 * (k + 1), 0]), pos: [sx * L / 2, y + 0.005, 0] });
        if (k < 2) for (const x of [-0.13, 0, 0.13]) part(g, box(0.03, TH * 0.1, 0.04, 0.005), { ...o("Pequeno montante entre travessas"), pos: [x, y + TH * 0.075, 0] });
      }
      part(g, new THREE.TorusGeometry(0.06, 0.015, 6, 20), { ...o("Roda da lei (dharmachakra)", [0, 0.9, 0]), pos: [0, TH + 0.08, 0] });
    }
    const pg = asm('pilgrim', root, { title: "Um peregrino dando a volta", sub: "no sentido horário, com a stupa sempre à direita (pradakshina)" });
    const pil = part(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "Peregrino" }); pil.userData.home = null;
    const at = (b, v) => v.set(X + Rw * Math.sin(b * Math.PI / 180), 0.05, -Rw * Math.cos(b * Math.PI / 180));
    const tr = trail(pg, 120, { r: 0.03, name: "O caminho percorrido até agora" });
    labels.push(mark("Portal leste", () => V(X + Rr + 0.6, 1.5, 0), 'axis'), mark('N', () => V(X, 0.2, -4.3), 'axis'), mark('pilgrim', () => pil.position.clone().add(V(0, 0.45, 0))), mark("domo (anda)", () => V(X - 1.0, yt + 0.4, 0), 'axis'));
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
    ground(root, { at: [X, 0, Z0 + 1.6], w: 14.5, d: WD + 5.5, name: "Piso da cova 1" });
    const ag = asm('army', root, { title: "O exército na cova 1", sub: `cerca de ${M.n0(M.ARMY.pit1)} figuras estimadas nesta cova, voltadas para o leste` });
    const nonIdx = gs => mergeGeometries(gs.map(g => g.index ? g.toNonIndexed() : g));
    const figGeo = nonIdx([cyl(0.075, 0.2, 10).translate(0, 0.12, 0), cyl(0.11, 0.16, 10, 0.095).translate(0, 0.28, 0), cyl(0.09, 0.12, 10, 0.1).translate(0, 0.41, 0),
      new THREE.SphereGeometry(0.045, 10, 8).translate(0, 0.515, 0), new THREE.SphereGeometry(0.018, 6, 4).translate(0, 0.56, -0.025), new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10).translate(0, 0.01, 0)]);
    const figs = swarm(ag, figGeo, 1600, { pal: 'base', tone: 'lo', name: "Soldado de terracota, em tamanho natural" });
    const horseGeo = nonIdx([cyl(0.06, 0.24, 10).rotateZ(Math.PI / 2).translate(0, 0.24, 0), cyl(0.03, 0.16, 8).rotateZ(-0.7).translate(0.15, 0.32, 0), new THREE.SphereGeometry(0.035, 8, 6).scale(1.6, 1, 1).translate(0.22, 0.38, 0),
      ...[[-0.08, -0.03], [-0.08, 0.03], [0.08, -0.03], [0.08, 0.03]].map(([x, z]) => cyl(0.016, 0.2, 6).translate(x, 0.1, z))]);
    const horses = swarm(ag, horseGeo, 60, { pal: 'base', tone: 'lo', name: "Cavalo de terracota de uma parelha de carro" });
    const cars = swarm(ag, cyl(0.16, 0.04, 16), 20, { pal: 'paper', tone: 'faint', name: "Vestígio de um carro de madeira (perecido)" });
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
    for (let j = 1; j < NC; j++) part(ag, box(x1 - x0, 0.42, 0.14, 0.02), { pal: 'paper', tone: 'lo', name: "Parede divisória de taipa", pos: [(x0 + x1) / 2, 0.21, Z0 - WD / 2 + pc * j] });
    for (const s of [-1, 1]) part(ag, box(x1 - x0 + 1.6, 0.6, 0.1, 0.02), { pal: 'base', tone: 'faint', name: "Lado da vala", pos: [(x0 + x1) / 2 + 0.8, 0.3, Z0 + s * (WD / 2 + 0.08)] });
    // the soldier: the six parts of model.js, each a group that drops into place
    const sgp = asm('soldier', root, { title: "Um soldado, montado com peças", sub: `em tamanho natural, cerca de ${M.ARMY.m} m: peças feitas em molde, rosto finalizado à mão` });
    const SX = X + 2.4, SZ = 3.0, groups = M.PARTS.map(() => { const g = new THREE.Group(); sgp.add(g); return g; });
    const p = (i, geo, pos, name, rot) => part(groups[i], geo, { pal: 'red', tone: 'hi', name: `${M.PARTS[i]}: ${name}`, pos, rot });
    p(0, box(0.75, 0.1, 0.6, 0.02), [0, 0.05, 0], "plinto quadrado");
    for (const sx of [-1, 1]) p(0, box(0.15, 0.08, 0.3, 0.03), [sx * 0.13, 0.14, 0.04], "sapato de ponta quadrada");
    for (const sx of [-1, 1]) { p(1, cyl(0.085, 0.46, 14, 0.095), [sx * 0.13, 0.41, 0], "perna, maciça, sustentando o peso"); for (const y of [0.3, 0.42, 0.54]) p(1, new THREE.TorusGeometry(0.09, 0.012, 6, 16).rotateX(Math.PI / 2), [sx * 0.13, y, 0], "faixa enrolada na canela"); }
    p(2, cyl(0.34, 0.5, 24, 0.29).scale(1, 1, 0.8), [0, 0.86, 0], "túnica até os joelhos");
    p(2, box(0.62, 0.62, 0.42, 0.08), [0, 1.42, 0], "armadura de pequenas placas");
    p(2, new THREE.TorusGeometry(0.3, 0.025, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.75), [0, 1.12, 0], 'belt');
    p(2, new THREE.TorusGeometry(0.12, 0.04, 8, 18).rotateX(Math.PI / 2), [0, 1.74, 0], "echarpe no pescoço");
    const studs = swarm(groups[2], new THREE.SphereGeometry(0.022, 6, 4), 30, { pal: 'red', tone: 'mid', name: `${M.PARTS[2]}: rebites das placas da armadura` });
    studs.begin(); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) studs.put(-0.22 + 0.11 * c, 1.18 + 0.11 * r, 0.215); studs.end();
    for (const sx of [-1, 1]) {
      const sh = [sx * 0.36, 1.62, 0], el = [sx * 0.43, 1.22, 0.06], hd = sx < 0 ? [sx * 0.26, 1.18, 0.4] : [sx * 0.45, 0.88, 0.12];
      p(3, box(0.22, 0.1, 0.32, 0.03), [sx * 0.38, 1.68, 0], "ombreira", [0, 0, sx * 0.45]);
      strut(groups[3], sh, el, 0.085, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}: braço, em uma manga larga`, r2: 0.1 });
      strut(groups[3], el, hd, 0.07, { pal: 'red', tone: 'hi', name: `${M.PARTS[3]}: antebraço` });
      p(4, new THREE.SphereGeometry(0.075, 12, 10), hd, sx < 0 ? "punho, fechado em volta de uma lança perdida" : "mão, aberta");
    }
    p(5, cyl(0.07, 0.14, 12), [0, 1.82, 0], 'neck');
    p(5, new THREE.SphereGeometry(0.17, 20, 14).scale(0.9, 1.05, 1), [0, 2.0, 0], "cabeça, com o rosto acabado à mão");
    p(5, new THREE.SphereGeometry(0.07, 12, 10), [-0.08, 2.17, -0.04], "coque, no lado direito da cabeça");
    p(5, box(0.03, 0.06, 0.05, 0.01), [0, 1.99, 0.16], 'nose'); p(5, box(0.12, 0.02, 0.03, 0.005), [0, 1.93, 0.15], 'moustache');
    for (const sx of [-1, 1]) p(5, box(0.03, 0.08, 0.05, 0.01), [sx * 0.155, 2.0, 0], 'ear');
    groups.forEach(g => { g.position.set(SX, 0, SZ); });
    labels.push(mark("um soldado, peça por peça", () => V(SX + 1.4, 2.9, SZ)), mark("cova 1", () => V(X - 6.4, 0.9, Z0 - WD / 2), 'axis'), mark("leste →", () => V(X + 6.4, 0.5, Z0), 'axis'), mark('vanguard', () => V(xv + 0.3, 0.9, Z0 + WD / 2 + 0.3), 'axis'));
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
    const X = ST.dai, k = 5 / M.DAI.cm, top = panel(root, { at: [X, 0.2 + 3.35, 0], w: 92 * k, h: 1.65, frame: 0, pal: 'board', name: "Estandarte, travessa (céu)" });
    const low = panel(root, { at: [X, 0.2, 0], w: 47.7 * k, h: 3.35, frame: 0, pal: 'board', name: "Estandarte, painel longo" });
    part(root, cyl(0.03, 92 * k + 0.2, 10).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Vara do cordão pendente", pos: [X, 5.22, 0.02] });
    for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) strut(root, [X + sx * (46 * k - 0.06 - 0.06 * j), 3.56, 0.03], [X + sx * (46 * k - 0.06 - 0.06 * j), 3.0 - 0.06 * j, 0.03], 0.012, { pal: 'dark', name: "Borla pendurada na travessa" });
    for (let j = 0; j < 4; j++) strut(root, [X - 0.18 + 0.12 * j, 0.22, 0.03], [X - 0.18 + 0.12 * j, 0.02, 0.03], 0.012, { pal: 'dark', name: "Borla no pé" });
    const hg = asm('heaven', root, { title: "Céu", sub: "o sol com um corvo, a lua com um sapo, uma divindade com corpo de serpente" });
    const ar = top.h / top.w;   // to draw circles on the crossbar
    blob(hg, top, oval(0.84, 0.8, 0.075, 0.075 / ar), { pal: 'base', name: "Sol" }); blob(hg, top, oval(0.84, 0.8, 0.03, 0.04 / ar, 10), { pal: 'ink', name: "Corvo no sol", lift: 0.06 });
    // the fusang tree under the sun, its branches carrying eight more suns
    polyGuide(hg, top, sm([[0.74, 0.1], [0.8, 0.3], [0.76, 0.48], [0.86, 0.62], [0.92, 0.7]], 20, false), { pal: 'dark', r: 0.015, name: "Árvore Fusang" }).set(1);
    for (const [u, v] of [[0.71, 0.22], [0.86, 0.3], [0.7, 0.42], [0.88, 0.5], [0.78, 0.58], [0.93, 0.4], [0.66, 0.32], [0.82, 0.18]]) blob(hg, top, oval(u, v, 0.022, 0.022 / ar, 10), { pal: 'base', name: "Um dos oito sóis menores" });
    blob(hg, top, [...oval(0.16, 0.8, 0.07, 0.07 / ar, 16, -1.6, 1.6), ...oval(0.185, 0.8, 0.05, 0.06 / ar, 14, 1.4, -1.4)], { pal: 'base', name: "Lua crescente" });
    blob(hg, top, oval(0.15, 0.8, 0.022, 0.03 / ar, 10), { pal: 'ink', name: "Sapo (e uma lebre) na lua", lift: 0.06 });
    blob(hg, top, sm([[0.2, 0.42], [0.26, 0.5], [0.24, 0.66], [0.2, 0.62], [0.16, 0.5]], 20), { pal: 'dark', name: "Uma mulher (Chang’e) alcançando a lua, na asa de um dragão" });
    blob(hg, top, sm([[0.47, 0.82], [0.53, 0.82], [0.535, 0.95], [0.5, 0.98], [0.465, 0.95]], 20), { pal: 'dark', name: "Divindade do céu, com cabeça humana" });
    polyGuide(hg, top, sm([[0.5, 0.82], [0.56, 0.7], [0.5, 0.6], [0.42, 0.66], [0.44, 0.78], [0.38, 0.84]], 30, false), { pal: 'dark', r: 0.03, name: "O corpo de serpente da divindade, enrolado" }).set(1);
    for (const sx of [-1, 1]) polyGuide(hg, top, sm([[0.5 + sx * 0.08, 0.3], [0.5 + sx * 0.18, 0.42], [0.5 + sx * 0.3, 0.3], [0.5 + sx * 0.38, 0.4], [0.5 + sx * 0.42, 0.56]], 30, false), { pal: 'dark', r: 0.028, name: "Dragão alado do céu" }).set(1);
    blob(hg, top, sm([[0.47, 0.06], [0.53, 0.06], [0.545, 0.2], [0.5, 0.24], [0.455, 0.2]], 20), { pal: 'dark', name: "Um sino de bronze, tocado por dois cavaleiros sobre animais" });
    blob(hg, low, [[0.2, 0.93], [0.26, 0.93], [0.26, 1.0], [0.2, 1.0]], { pal: 'dark', name: "Portal do céu: um pilar" }); blob(hg, low, [[0.74, 0.93], [0.8, 0.93], [0.8, 1.0], [0.74, 1.0]], { pal: 'dark', name: "Portal do céu: um pilar" });
    for (const sx of [-1, 1]) blob(hg, low, sm([[0.5 + sx * 0.06, 0.935], [0.5 + sx * 0.16, 0.935], [0.5 + sx * 0.15, 0.985], [0.5 + sx * 0.09, 0.99]], 16), { pal: 'base', name: "Porteiro do céu, sentado" });
    // Lady Dai: in profile facing left, leaning on a staff; three women behind her, two men kneeling before her
    const lg = asm('lady', root, { title: "Dama de Dai (Xin Zhui)", sub: "apoiada em um cajado, com atendentes e funcionários ajoelhados" });
    blob(lg, low, sm([[0.47, 0.66], [0.6, 0.66], [0.6, 0.71], [0.57, 0.76], [0.565, 0.8], [0.545, 0.82], [0.525, 0.8], [0.52, 0.76], [0.49, 0.71]], 40), { pal: 'red', tone: 'hi', name: "Dama Dai, em um longo manto estampado" });
    guide(lg, low, [0.46, 0.66], [0.47, 0.76], { pal: 'ink', r: 0.012, name: "Seu cajado" });
    for (const u of [0.66, 0.74, 0.82]) blob(lg, low, sm([[u - 0.03, 0.66], [u + 0.03, 0.66], [u + 0.025, 0.74], [u, 0.775], [u - 0.025, 0.74]], 16), { pal: 'base', name: "Criada, uma mulher de sua casa" });
    for (const u of [0.22, 0.34]) blob(lg, low, sm([[u - 0.04, 0.66], [u + 0.04, 0.66], [u + 0.03, 0.71], [u + 0.01, 0.73], [u - 0.03, 0.7]], 16), { pal: 'base', name: "Homem ajoelhado, fazendo uma oferenda" });
    blob(lg, low, [[0.14, 0.64], [0.86, 0.64], [0.84, 0.66], [0.16, 0.66]], { pal: 'dark', name: "Plataforma em que ela está" });
    blob(lg, low, sm([[0.24, 0.85], [0.5, 0.88], [0.76, 0.85], [0.7, 0.83], [0.5, 0.855], [0.3, 0.83]], 30), { pal: 'base', name: "Dossel (huagai)" });
    blob(lg, low, sm([[0.44, 0.88], [0.5, 0.92], [0.56, 0.88], [0.5, 0.89]], 16), { pal: 'dark', name: "Ave de asas abertas, sobre o dossel", lift: 0.06 });
    // the bi disc and the two dragons whose bodies thread through it, rising from the depths to the canopy
    const bdg = asm('bi', root, { title: "O disco bi", sub: "um disco de jade, com dois dragões entrelaçados nele: o elo entre os reinos" });
    const ab = low.h / low.w;
    blob(bdg, low, oval(0.5, 0.56, 0.11, 0.11 / ab, 28), { pal: 'blue', name: "Disco bi (jade)", hole: oval(0.5, 0.56, 0.045, 0.045 / ab, 20) });
    for (const sx of [-1, 1]) polyGuide(bdg, low, sm([[0.5 - sx * 0.2, 0.26], [0.5 - sx * 0.36, 0.36], [0.5 - sx * 0.22, 0.48], [0.5, 0.56], [0.5 + sx * 0.24, 0.64], [0.5 + sx * 0.36, 0.74], [0.5 + sx * 0.3, 0.84]], 50, false), { pal: 'blue', r: 0.03, name: "Dragão entrelaçado no disco", lift: 0.08 }).set(1);
    for (const sx of [-1, 1]) blob(bdg, low, oval(0.5 + sx * 0.3, 0.85, 0.035, 0.015, 12), { pal: 'blue', name: "Cabeça de dragão, sob o dossel", lift: 0.08 });
    // the world of the living: a chime of jade hung below the disc, the funeral feast with vessels and mourners
    const eg = asm('funeral', root, { title: "O mundo dos vivos", sub: "enlutados e vasos rituais dispostos para os mortos" });
    blob(eg, low, sm([[0.2, 0.47], [0.5, 0.5], [0.8, 0.47], [0.76, 0.44], [0.5, 0.46], [0.24, 0.44]], 30), { pal: 'base', name: "Cortina pendurada com sinos de jade" });
    for (const u of [0.32, 0.5, 0.68]) guide(eg, low, [u, 0.46], [u, 0.42], { pal: 'dark', r: 0.01, name: "Pingente de jade" });
    blob(eg, low, [[0.16, 0.3], [0.84, 0.3], [0.84, 0.315], [0.16, 0.315]], { pal: 'dark', name: "Piso do salão fúnebre" });
    for (const u of [0.22, 0.3, 0.38, 0.62, 0.7, 0.78]) blob(eg, low, sm([[u - 0.03, 0.315], [u + 0.03, 0.315], [u + 0.02, 0.37], [u, 0.39], [u - 0.02, 0.37]], 14), { pal: 'base', name: "Enlutado, sentado em uma fileira" });
    for (const [u, w] of [[0.46, 0.035], [0.54, 0.035], [0.5, 0.025]]) blob(eg, low, sm([[u - w, 0.315], [u + w, 0.315], [u + w, 0.35], [u, 0.36], [u - w, 0.35]], 14), { pal: 'dark', name: "Vaso ritual (um ding ou um hu) para as oferendas" });
    blob(eg, low, oval(0.5, 0.33, 0.05, 0.02, 14), { pal: 'paper', name: "Corpo da Dama Dai, envolto em mortalha (uma leitura)", lift: 0.06 });
    // the underworld: a giant holding up the earth, standing on two great fish, serpents and beasts about him
    const ug = asm('under', root, { title: "O mundo inferior", sub: "um gigante que sustenta a terra, de pé sobre peixes e serpentes" });
    blob(ug, low, [[0.14, 0.25], [0.86, 0.25], [0.86, 0.27], [0.14, 0.27]], { pal: 'dark', name: "A terra, uma prancha sustentada por baixo" });
    blob(ug, low, sm([[0.42, 0.08], [0.58, 0.08], [0.6, 0.18], [0.66, 0.25], [0.6, 0.24], [0.53, 0.2], [0.47, 0.2], [0.4, 0.24], [0.34, 0.25], [0.4, 0.18]], 40), { pal: 'dark', name: "Gigante que sustenta a terra" });
    for (const sx of [-1, 1]) blob(ug, low, sm([[0.5, 0.06], [0.5 + sx * 0.2, 0.03], [0.5 + sx * 0.4, 0.07], [0.5 + sx * 0.44, 0.03], [0.5 + sx * 0.42, 0.0], [0.5 + sx * 0.2, 0.0]], 24), { pal: 'base', name: "Grande peixe (uma baleia)" });
    for (const sx of [-1, 1]) polyGuide(ug, low, sm([[0.5 + sx * 0.1, 0.07], [0.5 + sx * 0.2, 0.14], [0.5 + sx * 0.3, 0.1], [0.5 + sx * 0.38, 0.18]], 20, false), { pal: 'dark', r: 0.012, name: "Serpente vermelha" }).set(1);
    const sgp = asm('soul', root, { title: "A jornada da sua alma", sub: "uma leitura: o estandarte a guia para cima, até o céu" });
    const soul = part(sgp, new THREE.SphereGeometry(0.1, 16, 10), { pal: 'red', tone: 'hi', name: "Alma da Dama de Dai" }); soul.userData.home = null;
    const path = [low.P(0.54, 0.74, 0.2), low.P(0.5, 0.97, 0.2), top.P(0.5, 0.3, 0.2), top.P(0.5, 0.75, 0.2)];
    for (const [nm, P] of [['heaven', top.P(1.08, 0.5)], ["os vivos", low.P(1.3, 0.55)], ['underworld', low.P(1.3, 0.12)]]) labels.push(mark(nm, () => P, 'axis'));
    labels.push(mark("Dama de Dai", () => low.P(0.08, 0.72, 0.2)));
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
    ground(root, { at: [X, 0, 2.2], w: 13, d: 12.5, name: "Complexo do templo, Nara" });
    const hg = asm('hall', root, { title: "O Salão do Grande Buda (Daibutsuden)", sub: `reconstruído em ${M.TODAI.rebuilt}, com cerca de ${M.TODAI.wide} m de largura` });
    const glass = shadeMat('paper', { opacity: 0.2 });
    part(hg, box(w + 0.6, y0, d + 0.6, 0.02), { pal: 'base', tone: 'mid', name: "Plataforma de pedra", pos: [X, y0 / 2, 0] });
    part(hg, box(w, h1, d, 0.02), { pal: 'paper', tone: 'lo', name: "Andar inferior (aberto para mostrar o Buda)", pos: [X, y0 + h1 / 2, 0], mat: glass });
    const cols = swarm(hg, cyl(0.07, h1, 12), 40, { pal: 'paper', tone: 'lo', name: "Pilar (uma fachada de sete vãos)" });
    cols.begin(); for (let i = 0; i <= 7; i++) { const x = X - w / 2 + w * i / 7; cols.put(x, y0 + h1 / 2, d / 2); cols.put(x, y0 + h1 / 2, -d / 2); } cols.end();
    // the skirt roof round the lower storey: a frame of four sloping eaves, open over the middle
    for (const [x, z, sw, sd, rx, rz] of [[0, d / 2 + 0.35, w + 1.3, 0.8, 0.35, 0], [0, -d / 2 - 0.35, w + 1.3, 0.8, -0.35, 0], [w / 2 + 0.35, 0, 0.8, d, 0, -0.35], [-w / 2 - 0.35, 0, 0.8, d, 0, 0.35]])
      part(hg, box(sw, 0.1, sd, 0.02), { pal: 'base', tone: 'mid', name: "Telhado de saia (mokoshi), de telhas", pos: [X + x, y0 + h1 + 0.05, z], rot: [rx, 0, rz], ex: [0, 0.4, 0] });
    const kara = vault(hg, { at: [X, y0 + h1 + 0.05, d / 2 + 0.55], w: 1.5, len: 1.0, t: 0.12, pal: 'base', name: "Empena curva (karahafu) sobre a frente" });
    kara.scale.y = 0.55;
    part(hg, box(1.0, 0.08, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: "Janela (aberta para mostrar o rosto do Buda)", pos: [X, y0 + h1 + 0.62, d / 2 + 0.02] });
    part(hg, box(w - 0.9, h2, d - 1.0, 0.02), { pal: 'paper', tone: 'lo', name: "Andar superior", pos: [X, y0 + h1 + h2 / 2, 0], mat: glass });
    const ry = y0 + h1 + h2;
    roof(hg, { at: [X, ry, 0], w: w + 0.9, d: d + 0.7, h: 1.45, ridge: w - 2.2, name: "Grande telhado de quatro águas (telha cerâmica)" });
    for (const sx of [-1, 1]) part(hg, box(0.12, 0.38, 0.2, 0.03), { pal: 'paper', tone: 'hi', name: "Ornamento dourado da ponta da cumeeira (shibi)", pos: [X + sx * (w - 2.2) / 2, ry + 1.45 + 0.2, 0], rot: [0, 0, -sx * 0.25], ex: [0, 0.8, 0] });
    const og = asm('oldhall', root, { title: "O primeiro salão (752)", sub: `cerca de ${M.TODAI.wideOld} m de largura: a reconstrução foi mais estreita` });
    const ghost = own(part(og, box(M.TODAI.wideOld / 10, ry + 1.4, d + 0.2, 0.02), { pal: 'dark', tone: 'faint', name: "Contorno do primeiro salão", pos: [X, (ry + 1.4) / 2, 0], mat: shadeMat('dark', { opacity: 0.12 }) }));
    // the Buddha: about 15 m seated, on a lotus throne of upturned petals, before a great halo of small Buddhas
    const bg = asm('buddha', root, { title: "O Grande Buda (Vairocana)", sub: `bronze fundido, cerca de ${M.TODAI.buddha} m, olhos abertos em ${M.TODAI.eye}` });
    const bz = -0.5;
    part(bg, cyl(1.05, 0.3, 32, 0.85), { pal: 'base', tone: 'mid', name: "Trono de lótus: as pétalas, gravadas com mundos de Buda", pos: [X, y0 + 0.15, bz] });
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16; part(bg, new THREE.SphereGeometry(0.2, 10, 6).scale(1, 0.55, 0.4), { pal: 'base', tone: 'lo', name: "Pétala de lótus", pos: [X + 1.0 * Math.sin(a), y0 + 0.22, bz + 1.0 * Math.cos(a)], rot: [0.5, a, 0] }); }
    buddha(bg, { at: [X, y0 + 0.3, bz], s: M.TODAI.buddha * S, pal: 'red', name: "Grande Buda" });
    part(bg, cyl(1.35, 0.05, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'lo', name: "Auréola (mandorla), cravejada de pequenos Budas", pos: [X, y0 + 1.4, bz - 0.55] });
    for (let i = 0; i < 14; i++) { const a = Math.PI * (0.05 + 0.9 * i / 13) - Math.PI / 2 + Math.PI / 2; part(bg, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'base', tone: 'lo', name: "Pequeno Buda na auréola", pos: [X + 1.15 * Math.cos(a), y0 + 1.4 + 1.15 * Math.sin(a), bz - 0.5] }); }
    // the Great South Gate: columns through two storeys, two hipped roofs; the Nio in the bays facing the passage
    const gg = asm('nandaimon', root, { title: "O Grande Portão Sul (Nandaimon)", sub: "reconstruído no final do século 12" });
    const GW = 2.9, GD = 1.1;
    for (let i = 0; i < 6; i++) for (const zz of [-GD / 2, 0, GD / 2]) part(gg, cyl(0.05, 1.95, 10), { pal: 'paper', tone: 'mid', name: "Pilar, subindo pelos dois andares", pos: [X - GW / 2 + GW * i / 5, 0.975, gz + zz] });
    for (const y of [0.9, 1.5]) for (const zz of [-GD / 2, GD / 2]) part(gg, box(GW + 0.1, 0.05, 0.05, 0.01), { pal: 'paper', tone: 'lo', name: "Viga de amarração através dos pilares (estilo do Grande Buda)", pos: [X, y, gz + zz] });
    roof(gg, { at: [X, 1.15, gz], w: GW + 0.7, d: GD + 0.8, h: 0.3, ridge: GW, name: "Telhado inferior do portão" });
    roof(gg, { at: [X, 1.95, gz], w: GW + 0.8, d: GD + 0.9, h: 0.6, ridge: GW - 0.4, name: "Telhado superior do portão" });
    const ng = asm('nio', root, { title: "Os guardiões Nio", sub: `de Unkei, Kaikei e da escola Kei, ${M.TODAI.nioYear}: cerca de ${M.TODAI.nio} m` });
    for (const sx of [-1, 1]) { part(ng, box(0.32, 0.08, 0.32, 0.01), { pal: 'base', tone: 'mid', name: "Base em forma de rocha", pos: [X + sx * 0.88, 0.04, gz] }); standing(ng, { at: [X + sx * 0.88, 0.08, gz], s: M.TODAI.nio * S, rotY: -sx * Math.PI / 2, pal: 'blue', kind: 'guardian', side: sx > 0 ? -1 : 1, name: sx < 0 ? "Guardião Nio, boca aberta (Agyo)" : "Guardião Nio, boca fechada (Ungyo)" }); }
    labels.push(mark("Grande Buda", () => V(X, 3.0, bz)), mark("primeiro salão", () => V(X - M.TODAI.wideOld / 20 + 0.6, ry + 1.7, d / 2), 'axis'), mark("Nio", () => V(X + 0.9, 1.2, gz + 0.6), 'axis'), mark("portão sul", () => V(X - 2.3, 2.4, gz), 'axis'));
    ups.push(s => { alpha(ghost, 0.18 * M.ghostU(M.U(s, 'todaiji'))); });
  }

  // ---------- 8.2 the Lakshmana temple: on its platform, roofs rising in steps to the tower over the sanctum ----------
  {
    // 1 unit ≈ 5 m. On a high platform (jagati) with a shrine at each corner, the temple runs east (+x, the entrance) to
    // west: porch, hall, great hall with balconied windows, vestibule, and the sanctum in its ambulatory, all on a
    // moulded base, the walls banded with sculpture; the roofs are stacks of tiers, each higher than the last, up to the
    // curved tower (shikhara) clustered with smaller spires (urushringas)
    const X = ST.lakshmana, J = 0.55, yb = J + 0.4, yw = yb + 1.05;
    ground(root, { at: [X, 0, 0], w: 13, d: 8, name: "Khajuraho" });
    const pg = asm('platform', root, { title: "A plataforma alta (jagati)", sub: "o caminho para circundar o templo" });
    part(pg, box(10, J * 0.6, 6.0, 0.02), { pal: 'base', tone: 'mid', name: "Plataforma (jagati), sua fiada inferior moldurada", pos: [X, J * 0.3, 0] });
    part(pg, box(9.6, J * 0.4, 5.6, 0.02), { pal: 'base', tone: 'mid', name: "Plataforma (jagati)", pos: [X, J * 0.8, 0] });
    for (let k = 0; k < 5; k++) part(pg, box(0.25, J * (k + 1) / 5, 1.1, 0.01), { pal: 'base', tone: 'lo', name: "Degraus subindo pelo leste", pos: [X + 6.2 - 0.25 * k, J * (k + 1) / 10, 0] });
    // the compartments, east to west: [name, x0, x1, half-width, open?]
    const AS = [];
    const C = [['porch', 2.1, 2.9, 0.6, 1], ['hall', 1.2, 2.1, 0.85, 1], ["grande salão", -0.3, 1.2, 1.35, 1], ['vestibule', -0.8, -0.3, 0.85, 0], ['sanctum', -2.9, -0.8, 1.3, 0]];
    const body = new THREE.Group(); root.add(body);
    part(body, box(5.9, 0.22, 2.9, 0.02), { pal: 'paper', tone: 'mid', name: "Base moldurada (adhisthana)", pos: [X - 0.05, J + 0.11, 0] });
    const niches = swarm(body, box(0.09, 0.2, 0.04, 0.01), 400, { pal: 'paper', tone: 'faint', name: "Figura esculpida nas faixas da parede: deuses, apsaras, casais" });
    niches.begin();
    C.forEach(([nm, a, b, hw, open], i) => {
      const xm = X + (a + b) / 2, L = b - a, g = i === 4 ? asm('shikhara', root, { title: "O santuário interno e sua torre (shikhara)", sub: "a câmara do ventre (garbhagriha) sob uma montanha de agulhas" }) : asm(`roof${i}`, root, { title: M.LAK.roofs[i], sub: "seu telhado um degrau mais alto que o anterior" });
      AS[i] = g;
      part(g, box(L, yb - J - 0.22, hw * 2 + 0.1, 0.01), { pal: 'paper', tone: 'mid', name: `${M.LAK.roofs[i]}: base moldurada`, pos: [xm, J + 0.22 + (yb - J - 0.22) / 2, 0] });
      part(g, box(L, yw - yb, hw * 2, 0.02), { pal: i === 4 ? 'red' : 'paper', tone: 'mid', name: i === 4 ? "Santuário (garbhagriha), abrigando Vishnu, em seu deambulatório" : `${M.LAK.roofs[i]}: parede com escultura`, pos: [xm, (yb + yw) / 2, 0] });
      for (const sz of [-1, 1]) {
        if (open || i === 4) {
          const bw = Math.min(L * 0.8, 1.0), x = i === 4 ? X - 1.85 : xm;
          part(g, box(bw, 0.32, 0.22, 0.01), { pal: 'paper', tone: 'mid', name: "Parapeito da sacada com encosto inclinado (kakshasana)", pos: [x, yb + 0.2, sz * (hw + 0.1)], rot: [sz * 0.25, 0, 0] });
          part(g, box(bw - 0.1, 0.5, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "Janela aberta da sacada", pos: [x, yb + 0.62, sz * (hw + 0.005)] });
          part(g, box(bw + 0.25, 0.05, 0.42, 0.01), { pal: 'paper', tone: 'mid', name: "Beiral (chhadya) sobre a sacada", pos: [x, yw - 0.1, sz * (hw + 0.12)], rot: [-sz * 0.3, 0, 0] });
        }
        if (!open) for (const y of [yb + 0.25, yb + 0.65]) for (let x = a + 0.12; x < b - 0.05; x += 0.13) if (i !== 4 || Math.abs(X + x - (X - 1.85)) > 0.6) niches.put(X + x, y, sz * (hw + 0.02));
      }
    });
    // the roofs: tiers stacked into pyramids, a bell and a ribbed disc (amalaka) on each; the last, the shikhara
    const bell = (g, x, y, r, name) => { part(g, lathe([[r, 0], [r * 0.7, r * 0.5], [r * 0.45, r * 0.8], [0, r * 0.85]], 20), { pal: 'paper', tone: 'mid', name: `${name}: topo em forma de sino`, pos: [x, y, 0] }); part(g, new THREE.SphereGeometry(r * 0.4, 16, 8).scale(1, 0.4, 1), { pal: 'paper', tone: 'mid', name: `${name}: disco nervurado (amalaka)`, pos: [x, y + r * 0.9, 0] }); };
    const tiers = (g, x, w, d, h, n, name) => { for (let k = 0; k < n; k++) { const f = 1 - 0.72 * k / n; part(g, box(w * f, h / n * 0.62, d * f, 0.01), { pal: 'paper', tone: 'mid', name: `${name}: telhado piramidal de níveis`, pos: [x, yw + h * (k + 0.31) / n, 0] }); } bell(g, x, yw + h, Math.min(w, d) * 0.22, name); return yw + h + Math.min(w, d) * 0.22; };
    const peaks = [[X + 6.4, J]];
    [[0.95, 1.4, 0.55, 4], [1.0, 2.0, 0.95, 6], [1.6, 3.0, 1.5, 8], [0.6, 1.9, 1.75, 7]].forEach(([w, d, h, n], i) => { const [, a, b] = C[i], x = X + (a + b) / 2; peaks.push([x, tiers(AS[i], x, w, d, h, n, M.LAK.roofs[i])]); });
    // the shikhara: a curved square tower, banded by storeys, clustered with half-spires on its faces and at its corners
    const sg = AS[4], xs = X - 1.85, Hs = 3.3, Rs = 1.45;
    tower(sg, { at: [xs, yw, 0], r: Rs, h: Hs, bulge: 0.12, pal: 'red', name: "Torre (shikhara)", ex: [0, 0.5, 0] });
    for (let k = 1; k < 9; k++) { const t = k / 9, hs = Rs * (1 - t) * (1 + 0.12 * Math.sin(Math.PI * t)) * Math.SQRT1_2 * 2 + 0.05; part(sg, box(hs, 0.04, hs, 0.005), { pal: 'red', tone: 'hi', name: "Linha dos andares da torre", pos: [xs, yw + Hs * t, 0], ex: [0, 0.5, 0] }); }
    for (const [ox, oz, hh, rr] of [[-0.85, 0, 0.62, 0.7], [0, 0.85, 0.62, 0.7], [0, -0.85, 0.62, 0.7], [-0.95, 0.95, 0.4, 0.45], [-0.95, -0.95, 0.4, 0.45], [0.95, 0.95, 0.4, 0.45], [0.95, -0.95, 0.4, 0.45], [-1.15, 0, 0.36, 0.42], [0, 1.15, 0.36, 0.42], [0, -1.15, 0.36, 0.42]])
      tower(sg, { at: [xs + ox, yw, oz], r: rr, h: Hs * hh, bulge: 0.15, pal: 'red', name: "Agulha menor (urushringa)", ex: [ox * 0.4, 0.3, oz * 0.4] });
    part(sg, new THREE.ConeGeometry(0.1, 0.3, 12), { pal: 'red', tone: 'hi', name: "Remate (kalasha), um pote de água", pos: [xs, yw + Hs + 0.3, 0], ex: [0, 0.7, 0] });
    peaks.push([xs, yw + Hs + 0.45]);
    niches.end();
    const cg = asm('corners', root, { title: "Quatro santuários de canto", sub: "com o templo principal, cinco santuários: a planta panchayatana" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 4.2, z = sz * 2.25;
      part(cg, box(0.8, 0.18, 0.8, 0.02), { pal: 'blue', tone: 'mid', name: "Santuário de canto: base", pos: [x, J + 0.09, z] });
      part(cg, box(0.6, 0.5, 0.6, 0.02), { pal: 'blue', tone: 'mid', name: "Santuário de canto: santuário interno", pos: [x, J + 0.43, z] });
      part(cg, box(0.3, 0.32, 0.25, 0.02), { pal: 'blue', tone: 'mid', name: "Santuário de canto: pórtico", pos: [x + 0.42, J + 0.34, z] });
      tower(cg, { at: [x, J + 0.68, z], r: 0.42, h: 0.85, bulge: 0.12, pal: 'blue', name: "Santuário de canto: torre" });
    }
    // the roofline: a red line climbing from the steps over each roof in turn to the top of the tower
    const lg = asm('roofline', root, { title: "Os telhados que se elevam", sub: "como uma cadeia de picos rumo ao monte Meru" });
    const tr = trail(lg, 160, { r: 0.04, name: "Linha sobre os cumes" });
    const at = (c, q) => { const i = Math.min(Math.floor(c), peaks.length - 2), f = c - i, [x0, y0] = peaks[i], [x1, y1] = peaks[i + 1]; return q.set(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + 0.12, 0); };
    labels.push(mark('shikhara', () => V(xs, yw + Hs + 1.0, 0)), mark("E entrada", () => V(X + 6.6, 0.8, 0.9), 'axis'), mark("santuário de canto", () => V(X + 4.2, 2.4, 2.25), 'axis'));
    ups.push(s => { const r = M.riseU(M.U(s, 'lakshmana')), c = r.reduce((a, b) => a + b, 0); tr.draw((f, q) => at(c * f, q), c / 5 > 0.004 ? 1 : 0); });
  }

  // ---------- 8.2 Fan Kuan: a tall scroll; the mountain fills the top, the travelers tiny at the foot ----------
  {
    // 206.3 × 103.3 cm: boulders across the foot; a ridge of trees in the middle with a temple roof showing at the right
    // and the mule train coming along the path below it; a band of mist; then the great mountain wall rising to the top,
    // shrubs along its crest, a thin waterfall down its right side, lower peaks either side
    const X = ST.fankuan, pan = panel(root, { at: [X, 0.2, 0], w: 2.3, h: 2.3 * M.FAN.h / M.FAN.w, frame: 0.07, pal: 'board', name: "Rolo vertical (tinta e cor sobre seda)" });
    const fg = asm('foreground', root, { title: "Rochedos em primeiro plano", sub: "perto, na borda inferior" });
    blob(fg, pan, [[0, 0], [0.62, 0], [0.58, 0.06], [0.48, 0.12], [0.36, 0.16], [0.22, 0.17], [0.1, 0.14], [0, 0.15]], { pal: 'dark', name: "Grandes rochedos ao pé", smooth: 50 });
    blob(fg, pan, [[0.6, 0], [1, 0], [1, 0.08], [0.86, 0.1], [0.72, 0.07]], { pal: 'dark', name: "Rochedo", smooth: 30 });
    blob(fg, pan, [[0.02, 0.15], [0.08, 0.15], [0.07, 0.24], [0.03, 0.26]], { pal: 'base', name: "Um riacho caindo entre as rochas", lift: 0.05 });
    const mg = asm('middle', root, { title: "O plano intermediário", sub: "árvores numa crista, um telhado de templo entre elas" });
    blob(mg, pan, [[0.28, 0.2], [0.5, 0.21], [0.75, 0.22], [1, 0.24], [1, 0.36], [0.92, 0.4], [0.82, 0.37], [0.7, 0.39], [0.6, 0.35], [0.5, 0.36], [0.42, 0.3], [0.32, 0.27]], { pal: 'dark', tone: 'mid', name: "Cume de rocha e árvores", smooth: 60 });
    let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 16; k++) { const u = 0.36 + 0.62 * rnd(), v = 0.32 + 0.06 * rnd(); blob(mg, pan, oval(u, v, 0.022, 0.03, 10), { pal: 'ink', name: "Copa de árvore, folhagem pontilhada", lift: 0.05 }); }
    blob(mg, pan, [[0.74, 0.38], [0.84, 0.38], [0.82, 0.405], [0.76, 0.405]], { pal: 'base', name: "Telhado de templo entre as árvores", lift: 0.08 });
    blob(mg, pan, [[0.4, 0.19], [1, 0.2], [1, 0.215], [0.4, 0.205]], { pal: 'base', name: "A trajetória", lift: 0.05 });
    const mt = asm('mountain', root, { title: "A grande montanha", sub: "erguendo-se atrás de uma faixa de névoa e ocupando dois terços do rolo" });
    blob(mt, pan, [[0.0, 0.46], [0.04, 0.6], [0.12, 0.64], [0.2, 0.6], [0.24, 0.48]], { pal: 'base', name: "Pico mais baixo, à esquerda", smooth: 30 });
    blob(mt, pan, [[0.76, 0.48], [0.82, 0.62], [0.92, 0.66], [1, 0.6], [1, 0.46]], { pal: 'base', name: "Pico mais baixo, à direita", smooth: 30 });
    const main = [[0.12, 0.46], [0.15, 0.62], [0.2, 0.8], [0.24, 0.9], [0.32, 0.95], [0.44, 0.97], [0.56, 0.96], [0.68, 0.93], [0.76, 0.86], [0.8, 0.72], [0.84, 0.46]];
    blob(mt, pan, [...main], { pal: 'dark', tone: 'mid', name: "O pico principal, uma parede de rocha", smooth: 60, lift: 0.05 });
    const peak = polyGuide(mt, pan, sm(main, 40, false), { pal: 'blue', r: 0.028, name: "Contorno do pico principal", lift: 0.12 });
    // the texture strokes (raindrop dots and short vertical strokes) down the face, the shrubs on the crest
    for (let k = 0; k < 34; k++) { const u = 0.2 + 0.58 * rnd(), v = 0.5 + 0.36 * rnd(), L = 0.03 + 0.05 * rnd(); guide(mt, pan, [u, v], [u + 0.004, v - L], { pal: 'ink', r: 0.007, name: "Pincelada de textura (textura de gota de chuva)", lift: 0.1 }); }
    for (let k = 0; k < 22; k++) { const t = k / 21, p = sm(main, 40, false)[Math.round(6 + 26 * t)]; blob(mt, pan, oval(p[0], p[1] - 0.005, 0.014, 0.012, 8), { pal: 'ink', name: "Arbusto no topo", lift: 0.1 }); }
    blob(mt, pan, [[0.69, 0.84], [0.705, 0.84], [0.7, 0.58], [0.688, 0.58]], { pal: 'paper', tone: 'hi', name: "Uma fina cachoeira", lift: 0.1 });
    blob(mt, pan, [[0.0, 0.4], [1, 0.4], [1, 0.47], [0, 0.47]], { pal: 'board', tone: 'faint', name: "Faixa de neblina", lift: 0.0 });
    const tg = asm('travelers', root, { title: "Os viajantes", sub: "uma tropa de mulas no canto inferior direito; a assinatura escondida nas árvores ao lado" });
    const mules = [0, 1, 2, 3, 4].map(i => { const m = blob(tg, pan, i ? [[0, 0.215], [0.028, 0.215], [0.03, 0.235], [0.036, 0.245], [0.03, 0.25], [0.022, 0.236], [0.004, 0.236], [0, 0.25]] : [[0.006, 0.215], [0.018, 0.215], [0.02, 0.245], [0.012, 0.255], [0.004, 0.245]], { pal: 'red', tone: 'hi', name: i ? "Mula, carregada" : "Viajante com um cajado", lift: 0.08 }); m.userData.home = null; m.userData.x0 = m.position.x; return m; });
    labels.push(mark('travelers', () => pan.P(0.84, 0.13, 0.3)), mark('mist', () => pan.P(1.12, 0.43, 0.1), 'axis'), mark("a montanha", () => pan.P(0.5, 1.03, 0.2), 'axis'), mark('waterfall', () => pan.P(0.84, 0.7, 0.2), 'axis'));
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
    const pg = asm('pedestal', root, { title: "O pedestal de lótus", sub: "carregado em varas nas procissões" });
    part(pg, box(2.7, 0.28, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "Base, com os lados moldurados", pos: [X, 0.14, 0] });
    for (const sx of [-1, 1]) part(pg, new THREE.TorusGeometry(0.1, 0.03, 8, 16), { pal: 'base', tone: 'mid', name: "Argola para uma vara de transporte", pos: [X + sx * 1.42, 0.14, 0], rot: [0, Math.PI / 2, 0] });
    part(pg, cyl(0.95, 0.14, 40, 0.8), { pal: 'base', tone: 'mid', name: "Pedestal de lótus: pétalas voltadas para baixo", pos: [X, 0.35, 0] });
    part(pg, cyl(0.8, 0.14, 40, 0.95), { pal: 'base', tone: 'mid', name: "Pedestal de lótus: pétalas voltadas para cima", pos: [X, 0.49, 0] });
    const top = 0.56;
    const rg = asm('ring', root, { title: "O anel de fogo (prabhamandala)", sub: "o cosmos, criado e desfeito" });
    const ring = new THREE.Group(); ring.position.set(X, cy, cz); rg.add(ring);
    const a0 = -0.62, arc = Math.PI + 1.24, R = 1.55;
    part(ring, new THREE.TorusGeometry(R, 0.055, 10, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'hi', name: "Anel de fogo" });
    part(ring, new THREE.TorusGeometry(R - 0.14, 0.03, 8, 96, arc).rotateZ(a0), { pal: 'blue', tone: 'mid', name: "Anel interno" });
    for (let i = 0; i < 34; i++) { const a = a0 + arc * (i + 0.5) / 34; for (const [da, l, s] of [[0, 0.26, 0.07], [-0.05, 0.16, 0.045], [0.05, 0.16, 0.045]]) part(ring, new THREE.ConeGeometry(s, l, 6), { pal: 'blue', tone: 'mid', name: "Chama, de três línguas", pos: [(R + l / 2) * Math.cos(a + da), (R + l / 2) * Math.sin(a + da), 0], rot: [0, 0, a + da - Math.PI / 2] }); }
    // the ring's two feet: makara (sea-monster) heads on the pedestal, the arch rising from their mouths
    for (const sx of [-1, 1]) { const e = [sx * R * Math.cos(a0), cy + R * Math.sin(a0), cz]; strut(rg, [X + e[0], e[1], cz], [X + e[0], top, cz], 0.05, { pal: 'blue', name: "Montante do anel" }); part(rg, box(0.24, 0.16, 0.18, 0.04), { pal: 'blue', tone: 'mid', name: "Cabeça de makara, o anel saindo de sua boca", pos: [X + e[0] + sx * 0.05, top + 0.1, cz] }); }
    // Shiva, built in the pose (1 unit ≈ the figure's 1/2.4)
    const sg = asm('shiva', root, { title: "Shiva como Senhor da Dança", sub: "quatro braços, um pé erguido: criação, destruição, proteção, libertação" });
    const fig = new THREE.Group(); fig.position.set(X, 0, 0); sg.add(fig);
    const o = name => ({ pal: 'red', tone: 'mid', name: `Shiva: ${name}` });
    const L = (a, b, r, nm, r2) => strut(fig, a, b, r, { ...o(nm), r2 });
    const hipR = [-0.13, 1.82, 0], kneeR = [-0.42, 1.36, 0.1], footR = [-0.2, 0.98, 0.08], hipL = [0.13, 1.82, 0], kneeL = [0.6, 1.68, 0.16], footL = [0.95, 1.3, 0.14];
    L(hipR, kneeR, 0.1, "perna direita, dobrada, sustentando o peso", 0.12); L(kneeR, footR, 0.075, "canela direita", 0.09);
    part(fig, box(0.12, 0.06, 0.24, 0.03), { ...o("pé direito, sobre Apasmara"), pos: [footR[0], footR[1] - 0.02, footR[2] + 0.06] });
    L(hipL, kneeL, 0.1, "perna esquerda, erguida e lançada para fora", 0.12); L(kneeL, footL, 0.075, "canela esquerda", 0.09);
    part(fig, box(0.06, 0.2, 0.12, 0.03), { ...o("pé esquerdo erguido, apontando para baixo"), pos: [footL[0] + 0.03, footL[1] - 0.08, footL[2]], rot: [0, 0, 0.4] });
    part(fig, cyl(0.2, 0.22, 20, 0.17).scale(1, 1, 0.75), { ...o("tanga curta (dhoti), com cinto"), pos: [0, 1.88, 0] });
    part(fig, cyl(0.13, 0.5, 20, 0.22).scale(1, 1, 0.65), { ...o("tronco, de cintura estreita"), pos: [0, 2.24, 0] });
    part(fig, new THREE.TorusGeometry(0.17, 0.02, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.7), { ...o("fio sagrado e colares"), pos: [0, 2.4, 0.02] });
    part(fig, cyl(0.06, 0.12, 12), { ...o('neck'), pos: [0, 2.54, 0] });
    part(fig, new THREE.SphereGeometry(0.14, 20, 14).scale(0.9, 1.1, 0.95), { ...o("cabeça, calma, com o terceiro olho na testa"), pos: [0, 2.72, 0] });
    part(fig, cyl(0.07, 0.3, 14, 0.12), { ...o("coroa de cabelo emaranhado (jata mukuta)"), pos: [0, 2.98, -0.02] });
    part(fig, new THREE.CircleGeometry(0.2, 16, 0, Math.PI), { ...o("crista em forma de leque, com um crânio e uma lua crescente"), pos: [0, 3.08, -0.05] });
    const sh = [-0.25, 2.44, 0], shL = [0.25, 2.44, 0];
    L(sh, [-0.6, 2.5, -0.06], 0.05, "braço superior direito (atrás)"); L([-0.6, 2.5, -0.06], [-0.66, 2.86, -0.06], 0.04, "antebraço superior direito");
    part(fig, cyl(0.07, 0.07, 12, 0.03), { ...o("tambor (damaru) na mão superior direita: criação"), pos: [-0.66, 2.95, -0.06] }); part(fig, cyl(0.03, 0.07, 12, 0.07), { ...o("tambor (damaru) na mão superior direita: criação"), pos: [-0.66, 3.02, -0.06] });
    L(shL, [0.6, 2.5, -0.06], 0.05, "braço superior esquerdo (atrás)"); L([0.6, 2.5, -0.06], [0.7, 2.82, -0.06], 0.04, "antebraço superior esquerdo");
    part(fig, new THREE.ConeGeometry(0.07, 0.22, 10), { ...o("fogo na palma superior esquerda: destruição"), pos: [0.72, 2.97, -0.06] });
    L(sh, [-0.44, 2.16, 0.16], 0.05, "braço inferior direito"); L([-0.44, 2.16, 0.16], [-0.36, 2.44, 0.36], 0.04, "antebraço inferior direito, com uma naja enrolada");
    part(fig, box(0.1, 0.14, 0.03, 0.01), { ...o("mão inferior direita, palma para fora: “não temas” (abhaya)"), pos: [-0.35, 2.52, 0.38] });
    part(fig, new THREE.TorusGeometry(0.05, 0.015, 6, 14), { ...o("naja enrolada no antebraço"), pos: [-0.4, 2.3, 0.27], rot: [1.2, 0, 0] });
    L(shL, [0.14, 2.24, 0.34], 0.05, "braço inferior esquerdo, lançado através do peito"); L([0.14, 2.24, 0.34], [0.52, 2.08, 0.32], 0.04, "antebraço inferior esquerdo, como a tromba de um elefante (gajahasta)");
    part(fig, box(0.06, 0.15, 0.08, 0.02), { ...o("mão inferior esquerda, pendente em direção ao pé erguido: libertação"), pos: [0.58, 2.0, 0.32], rot: [0, 0, 0.5] });
    // the locks, flying out level on both sides as he spins; Ganga, a tiny figure, caught in those on his right
    const locks = [-1, 1].flatMap(sx => [0, 1, 2, 3, 4].map(k => { const r = rod(sg, { r: 0.018, pal: 'red', name: "Mechas de cabelo esvoaçantes" }); r.userData.home = null; return { r, sx, k }; }));
    const ganga = part(sg, new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1.6, 0.6), { pal: 'red', tone: 'hi', name: "Ganga, a deusa do rio, em seu cabelo" }); ganga.userData.home = null;
    const sash = rod(sg, { r: 0.03, pal: 'red', name: "Faixa, esvoaçando da cintura" });
    const dg = asm('apasmara', root, { title: "Apasmara, o anão da ignorância", sub: "esmagado sob o pé direito" });
    part(dg, cyl(0.13, 0.75, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Apasmara, deitado sobre o lótus", pos: [X - 0.15, top + 0.17, 0.1] });
    part(dg, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'dark', tone: 'mid', name: "Cabeça de Apasmara, olhando para cima", pos: [X + 0.32, top + 0.22, 0.12] });
    strut(dg, [X + 0.2, top + 0.24, 0.16], [X + 0.05, top + 0.42, 0.22], 0.03, { pal: 'dark', name: "Braço de Apasmara, segurando uma serpente" });
    labels.push(mark("pé erguido", () => V(X + 1.3, 1.25, 0.3)), mark("anel de fogo", () => V(X + 1.9, cy + 1.3, 0), 'axis'), mark("Apasmara", () => V(X - 1.0, 0.65, 0.4), 'axis'), mark('drum', () => V(X - 0.95, 3.15, 0), 'axis'));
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
    ground(root, { at: [X, y - 0.1, 0], w: L + 2, d: 3, name: "Mesa baixa" });
    const sg = asm('scroll', root, { title: "O rolo horizontal", sub: `${M.SANJO.h} × ${M.SANJO.w} cm (pintura), lido da direita para a esquerda` });
    const NT = 56, tiles = Array.from({ length: NT }, (_, i) => { const t = own(part(sg, box(L / NT * 1.01, 0.04, Hs, 0.005), { pal: 'board', tone: 'faint', name: "Papel do rolo", pos: P((i + 0.5) / NT).toArray() })); return { t, u: (i + 0.5) / NT }; });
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
    const G = { arrival: asm('arrival', root, { title: "O início: cavaleiros e carruagens correndo", sub: "a extremidade direita, onde começa a leitura" }),
      fire: asm('fire', root, { title: "O Palácio Sanjo em chamas", sub: "o clímax: chamas, fumaça, o sequestro do imperador aposentado" }),
      combat: asm('combat', root, { title: "Combate nos pátios", sub: "arqueiros, espadas, os mortos" }),
      riders: asm('riders', root, { title: "O exército se afasta a cavalo", sub: "para a esquerda, o sentido em que a história avança" }) };
    const NAME = { arrival: "Carros de boi, corredores e cavaleiros", fire: "Palácio em chamas: telhados, fogo e fumaça", combat: "Guerreiros lutando", riders: "Samurais montados fugindo a cavalo" };
    const content = [...bins].map(([k, gs]) => { const [key, pal, b] = k.split('|'); const m = own(part(G[key], mergeGeometries(gs), { pal, tone: 'mid', name: NAME[key] })); return { m, u: (+b + 0.5) / 24 }; });
    const rl = asm('rollers', root, { title: "Os dois rolos", sub: "a mão esquerda desenrola novas cenas, a direita enrola o que já foi lido" });
    const roll = [0, 1].map(() => { const m = part(rl, cyl(0.2, Hs + 0.1, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Rolo enrolado" }); m.userData.home = null; return m; });
    labels.push(mark("← leitura", () => P(0.98, 1.6, 0.3), 'axis'), mark('fire', () => P(0.56, 1.3, 0.5)), mark("os cavaleiros partem", () => P(0.15, -0.3, 0.3), 'axis'), mark("carros chegam", () => P(0.9, -0.3, 0.3), 'axis'));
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
    ground(root, { at: [X, 0, 0.6], w: Wx + 3, d: Lz + 4.2, name: "Pequim" });
    const mg = asm('moat', root, { title: "O fosso", sub: `${M.FORB.moat} m de largura` });
    for (const [x, z, w, d] of [[0, -(Lz / 2 + mw / 2 + 0.1), Wx + 2 * mw + 0.2, mw], [0, Lz / 2 + mw / 2 + 0.1, Wx + 2 * mw + 0.2, mw], [-(Wx / 2 + mw / 2 + 0.1), 0, mw, Lz + 0.2], [Wx / 2 + mw / 2 + 0.1, 0, mw, Lz + 0.2]])
      part(mg, box(w, 0.04, d, 0.01), { pal: 'blue', tone: 'mid', name: "Fosso", pos: [X + x, 0.02, z] });
    const wg = asm('wall', root, { title: "A parede", sub: `${M.FORB.wall} m de altura, uma torre em cada canto` });
    walls(wg, [[-Wx / 2, -Lz / 2], [Wx / 2, -Lz / 2], [Wx / 2, Lz / 2], [-Wx / 2, Lz / 2], [-Wx / 2, -Lz / 2]], { at: [X, 0, 0], h: M.FORB.wall * Hk, t: 0.08, pal: 'base', name: "Muro do palácio (vermelho, sob telha amarela)" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { part(wg, box(0.22, 0.12, 0.22, 0.02), { pal: 'base', tone: 'mid', name: "Torre de canto", pos: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.06, sz * Lz / 2] }); roof(wg, { at: [X + sx * Wx / 2, M.FORB.wall * Hk + 0.12, sz * Lz / 2], w: 0.3, d: 0.3, h: 0.12, ridge: 0, name: "Torre de canto: telhado de muitas cumeeiras" }); }
    // a hall: a terrace, a body, a hipped roof (double-eaved for the greatest); w × d in metres
    const hall = (g, z, w, d, hb, name, { dbl = false, base = 0, pyr = false, dx = 0 } = {}) => {
      const W = w / 100, D = d / 100, H = hb * Hk;
      part(g, box(W, H, D, 0.01), { pal: 'paper', tone: 'mid', name, pos: [X + dx, base + H / 2, z] });
      roof(g, { at: [X + dx, base + H, z], w: W + 0.06, d: D + 0.06, h: H * 0.9, ridge: pyr ? 0 : W - D, double: dbl, name: `${name}: telhado (telha vidrada amarela)` });
    };
    const A = Object.fromEntries(M.AXIS.map(a => [a.key, asm(a.key, root, { title: a.name, sub: a.court })]));
    // the Meridian Gate: a U of red walls opening south, a hall on top and four pavilions on the wings
    {
      const g = A.wumen, z = Z(M.AXIS[0].z), y = 0.2;
      part(g, box(1.27, y, 0.4, 0.01), { pal: 'base', tone: 'mid', name: "Portão do Meio-Dia: plataforma sobre as cinco passagens", pos: [X, y / 2, z] });
      for (const sx of [-1, 1]) part(g, box(0.28, y, 0.95, 0.01), { pal: 'base', tone: 'mid', name: "Portão do Meio-Dia: ala que se estende ao sul", pos: [X + sx * 0.5, y / 2, z + 0.6] });
      hall(g, z, 60, 25, 10, "Portão do Meio-Dia: salão principal", { dbl: true, base: y });
      for (const sx of [-1, 1]) for (const dz of [0.25, 1.0]) { part(g, box(0.16, 0.06, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: "Pavilhão na ala", pos: [X + sx * 0.5, y + 0.03, z + dz] }); roof(g, { at: [X + sx * 0.5, y + 0.06, z + dz], w: 0.2, d: 0.2, h: 0.1, ridge: 0, name: "Telhado do pavilhão" }); }
    }
    // the Golden Water River's bow and its five bridges, between the Meridian Gate and the Gate of Supreme Harmony
    const zr = Z(-0.4), river = Array.from({ length: 30 }, (_, i) => { const t = i / 29, x = -1.6 + 3.2 * t; return V(X + x, 0.03, zr - 0.25 * (1 - (x / 1.6) ** 2)); });
    part(mg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(river), 60, 0.05, 6), { pal: 'blue', tone: 'mid', name: "Rio da Água Dourada Interior" });
    for (let i = -2; i <= 2; i++) part(mg, box(0.08, 0.04, 0.2, 0.01), { pal: 'paper', tone: 'mid', name: "Ponte de mármore (cinco)", pos: [X + i * 0.12, 0.06, zr - 0.25 * (1 - (i * 0.12 / 1.6) ** 2)] });
    hall(A.gate, Z(M.AXIS[1].z), 48, 24, 12, "Portão da Harmonia Suprema", { base: 0.04 });
    // the outer court: its galleries enclose the great square; the three halls on the 土-shaped terrace
    const sides = asm('sides', root, { title: "Salões laterais e galerias", sub: "em pares espelhados nos dois lados do eixo" });
    const zT = Z(M.AXIS[2].z), zB = Z(M.AXIS[4].z);
    walls(sides, [[-1.0, Z(M.AXIS[1].z) + 0.05], [-1.0, zB - 0.35], [1.0, zB - 0.35], [1.0, Z(M.AXIS[1].z) + 0.05]], { at: [X, 0, 0], h: 0.1, t: 0.12, pal: 'paper', name: "Galeria em volta do pátio externo" });
    for (const sx of [-1, 1]) for (const z of [Z(-0.22), zT]) part(sides, box(0.25, 0.14, 0.4, 0.01), { pal: 'paper', tone: 'lo', name: "Salão lateral no pátio", pos: [X + sx * 0.88, 0.07, z] });
    const tg = A.taihe;
    [[2.3, 0.08], [2.15, 0.16], [2.0, 0.24]].forEach(([w, y], i) => { part(tg, box(w, 0.08, zT - zB + 0.75 - 0.1 * i, 0.01), { pal: 'paper', tone: 'mid', name: `Terraço de mármore, nível ${i + 1}`, pos: [X, y - 0.04, (zT + zB) / 2 + 0.05] }); part(tg, box(w * 0.6, 0.08, 0.5, 0.01), { pal: 'paper', tone: 'mid', name: `Terraço de mármore, nível ${i + 1}`, pos: [X, y - 0.04, zT + 0.35] }); });
    hall(tg, zT, 64, 37, 13, "Salão da Harmonia Suprema", { dbl: true, base: 0.24 });
    hall(A.zhonghe, Z(M.AXIS[3].z), 24, 24, 9, "Salão da Harmonia Central", { base: 0.24, pyr: true });
    hall(A.baohe, zB, 50, 24, 11, "Salão da Harmonia Preservada", { dbl: true, base: 0.24 });
    // the inner court: its gate, the two palaces and the small hall between them, on one terrace; the six palaces each side
    const zq = Z(M.AXIS[5].z), zk = Z(M.AXIS[6].z);
    part(A.qianqing, box(1.0, 0.06, zq - zk + 0.6, 0.01), { pal: 'paper', tone: 'lo', name: "Terraço do pátio interno", pos: [X, 0.03, (zq + zk) / 2] });
    hall(A.qianqing, zq + 0.45, 30, 15, 8, "Portão da Pureza Celestial", { base: 0.02 });
    hall(A.qianqing, zq, 45, 20, 12, "Palácio da Pureza Celestial", { dbl: true, base: 0.06 });
    hall(A.kunning, (zq + zk) / 2, 15, 15, 7, "Salão da União", { base: 0.06, pyr: true });
    hall(A.kunning, zk, 45, 20, 11, "Palácio da Tranquilidade Terrestre", { dbl: true, base: 0.06 });
    walls(sides, [[-0.6, zq + 0.55], [-0.6, zk - 0.3], [0.6, zk - 0.3], [0.6, zq + 0.55], [-0.6, zq + 0.55]], { at: [X, 0, 0], h: 0.08, t: 0.06, pal: 'paper', name: "Muro do pátio interno" });
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = X + sx * (0.9 + 0.5 * i), z = zq + 0.3 - 0.45 * j; walls(sides, [[-0.2, -0.18], [0.2, -0.18], [0.2, 0.18], [-0.2, 0.18], [-0.2, -0.18]], { at: [x, 0, z], h: 0.05, t: 0.03, pal: 'paper', name: sx < 0 ? "Um dos seis palácios do oeste" : "Um dos seis palácios do leste" }); part(sides, box(0.26, 0.06, 0.12, 0.01), { pal: 'paper', tone: 'lo', name: "Salão do palácio", pos: [x, 0.03, z - 0.04] }); }
    for (const sx of [-1, 1]) { const x = X + sx * 2.3; walls(sides, [[-0.45, -0.6], [0.45, -0.6], [0.45, 0.6], [-0.45, 0.6], [-0.45, -0.6]], { at: [x, 0, Z(-0.24)], h: 0.06, t: 0.04, pal: 'paper', name: sx < 0 ? "Salão do Valor Marcial, seu pátio" : "Salão da Glória Literária, seu pátio" }); hall(sides, Z(-0.24), 40, 20, 8, sx < 0 ? "Salão do Valor Marcial" : "Salão da Glória Literária", { dx: sx * 2.3 }); }
    // the Imperial Garden, its pavilions and trees, and the Gate of Divine Prowess in the north wall
    const gz = Z(M.AXIS[7].z);
    part(A.garden, box(1.3, 0.03, 0.9, 0.01), { pal: 'base', tone: 'lo', name: "Jardim Imperial", pos: [X, 0.015, gz] });
    for (const [x, z] of [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2], [0, 0]]) { part(A.garden, box(0.12, 0.05, 0.12, 0.01), { pal: 'paper', tone: 'mid', name: "Pavilhão do jardim", pos: [X + x, 0.055, gz + z] }); }
    const trees = swarm(A.garden, new THREE.SphereGeometry(0.035, 8, 6), 40, { pal: 'dark', tone: 'lo', name: "Cipreste antigo" }); trees.begin(); for (let i = 0; i < 24; i++) trees.put(X - 0.6 + 1.2 * ((i * 7) % 24) / 23, 0.06, gz - 0.4 + 0.8 * ((i * 5) % 12) / 11); trees.end();
    hall(A.garden, -Lz / 2 + 0.05, 40, 15, 12, "Portão do Poder Divino (portão norte)", { dbl: true, base: M.FORB.wall * Hk * 0.6 });
    // the axis and a visitor walking it
    const ag = asm('axis', root, { title: "O eixo norte–sul", sub: "do Portão do Meridiano, pelos salões, até o palácio do imperador" });
    const ax = rod(ag, { r: 0.035, pal: 'red', name: "Eixo central" }); setRod(ax, V(X, 0.03, Lz / 2 + 1.4), V(X, 0.03, -Lz / 2 - 0.4));
    const walker = part(ag, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "Um visitante caminhando para o norte" }); walker.userData.home = null;
    let here = M.AXIS[0];
    labels.push(mark('N', () => V(X, 0.2, -Lz / 2 - 0.9), 'axis'), mark("Portão do Meridiano", () => V(X + 1.6, 0.4, Z(M.AXIS[0].z) + 0.8), 'axis'), mark("Salão da Harmonia Suprema", () => V(X + 2.0, 0.8, zT)), mark("Jardim Imperial", () => V(X - 1.6, 0.3, gz), 'axis'),
      { ...mark('', () => V(X - Wx / 2 - 1.2, 0.3, Lz / 2 + 1.4), 'board'), text: () => `${here.name} · ${here.court}` });
    ups.push(s => { const z = M.walkZ(M.U(s, 'forbidden')); here = M.placeOn(z); walker.position.set(X + 0.15, 0.62, -z * Lz); });
  }

  // ---------- 8.2 Chairman Mao en Route to Anyuan: the striding figure, and copies stacking toward 900 million ----------
  {
    // the painting: Mao, young, full length and centred, walks toward us down a mountain path, an oiled-paper umbrella
    // under his right arm, his left fist clenched; his long gown and hair blown back; clouds parting across the sky
    // behind him; the horizon set low so we look up at him
    const X = ST.mao, pan = panel(root, { at: [X - 2, 0.2, 0], w: 2.6, h: 3.7, frame: 0.08, pal: 'board', name: "A pintura, reproduzida como litografia" });
    const mg = asm('mao', root, { title: "Mao, com 28 anos", sub: `caminhando para as minas de Anyuan, ${M.MAO.walk}: uma túnica longa, um guarda-chuva` });
    blob(mg, pan, [[0.4, 0.07], [0.47, 0.06], [0.5, 0.1], [0.53, 0.06], [0.62, 0.07], [0.66, 0.24], [0.66, 0.42], [0.64, 0.56], [0.67, 0.64], [0.63, 0.7], [0.56, 0.73], [0.44, 0.73], [0.37, 0.7], [0.34, 0.62], [0.36, 0.5], [0.35, 0.3], [0.37, 0.16]], { pal: 'red', tone: 'hi', name: "Mao em um longo traje de letrado, soprado pelo vento", smooth: 70 });
    blob(mg, pan, [[0.66, 0.24], [0.73, 0.2], [0.72, 0.3], [0.66, 0.36]], { pal: 'red', tone: 'mid', name: "Barra do traje, soprada para trás", smooth: 20 });
    blob(mg, pan, oval(0.5, 0.79, 0.055, 0.06), { pal: 'paper', tone: 'mid', name: "Cabeça erguida, olhando adiante", lift: 0.05 });
    blob(mg, pan, sm([[0.44, 0.81], [0.5, 0.86], [0.57, 0.84], [0.58, 0.8], [0.55, 0.82], [0.47, 0.8]], 24), { pal: 'ink', name: "Cabelo, empurrado para trás pelo vento", lift: 0.07 });
    blob(mg, pan, oval(0.65, 0.5, 0.025, 0.025, 12), { pal: 'paper', name: "Punho esquerdo, cerrado: determinação", lift: 0.06 });
    blob(mg, pan, [[0.4, 0.5], [0.46, 0.53], [0.46, 0.58], [0.38, 0.55]], { pal: 'red', tone: 'mid', name: "Braço direito, segurando o guarda-chuva", lift: 0.05 });
    guide(mg, pan, [0.32, 0.22], [0.43, 0.6], { pal: 'dark', r: 0.03, name: "Guarda-chuva de papel oleado, fechado", lift: 0.1 });
    for (const sx of [-1, 1]) blob(mg, pan, oval(0.5 + sx * 0.04, 0.065, 0.03, 0.012, 10), { pal: 'ink', name: "Sapato de pano", lift: 0.05 });
    const sgp = asm('setting', root, { title: "O cenário", sub: "montanhas e nuvens que se abrem atrás dele; visto de baixo" });
    blob(sgp, pan, [[0, 0.16], [0.14, 0.24], [0.26, 0.2], [0.34, 0.26], [0.66, 0.26], [0.76, 0.2], [0.88, 0.25], [1, 0.2], [1, 0.12], [0, 0.12]], { pal: 'base', name: "Montanhas, baixas no horizonte", smooth: 50, lift: 0 });
    blob(sgp, pan, [[0, 0], [1, 0], [1, 0.12], [0.7, 0.1], [0.56, 0.04], [0.44, 0.04], [0.3, 0.1], [0, 0.12]], { pal: 'dark', name: "Caminho rochoso de montanha sob os pés" });
    for (const [pts, nm] of [[[[0, 0.8], [0.2, 0.86], [0.38, 0.8], [0.3, 0.94], [0, 0.96]], "Nuvem, se abrindo"], [[[1, 0.66], [0.82, 0.72], [0.7, 0.88], [0.86, 0.9], [1, 0.84]], "Nuvem, se abrindo"], [[[0.08, 0.5], [0.2, 0.56], [0.28, 0.48], [0.14, 0.44]], "Nuvem à deriva"], [[[0.78, 0.44], [0.9, 0.5], [0.98, 0.44], [0.86, 0.4]], "Nuvem à deriva"]])
      blob(sgp, pan, pts, { pal: 'base', name: nm, smooth: 30, lift: 0.01 });
    guide(sgp, pan, [0, 0.22], [1, 0.22], { pal: 'ink', r: 0.012, name: "Horizonte baixo: o espectador olha para ele de baixo para cima", lift: 0.12 });
    const cg = asm('copies', root, { title: "As cópias", sub: `cerca de ${M.MAO.copies / 1e6} milhões impressas` });
    const SHEETS = 30, sheets = Array.from({ length: SHEETS }, (_, i) => { const m = part(cg, box(1.3, 0.05, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: `Cópias (cada folha aqui representa ${M.MAO.copies / SHEETS / 1e6} milhões)`, pos: [X + 1.8, 0.05 + i * 0.07, 0.4] }); m.userData.home = null; return m; });
    // the top sheet carries the image too, small: a red figure on it
    const icon = part(cg, box(0.32, 0.02, 0.9, 0.01), { pal: 'red', tone: 'mid', name: "A imagem, em cada exemplar" }); icon.userData.home = null;
    let n = 0;
    labels.push(mark("Mao", () => pan.P(0.5, 0.96, 0.2)), mark('umbrella', () => pan.P(0.16, 0.36, 0.2), 'axis'), { ...mark('', () => V(X + 1.8, 2.8, 0.4), 'board'), text: () => `${M.n0(Math.round(n / 1e6))} milhões de cópias` });
    ups.push(s => { const k = M.copiesU(M.U(s, 'mao')); n = k * M.MAO.copies; let top = 0; sheets.forEach((m, i) => { m.visible = k * SHEETS > i + 0.02; if (m.visible) top = i; }); icon.visible = k > 0.01; icon.position.set(X + 1.8, 0.05 + top * 0.07 + 0.035, 0.4); });
  }

  // ---------- 8.3 Longmen: the cliff of niches, and the Fengxian group, ranked by size from the Buddha outward ----------
  {
    // the Fengxian niche (1 unit = 4 m): open to the sky, cut about 36 m wide into the cliff; the seated Vairocana against
    // the back wall before a pointed halo of flames and small Buddhas; beside him the disciples Kasyapa and Ananda, then
    // two bodhisattvas; on the side walls, turned in, two heavenly kings trampling demons and two muscled guardians.
    // Their heights follow the rank of model.js (NINE). Small caves and niches pock the cliff either side.
    const X = ST.longmen, U = 4, T = 0.35, zb = -2.7, HV = M.LONG.vairocana / U;
    const cl = asm('cliff', root, { title: "O penhasco ao longo do rio Yi", sub: `${M.n0(M.LONG.caves)} cavernas e nichos, cerca de ${M.n0(M.LONG.statues)} estátuas` });
    part(cl, box(5.4, 7, 0.8, 0.05), { pal: 'base', tone: 'lo', name: "Parede de fundo do nicho", pos: [X, 3.5, zb - 0.4] });
    for (const sx of [-1, 1]) {
      const w = part(cl, box(0.8, 7, 4.6, 0.05), { pal: 'base', tone: 'lo', name: "Parede lateral do nicho", pos: [X + sx * 3.75, 3.5, zb + 1.9] }); w.rotation.y = sx * 0.5;
      part(cl, box(7, 7, 1.0, 0.05), { pal: 'base', tone: 'lo', name: "Penhasco de calcário", pos: [X + sx * 8.6, 3.5, zb + 1.3] });
    }
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const nich = swarm(cl, box(0.24, 0.3, 0.06, 0.01), 200, { pal: 'dark', tone: 'faint', name: "Pequena caverna ou nicho" });
    nich.begin(); for (let i = 0; i < 200; i++) { const sx = rand() < 0.5 ? -1 : 1, x = X + sx * (5.4 + 6.4 * rand()), y = 0.4 + 6.2 * rand(); nich.put(x, y, zb + 1.82, 0.5 + 0.9 * rand()); } nich.end();
    part(cl, box(11, T, 6, 0.03), { pal: 'paper', tone: 'lo', name: "Piso do nicho de Fengxian", pos: [X, T / 2, zb + 2.6] });
    part(root, box(26, 0.04, 2.4, 0.01), { pal: 'dark', tone: 'faint', name: "Rio Yi", pos: [X, 0.02, 4.4], mat: shadeMat('dark', { opacity: 0.16 }) });
    const bg = asm('vairocana', root, { title: "O Buda Vairocana", sub: `cerca de ${M.LONG.vairocana} m, concluído em ${M.LONG.done}` });
    part(bg, cyl(1.5, 0.7, 8, 1.7), { pal: 'base', tone: 'mid', name: "Trono de lótus octogonal", pos: [X, T + 0.35, zb + 0.9] });
    buddha(bg, { at: [X, T + 0.7, zb + 0.9], s: HV - 0.7 - 0.1, pal: 'red', name: "Buda Vairocana", mudra: 'dhyana' });
    // the halo: a pointed leaf of carved flames on the back wall, a round head-halo inside it
    const leaf = new THREE.Shape(); leaf.moveTo(-2.1, 0); leaf.quadraticCurveTo(-2.4, 4.0, 0, 6.4); leaf.quadraticCurveTo(2.4, 4.0, 2.1, 0); leaf.lineTo(-2.1, 0);
    part(bg, new THREE.ExtrudeGeometry(leaf, { depth: 0.08, bevelEnabled: false }), { pal: 'base', tone: 'mid', name: "Auréola de chamas (mandorla), esculpida no penhasco", pos: [X, T + 0.3, zb + 0.02] });
    part(bg, new THREE.TorusGeometry(0.95, 0.06, 8, 40), { pal: 'base', tone: 'mid', name: "Halo da cabeça, com um lótus no centro", pos: [X, T + 0.7 + (HV - 0.8) * 0.88, zb + 0.14] });
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 0.7 * i / 8); part(bg, new THREE.SphereGeometry(0.14, 10, 8), { pal: 'base', tone: 'lo', name: "Pequeno Buda sentado na auréola", pos: [X + 1.75 * Math.cos(a), T + 3.0 + 2.2 * Math.sin(a), zb + 0.14] }); }
    // the flanking figures, mirrored: [key, title, sub, kind, x, z, turn]
    const G = [['disciples', "Os discípulos", "Kasyapa e Ananda, monges", 'monk', 1.75, zb + 0.8, 0], ['bodhisattvas', "Os bodisatvas", "coroados e cobertos de joias", 'bodhisattva', 2.75, zb + 0.95, 0.15],
      ['kings', "Os reis celestiais", "em armadura, pisoteando demônios", 'king', 3.4, zb + 2.0, 0.5], ['guardians', "Os guardiões", "musculosos, de olhar feroz", 'guardian', 4.15, zb + 3.3, 0.55]];
    const bars = [];
    G.forEach(([key, title, sub, kind, x, z, turn], i) => {
      const g = asm(key, root, { title, sub }), h = HV * M.NINE[i + 1].h;
      for (const sx of [-1, 1]) standing(g, { at: [X + sx * x, T, z], s: h * (kind === 'king' ? 0.94 : 1), rotY: -sx * turn, pal: key === 'guardians' ? 'blue' : 'paper', kind, side: -sx, name: kind === 'monk' ? (sx < 0 ? "Kasyapa, o discípulo mais velho" : "Ananda, o discípulo mais novo") : M.NINE[i + 1].name.replace(/s$/, '') });
    });
    // the ranking shown: a measuring rod beside each rank in turn, rising to its height
    const rg = asm('ranks', root, { title: "Ordenados por tamanho", sub: "o Buda é o maior, cada fileira para fora é menor" });
    [[0, 0], ...G.map(([, , , , x, z], i) => [x, z, i + 1])].forEach(([x, z, i = 0]) => { for (const sx of i ? [-1, 1] : [1]) { const r = rod(rg, { r: 0.05, pal: i ? 'ink' : 'red', name: i ? `Altura do ${M.NINE[i].name.toLowerCase()}` : "Altura do Buda" }); bars.push({ r, x: X + sx * (x + (i ? 0.55 : 1.4)), z: z + (i ? 0.25 : zb + 2.6), h: HV * M.NINE[i].h, i }); } });
    labels.push(mark("Vairocana", () => V(X, HV + 2.6, zb + 0.4)), mark('guardian', () => V(X + 4.4, HV * 0.6 + 0.8, zb + 3.3), 'axis'), mark("Rio Yi", () => V(X + 8, 0.2, 4.4), 'axis'), mark("rei celestial", () => V(X - 3.9, HV * 0.6 + 0.8, zb + 2.0), 'axis'));
    ups.push(s => { const r = M.riseNine(M.U(s, 'longmen')); for (const b of bars) setRod(b.r, V(b.x, T, b.z), V(b.x, T + Math.max(r[b.i], 1e-3) * b.h, b.z)); });
  }

  // ---------- 8.3 Borobudur: nine terraces, a pilgrim circling each gallery clockwise on the climb to the top ----------
  {
    // 1 unit ≈ 13.7 m (the base about 123 m square). The foot (its reliefs covered by a later base); five square
    // terraces with corners stepped in twice, each edged by a balustrade crowned with niches holding Buddhas, making
    // the galleries of reliefs; a stair up the middle of each side; three round terraces with 32, 24 and 16 bell-shaped
    // perforated stupas; the great stupa at the top. The round terraces are about 51, 38 and 26 m across.
    const X = ST.borobudur, SQ = [9.0, 8.2, 7.4, 6.7, 6.0, 5.4], h = 0.28, RD = [51, 38, 26].map(d => d / 2 / 13.7), hr = 0.2, RING = RD.map(r => r - 0.22);
    ground(root, { at: [X, 0, 0], w: 12, d: 12, name: "A colina sob o monumento" });
    const redent = (w, c = 0.28) => { const k = w / 2, q = [[k, -(k - 2 * c)], [k, k - 2 * c], [k - c, k - 2 * c], [k - c, k - c], [k - 2 * c, k - c], [k - 2 * c, k]], out = []; for (let r = 0; r < 4; r++) for (const p of q) { let [x, z] = p; for (let j = 0; j < r; j++) [x, z] = [-z, x]; out.push([x, z]); } return out; };
    const kg = asm('kama', root, { title: M.REALM3[0], sub: "o pé: seus relevos de causa e efeito cobertos" });
    const rg = asm('rupa', root, { title: M.REALM3[1], sub: "cinco terraços quadrados com galerias de relevos" });
    let y = 0; const top = [];
    SQ.forEach((w, i) => { slab(i ? rg : kg, redent(w, i ? 0.28 : 0.34), { at: [X, y, 0], h, pal: i ? 'paper' : 'dark', tone: 'mid', name: i ? `Terraço quadrado ${i + 1}, com a parede esculpida em relevos` : "Base oculta (relevos do Kamadhatu, encobertos)", ex: [0, 0.3 * i, 0] }); y += h; top.push(y); });
    // balustrades on terraces 1–5 (round the outer edge of each gallery), crowned with niches
    const niche = swarm(rg, mergeGeometries([box(0.12, 0.1, 0.1, 0.01).toNonIndexed(), new THREE.ConeGeometry(0.05, 0.1, 6).translate(0, 0.1, 0).toNonIndexed()]), 700, { pal: 'paper', tone: 'faint', name: "Nicho na balaustrada, com um Buda dentro (432 no total)" });
    niche.begin();
    for (let i = 0; i < 5; i++) {
      const pts = redent(SQ[i] - 0.12, 0.28); walls(rg, [...pts, pts[0]], { at: [X, top[i], 0], h: 0.16, t: 0.06, pal: 'paper', name: `Balaustrada da galeria ${i + 1}` });
      pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.floor(L / 0.32); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; niche.put(X + p[0] + (q[0] - p[0]) * t, top[i] + 0.16, p[1] + (q[1] - p[1]) * t); } });
    }
    niche.end();
    // a stair up the middle of each side, through a gateway at each level
    for (let r = 0; r < 4; r++) for (let i = 0; i < SQ.length; i++) {
      const d = SQ[i] / 2 + 0.12, [x, z] = [[d, 0], [0, d], [-d, 0], [0, -d]][r], sw = r % 2 ? [0.42, 0.3] : [0.3, 0.42];
      part(rg, box(sw[0], top[i] + 0.02, sw[1], 0.01), { pal: 'paper', tone: 'lo', name: "Escada, uma das quatro, reta pelo meio", pos: [X + x, (top[i] + 0.02) / 2, z] });
    }
    const ag = asm('arupa', root, { title: M.REALM3[2], sub: `três terraços circulares, ${M.STUPAS} stupas perfuradas` });
    const yr = [];
    RD.forEach((r, i) => { part(ag, cyl(r, hr, 64), { pal: 'paper', tone: 'mid', name: `Terraço circular ${i + 1}`, pos: [X, y + hr / 2, 0], ex: [0, 0.3 * (i + 6), 0] }); y += hr; yr.push(y); });
    const sg = asm('stupas', root, { title: `${M.STUPAS} stupas perfuradas`, sub: `${M.BORO.round.join(', ')} nos três terraços circulares, cada uma com um Buda` });
    const bellGeo = mergeGeometries([cyl(0.13, 0.04, 16).translate(0, 0.02, 0), lathe([[0.13, 0], [0.13, 0.1], [0.1, 0.2], [0.04, 0.25], [0, 0.26]], 16).translate(0, 0.04, 0), box(0.07, 0.05, 0.07, 0.005).translate(0, 0.32, 0), new THREE.ConeGeometry(0.025, 0.12, 8).translate(0, 0.4, 0)].map(g => g.index ? g.toNonIndexed() : g));
    const bells = swarm(sg, bellGeo, M.STUPAS, { pal: 'blue', tone: 'mid', name: "Stupa perfurada, uma treliça de pedra (um Buda dentro)" });
    bells.begin(); M.BORO.round.forEach((n, i) => { for (let k = 0; k < n; k++) { const a = TAU * k / n; bells.put(X + RING[i] * Math.sin(a), yr[i], RING[i] * Math.cos(a)); } }); bells.end();
    part(ag, new THREE.SphereGeometry(0.58, 32, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.9, 1), { pal: 'paper', tone: 'mid', name: "A grande stupa central", pos: [X, y, 0] });
    part(ag, box(0.24, 0.14, 0.24, 0.01), { pal: 'paper', tone: 'mid', name: "Base quadrada da torre (harmika)", pos: [X, y + 0.58, 0] });
    part(ag, new THREE.ConeGeometry(0.07, 0.5, 8), { pal: 'paper', tone: 'mid', name: "Pináculo da stupa central", pos: [X, y + 0.9, 0] });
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
    const pgp = asm('climber', root, { title: "A subida do peregrino", sub: "em volta de cada terraço, no sentido horário, do desejo à forma e ao sem-forma" });
    const pil = part(pgp, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'red', tone: 'hi', name: "Peregrino" }); pil.userData.home = null;
    const tr = trail(pgp, 400, { r: 0.03, name: "O caminho percorrido até agora" });
    let lvl = 0;
    labels.push(mark('pilgrim', () => pil.position.clone().add(V(0, 0.5, 0))), mark("72 stupas", () => V(X - 2.4, yr[0] + 0.8, -1.6), 'axis'),
      { ...mark('', () => V(X - 5.4, 0.3, 5.6), 'board'), text: () => `nível ${lvl + 2} · ${M.REALM3[M.realmOf(lvl)].split(',')[0]}` });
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
    ground(root, { at: [X, 0, 0], w: OX + 1.4, d: OZ + 1.4, name: "Planície de Angkor" });
    const st = M.STAGES.map(() => { const g = new THREE.Group(); root.add(g); return g; });
    const mg = asm('ocean', root, { title: "O fosso", sub: `${M.ANGKOR.moat} m de largura: o oceano em volta da montanha do mundo` }); mg.add(st[0]);
    for (const [x, z, w, d] of [[0, -(OZ - mw) / 2, OX, mw], [0, (OZ - mw) / 2, OX, mw], [-(OX - mw) / 2, 0, mw, OZ - 2 * mw], [(OX - mw) / 2, 0, mw, OZ - 2 * mw]])
      part(st[0], box(w, 0.05, d, 0.01), { pal: 'blue', tone: 'mid', name: "Fosso", pos: [X + x, 0.025, z] });
    const wg = asm('enclosure', root, { title: "O muro externo", sub: `${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, com o portal a oeste` }); wg.add(st[1]);
    const ow = OX - 2 * mw - 0.8, od = OZ - 2 * mw - 0.8;
    walls(st[1], [[-ow / 2, -od / 2], [ow / 2, -od / 2], [ow / 2, od / 2], [-ow / 2, od / 2], [-ow / 2, -od / 2]], { at: [X, 0, 0], h: 0.2, t: 0.1, name: "Muro externo do recinto (laterita)" });
    part(st[1], box(0.5, 0.3, 3.4, 0.02), { pal: 'paper', tone: 'mid', name: "Portal oeste (gopura), uma longa galeria", pos: [X - ow / 2, 0.15, 0] });
    // causeway: from across the moat, through the gate, to the temple; libraries and pools either side
    part(st[1], box(OX / 2 - 3.6, 0.07, 0.36, 0.01), { pal: 'paper', tone: 'mid', name: "Calçada elevada, ladeada por balaustradas de naga", pos: [X - OX / 4 - 1.8, 0.035, 0] });
    for (const s of [-1, 1]) { part(st[1], box(OX / 2 - 3.6, 0.06, 0.03, 0.005), { pal: 'paper', tone: 'lo', name: "Balaustrada de naga (serpente)", pos: [X - OX / 4 - 1.8, 0.1, s * 0.18] }); part(st[1], box(0.5, 0.2, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "Biblioteca", pos: [X - 4.6, 0.1, s * 1.5] }); part(st[1], box(0.7, 0.03, 0.5, 0.01), { pal: 'dark', tone: 'lo', name: "Pool", pos: [X - 5.3, 0.015, s * 1.7] }); }
    // the three galleries: each a roofed walkway round a rectangle, raised on a base, higher than the last
    const gal = (g, w, d, y0, hb, hw, name) => { part(g, box(w + 0.2, hb, d + 0.2, 0.01), { pal: 'paper', tone: 'mid', name: `${name}: base`, pos: [X, y0 + hb / 2, 0] }); const P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2], [-w / 2, -d / 2]];
      walls(g, P, { at: [X, y0 + hb, 0], h: hw, t: 0.22, pal: 'paper', name: `${name}: passagem com colunata` }); walls(g, P, { at: [X, y0 + hb + hw, 0], h: 0.06, t: 0.3, pal: 'base', name: `${name}: telhado em mísulas` }); return y0 + hb; };
    const gg = asm('galleries', root, { title: "Três galerias, cada uma mais alta", sub: "a primeira esculpida com o Batimento do Oceano de Leite" });
    [st[2], st[3], st[4]].forEach(g => gg.add(g));
    const y1 = gal(st[2], 215 / K, 187 / K, 0, 0.12, 0.2, "Primeira galeria: os longos relevos");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(st[2], box(0.4, 0.34, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "Pavilhão de canto da primeira galeria", pos: [X + sx * 215 / K / 2, y1 + 0.17, sz * 187 / K / 2] });
    part(st[2], box(0.5, 0.36, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "Entrada oeste da primeira galeria", pos: [X - 215 / K / 2, y1 + 0.18, 0] });
    for (const z of [-0.45, 0.45]) part(st[2], box(1.5, 0.2, 0.16, 0.01), { pal: 'paper', tone: 'lo', name: "Claustro em forma de cruz (Preah Poan)", pos: [X - 2.55, y1 + 0.1, z] });
    part(st[2], box(0.16, 0.2, 1.4, 0.01), { pal: 'paper', tone: 'lo', name: "Claustro em forma de cruz (Preah Poan)", pos: [X - 2.55, y1 + 0.1, 0] });
    const y2 = gal(st[3], 115 / K, 100 / K, 0, 0.32, 0.2, "Segunda galeria");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) tower(st[3], { at: [X + sx * 115 / K / 2, y2 + 0.2, sz * 100 / K / 2], r: 0.18, h: 0.4, sides: 12, bulge: 0.4, pal: 'paper', name: "Torre de canto da segunda galeria" });
    const y3 = gal(st[4], 60 / K, 60 / K, y2, 13 / K, 0.2, "Terceira galeria (Bakan), sobre sua base íngreme");
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const o of [-0.35, 0, 0.35]) { const along = dx ? [0, o] : [o, 0]; part(st[4], box(dx ? 0.36 : 0.14, 13 / K, dx ? 0.14 : 0.36, 0.01), { pal: 'paper', tone: 'lo', name: "Escada íngreme até o terceiro nível", pos: [X + dx * (30 / K + 0.15) + along[1] * 0 + along[0], y2 + 13 / K / 2, dz * (30 / K + 0.15) + along[1]] }); }
    // the towers: lotus buds of stacked tiers, the central one rising over the shrine
    const tg = asm('towers', root, { title: `${M.ANGKOR.towers} torres em quincunce`, sub: `os picos do Monte Meru; a central tem cerca de ${M.ANGKOR.tower} m de altura` }); tg.add(st[5]);
    const bud = (x, z, r, h, name) => { part(st[5], lathe(Array.from({ length: 13 }, (_, i) => { const t = i / 12, tier = Math.floor(t * 6) / 6; return [r * (1 - 0.85 * t) * (1 + 0.35 * Math.sin(Math.PI * Math.min(t * 1.2, 1))) * (1 - 0.06 * (t * 6 - Math.floor(t * 6))), h * t]; }), 16), { pal: 'red', tone: 'hi', name, pos: [X + x, y3, z] }); part(st[5], box(r * 1.7, 0.2, r * 1.7, 0.01), { pal: 'red', tone: 'mid', name: `${name}: base`, pos: [X + x, y3 + 0.1, z] }); };
    bud(0, 0, 0.36, M.ANGKOR.tower / K - y3, "Torre central, sobre o santuário de Vishnu");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bud(sx * 30 / K, sz * 30 / K, 0.22, (M.ANGKOR.tower / K - y3) * 0.7, "Torre de canto");
    labels.push(mark("torre central", () => V(X, M.ANGKOR.tower / K + 0.5, 0)), mark('moat', () => V(X + OX / 2 - 0.4, 0.3, OZ / 2 + 0.3), 'axis'), mark("Entrada oeste", () => V(X - OX / 2 - 0.6, 0.4, 0.6), 'axis'), mark("primeira galeria", () => V(X + 3.6, 0.7, 187 / K / 2 + 0.3), 'axis'));
    ups.push(s => { const r = M.stageU(M.U(s, 'angkor')); r[0] = 1; st.forEach((g, i) => { g.scale.set(1, Math.max(r[i], 1e-3), 1); g.visible = r[i] > 0.01; }); });
  }

  // ---------- 8.3 Jahangir: the emperor on his hourglass throne turning to the shaikh; the kings below, waiting ----------
  {
    // 25.3 × 18 cm: Jahangir, in profile facing left, sits on an hourglass throne against a huge halo of sun and crescent
    // moon, handing a book to the white-bearded shaikh; below the shaikh, the Ottoman sultan and James I; at the bottom
    // left Bichitr himself, holding up a painting; two putti write on the hourglass's base, two fly away above; a carpet
    const X = ST.jahangir, pan = panel(root, { at: [X, 0.2, 0], w: 2.8, h: 2.8 * M.JAH.h / M.JAH.w, frame: 0.1, pal: 'board', name: "A página do álbum" });
    const ar = pan.h / pan.w;
    outline(root, pan, [[0.03, 0.02], [0.97, 0.02], [0.97, 0.98], [0.03, 0.98]], { pal: 'dark', r: 0.01, name: "Moldura traçada da pintura", lift: 0.03 });
    const jg = asm('jahangir', root, { title: "Jahangir", sub: "entronizado sobre uma ampulheta, com um halo de sol e lua atrás de si" });
    blob(jg, pan, oval(0.68, 0.74, 0.22, 0.22 / ar, 40), { pal: 'base', tone: 'mid', name: "Halo: o sol, dourado resplandecente", lift: 0.01 });
    blob(jg, pan, [...oval(0.68, 0.7, 0.2, 0.2 / ar, 20, Math.PI * 1.15, Math.PI * 1.85), ...oval(0.68, 0.66, 0.16, 0.13 / ar, 20, Math.PI * 1.8, Math.PI * 1.2)], { pal: 'paper', tone: 'mid', name: "Lua crescente no halo", lift: 0.04 });
    blob(jg, pan, sm([[0.6, 0.53], [0.84, 0.53], [0.83, 0.58], [0.76, 0.6], [0.74, 0.7], [0.71, 0.72], [0.67, 0.71], [0.65, 0.66], [0.62, 0.6]], 40), { pal: 'dark', tone: 'hi', name: "Jahangir, sentado de pernas cruzadas", lift: 0.06 });
    blob(jg, pan, oval(0.685, 0.745, 0.035, 0.03, 16), { pal: 'paper', tone: 'hi', name: "Cabeça de Jahangir, de perfil, de turbante", lift: 0.08 });
    blob(jg, pan, [[0.66, 0.68], [0.6, 0.66], [0.6, 0.64], [0.67, 0.65]], { pal: 'dark', tone: 'hi', name: "Braço de Jahangir, estendendo o livro", lift: 0.08 });
    // the hourglass: two bulbs in a frame, its sands running out (the reign); a carpet under it
    blob(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.68, 0.33]], { pal: 'paper', name: "Trono em ampulheta: bulbo superior", lift: 0.04 });
    blob(jg, pan, [[0.68, 0.33], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14]], { pal: 'base', name: "Trono em ampulheta: bulbo inferior, a areia", lift: 0.04 });
    outline(jg, pan, [[0.6, 0.52], [0.8, 0.52], [0.72, 0.33], [0.8, 0.14], [0.6, 0.14], [0.68, 0.33]], { pal: 'ink', r: 0.014, name: "Trono em ampulheta", lift: 0.08 });
    for (const u of [0.58, 0.82]) guide(jg, pan, [u, 0.12], [u, 0.54], { pal: 'dark', r: 0.014, name: "Montante da moldura do trono", lift: 0.06 });
    blob(jg, pan, [[0.32, 0.03], [0.96, 0.03], [0.96, 0.12], [0.32, 0.12]], { pal: 'dark', name: "Tapete, estampado", lift: 0.02 });
    // the left column: the shaikh, the sultan, King James, Bichitr
    const fig = (g, u, v, pal, name, hat) => { blob(g, pan, sm([[u - 0.09, v], [u + 0.09, v], [u + 0.08, v + 0.1], [u + 0.04, v + 0.14], [u - 0.04, v + 0.14], [u - 0.08, v + 0.1]], 30), { pal, name, lift: 0.05 }); blob(g, pan, oval(u + 0.01, v + 0.17, 0.035, 0.028, 14), { pal: 'paper', name: `${name}: rosto`, lift: 0.07 }); if (hat) blob(g, pan, hat(u, v + 0.17), { pal: 'dark', name: `${name}: cocar`, lift: 0.09 }); };
    const sh = asm('shaikh', root, { title: M.SITTERS[0], sub: "recebendo o livro: o imperador o prefere" });
    fig(sh, 0.38, 0.62, 'dark', M.SITTERS[0], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(sh, pan, [[0.37, 0.765], [0.41, 0.765], [0.395, 0.72]], { pal: 'paper', tone: 'hi', name: "A barba branca do xeique", lift: 0.1 });
    const kg = asm('rulers', root, { title: "Os reis", sub: "um sultão otomano e Jaime I da Inglaterra, deixados de lado" });
    fig(kg, 0.28, 0.42, 'blue', M.SITTERS[1], (u, v) => oval(u + 0.01, v + 0.035, 0.045, 0.025, 14));
    fig(kg, 0.3, 0.22, 'blue', M.SITTERS[2], (u, v) => [[u - 0.04, v + 0.02], [u + 0.06, v + 0.02], [u + 0.045, v + 0.07], [u - 0.025, v + 0.07]]);
    const bi = asm('bichitr', root, { title: "O próprio Bichitr", sub: "na parte de baixo, segurando uma pintura: um autorretrato" });
    fig(bi, 0.14, 0.04, 'dark', M.SITTERS[3], (u, v) => oval(u + 0.01, v + 0.03, 0.035, 0.015, 12));
    blob(bi, pan, [[0.2, 0.08], [0.28, 0.08], [0.28, 0.15], [0.2, 0.15]], { pal: 'paper', name: "A pintura que Bichitr oferece (cavalos e um elefante)", lift: 0.09 });
    const pu = asm('putti', root, { title: "Quatro putti", sub: "cupidos tomados de empréstimo às gravuras europeias: dois acima, dois junto à ampulheta" });
    for (const [u, v, nm] of [[0.12, 0.9, "Putto atirando uma flecha para cima"], [0.86, 0.92, "Putto cobrindo os olhos, com o arco quebrado"], [0.55, 0.16, "Putto escrevendo na ampulheta"], [0.86, 0.16, "Putto escrevendo na ampulheta"]]) blob(pu, pan, sm([[u - 0.035, v - 0.03], [u + 0.035, v - 0.03], [u + 0.03, v + 0.02], [u, v + 0.045], [u - 0.03, v + 0.02]], 16), { pal: 'base', name: nm, lift: 0.06 });
    const bkg = asm('book', root, { title: "O livro", sub: "passado do imperador ao sufi" });
    const gaze = guide(bkg, pan, [0.67, 0.745], [0.42, 0.79], { pal: 'red', r: 0.02, name: "O olhar do imperador para o xeique", lift: 0.12 });
    const book = part(bkg, box(0.12, 0.09, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "O livro" }); book.userData.home = null;
    labels.push(mark("o livro", () => pan.P(0.5, 0.86, 0.3)), mark('kings', () => pan.P(-0.1, 0.4, 0.2), 'axis'), mark('hourglass', () => pan.P(1.12, 0.3, 0.2), 'axis'), mark("Bichitr", () => pan.P(-0.08, 0.1, 0.2), 'axis'));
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
    ground(root, { at: [X, 0, -1.2], w: G + 3, d: G + 5.4, name: "Agra" });
    part(root, box(G + 3, 0.04, 1.2, 0.01), { pal: 'dark', tone: 'faint', name: "Rio Yamuna", pos: [X, 0.02, zT - 1.95], mat: shadeMat('dark', { opacity: 0.16 }) });
    part(root, box(G + 0.6, 0.08, 2.1, 0.01), { pal: 'base', tone: 'lo', name: "Terraço à beira do rio (arenito vermelho)", pos: [X, 0.04, zT] });
    const wg = asm('water', root, { title: "A água do jardim", sub: "canais que dividem um charbagh em quatro, com um tanque no centro" });
    part(wg, box(0.22, 0.06, G, 0.01), { pal: 'blue', tone: 'mid', name: "Canal norte–sul", pos: [X, 0.04, 0] }); part(wg, box(G, 0.06, 0.22, 0.01), { pal: 'blue', tone: 'mid', name: "Canal leste–oeste", pos: [X, 0.04, 0] });
    part(wg, box(0.9, 0.12, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "Plataforma elevada de mármore do tanque", pos: [X, 0.06, 0] });
    part(wg, box(0.62, 0.05, 0.62, 0.01), { pal: 'blue', tone: 'mid', name: "Tanque central (al-Kawthar)", pos: [X, 0.13, 0] });
    const gg = asm('charbagh', root, { title: "O charbagh", sub: "quatro quadrantes, cada um dividido de novo em quatro" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const a of [-1, 1]) for (const b of [-1, 1]) part(gg, box(G / 4 - 0.22, 0.04, G / 4 - 0.22, 0.01), { pal: 'base', tone: 'lo', name: "Canteiro do jardim (rebaixado, antes plantado com flores e árvores frutíferas)", pos: [X + sx * G / 4 + a * G / 8, 0.02, sz * G / 4 + b * G / 8] });
    const cyp = swarm(gg, new THREE.ConeGeometry(0.07, 0.34, 8).translate(0, 0.17, 0), 60, { pal: 'dark', tone: 'lo', name: "Cipreste (uma alameda ao longo da água)" });
    cyp.begin(); for (let i = 0; i < 12; i++) for (const sx of [-1, 1]) { const z = -G / 2 + 0.35 + (G - 0.7) * i / 11; if (Math.abs(z) > 0.6) cyp.put(X + sx * 0.3, 0, z); } cyp.end();
    walls(gg, [[-G / 2, -G / 2], [G / 2, -G / 2], [G / 2, G / 2], [-G / 2, G / 2], [-G / 2, -G / 2]], { at: [X, 0, 0], h: 0.22, t: 0.08, pal: 'base', name: "Muro do jardim (arenito vermelho)" });
    for (const [sx, sz] of [[-1, 1], [1, 1]]) { part(gg, cyl(0.16, 0.34, 8), { pal: 'base', tone: 'mid', name: "Pavilhão de canto", pos: [X + sx * G / 2, 0.17, sz * G / 2] }); }
    // the great gate: a block with a central arch, small domed kiosks along its top, a tower at each corner
    part(gg, box(1.3, 0.6, 0.55, 0.02), { pal: 'base', tone: 'mid', name: "Grande portão (darwaza), arenito vermelho", pos: [X, 0.3, G / 2] });
    part(gg, box(0.36, 0.42, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "Grande portão: seu arco", pos: [X, 0.25, G / 2 - 0.28] });
    for (let i = 0; i < 11; i++) part(gg, new THREE.SphereGeometry(0.035, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Pequeno quiosque com cúpula no portão (onze de cada lado)", pos: [X - 0.45 + 0.09 * i, 0.6, G / 2 - 0.2] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { part(gg, cyl(0.06, 0.66, 8), { pal: 'base', tone: 'mid', name: "Torre de canto do portão", pos: [X + sx * 0.65, 0.33, G / 2 + sz * 0.27] }); part(gg, new THREE.SphereGeometry(0.06, 10, 6, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Quiosque na torre de canto do portão", pos: [X + sx * 0.65, 0.66, G / 2 + sz * 0.27] }); }
    // the tomb (red), on its plinth
    const tg = asm('tomb', root, { title: "O túmulo de Mumtaz Mahal", sub: `mármore branco incrustado de pedras; cerca de ${M.TAJ.h} m até o coroamento` });
    const P0 = 0.08, ph = 6.7 / 50, PW = 95 / 50, TW = 57 / 50, c = 0.2, th = 0.66, yb = P0 + ph;
    part(tg, box(PW, ph, PW, 0.01), { pal: 'paper', tone: 'mid', name: "Plinto de mármore", pos: [X, P0 + ph / 2, zT] });
    const k = TW / 2, oct = [[k - c, -k], [k, -k + c], [k, k - c], [k - c, k], [-k + c, k], [-k, k - c], [-k, -k + c], [-k + c, -k]];
    slab(tg, oct, { at: [X, yb, zT], h: th, pal: 'red', tone: 'hi', name: "Túmulo: um quadrado com cantos chanfrados" });
    // the arches: on each face a great portal in a raised frame, two smaller arches stacked either side; more on the chamfers
    const archShape = (w, hh) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, hh * 0.68); s.quadraticCurveTo(-w / 2, hh * 0.9, 0, hh); s.quadraticCurveTo(w / 2, hh * 0.9, w / 2, hh * 0.68); s.lineTo(w / 2, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };
    for (let f = 0; f < 4; f++) {
      const a = f * Math.PI / 2, n = V(Math.sin(a), 0, Math.cos(a)), t = V(Math.cos(a), 0, -Math.sin(a));
      const at = (along, y, out) => [X + n.x * (k + out) + t.x * along, yb + y, zT + n.z * (k + out) + t.z * along];
      part(tg, box(0.48, th + 0.06, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Grande portal (pishtaq), emoldurado por caligrafia", pos: at(0, (th + 0.06) / 2, 0.02), rot: [0, a, 0] });
      part(tg, archShape(0.3, 0.48), { pal: 'ink', tone: 'mid', name: "Arco ogival do portal", pos: at(0, 0.04, 0.04), rot: [0, a, 0] });
      for (const s of [-1, 1]) for (const y of [0.04, 0.36]) part(tg, archShape(0.16, 0.24), { pal: 'ink', tone: 'mid', name: "Arco menor, empilhado em dois níveis", pos: at(s * 0.37, y, 0.005), rot: [0, a, 0] });
      const ca = a + Math.PI / 4, cn = V(Math.sin(ca), 0, Math.cos(ca)), cr = (k - c / 2) * Math.SQRT2 - c * 0.2;
      for (const y of [0.04, 0.36]) part(tg, archShape(0.14, 0.24), { pal: 'ink', tone: 'mid', name: "Arco no canto chanfrado", pos: [X + cn.x * cr, yb + y, zT + cn.z * cr], rot: [0, ca, 0] });
    }
    const yt = yb + th;
    part(tg, cyl(0.37, 0.16, 32), { pal: 'red', tone: 'hi', name: "Tambor sob a cúpula", pos: [X, yt + 0.08, zT] });
    part(tg, lathe([[0.37, 0], [0.43, 0.1], [0.46, 0.2], [0.43, 0.32], [0.33, 0.42], [0.18, 0.5], [0.05, 0.55], [0.0, 0.56]], 40), { pal: 'red', tone: 'hi', name: "Cúpula bulbosa, mais larga que seu tambor", pos: [X, yt + 0.16, zT] });
    part(tg, lathe([[0.08, 0], [0.06, 0.04], [0.02, 0.06], [0, 0.07]], 16), { pal: 'red', tone: 'hi', name: "Lótus invertido na cúpula", pos: [X, yt + 0.7, zT] });
    part(tg, cyl(0.012, M.TAJ.h / 50 - (yt + 0.77), 8), { pal: 'red', tone: 'hi', name: "Remate (dourado)", pos: [X, (yt + 0.77 + M.TAJ.h / 50) / 2, zT] });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * 0.38, z = zT + sz * 0.38;
      part(tg, cyl(0.11, 0.04, 8), { pal: 'red', tone: 'hi', name: "Chhatri (quiosque com cúpula): base", pos: [x, yt + 0.02, z] });
      for (let i = 0; i < 8; i++) { const b = TAU * i / 8; part(tg, cyl(0.008, 0.14, 6), { pal: 'red', tone: 'hi', name: "Chhatri: pilar", pos: [x + 0.09 * Math.cos(b), yt + 0.11, z + 0.09 * Math.sin(b)] }); }
      part(tg, new THREE.SphereGeometry(0.11, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.2, 1), { pal: 'red', tone: 'hi', name: "Chhatri: pequena cúpula", pos: [x, yt + 0.18, z] });
    }
    const mg = asm('minarets', root, { title: "Quatro minaretes", sub: "nos cantos do plinto, levemente inclinados para fora" });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = X + sx * (PW / 2 - 0.08), z = zT + sz * (PW / 2 - 0.08), mh = 0.8, g = new THREE.Group(); g.position.set(x, yb, z); g.rotation.set(sz * 0.012, 0, -sx * 0.012); mg.add(g);
      part(g, cyl(0.055, mh, 14, 0.04), { pal: 'paper', tone: 'mid', name: "Minarete, afunilando", pos: [0, mh / 2, 0] });
      for (const y of [0.27, 0.53, mh]) part(g, cyl(0.08, 0.025, 14), { pal: 'paper', tone: 'mid', name: "Sacada do minarete", pos: [0, y, 0] });
      part(g, new THREE.SphereGeometry(0.06, 12, 6, 0, TAU, 0, Math.PI / 2).scale(1, 1.3, 1), { pal: 'paper', tone: 'mid', name: "Quiosque no alto do minarete", pos: [0, mh + 0.08, 0] });
    }
    const fl = asm('flank', root, { title: "Mesquita e salão de hóspedes", sub: "imagens espelhadas, a oeste e a leste do túmulo" });
    for (const sx of [-1, 1]) {
      const x = X + sx * 2.45, nm = sx < 0 ? "Mesquita (oeste)" : "Salão de hóspedes (leste), seu gêmeo";
      part(fl, box(1.15, 0.36, 0.5, 0.02), { pal: 'base', tone: 'mid', name: `${nm}, arenito vermelho`, pos: [x, 0.08 + 0.18, zT] });
      part(fl, box(0.36, 0.46, 0.06, 0.01), { pal: 'base', tone: 'mid', name: `${nm}: portal central`, pos: [x, 0.08 + 0.23, zT + 0.27] });
      for (const dx of [-0.36, 0, 0.36]) part(fl, new THREE.SphereGeometry(dx ? 0.1 : 0.14, 14, 8, 0, TAU, 0, Math.PI / 2).scale(1, 1.25, 1), { pal: 'paper', tone: 'mid', name: `${nm}: cúpula`, pos: [x + dx, 0.44, zT] });
    }
    const vis = asm('visitor', root, { title: "Um visitante", sub: "entrando pelo portal sul, com o túmulo adiante, do outro lado do jardim" });
    const v = part(vis, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'dark', tone: 'hi', name: "Visitante" }); v.userData.home = null;
    labels.push(mark('tomb', () => V(X, 2.1, zT)), mark('pool', () => V(X + 1.0, 0.4, 0.5), 'axis'), mark("Yamuna", () => V(X + 3.6, 0.2, zT - 1.95), 'axis'), mark('gate', () => V(X + 1.2, 0.8, G / 2), 'axis'), mark('mosque', () => V(X - 2.45, 0.9, zT), 'axis'));
    ups.push(s => { const kk = M.tajWalk(M.U(s, 'taj')); v.position.set(X + 0.45, 0.12, G / 2 + 0.2 - (G / 2 + 0.2 - (zT + 1.3)) * kk); });
  }

  // ---------- 8.4 Ryoan-ji: fifteen rocks on raked gravel; walk the veranda and at least one is always hidden ----------
  {
    // about 25 × 10 m of white gravel, raked in straight lines and in rings round each group of rocks; the rocks low and
    // irregular, each group in a cushion of moss; the low earthen wall on the far (south) and west sides capped with a
    // little tiled roof; the veranda of the abbot's hall along the north side, where the viewer sits
    const X = ST.ryoanji, W = M.RYO.w, D = M.RYO.d, Z0 = M.RYO.veranda;
    const gg = asm('gravel', root, { title: "Cascalho branco rastelado", sub: `cerca de ${W} × ${D} m: paisagem seca (karesansui)` });
    part(gg, box(W, 0.08, D, 0.01), { pal: 'board', tone: 'faint', name: "Cascalho rastelado", pos: [X, 0.04, 0] });
    const seg = [], inRing = (x, z) => M.ROCKS.some(([rx, rz, r]) => Math.hypot(x - rx, z - rz) < r * 2.3);
    for (let z = -D / 2 + 0.25; z < D / 2; z += 0.3) { let on = false, x0 = 0; for (let x = -W / 2; x <= W / 2 + 1e-6; x += 0.1) { const ok = x < W / 2 - 0.05 && !inRing(x, z); if (ok && !on) { on = true; x0 = x; } if (!ok && on) { on = false; seg.push(X + x0, 0.085, z, X + x, 0.085, z); } } }
    for (const [x, z, r] of M.ROCKS) for (const k of [1.5, 1.9, 2.3]) { const n = 28; for (let i = 0; i < n; i++) { const a = TAU * i / n, b = TAU * (i + 1) / n; seg.push(X + x + r * k * Math.cos(a), 0.09, z + r * k * Math.sin(a), X + x + r * k * Math.cos(b), 0.09, z + r * k * Math.sin(b)); } }
    lines(gg, seg, COLOR.lo);
    const ewg = asm('earthwall', root, { title: "O muro de terra", sub: "argila misturada com óleo, manchada à medida que o óleo vaza" });
    walls(ewg, [[-W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]], { at: [X, 0, 0], h: 1.6, t: 0.3, pal: 'base', name: "Parede de terra (argila manchada de óleo)" });
    for (const [x, z, L, ry] of [[-W / 2, 0, D + 0.3, Math.PI / 2], [0, D / 2, W + 0.3, 0]]) part(ewg, hipGeo(L, 0.7, 0.3, L - 0.2), { pal: 'dark', tone: 'mid', name: "Telhado de telhas coroando o muro", pos: [X + x, 1.6, z], rot: [0, ry, 0] });
    const vg = asm('veranda', root, { title: "A varanda do salão do abade", sub: "de onde o jardim é visto, sentado" });
    part(vg, box(W + 1, 0.5, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "Varanda (tábuas de madeira)", pos: [X, 0.25, Z0 - 0.3] });
    part(vg, box(W + 1, 0.15, 0.4, 0.02), { pal: 'paper', tone: 'lo', name: "Degrau descendo para o jardim", pos: [X, 0.08, Z0 + 0.6] });
    const rg = asm('rocks', root, { title: `${M.RYO.rocks} rochas em cinco grupos`, sub: `${M.RYO.groups.join(', ')}, assentadas no musgo` });
    const paper = shadeMat('paper'), red = shadeMat('red');
    let seed = 21; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const rockGeo = r => { const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.75 + 0.45 * rnd(); p.setXYZ(i, p.getX(i) * k * 1.15, Math.max(p.getY(i), -0.1 * r) * k * 0.62, p.getZ(i) * k * 0.9); } g.computeVertexNormals(); return g; };
    const rocks = M.ROCKS.map(([x, z, r], j) => {
      part(rg, new THREE.CylinderGeometry(r * 1.35, r * 1.45, 0.05, 16), { pal: 'base', tone: 'lo', name: "Musgo em volta da rocha", pos: [X + x, 0.1, z] });
      const m = part(rg, rockGeo(r), { pal: 'paper', tone: 'mid', name: `Rocha ${j + 1}`, pos: [X + x, 0.12, z], rot: [0, TAU * rnd(), 0] }); m.userData.home = null; return m;
    });
    const sgp = asm('sight', root, { title: "Um observador sentado e as linhas de visão", sub: "de qualquer lugar na varanda, pelo menos uma rocha fica escondida" });
    const eye = part(sgp, new THREE.SphereGeometry(0.22, 14, 10), { pal: 'blue', tone: 'hi', name: "Observador sentado na varanda" }); eye.userData.home = null;
    const rays = M.ROCKS.map(() => { const r = rod(sgp, { r: 0.025, pal: 'blue', name: "Linha de visada" }); r.userData.home = null; return r; });
    let hid = [];
    const tgt = V();
    labels.push({ ...mark('', () => V(X - W / 2, 0.3, Z0 - 1.6), 'board'), text: () => `${M.RYO.rocks - hid.length} de ${M.RYO.rocks} rochas à vista` }, mark('veranda', () => V(X + W / 2 + 1.2, 0.6, Z0), 'axis'),
      mark('hidden', () => hid.length ? rocks[hid[0]].position.clone().add(V(0, 1.0, 0)) : null));
    ups.push(s => {
      const vx = M.viewX(M.U(s, 'ryoanji')); hid = M.hiddenFrom(vx);
      eye.position.set(X + vx, 0.75, Z0);
      rocks.forEach((m, j) => { const h = hid.includes(j); m.material = h ? red : paper; rays[j].visible = !h; if (!h) setRod(rays[j], eye.position, tgt.copy(m.position).setY(0.3)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
