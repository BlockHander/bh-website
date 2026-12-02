// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Two maps carry the period's geography: North America (the nation's growth, the Mexican–American War, the election of
// 1860 and secession, and the cover's loop through it all) and the South close up (the war, emancipation, Reconstruction);
// each switches its layers by page through `look`. Between them stand a balance (the Senate), graph paper (North and
// South; the parties) and a diorama (sharecropping); the last page is the period's timeline.
// Colour code: red is the change the page follows — the nation's new lands, the United States Army, the Union, the
// antislavery parties (Free Soil, Republican), freedom, readmitted Reconstruction governments, the sharecropper's debt.
// Blue is the other side — Mexico, the slave states and the Confederacy, the Democrats, military rule, the cotton crop.
// Dark is the United States as it stood in 1844 on the growth pages, and elsewhere a third party (Bell's Constitutional
// Unionists, the Whigs and their successors, places the Proclamation exempted, the Redeemers). Base, in small tiles, is
// land not yet settled to either side (independent Texas, the jointly held Oregon Country); base is also Presidential
// Reconstruction.
// Every moving thing runs on its scene's loop (model.js), which closes on itself.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, bars, rod, setRod, dot } from '../kit.js';
import { hexMap, inPoly, ship, army, pawn, crowd, house, factory, timeline } from '../maps.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { na: 0, bal: 50, sect: 90, party: 130, war: 185, crop: 240, tl: 280 };
export const SOUTH = { crop: [-107, -74.5, 24.5, 41.5], width: 60 };       // the South close up: a crop of the na map

const TAU = 2 * Math.PI;
const { frac, smooth, clamp01, T } = M;
let seed = 18611;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// the page among `keys` that look favours, and how much: layers of a shared map sink to nothing halfway between pages
const pick = (look, keys) => { let k = null, w = 0; for (const key of keys) if ((look[key] || 0) > w) { w = look[key]; k = key; } return [k, smooth(0.5, 1, w)]; };
// set a layer, or (when its page is away) zero it once and leave it
const S = (L, on, fn) => { if (!on) { if (!L.zero) { L.all(0); L.zero = true; } return; } L.zero = false; L.set(fn); };

// many copies of one small solid: put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// the fraction of a route's length reached at waypoint i plus u of the next leg (chords approximate the curve)
const chordU = pts => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const L = c[c.length - 1] || 1; return (i, u) => (c[i] + (c[Math.min(i + 1, c.length - 1)] - c[i]) * u) / L; };

// a tile changing hands at date d: the old layer sinks and shrinks into the land over [d − w, d], the new grows out of it
// over [d, d + w] (the kit's layer grows a tile in below u = 0.35), so two full-size layers never share a tile (their
// sides would fight) and a front flows across the tiles instead of flipping in one frame
const up = (x, a, w) => smooth(a, a + w, x);
const down = (x, b, w) => 1 - smooth(b - w, b, x);
// a stretch [a, b) of a tile's history as one layer's height factor
const seg = (x, a, b, w) => (a === -Infinity ? 1 : up(x, a, w)) * (b === Infinity ? 1 : down(x, b, w));
// a tile's standing over time, [[from, state], …] (the first from −∞), as its height factor in `st` at x
const held = (list, st, x, w) => { let u = 0; for (let i = 0; i < list.length; i++) if (list[i][1] === st) u += seg(x, list[i][0], i + 1 < list.length ? list[i + 1][0] : Infinity, w); return u; };
// along [lon, lat, date] waypoints, eased on every leg (a token sets off, slows into the next place and waits there), and
// the heading it faces (radians from east, north positive: a solid's rotation.y), each leg's own, turned to over the
// leg's first quarter; legs that stand still keep the last heading. Returns [lon, lat, leg, eased fraction, heading].
const HD = new WeakMap();
const alongE = (pts, d) => {
  let hd = HD.get(pts);
  if (!hd) { let last = null; hd = pts.slice(1).map((q, i) => { const dx = (q[0] - pts[i][0]) * Math.cos(pts[i][1] * Math.PI / 180), dy = q[1] - pts[i][1]; return Math.hypot(dx, dy) > 1e-4 ? (last = Math.atan2(dy, dx)) : last; });
    const first = hd.find(x => x !== null) ?? 0; hd = hd.map(x => x ?? first); HD.set(pts, hd); }
  let i = 0; while (i < pts.length - 2 && d >= pts[i + 1][2]) i++;
  const r = clamp01((d - pts[i][2]) / (pts[i + 1][2] - pts[i][2])), u = smooth(0, 1, r), h0 = i ? hd[i - 1] : hd[0];
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, i, u, h0 + Math.atan2(Math.sin(hd[i] - h0), Math.cos(hd[i] - h0)) * smooth(0, 0.25, r)];
};
// a pin's head on its date: grows in over `w` years and swells once, so a battle reads as an event
const pinU = (d, when, w, k = 1) => { const a = smooth(when - w, when, d), b = clamp01((d - when) / (3 * w)); return Math.max(1e-3, k * a * (1 + 0.45 * Math.sin(Math.PI * b))); };
// month and day: 'Dec 20'
const md = t => M.day(t).replace(/^(\w{3})\w* (\d+),.*/, '$1 $2');

// which acquisition a tile of the na map belongs to (approximate lines at the map's scale: the Adams–Onís line, the
// Continental Divide, the Gila River)
function acqOf(t) {
  if (t.country === 'Mexico') return 'mexico';
  if (t.country !== 'USA') return null;
  const s = t.state, lo = t.lon, la = t.lat;
  if (s === 'TX') return 'tx';
  if (s === 'WA' || s === 'OR' || s === 'ID' || (s === 'MT' && lo < -113) || (s === 'WY' && lo < -110 && la >= 42)) return 'or';
  if (s === 'AZ') return la < 33 ? 'gp' : 'mc';
  if (s === 'NM') return lo < -106.5 && la < 32.6 ? 'gp' : 'mc';
  if (s === 'CA' || s === 'NV' || s === 'UT' || (s === 'CO' && (lo < -106 || la < 38.2)) || (s === 'WY' && lo < -107.5 && la < 42)) return 'mc';
  if (s === 'AK' || s === 'HI') return null;
  return 'orig';
}
// when the Union Army held a tile of the Confederacy (model.js CONTROL, else the surrenders), and whether the whole
// region fell on one date (flat) rather than along a march
function ctlOf(t) {
  let d = Infinity, flat = true;
  for (const c of M.CONTROL) {
    if (c.state ? t.state !== c.state : !inPoly(c.poly, t.lon, t.lat)) continue;
    let w = c.when;
    if (c.a) { const ax = c.b[0] - c.a[0], ay = c.b[1] - c.a[1], u = clamp01(((t.lon - c.a[0]) * ax + (t.lat - c.a[1]) * ay) / (ax * ax + ay * ay)); w = c.when + (c.until - c.when) * u; }
    if (w < d) { d = w; flat = !c.a; }
  }
  if (d < Infinity) return [d, flat];
  return [t.state === 'TX' ? M.SURRENDER.texas : (t.state === 'AR' || (t.state === 'LA' && t.lon < -91.2)) ? M.SURRENDER.west : M.SURRENDER.east, true];
}
// tiles that fell on one date fill outward, `step` years a tile (at most `cap`), from the side already held (a Union
// state, or land taken before), else from the coast; Texas from Galveston, where the Union Army landed in June 1865
function flowCtl(map, step = 0.02, cap = 0.12) {
  const { tiles } = map, groups = new Map(), gal = map.near(-94.8, 29.3);
  for (const t of tiles) { t.ctl0 = t.ctl; if (t.csa && t.ctlFlat) { if (!groups.has(t.ctl)) groups.set(t.ctl, []); groups.get(t.ctl).push(t); } }
  for (const [w, g] of groups) {
    const inG = new Set(g.map(t => t.i)), dist = new Map(), q = [], src = t => { dist.set(t.i, 0); q.push(t); };
    if (w === M.SURRENDER.texas && inG.has(gal.i)) src(gal);
    else for (const t of g) if (t.nb.some(n => !inG.has(n) && (tiles[n].csa ? tiles[n].ctl0 < w : tiles[n].country === 'USA'))) src(t);
    if (!q.length) for (const t of g) if (t.nb.length < 6) src(t);
    for (let k = 0; k < q.length; k++) for (const n of q[k].nb) if (inG.has(n) && !dist.has(n)) { dist.set(n, dist.get(q[k].i) + 1); q.push(tiles[n]); }
    for (const t of g) t.ctl = w + Math.min(cap, step * (dist.get(t.i) ?? 0));
  }
}
const readmitOf = st => { const r = M.RECON[st]; return r ? (r.readmit2 || r.readmit) : Infinity; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let LK = {};                                   // the current look, for labels
  const on = (keys, k) => pick(LK, keys)[0] === k;

  // ================= North America: the cover, growth (5.2), the Mexican–American War (5.3), 1860 (5.7) =================
  {
    const KEYS = ['cover', 'grow', 'mex', 'elec'];
    const map = hexMap(asm('land', root, { title: "América del Norte", sub: "el continente en relieve de papel" }), 'na', { at: [ST.na, 0, 0], width: 24, graticule: 5 });
    const ACQW = Object.fromEntries(M.ACQ.map(a => [a.key, a]));
    const seedOf = { tx: [-97.7, 30.3], or: [-122.7, 45.5], mc: [-106, 35.7], gp: [-110.9, 32.2] };
    const reach = {};
    // the date Scott's army reached a longitude on its march inland (the road from Veracruz runs west)
    const SP = M.MARCH.scott.pts, vera = M.MEX_BATTLES.find(b => b.name === 'Veracruz').when;
    const scottAt = lo => { if (lo >= SP[0][0]) return vera; for (let i = 0; i < SP.length - 1; i++) { const [a, , ta] = SP[i], [b, , tb] = SP[i + 1]; if (a !== b && lo <= a && lo >= b) return Math.max(vera, ta + (tb - ta) * (a - lo) / (a - b)); } return SP[SP.length - 1][2]; };
    for (const t of map.tiles) {
      t.acq = acqOf(t);
      t.bc = t.country === 'Canada' && t.lon < -114 - (t.lat - 49) * 1.5;           // British Columbia: Oregon Country until 1846
      t.mexl = t.acq === 'mexico' || t.acq === 'mc' || t.acq === 'gp';
      t.csa = M.CSA.includes(t.state);
      t.sec = M.SECEDE[t.state] ?? Infinity; [t.ctl, t.ctlFlat] = t.csa ? ctlOf(t) : [Infinity, false]; t.readm = readmitOf(t.state);
      t.nueces = t.acq === 'tx' && inPoly(M.NUECES, t.lon, t.lat);
      // occupied: spreading out from where the army arrived, or along Scott's road
      t.occ = null; for (const o of M.OCCUPIED) if (inPoly(o.poly, t.lon, t.lat) && (t.acq === 'mexico' || t.acq === 'mc' || t.acq === 'gp')) {
        t.occ = o.scott ? scottAt(t.lon) : o.when + 0.1 * clamp01(Math.hypot((t.lon - o.from[0]) * 0.8, t.lat - o.from[1]) / 6);
        t.occTo = t.acq === 'mexico' ? o.until || M.OCCUPIED[3].until : T.guadalupe; }
      t.e = M.E1860[t.state]?.[1] || null;
      if (ACQW[t.acq]) { const s = seedOf[t.acq]; t.dd = Math.hypot((t.lon - s[0]) * 0.8, t.lat - s[1]); reach[t.acq] = Math.max(reach[t.acq] || 0, t.dd); }
    }
    for (const t of map.tiles) if (ACQW[t.acq]) t.tA = ACQW[t.acq].when + 0.45 * t.dd / reach[t.acq];   // tile by tile, out from where it began
    flowCtl(map);
    const CW = 0.4;    // years a tile takes to change hands on the cover
    for (const t of map.tiles) if (t.csa) t.cw = Math.min(CW, (t.ctl - t.sec) / 2);
    // secession reaches a state's tiles from its middle out, over a week or so
    for (const st of M.CSA) { const c = map.tiles.filter(t => t.state === st), lo = c.reduce((a, t) => a + t.lon, 0) / c.length, la = c.reduce((a, t) => a + t.lat, 0) / c.length, r = Math.max(...c.map(t => Math.hypot(t.lon - lo, t.lat - la)));
      for (const t of c) t.sd = t.sec + 0.025 * Math.hypot(t.lon - lo, t.lat - la) / r; }
    const ly = (key, title, sub, opts) => map.layer(asm(key, root, { title, sub }), opts);
    const Lus = ly('us44', "Estados Unidos, 1844", "veintiséis estados y sus territorios", { where: t => t.acq === 'orig', pal: 'dark', name: "Estados Unidos, 1844" });
    const LA = Object.fromEntries(M.ACQ.map(a => [a.key, ly(a.key, a.name, `${M.yr(a.when)}: ${a.how}`, { where: t => t.acq === a.key, pal: 'red', name: a.name })]));
    const Lpre = ly('pre', "República de Texas y Territorio de Oregón", "Texas independiente; Oregón en posesión conjunta con Gran Bretaña", { where: t => t.acq === 'tx' || t.acq === 'or' || t.bc, pal: 'base', name: "República de Texas; Territorio de Oregón", inset: 0.84 });
    const Lmex = ly('mex', 'Mexico', "sus tierras del norte llegaban hasta Oregón", { where: t => t.mexl, pal: 'blue', name: 'Mexico' });
    const Lcsa = ly('csa1', "La Confederación", "once estados, 1861–1865", { where: t => t.csa, pal: 'blue', name: "Estados Confederados", lift: 0.2 });
    const Locc = ly('occ1', "En poder de la Unión, luego readmitidos", "ocupados por el Ejército de la Unión hasta ser readmitidos", { where: t => t.csa, pal: 'red', name: "En poder de la Unión", inset: 0.84 });
    const Lnue = ly('nueces', "La franja del Nueces", "reclamada por Texas y por México", { where: t => t.nueces, pal: 'dark', name: "Franja del Nueces" });
    const Locm = ly('occ', "Ocupado por el Ejército de EE. UU.", "California, Nuevo México, norte y centro de México", { where: t => t.occ !== null, pal: 'red', name: "Ocupado por el Ejército de EE. UU.", inset: 0.86, lift: 0.18 });
    const CAND = { L: ['lincoln', 'red'], B: ['breck', 'blue'], C: ['bell', 'dark'], D: ['douglas', 'paper'] };
    const LE = Object.fromEntries(M.CANDS.map(c => [c.k, ly(CAND[c.k][0], `${c.name} (${c.party})`, `${c.ev} votos electorales, ${c.pct}% del voto popular`, { where: t => t.e === c.k, pal: CAND[c.k][1], name: `Estados ganados por ${c.name}` })]));
    const Lsec = ly('secede', "Secesión", `${M.WAVE1.length} estados antes de que Lincoln asumiera el cargo, ${M.WAVE2.length} después de Fort Sumter`, { where: t => t.csa, pal: 'blue', name: "Estados separados", lift: 0.2 });
    const ER = Object.fromEntries(M.ELEC_ORDER.map((s, i) => [s, i]));

    // trails west, with emigrants walking them
    const tg = asm('trails', root, { title: "Rutas al Oeste", sub: "Rutas de Oregón, California y de los mormones" });
    const trails = M.TRAILS.map(tr => ({ tr, r: map.growRoute(tg, tr.pts, { pal: 'ink', r: 0.03, name: tr.name }) }));
    const walkers = crowd(tg, 40, { pal: 'paper', tone: 'mid', name: "Emigrantes", o: [ST.na, 0, 0], r: 14 });
    const wpins = [['gold', T.gold], ['slc', T.mormons]].map(([k, when]) => ({ when, p: map.pin(tg, ...M.PLACES_W[k].at, { pal: 'red', s: 0.62, name: M.PLACES_W[k].name }) }));

    // the war with Mexico: armies and battles
    const ag = asm('mexarmies', root, { title: "Los ejércitos de EE. UU.", sub: "Taylor, Kearny y Scott" });
    const marches = Object.entries(M.MARCH).map(([k, m]) => { const a = army(ag, { pal: 'red', s: 0.55, name: `el ejército de ${m.name}` }); a.userData.home = null; a.children.forEach(c => { c.userData.home = null; }); return { k, m, a, route: map.growRoute(ag, m.pts.map(p => [p[0], p[1]]), { pal: 'red', r: 0.028, name: `la marcha de ${m.name}` }), cu: chordU(m.pts) }; });
    const fleet = ship(ag, { s: 1.1, name: "transportes de Scott", masts: 3 }); fleet.traverse(o => { if (o.userData) o.userData.home = null; });
    const sea = map.growRoute(ag, M.SCOTT_SEA.map(p => [p[0], p[1]]), { pal: 'ink', r: 0.02, name: "travesía de Scott" }), scu = chordU(M.SCOTT_SEA);
    const bg = asm('mexbattles', root, { title: "Batallas, 1846–1847", sub: "rojo: victoria de EE. UU.; azul: mexicana" });
    const mexPins = M.MEX_BATTLES.map(b => ({ b, p: map.pin(bg, b.at[0], b.at[1], { pal: b.win === 'U' ? 'red' : 'blue', s: 0.62, name: b.name }) }));

    // the electoral college board, leaning back toward the camera, east of the map
    const eg = asm('evboard', root, { title: "El colegio electoral, 1860", sub: `${M.EV_MAJ} de ${M.EV_TOTAL} para ganar` });
    const ebox = new THREE.Group(); ebox.position.copy(map.P(-125.5, 15.2, 0.05)); ebox.rotation.x = -1.15; eg.add(ebox);
    const EB = graphBoard(ebox, { at: [0, 0, 0], x: [0, 4.4], y: [0, 200], unit: [2.0, 0.026], grid: [0, 50], ticks: [10, 50], axes: true });
    const ecols = M.CANDS.map((c, i) => { const g = bars(EB, ebox, 1, { pal: CAND[c.k][1], name: `${c.name}: votos electorales`, depth: 0.16, opacity: 1 }); return g; });
    const sg = asm('sumter', root, { title: "Fort Sumter", sub: "Puerto de Charleston, 12 de abril de 1861" });
    const sumter = map.pin(sg, -79.87, 32.75, { pal: 'blue', s: 0.62, name: "Fort Sumter" });
    const maj = rod(ebox, { r: 0.022, pal: 'ink', name: "Mayoría" }); setRod(maj, EB.P(0, M.EV_MAJ, 0.05), EB.P(4.4, M.EV_MAJ, 0.05));
    const W = p => ebox.localToWorld(p.clone());
    const evNow = { L: 0, B: 0, C: 0, D: 0 };
    labels.push(...EB.tickLabels({ xName: ' ', yName: ' ', xTicks: false }).map(L => ({ ...L, at: () => on(KEYS, 'elec') ? W(L.at()) : null })));
    M.CANDS.forEach((c, i) => labels.push({ cls: 'tick', html: c.name, at: () => on(KEYS, 'elec') ? W(EB.P(i + 1.0, i % 2 ? -42 : -16)) : null, text: () => `${c.name} ${Math.round(evNow[c.k])}` }));
    labels.push(mark("votos electorales, 1860", () => on(KEYS, 'elec') ? W(EB.P(2.2, 222)) : null), mark(`${M.EV_MAJ} para ganar`, () => on(KEYS, 'elec') ? W(EB.P(3.4, M.EV_MAJ + 12)) : null, 'tick'));

    // labels on the map
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const at = (k, lo, la) => () => on(KEYS, k) ? P(lo, la) : null;
    let Y = 1844, MD = M.MEX.from, EU = 0;
    labels.push(
      mark("Estados Unidos, 1844", at('grow', -91, 39.5)), mark("Texas", () => on(KEYS, 'grow') && Y > T.texas ? P(-99, 31.2) : null),
      mark("Oregón", () => on(KEYS, 'grow') && Y > T.oregon ? P(-120, 44.6) : null), mark("Cesión Mexicana", () => on(KEYS, 'grow') && Y > T.guadalupe ? P(-116, 38.6) : null),
      mark("Compra de Gadsden", () => on(KEYS, 'grow') && Y > T.gadsden ? P(-110.5, 31.4) : null, 'tick'), mark('Mexico', () => on(KEYS, 'grow') || on(KEYS, 'mex') ? P(-102, 23.5) : null),
      mark('54°40′', () => on(KEYS, 'grow') && Y < T.oregon ? P(-128.5, 52.6) : null, 'tick'), mark("paralelo 49", () => on(KEYS, 'grow') && Y > T.oregon ? P(-116.5, 49.7) : null, 'tick'),
      mark("Salt Lake City, 1847", () => on(KEYS, 'grow') && Y > T.mormons ? P(...M.PLACES_W.slc.at, 0.45) : null, 'tick'), mark("Camino de Oregón", () => on(KEYS, 'grow') ? P(-100.5, 42.0) : null, 'tick'),
      mark("oro, 1848", () => on(KEYS, 'grow') && Y > T.gold ? P(...M.PLACES_W.gold.at, 0.45) : null, 'tick'),
      mark("la Confederación", () => on(KEYS, 'cover') && Y > T.sumter - 0.3 && Y < T.appomattox ? P(-87, 32.6) : null),
      mark("Estados Unidos", () => on(KEYS, 'cover') ? P(-98, 42) : null),
      mark("Franja del Nueces", () => on(KEYS, 'mex') && MD < T.guadalupe ? P(-99.6, 27.9) : null, 'tick'),
      mark("río Bravo", () => on(KEYS, 'mex') ? P(-104.6, 30.6) : null, 'tick'),
      mark("Cesión Mexicana", () => on(KEYS, 'mex') && MD > T.guadalupe ? P(-116, 38.6) : null),
      mark("primera oleada: el Sur profundo", () => on(KEYS, 'elec') && M.secDate(EU) > M.SECEDE.TX ? P(-86.5, 31.0) : null),
      mark("segunda oleada", () => on(KEYS, 'elec') && M.secDate(EU) > M.SECEDE.NC ? P(-79.5, 36.6) : null),
      mark("estados fronterizos", () => on(KEYS, 'elec') && EU > 0.5 && EU < 0.95 ? P(-88.5, 38.3) : null, 'tick'),
      mark("Scott", () => on(KEYS, 'mex') && fleet.visible ? fleet.position.clone().add(V(0, 1.1, 0)) : null),
    );
    // the roll of secession, in the Caribbean: the states in the order they left, the line between the waves at Fort Sumter
    const roll = d => { const out = []; for (const s of M.CSA.slice().sort((a, b) => M.SECEDE[a] - M.SECEDE[b])) { if (d < M.SECEDE[s]) break; if (M.SECEDE[s] > T.sumter && !out.some(x => x.startsWith('—'))) out.push(`— Fort Sumter, ${md(T.sumter)} —`); out.push(`${M.STATE_NAME[s]} · ${md(M.SECEDE[s])}`); } return out.join('<br>'); };
    labels.push({ cls: 'tick', html: '', at: () => on(KEYS, 'elec') && M.secDate(EU) >= M.SECEDE.SC && EU < 0.92 ? P(-59.5, 21.5) : null, text: () => roll(M.secDate(EU)) });
    for (const { k, m, a } of marches) labels.push(mark(m.name, () => on(KEYS, 'mex') && a.visible ? a.position.clone().add(V(0, 0.55, 0)) : null));
    // a battle's name, until the next battle's takes over (Thornton and Palo Alto were two weeks apart, a few miles apart)
    for (const { b } of mexPins) labels.push(mark(b.name, () => on(KEYS, 'mex') && MD >= b.when && MD < b.when + 0.3 && !M.MEX_BATTLES.some(o => o.when > b.when && MD >= o.when) ? P(b.at[0], b.at[1], 0.6) : null, 'tick'));

    ups.push((s, look) => {
      const [k, h] = pick(look, KEYS);
      const cover = k === 'cover', grow = k === 'grow', mex = k === 'mex', elec = k === 'elec';
      const y = cover ? M.coverYear(s.c) : M.growYear(s.c); Y = y;
      // the nation's growth (cover and 5.2): an acquisition's tiles rise out from where it began, after the land's old
      // holder has sunk from under them
      const kA = t => up(y, t.tA, 0.3);
      // on the cover a Confederate state's tiles leave the nation's layer as it secedes and return as it is readmitted
      const home = t => cover && t.csa ? down(y, t.sec, CW) + up(y, t.readm, CW) : 1;
      const G = cover || grow;
      if (mex) {
        const d = M.mexDate(s.c), w = 0.06, gu = up(d, T.guadalupe, w), gd = down(d, T.guadalupe, w); MD = d;
        const ou = t => t.occ === null ? 0 : smooth(t.occ, t.occ + w, d) * (1 - smooth(t.occTo - w, t.occTo, d));
        S(Lus, true, () => 0.45 * h);
        S(LA.tx, true, t => 0.8 * h * (t.nueces ? gu : 1));
        S(LA.or, true, () => 0.8 * h * up(d, T.oregon, w));
        S(LA.mc, true, () => 0.8 * h * gu);
        S(LA.gp, false);
        S(Lpre, true, t => t.acq === 'or' || t.bc ? 0.6 * h * down(d, T.oregon, w) : 0);
        S(Lmex, true, t => 0.45 * h * (1 - ou(t)) * (t.acq === 'mc' ? gd : 1));
        S(Lnue, true, () => 0.95 * h * gd);
        S(Locm, true, t => 0.9 * h * ou(t));
      } else {
        S(Lus, G, t => 0.45 * h * home(t));
        for (const a of M.ACQ) S(LA[a.key], G, t => 0.8 * h * kA(t) * home(t));
        S(Lpre, G, t => t.acq === 'tx' || t.acq === 'or' || t.bc ? 0.6 * h * (t.bc ? 1 - smooth(T.oregon, T.oregon + 0.3, y) : 1 - kA(t)) : 0);
        // on the cover Mexico fades out after Gadsden, so blue means only the Confederacy once it rises
        S(Lmex, G, t => 0.45 * h * (t.acq === 'mexico' ? (cover ? 1 - smooth(T.gadsden + 0.5, T.gadsden + 2, y) : 1) : down(y, t.tA, 0.25)));
        S(Lnue, false); S(Locm, false);
      }
      S(Lcsa, cover, t => 1.1 * h * up(y, t.sec, CW) * down(y, t.ctl, t.cw));
      S(Locc, cover, t => 0.75 * h * up(y, t.ctl, CW) * down(y, t.readm, CW));
      // trails, drawn as the years pass, and the emigrants on them
      // each page's tokens, routes and pins grow in and out with its look key, as its layers do
      const wt = key => smooth(0.5, 1, look[key] || 0), gw = wt('grow'), mw = wt('mex'), ew = wt('elec');
      tg.visible = gw > 0.005;
      if (tg.visible) for (const { when, p } of wpins) p.scale.setScalar(pinU(y, when, 0.15, gw));
      walkers.begin();
      if (tg.visible) for (const { tr, r } of trails) {
        const u = smooth(tr.from, tr.from + 2.2, y) * gw; r.set(u);
        for (let i = 0; i < 6 && u > 0.05; i++) { const w = frac(i / 6 + s.c / (M.GROW.run / 2)) * u; const p = r.at(w); walkers.put(p.x, p.y + 0.02, p.z, 0.42 * Math.min(1, (u - w) * 8, w * 8)); }
      }
      walkers.end();
      // the Mexican–American War: marches and battles
      ag.visible = bg.visible = mw > 0.005;
      if (ag.visible) {
        // each army eases from place to place, facing its way, and grows in where its march begins
        for (const { m, a, route, cu } of marches) {
          const [lo, la, i, f, hd] = alongE(m.pts, MD), first = m.pts[0][2], k = smooth(first, first + 0.04, MD) * mw;
          a.visible = k > 0.01; route.set(MD >= first ? cu(i, f) * mw : 0);
          if (a.visible) { a.position.copy(map.P(lo, la, 0.05)); a.rotation.y = hd; a.scale.setScalar(k); }
        }
        // Scott's transports: down the coast to Lobos Island, then to the beaches below Veracruz
        { const S0 = M.SCOTT_SEA, [lo, la, i, f, hd] = alongE(S0, MD), k = smooth(S0[0][2], S0[0][2] + 0.02, MD) * (1 - smooth(S0[S0.length - 1][2], S0[S0.length - 1][2] + 0.03, MD)) * mw;
          fleet.visible = k > 0.01; sea.set(MD >= S0[0][2] ? scu(i, f) * mw : 0);
          if (fleet.visible) { fleet.position.copy(map.P(lo, la, -0.22)); fleet.rotation.y = hd; fleet.scale.setScalar(k); } }
        for (const { b, p } of mexPins) p.scale.setScalar(pinU(MD, b.when, 0.04, mw));
      }
      // 1860: states report and the bars climb; then the secession conventions, in two waves
      eg.visible = sg.visible = ew > 0.005; ebox.scale.setScalar(Math.max(1e-3, ew));
      if (elec) {
        const u = M.elecU(s.c), n = M.elecReported(u), d = M.secDate(u), fade = 1 - smooth(0.92, 1, u); EU = u;
        const rep = st => clamp01(n - ER[st]);
        // a seceding state's tiles sink from its candidate's colour, then rise in blue, out from its middle
        for (const c of M.CANDS) S(LE[c.k], true, t => 0.7 * h * rep(t.state) * fade * (t.csa ? down(d, t.sd, 0.03) : 1));
        S(Lsec, true, t => 1.5 * h * fade * up(d, t.sd, 0.05));
        sumter.scale.setScalar(pinU(d, T.sumter, 0.03, fade * ew));
        for (const c of M.CANDS) evNow[c.k] = M.ELEC_ORDER.reduce((a, st) => a + rep(st) * (st === 'NJ' ? M.NJ_SPLIT[c.k] || 0 : M.E1860[st][1] === c.k ? M.E1860[st][0] : 0), 0) * fade;
        ecols.forEach((g, i) => g.set([[i + 0.25, i + 1.0, Math.max(evNow[M.CANDS[i].k], 0.01)]]));
      } else { for (const c of M.CANDS) S(LE[c.k], false); S(Lsec, false); }
      map.flush();
    });
  }

  // ================= 5.4 the Senate as a balance: free states against slave states, 1844–1861 =================
  {
    const X = ST.bal, PIV = V(X, 4.3, 0), ARM = 3.4, HANG = 1.9;
    const sg = asm('scale', root, { title: "El equilibrio del Senado", sub: "dos senadores por cada estado, libre o esclavista" });
    part(sg, box(3.2, 0.24, 1.8, 0.05), { pal: 'base', tone: 'mid', name: "Base", pos: [X, 0.12, 0] });
    part(sg, cyl(0.13, 4.2, 24), { pal: 'paper', tone: 'mid', name: "Poste", pos: [X, 2.2, 0] });
    part(sg, new THREE.ConeGeometry(0.3, 0.4, 4), { pal: 'dark', tone: 'mid', name: "Punto de apoyo", pos: [X, 4.1, 0] });
    const beam = new THREE.Group(); beam.position.copy(PIV); sg.add(beam);
    part(beam, box(2 * ARM + 0.3, 0.18, 0.28, 0.04), { pal: 'paper', tone: 'mid', name: "Viga" }).userData.home = null;
    // the pointer rides the beam over a dial on the post: level is the tie the Senate kept from 1820
    part(beam, box(0.05, 1.05, 0.05, 0.01), { pal: 'ink', tone: 'hi', name: "Puntero", pos: [0, 0.62, 0.2] }).userData.home = null;
    [-1, 1].forEach(sx => part(beam, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'dark', tone: 'mid', name: "Extremo del travesaño", pos: [sx * (ARM + 0.15), 0, 0] }).userData.home = null);
    part(sg, box(1.5, 0.62, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "Dial", pos: [X, PIV.y + 1.18, 0.1], ex: [0, 0.5, 0] });
    { const seg = []; for (let k = -4; k <= 4; k++) { const a = k * 0.05, r0 = k ? 1.04 : 0.98, r1 = 1.16; seg.push(X - Math.sin(a) * r0, PIV.y + Math.cos(a) * r0, 0.14, X - Math.sin(a) * r1, PIV.y + Math.cos(a) * r1, 0.14); } lines(sg, seg, COLOR.ink); }
    const strings = [0, 1].map(() => [0, 1, 2].map(() => rod(sg, { r: 0.014, pal: 'dark', name: "Cuerda" })));
    const pans = [0, 1].map(j => {
      const g = asm(j ? 'slave' : 'free', root, j ? { title: "Estados esclavistas", sub: "sus senadores, 1844–1861" } : { title: "Estados libres", sub: "sus senadores, 1844–1861" });
      const pan = new THREE.Group(); g.add(pan);
      part(pan, cyl(1.25, 0.1, 40), { pal: 'base', tone: 'mid', name: j ? "Platillo de los estados esclavistas" : "Platillo de los estados libres" }).userData.home = null;
      return { g, pan };
    });
    const blk = new THREE.BoxGeometry(0.34, 0.26, 0.34);
    const slot = k => [((k % 3) - 1) * 0.42, 0.18 + Math.floor(k / 6) * 0.3, ((Math.floor(k / 3) % 2) - 0.5) * 0.42];
    const blocks = [];
    const mk = (side, st, when, name) => {
      const k = blocks.filter(b => b.side === side).length, m = part(pans[side].pan, blk, { pal: side ? 'blue' : 'red', tone: 'mid', name });
      m.userData.home = null; blocks.push({ side, k, m, when, st, name });
    };
    M.STATES_1844.free.forEach(s => mk(0, s, -Infinity, `${s} (free)`)); M.STATES_1844.slave.forEach(s => mk(1, s, -Infinity, `${s} (slave)`));
    for (const a of M.ADMIT) mk(a.free ? 0 : 1, a.st, a.when, `${a.name}, ${M.yr(a.when)} (${a.free ? 'free' : 'slave'})`);
    let Yb = 1844;
    labels.push(mark("estados libres", () => pans[0].pan.position.clone().add(V(-0.2, -0.75, 0.9))), mark("estados esclavistas", () => pans[1].pan.position.clone().add(V(0.2, -0.75, 0.9))));
    for (const b of blocks) if (b.when > 0) labels.push(mark(b.name.replace(/ \(.*/, ''), () => Yb >= b.when - 0.3 && Yb < b.when + 2.2 && !blocks.some(o => o.when > b.when && Yb >= o.when - 0.3) ? b.m.getWorldPosition(V()).add(V(0, 0.45, 0)) : null, b.side ? "vec blue" : 'vec red'));
    labels.push(mark("Compromiso de 1850", () => Yb > T.compromise - 0.4 && Yb < T.compromise + 2 ? V(X, 6.3, 0) : null));
    labels.push(mark('level', () => V(X + 0.2, PIV.y + 1.7, 0.2), 'tick'));
    const E1 = V(), E2 = V();
    ups.push(s => {
      const y = M.balYear(s.c); Yb = y;
      // a state counts as its block lands (not while it falls), and its landing sets the beam rocking, dying away
      let diff = M.STATES_1844.free.length - M.STATES_1844.slave.length, rock = 0;
      for (const a of M.ADMIT) { const sx = a.free ? 1 : -1, t = y - a.when; diff += sx * smooth(-0.03, 0.06, t); if (t > 0) rock += sx * 0.05 * Math.exp(-5 * t) * Math.sin(28 * t); }
      const ang = Math.max(-0.22, Math.min(0.22, 0.045 * diff)) + rock;
      beam.rotation.z = ang;
      [-1, 1].forEach((sx, j) => {
        E1.set(sx * ARM * Math.cos(ang), sx * ARM * Math.sin(ang), 0).add(PIV);
        const p = pans[j].pan; p.position.set(E1.x, E1.y - HANG, 0);
        strings[j].forEach((r, i) => { const a = TAU * i / 3 + 0.5; E2.set(p.position.x + 1.1 * Math.cos(a), p.position.y + 0.05, 1.1 * Math.sin(a)); setRod(r, E1, E2); });
      });
      for (const b of blocks) {
        // a new state appears above its pan, falls (accelerating), and settles with a small bounce
        const [x, yy, z] = slot(b.k), f = b.when > 0 ? clamp01((y - b.when + M.BAL.drop) / M.BAL.drop) : 1, t = y - b.when;
        const bounce = b.when > 0 && t > 0 ? 0.22 * Math.exp(-7 * t) * Math.abs(Math.sin(14 * t)) : 0;
        b.m.position.set(x, yy + 3.2 * (1 - f * f) + bounce, z); b.m.scale.setScalar(Math.max(1e-3, b.when > 0 ? smooth(b.when - M.BAL.drop - 0.25, b.when - M.BAL.drop, y) : 1));
      }
    });
  }

  // ================= 5.5 North and South: shares of the nation, and immigration year by year =================
  {
    const X = ST.sect;
    const fg = asm('floor', root, { title: "Dos economías", sub: "fábricas y trabajo libre; plantaciones y trabajo esclavo" });
    part(fg, box(9.4, 0.12, 3.2, 0.03), { pal: 'board', tone: 'faint', name: "Piso", pos: [X - 4.6, -1.66, 2.2] });
    const ng = asm('north', root, { title: "Las fábricas del Norte", sub: `${M.FACTORIES.north.toLocaleString('en-US')} en los estados de la Unión, 1860` });
    const fa = factory(ng, { s: 1.2, teeth: 3, name: "Fábrica" }); fa.position.set(X - 7.4, -1.6, 2.2);
    const fb = factory(ng, { s: 0.8, teeth: 2, name: "Fábrica" }); fb.position.set(X - 5.8, -1.6, 2.7);
    const so = asm('south', root, { title: "Las plantaciones del Sur", sub: "algodón cultivado por personas esclavizadas" });
    const ph = house(so, { w: 1.1, d: 0.8, h: 0.6, name: "Casa del hacendado", roof: 'dark' }); ph.position.set(X - 3.2, -1.6, 2.2);
    for (let i = 0; i < 5; i++) part(so, box(0.36, 0.28, 0.26, 0.04), { pal: 'paper', tone: 'mid', name: "Paca de algodón", pos: [X - 2.0 + (i % 3) * 0.4, -1.46 + Math.floor(i / 3) * 0.29, 2.7 + (i % 2) * 0.1] });
    // a cotton field behind the house, and smoke from the North's chimneys (puffs rising and swelling, one loop each)
    { const st = cyl(0.018, 0.3, 6), bo = new THREE.SphereGeometry(0.06, 10, 8);
      for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const x = X - 2.15 + i * 0.27, z = 1.35 + j * 0.24; part(so, st, { pal: 'dark', tone: 'faint', name: "Plantas de algodón", pos: [x, -1.45, z] }); part(so, bo, { pal: 'paper', tone: 'lo', name: "Plantas de algodón", pos: [x, -1.28, z] }); } }
    const CH = [[fa, 1.2, 3], [fb, 0.8, 2]].map(([f, k, n]) => f.position.clone().add(V(0.16 * n * k - 0.12 * k, 0.8 * k, -0.15 * k)));
    const smoke = swarm(ng, new THREE.SphereGeometry(1, 12, 8), CH.length * M.SMOKE.puffs, { pal: 'base', tone: 'faint', name: "Humo", o: [X - 6.6, -0.5, 2.3], r: 3 });
    // board A: shares of the nation (Union red, Confederacy blue)
    const ag = asm('shares', root, { title: "La Unión y la Confederación, 1861", sub: "porcentaje del total nacional (CMH del Ejército de EE. UU., con base en el censo de 1860)" });
    const A = graphBoard(ag, { at: [X - 8.6, 0, 0], x: [0, 10], y: [0, 100], unit: [0.8, 0.045], grid: [0, 25], ticks: [100, 25] });
    const bu = bars(A, ag, 5, { pal: 'red', name: "parte de la Unión", depth: 0.14, opacity: 1 }), bc = bars(A, ag, 5, { pal: 'blue', name: "parte de la Confederación", depth: 0.14, opacity: 1 });
    labels.push(...A.tickLabels({ xName: ' ', yName: "% de la nación", xTicks: false }));
    ['people', 'railroads', 'farmland', "obreros<br>de fábrica", "producción<br>fabril"].forEach((w, i) => labels.push(mark(w, () => A.P(2 * i + 1.75, -12), 'tick')));
    labels.push(mark("Unión", () => A.P(0.9, 90), 'vec red'), mark("Confederación", () => A.P(3.4, 90), "vec blue"));
    let SG = [0, 0, 0, 0, 0];
    M.SHARES.forEach(([, a, b], i) => labels.push(mark(`${a}%`, () => SG[i] > 0.97 ? A.P(2 * i + 0.95, a + 6) : null, 'tick'), mark(`${b}%`, () => SG[i] > 0.97 ? A.P(2 * i + 1.75, b + 6) : null, 'tick')));
    // board B: immigrants per year
    const ig = asm('immig', root, { title: "Inmigrantes que llegaron por año", sub: "en su mayoría irlandeses y alemanes (DHS, Yearbook of Immigration Statistics)" });
    const B = graphBoard(ig, { at: [X - 8.6 - 1830 * 0.166, 6.0, 0], x: [1830, 1878], y: [0, 500], unit: [0.166, 0.008], grid: [5, 100], ticks: [10, 100] });
    const icurve = liveCurve(B, ig, { pal: 'blue', r: 0.035, name: "Inmigrantes por año" }), ihead = dot(ig, { r: 0.08, pal: 'blue', name: "Este año" }); ihead.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'year', yName: "miles por año" }));
    let IX = 1830, SU = 0;
    labels.push({ cls: 'tick', html: '', at: () => IX > 1830.5 && SU < 0.93 ? B.P(IX - 0.6, M.immig(IX) / 1000 + 38) : null, text: () => { const y = Math.min(1877, Math.floor(IX)); return `${y}: ${Math.round(M.IMMIG[y] / 1000)} mil`; } });
    labels.push(mark("Hambruna irlandesa", () => IX > 1847 ? B.P(1841.5, 300) : null, 'tick'), mark(`${M.IMMIG[1854].toLocaleString('en-US')} en 1854`, () => IX > 1854.5 ? B.P(1854, 455) : null, 'tick'),
      mark("la guerra", () => IX > 1862.5 ? B.P(1860.3, 60) : null, 'tick'), mark('Know-Nothings', () => IX > 1855 ? B.P(1855.5, 255) : null, 'tick'));
    ups.push(s => {
      const u = frac(s.c / M.SECT.run), fade = 1 - smooth(0.93, 1, u); SU = u;
      const g = i => smooth(0.04 + i * 0.07, 0.11 + i * 0.07, u) * fade;
      SG = SG.map((_, i) => g(i));
      smoke.begin();
      CH.forEach((c, j) => { for (let k = 0; k < M.SMOKE.puffs; k++) { const v = frac(s.c / M.SMOKE.period + k / M.SMOKE.puffs + j * 0.37); smoke.put(c.x + 0.35 * v, c.y + 1.0 * v, c.z - 0.1 * v, (0.05 + 0.13 * v) * Math.sin(Math.PI * v)); } });
      smoke.end();
      bu.set(M.SHARES.map(([, a], i) => [2 * i + 0.25, 2 * i + 1.0, Math.max(0.01, a * g(i))]));
      bc.set(M.SHARES.map(([, , b], i) => [2 * i + 1.05, 2 * i + 1.8, Math.max(0.01, b * g(i))]));
      const x = 1830 + 47 * smooth(0.45, 0.88, u); IX = x;
      icurve.visible = ihead.visible = fade > 0.02 && x > 1830.2;
      icurve.set(t => M.immig(t) / 1000, 1830, Math.max(x, 1830.3));
      ihead.position.copy(B.P(x, M.immig(x) / 1000, 0.06)); ihead.scale.setScalar(Math.max(1e-3, fade));
    });
  }

  // ================= 5.6 the second party system breaks: popular vote 1848–1860, stacked =================
  {
    const X = ST.party;
    const B = graphBoard(asm('pboard', root, { title: "Voto popular, 1848–1860", sub: "porcentaje, por partido (American Presidency Project)" }), { at: [X - 3.4, 0, 0], x: [0, 9.8], y: [0, 100], unit: [0.7, 0.048], grid: [0, 25], ticks: [100, 25] });
    labels.push(...B.tickLabels({ xName: ' ', yName: "% del voto popular", xTicks: false }));
    const SIDE = { R: ['antislavery', 'red', "Free Soil y republicanos", "los partidos antiesclavistas"], W: ['whigs', 'dark', "Whig, Americano, Unión Constitucional", "los whigs y sus herederos"], D: ['dems', 'blue', "Demócrata", "los demócratas"] };
    const grp = Object.fromEntries(Object.entries(SIDE).map(([k, [key, , t, s]]) => [k, asm(key, root, { title: t, sub: s })]));
    const segs = [], bgeo = new THREE.BoxGeometry(1, 1, 1);
    M.VOTES.forEach((v, j) => {
      let base = 0;
      v.rows.forEach(([party, cand, pct, side], i) => {
        const southern = party === 'Southern Democratic';
        const m = part(grp[side], bgeo, { pal: SIDE[side][1], tone: 'mid', name: `${v.year}: ${cand} (${party}), ${pct}%`, mat: southern ? shadeMat('blue', { opacity: 0.55 }) : undefined });
        m.userData.home = null; segs.push({ m, j, i, base, pct, cand, side }); base += pct;
      });
      labels.push(mark(`${v.year}`, () => B.P(2.5 * j + 1.75, -8), 'tick'));
    });
    const maj = rod(grp.D, { r: 0.02, pal: 'ink', name: "La mitad del voto" }); setRod(maj, B.P(0, 50, 0.2), B.P(9.8, 50, 0.2));
    let PU = 0;
    const colU = j => smooth(0.05 + j * 0.17, 0.2 + j * 0.17, PU) * (1 - smooth(0.93, 1, PU));
    for (const g of segs) labels.push(mark(`${g.cand} ${g.pct}%`, () => colU(g.j) > 0.95 && g.pct > 4 ? B.P(2.5 * g.j + 0.75, g.base + g.pct / 2) : null, 'tick'));
    labels.push(mark("la mitad del voto", () => B.P(9.7, 53.5), 'tick'));
    M.VOTES.forEach((v, j) => labels.push(mark(`${v.won} elected`, () => colU(j) > 0.97 ? B.P(2.5 * j + 1.3, 106) : null)));
    ups.push(s => {
      PU = frac(s.c / M.PARTY.run);
      const base = [0, 0, 0, 0];
      for (const g of segs) {
        const n = M.VOTES[g.j].rows.length, h = g.pct * smooth(0, 1, colU(g.j) * n - g.i);   // each party's share eases onto the stack
        g.m.visible = h > 0.05;
        g.m.scale.set(0.8 * 0.7, Math.max(h, 0.01) * 0.048, 0.32); g.m.position.copy(B.P(2.5 * g.j + 1.3, base[g.j] + h / 2, 0.17)); base[g.j] += h;
      }
    });
  }

  // ================= the South close up: the war (5.8), emancipation (5.9), Reconstruction (5.10) =================
  {
    const KEYS = ['war', 'eman', 'recon'];
    const map = hexMap(asm('warmap', root, { title: "El Sur", sub: "y la frontera, 1861–1877" }), 'na', { at: [ST.war, 0, 0], width: SOUTH.width, crop: SOUTH.crop, graticule: 5 });
    for (const t of map.tiles) {
      t.us = t.country === 'USA' && t.state !== 'OK';
      t.csa = M.CSA.includes(t.state); t.sec = M.SECEDE[t.state] ?? Infinity; [t.ctl, t.ctlFlat] = t.csa ? ctlOf(t) : [Infinity, false];
      // the Proclamation: exempt (and when slavery ended there), or in rebellion
      const exLA = t.state === 'LA' && inPoly(M.EXEMPT.LA, t.lon, t.lat), exVA = t.state === 'VA' && inPoly(M.EXEMPT.VA, t.lon, t.lat);
      t.slaveSt = t.csa || M.BORDER.includes(t.state) || t.state === 'WV';
      t.exempt = exLA ? M.ABOLISH.exemptLA : exVA ? M.ABOLISH.exemptVA : M.ABOLISH[t.state] ?? (t.state === 'WV' ? M.ABOLISH.WV : null);
      if (t.csa && !exLA && !exVA && t.state !== 'TN') t.exempt = null;
      t.dist = M.RECON[t.state]?.district || 0;
    }
    flowCtl(map);
    const cen = {}; for (const st of M.CSA) { const c = map.tiles.filter(t => t.state === st); cen[st] = [c.reduce((a, t) => a + t.lon, 0) / c.length, c.reduce((a, t) => a + t.lat, 0) / c.length]; cen[st].r = Math.max(...c.map(t => Math.hypot(t.lon - cen[st][0], t.lat - cen[st][1]))); }
    // each tile's history on the two later pages, as [[from, state], …]: under the Proclamation (D slavery legal, B declared
    // free but still held, R free) and under Reconstruction (pres, mil, readm, redeem; a state's changes reach its tiles
    // from its middle out)
    const rlist = st => { const r = M.RECON[st], L = [[-Infinity, M.reconStatus(st, M.RECON_RUN.from)]];
      for (const x of [T.reconActs, r.readmit, r.out, r.readmit2, r.redeem].filter(Boolean).sort((a, b) => a - b)) { const z = M.reconStatus(st, x + 1e-6); if (z !== L[L.length - 1][1]) L.push([x, z]); } return L; };
    for (const t of map.tiles) {
      t.wd = Math.min(0.08, (t.ctl - t.sec) / 2);
      if (t.slaveSt) t.em = t.exempt !== null && t.exempt !== undefined ? [[-Infinity, 'D'], [Math.min(t.exempt, T.thirteenth), 'R']]
        : !t.csa ? [[-Infinity, 'D'], [T.thirteenth, 'R']]
        : t.ctl <= T.emancipation ? [[-Infinity, 'D'], [T.emancipation, 'R']] : [[-Infinity, 'D'], [T.emancipation, 'B'], [Math.min(t.ctl, T.thirteenth), 'R']];
      if (t.csa) { const c = cen[t.state], dd = 0.12 * Math.hypot(t.lon - c[0], t.lat - c[1]) / c.r; t.rl = rlist(t.state).map(([a, z]) => [a + dd, z]); }
    }
    const ly = (key, title, sub, opts) => map.layer(asm(key, root, { title, sub }), opts);
    const wU = ly('union', "La Unión", "estados leales y la tierra que sus ejércitos tomaron", { where: t => t.us, pal: 'red', name: "En poder de la Unión" });
    const wC = ly('confed', "La Confederación", "tierra que aún controlaba", { where: t => t.csa, pal: 'blue', name: "en poder de la Confederación", lift: 0.2 });
    const eR = ly('efree', "Gratis", "donde había llegado la libertad", { where: t => t.slaveSt, pal: 'red', name: "Gratis" });
    const eB = ly('edecl', "Declarados libres, aún esclavizados", "en rebelión: la libertad llegó con el Ejército de la Unión", { where: t => t.slaveSt, pal: 'blue', name: "Declarados libres; aún bajo control confederado" });
    const eD = ly('eexempt', "No incluido en la Proclamación", "estados fronterizos, Tennessee, parroquias y condados en poder de la Unión", { where: t => t.slaveSt, pal: 'dark', name: "Esclavitud aún legal" });
    const rP = ly('rpres', "Reconstrucción presidencial", "los gobiernos de Johnson, 1865–1867", { where: t => t.csa, pal: 'base', name: "Reconstrucción presidencial" });
    const rM = ly('rmil', "Gobierno militar", "cinco distritos según las Leyes de Reconstrucción, 1867", { where: t => t.csa, pal: 'blue', name: "Distrito militar" });
    const rR = ly('rreadm', "Readmitido", "gobiernos de Reconstrucción, dirigidos por republicanos", { where: t => t.csa, pal: 'red', name: "Readmitido" });
    const rX = ly('rredeem', "Redimido", "Los demócratas recuperan el control", { where: t => t.csa, pal: 'dark', name: "Gobierno redentor" });
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);

    // the war's moving parts
    const blk = asm('blockade', root, { title: "El bloqueo", sub: "el anillo de barcos del Plan Anaconda, desde abril de 1861" });
    const COAST = [[-75.3, 36.6], [-75.0, 35.2], [-76.4, 34.3], [-77.6, 33.6], [-79.4, 32.5], [-80.6, 31.6], [-81.1, 30.4], [-80.0, 27.8], [-81.6, 24.7], [-83.0, 27.0], [-84.8, 29.3], [-87.4, 29.95], [-89.3, 28.7], [-93.6, 29.3]];
    // each ship keeps a station on the coast, heading along it, and sails up and down it (turning at each end)
    const ships = COAST.slice(0, M.BLOCKADE.ships).map(([lo, la], i) => { const sh = ship(blk, { s: 0.55, name: "Barco de bloqueo", masts: 2 });
      const a = COAST[Math.max(0, i - 1)], b = COAST[Math.min(COAST.length - 1, i + 1)], at = P(lo, la, -0.2), dir = P(b[0], b[1], -0.2).sub(P(a[0], a[1], -0.2)).normalize();
      sh.at = at; sh.dir = dir; sh.hd = Math.atan2(-dir.z, dir.x); sh.ph = rand(); sh.when = M.BLOCKADE.proclaimed + 0.06 * i; sh.traverse(o => { if (o.userData) o.userData.home = null; }); return sh; });
    const rv = asm('river', root, { title: "El Misisipi", sub: "en poder de la Unión desde el norte y el sur; Vicksburg cerró la brecha" });
    const rBase = map.growRoute(rv, M.RIVER, { pal: 'dark', tone: 'mid', r: 0.035, name: "Río Misisipi" });
    const rN = map.growRoute(rv, M.RIVER, { pal: 'red', r: 0.07, name: "río en poder de la Unión" }), rS = map.growRoute(rv, M.RIVER, { pal: 'red', r: 0.07, name: "río en poder de la Unión" });
    const pw = (list, d) => { if (d < list[0][0]) return null; for (let i = 0; i < list.length - 1; i++) if (d < list[i + 1][0]) return list[i][1] + (list[i + 1][1] - list[i][1]) * (d - list[i][0]) / (list[i + 1][0] - list[i][0]); return list[list.length - 1][1]; };
    const ar = asm('armies', root, { title: "Los ejércitos", sub: "Grant y Sherman (Unión); Lee (Confederación)" });
    const armies = Object.values(M.ARMIES).map(m => { const a = army(ar, { pal: m.pal, s: 1.0, name: `el ejército de ${m.name}` }); a.traverse(o => { if (o.userData) o.userData.home = null; }); return { m, a }; });
    const mg = asm('march', root, { title: "La marcha de Sherman", sub: "de Atlanta a Savannah, y luego al norte por las Carolinas" });
    const sh = M.ARMIES.sherman, march = map.growRoute(mg, sh.pts.map(p => [p[0], p[1]]), { pal: 'red', r: 0.06, name: "Ruta de Sherman" }), mcu = chordU(sh.pts);
    const bt = asm('battles', root, { title: "Batallas", sub: "rojo: victoria de la Unión; azul: confederada; gris: sin resultado claro" });
    const pins = M.BATTLES.map(b => ({ b, p: map.pin(bt, b.at[0], b.at[1], { pal: b.win === 'U' ? 'red' : b.win === 'C' ? 'blue' : 'dark', s: 1.3, name: b.name }) }));
    const eg = asm('eplaces', root, { title: "Soldados negros y la noticia de la libertad", sub: "Fort Wagner, Fort Pillow, Galveston" });
    const epins = M.EMAN_PLACES.map(v => ({ v, p: map.pin(eg, v.at[0], v.at[1], { pal: 'red', s: 1.3, name: v.name }) }));
    const vg = asm('violence', root, { title: "Violencia contra la Reconstrucción", sub: "masacres, 1866–1876" });
    const vpins = M.VIOLENCE.map(v => ({ v, p: map.pin(vg, v.at[0], v.at[1], { pal: 'ink', s: 1.3, name: v.name }) }));
    let WD = M.WAR.from, ED = M.EMAN.from, RD = M.RECON_RUN.from, EAST = false;
    labels.push(
      mark("Washington", () => on(KEYS, 'war') && !EAST ? P(-77.04, 38.9, 0.2) : null, 'tick'), mark("Richmond", () => on(KEYS, 'war') && !EAST ? P(-77.44, 37.54, 0.2) : null, 'tick'),
      mark("el bloqueo", () => on(KEYS, 'war') && WD > M.BLOCKADE.proclaimed + 0.5 ? P(-78.6, 31.4, 0.2) : null),
      mark("Misisipi", () => on(KEYS, 'war') ? P(-92.5, 33.6, 0.2) : null, 'tick'),
      mark("la Confederación", () => on(KEYS, 'war') && WD < T.appomattox - 0.4 ? P(-86.2, 32.0, 0.6) : null),
      mark("la Unión", () => on(KEYS, 'war') ? P(-87.5, 40.4, 0.4) : null),
      mark("estados fronterizos", () => on(KEYS, 'eman') && ED < T.thirteenth ? P(-86.6, 37.6, 0.4) : null), mark("Tennessee (exento)", () => on(KEYS, 'eman') && ED < M.ABOLISH.TN ? P(-86.6, 35.75, 0.4) : null, 'tick'),
      mark("Virginia Occidental", () => on(KEYS, 'eman') && ED < M.ABOLISH.WV ? P(-80.6, 38.7, 0.4) : null, 'tick'), mark("Nueva Orleans", () => on(KEYS, 'eman') || on(KEYS, 'recon') ? P(-90.07, 29.6, 0.3) : null, 'tick'),

      mark("en rebelión", () => on(KEYS, 'eman') && ED > T.emancipation && ED < T.appomattox ? P(-87.6, 32.4, 0.8) : null),
    );
    for (const { m, a } of armies) labels.push(mark(m.name, () => on(KEYS, 'war') && a.visible ? a.position.clone().add(V(0, 1.9, 0)) : null));
    for (const { b } of pins) labels.push(mark(`${b.name}, ${M.mon(b.when)}`, () => on(KEYS, 'war') && WD >= b.when && WD < b.when + 0.33 ? P(b.at[0], b.at[1], 0.9) : null));
    for (const { v } of epins) labels.push(mark(`${v.name}, ${M.mon(v.when)}`, () => on(KEYS, 'eman') && ED >= v.when && ED < v.when + 0.8 ? P(v.at[0], v.at[1], 0.9) : null, 'tick'));
    for (const { v } of vpins) labels.push(mark(`${v.name}, ${M.yr(v.when)}`, () => on(KEYS, 'recon') && RD >= v.when && RD < v.when + 1.3 ? P(v.at[0], v.at[1], 0.9) : null, 'tick'));
    const DC = { 1: [-78.6, 37.4], 2: [-79.9, 34.9], 3: [-84.6, 31.6], 4: [-90.9, 34.0], 5: [-95.5, 30.8] };
    let EVON = false;   // a change-of-standing label is up: the district names step aside for it
    for (const [k, [lo, la]] of Object.entries(DC)) labels.push(mark(`Distrito ${['', 'I', 'II', 'III', 'IV', 'V'][k]}`, () => on(KEYS, 'recon') && !EVON && M.CSA.some(st => M.RECON[st].district === +k && M.reconStatus(st, RD) === 'mil') ? P(lo, la, 0.8) : null));
    // each change of standing, labelled where it happened; states that changed together within weeks share one label
    // (June–July 1868 readmitted seven at once), so their names don't pile up
    const stName = M.STATE_NAME, evs = [];
    for (const st of M.CSA) { const r = M.RECON[st]; evs.push([st, r.readmit, 'readmitted'], [st, r.redeem, 'redeemed'], ...(r.out ? [[st, r.out, "otra vez bajo gobierno militar"], [st, r.readmit2, "readmitido de nuevo"]] : [])); }
    evs.sort((a, b) => a[1] - b[1]);
    const groups = [];
    for (const e of evs) { const g = groups.find(g => g.kind === e[2] && e[1] - g.to < 0.15); if (g) { g.sts.push(e[0]); g.to = e[1]; } else groups.push({ kind: e[2], from: e[1], to: e[1], sts: [e[0]] }); }
    for (const g of groups) {
      const lo = g.sts.reduce((a, st) => a + cen[st][0], 0) / g.sts.length, la = g.sts.reduce((a, st) => a + cen[st][1], 0) / g.sts.length;
      const who = g.sts.length > 2 ? `${g.sts.length} states` : g.sts.map(st => stName[st]).join(' and ');
      labels.push(mark(`${who}<br>${g.kind}`, () => on(KEYS, 'recon') && RD >= g.from && RD < g.to + 0.35 ? P(lo, la, 0.9) : null));
    }
    const evOn = r => groups.some(g => r >= g.from && r < g.to + 0.35);

    ups.push((s, look) => {
      const [k, h] = pick(look, KEYS), war = k === 'war', eman = k === 'eman', recon = k === 'recon';
      // 5.8: the Union's hold spreads tile by tile
      const d = M.warDate(s.c), w = 0.08, wt = key => smooth(0.5, 1, look[key] || 0), ww = wt('war'); WD = d;
      // a tile sinks out of the Confederacy's blue, then rises in the Union's red
      S(wU, war, t => 0.5 * h * (t.csa ? up(d, t.ctl, w) : 1));
      S(wC, war, t => 1.0 * h * up(d, t.sec, w) * down(d, t.ctl, t.wd));
      blk.visible = rv.visible = ar.visible = mg.visible = bt.visible = ww > 0.005;
      if (blk.visible) {
        rBase.set(ww);
        for (const sp of ships) {
          const k = smooth(sp.when, sp.when + 0.12, d) * (1 - smooth(T.appomattox, T.appomattox + 0.2, d)), v = s.c / M.BLOCKADE.patrol + sp.ph;
          sp.scale.setScalar(Math.max(1e-3, k * ww)); sp.position.copy(sp.at).addScaledVector(sp.dir, 0.45 * Math.sin(TAU * v));
          sp.rotation.y = sp.hd + Math.PI * smooth(-0.25, 0.25, -Math.cos(TAU * v));   // bow first each way: it comes about at each end, where it stops
        }
        const n = pw(M.RIVER_HELD.north, d), so = pw(M.RIVER_HELD.south, d);
        rN.set((n ?? 0) * ww); rS.set(so === null ? 0 : 1, so === null ? 1 : 1 - (1 - so) * ww);
        // the armies ease between their places, facing the way they march, and grow in and out at their campaigns' ends
        for (const { m, a } of armies) {
          const [lo, la, , , hd] = alongE(m.pts, d), t0 = m.pts[0][2], t1 = m.pts[m.pts.length - 1][2], k = smooth(t0, t0 + 0.08, d) * (1 - smooth(t1 - 0.25, t1 - 0.1, d));
          a.visible = k * ww > 0.01; if (a.visible) { a.position.copy(map.P(lo, la, 0.05)); a.rotation.y = hd; a.scale.setScalar(k * ww); }
        }
        const [, , i, f] = alongE(sh.pts, d); march.set(d >= sh.pts[0][2] ? mcu(i, f) * ww : 0);
        for (const { b, p } of pins) p.scale.setScalar(pinU(d, b.when, 0.05, ww));
        EAST = M.BATTLES.some(b => b.at[0] > -79.5 && b.at[1] > 37 && d >= b.when && d < b.when + 0.33);
      }
      // 5.9: where the Proclamation reached, and when freedom came
      const e = M.emanDate(s.c); ED = e;
      S(eR, eman, t => 0.8 * h * held(t.em, 'R', e, 0.07)); S(eB, eman, t => 0.8 * h * held(t.em, 'B', e, 0.07)); S(eD, eman, t => 0.45 * h * held(t.em, 'D', e, 0.07));
      const emw = wt('eman'), rcw = wt('recon');
      eg.visible = emw > 0.005;
      if (eg.visible) for (const { v, p } of epins) p.scale.setScalar(pinU(e, v.when, 0.06, emw));
      // 5.10: presidential Reconstruction, military rule, readmission, redemption
      const r = M.reconDate(s.c); RD = r; EVON = evOn(r);
      const rw = 0.18;
      S(rP, recon, t => 0.45 * h * held(t.rl, 'pres', r, rw)); S(rM, recon, t => (0.9 + 0.3 * (t.dist % 2)) * h * held(t.rl, 'mil', r, rw));
      S(rR, recon, t => 0.7 * h * held(t.rl, 'readm', r, rw)); S(rX, recon, t => 0.45 * h * held(t.rl, 'redeem', r, rw));
      vg.visible = rcw > 0.005;
      if (vg.visible) for (const { v, p } of vpins) p.scale.setScalar(pinU(r, v.when, 0.1, rcw));
      map.flush();
    });
  }

  // ================= 5.11 sharecropping: a year's cycle of credit, crop and debt, three times =================
  {
    const X = ST.crop;
    const gg = asm('farm', root, { title: "La tierra", sub: "aún en su mayoría de los hacendados" });
    part(gg, box(10, 0.2, 6.4, 0.04), { pal: 'base', tone: 'lo', name: "Suelo", pos: [X, -0.1, 0] });
    const cab = asm('cabin', root, { title: "La cabaña del aparcero", sub: "una familia que trabaja la tierra del propietario a cambio de una parte de la cosecha" });
    house(cab, { w: 0.9, d: 0.7, h: 0.55, name: "Cabina" }).position.set(X - 3.6, 0, 1.6);
    const fam = [0, 1, 2].map(i => { const p = pawn(cab, { pal: 'paper', s: i === 2 ? 0.75 : 1, name: "Familia aparcera" }); p.position.set(X - 3.0 + i * 0.32, 0, 2.3); p.traverse(o => { if (o.userData) o.userData.home = null; }); return p; });
    const lg = asm('landlord', root, { title: "El propietario", sub: "es dueño de la tierra; se queda con la mitad de la cosecha" });
    house(lg, { w: 1.9, d: 1.3, h: 1.0, roof: 'dark', name: "Casa del propietario" }).position.set(X + 3.4, 0, -1.7);
    const sg = asm('store', root, { title: "La tienda del comerciante", sub: "suministros a crédito, con un gravamen sobre la cosecha" });
    house(sg, { w: 1.3, d: 0.9, h: 0.7, roof: 'base', name: "Tienda" }).position.set(X + 3.6, 0, 1.9);
    const fd = asm('field', root, { title: "El campo de algodón", sub: "un solo cultivo comercial, sembrado año tras año" });
    const stems = swarm(fd, cyl(0.03, 1, 6), 120, { pal: 'dark', tone: 'faint', name: "Plantas de algodón", o: [X, 0, 0], r: 5 });
    const bolls = swarm(fd, new THREE.SphereGeometry(0.09, 10, 8), 120, { pal: 'paper', tone: 'lo', name: "Capullos de algodón", o: [X, 0, 0], r: 5 });
    const plants = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 10; j++) plants.push([X - 2.6 + i * 0.4, -1.9 + j * 0.42 + (i % 2) * 0.1]);
    const sk = asm('credit', root, { title: "Crédito", sub: "alimentos, semillas y herramientas, a precios de crédito" });
    const sacks = [0, 1, 2].map(() => { const m = part(sk, box(0.3, 0.3, 0.3, 0.06), { pal: 'red', tone: 'mid', name: "Suministros a crédito" }); m.userData.home = null; return m; });
    const bl = asm('bales', root, { title: "El cultivo", sub: `${M.CROP.bales} pacas: la mitad para el propietario, la mitad a cuenta de la deuda` });
    const bales = Array.from({ length: M.CROP.bales }, () => { const m = part(bl, box(0.42, 0.32, 0.3, 0.05), { pal: 'blue', tone: 'mid', name: "Paca de algodón" }); m.userData.home = null; return m; });
    // the ledger: what is still owed at each year's end
    const lb = asm('ledger', root, { title: "El libro de cuentas", sub: "lo que la familia aún debe después de ajustar cuentas" });
    const LB = graphBoard(lb, { at: [X - 2.0, 0.6, -3.6], x: [0, 3.4], y: [0, 100], unit: [1.2, 0.03], grid: [0, 25], ticks: [10, 25] });
    const owe = bars(LB, lb, 3, { pal: 'red', name: "Aún se debe", depth: 0.14, opacity: 1 });
    labels.push(...LB.tickLabels({ xName: ' ', yName: "deuda ($)", xTicks: false }));
    [0, 1, 2].forEach(i => labels.push(mark(`year ${i + 1}`, () => LB.P(i + 0.62, -12), 'tick')));
    labels.push(mark('cabin', () => V(X - 3.6, 1.3, 1.6)), mark('landlord', () => V(X + 3.4, 2.1, -1.7)), mark('store', () => V(X + 3.6, 1.5, 1.9)), mark('cotton', () => V(X + 2.2, 0.5, -0.6), 'tick'));
    const HOME = V(X - 2.8, 0, 1.4), LAND = V(X + 2.6, 0, -1.2), STORE = V(X + 2.8, 0, 1.6), GIN = V(X - 1.2, 0, 1.6);
    let CU = 0;
    let OWE = 0;   // what the family owes now, counted up as credit is taken and down at settling
    labels.push({ cls: 'vec red', html: '', at: () => V(X - 3.6, 2.0, 1.6), text: () => `debe $${Math.round(OWE)}` });
    const FIELD = [V(X - 1.9, 0, -0.9), V(X - 0.5, 0, 0.2), V(X + 0.9, 0, -0.5)];
    ups.push(s => {
      const u = M.cropU(s.c), y = M.cropYear(s.c), ph = M.cropPhase(s.c), fade = ends(u, 0.04); CU = u;
      OWE = M.owedDuring(y, ph) * (1 - smooth(0.96, 1, u));
      // spring: sacks carried from store to cabin in a hop, shrinking in through the door
      sacks.forEach((m, i) => { const a = 0.02 + i * 0.05, w = smooth(a, a + 0.18, ph), k = smooth(a - 0.02, a + 0.01, ph) * (1 - smooth(a + 0.17, a + 0.22, ph));
        m.visible = k > 0.01; m.scale.setScalar(Math.max(1e-3, k)); m.position.copy(STORE).lerp(HOME, w).add(V(0, 0.15 + 0.4 * Math.sin(Math.PI * w), (i - 1) * 0.3)); });
      // the family walks out to the field for the season, works along the rows, and comes home after the picking
      fam.forEach((p, i) => { const o = smooth(0.24 + 0.02 * i, 0.32 + 0.02 * i, ph) * (1 - smooth(0.6 + 0.02 * i, 0.68 + 0.02 * i, ph)), sway = Math.sin(TAU * (ph * 6 + i / 3));
        p.position.set(X - 3.0 + i * 0.32, 0, 2.3).lerp(FIELD[i], o); p.position.x += 0.4 * sway * o; p.position.y = 0.05 * Math.abs(Math.sin(TAU * ph * 24)) * o * (1 - o) * 4; });
      // summer: plants grow; fall: bolls open, then are picked
      const grow = smooth(0.08, 0.45, ph) * (1 - smooth(0.55, 0.62, ph)), boll = smooth(0.42, 0.52, ph) * (1 - smooth(0.55, 0.62, ph));
      stems.begin(); bolls.begin();
      for (const [x, z] of plants) { const hh = 0.65 * grow; stems.put(x, hh / 2, z, 1, Math.max(hh, 1e-3)); bolls.put(x, hh + 0.04, z, boll * fade); }
      stems.end(); bolls.end();
      // the bales: made at the gin, half carted to the landlord, half to the store
      bales.forEach((m, i) => {
        const made = smooth(0.56 + i * 0.015, 0.62 + i * 0.015, ph), toL = i < M.CROP.bales * M.CROP.share;
        const w = toL ? smooth(0.7, 0.82, ph) : smooth(0.82, 0.94, ph), dest = toL ? LAND : STORE;
        const k = made * (1 - smooth(0.95, 0.99, ph)); m.visible = k > 0.01;
        m.position.copy(GIN).add(V((i % 3) * 0.48, 0.16 + Math.floor(i / 3) * 0.33, 0)).lerp(dest.clone().add(V((i % 3) * 0.45 - 0.45, 0.16 + Math.floor(i / 3) * 0.33, 0)), w);
        m.position.y += 0.35 * Math.sin(Math.PI * w);   // carted over in an arc
        m.scale.setScalar(Math.max(1e-3, k));
      });
      // the ledger: a bar per finished year
      // the ledger: a bar per year, rising as that year's settling up comes out short
      owe.set([0, 1, 2].map(i => { const g = i < y ? 1 : i > y ? 0 : smooth(0.86, 0.96, ph); return [i + 0.25, i + 1.0, Math.max(0.01, M.owedAfter(i + 1) * g * fade)]; }));
    });
  }

  // ================= 5.12 the period on one strip: three rows of events, a cursor running 1844–1877 =================
  {
    const X = ST.tl, ROWZ = [-1.2, -3.0, -4.8], TW = 18;
    const tg = asm('timeline', root, { title: "Periodo 5, 1844–1877", sub: "tres ejes de una misma historia" });
    const tl = timeline(tg, { at: [X, 0, 0], from: M.TL.from, to: M.TL.to, width: TW, step: 1, label: 5 });
    labels.push(...tl.tickLabels());
    // the three spans fill in behind the cursor
    const spans = [[T.warDeclared, T.guadalupe, 'red', "Guerra México–Estados Unidos"], [T.sumter, T.appomattox, 'blue', "Guerra Civil"], [T.appomattox, T.troopsOut, 'dark', "Reconstrucción"]]
      .map(([a, b, pal, name]) => { const m = tl.span(a, b, { pal, name, row: 0 }); m.userData.home = null; return { a, b, m, x0: tl.X(a).x, L: tl.X(b).x - tl.X(a).x }; });
    labels.push(mark("Guerra con México", () => tl.X(1846.4).add(V(0.6, 0.05, 1.05)), 'tick'), mark("Guerra Civil", () => tl.X(1862.2).add(V(0.6, 0.05, 1.05)), 'tick'), mark("Reconstrucción", () => tl.X(1869.8).add(V(0.6, 0.05, 1.05)), 'tick'));
    const PAL = ['red', 'blue', 'dark'], KEY = ['row0', 'row1', 'row2'];
    const rows = M.ROWS.map((r, i) => asm(KEY[i], root, { title: r[0].toUpperCase() + r.slice(1), sub: ["expansión hacia el Oeste", "la crisis, la guerra y la emancipación", "enmiendas, tribunales y el fin de la Reconstrucción"][i] }));
    ROWZ.forEach((z, i) => { part(rows[i], box(TW + 0.4, 0.04, 0.12, 0.01), { pal: 'board', tone: 'faint', name: M.ROWS[i], pos: [X, 0.02, z] }); labels.push(mark(M.ROWS[i].split(' ')[0], () => V(X - TW / 2 - 0.3, 0.05, ROWZ[i]), 'axis')); });
    const evs = M.EVENTS.map(([t, row, name]) => {
      const g = new THREE.Group(); rows[row].add(g); const p = tl.X(t); g.position.set(p.x, 0, ROWZ[row]);
      const H = 1.1;
      const stem = part(g, cyl(0.025, 1, 8), { pal: 'dark', tone: 'mid', name }), head = part(g, new THREE.SphereGeometry(0.11, 16, 10), { pal: PAL[row], tone: 'hi', name });
      g.children.forEach(c => { c.userData.home = null; });
      return { t, row, name, g, H, stem, head };
    });
    const cg = asm('cursor', root, { title: "El año", sub: "a lo largo del periodo" });
    const cur = part(cg, box(0.06, 1.4, 5.2, 0.02), { pal: 'red', tone: 'hi', name: "Este año", mat: shadeMat('red', { opacity: 0.35 }) }); cur.userData.home = null;
    let TY = M.TL.from;
    // each row labels its two most recent events
    for (const e of evs) labels.push(mark(`${e.name} ${M.yr(e.t)}`, () => { if (TY < e.t) return null; const later = evs.filter(o => o.row === e.row && o.t > e.t && o.t <= TY).length; return later < 1 ? e.g.position.clone().add(V(0.15, e.H + 0.3, 0)) : null; }, 'mark'));
    ups.push(s => {
      const y = M.tlYear(s.c); TY = y;
      cur.position.copy(tl.X(Math.min(y, M.TL.to))).add(V(0, 0.65, -2.7));
      // each event's post grows up out of its strand as the cursor reaches it, and its head swells once on top
      for (const e of evs) { const k = smooth(e.t - 0.1, e.t + 0.35, y), hh = Math.max(1e-3, e.H * k);
        e.g.visible = k > 0.002; e.stem.scale.set(1, hh, 1); e.stem.position.y = hh / 2; e.head.position.y = hh; e.head.scale.setScalar(pinU(y, e.t + 0.3, 0.3)); }
      for (const p of spans) { const f = Math.max(1e-3, clamp01((y - p.a) / (p.b - p.a))); p.m.scale.x = f; p.m.position.x = p.x0 + p.L * f / 2; }
    });
  }

  return { labels, update: (s, look) => { LK = look; for (const f of ups) f(s, look); } };
}
