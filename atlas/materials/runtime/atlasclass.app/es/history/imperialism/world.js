// The figure for Consequences of industrialization: one scene per idea along +x, the camera flying between them.
// Colour code (history/maps.js): red is what the page is about, blue the second party, dark a third, paper the rest.
//   cover   Africa, 1870–1914: red Britain's colonies, blue France's, dark the other powers' (Belgium's king, Germany,
//           Portugal, Italy, Spain); the two independent states raised in paper
//   6.1     the motives: economic red, ideological blue, nationalism dark; the means in paper; Europe's share of the
//           world's land in red bars
//   6.2     Asia and the Pacific, 1750–1914: red Britain, blue France, dark the Netherlands, Russia, Japan and the US,
//           base the old Iberian empires
//   6.3     Africa again: blue every colonized tile; red the resistance (its pins, and the states that stayed free)
//   6.4     red the export economies (a raw material each), blue the industrial core; raw goods fly in red, finished
//           goods back in blue
//   6.5     China, 1800–1900: red Britain (the opium route, its chests, its sphere), blue France, dark the others
//   6.6–6.7 McKeown's circuits: red Europeans to the Americas, blue Indians and southern Chinese, dark northeast Asians and
//           Russians; ink the bound (indentured, contract, convict) routes; 6.7 red enclaves, blue restrictions
//   6.8     industry and trade red, empire and resistance blue, people on the move dark; causes linked in ink
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, bars } from '../kit.js';
import { hexMap, inPoly, ship, army, crowd, house, factory, timeline } from '../maps-world.js';
import * as M from './model.js';

export const ST = { afr: 0, why: 46, asia: 90, econ: 146, china: 200, mig: 252, cause: 306 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a part's own see-through material, so a route can fade with the page (look) rather than switch
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const PAL = { br: 'red', fr: 'blue', ot: 'dark', old: 'base' };
// a world map without the stray band of Russia the world map carries north of 64.5° (geo.js), Hawaii to Fiji
const WORLD_CROP = [-165, 182, -47, 64.5];

// each tile's date of rule: the first region that holds it, filling from its seed between d0 and d1
function spread(map, rules) {
  const date = new Float32Array(map.tiles.length).fill(Infinity), pow = new Array(map.tiles.length).fill(null), reg = new Array(map.tiles.length).fill(null);
  for (const r of rules) {
    const mine = map.tiles.filter(t => pow[t.i] === null && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
    for (const t of mine) { pow[t.i] = r.pow; reg[t.i] = r; date[t.i] = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far; }
  }
  return { date, pow, reg };
}
// a commodity as a small solid, about 0.5 across
function cargo(key, g, pal, name) {
  const P = (geo, pos, rot) => part(g, geo, { pal, tone: 'mid', name, pos, rot });
  if (key === 'cotton') { for (const [x, z] of [[-0.14, 0], [0.14, 0]]) P(box(0.24, 0.22, 0.3, 0.04), [x, 0.11, z]); P(box(0.24, 0.2, 0.3, 0.04), [0, 0.32, 0]); return; }
  if (key === 'rubber') { for (const [x, z, r] of [[-0.12, 0, 0.13], [0.13, 0.05, 0.11], [0, 0.2, 0.1]]) P(new THREE.SphereGeometry(r, 16, 12), [x, r, z]); return; }
  if (key === 'palm') { for (const x of [-0.13, 0.13]) P(cyl(0.11, 0.3, 18), [x, 0.15, 0]); return; }
  if (key === 'sugar') { for (let k = 0; k < 3; k++) P(box(0.18, 0.12, 0.18, 0.02), [-0.1 + 0.1 * k, 0.06 + 0.12 * (k % 2), 0]); return; }
  if (key === 'wheat') { P(new THREE.ConeGeometry(0.2, 0.36, 16), [0, 0.18, 0]); P(box(0.32, 0.16, 0.2, 0.03), [0.24, 0.08, 0.12]); return; }
  if (key === 'guano') { P(new THREE.ConeGeometry(0.26, 0.26, 20), [0, 0.13, 0]); return; }
  if (key === 'minerals') { for (const [x, y] of [[-0.11, 0.05], [0.11, 0.05], [0, 0.15]]) P(box(0.2, 0.09, 0.11, 0.015), [x, y, 0]); return; }
  P(box(0.3, 0.2, 0.3, 0.03), [0, 0.1, 0]);   // finished goods: a crate
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover and 6.3: Africa, 1870–1914, tile by tile; and the resistance ----------
  {
    const X = ST.afr, map = hexMap(root, 'africa', { at: [X, 0, 0], width: 24, graticule: 10 });
    const { date, pow } = spread(map, M.AFRICA);
    const br = map.layer(asm('britain', root, { title: "El África británica", sub: "De Egipto a El Cabo, y África occidental" }), { pal: 'red', name: "colonias y protectorados británicos", where: t => pow[t.i] === 'br' });
    const fr = map.layer(asm('france', root, { title: "El África francesa", sub: "el Magreb, África occidental y ecuatorial, Madagascar" }), { pal: 'blue', name: "colonias y protectorados franceses", where: t => pow[t.i] === 'fr' });
    const ot = map.layer(asm('others', root, { title: "Las demás potencias", sub: "el rey de Bélgica, Alemania, Portugal, Italia, España" }), { pal: 'dark', name: "dominio belga, alemán, portugués, italiano y español", where: t => pow[t.i] === 'ot' });
    const free = t => M.INDEPENDENT.includes(t.country);
    const ind = map.layer(asm('independent', root, { title: "Independientes en 1914", sub: "Etiopía y Liberia" }), { pal: 'paper', tone: 'hi', name: "Etiopía y Liberia", where: free, lift: 0.1 });
    // 6.3: every colonized tile one blue; the states that stayed free red
    const col = map.layer(asm('colonized', root, { title: "Dominio colonial", sub: "todas las potencias europeas juntas" }), { pal: 'blue', name: "Bajo dominio europeo", where: t => pow[t.i] !== null });
    const kept = map.layer(asm('kept', root, { title: "Estados que conservaron su independencia", sub: "Etiopía (Adua, 1896) y Liberia" }), { pal: 'red', name: "Etiopía y Liberia", where: free, lift: 0.1 });
    const pg = asm('afrplaces', root, { title: "Lugares del reparto", sub: "cada uno se levanta en su año" });
    const places = M.AFR_PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { name: `${p.name}, ${p.y}`, s: 1.1 }) }));
    const rg = asm('resistance', root, { title: "Resistencia", sub: "guerra, nuevos Estados y movimientos religiosos" });
    const res = M.RESIST.map(r => ({ r, g: map.pin(rg, r.lon, r.lat, { pal: 'red', name: `${r.name}, ${r.y}`, s: 1.3 }) }));
    let year = M.AFR.from, look = 0;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const NAMES = [["Egipto", 30, 26, 1882], ["Argelia", 2, 28, 1830], ["Estado Libre del Congo", 23, -3, 1885], ["Sudáfrica", 24, -30.5, 1806], ["África Oriental Alemana", 35, -6.5, 1886], ['Nigeria', 8, 9.5, 1885],
      ["África Occidental Francesa", -6, 17, 1885], ['Angola', 17.5, -12.5, 1880], ["Sudán", 30, 15, 1898]];
    const RES_OFF = { xhosa: [1.2, 0.4], zulu: [1.6, -0.2], mahdi: [-2.4, -0.7], samori: [-1.8, -0.7], adwa: [2.6, -0.9], asante: [1.4, 1.3] };
    labels.push(
      { ...mark('', () => P(-14, -24, 0.3), 'board'), text: () => `${Math.round(year)}` },
      ...NAMES.map(([n, lo, la, y]) => mark(n, () => look < 0.5 && year >= y + 2 ? P(lo, la) : null)),
      mark("Etiopía", () => P(39.5, 8.5, 0.5)), mark("Liberia", () => P(-9.5, 6.5, 0.5).add(V(-1.2, 0, 0.3))),
      mark("Mediterráneo", () => P(18, 35, 0.1), 'axis'), mark("Atlántico", () => P(-12, -6, 0.1), 'axis'), mark("Índico", () => P(62, -14, 0.1), 'axis'),
      ...places.map(({ p }) => mark(`${p.name} ${p.y}`, () => look < 0.5 && year >= p.y + 1 ? P(p.lon, p.lat, 0.8).add(V(p.name === 'Adwa' ? 1.6 : -1.4, 0, 0)) : null)),
      ...res.map(({ r }) => { const [dx, dz] = RES_OFF[r.key]; return mark(`${r.name} ${r.y}`, () => look > 0.5 && year >= r.y + 1 ? P(r.lon, r.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push((s, lk) => {
      look = lk.res || 0; year = M.afrYear(s.c, look);
      const show = 1 - look, e = ends(frac(s.c / M.AFR.run), 0.03), ramp = t => smooth(date[t.i], date[t.i] + 2, year);
      br.set(t => show * ramp(t)); fr.set(t => show * ramp(t)); ot.set(t => show * ramp(t));
      col.set(t => look * ramp(t));
      ind.all(0.5 * show); kept.all(0.5 * look);   // 0.5: past the kit's grow, a steady full-size tile
      for (const { p, g } of places) sc(g, show * smooth(p.y - 0.5, p.y + 1.5, year) * e);
      for (const { r, g } of res) sc(g, look * smooth(r.y - 0.5, r.y + 1.5, year) * e);
      map.flush();
    });
  }

  // ---------- 6.1 the motives on four plinths; Europe's share of the world's land on graph paper ----------
  {
    const X = ST.why, ZP = 1.2, XS = [-5.1, -1.7, 1.7, 5.1].map(x => X + x);
    const items = [];
    const G = M.MOTIVES.map((m, i) => asm(m.key, root, { title: m.name[0].toUpperCase() + m.name.slice(1), sub: m.what }));
    G.forEach((g, i) => { (part(g, box(2.9, 0.3, 2.4, 0.04), { pal: 'base', tone: 'mid', name: `Pedestal: ${M.MOTIVES[i].name}`, pos: [XS[i], 0.15, ZP] })); const o = new THREE.Group(); g.add(o); o.position.set(XS[i], 0.3, ZP); items.push(o); });
    // economic: a mill, bales of raw cotton in, crates of cloth out
    { const o = items[0]; const f = factory(o, { pal: 'paper', name: "Fábrica textil", teeth: 3 }); f.position.set(-0.3, 0, -0.3);
      for (const [x, z] of [[0.95, 0.5], [0.95, 0.05]]) part(o, box(0.34, 0.3, 0.38, 0.05), { pal: 'red', tone: 'mid', name: "Algodón en rama (de las colonias)", pos: [x, 0.15, z], ex: [0.3, 0.2, 0] });
      for (const x of [-0.9, -0.5]) part(o, box(0.32, 0.26, 0.32, 0.02), { pal: 'paper', tone: 'mid', name: "Tela (para los mercados coloniales)", pos: [x, 0.13, 0.75], ex: [0, 0.2, 0.3] }); }
    // ideological: a mission church and a school, a book
    { const o = items[1]; const h = house(o, { pal: 'paper', roof: 'blue', name: "Iglesia de la misión", w: 0.8, d: 0.55, h: 0.45 }); h.position.set(-0.35, 0, -0.3);
      part(o, box(0.04, 0.34, 0.04, 0.005), { pal: 'blue', tone: 'mid', name: "Cruz", pos: [-0.35, 1.0, -0.3] }); part(o, box(0.2, 0.04, 0.04, 0.005), { pal: 'blue', tone: 'mid', name: "Cruz", pos: [-0.35, 1.06, -0.3] });
      const sch = house(o, { pal: 'paper', roof: 'base', name: "Escuela misional", w: 0.6, d: 0.45, h: 0.3 }); sch.position.set(0.65, 0, 0.1);
      part(o, box(0.4, 0.08, 0.3, 0.01), { pal: 'blue', tone: 'mid', name: "Biblia y cartilla", pos: [-0.5, 0.04, 0.75], ex: [0, 0.3, 0.2] }); }
    // nationalism: two rival armies, a flag on a coaling station
    { const o = items[2];
      const a = army(o, { pal: 'dark', name: "El ejército de una potencia rival", s: 1.3 }); a.position.set(-0.75, 0, 0.35);
      const b = army(o, { pal: 'dark', name: "El ejército de una potencia rival", s: 1.3 }); b.position.set(0.75, 0, 0.35); b.rotation.y = Math.PI;
      part(o, cyl(0.42, 0.3, 24), { pal: 'dark', tone: 'mid', name: "Estación de carbón", pos: [0, 0.15, -0.45] });
      part(o, cyl(0.015, 0.8, 8), { pal: 'dark', tone: 'mid', name: "Bandera", pos: [0, 0.7, -0.45] });
      part(o, box(0.34, 0.2, 0.015, 0.005), { pal: 'dark', tone: 'hi', name: "Bandera", pos: [0.18, 1.0, -0.45], ex: [0, 0.3, 0] }); }
    // the means: a steamship, a machine gun, a medicine bottle
    const tools = items[3], steamer = new THREE.Group(); tools.add(steamer);
    ship(steamer, { pal: 'paper', sail: 'paper', name: "Vapor", masts: 1, s: 1.1 }); part(steamer, cyl(0.07, 0.5, 16), { pal: 'dark', tone: 'mid', name: "Vapor", pos: [0.2, 0.45, 0] });
    steamer.position.set(-0.3, 0, -0.35);
    part(tools, cyl(0.035, 0.6, 12), { pal: 'ink', tone: 'mid', name: "ametralladora Maxim", pos: [0.4, 0.3, 0.6], rot: [0, 0, Math.PI / 2], ex: [0.2, 0.3, 0.2] });
    part(tools, box(0.24, 0.18, 0.18, 0.02), { pal: 'paper', tone: 'mid', name: "ametralladora Maxim", pos: [0.05, 0.25, 0.6], ex: [0.2, 0.3, 0.2] });
    for (const x of [-0.05, 0.15]) part(tools, cyl(0.015, 0.2, 6), { pal: 'dark', tone: 'mid', name: "ametralladora Maxim", pos: [x, 0.1, 0.6] });
    part(tools, cyl(0.1, 0.28, 16), { pal: 'paper', tone: 'mid', name: "Quinina (contra el paludismo)", pos: [-0.8, 0.14, 0.65], ex: [-0.2, 0.3, 0.2] });
    part(tools, cyl(0.04, 0.1, 12), { pal: 'paper', tone: 'mid', name: "Quinina (contra el paludismo)", pos: [-0.8, 0.33, 0.65], ex: [-0.2, 0.3, 0.2] });
    // Europe's share of the world's land: three bars
    const ux = 0.045, uy = 0.03, Bd = graphBoard(root, { at: [X - 1855 * ux, 1.0, -2.2], x: [1780, 1930], y: [0, 100], unit: [ux, uy], grid: [10, 10], ticks: [50, 25] });
    const sg = asm('share', root, { title: "Proporción de las tierras del mundo en manos de Europa", sub: "ocupadas o controladas por europeos y sus descendientes" });
    const br = bars(Bd, sg, M.LANDSHARE.length, { pal: 'red', name: "Proporción de la superficie terrestre del mundo", depth: 0.2 });
    let c0 = 0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: "% de las tierras" }),
      ...M.LANDSHARE.map(([y, p], i) => mark(`${p}%`, () => M.barU(c0, i) > 0.95 ? Bd.P(y, p + 6, 0.2) : null, 'tick')),
      ...M.MOTIVES.map((m, i) => mark(m.name, () => V(XS[i], 0.2, ZP + 1.6), 'axis')));
    ups.push(s => {
      c0 = s.c;
      br.set(M.LANDSHARE.map(([y, p], i) => [y - 5, y + 5, p * M.barU(s.c, i)]));
      items.forEach((o, i) => { const k = M.motiveU(s.c, i); sc(o, k); o.position.y = 0.3 - 0.3 * (1 - k); });
      // the steamer rides a slow swell; the armies square up and back (twice a run)
      steamer.position.y = 0.03 * Math.sin(TAU * 3 * s.c / M.WHY.run); steamer.rotation.z = 0.04 * Math.sin(TAU * 2 * s.c / M.WHY.run);
      const pull = M.sweep(s.c, 0, 0.18, M.WHY.run / 2);
      items[2].children[0].position.x = -0.75 + pull; items[2].children[1].position.x = 0.75 - pull;
    });
  }

  // ---------- 6.2 Asia and the Pacific, 1750–1914 ----------
  {
    const X = ST.asia, map = hexMap(root, 'asia', { at: [X, 0, 0], width: 26, graticule: 10 });
    const n = map.tiles.length, date = new Float32Array(n).fill(Infinity), pow = new Array(n).fill(null), odate = new Float32Array(n).fill(Infinity), ountil = new Float32Array(n).fill(Infinity);
    for (const r of M.ASIA_RULE) {
      for (const t of map.tiles) {
        if (!r.where(t)) continue;
        if (r.pow !== 'old' && pow[t.i] !== null) continue;
        // the nearest seed's date, a year later for each degree out, so an annexation fills in from its centre
        let best = Infinity, d0 = 0;
        for (const [lo, la, y] of r.seeds) { const d = map.deg(t, lo, la); if (d < best) { best = d; d0 = y; } }
        const d = d0 + Math.min(best, 8) * 0.6;
        if (r.pow === 'old') { odate[t.i] = d; ountil[t.i] = r.until || Infinity; } else { pow[t.i] = r.pow; date[t.i] = d; }
      }
    }
    for (const t of map.tiles) if (t.country === 'Russia' && pow[t.i] === null) { pow[t.i] = 'ot'; date[t.i] = M.RUSSIA_OLD; }
    const L = {
      br: map.layer(asm('britishasia', root, { title: "La India británica y el Asia británica", sub: "la Compañía desde 1757, la Corona desde 1858" }), { pal: 'red', name: "Dominio británico", where: t => pow[t.i] === 'br' }),
      fr: map.layer(asm('indochina', root, { title: "Indochina Francesa", sub: "de Saigón, 1859, a Laos, 1893" }), { pal: 'blue', name: "dominio francés", where: t => pow[t.i] === 'fr' }),
      ot: map.layer(asm('otherasia', root, { title: "Los demás imperios", sub: "neerlandés, ruso, japonés, estadounidense" }), { pal: 'dark', name: "dominio neerlandés, ruso, japonés y estadounidense", where: t => pow[t.i] === 'ot' }),
      old: map.layer(asm('iberian', root, { title: "Los antiguos imperios ibéricos", sub: "las Filipinas de España, el Timor de Portugal" }), { pal: 'base', name: "dominio español y portugués", where: t => odate[t.i] < Infinity }),
    };
    const pg = asm('asiaplaces', root, { title: "Lugares de expansión", sub: "cada uno se levanta en su año" });
    const places = M.ASIA_PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: PAL[p.pow], name: `${p.name}, ${p.y}`, s: 1.1 }) }));
    let year = M.ASIA.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const NAMES = [["India británica", 78, 21, 1803], ["China de los Qing", 104, 33, -1], ["Japón", 138.5, 37.5, -1], ["Siam (independiente)", 101, 15.5, -1], ["Indochina Francesa", 109, 15.5, 1887], ["Indias Orientales Neerlandesas", 113, -3.5, 1830],
      ["Asia Central rusa", 70, 45.5, 1868], ["Corea", 128.3, 39.5, 1910], ["Filipinas", 125.5, 12, 1571], ["Birmania", 96, 22, 1885]];
    const OFF = { 'hong-kong': [1.1, 0.5], 'plassey': [-1.3, -0.2], 'singapore': [-1.4, 0.3], 'meerut-1857': [-1.6, 0], 'saigon': [-1.2, 0.4], 'tashkent': [-1.4, 0], 'seoul': [-1.2, 0] };
    labels.push({ ...mark('', () => P(66, -6, 0.3), 'board'), text: () => `${Math.round(year)}` },
      ...NAMES.map(([nm, lo, la, y]) => mark(nm, () => year >= y ? P(lo, la) : null)),
      ...places.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.4]; return mark(`${p.name.replace(', 1857', '')} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.8).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.asiaYear(s.c);
      const e = ends(frac(s.c / M.ASIA.run), 0.03), ramp = t => e * smooth(date[t.i], date[t.i] + 2, year);
      L.br.set(t => pow[t.i] === 'br' ? ramp(t) : 0); L.fr.set(t => pow[t.i] === 'fr' ? ramp(t) : 0); L.ot.set(t => pow[t.i] === 'ot' ? ramp(t) : 0);
      L.old.set(t => e * smooth(odate[t.i], odate[t.i] + 2, year) * (1 - smooth(ountil[t.i] - 1, ountil[t.i], year)));
      for (const { p, g } of places) sc(g, e * smooth(p.y - 0.5, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 6.4 export economies: raw materials to the industrial core, finished goods back ----------
  {
    const X = ST.econ, map = hexMap(root, 'world', { at: [X, 0, 0], width: 40, crop: WORLD_CROP, graticule: 15 });
    const kind = new Int8Array(map.tiles.length).fill(-1);
    M.EXPORTS.forEach((ex, i) => { for (const t of map.tiles) if (kind[t.i] < 0 && (ex.cty.includes(t.country) || (ex.states && t.country === 'USA' && ex.states.includes(t.state)) || (ex.poly && t.country === ex.polyCty && inPoly(ex.poly, t.lon, t.lat)))) kind[t.i] = i; });
    const xg = asm('exports', root, { title: "Economías exportadoras", sub: "cada una especializada en una o dos materias primas" });
    const XL = map.layer(xg, { pal: 'red', name: "Economía exportadora", where: t => kind[t.i] >= 0 });
    const core = t => M.CORE.includes(t.country) || (t.country === 'USA' && M.CORE_US.includes(t.state));
    const CL = map.layer(asm('core', root, { title: "El núcleo industrial", sub: "Gran Bretaña, Europa occidental, el norte de Estados Unidos" }), { pal: 'blue', name: "Núcleo industrial", where: core });
    const LON = M.LONDON;
    // a commodity's flights: from each of its places to London; finished goods back the other way
    const gg = asm('goods', root, { title: "Productos terminados", sub: "tela, rieles, máquinas y armas, de regreso a los productores" });
    const fl = M.EXPORTS.map((ex, i) => {
      const g = asm(ex.key, root, { title: ex.name[0].toUpperCase() + ex.name.slice(1), sub: ex.where });
      const flights = ex.at.map(a => {
        const r = fader(map.growRoute(g, [a, LON], { pal: 'red', r: 0.04, lift: 0.1, arc: 0.12, name: `${ex.name}: a las fábricas` }), 'red');
        const back = map.growRoute(gg, [LON, a], { pal: 'blue', r: 0.03, lift: 0.1, arc: 0.08, name: "Productos terminados" });
        const tok = new THREE.Group(); g.add(tok); cargo(ex.key, tok, 'red', ex.name); tok.children.forEach(m => { m.userData.home = null; });
        const stand = new THREE.Group(); g.add(stand); cargo(ex.key, stand, 'red', ex.name); stand.position.copy(map.P(a[0], a[1], 0.12));
        const crate = new THREE.Group(); gg.add(crate); cargo('crate', crate, 'blue', "Productos terminados"); crate.children.forEach(m => { m.userData.home = null; });
        return { a, r, back, tok, stand, crate };
      });
      return { ex, i, flights };
    });
    let c0 = 0;
    const lbl = { cotton: [0, 1.1], rubber: [0, 1.0], palm: [-1.2, 0.9], sugar: [0, 1.0], wheat: [0, 1.0], guano: [-1.4, 0.4], minerals: [1.6, 0.6] };
    labels.push(mark("Londres", () => map.P(LON[0], LON[1], 0.4).add(V(-1.6, 0, -0.4))),
      ...fl.flatMap(({ ex, i, flights }) => flights.map((f, j) => mark(ex.name, () => { const u = M.exportU(c0, i); return u > 0.05 && j === 0 && frac(c0 / M.ECON.run) < 0.95 ? map.P(f.a[0], f.a[1], 0.4).add(V(lbl[ex.key][0], 0, lbl[ex.key][1])) : null; }))),
      mark("productos terminados", () => M.goodsU(c0) > 0.1 && frac(c0 / M.ECON.run) < 0.95 ? map.P(-30, 30, 1.6) : null, "vec blue"));
    ups.push(s => {
      c0 = s.c; const u = frac(s.c / M.ECON.run), e = ends(u, 0.04), g = M.goodsU(s.c);
      XL.set(t => e * smooth(0, 0.3, M.exportU(s.c, kind[t.i]) * 3));
      CL.all(0.5 * e);
      for (const { i, flights } of fl) {
        const w = M.exportU(s.c, i);
        for (const f of flights) {
          f.r.set(w, Math.max(0, w - 0.35) * (1 - g)); f.r.fade(e * (1 - 0.6 * g));
          sc(f.stand, e * smooth(0, 0.1, w) * 1.4);
          const k = w > 0.01 && w < 0.999 ? Math.sin(Math.PI * w) ** 0.3 : 0; sc(f.tok, k * 1.3);
          if (f.tok.visible) { f.tok.position.copy(f.r.at(w)).y += 0.05; face(f.tok, f.r.at(Math.max(w - 0.02, 0)), f.r.at(Math.min(w + 0.02, 1))); }
          f.back.set(g, Math.max(0, g - 0.4));
          const kb = g > 0.01 && g < 0.999 ? Math.sin(Math.PI * g) ** 0.3 * e : 0; sc(f.crate, kb * 1.1);
          if (f.crate.visible) f.crate.position.copy(f.back.at(g)).y += 0.05;
        }
      }
      map.flush();
    });
  }

  // ---------- 6.5 China, 1800–1900: opium in, silver out, the treaty ports, the spheres ----------
  {
    const X = ST.china, map = hexMap(root, 'asia', { at: [X, 0, 0], width: 34, crop: [72, 135, -3, 50], graticule: 10 });
    const sph = new Array(map.tiles.length).fill(null);
    for (const t of map.tiles) for (const sp of M.SPHERES) if (!sph[t.i] && t.country === 'China' && inPoly(sp.poly, t.lon, t.lat)) sph[t.i] = sp;
    for (const t of map.tiles) if (t.country === 'Taiwan') sph[t.i] = { pow: 'ot', y: 1895, name: "Japón: Taiwán" };
    const SL = {
      br: map.layer(asm('yangtze', root, { title: "Esfera británica", sub: "el valle del Yangtsé, con Hong Kong y Weihaiwei" }), { pal: 'red', name: "esfera británica", where: t => sph[t.i]?.pow === 'br' }),
      fr: map.layer(asm('frsphere', root, { title: "Esfera francesa", sub: "Yunnan, Guangxi y Guangzhouwan" }), { pal: 'blue', name: "esfera francesa", where: t => sph[t.i]?.pow === 'fr' }),
      ot: map.layer(asm('otsphere', root, { title: "Alemania, Rusia y Japón", sub: "Shandong, Manchuria, Fujian; Taiwán, colonia japonesa" }), { pal: 'dark', name: "esferas alemana, rusa y japonesa", where: t => sph[t.i]?.pow === 'ot' }),
    };
    const og = asm('opium', root, { title: "El comercio del opio", sub: "de la India británica a Cantón" });
    const route = map.route(og, M.OPIUM_ROUTE, { pal: 'red', tone: 'mid', r: 0.045, lift: 0.06, name: "Ruta del opio, de Calcuta a Cantón" });
    const boat = ship(og, { s: 0.9, sail: 'red', name: "Clíper del opio" });
    const silv = asm('silver', root, { title: "Plata", sub: "China pagaba el opio con plata: la sangría" });
    const ingots = [0, 1, 2].map(() => { const m = part(silv, box(0.24, 0.09, 0.12, 0.015), { pal: 'base', tone: 'hi', name: "Plata que sale" }); m.userData.home = null; return m; });
    // the chests landed in a year at Canton: one per thousand, stacked on a jetty out in the delta
    const cg = asm('chests', root, { title: "Cajones de opio al año", sub: "un cajón por cada mil" }), C0 = map.P(M.CANTON[0] + 1.4, M.CANTON[1] - 3.6, 0);
    part(cg, box(2.2, 0.08, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Embarcadero", pos: [C0.x, C0.y - 0.2, C0.z] });
    const chests = Array.from({ length: 40 }, (_, k) => { const m = part(cg, box(0.36, 0.2, 0.24, 0.02), { pal: 'red', tone: 'mid', name: "Cajón de opio (mil cajones)" }); m.userData.home = null; const l = Math.floor(k / 10), j = k % 10; m.slot = V(C0.x - 0.8 + 0.4 * (j % 5), C0.y - 0.06 + 0.21 * l, C0.z - 0.27 + 0.27 * Math.floor(j / 5) * 2); return m; });
    const pg = asm('ports', root, { title: "Puertos del tratado", sub: "abiertos al comercio extranjero por los tratados de 1842 y 1858–60" });
    const ports = M.PORTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'red', name: `${p.name}, abierto en ${p.y}`, s: 1.0 }) }));
    const hk = map.pin(pg, 114.17, 22.3, { pal: 'red', name: "Hong Kong, cedido en 1842", s: 1.3 });
    const tg = asm('taiping', root, { title: "La Rebelión Taiping", sub: "1850–1864, con capital en Nankín" });
    const tai = map.pin(tg, 118.8, 32.06, { pal: 'dark', name: "Nankín, capital taiping de 1853 a 1864", s: 1.3 });
    let year = M.CHINA.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    labels.push({ ...mark('', () => P(76, 9, 0.3), 'board'), text: () => `${Math.round(year)}` },
      mark("China de los Qing", () => P(103, 36)), mark("India británica", () => P(80, 24)), mark("Calcuta", () => P(...M.CALCUTTA, 0.5).add(V(-1.6, 0, 0.3))),
      mark("Cantón", () => P(...M.CANTON, 0.6).add(V(-1.2, 0, -0.4))), mark('opium', () => P(96, 7, 0.5), "vec red"),
      { ...mark('', () => year <= 1841 ? V(C0.x - 2.2, C0.y + 0.4, C0.z + 1.0) : null, 'tick'), text: () => year < M.LIN.y ? `unos ${(Math.round(M.opiumAt(year) / 500) * 500).toLocaleString('en-US')} cajones al año` : `${M.LIN.y}: ${M.LIN.chests.toLocaleString('en-US')} destruidos` },
      mark("Hong Kong 1842", () => year >= 1843 ? P(114.17, 22.3, 0.6).add(V(0.8, 0, 0.9)) : null),
      mark("Shanghái", () => year >= 1843 ? P(121.47, 31.23, 0.6).add(V(1.1, 0, 0)) : null),
      mark("Taiping", () => year >= 1853 && year < 1866 ? P(118.8, 32.06, 0.8).add(V(-1.2, 0, -0.3)) : null),
      mark("Manchuria (Rusia)", () => year >= 1899 ? P(126, 46) : null), mark("Shandong (Alemania)", () => year >= 1899 ? P(118.5, 36.6).add(V(1.6, 0, 0)) : null),
      mark("Yangtsé (Gran Bretaña)", () => year >= 1899 ? P(110, 30) : null), mark("Francia", () => year >= 1898 ? P(103.5, 23.8) : null));
    ups.push(s => {
      year = M.chinaYear(s.c);
      const u = frac(s.c / M.CHINA.run), e = ends(u, 0.03);
      for (const k of ['br', 'fr', 'ot']) SL[k].set(t => sph[t.i]?.pow === k ? e * smooth(sph[t.i].y, sph[t.i].y + 1.5, year) : 0);
      // a clipper runs the route five times a run, silver going back between its trips
      const w = frac(5 * s.c / M.CHINA.run), q = smooth(0.05, 0.95, w);
      sc(boat, e * Math.min(1, Math.sin(Math.PI * w) * 6)); if (boat.visible) { boat.position.copy(route.at(q)).y -= 0.04; face(boat, route.at(Math.max(q - 0.01, 0)), route.at(Math.min(q + 0.01, 1))); }
      ingots.forEach((m, k) => { const v = frac(5 * s.c / M.CHINA.run + 0.5 + k / 9), qq = 1 - smooth(0.05, 0.95, v); m.position.copy(route.at(qq)).y += 0.15; sc(m, e * Math.min(1, Math.sin(Math.PI * v) * 5)); });
      // the chests: a thousand to a chest, until Lin Zexu's destruction (1839), then the war (to 1842)
      const nC = year < M.LIN.y ? M.opiumAt(year) / 1000 : 40 * (1 - 0.5 * smooth(M.LIN.y, M.LIN.y + 0.7, year)) * (1 - smooth(1841, 1842.5, year));
      chests.forEach((m, k) => { const v = e * smooth(k, k + 0.8, nC); sc(m, v); m.position.copy(m.slot).y -= 0.2 * (1 - v); });
      ports.forEach(({ p, g }) => sc(g, e * smooth(p.y - 0.5, p.y + 1.5, year)));
      sc(hk, e * smooth(1841.5, 1843, year)); sc(tai, e * smooth(1852.5, 1854, year) * (1 - smooth(1864, 1866, year)));
      map.flush();
    });
  }

  // ---------- 6.6 and 6.7 the great circuits of migration; then the enclaves and the restrictions ----------
  {
    const X = ST.mig, map = hexMap(root, 'world', { at: [X, 0, 0], width: 40, crop: WORLD_CROP, graticule: 15 });
    const PER = 5;
    const circ = [...M.CIRCUITS.map(c => ({ c, pal: c.pal, routes: c.routes, title: c.short || c.name, sub: `${c.lo}–${c.hi} millones, ${M.MCKEOWN.from}–${M.MCKEOWN.to}` })),
      { c: { key: 'bound' }, pal: 'ink', routes: M.BOUND.flatMap(b => b.routes), title: "Trabajo forzado", sub: "indios contratados, trabajadores chinos por contrato, presidiarios" }];
    for (const k of circ) {
      k.g = asm(k.c.key, root, { title: k.title[0].toUpperCase() + k.title.slice(1), sub: k.sub });
      k.r = k.routes.map(pts => fader(map.growRoute(k.g, pts, { pal: k.pal, r: k.pal === 'ink' ? 0.022 : 0.045, lift: 0.12, arc: 0.03, name: k.title }), k.pal));
      k.folk = crowd(k.g, k.routes.length * PER, { pal: k.pal === 'ink' ? 'dark' : k.pal, tone: 'mid', name: k.c.key === 'bound' ? "Trabajadores forzados" : "Migrantes", o: [X, 0, 0], r: 24 });
    }
    const eg = asm('enclaves', root, { title: "Enclaves étnicos", sub: "los migrantes conservaron su idioma, su comida, su fe y sus lazos con su tierra" });
    const lg = asm('limits', root, { title: "Restricciones", sub: "sociedades receptoras que cerraron el paso a los migrantes" });
    const enc = M.ENCLAVES.map(p => ({ p, g: map.pin(eg, p.lon, p.lat, { pal: 'red', name: `${p.name}, desde aproximadamente ${p.y}`, s: 1.3 }) }));
    const lim = M.LIMITS.map(p => ({ p, g: map.pin(lg, p.lon, p.lat, { pal: 'blue', name: `${p.name}, ${p.y}`, s: 1.5 }) }));
    let look = 0, year = M.EFF.from, c0 = 0;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const MID = { atl: [-35, 44], south: [80, -2], north: [100, 58] };
    const EOFF = { 'chinatown-san-francisco': [-2.2, 0.3], 'irish-boston-and-new-york': [2.6, -0.2], 'italians-in-buenos-aires': [2.6, 0.3], 'indians-in-natal-and-trinidad': [-2.8, 0.4], 'chinese-in-singapore-and-malaya': [-2.0, 0.8], 'japanese-in-hawaii': [1.0, 0.8] };
    labels.push(
      ...M.CIRCUITS.map((c, i) => mark(`${c.lo}–${c.hi} millones`, () => look < 0.5 && M.migU(c0, i) > 0.6 ? P(...MID[c.key], 0.8) : null, `vec ${c.pal === 'dark' ? 'grey' : c.pal}`)),
      mark("trabajo forzado", () => look < 0.5 && M.migU(c0, 3) > 0.6 ? P(20, -38, 0.6) : null, "vec grey"),
      { ...mark('', () => look > 0.5 ? P(-150, -30, 0.3) : null, 'board'), text: () => `${Math.round(year)}` },
      ...enc.map(({ p }) => { const [dx, dz] = EOFF[p.key]; return mark(p.name, () => look > 0.5 && year >= p.y ? P(p.lon, p.lat, 0.8).add(V(dx, 0, dz)) : null); }),
      ...lim.map(({ p }, i) => mark(`${p.name.split(' (')[0]} ${p.y}`, () => look > 0.5 && year >= p.y ? P(p.lon, p.lat, 0.9).add(V(i ? -2.6 : 2.4, 0, i ? 0.6 : 0.6)) : null)));
    ups.push((s, lk) => {
      look = lk.eff || 0; c0 = s.c; year = M.effYear(s.c);
      const u = frac(s.c / M.MIG.run), e = ends(u, 0.04);
      circ.forEach((k, i) => {
        const w = M.migU(s.c, i);
        k.r.forEach(r => { r.set(Math.min(1, w * 1.4) * (1 - look)); r.fade(1 - look); });
        // walkers: PER on each route, each crossing it three times a run (an integer harmonic: the loop closes)
        k.folk.begin();
        k.r.forEach(r => { for (let j = 0; j < PER; j++) { const v = frac(3 * s.c / M.MIG.run + j / PER + i * 0.13), p = r.at(v); k.folk.put(p.x, p.y - 0.05, p.z, (1 - look) * smooth(0.6, 0.9, w) * Math.sin(Math.PI * v) ** 0.5 * 1.5); } });
        k.folk.end();
      });
      for (const { p, g } of enc) sc(g, look * e * smooth(p.y - 1, p.y + 2, year));
      for (const { p, g } of lim) sc(g, look * e * smooth(p.y - 1, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
  {
    const X = ST.cause, from = M.CAUSE.from, to = M.CAUSE.to, W = 30;
    const g = asm('line', root, { title: "La era imperial en una sola línea", sub: `${from}–${to}: las causas y sus efectos` });
    const tl = timeline(g, { at: [X, 0, 2.2], from, to, width: W, step: 10, label: 50, name: "Línea de tiempo" });
    labels.push(...tl.tickLabels());
    const ROWS = [["industria y comercio", 'red', "máquinas, materias primas, mercados"], ["imperio y resistencia", 'blue', "la conquista y las respuestas a ella"], ["gente en movimiento", 'dark', "migrantes libres, contratados y presidiarios"]];
    const rowG = ROWS.map(([n, , sub], r) => asm(`row${r}`, root, { title: n[0].toUpperCase() + n.slice(1), sub }));
    const RZ = r => -4.5 * r, nth = [0, 0, 0];
    const ev = M.EVENTS.map(e => ({ ...e, x: tl.X(e.y).x, z: RZ(e.row), side: nth[e.row]++ % 2 ? 1 : -1 }));
    ev.forEach(e => { e.m = part(rowG[e.row], box(0.62, 1, 0.62, 0.04), { pal: ROWS[e.row][1], tone: 'mid', name: `${e.name}, ${e.y}` }); e.m.userData.home = null; });
    const ag = asm('causes', root, { title: "Causa y efecto", sub: "qué llevó a qué" });
    const NA = 40, arcs = ev.filter(e => e.cause >= 0).map(e => {
      const c = ev[e.cause], geo = liveTube(NA, 0.035, 8), m = part(ag, geo, { pal: 'ink', tone: 'hi', name: `${c.name} → ${e.name}` }); m.userData.home = null;
      return { c, e, geo, m, pts: Array.from({ length: NA + 1 }, () => V()) };
    });
    const top = (e, h) => V(e.x, h + 0.1, e.z);
    let cy = from;
    labels.push(...ROWS.map(([n], r) => mark(n, () => V(tl.X(from).x + 1.8, 0.3, RZ(r) - 1.9), 'axis')),
      ...ev.map(e => mark(e.name, () => cy >= e.y ? V(e.x, 0.5, e.z + 0.85 * e.side) : null)),
      mark('', () => tl.X(cy, 0.3).add(V(0, 0.25, 0.1)), "vec red", () => `${Math.floor(cy)}`));
    const mk = part(g, box(0.14, 0.4, 0.6, 0.03), { pal: 'red', tone: 'hi', name: "El año" }); mk.userData.home = null;
    ups.push(s => {
      const u = frac(s.c / M.CAUSE.run), y = M.causeYear(s.c), f = ends(u, 0.05); cy = y;
      // each event's block opens out on the line just before its year, rises overshooting a little, and settles
      for (const e of ev) {
        const pop = smooth(e.y, e.y + 1, y) * (1 - smooth(e.y + 1, e.y + 3.5, y)), h = Math.max(0.6 * smooth(e.y, e.y + 2, y) * (1 + 0.45 * pop) * f, 1e-3);
        const w = Math.max(smooth(e.y - 1.2, e.y, y) * f, 1e-3);
        e.m.scale.set(w, h, w); e.m.position.set(e.x, h / 2, e.z); e.h = h;
      }
      for (const a of arcs) {
        const w = smooth(a.e.y, a.e.y + 4, y) * f;
        a.m.visible = w > 0.01; if (!a.m.visible) continue;
        const A = top(a.c, a.c.h), Bp = top(a.e, a.e.h), L = A.distanceTo(Bp);
        for (let i = 0; i <= NA; i++) { const t = w * i / NA; a.pts[i].lerpVectors(A, Bp, t); a.pts[i].y += Math.sin(Math.PI * t) * Math.min(0.4 + 0.12 * L, 2.4); }
        a.geo.update(a.pts);
      }
      mk.position.copy(tl.X(y, 0.2)); mk.scale.setScalar(Math.max(f, 1e-3));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
