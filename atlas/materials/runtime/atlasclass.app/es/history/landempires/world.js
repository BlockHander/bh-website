// The figure for Land-based empires, c. 1450–1750: one scene per page along +x, the camera flying between them.
// Colour code. The cover (Afro-Eurasia): red the three Islamic "gunpowder" empires (Ottoman, Safavid, Mughal, each at
// its own height so they part at an inked step), blue the Qing, dark Russia. 3.1 (the Islamic world): red the
// Ottomans, blue the Safavids (and Nader Shah's Iran), dark the Mughals; a battle's army and cannon wear the winner's
// colour. 3.2: red what the state took and made of it (the boys of the levy, the Janissaries, its third of the
// harvest, the Taj Mahal's dome), blue the servants who ran it (the officials, the zamindar). 3.3: red the new
// faiths that broke away (Protestant churches, Shia Iran, the Sikhs), blue the establishments they broke from
// (Catholic Europe, the Sunni empires), dark Orthodox Christianity. 3.4: red the Islamic empires, blue the Qing,
// dark Russia, as on the cover. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { graphBoard, dot, putAt, rod, setRod } from '../kit.js';
import { hexMap, army, pawn, crowd, house } from '../maps-world.js';
import { MAPS } from '../geo-world.js';
import * as M from './model.js';

export const ST = { emp: 0, guns: 60, admin: 110, faith: 150, comp: 200 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const T1 = V();

// where each map sits: a crop is centred on [x, 0, 0] (hexMap's `at` is the whole map's centre), so pages.js can aim at it
export const MAPAT = {
  emp: { key: 'afroeurasia', x: ST.emp, width: 34, crop: [-12, 150, 5, 62] },
  guns: { key: 'islam', x: ST.guns, width: 28 },
  faith: { key: 'afroeurasia', x: ST.faith, width: 41, crop: [-12, 95, 5, 62] },
};
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, cosR, lonC, latC, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k] };
}
// the world point of (lon, lat) on a named map (land top at y = 0.3), for the cameras
export function geo(name, lon, lat, y = 0) { const p = placeOf(name); return [p.at[0] + (lon - p.lonC) * p.cosR * p.k, 0.3 + y, p.at[2] - (lat - p.latC) * p.k]; }
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Tierra" }); };

// each tile's first and last year in a region list (the first region of a group that holds it wins), spread from the seed
function datesOf(map, regions) {
  const start = new Float32Array(map.tiles.length).fill(Infinity), end = new Float32Array(map.tiles.length).fill(Infinity);
  for (const r of regions) {
    const mine = map.tiles.filter(t => start[t.i] === Infinity && (r.near ? map.deg(t, ...r.seed) < r.near : r.where(t)));
    const far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
    for (const t of mine) { const f = map.deg(t, ...r.seed) / far; start[t.i] = r.d0 + (r.d1 - r.d0) * f; if (r.e0 !== undefined) end[t.i] = r.e0 + (r.e1 - r.e0) * f; }
  }
  return { start, end };
}
// a tile's height in a year: in over three years from its start, out over three from its end
const held = (d, i, y) => d.start[i] === Infinity ? 0 : smooth(d.start[i], d.start[i] + 3, y) * (d.end[i] === Infinity ? 1 : 1 - smooth(d.end[i], d.end[i] + 3, y));

// ---------- small solids ----------
// a cannon on its carriage, muzzle toward +x; the barrel is returned so it can recoil
function cannon(g, { pal = 'dark', name = "Cañón", s = 1 } = {}) {
  const barrel = part(g, cyl(0.06 * s, 0.5 * s, 14, 0.075 * s).rotateZ(Math.PI / 2), { pal, tone: 'mid', name, pos: [0, 0.16 * s, 0], ex: [0, 0.3, 0] });
  for (const z of [-0.09, 0.09]) part(g, cyl(0.1 * s, 0.03 * s, 16).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: `${name} (cureña)`, pos: [-0.04 * s, 0.1 * s, z * s] });
  barrel.userData.home = null;
  return barrel;
}
// a domed building with minarets: a palace, a mosque, a tomb
function domed(g, { pal = 'paper', dome = 'base', name = "Palacio", w = 0.8, h = 0.32, minarets = 2 } = {}) {
  part(g, box(w, h, w * 0.75, 0.02), { pal, tone: 'mid', name, pos: [0, h / 2, 0] });
  part(g, cyl(w * 0.24, 0.1, 24), { pal, tone: 'mid', name, pos: [0, h + 0.05, 0] });
  part(g, new THREE.SphereGeometry(w * 0.24, 24, 12, 0, TAU, 0, Math.PI / 2), { pal: dome, tone: 'mid', name: `${name}: cúpula`, pos: [0, h + 0.1, 0], ex: [0, 0.3, 0] });
  for (let i = 0; i < minarets; i++) {
    const x = (minarets === 1 ? 0 : -1 + 2 * i / (minarets - 1)) * (w / 2 + 0.08);
    part(g, cyl(0.03, h * 2.4, 10), { pal: 'paper', tone: 'mid', name: `${name}: minarete`, pos: [x, h * 1.2, w * 0.3], ex: [x * 0.4, 0.2, 0] });
    part(g, new THREE.ConeGeometry(0.045, 0.12, 10), { pal: dome, tone: 'mid', name: `${name}: minarete`, pos: [x, h * 2.4 + 0.06, w * 0.3], ex: [x * 0.4, 0.2, 0] });
  }
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: five land empires across Afro-Eurasia, year by year ----------
  {
    const map = mapOf(root, 'emp');
    const KEY = { ot: 'ottoman', sa: 'safavid', mu: 'mughal', qi: 'qing', ru: 'russia' };
    const lay = Object.keys(M.EMP).map(pow => {
      const dd = datesOf(map, M.RULE.filter(r => r.pow === pow));
      const e = M.EMP[pow];
      return { pow, dd, L: map.layer(asm(KEY[pow], root, { title: e.full, sub: `capital: ${e.capital}` }), { pal: e.pal, name: `dominio ${e.name}`, lift: M.LIFT[pow], where: t => dd.start[t.i] < Infinity }) };
    });
    const cg = asm('capitals', root, { title: "Capitales", sub: "cada una aparece el año en que lo fue" });
    const caps = M.CAPITALS.map(c => ({ c, g: map.pin(cg, c.lon, c.lat, { pal: M.EMP[c.pow].pal, name: `${c.name}, desde ${c.y > 1450 ? c.y : "antes de 1450"}`, s: 1.3 }) }));
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const capU = (c, y) => smooth(c.y - 1, c.y + 3, y) * (c.end ? 1 - smooth(c.end, c.end + 3, y) : 1);
    const NAME = [['ot', 30, 26.5], ['sa', 55, 31], ['mu', 79, 23], ['qi', 108, 33], ['ru', 75, 59.5]];
    labels.push(...NAME.map(([k, lo, la]) => mark(M.EMP[k].name, () => M.rulingNow(year).includes(k) && (k !== 'ru' || year > 1600) ? P(lo, la, 0.7) : null)),
      mark("Moscovia", () => year < 1600 ? P(40, 59, 0.7) : null), mark("China de los Ming", () => year < 1650 ? P(110, 31, 0.5) : null),
      ...caps.map(({ c }) => mark(c.name, () => capU(c, year) > 0.6 ? P(c.lon, c.lat, 1.0).add(V(0, 0, -0.35)) : null)),
      { ...mark('', () => P(64, 12, 0.2), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => {
      year = M.coverYear(s.c);
      for (const { L, dd } of lay) L.set(t => held(dd, t.i, year));
      for (const { c, g } of caps) sc(g, capU(c, year));
      map.flush();
    });
  }

  // ---------- 3.1 the Islamic world: three empires growing, and the gunpowder battles that grew them ----------
  {
    const map = mapOf(root, 'guns'), PAL = { ot: 'red', sa: 'blue', mu: 'dark', na: 'blue' };
    const lay = ['ot', 'sa', 'mu'].map(pow => {
      const dd = datesOf(map, M.RULE.filter(r => r.pow === pow)), e = M.EMP[pow];
      return { dd, L: map.layer(asm(`g_${pow}`, root, { title: e.full, sub: e.faith }), { pal: PAL[pow], name: `dominio ${e.name}`, lift: M.LIFT[pow], where: t => dd.start[t.i] < Infinity }) };
    });
    // each battle: a pin, an army and a cannon in the winner's colour (at Vienna, the Ottomans' red, held at the walls)
    const bat = M.BATTLES.map(b => {
      const pal = PAL[b.win || 'ot'], g = asm(b.key, root, { title: `${b.name}, ${b.y}`, sub: b.win ? `victoria ${b.win === 'na' ? "Nader Shah" : M.EMP[b.win].name} sobre ${b.lose}` : `${b.lose} no logran tomar la ciudad` });
      const o = new THREE.Group(); g.add(o); o.position.copy(map.P(b.lon, b.lat, 0.25));
      const a = army(o, { pal, name: b.win ? `Ejército (${b.win === 'na' ? "Nader Shah" : M.EMP[b.win].name})` : "Sitiadores otomanos", s: 0.9 }); a.position.set(-0.35, 0, 0);
      const cg = new THREE.Group(); o.add(cg); cg.position.set(0.2, 0, 0.1);
      const barrel = cannon(cg, { pal, name: "Cañón", s: 1 });
      if (!b.win) part(o, box(0.12, 0.42, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "Murallas de Viena", pos: [0.75, 0.21, 0] });
      const puff = part(o, new THREE.SphereGeometry(0.1, 14, 10), { pal: 'paper', tone: 'lo', name: "Humo" }); puff.userData.home = null;
      return { b, o, barrel, puff };
    });
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const OFF = { 'const': [0, -0.55], 'chaldiran': [0, -0.55], 'marj': [0, 0.75], 'mohacs': [-1.5, 0.2], 'panipat': [0, -0.55], 'vienna': [-1.3, -0.3], 'karnal': [0, 0.75] };
    labels.push(mark("Otomano", () => P(30, 26.5, 0.7)), mark("Safávida", () => year >= 1503 && year < 1736 ? P(54, 32.5, 0.7) : null), mark("Mogol", () => year >= 1530 ? P(78, 23, 0.7) : null),
      ...bat.map(({ b }) => mark(`${b.name} ${b.y}`, () => year >= b.y + 1 ? P(b.lon, b.lat, 0.9).add(V(OFF[b.key][0], 0, OFF[b.key][1])) : null)),
      { ...mark('', () => P(62, 14, 0.2), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => {
      year = M.gunYear(s.c);
      for (const { L, dd } of lay) L.set(t => held(dd, t.i, year));
      bat.forEach(({ b, o, barrel, puff }, j) => {
        sc(o, smooth(b.y - 2, b.y + 2, year));
        // the gun fires every few seconds (each battle on its own beat): a kick back, a puff of smoke that swells and goes
        const f = frac(s.c / M.GUNS.recoil + j * 0.37);
        barrel.position.x = -0.08 * smooth(0, 0.04, f) * (1 - smooth(0.04, 0.4, f));
        puff.position.set(0.55 + 0.4 * f, 0.2 + 0.25 * f, 0.1); sc(puff, o.visible ? 1.6 * smooth(0, 0.05, f) * (1 - smooth(0.2, 0.5, f)) : 0);
      });
      map.flush();
    });
  }

  // ---------- 3.2 administration: the devshirme (back row), the harvest's third and a monument (front row) ----------
  {
    const X = ST.admin, BZ = -2.2, FZ = 2.3;
    part(root, box(13.4, 0.12, 9.6, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    // the levy: a Balkan Christian village, the road to the palace school, out as Janissaries or officials
    const VX = X - 5.3, PX = X - 1.9, JX = X + 1.7, OX = X + 1.7;
    const dg = asm('devshirme', root, { title: "La devshirme", sub: "una leva de niños cristianos, sobre todo de los Balcanes" });
    for (const [x, z] of [[-0.5, -0.6], [0.4, -0.7], [-0.6, 0.5]]) house(dg, { name: "Casas de la aldea", w: 0.55, d: 0.45, h: 0.35 }).position.set(VX + x, 0, BZ + z);
    { const ch = new THREE.Group(); dg.add(ch); ch.position.set(VX + 0.5, 0, BZ + 0.45); domed(ch, { name: "Iglesia de la aldea", w: 0.5, h: 0.4, minarets: 0 }); }
    const pg = asm('palace', root, { title: "La escuela del palacio", sub: "Topkapı, Estambul: convertidos, educados y clasificados" });
    { const g = new THREE.Group(); pg.add(g); g.position.set(PX, 0, BZ); domed(g, { name: "Escuela del palacio (Topkapı)", w: 1.3, h: 0.5, minarets: 2 }); }
    const jg = asm('janissaries', root, { title: "Los jenízaros", sub: "la infantería asalariada del sultán, armada con armas de fuego" });
    const corps = army(jg, { pal: 'red', name: "Cuerpo de jenízaros", s: 1.6 }); corps.position.set(JX + 0.9, 0, BZ + 1.2);
    const og = asm('officials', root, { title: "Los funcionarios", sub: "gobernadores, generales, grandes visires" });
    part(og, box(1.4, 0.12, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "El diván (consejo)", pos: [OX + 0.9, 0.06, BZ - 1.2] });
    for (const x of [0.35, 0.9, 1.45]) pawn(og, { pal: 'blue', name: "Funcionarios del diván", s: 1.4 }).position.set(OX + x, 0.12, BZ - 1.2);
    const boys = crowd(dg, M.ADMIN.boys, { pal: 'paper', tone: 'mid', name: "Niños reclutados en la leva", o: [X - 3.5, 0, BZ], r: 5 });
    const men = { red: crowd(jg, M.ADMIN.boys, { pal: 'red', tone: 'mid', name: "Jenízaros", o: [X + 1, 0, BZ], r: 5 }), blue: crowd(og, M.ADMIN.boys, { pal: 'blue', tone: 'mid', name: "Funcionarios", o: [X + 1, 0, BZ], r: 5 }) };
    const A0 = V(VX + 0.6, 0, BZ), A1 = V(PX - 0.7, 0, BZ), B0 = V(PX + 0.7, 0, BZ), JT = V(JX + 0.1, 0, BZ + 1.0), OT = V(OX - 0.1, 0, BZ - 1.0);
    // the harvest: three sacks; the state's third is carried by the zamindar to the treasury
    const FX = X - 4.0, ZX = X - 1.4, TX = X + 0.4;
    const fg = asm('field', root, { title: "La cosecha de los campesinos", sub: "India mogol: la cosecha, evaluada por acre" });
    part(fg, box(2.0, 0.05, 1.8, 0.01), { pal: 'base', tone: 'mid', name: "Campos", pos: [FX, 0.025, FZ + 0.4] });
    for (let k = 0; k < 6; k++) part(fg, box(1.8, 0.04, 0.06, 0.01), { pal: 'paper', tone: 'lo', name: "Surcos", pos: [FX, 0.06, FZ - 0.3 + 0.28 * k] });
    for (const [x, z] of [[-0.6, 1.0], [0.5, 1.1]]) pawn(fg, { pal: 'paper', name: "Campesinos agricultores", s: 1.4 }).position.set(FX + x, 0.05, FZ + z);
    const sackGeo = cyl(0.17, 0.4, 16, 0.12);
    for (const dx of [-0.45, 0]) part(fg, sackGeo, { pal: 'paper', tone: 'mid', name: "Los dos tercios que se quedan los campesinos", pos: [FX + dx + 0.3, 0.25, FZ - 0.9] });
    const zg = asm('zamindar', root, { title: "El zamindar", sub: "un terrateniente local que cobraba el impuesto y se quedaba con una parte" });
    { const h = house(zg, { pal: 'blue', roof: 'blue', name: "Casa del zamindar", w: 0.7, d: 0.55, h: 0.42 }); h.position.set(ZX, 0, FZ - 0.4); pawn(zg, { pal: 'blue', name: "Zamindar", s: 1.5 }).position.set(ZX, 0, FZ + 0.45); }
    const tg = asm('treasury', root, { title: "La tesorería imperial", sub: "el impuesto sobre la tierra pagaba al ejército y a la corte" });
    part(tg, box(0.9, 0.6, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: "Tesorería", pos: [TX, 0.3, FZ - 0.4] });
    part(tg, box(0.96, 0.08, 0.76, 0.02), { pal: 'paper', tone: 'mid', name: "Tesorería", pos: [TX, 0.64, FZ - 0.4] });
    const sack = part(tg, sackGeo, { pal: 'red', tone: 'hi', name: "El tercio del estado" }); sack.userData.home = null;
    const S0 = V(FX + 0.75, 0.25, FZ - 0.9), S1 = V(ZX, 0.25, FZ + 0.2), S2 = V(TX, 0.88, FZ - 0.4);
    // the Taj Mahal: built up tier by tier each run, 1632 to about 1653
    const MX = X + 3.6, MZ = FZ - 0.2, mg = asm('taj', root, { title: "El Taj Mahal, Agra", sub: `Tumba de Mumtaz Mahal construida por Shah Jahan, ${M.TAJ.from}–c. ${M.TAJ.to}` });
    const plinth = part(mg, box(2.2, 0.2, 2.2, 0.02), { pal: 'paper', tone: 'mid', name: "Pedestal", pos: [MX, 0.1, MZ] });
    const body = part(mg, box(1.2, 0.7, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "Tumba", pos: [MX, 0.55, MZ], ex: [0, 0.2, 0] });
    const drum = part(mg, cyl(0.36, 0.22, 28), { pal: 'paper', tone: 'mid', name: "Tambor", pos: [MX, 1.01, MZ], ex: [0, 0.4, 0] });
    const dome = part(mg, new THREE.SphereGeometry(0.42, 28, 16, 0, TAU, 0, Math.PI / 2).scale(1, 1.25, 1), { pal: 'red', tone: 'mid', name: "Cúpula", pos: [MX, 1.12, MZ], ex: [0, 0.6, 0] });
    const mins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => part(mg, cyl(0.06, 1.3, 12), { pal: 'paper', tone: 'mid', name: "Minaretes", pos: [MX + a * 0.95, 0.85, MZ + b * 0.95], ex: [a * 0.4, 0, b * 0.4] }));
    const tiers = [[plinth, M.TAJ.from, M.TAJ.from + 3], [body, M.TAJ.from + 2, M.TAJ.from + 10], [drum, M.TAJ.from + 9, M.TAJ.from + 12], [dome, M.TAJ.from + 11, M.TAJ.from + 15], ...mins.map(m => [m, M.TAJ.from + 14, M.TAJ.from + 19])];
    tiers.forEach(([m]) => { m.userData.home = null; m.userData.y0 = m.position.y; });
    let c0 = 0;
    labels.push(mark("Aldea de los Balcanes", () => V(VX, 0.9, BZ - 1.3)), mark("escuela del palacio", () => V(PX, 1.75, BZ - 0.7)), mark("Jenízaros", () => V(JX + 0.9, 1.3, BZ + 1.9)), mark('officials', () => V(OX + 0.9, 0.9, BZ - 1.9)),
      mark("la cosecha", () => V(FX, 0.8, FZ - 1.5)), mark('zamindar', () => V(ZX, 1.1, FZ - 1.1)), mark('treasury', () => V(TX, 1.2, FZ - 1.1)), mark('one-third', () => { const u = frac(3 * c0 / M.ADMIN.run); return u > 0.12 && u < 0.85 ? sack.position.clone().add(V(0, 0.5, 0)) : null; }),
      mark("Taj Mahal", () => V(MX, 2.4, MZ - 0.6)), { ...mark('', () => V(MX, 0.2, MZ + 1.6), 'board'), text: () => `${Math.round(M.tajYear(c0))}` });
    ups.push(s => {
      c0 = s.c;
      // six boys walk to the palace; each comes out grown, the even ones to the Janissaries, the odd ones to the divan
      boys.begin(); men.red.begin(); men.blue.begin();
      for (let k = 0; k < M.ADMIN.boys; k++) {
        const u = M.boyU(s.c, k), bob = 0.02 * Math.abs(Math.sin(TAU * 8 * u));
        if (u < 0.45) { T1.copy(A0).lerp(A1, smooth(0, 0.45, u)); boys.put(T1.x, bob, T1.z + 0.15 * Math.sin(TAU * k / 6), 0.85 * ends(u / 0.45, 0.1)); }
        else if (u > 0.55) { T1.copy(B0).lerp(k % 2 ? OT : JT, smooth(0.55, 0.95, u)); (k % 2 ? men.blue : men.red).put(T1.x, bob, T1.z, 1.35 * ends((u - 0.55) / 0.45, 0.1)); }
      }
      boys.end(); men.red.end(); men.blue.end();
      // the state's third: up from the heap, over to the zamindar, on to the treasury, and gone into it
      const v = frac(3 * s.c / M.ADMIN.run);
      if (v < 0.5) sack.position.copy(S0).lerp(S1, smooth(0.12, 0.45, v)); else sack.position.copy(S1).lerp(S2, smooth(0.5, 0.82, v));
      sack.position.y += 0.6 * Math.sin(Math.PI * (v < 0.5 ? smooth(0.12, 0.45, v) : smooth(0.5, 0.82, v)));
      sc(sack, smooth(0, 0.08, v) * (1 - smooth(0.84, 0.94, v)));
      // the monument rises: each tier grows up out of the one below
      const y = M.tajYear(s.c);
      for (const [m, a, b] of tiers) { const k = smooth(a, b, y); m.visible = k > 1e-3; m.scale.set(1, Math.max(k, 1e-3), 1); m.position.y = m.userData.y0 * (m === plinth ? k : 1); }
    });
  }

  // ---------- 3.3 belief systems: the faith of each ruling state, 1490–1650 ----------
  {
    const map = mapOf(root, 'faith'), PAL = { new: 'red', old: 'blue', orth: 'dark' };
    const LIFTF = { protestant: 0.2, catholic: 0.1, shia: 0.22, sunni: 0.1, sikh: 0.34, orthodox: 0.1 };
    const TITLE = { protestant: "Iglesias protestantes", catholic: "La Iglesia católica", shia: "Islam chiita", sunni: "Islam suní", sikh: "Sijismo", orthodox: "Cristianismo ortodoxo" };
    const SUB = { protestant: "establecidas región por región desde 1517", catholic: "Roma; renovada en Trento, 1545–1563", shia: "religión oficial del Irán safávida desde 1501", sunni: "la fe de los gobernantes otomanos y mogoles", sikh: "la enseñanza del gurú Nanak, en el Punyab", orthodox: "Rusia; cristianos bajo dominio otomano" };
    const dd = {}; for (const k of Object.keys(M.CREEDS)) dd[k] = datesOf(map, M.FAITHS.filter(r => r.creed === k));
    // a Catholic tile goes over when its Protestant date comes
    for (let i = 0; i < map.tiles.length; i++) if (dd.protestant.start[i] < Infinity && dd.catholic.start[i] < Infinity) dd.catholic.end[i] = dd.protestant.start[i] - 2;
    const lay = Object.keys(M.CREEDS).map(k => ({ k, L: map.layer(asm(k, root, { title: TITLE[k], sub: SUB[k] }), { pal: PAL[M.CREEDS[k].side], name: M.CREEDS[k].name, lift: LIFTF[k], inset: k === 'sikh' ? 0.6 : 1, where: t => dd[k].start[t.i] < Infinity }) }));
    const sg = asm('sites', root, { title: "Lugares de la época", sub: "cada una aparece el año que indica la página" });
    const PAL2 = { protestant: 'red', shia: 'red', sikh: 'red', catholic: 'blue', sunni: 'blue', orthodox: 'dark' };
    const pins = M.SITES.map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: PAL2[p.creed], name: `${p.name}${p.y > 1450 ? `, ${p.y}` : ''}`, s: 1.3 }) }));
    let year = M.FAITH.from;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const NM = [["Católico", -3.5, 40, () => true], ["Protestante", 16, 60.5, () => year > 1530], ["Ortodoxos", 44, 58, () => true], ["Sunitas", 28, 29, () => true], ["Chiitas", 55, 31, () => year > 1505], ["Sijs", 70, 34.5, () => year > 1520], ["Sunitas", 79, 24, () => true]];
    const OFF = { 'wittenberg': [0, -0.5], 'london': [-1.2, 0], 'geneva': [-1.1, 0.2], 'trent': [0.6, 0.4], 'rome': [0.6, 0.4], 'istanbul': [0, -0.5], 'tabriz': [0, -0.5], 'fatehpur-sikri': [0, 0.55], 'amritsar': [-1.2, 0] };
    labels.push(...NM.map(([h, lo, la, on]) => mark(h, () => on() ? P(lo, la) : null)),
      ...pins.map(({ p }) => mark(p.y > 1450 ? `${p.name} ${p.y}` : p.name, () => year >= p.y + 1 ? P(p.lon, p.lat, 1.0).add(V(...[OFF[p.key][0], 0, OFF[p.key][1]])) : null, 'axis')),
      { ...mark('', () => P(62, 14, 0.2), 'board'), text: () => `${Math.round(year)}` });
    ups.push(s => {
      year = M.faithYear(s.c);
      for (const { k, L } of lay) L.set(t => held(dd[k], t.i, year));
      for (const { p, g } of pins) sc(g, smooth(p.y - 1, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 3.4 comparison: each empire's years on one chart, and its greatest size on another ----------
  {
    const X = ST.comp, KEYS = ['ot', 'sa', 'mu', 'qi', 'ru'];
    // the strip of years above, the sizes below
    const ux = 0.03, Bd = graphBoard(root, { at: [X - 4.2 - 1450 * ux, 4.5, 0], x: [1450, 1750], y: [0, 5], unit: [ux, 0.62], grid: [50, 0], ticks: [50, 1], axes: false });
    const Ba = graphBoard(root, { at: [X - 2.7, 0, 0], x: [0, 5], y: [0, 18], unit: [1.2, 0.172], grid: [0, 2], ticks: [1, 4] });
    const gs = {}, spans = [], barsA = [];
    KEYS.forEach((k, i) => {
      const e = M.EMP[k], sp = M.SPANS.find(r => r.pow === k), ar = M.AREA.find(r => r.pow === k);
      const g = gs[k] = asm(`c_${k}`, root, { title: e.full, sub: sp.name });
      const row = 4.5 - i, m = part(g, box(1, 0.36, 0.16, 0.02), { pal: e.pal, tone: 'mid', name: sp.name }); m.userData.home = null;
      spans.push({ k, sp, row, m });
      const b = part(g, box(0.6, 1, 0.2, 0.02), { pal: e.pal, tone: 'mid', name: `Mayor extensión: ${ar.km2} millones de km² (${ar.y})` }); b.userData.home = null;
      barsA.push({ k, ar, b, x: i + 0.5 });
      if (ar.range) { const r = rod(g, { r: 0.025, pal: 'ink', name: `Estimaciones para ${ar.y}: ${ar.range[0]}–${ar.range[1]} millones de km²` }); r.userData.home = null; setRod(r, Ba.P(i + 0.5, ar.range[0], 0.25), Ba.P(i + 0.5, ar.range[1], 0.25)); for (const v of ar.range) putAt(Ba, part(g, box(0.22, 0.03, 0.03, 0.01), { pal: 'ink', tone: 'hi', name: "Rango de estimaciones" }), i + 0.5, v, 0.25); }
    });
    // the events of each row, as dots on its bar
    const evs = M.EVENTS.map(e => { const d = dot(gs[e.pow], { r: 0.07, pal: 'ink', name: `${e.y}: ${e.text}` }); d.userData.home = null; putAt(Bd, d, e.y, 4.5 - KEYS.indexOf(e.pow), 0.17); return { e, d }; });
    const cur = part(root, box(0.04, 1, 0.04, 0.01), { pal: 'ink', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = M.COMP.from, c0 = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: '' }).filter(l => !/^[0-5]$/.test(l.html) && l.html !== '<i></i>'),
      ...KEYS.map((k, i) => mark(M.EMP[k].name, () => Bd.P(1450, 4.5 - i, 0.1).add(V(-0.85, 0, 0)), 'axis')),
      ...Ba.tickLabels({ xName: '', yName: "millones de km²", xTicks: false }).filter(l => l.html !== '<i></i>'),
      ...barsA.map(({ k, x }) => mark(M.EMP[k].name, () => Ba.P(x, 0, 0.1).add(V(0, -0.25, 0)), 'axis')),
      ...barsA.map(({ ar, x }) => ({ ...mark('', () => M.barU(c0, KEYS.indexOf(ar.pow)) > 0.95 ? Ba.P(x, ar.range ? ar.range[1] : ar.km2, 0.2).add(V(0, 0.3, 0)) : null, 'board'), text: () => `${ar.range ? ar.range.join('–') : ar.km2} (${ar.y})` })),
      { ...mark('', () => Bd.P(yr, 5.05, 0.1), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      c0 = s.c; yr = M.compYear(s.c);
      for (const { sp, row, m } of spans) {
        const a = Math.max(sp.a, M.COMP.from), b = Math.min(sp.b, yr), w = b - a;
        m.visible = w > 0.5; if (!m.visible) continue;
        m.scale.x = w * ux; m.position.copy(Bd.P((a + b) / 2, row, 0.09));
      }
      for (const { e, d } of evs) sc(d, smooth(e.y - 1, e.y + 2, yr));
      cur.scale.y = 3.4; cur.position.copy(Bd.P(yr, 2.5, 0.2));
      barsA.forEach(({ ar, b, x }, i) => { const h = ar.km2 * M.barU(s.c, i); b.visible = h > 0.01; b.scale.y = Math.max(h * 0.172, 1e-3); b.position.copy(Ba.P(x, h / 2, 0.12)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
