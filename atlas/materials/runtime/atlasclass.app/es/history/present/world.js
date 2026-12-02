// The figure: one scene per topic of Period 9, spread along +x, the camera flying between them page by page.
// Colour code (history/maps.js): red is the change each page follows, blue the second party, dark a third.
//   cover   the United States red; the Soviet bloc blue, sinking country by country; the links of a global economy red
//   9.2     states Reagan carried red, his opponent's blue; the top tax rate red, the federal debt blue
//   9.3     the Soviet bloc blue; each country red once it breaks away; on the Wall, East Berliners blue
//   9.4     manufacturing (its share of jobs, the factory) red; union membership blue; the service sector's tower paper
//   9.5     states gaining House seats red, losing blue; migrants as people walking their routes
//   9.6     the war in Afghanistan red, in Iraq blue; the unemployment rate red
//   9.7     politics red, the world blue, the economy and society dark; causes linked to effects in ink
// Every scene's year runs forward once per run and the figure fades out and back in at the run's ends, so nothing jumps.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, bars, dot, rod, setRod } from '../kit.js';
import { hexMap, inPoly, army, pawn, crowd, factory, timeline } from '../maps.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { cover: 0, reagan: 70, cold: 140, econ: 210, mig: 280, war: 350, cause: 420 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 1980;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a curve drawn on to x = y over a run is taken up again from its left end a while it fades: the start of the curve at u
const tail = (a, y, u, e) => (u > 0.5 ? a + (y - a) * (1 - e) : a);
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
// a board on an easel: a group leaning back by `lean` (rad) so a camera above sees graph paper face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
const mn = x => `${x.toFixed(1)} million`;
const pct = x => `${x.toFixed(1)}%`;

// East Germany, as a polygon over today's Germany (the inner German border and the Oder–Neisse line), [lon, lat]
const GDR = [[10.9, 55], [14.4, 55], [14.4, 53.3], [14.7, 52.6], [14.6, 52.0], [14.75, 51.6], [15.05, 51.1], [14.8, 50.9], [14.3, 51.0], [14.0, 50.85], [13.5, 50.7],
  [13.0, 50.5], [12.5, 50.4], [12.2, 50.3], [11.9, 50.42], [11.25, 50.35], [10.6, 50.35], [10.0, 50.65], [9.95, 51.1], [10.2, 51.4], [10.6, 51.75], [10.95, 52.0],
  [11.0, 52.3], [10.8, 52.6], [11.0, 53.0], [10.6, 53.37], [10.75, 53.6], [10.9, 54.0]];
// the date a tile's country left the Soviet bloc, or null
const breakT = t => {
  const c = t.country === 'Germany' ? (inPoly(GDR, t.lon, t.lat) ? "Alemania Oriental" : null) : t.country;
  const b = c && M.breakOf(c); return b ? b.t : null;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover (9.1): the world, 1980–2020 ----------
  {
    const X = ST.cover;
    const g = asm('world', root, { title: "El mundo, 1980–2020", sub: "termina la Guerra Fría; crece una economía global" });
    const map = hexMap(g, 'world', { at: [X, 0, 0], width: 40, crop: [-132, 153, -42, 64.5], graticule: 15 });   // north of 64.5° the world map's rows 5–6 carry a stray band of Russia (geo.js)
    const us = asm('usa', root, { title: "Estados Unidos", sub: "la única superpotencia que queda después de 1991" });
    const U = map.layer(us, { where: t => t.country === 'USA', pal: 'red', name: "Estados Unidos" });
    const bg = asm('bloc', root, { title: "El bloque soviético", sub: "la URSS y sus satélites del Pacto de Varsovia, 1980" });
    map.tiles.forEach(t => { t.brk = breakT(t); });
    const B = map.layer(bg, { where: t => t.brk !== null, pal: 'blue', name: "Bloque soviético" });
    // the links of a global economy: [from, to, the year it opens, name]. Asia is reached westward, across the
    // map's edge, so its links are two pieces: out over the Pacific to the edge, and in from the other edge.
    const lg = asm('links', root, { title: "Una economía global", sub: "comercio, inversión e internet" });
    const LINKS = [
      [[[-118, 34], [-125, 35], [-131, 36]], [[152, 36], [146, 36], [139.7, 35.7]], 1985, "Japón"],
      [[[-74, 40.7], [-40, 50], [6.1, 46.2]], null, 1991, "la Web, desde el CERN"],
      [[[-97, 32.8], [-99.1, 19.4]], null, 1994, 'NAFTA'],
      [[[-122.4, 37.8], [-127, 33], [-131, 31]], [[152, 31], [137, 30], [121.5, 31.2]], 2001, "China se une a la OMC"],
      [[[-74, 40.7], [-20, 35], [50, 25], [77.6, 13]], null, 1998, "India: software y servicios"],
    ];
    const links = LINKS.map(([a, b, y, name]) => ({ y, name, a: map.growRoute(lg, a, { arc: b ? 0.04 : 0.08, lift: 0.18, name: `Vínculo: ${name}`, r: 0.06 }), b: b && map.growRoute(lg, b, { arc: 0.04, lift: 0.18, name: `Vínculo: ${name}`, r: 0.06 }), end: b ? b[b.length - 1] : a[a.length - 1] }));
    // trade and data on the move: NF tokens on each open link, each running it 6 times a run (an integer harmonic, so the
    // loop closes), shrinking to nothing at its ends (and at the map's edge, for the links that wrap)
    const NF = 4, flow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 14, 10), shadeMat('red'), LINKS.length * NF);
    flow.userData = { tone: TONE.hi, baseTone: TONE.hi, part: "Bienes, dinero y datos en movimiento", home: null, ex: V() }; flow.frustumCulled = false; lg.add(flow);
    const tl = timeline(g, { at: [X, 0, 8.6], from: M.COVER.from, to: M.COVER.to, width: 26, step: 5, label: 10, name: "Línea del tiempo, 1980–2020" });
    tl.span(M.COVER.from, M.WALL.soviet, { pal: 'blue', name: "La Unión Soviética, hasta 1991", row: 1, h: 0.06 });
    labels.push(...tl.tickLabels());
    const mk = part(g, box(0.16, 0.34, 0.5, 0.03), { pal: 'red', tone: 'hi', name: "El año" }); mk.userData.home = null;
    // the two dates the bloc ends on, pins rising as they come: the Wall opens in Berlin; the USSR ends in Moscow
    const EV = [[13.4, 52.52, M.WALL.open, "se abre el Muro, 1989", "Berlín"], [37.6, 55.75, M.WALL.soviet, "termina la URSS, 1991", "Moscú"]]
      .map(([lo, la, t, txt, n]) => ({ lo, la, t, txt, p: map.pin(bg, lo, la, { name: n, pal: 'red', s: 1.3 }) }));
    EV.forEach(v => v.p.scale.setScalar(1e-3));
    let cy = 1980, ce = 0;
    labels.push(
      mark("Estados Unidos", () => ce > 0.3 ? map.P(-100, 41, 0.5) : null),
      mark("Unión Soviética", () => ce > 0.3 && cy < 1991.98 ? map.P(85, 58, 0.6) : null),
      mark("termina la URSS, 1991", () => ce > 0.3 && cy >= 1991.98 && cy < 1995 ? map.P(85, 58, 0.4) : null),
      mark("quince repúblicas", () => ce > 0.3 && cy >= 1995 ? map.P(85, 58, 0.4) : null),
      mark("Unión Soviética", () => tl.X(1986, 0).add(V(0, 0, 0.62)), 'tick'),
      mark(EV[0].txt, () => cy > EV[0].t && cy < EV[0].t + 1.6 ? map.P(EV[0].lo, EV[0].la, 0.9) : null, 'tick'),
      mark('', () => tl.X(cy, 0.5).add(V(0, 0.3, 0)), "vec red", () => `${Math.floor(cy)}`),
      ...links.map(l => mark(`${l.name}, ${l.y}`, () => cy > l.y + 1 && ce > 0.3 ? map.P(l.end[0] + (l.y === 2001 ? -6 : 0), l.end[1] + (l.y === 1985 ? 5 : l.y === 2001 ? -8 : 0), 0.6) : null)));
    const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S = V();
    ups.push(s => {
      const u = M.coverU(s.c), y = M.coverYear(s.c), e = ends(u); cy = y; ce = e;
      U.all(e);
      B.set(t => e * (1 - smooth(t.brk, t.brk + 0.7, y)));
      let k = 0;
      for (const l of links) {
        const w = smooth(l.y, l.y + 3, y) * e, on = smooth(0.85, 1, w);
        if (l.b) { l.a.set(Math.min(1, w * 2)); l.b.set(Math.max(0, w * 2 - 1)); } else l.a.set(w);
        for (let j = 0; j < NF; j++) {
          const p = frac(6 * s.c / M.COVER.run + j / NF), q = l.b ? frac(2 * p) : p;
          const at = l.b ? (p < 0.5 ? l.a.at(q) : l.b.at(q)) : l.a.at(p);
          S.setScalar(Math.max(on * Math.sin(Math.PI * q) ** 0.4, 1e-3)); M4.compose(at, Q0, S); flow.setMatrixAt(k++, M4);
        }
      }
      flow.count = k; flow.instanceMatrix.needsUpdate = true;
      for (const v of EV) v.p.scale.setScalar(Math.max(e * smooth(v.t - 0.4, v.t, y), 1e-3));
      mk.position.copy(tl.X(y, 0.17)); mk.scale.setScalar(Math.max(e, 1e-3));
      map.flush();
    });
  }

  // ---------- 9.2 Reagan and conservatism: the elections of 1980 and 1984; the top tax rate and the debt ----------
  {
    const X = ST.reagan;
    const g = asm('us80', root, { title: "Los 48 estados contiguos", sub: "Alaska y Hawái quedan fuera del mapa" });
    const map = hexMap(g, 'na', { at: [X - 4, 0, 1.5], width: 22, crop: [-125, -66.5, 24.5, 49.5], graticule: 0 });
    const lower48 = t => t.country === 'USA' && t.state;
    const rg = asm('reaganStates', root, { title: "Estados ganados por Reagan", sub: "44 en 1980, 49 en 1984" });
    const R = map.layer(rg, { where: lower48, pal: 'red', name: "Reagan" });
    const dg = asm('demStates', root, { title: "Estados ganados por su oponente", sub: "Carter en 1980, Mondale en 1984" });
    const D = map.layer(dg, { where: t => lower48(t) && M.ELECTIONS[0].dStates.includes(t.state), pal: 'blue', name: "Carter / Mondale" });
    const [E80, E84] = M.ELECTIONS;
    // polls close east first: each tile's returns come in a little later the further west it is
    const west = t => (-66.5 - t.lon) / 58.5;
    // the boards: on easels behind the map, leaning back toward the camera
    const lean = 0.5;
    const eg = easel(root, [X - 9.5, 0.4, -10.4], lean);
    const ga = asm('taxRate', eg, { title: "La tasa máxima del impuesto sobre la renta", sub: "reducida por las leyes fiscales de 1981 y 1986" });
    const TB = graphBoard(ga, { at: [-1980 * 0.6, 0, 0], x: [1980, 1990], y: [0, 80], unit: [0.6, 0.075], grid: [1, 10], ticks: [2, 20] });
    const tc = liveCurve(TB, ga, { pal: 'red', name: "Tasa marginal máxima", r: 0.05 }), td = dot(ga, { pal: 'red', name: "Tasa marginal máxima" }); td.userData.home = null;
    // the two tax laws: a post rising on the board as each is signed
    const laws = M.TAX_LAWS.map(([n, t]) => ({ n, t, m: rod(ga, { pal: 'dark', tone: 'lo', r: 0.02, name: n }) }));
    const eg2 = easel(root, [X + 1.5, 0.4, -10.4], lean);
    const gb = asm('debt', eg2, { title: "Deuda federal bruta", sub: "más que se triplicó, 1980–1989" });
    const DB = graphBoard(gb, { at: [-1979.5 * 0.6, 0, 0], x: [1979.5, 1989.5], y: [0, 3000], unit: [0.6, 0.002], grid: [1, 500], ticks: [2, 1000] });
    const db = bars(DB, gb, M.DEBT.length, { pal: 'blue', name: "Deuda federal", depth: 0.1 });
    labels.push(...onEasel(eg, TB.tickLabels({ xName: 'year', yName: "tasa máxima, %", skipY: [80] })),
      ...onEasel(eg, laws.map(l => ({ cls: 'mark', html: l.n, at: () => ry > l.t + 0.3 ? TB.P(l.t, 7) : null }))), ...onEasel(eg2, DB.tickLabels({ xName: 'year', yName: "deuda, miles de millones de $", xTicks: false, skipY: [3000] })),
      ...onEasel(eg2, [1980, 1984, 1988].map(x => ({ cls: 'tick', html: `${x}`, at: () => DB.P(x, 0).add(V(0.1, -0.2, 0)) }))));
    let ry = 1980, rs = 0;
    labels.push(
      // one board per election, so the second fades in as the first fades out
      ...M.ELECTIONS.map((el, i) => mark(`${el.year}: ${el.r.split(' ')[1]} ${el.ev[0]} · ${el.d.split(' ')[1]} ${el.ev[1]}`, () => (M.electionAt(ry) === el) && rs > 0.3 ? map.P(-98, 37.5, 1.2) : null, 'board')),
      mark("Minnesota", () => map.P(-94.5, 46.2, 0.5)),
      mark("Georgia", () => ry < 1984.85 ? map.P(-83.4, 32.6, 0.5) : null),
      mark('', () => rs > 0.3 ? eg.W(TB.P(Math.min(ry + 1.1, 1989.2), Math.min(M.topRateS(ry) + 8, 78))) : null, "vec red", () => `${M.topRate(ry)}%`),
      mark('', () => rs > 0.3 ? eg2.W(DB.P(Math.min(ry + 1.9, 1988.2), M.debtAt(Math.min(ry, 1989)) + 500)) : null, "vec blue", () => `$${(M.debtAt(Math.min(ry, 1989)) / 1000).toFixed(2)} billones`),
    );
    ups.push(s => {
      const u = frac(s.c / M.REAGAN.run), y = M.reaganYear(s.c), e = ends(u); ry = y; rs = e;
      // 1980 comes in from 1980.1; at the 1984 vote the states that changed sides flip, again east to west: each
      // Carter tile sinks, then a Reagan tile rises in its place
      const in80 = t => smooth(1980.1 + 0.9 * west(t), 1980.5 + 0.9 * west(t), y), flip = t => 1984.85 + 0.5 * west(t);
      R.set(t => {
        const d80 = E80.dStates.includes(t.state), d84 = E84.dStates.includes(t.state);
        if (d80 && !d84) return e * smooth(flip(t) + 0.25, flip(t) + 0.65, y);
        return d80 ? 0 : e * in80(t);
      });
      D.set(t => e * in80(t) * (E84.dStates.includes(t.state) ? 1 : 1 - smooth(flip(t), flip(t) + 0.25, y)));
      // the curve draws on with the year, and at the run's end is taken up again from its left end
      tc.set(M.topRateS, tail(1980, y, u, e), Math.max(y, 1980.02)); tc.visible = e > 0.02; td.visible = tc.visible;
      td.position.copy(TB.P(y, M.topRateS(y), 0.06)); td.scale.setScalar(Math.max(e, 1e-3));
      for (const l of laws) setRod(l.m, TB.P(l.t, 12, 0.02), TB.P(l.t, 12 + 64 * smooth(l.t, l.t + 0.5, y) * e + 1e-3, 0.02));
      db.set(M.DEBT.map(([yy, d]) => [yy - 0.32, yy + 0.32, d * smooth(yy, yy + 0.8, y) * e]));
      map.flush();
    });
  }

  // ---------- 9.3 the end of the Cold War: the bloc breaks away, 1989–1991; the Berlin Wall opens ----------
  {
    const X = ST.cold;
    const g = asm('europe', root, { title: "Europa y la URSS occidental", sub: '1989–1991' });
    const map = hexMap(g, 'europe', { at: [X - 2, 0, 0], width: 25, crop: [-3, 46, 39.5, 61.5], graticule: 5 });
    map.tiles.forEach(t => { t.brk = breakT(t); });
    // within a country the change spreads out from its middle over a few weeks, so a country turns tile by tile
    {
      const by = new Map();
      for (const t of map.tiles) if (t.brk !== null) { const k = t.country + t.brk; by.has(k) || by.set(k, []); by.get(k).push(t); }
      for (const ts of by.values()) {
        const cx = ts.reduce((a, t) => a + t.lon, 0) / ts.length, cz = ts.reduce((a, t) => a + t.lat, 0) / ts.length;
        const d = ts.map(t => map.deg(t, cx, cz)), dm = Math.max(...d, 1e-6);
        ts.forEach((t, i) => { t.brk += 0.05 * d[i] / dm; });
      }
    }
    const bg = asm('bloc89', root, { title: "El bloque soviético", sub: "la URSS y los estados del Pacto de Varsovia" });
    const B = map.layer(bg, { where: t => t.brk !== null, pal: 'blue', name: "Bloque soviético" });
    const fg = asm('free', root, { title: "Separados", sub: "terminó el régimen comunista o se declaró la independencia" });
    const F = map.layer(fg, { where: t => t.brk !== null, pal: 'red', name: "Separados", lift: 0.06 });
    // [city, lon, lat, its country, whether its name stays]: the country rides with the pin, since the other languages
    // translate the city's name (Berlin → Berlim), so a table keyed by it would miss
    const pins = [["Gdansk", 18.65, 54.35, "Polonia"], ["Berlín", 13.4, 52.52, "Alemania Oriental"], ["Moscú", 37.6, 55.75, 'Russia', true],
      ["Budapest", 19.04, 47.5, "Hungría"], ["Praga", 14.42, 50.08, "Chequia"]];
    // each city's pin swells as its moment comes: [pin, the date]
    const pinG = pins.map(([n, lo, la, c]) => ({ g: map.pin(g, lo, la, { name: n, s: 0.8 }), t: M.breakOf(c).t }));
    let cy = 1988.8, ce = 0;
    // a city's name gives way to its country's (with the year) once the country breaks away; Moscow's stays
    labels.push(...pins.map(([n, lo, la, c, stays]) => mark(n, () => stays || cy < M.breakOf(c).t ? map.P(lo, la, 0.75) : null)));
    // the countries, named once they break away: [label, lon, lat, country]
    const NAMES = [["Polonia", 19.5, 52.2, "Polonia"], ["Hungría", 19.4, 46.8, "Hungría"], ["Alemania Oriental", 12.2, 51.6, "Alemania Oriental"], ["Checoslovaquia", 17.2, 49.3, "Chequia"], ["Rumania", 25, 45.8, "Rumania"],
      ["Bulgaria", 25.3, 42.7, "Bulgaria"], ["Lituania", 24, 55.3, "Lituania"], ["Ucrania", 31.5, 49, "Ucrania"], ["Bielorrusia", 28, 53.5, "Bielorrusia"], ['Russia', 41, 57.5, 'Russia']];
    labels.push(...NAMES.map(([n, lo, la, c]) => mark(`${n} ${M.breakOf(c).date.slice(0, 4)}`, () => cy >= M.breakOf(c).t ? map.P(lo, la, 0.45) : null, 'tick')));
    // the Wall: a diorama on a plinth to the east of the map. West Berlin in front (+z), East Berlin behind.
    // built at unit scale about (WX, 0, WZ), then the three groups are scaled up by WK so the diorama reads beside the map
    const WX = X + 4, WZ = 11.2, WK = 1.4, D = (x, y, z) => V(WX + x * WK, y * WK, WZ + z * WK);
    const wg = asm('wall', root, { title: "El Muro de Berlín", sub: "construido en 1961, abierto el 9 de noviembre de 1989" });
    part(wg, box(7.4, 0.3, 4.6, 0.04), { pal: 'board', tone: 'lo', name: "Berlín", pos: [WX, 0.15, WZ] });
    part(wg, box(7.2, 0.02, 1.0, 0.01), { pal: 'base', tone: 'faint', name: "Franja de la muerte", pos: [WX, 0.31, WZ - 0.8] });
    for (const sx of [-1, 1]) part(wg, box(3.1, 0.5, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: "Muro interior", pos: [WX + sx * 2.05, 0.55, WZ - 1.45], ex: [0, 0, -0.5] });
    const tower = new THREE.Group(); tower.position.set(WX + 2.2, 0.3, WZ - 0.9); wg.add(tower);
    part(tower, cyl(0.16, 1.6, 20), { pal: 'paper', tone: 'mid', name: "Torre de vigilancia", pos: [0, 0.8, 0], ex: [0, 0.5, 0] });
    part(tower, box(0.5, 0.36, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: "Torre de vigilancia", pos: [0, 1.75, 0], ex: [0, 0.8, 0] });
    for (const lx of [-3.4, -1.3, 1.3]) {
      part(wg, cyl(0.02, 1.2, 8), { pal: 'dark', tone: 'lo', name: "Lámpara", pos: [WX + lx, 0.9, WZ - 1.0] });
      part(wg, box(0.08, 0.05, 0.3, 0.01), { pal: 'dark', tone: 'lo', name: "Lámpara", pos: [WX + lx, 1.5, WZ - 0.88], ex: [0, 0.3, 0] });
    }
    // the Brandenburg Gate, in the strip on the eastern side (where Reagan spoke in 1987): six columns, the entablature,
    // the attic and the quadriga
    const gate = new THREE.Group(); gate.position.set(WX - 2.45, 0.3, WZ - 0.95); wg.add(gate);
    part(gate, box(1.36, 0.06, 0.42, 0.01), { pal: 'base', tone: 'mid', name: "Puerta de Brandeburgo", pos: [0, 0.03, 0] });
    for (let i = 0; i < 6; i++) part(gate, cyl(0.045, 0.62, 12), { pal: 'paper', tone: 'mid', name: "Puerta de Brandeburgo (columnas)", pos: [-0.55 + 0.22 * i, 0.37, 0], ex: [0, 0, 0.3] });
    part(gate, box(1.4, 0.14, 0.44, 0.01), { pal: 'paper', tone: 'mid', name: "Puerta de Brandeburgo (entablamento)", pos: [0, 0.75, 0], ex: [0, 0.35, 0] });
    part(gate, box(0.56, 0.12, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "Puerta de Brandeburgo (ático)", pos: [0, 0.88, 0], ex: [0, 0.6, 0] });
    part(gate, box(0.24, 0.13, 0.12, 0.01), { pal: 'dark', tone: 'mid', name: "Puerta de Brandeburgo (la cuadriga)", pos: [0, 1.0, 0], ex: [0, 0.85, 0] });
    const NS = 16, SW = 0.42, slabs = [];
    for (let i = 0; i < NS; i++) {
      const sg = new THREE.Group(); wg.add(sg); sg.userData.home = null;
      part(sg, box(SW - 0.02, 1.2, 0.14, 0.02), { pal: 'paper', tone: 'mid', name: "Segmento del Muro" });
      part(sg, cyl(0.1, SW - 0.02, 14), { pal: 'paper', tone: 'mid', name: "Segmento del Muro (tubo en la parte superior)", pos: [0, 0.62, 0], rot: [0, 0, Math.PI / 2] });
      slabs.push({ g: sg, x: WX + (i - (NS - 1) / 2) * SW, gap: Math.abs(i - 7.5) < 1.6, ph: rand() });
    }
    const eastG = asm('east', root, { title: "Berlineses del Este", sub: "por los pasos abiertos, noche del 9 de noviembre" });
    const westG = asm('west', root, { title: "Berlineses del Oeste", sub: "esperando del otro lado" });
    // each East Berliner waits behind the inner wall (S), passes the checkpoint and the gap (lane), and spreads out west (T)
    const east = Array.from({ length: 26 }, () => ({ p: pawn(eastG, { pal: 'blue', s: 1.2 }), S: [(rand() - 0.5) * 5.4, -1.75 - rand() * 0.5], lane: (rand() - 0.5) * 0.9, T: [(rand() - 0.5) * 6, 0.6 + rand() * 1.5], ph: rand() }));
    const west = Array.from({ length: 16 }, () => ({ p: pawn(westG, { pal: 'paper', s: 1.2 }), x: (rand() - 0.5) * 6.2, z: 0.5 + rand() * 1.6 }));
    east.forEach(q => { q.p.userData.home = null; }); west.forEach(q => { q.p.userData.home = null; q.ph = rand(); });
    // West Berliners who climb up onto the Wall that night, each on a segment of its own, and step down as it comes down
    const climb = [2, 4, 11, 13, 14].map((i, j) => ({ p: pawn(westG, { pal: 'paper', s: 1.2, name: "Berlinés del Oeste sobre el Muro" }), sl: slabs[i], t: M.WALL.open + 0.03 + 0.025 * j }));
    climb.forEach(q => { q.p.userData.home = null; });
    // the board's three states as three labels, so one fades out as the next fades in
    const wallSay = [["el Muro, cerrado", -Infinity, M.WALL.open], ["9 de noviembre de 1989: se abre el Muro", M.WALL.open, M.WALL.reunify], ["3 de octubre de 1990: Alemania reunificada", M.WALL.reunify, Infinity]];
    for (const gg of [wg, eastG, westG]) { gg.scale.setScalar(WK); gg.position.set(WX * (1 - WK), 0, WZ * (1 - WK)); }
    labels.push(mark("el Muro", () => D(4.3, 1.2, 0)), mark("Berlín Oriental", () => D(-3.8, 0.3, -2.3), 'axis'), mark("Berlín Occidental", () => D(-3.8, 0.3, 1.9), 'axis'),
      mark("Puerta de Brandeburgo", () => D(-1.9, 2.0, -0.95)),
      ...wallSay.map(([h, a, b]) => mark(h, () => cy >= a && cy < b && ce > 0.3 ? D(-3.7, 0, 2.9) : null, 'board')));
    ups.push(s => {
      const u = frac(s.c / M.COLDWAR.run), y = M.coldYear(s.c), e = ends(u); cy = y; ce = e;
      // a run's last stretch rebuilds the 1988 scene, so the loop closes
      const back = smooth(0.93, 0.995, u);
      B.set(t => e * (1 - smooth(t.brk, t.brk + 0.16, y)));
      F.set(t => e * smooth(t.brk, t.brk + 0.16, y));
      for (const p of pinG) p.g.scale.setScalar(1 + 0.9 * e * smooth(p.t - 0.06, p.t, y) * (1 - smooth(p.t + 0.12, p.t + 0.4, y)));
      const open = smooth(M.WALL.open, M.WALL.open + 0.08, y) * (1 - back), gone = smooth(M.WALL.open + 0.6, M.WALL.reunify, y) * (1 - back);
      for (const sl of slabs) {
        const lift = sl.lift = sl.gap ? open : gone * smooth(sl.ph * 0.6, sl.ph * 0.6 + 0.4, gone);
        sl.g.position.set(sl.x, 0.3 + 0.6 - 0.8 * lift, WZ + (sl.gap ? 0.5 * lift : 0)); sl.g.rotation.x = sl.gap ? -1.2 * lift : 0;
        sl.g.scale.setScalar(Math.max(1 - lift, 1e-3));
      }
      // East Berliners: waiting behind the inner wall, then crossing through the gap into the West, a step's bob as they
      // walk (read off how far each has come, so it stops when they do). They stay west; the run's fade takes them.
      const cross = smooth(M.WALL.open, M.WALL.open + 0.5, y), sc = Math.max(e, 1e-3);
      east.forEach(q => {
        const w = clamp(cross * 1.5 - q.ph * 0.5), a = clamp(w * 2), b = clamp(w * 2 - 1);
        const x = w < 0.5 ? q.S[0] + (q.lane - q.S[0]) * smooth(0, 1, a) : q.lane + (q.T[0] - q.lane) * smooth(0, 1, b);
        const z = w < 0.5 ? q.S[1] + (0 - q.S[1]) * a : q.T[1] * b;
        q.p.position.set(WX + x, 0.3 + 0.05 * Math.abs(Math.sin(9 * Math.PI * w)), WZ + z); q.p.scale.setScalar(sc);
      });
      // West Berliners cheer from the night the Wall opens (a hop 15 times a run, an integer harmonic) until reunification
      const cheer = smooth(M.WALL.open, M.WALL.open + 0.05, y) * (1 - smooth(M.WALL.reunify - 0.2, M.WALL.reunify, y));
      west.forEach(q => { q.p.position.set(WX + q.x, 0.3 + 0.09 * cheer * Math.abs(Math.sin(TAU * (15 * s.c / M.COLDWAR.run + q.ph) / 2)), WZ + q.z); q.p.scale.setScalar(sc); });
      climb.forEach(q => {
        const up = smooth(q.t, q.t + 0.05, y) * (1 - smooth(0, 0.25, q.sl.lift || 0)) * (1 - back);
        q.p.position.set(q.sl.x, 0.3 + 1.32 * up, WZ + 0.55 * (1 - up)); q.p.scale.setScalar(Math.max(e * smooth(0, 0.15, up), 1e-3));
      });
      map.flush();
    });
  }

  // ---------- 9.4 a changing economy: manufacturing's share of jobs and union membership; the factory and the tower ----------
  {
    const X = ST.econ;
    const gb = asm('jobsBoard', root, { title: "Proporción de empleos, 1980–2024", sub: "manufactura y afiliación sindical" });
    const B = graphBoard(gb, { at: [X - 6 - 1980 * 0.3, -3.2, 0], x: [1980, 2024], y: [0, 25], unit: [0.3, 0.3], grid: [2, 2.5], ticks: [10, 5] });
    const mg = asm('mfg', root, { title: "Manufactura", sub: "su proporción de los empleos no agrícolas, y los empleos mismos" });
    const ug = asm('union', root, { title: "Afiliación sindical", sub: "proporción de los trabajadores asalariados" });
    const mc = liveCurve(B, mg, { pal: 'red', name: "Manufactura, % de los empleos", r: 0.05 }), uc = liveCurve(B, ug, { pal: 'blue', name: "Afiliados a sindicatos, % de los trabajadores", r: 0.05 });
    const md = dot(mg, { pal: 'red', name: "Manufactura, % de los empleos" }), ud = dot(ug, { pal: 'blue', name: "Afiliados a sindicatos, % de los trabajadores" });
    md.userData.home = null; ud.userData.home = null;
    const msg = asm('milestones', root, { title: "Hitos", sub: "tecnología y comercio" });
    const posts = M.MILESTONES.map(([yy, n]) => ({ m: rod(msg, { pal: 'dark', tone: 'lo', r: 0.018, name: n }), yy, n }));
    // the diorama, on a plinth left of the board: the factory shrinks with manufacturing jobs, the tower grows with service jobs
    const DX = X - 10.2, plinth = asm('jobs', root, { title: "Empleos, en millones", sub: "manufactura frente a servicios" });
    part(plinth, box(5.2, 0.24, 3.0, 0.04), { pal: 'board', tone: 'lo', name: "Pedestal", pos: [DX, -3.3, 0.6] });
    const fac = factory(mg, { s: 2.4, teeth: 3 }); fac.position.set(DX - 1.2, -3.18, 0.8); fac.userData.home = null;
    const sv = asm('services', root, { title: "Empleos en servicios", sub: "comercio, salud, educación, finanzas, software…" });
    const tower = part(sv, box(1.3, 1, 1.3, 0.04), { pal: 'paper', tone: 'mid', name: "Empleos de servicios" }); tower.userData.home = null;
    const winG = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.12, 0.02), shadeMat('dark'), 200);
    winG.userData = { tone: TONE.faint, baseTone: TONE.faint, part: "Empleos de servicios", home: null, ex: V() }; winG.frustumCulled = false; sv.add(winG);
    const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V();
    // smoke from the chimney: NP puffs, each rising and swelling over 3 s (10 a run), fewer and fainter as jobs go
    const NP = 6, smoke = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 14, 10), shadeMat('base'), NP);
    smoke.userData = { tone: TONE.lo, baseTone: TONE.lo, part: "Humo", home: null, ex: V() }; smoke.frustumCulled = false; mg.add(smoke);
    // the workers: one figure per JOBS_PER_FIGURE million jobs, a row at the factory door and a block before the tower
    const wm = crowd(mg, 6, { pal: 'red', tone: 'mid', name: "Trabajadores de manufactura", o: [DX, -3.18, 0.6], r: 4 });
    const ws = crowd(sv, 32, { pal: 'paper', tone: 'mid', name: "Trabajadores de servicios", o: [DX, -3.18, 0.6], r: 4 });
    const people = (cr, n, x0, z0, cols) => { cr.begin(); for (let i = 0; i < Math.ceil(n); i++) cr.put(x0 + (i % cols) * 0.22, -3.18, z0 + Math.floor(i / cols) * 0.22, 0.75 * Math.min(1, n - i)); cr.end(); };
    let ey = 1980, ee = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: '% ' }),
      mark("manufactura, % de los empleos", () => ey > 2013 ? B.P(2012, M.lerpSeries(M.MFG, 2012) - 2.6) : null, "vec red"),
      mark("afiliados a sindicatos, % de los trabajadores", () => ey > 2016 ? B.P(2014, M.lerpSeries(M.UNION, 2014) + 2.6) : null, "vec blue"),
      ...posts.map((p, i) => mark(p.n, () => ey >= p.yy + 0.3 ? B.P(p.yy - 0.3, [1.4, 3.0, 4.6][i % 3]) : null, 'tick')),
      mark('', () => ee > 0.3 ? V(DX - 1.2, -0.9, 0.8) : null, "vec red", () => `${M.lerpSeries(M.MFG_N, ey).toFixed(1)} M`),
      mark('', () => ee > 0.3 ? V(DX + 1.3, -3.0 + 0.042 * M.lerpSeries(M.SERV_N, ey) + 0.35, 0.6) : null, "vec grey", () => `${M.lerpSeries(M.SERV_N, ey).toFixed(0)} M`),
      mark('factory', () => V(DX - 1.2, -3.4, 2.2), 'axis'), mark('services', () => V(DX + 1.3, -3.4, 2.2), 'axis'));
    ups.push(s => {
      const u = frac(s.c / M.ECON.run), y = M.econYear(s.c), e = ends(u); ey = y; ee = e;
      // the curves draw on with the year and are taken up again from the left as the run fades
      mc.set(x => M.lerpSeries(M.MFG, x), tail(1980, y, u, e), Math.max(y, 1980.05)); md.position.copy(B.P(y, M.lerpSeries(M.MFG, y), 0.06));
      const uy = Math.max(y, 1983.05);
      uc.set(x => M.lerpSeries(M.UNION, x), tail(1983, uy, u, e), uy); ud.position.copy(B.P(uy, M.lerpSeries(M.UNION, uy), 0.06));
      uc.visible = ud.visible = y > 1983 && e > 0.02; mc.visible = md.visible = e > 0.02;
      md.scale.setScalar(Math.max(e, 1e-3)); ud.scale.setScalar(Math.max(e * smooth(1983, 1983.5, y), 1e-3));
      for (const p of posts) setRod(p.m, B.P(p.yy, 0, 0.02), B.P(p.yy, 24 * smooth(p.yy, p.yy + 0.6, y) * e + 1e-5, 0.02));
      const fm = M.lerpSeries(M.MFG_N, y) / M.MFG_N[0][1];
      fac.scale.set(1, Math.max(fm * e, 1e-3), 1);
      for (let j = 0; j < NP; j++) {
        const p = frac(10 * s.c / M.ECON.run + j / NP), sz = (0.5 + 1.1 * p) * Math.sin(Math.PI * p) ** 0.6 * fm * fm * e;
        P3.set(DX - 0.34 + 0.5 * p, -3.18 + 1.92 * fm * e + 0.15 + 1.1 * p, 0.44 - 0.15 * p); M4.compose(P3, Q0, S3.setScalar(Math.max(sz, 1e-3))); smoke.setMatrixAt(j, M4);
      }
      smoke.instanceMatrix.needsUpdate = true;
      people(wm, M.lerpSeries(M.MFG_N, y) / M.JOBS_PER_FIGURE * e, DX - 2.25, 1.85, 6);
      people(ws, M.lerpSeries(M.SERV_N, y) / M.JOBS_PER_FIGURE * e, DX + 0.55, 1.38, 7);
      const h = Math.max(0.042 * M.lerpSeries(M.SERV_N, y) * e, 1e-3);
      tower.scale.set(1, h, 1); tower.position.set(DX + 1.3, -3.18 + h / 2, 0.6);
      // a window for every 3 million service jobs, floor by floor
      // the newest window grows in, so the count climbs without a pop
      const nW = M.lerpSeries(M.SERV_N, y) / 3 * e; let k = 0;
      for (let i = 0; i < Math.ceil(nW) && k < 200; i++) {
        const fl = Math.floor(i / 3), col = i % 3;
        P3.set(DX + 1.3 - 0.38 + col * 0.38, -3.18 + 0.2 + fl * 0.19, 0.6 + 0.66); M4.compose(P3, Q0, S3.setScalar(Math.max(Math.min(1, nW - i), 1e-3))); winG.setMatrixAt(k++, M4);
      }
      winG.count = k; winG.instanceMatrix.needsUpdate = true;
    });
  }

  // ---------- 9.5 migration and immigration: House seats move with each census; people on the move ----------
  {
    const X = ST.mig;
    const g = asm('us', root, { title: "Estados Unidos", sub: "escaños en la Cámara, censo por censo" });
    const map = hexMap(g, 'na', { at: [X, 0, 0], width: 24, crop: [-125, -66.5, 17, 49.5], graticule: 0 });
    const usa = t => t.country === 'USA' && t.state && M.SEATS[t.state];
    const gain = asm('gain', root, { title: "Estados que ganan escaños", sub: "desde el censo de 1980: el Cinturón del Sol" });
    const loss = asm('loss', root, { title: "Estados que pierden escaños", sub: "desde el censo de 1980: el Cinturón del Óxido y el Noreste" });
    const G = map.layer(gain, { where: usa, pal: 'red', name: "Escaños ganados", lift: M.SEAT_LIFT });
    const L = map.layer(loss, { where: usa, pal: 'blue', name: "Escaños perdidos", lift: M.SEAT_LIFT });
    // routes the migrants walk: [name, [lon, lat] points, kind (0 from Latin America, 1 from Asia, 2 within the US)]
    const ROUTES = [
      ["De México a Texas", [[-100.3, 25.7], [-99, 28], [-97.7, 30.3], [-96.8, 32.8]], 0],
      ["De México a California", [[-110.9, 27.9], [-114, 31], [-117, 33], [-118.2, 34.05]], 0],
      ["De México y Centroamérica a Arizona", [[-103.3, 20.7], [-106, 26], [-110.9, 31.4], [-112.1, 33.45]], 0],
      ["De Cuba y el Caribe a Florida", [[-82.4, 23.1], [-81.5, 24.6], [-80.2, 25.8]], 0],
      ["De Asia a través del Pacífico", [[-125.5, 35], [-123.5, 36.6], [-122.3, 37.8]], 1],
      ["De Asia a través del Pacífico", [[-125.5, 40], [-124.3, 45], [-122.3, 47.6]], 1],
      ["De Asia, por aire, a Nueva York", [[-125.5, 43], [-110, 46], [-90, 45], [-74, 40.7]], 1],
      ["Del Cinturón del Óxido a Texas", [[-83, 42.3], [-87, 38], [-93, 34], [-96.8, 32.8]], 2],
      ["Del Noreste a Florida", [[-74, 40.7], [-78, 35.5], [-81.4, 28.5]], 2],
      ["Del Medio Oeste a Arizona", [[-87.6, 41.9], [-97, 39], [-106, 35], [-112.1, 33.45]], 2],
      ["Del Noreste a Georgia y las Carolinas", [[-75.2, 40], [-80.8, 35.2], [-84.4, 33.75]], 2],
    ];
    const rg = asm('migrants', root, { title: "Migrantes", sub: "de América Latina y Asia, y dentro de EE. UU. hacia el Cinturón del Sol" });
    const trails = ROUTES.map(([n, pts, kind]) => ({ m: map.route(rg, pts, { pal: 'dark', tone: 'lo', r: kind === 1 && pts.length > 3 ? 0.012 : 0.022, lift: 0.3, arc: kind === 1 && pts.length > 3 ? 0.06 : 0, name: n }), kind }));
    const PER = 8, folk = [0, 1, 2].map(k => crowd(rg, ROUTES.length * PER, { pal: k === 2 ? 'dark' : 'paper', tone: 'mid', name: ["Inmigrantes de América Latina", "Inmigrantes de Asia", "Estadounidenses que se mudan al Cinturón del Sol"][k], o: [X, 0, 0], r: 16 }));
    let my = 1980, mk = 0, me = 0;
    const lab = (st, lo, la) => mark('', () => map.P(lo, la, M.SEAT_LIFT * Math.abs(M.seatChange(st, mk)) + 0.4), 'mark', () => { const d = Math.round(M.seatChange(st, mk)); return `${st} ${d > 0 ? '+' : d < 0 ? '−' : '±'}${Math.abs(d)}`; });
    labels.push(lab('TX', -99, 31.3), lab('FL', -81.7, 28.3), lab('CA', -119.5, 37), lab('AZ', -111.7, 34.3), lab('GA', -83.4, 32.6), lab('NY', -75.5, 42.9), lab('PA', -77.7, 40.9), lab('OH', -82.8, 40.3), lab('MI', -84.7, 43.6), lab('IL', -89.2, 40),
      // one board per census, so each fades in as the last fades out
      ...M.CENSUS.map((yy, i) => mark(i ? `reparto de escaños tras el censo de ${yy}` : "la Cámara tras el censo de 1980", () => Math.abs(mk - i) < 0.5 && me > 0.3 ? map.P(-96, 47.5, 1.4) : null, 'board')),
      mark('Mexico', () => map.P(-101, 22, 0.3), 'axis'), mark("Pacífico", () => map.P(-116.5, 28.5, 0.1), 'axis'));
    ups.push(s => {
      const u = frac(s.c / M.MIG.run), k = M.migK(s.c), e = ends(u, 0.05); mk = k; me = e; my = M.migYear(s.c);
      G.set(t => e * Math.max(0, M.seatChange(t.state, k)));
      L.set(t => e * Math.max(0, -M.seatChange(t.state, k)));
      // walkers: PER on each route, evenly spaced, two laps of their route a run (an integer harmonic: the loop closes)
      folk.forEach(f => f.begin());
      trails.forEach(({ m, kind }) => {
        for (let j = 0; j < PER; j++) {
          const w = frac(2 * s.c / M.MIG.run + j / PER), p = m.at(w), sc = Math.max(0, Math.sin(Math.PI * w)) ** 0.5 * e * 1.35;
          folk[kind].put(p.x, p.y - 0.28, p.z, sc);
        }
      });
      folk.forEach(f => f.end());
      map.flush();
    });
  }

  // ---------- 9.6 challenges of the 21st century: 9/11 and the wars; the unemployment rate ----------
  {
    const X = ST.war;
    const g = asm('warmap', root, { title: "De Estados Unidos al sudoeste de Asia", sub: '2001–2021' });
    const map = hexMap(g, 'world', { at: [X + 3, 0, 1], width: 54, crop: [-100, 76, 8, 58], graticule: 15 });
    const ag = asm('afghan', root, { title: "La guerra de Afganistán", sub: "7 de octubre de 2001 – 30 de agosto de 2021" });
    const ig = asm('iraq', root, { title: "La guerra de Irak", sub: "20 de marzo de 2003 – 18 de diciembre de 2011" });
    const A = map.layer(ag, { where: t => t.country === 'Afghanistan', pal: 'red', name: 'Afghanistan' });
    const I = map.layer(ig, { where: t => t.country === 'Iraq', pal: 'blue', name: 'Iraq' });
    const ra = map.growRoute(ag, [[-77, 38.9], [-30, 45], [20, 42], [66, 34]], { arc: 0.035, lift: 0.1, pal: 'red', name: "Tropas estadounidenses a Afganistán" });
    const ri = map.growRoute(ig, [[-77, 38.9], [-30, 40], [10, 37], [44, 33.3]], { arc: 0.03, lift: 0.1, pal: 'blue', name: "Tropas estadounidenses a Irak" });
    const aa = army(ag, { pal: 'red', s: 2.6, name: "Tropas estadounidenses en Afganistán" }), ia = army(ig, { pal: 'blue', s: 2.6, name: "Tropas estadounidenses en Irak" });
    const abb = map.pin(ag, 73.2, 34.15, { pal: 'red', name: "Abbottabad, Pakistán: muerte de Bin Laden, mayo de 2011" });
    aa.userData.home = null; ia.userData.home = null;
    const ny = map.pin(g, -74, 40.7, { pal: 'red', name: "Nueva York: el World Trade Center" }), dc = map.pin(g, -77, 38.9, { name: "Washington: el Pentágono" });
    // the unemployment rate on an easel behind the map, over the far north
    const eg = easel(root, [X - 3, 1.0, -8.4], 0.55);
    const ug = asm('unemp', eg, { title: "La tasa de desempleo", sub: "la Gran Recesión, 2007–2009" });
    const UB = graphBoard(ug, { at: [-2000 * 0.55, 0, 0], x: [2000, 2022], y: [0, 12], unit: [0.55, 0.42], grid: [1, 1], ticks: [5, 2] });
    const uc = liveCurve(UB, ug, { pal: 'red', name: "Tasa de desempleo, %", r: 0.05 }), ud = dot(ug, { pal: 'red', name: "Tasa de desempleo, %" }); ud.userData.home = null;
    // the two shocks: a post rising on the board at each
    const shocks = [["Quiebra de Lehman, 2008", M.CRISIS.lehman, "Quiebra de Lehman Brothers"], ["COVID-19, 2020", M.COVID, "Pandemia de COVID-19"]].map(([h, t, n]) => ({ h, t, m: rod(ug, { pal: 'dark', tone: 'lo', r: 0.02, name: n }) }));
    let wy = 2001, we = 0;
    // the board's states, one label each, so one fades out as the next fades in
    const T0 = M.TERROR, warSay = [["11 de septiembre de 2001", -Infinity, T0.afgStart], ["guerra de Afganistán", T0.afgStart, T0.iraqStart], ["guerras de Afganistán e Irak", T0.iraqStart, T0.iraqEnd],
      ["guerra de Afganistán", T0.iraqEnd, T0.afgEnd], ["retirada de Afganistán", T0.afgEnd, Infinity]];
    labels.push(...onEasel(eg, UB.tickLabels({ xName: 'year', yName: "desempleados, %" })),
      ...onEasel(eg, shocks.map(k => ({ cls: 'tick', html: k.h, at: () => wy > k.t + 0.2 ? UB.P(k.t - 0.25, 11) : null }))),
      mark("muerte de Bin Laden, 2011", () => wy > T0.binLaden && wy < T0.binLaden + 2 ? map.P(73.2, 34.15, 1.1) : null, 'tick'),
      ...warSay.map(([h, a, b]) => mark(h, () => wy >= a && wy < b && we > 0.3 ? map.P(-30, 22, 0.2) : null, 'board')),
      mark('9/11', () => wy > 2001.69 ? ny.top().add(V(0.2, 0.25, 0)) : null, "vec red"),
      mark('Afghanistan', () => map.P(67, 27, 0.3)), mark('Iraq', () => map.P(43, 25.5, 0.3)));
    ups.push(s => {
      const u = frac(s.c / M.WAR.run), y = M.warYear(s.c), e = ends(u); wy = y; we = e;
      const T = M.TERROR, inA = smooth(T.afgStart - 0.1, T.afgStart + 0.05, y) * (1 - smooth(T.afgEnd - 0.2, T.afgEnd, y)), inI = smooth(T.iraqStart - 0.2, T.iraqStart, y) * (1 - smooth(T.iraqEnd - 0.3, T.iraqEnd, y));
      A.all(e * (0.4 + 0.6 * inA)); I.all(e * (0.4 + 0.6 * inI));
      // each force flies out along its route (after 9/11 for Afghanistan; over the winter of 2002–03 for Iraq) facing the
      // way it goes, settles beside its country, and its size follows the troop level there (thousands, schematic)
      const goA = smooth(T.afgStart - 0.07, T.afgStart + 0.03, y), goI = smooth(T.iraqStart - 0.25, T.iraqStart, y);
      ra.set(e * goA); ri.set(e * goI);
      const ka = M.lerpSeries(M.AFG_K, y) / 100, ki = M.lerpSeries(M.IRAQ_K, y) / 100;
      const ride = (a, r, go, off) => { const k = smooth(0.85, 1, go); a.position.copy(r.at(go)).add(V(off[0] * k, -0.1, off[2] * k)); const d = r.curve.getTangentAt(Math.min(go, 0.999)); a.rotation.y = -Math.atan2(d.z, d.x) * (1 - k); };
      ride(aa, ra, goA, [0.4, 0, -0.9]); ride(ia, ri, goI, [-0.3, 0, -1.1]);
      aa.scale.setScalar(Math.max(e * (0.4 + 0.6 * ka) * smooth(0, 0.06, goA) * (1 - smooth(T.afgEnd - 0.2, T.afgEnd, y)), 1e-3));
      ia.scale.setScalar(Math.max(e * (0.4 + 0.6 * ki) * smooth(0, 0.06, goI) * (1 - smooth(T.iraqEnd - 0.3, T.iraqEnd, y)), 1e-3));
      ny.scale.setScalar(1 + 0.6 * smooth(2001.66, 2001.7, y) * (1 - smooth(2002.4, 2003, y)));
      abb.scale.setScalar(Math.max(e * smooth(T.binLaden - 0.15, T.binLaden, y), 1e-3));
      const yy = Math.min(Math.max(y, 2000.55), 2021.5);
      uc.set(M.unempAt, tail(2000.5, yy, u, e), yy); ud.position.copy(UB.P(yy, M.unempAt(yy), 0.06)); uc.visible = ud.visible = e > 0.02; ud.scale.setScalar(Math.max(e, 1e-3));
      for (const k of shocks) setRod(k.m, UB.P(k.t, 0, 0.02), UB.P(k.t, 10.4 * smooth(k.t, k.t + 0.4, y) * e + 1e-5, 0.02));
      map.flush();
    });
  }

  // ---------- 9.7 causation: the period on one line, causes joined to their effects ----------
  {
    const X = ST.cause, from = 1978, to = 2014, W = 26;
    const g = asm('line', root, { title: "El Periodo 9 en una línea", sub: "1980–2010: causas y efectos" });
    const tl = timeline(g, { at: [X, 0, 2.2], from, to, width: W, step: 2, label: 10, name: "Línea de tiempo" });
    labels.push(...tl.tickLabels());
    const pg = asm('presidents', root, { title: "Presidentes", sub: '1981–2017' });
    M.PRESIDENTS.forEach(([a, b, n], i) => { tl.span(a, b, { pal: i % 2 ? 'dark' : 'base', name: n, row: 0 }); });
    labels.push(...M.PRESIDENTS.map(([a, b, n]) => mark(n, () => tl.X((a + b) / 2, 0).add(V(0, 0, -0.55)), 'tick')));
    const ROWS = [['politics', 'red'], ["el mundo", 'blue'], ["economía y sociedad", 'dark']];
    const rowG = ROWS.map(([n], r) => asm(`row${r}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: ["elecciones, leyes, tribunales", "la Guerra Fría y después", "empleo, migración, dinero"][r] }));
    // same-year events stand side by side
    const seen = {};
    // rows 5 apart; within a row, names alternate behind and in front of their blocks so neighbours don't collide
    const RZ = r => -5 * r, nth = [0, 0, 0];
    const ev = M.EVENTS.map(e => { const k = `${e.y}`; const j = (seen[k] = (seen[k] ?? -1) + 1); return { ...e, j, x: tl.X(e.y).x + j * 0.8, z: RZ(e.row), side: nth[e.row]++ % 2 ? 1 : -1 }; });
    ev.forEach(e => { e.m = part(rowG[e.row], box(0.62, 1, 0.62, 0.04), { pal: ROWS[e.row][1], tone: 'mid', name: e.name }); e.m.userData.home = null; });
    // arcs from cause to effect: a bow over the line, grown once the effect happens
    const ag = asm('causes', root, { title: "Causa y efecto", sub: "qué llevó a qué" });
    const NA = 40, arcs = ev.filter(e => e.cause >= 0).map(e => {
      const c = ev[e.cause], geo = liveTube(NA, 0.035, 8), m = part(ag, geo, { pal: 'ink', tone: 'hi', name: `${c.name} → ${e.name}` }); m.userData.home = null;
      return { c, e, geo, m, pts: Array.from({ length: NA + 1 }, () => V()) };
    });
    const top = (e, h) => V(e.x, h + 0.1, e.z);
    let cy = from;
    labels.push(...ROWS.map(([n], r) => mark(n, () => V(tl.X(1978.4).x, 0.3, RZ(r)), 'axis')),
      ...ev.map(e => mark(e.name, () => cy >= e.y ? V(e.x, 0.5, e.z + 0.85 * e.side) : null)),
      mark('', () => tl.X(cy, 0.3).add(V(0, 0.25, 0.1)), "vec red", () => `${Math.floor(cy)}`));
    const mk = part(g, box(0.14, 0.4, 0.6, 0.03), { pal: 'red', tone: 'hi', name: "El año" }); mk.userData.home = null;
    ups.push(s => {
      const u = frac(s.c / M.CAUSE.run), y = M.causeYear(s.c), f = ends(u, 0.05); cy = y;
      // each event's block opens out on the line just before its year, rises in it overshooting a little, and settles
      for (const e of ev) {
        const pop = smooth(e.y, e.y + 0.3, y) * (1 - smooth(e.y + 0.3, e.y + 1.1, y)), h = Math.max(0.6 * smooth(e.y, e.y + 0.6, y) * (1 + 0.45 * pop) * f, 1e-3);
        const w = Math.max(smooth(e.y - 0.4, e.y, y) * f, 1e-3);
        e.m.scale.set(w, h, w); e.m.position.set(e.x, h / 2, e.z); e.h = h;
      }
      for (const a of arcs) {
        const w = smooth(a.e.y, a.e.y + 1.2, y) * f;
        a.m.visible = w > 0.01; if (!a.m.visible) continue;
        const A = top(a.c, a.c.h), Bp = top(a.e, a.e.h), L = A.distanceTo(Bp);
        for (let i = 0; i <= NA; i++) { const t = w * i / NA; a.pts[i].lerpVectors(A, Bp, t); a.pts[i].y += Math.sin(Math.PI * t) * Math.min(0.4 + 0.25 * L, 2.4); }
        a.geo.update(a.pts);
      }
      mk.position.copy(tl.X(y, 0.2)); mk.scale.setScalar(Math.max(f, 1e-3));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const clamp = x => Math.min(Math.max(x, 0), 1);
