// The figure for the Age of Reformation, c. 1450–1648: one scene per page along +x, the camera flying between them.
// Colour code. The cover (Europe, 1500–1648): red the Protestant churches (scattered tiles where they were a minority or
// a nobility), blue the Catholic Church, dark the lands outside Western Christendom (Orthodox, and Muslim at its own
// height). 2.1 (Europe, 1480–1560): red the Habsburg lands of Charles V, blue France, dark the Ottoman Empire.
// 2.2: blue the Church's sale of indulgences, red Luther's challenge (the theses, the press's pamphlets, the German
// Bible). 2.3: red the Reformed (Calvinist) churches, blue the Lutheran, dark the Church of England; ink pins the
// Anabaptists. 2.4: blue the Habsburg lands and the Catholic side's armies, red the Dutch Republic and the armies of the
// side against the Habsburgs (Protestant princes, Sweden, England, and Catholic France), dark the Ottomans. 2.5: blue
// the Church's people (the bishops at Trent, the Jesuits), red what the council made (its decrees, the Index). 2.6: blue
// the privileged estates and the town's festivities, red its discipline (the council, the stocks, the witch-trial peak).
// 2.7: blue Mannerism, red the Baroque. 2.8: red the religious causes and effects, blue the political and economic.
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { hexMap, army, pawn, crowd, house, ship, timeline } from '../maps-europe.js';
import { MAPS } from '../geo-europe.js';
import * as M from './model.js';

export const ST = { conf: 0, ctx: 50, luther: 95, branch: 135, wars: 185, trent: 230, soc: 265, art: 300, cause: 335 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const T1 = V(), T2 = V();

// where each map sits: a crop is centred on [x, 0, 0] (hexMap's `at` is the whole map's centre), so pages.js can aim at it
export const MAPAT = {
  conf: { key: 'europe', x: ST.conf, width: 30, crop: [-12, 44, 34, 64] },
  ctx: { key: 'europe', x: ST.ctx, width: 30, crop: [-12, 46, 33, 64] },
  branch: { key: 'europe', x: ST.branch, width: 30, crop: [-12, 34, 40, 64] },
  wars: { key: 'europe', x: ST.wars, width: 30, crop: [-12, 40, 34, 62] },
};
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, cosR, lonC, latC, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k] };
}
// the world point of (lon, lat) on a named map (land top at y = 0.3), for the cameras
export function geo(name, lon, lat, y = 0) { const p = placeOf(name); return [p.at[0] + (lon - p.lonC) * p.cosR * p.k, 0.3 + y, p.at[2] - (lat - p.latC) * p.k]; }
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "Tierra" }); };

// each tile's first and last year in a region list (the first region that holds it wins), spread from the seed; reg: which region
function datesOf(map, regions) {
  const n = map.tiles.length, start = new Float32Array(n).fill(Infinity), end = new Float32Array(n).fill(Infinity), reg = new Int16Array(n).fill(-1);
  regions.forEach((r, ri) => {
    const mine = map.tiles.filter(t => start[t.i] === Infinity && r.where(t));
    const far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
    for (const t of mine) { const f = map.deg(t, ...r.seed) / far; start[t.i] = r.d0 + (r.d1 - r.d0) * f; reg[t.i] = ri; if (r.e0 !== undefined) end[t.i] = r.e0 + (r.e1 - r.e0) * f; }
  });
  return { start, end, reg };
}
// a tile's height in a year: in over three years from its start, out over three from its end
const held = (d, i, y) => d.start[i] === Infinity ? 0 : smooth(d.start[i], d.start[i] + 3, y) * (d.end[i] === Infinity ? 1 : 1 - smooth(d.end[i], d.end[i] + 3, y));
const yearBoard = (P, lon, lat, get) => ({ ...mark('', () => P(lon, lat, 0.2), 'board'), text: () => `${Math.round(get())}` });

// a map of faiths or powers: one assembly per key, a layer for its solid lands and one (inset, higher) for its mixed ones
function layered(root, asm, map, regions, keyOf, KEYS, { pal, lift, title, sub, id = k => k }) {
  return KEYS.map(k => {
    const rs = regions.filter(r => keyOf(r) === k), dd = datesOf(map, rs), g = asm(id(k), root, { title: title(k), sub: sub(k) });
    const mine = mix => t => dd.reg[t.i] >= 0 && !!rs[dd.reg[t.i]].mixed === mix;
    const solid = map.layer(g, { pal: pal[k], name: title(k), lift: lift[k], where: mine(false) });
    const mixed = rs.some(r => r.mixed) ? map.layer(g, { pal: pal[k], name: `${title(k)} (minorías)`, lift: lift[k] + 0.16, inset: 0.62, where: mine(true) }) : null;
    return { k, dd, solid, mixed, set(y, f = () => 1) { solid.set(t => held(dd, t.i, y) * f(t)); if (mixed) mixed.set(t => held(dd, t.i, y)); } };
  });
}

// ---------- small solids ----------
// a church: nave, a west tower and its spire, facing +x
function church(g, { pal = 'paper', name = "Iglesia", s = 1 } = {}) {
  house(g, { pal, name, w: 1.1 * s, d: 0.6 * s, h: 0.5 * s });
  part(g, box(0.36 * s, 1.1 * s, 0.36 * s, 0.02), { pal, tone: 'mid', name: `${name}: torre`, pos: [-0.62 * s, 0.55 * s, 0] });
  part(g, new THREE.ConeGeometry(0.26 * s, 0.6 * s, 4).rotateY(Math.PI / 4), { pal: 'base', tone: 'mid', name: `${name}: aguja`, pos: [-0.62 * s, 1.4 * s, 0], ex: [0, 0.4, 0] });
  return g;
}
// a standing figure on a plinth (torso, head, legs), for the art scene; returns the parts that move
function figure(g, { pal = 'paper', name = "Figura" } = {}) {
  const body = new THREE.Group(); g.add(body);
  const legs = part(body, cyl(0.14, 0.9, 20, 0.11), { pal, tone: 'mid', name: `${name}: piernas`, pos: [0, 0.45, 0] });
  const torso = part(body, cyl(0.2, 0.7, 20, 0.15), { pal, tone: 'mid', name: `${name}: torso`, pos: [0, 1.25, 0] });
  const head = part(body, new THREE.SphereGeometry(0.15, 20, 14), { pal, tone: 'mid', name: `${name}: cabeza`, pos: [0, 1.78, 0], ex: [0, 0.3, 0] });
  for (const m of [legs, torso, head]) m.userData.home = null;
  return { body, legs, torso, head };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the faiths of Europe, 1500–1648 ----------
  {
    const map = mapOf(root, 'conf'), KEYS = ['prot', 'cath', 'orth', 'islam'];
    const PAL = { prot: 'red', cath: 'blue', orth: 'dark', islam: 'dark' }, LIFT = { prot: 0.22, cath: 0.1, orth: 0.08, islam: 0.18 };
    const lay = layered(root, asm, map, M.FAITHS, r => r.creed, KEYS, { pal: PAL, lift: LIFT, title: k => M.CREEDS[k].title, sub: k => M.CREEDS[k].sub });
    // a Catholic tile gives way where a whole land turned Protestant (and comes back where the Catholic Reformation won it back)
    const prot = M.FAITHS.filter(r => r.creed === 'prot'), pd = datesOf(map, prot);
    const solidProt = i => pd.reg[i] >= 0 && !prot[pd.reg[i]].mixed;
    const sg = asm('sites', root, { title: "Lugares de la Reforma", sub: "cada uno surge en el año que indican las páginas" });
    const pins = M.CONF_SITES.map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: p.creed === 'prot' ? 'red' : 'blue', name: `${p.name}${p.y > 1450 ? `, ${p.y}` : ''}`, s: 1.2 }) }));
    let year = M.CONF.from;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const OFF = { rome: [0.9, 0.3], wittenberg: [0.4, -0.5], zurich: [0.9, -0.15], geneva: [-1.1, 0.25], trent: [0.8, 0.3], augsburg: [0.9, -0.2], munster: [-1.1, -0.2] };
    labels.push(mark("Católico", () => P(-4.5, 40)), mark("Católico", () => P(19.5, 51.2)), mark("Protestante", () => year > 1532 ? P(15.5, 61.5) : null), mark("Ortodoxos", () => P(36, 55)), mark("Otomano", () => P(33, 39.2)),
      ...pins.map(({ p }) => mark(p.y > 1450 ? `${p.name} ${p.y}` : p.name, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null, 'axis')),
      yearBoard(P, -8, 36, () => year));
    ups.push(s => {
      year = M.confYear(s.c);
      for (const L of lay) L.set(year, L.k === 'cath' ? t => solidProt(t.i) ? 1 - held(pd, t.i, year) : 1 : undefined);
      for (const { p, g } of pins) sc(g, smooth(p.y - 1, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 2.1 Europe, 1480–1560: Charles V's inheritance between France and the Ottomans ----------
  {
    const map = mapOf(root, 'ctx'), KEYS = ['hab', 'fra', 'ott'];
    const lay = layered(root, asm, map, M.RULE, r => r.pow, KEYS, { pal: { hab: 'red', fra: 'blue', ott: 'dark' }, lift: { hab: 0.2, fra: 0.12, ott: 0.12 }, title: k => M.POWERS[k].title, sub: k => M.POWERS[k].sub });
    const sg = asm('ctxsites', root, { title: "Las crisis del emperador", sub: "cinco lugares, 1521–1529" });
    const pins = M.CTX_SITES.map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: p.pow === 'ott' ? 'dark' : 'ink', name: `${p.name}, ${p.y}: ${p.note}`, s: 1.2 }) }));
    let year = M.CTX.from;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const OFF = { worms: [-1.1, -0.2], pavia: [-1.0, 0.1], mohacs: [0.2, 0.55], rome: [0.8, 0.35], vienna: [0.4, -0.5] };
    labels.push(mark('Spain', () => year > 1518 ? P(-4, 39.6) : null), mark('France', () => P(1.5, 46.6)), mark("Imperio otomano", () => P(32, 39)), mark("Sacro Imperio Romano Germánico", () => P(11.5, 50.3)), mark('Austria', () => P(14.2, 47.2)), mark("Países Bajos", () => P(3.6, 53.8)),
      ...pins.map(({ p }) => mark(`${p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null, 'axis')),
      yearBoard(P, -8, 36, () => year));
    ups.push(s => {
      year = M.ctxYear(s.c);
      for (const L of lay) L.set(year);
      for (const { p, g } of pins) sc(g, smooth(p.y - 1, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 2.2 Luther: the indulgence chest, the theses on the church door, the press and its readers ----------
  {
    const X = ST.luther;
    part(root, box(14, 0.12, 9, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    // the indulgence: a preacher's chest, and the coins of the faithful dropping into it
    const CX = X - 4.6, CZ = -1.2;
    const ig = asm('indulgence', root, { title: "El cofre de las indulgencias", sub: "La predicación de Tetzel, 1517: dinero para San Pedro en Roma" });
    part(ig, box(0.9, 0.5, 0.6, 0.03), { pal: 'blue', tone: 'mid', name: "Cofre de las indulgencias", pos: [CX, 0.25, CZ] });
    part(ig, box(0.96, 0.08, 0.66, 0.02), { pal: 'dark', tone: 'mid', name: "Cofre de las indulgencias: tapa", pos: [CX, 0.54, CZ], ex: [0, 0.3, 0] });
    pawn(ig, { pal: 'blue', name: "El predicador de indulgencias", s: 1.6 }).position.set(CX - 0.2, 0, CZ - 1.0);
    const buyers = [[0.3, 1.1], [-0.6, 1.3], [1.0, 0.8]].map(([x, z]) => { const p = pawn(ig, { pal: 'paper', name: "Los fieles", s: 1.4 }); p.position.set(CX + x, 0, CZ + z); return p; });
    const coinGeo = cyl(0.09, 0.03, 18);
    const coins = Array.from({ length: M.PRESS.coins }, () => { const m = part(ig, coinGeo, { pal: 'dark', tone: 'hi', name: "Monedas" }); m.userData.home = null; return m; });
    // the church: the Castle Church at Wittenberg, the theses on its door
    const WX = X - 1.5, WZ = -1.6;
    const tg = asm('theses', root, { title: "Las Noventa y cinco tesis", sub: `fijadas en Wittenberg, el 31 de octubre de ${M.LUTHER.theses}` });
    { const g = new THREE.Group(); tg.add(g); g.position.set(WX, 0, WZ); church(g, { name: "Iglesia del Castillo, Wittenberg", s: 1.5 }); }
    part(tg, box(0.3, 0.42, 0.03, 0.005), { pal: 'red', tone: 'hi', name: "Las tesis", pos: [WX + 0.3, 0.42, WZ + 0.47], ex: [0, 0, 0.5] });
    pawn(tg, { pal: 'red', name: "Martín Lutero", s: 1.6 }).position.set(WX + 0.4, 0, WZ + 1.15);
    // the press: two uprights, a beam, the screw, the platen that comes down on the bed
    const PX = X + 1.9, PZ = -1.0;
    const pg = asm('press', root, { title: "La imprenta", sub: "panfletos por millares: los escritos alemanes de Lutero vendieron más que los de todos sus rivales" });
    for (const dx of [-0.45, 0.45]) part(pg, box(0.12, 1.7, 0.12, 0.02), { pal: 'dark', tone: 'mid', name: "Bastidor de la prensa", pos: [PX + dx, 0.85, PZ] });
    part(pg, box(1.1, 0.14, 0.2, 0.02), { pal: 'dark', tone: 'mid', name: "Bastidor de la prensa", pos: [PX, 1.66, PZ] });
    part(pg, box(1.0, 0.1, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "La cama, con los tipos entintados", pos: [PX, 0.55, PZ + 0.1] });
    const screw = part(pg, cyl(0.04, 0.6, 12), { pal: 'dark', tone: 'mid', name: "El tornillo" }); screw.userData.home = null;
    const platen = part(pg, box(0.7, 0.08, 0.55, 0.02), { pal: 'paper', tone: 'mid', name: "El platino" }); platen.userData.home = null;
    const stack = part(pg, box(0.5, 0.2, 0.36, 0.01), { pal: 'red', tone: 'mid', name: "Hojas impresas", pos: [PX + 1.0, 0.1, PZ + 0.2] }); stack.userData.home = null;
    // the readers, fanned out over Germany, each sent a pamphlet in turn
    const rg = asm('readers', root, { title: "Los lectores", sub: "leídos a solas, y leídos en voz alta a quienes no sabían leer" });
    const READ = Array.from({ length: M.PRESS.sheets }, (_, k) => { const a = -0.9 + 1.8 * k / (M.PRESS.sheets - 1); return V(PX + 1.4 + 3.0 * Math.cos(a), 0, PZ + 2.2 + 1.8 * Math.sin(a)); });
    READ.forEach(p => pawn(rg, { pal: 'paper', name: "Lectores", s: 1.4 }).position.copy(p));
    const sheets = READ.map(() => { const m = part(rg, box(0.24, 0.02, 0.32, 0.005), { pal: 'red', tone: 'hi', name: "Panfletos" }); m.userData.home = null; return m; });
    // the German Bible on a lectern
    const BX = X - 2.6, BZ = 2.4, bg = asm('bible', root, { title: "La Biblia alemana de Lutero", sub: `Nuevo Testamento ${M.LUTHER.testament}; la Biblia completa ${M.LUTHER.bible}` });
    part(bg, cyl(0.06, 0.8, 12), { pal: 'dark', tone: 'mid', name: "Atril", pos: [BX, 0.4, BZ] });
    part(bg, box(0.6, 0.06, 0.45, 0.02).rotateX(-0.35), { pal: 'paper', tone: 'mid', name: "Atril", pos: [BX, 0.83, BZ] });
    part(bg, box(0.48, 0.1, 0.36, 0.02).rotateX(-0.35), { pal: 'red', tone: 'mid', name: "La Biblia en alemán", pos: [BX, 0.92, BZ], ex: [0, 0.4, 0] });
    for (const [x, z] of [[-0.6, 0.8], [0.6, 0.9], [0, 1.1]]) pawn(bg, { pal: 'paper', name: "Una lectura en el hogar", s: 1.3 }).position.set(BX + x, 0, BZ + z);
    let c0 = 0;
    labels.push(mark('indulgences', () => V(CX, 1.1, CZ - 1.6)), mark("las tesis", () => V(WX + 0.3, 2.6, WZ - 0.4)), mark("la prensa", () => V(PX, 2.2, PZ - 0.4)),
      mark('readers', () => V(PX + 4.2, 0.8, PZ + 2.2)), mark("Biblia alemana", () => V(BX, 1.5, BZ - 0.5)),
      { ...mark('', () => V(X + 5.4, 0.2, -3.6), 'board'), text: () => `${Math.round(M.pressYear(c0))}` });
    ups.push(s => {
      c0 = s.c;
      // coins: from a buyer's hand up and over into the chest
      coins.forEach((m, k) => {
        const u = M.coinU(s.c, k), b = buyers[k].position, h = smooth(0.1, 0.6, u);
        T1.set(b.x, 0.55, b.z).lerp(T2.set(CX, 0.62, CZ), h); T1.y += 0.7 * Math.sin(Math.PI * h) - 0.25 * smooth(0.6, 0.75, u);
        m.position.copy(T1); sc(m, smooth(0.05, 0.12, u) * (1 - smooth(0.7, 0.78, u)));
      });
      // the platen comes down once a pull and rises again
      const v = M.pullU(s.c), down = smooth(0.1, 0.25, v) * (1 - smooth(0.35, 0.5, v));
      platen.position.set(PX, 1.15 - 0.5 * down, PZ + 0.1); screw.position.set(PX, 1.45 - 0.25 * down, PZ + 0.1);
      stack.scale.y = 0.5 + 1.5 * frac(s.c / M.PRESS.run); stack.position.y = 0.1 * stack.scale.y;
      // each pamphlet flies from the press to its reader
      sheets.forEach((m, k) => {
        const u = M.sheetU(s.c, k), h = smooth(0.1, 0.7, u);
        T1.set(PX + 0.6, 0.7, PZ + 0.4).lerp(READ[k], h); T1.y = 0.7 + 1.2 * Math.sin(Math.PI * h) + 0.45 * h;
        m.position.copy(T1); m.rotation.y = 4 * h; sc(m, smooth(0.08, 0.14, u) * (1 - smooth(0.9, 0.97, u)));
      });
    });
  }

  // ---------- 2.3 the branches of Protestantism, 1517–1600 ----------
  {
    const map = mapOf(root, 'branch'), KEYS = ['lut', 'ref', 'ang'];
    const lay = layered(root, asm, map, M.BRANCH_RULE, r => r.br, KEYS, { pal: { lut: 'blue', ref: 'red', ang: 'dark' }, lift: { lut: 0.14, ref: 0.22, ang: 0.18 }, title: k => M.BRANCHES[k].title, sub: k => M.BRANCHES[k].sub });
    const sg = asm('reformers', root, { title: "Reformadores y radicales", sub: "las ciudades de la Reforma, y los anabaptistas (tinta)" });
    const PAL = { lut: 'blue', ref: 'red', ana: 'ink' };
    const pins = M.BRANCH_SITES.map(p => ({ p, g: map.pin(sg, p.lon + (p.key === 'zurich-ana' ? 0.6 : 0), p.lat - (p.key === 'zurich-ana' ? 0.25 : 0), { pal: PAL[p.br], name: `${p.name}, ${p.y}`, s: 1.2 }) }));
    let year = M.BRANCH.from;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const OFF = { wittenberg: [0.5, -0.5], zurich: [1.3, 0.0], 'zurich-ana': [1.9, 0.5], schleitheim: [0.5, -0.5], munster: [-0.6, -0.55], geneva: [-1.1, 0.35], edinburgh: [-1.1, -0.3], warsaw: [0.4, -0.5] };
    const NM = { 'zurich-ana': "Zúrich: el bautismo de adultos" };
    labels.push(mark("Luterana", () => year > 1530 ? P(15, 61.5) : null), mark("Anglicana", () => year > 1538 ? P(-2.2, 52.2) : null), mark("Reformada", () => year > 1563 ? P(-4.2, 57.2) : null),
      ...pins.map(({ p }) => mark(`${NM[p.key] || p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null, 'axis')),
      yearBoard(P, -8, 41.5, () => year));
    ups.push(s => {
      year = M.branchYear(s.c);
      for (const L of lay) L.set(year);
      for (const { p, g } of pins) sc(g, smooth(p.y - 1, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 2.4 the wars of religion, 1555–1648 ----------
  {
    const map = mapOf(root, 'wars'), KEYS = ['hab', 'dut', 'ott'];
    const lay = layered(root, asm, map, M.WAR_RULE, r => r.side, KEYS, { pal: { hab: 'blue', dut: 'red', ott: 'dark' }, lift: { hab: 0.12, dut: 0.2, ott: 0.1 }, title: k => M.SIDES[k].title, sub: k => M.SIDES[k].sub, id: k => `w_${k}` });
    const PAL = { pro: 'red', cat: 'blue' };
    const bat = M.BATTLES.filter(b => b.key !== 'armada').map(b => {
      const g = asm(b.key, root, { title: `${b.name}, ${b.y}`, sub: b.war });
      const o = new THREE.Group(); g.add(o); o.position.copy(map.P(b.lon, b.lat, 0.2));
      if (b.win) { const a = army(o, { pal: PAL[b.win], name: `Los vencedores en ${b.name}`, s: 1.0 }); a.position.set(-0.1, 0, 0.25); }
      map.pin(o, b.lon, b.lat, { pal: b.win ? PAL[b.win] : 'ink', name: `${b.name}, ${b.y}`, s: 1.1 }).position.set(0.25, 0, -0.1);
      return { b, o };
    });
    // the Armada: its course drawn as it sails, the fleet on it
    const ag = asm('armada', root, { title: `La Armada Invencible, ${M.HABSBURG.armada}`, sub: "La flota de Felipe II contra la Inglaterra protestante" });
    const course = map.growRoute(ag, M.ARMADA_ROUTE, { pal: 'blue', name: "El rumbo de la Armada", r: 0.05 });
    const fleet = ship(ag, { pal: 'blue', sail: 'paper', name: "La Armada", s: 0.8, masts: 3 }); fleet.userData.home = null;
    let year = M.WARS.from;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const OFF = { vassy: [0.9, 0.3], heiligerlee: [0.4, -0.55], lepanto: [0, 0.6], bartholomew: [-1.9, 0.1], nantes: [-1.1, 0.35], prague: [0.8, -0.5], whitemountain: [0.9, 0.35], lutter: [-1.0, -0.45], breitenfeld: [1.5, -0.35], lutzen: [0.9, 0.35], nordlingen: [1.2, 0.3], rocroi: [-1.3, 0.1], westphalia: [-1.6, -0.45] };
    const SHORT = { bartholomew: "San Bartolomé" };
    labels.push(mark('Spain', () => P(-4, 39.6)), mark('France', () => P(1.5, 46.6)), mark("Imperio otomano", () => P(32, 39)), mark('Austria', () => P(14.2, 47.2)), mark("Inglaterra", () => P(-1.6, 52.6)),
      mark("Armada", () => year > M.ARMADA.from && year < M.ARMADA.to + 6 ? fleet.position.clone().add(V(0, 0.9, 0)) : null),
      ...bat.map(({ b }) => mark(`${SHORT[b.key] || b.name} ${b.y}`, () => year >= b.y + 1 && year < b.y + 30 ? P(b.lon, b.lat, 0.9).add(V(OFF[b.key][0], 0, OFF[b.key][1])) : null, 'axis')),
      yearBoard(P, -8, 36, () => year));
    ups.push(s => {
      year = M.warYear(s.c);
      for (const L of lay) L.set(year);
      for (const { b, o } of bat) sc(o, smooth(b.y - 1.5, b.y + 1.5, year));
      const u = smooth(M.ARMADA.from - 0.5, M.ARMADA.to + 2, year);
      course.set(u); sc(fleet, u > 0.002 && u < 0.999 ? 1 : 0);
      if (fleet.visible) { fleet.position.copy(course.at(u)); T1.copy(course.at(Math.min(u + 0.01, 1))).sub(fleet.position); fleet.rotation.y = Math.atan2(-T1.z, T1.x); }
      map.flush();
    });
  }

  // ---------- 2.5 the Council of Trent, 1545–1563: the bishops in session, the decrees, the Index, the Jesuits ----------
  {
    const X = ST.trent, HX = X - 2.2, HZ = -1.6;
    part(root, box(14, 0.12, 9.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    const hg = asm('council', root, { title: "El Concilio de Trento", sub: `${M.TRENT.sessions} sesiones, de ${M.TRENT.opened} a ${M.TRENT.closed}` });
    part(hg, box(5.2, 0.1, 3.0, 0.02), { pal: 'paper', tone: 'mid', name: "La catedral de Trento: piso", pos: [HX, 0.05, HZ] });
    part(hg, box(5.2, 1.4, 0.14, 0.02), { pal: 'paper', tone: 'mid', name: "La catedral de Trento: muro", pos: [HX, 0.7, HZ - 1.45] });
    for (const dx of [-2.55, 2.55]) part(hg, box(0.14, 1.4, 3.0, 0.02), { pal: 'paper', tone: 'mid', name: "La catedral de Trento: muro", pos: [HX + dx, 0.7, HZ] });
    part(hg, box(3.6, 0.32, 0.7, 0.02), { pal: 'base', tone: 'mid', name: "La mesa del concilio", pos: [HX, 0.26, HZ] });
    pawn(hg, { pal: 'blue', name: "Los legados papales", s: 1.9 }).position.set(HX - 2.1, 0.1, HZ);
    const SEATS = []; for (let i = 0; i < 9; i++) for (const z of [-0.65, 0.65]) SEATS.push(V(HX - 1.6 + 0.4 * i, 0.1, HZ + z));
    const bishops = crowd(hg, SEATS.length, { pal: 'blue', tone: 'mid', name: "Obispos en sesión", o: [HX, 0, HZ], r: 4 });
    // the decrees: a sheet for every session held, stacking on a desk
    const DX = X + 1.6, DZ = -2.2, dg = asm('decrees', root, { title: "Los decretos", sub: "doctrina definida, abusos reformados" });
    part(dg, box(1.0, 0.5, 0.7, 0.02), { pal: 'base', tone: 'mid', name: "Pupitre", pos: [DX, 0.25, DZ] });
    const sheets = Array.from({ length: M.TRENT.sessions }, (_, k) => { const m = part(dg, box(0.6, 0.035, 0.44, 0.005), { pal: 'red', tone: 'mid', name: "Decretos de las sesiones", pos: [DX, 0.52 + 0.04 * k, DZ] }); m.userData.home = null; return m; });
    // the Index of Prohibited Books, from 1559
    const IX = X + 3.6, IZ = -2.2, ig = asm('index', root, { title: "El Índice de Libros Prohibidos", sub: `publicado en ${M.CATHOLIC.index}; el Índice del concilio, en ${M.CATHOLIC.tridentineIndex}` });
    part(ig, cyl(0.07, 0.8, 12), { pal: 'dark', tone: 'mid', name: "Atril", pos: [IX, 0.4, IZ] });
    const book = part(ig, box(0.56, 0.16, 0.42, 0.02), { pal: 'red', tone: 'mid', name: "El Índice", pos: [IX, 0.9, IZ] }); book.userData.home = null;
    // the Jesuits: a college, and its fathers walking out to the missions
    const JX = X - 3.6, JZ = 2.3, jg = asm('jesuits', root, { title: "La Compañía de Jesús", sub: `La orden de Ignacio de Loyola, aprobada en ${M.CATHOLIC.jesuits}` });
    house(jg, { pal: 'blue', roof: 'blue', name: "Un colegio jesuita", w: 1.2, d: 0.8, h: 0.6 }).position.set(JX, 0, JZ);
    const ENDS = [V(X + 5.2, 0, 0.6), V(X + 5.4, 0, 2.4), V(X + 4.6, 0, 3.9)];
    const fathers = crowd(jg, M.JESUITS.walkers, { pal: 'blue', tone: 'mid', name: "Misioneros jesuitas", o: [X, 0, 2], r: 7 });
    const posts = ENDS.map((p, k) => { const g = new THREE.Group(); jg.add(g); g.position.copy(p); part(g, cyl(0.03, 0.6, 8), { pal: 'dark', tone: 'mid', name: `Misión: ${M.JESUITS.routes[k]}`, pos: [0, 0.3, 0] }); part(g, box(0.5, 0.2, 0.04, 0.01), { pal: 'paper', tone: 'mid', name: `Misión: ${M.JESUITS.routes[k]}`, pos: [0, 0.55, 0] }); return g; });
    // the years, and the council's three periods on them
    const tl = timeline(root, { at: [X - 0.4, 0, 4.0], from: M.TRENT.from, to: M.TRENT.to + 1, width: 8, step: 1, label: 5 });
    M.PERIODS.forEach((p, i) => tl.span(p.a, p.b, { pal: 'blue', name: `Periodo ${i + 1}, sesiones ${p.s[0]}–${p.s[1]} (${p.pope})` }));
    const cur = part(root, box(0.04, 0.4, 0.04, 0.01), { pal: 'ink', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let year = M.TRENT.from;
    labels.push(mark("concilio en sesión", () => M.inSession(year) >= 0 ? V(HX, 1.9, HZ - 1.5) : null), mark("concilio suspendido", () => M.inSession(year) < 0 ? V(HX, 1.9, HZ - 1.5) : null),
      mark('decrees', () => V(DX, 1.95, DZ - 0.3)), mark("Índice", () => year >= M.CATHOLIC.index ? V(IX, 1.5, IZ - 0.3) : null), mark("Colegio jesuita", () => V(JX, 1.4, JZ - 0.6)),
      ...M.JESUITS.routes.map((r, k) => mark(r.split(' (')[0], () => ENDS[k].clone().add(V(0.4, 0.9, 0)), 'axis')),
      ...tl.tickLabels(),
      { ...mark('', () => V(X + 4.8, 0.2, -3.8), 'board'), text: () => `${Math.round(year)} · sesión ${M.sessionAt(year)}` });
    ups.push(s => {
      year = M.trentYear(s.c);
      const on = M.inSession(year) >= 0;
      bishops.begin(); if (on) SEATS.forEach(p => bishops.put(p.x, p.y, p.z, 1.5)); bishops.end();
      const n = M.sessionAt(year);
      sheets.forEach((m, k) => { m.visible = k < n; });
      sc(book, smooth(M.CATHOLIC.index - 0.5, M.CATHOLIC.index + 0.5, year));
      fathers.begin();
      for (let k = 0; k < M.JESUITS.walkers; k++) { const u = M.jesuitU(s.c, k), e = ENDS[k % 3]; T1.set(JX + 0.7, 0, JZ).lerp(e, smooth(0.05, 0.9, u)); fathers.put(T1.x, 0.02 * Math.abs(Math.sin(TAU * 6 * u)), T1.z, 1.4 * ends(u, 0.08)); }
      fathers.end();
      cur.position.copy(tl.X(Math.min(year, M.TRENT.to + 1), 0.2));
    });
  }

  // ---------- 2.6 society: the estates, a household, a town square through the year, the witch-trial peak ----------
  {
    const X = ST.soc;
    part(root, box(15, 0.12, 9.6, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    // the estates: three tiers, few at the top
    const EX = X - 5.0, EZ = -1.8, eg = asm('estates', root, { title: "La jerarquía social", sub: "el nacimiento, la tierra y el privilegio fijaban el lugar de cada persona" });
    const W = [1.0, 1.9, 2.9];
    M.ESTATES.forEach((e, i) => {
      const y = 0.35 * (2 - i), w = W[i];
      part(eg, box(w, 0.35, w * 0.8, 0.03), { pal: i < 2 ? 'blue' : 'paper', tone: 'mid', name: e.name, pos: [EX, y + 0.175, EZ], ex: [0, 0.4 * (2 - i), 0] });
      for (let k = 0; k < e.n; k++) { const a = (k + 0.5) / e.n; pawn(eg, { pal: i < 2 ? 'blue' : 'paper', name: e.name, s: 1.1 }).position.set(EX - w / 2 + 0.1 + (w - 0.2) * a, y + 0.35, EZ + (i === 2 ? (k % 2 ? 0.45 : 0.85) : 0.15)); }
    });
    // the household: the house, a field; the man in the field, the woman at the spinning wheel, both at harvest
    const HX = X - 1.6, HZ = 2.2, hg = asm('household', root, { title: "El hogar", sub: "una unidad de trabajo: tareas distintas pero complementarias" });
    house(hg, { name: "Un hogar campesino", w: 0.9, d: 0.7, h: 0.5 }).position.set(HX - 0.9, 0, HZ);
    const wheel = part(hg, cyl(0.22, 0.04, 24).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Rueca", pos: [HX - 0.9, 0.35, HZ + 0.75] }); wheel.userData.home = null;
    part(hg, box(1.7, 0.05, 1.3, 0.01), { pal: 'base', tone: 'mid', name: "El terreno", pos: [HX + 1.1, 0.03, HZ] });
    for (let k = 0; k < 5; k++) part(hg, box(1.5, 0.04, 0.05, 0.01), { pal: 'paper', tone: 'lo', name: "Surcos", pos: [HX + 1.1, 0.07, HZ - 0.5 + 0.25 * k] });
    const man = pawn(hg, { pal: 'paper', name: "Marido: arar, acarrear", s: 1.5 }), wife = pawn(hg, { pal: 'paper', name: "Mujer: hilar, la lechería, el huerto, el mercado", s: 1.5 });
    man.userData.home = null; wife.userData.home = null;
    // the town square: the church, the town hall, the stocks; a Carnival procession goes round it before Lent
    const SX = X + 2.0, SZ = -1.4;
    const cg = asm('parish', root, { title: "La iglesia parroquial", sub: "su calendario de fiestas y ayunos marcaba el año" });
    { const g = new THREE.Group(); cg.add(g); g.position.set(SX - 0.4, 0, SZ - 1.4); church(g, { name: "Iglesia parroquial", s: 1.3 }); }
    const tg = asm('towncouncil', root, { title: "El concejo municipal", sub: "regulaba la moral: mendicidad, prostitución, Carnaval" });
    house(tg, { pal: 'red', roof: 'red', name: "Ayuntamiento", w: 1.1, d: 0.7, h: 0.7 }).position.set(SX + 2.0, 0, SZ - 1.0);
    const sg = asm('stocks', root, { title: "La picota", sub: "la humillación pública hacía cumplir las normas de la comunidad" });
    for (const dx of [-0.3, 0.3]) part(sg, box(0.08, 0.5, 0.08, 0.01), { pal: 'red', tone: 'mid', name: "La picota", pos: [SX + 1.9 + dx, 0.25, SZ + 0.6] });
    part(sg, box(0.8, 0.14, 0.1, 0.02), { pal: 'red', tone: 'mid', name: "La picota", pos: [SX + 1.9, 0.32, SZ + 0.6] });
    pawn(sg, { pal: 'paper', name: "Un infractor en la picota", s: 1.2 }).position.set(SX + 1.9, 0, SZ + 0.85);
    const pg = asm('carnival', root, { title: "Carnaval", sub: "banquetes, máscaras y burlas antes del ayuno de Cuaresma" });
    const PN = 10, parade = crowd(pg, PN, { pal: 'blue', tone: 'mid', name: "Procesión de Carnaval", o: [SX + 0.6, 0, SZ + 0.1], r: 3 });
    // the witch trials: a strip of years, the peak marked
    const wg = asm('witch', root, { title: "Los juicios por brujería", sub: `unos ${M.WITCH.tried.toLocaleString('en-US')} procesados, unos ${M.WITCH.executed.toLocaleString('en-US')} ejecutados` });
    const tl = timeline(wg, { at: [X + 2.4, 0, 3.6], from: 1450, to: 1750, width: 8, step: 10, label: 50 });
    tl.span(M.WITCH.peak[0], M.WITCH.peak[1], { pal: 'red', name: `El punto máximo, ${M.WITCH.peak[0]}–${M.WITCH.peak[1]}`, h: 0.3 });
    for (const y of [M.SOCIETY.malleus, M.SOCIETY.carolina]) { const d = dot(wg, { r: 0.08, pal: 'ink', name: y === M.SOCIETY.malleus ? `Malleus Maleficarum, ${y}` : `El código legal de la Carolina, ${y}` }); d.position.copy(tl.X(y, 0.12)); }
    let m0 = 0;
    labels.push(mark('clergy', () => V(EX + 1.3, 1.5, EZ - 0.6), 'axis'), mark('nobility', () => V(EX + 1.9, 0.9, EZ - 0.3), 'axis'), mark('commoners', () => V(EX + 2.4, 0.3, EZ + 0.6), 'axis'), mark('estates', () => V(EX, 1.8, EZ - 1.2)),
      mark('household', () => V(HX, 1.3, HZ - 0.9)), mark('church', () => V(SX - 0.4, 2.7, SZ - 1.6)), mark("ayuntamiento", () => V(SX + 2.0, 1.6, SZ - 1.4)), mark('stocks', () => V(SX + 1.9, 0.9, SZ + 1.2)),
      mark("Carnaval", () => M.carnival(m0) > 0.5 ? V(SX + 0.6, 0.9, SZ + 0.1) : null), mark("punto máximo de los juicios por brujería", () => tl.X(1615, 0.5).add(V(0, 0, -0.5))),
      ...tl.tickLabels().filter(l => +l.html % 100 === 0 || l.html === '1650'),
      { ...mark('', () => V(X - 5.0, 0.2, 3.9), 'board'), text: () => M.MONTHS[Math.min(11, Math.floor(m0))] });
    ups.push(s => {
      const m = m0 = M.monthOf(s.c), h = M.harvest(m), cv = M.carnival(m);
      wheel.rotation.z = TAU * 4 * s.c / M.YEAR.run * (1 - h);
      // the man works the field all year; at harvest the wife joins him
      man.position.set(HX + 0.5 + 1.0 * frac(2 * s.c / M.YEAR.run), 0.05, HZ - 0.2);
      wife.position.copy(T1.set(HX - 0.5, 0, HZ + 0.75).lerp(T2.set(HX + 1.2, 0.05, HZ + 0.35), h));
      parade.begin();
      for (let k = 0; k < PN; k++) { const a = TAU * (k / PN + frac(3 * s.c / M.YEAR.run)); parade.put(SX + 0.6 + 1.1 * Math.cos(a), 0, SZ + 0.1 + 0.7 * Math.sin(a), 1.3 * cv); }
      parade.end();
    });
  }

  // ---------- 2.7 art: a Renaissance figure, a Mannerist one stretching and twisting, a Baroque baldachin's canopy settling ----------
  {
    const X = ST.art;
    part(root, box(12, 0.12, 6.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    const plinth = (g, x, name) => part(g, box(1.6, 0.3, 1.6, 0.03), { pal: 'base', tone: 'mid', name, pos: [x, 0.15, 0] });
    const rg = asm('renaissance', root, { title: "El Alto Renacimiento", sub: "hacia 1500: equilibrio, proporción, calma" });
    plinth(rg, X - 3.8, "Pedestal"); const ren = figure(rg, { pal: 'paper', name: "Una figura renacentista" }); ren.body.position.set(X - 3.8, 0.3, 0);
    const mg = asm('mannerist', root, { title: "Manierismo", sub: "hacia 1520–1600: alargamiento, torsión, tensión" });
    plinth(mg, X, "Pedestal"); const man = figure(mg, { pal: 'blue', name: "Una figura manierista" }); man.body.position.set(X, 0.3, 0);
    // the baldachin: four twisted (Solomonic) columns under a canopy
    const BX = X + 3.9, bg = asm('baroque', root, { title: "El Barroco", sub: `hacia 1600–1750: dramatismo, movimiento, ilusión; ${M.art('bernini').what}, ${M.art('bernini').when}` });
    part(bg, box(2.0, 0.3, 2.0, 0.03), { pal: 'base', tone: 'mid', name: "Plinto: el altar sobre la tumba de San Pedro", pos: [BX, 0.15, 0] });
    const H = 2.2, helix = new THREE.Curve(); helix.getPoint = (u, out = V()) => out.set(0.035 * Math.cos(TAU * 4 * u), H * u, 0.035 * Math.sin(TAU * 4 * u));
    const colGeo = new THREE.TubeGeometry(helix, 160, 0.11, 12);
    const cols = [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].map(([a, b]) => { const m = part(bg, colGeo, { pal: 'red', tone: 'mid', name: "Columnas de bronce retorcidas", pos: [BX + a, 0.3, b], ex: [a * 0.5, 0, b * 0.5] }); m.userData.home = null; m.userData.p = [BX + a, b]; return m; });
    const canopy = part(bg, box(1.8, 0.24, 1.8, 0.03), { pal: 'red', tone: 'mid', name: "El dosel", ex: [0, 0.6, 0] }); canopy.userData.home = null;
    part(bg, box(0.6, 0.4, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "El altar mayor", pos: [BX, 0.5, 0] });
    let c0 = 0;
    labels.push(mark("Renacimiento: equilibrio", () => V(X - 3.8, 2.6, 0)), mark("Manierismo: distorsión", () => V(X, 3.4, 0)), mark("Barroco: dramatismo", () => V(BX, 3.3, 0)),
      { ...mark('', () => V(X, 0.2, 2.4), 'board'), text: () => `altura ×${M.stretch(c0).toFixed(2)}` });
    ups.push(s => {
      c0 = s.c;
      // the Mannerist figure: legs and torso stretched, the head kept small, the torso turned against the hips
      const k = M.stretch(s.c), tw = M.twist(s.c);
      man.legs.scale.set(1, k, 1); man.legs.position.y = 0.45 * k;
      man.torso.scale.set(0.9, k, 0.9); man.torso.position.y = 0.9 * k + 0.35 * k; man.torso.rotation.y = tw; man.torso.rotation.z = 0.12 * tw;
      man.head.scale.setScalar(0.8); man.head.position.set(0.12 * tw, 1.6 * k + 0.12, 0);
      // the canopy comes down and settles on the turning columns
      const r = M.rise(s.c);
      for (const m of cols) m.rotation.y = TAU * 0.25 * r;
      canopy.position.set(BX, 0.3 + H + 0.12 + 1.4 * (1 - r), 0);
    });
  }

  // ---------- 2.8 causation: the causes, the break, its effects, the outcome ----------
  {
    const X = ST.cause;
    part(root, box(17, 0.12, 11, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    const at = n => V(X - 6.6 + 4.4 * n.col, 0.3, -4.2 + 2.1 * n.row);
    const PAL = { rel: 'red', pol: 'blue' }, nodes = {};
    for (const n of M.NODES) {
      const g = asm(`k_${n.key}`, root, { title: n.name, sub: n.note });
      const big = n.key === 'luther' || n.key === 'westphalia';
      part(g, box(big ? 2.4 : 2.1, 0.5, big ? 1.2 : 0.9, 0.06), { pal: n.key === 'westphalia' ? 'dark' : PAL[n.kind], tone: 'mid', name: n.name, pos: at(n).toArray() });
      nodes[n.key] = n;
    }
    const pulses = M.EDGES.map(([a, b], i) => {
      const A = at(nodes[a]), B = at(nodes[b]);
      const r = rod(root, { r: 0.035, pal: 'dark', name: `${nodes[a].name} → ${nodes[b].name}` }); setRod(r, A, B);
      const d = dot(root, { r: 0.12, pal: PAL[nodes[a].kind], name: "Influencia" }); d.userData.home = null;
      return { A, B, d, k: i % M.CAUSE.pulses };
    });
    labels.push(...M.NODES.map(n => mark(n.name, () => at(n).add(V(0, 0.6, 0)))),
      mark('causes', () => V(X - 6.6, 0.4, -5.9), 'axis'), mark("el desglose", () => V(X - 2.2, 0.4, -5.9), 'axis'), mark('effects', () => V(X + 2.2, 0.4, -5.9), 'axis'), mark('outcome', () => V(X + 6.6, 0.4, -5.9), 'axis'));
    ups.push(s => {
      for (const p of pulses) { const u = M.pulseU(s.c, p.k); p.d.position.copy(p.A).lerp(p.B, u); p.d.position.y += 0.32; sc(p.d, ends(u, 0.1)); }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
