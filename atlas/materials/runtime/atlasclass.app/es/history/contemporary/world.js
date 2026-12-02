// The figure for Cold War and contemporary Europe: one scene per idea along +x, the camera flying between them page
// by page. Maps are paper relief (history/maps.js over european/geo.js); the economy, medicine and births are graph
// paper (kit.js); the Berlin Wall is a diorama; the two strips are timelines.
// Colour code. The europe map serves seven pages, each with its own layers (look keys war, aid, fall, vote, eu, mig;
// with none set it shows the blocs):
//   cover (blocs): red NATO, blue communist rule, dark the neutral and non-aligned; the Iron Curtain in ink.
//   9.1 (war): red the Western Allies' advance, blue the Red Army's, dark the Yugoslav and Albanian partisans, 1943–1945.
//   9.2 (aid): red Marshall aid, each country raised by the dollars it received; blue the Soviet bloc, which refused;
//     dark Franco's Spain, left out.
//   9.7 (fall): blue communist rule, red each state as it leaves it, dark Russia, the Soviet Union's successor.
//   9.8 (vote): red the equal vote for women, blue a first, limited vote.
//   9.10 (eu): red members of the European Communities and the Union, each rising in the year it joined; blue Britain
//     after it left.
//   9.11 (mig): red the labour migration of the boom, blue the asylum route of 2015, walkers on each.
// The world map: 9.3 (look gbloc) red the United States and its allies, blue the communist states, dark the
// Non-Aligned founders, pins at the hot wars; 9.9 red Britain's colonies, blue France's, dark the other European
// empires', each sinking to plain land in its year of independence. 9.4: the Berlin Wall in red, East Germans walking
// west in blue. 9.5 (the Balkans): blue Yugoslavia, red each republic as it declares independence, dark Kosovo under
// UN rule. 9.6: red Western Europe, blue Eastern Europe. 9.12: red France, blue Russia. 9.14: red France, blue Italy,
// dark Germany. 9.13: red communications, dark American goods and culture, blue the Greens and the critics. 9.15: blue
// the Cold War, red the new Europe, dark society and culture. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt } from '../kit.js';
import { hexMap, crowd, house, timeline } from '../maps-europe.js';
import { MAPS } from '../geo-europe.js';
import * as M from './model.js';

export const ST = { eu: 0, globe: 52, wall: 100, yugo: 140, growth: 186, life: 228, tech: 270, births: 314, time: 358 };
// live values the readout shows that only the figure knows
export const NOW = { free: 0 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const NEVER = -9999, EVER = 9999;
// a tile's history as segments { s: side, a, b }: its raise for side s at year y. The old side sinks over the w years
// before a change and the new one rises over the w after, so two never stand on one tile at once.
const segU = (segs, s, y, w) => { let u = 0; if (segs) for (const g of segs) if (g.s === s) { const b = Math.min(g.b, EVER); u = Math.max(u, smooth(g.a, g.a + w, y) * (1 - smooth(b - w, b, y))); } return u; };
const toSegs = steps => steps.map(([a, s], i) => ({ s, a, b: i + 1 < steps.length ? steps[i + 1][0] : EVER })).filter(g => g.s);
// where a map placed with its centre at `at` puts (lon, lat): so pages can aim the camera before the world is built
export function geoXZ(key, width, at, lon, lat) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  return [at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const EUM = { key: 'europe', width: 30 };
export const euAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(EUM.key, EUM.width, [ST.eu, 0, 0], lon, lat); return [x, y, z]; };
const GLB = { key: 'world', width: 34 };
export const globeAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(GLB.key, GLB.width, [ST.globe, 0, 0], lon, lat); return [x, y, z]; };
// the Balkans: the europe map drawn large and cropped, placed so lon 18.5, lat 43.5 sits at ST.yugo
const BAL = { key: 'europe', width: 110, crop: [12.8, 24.2, 39.6, 47.2] };
BAL.at = (() => { const [x, z] = geoXZ(BAL.key, BAL.width, [0, 0, 0], 18.5, 43.5); return [ST.yugo - x, 0, -z]; })();
export const balAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(BAL.key, BAL.width, BAL.at, lon, lat); return [x, y, z]; };
const inPart = (e, c, ll) => e.c.includes(c) && (!e.part || e.part(ll));

// a strip of the years with pins above and below (9.13, 9.15): each label ends at its pin (right-anchored); a pin
// stands one step above every earlier pin of its row that its label would reach over, so no stem crosses a label
function strip(root, asm, labels, ups, { X, from, to, step, events, spans, pal, below, key, title, sub, yearOf, width = 24 }) {
  const tl = timeline(root, { at: [X, 0, 0], from, to, width, step });
  const tg = asm(key, root, { title, sub });
  spans.forEach(sp => tl.span(sp.a, sp.b, { pal: pal[sp.k], name: sp.name, row: below(sp.k) ? 1 : sp.k === 'ink' ? 0 : -1, h: 0.08 }));
  const CH = 0.24, STEP = 0.46, placed = [];
  const pins = events.map(e => {
    const up = below(e.k) ? -1 : 1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, wd = text.length * CH + 0.3;
    const lvl = placed.filter(q => q.up === up && q.x > x - wd).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
    placed.push({ up, x, lvl });
    const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
    const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
    const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal[e.k], tone: 'hi', name: e.text }); head.userData.home = null;
    g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
    return { e, g, stem, head, hgt, up, text };
  });
  const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
  const TOP = 0.6 + STEP * Math.max(0, ...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(0, ...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
  cur.scale.y = TOP + BOT;
  let yr = from;
  labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
    { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => `${Math.round(yr)}` });
  ups.push(s => {
    yr = yearOf(s.c);
    cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
    for (const p of pins) {
      const a = smooth(p.e.y - 0.5, p.e.y + 1, yr), b = smooth(p.e.y + 0.5, p.e.y + 1.6, yr);
      p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
      sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
    }
  });
}

// a graph of decade series on paper: live curves drawn up to the year, a dot at each head, faint rules at marked years
function graph(root, asm, labels, ups, { X, x, y, unit, grid, ticks, series, marks = [], xName = 'year', yName, yearOf, z = -1.2, markKey, markTitle, markSub, fmt = v => v }) {
  const [ux, uy] = unit, Bd = graphBoard(root, { at: [X - (x[0] + x[1]) / 2 * ux, 0.4, z], x, y, unit, grid, ticks });
  const S = series.map(sr => { const g = asm(sr.key, root, { title: sr.title, sub: sr.sub }); const c = liveCurve(Bd, g, { r: 0.05, pal: sr.pal, name: sr.name }); const d = dot(g, { r: 0.11, pal: sr.pal, name: `${sr.name}, hoy` }); d.userData.home = null; return { ...sr, c, d }; });
  const mg = marks.length ? asm(markKey, root, { title: markTitle, sub: markSub }) : null;
  const rules = marks.map(([yy, nm]) => { const m = part(mg, box(0.035, (y[1] - y[0]) * uy, 0.03, 0.005), { pal: 'dark', tone: 'lo', name: `${nm} (${yy})`, pos: [Bd.P(yy, (y[0] + y[1]) / 2).x, Bd.P(yy, (y[0] + y[1]) / 2).y, z + 0.02] }); m.userData.home = null; return { yy, nm, m }; });
  let yr = x[0];
  labels.push(...Bd.tickLabels({ xName, yName }), ...rules.map(r => mark(r.nm, () => yr >= r.yy ? Bd.P(r.yy, y[1] + (y[1] - y[0]) * 0.035, 0.05) : null, 'tick')),
    ...S.map(sr => ({ ...mark('', () => yr > x[0] + 2 ? Bd.P(yr, sr.f(yr), 0.1).add(V(0.25, 0.25, 0)) : null, `vec ${sr.pal === 'dark' ? 'grey' : sr.pal}`), text: () => `${sr.label} ${fmt(sr.f(yr))}` })),
    { ...mark('', () => Bd.P(x[0] + (x[1] - x[0]) * 0.03, y[1] - (y[1] - y[0]) * 0.08, 0.1), 'board'), text: () => `${Math.floor(yr)}` });
  ups.push(s => {
    yr = yearOf(s.c);
    const live = yr > x[0] + 0.3;
    for (const sr of S) { sr.c.visible = live; if (live) sr.c.set(sr.f, x[0], yr); sc(sr.d, live ? 1 : 0); putAt(Bd, sr.d, yr, sr.f(yr), 0.08); }
    for (const r of rules) { r.m.scale.y = Math.max(smooth(r.yy, r.yy + 1, yr), 1e-3); r.m.visible = yr > r.yy; }
  });
  return Bd;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the europe map: the cover (blocs), 9.1, 9.2, 9.7, 9.8, 9.10, 9.11 ----------
  {
    const map = hexMap(root, EUM.key, { at: [ST.eu, 0, 0], width: EUM.width, graticule: 5, name: "Tierra" });
    const tiles = map.tiles, ll = t => [t.lon, t.lat], n = tiles.length;
    const bloc = new Array(n), war = new Array(n), fall = new Array(n), vote = new Array(n), eu = new Array(n), aid = new Float32Array(n), aidRow = new Array(n);
    // the advance of 1943–1945: each front's tiles change from its seed outward
    const done = new Uint8Array(n);
    for (const f of M.FRONTS) {
      const mine = tiles.filter(t => !done[t.i] && f.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...f.seed)));
      for (const t of mine) { done[t.i] = 1; war[t.i] = [{ s: f.s, a: f.d0 + (f.d1 - f.d0) * map.deg(t, ...f.seed) / far, b: EVER }]; }
    }
    // the Soviet Union's own ground (Russia, the Caucasus, Kazakhstan), the Red Army's base throughout
    for (const t of tiles) if (!done[t.i] && M.SOVIET.includes(t.country)) war[t.i] = [{ s: 'b', a: NEVER, b: EVER }];
    for (const t of tiles) {
      const steps = M.BLOC.filter(b => inPart(b, t.country, ll(t))).sort((a, b) => a.y - b.y).map(b => [b.y, b.side]);
      if (steps.length) bloc[t.i] = toSegs(steps);
      const left = M.LEFT.find(l => inPart(l, t.country, ll(t)));
      if (left) fall[t.i] = [{ s: 'b', a: NEVER, b: left.y }, { s: 'r', a: left.y, b: EVER }];
      else if (t.country === 'Russia') fall[t.i] = [{ s: 'b', a: NEVER, b: M.FALL.soviet }, { s: 'd', a: M.FALL.soviet, b: EVER }];
      const v = M.voteOf(t.country);
      if (v) vote[t.i] = [...(v.part ? [{ s: 'b', a: v.part, b: v.y }] : []), { s: 'r', a: v.y, b: EVER }];
      const e = M.euOf(t.country, ll(t));
      if (e) eu[t.i] = t.country === 'United Kingdom' ? [{ s: 'r', a: e.y, b: M.BREXIT.left }, { s: 'b', a: M.BREXIT.left, b: EVER }] : [{ s: 'r', a: e.y, b: EVER }];
      const r = M.AID.find(x => !x.off && (x.map || x.c) === t.country && (!x.part || x.part(ll(t))));
      if (r) aidRow[t.i] = r;
    }
    const L = (key, title, sub, pal, nm, where, o = {}) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where, ...o });
    const has = (arr, s) => t => arr[t.i]?.some(g => g.s === s);
    const lay = {
      bloc: { r: L('nato', 'NATO', `fundada en ${M.dateOf(M.NATO.founded)} por ${M.NATO.founders} Estados`, 'red', "Miembros de la OTAN", has(bloc, 'w')),
        b: L('east', "Régimen comunista", "la Unión Soviética y los Estados que dominaba; Yugoslavia hasta 1948", 'blue', "Estados comunistas", has(bloc, 'e')),
        d: L('neutral', "Neutrales y no alineados", "Suecia, Finlandia, Suiza, Irlanda, Austria, la Yugoslavia de Tito", 'dark', "Neutral o no alineado", has(bloc, 'n')) },
      war: { r: L('allies', "Los Aliados occidentales", "Sicilia 1943, Normandía 1944, el Rin 1945", 'red', "Tomado por los Aliados occidentales", has(war, 'r')),
        b: L('redarmy', "El Ejército Rojo", "Bielorrusia y Ucrania 1944, Polonia, los Balcanes, Berlín 1945", 'blue', "Tomado por el Ejército Rojo", has(war, 'b')),
        d: L('partisans', "Los partisanos", "Yugoslavia y Albania, liberadas principalmente por su propia resistencia", 'dark', "Liberado por los partisanos", has(war, 'd')) },
      aid: { r: L('aid', "Ayuda Marshall, 1948–1951", `unos $${(M.AID_TOTAL / 1000).toFixed(1)} mil millones, de abril de 1948 a mediados de 1951`, 'red', "Receptores del Plan Marshall", t => !!aidRow[t.i], { grow: 0, lift: 1 }),
        b: L('refused', "El bloque soviético", "Moscú les ordenó rechazar el plan", 'blue', "Rechazó el Plan Marshall", t => M.REFUSED.includes(t.country) || (t.country === 'Germany' && M.eastG(ll(t)))),
        d: L('spain', "La España de Franco", "excluida del plan", 'dark', 'Spain', t => t.country === 'Spain') },
      fall: { r: L('left', "Fuera del régimen comunista, 1989–1992", "Europa del Este en 1989, las repúblicas soviéticas en 1990–1991", 'red', "Salieron del régimen comunista o de la URSS", has(fall, 'r')),
        b: L('still', "Régimen comunista", "hasta que terminó", 'blue', "Régimen comunista", has(fall, 'b')),
        d: L('russia', 'Russia', "la sucesora de la Unión Soviética, desde diciembre de 1991", 'dark', "Federación Rusa", has(fall, 'd')) },
      vote: { r: L('equal', "El voto de las mujeres", "el año en que llegó el sufragio nacional en igualdad de condiciones", 'red', "Las mujeres votan en igualdad", has(vote, 'r')),
        b: L('partial', "Un primer voto, limitado", "Gran Bretaña 1918 (mujeres mayores de 30 años), Irlanda 1918, Portugal 1931", 'blue', "Un voto limitado para las mujeres", has(vote, 'b')),
        d: null },
      eu: { r: L('members', "Las Comunidades Europeas y la Unión", "seis en 1952, veintiocho en 2013", 'red', "Miembros", has(eu, 'r')),
        b: L('brexit', "Gran Bretaña tras el Brexit", `votó por salir ${M.dateOf(M.BREXIT.vote)}; salió ${M.dateOf(M.BREXIT.left)}`, 'blue', "Salió de la UE", has(eu, 'b')),
        d: null },
    };
    // the Iron Curtain, drawn from Churchill's speech to 1950
    const cg = asm('curtain', root, { title: "El Telón de Acero", sub: "desde el Báltico hasta el Adriático, dijo Churchill en marzo de 1946" });
    const curtain = map.growRoute(cg, M.CURTAIN.pts, { pal: 'ink', tone: 'hi', r: 0.07, lift: 0.2, name: "El Telón de Acero" });
    const bpin = map.pin(cg, 13.4, 52.5, { pal: 'ink', name: "Berlín, dividida", s: 1.1 });
    // 9.1: Torgau, where the armies met
    const tg = asm('torgau', root, { title: "Torgau, sobre el Elba", sub: "25 de abril de 1945: se encuentran tropas estadounidenses y soviéticas" });
    const tpin = map.pin(tg, M.TORGAU.lon, M.TORGAU.lat, { pal: 'ink', name: "Torgau", s: 1.2 });
    // 9.7: where communist rule broke
    const fg = asm('places', root, { title: "Donde se quebró", sub: "Gdansk, Berlín, Praga, Timișoara, Vilna, Moscú" });
    const fpins = M.FALL_PINS.map(p => ({ p, g: map.pin(fg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.note}`, s: 1.1 }) }));
    // 9.11: the routes, a walker on each every few seconds
    const mg = asm('labour', root, { title: "La migración laboral, décadas de 1950–1973", sub: "contratados para el auge: turcos, yugoslavos, italianos, portugueses, norteafricanos" });
    const ag = asm('asylum', root, { title: "La ruta de los Balcanes, 2015", sub: `${M.ASYLUM.eu.toLocaleString('en-US')} solicitantes de asilo por primera vez en la UE ese año` });
    const routes = M.ROUTES.map((r, j) => ({ r, j, m: fader(map.route(r.pal === 'red' ? mg : ag, r.pts, { pal: r.pal, tone: 'mid', r: 0.08, lift: 0.08, name: r.name }), r.pal) }));
    const folk = { red: crowd(mg, 40, { pal: 'red', tone: 'mid', name: "Trabajadores migrantes", o: [ST.eu, 0, 0], r: 22 }), blue: crowd(ag, 14, { pal: 'blue', tone: 'mid', name: "Solicitantes de asilo", o: [ST.eu, 0, 0], r: 22 }) };
    let w = { bloc: 1 }, yb = M.BLOCS.y0, yw = M.WAR.y0, ya = M.PLAN.a, yf = M.FALL.y0, yv = M.VOTES.y0, ye = M.EUC.y0, era = 'boom';
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const on = (k, cond = () => true) => p => () => w[k] > 0.5 && cond() ? p : null;
    const KEYS = ['war', 'aid', 'fall', 'vote', 'eu', 'mig'];
    const BOARD = () => w.war > 0.5 ? M.monthOf(yw) : w.aid > 0.5 ? M.monthOf(ya) : w.fall > 0.5 ? M.monthOf(yf) : w.vote > 0.5 ? `${Math.floor(yv)}` : w.eu > 0.5 ? `${Math.floor(ye)}` : w.mig > 0.5 ? (era === 'boom' ? '1955–1973' : '2015') : `${Math.floor(yb)}`;
    const AID_LBL = [['United Kingdom', -2.5, 53], ["Francia", 2.4, 46.6], ["Alemania Occidental", 9.2, 50.2], ["Italia", 12.6, 42.8], ["Países Bajos", 5.4, 52.4], ["Austria", 14.6, 47.6], ["Grecia", 22, 39.6]];
    labels.push({ ...mark('', () => P(-9.5, 36.5, 0.2), 'board'), text: BOARD },
      mark('NATO', on('bloc', () => yb > 1949.4)(P(-1, 47, 0.5))), mark("Pacto de Varsovia", on('bloc', () => yb > 1955.4)(P(27, 52, 0.5))), mark("Unión Soviética", on('bloc')(P(40, 56, 0.5))),
      mark("Yugoslavia", on('bloc', () => yb > 1948.5)(P(19.5, 44, 0.5))), mark("el Telón de Acero", on('bloc', () => yb > 1947)(P(11.6, 49.3, 0.7))),
      mark("Normandía", on('war', () => yw > M.ymd(1944, 6, 6))(P(-0.6, 49.3, 0.5))), mark("Sicilia", on('war', () => yw > M.ymd(1943, 7, 10))(P(14, 37.5, 0.5))),
      mark("Torgau", on('war', () => yw > M.TORGAU.y)(P(M.TORGAU.lon, M.TORGAU.lat, 0.9).add(V(0.9, 0, 0)))), mark("Belgrado", on('war', () => yw > M.ymd(1944, 10, 20))(P(20.5, 44.8, 0.5))),
      ...AID_LBL.map(([nm, lo, la]) => { const r = M.AID.find(x => x.c === nm); return { ...mark('', on('aid')(P(lo, la, 0.45))), text: () => `${nm} $${Math.round(M.aidAt(r, ya)).toLocaleString('en-US')}m` }; }),
      mark("Bloque soviético: rechazó", on('aid')(P(27, 51, 0.4))),
      ...fpins.map(({ p }) => mark(p.name, () => w.fall > 0.5 && yf >= p.y ? P(p.lon, p.lat, 1.1) : null)),
      mark('Russia', on('fall', () => yf > M.FALL.soviet)(P(40, 56, 0.5))),
      ...[["Finlandia 1906", 1906, 26, 63], ["Noruega 1913", 1913, 9, 61.5], ["Alemania 1918", 1918, 10.2, 51.2], ["Gran Bretaña 1918/1928", 1918, -2.5, 53], ["España 1931", 1931, -3.7, 40.2], ["Francia 1944", 1944, 2.4, 46.6], ["Italia 1945", 1945, 12.6, 42.8], ["Grecia 1952", 1952, 22, 39.6], ["Suiza 1971", 1971, 8.2, 46.8], ["Portugal 1976", 1976, -8, 39.8]]
        .map(([nm, y, lo, la]) => mark(nm, on('vote', () => yv >= y)(P(lo, la, 0.45)))),
      ...[["los seis, 1952", 1952, 6, 49.5], ['1973', 1973, -2, 54], ['1981', 1981, 22, 39.6], ['1986', 1986, -4.5, 40], ['1995', 1995, 18, 62], ['2004', M.ymd(2004, 5, 1), 20, 51.5], ['2007', 2007, 25, 44.5], ['2013', M.ymd(2013, 7, 1), 16, 45.2]]
        .map(([nm, y, lo, la]) => mark(nm, on('eu', () => ye >= y)(P(lo, la, 0.45)))),
      ...[["Londres", -0.12, 51.5], ["París", 2.35, 48.85], ["Colonia", 6.96, 50.94], ["Ámsterdam", 4.9, 52.37], ["Múnich", 11.58, 48.14], ["Estambul", 29, 41], ["Argel", 3.05, 36.75], ["Alepo", 37.2, 36.2]]
        .map(([nm, lo, la]) => mark(nm, on('mig')(P(lo, la, 0.35)))));
    ups.push((s, lk) => {
      for (const k of KEYS) w[k] = lk[k] || 0;
      w.bloc = Math.max(0, 1 - KEYS.reduce((a, k) => a + w[k], 0));
      yb = M.blocYear(s.c); yw = M.warYear(s.c); ya = M.aidYear(s.c); yf = M.fallYear(s.c); yv = M.voteYear(s.c); ye = M.euYear(s.c); era = M.migEra(s.c);
      const side = (k, segs, y, wd, code = { r: 'r', b: 'b', d: 'd' }) => { const L3 = lay[k], q = w[k]; for (const sd of ['r', 'b', 'd']) { if (!L3[sd]) continue; if (q < 1e-3) L3[sd].all(0); else L3[sd].set(t => q * segU(segs[t.i], code[sd], y, wd)); } };
      side('bloc', bloc, yb, 0.7, { r: 'w', b: 'e', d: 'n' }); side('war', war, yw, 0.06); side('fall', fall, yf, 0.08); side('vote', vote, yv, 0.8); side('eu', eu, ye, 0.8);
      // Marshall aid: each country's tiles raised by its cumulative aid ($ billions), to date
      if (w.aid < 1e-3) { lay.aid.r.all(0); lay.aid.b.all(0); lay.aid.d.all(0); }
      else { lay.aid.r.set(t => w.aid * (0.12 + M.aidAt(aidRow[t.i], ya) / 1000)); lay.aid.b.all(w.aid); lay.aid.d.all(w.aid); }
      curtain.set(w.bloc > 0.01 ? smooth(M.CURTAIN.a, M.CURTAIN.b, yb) : 0); sc(bpin, w.bloc * smooth(1948, 1949, yb));
      sc(tpin, w.war * smooth(M.TORGAU.y, M.TORGAU.y + 0.03, yw));
      for (const { p, g } of fpins) sc(g, w.fall * smooth(p.y, p.y + 0.05, Math.max(yf, p.y < M.FALL.y0 ? p.y + 1 : yf)));
      // the walkers: six seconds a crossing (6 divides the run), spaced along each route; red in the first half of the run, blue in the second
      const mw = M.migW(s.c);
      for (const k of ['red', 'blue']) folk[k].begin();
      for (const { r, j, m } of routes) {
        const a = w.mig * (r.pal === 'red' ? mw.boom : mw.asylum);
        m.visible = true; m.fade(a);
        const per = r.pal === 'red' ? 6 : 14;
        if (a > 0.01) for (let k = 0; k < per; k++) { const u = frac(s.c / M.MIG.cross + k / per + j * 0.17), p = m.at(u); folk[r.pal].put(p.x, p.y - 0.04 + 0.02 * Math.abs(Math.sin(TAU * 10 * u)), p.z, 2.2 * a * ends(u, 0.08)); }
      }
      for (const k of ['red', 'blue']) folk[k].end();
      map.flush();
    });
  }

  // ---------- the world map: 9.3 the Cold War around the world (look gbloc), 9.9 decolonization ----------
  {
    const map = hexMap(root, GLB.key, { at: [ST.globe, 0, 0], width: GLB.width, graticule: 15, name: "Tierra" });
    const tiles = map.tiles, ll = t => [t.lon, t.lat], n = tiles.length, gb = new Array(n), col = new Array(n);
    for (const t of tiles) {
      const steps = M.GBLOC.filter(b => inPart(b, t.country, ll(t))).sort((a, b) => a.y - b.y).map(b => [b.y, b.side]);
      if (steps.length) gb[t.i] = toSegs(steps);
      const e = M.indepOf(t.country, ll(t));
      if (e) col[t.i] = [{ s: e.from === 'uk' ? 'r' : e.from === 'fr' ? 'b' : 'd', a: NEVER, b: e.y }];
    }
    const drawn = M.INDEP.filter(e => tiles.some(t => t.country === e.c && (!e.part || e.part(ll(t)))));
    const has = (arr, s) => t => arr[t.i]?.some(g => g.s === s);
    const L = (key, title, sub, pal, nm, where) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where });
    const lay = {
      gbloc: { r: L('west', "Estados Unidos y sus aliados", "OTAN, ANZUS y los tratados de EE. UU. con Japón y Corea del Sur", 'red', "Aliados de EE. UU.", has(gb, 'w')),
        b: L('reds', "Los Estados comunistas", "la Unión Soviética, Europa del Este, China, Corea del Norte, Vietnam, Cuba, …", 'blue', "Estados comunistas", has(gb, 'e')),
        d: L('nam', "El Movimiento de Países No Alineados", "fundado en Belgrado, 1961, por Tito, Nehru, Nasser, Sukarno, Nkrumah", 'dark', "Fundadores del No Alineamiento", has(gb, 'n')) },
      decol: { r: L('british', "El Imperio británico", "India, Birmania, Malaca, gran parte de África: el imperio más grande", 'red', "colonias y protectorados británicos", has(col, 'r')),
        b: L('french', "El Imperio francés", "norte y oeste de África, Indochina, Madagascar", 'blue', "colonias y protectorados franceses", has(col, 'b')),
        d: L('others', "Los demás imperios europeos", "holandés, belga, portugués, italiano, español", 'dark', "Otras colonias europeas", has(col, 'd')) },
    };
    const pg = asm('hot', root, { title: "Las guerras calientes y las crisis", sub: "donde las superpotencias apoyaron a bandos opuestos" });
    const hot = M.HOT.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}, ${Math.floor(p.a)}`, s: 1.3 }) }));
    let wg = 0, yg = M.GLOBE.y0, yd = M.DECOL.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const LBL = [["India 1947", 1947, 79, 22], ["Indonesia 1949", 1949, 114, -1], ["Ghana 1957", 1957, -2, 7.5], ["Congo 1960", 1960, 23, -3], ["Argelia 1962", 1962, 2.5, 28], ["Kenia 1963", 1963, 38, 0.5], ["Angola 1975", 1975, 17.5, -12], ["Vietnam 1954", 1954, 106, 16], ["Zimbabue 1980", 1980, 29.8, -19]];
    labels.push({ ...mark('', () => P(-32, -40, 0.3), 'board'), text: () => `${Math.floor(wg > 0.5 ? yg : yd)}` },
      ...hot.map(({ p }) => mark(p.name, () => wg > 0.5 && yg >= p.a + 0.3 ? P(p.lon, p.lat, 1.2) : null)),
      mark('NATO', () => wg > 0.5 && yg > 1949.5 ? P(-100, 42, 0.5) : null), mark("Unión Soviética", () => wg > 0.5 ? P(90, 60, 0.5) : null),
      ...LBL.map(([nm, y, lo, la]) => mark(nm, () => wg < 0.5 && yd >= y + 0.3 ? P(lo, la, 0.4) : null)),
      mark("Gran Bretaña", () => wg < 0.5 ? P(-9, 57, 0.4) : null), mark("Francia", () => wg < 0.5 ? P(-4, 44, 0.4) : null));
    ups.push((s, lk) => {
      wg = lk.gbloc || 0; const wd = 1 - wg;
      yg = M.globeYear(s.c); yd = M.decolYear(s.c);
      NOW.free = M.newStates(yd, drawn);
      for (const sd of ['r', 'b', 'd']) {
        const code = { r: 'w', b: 'e', d: 'n' }[sd];
        if (wg < 1e-3) lay.gbloc[sd].all(0); else lay.gbloc[sd].set(t => wg * segU(gb[t.i], code, yg, 0.7));
        if (wd < 1e-3) lay.decol[sd].all(0); else lay.decol[sd].set(t => wd * segU(col[t.i], sd, yd, 0.6));
      }
      for (const { p, g } of hot) sc(g, wg * smooth(p.a, p.a + 0.6, yg));
      map.flush();
    });
  }

  // ---------- 9.4 the Berlin Wall, 1949–1991: a stretch of the border in the city ----------
  {
    const X = ST.wall, NS = 24, SW = 0.5;   // wall segments, each SW wide, along x
    const cityg = asm('city', root, { title: "Berlín", sub: "Berlín Oriental detrás del Muro, Berlín Occidental al frente" });
    part(cityg, box(14, 0.12, 9, 0.03), { pal: 'base', tone: 'faint', name: "La ciudad", pos: [X, -0.06, 0] });
    for (const [x, z, wd] of [[-5, -3.6, 0.9], [-1.4, -3.8, 1.2], [1.6, -3.5, 0.8], [4.6, -3.7, 1.1], [-4.6, 3.3, 1.0], [-1.0, 3.5, 0.8], [2.4, 3.2, 1.2], [5.2, 3.4, 0.7]]) {
      const hgt = 0.5 + 0.3 * ((x * 7 + z * 3) % 1 + 1) % 1;
      house(cityg, { name: z < 0 ? "Berlín Oriental" : "Berlín Occidental", w: wd, d: 0.7, h: hgt }).position.set(X + x, 0, z);
    }
    const gg = asm('gate', root, { title: "La Puerta de Brandeburgo", sub: "en el Este, justo detrás del Muro; cerrada 1961–1989" });
    const GX = X - 3.6, GZ = -2.5;
    part(gg, box(2.4, 0.12, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: "La Puerta de Brandeburgo", pos: [GX, 0.06, GZ] });
    for (let i = 0; i < 6; i++) part(gg, cyl(0.07, 0.95, 16), { pal: 'paper', tone: 'mid', name: "La Puerta de Brandeburgo", pos: [GX - 1.0 + 0.4 * i, 0.6, GZ] });
    part(gg, box(2.5, 0.3, 0.75, 0.02), { pal: 'paper', tone: 'mid', name: "La Puerta de Brandeburgo", pos: [GX, 1.22, GZ], ex: [0, 0.4, 0] });
    part(gg, box(0.8, 0.22, 0.4, 0.02), { pal: 'dark', tone: 'mid', name: "La Cuadriga", pos: [GX, 1.48, GZ], ex: [0, 0.7, 0] });
    // the Wall: concrete segments with a round pipe on top, rising in August 1961; the middle four open in November 1989
    const wg = asm('wall', root, { title: "El Muro de Berlín", sub: `${M.WALL.km} km alrededor de Berlín Occidental, 1961–1989` });
    const segs = Array.from({ length: NS }, (_, i) => {
      const g = new THREE.Group(); wg.add(g); g.position.set(X - (NS / 2 - 0.5) * SW + i * SW, 0, 0.6);
      part(g, box(SW - 0.03, 1.2, 0.14, 0.02).translate(0, 0.6, 0), { pal: 'red', tone: 'mid', name: "El Muro (concreto, 3.6 m de alto)" });
      part(g, cyl(0.09, SW - 0.03, 12).rotateZ(Math.PI / 2).translate(0, 1.22, 0), { pal: 'red', tone: 'mid', name: "El Muro (concreto, 3.6 m de alto)" });
      g.traverse(o => { if (o.userData) o.userData.home = null; });
      return { g, i, gap: i >= NS / 2 - 2 && i < NS / 2 + 2, keep: i < 4 };
    });
    // the border strip behind it: the inner wall, the raked sand of the death strip, a watchtower
    const sg = asm('strip', root, { title: "La franja de la muerte", sub: `un muro interior, arena rastrillada, luces y ${M.WALL.towers} torres de vigilancia` });
    const inner = part(sg, box(NS * SW, 0.7, 0.12, 0.02).translate(0, 0.35, 0), { pal: 'dark', tone: 'mid', name: "El muro interior", pos: [X, 0, -1.4] });
    const sand = part(sg, box(NS * SW, 0.03, 1.8, 0.01), { pal: 'paper', tone: 'lo', name: "La franja de la muerte", pos: [X, 0.015, -0.4] });
    const tower = new THREE.Group(); sg.add(tower); tower.position.set(X + 2.6, 0, -0.5);
    part(tower, cyl(0.13, 1.9, 16).translate(0, 0.95, 0), { pal: 'dark', tone: 'mid', name: "Una torre de vigilancia" });
    part(tower, box(0.46, 0.34, 0.46, 0.02).translate(0, 2.07, 0), { pal: 'dark', tone: 'mid', name: "Una torre de vigilancia" });
    for (const o of [inner, sand]) o.userData.home = null; tower.traverse(o => { if (o.userData) o.userData.home = null; });
    // East Germans walking west: across the open border before 1961, through the gap after 9 November 1989
    const pg = asm('people', root, { title: "Alemanes orientales que se van al Oeste", sub: `unos ${M.WALL.fled} millones se fueron, 1945–1961` });
    const folk = crowd(pg, 60, { pal: 'blue', tone: 'mid', name: "Alemanes orientales", o: [X, 0, 0], r: 9 });
    let yr = M.BERLIN.y0;
    labels.push({ ...mark('', () => V(X - 6.2, 0.1, 4.1), 'board'), text: () => `${Math.floor(yr)}` },
      mark("Berlín Oriental", () => V(X + 5.6, 0.1, -2.6)), mark("Berlín Occidental", () => V(X + 5.6, 0.1, 2.4)), mark("Puerta de Brandeburgo", () => V(GX, 1.85, GZ)),
      mark("el Muro", () => yr > M.WALL.up + 0.1 ? V(X - 5.2, 1.6, 0.6) : null), mark("franja de la muerte", () => yr > M.WALL.up + 0.4 ? V(X + 4.4, 0.6, -0.9) : null),
      mark("se abre el Muro", () => yr > M.WALL.open && yr < M.WALL.unity + 0.6 ? V(X, 1.7, 0.6) : null));
    const rise = (y, i) => smooth(M.WALL.up + 0.004 * i, M.WALL.up + 0.15 + 0.004 * i, y);
    ups.push(s => {
      yr = M.wallYear(s.c);
      const down = smooth(M.WALL.unity, M.WALL.unity + 0.5, yr);   // demolished after reunification, a stretch kept as a memorial
      for (const g of segs) { const open = g.gap ? smooth(M.WALL.open, M.WALL.open + 0.06, yr) : 0, gone = g.keep ? 0 : down; g.g.scale.y = Math.max(rise(yr, g.i) * (1 - Math.max(open, gone)), 1e-3); g.g.visible = g.g.scale.y > 0.01; }
      const strip = rise(yr, 0) * (1 - down);
      inner.scale.y = Math.max(strip, 1e-3); inner.visible = strip > 0.01; sand.visible = strip > 0.01; sc(tower, strip);
      // walkers: six seconds a crossing (6 divides the run); how many walk is the flow of the year
      const f = M.flow(yr), nf = Math.round(Math.min(f, 2) * 28);
      folk.begin();
      for (let k = 0; k < nf; k++) {
        const u = frac(s.c / 6 + k * 0.618), z = -3.0 + 6.0 * u, x = yr < M.WALL.up ? -5.5 + 11 * frac(k * 0.371) : -0.9 + 1.8 * frac(k * 0.371);
        folk.put(X + x, 0.02 * Math.abs(Math.sin(TAU * 8 * u)), z, 0.95 * ends(u, 0.12));
      }
      folk.end();
    });
  }

  // ---------- 9.5 Yugoslavia breaks apart, 1990–2009: the Balkans, drawn large ----------
  {
    const map = hexMap(root, BAL.key, { at: BAL.at, width: BAL.width, crop: BAL.crop, graticule: 2, name: "Tierra" }), tiles = map.tiles;
    const segs = tiles.map(t => {
      if (!M.YUGO.includes(t.country)) return null;
      const e = M.YU.find(x => x.c === t.country);
      if (!e) return [{ s: 'b', a: NEVER, b: EVER }];   // Serbia: the rump of Yugoslavia
      if (e.un) return [{ s: 'b', a: NEVER, b: e.un }, { s: 'd', a: e.un, b: e.y }, { s: 'r', a: e.y, b: EVER }];
      return [{ s: 'b', a: NEVER, b: e.y }, { s: 'r', a: e.y, b: EVER }];
    });
    const has = s => t => segs[t.i]?.some(g => g.s === s);
    const L = (key, title, sub, pal, nm, s) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where: has(s) });
    const red = L('seceded', "Los nuevos Estados", "Eslovenia, Croacia, Macedonia, Bosnia y Herzegovina, Montenegro, Kosovo", 'red', "Independiente de Yugoslavia", 'r');
    const blue = L('yugo', "Yugoslavia", "seis repúblicas bajo Tito; después de 1992 Serbia y Montenegro", 'blue', "Yugoslavia", 'b');
    const dark = L('kosovo', "Kosovo bajo la ONU", "desde junio de 1999, tras el bombardeo de la OTAN; independiente en 2008", 'dark', "administración de la ONU", 'd');
    const pg = asm('atrocities', root, { title: "Asedios, masacres y bombardeos", sub: `La guerra de Bosnia mató a unos ${M.BOSNIA.dead.toLocaleString('en-US')} (estimaciones)` });
    const pins = M.YU_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.note}`, s: 2.2 }) }));
    let yr = M.YUGO_CLOCK.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const NM = [["Eslovenia", 14.8, 46.1], ["Croacia", 16.0, 45.6], ["Bosnia", 17.8, 44.2], ["Serbia", 20.9, 44.0], ["Montenegro", 19.2, 42.8], ["Kosovo", 20.9, 42.6], ["Macedonia", 21.7, 41.6]];
    labels.push({ ...mark('', () => P(13.8, 40.6, 0.3), 'board'), text: () => `${Math.floor(yr)}` },
      ...NM.map(([nm, lo, la]) => mark(nm, () => P(lo, la, 0.45))),
      ...pins.map(({ p }) => mark(p.name, () => yr >= p.y ? P(p.lon, p.lat, 2.0) : null)),
      mark("Hungría", () => P(19, 46.9, 0.3)), mark("Albania", () => P(20, 40.9, 0.3)), mark("Mar Adriático", () => P(15.5, 42.6, 0.05)));
    ups.push(s => {
      yr = M.yuYear(s.c);
      red.set(t => segU(segs[t.i], 'r', yr, 0.25)); blue.set(t => segU(segs[t.i], 'b', yr, 0.25)); dark.set(t => segU(segs[t.i], 'd', yr, 0.25));
      for (const { p, g } of pins) sc(g, smooth(p.y, p.y + 0.3, yr));
      map.flush();
    });
  }

  // ---------- 9.6 the boom and its end; 9.12 life expectancy; 9.14 births: graph paper ----------
  graph(root, asm, labels, ups, { X: ST.growth, x: [1950, 2020], y: [0, 40], unit: [0.2, 0.2], grid: [10, 5], ticks: [10, 10], yName: "miles de $ por persona", yearOf: M.growYear,
    series: [{ key: 'westgdp', title: "Europa occidental", sub: "PIB por persona, dólares de 2011 (Maddison)", pal: 'red', name: "Europa occidental", label: "Oeste", f: y => M.gdpAt('west', y) / 1000 },
      { key: 'eastgdp', title: "Europa oriental", sub: "el bloque soviético sin la URSS (Maddison)", pal: 'blue', name: "Europa oriental", label: "Oriente", f: y => M.gdpAt('east', y) / 1000 }],
    marks: M.GROW_MARKS, markKey: 'turns', markTitle: "Puntos de inflexión", markSub: "el Tratado de Roma, la crisis del petróleo, Thatcher, 1989, la crisis financiera", fmt: v => `$${Math.round(v * 1000).toLocaleString('en-US')}` });
  graph(root, asm, labels, ups, { X: ST.life, x: [1900, 2023], y: [0, 90], unit: [0.11, 0.09], grid: [10, 10], ticks: [20, 20], yName: 'years', yearOf: M.lifeYear,
    series: [{ key: 'francelife', title: "Francia", sub: "esperanza de vida al nacer", pal: 'red', name: "Francia", label: "Francia", f: y => M.lifeAt('fr', y) },
      { key: 'russialife', title: 'Russia', sub: "el corazón de la Unión Soviética, luego la Federación Rusa", pal: 'blue', name: 'Russia', label: 'Russia', f: y => M.lifeAt('ru', y) }],
    marks: M.MED.map(([y, s]) => [y, s]), markKey: 'medicine', markTitle: "Medicina", markSub: "la penicilina, el NHS, la píldora, la FIV, la clonación, el genoma", fmt: v => v.toFixed(0) });
  {
    const Bd = graph(root, asm, labels, ups, { X: ST.births, x: [1950, 2023], y: [0, 3.2], unit: [0.18, 2.6], grid: [10, 0.5], ticks: [10, 1], yName: 'children', yearOf: M.birthYear,
      series: [{ key: 'frbirths', title: "Francia", sub: "subsidios familiares desde 1939", pal: 'red', name: "Francia", label: "Francia", f: y => M.tfrAt('fr', y) },
        { key: 'itbirths', title: "Italia", sub: "entre las tasas de natalidad más bajas del mundo", pal: 'blue', name: "Italia", label: "Italia", f: y => M.tfrAt('it', y) },
        { key: 'debirths', title: 'Germany', sub: "por debajo del reemplazo desde 1970", pal: 'dark', name: 'Germany', label: 'Germany', f: y => M.tfrAt('de', y) }],
      fmt: v => v.toFixed(2) });
    const rg = asm('replace', root, { title: "Reemplazo", sub: `cerca de ${M.REPLACE} hijos por mujer mantienen estable una población` });
    const a = Bd.P(1950, M.REPLACE, 0.02), b = Bd.P(2023, M.REPLACE, 0.02);
    part(rg, box(b.x - a.x, 0.03, 0.03, 0.005), { pal: 'dark', tone: 'mid', name: "Nivel de reemplazo", pos: [(a.x + b.x) / 2, a.y, a.z] });
    labels.push(mark(`replacement ${M.REPLACE}`, () => Bd.P(2008, M.REPLACE + 0.12, 0.05), 'tick'));
  }

  // ---------- 9.13 the technologies of connection; 9.15 the unit on one strip ----------
  strip(root, asm, labels, ups, { X: ST.tech, ...M.TECH, events: M.TECH_EVENTS, spans: [{ a: 1945, b: 1991, k: 'us', name: "la era estadounidense" }, { a: 1990, b: 2020, k: 'tc', name: "internet" }],
    pal: { tc: 'red', us: 'dark', gr: 'blue' }, below: k => k === 'gr', key: 'connect', title: "La conexión, 1920–2020", sub: "radio, televisión, satélites, la Web, el teléfono; y los críticos", yearOf: M.techYear });
  strip(root, asm, labels, ups, { X: ST.time, ...M.TIME, events: M.EVENTS, spans: M.SPANS,
    pal: { cw: 'blue', eu: 'red', so: 'dark', ink: 'ink' }, below: k => k === 'cw', key: 'timeline', title: "La unidad en una franja, 1910–2030", sub: "la nueva Europa y la sociedad arriba, la Guerra Fría abajo", yearOf: M.timeYear });

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
