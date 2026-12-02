// The figure for Political patterns and processes: one scene per topic along +x, the camera flying between them page by page.
// Colour code (history/maps.js: red what the page is about, blue the second party, dark a third, paper the rest).
//   cover  the world's states, each at one of four heights so every boundary is inked; red the state the chapter visits
//   4.1    red the Kurdish nation across four states; blue the autonomous Kurdistan Region of Iraq. Beside the map, five
//          diagrams: platforms are states, pawns people, red the nation each is about, blue an autonomous region
//   4.2    Africa, 1914–2014: red colonial rule (British highest, French next, the other powers lowest); blue the
//          independent states, each from its independence day; dark Western Sahara, never a state
//   4.3    red the choke points (the one named lit high) and the tankers through them; blue the Middle East shatterbelt
//   4.4    six real boundaries, one per type: red one side, blue the other; the panel whose turn it is stands up
//   4.5    the four stages, the one named raised and red; the sea's zones to scale: red sovereign water, blue the EEZ
//   4.6    voters as pawns (red 40%, blue 60%) under three district maps; each district's flag in its winner's colour
//   4.7    red the federations, blue unitary states that devolved power; the two models: red the national government,
//          blue states with powers of their own
//   4.8    red the regions pulling away, the one named raised; the matrix of their factors beside the map
//   4.9    red the EU by accession (blue the states born of the breakups, standing on it); the count on graph paper
//   4.10   a state as six wedges: red centrifugal forces pulling out, blue centripetal pulling in; it cracks when red wins
// Every loop closes on its run (model.js): years run forward and back, turns cycle, things fade at a run's ends.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { graphBoard, bars, rod, setRod } from '../kit.js';
import { hexMap, pawn, house, inPoly } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { cover: 0, nation: 70, process: 140, power: 210, types: 280, sea: 350, district: 410, govern: 470, devo: 540, sover: 610, forces: 680 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const Y = y => `${Math.floor(y)}`;
// a turn's envelope: up over its first eighth, down over its last, so the next turn starts from rest
const env = u => smooth(0, 0.12, u) * (1 - smooth(0.88, 1, u));
// a map cropped to [lon0, lon1, lat0, lat1], scaled to fit W × H world units and centred on (X, Z)
function fitMap(parent, key, crop, W, H, X, Z, opts = {}) {
  const m = MAPS[key], cs = Math.cos(m.ref * Math.PI / 180), k = Math.min(W / ((crop[1] - crop[0]) * cs), H / (crop[3] - crop[2]));
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, lo = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  return hexMap(parent, key, { at: [X - (lo - lonC) * cs * k, 0, Z + (la - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cs, crop, ...opts });
}
const WORLD = [-130, 156, -45, 64.5];   // the inhabited latitudes, as in the world-history chapters
const worldMap = (parent, X, z = 0) => hexMap(parent, 'world', { at: [X, 0, z], width: 40, crop: WORLD, graticule: 15, name: "Tierra" });
const EUROPE = [-11, 42, 35, 60];
const SHORT = ['physical', 'ethnic', 'terrorism', 'economic', 'irredentism'];   // 4.8's matrix heads (M.FACTORS in full)
// the centre of a set of tiles, on the land's top
const centre = (map, tiles, y = 0.5) => { const v = V(); for (const t of tiles) v.add(V(t.x, 0, t.z)); v.multiplyScalar(1 / Math.max(tiles.length, 1)); v.y = map.h + y; return v; };
// a board on an easel, leaning back by `lean` so a camera above sees the graph paper face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
// a tanker, facing +x, about 1 long
function tanker(parent, name) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(1.0, 0.18, 0.28, 0.03), { pal: 'dark', tone: 'mid', name, pos: [0, 0.1, 0] });
  part(g, box(0.18, 0.18, 0.22, 0.02), { pal: 'paper', tone: 'mid', name, pos: [-0.36, 0.28, 0] });
  return g;
}
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the world's states, every boundary inked; the chapter's states lit in turn ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    // colour the countries greedily so no two neighbours share a height: class 0 is the bare land, 1–3 raised layers
    const nb = new Map(), size = {};
    for (const t of map.tiles) { size[t.country] = (size[t.country] || 0) + 1; for (const n of t.nb) { const o = map.tiles[n].country; if (o !== t.country) { (nb.get(t.country) || nb.set(t.country, new Set()).get(t.country)).add(o); } } }
    const cls = {};
    for (const c of Object.keys(size).sort((a, b) => size[b] - size[a])) { const used = new Set([...(nb.get(c) || [])].map(o => cls[o])); cls[c] = [0, 1, 2, 3].find(k => !used.has(k)) ?? 3; }
    const sg = asm('states', root, { title: "Los Estados del mundo", sub: `${M.UN.members} miembros de las Naciones Unidas` });
    [['base', 0.5], ['paper', 1.0], ['board', 1.5]].forEach(([pal, lift], i) => map.layer(sg, { pal, lift, grow: 0, name: "Estados", where: t => cls[t.country] === i + 1 }).all(1));
    const eg = asm('example', root, { title: "Los Estados que visita este capítulo", sub: M.COVER.map(e => e.name.replace('the ', '')).join(', ') });
    const R = map.layer(eg, { pal: 'red', lift: 1.0, name: "El Estado en cuestión", where: t => M.COVER.some(e => e.country === t.country) });
    const at = Object.fromEntries(M.COVER.map(e => [e.country, centre(map, map.tiles.filter(t => t.country === e.country), 1.4)]));
    let now = M.COVER[0], e = 0;
    labels.push(mark('', () => e > 0.3 ? at[now.country] : null, "vec red", () => now.name.replace(/^the /, 'The ')),
      mark('', () => map.P(-112, -38, 0.4), 'board', () => `${M.UN.members} Estados miembros de la ONU`));
    ups.push(s => {
      const t = M.turn(s.c, M.COVER.length); now = M.COVER[t.k]; e = env(t.u);
      R.set(tl => tl.country === now.country ? 1 + e : 1);
      map.flush();
    });
  }

  // ---------- 4.1 nations and states: the Kurds across four states; five diagrams of nation and state ----------
  {
    const X = ST.nation, map = fitMap(root, 'islam', [26, 64, 24, 44], 20, 13, X, -4);
    const K = map.layer(asm('kurds', root, { title: "Los kurdos", sub: `una nación en ${M.KURDS.states.length} Estados, sin un Estado propio` }),
      { pal: 'red', name: "Tierras de mayoría kurda (aproximadas)", lift: 0.2, where: t => M.KURDS.states.includes(t.country) && inPoly(M.KURDISTAN, t.lon, t.lat) });
    const A = map.layer(asm('krg', root, { title: "La Región del Kurdistán de Irak", sub: `autónoma bajo la constitución de Irak de ${M.KURDS.krg}` }),
      { pal: 'blue', name: "Región del Kurdistán (autónoma)", lift: 0.5, inset: 0.62, where: t => t.country === 'Iraq' && inPoly(M.KRG, t.lon, t.lat) });
    // five diagrams in a row under the map
    const ROW = 6.4, W = 3.2, D = 2.4;
    const kinds = M.KINDS.map((kd, i) => {
      const g = asm(kd.key, root, { title: kd.name[0].toUpperCase() + kd.name.slice(1), sub: kd.eg });
      const cx = X + (i - 2) * 4.2, pawns = [];
      const plat = (x, z, w, d, name) => part(g, box(w, 0.22, d, 0.03), { pal: 'base', tone: 'mid', name, pos: [x, 0.11, z], ex: [0, -0.3, 0] });
      const put = (x, z, pal, name) => { const p = pawn(g, { pal, s: 1.25, name }); p.position.set(x, 0.22, z); pawns.push({ p, x, z, y0: 0.22 }); };
      const grid = (x0, z0, w, d, nx, nz, pal, name, y0 = 0.22) => { for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { put(x0 - w / 2 + w * (a + 0.5) / nx, z0 - d / 2 + d * (b + 0.5) / nz, pal, name); pawns[pawns.length - 1].y0 = y0; pawns[pawns.length - 1].p.position.y = y0; } };
      if (kd.key === 'nstate') { plat(cx, ROW, W, D, "Un estado"); grid(cx, ROW, W, D, 4, 3, 'red', "Una nación"); }
      if (kd.key === 'multinational') { plat(cx, ROW, W, D, "Un estado"); [['red', -1, -1], ['blue', 1, -1], ['dark', -1, 1], ['paper', 1, 1]].forEach(([p, a, b]) => grid(cx + a * W / 4, ROW + b * D / 4, W / 2, D / 2, 2, 1, p, "Una nación")); }
      if (kd.key === 'multistate') { for (const a of [-1, 1]) { plat(cx + a * 0.82, ROW, 1.5, D, "Un estado"); grid(cx + a * 0.82, ROW, 1.5, D, 2, 3, 'red', "Una nación, dos Estados"); } }
      if (kd.key === 'stateless') {
        for (const a of [-1, 1]) for (const b of [-1, 1]) {
          const x = cx + a * 0.82, z = ROW + b * 0.63; plat(x, z, 1.5, 1.1, "Un estado");
          put(x + a * 0.45, z + b * 0.28, 'paper', "La mayoría del Estado"); put(x + a * 0.45, z - b * 0.2, 'paper', "La mayoría del Estado"); put(x - a * 0.05, z + b * 0.28, 'paper', "La mayoría del Estado");
          put(x - a * 0.45, z - b * 0.25, 'red', "La nación sin Estado");
        }
      }
      if (kd.key === 'autonomous') {
        plat(cx, ROW, W, D, "Un estado");
        part(g, box(1.4, 0.3, 1.0, 0.03), { pal: 'blue', tone: 'mid', name: "Región autónoma", pos: [cx + 0.75, 0.37, ROW - 0.55], ex: [0, 0.4, 0] });
        grid(cx + 0.75, ROW - 0.55, 1.4, 1.0, 2, 2, 'red', "La gente de la región", 0.52);
        grid(cx - 0.55, ROW + 0.35, 1.8, 1.3, 3, 2, 'paper', "La mayoría del Estado");
      }
      return { kd, g, pawns, cx };
    });
    let now = M.KINDS[0], ke = 0, e = 0;
    labels.push(
      ...[['Turkey', 33.5, 39], ['Syria', 38.2, 34.6], ['Iraq', 43.3, 32.6], ['Iran', 54, 32.5], ['Saudi Arabia', 44, 26.5]].map(([n, lo, la]) => mark(n, () => map.P(lo, la, 0.6))),
      mark("Kurdistán", () => e > 0.3 ? map.P(39.6, 39.6, 1.0) : null, "vec red"),
      mark("Región del Kurdistán", () => e > 0.5 ? map.P(50.5, 36.4, 1.2) : null, "vec blue"),
      ...kinds.map(k => mark(k.kd.name, () => V(k.cx, 0.2, ROW + D / 2 + 0.75))));
    ups.push(s => {
      const u = M.runU(s.c); e = ends(u, 0.06);
      K.all(e * smooth(0.04, 0.2, u)); A.all(e * smooth(0.25, 0.4, u));
      const t = M.turn(s.c, M.KINDS.length); now = M.KINDS[t.k]; ke = env(t.u);
      for (const k of kinds) k.pawns.forEach((q, j) => { q.p.position.y = q.y0 + (k.kd === now ? 0.22 * ke * Math.abs(Math.sin(TAU * 2 * t.u + j * 0.7)) : 0); });
      map.flush();
    });
  }

  // ---------- 4.2 colonialism and independence: Africa from 1914 to 2014 ----------
  {
    const X = ST.process, map = fitMap(root, 'africa', [-20, 52, -36, 37.6], 26, 26, X, 0);
    const entry = c => M.AFRICA[c], holder = M.holder;
    const H = { Britain: 1, France: 0.62, 'South Africa': 0.62 };
    const inAf = t => t.country in M.AFRICA;
    const C = map.layer(asm('colonies', root, { title: "Dominio colonial", sub: "Gran Bretaña más alta, Francia a continuación, las demás potencias más bajas" }), { pal: 'red', name: "Colonias", lift: 0.32, grow: 0, where: t => inAf(t) && t.country !== 'W. Sahara' && t.country !== 'Ethiopia' && t.country !== 'Liberia' });
    const F = map.layer(asm('free', root, { title: "Estados independientes", sub: "cada uno desde su día de independencia" }), { pal: 'blue', name: "Estados independientes", lift: 0.2, grow: 0, where: inAf });
    const S = map.layer(asm('wsahara', root, { title: "Sahara Occidental", sub: "español hasta 1975; nunca un Estado" }), { pal: 'dark', name: "Sahara Occidental", lift: 0.12, grow: 0, where: t => t.country === 'W. Sahara' });
    let yr = 1914, e = 0;
    const EMP = [["británica", 30, 15, 'Sudan'], ["británica", 37.5, 0.5, 'Kenya'], ["británica", 27, -14, 'Zambia'], ["francesa", 2, 18, 'Mali'], ["francesa", 18, 13, 'Chad'], ["Belga", 23.5, -3.5, 'Dem. Rep. Congo'],
      ["Portugués", 17.5, -12.5, 'Angola'], ["Portugués", 35.5, -17, 'Mozambique'], ["Alemán", 34.5, -6.5, 'Tanzania'], ["Alemán", 17, -22, 'Namibia'], ["Italiano", 17.5, 27, 'Libya']];
    const POWER = { British: "Gran Bretaña", French: 'France', Belgian: 'Belgium', Portuguese: 'Portugal', German: 'Germany', Italian: 'Italy' };
    labels.push(mark('', () => e > 0.3 ? map.P(-14, -24, 0.4) : null, 'board', () => `${Y(yr)}: ${M.afFree(yr)} de ${M.AF_STATES.length} independientes`),
      ...EMP.map(([n, lo, la, c]) => mark(n, () => e > 0.3 && M.AFRICA[c][1] > yr && holder(c, yr) === POWER[n] ? map.P(lo, la, 0.9) : null, 'tick')),
      mark('Ethiopia', () => map.P(40, 8.5, 0.7)), mark('Liberia', () => map.P(-9.5, 6.5, 0.7)),
      mark('', () => e > 0.3 && yr >= 1959 && yr < 1962 ? map.P(-17, 2, 0.4) : null, "vec red", () => `${M.YEAR_OF_AFRICA}: ${M.inYear(M.YEAR_OF_AFRICA).length} Estados`));
    ups.push(s => {
      const u = M.runU(s.c); yr = M.afYear(s.c); e = ends(u);
      // a state rises a little in its first two years of independence, then settles
      C.set(t => { const a = entry(t.country); return a[1] > yr && !M.partOf(t.country, yr) ? e * (H[holder(t.country, yr)] || 0.3) : 0; });
      F.set(t => { const a = entry(t.country); const d = yr - a[1]; return d >= 0 ? e * (0.4 + 1.3 * smooth(0, 0.4, d) * (1 - smooth(0.6, 2.5, d))) : M.partOf(t.country, yr) ? 0.4 * e : 0; });
      S.all(e * smooth(1975, 1976, yr) * 0.5);
      map.flush();
    });
  }

  // ---------- 4.3 power and territoriality: choke points, tankers through them, and a shatterbelt ----------
  {
    const X = ST.power, map = worldMap(root, X);
    const sh = map.layer(asm('shatter', root, { title: "Una zona de fractura: Oriente Medio", sub: "dividido por dentro, disputado por potencias externas" }), { pal: 'blue', name: "Zona de fractura", lift: 0.15, where: t => M.SHATTER.includes(t.country) });
    const cg = asm('choke', root, { title: "Puntos de estrangulamiento", sub: M.CHOKE.map(k => k.name).join(', ') });
    const pins = M.CHOKE.map(k => ({ k, g: map.pin(cg, k.lon, k.lat, { pal: 'red', name: `${k.name}: ${k.what}`, s: 2.4 }) }));
    const tg = asm('tankers', root, { title: "Rutas de petroleros", sub: M.ROUTES.map(r => r.name).join('; ') });
    const routes = M.ROUTES.map(r => ({ r, line: map.route(tg, r.pts, { pal: 'dark', tone: 'lo', r: 0.03, lift: 0.04, name: r.name }), ships: Array.from({ length: r.ships }, () => tanker(tg, `Tanker: ${r.name}`)) }));
    let now = M.CHOKE[0], ke = 0;
    labels.push(mark('', () => ke > 0.2 ? map.P(now.lon, now.lat, 2.4) : null, "vec red", () => now.name),
      mark("Oriente Medio", () => map.P(55, 34, 0.8), 'mark'),
      mark("a Asia oriental", () => map.P(124, 33, 0.5), 'tick'), mark("a Europa", () => map.P(4, 55, 0.5), 'tick'), mark("a Asia", () => map.P(-121, 27, 0.5), 'tick'));
    ups.push(s => {
      const t = M.turn(s.c, M.CHOKE.length); now = M.CHOKE[t.k]; ke = env(t.u);
      for (const p of pins) sc(p.g, 1 + (p.k === now ? 0.9 * ke : 0));
      sh.all(1);
      for (const q of routes) q.ships.forEach((o, j) => {
        const v = frac(q.r.laps * s.c / M.RUN + j / q.ships.length), a = q.line.at(v), b = q.line.at(Math.min(v + 0.004, 1));
        o.position.copy(a); if (v < 0.996) face(o, a, b); sc(o, ends(v, 0.03));
      });
      map.flush();
    });
  }

  // ---------- 4.4 boundary types: six real boundaries, a panel each ----------
  {
    const X = ST.types, PW = 8.2, PH = 6.4;
    const panels = M.BTYPES.map((b, i) => {
      const cx = X + (i % 3 - 1) * 9.4, cz = (Math.floor(i / 3) - 0.5) * 9.8;
      const map = fitMap(root, b.map, b.crop, PW, PH, cx, cz, { graticule: 0 });
      const g = asm(b.key, root, { title: `Frontera ${b.name[0].toUpperCase() + b.name.slice(1)}`, sub: `${b.eg}, ${b.when}` });
      const side = s => t => s === 'east' ? t.country === 'Germany' && inPoly(M.EAST_DE, t.lon, t.lat) : s === 'west' ? t.country === 'Germany' && !inPoly(M.EAST_DE, t.lon, t.lat) : t.country === s;
      const R = map.layer(g, { pal: 'red', name: b.red.map(c => c === 'east' ? "Alemania Oriental, 1949–1990" : c === 'USA' ? "Estados Unidos" : c).join(', '), lift: 0.2, grow: 0, where: t => b.red.some(s => side(s)(t)) });
      const Bl = map.layer(g, { pal: 'blue', name: b.blue.map(c => c === 'west' ? "Alemania Occidental, 1949–1990" : c).join(', '), lift: 0.2, grow: 0, where: t => b.blue.some(s => side(s)(t)) });
      // the straight lines the geometric, antecedent and superimposed boundaries follow
      const LINE = { antecedent: [[-123.3, M.US_CANADA], [-95.15, M.US_CANADA]], geometric: [[25, M.EGYPT_SUDAN], [36.9, M.EGYPT_SUDAN]], superimposed: [[124.6, 38], [129, 38]] }[b.key];
      if (LINE) setRod(rod(g, { r: 0.04, pal: 'ink', tone: 'hi', name: { antecedent: "El paralelo 49", geometric: "El paralelo 22", superimposed: "El paralelo 38" }[b.key] }), map.P(...LINE[0], 0.75), map.P(...LINE[1], 0.75));
      const top = Math.min(...map.tiles.map(t => t.z)), bot = Math.max(...map.tiles.map(t => t.z));
      return { b, map, R, Bl, cx, cz, top, bot };
    });
    let k = 0, ke = 0;
    labels.push(...panels.map(p => mark(p.b.name, () => V(p.cx - PW / 2, 0.8, p.top - 0.55), 'board')),
      ...panels.map(p => mark(`${p.b.eg}, ${p.b.when}`, () => V(p.cx + PW / 2, 0.4, p.bot + 0.75), 'tick')));
    ups.push(s => {
      const t = M.btypeNow(s.c); k = t.k; ke = env(t.u);
      panels.forEach((p, i) => {
        const on = i === k ? ke : 0, relic = p.b.key === 'relic';
        // the relic's two sides rise to one height on its turn: the boundary is gone from the land
        p.R.all(0.6 + 2.2 * on); p.Bl.all(0.6 + (relic ? 2.2 * on : 1.0 * on));
        p.map.flush();
      });
    });
  }

  // ---------- 4.5 the function of boundaries: four stages; the zones of the sea to scale ----------
  {
    const X = ST.sea, U = 0.05, coast = X - 5;   // world units per nautical mile; the baseline
    const xs = d => coast + d * U, ZD = 8;
    const lg = asm('coast', root, { title: "Un Estado costero", sub: "su línea de base: la línea de bajamar" });
    part(lg, box(4, 0.5, ZD, 0.04), { pal: 'paper', tone: 'mid', name: "La tierra", pos: [coast - 2, 0.25 - 0.5, 0] });
    const band = (g, a, b, pal, op, name) => part(g, box(Math.max((b - a) * U, 0.02), 0.08, ZD, 0.01), { pal, tone: 'mid', name, pos: [xs((a + b) / 2), -0.2, 0], mat: shadeMat(pal, { opacity: op }) });
    const zg = asm('terr', root, { title: "Mar territorial y zona contigua", sub: `hasta ${M.UNCLOS.terr} y ${M.UNCLOS.contig} millas náuticas` });
    band(zg, 0, M.UNCLOS.terr, 'red', 0.95, `Mar territorial: ${M.UNCLOS.terr} mn, soberano`); band(zg, M.UNCLOS.terr, M.UNCLOS.contig, 'red', 0.4, `Zona contigua: hasta ${M.UNCLOS.contig} mn, aduanas e inmigración`);
    const ez = asm('eez', root, { title: "Zona económica exclusiva", sub: `hasta ${M.UNCLOS.eez} millas náuticas: pesca, petróleo y gas` });
    band(ez, M.UNCLOS.contig, M.UNCLOS.eez, 'blue', 0.4, `Zona económica exclusiva: hasta ${M.UNCLOS.eez} mn`);
    band(asm('high', root, { title: "Alta mar", sub: "abierta a todos" }), M.UNCLOS.eez, M.SEA.far + 10, 'dark', 0.16, "Alta mar");
    for (const d of [M.UNCLOS.terr, M.UNCLOS.contig, M.UNCLOS.eez]) part(ez, box(0.03, 0.5, ZD, 0.005), { pal: 'dark', tone: 'lo', name: `${d} millas náuticas`, pos: [xs(d), 0.05, 0] });
    const sg = asm('ship', root, { title: "Un barco extranjero", sub: "lo que puede hacer depende de la zona" });
    const sh = new THREE.Group(); sg.add(sh);
    part(sh, box(0.9, 0.2, 0.32, 0.03), { pal: 'paper', tone: 'mid', name: "Casco", pos: [0, 0.1, 0] });
    part(sh, box(0.24, 0.2, 0.24, 0.02), { pal: 'dark', tone: 'mid', name: "Puente", pos: [-0.22, 0.3, 0], ex: [0, 0.3, 0] });
    // the four stages, behind the coast: a treaty, a map, posts on the ground, a border post with its barrier
    const SZ = -6.6, stg = M.STAGES.map((st, i) => {
      const g = asm(st.key, root, { title: `${st.name[0].toUpperCase() + st.name.slice(1)}`, sub: st.what }), o = new THREE.Group(); g.add(o);
      o.position.set(X - 8.4 + i * 4.3, 0, SZ);
      part(o, box(3.6, 0.16, 2.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [0, 0.08, 0], ex: [0, -0.3, 0] });
      if (i === 0) { for (let j = 0; j < 3; j++) part(o, box(1.2, 0.03, 1.5, 0.01), { pal: 'paper', tone: 'mid', name: "Tratado", pos: [0.1 * j - 0.1, 0.18 + 0.035 * j, -0.05 * j], ex: [0, 0.2 * j, 0] }); part(o, cyl(0.16, 0.05, 20), { pal: 'red', tone: 'mid', name: "Sello", pos: [0.4, 0.31, 0.4] }); }
      if (i === 1) { part(o, box(2.2, 0.04, 1.6, 0.01), { pal: 'paper', tone: 'mid', name: "Mapa", pos: [0, 0.18, 0] }); const r = rod(g, { r: 0.035, pal: 'red', name: "La línea en el mapa" }); r.userData.home = null; o.userData.line = r; }
      if (i === 2) { for (let j = 0; j < 5; j++) part(o, cyl(0.05, 0.7, 10), { pal: 'dark', tone: 'mid', name: "Postes fronterizos", pos: [-1.3 + 0.65 * j, 0.5, 0], ex: [0, 0.4, 0] }); part(o, box(2.7, 0.06, 0.03, 0.005), { pal: 'red', tone: 'mid', name: "Cerca", pos: [0, 0.55, 0] }); }
      if (i === 3) { const hs = house(o, { name: "Puesto fronterizo", w: 0.9, d: 0.7, h: 0.5 }); hs.position.set(-0.8, 0.16, -0.3); part(o, cyl(0.06, 0.6, 10), { pal: 'dark', tone: 'mid', name: "Poste de la puerta", pos: [0.2, 0.46, 0.4] });
        const arm = new THREE.Group(); arm.position.set(0.2, 0.7, 0.4); o.add(arm); part(arm, box(1.4, 0.07, 0.07, 0.01), { pal: 'red', tone: 'mid', name: "Barrera", pos: [0.7, 0, 0] }); o.userData.arm = arm; }
      return { st, o, y0: 0 };
    });
    let d = 0, now = M.STAGES[0];
    labels.push(...stg.map(q => mark(q.st.name, () => q.o.position.clone().add(V(0, 0.4, 1.7)))),
      mark('land', () => V(coast - 2, 0.2, 4.6)), mark('baseline', () => V(coast, 0.3, 4.6), 'tick'),
      ...[M.UNCLOS.terr, M.UNCLOS.contig, M.UNCLOS.eez].map(n => mark(`${n}`, () => V(xs(n) + 0.1, 0.4, 4.4), 'tick')),
      mark("mar territorial", () => V(xs(6), 0.3, -2.4), "vec red"), mark('EEZ', () => V(xs(112), 0.3, -2.4), "vec blue"), mark("alta mar", () => V(xs(226), 0.3, -2.4)),
      mark('', () => sh.visible ? sh.position.clone().add(V(0, 1.2, 0)) : null, 'tick', () => `${Math.round(d)} nmi`));
    ups.push(s => {
      const u = M.runU(s.c); d = M.shipAt(s.c);
      sh.position.set(xs(d) + 0.45, -0.15 + 0.03 * Math.sin(TAU * 10 * u), 1.2); sc(sh, 1.6 * ends(u, 0.04));
      const t = M.turn(s.c, M.STAGES.length); now = M.STAGES[t.k];
      stg.forEach((q, i) => {
        const on = q.st === now ? env(t.u) : 0; q.o.position.y = 0.5 * on;
        if (q.o.userData.line) { const w = q.st === now ? Math.max(smooth(0.1, 0.6, t.u), 1 - smooth(0, 0.1, t.u)) : 1; const a = q.o.position.clone().add(V(-0.9, 0.22, -0.6)); setRod(q.o.userData.line, a, a.clone().add(V(1.8 * Math.max(w, 0.02), 0, 1.2 * Math.max(w, 0.02)))); }
        if (q.o.userData.arm) q.o.userData.arm.rotation.z = q.st === now ? 1.2 * Math.sin(Math.PI * smooth(0.2, 0.8, t.u)) : 0;
      });
    });
  }

  // ---------- 4.6 internal boundaries: fifty voters, three district maps ----------
  {
    const X = ST.district, S = 1.1, cx = c => X - 2 + (c - 4.5) * S, cz = r => (r - 2) * S;
    const vg = asm('voters', root, { title: "Los votantes (hipotéticos)", sub: `${M.VOTES.red} rojos, ${M.VOTES.blue} azules` });
    for (let r = 0; r < M.GRID.rows; r++) for (let c = 0; c < M.GRID.cols; c++) {
      part(vg, box(S - 0.06, 0.12, S - 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Una sección electoral", pos: [cx(c), 0.06, cz(r)], ex: [0, -0.2, 0] });
      const p = pawn(vg, { pal: M.voter(r, c), s: 1.5, name: M.voter(r, c) === 'red' ? "Un votante rojo" : "Un votante azul" }); p.position.set(cx(c), 0.12, cz(r));
    }
    // each plan's walls: a dark slab on every cell edge between two districts; its flags at each district's centre
    const plans = M.PLANS.map(P => {
      const g = asm(P.key, root, { title: P.name[0].toUpperCase() + P.name.slice(1), sub: P.how }), walls = [], flags = [];
      const res = M.seats(P);
      for (let r = 0; r < M.GRID.rows; r++) for (let c = 0; c < M.GRID.cols; c++) {
        if (c + 1 < M.GRID.cols && P.d[r][c] !== P.d[r][c + 1]) walls.push(part(g, box(0.09, 0.5, S, 0.01), { pal: 'ink', tone: 'mid', name: "Límite del distrito", pos: [cx(c) + S / 2, 0.25, cz(r)] }));
        if (r + 1 < M.GRID.rows && P.d[r][c] !== P.d[r + 1][c]) walls.push(part(g, box(S, 0.5, 0.09, 0.01), { pal: 'ink', tone: 'mid', name: "Límite del distrito", pos: [cx(c), 0.25, cz(r) + S / 2] }));
      }
      res.districts.forEach((v, k) => {
        let n = 0, x = 0, z = 0; P.d.forEach((row, r) => row.forEach((dd, c) => { if (dd === k) { n++; x += cx(c); z += cz(r); } }));
        const win = v.red > v.blue ? 'red' : 'blue', f = new THREE.Group(); g.add(f); f.position.set(x / n, 0, z / n);
        part(f, cyl(0.035, 1.6, 8), { pal: 'dark', tone: 'mid', name: `Distrito ${k + 1}: ${v.red} rojos, ${v.blue} azules`, pos: [0, 0.7, 0] });
        part(f, box(0.9, 0.55, 0.04, 0.01), { pal: win, tone: 'hi', name: `Distrito ${k + 1}: gana ${win}`, pos: [0.45, 1.3, 0] });
        flags.push(f);
      });
      walls.forEach(w => { w.userData.home = null; });
      return { P, res, walls, flags };
    });
    // the seats: a disc per seat, red and blue stacks to the right
    const tg = asm('seats', root, { title: "Escaños ganados", sub: "cinco distritos, un escaño cada uno" });
    const stack = pal => Array.from({ length: M.GRID.seats }, (_, j) => { const m = part(tg, cyl(0.45, 0.2, 32), { pal, tone: 'mid', name: `${pal} escaños` }); m.userData.home = null; return m; });
    const SR = stack('red'), SB = stack('blue');
    let now = plans[0], w = 0;
    labels.push(mark('', () => V(cx(0) - S / 2, 0.6, cz(0) - 1.6), 'board', () => now.P.name),
      mark('', () => V(cx(9) + S / 2, 0.6, cz(0) - 1.0), 'tick', () => now.P.how),
      mark('', () => V(X + 5.4, 0.3, 3.6), "vec red", () => `${now.res.red}`), mark('', () => V(X + 6.8, 0.3, 3.6), "vec blue", () => `${now.res.blue}`),
      mark('seats', () => V(X + 6.1, 0.3, 4.4), 'mark'));
    ups.push(s => {
      const t = M.planNow(s.c); now = plans[t.k]; w = env(t.u);
      for (const q of plans) {
        const on = q === now ? w : 0;
        for (const m of q.walls) { m.visible = on > 0.01; m.scale.y = Math.max(on, 1e-3); m.position.y = 0.25 * on; }
        for (const f of q.flags) { f.visible = on > 0.01; f.scale.set(1, Math.max(on, 1e-3), 1); }
      }
      [[SR, now.res.red, X + 5.4], [SB, now.res.blue, X + 6.8]].forEach(([L, n, x]) => L.forEach((m, j) => { const k = j < n ? w : 0; m.visible = k > 0.01; m.scale.set(1, Math.max(k, 1e-3), 1); m.position.set(x, 0.1 + 0.22 * j, 2.4); }));
    });
  }

  // ---------- 4.7 forms of governance: the world's federations; the two models ----------
  {
    const X = ST.govern, map = worldMap(root, X);
    const F = map.layer(asm('federal', root, { title: "Estados federales", sub: `${M.FEDERAL.length} en el mapa y ${M.FED_SMALL.length} demasiado pequeños para mostrarse` }), { pal: 'red', name: "Federaciones", lift: 0.2, where: t => M.FEDERAL.includes(t.country) });
    const D = map.layer(asm('devolved', root, { title: "Estados unitarios que devolvieron poder", sub: M.DEVOLVED.map(d => d.country).join(', ') }), { pal: 'blue', name: "Estados unitarios con devolución", lift: 0.12, where: t => M.DEVOLVED.some(d => d.country === t.country) });
    // the models, in front of the map: a centre and four regions on links; power travels the links
    const MZ = 10.6, model = (key, title, sub, cxm, fed) => {
      const g = asm(key, root, { title, sub });
      part(g, cyl(0.7, fed ? 1.0 : 1.6, 6), { pal: 'red', tone: 'mid', name: "El gobierno nacional", pos: [cxm, fed ? 0.5 : 0.8, MZ], ex: [0, 0.6, 0] });
      const ends4 = Array.from({ length: M.GOV.regions }, (_, i) => { const a = TAU * (i + 0.5) / M.GOV.regions; return V(cxm + 3.0 * Math.cos(a), 0, MZ + 2.0 * Math.sin(a)); });
      ends4.forEach(p => {
        part(g, box(1.2, fed ? 0.8 : 0.22, 0.9, 0.03), { pal: fed ? 'blue' : 'paper', tone: 'mid', name: fed ? "Un estado: poderes propios" : "Una provincia: poderes prestados por el centro", pos: [p.x, fed ? 0.4 : 0.11, p.z], ex: [(p.x - cxm) * 0.3, 0, (p.z - MZ) * 0.3] });
        setRod(rod(g, { r: 0.03, pal: 'dark', tone: 'lo', name: "El vínculo" }), V(cxm, 0.3, MZ), p.clone().setY(0.3));
      });
      const pulses = ends4.flatMap((p, i) => Array.from({ length: M.GOV.pulses }, (_, j) => { const m = part(g, new THREE.SphereGeometry(0.13, 14, 10), { pal: fed && j % 2 ? 'blue' : 'red', tone: 'hi', name: "Potencia" }); m.userData.home = null; return { m, p, i, j }; }));
      return { g, pulses, cxm, fed };
    };
    const models = [model('unitary', "Un Estado unitario", "poder en manos del centro, prestado a las provincias", X - 7, false), model('federation', "Un Estado federal", "poder compartido: una constitución lo divide", X + 7, true)];
    labels.push(mark('unitary', () => V(X - 7, 0.4, MZ + 3.2)), mark('federal', () => V(X + 7, 0.4, MZ + 3.2)),
      mark('federations', () => map.P(-112, -38, 0.4), 'board'));
    ups.push(s => {
      F.all(1); D.all(1);
      for (const md of models) for (const q of md.pulses) {
        // unitary: every pulse runs out from the centre; federal: odd ones run back in from the states
        let v = frac(2 * s.c / M.RUN + q.j / M.GOV.pulses + q.i / 8); if (md.fed && q.j % 2) v = 1 - v;
        q.m.position.set(md.cxm + (q.p.x - md.cxm) * v, 0.3 + 0.25 * Math.sin(Math.PI * v), MZ + (q.p.z - MZ) * v);
        sc(q.m, Math.sin(Math.PI * v) ** 0.5);
      }
      map.flush();
    });
  }

  // ---------- 4.8 devolutionary factors: Europe's regions pulling away, and the matrix of their factors ----------
  {
    const X = ST.devo, map = fitMap(root, 'europe', EUROPE, 22, 16, X, -5);
    const regs = M.DEVO.map(r => ({ r, L: map.layer(asm(r.key, root, { title: r.name, sub: r.f.map(i => M.FACTORS[i]).join(', ') }), { pal: 'red', name: `${r.name}: ${r.what}`, lift: 0.25, where: t => r.in.includes(t.country) && (!r.poly || inPoly(r.poly, t.lon, t.lat)) }) }));
    regs.forEach(q => { q.at = centre(map, q.L.tiles, 1.2); });
    // the matrix: a row per region, a column per factor; a red block where the factor applies
    const mg = asm('matrix', root, { title: "Factores de devolución", sub: "cuáles se aplican a cada región" });
    const MX = X - 6.5, MZ = 4.6, cw = 2.6, rh = 0.72;
    const cells = M.DEVO.map((r, i) => M.FACTORS.map((f, j) => {
      const has = r.f.includes(j), p = [MX + j * cw, 0, MZ + i * rh];
      const m = part(mg, box(cw - 0.25, has ? 0.25 : 0.05, rh - 0.14, 0.02), { pal: has ? 'red' : 'board', tone: has ? 'mid' : 'faint', name: `${r.name}: ${has ? '' : 'not '}${f}`, pos: [p[0], has ? 0.125 : 0.025, p[2]] });
      m.userData.home = null; return { m, has, i, y: has ? 0.125 : 0.025 };
    })).flat();
    let now = regs[0], ke = 0;
    labels.push(...regs.map(q => mark(q.r.name, () => q === now && ke > 0.2 ? q.at : null, "vec red")),
      ...SHORT.map((f, j) => mark(f, () => V(MX + j * cw, 0.3, MZ - 0.8))),
      ...M.DEVO.map((r, i) => mark(r.name, () => V(MX - cw / 2 - 0.15, 0.2, MZ + i * rh), 'tick')));
    ups.push(s => {
      const t = M.devoNow(s.c); now = regs[t.k]; ke = env(t.u);
      for (const q of regs) q.L.all(0.5 + (q === now ? 2.5 * ke : 0));
      for (const c of cells) c.m.position.y = c.y + (c.i === t.k && c.has ? 0.35 * ke : 0);
      map.flush();
    });
  }

  // ---------- 4.9 challenges to sovereignty: the EU grows; the states born of the breakups; the count ----------
  {
    const X = ST.sover, map = fitMap(root, 'europe', EUROPE, 22, 16, X, -5);
    const isEast = t => t.country === 'Germany' && inPoly(M.EAST_DE, t.lon, t.lat);
    const join = t => isEast(t) ? M.EAST_JOIN : M.euJoin[t.country];
    const EUL = map.layer(asm('eu', root, { title: "La Unión Europea", sub: "miembros por año de adhesión" }), { pal: 'red', name: "Miembros de la UE", lift: 0.18, where: t => t.country in M.euJoin });
    const NL = map.layer(asm('newstates', root, { title: "Estados nacidos de rupturas", sub: "la Unión Soviética, Yugoslavia, Checoslovaquia" }), { pal: 'blue', name: "Nuevos Estados", lift: 0.45, inset: 0.55, where: t => t.country in M.NEW });
    const lean = 0.5, eg = easel(root, [X, 0.3, 9.0], lean), ux = 0.16, uy = 0.12;
    const Bd = graphBoard(eg, { at: [-6.1 - 1950 * ux, 0, 0], x: [1950, 2026], y: [0, 30], unit: [ux, uy], grid: [5, 5], ticks: [10, 10] });
    const cg = asm('count', eg, { title: "Cuántos miembros", sub: "la CEE, luego la UE" });
    const YRS = [...Object.keys(M.EU).map(Number), M.LEFT['United Kingdom']].sort((a, b) => a - b);
    const br = bars(Bd, cg, YRS.length, { pal: 'red', name: "Miembros de la UE", depth: 0.14 });
    let yr = 1950, e = 0;
    labels.push(mark('', () => e > 0.3 ? map.P(-10, 33.4, 0.4) : null, 'board', () => `${Y(yr)}: UE ${M.euCount(yr)} · nuevos Estados ${M.newCount(yr)}`),
      ...onEasel(eg, [...Bd.tickLabels({ xName: 'year', yName: 'members', skipY: [30] }),
        mark('', () => e > 0.3 && yr >= 1958 ? Bd.P(Math.min(yr, 2025), M.euCount(yr) + 3.2, 0.1) : null, "vec red", () => `${M.euCount(yr)}`)]),
      mark("El Reino Unido se va, 2020", () => e > 0.3 && yr >= 2020.5 ? map.P(-3, 54, 1.2) : null, 'tick'), mark("Alemania se unifica, 1990", () => e > 0.3 && yr >= 1990.5 && yr < 2004 ? map.P(13, 52.5, 1.2) : null, 'tick'));
    ups.push(s => {
      const u = M.runU(s.c); yr = M.euYear(s.c); e = ends(u);
      EUL.set(t => { const j = join(t), l = M.LEFT[t.country]; return e * smooth(j, j + 0.8, yr) * (l ? 1 - smooth(l, l + 0.8, yr) : 1); });
      NL.set(t => e * smooth(M.NEW[t.country], M.NEW[t.country] + 0.8, yr));
      br.set(YRS.map((y, i) => { const b = YRS[i + 1] || 2026; return [y, Math.min(b, Math.max(yr, y)), M.euCount(y) * e * smooth(y, y + 0.6, yr)]; }));
      map.flush();
    });
  }

  // ---------- 4.10 centrifugal and centripetal forces: a state of six wedges, pulled out and held in ----------
  {
    const X = ST.forces, R0 = 2.6, N = M.FORCES.length;
    const sg = asm('state', root, { title: "El Estado", sub: "se mantiene unido mientras las fuerzas centrípetas pesen más que las centrífugas" });
    const wedges = Array.from({ length: N }, (_, i) => { const geo = new THREE.CylinderGeometry(R0, R0, 0.5, 24, 1, false, TAU * i / N, TAU / N); const m = part(sg, geo, { pal: 'base', tone: 'mid', name: "Una región del Estado", pos: [X, 0.25, 0] }); m.userData.home = null; const th = TAU * (i + 0.5) / N; return { m, dir: V(Math.sin(th), 0, Math.cos(th)) }; });
    const fg = { red: asm('centrifugal', root, { title: "Fuerzas centrífugas", sub: "desgarran un Estado" }), blue: asm('centripetal', root, { title: "Fuerzas centrípetas", sub: "mantienen unido un Estado" }) };
    // forces alternate round the state: red out from the rim, blue in toward it
    const rk = { red: 0, blue: 0 }, arr = M.FORCES.map(f => { const a = TAU * (2 * rk[f.pal]++ + (f.pal === 'blue' ? 1 : 0) + 0.5) / N; return { f, a, ar: arrow(fg[f.pal], f.pal, { r: 0.1, head: 0.5, headR: 0.25, name: f.name }) }; });
    let sm = M.sums(0);
    labels.push(...arr.map(q => mark(q.f.name.replace(/:.*/, ''), () => V(X + (R0 + 4.4) * Math.cos(q.a), 0.5, -(R0 + 4.4) * Math.sin(q.a)), q.f.pal === 'red' ? "vec red" : "vec blue")),
      mark('', () => V(X - 8, 0.6, -R0 - 3.4), 'board', () => sm.net >= 0 ? "el Estado se mantiene" : "el Estado se quiebra"));
    ups.push(s => {
      sm = M.sums(s.c);
      const gap = 0.45 * Math.max(0, -sm.net);
      for (const w of wedges) w.m.position.set(X, 0.25, 0).addScaledVector(w.dir, gap);
      for (const q of arr) {
        const L = 0.55 * M.pull(q.f, s.c), dir = V(Math.cos(q.a), 0, -Math.sin(q.a)), rim = R0 + gap + 0.3;
        if (q.f.pal === 'red') setArrow(q.ar, V(X, 0.5, 0).addScaledVector(dir, rim), dir.clone().multiplyScalar(L));
        else setArrow(q.ar, V(X, 0.5, 0).addScaledVector(dir, rim + L), dir.clone().multiplyScalar(-L));
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
