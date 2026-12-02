// The figure: one scene per topic, spread along +x, the camera flying between them page by page. Maps are paper relief
// of hex tiles (../maps.js); the rest are paper dioramas and graph paper.
// Colour code. On the maps red is England and Britain (its colonies, its trade), blue is France (New France and
// Louisiana; on the trade map, the Dutch carriers the Navigation Acts shut out), dark is Spain (New Spain, Florida,
// New Mexico; on the trade map, the West African coast the captives were taken from), ink the Dutch (New Netherland).
// On the interactions map red pins are wars and blue pins treaties and alliances, settled land raised in base. On the
// slavery chart red is the southern colonies, blue the middle colonies, dark New England. In the dioramas the
// English town is red, the French post blue, the Spanish mission dark, the Dutch fort ink.
// Every moving thing runs on loops whose periods divide the scene's run, and every map's year runs forward and back.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, army } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

// where each scene sits along x, and the maps' sizes (pages.js frames its cameras with mapPt)
export const ST = { cover: 0, settle: 48, regions: 96, trade: 146, meet: 200, slave: 252, culture: 290, line: 330 };
export const MAP = {
  cover: { key: 'na', width: 30, crop: [-112, -58, 16, 53] },
  regions: { key: 'east', width: 22, crop: [-86, -64, 28.5, 47.5] },
  trade: { key: 'atlantic', width: 38, crop: [-92, 16, -10, 60] },
  meet: { key: 'na', width: 36, crop: [-108, -66, 28, 47.5] },
};
// a map's world point [x, z] for (lon, lat), the same projection hexMap uses: for cameras and labels set up front
export function mapPt(which, lon, lat) {
  const { key, width } = MAP[which], m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}

const TAU = 2 * Math.PI, INF = Infinity;
const { frac, smooth, shown } = M;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
let seed = 16070;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);
const fmt = n => Math.round(n).toLocaleString('en-US');
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const showG = (g, s) => { g.visible = s > 0.01; g.scale.setScalar(Math.max(s, 1e-3)); };

// many copies of one small solid (crops, sheets, squares): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s, q = Q0) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a map layer whose tiles each show over dated intervals ivOf(tile) → [[from, to], …] (null: never); year(y) sets it
// ramp: years a tile takes to rise, so a front flows across tiles rather than flipping them
function dated(map, parent, ivOf, { ramp = 5, ...opts } = {}) {
  const iv = new Map();
  for (const t of map.tiles) { const v = ivOf(t); if (v && v.length) iv.set(t.i, v); }
  const L = map.layer(parent, { where: t => iv.has(t.i), ...opts });
  let last = NaN;
  L.year = y => { if (Math.abs(y - last) < 0.05) return; last = y; L.set(t => { let u = 0; for (const [a, b] of iv.get(t.i)) u = Math.max(u, shown(y, a, b, ramp)); return u; }); };
  return L;
}
// the nearest post of a list that covers a place: { y, d } (y = Infinity: none); y is when the post's circle, filling
// outward from the post over POST_GROW years, reaches the place
function covering(posts, lon, lat) {
  let best = { y: INF, d: INF };
  for (const [, y0, lo, la, r] of posts) { const d = Math.hypot((lon - lo) * Math.cos(lat * Math.PI / 180), lat - la); if (d < r && d < best.d) best = { y: y0 + M.POST_GROW * d / r, d }; }
  return best;
}
const NM = (lon, lat) => lon < -104 && lat > 33;      // the Pueblo country of New Mexico, emptied of Spaniards 1680–1692
const spainIv = y0 => (y0 < M.PUEBLO.revolt ? [[y0, M.PUEBLO.revolt], [M.PUEBLO.back, INF]] : [[Math.max(y0, M.PUEBLO.back), INF]]);
const NEW_SPAIN = ['Mexico', "Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Cuba", "Cộng hòa Dominica", "Puerto Rico"];
const nova = t => t.country === 'Canada' && t.lon > -66.4 && t.lat < 46.0 && t.lat > 43.3;   // peninsular Nova Scotia (Acadia)
// who held a tile when, on the North America maps: { brit, france, spain, dutch } → intervals
function holders(t) {
  const H = {};
  if (t.country === 'USA') {
    const b = M.britYear(t.lon, t.lat, t.state);
    if (b < INF) H.brit = [[b, INF]];
    const s = covering(M.SPAIN, t.lon, t.lat), f = covering(M.FRANCE, t.lon, t.lat), d = covering(M.DUTCH, t.lon, t.lat);
    if (d.y < INF) H.dutch = [[d.y, M.dutchLost(t.lon, t.lat)]];
    if (!H.brit) { if (s.d < f.d) H.spain = NM(t.lon, t.lat) ? spainIv(s.y) : [[s.y, INF]]; else if (f.y < INF) H.france = [[f.y, INF]]; }
  } else if (nova(t)) { H.france = [[1605, M.ACADIA_TO_BRITAIN]]; H.brit = [[M.ACADIA_TO_BRITAIN, INF]]; }
  else if (t.country === 'Canada') { const f = covering(M.FRANCE, t.lon, t.lat); if (f.y < INF) H.france = [[f.y, INF]]; }
  else if (t.country === 'Haiti') { H.spain = [[-9999, M.SAINT_DOMINGUE]]; H.france = [[M.SAINT_DOMINGUE, INF]]; }
  else if (t.country === 'Jamaica') { H.spain = [[-9999, M.JAMAICA]]; H.brit = [[M.JAMAICA, INF]]; }
  else if (NEW_SPAIN.includes(t.country)) H.spain = [[-9999, INF]];
  return H;
}

// ---------- small dioramas' parts ----------
function tower(g, { at: [x, y, z], w = 0.3, h = 1.1, pal = 'paper', name, cap = 'base' }) {
  part(g, box(w, h, w, 0.01), { pal, tone: 'mid', name, pos: [x, y + h / 2, z] });
  part(g, new THREE.ConeGeometry(w * 0.78, w * 1.3, 4).rotateY(Math.PI / 4), { pal: cap, tone: 'mid', name, pos: [x, y + h + w * 0.65, z], ex: [0, 0.4, 0] });
}
function windmill(g, { at: [x, y, z], s = 1, name = "Cối xay gió" }) {
  part(g, cyl(0.32 * s, 1.0 * s, 8, 0.22 * s), { pal: 'paper', tone: 'mid', name, pos: [x, y + 0.5 * s, z] });
  part(g, new THREE.ConeGeometry(0.27 * s, 0.3 * s, 8), { pal: 'ink', tone: 'mid', name, pos: [x, y + 1.13 * s, z], ex: [0, 0.4, 0] });
  const hub = new THREE.Group(); hub.position.set(x, y + 0.95 * s, z + 0.3 * s); g.add(hub);
  for (let k = 0; k < 4; k++) { const b = part(hub, box(0.13 * s, 0.75 * s, 0.015 * s, 0.005), { pal: 'board', tone: 'mid', name, pos: [0, 0.42 * s, 0] }); b.userData.home = null; const p = new THREE.Group(); p.rotation.z = k * Math.PI / 2; hub.add(p); p.add(b); }
  return hub;
}
const leafGeo = new THREE.SphereGeometry(0.12, 12, 8).scale(1, 0.14, 0.42);
function tobacco(g, x, y, z, s = 1, name = "Thuốc lá") {
  part(g, cyl(0.016 * s, 0.42 * s, 6), { pal: 'dark', tone: 'lo', name, pos: [x, y + 0.21 * s, z] });
  for (let k = 0; k < 4; k++) { const m = part(g, leafGeo, { pal: 'paper', tone: 'mid', name, pos: [x, y + (0.1 + 0.09 * k) * s, z], rot: [0.5, k * 1.7, 0] }); m.scale.setScalar(s * (1.15 - 0.15 * k)); }
}
const barrelGeo = (() => { const p = []; for (let i = 0; i <= 10; i++) { const v = i / 10; p.push(new THREE.Vector2(0.11 + 0.03 * Math.sin(Math.PI * v), -0.16 + 0.32 * v)); } return new THREE.LatheGeometry(p, 18); })();
const sheafGeo = new THREE.ConeGeometry(0.09, 0.34, 10);
const fishGeo = new THREE.SphereGeometry(1, 12, 8).scale(0.13, 0.04, 0.035);
const domeGeo = new THREE.SphereGeometry(0.28, 18, 9, 0, TAU, 0, Math.PI / 2);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (which, parent, opts = {}) => hexMap(parent, MAP[which].key, { at: [ST[which], 0, 0], width: MAP[which].width, crop: MAP[which].crop, ...opts });

  // ---------- page 0: North America, 1600–1754: four empires' footprints, tile by tile ----------
  let coverY = M.COVER.from;
  {
    const lg = asm('na', root, { title: "Bắc Mỹ", sub: "vùng đất, 1600–1754" });
    const map = mapOf('cover', lg);
    const H = new Map(map.tiles.map(t => [t.i, holders(t)]));
    const by = k => t => H.get(t.i)[k] || null;
    const bg = asm('brit', root, { title: "Các thuộc địa Anh", sub: "các nông trại định cư dọc bờ Đại Tây Dương" });
    const fg = asm('france', root, { title: "Tân Pháp và Louisiana", sub: "các trạm buôn bán lông thú và trạm truyền giáo dọc các con sông" });
    const sg = asm('spain', root, { title: "Tân Tây Ban Nha và các vùng biên giới của nó", sub: "các trạm truyền giáo và đồn lũy ở Florida, New Mexico, Texas" });
    const dg = asm('dutch', root, { title: "Tân Hà Lan", sub: "người Hà Lan trên sông Hudson, 1614–1664" });
    const Ls = [dated(map, bg, by('brit'), { pal: 'red', name: "Khu định cư của Anh" }), dated(map, fg, by('france'), { pal: 'blue', name: "Các trạm của Pháp" }),
      dated(map, sg, by('spain'), { pal: 'dark', name: "Đất của Tây Ban Nha" }), dated(map, dg, by('dutch'), { pal: 'ink', name: "Các trạm của Hà Lan", lift: 0.16 })];
    // dx, dz: each pin's label nudged off its neighbours' (Santa Fe in from the map's edge, the Gulf pair apart)
    const pins = [[bg, "Jamestown", 1607, -76.78, 37.21], [fg, "Quebec", 1608, -71.21, 46.81], [sg, "Santa Fe", 1610, -105.94, 35.69, 0.3, 1.3], [dg, 'New Amsterdam', 1625, -74.01, 40.7, 1.5, 0.3],
      [bg, "Boston", 1630, -71.06, 42.36, 1.2, 0], [bg, 'Charles Town', 1670, -79.93, 32.78], [fg, "New Orleans", 1718, -90.07, 29.95, -0.6, 1.25], [sg, "St. Augustine", 1565, -81.31, 29.9, 2.5, 0.4]]
      .map(([g, name, y0, lo, la, dx = 0, dz = 0]) => ({ g: map.pin(g, lo, la, { name, s: 1.3, pal: 'ink' }), name, y0, lo, la, off: V(dx, 0.25, dz) }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const when = (a, b, at) => () => coverY >= a && coverY < b ? at : null;
    labels.push(
      mark("Tân Tây Ban Nha", () => P(-101, 22.5)), mark("Tân Pháp", () => coverY > 1610 ? P(-74.5, 48.6) : null), mark("Louisiana", when(1700, 9999, P(-92.5, 33.5))),
      mark("Florida thuộc Tây Ban Nha", () => P(-83.5, 28.2)), mark("New Mexico", () => coverY < M.PUEBLO.revolt || coverY > M.PUEBLO.back + 2 ? P(-106.5, 37.2) : null),
      mark("Cuộc nổi dậy Pueblo, 1680", when(M.PUEBLO.revolt, M.PUEBLO.back + 2, P(-106.5, 37.2))), mark("Tân Hà Lan", when(1626, M.NN.lost, P(-73.2, 43.4))),
      mark("Các thuộc địa Anh", () => coverY > 1640 ? P(-70.5, 35.5) : null), mark("Nova Scotia, thuộc Anh năm 1713", when(M.ACADIA_TO_BRITAIN, 9999, P(-61.5, 42.6))),
      ...pins.filter(p => p.name !== 'Charles Town').map(p => mark(`${p.name} ${p.y0}`, () => coverY >= p.y0 && (p.name !== 'New Amsterdam' || coverY < M.NN.lost) ? p.g.top().add(p.off) : null, 'tick')),
      { ...mark('', () => P(-63, 31.5, 0.2), 'board'), text: () => `${Math.round(coverY)}` });
    ups.push(s => {
      coverY = M.coverYear(s.c);
      for (const L of Ls) L.year(coverY);
      for (const p of pins) showG(p.g, shown(coverY, p.y0, p.name === 'New Amsterdam' ? M.NN.lost : INF, 2));
      map.flush();
    });
  }

  // ---------- 2.2 how each empire settled: four dioramas on one shelf ----------
  {
    const X = ST.settle, W = 5.2, D = 4.2, xs = [X - 2.8, X + 2.8, X - 2.8, X + 2.8], zs = [-2.6, -2.6, 2.6, 2.6];
    // each diorama's assembly sits at its row's z; labels add it back
    const at = (k, x, y, z) => V(x, y, z + zs[k]);
    const board = (g, x, name) => part(g, box(W, 0.12, D, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });
    const rows = (g, x0, z0, n, len, name) => { for (let i = 0; i < n; i++) part(g, box(len, 0.05, 0.12, 0.02), { pal: 'base', tone: 'lo', name, pos: [x0, 0.025, z0 + i * 0.28] }); };
    // Spain: a mission church and its bell tower, a presidio, fields worked by Native converts
    const sp = asm('mission', root, { title: "Một trạm truyền giáo và đồn lũy Tây Ban Nha", sub: "cải đạo, lao động cưỡng bức và binh lính" });
    { const x = xs[0]; sp.position.z = zs[0];
      board(sp, x, "Tân Tây Ban Nha");
      const ch = house(sp, { pal: 'paper', roof: 'dark', w: 1.4, d: 0.8, h: 0.75, name: "Nhà thờ của trạm truyền giáo" }); ch.position.set(x - 0.9, 0, -1.0);
      tower(sp, { at: [x - 0.05, 0, -1.0], w: 0.38, h: 1.35, pal: 'paper', cap: 'dark', name: "Tháp chuông" });
      part(sp, box(0.04, 0.3, 0.04, 0.005), { pal: 'ink', tone: 'mid', name: "Thập tự giá", pos: [x - 0.05, 2.0, -1.0] }); part(sp, box(0.18, 0.04, 0.04, 0.005), { pal: 'ink', tone: 'mid', name: "Thập tự giá", pos: [x - 0.05, 2.06, -1.0] });
      for (const [dx, dz, w, d] of [[0, -0.75, 1.6, 0.1], [0, 0.75, 1.6, 0.1], [-0.75, 0, 0.1, 1.6], [0.75, 0, 0.1, 1.6]]) part(sp, box(w, 0.32, d, 0.02), { pal: 'dark', tone: 'mid', name: "Tường đồn lũy", pos: [x + 1.5 + dx, 0.16, -0.9 + dz] });
      rows(sp, x - 0.4, 0.5, 5, 3.4, "Ruộng của trạm truyền giáo");
      const friar = pawn(sp, { pal: 'ink', s: 1.6, name: "Tu sĩ Dòng Phanxicô" }); friar.position.set(x - 0.4, 0, -0.35);
      const sol = pawn(sp, { pal: 'dark', s: 1.6, name: "Lính" }); sol.children.forEach(m => { m.userData.home = null; });
      part(sp, box(0.34, 0.24, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Doanh trại", pos: [x + 1.5, 0.12, -0.9] });
      // a mission bell under a small arch on the tower's face, swinging as it rings
      const bell = new THREE.Group(); bell.position.set(x - 0.05, 1.18, -0.79); sp.add(bell);
      part(bell, new THREE.ConeGeometry(0.07, 0.12, 14, 1, true), { pal: 'ink', tone: 'mid', name: "Chuông của trạm truyền giáo", pos: [0, -0.08, 0] }).userData.home = null;
      const work = crowd(sp, 8, { pal: 'paper', tone: 'mid', name: "Người bản địa cải đạo lao động cưỡng bức", o: [x, 0, 1], r: 3 });
      ups.push(s => {
        const t = s.c / M.SETTLE.run;
        // each worker moves along the row and stoops to hoe, out of step with the next
        work.begin(); for (let i = 0; i < 8; i++) { const hoe = (1 - Math.cos(TAU * (t * 8 + i / 8))) / 2; work.put(x - 1.9 + (i % 4) * 0.95 + 0.35 * Math.sin(TAU * (t * 2 + i / 8)), 0.05 - 0.06 * hoe, 0.5 + (i >> 2) * 0.56 + 0.28, 1.5); } work.end();
        // the soldier walks his round inside the presidio, twice a run
        sol.position.set(x + 1.5 + 0.42 * Math.cos(TAU * 2 * t), 0, -0.9 + 0.42 * Math.sin(TAU * 2 * t));
        bell.rotation.x = 0.5 * Math.sin(TAU * 6 * t) * (1 - Math.cos(TAU * 2 * t)) / 2;
      });
      labels.push(mark('mission', () => at(0, x - 1.1, 1.75, -1.0)), mark('presidio', () => at(0, x + 1.5, 0.75, -0.9)), mark("Tây Ban Nha", () => at(0, x, 0.05, D / 2 + 0.3), 'board'));
    }
    // France: a palisaded post on a river; a canoe brings furs and leaves with trade goods
    const fr = asm('furpost', root, { title: "Một trạm buôn bán lông thú của Pháp", sub: "buôn bán, liên minh và kết hôn giữa các dân tộc" });
    { const x = xs[1]; fr.position.z = zs[1];
      board(fr, x, "Tân Pháp");
      part(fr, box(W - 0.2, 0.03, 0.9, 0.01), { pal: 'dark', tone: 'faint', name: "Sông", pos: [x, 0.015, 1.45], mat: fadeMat('dark', 0.35) });
      for (let k = 0; k < 26; k++) { const a = TAU * k / 28 + 0.3; part(fr, cyl(0.055, 0.62, 8), { pal: 'base', tone: 'mid', name: "Hàng rào cọc", pos: [x + 0.2 + 1.05 * Math.cos(a), 0.31, -0.6 + 0.85 * Math.sin(a)] }); }
      const h = house(fr, { pal: 'paper', roof: 'blue', w: 0.8, d: 0.6, h: 0.5, name: "Nhà buôn bán" }); h.position.set(x + 0.2, 0, -0.75);
      const tr = pawn(fr, { pal: 'blue', s: 1.6, name: "Thương nhân Pháp (coureur de bois)" }); tr.position.set(x - 0.2, 0, 0.75);
      const je = pawn(fr, { pal: 'ink', s: 1.6, name: "Nhà truyền giáo Dòng Tên" }); je.position.set(x + 0.8, 0, -0.3);
      for (let k = 0; k < 3; k++) part(fr, box(0.34, 0.06, 0.24, 0.02), { pal: 'dark', tone: 'mid', name: "Da hải li", pos: [x + 0.55, 0.04 + 0.065 * k, 0.35] });
      for (const [dx, dz] of [[-1.9, -1.2], [-1.35, -1.55]]) part(fr, domeGeo, { pal: 'paper', tone: 'mid', name: "Làng bản địa (lều wigwam)", pos: [x + dx, 0, dz] });
      const canoe = new THREE.Group(); fr.add(canoe);
      part(canoe, new THREE.SphereGeometry(1, 24, 10, 0, TAU, Math.PI / 2, Math.PI / 2).scale(0.62, 0.16, 0.16), { pal: 'base', tone: 'mid', name: "Ca nô", pos: [0, 0.14, 0] });
      for (const dx of [-0.3, 0.3]) pawn(canoe, { pal: 'paper', s: 1.3, name: "Thương nhân bản địa" }).position.set(dx, 0.05, 0);
      const furs = part(canoe, box(0.3, 0.1, 0.2, 0.02), { pal: 'dark', tone: 'mid', name: "Lông hải li, được mang vào", pos: [0, 0.22, 0] });
      const goods = part(canoe, cyl(0.09, 0.12, 14), { pal: 'ink', tone: 'mid', name: "Ấm đun, vải và súng, được mang đi", pos: [0, 0.24, 0] });
      canoe.children.forEach(m => { if (m.userData) m.userData.home = null; });
      const paddlers = canoe.children.filter(m => m.isGroup);
      // the canoe's furs land on the post's pile; the pile is baled and sent down river before the next canoe
      const pelt = part(fr, box(0.34, 0.06, 0.24, 0.02), { pal: 'dark', tone: 'mid', name: "Da hải li", pos: [x + 0.55, 0.04 + 0.065 * 3, 0.35] }); pelt.userData.home = null;
      ups.push(s => {
        const u = frac(s.c / M.SETTLE.run), arrive = smooth(0.05, 0.4, u), leave = smooth(0.6, 0.95, u);
        // it glides in, eases to the landing, trades, and paddles off, bobbing on the river and dipping as each stroke pulls
        canoe.position.set(x - 2.2 + 2.0 * arrive + 2.2 * leave, 0.015 * Math.sin(TAU * 12 * u), 1.45); showG(canoe, ends(u, 0.05));
        canoe.rotation.z = 0.04 * Math.sin(TAU * 12 * u) * (1 - smooth(0.38, 0.42, u) + smooth(0.58, 0.62, u));
        paddlers.forEach((p, k) => { p.rotation.z = 0.18 * Math.sin(TAU * 12 * u + k * Math.PI) * (1 - smooth(0.38, 0.42, u) + smooth(0.58, 0.62, u)); });
        const off = smooth(0.42, 0.5, u), on = smooth(0.5, 0.58, u);
        furs.scale.setScalar(Math.max(1 - off, 1e-3)); furs.visible = off < 0.99; goods.scale.setScalar(Math.max(on, 1e-3)); goods.visible = on > 0.01;
        const p = smooth(0.44, 0.52, u) * (1 - smooth(0.9, 0.98, u)); pelt.scale.setScalar(Math.max(p, 1e-3)); pelt.visible = p > 0.01;
      });
      labels.push(mark("trạm buôn bán lông thú", () => at(1, x + 1.6, 0.9, -0.3)), mark('canoe', () => canoe.scale.x > 0.3 ? at(1, canoe.position.x, 0.95, 1.75) : null), mark("Pháp", () => at(1, x, 0.05, D / 2 + 0.3), 'board'));
    }
    // the Dutch: Fort Orange's bastions, a windmill, a ship of the West India Company
    const du = asm('dutchpost', root, { title: "Một pháo đài buôn bán của Hà Lan", sub: "Pháo đài Orange: lông thú cho Công ty Tây Ấn" });
    let hub;
    { const x = xs[2]; du.position.z = zs[2];
      board(du, x, "Tân Hà Lan");
      for (const [dx, dz, w, d] of [[0, -0.6, 1.3, 0.1], [0, 0.6, 1.3, 0.1], [-0.6, 0, 0.1, 1.3], [0.6, 0, 0.1, 1.3]]) part(du, box(w, 0.35, d, 0.02), { pal: 'base', tone: 'mid', name: "Tường pháo đài", pos: [x - 0.9 + dx, 0.175, -0.7 + dz] });
      for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) part(du, box(0.4, 0.38, 0.4, 0.02), { pal: 'ink', tone: 'mid', name: "Pháo đài góc", pos: [x - 0.9 + dx, 0.19, -0.7 + dz], rot: [0, Math.PI / 4, 0] });
      part(du, cyl(0.012, 0.7, 6), { pal: 'dark', tone: 'mid', name: "Cờ", pos: [x - 0.9, 0.7, -0.7] }); part(du, box(0.26, 0.15, 0.01, 0.004), { pal: 'ink', tone: 'hi', name: "Cờ", pos: [x - 0.76, 0.95, -0.7] });
      hub = windmill(du, { at: [x + 1.4, 0, -1.1], s: 1.1, name: "Cối xay gió" });
      part(du, box(W - 0.2, 0.03, 0.9, 0.01), { pal: 'dark', tone: 'faint', name: "Sông Hudson", pos: [x, 0.015, 1.45], mat: fadeMat('dark', 0.35) });
      const sh = ship(du, { s: 1.4, masts: 2, sail: 'paper', name: "Tàu của Công ty Tây Ấn" }); sh.position.set(x + 0.6, 0, 1.45);
      for (const [dx, dz] of [[0.6, 0.1], [1.4, 0.3]]) { const h = house(du, { pal: 'paper', roof: 'ink', w: 0.5, d: 0.4, h: 0.38, name: "Nông trại tá điền (điền trang patroon)" }); h.position.set(x + dx, 0, dz - 0.3); }
      // Mohawk and Mahican traders carry pelts up to the fort's gate and go back for more
      const traders = [-1.6, -0.2].map(dx => { const g = pawn(du, { pal: 'paper', s: 1.5, name: "Thương nhân Mohawk và Mahican" }); g.children.forEach(m => { m.userData.home = null; }); return { g, dx }; });
      const packs = traders.map(() => { const m = part(du, box(0.2, 0.08, 0.16, 0.02), { pal: 'dark', tone: 'mid', name: "Da thú cho công ty" }); m.userData.home = null; return m; });
      ups.push(s => {
        const u = frac(s.c / M.SETTLE.run);
        hub.rotation.z = -TAU * 3 * u; sh.rotation.z = 0.04 * Math.sin(TAU * 4 * u); sh.position.y = 0.02 * Math.sin(TAU * 4 * u + 1);
        traders.forEach(({ g, dx }, k) => {
          const v = frac(u * 2 + k / 2), w = M.sweep(v, 0, 1, 1);   // out to the gate and back, twice a run each
          g.position.set(x + dx + (-0.9 - dx) * 0.55 * w, 0, 0.55 - 0.45 * w);
          packs[k].position.set(g.position.x, 0.62, g.position.z); const c = 1 - smooth(0.42, 0.5, v) + smooth(0.92, 1, v); packs[k].scale.setScalar(Math.max(Math.min(c, 1), 1e-3));
        });
      });
      labels.push(mark("Fort Orange", () => at(2, x - 0.9, 1.25, -0.7)), mark('windmill', () => at(2, x + 2.1, 1.3, -0.6)), mark("Hà Lan", () => at(2, x, 0.05, D / 2 + 0.3), 'board'));
    }
    // England: a town of farms round a meetinghouse, many settlers, fenced fields; the Native village outside the fence
    const en = asm('engtown', root, { title: "Một thị trấn nông nghiệp của người Anh", sub: "nhiều người định cư, trên đất lấy từ người bản địa" });
    const na = asm('native', root, { title: "Một ngôi làng bản địa", sub: "bị đẩy ra ngoài hàng rào" });
    { const x = xs[3]; en.position.z = zs[3]; na.position.z = zs[3];
      board(en, x, "Các thuộc địa Anh");
      const mh = house(en, { pal: 'paper', roof: 'red', w: 0.9, d: 0.7, h: 0.6, name: "Nhà hội" }); mh.position.set(x - 0.3, 0, -0.6);
      tower(en, { at: [x + 0.25, 0, -0.6], w: 0.22, h: 0.95, pal: 'paper', cap: 'red', name: "Nhà hội" });
      for (const [dx, dz] of [[-1.7, -1.3], [-1.6, 0.0], [0.9, -1.4], [1.1, -0.3], [-0.7, 0.5], [0.4, 0.6]]) { const h = house(en, { pal: 'paper', roof: 'red', w: 0.48, d: 0.38, h: 0.32, name: "Nhà nông trại" }); h.position.set(x + dx, 0, dz);
        part(h, box(0.08, 0.26, 0.08, 0.01), { pal: 'base', tone: 'mid', name: "Nhà nông trại", pos: [0.14, 0.45, 0] }); }
      for (const [dx, dz, w, d] of [[0, 1.45, 4.8, 0.04], [-2.4, 1.2, 0.04, 0.5], [2.4, 1.2, 0.04, 0.5]]) part(en, box(w, 0.16, d, 0.01), { pal: 'dark', tone: 'mid', name: "Hàng rào", pos: [x + dx, 0.08, dz] });
      rows(en, x, 1.0, 1, 4.6, "Ruộng đồng");
      const crop = swarm(en, cyl(0.03, 1, 6), 60, { pal: 'base', tone: 'lo', name: "Cây trồng (ngô, lúa mì)", o: [x, 0, 0.9], r: 3 });
      const folk = crowd(en, 22, { pal: 'red', tone: 'mid', name: "Các gia đình Anh", o: [x, 0, 0], r: 3 });
      const fh = Array.from({ length: 22 }, () => ({ x: x - 2.1 + rand() * 4.2, z: -1.6 + rand() * 2.4, ph: rand() * TAU, k: 1 + (rand() * 2 | 0) }));
      for (const [dx, dz] of [[-1.5, 1.85], [-0.6, 1.95], [0.5, 1.85]]) part(na, domeGeo, { pal: 'paper', tone: 'mid', name: "Lều wigwam", pos: [x + dx, 0, dz] });
      for (const dx of [-1.0, 0.0, 1.3]) pawn(na, { pal: 'paper', s: 1.5, name: "Người bản địa" }).position.set(x + dx, 0, 1.9);
      ups.push(s => {
        const t = s.c / M.SETTLE.run, grow = 0.08 + 0.3 * (1 - Math.cos(TAU * t)) / 2;
        crop.begin(); for (let i = 0; i < 60; i++) crop.put(x - 2.2 + (i % 30) * 0.15, grow / 2, 0.92 + (i / 30 | 0) * 0.22, 1, grow); crop.end();
        // the town fills: a dozen settlers, then more arriving one by one as the crops come up, thinning again at the run's end
        const u = frac(t), n = 10 + 12 * smooth(0.08, 0.55, u) * (1 - smooth(0.82, 0.98, u));
        folk.begin(); fh.forEach((p, k) => folk.put(p.x + 0.18 * wob(t, p.ph, p.ph * 2, p.k, p.k + 1), 0, p.z + 0.12 * wob(t, p.ph * 3, p.ph, p.k + 1, p.k), 1.4 * smooth(0, 1, n - k))); folk.end();
      });
      labels.push(mark('meetinghouse', () => at(3, x - 0.3, 1.5, -0.6)), mark('fence', () => at(3, x + 2.1, 0.5, 1.45)), mark("Làng bản địa", () => at(3, x - 0.6, 1.0, 2.45)), mark("Anh", () => at(3, x, 0.05, D / 2 + 0.3), 'board'));
    }
  }

  // ---------- 2.3 the regions: the east coast, the colonies rising in the order they were founded; each region's economy as a diorama ----------
  let regY = M.REGION.from;
  {
    const cg = asm('regionmap', root, { title: "Bờ Đại Tây Dương", sub: "đất định cư của các thuộc địa đến năm 1754" });
    const map = mapOf('regions', cg);
    const og = asm('colonies', root, { title: "Mười ba thuộc địa", sub: "được lập 1607–1732" });
    const settled = t => t.country === 'USA' && M.BRIT_STATES.includes(t.state) && t.lon > M.frontierLon(t.lat);
    // each colony's tiles rise outward from its first settlement, so a founding spreads instead of flipping a whole state
    const pM = st => M.SEEDS.find(q => q[0] === st) || (st === 'DE' ? [, , , -75.56, 39.66] : st === 'ME' ? M.SEEDS[3] : null);
    const from = (t, lo, la) => M.REGION.flow * Math.hypot((t.lon - lo) * Math.cos(t.lat * Math.PI / 180), t.lat - la);
    const col = dated(map, og, t => nova(t) ? [[M.ACADIA_TO_BRITAIN + from(t, -65.5, 44.74), INF]] : settled(t) && M.colonyYear(t.state) < INF ? [[M.colonyYear(t.state) + from(t, pM(t.state)[3], pM(t.state)[4]), INF]] : null, { pal: 'red', name: "Thuộc địa" });
    const nf = asm('nf', root, { title: "Tân Pháp", sub: "thung lũng St. Lawrence" }), sf = asm('sf', root, { title: "Florida thuộc Tây Ban Nha", sub: "Georgia được lập làm vùng đệm chống lại nó" });
    const fl = dated(map, nf, t => { const H = holders(t); return t.country === 'Canada' || (H.france && !H.brit) ? H.france || null : null; }, { pal: 'blue', name: "Tân Pháp" });
    const sl = dated(map, sf, t => holders(t).spain || null, { pal: 'dark', name: "Florida thuộc Tây Ban Nha" });
    const P = (lo, la, y = 0) => map.P(lo, la, y);
    // a small board in the sea for each region's economy: a group at the board's centre, scaled up, built in local units
    const S = 1.75;
    const stand = (g, lo, la, w, d, name) => { const G = new THREE.Group(); G.position.copy(P(lo, la, -map.h)); G.scale.setScalar(S); g.add(G); part(G, box(w, 0.08, d, 0.02), { pal: 'board', tone: 'faint', name, pos: [0, 0.04, 0] }); return G; };
    const top = (G, h, d = 0.8) => () => G.position.clone().add(V(0, 0.1, (d + 0.15) * S));   // the board's front edge
    // New England: a ship, cod drying on a rack, a meetinghouse
    const ne = asm('ne', root, { title: "New England", sub: "cá, gỗ, tàu thuyền; họp thị trấn" });
    const gNE = stand(ne, -67.6, 41.2, 2.4, 1.6, "New England");
    const sNE = ship(gNE, { s: 1.1, masts: 3, name: "Tàu buôn (đóng ở New England)" }); sNE.position.set(-0.45, 0.08, 0.35); sNE.children.forEach(m => { m.userData.home = null; });
    for (const dx of [0.35, 0.95]) part(gNE, cyl(0.02, 0.5, 6), { pal: 'dark', tone: 'mid', name: "Giá phơi", pos: [dx, 0.33, -0.35] });
    part(gNE, cyl(0.015, 0.68, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Giá phơi", pos: [0.65, 0.56, -0.35] });
    for (let k = 0; k < 3; k++) part(gNE, fishGeo, { pal: 'paper', tone: 'mid', name: "Cá tuyết muối", pos: [0.47 + k * 0.18, 0.44, -0.35], rot: [0, 0, Math.PI / 2] });
    house(gNE, { pal: 'paper', roof: 'base', w: 0.5, d: 0.36, h: 0.3, name: "Nhà hội" }).position.set(0.7, 0.08, 0.4);
    // Middle colonies: wheat sheaves and a gristmill with its wheel
    const mid = asm('mid', root, { title: "Các thuộc địa miền Trung", sub: "lúa mì và bột mì; dân cư đa dạng nhất" });
    const gMD = stand(mid, -71.0, 37.6, 2.4, 1.6, "Các thuộc địa miền Trung");
    house(gMD, { pal: 'paper', roof: 'base', w: 0.6, d: 0.5, h: 0.5, name: "Cối xay bột" }).position.set(-0.5, 0.08, -0.2);
    const wheel = new THREE.Group(); wheel.position.set(-0.5, 0.38, 0.12); gMD.add(wheel);
    part(wheel, cyl(0.26, 0.05, 20).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Guồng nước" });
    for (let k = 0; k < 8; k++) part(wheel, box(0.05, 0.16, 0.1, 0.01), { pal: 'paper', tone: 'mid', name: "Guồng nước", pos: [0.26 * Math.cos(TAU * k / 8), 0.26 * Math.sin(TAU * k / 8), 0], rot: [0, 0, TAU * k / 8] });
    wheel.children.forEach(m => { m.userData.home = null; });
    for (let k = 0; k < 6; k++) part(gMD, sheafGeo, { pal: 'base', tone: 'mid', name: "Bó lúa mì", pos: [0.3 + (k % 3) * 0.28, 0.25, -0.3 + (k / 3 | 0) * 0.42] });
    for (let k = 0; k < 2; k++) part(gMD, barrelGeo, { pal: 'paper', tone: 'mid', name: "Thùng bột mì", pos: [-0.95 + k * 0.28, 0.24, 0.45] });
    // the mill race: a flume on posts bringing water over the wheel (an overshot wheel)
    part(gMD, box(0.62, 0.05, 0.1, 0.01), { pal: 'dark', tone: 'mid', name: "Mương dẫn nước", pos: [-0.86, 0.69, 0.12] });
    for (const dx of [-1.1, -0.85]) part(gMD, cyl(0.015, 0.6, 6), { pal: 'dark', tone: 'lo', name: "Mương dẫn nước", pos: [dx, 0.38, 0.12] });
    const drops = swarm(gMD, new THREE.SphereGeometry(0.025, 8, 6), 6, { pal: 'base', tone: 'lo', name: "Nước", r: 2 });
    // Chesapeake: tobacco plants, hogsheads rolled to the landing
    const ch = asm('ches', root, { title: "Chesapeake và Bắc Carolina", sub: "thuốc lá, người làm thuê ràng buộc, rồi đến chế độ nô lệ" });
    const gCH = stand(ch, -72.4, 34.2, 2.4, 1.6, "Chesapeake");
    for (let k = 0; k < 8; k++) tobacco(gCH, -0.9 + (k % 4) * 0.32, 0.08, -0.45 + (k >> 2) * 0.42, 1.2);
    house(gCH, { pal: 'paper', roof: 'dark', w: 0.5, d: 0.4, h: 0.36, name: "Kho thuốc lá (hong khô)" }).position.set(0.85, 0.08, -0.4);
    // the people who did the work, stooping in the rows: servants first, then the enslaved
    const hands = (G, pts, name) => pts.map(([px, pz]) => { const g = pawn(G, { pal: 'paper', s: 1.0, name }); g.position.set(px, 0.08, pz); g.children.forEach(m => { m.userData.home = null; }); return g; });
    const chW = hands(gCH, [[-0.75, -0.24], [-0.2, 0.18]], "Lao động đồng ruộng (người làm thuê ràng buộc, rồi người bị nô lệ)");
    const hogs = [0, 1, 2].map(k => { const m = part(gCH, barrelGeo, { pal: 'paper', tone: 'mid', name: "Thùng lớn đựng thuốc lá", pos: [0.65 + 0.3 * k, 0.19, 0.45], rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; m.scale.setScalar(0.75); return m; });
    // the southern Atlantic coast: flooded rice fields and indigo vats
    const so = asm('south', root, { title: "Bờ biển Đại Tây Dương phía Nam", sub: "lúa gạo và chàm, nhờ lao động nô lệ" });
    const gSO = stand(so, -76.4, 30.4, 2.4, 1.6, "Nam bộ thấp");
    for (let k = 0; k < 2; k++) part(gSO, box(1.15, 0.03, 0.6, 0.01), { pal: 'dark', tone: 'lo', name: "Ruộng lúa ngập nước", pos: [-0.45, 0.095, -0.35 + k * 0.7], mat: fadeMat('dark', 0.4) });
    const rice = swarm(gSO, cyl(0.012, 1, 5), 96, { pal: 'base', tone: 'lo', name: "Lúa gạo", r: 2 });
    for (let k = 0; k < 3; k++) part(gSO, box(0.36, 0.22, 0.36, 0.02), { pal: 'base', tone: 'mid', name: "Thùng ủ chàm (thùng ngâm, thùng đánh, thùng lắng)", pos: [0.55 + k * 0.08, 0.4 - k * 0.11, -0.45 + k * 0.38] });
    const soW = hands(gSO, [[-0.8, -0.35], [-0.25, -0.35], [-0.55, 0.35]], "Nô lệ làm việc trên ruộng lúa");
    // the British West Indies: a sugar mill's three rollers, cane stacked by it
    const bw = asm('bwi', root, { title: "Tây Ấn thuộc Anh", sub: "đường: Barbados, Jamaica, quần đảo Leeward" });
    const gBW = stand(bw, -67.6, 30.6, 2.0, 1.4, "Tây Ấn thuộc Anh");
    const rollers = [-1, 0, 1].map(k => { const m = part(gBW, cyl(0.1, 0.42, 16), { pal: 'paper', tone: 'mid', name: "Trục lăn của cối ép mía", pos: [-0.3 + k * 0.21, 0.33, 0] }); m.userData.home = null; return m; });
    part(gBW, box(0.8, 0.06, 0.3, 0.01), { pal: 'dark', tone: 'mid', name: "Cối ép mía", pos: [-0.3, 0.57, 0] });
    for (let k = 0; k < 7; k++) part(gBW, cyl(0.02, 0.62, 6).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Mía", pos: [0.5, 0.12 + 0.04 * (k % 3), -0.3 + k * 0.09] });
    // the boiling house where the juice was boiled down to sugar, its chimney smoking
    part(gBW, box(0.5, 0.32, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Nhà nấu đường", pos: [0.45, 0.24, 0.42] });
    part(gBW, cyl(0.05, 0.5, 10), { pal: 'dark', tone: 'mid', name: "Ống khói nhà nấu đường", pos: [0.62, 0.55, 0.42] });
    const smoke = swarm(gBW, new THREE.SphereGeometry(1, 10, 8), 5, { pal: 'base', tone: 'faint', name: "Khói", r: 2 });
    const bwW = hands(gBW, [[-0.3, 0.42]], "Nô lệ đưa mía vào cối");
    // where each colony's name sits while it is new: off its neighbours' (New England's crowd inland and down the coast)
    const LBL = { VA: [-78.3, 37.4], MA: [-72.4, 42.75], NH: [-71.6, 44.15], MD: [-77.6, 39.05], RI: [-71.2, 40.95], CT: [-74.2, 41.75], NC: [-78.6, 35.6], NY: [-75.4, 42.6],
      NJ: [-74.2, 39.75], SC: [-80.9, 33.6], PA: [-77.3, 40.6], DE: [-75.4, 38.65], GA: [-82.6, 32.4] };
    labels.push(
      // each colony's name shows for a generation after its founding, so the sequence reads as it happens
      ...M.COLONIES.map(([st, name, y0]) => mark(`${name} ${y0}`, () => regY >= y0 && regY < y0 + 18 ? P(LBL[st][0], LBL[st][1], 0.3) : null, 'tick')),
      { ...mark('', () => P(-83.6, 45.6, 0.2), 'board'), text: () => `${Math.round(regY)}` },
      mark("New England", top(gNE, 1.0)), mark("Trung bộ", top(gMD, 0.9)), mark("Chesapeake", top(gCH, 0.8)),
      mark("Nam bộ thấp", top(gSO, 0.7)), mark("Tây Ấn thuộc Anh ↘", top(gBW, 0.8)),
      mark("Tân Pháp", () => P(-68.3, 47.3, 0.4)), mark("Florida thuộc Tây Ban Nha", () => P(-84.4, 29.4, 0.4)));
    ups.push(s => {
      regY = M.regionYear(s.c);
      col.year(regY); fl.year(regY); sl.year(regY); map.flush();
      const u = frac(s.c / M.REGION.run);
      sNE.rotation.z = 0.05 * Math.sin(TAU * 5 * u);
      wheel.rotation.z = -TAU * 6 * u;
      hogs.forEach((m, k) => { const r = (1 - Math.cos(TAU * 4 * u + k)) / 2; m.position.x = 0.55 + 0.3 * k + 0.12 * r; m.rotation.y = 1.2 * r; });
      rollers.forEach((m, k) => { m.rotation.y = (k % 2 ? 1 : -1) * TAU * 6 * u; });
      const stoop = (gs, ph) => gs.forEach((g, k) => { const hoe = (1 - Math.cos(TAU * (5 * u + k / gs.length + ph))) / 2; g.rotation.z = 0.35 * hoe; g.position.y = 0.08 - 0.02 * hoe; });
      stoop(chW, 0); stoop(soW, 0.3); stoop(bwW, 0.6);
      smoke.begin(); for (let k = 0; k < 5; k++) { const v = frac(u * 8 + k / 5), r = (0.05 + 0.09 * v) * smooth(0, 0.15, v) * (1 - smooth(0.7, 1, v)); smoke.put(0.62 + 0.25 * v, 0.84 + 0.55 * v, 0.42, r); } smoke.end();
      // water from the race rides the buckets down the wheel's far side
      drops.begin(); for (let k = 0; k < 6; k++) { const v = frac(u * 20 + k / 6); const th = -0.2 + 1.9 * v; drops.put(-0.5 + 0.29 * Math.sin(th), 0.38 + 0.29 * Math.cos(th), 0.12, smooth(0, 0.1, v) * (1 - smooth(0.85, 1, v))); } drops.end();
      rice.begin(); for (let i = 0; i < 96; i++) { const row = i / 12 | 0, sway = 0.02 * Math.sin(TAU * 3 * u + i); rice.put(-0.95 + (i % 12) * 0.09 + sway, 0.17, -0.55 + row * 0.15 + (row > 3 ? 0.1 : 0), 1, 0.16); } rice.end();
    });
  }

  // ---------- 2.4 transatlantic trade: ships on the legs of the trade; the Navigation Acts close the Dutch route ----------
  let tradeU = 0;
  {
    const lg = asm('atl', root, { title: "Thế giới Đại Tây Dương", sub: "Châu Âu, châu Phi và châu Mỹ" });
    const map = mapOf('trade', lg);
    const eg = asm('empire', root, { title: "Đế quốc Anh", sub: "Nước Anh, các thuộc địa đất liền và các đảo đường" });
    const brit = map.layer(eg, { where: t => ['United Kingdom', 'Jamaica', "Bahamas"].includes(t.country) || (t.country === 'USA' && M.BRIT_STATES.includes(t.state) && t.lon > M.frontierLon(t.lat)), pal: 'red', name: "Đế quốc Anh" });
    const ag = asm('africa', root, { title: "Tây và Trung-Tây Phi", sub: "nơi tù nhân bị mua và đưa đi" });
    const afr = map.layer(ag, { where: t => ["Senegal", "Gambia", 'Guinea-Bissau', "Guinea", "Sierra Leone", "Liberia", "Côte d'Ivoire", "Ghana", "Togo", "Benin", 'Nigeria', "Cameroon", "Guinea Xích đạo", "Gabon", "Congo", "CHDC Congo", "Angola"].includes(t.country) && t.lon < 20, pal: 'dark', name: "Bờ biển châu Phi" });
    const dg = asm('rival', root, { title: "Cộng hòa Hà Lan", sub: "những đội tàu vận tải mà luật của Anh nhắm tới" });
    const dut = map.layer(dg, { where: t => t.country === 'Netherlands', pal: 'blue', name: "Hà Lan" });
    const rg = asm('routes', root, { title: "Các tuyến buôn bán", sub: "“thương mại tam giác”, cách đơn giản hóa của nhiều tuyến đường" });
    const mg = asm('mp', root, { title: "Hành trình Trung gian", sub: "Từ châu Phi sang châu Mỹ, trong xiềng xích" });
    const ships = M.LEGS.map((L, k) => {
      const g = L.key === 'mp' ? mg : rg;
      const r = map.route(g, L.pts, { pal: L.key === 'mp' ? 'red' : 'ink', tone: L.key === 'mp' ? 'hi' : 'mid', r: 0.035, lift: 0.06, name: `${L.from} → ${L.to}: ${L.cargo}` });
      const s = ship(g, { s: 1.6, masts: 2, name: `Tàu: ${L.cargo}` }); s.children.forEach(m => { m.userData.home = null; });
      return { r, s, k };
    });
    const xg = asm('acts', root, { title: "Các Đạo luật Hàng hải", sub: "1651–1696: thương mại thuộc địa phải đi trên tàu Anh, qua các cảng Anh" });
    const blocked = map.route(xg, [[-76, 37], [-55, 45], [-30, 52], [4.9, 52.4]], { pal: 'blue', tone: 'lo', r: 0.02, lift: 0.06, name: "Thuộc địa → Amsterdam: đóng cửa với hàng hóa liệt kê" });
    const mid = blocked.at(0.5);
    for (const a of [Math.PI / 4, -Math.PI / 4]) part(xg, box(0.7, 0.07, 0.07, 0.02), { pal: 'ink', tone: 'hi', name: "Bị các Đạo luật Hàng hải chặn", pos: [mid.x, mid.y + 0.06, mid.z], rot: [0, a, 0] });
    // a Dutch ship (blue sails) sets out from Amsterdam for the colonies, is stopped at the closed route, turns and goes home
    const dship = ship(xg, { s: 1.3, masts: 2, sail: 'blue', name: "Tàu Hà Lan, bị loại ra" }); dship.children.forEach(m => { m.userData.home = null; });
    labels.push(mark("Anh", () => map.P(-11, 55.5, 0.4)), mark("Tây Phi", () => map.P(-6, 13.5, 0.4)), mark("Tây Ấn thuộc Anh", () => map.P(-78, 20.5, 0.4)),
      mark("New England", () => map.P(-71, 44.5, 0.4)), mark("Chesapeake", () => map.P(-80, 36, 0.4)), mark("Amsterdam", () => map.P(10, 50, 0.4)), mark("Brazil", () => map.P(-52, -8, 0.4), 'axis'),
      ...M.LEGS.map((L, k) => mark(L.key === 'mp' ? "Hành trình Trung gian" : L.cargo.split(' (')[0].split(',').slice(0, 2).join(','), () => ships[k].r.at(0.5).add(V(0, 0.35, L.key === 'mp' ? 1.1 : 0)), L.key === 'mp' ? "vec red" : 'tick')),
      mark("bị các Đạo luật Hàng hải chặn", () => blocked.at(0.36).add(V(0, 0.45, -0.9))));
    const tan = V();
    ups.push(s => {
      tradeU = frac(s.c / M.TRADE.run);
      brit.all(1); afr.all(1); dut.all(0.6); map.flush();
      // each ship eases out of port, makes way in open sea and slows into port (never stopping mid-ocean), rolling on the swell
      for (const q of ships) {
        const u0 = M.tradeU(s.c, q.k), u = u0 - 0.75 * Math.sin(TAU * u0) / TAU, p = q.r.at(u), p2 = q.r.at(Math.min(u + 0.01, 1));
        tan.subVectors(p2, p); q.s.position.copy(p); q.s.rotation.set(0.06 * Math.sin(TAU * 8 * u0 + q.k), Math.atan2(-tan.z, tan.x), 0, 'YXZ'); showG(q.s, ends(u0, 0.06));
      }
      { const v = frac(tradeU * 2), go = smooth(0.06, 0.42, v), back = smooth(0.6, 0.94, v), w = 1 - 0.47 * (go - back), p = blocked.at(w);
        tan.subVectors(blocked.at(Math.min(w + 0.01, 1)), blocked.at(Math.max(w - 0.01, 0)));
        dship.position.copy(p); dship.rotation.set(0.06 * Math.sin(TAU * 6 * v), Math.atan2(-tan.z, tan.x) + Math.PI * (1 - smooth(0.46, 0.58, v)), 0, 'YXZ'); showG(dship, ends(v, 0.06)); }
    });
  }

  // ---------- 2.5 interactions: wars (red) and treaties (blue) light in turn over 1607–1754 ----------
  let meetY = M.MEET.from;
  {
    const lg = asm('meetmap', root, { title: "Đông Bắc Mỹ và Tây Nam", sub: "Các quốc gia bản địa và thuộc địa" });
    const map = mapOf('meet', lg);
    const sg = asm('settled', root, { title: "Định cư thuộc địa", sub: "Anh, Pháp, Tây Ban Nha, Hà Lan" });
    const H = new Map(map.tiles.map(t => [t.i, holders(t)]));
    const any = t => { const h = H.get(t.i), out = []; for (const k of ['brit', 'dutch', 'france']) if (h[k]) out.push(...h[k]); return out.length ? out : null; };
    const set = dated(map, sg, any, { pal: 'base', name: "Định cư thuộc địa", lift: 0.3 });
    const pg = asm('pueblo', root, { title: "New Mexico thuộc Tây Ban Nha", sub: "bị bỏ trống sau Cuộc nổi dậy Pueblo, 1680–1692" });
    const spl = dated(map, pg, t => H.get(t.i).spain || null, { pal: 'dark', name: "Các trạm của Tây Ban Nha" });
    const wg = asm('wars', root, { title: "Chiến tranh", sub: "vì đất đai, buôn bán và chủ quyền" }), tg = asm('pacts', root, { title: "Liên minh và hiệp ước", sub: "nhượng bộ, và bị tước đất bằng giấy tờ" });
    const pins = M.EVENTS.map(ev => ({ ev, g: map.pin(ev[6] === 'war' ? wg : tg, ev[4], ev[5], { pal: ev[6] === 'war' ? 'red' : 'blue', name: ev[0], s: 2.6 }) }));
    labels.push(...[["Powhatan", -77.6, 38.0], ["Wampanoag", -70.6, 41.4], ["Pequot", -72.4, 41.0], ["Haudenosaunee (Iroquois)", -76.2, 43.6], ["Lenape (Delaware)", -75.3, 39.4],
      ["Tuscarora", -78.2, 35.2], ["Yamasee", -81.3, 31.9], ["Các dân tộc Pueblo", -106.6, 34.4], ["Cherokee", -84.3, 35.2], ["Creek", -85.5, 32.4], ["Choctaw", -89.3, 32.6], ["Huron (Wendat)", -80.0, 44.8], ["Comanche", -101.5, 33.5]]
      .map(([n, lo, la]) => mark(n, () => map.P(lo, la, 0.2), 'axis')),
      ...pins.map(({ ev, g }) => mark(`${ev[0]}, ${ev[1]}`, () => { const a = M.activeEvent(meetY); return a === ev ? g.top().add(V(1.8, 0.35, 1.4)) : null; }, ev[6] === 'war' ? "vec red" : "vec blue")),
      { ...mark('', () => map.P(-71.5, 31.0, 0.2), 'board'), text: () => `${Math.round(meetY)}` });
    // how long each event is the one the map follows (activeEvent): from its start to the next start, at most 20 years
    const starts = M.EVENTS.map(e => e[2]);
    const until = ev => Math.min(ev[2] + 20, ...starts.filter(y => y > ev[2]));
    // two movements on routes: the Spanish fall back to El Paso and return with Vargas; the Tuscarora go north
    const rg = asm('moves', root, { title: "Rút lui và di cư", sub: "người Tây Ban Nha rời New Mexico, 1680; người Tuscarora lên phía bắc, 1713–1722" });
    const ret = map.growRoute(rg, M.RETREAT.pts, { pal: 'dark', r: 0.06, lift: 0.08, name: "Người Tây Ban Nha rút về El Paso (1680) và quay lại (1692–1693)" });
    const tus = map.growRoute(rg, M.TUSCARORA.pts, { pal: 'ink', r: 0.06, lift: 0.08, name: "Người Tuscarora di chuyển lên phía bắc đến với người Haudenosaunee (1713–1722)" });
    const sa = army(rg, { pal: 'dark', s: 1.6, name: "Người định cư và binh lính Tây Ban Nha" }), tp = crowd(rg, 3, { pal: 'paper', tone: 'mid', name: "Người Tuscarora di cư", r: 40 });
    sa.children.forEach(m => { m.userData.home = null; });
    labels.push(mark("đến El Paso", () => ret.visible && meetY < M.RETREAT.back[1] + 2 ? ret.at(1).add(V(0.4, 0.3, 0.9)) : null, 'tick'),
      mark("Người Tuscarora, lên phía bắc đến với người Haudenosaunee", () => tus.visible && meetY < M.TUSCARORA.go[1] + 6 ? tus.at(0.45).add(V(-3.6, 0.3, 0)) : null, 'tick'));
    const tan = V(), face = (g, r, u, turn) => { tan.subVectors(r.at(Math.min(u + 0.01, 1)), r.at(Math.max(u - 0.01, 0))); g.rotation.y = Math.atan2(-tan.z, tan.x) + Math.PI * turn; };
    ups.push(s => {
      meetY = M.meetYear(s.c);
      set.year(meetY); spl.year(meetY); map.flush();
      // the event the map follows swells and pulses; the one before it settles back as the next begins
      for (const { ev, g } of pins) { const w = smooth(ev[2], ev[2] + 1.5, meetY) * (1 - smooth(until(ev), until(ev) + 1.5, meetY));
        showG(g, shown(meetY, ev[2], INF, 1.5) * (0.8 + w * (0.55 + 0.2 * Math.sin(TAU * s.c / 2.5)))); }
      // the retreat: down the Rio Grande in 1680, held at El Paso, back north in 1692–1693, the line then wiped away
      const [g0, g1] = M.RETREAT.go, [b0, b1] = M.RETREAT.back, head = smooth(g0, g1 + 3, meetY) - smooth(b0, b1 + 3, meetY);   // drawn over a few years so the eye can follow it
      ret.set(smooth(g0, g1 + 3, meetY), smooth(b1 + 4, b1 + 8, meetY));
      sa.position.copy(ret.at(head)); showG(sa, shown(meetY, g0, b1 + 3, 1.5));
      face(sa, ret, head, smooth(g1 + 3, b0 - 2, meetY));   // it turns about at El Paso, between the retreat and the return
      // the Tuscarora: three figures walking north, the route fading once they are among the Haudenosaunee
      const [t0, t1] = M.TUSCARORA.go, tu = smooth(t0, t1, meetY);
      tus.set(tu, smooth(t1 + 4, t1 + 9, meetY));
      const tv = shown(meetY, t0, t1 + 1, 1.5);
      tp.begin(); for (let k = 0; k < 3; k++) { const q = tus.at(Math.max(tu - 0.025 * k, 0)); tp.put(q.x + 0.15 * (k - 1), q.y, q.z, 1.8 * tv); } tp.end();
    });
  }

  // ---------- 2.6 slavery: the Black share of each region's people, drawn year by year; the laws that made it hereditary ----------
  let slY = M.SLAVE.from;
  {
    const X = ST.slave, ux = 0.07, uy = 0.13;
    const B = graphBoard(root, { at: [X - 2.2 - 1690 * ux, -2.0, 0], x: [1620, 1760], y: [-12, 45], unit: [ux, uy], grid: [20, 5], ticks: [20, 10] });
    const cg = asm('chart', root, { title: "Tỉ lệ người da đen trong dân số", sub: "phần trăm của mỗi vùng, ước tính của Điều tra dân số" });
    const C = { south: liveCurve(B, cg, { pal: 'red', name: "Các thuộc địa miền Nam" }), mid: liveCurve(B, cg, { pal: 'blue', name: "Các thuộc địa miền Trung" }), ne: liveCurve(B, cg, { pal: 'dark', name: "New England" }) };
    const D = Object.fromEntries(Object.keys(C).map(k => [k, dot(cg, { r: 0.1, pal: k === 'south' ? 'red' : k === 'mid' ? 'blue' : 'dark', name: "Năm này" })]));
    Object.values(D).forEach(d => { d.userData.home = null; });
    const lw = asm('laws', root, { title: "Luật nô lệ và sự kháng cự", sub: "1619–1741: chế độ nô lệ trở thành theo chủng tộc, suốt đời và cha truyền con nối" });
    const posts = M.LAWS.map(([y, , , kind]) => { const g = new THREE.Group(); lw.add(g); part(g, cyl(0.03, 0.5, 8), { pal: 'dark', tone: 'mid', name: "Luật hoặc cuộc nổi dậy", pos: [0, 0.25, 0] }); part(g, new THREE.SphereGeometry(0.09, 14, 10), { pal: kind === 'revolt' ? 'red' : kind === 'law' ? 'ink' : 'dark', tone: 'hi', name: kind === 'revolt' ? "Điện trở" : "Luật", pos: [0, 0.55, 0] }); g.position.copy(B.P(Math.max(y, 1620.5), -8.5, 0.06)); return { g, y }; });
    // a hundred squares: every 100 Africans landed alive in the Americas, and how many of them came to mainland North America
    const hg = asm('hundred', root, { title: "Nơi các tù nhân bị đưa đi", sub: "1501–1866: trong 100 người đến nơi còn sống, chưa đến 4 người ở lục địa Bắc Mỹ" });
    const HX = X + 4.7, HY = 0.2, sq = 0.3;
    part(hg, box(10 * sq + 0.3, 10 * sq + 0.3, 0.04, 0.01), { pal: 'board', tone: 'faint', name: "Mỗi 100 người đến nơi", pos: [HX + 4.5 * sq, HY + 4.5 * sq, -0.03] });
    const naN = M.NA_SHARE * 100;
    // the squares drop in a row at a time as the chart draws, the red ones last; they clear before the run closes
    const cells = [];
    for (let k = 0; k < 100; k++) {
      const i = k % 10, j = 9 - (k / 10 | 0), f = Math.min(Math.max(naN - k, 0), 1), red = k < Math.ceil(naN);
      const m = part(hg, box(sq * 0.86, sq * 0.86, 0.08, 0.01), { pal: red ? 'red' : 'base', tone: red ? 'mid' : 'lo', name: red ? "Đến lục địa Bắc Mỹ" : "Đến Caribe và Nam Mỹ", pos: [HX + i * sq, HY + j * sq, 0.04] });
      m.userData.home = null;
      cells.push({ m, f: red && f < 1 ? f : 1, x: HX + i * sq, at: red ? 0.36 + 0.012 * k : 0.06 + 0.26 * (99 - k) / 96 });
    }
    let law = null;
    labels.push(...B.tickLabels({ xName: 'year', yName: "% người da đen" }),
      // one caption per law, each shown only while it is the latest, so they crossfade rather than change text in a frame
      ...M.LAWS.map(L => mark(`${L[0]} · ${L[1]}: ${L[2]}`, () => law === L ? B.P(1622, 41, 0.1) : null, 'board')),
      mark("những người châu Phi đầu tiên được ghi nhận ở Mỹ thuộc Anh", () => law ? null : B.P(1622, 41, 0.1), 'board'),
      mark("Miền Nam", () => B.P(slY + 5, M.share('south', slY) + 1.5, 0.1), "vec red"), mark("Trung bộ", () => B.P(slY + 5, M.share('mid', slY) + 2.5, 0.1), "vec blue"), mark("New England", () => B.P(slY + 10, M.share('ne', slY) + 0.4, 0.1), "vec grey"),
      mark("luật (mực đen) và các cuộc nổi dậy (đỏ)", () => B.P(1690, -11, 0.1), 'axis'),
      mark("100 tù nhân đến nơi", () => V(HX + 4.5 * sq, HY + 10 * sq + 0.35, 0), 'board'), mark(`đỏ: lục địa Bắc Mỹ,<br>${(M.NA_SHARE * 100).toFixed(1)} trong 100`, () => V(HX + 4.5 * sq + 1.3, HY - 0.6, 0.1), 'tick'));
    ups.push(s => {
      slY = M.slaveYear(s.c);
      for (const k of Object.keys(C)) { C[k].set(y => M.share(k, y), M.SLAVE.from, Math.max(slY, M.SLAVE.from + 0.5)); putAt(B, D[k], slY, M.share(k, slY), 0.08); }
      law = null; for (const L of M.LAWS) if (L[0] <= slY + 0.5) law = L;
      // a law's post rises as the year reaches it and swells while it is the latest, settling as the next arrives
      posts.forEach((p, k) => { const next = k + 1 < posts.length ? posts[k + 1].y : INF, w = smooth(p.y - 0.5, p.y + 1, slY) * (1 - smooth(next - 0.5, next + 1, slY));
        showG(p.g, 0.35 + 0.65 * smooth(p.y - 0.5, p.y + 1, slY) + 0.5 * w); });
      const u = frac(s.c / M.SLAVE.run);
      for (const c of cells) { const v = smooth(c.at, c.at + 0.04, u) * (1 - smooth(0.9, 0.96, u)), sx = Math.max(v * c.f, 1e-3);
        c.m.visible = v > 0.01; c.m.scale.set(sx, Math.max(v, 1e-3), 1); c.m.position.x = c.x - sq * 0.86 * (1 - sx) / 2; }
    });
  }

  // ---------- 2.7 society and culture: Whitefield's field pulpit and its crowd; a printing press; ideas off a ship from London ----------
  let crowdN = 0, sheets = 0;
  {
    const X = ST.culture;
    part(root, box(12, 0.12, 6.5, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.06, 0] });
    const pg = asm('pulpit', root, { title: "Bục giảng ngoài trời của George Whitefield", sub: "Cuộc Đại Thức tỉnh thuyết giảng ngoài trời, 1739–1740" });
    const PX = X - 1.2, PZ = -1.6;
    part(pg, box(0.7, 0.6, 0.6, 0.03), { pal: 'paper', tone: 'mid', name: "Bục giảng ngoài trời", pos: [PX, 0.3, PZ] });
    part(pg, box(0.72, 0.18, 0.05, 0.01), { pal: 'base', tone: 'mid', name: "Bục giảng ngoài trời", pos: [PX, 0.75, PZ + 0.3] });
    const wf = pawn(pg, { pal: 'ink', s: 2.0, name: "George Whitefield" }); wf.position.set(PX, 0.6, PZ);
    wf.children.forEach(m => { m.userData.home = null; });
    const cr = asm('listeners', root, { title: "Đám đông", sub: "nông dân, người làm thuê, nô lệ, phụ nữ và nam giới" });
    const crowdM = crowd(cr, M.AWAKE.crowd, { pal: 'paper', tone: 'mid', name: "Người nghe", o: [PX, 0, PZ + 2], r: 4 });
    const spots = []; for (let ring = 0; spots.length < M.AWAKE.crowd; ring++) { const r = 0.8 + ring * 0.32, n = Math.round(9 + ring * 4.2); for (let k = 0; k < n && spots.length < M.AWAKE.crowd; k++) { const a = Math.PI * (0.12 + 0.76 * k / (n - 1)); spots.push([PX + r * Math.cos(a) * 1.25, PZ + r * Math.sin(a) * 1.05]); } }
    const chg = asm('church', root, { title: "Một nhà hội của giáo xứ", sub: "Phái Ánh sáng Cũ: các mục sư chính thống nghi ngờ các buổi phục hưng" });
    { const h = house(chg, { pal: 'paper', roof: 'base', w: 1.4, d: 1.0, h: 0.85, name: "Nhà hội" }); h.position.set(X - 4.4, 0, -1.9); tower(chg, { at: [X - 3.55, 0, -1.9], w: 0.32, h: 1.5, name: "Tháp chuông nhọn" });
      for (const dx of [-0.3, 0.2]) pawn(chg, { pal: 'dark', s: 1.5, name: "Mục sư Ánh sáng Cũ" }).position.set(X - 4.4 + dx, 0, -1.2); }
    // the press: frame, screw and bar, platen, bed; sheets leave it for a drying line
    const pr = asm('press', root, { title: "Một máy in", sub: "báo, niên lịch, bài giảng, sách mỏng" });
    const RX = X + 3.0, RZ = -1.3;
    for (const dx of [-0.42, 0.42]) part(pr, box(0.14, 1.6, 0.3, 0.02), { pal: 'base', tone: 'mid', name: "Khung máy in", pos: [RX + dx, 0.8, RZ] });
    part(pr, box(1.0, 0.18, 0.34, 0.02), { pal: 'base', tone: 'mid', name: "Đầu máy in", pos: [RX, 1.5, RZ] });
    part(pr, box(1.2, 0.12, 0.7, 0.02), { pal: 'dark', tone: 'mid', name: "Bàn in và chữ in", pos: [RX, 0.62, RZ + 0.1] });
    const screw = new THREE.Group(); screw.position.set(RX, 1.25, RZ); pr.add(screw);
    part(screw, cyl(0.05, 0.4, 12), { pal: 'ink', tone: 'mid', name: "Trục vít" });
    part(screw, cyl(0.02, 0.9, 8).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Thanh đòn", pos: [0.4, 0, 0] });
    screw.children.forEach(m => { m.userData.home = null; });
    const platen = part(pr, box(0.7, 0.08, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "Tấm ép" }); platen.userData.home = null;
    const sheet = part(pr, box(0.36, 0.012, 0.3, 0.004), { pal: 'board', tone: 'mid', name: "Tờ đã in" }); sheet.userData.home = null;
    part(pr, cyl(0.012, 2.2, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Dây phơi", pos: [RX + 1.6, 1.3, RZ + 0.6] });
    for (const dx of [0.5, 2.7]) part(pr, cyl(0.025, 1.3, 6), { pal: 'dark', tone: 'lo', name: "Dây phơi", pos: [RX + dx, 0.65, RZ + 0.6] });
    const hung = swarm(pr, box(0.36, 0.012, 0.3, 0.004), M.PRESS.per, { pal: 'board', tone: 'mid', name: "Các tờ đang phơi khô", o: [RX + 1.6, 1.1, RZ + 0.6], r: 2 });
    const slot = k => V(RX + 0.85 + k * 0.5, 1.12, RZ + 0.6), HANG = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2);   // a sheet hangs from the line, turned upright
    // a ship from London: books, newspapers and ideas (Locke, Newton) crossing to the colonies
    const sg = asm('ideas', root, { title: "Từ London", sub: "văn hóa in ấn xuyên Đại Tây Dương: sách, báo, bài giảng" });
    const sh = ship(sg, { s: 2.0, masts: 3, name: "Tàu từ London" }); sh.children.forEach(m => { m.userData.home = null; });
    // the crate of books and papers is swung onto the quay while the ship lies alongside, then carted off
    const crate = part(sg, box(0.3, 0.2, 0.25, 0.02), { pal: 'base', tone: 'mid', name: "Sách: Locke, Newton, các tờ báo London" }); crate.userData.home = null;
    part(sg, box(1.6, 0.1, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "Bến tàu", pos: [X + 2.2, 0.05, 1.9] });
    part(sg, box(12, 0.03, 1.1, 0.01), { pal: 'dark', tone: 'faint', name: "Hải cảng", pos: [X, 0.015, 2.65], mat: fadeMat('dark', 0.3) });
    labels.push(mark("Bục giảng ngoài trời của Whitefield", () => V(PX, 1.75, PZ)), mark("nhà hội (phái Ánh sáng Cũ)", () => V(X - 4.2, 2.2, -1.9)), mark("máy in", () => V(RX, 2.0, RZ)),
      mark("tàu từ London: sách, báo", () => sh.scale.x > 0.3 ? sh.position.clone().add(V(0.6, 2.7, 0)) : null),
      { ...mark('', () => V(PX, -0.1, 2.0), 'board'), text: () => `người nghe ≈ ${fmt(crowdN / M.AWAKE.crowd * M.AWAKE.heard)}` });
    ups.push(s => {
      const u = M.awakeU(s.c);
      crowdN = M.crowdAt(s.c);
      // listeners gather from the front rows outward, each growing in rather than appearing, and sway as he preaches
      const cf = M.crowdF(s.c);
      crowdM.begin(); for (let k = 0; k < M.AWAKE.crowd; k++) { const a = smooth(0, 1, cf - k); if (a < 0.01) break; crowdM.put(spots[k][0], 0, spots[k][1] + 0.02 * Math.sin(TAU * 3 * u + k), 1.5 * a); } crowdM.end();
      wf.rotation.y = 0.5 * Math.sin(TAU * 4 * u); wf.position.y = 0.6 + 0.03 * (1 - Math.cos(TAU * 8 * u)) / 2; wf.rotation.z = 0.12 * Math.sin(TAU * 8 * u);
      // the press: four impressions a run. Each: the bar pulls (screw turns), the platen comes down on the sheet, lifts, the sheet goes to the line
      // Each sheet: laid on the bed, the bar pulls (the screw turns), the platen comes down, lifts, and the sheet is carried
      // to its place on the line, turning upright, and stays there; the dry sheets are taken down together at the run's end
      const n = Math.floor(u * M.PRESS.per), v = frac(u * M.PRESS.per), down = smooth(0.12, 0.3, v) * (1 - smooth(0.38, 0.52, v));
      screw.rotation.y = 1.4 * down; platen.position.set(RX, 1.1 - 0.38 * down, RZ + 0.1);
      const lay = smooth(0, 0.1, v), fly = smooth(0.5, 0.75, v), to = slot(n);
      sheet.position.set(RX + (to.x - RX) * fly, 0.7 + (to.y - 0.7) * fly + 0.35 * Math.sin(Math.PI * fly), RZ + 0.1 + (to.z - RZ - 0.1) * fly);
      sheet.rotation.x = Math.PI / 2 * fly; sheet.scale.setScalar(Math.max(lay, 1e-3)); sheet.visible = v < 0.76 && lay > 0.01;
      sheets = n + (v >= 0.76 ? 1 : 0);
      const take = 1 - smooth(0.955, 0.995, u);
      hung.begin(); for (let k = 0; k < sheets; k++) { const q = slot(k); hung.put(q.x, q.y + 0.02 * Math.sin(TAU * 4 * u + k), q.z, take, take, HANG); } hung.end();
      // the ship sails in bow first, turns about at the quay while the crate goes ashore, and sails out
      const w = u < 0.5 ? smooth(0.05, 0.42, u) : 1 - smooth(0.58, 0.95, u);
      sh.position.set(X + 6.4 - 4.2 * w, 0.02 * Math.sin(TAU * 6 * u), 2.6); showG(sh, smooth(0, 0.15, w));
      sh.rotation.set(0.05 * Math.sin(TAU * 6 * u + 1), Math.PI * (1 - smooth(0.44, 0.56, u)), 0, 'YXZ');
      const off = smooth(0.43, 0.5, u), gone = smooth(0.86, 0.93, u);
      crate.position.set(sh.position.x + 0.25 + (X + 2.2 - sh.position.x - 0.25) * off, 0.34 * (1 - off) + 0.2 + 0.3 * Math.sin(Math.PI * off), 2.6 + (1.9 - 2.6) * off);
      crate.scale.setScalar(Math.max(smooth(0, 0.15, w) * (1 - gone), 1e-3)); crate.visible = crate.scale.x > 0.01 && (off > 0 || u < 0.5);
    });
  }

  // ---------- 2.8 the period on one sheet: the colonial population above, five rows of events below, one year line through both ----------
  let lnY = M.LINE.from;
  {
    const X = ST.line, from = M.LINE.from, to = M.LINE.to, mid = (from + to) / 2, ux = 20 / (to - from);
    const ROWS = [['settlement', 'red'], ["chiến tranh với các quốc gia bản địa", 'dark'], ["chiến tranh giữa các đế quốc", 'blue'], ["đế quốc và thương mại", 'ink'], ["văn hóa và xã hội", 'base']];
    const tg = asm('timeline', root, { title: "Giai đoạn 2 trên một tờ", sub: "1607–1754: định cư, xung đột, chiến tranh, đế quốc, văn hóa" });
    const T = graphBoard(tg, { at: [X - mid * ux, -4.0, 0], x: [from, to], y: [0, ROWS.length], unit: [ux, 0.7], grid: [10, 1], ticks: [20, 1], axes: false });
    const rowY = r => ROWS.length - 0.5 - r;
    const spans = M.SPANS.map(([a, b, name, row]) => {
      const w = Math.max((b - a) * ux, 0.12), m = part(tg, box(w, 0.36, 0.12, 0.02), { pal: ROWS[row][1], tone: 'mid', name: `${name} (${a === b ? a : `${a}–${b}`})` });
      m.position.copy(T.P((a + b) / 2, rowY(row), 0.06)); m.userData.home = null; return { m, a, b, name, row, w, x0: m.position.x - w / 2 };
    });
    const pg = asm('popchart', root, { title: "Dân số thuộc địa", sub: "Các thuộc địa đất liền của Anh, ước tính của Điều tra dân số, 1610–1750" });
    const uy = 0.0045;
    const B = graphBoard(pg, { at: [X - mid * ux, 0.2, 0], x: [from, to], y: [0, 1300], unit: [ux, uy], grid: [10, 100], ticks: [20, 200] });
    const pop = liveCurve(B, pg, { pal: 'red', name: "Dân số (nghìn người)" });
    const pd = dot(pg, { r: 0.11, pal: 'red', name: "Năm này" }); pd.userData.home = null;
    // the Census's decade estimates, a dot each, set down as the curve reaches them
    const census = M.POP.map(([y, n]) => { const m = part(pg, new THREE.SphereGeometry(0.07, 12, 8), { pal: 'paper', tone: 'hi', name: `Ước tính của Điều tra dân số, ${y}: ${fmt(n)}` }); m.position.copy(B.P(y, n / 1000, 0.06)); m.userData.home = null; return { m, y }; });
    const cur = part(tg, box(0.06, 1, 0.03, 0.01), { pal: 'red', tone: 'lo', name: "Năm này" }); cur.userData.home = null; cur.userData.noEdge = true;   // a hairline: its ink edge would break it into dashes
    labels.push(...B.tickLabels({ xName: 'year', yName: "nghìn người" }),
      ...ROWS.map(([n], r) => mark(n, () => T.P(from, rowY(r)).add(V(-0.3, 0, 0)), 'axis')),
      ...spans.map(sp => mark(sp.name, () => lnY >= sp.a - 1 && lnY <= sp.b + 6 ? T.P((sp.a + sp.b) / 2, rowY(sp.row) + 0.42, 0.1) : null, 'tick')),
      // the curve stops at the last Census estimate (1750) rather than running flat to the strip's end
      { ...mark('', () => { const y = Math.min(Math.max(lnY, 1610), PEND); return B.P(y - 2 * smooth(1730, 1750, y), M.popAt(y) / 1000 + 110, 0.1); }, "vec red"), text: () => lnY >= 1610 ? fmt(M.popAt(Math.min(lnY, PEND))) : '' });
    const PEND = M.POP[M.POP.length - 1][0];
    ups.push(s => {
      lnY = M.lineYear(s.c);
      { const a = T.P(lnY, 0, 0.12), b = B.P(lnY, 1300, 0.12); cur.position.copy(a).add(b).multiplyScalar(0.5); cur.scale.y = b.y - a.y; }
      // a span grows along its row as the year line crosses it, stands out while new, then settles back
      for (const sp of spans) {
        const on = smooth(sp.a - 0.5, sp.a + 1.5, lnY), f = sp.b > sp.a ? Math.max(Math.min((lnY - sp.a) / (sp.b - sp.a), 1), 0.06) : 1;
        sp.m.visible = on > 0.01; sp.m.scale.set(f, Math.max(on, 1e-3), 1 + 1.5 * on * (1 - smooth(sp.b + 2, sp.b + 7, lnY))); sp.m.position.x = sp.x0 + sp.w * f / 2;
      }
      for (const c of census) showG(c.m, smooth(c.y - 0.5, c.y + 1.5, lnY));
      const y = Math.min(Math.max(lnY, 1610), PEND);
      pop.set(x => M.popAt(x) / 1000, 1610, Math.min(Math.max(lnY, 1610.5), PEND)); putAt(B, pd, y, M.popAt(y) / 1000, 0.08); showG(pd, smooth(1609, 1612, lnY));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
