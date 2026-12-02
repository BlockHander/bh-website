// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: on the maps red is the United States and what it does (its land, its army's victories, its new
// roads and rails, the nations it removed from their homelands as they lose them); blue the second party (Spain and
// then Mexico, Britain at war, canals' water); dark a third (Oregon Country held jointly with Britain, the Republic of
// Texas, Indian Territory). On the Missouri page red is the slave states and blue the free. Off the maps red is the
// page's subject (mill women, Jackson's votes, the enslaved population, the converts) and blue the second quantity
// (Adams's votes, free African Americans, cotton bales).
// Every moving thing runs on loops whose periods divide its scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, bars, rod, setRod, dot, putAt } from '../kit.js';
import { hexMap, inPoly, ship, pawn, crowd, house, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { na: 0, east: 52, mill: 96, vote: 128, jack: 172, cult: 214, rev: 244, ref: 274, blk: 304, south: 334, cause: 368 };
// the maps: [key, width (for the map's whole range), the lon/lat placed at the scene's origin, crop]
export const MAP = {
  na: { key: 'na', width: 28, lon: -95, lat: 37, crop: [-126, -60, 23.5, 50] },
  east: { key: 'east', width: 20, lon: -78, lat: 38.5, crop: [-90, -66, 29.5, 46.5] },
  jack: { key: 'na', width: 62, lon: -89, lat: 32.5, crop: [-100, -78.5, 25, 38.5] },
};
// a map's world point for (lon, lat), without building it (for the pages' cameras)
export function mapP(name, lon, lat, y = 0) {
  const o = MAP[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[name] + (lon - o.lon) * cosR * k, y, -(lat - o.lat) * k];
}
const mapAt = name => { const o = MAP[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[name] - (o.lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0, (o.lat - (m.lat[0] + m.lat[1]) / 2) * k]; };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 18001848;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), UP = V(0, 1, 0);
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.uniforms.uOpacity.value = op; return m; };
// each scene reads its own clock; under reduced motion, its own still moment
const C = (s, k) => s.still ? M.STILL[k] : s.c;
const free = m => { m.userData.home = null; return m; };
// many copies of one small solid: put(x, y, z, s) between begin() and end() (the biology chapters' swarm)
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a prism from a 2D outline [[x, y], …] extruded `d` along z, centred on z
const prism = (pts, d) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
// a token's heading along a route at u
const face = (o, r, u) => { const a = r.at(Math.max(u - 0.004, 0)), b = r.at(Math.min(u + 0.004, 1)); o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state, look) => void

  // ---------- 4.1–4.4 one map of North America: the republic growing, the Purchase, Missouri, the War of 1812 ----------
  {
    const o = MAP.na, lg = asm('naland', root, { title: "América del Norte", sub: "tierra fuera de Estados Unidos" });
    const map = hexMap(lg, 'na', { at: mapAt('na'), width: o.width, crop: o.crop, graticule: 5 });
    const ACQ = new Map(map.tiles.map(t => [t.i, M.acquired(t)]));
    const yearOf = t => ACQ.get(t.i);
    // each acquisition spreads over its land from the side it was entered, a front flowing tile by tile rather than a
    // flip: the Purchase west from the Mississippi, Florida south, Texas west from Louisiana, Oregon inland from the
    // coast, the Cession west from Santa Fe as the army took it (1846–47, ahead of the 1848 treaty). LAG: years after
    // the treaty a tile turns; every front has finished by 1848, where the cover's sweep turns back
    const cl = M.clamp01;
    const LAG = new Map(map.tiles.map(t => { const a = yearOf(t); return [t.i, a === 1803 ? 2.2 * cl((-90 - t.lon) / 22) : a === 1819 ? 1.2 * cl((31 - t.lat) / 6) : a === 1845 ? 1.5 * cl((-94 - t.lon) / 12) : a === 1846 ? 1.1 * cl((t.lon + 124) / 13) : a === 1848 ? -1.9 + 0.9 * cl((-105 - t.lon) / 17) : 0]; }));
    // the Missouri page: how far west of the river a territory tile lies (the 36°30′ line is drawn east to west)
    const TK = new Map(map.tiles.map(t => [t.i, cl((-90 - t.lon) / 22)]));
    // the United States, raised as it grows: states full height, territories lower
    const ug = asm('us', root, { title: "Estados Unidos", sub: "estados elevados, territorios más bajos" });
    const pg = asm('purchase', root, { title: "La Compra de Luisiana", sub: "1803: unas 828,000 millas cuadradas a Francia" });
    const US = map.layer(ug, { where: t => yearOf(t) < Infinity && yearOf(t) !== 1803, pal: 'red', name: "Estados Unidos", lift: 0.22 });
    const LP = map.layer(pg, { where: t => yearOf(t) === 1803, pal: 'red', name: "La Compra de Luisiana", lift: 0.22 });
    // Spain, then Mexico: Mexico itself and the lands the United States had not yet taken from them
    const sg = asm('spain', root, { title: "España, luego México", sub: "México independiente de España, 1821" });
    const SP = map.layer(sg, { where: t => t.country === 'Mexico' || (t.state && [1803, 1810, 1813, 1819, 1845, 1848, Infinity].includes(yearOf(t)) && !['OR', 'WA', 'ID'].includes(t.state) && t.state !== 'MT'), pal: 'blue', name: "España, luego México", lift: 0.22 });
    // a third: Oregon Country (joint occupation with Britain, 1818–46) and the Republic of Texas (1836–45)
    const tg = asm('third', root, { title: "Sin pertenecer a ninguna sola", sub: "Territorio de Oregón, en conjunto; la República de Texas" });
    const TH = map.layer(tg, { where: t => yearOf(t) === 1846 || yearOf(t) === 1845, pal: 'dark', name: "Territorio de Oregón · la República de Texas", lift: 0.22 });
    // the Missouri page: free and slave states as of 1821, the Purchase split at 36°30′
    const fg = asm('free', root, { title: "Estados libres", sub: "y la Compra al norte de 36°30′, cerrada a la esclavitud" });
    const xg = asm('slave', root, { title: "Estados esclavistas", sub: "y la Compra al sur de 36°30′" });
    const FREE = map.layer(fg, { where: t => yearOf(t) <= 1818 && t.state, pal: 'blue', name: "Gratis", lift: 0.22 });
    const SLV = map.layer(xg, { where: t => yearOf(t) <= 1818 && t.state, pal: 'red', name: "Esclavista", lift: 0.22 });
    const NWT = t => ['MI', 'WI'].includes(t.state) || (t.state === 'MN' && yearOf(t) === 1783);   // territories under the Northwest Ordinance: free already
    const freeT = t => M.FREE_1819.includes(t.state) || t.state === 'ME' || NWT(t) || (yearOf(t) === 1803 || yearOf(t) === 1818) && t.state !== 'MO' && t.lat > M.MO.line && !['LA'].includes(t.state);
    const slaveT = t => M.SLAVE_1819.includes(t.state) || t.state === 'MO' || t.state === 'WV' || (yearOf(t) === 1803 && t.state !== 'MO' && t.lat <= M.MO.line);
    const lineg = asm('line', root, { title: "La línea 36°30′", sub: "el Compromiso de Missouri, 1820" });
    const line = part(lineg, cyl(0.045, 1, 10), { pal: 'ink', tone: 'hi', name: "36°30′ norte" }); free(line);
    const LA = V(...mapP('na', -89.6, M.MO.line, 0.62)), LB = V(...mapP('na', -100, M.MO.line, 0.62));
    // the Senate's balance, standing in the Atlantic: a pan for the free states and one for the slave, a block a state.
    // Maine tips it to the free side; Missouri levels it again
    const sng = asm('senate', root, { title: "El equilibrio del Senado", sub: `1819: ${M.FREE_1819.length} estados libres y ${M.SLAVE_1819.length} esclavistas, dos senadores cada uno` });
    const bal = new THREE.Group(); sng.add(bal); bal.position.set(...mapP('na', -70.5, 31.2, 0));
    part(bal, cyl(0.5, 0.08, 32), { pal: 'base', tone: 'mid', name: "Soporte", pos: [0, 0.04, 0] });
    part(bal, cyl(0.05, 1.6, 10), { pal: 'dark', tone: 'mid', name: "Poste", pos: [0, 0.84, 0] });
    part(bal, cyl(0.09, 0.14, 12), { pal: 'ink', tone: 'mid', name: "Pivote", pos: [0, 1.64, 0], rot: [Math.PI / 2, 0, 0] });
    const BH = 1.64, BL = 1.2;
    const beam = free(part(bal, box(2 * BL + 0.1, 0.07, 0.1, 0.02), { pal: 'ink', tone: 'mid', name: "Viga", pos: [0, BH, 0] }));
    const pans = ["El plato libre", "El plato esclavista"].map(n => { const g = new THREE.Group(); bal.add(g); part(g, cyl(0.52, 0.05, 32), { pal: 'paper', tone: 'mid', name: n }); return g; });
    const chains = [0, 1].map(() => rod(bal, { pal: 'dark', r: 0.012, name: "Cadena" }));
    const cubeG = new THREE.BoxGeometry(0.19, 0.19, 0.19);
    const blocks = [swarm(bal, cubeG, 12, { pal: 'blue', tone: 'mid', name: "Un estado libre", r: 3 }), swarm(bal, cubeG, 12, { pal: 'red', tone: 'mid', name: "Un estado esclavista", r: 3 })];
    // the war: British North America, the battles, the fleet
    const cg = asm('canada', root, { title: "Norteamérica británica", sub: "el frente norte de la guerra" });
    const CA = map.layer(cg, { where: t => t.country === 'Canada' && t.lat < 49.5 && t.lon > -95, pal: 'blue', name: "Norteamérica británica", lift: 0.22 });
    const bg = asm('battles', root, { title: "Batallas de la Guerra de 1812", sub: "rojo: victorias de EE. UU. · azul: británicas" });
    const pins = M.BATTLES.map(([y, n, lon, lat, side]) => ({ y, g: map.pin(bg, lon, lat, { pal: side === 'us' ? 'red' : 'blue', name: n, s: 2.2 }) }));
    // where a battle's label sits off its pin, in degrees [lon, lat], so the Lakes and the Chesapeake don't collide
    const BOFF = { 'Detroit surrendered': [-1.4, 0.9], 'Queenston Heights': [0.4, 1.1], 'Lake Erie': [-0.4, -1.1], 'the Thames': [1.2, 1.2], 'Washington burned': [-2.4, -0.5], 'Fort McHenry': [1.9, 0.7], 'Plattsburgh': [0, 1.0] };
    const flg = asm('fleet', root, { title: "La flota británica", sub: "1814: la bahía de Chesapeake, luego Nueva Orleans" });
    const fleetR = map.growRoute(flg, M.FLEET, { pal: 'blue', r: 0.04, lift: 0.2, name: "El rumbo de la flota" });
    const fleet = ship(flg, { sail: 'blue', s: 0.75, masts: 3, name: "Flota británica" });
    // the fleet's stop in the Chesapeake: the route's u nearest the anchorage, so it can wait there through the raids
    const uC = (() => { const q = map.P(-76.3, 38.4, 0.2); let b = 0, d = Infinity; for (let i = 0; i <= 400; i++) { const e = fleetR.at(i / 400).distanceTo(q); if (e < d) { d = e; b = i / 400; } } return b; })();
    const fleetU = y => { const [a, b, c, d] = M.FLEET_T; return y < b ? uC * smooth(a, b, y) : y < c ? uC : uC + (1 - uC) * smooth(c, d, y); };
    // Lewis and Clark
    const lcg = asm('lewis', root, { title: "El Cuerpo de Descubrimiento", sub: "Lewis y Clark, 1804–06" });
    const lcR = map.growRoute(lcg, M.LC_ROUTE, { pal: 'ink', r: 0.06, name: "La ruta", lift: 0.2 });
    const clR = map.growRoute(lcg, M.LC_CLARK, { pal: 'ink', r: 0.035, name: "El regreso de Clark, por el Yellowstone", lift: 0.2 });
    const boat = ship(lcg, { s: 0.55, masts: 1, name: "El bote de quilla y las canoas" });
    const forts = [[-101.3, 47.3, "Fuerte Mandan"], [-123.9, 46.1, "Fuerte Clatsop"], [-90.2, 38.6, "San Luis"]].map(([lon, lat, n]) => map.pin(lcg, lon, lat, { name: n, s: 1.1 }));
    let Y = 1800, look = {}, lcu = 0, wy = 1812, moC = { free: 11, slave: 11 };
    const cover = () => (1 - (look.lc || 0)) * (1 - (look.mo || 0)) * (1 - (look.war || 0));
    const vis = (on, at) => () => on() > 0.5 ? at : null;
    const P = (lon, lat, y = 0.5) => map.P(lon, lat, y);
    const lastB = M.BATTLES.length - 1;
    const panAt = k => bal.position.clone().add(pans[k].position.clone().multiplyScalar(bal.scale.x));
    labels.push(
      live(() => cover() > 0.5 ? P(-84, 41.0, 0.6) : null, () => `${M.statesIn(Y)} states`),
      live(() => cover() > 0.5 ? P(-73, 29.5, 0.3) : null, () => `${Math.floor(Y)}`, 'board'),
      mark("Compra de Luisiana, 1803", () => cover() > 0.5 && Y >= 1803 || look.lc > 0.5 ? P(-100, 42.5, 0.7) : null),
      mark("Florida, 1819", () => cover() > 0.5 && Y >= 1819 ? P(-81.5, 28.3, 0.7) : null),
      mark("Texas, 1845", () => cover() > 0.5 && Y >= 1845 ? P(-99, 31.5, 0.7) : null),
      mark("Oregón, 1846", () => cover() > 0.5 && Y >= 1846 ? P(-120.5, 44.5, 0.7) : null),
      mark("Cesión Mexicana, 1848", () => cover() > 0.5 && Y >= 1848 ? P(-116.5, 38.5, 0.7) : null),
      mark("Nueva España", () => cover() > 0.5 && Y < 1821 || look.lc > 0.5 ? P(-104, 26, 0.6) : null), mark('Mexico', () => cover() > 0.5 && Y >= 1821 ? P(-104, 26, 0.6) : null),
      mark("Norteamérica británica", () => cover() > 0.5 ? P(-104, 50.5, 0.4) : null),
      mark("San Luis", vis(() => look.lc, P(-87.7, 38.4, 0.5))), mark("Fuerte Mandan", vis(() => look.lc, P(-101.3, 48.2, 0.6))), mark("Fuerte Clatsop", vis(() => look.lc, P(-123, 47.2, 0.6))),
      live(() => look.lc > 0.5 && lcu > 0.06 && lcu < 0.93 && !(lcu > 0.19 && lcu < 0.31) && !(lcu > 0.57 && lcu < 0.71) ? boat.position.clone().add(V(2.0, 0.3, 0.3)) : null, () => "Cuerpo de Descubrimiento"),
      mark("Clark: por el Yellowstone, 1806", () => look.lc > 0.5 && lcu > 0.76 && lcu < 0.95 ? P(-107.2, 44.9, 0.6) : null),
      mark('36°30′', vis(() => look.mo, P(-102.4, 36.5, 0.7))), mark("Missouri", vis(() => look.mo, P(-92.4, 38.6, 0.7))), mark("Maine", vis(() => look.mo, P(-69.3, 46.6, 0.7))),
      mark('free', vis(() => look.mo, P(-80, 43.4, 0.6))), mark('slave', vis(() => look.mo, P(-82, 34.4, 0.6))),
      mark("cerrado a la esclavitud", vis(() => look.mo, P(-102, 43, 0.6))), mark("Territorio de Arkansas", vis(() => look.mo, P(-94, 35.2, 0.6))),
      live(() => look.mo > 0.5 ? bal.position.clone().add(V(0, 3.1, 0)) : null, () => "el Senado", 'mark'),
      live(() => look.mo > 0.5 ? panAt(0).add(V(0.35, -0.1, 1.15)) : null, () => `free ${moC.free}`, 'tick'),
      live(() => look.mo > 0.5 ? panAt(1).add(V(0.75, -0.1, 1.15)) : null, () => `slave ${moC.slave}`, 'tick'),
      ...pins.map(({ y, g }, k) => { const [, n, lon, lat] = M.BATTLES[k], key = n.split(',')[0], [dx, dy] = BOFF[key] || [0, 0];
        // a battle is named while it is news (half a year), and the last one stays
        return live(() => look.war > 0.5 && wy >= y && (k === lastB || wy < y + 0.55) && g.scale.x > 0.5 ? P(lon + dx, lat + dy, 1.0) : null, () => key, 'mark'); }),
      live(() => look.war > 0.5 ? P(-71, 31.5, 0.3) : null, () => M.fmtMonth(wy), 'board'),
      mark("Norteamérica británica", vis(() => look.war, P(-72.5, 47.8, 0.5))),
    );
    ups.push((s, lk) => {
      look = lk;
      const lc = lk.lc || 0, mo = lk.mo || 0, war = lk.war || 0, cov = cover();
      // the year the map shows: the cover's sweep; 1806 for the Purchase; 1821 for Missouri; 1812 for the war. Between
      // pages it is blended, so turning a page runs the map's clock to the next page's year instead of jumping
      Y = M.coverYear(C(s, 'cover'));
      const wsum = cov + lc + mo + war, yr = wsum > 1e-3 ? (Y * cov + 1806 * lc + 1821 * mo + 1812 * war) / wsum : Y;
      const grow = t => { const a = yearOf(t); return a === Infinity ? 0 : smooth(a - 0.3 + LAG.get(t.i), a + 0.5 + LAG.get(t.i), yr); };
      const usU = t => { const sl = M.stateLand(t.state); return grow(t) * (0.45 + 0.55 * (sl === Infinity ? 0 : smooth(sl - 0.6, sl + 0.4, yr))); };
      const base = 1 - mo;
      US.set(t => usU(t) * base);
      LP.set(t => usU(t) * base);
      SP.set(t => (t.country === 'Mexico' ? 0.45 : 0.45 * (1 - grow(t))) * base * (1 - (yearOf(t) === 1845 ? smooth(1835.6, 1836.4, yr) : 0)) * (1 - war));
      TH.set(t => (yearOf(t) === 1846 ? smooth(1817.6, 1818.4, yr) : smooth(1835.6, 1836.4, yr)) * (1 - grow(t)) * 0.45 * base * (1 - war));
      // Missouri: territories wait grey until the line is drawn, then take a side as it passes them, west from the
      // river; Maine and Missouri rise as states. In the run's last moment it all winds back to 1819
      moC = M.moCount(C(s, 'mo'));
      const u = M.moU(C(s, 'mo')), back = 1 - smooth(0.94, 1, u);
      const lineU = smooth(0.42, 0.52, u) * back, maine = smooth(0.22, 0.3, u) * back, mis = smooth(0.62, 0.7, u) * back;
      const terr = t => { const k = TK.get(t.i); return smooth(0.42 + 0.14 * k, 0.47 + 0.14 * k, u) * back; };
      const st = t => t.state === 'ME' ? 0.5 + 0.5 * maine : t.state === 'MO' ? 0.45 + 0.55 * mis : M.stateLand(t.state) <= 1821 ? 1 : NWT(t) ? 0.45 : 0.45 * terr(t);
      FREE.set(t => freeT(t) ? st(t) * mo : 0);
      SLV.set(t => slaveT(t) ? st(t) * mo : 0);
      // the line draws east to west with the clock, and in and out with the page
      const lu = lineU * smooth(0.3, 1, mo);
      setRod(line, LA, LA.clone().lerp(LB, Math.max(lu, 1e-3)));
      line.visible = lu > 0.01;
      // the balance: a slight tremor through the Tallmadge debate, then Maine's block tips it and Missouri's levels it
      bal.visible = mo > 0.01; bal.scale.setScalar(Math.max(1.45 * smooth(0.2, 1, mo), 1e-3));
      if (bal.visible) {
        const th = 0.11 * (maine - mis) + 0.035 * Math.sin(TAU * 3 * u) * (1 - smooth(0.12, 0.2, u)) * smooth(0, 0.02, u), c = Math.cos(th), sn = Math.sin(th);
        beam.rotation.z = th;
        [[-1, -1], [1, 1]].forEach(([sx], k) => { const ex = sx * BL * c, ey = BH + sx * BL * sn; pans[k].position.set(ex, ey - 0.9, 0); setRod(chains[k], V(ex, ey, 0), V(ex, ey - 0.88, 0)); });
        [[M.FREE_1819.length, maine], [M.SLAVE_1819.length, mis]].forEach(([n, add], k) => {
          const b = blocks[k], p = pans[k].position; b.begin();
          for (let i = 0; i < 12; i++) { const s = i < n ? 1 : i === n ? add : 0; b.put(p.x + ((i % 4) - 1.5) * 0.21, p.y + 0.12 + (1 - s) * 0.5, p.z + ((i / 4 | 0) - 1) * 0.21, s); }
          b.end();
        });
      }
      // the war: battles light as the date passes them; in the run's last moment they sink and the fleet sails off
      const wu = frac(C(s, 'war') / M.WAR.run), endW = 1 - smooth(0.93, 1, wu);
      wy = M.warYear(C(s, 'war'));
      CA.all(0.45 * war);
      pins.forEach(({ y, g }) => { g.visible = war > 0.01; g.scale.setScalar(Math.max(smooth(y - 0.12, y, wy) * endW * smooth(0.2, 1, war), 1e-3)); });
      const fu = fleetU(wy);
      // the track draws in and out with the page; the ship grows in at Bermuda and with the page
      const ws = smooth(0.2, 1, war);
      fleet.visible = war > 0.01;
      fleetR.set(Math.max(fu * endW * ws, 0.005)); fleetR.visible = fu * endW * ws > 0.005;
      fleet.position.copy(fleetR.at(fu)); face(fleet, fleetR, Math.min(Math.max(fu, 0.01), 0.99)); fleet.scale.setScalar(Math.max(smooth(M.FLEET_T[0] - 0.05, M.FLEET_T[0], wy) * endW * ws, 1e-3));
      // Lewis and Clark: the route draws as the boat goes, waits a winter at Fort Mandan and at Fort Clatsop, where the
      // boat turns for home; Clark's party splits off down the Yellowstone. Turning the page draws it in and out
      lcu = M.lcU(C(s, 'lc'));
      const pos = M.lcPos(lcu), show = lc > 0.01, ls = smooth(0.2, 1, lc);
      lcR.visible = show; boat.visible = show; forts.forEach(f => { f.visible = show; f.scale.setScalar(Math.max(ls, 1e-3)); });
      if (show) {
        lcR.set(Math.max((lcu < 0.6 ? pos : 1) * (1 - smooth(0.96, 1, lcu)) * ls, 0.005));
        boat.position.copy(lcR.at(pos)); face(boat, lcR, Math.min(Math.max(pos, 0.005), 0.995)); boat.rotation.y += Math.PI * smooth(0.6, 0.7, lcu);
        boat.scale.setScalar(Math.max(ls * smooth(0.01, 0.05, lcu) * (1 - smooth(0.95, 0.99, lcu)), 1e-3));
        const cu = smooth(0.72, 0.84, lcu) * (1 - smooth(0.96, 1, lcu)) * ls;
        clR.set(Math.max(cu, 0.005)); clR.visible = cu > 0.005;
      } else clR.visible = false;
      map.flush();
    });
  }

  // ---------- 4.5 the market revolution: the network grows, 1800–1850 ----------
  {
    const o = MAP.east, lg = asm('eastland', root, { title: "El este de Estados Unidos", sub: "del Atlántico al Misisipi" });
    const map = hexMap(lg, 'east', { at: mapAt('east'), width: o.width, crop: o.crop, graticule: 2 });
    const kinds = { road: ['roads', "El Camino Nacional", "la primera carretera con fondos federales", 'dark', 0.07], canal: ['canals', "Canales", "el Erie (1825) y los que inspiró", 'blue', 0.08], rail: ['rails', "Ferrocarriles", "de 23 millas en 1830", 'red', 0.07], wire: ['wire', "El telégrafo", "Morse, 1844", 'ink', 0.035] };
    const groups = {};
    for (const [k, [key, title, sub]] of Object.entries(kinds)) groups[k] = asm(key, root, { title, sub });
    const links = M.LINKS.map(([name, kind, a, b, pts]) => ({ a, b, kind, r: map.growRoute(groups[kind], pts, { pal: kinds[kind][3], r: kinds[kind][4], lift: 0.05, name }) }));
    // the rivers the steamboats ran, drawn faint, and a steamboat on each from its first year
    const sbg = asm('steam', root, { title: "Barcos de vapor", sub: "el Clermont en el Hudson, 1807; en el Ohio desde 1811" });
    const rivers = M.RIVERS.map(([name, y, pts]) => ({ y, r: map.route(sbg, pts, { pal: 'blue', tone: 'lo', r: 0.03, lift: 0.01, name }) }));
    const steamboat = name => {
      const g = ship(sbg, { s: 0.6, masts: 0, name });
      part(g, box(0.42, 0.12, 0.2, 0.01), { pal: 'paper', tone: 'mid', name, pos: [-0.04, 0.19, 0] });
      for (const z of [-0.05, 0.05]) part(g, cyl(0.022, 0.28, 8), { pal: 'dark', tone: 'mid', name, pos: [0.1, 0.39, z] });
      part(g, cyl(0.1, 0.3, 16), { pal: 'base', tone: 'mid', name, pos: [-0.02, 0.15, 0], rot: [Math.PI / 2, 0, 0] });   // the paddle wheels' boxes, either side
      return g;
    };
    const boats = rivers.map((rv, k) => ({ ...rv, g: steamboat(k ? "El New Orleans, en el Ohio" : "El Clermont, en el Hudson") }));
    const cityg = asm('cities', root, { title: "Ciudades", sub: "Nueva York creció con el comercio del canal Erie" });
    // [name, lon, lat, label offset in degrees], offset so neighbours' names don't collide
    const CITY = [["Nueva York", -74.0, 40.71, [1.3, -0.25]], ["Buffalo", -78.88, 42.89, [-1.1, 0.25]], ["Filadelfia", -75.16, 39.95, [-1.6, 0.1]], ["Baltimore", -76.61, 39.29, [1.3, -0.35]], ["Pittsburgh", -80.0, 40.44, [0, 0.45]],
      ["Cincinnati", -84.51, 39.1, [0, 0.4]], ["Chicago", -87.63, 41.88, [0, 0.4]], ["Boston", -71.06, 42.36, [1.0, -0.25]], ["Charleston", -79.93, 32.78, [1.3, -0.2]], ["Lowell", -71.32, 42.64, [-0.9, 0.45]]];
    CITY.forEach(([n, lon, lat]) => map.pin(cityg, lon, lat, { name: n, s: 1.3 }));
    const cb = ship(groups.canal, { s: 0.7, masts: 1, name: "Un bote de canal" });
    const erie = links.find(l => l.kind === 'canal');
    // a train on the Baltimore and Ohio, running out to the end of the track laid so far
    const train = new THREE.Group(); groups.rail.add(train);
    part(train, cyl(0.07, 0.3, 14), { pal: 'dark', tone: 'mid', name: "Un tren del B&O", pos: [0.12, 0.12, 0], rot: [0, 0, Math.PI / 2] });
    part(train, cyl(0.025, 0.14, 8), { pal: 'ink', tone: 'mid', name: "Un tren del B&O", pos: [0.22, 0.24, 0] });
    part(train, box(0.12, 0.16, 0.15, 0.01), { pal: 'dark', tone: 'mid', name: "Un tren del B&O", pos: [-0.06, 0.13, 0] });
    for (const x of [-0.28, -0.56]) part(train, box(0.24, 0.14, 0.15, 0.01), { pal: 'red', tone: 'mid', name: "Un tren del B&O", pos: [x, 0.12, 0] });
    const bo = links.find(l => l.kind === 'rail'), wire = links.find(l => l.kind === 'wire');
    // a message running down Morse's wire
    const pulse = free(part(groups.wire, new THREE.SphereGeometry(0.09, 14, 10), { pal: 'ink', tone: 'hi', name: "Un mensaje" }));
    // the rail board, standing in the Atlantic: miles of track, drawn as the years pass
    const B = graphBoard(root, { at: [ST.east + 8.6 - 1825 * 0.2, 0.3, 3.4], x: [1825, 1850], y: [0, 10], unit: [0.2, 0.34], grid: [5, 2], ticks: [5, 2] });
    const rbg = asm('railboard', root, { title: "Millas de ferrocarril", sub: '1830: 23 · 1840: 2,818 · 1850: 9,021' });
    const rc = liveCurve(B, rbg, { pal: 'red', r: 0.05, name: "Millas de ferrocarril" }), rdot = free(dot(rbg, { pal: 'red', r: 0.1, name: "Este año" }));
    const railK = y => y < 1830 ? 0 : M.lerpSeries(M.RAIL, Math.min(y, 1850)) / 1000;
    let Y = 1800;
    const railNow = () => railK(Y) * 1000;
    labels.push(...B.tickLabels({ xName: 'year', yName: "mil mi", skipY: [10] }),
      ...CITY.map(([n, lon, lat, [dx, dy]]) => mark(n, () => map.P(lon + dx, lat + dy, 0.75))),
      live(() => Y >= 1825 ? erie.r.at(0.45).add(V(0, 0.4, -0.55)) : null, () => "Canal Erie"),
      live(() => Y >= 1811 ? map.P(-80.6, 39.55, 0.4) : null, () => "Camino Nacional"),
      live(() => Y >= 1830 ? map.P(-78.4, 38.95, 0.4) : null, () => 'B&amp;O'),
      live(() => Y >= 1807 ? map.P(-74.25, 42.0, 0.3) : null, () => "Hudson", 'axis'), live(() => Y >= 1811 ? map.P(-86.3, 37.6, 0.3) : null, () => "Río Ohio", 'axis'),
      live(() => map.P(-69.5, 36.2, 0.3), () => `${Math.floor(Y)}`, 'board'),
      live(() => Y >= 1830 ? rdot.position.clone().add(V(0.2, 0.32, 0)) : null, () => `${Math.round(railNow()).toLocaleString('en-US')} mi`, "vec red"));
    // back and forth along a route over one period (u: 0 → 1 → 0), easing into each end and turning round there
    const shuttle = (g, r, u, a = 0, b = 1) => {
      const w = a + (b - a) * (u < 0.5 ? smooth(0.04, 0.46, u) : 1 - smooth(0.54, 0.96, u));
      g.position.copy(r.at(w)); face(g, r, Math.min(Math.max(w, 0.005), 0.995)); g.rotation.y += Math.PI * (smooth(0.45, 0.55, u) + smooth(0.95, 1, u));
      return w;
    };
    ups.push(s => {
      const c = C(s, 'east');
      Y = M.eastYear(c);
      for (const l of links) { const u = smooth(l.a - 0.3, l.b + 0.3, Y); l.r.set(Math.max(u, 0.004)); l.r.visible = u > 0.004; }
      // canal boats (every 4 s), steamboats (6 s) and the train (6 s): periods that divide the run
      cb.scale.setScalar(Math.max(smooth(1825, 1826, Y), 1e-3)); shuttle(cb, erie.r, frac(c / 4));
      boats.forEach((b, k) => { b.g.scale.setScalar(Math.max(smooth(b.y - 0.5, b.y + 0.5, Y), 1e-3)); shuttle(b.g, b.r, frac(c / 6 + k * 0.5)); });
      const laid = smooth(bo.a - 0.3, bo.b + 0.3, Y);
      train.scale.setScalar(Math.max(smooth(1830, 1831, Y), 1e-3)); shuttle(train, bo.r, frac(c / 6 + 0.25), 0, Math.max(laid, 0.01));
      const pu = frac(c / 2); pulse.position.copy(wire.r.at(smooth(0.1, 0.9, pu))); pulse.scale.setScalar(Math.max(smooth(1844.2, 1844.6, Y) * Math.sin(Math.PI * pu), 1e-3));
      rc.set(railK, 1825, Math.max(Y, 1825.05)); rc.visible = Y > 1825.1;
      putAt(B, rdot, Math.min(Math.max(Y, 1825), 1850), railK(Y), 0.08); rdot.scale.setScalar(Math.max(smooth(1824, 1826, Y), 1e-3));
      map.flush();
    });
  }

  // ---------- 4.6 a Lowell mill, cut away: water turns the wheel, the shafts, the looms; women walk in at the bell ----------
  {
    const X = ST.mill, W = 6.4, D = 2.2, FH = 0.9, NF = 4, MX = X + 0.8, MZ = -1.2;
    part(root, box(16, 0.08, 9, 0.02), { pal: 'board', tone: 'faint', pos: [X + 0.6, -0.04, 0] });
    const rg = asm('river', root, { title: "El Merrimack y sus canales", sub: "el agua que cae, la energía de las fábricas" });
    part(rg, box(16, 0.06, 1.6, 0.02), { pal: 'blue', tone: 'lo', name: "El río", pos: [X + 0.6, 0.02, -3.6], mat: shadeMat('blue', { opacity: 0.55 }) });
    part(rg, box(0.5, 0.06, 1.4, 0.02), { pal: 'blue', tone: 'lo', name: "El canal de energía", pos: [MX - W / 2 - 0.55, 0.03, -2.5], mat: shadeMat('blue', { opacity: 0.55 }) });
    // flecks on the water: the river running past, the canal running in to the wheel
    const flecks = swarm(rg, box(0.22, 0.02, 0.05, 0.01), 40, { pal: 'paper', tone: 'lo', name: "La corriente", o: [X, 0, -3], r: 9 });
    const fl = Array.from({ length: 40 }, (_, k) => ({ canal: k >= 30, ph: rand(), z: (rand() - 0.5) * (k >= 30 ? 0.3 : 1.2) }));
    const mg = asm('mill', root, { title: "La fábrica", sub: "cardado, hilado y tejido bajo un mismo techo" });
    part(mg, box(W, NF * FH, 0.14), { pal: 'paper', tone: 'mid', name: "Muro de ladrillo (trasero)", pos: [MX, NF * FH / 2, MZ - D / 2], ex: [0, 0, -0.6] });
    // windows in the back wall, a row to a floor: the light the looms were worked by
    for (let f = 0; f < NF; f++) for (let i = 0; i < 9; i++) part(mg, box(0.32, 0.42, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "Ventana", pos: [MX - W / 2 + 0.55 + i * 0.66, f * FH + 0.5, MZ - D / 2 + 0.08], ex: [0, 0, -0.6] });
    for (const sx of [-1, 1]) part(mg, box(0.14, NF * FH, D), { pal: 'paper', tone: 'mid', name: "Muro de ladrillo (lateral)", pos: [MX + sx * W / 2, NF * FH / 2, MZ], ex: [sx * 0.6, 0, 0] });
    for (let f = 0; f <= NF; f++) part(mg, box(W, 0.07, D, 0.01), { pal: 'base', tone: 'lo', name: f === NF ? "Cubierta del techo" : "Piso", pos: [MX, f * FH, MZ], ex: [0, f * 0.35, 0] });
    part(mg, prism([[-W / 2 - 0.1, 0], [W / 2 + 0.1, 0], [0, 0.55]], D + 0.1), { pal: 'base', tone: 'mid', name: "Techo", pos: [MX, NF * FH, MZ], ex: [0, 1.8, 0] });
    // the bell tower: a base, four posts, a pyramid cap, and the bell that rang the women in and out
    const TY = NF * FH + 0.6, TZ = MZ + D / 2 - 0.1;
    part(mg, box(0.5, 0.7, 0.5), { pal: 'paper', tone: 'mid', name: "Campanario", pos: [MX, TY, TZ], ex: [0, 2.2, 0.5] });
    for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(mg, cyl(0.025, 0.42, 8), { pal: 'paper', tone: 'mid', name: "Poste del campanario", pos: [MX + px * 0.2, TY + 0.56, TZ + pz * 0.2], ex: [0, 2.2, 0.5] });
    part(mg, new THREE.ConeGeometry(0.4, 0.4, 4), { pal: 'base', tone: 'mid', name: "Remate del campanario", pos: [MX, TY + 0.97, TZ], rot: [0, Math.PI / 4, 0], ex: [0, 2.6, 0.5] });
    const bell = free(part(mg, new THREE.SphereGeometry(0.13, 16, 10, 0, TAU, 0, Math.PI / 2), { pal: 'dark', tone: 'mid', name: "La campana", pos: [MX, TY + 0.48, TZ] }));
    // the wheel, at the mill's upstream end, and the line shafts it turns on each floor
    const wg = asm('wheel', root, { title: "La rueda hidráulica y los ejes de transmisión", sub: "una rueda mueve todas las máquinas con correas" });
    const wheel = new THREE.Group(); wheel.position.set(MX - W / 2 - 0.55, 1.05, MZ - 0.3); wg.add(wheel);
    part(wheel, cyl(1.0, 0.5, 40), { pal: 'base', tone: 'mid', name: "Rueda hidráulica", rot: [Math.PI / 2, 0, 0] });
    for (let k = 0; k < 12; k++) { const a = TAU * k / 12; part(wheel, box(0.06, 0.32, 0.56), { pal: 'dark', tone: 'mid', name: "Balde", pos: [1.05 * Math.cos(a), 1.05 * Math.sin(a), 0], rot: [0, 0, a] }); }
    for (let k = 0; k < 4; k++) part(wheel, box(1.9, 0.06, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Radio", pos: [0, 0, 0.27], rot: [0, 0, Math.PI * k / 4] });
    const shafts = [];
    for (let f = 0; f < NF; f++) {
      const sh = free(part(wg, cyl(0.05, W - 0.4, 12), { pal: 'ink', tone: 'mid', name: "Eje de transmisión", pos: [MX, f * FH + FH - 0.14, MZ - 0.55], rot: [0, 0, Math.PI / 2] }));
      // a pulley over each machine, turning with the shaft (its local y runs along the shaft, toward −x)
      for (let i = 0; i < 5; i++) { const dx = -(-W / 2 + 0.9 + i * 1.15); part(sh, cyl(0.12, 0.07, 18), { pal: 'paper', tone: 'mid', name: "Polea", pos: [0, dx, 0] }); part(sh, box(0.22, 0.08, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: "Polea", pos: [0, dx, 0] }); }
      shafts.push(sh);
    }
    part(wg, cyl(0.05, NF * FH - 0.2, 10), { pal: 'ink', tone: 'mid', name: "Eje vertical", pos: [MX - W / 2 + 0.25, NF * FH / 2, MZ - 0.55] });
    // the machines: carding on the ground floor, spinning on the next, looms above, each belted to its shaft
    const lg = asm('looms', root, { title: "Cardado, hilado, tejido", sub: "el algodón en bruto entra por abajo, la tela sale por arriba" });
    const shuttles = [], laces = [];
    for (let f = 0; f < NF; f++) for (let i = 0; i < 5; i++) {
      const x = MX - W / 2 + 0.9 + i * 1.15, y = f * FH;
      const kind = f === 0 ? "Cardadora" : f === 1 ? "Telar de hilar" : "Telar mecánico";
      part(lg, box(0.75, 0.36, 0.55, 0.04), { pal: f === 0 ? 'base' : 'paper', tone: 'mid', name: kind, pos: [x, y + 0.22, MZ + 0.15], ex: [0, 0, 0.9 + 0.2 * f] });
      part(lg, cyl(0.012, FH - 0.5, 6), { pal: 'dark', tone: 'lo', name: "Correa", pos: [x, y + 0.4 + (FH - 0.5) / 2, MZ - 0.5] });
      laces.push({ x, y0: y + 0.4, y1: y + FH - 0.1, ph: (i * 3 + f) / 20 });
      if (f >= 2) shuttles.push({ m: free(part(lg, box(0.14, 0.05, 0.06, 0.01), { pal: 'ink', tone: 'mid', name: "Lanzadera" })), x, y: y + 0.43, ph: (i + f) * 0.37 });
    }
    // the belts' lacing, a dot running down each belt: the belts are moving
    const lace = swarm(lg, box(0.04, 0.05, 0.04, 0.01), laces.length, { pal: 'ink', tone: 'mid', name: "Correa", o: [MX, 2, MZ], r: 5 });
    // cotton in, cloth out: bales from the South wait at the ground-floor door and go in through the day; bolts of cloth
    // pile up at the far end and are carted off overnight
    const gg = asm('goods', root, { title: "Entra algodón, sale tela", sub: "entran pacas de algodón del Sur; salen rollos de tela" });
    const bales = Array.from({ length: 6 }, (_, k) => free(part(gg, box(0.32, 0.26, 0.24, 0.03), { pal: 'base', tone: 'mid', name: "Una paca de algodón", pos: [MX - W / 2 + 0.3 + (k % 3) * 0.36, 0.13 + (k / 3 | 0) * 0.27, MZ + D / 2 + 0.35] })));
    const bolts = Array.from({ length: 8 }, (_, k) => free(part(gg, cyl(0.1, 0.5, 16), { pal: 'paper', tone: 'mid', name: "Un rollo de tela", pos: [MX + W / 2 - 0.4 - (k % 4) * 0.22, 0.1 + (k / 4 | 0) * 0.19, MZ + D / 2 + 0.4], rot: [Math.PI / 2, 0, 0] })));
    // boardinghouses, and the women who live in them
    const hg = asm('boarding', root, { title: "Pensiones", sub: "viviendas de la compañía, con toque de queda y misa" });
    for (let k = 0; k < 3; k++) { const h = house(hg, { name: "Pensión", w: 1.3, d: 0.9, h: 0.9 }); h.position.set(X - 5.4 + k * 1.6, 0, 2.6); }
    const pg = asm('workers', root, { title: "Las obreras de las fábricas", sub: "jóvenes de granjas de Nueva Inglaterra" });
    const women = crowd(pg, 30, { pal: 'red', tone: 'mid', name: "Obrera de la fábrica", o: [X, 0, 0], r: 9 });
    const inside = crowd(pg, 12, { pal: 'red', tone: 'mid', name: "Obrera de la fábrica, en sus telares", o: [X, 0, 0], r: 9 });
    const ppl = Array.from({ length: 30 }, (_, k) => ({ hx: X - 5.4 + (k % 3) * 1.6 + (rand() - 0.5) * 0.8, hz: 3.25 + rand() * 0.3, d: rand() * 0.12, ox: (rand() - 0.5) * 0.8, ph: rand() }));
    const door = [MX - 1.0, MZ + D / 2 + 0.25];
    // immigrants by decade, a small board at the right
    const B = graphBoard(root, { at: [X + 7.4, 0.2, 1.2], x: [0, 3.2], y: [0, 2], unit: [0.62, 1.1], grid: [0, 0.5], ticks: [1, 0.5], axes: true });
    const ig = asm('immig', root, { title: "Inmigrantes, por década", sub: "la mayoría al Norte industrializado: irlandeses y alemanes" });
    const ib = bars(B, ig, 3, { pal: 'blue', name: "Inmigrantes", depth: 0.1 });
    ib.set(M.IMMIG.map(([, n], k) => [k + 0.25, k + 0.95, n / 1e6]));
    const sideX = MX + W / 2 + 0.75;
    labels.push(...B.tickLabels({ xName: '', yName: 'millions', xTicks: false, skipY: [2] }), mark("inmigrantes, por década", () => B.P(1.6, 2.8)), ...['1820s', '1830s', '1840s'].map((d, k) => mark(d, () => B.P(k + 0.85, -0.18), 'tick')),
      ...M.IMMIG.map(([, n], k) => mark(n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1e3)}k`, () => B.P(k + 0.6, n / 1e6 + 0.16, 0.1), 'tick')),
      mark('boardinghouses', () => V(X - 3.8, 1.75, 2.6)), mark('waterwheel', () => V(MX - W / 2 - 0.55, 2.35, MZ - 0.3)), mark('river', () => V(X - 6, 0.3, -3.6), 'axis'),
      mark('carding', () => V(sideX, 0.35, MZ + 0.4)), mark('spinning', () => V(sideX, FH + 0.35, MZ + 0.4)), mark('weaving', () => V(sideX, 2.5 * FH + 0.35, MZ + 0.4)),
      mark("pacas de algodón", () => V(MX - W / 2 + 0.66, 0.95, MZ + D / 2 + 0.55)), mark('cloth', () => V(MX + W / 2 - 0.73, 0.75, MZ + D / 2 + 0.55)));
    ups.push(s => {
      const c = C(s, 'mill'), u = M.millU(c), t = c / M.MILL.run;
      wheel.rotation.z = -TAU * 3 * t; shafts.forEach(m => { m.rotation.x = TAU * 6 * t; });
      // the bell swings at the start and the end of the day
      bell.rotation.z = 0.5 * Math.sin(TAU * 12 * t) * (1 - smooth(0.04, 0.08, u) + smooth(0.92, 0.96, u));
      const work = smooth(0.24, 0.28, u) * (1 - smooth(0.72, 0.76, u));
      shuttles.forEach(q => { q.m.position.set(q.x + 0.28 * Math.sin(TAU * 12 * t + q.ph) * (0.2 + 0.8 * work), q.y, MZ + 0.15); });
      lace.begin(); laces.forEach(l => { const v = frac(6 * t + l.ph); lace.put(l.x, l.y1 - (l.y1 - l.y0) * v, MZ - 0.5, ends(v, 0.1)); }); lace.end();
      flecks.begin(); fl.forEach(f => {
        // the river runs every 4 s, the canal every 2 s (both divide the run)
        if (f.canal) { const v = frac(6 * t + f.ph); flecks.put(MX - W / 2 - 0.55 + f.z, 0.07, -3.15 + 1.3 * v, ends(v, 0.15)); }
        else { const v = frac(3 * t + f.ph); flecks.put(X - 7.0 + 15.2 * v, 0.06, -3.6 + f.z, ends(v, 0.06)); }
      }); flecks.end();
      women.begin();
      ppl.forEach(p => {
        const go = smooth(0.05 + p.d, 0.22 + p.d * 0.3, u), back = smooth(0.76 + p.d * 0.5, 0.93, u), w = go * (1 - back);
        const x = p.hx + (door[0] + p.ox - p.hx) * w, z = p.hz + (door[1] - p.hz) * w + 0.25 * Math.sin(Math.PI * w);
        const shown = (1 - smooth(0.24, 0.26, u)) + smooth(0.74, 0.76, u), walking = Math.sin(Math.PI * go) + Math.sin(Math.PI * back);
        women.put(x, 0.05 * Math.abs(Math.sin(TAU * 24 * t + p.ph * TAU)) * walking, z, Math.min(shown, 1) * 1.3);
      });
      women.end();
      inside.begin(); for (let k = 0; k < 12; k++) inside.put(MX - W / 2 + 0.9 + (k % 5) * 1.15 + 0.1, (1 + (k / 5 | 0)) * FH, MZ + 0.75, work * 1.1); inside.end();
      // bales go in one by one through the working day and are restocked at night; bolts pile up and are carted off
      bales.forEach((m, k) => { const g = (1 - smooth(0.28 + k * 0.07, 0.32 + k * 0.07, u)) + smooth(0.84 + k * 0.01, 0.9 + k * 0.01, u); m.scale.setScalar(Math.max(Math.min(g, 1), 1e-3)); });
      bolts.forEach((m, k) => { const g = smooth(0.32 + k * 0.05, 0.36 + k * 0.05, u) * (1 - smooth(0.8, 0.86, u)); m.scale.setScalar(Math.max(g, 1e-3)); });
    });
  }

  // ---------- 4.7 expanding democracy: turnout climbs; 1824 goes to the House, 1828 to Jackson ----------
  {
    const X = ST.vote;
    const TB = graphBoard(root, { at: [X - 7.8 - 1822 * 0.2, -1.6, 0], x: [1822, 1850], y: [0, 100], unit: [0.2, 0.042], grid: [4, 20], ticks: [8, 20] });
    const tg = asm('turnout', root, { title: "Participación en las elecciones presidenciales", sub: "% de votantes con derecho a voto: 26.9 en 1824, 80.2 en 1840" });
    const tb = bars(TB, tg, M.TURNOUT.length, { pal: 'red', name: "Participación", depth: 0.12 });
    const EB = graphBoard(root, { at: [X + 0.8, -1.6, 0], x: [0, 4.4], y: [0, 230], unit: [1.0, 0.018], grid: [0, 25], ticks: [1, 50] });
    const eg = asm('ev', root, { title: "Votos electorales", sub: "1824: sin mayoría · 1828: Jackson" });
    const evBars = M.E1824.map(([n], k) => free(part(eg, new THREE.BoxGeometry(1, 1, 1), { pal: k === 0 ? 'red' : k === 1 ? 'blue' : 'dark', tone: 'mid', name: n, mat: shadeMat(k === 0 ? 'red' : k === 1 ? 'blue' : 'dark', { opacity: 0.9 }) })));
    const maj = rod(eg, { pal: 'ink', r: 0.02, name: "Una mayoría" });
    const hg = asm('house', root, { title: "La Cámara decide, 1825", sub: "un voto por delegación estatal: 13 de 24 para Adams" });
    const cube = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const states = Array.from({ length: 24 }, (_, k) => { const who = k < 13 ? 1 : k < 20 ? 0 : 2; return { who, j: who === 1 ? k : who === 0 ? k - 13 : k - 20, m: free(part(hg, cube, { pal: who === 1 ? 'blue' : who === 0 ? 'red' : 'dark', tone: 'mid', name: ["Un estado por Jackson", "Un estado por Adams", "Un estado por Crawford"][who] })) }; });
    const home = k => V(X + 1.0 + (k % 12) * 0.3, 3.15 + (k / 12 | 0) * 0.3, 0.3);
    let u = 0, yr = 1824;
    labels.push(...TB.tickLabels({ xName: 'year', yName: "participación (%)", skipY: [100] }), ...EB.tickLabels({ xName: '', yName: "votos electorales", xTicks: false }),
      ...[0, 1, 2, 3].map(k => live(() => evNow(k) > 2 ? EB.P(k + 0.5 + 0.3, k % 2 ? -30 : -12) : null, () => M.E1824[k][0], 'tick')),
      ...[0, 1, 2, 3].map(k => live(() => { const v = evNow(k); return v > 1 ? EB.P(k + 0.5, v + 12) : null; }, () => `${Math.round(evNow(k))}`, 'tick')),
      mark(`majority ${M.E1824_MAJ}`, () => EB.P(4.0, M.E1824_MAJ + 14), 'axis'),
      mark("la Cámara, febrero de 1825: un voto por estado", () => u > 0.31 && u < 0.58 ? V(X + 2.25, 4.75, 0.3) : null),
      ...[1, 0, 2].map(who => mark(`${M.E1824[who][0]} ${M.E1824[who][2]}`, () => u > 0.4 && u < 0.57 ? V(X + 0.9 + [0, 1.6, 3.2][who] + 0.4, 3.0, 0.3) : null, 'tick')),
      // a year over each turnout bar as it rises
      ...M.TURNOUT.map(([y, p], k) => live(() => M.turnRise(k, u) > 0.5 ? TB.P(y, p + 6) : null, () => `${Math.round(p)}%`, 'tick')));
    const evNow = k => { const a = M.E1824[k][1], b = k < 2 ? M.E1828[k][1] : 0, m = smooth(0.6, 0.7, u); return (a * smooth(0.02 + 0.04 * k, 0.16 + 0.04 * k, u) * (1 - m) + b * m) * (1 - smooth(0.95, 1, u)); };
    ups.push(s => {
      const c = C(s, 'vote'); u = M.voteU(c); yr = u < 0.6 ? 1824 : 1828;
      tb.set(M.TURNOUT.map(([y, p], k) => [y - 1.4, y + 1.4, p * M.turnRise(k, u)]));
      evBars.forEach((m, k) => { const v = Math.max(evNow(k), 0.01), w = 0.7; m.scale.set(w, v * EB.uy, 0.14); m.position.copy(EB.P(k + 0.5, v / 2, 0.08)); m.visible = v > 0.5; });
      setRod(maj, EB.P(0, M.E1824_MAJ, 0.12), EB.P(4.4, M.E1824_MAJ, 0.12));
      const hs = smooth(0.33, 0.45, u) * (1 - smooth(0.55, 0.6, u));
      states.forEach(({ who, j, m }, k) => {
        const tgt = V(X + 0.9 + [0, 1.6, 3.2][who] + (j % 4) * 0.27, 3.15 + (j / 4 | 0) * 0.27, 0.3);
        m.position.copy(home(k)).lerp(tgt, hs); m.visible = u > 0.3 && u < 0.6; m.scale.setScalar(Math.max(smooth(0.3, 0.34, u) * (1 - smooth(0.56, 0.6, u)), 1e-3));
      });
    });
  }

  // ---------- 4.8 Jackson: removal west to Indian Territory; the Bank's deposits to the pet banks ----------
  {
    const o = MAP.jack, lg = asm('southland', root, { title: "El Sureste y el Oeste", sub: "los estados, hacia 1830" });
    const map = hexMap(lg, 'na', { at: mapAt('jack'), width: o.width, crop: o.crop, graticule: 2 });
    const ng = asm('nations', root, { title: "Las naciones del sureste", sub: "tierras hacia 1830: cherokee, creek, choctaw, chickasaw, seminola" });
    const it = asm('territory', root, { title: "Territorio Indio", sub: "reservado al oeste de Arkansas: el actual Oklahoma" });
    const IT = map.layer(it, { where: t => t.state === 'OK' && t.lon > -100, pal: 'dark', name: "Territorio Indio", lift: 0.12 });
    const homes = M.NATIONS.map(n => map.layer(ng, { where: t => inPoly(n.home, t.lon, t.lat), pal: 'red', name: `Tierra de ${n.name}`, lift: 0.18 }));
    // each homeland empties tile by tile toward the place its people were gathered and marched from: far tiles first
    const ORD = M.NATIONS.map((n, k) => { const d = homes[k].tiles.map(t => map.deg(t, ...n.route[0])), m = Math.max(...d, 1e-3); return new Map(homes[k].tiles.map((t, j) => [t.i, 1 - d[j] / m])); });
    // South Carolina, which declared the tariffs of 1828 and 1832 void inside its borders
    const scg = asm('nullify', root, { title: "Anulación", sub: "Carolina del Sur anula el arancel, noviembre de 1832" });
    const SC = map.layer(scg, { where: t => t.state === 'SC', pal: 'blue', name: "Carolina del Sur", lift: 0.2 });
    const rg = asm('routes', root, { title: "Las rutas al oeste", sub: "por tierra y por río, 1831–42" });
    const routes = M.NATIONS.map(n => map.growRoute(rg, n.route, { pal: 'red', r: 0.06, lift: 0.08, name: `Remoción de ${n.name}` }));
    const walkers = crowd(rg, 60, { pal: 'red', tone: 'mid', name: "Personas removidas", o: mapP('jack', -90, 34), r: 14 });
    // the Bank, east of the map: the Second Bank's temple in Philadelphia, its deposits leaving for the pet banks in 1833
    const BX = mapP('jack', -75.6, 33.2), bk = asm('bank', root, { title: "El Segundo Banco de los Estados Unidos", sub: "Veto de Jackson, 1832; depósitos retirados, 1833" });
    // Strickland's Greek temple (1824), copied from the Parthenon: three steps, eight Doric columns, an entablature, a pediment
    for (let k = 0; k < 3; k++) part(bk, box(3.3 - k * 0.18, 0.09, 2.1 - k * 0.12, 0.01), { pal: 'base', tone: 'mid', name: "Pasos", pos: [BX[0], 0.045 + k * 0.09, BX[2] + 0.05] });
    part(bk, box(2.4, 1.3, 1.4), { pal: 'paper', tone: 'mid', name: "El salón del banco", pos: [BX[0], 0.92, BX[2] - 0.1], ex: [0, 0, -0.5] });
    for (let k = 0; k < 8; k++) part(bk, cyl(0.09, 1.3, 16, 0.075), { pal: 'paper', tone: 'mid', name: "Columna dórica", pos: [BX[0] - 1.4 + k * 0.4, 0.92, BX[2] + 0.78], ex: [0, 0, 0.5] });
    part(bk, box(3.0, 0.2, 1.95, 0.01), { pal: 'paper', tone: 'mid', name: "Entablamento", pos: [BX[0], 1.67, BX[2] + 0.02], ex: [0, 0.5, 0] });
    part(bk, prism([[-1.55, 0], [1.55, 0], [0, 0.5]], 1.95), { pal: 'base', tone: 'mid', name: "Frontón", pos: [BX[0], 1.77, BX[2] + 0.02], ex: [0, 0.8, 0] });
    const pets = [[-2.4, 2.4], [0, 3.0], [2.4, 2.4]].map(([dx, dz], k) => { const h = house(bk, { name: "Un banco “mascota” estatal", w: 0.7, d: 0.55, h: 0.45 }); h.position.set(BX[0] + dx, 0, BX[2] + dz); return h; });
    const coins = Array.from({ length: 9 }, () => free(part(bk, cyl(0.12, 0.05, 18), { pal: 'blue', tone: 'mid', name: "Depósitos federales" })));
    let Y = 1830;
    const P = (lon, lat, y = 0.5) => map.P(lon, lat, y);
    labels.push(...M.NATIONS.map((n, k) => mark(n.name, () => { const [x, z] = n.home.reduce(([a, b], [lo, la]) => [a + lo / n.home.length, b + la / n.home.length], [0, 0]); return P(x, z, 0.7); })),
      mark("Territorio Indio", () => P(-97.5, 35.6, 0.6)), mark("Río Misisipi", () => P(-91.2, 37.5, 0.3), 'axis'),
      mark("Georgia", () => P(-82.3, 32.2, 0.4), 'axis'),
      mark("Carolina del Sur anula, 1832–33", () => Y > 1832.6 && Y < 1833.8 ? P(-80.6, 34.4, 0.8) : null), mark("Arkansas", () => P(-92.4, 34.0, 0.3), 'axis'), mark("Tennessee", () => P(-86.0, 35.9, 0.3), 'axis'),
      mark("Segundo Banco", () => V(BX[0], 2.75, BX[2])),
      ...[[1832.3, 1833.5, "Veto de Jackson, 1832"], [1833.5, 1836.5, "depósitos retirados, 1833"], [1836.5, 1850, "termina su autorización, 1836"]].map(([a, b, h]) => mark(h, () => Y > a && Y < b ? V(BX[0], 3.8, BX[2]) : null)), mark("bancos mascota", () => V(BX[0], 0.95, BX[2] + 3.4)),
      live(() => V(...mapP('jack', -89, 39.6, 0.5)), () => `${Math.floor(Y)}`, 'board'));
    ups.push(s => {
      const c = C(s, 'removal'); Y = M.remYear(c); const fade = M.remEnds(c);
      IT.all(1);
      walkers.begin();
      const tt = c / M.REM.run;
      M.NATIONS.forEach((n, k) => {
        const [g0, g1] = n.go, u = smooth(g0, g1 + 0.6, Y), r = routes[k], a = n.treaty[0], ord = ORD[k];
        // sinks tile by tile as the nation is removed; rises again as the loop closes
        homes[k].set(t => 1 - smooth(a + (g1 - a) * 0.7 * ord.get(t.i), a + (g1 - a) * (0.7 * ord.get(t.i) + 0.3), Y) * fade);
        r.set(Math.max(u * fade, 0.004)); r.visible = u * fade > 0.004;
        // a column of people strung out along the trail, closing up as they arrive, then gone into the Territory
        for (let j = 0; j < 10; j++) { const v = Math.min(u * 1.25 - j * 0.025, 1), p = r.at(Math.max(v, 0)); walkers.put(p.x, p.y - 0.05 + 0.04 * Math.abs(Math.sin(TAU * 48 * tt + j)), p.z, 1.2 * fade * smooth(0, 0.03, v) * (1 - smooth(0.9, 1, u))); }
      });
      SC.all(smooth(1832.5, 1832.9, Y) * (1 - smooth(1833.4, 1833.8, Y)));
      walkers.end();
      const b = smooth(1833, 1834.5, Y);
      coins.forEach((m, k) => { const pet = pets[k % 3].position, w = smooth(k * 0.05, 0.55 + k * 0.05, b); m.position.set(BX[0] + (pet.x - BX[0]) * w, 0.3 + 1.2 * Math.sin(Math.PI * w) + (k / 3 | 0) * 0.06, BX[2] + 0.4 + (pet.z - BX[2] - 0.4) * w); m.scale.setScalar(Math.max(fade, 1e-3)); });
      map.flush();
    });
  }

  // ---------- 4.9 an American culture: a shelf of American books, a Greek Revival portico, a Hudson River landscape ----------
  {
    const X = ST.cult;
    part(root, box(15.4, 0.06, 6, 0.02), { pal: 'board', tone: 'faint', pos: [X - 0.4, -0.03, 0] });
    const sg = asm('books', root, { title: "Escritura estadounidense", sub: "una literatura nacional, 1819–45" });
    part(sg, box(10.2, 0.12, 1.1), { pal: 'base', tone: 'mid', name: "Estante", pos: [X + 0.6, 0.06, 0.6] });
    const books = M.WORKS.map(([y, who, title], k) => { const h = 0.75 + 0.2 * ((k * 7) % 3); const m = free(part(sg, box(0.5, 1, 0.75, 0.03), { pal: who === 'Tocqueville' ? 'blue' : 'red', tone: 'mid', name: `${who}, ${title} (${y})` })); return { y, h, x: X - 3.8 + k * 1.1, m, g: 0 }; });
    const pg = asm('portico', root, { title: "Neoclasicismo griego", sub: "la república clásica en bancos, capitolios y casas" });
    const PX = X - 6.0, PZ = -1.4;
    // a hexastyle temple front: three steps, six fluted-looking columns (a shaft and a capital), entablature, pediment
    for (let k = 0; k < 3; k++) part(pg, box(2.8 - k * 0.14, 0.08, 1.75 - k * 0.1, 0.01), { pal: 'base', tone: 'mid', name: "Pasos", pos: [PX, 0.04 + k * 0.08, PZ] });
    for (let k = 0; k < 6; k++) {
      part(pg, cyl(0.1, 1.62, 18, 0.085), { pal: 'blue', tone: 'mid', name: "Columna", pos: [PX - 1.1 + k * 0.44, 1.05, PZ + 0.6], ex: [0, 0, 0.4] });
      part(pg, box(0.26, 0.07, 0.26, 0.01), { pal: 'blue', tone: 'mid', name: "Capitel", pos: [PX - 1.1 + k * 0.44, 1.895, PZ + 0.6], ex: [0, 0, 0.4] });
    }
    part(pg, box(2.3, 1.7, 0.8), { pal: 'paper', tone: 'mid', name: "Cela", pos: [PX, 1.08, PZ - 0.25] });
    part(pg, box(2.7, 0.2, 1.6, 0.01), { pal: 'paper', tone: 'mid', name: "Entablamento", pos: [PX, 2.03, PZ], ex: [0, 0.4, 0] });
    part(pg, prism([[-1.4, 0], [1.4, 0], [0, 0.48]], 1.6), { pal: 'blue', tone: 'mid', name: "Frontón", pos: [PX, 2.13, PZ], ex: [0, 0.7, 0] });
    const eg = asm('easel', root, { title: "La Escuela del Río Hudson", sub: "Thomas Cole y el paisaje estadounidense" });
    const EX = X + 5.6, EZ = -1.2;
    for (const sx of [-1, 1]) part(eg, cyl(0.04, 2.6, 8), { pal: 'dark', tone: 'mid', name: "Caballete", pos: [EX + sx * 0.6, 1.25, EZ], rot: [0, 0, sx * 0.12] });
    part(eg, box(1.9, 1.3, 0.06), { pal: 'board', tone: 'mid', name: "Lienzo", pos: [EX, 1.7, EZ + 0.08], rot: [-0.08, 0, 0] });
    part(eg, prism([[-0.9, 0], [-0.4, 0.55], [-0.1, 0.25], [0.35, 0.75], [0.9, 0.15], [0.9, 0], [-0.9, 0]], 0.04), { pal: 'dark', tone: 'mid', name: "Montañas", pos: [EX, 1.12, EZ + 0.14], rot: [-0.08, 0, 0], ex: [0, 0, 0.3] });
    // the painting's parts, laid on the canvas: a river winding through an oxbow (Cole's Oxbow, 1836), a sun, a frame, trees
    const rv = new THREE.CatmullRomCurve3([[-0.88, 0.04], [-0.35, 0.1], [0.05, 0.03], [0.32, 0.17], [0.05, 0.3], [0.45, 0.36], [0.88, 0.32]].map(([x, y]) => V(x, y, 0))).getPoints(40);
    const rvPts = [...rv.map((p, i) => [p.x, p.y + 0.035 * (1 - 0.6 * i / 40)]), ...rv.reverse().map((p, i) => [p.x, p.y - 0.035 * (0.4 + 0.6 * i / 40)])];
    part(eg, prism(rvPts, 0.03), { pal: 'blue', tone: 'mid', name: "El río", pos: [EX, 1.1, EZ + 0.17], rot: [-0.08, 0, 0], ex: [0, 0, 0.4] });
    part(eg, cyl(0.12, 0.03, 24), { pal: 'paper', tone: 'mid', name: "El sol", pos: [EX - 0.5, 2.08, EZ + 0.15], rot: [Math.PI / 2 - 0.08, 0, 0], ex: [0, 0, 0.5] });
    for (const [tx, ts] of [[-0.78, 1], [-0.66, 0.8], [0.74, 0.9]]) part(eg, new THREE.ConeGeometry(0.07 * ts, 0.3 * ts, 8), { pal: 'dark', tone: 'mid', name: "Árboles", pos: [EX + tx, 1.2 + 0.15 * ts, EZ + 0.2], ex: [0, 0, 0.6] });
    for (const [w, h, x, y] of [[2.05, 0.08, 0, 0.69], [2.05, 0.08, 0, -0.69], [0.08, 1.46, -0.99, 0], [0.08, 1.46, 0.99, 0]]) part(eg, box(w, h, 0.1, 0.01), { pal: 'base', tone: 'mid', name: "Marco", pos: [EX + x, 1.7 + y, EZ + 0.1 - 0.08 * y], rot: [-0.08, 0, 0] });
    let Y = 1815;
    for (const sx of [-1, 1]) part(sg, box(0.12, 0.8, 0.8, 0.02), { pal: 'dark', tone: 'mid', name: "Sujetalibros", pos: [X + 0.6 + sx * 4.75, 0.52, 0.6] });
    labels.push(...books.map((b, k) => live(() => b.g > 0.6 ? V(b.x, 0.12 + b.h + 0.4 + (k % 3) * 0.42, 0.6) : null, () => `${M.WORKS[k][1]} ${M.WORKS[k][0]}`, 'mark')),
      mark("Neoclasicismo griego", () => V(PX, 2.95, PZ)), mark("Escuela del Río Hudson", () => V(EX, 2.75, EZ)),
      live(() => V(X + 0.6, -0.1, 1.6), () => `${Math.floor(Y)}`, 'board'));
    ups.push(s => {
      Y = M.cultYear(C(s, 'culture'));
      // each book drops onto the shelf in its year, growing to its height as it lands; all lift away as the loop closes
      for (const b of books) { const g = b.g = smooth(b.y - 0.8, b.y, Y) * (1 - smooth(0.95, 1, frac(C(s, 'culture') / M.CULT.run))); const h = Math.max(b.h * (0.3 + 0.7 * g), 0.01); b.m.scale.set(Math.max(g, 1e-3), h, Math.max(g, 1e-3)); b.m.position.set(b.x, 0.12 + h / 2 + 0.6 * (1 - g) ** 2, 0.6); b.m.visible = g > 0.01; }
    });
  }

  // ---------- 4.10 the Second Great Awakening: a camp meeting ----------
  {
    const X = ST.rev, R = 4.2;
    part(root, cyl(R + 1.2, 0.06, 64), { pal: 'board', tone: 'faint', pos: [X, -0.03, -0.6] });
    const sg = asm('stand', root, { title: "La tribuna de los predicadores", sub: "los predicadores se turnaban durante días y noches" });
    part(sg, box(1.8, 0.7, 1.2), { pal: 'base', tone: 'mid', name: "Tribuna de los predicadores", pos: [X, 0.35, -2.6] });
    part(sg, box(1.8, 0.35, 0.06), { pal: 'paper', tone: 'mid', name: "Larguero", pos: [X, 0.88, -2.0] });
    const preacher = pawn(sg, { pal: 'ink', name: "Un predicador", s: 1.8 }); preacher.position.set(X, 0.7, -2.5);
    part(sg, box(2.8, 0.18, 0.4), { pal: 'dark', tone: 'mid', name: "El banco de los afligidos (de la angustia)", pos: [X, 0.09, -1.4] });
    // a second stand to one side: at the big meetings several preachers spoke at once
    part(sg, box(0.9, 0.5, 0.7), { pal: 'base', tone: 'mid', name: "Una segunda tribuna", pos: [X + 3.7, 0.25, -3.7] });
    const preacher2 = pawn(sg, { pal: 'ink', name: "Un exhortador", s: 1.5 }); preacher2.position.set(X + 3.7, 0.5, -3.7);
    const tg = asm('tents', root, { title: "Tiendas y carretas", sub: "las familias llegaban de millas a la redonda y acampaban" });
    // covered wagons behind the stand: a bed, four wheels, a canvas hood on hoops
    for (const [wx, wz, wr] of [[X - 3.4, -4.3, 0.3], [X - 1.9, -4.9, -0.15], [X + 1.9, -4.9, 0.2]]) {
      const w = new THREE.Group(); w.position.set(wx, 0, wz); w.rotation.y = wr; tg.add(w);
      part(w, box(1.1, 0.22, 0.55, 0.02), { pal: 'base', tone: 'mid', name: "Carreta", pos: [0, 0.32, 0] });
      for (const [ax, az] of [[-0.38, -0.3], [0.38, -0.3], [-0.38, 0.3], [0.38, 0.3]]) part(w, cyl(0.17, 0.04, 16), { pal: 'dark', tone: 'mid', name: "Rueda de carreta", pos: [ax, 0.17, az], rot: [Math.PI / 2, 0, 0] });
      part(w, new THREE.CylinderGeometry(0.3, 0.3, 1.0, 20, 1, true, -Math.PI / 2, Math.PI), { pal: 'paper', tone: 'mid', name: "Toldo de lona", pos: [0, 0.43, 0], rot: [0, 0, Math.PI / 2], ex: [0, 0.5, 0] });
    }
    for (let k = 0; k < 9; k++) { const a = Math.PI * (0.02 + 0.96 * k / 8); const tt = part(tg, prism([[-0.4, 0], [0.4, 0], [0, 0.55]], 0.8), { pal: 'paper', tone: 'mid', name: "Tienda", pos: [X + (R + 0.3) * Math.cos(a) * 1.15, 0, -2.2 + (R + 0.3) * Math.sin(a) * 0.8] }); tt.rotation.y = -a; }
    const cg = asm('crowd', root, { title: "La multitud", sub: "miles: hombres y mujeres, negros y blancos" });
    const people = crowd(cg, 140, { pal: 'paper', tone: 'lo', name: "Un oyente", o: [X, 0, 0], r: 6 });
    const vg = asm('converts', root, { title: "Los convertidos", sub: "pasando al banco de la angustia" });
    const conv = crowd(vg, 12, { pal: 'red', tone: 'mid', name: "Un converso", o: [X, 0, 0], r: 6 });
    const seats = Array.from({ length: 140 }, (_, k) => { const row = k / 20 | 0, j = k % 20; const a = Math.PI * (0.18 + 0.64 * (j + (row & 1) * 0.5) / 20); const r = 1.5 + row * 0.42; return { x: X + r * Math.cos(a) * 1.25, z: -2.6 + r * Math.sin(a), r, ph: rand() * TAU, at: rand() }; });
    const cv = Array.from({ length: 12 }, (_, k) => ({ s: seats[20 + ((k * 37) % 100)], d: k / 12, tx: X - 1.2 + (k % 6) * 0.48, tz: -1.15 + (k / 6 | 0) * 0.28 }));
    // Methodists' share of religious adherents
    const B = graphBoard(root, { at: [X + 5.8, 0.2, 0.8], x: [0, 2.4], y: [0, 40], unit: [0.8, 0.07], grid: [0, 10], ticks: [1, 10] });
    const mg = asm('meth', root, { title: "Metodistas, proporción de fieles", sub: "2.5% en 1776, 34.2% en 1850" });
    const mb = bars(B, mg, 2, { pal: 'red', name: "Proporción de metodistas", depth: 0.1 });
    labels.push(...B.tickLabels({ xName: '', yName: "Metodistas (%)", xTicks: false, skipY: [40] }), mark('1776', () => B.P(0.6, -3), 'tick'), mark('1850', () => B.P(1.75, -3), 'tick'),
      mark("tribuna de los predicadores", () => V(X, 1.9, -2.6)), mark("banco de la angustia", () => V(X + 2.4, 0.45, -1.2)), mark("segunda tribuna", () => V(X + 3.7, 1.55, -3.7)), mark('tents', () => V(X - R - 0.5, 1.0, 1.4)));
    ups.push(s => {
      const c = C(s, 'revival'), u = M.revU(c), t = c / M.REVIVAL.run;
      preacher.rotation.z = 0.12 * Math.sin(TAU * 4 * t); preacher.position.y = 0.7 + 0.04 * Math.abs(Math.sin(TAU * 4 * t));
      preacher2.rotation.z = 0.1 * Math.sin(TAU * 3 * t + 1); preacher2.position.y = 0.5 + 0.03 * Math.abs(Math.sin(TAU * 3 * t + 1));
      // the crowd sways, and a wave of people rising runs out from the stand row by row
      people.begin(); for (const p of seats) people.put(p.x + 0.04 * Math.sin(TAU * 2 * t + p.ph), 0.07 * Math.max(0, Math.sin(TAU * 3 * t - p.r * 1.6)) ** 2 + 0.015 * Math.sin(TAU * 4 * t + p.ph), p.z, 1.15); people.end();
      conv.begin(); for (const q of cv) { const w = smooth(0.1 + q.d * 0.4, 0.3 + q.d * 0.4, u) * (1 - smooth(0.9, 0.98, u)); conv.put(q.s.x + (q.tx - q.s.x) * w, 0.04 + 0.3 * Math.sin(Math.PI * w) * 0.3, q.s.z + (q.tz - q.s.z) * w, 1.2 * smooth(0.02, 0.06, u) * (1 - smooth(0.96, 1, u))); } conv.end();
      mb.set([[0.25, 0.95, M.REVIVAL.meth0], [1.4, 2.1, M.REVIVAL.meth1 * smooth(0.05, 0.5, u) * (1 - smooth(0.92, 1, u)) + 0.001]]);
    });
  }

  // ---------- 4.11 reform: the temperance curve falls as the reform societies multiply ----------
  {
    const X = ST.ref;
    const B = graphBoard(root, { at: [X - 6.2 - 1800 * 0.25, -2.2, 0], x: [1800, 1850], y: [0, 8], unit: [0.25, 0.62], grid: [5, 1], ticks: [10, 1] });
    const ag = asm('alcohol', root, { title: "Consumo de alcohol, por estadounidense de 15 años o más", sub: "galones de alcohol puro al año: 7.1 en 1830, 1.8 hacia 1845" });
    const lc = liveCurve(B, ag, { pal: 'red', r: 0.05, name: "Alcohol por adulto" });
    const tip = free(dot(ag, { pal: 'red', r: 0.12, name: "Este año" }));
    const fg = asm('reforms', root, { title: "Sociedades y causas de reforma", sub: "fundadas, 1816–48" });
    // each society's flag: the pole rises in its founding year, then the flag runs out and flies
    const flags = M.REFORMS.map(([y, n], k) => { const g = new THREE.Group(); fg.add(g); free(part(g, cyl(0.025, 1, 8), { pal: 'dark', tone: 'mid', name: n, pos: [0, 0.5, 0] }));
      const fw = new THREE.Group(); fw.position.set(0, 0.88, 0); g.add(fw); free(part(fw, box(0.34, 0.22, 0.03, 0.01), { pal: 'blue', tone: 'mid', name: n, pos: [0.18, 0, 0] }));
      g.position.copy(B.P(y, 0, 0.1)); return { g, fw, y, rise: 0 }; });
    const drop = rod(ag, { pal: 'dark', r: 0.015, name: "Este año" });
    let Y = 1800;
    labels.push(...B.tickLabels({ xName: 'year', yName: "galones por adulto", skipY: [8] }),
      ...flags.map((f, k) => live(() => f.rise > 0.8 ? f.g.position.clone().add(V(0.15, 1.25 + (k % 4) * 0.62, 0)) : null, () => `${M.REFORMS[k][1]} ${f.y}`, 'tick')),
      live(() => tip.position.clone().add(V(0.3, 0.35, 0)), () => `${M.alcohol(Y).toFixed(1)} gal`, "vec red"));
    ups.push(s => {
      const c = C(s, 'reform'); Y = M.refYear(c); const fade = 1 - smooth(0.95, 1, frac(c / M.REF.run));
      const b = 1800 + (Y - 1800) * fade; Y = b;
      lc.set(M.alcohol, 1800, Math.max(b, 1800.2));
      putAt(B, tip, b, M.alcohol(b), 0.08);
      setRod(drop, B.P(b, 0, 0.05), B.P(b, M.alcohol(b), 0.05));
      const t = c / M.REF.run;
      flags.forEach((f, k) => { const up = smooth(f.y - 0.9, f.y - 0.2, Y) * fade, out = smooth(f.y - 0.3, f.y + 0.4, Y) * fade; f.rise = up;
        f.g.visible = up > 0.01; f.g.scale.set(1, Math.max(up, 1e-3), 1); f.fw.scale.set(Math.max(out, 1e-3), 1, 1); f.fw.rotation.y = 0.3 * Math.sin(TAU * 5 * t + k * 1.3) * out; });
    });
  }

  // ---------- 4.12 African Americans: enslaved and free, census by census; the revolts ----------
  {
    const X = ST.blk;
    const B = graphBoard(root, { at: [X - 6 - 1795 * 0.2, -2.2, 0], x: [1795, 1855], y: [0, 4], unit: [0.2, 1.05], grid: [5, 0.5], ticks: [10, 1] });
    const eg = asm('enslaved', root, { title: "Personas esclavizadas", sub: "893,602 en 1800; 3,204,313 en 1850" });
    const fg = asm('freeb', root, { title: "Afroamericanos libres", sub: "108,435 en 1800; 434,495 en 1850" });
    const eb = bars(B, eg, 6, { pal: 'red', name: "Esclavizados", depth: 0.12 }), fb = bars(B, fg, 6, { pal: 'blue', name: "Gratis", depth: 0.12 });
    const rg = asm('revolts', root, { title: "Rebeliones y conspiraciones", sub: "cada una aplastada; cada una seguida de leyes más duras" });
    const revs = M.REVOLTS.map(([y, n]) => { const g = new THREE.Group(); rg.add(g); part(g, cyl(0.03, 0.9, 8), { pal: 'dark', tone: 'mid', name: n, pos: [0, 0.45, 0] }); part(g, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'ink', tone: 'hi', name: n, pos: [0, 0.95, 0] }); g.position.copy(B.P(y, 0, 0.35)); return { g, y }; });
    // the end of the Atlantic slave trade to the United States, 1 January 1808: a line across the board
    const ban = rod(rg, { pal: 'dark', r: 0.018, name: "La prohibición de importar, 1808" });
    let Y = 1800, banU = 0;
    const sc = (y, k) => { const r = M.CENSUS.find(r => r[0] === y); return r[k] / 1e6; };
    labels.push(...B.tickLabels({ xName: 'census', yName: 'millions', skipY: [4] }),
      ...revs.map(({ g, y }, k) => live(() => g.scale.x > 0.6 ? g.position.clone().add(V(0.1, 1.25 + k * 0.42, 0)) : null, () => `${M.REVOLTS[k][1].split(',')[0]} ${y}`, 'tick')),
      live(() => banU > 0.9 ? B.P(M.BLACK.importBan, 3.75, 0.1) : null, () => `prohibición de importar ${M.BLACK.importBan}`, 'axis'),
      mark('enslaved', () => B.P(1857.6, 1.6, 0.3), "vec red"), mark('free', () => B.P(1857.3, 3.33, 0.3), "vec blue"),
      live(() => B.P(1825, 4.35), () => { const r = M.at(M.CENSUS, Y); return `${r[0]}: ${r[2].toLocaleString('en-US')} esclavizados · ${r[1].toLocaleString('en-US')} libres`; }, 'board'));
    ups.push(s => {
      const c = C(s, 'black'); Y = M.blackYear(c); const fade = 1 - smooth(0.95, 1, frac(c / M.BLACK.run));
      const g = y => smooth(y - 1, y + 1.5, Y) * fade;
      eb.set(M.CENSUS.map(([y]) => [y - 1.8, y + 1.8, sc(y, 2) * g(y)]));
      // the free population stacks on top of the enslaved: a bar from the enslaved top up
      fb.set(M.CENSUS.map(([y]) => [y - 1.8, y + 1.8, (sc(y, 2) + sc(y, 1)) * g(y)]));
      fb.children.forEach((m, k) => { if (!m.visible) return; const y = M.CENSUS[k][0], lo = sc(y, 2) * g(y), hi = lo + sc(y, 1) * g(y); m.scale.y = Math.max((hi - lo) * B.uy, 1e-3); m.position.copy(B.P(y, (lo + hi) / 2, 0.07)); });
      revs.forEach(({ g: gg, y }) => { gg.scale.setScalar(Math.max(smooth(y - 0.5, y + 0.5, Y) * fade, 1e-3)); });
      banU = smooth(M.BLACK.importBan - 0.5, M.BLACK.importBan + 1.5, Y) * fade;
      setRod(ban, B.P(M.BLACK.importBan, 0, 0.2), B.P(M.BLACK.importBan, Math.max(3.6 * banU, 1e-3), 0.2));
    });
  }

  // ---------- 4.13 the South: the cotton gin, and cotton and slavery rising together ----------
  {
    const X = ST.south, GX = X - 4.4;
    part(root, box(5, 0.06, 4, 0.02), { pal: 'board', tone: 'faint', pos: [GX, -0.03, 0] });
    const gg = asm('gin', root, { title: "La desmotadora de algodón", sub: "Whitney, 1793: los dientes de alambre arrastran la fibra por una rejilla; las semillas quedan atrás" });
    part(gg, box(2.6, 0.12, 1.8), { pal: 'base', tone: 'mid', name: "Base", pos: [GX, 0.06, 0] });
    part(gg, box(2.6, 1.7, 0.08), { pal: 'paper', tone: 'mid', name: "Parte trasera de la caja", pos: [GX, 0.95, -0.85], ex: [0, 0, -0.8] });
    for (const sx of [-1, 1]) part(gg, box(0.08, 1.7, 1.8), { pal: 'paper', tone: 'mid', name: "Lado de la caja", pos: [GX + sx * 1.3, 0.95, 0], ex: [sx * 0.9, 0, 0] });
    part(gg, prism([[-0.8, 0.6], [0.8, 0.6], [0.4, 0], [-0.4, 0]], 2.4), { pal: 'base', tone: 'mid', name: "Tolva: entra el algodón con semilla", pos: [GX - 0.45, 1.75, 0], ex: [0, 1.0, 0] });
    const saw = new THREE.Group(); saw.position.set(GX - 0.3, 1.15, 0); gg.add(saw); saw.rotation.x = 0;
    part(saw, cyl(0.32, 2.4, 32), { pal: 'dark', tone: 'mid', name: "Cilindro dentado", rot: [Math.PI / 2, 0, 0], ex: [0, 0, 0.9] });
    for (let k = 0; k < 10; k++) part(saw, new THREE.TorusGeometry(0.36, 0.022, 6, 28), { pal: 'ink', tone: 'mid', name: "Dientes de alambre", pos: [0, 0, -1.08 + k * 0.24], ex: [0, 0, 0.9] });
    const brush = new THREE.Group(); brush.position.set(GX + 0.55, 0.85, 0); gg.add(brush);
    part(brush, cyl(0.26, 2.4, 24), { pal: 'paper', tone: 'mid', name: "Cilindro de cepillo", rot: [Math.PI / 2, 0, 0], ex: [0, 0, 0.9] });
    for (let k = 0; k < 8; k++) { const a = TAU * k / 8; part(brush, box(0.06, 0.16, 2.3, 0.01), { pal: 'base', tone: 'lo', name: "Cerdas", pos: [0.3 * Math.cos(a), 0.3 * Math.sin(a), 0], rot: [0, 0, a + Math.PI / 2], ex: [0, 0, 0.9] }); }
    for (let k = 0; k < 9; k++) part(gg, box(0.05, 0.6, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "La rejilla: ranuras demasiado estrechas para las semillas", pos: [GX - 0.72, 1.15, -1.0 + k * 0.25], rot: [0, 0, 0.3], ex: [-0.5, 0, 0] });
    const crank = new THREE.Group(); crank.position.set(GX - 0.3, 1.15, 1.25); gg.add(crank);
    part(crank, box(0.07, 0.5, 0.07, 0.01), { pal: 'ink', tone: 'mid', name: "Manivela", pos: [0, 0.25, 0], ex: [0, 0, 0.6] });
    part(crank, cyl(0.04, 0.3, 8), { pal: 'ink', tone: 'mid', name: "Manija", pos: [0, 0.5, 0.15], rot: [Math.PI / 2, 0, 0], ex: [0, 0, 0.6] });
    const seeds = swarm(gg, new THREE.SphereGeometry(0.05, 8, 6), 24, { pal: 'ink', tone: 'mid', name: "Semillas", o: [GX, 0.6, 0], r: 2 });
    const lint = swarm(gg, new THREE.SphereGeometry(0.11, 10, 8), 30, { pal: 'paper', tone: 'lo', name: "Fibra: algodón limpio", o: [GX + 1, 0.8, 0], r: 2.5 });
    const sd = Array.from({ length: 24 }, () => ({ z: (rand() - 0.5) * 2.1, ph: rand() })), ln = Array.from({ length: 30 }, () => ({ z: (rand() - 0.5) * 2.1, ph: rand(), y: rand() }));
    // the board: millions, 1800–1850
    const B = graphBoard(root, { at: [X - 0.4 - 1800 * 0.17, -1.8, 0], x: [1800, 1850], y: [0, 3.5], unit: [0.17, 1.25], grid: [5, 0.5], ticks: [10, 0.5] });
    const sg = asm('slavecurve', root, { title: "Personas esclavizadas (censo)", sub: "0.89 millones en 1800 → 3.2 millones en 1850" });
    const cg = asm('cotton', root, { title: "Algodón cultivado", sub: "73,000 pacas en 1800 → 2.1 millones en 1850" });
    const sl = liveCurve(B, sg, { pal: 'red', r: 0.05, name: "Personas esclavizadas" }), co = liveCurve(B, cg, { pal: 'blue', r: 0.05, name: "Pacas de algodón" });
    const sv = y => M.lerpSeries(M.CENSUS, y, 2) / 1e6, cv = y => M.lerpSeries(M.COTTON, y) / 1000;
    // a dot riding the tip of each curve, with its value
    const sdot = free(dot(sg, { pal: 'red', r: 0.1, name: "Personas esclavizadas, este año" })), cdot = free(dot(cg, { pal: 'blue', r: 0.1, name: "Pacas de algodón, este año" }));
    // a bale of ginned lint, pressed and banded for market, beside the gin
    part(gg, box(0.7, 0.55, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: "Una paca de fibra", pos: [GX + 2.05, 0.4, -1.0], ex: [0.6, 0, 0] });
    for (const dx of [-0.2, 0, 0.2]) part(gg, box(0.03, 0.57, 0.52, 0.01), { pal: 'dark', tone: 'mid', name: "Flejes de la paca", pos: [GX + 2.05 + dx, 0.4, -1.0], ex: [0.6, 0, 0] });
    // seed cotton heaped in the hopper
    const heap = swarm(gg, new THREE.SphereGeometry(0.11, 10, 8), 14, { pal: 'paper', tone: 'lo', name: "Algodón con semilla", o: [GX - 0.45, 2.1, 0], r: 2 });
    const hp = Array.from({ length: 14 }, (_, k) => ({ x: ((k % 7) - 3) * 0.17 + (rand() - 0.5) * 0.06, z: ((k / 7 | 0) - 0.5) * 0.8 + (rand() - 0.5) * 0.4, ph: rand() }));
    let Y = 1800, b = 1800;
    labels.push(...B.tickLabels({ xName: 'year', yName: 'millions', skipY: [3.5] }),
      live(() => sdot.position.clone().add(V(1.5 - 4.6 * smooth(1830, 1846, b), 0.5, 0)), () => `${sv(b).toFixed(2)} millones de esclavizados`, "vec red"),
      live(() => { const w = smooth(1832, 1842, b); return cdot.position.clone().add(V(1.9 - 3.6 * w, 0.3 - 0.85 * w, 0)); }, () => `${cv(b).toFixed(2)} millones de pacas`, "vec blue"),
      mark('hopper', () => V(GX - 0.45, 2.75, 0.3)), mark('seeds', () => V(GX - 1.0, 0.35, 1.1)), mark('lint', () => V(GX + 1.8, 0.4, 1.1)));
    ups.push(s => {
      const c = C(s, 'south'), t = c / M.SOUTH.run;
      saw.rotation.z = -TAU * 6 * t; brush.rotation.z = TAU * 9 * t; crank.rotation.z = -TAU * 6 * t;
      seeds.begin(); for (const p of sd) { const v = frac(t * 3 + p.ph); seeds.put(GX - 0.95 - 0.05 * v, 1.3 - 1.15 * v * v, p.z, ends(v, 0.1)); } seeds.end();
      lint.begin(); for (const p of ln) { const v = frac(t * 3 + p.ph); lint.put(GX + 0.8 + 1.2 * v, 0.7 + 0.25 * p.y + 0.2 * Math.sin(Math.PI * v), p.z, 0.6 + 0.6 * v * ends(v, 0.15)); } lint.end();
      Y = M.southYear(C(s, 'south'));
      b = 1800 + (Y - 1800) * (1 - smooth(0.93, 1, frac(c / (2 * M.SOUTH.run))));   // drawn out to the year, then wound back as the loop closes
      sl.set(sv, 1800, Math.max(b, 1800.2)); co.set(cv, 1800, Math.max(b, 1800.2));
      putAt(B, sdot, b, sv(b), 0.1); putAt(B, cdot, b, cv(b), 0.1);
      // the heap in the hopper settles as the teeth draw it down, once per turn of the crank
      heap.begin(); for (const p of hp) heap.put(p.x, -0.03 * (1 + Math.sin(TAU * (6 * t + p.ph))), p.z, 1); heap.end();
    });
  }

  // ---------- 4.14 causation: the period on one strip, causes linked to effects ----------
  {
    const X = ST.cause, tl = timeline(root, { at: [X, 0, 1.5], from: 1795, to: 1850, width: 22, step: 5, label: 10 });
    const pg = asm('pres', root, { title: "Presidentes", sub: "rojo: republicanos jeffersonianos y demócratas · azul: Adams y los whigs" });
    M.PRES.forEach(([a, b, n, pal]) => { const m = tl.span(a, b, { pal, name: n, row: 0 }); pg.add(m); });
    const eg = asm('events', root, { title: "Causas y efectos", sub: "cada arco va de una causa a lo que provocó" });
    // a row per chain, ordered by the effect's year, so the arcs and their names step up the page in time
    const RZ = 1.0, zOf = k => 0.5 - k * RZ;
    const pinAt = (y, k, pal) => { const g = new THREE.Group(); eg.add(g); const p = tl.X(y); g.position.set(p.x, 0.1, zOf(k)); part(g, cyl(0.025, 0.5, 8), { pal: 'dark', tone: 'mid', name: "Evento", pos: [0, 0.25, 0] }); part(g, new THREE.SphereGeometry(0.11, 16, 10), { pal, tone: 'hi', name: "Evento", pos: [0, 0.55, 0] }); return g; };
    const rows = [...M.CHAINS].sort((p, q) => p[2] - q[2] || p[0] - q[0]);
    const ch = rows.map(([ya, a, yb, b], k) => {
      const A = pinAt(ya, k, 'blue'), Bp = pinAt(yb, k, 'red');
      const pa = A.position.clone().add(V(0, 0.6, 0)), pb = Bp.position.clone().add(V(0, 0.6, 0)), mid = pa.clone().lerp(pb, 0.5).add(V(0, 0.5 + 0.03 * (yb - ya), 0));
      const cu = new THREE.QuadraticBezierCurve3(pa, mid, pb), n = 40, geo = liveTube(n, 0.03, 6), m = free(part(eg, geo, { pal: 'ink', tone: 'hi', name: `${a} → ${b}` }));
      const pts = Array.from({ length: n + 1 }, () => V());
      const eff = b.includes(`${yb}`) ? b : `${b} ${yb}`;
      return { ya, yb, a, b, eff, A, Bp, m, cu, u: 0, set: u => { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) pts[i].copy(cu.getPoint(u * i / n)); geo.update(pts); }, pa, pb };
    });
    // a spark at the head of each arc while it is being drawn
    const sparks = swarm(eg, new THREE.SphereGeometry(0.09, 12, 8), ch.length, { pal: 'red', tone: 'hi', name: "Causa que llega a su efecto", o: [X, 0.6, -3], r: 14 });
    const cur = rod(root, { pal: 'red', r: 0.03, name: "Ahora" });
    let Y = 1795;
    // an effect's name sits to the right of its pin (its centre offset by about half its width at this camera), or
    // above it at the strip's right end
    const effAt = q => q.yb >= 1845 ? q.pb.clone().add(V(0, 0.45, -0.3)) : q.pb.clone().add(V(0.35 + 0.125 * q.eff.length, -0.05, 0));
    labels.push(...tl.tickLabels(),
      ...M.PRES.map(([a, b, n], k) => mark(n.split(',')[0], () => tl.X((a + b) / 2).add(V(0, 0.2, 0.95 + (k % 2) * 0.42)), 'tick')),
      ...ch.flatMap(q => [live(() => q.A.scale.x > 0.6 ? q.pa.clone().add(V(-0.3, 0, 0)) : null, () => `${q.a} ${q.ya}`, 'tick'),
        live(() => q.Bp.scale.x > 0.6 ? effAt(q) : null, () => q.eff, 'mark')]),
      live(() => tl.X(Y).add(V(0.15, 0.1, zOf(ch.length - 1) - 1.6)), () => `${Math.floor(Y)}`, 'board'));
    ups.push(s => {
      const c = C(s, 'cause'); Y = M.causeYear(c); const fade = 1 - smooth(0.95, 1, frac(c / M.CAUSE.run));
      sparks.begin();
      for (const q of ch) {
        q.A.scale.setScalar(Math.max(smooth(q.ya - 0.5, q.ya, Y) * fade, 1e-3)); q.Bp.scale.setScalar(Math.max(smooth(q.yb - 0.5, q.yb, Y) * fade, 1e-3));
        const u = smooth(q.ya, q.yb, Y) * fade; q.set(u);
        const p = q.cu.getPoint(u); sparks.put(p.x, p.y, p.z, Math.sin(Math.PI * Math.min(u * 1.02, 1)) * smooth(0, 0.05, u));
      }
      sparks.end();
      const p = tl.X(Y); setRod(cur, V(p.x, 0.05, 2.0), V(p.x, 0.05, zOf(ch.length - 1) - 1.3));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
