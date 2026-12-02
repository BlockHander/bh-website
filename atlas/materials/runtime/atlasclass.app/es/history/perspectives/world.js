// The figure for 19th-century perspectives and political developments: one scene per idea along +x, the camera flying
// between them. Colour code (history/maps.js): red is what the page is about, blue the second party, dark a third,
// paper the rest.
//   cover   Italy and Germany unified, region by region, 1856–1871: red the Kingdom of Sardinia, then Italy; blue
//           Prussia, then Germany; dark the Austrian Empire and its Italian lands until it lost them
//   7.3     (look ally) the same map, 1871–1914: red Germany and its partners, blue the Entente, dark a power left
//           isolated or uncommitted; ink pins the crises
//   7.1     Europe in 1815: blue the Austrian Empire (Metternich's), dark the other four great powers, base the Ottoman
//           Empire; red pins the risings of 1820, 1830 and 1848; ink the Crimean War
//   7.2     the forms of nationalism on five plinths: red the forms that built nations, dark racial nationalism, blue
//           Zionism; Austria-Hungary's languages in 1910 as bars, red the two ruling nations of 1867, blue the rest
//   7.4     Darwin's tree: ink the branches, red one line of descent from the root to a living species, dark the extinct
//   7.5     red the Newtonian clockwork (positivism's certainty), blue Freud's mind; on the line, red the confident
//           ideas, blue those that unsettled them
//   7.6     Africa, 1870–1914: red Britain's colonies, blue France's, dark the other powers'; Ethiopia and Liberia in paper
//   7.7     the empires in 1914: red British, blue French, dark the other European powers'; ink pins the answers to empire,
//           paper pins the crises between the powers
//   7.8     four easels painted in turn; red the one colour each painting is about
//   7.9     nations and alliances red, empire blue, ideas and arts dark; causes linked in ink
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, bars, rod, setRod } from '../kit.js';
import { hexMap, ship, army, pawn, house, timeline } from '../maps-europe.js';
import * as M from './model.js';

export const ST = { uni: 0, ctx: 48, nat: 96, tree: 134, mod: 168, afr: 206, emp: 254, art: 304, cause: 344 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const WORLD_CROP = [-165, 182, -47, 64.5];

// each tile's date: the first rule that holds it, filling from its seed between d0 and d1
function spread(map, rules) {
  const date = new Float32Array(map.tiles.length).fill(Infinity), rule = new Array(map.tiles.length).fill(null);
  for (const r of rules) {
    const mine = map.tiles.filter(t => rule[t.i] === null && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
    for (const t of mine) { rule[t.i] = r; date[t.i] = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far; }
  }
  return { date, rule };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover and 7.3: Italy and Germany unified; then the alliances on the same map ----------
  {
    const X = ST.uni, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 26, graticule: 5 });
    const { date, rule } = spread(map, M.STEPS);
    const side = t => rule[t.i]?.side;
    const it = map.layer(asm('italy', root, { title: "Italia unificada", sub: "Piamonte-Cerdeña, 1859–1870" }), { pal: 'red', name: "El Reino de Cerdeña, luego Italia", where: t => side(t) === 'it' });
    const de = map.layer(asm('germany', root, { title: "Alemania unificada", sub: "Prusia, 1864–1871" }), { pal: 'blue', name: "Prusia, luego Alemania", where: t => side(t) === 'de' });
    const aus = new Float32Array(map.tiles.length).fill(-1);
    for (const t of map.tiles) { const a = M.AUSTRIA_IT.find(r => r.where(t)); if (a) aus[t.i] = a.until; }
    const at = map.layer(asm('austria', root, { title: "El Imperio austriaco", sub: "el perdedor de ambas unificaciones" }), { pal: 'dark', name: "Dominio austriaco", where: t => aus[t.i] > 0, lift: 0.06 });
    // the alliances: each power's tiles in all three layers, shown in the one its bloc is in that year
    const pw = new Array(map.tiles.length).fill(null);
    for (const t of map.tiles) for (const [k, p] of Object.entries(M.POWERS)) if (!pw[t.i] && p.where(t)) pw[t.i] = k;
    const bosnia = t => t.country === 'Bosnia and Herz.';
    const H = { de: 1, ah: 0.72, it: 0.86, ru: 0.6, fr: 1, gb: 0.8 };   // a height each, so a bloc's members keep their borders
    const AL = {
      red: map.layer(asm('triple', root, { title: "Alemania y sus socios", sub: "El sistema de Bismarck, luego la Triple Alianza" }), { pal: 'red', name: "Aliada de Alemania", where: t => !!pw[t.i] }),
      blue: map.layer(asm('entente', root, { title: "La Entente", sub: "Francia y Rusia (1894), Gran Bretaña (1904–1907)" }), { pal: 'blue', name: "La Entente", where: t => !!pw[t.i] }),
      dark: map.layer(asm('isolated', root, { title: "Aislada o sin compromisos", sub: "Francia hasta 1894, Gran Bretaña hasta 1904" }), { pal: 'dark', name: "Aislada o sin compromisos", where: t => !!pw[t.i] }),
    };
    const PAL = { it: 'red', de: 'blue' };
    const pg = asm('uniplaces', root, { title: "Lugares de la unificación", sub: "cada uno se levanta en su año" });
    const places = M.UNI_PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: PAL[p.side], name: p.name, s: 1.1 }) }));
    const cg = asm('crises', root, { title: "Las crisis", sub: "De Berlín 1878 a Sarajevo 1914" });
    const crises = M.CRISES.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { name: `${p.name}, ${Math.floor(p.y)}`, s: 1.3 }) }));
    let yU = M.UNI.from, yA = M.ALLY.from, look = 0;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const U = (html, lo, la, from, to = 9999, dx = 0, dz = 0) => mark(html, () => look < 0.5 && yU >= from && yU < to ? P(lo, la).add(V(dx, 0, dz)) : null);
    const A = (k, lo, la) => mark(M.POWERS[k].name, () => look > 0.5 ? P(lo, la, 0.6) : null);
    const COFF = { berlin: [1.7, -0.4], tangier: [1.5, 0.4], bosnia: [-1.9, 0.2], balkan: [1.7, 0.3], sarajevo: [-1.5, 0.7] };
    labels.push(
      { ...mark('', () => P(-9, 36, 0.3), 'board'), text: () => `${Math.floor(look > 0.5 ? yA : yU)}` },
      U("Reino de Cerdeña", 8.2, 44.6, 1815, 1861.2, -2.4, 0.2), U("Reino de Italia", 13.5, 42.2, 1861.2), U("Prusia", 13.2, 52.6, 1815, 1867.3), U("Confederación de Alemania del Norte", 10.5, 52.4, 1867.3, 1871),
      U("Imperio alemán", 10.4, 51.2, 1871.05), U("Austria", 15.0, 47.6, 1815), U("los Estados Pontificios", 12.8, 42.5, 1815, 1860.7, 1.4, 0), U("Roma", 12.5, 41.9, 1860.7, 1870.72, -1.0, 0.3),
      U("las Dos Sicilias", 15.6, 39.6, 1815, 1860.37), U("Venecia (austriaca)", 12.1, 45.7, 1859.6, 1866.8, 1.8, -0.4), U('Alsace-Lorraine', 7.2, 48.6, 1871.36, 9999, -2.1, 0.4),
      ...places.map(({ p }) => mark(p.name, () => look < 0.5 && yU >= p.y + 0.3 && !['turin', 'berlin'].includes(p.key) ? P(p.lon, p.lat, 0.8).add(V(p.key === 'sedan' ? -1.2 : 1.4, 0, 0)) : null)),
      A('de', 10.4, 51.2), A('ah', 17.5, 47.6), A('it', 13.5, 42.2), A('ru', 33, 55), A('fr', 2.5, 46.8), A('gb', -2.0, 53.3),
      ...crises.map(({ p }) => { const [dx, dz] = COFF[p.key]; return mark(`${p.name} ${Math.floor(p.y)}`, () => look > 0.5 && yA >= p.y + 0.4 ? P(p.lon, p.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push((s, lk) => {
      look = lk.ally || 0; yU = M.uniYear(s.c); yA = M.allyYear(s.c);
      const show = 1 - look, u = frac(s.c / M.UNI.run), e = ends(u, 0.03), ramp = t => smooth(date[t.i], date[t.i] + 0.6, yU) * (date[t.i] < 1816 ? 1 : e);
      it.set(t => show * (side(t) === 'it' ? ramp(t) * (M.isSavoy(t) ? 1 - smooth(M.SAVOY_LOST - 0.1, M.SAVOY_LOST + 0.4, yU) : 1) : 0));
      de.set(t => show * (side(t) === 'de' ? ramp(t) : 0));
      at.set(t => show * 0.6 * (1 - smooth(aus[t.i] - 0.1, aus[t.i] + 0.5, yU)));
      for (const k of ['red', 'blue', 'dark']) AL[k].set(t => { const p = pw[t.i]; if (!p || (bosnia(t) && yA < M.BOSNIA_OCCUPIED)) return 0; return M.blocOf(p, yA) === k ? look * e * H[p] : 0; });
      for (const { p, g } of places) sc(g, show * e * smooth(p.y - 0.3, p.y + 0.5, yU));
      for (const { p, g } of crises) sc(g, look * e * smooth(p.y - 0.3, p.y + 0.6, yA));
      map.flush();
    });
  }

  // ---------- 7.1 the Vienna settlement, the risings against it, and the Crimean War ----------
  {
    const X = ST.ctx, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 26, graticule: 5 });
    const own = new Array(map.tiles.length).fill(null);
    for (const t of map.tiles) own[t.i] = M.POWERS_1815.find(p => p.where(t)) || null;
    const ag = asm('austria15', root, { title: "El Imperio austriaco", sub: "La de Metternich, la clave de bóveda del orden" });
    const gg = asm('greatpowers', root, { title: "Las demás grandes potencias", sub: "Gran Bretaña, Francia, Prusia, Rusia" });
    const og = asm('ottoman', root, { title: "El Imperio otomano", sub: "«el hombre enfermo de Europa»" });
    const L = M.POWERS_1815.map(p => ({ p, l: map.layer(p.key === 'austria' ? ag : ['ottoman', 'greece'].includes(p.key) ? og : gg, { pal: p.key === 'austria' ? 'blue' : ['ottoman', 'greece'].includes(p.key) ? 'base' : 'dark', name: cap(p.name), lift: p.lift, where: t => own[t.i] === p }) }));
    const rg = asm('revolts', root, { title: "Levantamientos contra el orden de Viena", sub: '1820–1821, 1830, 1848–1849' });
    const pins = M.REVOLTS.map(r => ({ r, g: map.pin(rg, r.lon, r.lat, { pal: 'red', name: `${r.name}, ${Math.floor(r.y)}`, s: 1.2 }) }));
    const kg = asm('crimea', root, { title: "La Guerra de Crimea", sub: `${M.CRIMEA.from}–${M.CRIMEA.to}: el Concierto roto` });
    const cp = map.pin(kg, M.CRIMEA.lon, M.CRIMEA.lat, { name: `${M.CRIMEA.place}, ${M.CRIMEA.from}–${M.CRIMEA.to}`, s: 1.8 });
    const armies = [army(kg, { pal: 'blue', name: "Ejércitos británico y francés", s: 1.4 }), army(kg, { pal: 'dark', name: "Ejército ruso", s: 1.4 })];
    const a0 = map.P(M.CRIMEA.lon - 1.2, M.CRIMEA.lat - 0.6, 0.05), a1 = map.P(M.CRIMEA.lon + 1.4, M.CRIMEA.lat + 0.5, 0.05);
    armies[1].rotation.y = Math.PI; armies.forEach(a => a.children.forEach(m => { m.userData.home = null; }));
    let year = M.CTX.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const wave = () => year >= 1848 ? 1848 : year >= 1830 ? 1830 : 1820;
    const OFF = { cadiz: [1.2, 0.3], naples: [1.3, 0.3], greece: [1.3, 0.2], decembrists: [-2.2, 0], paris1830: [-1.2, -0.4], brussels: [1.4, -0.3], warsaw: [1.4, 0],
      paris1848: [-1.2, -0.4], vienna: [1.3, 0.3], milan: [-1.1, 0.4], budapest: [1.6, 0.3], berlin: [1.2, -0.4], frankfurt: [-1.8, -0.2], prague: [0.6, -0.6], rome: [-1.0, 0.5] };
    labels.push({ ...mark('', () => P(-9, 36, 0.3), 'board'), text: () => `${Math.floor(year)}` },
      mark("Austria", () => P(16.5, 47.4, 0.6)), mark("Prusia", () => P(14.5, 53.2, 0.6)), mark('Russia', () => P(36, 55, 0.5)), mark('France', () => P(2.5, 46.8, 0.5)), mark("Gran Bretaña", () => P(-2.2, 53.3, 0.5)),
      mark("Imperio otomano", () => P(33, 39.3, 0.4)), mark("Grecia 1830", () => year >= 1830 ? P(22, 38.7, 0.4).add(V(-1.6, 0, 0)) : null),
      ...pins.map(({ r }) => { const [dx, dz] = OFF[r.key]; return mark(`${r.name} ${Math.floor(r.y)}`, () => r.wave === wave() && year >= r.y + 0.2 && year < M.CRIMEA.from ? P(r.lon, r.lat, 0.8).add(V(dx, 0, dz)) : null); }),
      mark(`Guerra de Crimea ${M.CRIMEA.from}–${M.CRIMEA.to}`, () => year >= M.CRIMEA.from + 0.5 ? P(M.CRIMEA.lon, M.CRIMEA.lat, 1).add(V(0, 0, 1.4)) : null));
    ups.push(s => {
      year = M.ctxYear(s.c);
      const e = ends(frac(s.c / M.CTX.run), 0.03);
      for (const { p, l } of L) l.all(e * 0.6 * (p.until ? 1 - smooth(p.until - 0.2, p.until + 0.6, year) : 1));
      const w = wave();
      for (const { r, g } of pins) sc(g, e * smooth(r.y - 0.2, r.y + 0.4, year) * (r.wave === w ? 1.2 : 0.65) * (year >= M.CRIMEA.from ? 0.75 : 1));
      const k = e * smooth(M.CRIMEA.from + 0.3, M.CRIMEA.from + 1, year); sc(cp, k);
      // the armies close on Sevastopol and stand off, twice over the war's years
      const q = M.sweep(s.c, 0, 0.5, M.CTX.run / 4);
      armies.forEach((a, i) => { sc(a, k); a.position.lerpVectors(i ? a1 : a0, map.P(M.CRIMEA.lon, M.CRIMEA.lat, 0.05), 0.2 + q * 0.4); });
      map.flush();
    });
  }

  // ---------- 7.2 nationalism's forms on five plinths; Austria-Hungary's languages, 1910 ----------
  {
    const X = ST.nat, ZP = 1.4, XS = [-7.2, -3.6, 0, 3.6, 7.2].map(x => X + x), items = [];
    const PALS = ['red', 'red', 'red', 'dark', 'blue'];
    const G = M.FORMS.map(f => asm(f.key, root, { title: `${cap(f.name)}${f.key === 'zion' ? '' : ' nationalism'}`, sub: f.who }));
    G.forEach((g, i) => { part(g, box(3.0, 0.3, 2.4, 0.04), { pal: 'base', tone: 'mid', name: `Pedestal: ${M.FORMS[i].name}`, pos: [XS[i], 0.15, ZP] }); const o = new THREE.Group(); g.add(o); o.position.set(XS[i], 0.3, ZP); items.push(o); });
    // romantic: a book of folk tales, and the forest they came from
    { const o = items[0], p = PALS[0];
      for (let k = 0; k < 3; k++) part(o, box(0.62, 0.12, 0.44, 0.02), { pal: k === 1 ? p : 'paper', tone: 'mid', name: "Los cuentos de los Grimm (1812)", pos: [-0.5, 0.06 + 0.12 * k, 0.5], rot: [0, 0.15 * k, 0], ex: [0, 0.3, 0.2] });
      for (const [x, z, h] of [[0.4, -0.4, 1.0], [0.9, -0.1, 0.8], [0.2, 0.2, 0.7]]) { part(o, cyl(0.04, h * 0.4, 8), { pal: 'dark', tone: 'mid', name: "El bosque alemán", pos: [x, h * 0.2, z] }); part(o, new THREE.ConeGeometry(0.24, h * 0.8, 14), { pal: 'paper', tone: 'mid', name: "El bosque alemán", pos: [x, h * 0.4 + h * 0.4, z] }); } }
    // liberal: a constitution and a ballot box
    { const o = items[1], p = PALS[1];
      part(o, box(0.6, 0.5, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: "Urna", pos: [0.45, 0.25, -0.1] });
      part(o, box(0.3, 0.02, 0.06, 0.005), { pal: 'ink', tone: 'mid', name: "Urna", pos: [0.45, 0.51, -0.1] });
      const ballot = part(o, box(0.22, 0.3, 0.02, 0.005), { pal: p, tone: 'mid', name: "Una papeleta", pos: [0.45, 0.7, -0.1] }); ballot.userData.home = null; o.ballot = ballot;
      part(o, cyl(0.1, 0.8, 16), { pal: p, tone: 'mid', name: "Una constitución", pos: [-0.5, 0.1, 0.4], rot: [0, 0, Math.PI / 2], ex: [-0.2, 0.3, 0.2] });
      part(o, box(0.7, 0.01, 0.5, 0.005), { pal: 'paper', tone: 'mid', name: "Una constitución", pos: [-0.5, 0.01, 0.0] }); }
    // conservative state-building: separate states slide together under one crown
    { const o = items[2], p = PALS[2], blocks = [];
      for (const [x, z, w, h] of [[-0.75, 0.2, 0.5, 0.35], [0.75, 0.2, 0.5, 0.3], [0, -0.55, 0.6, 0.4], [0, 0.65, 0.45, 0.25]]) { const m = part(o, box(w, h, 0.45, 0.03), { pal: 'paper', tone: 'mid', name: "Un Estado pequeño", pos: [x, h / 2, z] }); m.userData.home = null; m.home0 = V(x, h / 2, z); blocks.push(m); }
      const crown = new THREE.Group(); o.add(crown); crown.position.set(0, 0.85, 0);
      part(crown, cyl(0.32, 0.12, 24), { pal: p, tone: 'hi', name: "Una corona" });
      for (let k = 0; k < 6; k++) { const a = TAU * k / 6; part(crown, new THREE.ConeGeometry(0.06, 0.18, 8), { pal: p, tone: 'hi', name: "Una corona", pos: [0.28 * Math.cos(a), 0.14, 0.28 * Math.sin(a)] }); }
      o.blocks = blocks; o.crown = crown; }
    // racial nationalism: a newspaper, and one person walled off from the crowd
    { const o = items[3], p = PALS[3];
      for (let k = 0; k < 3; k++) part(o, box(0.7, 0.03, 0.5, 0.005), { pal: k === 2 ? p : 'paper', tone: 'mid', name: "La prensa del caso Dreyfus", pos: [-0.55, 0.02 + 0.03 * k, 0.45], rot: [0, 0.2 * k - 0.2, 0], ex: [0, 0.3, 0.2] });
      for (const [x, z] of [[0.2, -0.5], [0.5, -0.6], [0.35, -0.25], [0.7, -0.35]]) pawn(o, { pal: 'paper', name: "La nación, como la dibujaban los racistas", s: 1.3 }).position.set(x, 0, z);
      part(o, box(0.06, 0.45, 0.9, 0.01), { pal: p, tone: 'mid', name: "Un muro de exclusión", pos: [0.95, 0.22, 0.05] });
      pawn(o, { pal: p, name: "Excluidos", s: 1.3 }).position.set(1.2, 0, 0.35); }
    // Zionism: a ship out of Europe, and a settlement
    { const o = items[4], p = PALS[4];
      const sh = ship(o, { pal: 'paper', sail: p, name: "Emigrantes", s: 1.3 }); sh.position.set(-0.45, 0.02, 0.35); o.ship = sh;
      const h = house(o, { pal: 'paper', roof: p, name: "Un acuerdo", w: 0.55, d: 0.45, h: 0.32 }); h.position.set(0.6, 0, -0.4);
      house(o, { pal: 'paper', roof: 'base', name: "Un acuerdo", w: 0.4, d: 0.35, h: 0.25 }).position.set(0.95, 0, 0.25); }
    // Austria-Hungary's languages, 1910: German and Hungarian red (the two nations of the 1867 compromise), the rest blue
    const ux = 1.5, uy = 0.18, n = M.AH1910.langs.length, Bd = graphBoard(root, { at: [X - (n / 2) * ux, 0.8, -2.6], x: [0, n], y: [0, 25], unit: [ux, uy], grid: [1, 5], ticks: [100, 5] });
    const lg = asm('langs', root, { title: "Las lenguas de Austria-Hungría, 1910", sub: "porcentaje de 51.4 millones (censo)" });
    const BR = bars(Bd, lg, 2, { pal: 'red', name: "Las dos naciones de 1867", depth: 0.2 }), BB = bars(Bd, lg, n - 2, { pal: 'blue', name: "Las demás nacionalidades", depth: 0.2 });
    let c0 = 0;
    labels.push(...Bd.tickLabels({ xName: '', yName: "% de la población", xTicks: false }),
      ...M.AH1910.langs.map(([nm], i) => mark(nm, () => V(Bd.P(i + 0.5, 0).x, Bd.P(0, i % 2 ? -3.6 : -1.8).y, -2.55), 'tick')),
      ...M.AH1910.langs.map(([nm], i) => mark(`${M.ahPct(nm).toFixed(1)}`, () => M.barU(c0, i) > 0.95 ? Bd.P(i + 0.5, M.ahPct(nm) + 1.6, 0.2) : null, 'tick')),
      ...M.FORMS.map((f, i) => mark(f.name.split(' ')[0], () => V(XS[i], 0.2, ZP + 1.6), 'axis')));
    ups.push(s => {
      c0 = s.c;
      const h = i => M.ahPct(M.AH1910.langs[i][0]) * M.barU(s.c, i);
      BR.set([0, 1].map(i => [i + 0.15, i + 0.85, h(i)])); BB.set(Array.from({ length: n - 2 }, (_, j) => [j + 2.15, j + 2.85, h(j + 2)]));
      items.forEach((o, i) => { const k = M.formU(s.c, i); sc(o, k); o.position.y = 0.3 - 0.3 * (1 - k); });
      // the ballot drops into its box three times a run; the states slide together under the crown twice; the ship rocks
      const b = frac(3 * s.c / M.NAT.run); items[1].ballot.position.set(0.45, 0.9 - 0.45 * smooth(0.2, 0.7, b), -0.1); items[1].ballot.visible = b < 0.75;
      const j = M.sweep(s.c, 1, 0, M.NAT.run / 2);
      items[2].blocks.forEach(m => m.position.set(m.home0.x * (1 + 0.6 * j), m.home0.y, m.home0.z * (1 + 0.6 * j)));
      items[2].crown.position.y = 0.55 + 0.6 * j; items[2].crown.rotation.y = TAU * s.c / M.NAT.run;
      items[4].ship.rotation.z = 0.05 * Math.sin(TAU * 4 * s.c / M.NAT.run); items[4].ship.position.y = 0.02 + 0.02 * Math.sin(TAU * 3 * s.c / M.NAT.run);
    });
  }

  // ---------- 7.4 Darwin's tree of life: branching, extinction, one line of descent; the books that followed ----------
  {
    const X = ST.tree, Y0 = 0.6, DY = 1.15, L = M.TREE.levels;
    let seed = M.TREE.seed; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    // a random branching: each lineage splits, carries on, or dies out; living lineages reach the top
    const nodes = [{ lv: 0, parent: -1, kids: [] }];
    const grow = i => { const nd = nodes[i]; if (nd.lv >= L) return; if (nd.lv >= 2 && rand() < 0.16) { nd.dead = true; return; }
      const k = nd.lv === 0 ? 2 : rand() < 0.62 ? 2 : 1;
      for (let j = 0; j < k; j++) { nodes.push({ lv: nd.lv + 1, parent: i, kids: [] }); nd.kids.push(nodes.length - 1); grow(nodes.length - 1); } };
    grow(0);
    // leaves left to right, each node over the middle of its leaves
    let slot = 0; const place = i => { const nd = nodes[i]; if (!nd.kids.length) { nd.x = slot++; return nd.x; } const xs = nd.kids.map(place); nd.x = (Math.min(...xs) + Math.max(...xs)) / 2; return nd.x; };
    place(0);
    const W = 13 / Math.max(slot - 1, 1), pos = nd => V(X + (nd.x - (slot - 1) / 2) * W, Y0 + nd.lv * DY, 0);
    const tops = nodes.filter(nd => !nd.kids.length && nd.lv === L), pick = tops[Math.floor(tops.length * 0.62)];
    const line = new Set(); for (let nd = pick; nd; nd = nodes[nd.parent]) { line.add(nd); if (nd.parent < 0) break; }
    const tg = asm('tree', root, { title: "El árbol de la vida", sub: "descendencia con modificación a partir de ancestros comunes" });
    const rg = asm('lineage', root, { title: "Una línea de descendencia", sub: "del ancestro común a una especie viva" });
    const xg = asm('extinct', root, { title: "Líneas extintas", sub: "ramas que la selección natural eliminó" });
    part(tg, box(15, 0.12, 2.2, 0.03), { pal: 'base', tone: 'lo', name: "Base del árbol", pos: [X, 0.06, 0] });
    const segs = nodes.slice(1).map(nd => { const red = line.has(nd); const m = rod(red ? rg : tg, { r: red ? 0.06 : 0.045, pal: red ? 'red' : 'ink', tone: red ? 'hi' : 'mid', name: red ? "Una línea de descendencia" : "Una rama" }); return { nd, m, A: pos(nodes[nd.parent]), B: pos(nd) }; });
    part(rg, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'hi', name: "El ancestro común", pos: pos(nodes[0]).toArray() });
    const tips = nodes.filter(nd => !nd.kids.length).map(nd => { const dead = nd.lv < L || nd.dead; const g = dead ? xg : line.has(nd) ? rg : tg;
      const m = part(g, dead ? box(0.3, 0.06, 0.3, 0.01) : new THREE.SphereGeometry(0.12, 14, 10), { pal: dead ? 'dark' : line.has(nd) ? 'red' : 'paper', tone: 'hi', name: dead ? "Una especie extinta" : "Una especie viva", pos: pos(nd).toArray() }); m.userData.home = null; return { nd, m, at: pos(nd) }; });
    // the books: Darwin's Origin (1859) and Spencer's Principles of Biology (1864), on a stand beside the tree
    const og = asm('origin', root, { title: "El origen de las especies", sub: `${M.TREE.origin}: selección natural` }), sg = asm('spencer', root, { title: "Darwinismo social", sub: `La «supervivencia del más apto» de Spencer, ${M.TREE.spencer}` });
    const BX = X + 9.0;
    part(og, box(1.4, 0.8, 1.2, 0.03), { pal: 'base', tone: 'mid', name: "Soporte", pos: [BX, 0.4, 0.6] });
    part(og, box(0.8, 0.2, 1.0, 0.03), { pal: 'red', tone: 'mid', name: "El origen de las especies (1859)", pos: [BX, 0.9, 0.6], ex: [0, 0.4, 0] });
    part(sg, box(1.4, 0.5, 1.2, 0.03), { pal: 'base', tone: 'mid', name: "Soporte", pos: [BX + 2.4, 0.25, 0.6] });
    part(sg, box(0.8, 0.18, 1.0, 0.03), { pal: 'dark', tone: 'mid', name: "Spencer, Principios de biología (1864)", pos: [BX + 2.4, 0.59, 0.6], ex: [0, 0.4, 0] });
    let u0 = 0;
    labels.push(mark("ancestro común", () => pos(nodes[0]).add(V(0, -0.4, 0.8))), mark("especies vivas", () => u0 > 0.95 ? pos(tops[0]).add(V(-1.2, 0.5, 0)) : null),
      mark('extinct', () => { const d = tips.find(t => t.nd.lv < L || t.nd.dead); return d && u0 > (d.nd.lv + 1) / (L + 1) ? d.at.clone().add(V(0, 0.4, 0.3)) : null; }, "vec grey"),
      mark("una línea de descendencia", () => u0 > 0.95 ? pos(pick).add(V(1.6, 0.5, 0)) : null, "vec red"),
      mark(`Darwin, ${M.TREE.origin}`, () => V(BX, 1.5, 0.6), 'axis'), mark(`Spencer, ${M.TREE.spencer}`, () => V(BX + 2.4, 1.1, 0.6), 'axis'));
    ups.push(s => {
      const u = M.treeU(s.c); u0 = u;
      // each level grows in its own slice of the run: the trunk first, the living tips last
      for (const { nd, m, A, B } of segs) { const g = smooth((nd.lv - 1) / L, nd.lv / L, u); if (g < 0.01) { m.visible = false; continue; } setRod(m, A, A.clone().lerp(B, g)); }
      for (const t of tips) sc(t.m, smooth(t.nd.lv / L, t.nd.lv / L + 0.06, u) * 1);
    });
  }

  // ---------- 7.5 the clockwork universe and Freud's mind; the ideas on one line ----------
  {
    const X = ST.mod, OX = X - 5.2, IX = X + 5.2;
    const og = asm('orrery', root, { title: "El universo como mecanismo de relojería", sub: "La física de Newton y la fe del positivismo en ella" });
    part(og, cyl(1.1, 0.3, 32), { pal: 'base', tone: 'mid', name: "Base del planetario", pos: [OX, 0.15, 0] });
    part(og, cyl(0.06, 1.4, 12), { pal: 'dark', tone: 'mid', name: "Eje del planetario", pos: [OX, 1.0, 0] });
    part(og, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'hi', name: "El sol", pos: [OX, 1.8, 0] });
    const arms = M.PLANETS.map((p, i) => { const g = new THREE.Group(); og.add(g); g.position.set(OX, 1.8, 0);
      const a = part(g, box(p.r, 0.04, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Brazo del planetario", pos: [p.r / 2, 0, 0] });
      const b = part(g, new THREE.SphereGeometry(0.12 + 0.03 * i, 16, 12), { pal: i === 1 ? 'red' : 'paper', tone: 'hi', name: "Un planeta", pos: [p.r, 0, 0] });
      a.userData.home = b.userData.home = null; return g; });
    const mg = asm('mind', root, { title: "La mente de Freud", sub: "un poco por encima de la superficie, la mayor parte por debajo" });
    const ice = new THREE.Group(); mg.add(ice); ice.position.set(IX, 0, 0);
    const geo = new THREE.OctahedronGeometry(1.0, 1); geo.scale(1, 1.5, 1);
    const berg = part(ice, geo, { pal: 'paper', tone: 'mid', name: "La mente: lo consciente arriba, lo inconsciente abajo" }); berg.userData.home = null;
    part(mg, box(3.4, 0.04, 2.6, 0.01), { pal: 'blue', tone: 'lo', name: "La superficie de la conciencia", pos: [IX, 1.3, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    part(mg, box(3.4, 0.06, 2.6, 0.02), { pal: 'base', tone: 'faint', name: "Piso", pos: [IX, -1.1, 0] });
    // the ideas on one line, rising in their years: red the confident (positivism, Darwin, Marx), blue the unsettling
    const tl = timeline(root, { at: [X, -1.1, 3.0], from: M.MODT.from, to: M.MODT.to, width: 17, step: 5, label: 25, name: "Línea de tiempo" });
    const ig = asm('ideas', root, { title: "De la certeza a la duda", sub: "De Comte a Sorel, 1830–1908" });
    const marks = M.IDEAS.map((d, i) => { const m = part(ig, box(0.36, 1, 0.36, 0.03), { pal: d.side === 'old' ? 'red' : 'blue', tone: 'mid', name: `${d.who}, ${Math.floor(d.y)}` }); m.userData.home = null; return { d, m, x: tl.X(d.y).x, z: 3.0 + (i % 2 ? -0.5 : 0.5) }; });
    const yr = part(root, box(0.1, 0.3, 0.5, 0.02), { pal: 'red', tone: 'hi', name: "El año" }); yr.userData.home = null;
    let year = M.MODT.from;
    labels.push(...tl.tickLabels(), mark('conscious', () => V(IX + 1.6, 1.9, 0.8), 'axis'), mark('unconscious', () => V(IX + 1.8, 0.2, 0.8), 'axis'),
      mark("El mecanismo de relojería de Newton", () => V(OX, 3.0, 0), 'axis'),
      ...marks.map(({ d, x, z }, i) => mark(d.who.split(' ').pop(), () => year >= d.y ? V(x, -0.4 + 0.55 * (i % 3), z + (z > 3 ? 0.5 : -0.5)) : null)),
      mark('', () => tl.X(year, 0.3).add(V(0, -0.7, 0.1)), "vec red", () => `${Math.floor(year)}`));
    ups.push(s => {
      year = M.modYear(s.c); const d = M.doubtU(s.c), f = ends(frac(s.c / M.MOD.run), 0.05);
      // whole turns a run, so the clockwork closes; as doubt grows, each orbit tips off its plane and back
      arms.forEach((g, i) => { const p = M.PLANETS[i]; g.rotation.set(d * 0.35 * Math.sin(TAU * (i + 1) * s.c / M.MOD.run), TAU * p.n * s.c / M.MOD.run, d * 0.25 * Math.cos(TAU * 2 * s.c / M.MOD.run)); });
      berg.position.y = 0.75 + 0.1 * Math.sin(TAU * 2 * s.c / M.MOD.run); berg.rotation.y = TAU * s.c / M.MOD.run;
      for (const m of marks) { const h = Math.max(0.8 * smooth(m.d.y, m.d.y + 2, year) * f, 1e-3); m.m.scale.set(1, h, 1); m.m.position.set(m.x, -1.1 + 0.06 + h / 2, m.z); m.m.visible = h > 2e-3; }
      yr.position.copy(tl.X(year, 0.2)); yr.scale.setScalar(Math.max(f, 1e-3));
    });
  }

  // ---------- 7.6 the scramble for Africa, 1870–1914 ----------
  {
    // the map's units per degree of latitude (54 across its 170°, at 25°N), so the crop's middle (17.5°E, 1°N) lands on X
    const X = ST.afr, K = 54 / (170 * Math.cos(25 * Math.PI / 180)), map = hexMap(root, 'afroeurasia', { at: [X + (65 - 17.5) * Math.cos(25 * Math.PI / 180) * K, 0, -(13 - 1) * K], width: 54, crop: [-20, 55, -36, 38], graticule: 10 });
    const { date, rule } = spread(map, M.AFRICA), pow = t => rule[t.i]?.pow;
    const br = map.layer(asm('britain', root, { title: "El África británica", sub: "De Egipto a El Cabo, y África occidental" }), { pal: 'red', name: "colonias y protectorados británicos", where: t => pow(t) === 'br' });
    const fr = map.layer(asm('france', root, { title: "El África francesa", sub: "el Magreb, África occidental y ecuatorial, Madagascar" }), { pal: 'blue', name: "colonias y protectorados franceses", where: t => pow(t) === 'fr' });
    const ot = map.layer(asm('others', root, { title: "Las demás potencias", sub: "el rey de Bélgica, Alemania, Portugal, Italia, España" }), { pal: 'dark', name: "dominio belga, alemán, portugués, italiano y español", where: t => pow(t) === 'ot' });
    const ind = map.layer(asm('independent', root, { title: "Independientes en 1914", sub: "Etiopía y Liberia" }), { pal: 'paper', tone: 'hi', name: "Etiopía y Liberia", where: t => M.INDEPENDENT.includes(t.country), lift: 0.1 });
    const pg = asm('afrplaces', root, { title: "Lugares del reparto", sub: "cada uno se levanta en su año" });
    const PL = [{ name: "Canal de Suez", y: 1869, lon: 32.35, lat: 30.6, dx: 1.6 }, { name: "Omdurmán", y: 1898, lon: 32.48, lat: 15.65, dx: -2.4 }, { name: "Fashoda", y: 1898, lon: 32.1, lat: 9.9, dx: -1.5 }, { name: "Adwa", y: 1896, lon: 38.9, lat: 14.17, dx: 1.3 }];
    const places = PL.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { name: `${p.name}, ${p.y}`, s: 1.1 }) }));
    let year = M.AFR.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const NAMES = [["Egipto", 30, 26, 1882], ["Argelia", 2, 28, 1830], ["Estado Libre del Congo", 23, -3, 1885], ["Sudáfrica", 24, -30.5, 1806], ["África Oriental Alemana", 35, -6.5, 1886], ['Nigeria', 8, 9.5, 1885],
      ["África Occidental Francesa", -6, 17, 1885], ['Angola', 17.5, -12.5, 1880], ["Sudán", 29, 18.5, 1898], ["Libia", 17, 27, 1912]];
    labels.push({ ...mark('', () => P(-12, -26, 0.3), 'board'), text: () => `${Math.round(year)}` },
      ...NAMES.map(([nm, lo, la, y]) => mark(nm, () => year >= y + 2 ? P(lo, la) : null)),
      mark("Etiopía", () => P(39.5, 8.5, 0.5)), mark("Liberia", () => P(-9.5, 6.5, 0.5).add(V(-1.2, 0, 0.3))),
      ...places.map(({ p }) => mark(`${p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.8).add(V(p.dx, 0, 0)) : null)));
    ups.push(s => {
      year = M.afrYear(s.c);
      const e = ends(frac(s.c / M.AFR.run), 0.03), ramp = t => e * smooth(date[t.i], date[t.i] + 2, year);
      br.set(ramp); fr.set(ramp); ot.set(ramp); ind.all(0.5 * e);
      for (const { p, g } of places) sc(g, e * smooth(p.y - 0.5, p.y + 1.5, year));
      map.flush();
    });
  }

  // ---------- 7.7 the empires in 1914, the answers to them, the crises between the powers ----------
  {
    const X = ST.emp, map = hexMap(root, 'world', { at: [X, 0, 0], width: 40, crop: WORLD_CROP, graticule: 15 });
    const pow = new Array(map.tiles.length).fill(null);
    for (const t of map.tiles) pow[t.i] = M.EMPIRES.find(e => e.where(t))?.pow || null;
    const EL = {
      br: map.layer(asm('britemp', root, { title: "El Imperio británico, 1914", sub: "cerca de una cuarta parte de las tierras del mundo" }), { pal: 'red', name: "Dominio británico", where: t => pow[t.i] === 'br' }),
      fr: map.layer(asm('fremp', root, { title: "El Imperio francés, 1914", sub: "norte y oeste de África, Indochina, Madagascar" }), { pal: 'blue', name: "dominio francés", where: t => pow[t.i] === 'fr' }),
      ot: map.layer(asm('otemp', root, { title: "Los demás imperios europeos", sub: "Belga, alemán, holandés, portugués, italiano, español" }), { pal: 'dark', name: "Otros dominios europeos", where: t => pow[t.i] === 'ot' }),
    };
    const eu = map.layer(asm('europe14', root, { title: "Europa", sub: "las potencias imperiales en casa" }), { pal: 'base', name: "Europa", where: t => ['United Kingdom', "Irlanda", 'France', 'Germany', "Bélgica", "Países Bajos", "Portugal", "España", 'Italy'].includes(t.country), lift: 0.06 });
    const ag = asm('answers', root, { title: "Respuestas al imperio", sub: "revuelta, modernización, nacionalismo" }), kg = asm('crises7', root, { title: "Crisis entre las potencias", sub: "Fachoda, Tánger, Agadir" });
    const pins = M.ANSWERS.map(a => ({ a, g: map.pin(a.kind === 'crisis' ? kg : ag, a.lon, a.lat, { pal: a.kind === 'crisis' ? 'paper' : 'ink', name: `${a.name}, ${a.y}`, s: 1.6 }) }));
    let year = M.EMP.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const OFF = { sepoy: [-2.2, 0], meiji: [1.8, 0.4], zulu: [-2.4, 0.4], congress: [-1.0, 1.1], adwa: [0.4, -0.7], fashoda: [-2.0, 0.6], boxer: [1.8, -0.4], tangier: [-2.0, -0.5], agadir: [-2.0, 0.4] };
    labels.push({ ...mark('', () => P(-150, -30, 0.3), 'board'), text: () => `${Math.round(year)}` },
      mark("India británica", () => P(79, 22)), mark("Canadá", () => P(-100, 56)), mark("Australia", () => P(134, -25)), mark("África francesa", () => P(0, 18)), mark("Indias Orientales Neerlandesas", () => P(115, -4)), mark("Indochina", () => P(106, 15).add(V(1.5, 0, 0))),
      ...pins.map(({ a }) => { const [dx, dz] = OFF[a.key]; return mark(`${a.name} ${a.y}`, () => year >= a.y + 1 ? P(a.lon, a.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.empYear(s.c);
      const e = ends(frac(s.c / M.EMP.run), 0.03);
      for (const k of ['br', 'fr', 'ot']) EL[k].all(0.5 * e);
      eu.all(0.5 * e);
      for (const { a, g } of pins) sc(g, e * smooth(a.y - 0.5, a.y + 1.5, year));
      map.flush();
    });
  }

  // ---------- 7.8 four easels, each painted in turn ----------
  {
    const X = ST.art, XS = [-7.5, -2.5, 2.5, 7.5].map(x => X + x), CW = 3.6, CH = 2.6;
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const KEYS = ['friedrich', 'millet', 'monet', 'picasso'];
    const easels = M.EASELS.map((ea, i) => {
      const g = asm(KEYS[i], root, { title: ea.name, sub: ea.work });
      const stand = new THREE.Group(); g.add(stand); stand.position.set(XS[i], 0, 0);
      for (const [x, z, rz, rx] of [[-1.1, 0.35, 0.12, -0.12], [1.1, 0.35, -0.12, -0.12], [0, -0.6, 0, 0.3]]) part(stand, cyl(0.05, 3.6, 8), { pal: 'dark', tone: 'mid', name: "Caballete", pos: [x, 1.75, z], rot: [rx, 0, rz] });
      part(stand, box(CW + 0.3, 0.1, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Repisa del caballete", pos: [0, 0.95, 0.35] });
      const cv = new THREE.Group(); stand.add(cv); cv.position.set(0, 0.97 + CH / 2, 0.42); cv.rotation.x = -0.1;
      part(cv, box(CW, CH, 0.08, 0.01), { pal: 'board', tone: 'mid', name: "Lienzo", pos: [0, 0, -0.04] });
      const els = [], put = (geo, pal, x, y, z = 0.05, rot) => { const m = part(cv, geo, { pal, tone: 'mid', name: ea.work, pos: [x, y, z], rot }); m.userData.home = null; m.home0 = m.position.clone(); els.push(m); return m; };
      if (i === 0) {   // a figure on a rock above a sea of fog, mountains beyond
        for (const [x, h] of [[-1.2, 1.0], [-0.3, 1.4], [0.8, 1.1], [1.4, 0.8]]) put(new THREE.ConeGeometry(0.5, h, 4), 'base', x, -0.2 + h / 2, 0.05, [Math.PI / 2 * 0, 0, 0]);
        for (let k = 0; k < 6; k++) put(box(0.9, 0.14, 0.12, 0.05), 'paper', -1.3 + 0.52 * k, -0.35 + 0.08 * (k % 2), 0.15);
        put(new THREE.ConeGeometry(0.55, 0.9, 5), 'dark', 0.1, -0.85, 0.2);
        put(cyl(0.07, 0.36, 10), 'red', 0.1, -0.24, 0.3); put(new THREE.SphereGeometry(0.07, 10, 8), 'red', 0.1, -0.01, 0.3);
      } else if (i === 1) {   // three women bent to the stubble, a haystack behind
        put(box(CW - 0.2, 0.9, 0.04, 0.01), 'base', 0, -0.75, 0.04);
        put(new THREE.ConeGeometry(0.45, 0.7, 16), 'paper', 1.1, 0.1, 0.1); put(cyl(0.45, 0.25, 16), 'paper', 1.1, -0.35, 0.1);
        for (const [x, r] of [[-1.0, 1.0], [-0.35, 1.2], [0.3, 0.9]]) { put(cyl(0.12, 0.5, 12), x === -0.35 ? 'red' : 'dark', x, -0.5, 0.2, [0, 0, r]); put(new THREE.SphereGeometry(0.09, 10, 8), 'dark', x + 0.26 * Math.sin(r) * -1, -0.5 - 0.0 + 0.2 * Math.cos(r), 0.2); }
      } else if (i === 2) {   // dabs of light on water, a red sun, a dark boat
        for (let k = 0; k < 42; k++) put(box(0.22, 0.07, 0.05, 0.02), rand() < 0.45 ? 'blue' : 'base', -1.6 + 3.2 * rand(), -1.1 + 1.9 * rand(), 0.05 + 0.04 * rand(), [0, 0, (rand() - 0.5) * 0.4]);
        put(cyl(0.22, 0.05, 24), 'red', 0.5, 0.6, 0.12, [Math.PI / 2, 0, 0]);
        for (let k = 0; k < 4; k++) put(box(0.16, 0.05, 0.05, 0.02), 'red', 0.5 + 0.1 * (k % 2), 0.2 - 0.2 * k, 0.14);
        put(box(0.5, 0.12, 0.05, 0.02), 'ink', -0.6, -0.5, 0.16); put(cyl(0.02, 0.4, 6), 'ink', -0.6, -0.3, 0.16);
      } else {   // a figure broken into facets, seen from several sides at once
        for (let k = 0; k < 26; k++) { const a = rand() * TAU, r = 0.9 * Math.sqrt(rand()); put(box(0.35 + 0.3 * rand(), 0.3 + 0.4 * rand(), 0.06, 0.005), ['base', 'dark', 'paper', 'board'][k % 4], r * Math.cos(a) * 1.1, r * Math.sin(a) * 1.2, 0.05 + 0.1 * rand(), [0, 0, rand() * Math.PI]); }
        put(new THREE.TetrahedronGeometry(0.35), 'red', -0.2, 0.55, 0.3); put(box(0.5, 0.35, 0.08, 0.005), 'red', 0.35, -0.3, 0.3, [0, 0, 0.6]);
      }
      return { g, els };
    });
    labels.push(...M.EASELS.map((ea, i) => mark(`${ea.name}<br>${ea.when}`, () => V(XS[i], 0.15, 1.6), 'axis')));
    ups.push(s => {
      easels.forEach(({ els }, i) => {
        const k = M.easelU(s.c, i), n = els.length;
        // each stroke lands in turn as the painting comes on
        els.forEach((m, j) => { const v = smooth(j / n * 0.85, j / n * 0.85 + 0.15, k); m.scale.setScalar(Math.max(v, 1e-3)); m.visible = v > 1e-3; m.position.copy(m.home0); m.position.z += 0.3 * (1 - v); });
      });
    });
  }

  // ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
  {
    const X = ST.cause, from = M.CAUSE.from, to = M.CAUSE.to, W = 36;
    const g = asm('line', root, { title: "El siglo en una línea", sub: `${from}–${to}: las causas y sus efectos` });
    const tl = timeline(g, { at: [X, 0, 2.2], from, to, width: W, step: 10, label: 20, name: "Línea de tiempo" });
    labels.push(...tl.tickLabels());
    const ROWS = [["naciones y unificación", 'red', "revolución, unificación, los Balcanes"], ["alianzas e imperio", 'blue', "los bloques y la rivalidad en el exterior"], ["ideas y artes", 'dark', "ciencia, filosofía, pintura"]];
    const rowG = ROWS.map(([nm, , sub], r) => asm(`row${r}`, root, { title: cap(nm), sub }));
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
    labels.push(...ROWS.map(([nm], r) => mark(nm, () => V(tl.X(from).x + 4.2, 0.3, RZ(r) - 1.9), 'axis')),
      ...ev.map(e => mark(e.name, () => cy >= e.y ? V(e.x, 0.5, e.z + 1.0 * e.side) : null)),
      mark('', () => tl.X(cy, 0.3).add(V(0, 0.25, 0.1)), "vec red", () => `${Math.floor(cy)}`));
    const mk = part(g, box(0.14, 0.4, 0.6, 0.03), { pal: 'red', tone: 'hi', name: "El año" }); mk.userData.home = null;
    ups.push(s => {
      const u = frac(s.c / M.CAUSE.run), y = M.causeYear(s.c), f = ends(u, 0.05); cy = y;
      for (const e of ev) {
        const pop = smooth(e.y, e.y + 1, y) * (1 - smooth(e.y + 1, e.y + 3.5, y)), h = Math.max(0.6 * smooth(e.y, e.y + 2, y) * (1 + 0.45 * pop) * f, 1e-3);
        const w = Math.max(smooth(e.y - 1.2, e.y, y) * f, 1e-3);
        e.m.scale.set(w, h, w); e.m.position.set(e.x, h / 2, e.z); e.h = h;
      }
      for (const a of arcs) {
        const w = smooth(a.e.y, a.e.y + 4, y) * f;
        a.m.visible = w > 0.01; if (!a.m.visible) continue;
        const A = top(a.c, a.c.h), Bp = top(a.e, a.e.h), Ln = A.distanceTo(Bp);
        for (let i = 0; i <= NA; i++) { const t = w * i / NA; a.pts[i].lerpVectors(A, Bp, t); a.pts[i].y += Math.sin(Math.PI * t) * Math.min(0.4 + 0.12 * Ln, 2.4); }
        a.geo.update(a.pts);
      }
      mk.position.copy(tl.X(y, 0.2)); mk.scale.setScalar(Math.max(f, 1e-3));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
