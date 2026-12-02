// The figure for Origins of the African Diaspora: one scene per idea along +x, the camera flying between them page by page.
// Colour code. Africa (1.1–1.2): red the savanna grasslands (where population centres grew), blue the tropical rainforest,
// base grey the semiarid Sahel, dark the Mediterranean coasts, plain land the deserts; the five rivers in ink. 1.3: red
// Bantu-speaking peoples spreading, blue the lands of other language families. 1.5: red Mali, blue Songhai, dark Ghana; red
// Mansa Musa's hajj. 1.9–1.10: red the African kingdoms (Kongo, Ndongo and Matamba, Benin), blue Portugal's colony of
// Angola and its ships. 1.4: red Nubia (Kush), blue Aksum, dark Egypt, ink Nok. 1.6–1.7: red what crossed the Sahara (Islam,
// written learning), blue what was there before it (the griots, Indigenous cosmologies); the braid is the two together.
// 1.8: red the kingdom of Zimbabwe and its gold, blue the Swahili Coast and its dhows. 1.11: blue Portugal (the kingdom,
// its forts, ships and voyages), red the Africans carried to the islands and to Iberia. Every loop closes on its scene's
// run (model.js). ponytail: the small solids (camel, mosque, stela, enclosure, wand) are built here; move them to a
// subject kit if other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, liveTube, V } from '../engine/parts.js';
import { hexMap, ship, pawn, crowd, house, timeline, inPoly } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { af: 0, anc: 52, learn: 84, ind: 124, eu: 176 };
// each map: its key, how wide the whole map would be, the crop, and the [lon, lat] placed at the scene's x
const MAPDEF = {
  af: { key: 'africa', width: 30, centre: [17.5, 1], X: ST.af },
  ind: { key: 'indian', width: 42, crop: [25, 82, -31, 28], centre: [52, -2], X: ST.ind },
  eu: { key: 'afroeurasia', width: 58, crop: [-20, 16, -3, 46], centre: [-3, 21.5], X: ST.eu },
};
const proj = s => { const d = MAPDEF[s], m = MAPS[d.key], cosR = Math.cos(m.ref * Math.PI / 180), k = d.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  return { at: [d.X - (d.centre[0] - lonC) * cosR * k, 0, (d.centre[1] - latC) * k], X: lon => d.X + (lon - d.centre[0]) * cosR * k, Z: lat => -(lat - d.centre[1]) * k }; };
// the world point over (lon, lat) on a scene's map, for the pages' cameras (the same projection as hexMap's)
export const camAt = (s, lon, lat, y = 0) => { const p = proj(s); return [+p.X(lon).toFixed(2), y, +p.Z(lat).toFixed(2)]; };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const ride = (o, r, u, dir = 1) => { const a = r.at(u), b = r.at(Math.min(Math.max(u + 0.004 * dir, 0), 1)); o.position.copy(a); if (a.distanceToSquared(b) > 1e-8) face(o, a, b); };
const T1 = V();

// ---------- small solids ----------
// a camel, facing +x, with a load slung on each side
function camel(parent, { load = 'base', name = "Camello", loadName = "Carga" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (geo, pos, rot, pal = 'paper', nm = name) => part(g, geo, { pal, tone: 'mid', name: nm, pos, rot });
  P(box(0.42, 0.14, 0.14, 0.05), [0, 0.32, 0]);
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) P(cyl(0.02, 0.26, 6), [x * 0.15, 0.13, z * 0.045]);
  P(box(0.07, 0.24, 0.07, 0.02), [0.24, 0.42, 0], [0, 0, -0.55]);
  P(box(0.14, 0.07, 0.07, 0.02), [0.33, 0.53, 0]);
  P(new THREE.SphereGeometry(0.075, 14, 8, 0, TAU, 0, Math.PI / 2), [-0.01, 0.38, 0]);
  for (const z of [-0.095, 0.095]) P(box(0.15, 0.11, 0.05, 0.015), [-0.02, 0.31, z], null, load, loadName);
  return g;
}
// a crowned figure (a queen, a king): a pawn with a ring of points on its head
function crowned(parent, { pal = 'red', name, s = 1 }) {
  const g = pawn(parent, { pal, name, s });
  const m = shadeMat(pal).clone(); m.side = THREE.DoubleSide;
  part(g, new THREE.CylinderGeometry(0.07 * s, 0.055 * s, 0.07 * s, 8, 1, true), { pal, tone: 'hi', name, mat: m, pos: [0, 0.43 * s, 0] });
  return g;
}
// a cross on a post: Kongo's Catholicism
function cross(parent, { pal = 'red', name = "Cruz", s = 1 }) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.06 * s, 0.7 * s, 0.06 * s, 0.01), { pal, tone: 'mid', name, pos: [0, 0.35 * s, 0] });
  part(g, box(0.36 * s, 0.06 * s, 0.06 * s, 0.01), { pal, tone: 'mid', name, pos: [0, 0.52 * s, 0] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, opts = {}) => hexMap(root, MAPDEF[s].key, { at: proj(s).at, width: MAPDEF[s].width, crop: MAPDEF[s].crop, graticule: 10, name: "Tierra", ...opts });

  // ---------- Africa: the zones (1.1–1.2), the Bantu expansion (1.3), the Sudanic empires (1.5), Kongo and its neighbours (1.9–1.10) ----------
  {
    const map = mapOf('af'), P = (lo, la, y = 0.3) => map.P(lo, la, y), af = t => M.AFRICA.has(t.country);
    let lk = { bantu: 0, sudan: 0, kongo: 0 }, c0 = 0;
    // 1.2: a layer per zone (the deserts are the plain land)
    const zone = new Map(map.tiles.map(t => [t.i, M.zoneOf(t)]));
    const ZSUB = { med: "las costas del extremo norte y del extremo sur", forest: "la cuenca del Congo y la costa de Guinea", sahel: "los bordes del desierto: el Sahel, el Cuerno de África, el Kalahari", savanna: "entre el Sahel y la selva, y por el este y el sur" };
    const zl = M.ZONES.map((z, i) => z.key === 'desert' ? null : { z, i, L: map.layer(asm(z.key, root, { title: z.name[0].toUpperCase() + z.name.slice(1), sub: ZSUB[z.key] }), { pal: z.pal, name: z.name, where: t => zone.get(t.i) === z.key, lift: 1, grow: 0 }) }).filter(Boolean);
    const rg = asm('rivers', root, { title: "Cinco grandes ríos", sub: "el Nilo, el Níger, el Congo, el Zambeze y el Orange" });
    const rivers = M.RIVERS.map(r => fader(map.route(rg, r.pts, { pal: 'ink', tone: 'hi', r: 0.05, lift: 0.36, name: `El ${r.name}` }), 'ink'));
    // 1.3: each tile's date of Bantu settlement, wave by wave from its seed
    const bdate = new Float32Array(map.tiles.length).fill(Infinity);
    for (const w of M.WAVES) {
      const mine = map.tiles.filter(t => bdate[t.i] === Infinity && w.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...w.seed)));
      for (const t of mine) bdate[t.i] = w.d0 + (w.d1 - w.d0) * map.deg(t, ...w.seed) / far;
    }
    const bl = map.layer(asm('bantu', root, { title: "Pueblos de habla bantú", sub: "extendiéndose desde África occidental y central, 1500 a. C.–500 d. C." }), { pal: 'red', name: "Pueblos de habla bantú", where: t => bdate[t.i] < Infinity });
    const ol = map.layer(asm('others', root, { title: "Otras familias lingüísticas", sub: "el Sahara y el norte de África, el Sahel, el Cuerno de África, el suroeste joisán" }), { pal: 'blue', name: "Hablantes de otras familias lingüísticas", where: t => af(t) && bdate[t.i] === Infinity });
    const sg = asm('streams', root, { title: "Las corrientes de migración", sub: "al oeste a través de la selva; al este rodeándola hasta los Grandes Lagos, y luego al sur" });
    const streams = M.STREAMS.map(s => ({ s, r: fader(map.growRoute(sg, s.pts, { pal: 'ink', r: 0.07, lift: 0.5, name: `El ${s.name}` }), 'ink'),
      folk: [0, 1, 2].map(j => { const p = pawn(sg, { pal: 'red', name: "Agricultores migrantes", s: 1.6 }); p.userData.home = null; return p; }) }));
    const home = map.pin(sg, ...M.BANTU.home, { pal: 'red', name: "La tierra de origen bantú (zona fronteriza Nigeria–Camerún)", s: 1.6 });
    // 1.5: the empires, each growing out from its capital and shrinking back to it
    const emp = M.EMPIRES.map(e => {
      const mine = map.tiles.filter(t => inPoly(e.poly, t.lon, t.lat)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...e.seed)));
      const r = new Float32Array(map.tiles.length).fill(Infinity); for (const t of mine) r[t.i] = map.deg(t, ...e.seed) / far;
      const L = map.layer(asm(e.key, root, { title: `${e.name}, ${M.yearText(e.d0)}–${e.d1}`, sub: `capital ${e.capital}` }), { pal: e.pal, name: `Imperio ${e.name}`, where: t => r[t.i] < Infinity });
      return { e, r, L };
    });
    const extent = (q, i, y) => { const e = q.e, r = q.r[i]; if (r === Infinity || y < e.d0 || y >= e.d1) return 0;
      const g = smooth(e.d0, e.d0 + e.grow, y), s = 1 - smooth(e.d1 - e.fade, e.d1, y);
      return smooth(r - 0.08, r, Math.min(g, s) * 1.08); };
    const tg = asm('towns', root, { title: "Ciudades del Sahel", sub: "capitales, mercados y las minas de sal" });
    const towns = M.TOWNS.map(t => ({ t, g: map.pin(tg, t.lon, t.lat, { pal: 'ink', name: `${t.name}: ${t.what}`, s: 1.2 }) }));
    const cg = asm('caravans', root, { title: "Las rutas transaharianas", sub: "oro hacia el norte, sal hacia el sur, en caravana de camellos" });
    const cars = M.CARAVANS.map((cv, k) => ({ r: fader(map.route(cg, cv.pts, { pal: 'dark', tone: 'mid', r: 0.04, lift: 0.04, name: `Ruta de caravanas: ${cv.name}` }), 'dark'),
      camels: [0, 1].map(j => { const cm = camel(cg, { load: j ? 'ink' : 'paper', name: "Caravana de camellos", loadName: j ? "Oro, hacia el norte" : "Sal, hacia el sur" }); cm.userData.home = null; cm.scale.setScalar(1.6); return cm; }), k }));
    const hg = asm('hajj', root, { title: "El hajj de Mansa Musa, 1324", sub: "de Malí a La Meca, pasando por El Cairo" });
    const hajj = fader(map.growRoute(hg, [M.TOWN.niani, [-7.0, 17.3], [0.0, 27.0], [12.0, 28.3], [22.0, 29.6], [31.24, 30.04], [33.6, 28.4], [36.6, 25.3], [39.83, 21.42]], { pal: 'red', r: 0.07, lift: 0.4, name: "La ruta de Mansa Musa a La Meca" }), 'red');
    // 1.9–1.10: the kingdoms of West Central Africa and Benin, and Portugal's colony growing from Luanda
    // a kingdom: the ellipse inscribed in its [lon0, lon1, lat0, lat1] box, so its edge reads as a border, not a frame
    const inBox = (b, t) => af(t) && ((2 * t.lon - b[0] - b[1]) / (b[1] - b[0])) ** 2 + ((2 * t.lat - b[2] - b[3]) / (b[3] - b[2])) ** 2 <= 1.15;
    const KS = { kongo: "al sur de la desembocadura del río Congo", ndongo: "Reinos mbundu en el Kwanza; Njinga gobernó Matamba desde 1631", benin: "el reino edo del Oba" };
    const SA = {}, sasm = k => SA[k] ??= asm(k, root, { title: k === 'ndongo' ? "Ndongo y Matamba" : `El Reino de ${k[0].toUpperCase() + k.slice(1)}`, sub: KS[k] });
    const states = Object.fromEntries(M.STATES.map(s => [s.key, { s, L: map.layer(sasm(s.key === 'matamba' ? 'ndongo' : s.key), { pal: 'red', name: `Reino de ${s.name}`, where: t => inBox(s.box, t) }) }]));
    const ar = new Float32Array(map.tiles.length).fill(Infinity);
    { const mine = map.tiles.filter(t => inBox(M.ANGOLA.box, t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...M.ANGOLA.seed))); for (const t of mine) ar[t.i] = map.deg(t, ...M.ANGOLA.seed) / far; }
    const angL = map.layer(asm('angola', root, { title: "Angola portuguesa", sub: "desde Luanda (1576) río Kwanza arriba" }), { pal: 'blue', name: "Angola portuguesa", where: t => ar[t.i] < Infinity });
    const angOn = (i, y) => ar[i] === Infinity ? 0 : smooth(ar[i] - 0.1, ar[i], 1.1 * smooth(M.ANGOLA.luanda, M.ANGOLA.by, y));
    const crx = cross(asm('cross', root, { title: "El catolicismo de Kongo", sub: "adoptado por sus reyes en 1491, a su manera" }), { name: "Cruz en Mbanza Kongo", s: 1.3 });
    crx.position.copy(map.P(14.24, -6.27, 0.1)); crx.userData.home = null;
    const idia = crowned(asm('idia', root, { title: "La reina Idia de Benín", sub: "la primera iyoba (reina madre), finales de los 1400–principios de los 1500" }), { name: "La reina Idia", s: 2.2 });
    idia.position.copy(map.P(5.62, 6.34, 0.1)); idia.userData.home = null;
    const njinga = crowned(asm('njinga', root, { title: "La reina Njinga de Ndongo y Matamba", sub: `reina de ${M.NJINGA.queen} a ${M.NJINGA.died}` }), { name: "La reina Njinga", s: 2.2 });
    njinga.userData.home = null;
    const shg = asm('slaveships', root, { title: "Barcos hacia el Atlántico", sub: "cautivos llevados desde Mpinda y Luanda" });
    const shipR = [[M.MPINDA, [9.0, -6.6], [3.0, -6.0]], [M.ANGOLA.seed, [9.5, -9.4], [3.0, -9.0]]].map(pts => map.route(shg, pts, { pal: 'dark', tone: 'faint', r: 0.02, lift: 0.04, name: "Ruta marítima" }));
    const ships = shipR.map(() => { const s = ship(shg, { s: 1.0, sail: 'blue', name: "Barco portugués" }); s.userData.home = null; return s; });
    shipR.forEach(r => fader(r, 'dark'));
    let yb = M.BANTU.y0, ys = M.SUD.y0, yk = M.KO.y0;
    const on = (k, x) => () => lk[k] > 0.5 ? x() : null, z0 = () => Math.max(lk.bantu, lk.sudan, lk.kongo) < 0.5;
    labels.push(
      ...[["Sahara", 8, 24], ["Sahel", 15, 14.6], ['savanna', 21, 8.5], ['savanna', 33, -12], ['rainforest', 20, -1.5], ["Mediterráneo", 2, 35.3], ["Kalahari", 22, -23], ["Namib", 14.5, -21]]
        .map(([n, lo, la]) => mark(n, () => z0() ? P(lo, la, 0.5) : null)),
      ...M.RIVERS.map(r => mark(`${r.name}`, () => z0() ? P(...r.pts[Math.floor(r.pts.length / 2)], 0.6).add(V(0.7, 0, 0)) : null, 'axis')),
      ...["Mar Rojo|38.5|20", "Océano Índico|50|-12", "Océano Atlántico|-14|-6", "Mar Mediterráneo|18|34.5"].map(s => { const [n, lo, la] = s.split('|'); return mark(n, () => z0() ? P(+lo, +la, 0.1) : null, 'axis'); }),
      { ...mark('', on('bantu', () => P(-14, -28, 0.2)), 'board'), text: () => M.yearText(yb) },
      mark('homeland', on('bantu', () => P(...M.BANTU.home, 0.9).add(V(-1.6, 0, 0)))),
      ...M.STREAMS.map(s => mark(s.name, on('bantu', () => P(...s.pts[s.key === 'w' ? 3 : 5], 0.9).add(V(s.key === 'w' ? -2.6 : 2.4, 0, 0))))),
      { ...mark('', on('sudan', () => P(-17, 27, 0.2)), 'board'), text: () => `${Math.round(ys)}` },
      ...M.EMPIRES.map(e => mark(e.name, on('sudan', () => ys >= e.d0 + 30 && ys < e.d1 - 10 ? P(...e.seed, 0.8).add(V(e.key === 'mali' ? -1.4 : 0, 0, e.key === 'ghana' ? -0.8 : 0.9)) : null))),
      ...towns.filter(({ t }) => ['timbuktu', 'gao', 'taghaza', 'sijilmasa', 'djenne'].includes(t.key)).map(({ t }) => mark(t.name, on('sudan', () => P(t.lon, t.lat, 0.9).add(V(t.key === 'gao' ? 0.9 : t.key === 'djenne' ? -1.0 : 0.95, 0, t.key === 'timbuktu' ? -0.35 : 0))), 'axis')),
      mark("El Cairo", on('sudan', () => ys > 1324 && ys < 1440 ? P(31.24, 30.04, 0.8) : null), 'axis'), mark("La Meca", on('sudan', () => ys > 1324 && ys < 1440 ? P(39.83, 21.42, 0.8).add(V(0.8, 0, 0)) : null), 'axis'),
      { ...mark('', on('kongo', () => P(1.5, -12, 0.2)), 'board'), text: () => `${Math.round(yk)}` },
      ...[["Kongo", 14.6, -5.6], ['Ndongo', 15.4, -9.9], ["Benín", 5.8, 7.6]].map(([n, lo, la]) => mark(n, on('kongo', () => (n !== 'Ndongo' || yk < 1626) ? P(lo, la, 0.6) : null))),
      mark("Matamba", on('kongo', () => yk >= 1631 ? P(17.6, -7.4, 0.6) : null)),
      mark("Luanda", on('kongo', () => yk >= M.ANGOLA.luanda ? P(...M.ANGOLA.seed, 0.6).add(V(-0.9, 0, 0)) : null), 'axis'),
      mark("Idia", on('kongo', () => yk >= 1500 && yk < 1550 ? P(5.62, 6.34, 1.6) : null)),
      mark("Njinga", on('kongo', () => yk >= M.NJINGA.queen && yk < M.NJINGA.died ? njinga.position.clone().add(V(0, 1.5, 0)) : null)),
      mark("Río Congo", on('kongo', () => P(17.5, -2.6, 0.5)), 'axis'));
    ups.push((s, look) => {
      lk = { bantu: look.bantu || 0, sudan: look.sudan || 0, kongo: look.kongo || 0 }; c0 = s.c;
      const show = 1 - Math.max(lk.bantu, lk.sudan, lk.kongo);
      zl.forEach(({ z, i, L }) => { const u = M.zoneU(s.c, i) * show; L.set(() => u * z.lift + (u > 0.001 ? 0.02 : 0)); });
      rivers.forEach(r => { r.visible = true; r.fade(show * smooth(0.5, 0.6, frac(s.c / M.RUN)) * (1 - smooth(0.92, 0.99, frac(s.c / M.RUN))) + 0.35 * show); });
      // 1.3
      yb = M.bantuYear(s.c);
      bl.set(t => lk.bantu * smooth(bdate[t.i], bdate[t.i] + 140, yb) * 0.6);
      ol.set(() => lk.bantu * 0.5);
      for (const q of streams) {
        const u = smooth(q.s.d0, q.s.d1, yb); q.r.set(u); q.r.fade(lk.bantu);
        q.folk.forEach((p, j) => { const w = Math.max(u - 0.03 * j, 0); sc(p, lk.bantu > 0.05 && u > 0.02 && u < 0.999 ? 1.6 * lk.bantu : 0); if (p.visible) { ride(p, q.r, w); p.position.y += 0.03 * Math.abs(Math.sin(TAU * 8 * frac(s.c / M.RUN) + j)); } });
      }
      sc(home, lk.bantu);
      // 1.5
      ys = M.sudYear(s.c);
      const [gh, ml, so] = emp;
      so.L.set(t => lk.sudan * 0.55 * extent(so, t.i, ys));
      ml.L.set(t => lk.sudan * 0.45 * extent(ml, t.i, ys) * (extent(so, t.i, ys) > 0.5 ? 0 : 1));
      gh.L.set(t => lk.sudan * 0.4 * extent(gh, t.i, ys) * (extent(ml, t.i, ys) > 0.5 ? 0 : 1));
      for (const { g } of towns) sc(g, lk.sudan);
      const cu = frac(s.c / (M.RUN / 2));
      for (const q of cars) {
        q.r.visible = true; q.r.fade(lk.sudan);
        q.camels.forEach((cm, j) => { const v = frac(cu + j * 0.5 + q.k * 0.17), u = smooth(0.05, 0.95, v), dir = j ? -1 : 1; sc(cm, lk.sudan > 0.05 ? 1.6 * lk.sudan * ends(v, 0.06) : 0); if (cm.visible) ride(cm, q.r, j ? 1 - u : u, dir); });
      }
      const hu = smooth(M.MUSA.hajj, M.MUSA.hajj + 40, ys), hw = smooth(1420, 1460, ys);
      hajj.set(hu, Math.min(hw, hu)); hajj.fade(lk.sudan);
      // 1.9–1.10
      yk = M.koYear(s.c); const K = lk.kongo;
      states.kongo.L.all(K * 0.5); states.benin.L.all(K * 0.5);
      states.ndongo.L.set(t => K * 0.45 * (1 - smooth(1622, 1626, yk)) * (angOn(t.i, yk) > 0.5 ? 0 : 1));
      states.matamba.L.set(t => K * 0.55 * smooth(M.NJINGA.matamba, M.NJINGA.matamba + 4, yk) * (angOn(t.i, yk) > 0.5 ? 0 : 1));
      angL.set(t => K * 0.4 * angOn(t.i, yk));
      sc(crx, K * smooth(M.KONGO.baptism - 1, M.KONGO.baptism + 3, yk));
      sc(idia, K * smooth(1500, 1506, yk) * (1 - smooth(1546, 1552, yk)));
      sc(njinga, K * smooth(M.NJINGA.queen, M.NJINGA.queen + 3, yk) * (1 - smooth(M.NJINGA.died, M.NJINGA.died + 2, yk)));
      njinga.position.copy(yk < M.NJINGA.matamba ? map.P(15.6, -9.3, 0.1) : map.P(16.9, -9.0, 0.1));
      ships.forEach((sh, j) => { const r = shipR[j]; r.visible = true; r.fade(K * (j ? smooth(1576, 1580, yk) : smooth(1500, 1505, yk)));
        const v = frac(s.c / (M.RUN / 3) + j * 0.5), live = K * (j ? smooth(1576, 1580, yk) : smooth(1500, 1505, yk)); sc(sh, live * ends(v, 0.1)); if (sh.visible) ride(sh, r, smooth(0.05, 0.95, v)); });
      map.flush();
    });
  }

  // ---------- 1.4 ancient societies: the Nile valley, Aksum and Nok on one strip; Meroë's pyramids, a Nok head, Aksum's stela and coin ----------
  {
    const X = ST.anc, tl = timeline(root, { at: [X, 0, 1.6], from: M.ANC.from, to: M.ANC.to, width: 17, step: 100, label: 500, name: "Línea de tiempo" });
    const g = asm('anctime', root, { title: "Las sociedades antiguas de África, 3200 a. C.–1000 d. C.", sub: "en una sola franja: Egipto, Nubia, Nok, Aksum" });
    const PAL = { egypt: 'dark', nubia: 'red', aksum: 'blue', nok: 'ink' };
    M.SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: PAL[sp.soc], name: sp.name, row: [-1, -1, 1, 1, -2, 2][i] * 0.9, h: 0.08 }));
    // pins: stems that grow as the year passes, each a step above earlier pins its label would reach over
    const CH = 0.19, STEP = 0.5, placed = [];
    const pins = M.ANC_EVENTS.map(e => {
      const text = `${M.yearText(e.y)} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0); placed.push({ x, lvl });
      const pg = new THREE.Group(); g.add(pg); const hgt = 0.6 + STEP * lvl;
      const stem = part(pg, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(pg, new THREE.SphereGeometry(0.1, 16, 10), { pal: PAL[e.soc], tone: 'hi', name: e.text }); head.userData.home = null;
      pg.position.copy(tl.X(e.y)); pg.position.z -= 0.1;
      return { e, stem, head, hgt, text, pg };
    });
    const cur = part(g, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(...placed.map(q => q.lvl)) + 0.5; cur.scale.y = TOP + 0.6;
    // Meroë: steep pyramids, each with an offering chapel at its foot
    const mg = asm('meroe', root, { title: "Las pirámides de Meroë", sub: "tumbas reales de Kush, hacia 300 a. C.–350 d. C." });
    [[-0.9, 0, 1.0], [0.1, -0.5, 1.25], [0.95, 0.15, 0.85]].forEach(([x, z, s]) => {
      part(mg, new THREE.ConeGeometry(0.62 * s, 1.9 * s, 4).rotateY(Math.PI / 4), { pal: 'red', tone: 'mid', name: "Pirámide (de lados empinados, kushita)", pos: [X - 7.2 + x, 0.95 * s, -2.6 + z], ex: [x * 0.5, 0.4, 0] });
      part(mg, box(0.34 * s, 0.32 * s, 0.32 * s, 0.01), { pal: 'paper', tone: 'mid', name: "Capilla de ofrendas", pos: [X - 7.2 + x, 0.16 * s, -2.6 + z + 0.62 * s], ex: [0, 0.2, 0.4] });
    });
    // Nok: a terracotta head, its hair in buns, on a pedestal
    const ng = asm('nok', root, { title: "Una cabeza de terracota nok", sub: "actual Nigeria, hacia 900 a. C.–200 d. C." });
    part(ng, box(0.7, 0.5, 0.7, 0.03), { pal: 'base', tone: 'mid', name: "Pedestal", pos: [X - 2.2, 0.25, -2.6] });
    const head = part(ng, new THREE.SphereGeometry(0.42, 28, 18), { pal: 'paper', tone: 'mid', name: "Cabeza de terracota", pos: [X - 2.2, 0.98, -2.6] }); head.scale.set(0.9, 1.15, 0.95);
    for (const [x, z] of [[-0.3, -0.1], [0, -0.32], [0.3, -0.1]]) part(ng, new THREE.SphereGeometry(0.14, 16, 10), { pal: 'ink', tone: 'mid', name: "Cabello, en moños", pos: [X - 2.2 + x, 1.42, -2.6 + z], ex: [x, 0.4, z] });
    for (const x of [-0.14, 0.14]) part(ng, new THREE.SphereGeometry(0.07, 12, 8), { pal: 'ink', tone: 'mid', name: "Ojos (perforados, triangulares en las cabezas reales)", pos: [X - 2.2 + x, 1.05, -2.2] });
    // Aksum: a stela carved as a tower of storeys, and a coin of King Ezana turning
    const ag = asm('aksum', root, { title: "Las estelas de Aksum", sub: `el Obelisco de Aksum: unos ${M.AKSUM.stela} m de un solo bloque de granito` });
    const SX = X + 3.0;
    part(ag, box(0.9, 0.25, 0.9, 0.02), { pal: 'base', tone: 'mid', name: "Plataforma base", pos: [SX, 0.12, -2.6] });
    part(ag, box(0.52, 3.6, 0.32, 0.02), { pal: 'blue', tone: 'mid', name: "Estela (tallada como un edificio de varios pisos)", pos: [SX, 2.05, -2.6] });
    part(ag, new THREE.CylinderGeometry(0.01, 0.26, 0.4, 4, 1).rotateY(Math.PI / 4), { pal: 'blue', tone: 'mid', name: "Parte superior redondeada", pos: [SX, 4.05, -2.6] });
    for (let k = 0; k < 6; k++) part(ag, box(0.22, 0.16, 0.04, 0.005), { pal: 'paper', tone: 'mid', name: "Ventanas talladas", pos: [SX, 0.95 + 0.5 * k, -2.42], ex: [0, 0, 0.4] });
    const cng = asm('coin', root, { title: "Una moneda del rey Ezana", sub: "Aksum acuñó oro, plata y bronce; la cruz reemplazó a la media luna" });
    const coin = new THREE.Group(); cng.add(coin); coin.position.set(X + 5.4, 1.1, -2.4); coin.userData.home = null;
    part(coin, cyl(0.62, 0.08, 40).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Moneda de Ezana" });
    part(coin, new THREE.TorusGeometry(0.54, 0.035, 8, 40), { pal: 'paper', tone: 'mid', name: "Borde (la leyenda en ge’ez lo recorre)", pos: [0, 0, 0.05] });
    part(coin, box(0.07, 0.42, 0.03, 0.005), { pal: 'paper', tone: 'mid', name: "Cruz", pos: [0, 0, 0.06] }); part(coin, box(0.3, 0.07, 0.03, 0.005), { pal: 'paper', tone: 'mid', name: "Cruz", pos: [0, 0.06, 0.06] });
    part(cng, box(0.08, 0.6, 0.08, 0.01), { pal: 'dark', tone: 'mid', name: "Soporte", pos: [X + 5.4, 0.3, -2.4] });
    let yr = M.ANC.from;
    labels.push(...[-3000, -2500, -2000, -1500, -1000, -500, 0, 500, 1000].map(y => mark(y === 0 ? '0' : M.yearText(y).replace(' CE', ''), () => tl.X(y).add(V(0.12, 0, 0.42)), 'tick')),
      ...pins.map(p => mark(p.text, () => yr >= p.e.y + 1 ? p.pg.position.clone().add(V(-0.16, p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => M.yearText(yr) },
      mark("Meroe", () => V(X - 7.2, 2.9, -2.6)), mark("Nok", () => V(X - 2.2, 2.0, -2.6)), mark("Aksum", () => V(SX, 4.7, -2.6)), mark("Moneda de Ezana", () => V(X + 5.4, 2.1, -2.4)));
    ups.push(s => {
      yr = M.ancYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - 0.6) / 2, 0.15));
      for (const p of pins) { const a = smooth(p.e.y - 10, p.e.y + 60, yr), b = smooth(p.e.y + 20, p.e.y + 90, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); sc(p.head, b); p.head.position.y = a * p.hgt; }
      coin.rotation.y = TAU * frac(s.c / (M.RUN / 2));   // two turns a run
    });
  }

  // ---------- 1.6–1.7 Timbuktu's mosque and books, a griot and listeners, and two strands braided into one ----------
  {
    const X = ST.learn;
    part(root, box(17, 0.12, 7, 0.04), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X + 1, -0.06, 0] });
    // the mosque: an adobe prayer hall, a tapering minaret bristling with palm-wood stakes (torons), buttressed walls
    const mg = asm('timbuktu', root, { title: "Las mezquitas de Tombuctú", sub: `Djinguereber (hacia ${M.LEARN.djinguereber}) y Sankore: culto y enseñanza` });
    const MX = X - 5.2;
    part(mg, box(2.6, 0.55, 1.6, 0.04), { pal: 'paper', tone: 'mid', name: "Sala de oración (adobe)", pos: [MX, 0.275, 0] });
    for (let k = 0; k < 9; k++) part(mg, new THREE.ConeGeometry(0.06, 0.18, 8), { pal: 'paper', tone: 'mid', name: "Remates del parapeto", pos: [MX - 1.2 + 0.3 * k, 0.64, 0.8] });
    const mn = part(mg, new THREE.CylinderGeometry(0.2, 0.42, 1.8, 4, 1).rotateY(Math.PI / 4), { pal: 'red', tone: 'mid', name: "Minarete (afinándose hacia arriba, adobe)", pos: [MX + 0.7, 0.9, -0.35], ex: [0, 0.6, 0] });
    for (let k = 0; k < 4; k++) for (const sgn of [-1, 1]) part(mg, cyl(0.025, 0.28, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Torons (estacas de madera de palma para revocar de nuevo)", pos: [MX + 0.7 + sgn * (0.36 - 0.05 * k), 0.4 + 0.36 * k, -0.35], ex: [sgn * 0.3, 0.6, 0] });
    // the books: a stack of manuscripts in leather and an open one whose page turns
    const bg = asm('books', root, { title: "Manuscritos", sub: "derecho, astronomía, matemáticas, medicina; comprados y copiados en Tombuctú" });
    const BX = X - 2.4;
    part(bg, box(1.1, 0.35, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "Mesa baja", pos: [BX, 0.175, 0.2] });
    [[0, 0.16, 0], [0.04, 0.12, 0.05], [-0.03, 0.14, -0.04], [0.02, 0.1, 0.02]].reduce((y, [dx, h, dz], i) => { part(bg, box(0.42 - 0.03 * i, h, 0.32, 0.02), { pal: i % 2 ? 'paper' : 'red', tone: 'mid', name: "Manuscritos encuadernados", pos: [BX - 0.3 + dx, y + h / 2, 0.2 + dz], ex: [0, 0.15 * i, 0] }); return y + h; }, 0.35);
    part(bg, box(0.32, 0.02, 0.4, 0.004), { pal: 'paper', tone: 'mid', name: "Manuscrito abierto (página izquierda)", pos: [BX + 0.2, 0.37, 0.2] });
    const leaf = new THREE.Group(); bg.add(leaf); leaf.position.set(BX + 0.36, 0.38, 0.2); leaf.userData.home = null;
    part(leaf, box(0.32, 0.012, 0.4, 0.004).translate(0.16, 0, 0), { pal: 'paper', tone: 'mid', name: "Página que se vuelve" });
    part(bg, box(0.32, 0.02, 0.4, 0.004), { pal: 'paper', tone: 'mid', name: "Manuscrito abierto (página derecha)", pos: [BX + 0.52, 0.37, 0.2] });
    const scholars = [-0.75, 0.75].map((dz, j) => { const p = pawn(bg, { pal: 'red', name: "Erudito", s: 1.9 }); p.position.set(BX + (j ? 0.5 : -0.1), 0, 0.2 + dz); p.userData.home = null; return p; });
    // the griot: a kora (a gourd and a long neck), listeners in an arc
    const gg = asm('griot', root, { title: "Un griot", sub: "historiador, narrador y músico: la Epopeya de Sundiata" });
    const GX = X + 0.8;
    const griot = pawn(gg, { pal: 'blue', name: "Griot", s: 2.4 }); griot.position.set(GX, 0, -0.4); griot.userData.home = null;
    part(gg, new THREE.SphereGeometry(0.22, 18, 12, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Kora (caja de calabaza)", pos: [GX + 0.3, 0.45, -0.15], ex: [0.3, 0.2, 0.3] });
    part(gg, cyl(0.018, 0.9, 6), { pal: 'dark', tone: 'mid', name: "Kora (mástil; 21 cuerdas)", pos: [GX + 0.3, 0.75, -0.2], rot: [0.25, 0, 0.15], ex: [0.3, 0.2, 0.3] });
    const listeners = Array.from({ length: 7 }, (_, k) => { const a = Math.PI * (0.15 + 0.7 * k / 6), p = pawn(gg, { pal: 'paper', name: "Oyentes", s: 1.5 }); p.position.set(GX + 1.4 * Math.cos(a) * -1, 0, 0.55 + 0.9 * Math.sin(a) * 0.6); p.userData.home = null; return p; });
    // the oshe Shango: a handle, a kneeling woman, and on her head the double axe of the thunder orisha
    const wg = asm('wand', root, { title: "Oshe Shango (vara de danza)", sub: "Yoruba: el hacha doble de Shango, orisha del trueno" });
    const WX = X + 3.6, WZ = -1.6;
    part(wg, box(0.6, 0.12, 0.6, 0.02), { pal: 'base', tone: 'mid', name: "Soporte", pos: [WX, 0.06, WZ] });
    part(wg, cyl(0.07, 0.6, 12), { pal: 'blue', tone: 'mid', name: "Manija", pos: [WX, 0.42, WZ] });
    part(wg, cyl(0.12, 0.4, 16, 0.08), { pal: 'blue', tone: 'mid', name: "Figura femenina", pos: [WX, 0.92, WZ], ex: [0, 0.2, 0] });
    part(wg, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'blue', tone: 'mid', name: "Figura femenina", pos: [WX, 1.2, WZ], ex: [0, 0.3, 0] });
    for (const sgn of [-1, 1]) part(wg, new THREE.ConeGeometry(0.13, 0.42, 4).rotateZ(sgn * Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Hacha doble (piedras del trueno)", pos: [WX + sgn * 0.22, 1.42, WZ], ex: [sgn * 0.3, 0.5, 0] });
    // the braid: Islam and Christianity (red) and Indigenous cosmologies (blue) twisting into one rope that runs to the Americas
    const rg = asm('braid', root, { title: "Sincretismo", sub: "fes introducidas mezcladas con creencias indígenas, llevadas a las Américas" });
    const N = 120, L0 = X + 3.2, L1 = X + 9.0, RZ = 1.4, strands = [0, 1].map(j => { const geo = liveTube(N, 0.07, 8); const m = part(rg, geo, { pal: j ? 'blue' : 'red', tone: 'hi', name: j ? "Cosmologías indígenas (ancestros, adivinación, curación, canto y danza)" : "Islam (Malí, Songhai) y cristianismo (Kongo)" }); m.userData.home = null; return { geo, m, q: Array.from({ length: N + 1 }, () => V()) }; });
    const tip = part(rg, new THREE.ConeGeometry(0.16, 0.36, 16).rotateZ(-Math.PI / 2), { pal: 'ink', tone: 'hi', name: "Hacia las Américas" }); tip.userData.home = null;
    let bu = 0;
    labels.push(mark('mosque', () => V(MX + 0.7, 2.3, -0.35)), mark('manuscripts', () => V(BX, 1.5, -0.5)), mark('griot', () => V(GX, 1.6, -0.4)),
      mark("oshe Shango", () => V(WX, 2.0, WZ)),
      mark("Islam, cristianismo", () => bu > 0.05 ? V(L0 + 0.3, 0.95, RZ - 0.6) : null), mark("Cosmologías indígenas", () => bu > 0.05 ? V(L0 + 0.3, 0.2, RZ + 0.75) : null),
      mark("religiones sincréticas en las Américas", () => bu > 0.95 ? V(L1 - 0.4, 1.05, RZ) : null));
    ups.push(s => {
      const u = frac(s.c / M.RUN);
      leaf.rotation.z = Math.PI * smooth(0.2, 0.8, frac(s.c / (M.RUN / 6)));   // a page turned every five seconds, then laid back
      if (frac(s.c / (M.RUN / 6)) > 0.9) leaf.rotation.z = Math.PI * (1 - smooth(0.9, 1, frac(s.c / (M.RUN / 6))));
      scholars.forEach((p, j) => { p.rotation.x = 0.12 * Math.max(0, Math.sin(TAU * s.c / 3 + j * 1.7)); });
      griot.rotation.y = 0.35 * Math.sin(TAU * s.c / (M.RUN / 4));
      listeners.forEach((p, k) => { p.rotation.x = 0.08 * Math.max(0, Math.sin(TAU * s.c / 2.5 + k)); });
      bu = M.braidU(s.c);
      // strand j: a helix whose radius shrinks along it, so the two strands close into one rope
      const end = Math.max(bu, 0.002), spin = TAU * frac(s.c / (M.RUN / 5));
      strands.forEach(({ geo, m, q }, j) => {
        for (let i = 0; i <= N; i++) { const w = end * i / N, r = 0.42 * (1 - smooth(0.25, 0.75, w)) + 0.055, a = TAU * 3 * w + j * Math.PI + spin;
          q[i].set(L0 + (L1 - L0) * w, 0.55 + r * Math.cos(a), RZ + r * Math.sin(a)); }
        geo.update(q); m.visible = bu > 0.004;
      });
      sc(tip, smooth(0.95, 1, bu)); tip.position.set(L1 + 0.15, 0.55, RZ);
      void u;
    });
  }

  // ---------- 1.8 Great Zimbabwe and the Swahili Coast: gold to the coast, dhows on the monsoons ----------
  {
    const map = mapOf('ind', { graticule: 10 }), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const zt = t => t.country === 'Zimbabwe' || (t.country === 'Mozambique' && t.lon < 33.2 && t.lat > -22.5 && t.lat < -15.5) || (t.country === 'Botswana' && t.lon > 26.5 && t.lat > -22.5) || (t.country === 'South Africa' && t.lat > -23 && t.lon > 28.5);
    const zl = map.layer(asm('zimbabwe', root, { title: "El Reino de Zimbabue", sub: `el Estado shona, ${M.ZIMB.from}–${M.ZIMB.to}: oro, marfil y ganado` }), { pal: 'red', name: "Reino de Zimbabue", where: zt });
    const SW = ["Somalia", 'Kenya', "Tanzania", 'Mozambique'];
    const coast = t => SW.includes(t.country) && t.nb.length < 6 && t.lon > 33.5 && t.lat > -21 && t.lat < 4;
    const cl = map.layer(asm('swahili', root, { title: "La costa suajili", sub: "ciudades-Estado comerciales musulmanas de habla suajili, siglos 11.º–15.º" }), { pal: 'blue', name: "Costa suajili", where: coast });
    const pg = asm('ports', root, { title: "Los puertos del océano Índico", sub: "Arabia, Persia y la India, y más allá, China" });
    const sp = M.SWAHILI.map(c => map.pin(cl.mesh.parent, c.lon, c.lat, { pal: 'blue', name: `${c.name} (ciudad-Estado suajili)`, s: 1.2 }));
    M.PORTS.forEach(c => map.pin(pg, c.lon, c.lat, { pal: 'dark', name: c.name, s: 1.2 }));
    const dg = asm('dhows', root, { title: "Dhows en el monzón", sub: "de ida con el monzón del noreste, de regreso con el del suroeste" });
    const dh = M.DHOWS.map((d, k) => ({ r: map.route(dg, d.pts, { pal: 'dark', tone: 'lo', r: 0.03, lift: 0.04, name: `Ruta marítima: ${d.name}` }), s: (() => { const s = ship(dg, { s: 1.8, masts: 1, sail: 'blue', name: "Dau" }); s.userData.home = null; return s; })(), k }));
    // gold: overland from Great Zimbabwe to Sofala, then up the coast to Kilwa
    const gold = asm('gold', root, { title: "Oro hacia la costa", sub: "de la meseta de Zimbabue a Sofala y Kilwa" });
    const gr = map.route(gold, [...M.GOLD_PATH, ...M.GOLD_SEA], { pal: 'red', tone: 'mid', r: 0.035, lift: 0.04, name: "Ruta del oro" });
    const ingots = [0, 1, 2].map(() => { const m = part(gold, box(0.28, 0.12, 0.16, 0.02), { pal: 'red', tone: 'hi', name: "Oro" }); m.userData.home = null; return m; });
    // Great Zimbabwe's Great Enclosure: an oval wall of dry-laid stone, a narrow inner wall, the conical tower
    const eg = asm('enclosure', root, { title: "El Gran Recinto", sub: `muralla exterior de unos ${M.ZIMB.wall} m de perímetro, hasta ${M.ZIMB.h} m de alto; la torre cónica de unos ${M.ZIMB.tower} m` });
    const EC = P(...M.GZ, 0.2), NW = 40, A = 1.25, B = 0.9;
    const courses = [];
    for (let k = 0; k < NW; k++) { const a = TAU * k / NW, b = TAU * (k + 1) / NW, x0 = A * Math.cos(a), z0 = B * Math.sin(a), x1 = A * Math.cos(b), z1 = B * Math.sin(b);
      if (k === 10) continue;   // the entrance
      const m = part(eg, box(Math.hypot(x1 - x0, z1 - z0) + 0.02, 0.5, 0.14, 0.01), { pal: 'paper', tone: 'mid', name: "Muro exterior (granito, sin mortero)", pos: [EC.x + (x0 + x1) / 2, EC.y + 0.25, EC.z + (z0 + z1) / 2], rot: [0, -Math.atan2(z1 - z0, x1 - x0), 0], ex: [(x0 + x1) * 0.3, 0.2, (z0 + z1) * 0.3] }); courses.push(m); }
    for (let k = 0; k < 10; k++) { const a = Math.PI * (0.05 + 0.08 * k), x = 0.95 * Math.cos(a), z = 0.65 * Math.sin(a);
      part(eg, box(0.22, 0.38, 0.1, 0.01), { pal: 'base', tone: 'mid', name: "Muro interior (el pasaje estrecho)", pos: [EC.x + x, EC.y + 0.19, EC.z - z], rot: [0, Math.atan2(z, x) + Math.PI / 2, 0] }); }
    part(eg, cyl(0.12, 0.6, 24, 0.22), { pal: 'red', tone: 'mid', name: "Torre cónica (probablemente un símbolo de granero)", pos: [EC.x + 0.55, EC.y + 0.3, EC.z - 0.35], ex: [0.4, 0.6, 0] });
    let c0 = 0;
    const SOFF = { mogadishu: [1.4, 0], malindi: [1.3, -0.15], mombasa: [-1.5, 0.05], zanzibar: [1.4, 0.05], kilwa: [-1.1, 0.2], sofala: [1.3, 0] };
    labels.push(...M.SWAHILI.map(c => mark(c.name, () => P(c.lon, c.lat, 0.7).add(V(SOFF[c.key][0], 0, SOFF[c.key][1])), 'axis')),
      ...M.PORTS.map(c => mark(c.name, () => P(c.lon, c.lat, 0.7).add(V(0, 0, -0.5)), 'axis')),
      mark("Gran Zimbabue", () => P(...M.GZ, 1.2).add(V(-1.6, 0, 1.4))), mark("Costa suajili", () => P(46, -7, 0.3)), mark("Índico", () => P(65, -12, 0.2), 'axis'),
      mark("Arabia", () => P(46, 22, 0.5)), mark("India", () => P(78.5, 20, 0.5)),
      { ...mark('', () => P(60, -26, 0.2), 'board'), text: () => frac(c0 / (M.RUN / 2)) < 0.5 ? "monzón del noreste: los dhows navegan hacia África" : "monzón del suroeste: los dhows navegan de regreso" });
    ups.push(s => {
      c0 = s.c;
      zl.all(0.5); cl.all(0.45);
      // a dhow's year: down to Africa on the northeast monsoon, back on the southwest; twice a run
      const v = frac(s.c / (M.RUN / 2));
      for (const d of dh) { const u = v < 0.5 ? 1 - smooth(0.05, 0.45, v) : smooth(0.55, 0.95, v); ride(d.s, d.r, u, v < 0.5 ? -1 : 1); d.s.position.y += 0.03 * Math.sin(TAU * s.c / 2 + d.k); }
      ingots.forEach((m, k) => { const w = frac(s.c / (M.RUN / 3) + k / 3); m.position.copy(gr.at(smooth(0.05, 0.95, w))).y += 0.12; sc(m, ends(w, 0.06)); });
      void sp; void courses;
      map.flush();
    });
  }

  // ---------- 1.11 global Africans: Portugal down the African coast, the islands, and Africans in Lisbon ----------
  {
    const map = mapOf('eu'), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const ptl = map.layer(asm('portugal', root, { title: 'Portugal', sub: "el reino que lideró el comercio atlántico con África occidental" }), { pal: 'blue', name: 'Portugal', where: t => t.country === 'Portugal' });
    const esl = map.layer(asm('spain', root, { title: "Castilla y Aragón (España)", sub: "Sevilla, el otro gran puerto con población africana" }), { pal: 'dark', name: 'Spain', where: t => t.country === 'Spain' });
    const vg = asm('voyage', root, { title: "Portugal costa abajo", sub: "desde los 1440 hasta Santo Tomé (1493)" });
    const vr = map.growRoute(vg, [LISBONSEA(), [-13.5, 33.0], [-17.0, 26.0], [-17.4, 20.6], [-18.5, 15.0], [-15.0, 10.0], [-11.0, 6.0], [-5.0, 4.2], [-1.35, 4.6], [4.5, 2.8], [6.7, 0.0]], { pal: 'blue', r: 0.06, lift: 0.06, name: "Viajes portugueses a lo largo de la costa" });
    const og = asm('posts', root, { title: "Fuertes y colonias insulares", sub: "Arguin, Cabo Verde, Elmina, Santo Tomé" });
    const posts = M.POSTS.filter(p => !p.pt).map(p => ({ p, g: map.pin(og, p.lon, p.lat, { pal: 'blue', name: `${p.name}, ${p.y}: ${p.what}`, s: 1.3 }) }));
    const sg = asm('shuttle', root, { title: "La ruta Lisboa–Elmina", sub: "oro y cautivos hacia el norte, telas, metal y caballos hacia el sur" });
    const sr = map.route(sg, [LISBONSEA(), [-13.5, 33.0], [-19.0, 22.0], [-18.6, 12.0], [-10.5, 4.2], [-1.35, 4.6]], { pal: 'dark', tone: 'lo', r: 0.025, lift: 0.04, name: "Ruta marítima, Lisboa – Elmina" });
    const sh = ship(sg, { s: 1.3, sail: 'blue', name: "Carabela portuguesa" }); sh.userData.home = null;
    const cargo = part(sg, box(0.2, 0.18, 0.18, 0.02), { pal: 'red', tone: 'hi', name: "Cautivos y oro, rumbo a Lisboa" }); cargo.userData.home = null;
    // on the quay at Lisbon: the city's people, and the Africans brought there (one figure per 5,000 removed by 1500: schematic)
    const qg = asm('quay', root, { title: "Africanos en Lisboa", sub: "esclavizados y libres: sirvientes, barqueros, guardias, vendedores, caballeros" });
    const Q = P(-15.5, 41.5, 0.05);
    part(qg, box(2.2, 0.1, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "El muelle de Lisboa", pos: [Q.x, Q.y + 0.05, Q.z] });
    map.route(qg, [[-14.2, 41.0], [-9.4, 38.75]], { pal: 'dark', tone: 'lo', r: 0.02, lift: 0.05, name: "Líder hacia Lisboa" });   // the quay is drawn out at sea, joined to the city
    const city = crowd(qg, 10, { pal: 'paper', tone: 'mid', name: "La gente de Lisboa", o: [Q.x, Q.y, Q.z], r: 3 });
    const afr = crowd(qg, 12, { pal: 'red', tone: 'mid', name: "Africanos en Lisboa (cerca de 1 de cada 5 según el CED; cerca de 1 de cada 10 según otras estimaciones)", o: [Q.x, Q.y, Q.z], r: 3 });
    const knight = new THREE.Group(); qg.add(knight); knight.position.set(Q.x + 0.75, Q.y + 0.1, Q.z - 0.35);
    part(knight, box(0.42, 0.18, 0.14, 0.04), { pal: 'red', tone: 'mid', name: "Un caballero africano a caballo (como en el Chafariz d’El-Rey)", pos: [0, 0.3, 0] });
    for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) part(knight, cyl(0.02, 0.22, 6), { pal: 'red', tone: 'mid', name: "Un caballero africano a caballo (como en el Chafariz d’El-Rey)", pos: [x * 0.15, 0.11, z * 0.045] });
    part(knight, box(0.12, 0.08, 0.08, 0.02), { pal: 'red', tone: 'mid', name: "Un caballero africano a caballo (como en el Chafariz d’El-Rey)", pos: [0.26, 0.45, 0], rot: [0, 0, -0.5] });
    pawn(knight, { pal: 'red', name: "Un caballero africano a caballo (como en el Chafariz d’El-Rey)", s: 1.2 }).position.set(-0.02, 0.38, 0);
    let y0 = M.IB.y0;
    labels.push({ ...mark('', () => P(-18, 8, 0.2), 'board'), text: () => `${Math.round(y0)}` },
      mark("Lisboa", () => P(...M.LISBON, 0.8).add(V(0.2, 0, -0.5))), mark("Sevilla", () => P(...M.SEVILLE, 0.6).add(V(0.6, 0, 0.3)), 'axis'),
      ...posts.map(({ p }) => mark(`${p.name} ${p.y}`, () => y0 >= p.y + 1 ? P(p.lon, p.lat, 0.8).add(V(p.key === 'capeverde' ? -0.2 : 1.6, 0, p.key === 'capeverde' ? 0.6 : 0)) : null, 'axis')),
      mark("Africanos en Lisboa", () => Q.clone().add(V(0, 0.9, -0.95))), mark("Golfo de Guinea", () => P(2, 2, 0.1), 'axis'), mark("Océano Atlántico", () => P(-17, 31, 0.1), 'axis'));
    ups.push(s => {
      y0 = M.ibYear(s.c);
      ptl.all(0.5); esl.all(0.35);
      vr.set(smooth(1444, 1493, y0));
      for (const { p, g } of posts) sc(g, smooth(p.y - 1, p.y + 2, y0));
      // the caravel shuttles from 1482 (Elmina) on: south and back, twice a run; laden on the way north
      const v = frac(s.c / (M.RUN / 2)), live = smooth(M.POSTS[3].y, M.POSTS[3].y + 3, y0), north = v >= 0.5, u = north ? 1 - smooth(0.55, 0.95, v) : smooth(0.05, 0.45, v);
      sr.visible = live > 0.01; sc(sh, live * (ends(v, 0.04) + 0.0)); if (sh.visible) { ride(sh, sr, u, north ? -1 : 1); sh.position.y += 0.03 * Math.sin(TAU * s.c / 2); }
      sc(cargo, live * (north ? 1 : 0) * ends(v, 0.04)); if (cargo.visible) cargo.position.copy(sh.position).add(V(0, 0.32, 0));
      city.begin(); for (let k = 0; k < 8; k++) city.put(Q.x - 0.9 + 0.24 * k, Q.y + 0.1, Q.z + 0.45, 1.4); city.end();
      const n = M.removedFigures(y0);
      afr.begin();
      for (let k = 0; k < 2; k++) afr.put(Q.x - 0.9 + 0.24 * (8 + k), Q.y + 0.1, Q.z + 0.45, 1.4 * smooth(1450 + 20 * k, 1480 + 20 * k, y0));
      for (let k = 0; k < 10; k++) afr.put(Q.x - 0.9 + 0.22 * k, Q.y + 0.1, Q.z - 0.1, 1.3 * clamp(n - k));
      afr.end();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
const clamp = x => Math.min(Math.max(x, 0), 1);
function LISBONSEA() { return [-9.6, 38.6]; }
