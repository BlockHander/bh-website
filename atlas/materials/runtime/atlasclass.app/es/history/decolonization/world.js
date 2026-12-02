// The figure for Cold War and decolonization: one scene per idea along +x, the camera flying between them page by page.
// Maps are paper relief (history/maps.js over world/geo.js); the arms race and the UN are graph paper (kit.js).
// Colour code. The world map serves four pages, each with its own layers (look keys emp, bloc, end):
//   cover: red the states independent since 1945, each rising in its year; blue colonial rule; dark Western Sahara,
//     which Spain left in 1976 to a disputed occupation.
//   8.1 (emp): the empires in 1945, red Britain's, blue France's, dark the others' (Dutch, Belgian, Portuguese, ...);
//     their sea lanes with a ship on each.
//   8.2 (bloc): red the United States and its allies, blue the Soviet Union and the communist states, dark the
//     founders of the Non-Aligned Movement; pins at the proxy wars and crises.
//   8.8 (end): blue communist rule, red the states that left it, 1989–1992, dark Russia, the Soviet Union's successor.
// 8.3: red the US arsenal, blue the Soviet one. 8.4 (Asia): red communist control, blue its opponents (the
// Nationalists, South Korea, South Vietnam), dark Japan's empire. 8.5 (Africa): red independence won by negotiation,
// blue by armed struggle, dark colonial rule; the UN's members as grey bars. 8.6 (South Asia): red Pakistan, blue
// India, dark British rule; refugees in the colour of the state they fled to. 8.7: the Salt March in red over British
// India. 8.9: red decolonization, dark resistance movements, blue the Cold War. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, timeline } from '../maps-world.js';
import { MAPS } from '../geo-world.js';
import * as M from './model.js';

export const ST = { world: 0, arms: 46, china: 92, africa: 140, sa: 196, time: 246 };
// live values the readout shows that only the figure knows
export const NOW = { free: 0, freeAll: 0 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const T1 = V();
const NEVER = -9999, EVER = 9999;
// a tile's history as segments { s: side, a, b }: its raise for side s at year y. The old side sinks over the w years
// before a change and the new one rises over the w after, so two never stand on one tile at once.
const segU = (segs, s, y, w) => { let u = 0; if (segs) for (const g of segs) if (g.s === s) { const b = Math.min(g.b, EVER); u = Math.max(u, smooth(g.a, g.a + w, y) * (1 - smooth(b - w, b, y))); } return u; };
// [[year, side], …] sorted → segments
const toSegs = steps => steps.map(([a, s], i) => ({ s, a, b: i + 1 < steps.length ? steps[i + 1][0] : EVER })).filter(g => g.s);
// where a map placed with its centre at `at` puts (lon, lat): so a scene can be centred on a region (South Asia)
// and pages can aim the camera at a place before the world is built
export function geoXZ(key, width, at, lon, lat) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  return [at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
// South Asia: the Asia map, drawn large and cropped, placed so lon 80, lat 22 sits at ST.sa
const SA = { key: 'asia', width: 60, crop: [60, 100, 4, 38.5] };
SA.at = (() => { const [x, z] = geoXZ(SA.key, SA.width, [0, 0, 0], 80, 22); return [ST.sa - x, 0, -z]; })();
export const saAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(SA.key, SA.width, SA.at, lon, lat); return [x, y, z]; };
const WORLD = { key: 'world', width: 34 };
export const worldAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(WORLD.key, WORLD.width, [ST.world, 0, 0], lon, lat); return [x, y, z]; };
const ASIA = { key: 'asia', width: 26 };
export const asiaAt = (lon, lat, y = 0) => { const [x, z] = geoXZ(ASIA.key, ASIA.width, [ST.china, 0, 0], lon, lat); return [x, y, z]; };

// a missile standing on y = 0
function missile(parent, pal, name) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.07, 0.42, 14), { pal, tone: 'mid', name, pos: [0, 0.21, 0] });
  part(g, new THREE.ConeGeometry(0.07, 0.17, 14), { pal, tone: 'mid', name, pos: [0, 0.505, 0] });
  for (const a of [0, 2.1, 4.2]) part(g, box(0.02, 0.12, 0.1, 0.005), { pal: 'dark', tone: 'mid', name, pos: [0.07 * Math.cos(a), 0.06, 0.07 * Math.sin(a)], rot: [0, -a, 0] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the world map: the cover (independence), 8.1 (empires), 8.2 (blocs), 8.8 (the end) ----------
  {
    const map = hexMap(root, WORLD.key, { at: [ST.world, 0, 0], width: WORLD.width, graticule: 15, name: "Tierra" });
    const tiles = map.tiles, ll = t => [t.lon, t.lat];
    const n = tiles.length, cover = new Array(n), emp = new Array(n), bloc = new Array(n), end = new Array(n);
    for (const t of tiles) {
      const e = M.indepOf(t.country, ll(t)), u = M.UNFREE.find(x => x.c === t.country);
      if (e) { cover[t.i] = [{ s: 'b', a: NEVER, b: e.y }, { s: 'r', a: e.y, b: EVER }]; emp[t.i] = e.from === 'uk' ? 'r' : e.from === 'fr' ? 'b' : 'd'; }
      if (u) { cover[t.i] = [{ s: 'b', a: NEVER, b: u.left }, ...(u.left < EVER ? [{ s: 'd', a: u.left, b: EVER }] : [])]; emp[t.i] = u.from === 'fr' ? 'b' : 'd'; }
      const steps = M.BLOC.filter(b => b.c.includes(t.country) && (!b.part || b.part(ll(t)))).sort((a, b) => a.y - b.y).map(b => [b.y, b.side]);
      if (steps.length) bloc[t.i] = toSegs(steps);
      const left = M.LEFT.find(l => l.c.includes(t.country) && (!l.part || l.part(ll(t))));
      if (left) end[t.i] = [{ s: 'b', a: NEVER, b: left.y }, { s: 'r', a: left.y, b: EVER }];
      else if (t.country === 'Russia') end[t.i] = [{ s: 'b', a: NEVER, b: M.END.soviet }, { s: 'd', a: M.END.soviet, b: EVER }];
      else if (M.STILL.includes(t.country)) end[t.i] = [{ s: 'b', a: NEVER, b: EVER }];
    }
    // the states (not tiles) this map draws: the readout counts only these
    const drawn = M.INDEP.filter(e => tiles.some(t => t.country === e.c && (!e.part || e.part(ll(t)))));
    const L = (key, title, sub, pal, nm, where) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where });
    const lay = {
      cover: { r: L('free', "Independientes desde 1945", "cada estado se levanta en su año", 'red', "Independientes desde 1945", t => cover[t.i]?.some(g => g.s === 'r')),
        b: L('colonial', "Dominio colonial", "colonias, protectorados, mandatos y territorios en fideicomiso", 'blue', "Gobernado desde fuera", t => cover[t.i]?.some(g => g.s === 'b')),
        d: L('disputed', "Sahara Occidental", "España se fue en 1976; su situación sigue en disputa", 'dark', "En disputa", t => cover[t.i]?.some(g => g.s === 'd')) },
      emp: { r: L('britain', "El Imperio británico, 1945", "el imperio más grande de la historia", 'red', "colonias, protectorados y mandatos británicos", t => emp[t.i] === 'r'),
        b: L('france', "El Imperio francés, 1945", "norte y oeste de África, Indochina, Madagascar", 'blue', "colonias, protectorados y mandatos franceses", t => emp[t.i] === 'b'),
        d: L('otheremp', "Los demás imperios", "neerlandés, belga, portugués, español, italiano, estadounidense, australiano, japonés", 'dark', "Otras potencias coloniales", t => emp[t.i] === 'd') },
      bloc: { r: L('west', "Estados Unidos y sus aliados", "OTAN, ANZUS, SEATO, CENTO y tratados", 'red', "Aliados de EE. UU.", t => bloc[t.i]?.some(g => g.s === 'w')),
        b: L('east', "La Unión Soviética y los estados comunistas", "los países del Pacto de Varsovia, China, Corea del Norte, Cuba, …", 'blue', "Estados comunistas y aliados soviéticos", t => bloc[t.i]?.some(g => g.s === 'e')),
        d: L('nam', "El Movimiento de Países No Alineados", `sus ${M.NAM.founders} fundadores, Belgrado ${M.NAM.belgrade}`, 'dark', "Fundadores del No Alineamiento", t => bloc[t.i]?.some(g => g.s === 'n')) },
      end: { r: L('left', "Fuera del régimen comunista, 1989–1992", "Europa del Este, Mongolia y las repúblicas soviéticas", 'red', "Salieron del régimen comunista o de la URSS", t => end[t.i]?.some(g => g.s === 'r')),
        b: L('still', "Régimen comunista", "hasta que terminó; en China, Vietnam, Laos, Corea del Norte y Cuba continuó", 'blue', "Régimen comunista", t => end[t.i]?.some(g => g.s === 'b')),
        d: L('russia', 'Russia', "la sucesora de la Unión Soviética, desde diciembre de 1991", 'dark', "Federación Rusa", t => end[t.i]?.some(g => g.s === 'd')) },
    };
    // 8.1: the sea lanes of empire, a ship on each, out and back twice a run
    const lg = asm('lifelines', root, { title: "Las rutas del imperio", sub: "tropas, funcionarios y comercio, por Suez y rodeando África" });
    const lanes = M.LANES.map((l, j) => ({ l, j, r: fader(map.route(lg, l.pts, { pal: l.pal, tone: 'mid', r: 0.045, lift: 0.04, name: l.name }), l.pal), s: ship(lg, { s: 0.75, sail: l.pal, name: `Barco: ${l.name}` }) }));
    // 8.2: the proxy wars and crises; 8.8: the places the end came
    const pg = asm('proxy', root, { title: "Guerras por poderes y crisis", sub: "donde la Guerra Fría se calentó" });
    const proxy = M.PROXY.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}, ${p.a}${p.b > p.a ? `–${p.b}` : ''}`, s: 1.3 }) }));
    const wg = asm('wall', root, { title: "Donde terminó", sub: "Gdansk, Kabul, Pekín, Berlín, Moscú" });
    const wpins = M.END_PINS.map(p => ({ p, g: map.pin(wg, p.lon, p.lat, { pal: p.pal || 'red', name: p.name, s: 1.3 }) }));
    let w = { cover: 1, emp: 0, bloc: 0, end: 0 }, yc = M.COVER.y0, yb = M.BLOCS.y0, ye = M.END.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const on = (k, cond = () => true) => p => () => w[k] > 0.5 && cond() ? p : null;
    const COVER_LBL = [['India', 1947, 79, 22], ["Indonesia", 1949, 114, -1], ['Ghana', 1957, -2, 7.5], ["Congo", 1960, 23, -3], ["Argelia", 1962, 2.5, 28], ["Kenia", 1963, 38, 0.5], ["Angola", 1975, 17.5, -12], ["Namibia", 1990, 17, -22], ['Vietnam', 1954, 106, 16], ["Papúa Nueva Guinea", 1975, 145, -6]];
    labels.push(
      { ...mark('', () => w.end > 0.5 ? null : P(-32, -40, 0.3), 'board'), text: () => w.emp > 0.5 ? '1945' : `${Math.floor(w.bloc > 0.5 ? yb : yc)}` },
      { ...mark('', () => w.end > 0.5 ? P(20, 28, 0.6) : null, 'board'), text: () => M.monthOf(ye) },
      ...COVER_LBL.map(([nm, y, lo, la]) => mark(`${nm} ${y}`, on('cover', () => yc >= y + 0.4)(P(lo, la, 0.5)))),
      mark("India británica", on('emp')(P(79, 22, 0.5))), mark("África Occidental Francesa", on('emp')(P(-3, 15, 0.5))), mark("Congo Belga", on('emp')(P(23, -3, 0.5))),
      mark("Indias Orientales Neerlandesas", on('emp')(P(114, -1, 0.5))), mark("Indochina", on('emp')(P(106, 15, 0.5))), mark("Angola (Portugal)", on('emp')(P(17.5, -12, 0.5))), mark("Gran Bretaña", on('emp')(P(-9, 57, 0.5))), mark("Francia", on('emp')(P(-4, 44, 0.5))),
      ...proxy.map(({ p }) => mark(p.name, () => w.bloc > 0.5 && yb >= p.a + 0.5 ? P(p.lon, p.lat, 1.2) : null)),
      mark('NATO', () => w.bloc > 0.5 && yb > 1949.5 ? P(-100, 42, 0.5) : null), mark("Unión Soviética", () => w.bloc > 0.5 ? P(90, 60, 0.5) : null), mark('Non-Aligned', () => w.bloc > 0.5 && yb > 1961.5 ? P(78, 22, 0.5) : null),
      ...wpins.map(({ p }) => mark(p.name, () => w.end > 0.5 && ye >= p.y ? P(p.lon, p.lat, 1.25) : null)));
    ups.push((s, lk) => {
      w = { emp: lk.emp || 0, bloc: lk.bloc || 0, end: lk.end || 0 }; w.cover = Math.max(0, 1 - w.emp - w.bloc - w.end);
      yc = M.coverYear(s.c); yb = M.blocYear(s.c); ye = M.endYear(s.c);
      NOW.free = M.newStates(yc, drawn);
      const side = (k, segs, y, wd) => { const L3 = lay[k], q = w[k]; for (const sd of ['r', 'b', 'd']) { const code = k === 'bloc' ? { r: 'w', b: 'e', d: 'n' }[sd] : sd; if (q < 1e-3) L3[sd].all(0); else L3[sd].set(t => q * segU(segs[t.i], code, y, wd)); } };
      side('cover', cover, yc, 0.7); side('bloc', bloc, yb, 0.7); side('end', end, ye, 0.12);
      for (const sd of ['r', 'b', 'd']) { if (w.emp < 1e-3) lay.emp[sd].all(0); else lay.emp[sd].set(t => w.emp * (emp[t.i] === sd ? 1 : 0)); }
      for (const { l, j, r, s: sh } of lanes) {
        r.visible = true; r.fade(w.emp);
        const ph = TAU * M.EMPIRE.laps * s.c / M.RUN + j * 1.3, u = 0.5 - 0.5 * Math.cos(ph), back = Math.sin(ph) < 0;   // out and back
        sc(sh, w.emp); if (!sh.visible) continue;
        sh.position.copy(r.at(u)); face(sh, r.at(back ? Math.min(u + 0.01, 1) : Math.max(u - 0.01, 0)), r.at(back ? Math.max(u - 0.01, 0) : Math.min(u + 0.01, 1)));
        sh.rotation.z = 0.05 * Math.sin(TAU * 10 * s.c / M.RUN + j);
      }
      for (const { p, g } of proxy) sc(g, w.bloc * smooth(p.a, p.a + 1, yb));
      for (const { p, g } of wpins) sc(g, w.end * smooth(p.y, p.y + 0.15, ye));
      map.flush();
    });
  }

  // ---------- 8.3 the arms race: warheads on graph paper; each side's arsenal as a stand of missiles ----------
  {
    const X = ST.arms, ux = 0.2, uy = 0.13;
    const Bd = graphBoard(root, { at: [X - 4.5 - 1945 * ux, 0.4, -1.2], x: [1945, 1990], y: [0, 42], unit: [ux, uy], grid: [5, 5], ticks: [5, 10] });
    const ug = asm('usarms', root, { title: "Ojivas nucleares de EE. UU.", sub: `máximo de unas ${Math.round(M.PEAK.us[1] * 1000).toLocaleString('en-US')}, ${M.PEAK.us[0]}` });
    const sg = asm('suarms', root, { title: "Ojivas nucleares soviéticas", sub: `máximo de unas ${Math.round(M.PEAK.su[1] * 1000).toLocaleString('en-US')}, ${M.PEAK.su[0]}` });
    const cu = liveCurve(Bd, ug, { r: 0.05, pal: 'red', name: "Ojivas de EE. UU." }), cs = liveCurve(Bd, sg, { r: 0.05, pal: 'blue', name: "Ojivas soviéticas" });
    const tu = dot(ug, { r: 0.11, pal: 'red', name: "EE. UU. hoy" }), ts = dot(sg, { r: 0.11, pal: 'blue', name: "URSS hoy" });
    tu.userData.home = ts.userData.home = null;
    // the treaties: a faint rule up the paper in each one's year
    const tg = asm('treaties', root, { title: "Control de armamentos", sub: "los tratados que limitaron las pruebas, la proliferación y los misiles" });
    const rules = M.TREATIES.filter(([y]) => y <= 1990).map(([y, , nm]) => { const m = part(tg, box(0.035, 42 * uy, 0.03, 0.005), { pal: 'dark', tone: 'lo', name: `${nm} (${y})`, pos: [Bd.P(y, 21).x, Bd.P(y, 21).y, -1.2 + 0.02] }); m.userData.home = null; return { y, nm, m }; });
    // the stands: one missile per ARMS.per thousand warheads, rising out of the deck as the count passes it
    const stand = (g, pal, x, nm) => {
      part(g, box(3.0, 0.16, 1.6, 0.03), { pal: 'base', tone: 'mid', name: `${nm} (la baraja)`, pos: [x, -0.08, 2.2] });
      return Array.from({ length: 20 }, (_, k) => { const m = missile(g, pal, nm); m.position.set(x - 1.2 + 0.6 * (k % 5), 0, 1.7 + 0.32 * Math.floor(k / 5)); m.traverse(o => { if (o.userData) o.userData.home = null; }); return m; });
    };
    const ms = { us: stand(asm('usstand', root, { title: "El arsenal de EE. UU.", sub: `un misil por cada ${M.ARMS.per},000 ojivas` }), 'red', X - 2.4, "Misiles de EE. UU."),
      su: stand(asm('sustand', root, { title: "El arsenal soviético", sub: `un misil por cada ${M.ARMS.per},000 ojivas` }), 'blue', X + 2.4, "Misiles soviéticos") };
    let yr = M.ARMS.y0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: 'thousands' }),
      ...rules.map(r => mark(r.nm, () => yr >= r.y ? Bd.P(r.y, 43.5, 0.05) : null, 'tick')),
      mark("Estados Unidos", () => V(X - 2.4, 0.1, 3.6)), mark("Unión Soviética", () => V(X + 2.4, 0.1, 3.6)),
      { ...mark('', () => Bd.P(1946.5, 39, 0.1), 'board'), text: () => `${Math.floor(yr)}` });
    ups.push(s => {
      yr = M.armsYear(s.c);
      const live = yr > M.ARMS.y0 + 0.3;
      cu.visible = cs.visible = live;
      if (live) { cu.set(y => M.interp(M.WARHEADS.us, y), M.ARMS.y0, yr); cs.set(y => M.interp(M.WARHEADS.su, y), M.ARMS.y0, yr); }
      sc(tu, live ? 1 : 0); sc(ts, live ? 1 : 0);
      putAt(Bd, tu, yr, M.interp(M.WARHEADS.us, yr), 0.08); putAt(Bd, ts, yr, M.interp(M.WARHEADS.su, yr), 0.08);
      for (const r of rules) r.m.scale.y = Math.max(smooth(r.y, r.y + 1, yr), 1e-3), r.m.visible = yr > r.y;
      for (const k of ['us', 'su']) { const v = M.interp(M.WARHEADS[k], yr) / M.ARMS.per; ms[k].forEach((m, i) => sc(m, smooth(i, i + 0.6, v))); }
    });
  }

  // ---------- 8.4 communism in Asia: the Long March, the civil war, then Korea and Indochina ----------
  {
    const X = ST.china, map = hexMap(root, ASIA.key, { at: [X, 0, 0], width: ASIA.width, graticule: 10, name: "Tierra" }), tiles = map.tiles;
    const segs = tiles.map(() => []), dist = (t, s) => map.deg(t, ...s);
    // the civil war: each region's date, spreading from its seed
    const civ = new Float32Array(tiles.length).fill(EVER);
    for (const r of M.CIVIL) {
      const mine = tiles.filter(t => civ[t.i] === EVER && r.where(t)), far = Math.max(1e-6, ...mine.map(t => dist(t, r.seed)));
      for (const t of mine) civ[t.i] = r.d0 + (r.d1 - r.d0) * dist(t, r.seed) / far;
    }
    const jap = new Map();
    for (const j of M.JAPAN) {
      const mine = tiles.filter(t => !jap.has(t.i) && j.where(t)), far = Math.max(1e-6, ...mine.map(t => j.seed ? dist(t, j.seed) : 0));
      for (const t of mine) jap.set(t.i, [j.a + (j.seed ? j.spread * dist(t, j.seed) / far : 0), j.b]);
    }
    for (const t of tiles) {
      const g = segs[t.i], jj = jap.get(t.i);
      if (jj) g.push({ s: 'd', a: jj[0], b: jj[1] });
      if (t.country === 'China') {
        if (jj && jj[0] < civ[t.i]) { g.push({ s: 'b', a: NEVER, b: jj[0] }); if (jj[1] < civ[t.i]) g.push({ s: 'b', a: jj[1], b: civ[t.i] }); }
        else g.push({ s: 'b', a: NEVER, b: civ[t.i] });
        g.push({ s: 'r', a: civ[t.i], b: EVER });
      }
      for (const r of M.ASIA_REDS) if (r.where(t)) g.push({ s: 'r', a: r.y, b: EVER });
      for (const b of M.ASIA_BLUES) if (b.where(t)) g.push({ s: 'b', a: b.a, b: b.b });
    }
    const L = (key, title, sub, pal, nm, s) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where: t => segs[t.i].some(g => g.s === s) });
    const red = L('communists', "Control comunista", "el Partido Comunista Chino, luego Corea del Norte e Indochina", 'red', 'Communist-held', 'r');
    const blue = L('opponents', "Los nacionalistas y sus sucesores", "la China de Chiang Kai-shek, luego Taiwán, Corea del Sur, Vietnam del Sur", 'blue', "Gobierno nacionalista o anticomunista", 'b');
    const dark = L('japan', "El imperio de Japón", "Taiwán, Corea, Manchuria, el este de China, el Sureste Asiático, hasta 1945", 'dark', "Dominio u ocupación japonesa", 'd');
    const mg = asm('longmarch', root, { title: "La Larga Marcha, 1934–1935", sub: `salieron unos ${M.MARCH.out.toLocaleString('en-US')}; llegaron menos de 10,000` });
    const route = fader(map.growRoute(mg, M.MARCH.pts, { pal: 'red', r: 0.06, lift: 0.16, name: "La Larga Marcha" }), 'red');
    const marchers = crowd(mg, 10, { pal: 'red', tone: 'mid', name: "El Ejército Rojo en marcha", o: [X, 0, 0], r: 30 });
    const cg = asm('asiapins', root, { title: "Capitales y batallas", sub: "cada una se levanta en su año" });
    const pins = M.CHINA_PINS.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { pal: p.name === 'Taipei' ? 'blue' : 'red', name: `${p.name}, ${Math.floor(p.y)}`, s: 1.2 }) }));
    let yr = M.CHINA.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    labels.push({ ...mark('', () => P(64, 1, 0.3), 'board'), text: () => `${Math.floor(yr)}` },
      ...pins.map(({ p }) => mark(p.name, () => yr >= p.y ? P(p.lon, p.lat, 0.75).add(V(p.name === 'Taipei' ? 1.0 : p.name === 'Saigon' ? -0.9 : 0, 0, -0.2)) : null)),
      mark("Ruijin", () => yr < 1938 ? P(116, 25.9, 0.4).add(V(0.7, 0, 0.2)) : null), mark('China', () => P(100, 36, 0.4)), mark('Mongolia', () => P(103, 46.5, 0.4)),
      mark("Japón", () => P(138, 37, 0.4)), mark('India', () => P(78, 22, 0.4)), mark("Indochina", () => P(105, 13, 0.4)));
    ups.push(s => {
      yr = M.chinaYear(s.c);
      red.set(t => segU(segs[t.i], 'r', yr, 0.35)); blue.set(t => segU(segs[t.i], 'b', yr, 0.35)); dark.set(t => segU(segs[t.i], 'd', yr, 0.35));
      const u = M.marchU(yr), fade = 1 - smooth(1942, 1946, yr);
      route.set(yr > M.MARCH.a ? Math.max(u, 0.005) : 0); route.fade(fade);
      marchers.begin();
      if (u > 0 && u < 1) for (let k = 0; k < 10; k++) { const p = route.at(Math.max(u - 0.012 * k, 0)); marchers.put(p.x, p.y - 0.04 + 0.02 * Math.abs(Math.sin(TAU * (8 * u + k / 3))), p.z + 0.06 * Math.sin(k * 2.3), 1.1); }
      marchers.end();
      for (const { p, g } of pins) sc(g, smooth(p.y, p.y + 0.6, yr));
      map.flush();
    });
  }

  // ---------- 8.5 Africa, state by state; the UN's members on graph paper ----------
  {
    const X = ST.africa, map = hexMap(root, 'africa', { at: [X, 0, 0], width: 22, graticule: 10, name: "Tierra" }), tiles = map.tiles;
    const segs = tiles.map(t => {
      const e = M.AF.find(x => x.c === t.country);
      if (e) return [{ s: 'd', a: NEVER, b: e.y }, { s: e.how === 'arm' ? 'b' : 'r', a: e.y, b: EVER }];
      if (t.country === 'W. Sahara') return [{ s: 'd', a: NEVER, b: EVER }];
      return null;
    });
    const L = (key, title, sub, pal, nm, s) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where: t => segs[t.i]?.some(g => g.s === s) });
    const red = L('negotiated', "Independencia por negociación", "a menudo tras huelgas, boicots y partidos de masas", 'red', "Independientes por negociación", 'r');
    const blue = L('armed', "Independencia por la lucha armada", "Argelia, Guinea-Bisáu, Angola, Mozambique, Zimbabue, Namibia", 'blue', "Independientes tras la lucha armada", 'b');
    const dark = L('colonialaf', "Dominio colonial", "británico, francés, belga, portugués, español; Sudáfrica en Namibia", 'dark', "Dominio colonial", 'd');
    // the UN: members every five years, a bar rising as the year reaches it
    const ux = 0.17, uy = 0.032, Bd = graphBoard(root, { at: [X - 4.2 - 1945 * ux, 0.6, -11.6], x: [1945, 1992], y: [0, 170], unit: [ux, uy], grid: [5, 10], ticks: [10, 50] });
    const ung = asm('un', root, { title: "Estados miembros de la ONU", sub: `${M.UN[0][1]} en ${M.UN[0][0]}, ${M.UN[M.UN.length - 1][1]} en ${M.UN[M.UN.length - 1][0]}` });
    const br = bars(Bd, ung, M.UN.length, { pal: 'dark', name: "Miembros de la ONU", depth: 0.2 });
    let yr = M.AFRICA.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const AF_LBL = [['Ghana', 1957, -1.2, 7.8], ["Guinea", 1958, -11, 10.5], ['Nigeria', 1960, 8, 9.5], ["Congo", 1960, 23.5, -2.5], ["Argelia", 1962, 2.5, 28], ["Kenia", 1963, 38, 0.5], ["Tanzania", 1961, 35, -6.5], ["Angola", 1975, 17.5, -12], ["Mozambique", 1975, 37.5, -15], ["Zimbabue", 1980, 29.8, -19], ["Namibia", 1990, 17, -22], ["Sudán", 1956, 30, 15], ["Libia", 1951, 17.5, 27]];
    labels.push({ ...mark('', () => P(-15, -28, 0.3), 'board'), text: () => `${Math.floor(yr)}` },
      ...AF_LBL.map(([nm, y, lo, la]) => mark(`${nm} ${y}`, () => yr >= y + 0.3 ? P(lo, la, 0.45) : null)),
      ...[["Egipto", 29.5, 26.5], ["Etiopía", 39.5, 8.5], ["Liberia", -9.5, 6.5], ["Sudáfrica", 24, -30.5]].map(([nm, lo, la]) => mark(nm, () => P(lo, la, 0.3))),
      mark("Sahara Occidental", () => P(-13, 24.5, 0.45)),
      ...Bd.tickLabels({ xName: 'year', yName: "Miembros de la ONU" }));
    ups.push(s => {
      yr = M.afYear(s.c);
      red.set(t => segU(segs[t.i], 'r', yr, 0.5)); blue.set(t => segU(segs[t.i], 'b', yr, 0.5)); dark.set(t => segU(segs[t.i], 'd', yr, 0.5));
      br.set(M.UN.map(([y, v]) => [y - 1.7, y + 1.7, v * smooth(y - 0.5, y + 0.5, yr)]));
      map.flush();
    });
  }

  // ---------- 8.6 partition (look salt 0) and 8.7 the Salt March (look salt 1): South Asia, drawn large ----------
  {
    const map = hexMap(root, SA.key, { at: SA.at, width: SA.width, crop: SA.crop, graticule: 5, name: "Tierra" }), tiles = map.tiles;
    const RAJ = ['India', 'Pakistan', 'Bangladesh', 'Siachen Glacier'];
    const raj = t => RAJ.includes(t.country) || t.country === 'Myanmar' || t.country === 'Sri Lanka';
    const rajEnd = t => t.country === 'Myanmar' ? M.ymd(1948, 1, 4) : t.country === 'Sri Lanka' ? M.ymd(1948, 2, 4) : M.PART.pk;
    const pk = map.layer(asm('pakistan', root, { title: 'Pakistan', sub: "independiente el 14 de agosto de 1947, en dos alas separadas por 1,600 km" }), { pal: 'red', name: "Pakistán (Occidental y Oriental)", where: t => t.country === 'Pakistan' || t.country === 'Bangladesh' });
    const ind = map.layer(asm('india', root, { title: 'India', sub: "independiente el 15 de agosto de 1947" }), { pal: 'blue', name: 'India', where: t => t.country === 'India' || t.country === 'Siachen Glacier' });
    const br = map.layer(asm('raj', root, { title: "Dominio británico", sub: "India británica y los estados principescos; Birmania y Ceilán" }), { pal: 'dark', name: "India británica", where: raj });
    // the refugees: each stream a faint path, its people walking along it while the flight lasts
    const fg = asm('refugees', root, { title: "Los refugiados de la partición", sub: `unos ${M.PART.mid} millones de desplazados (estimaciones de ${M.PART.displaced[0]}–${M.PART.displaced[1]} millones)` });
    const streams = M.STREAMS.map(st => ({ st, r: fader(map.route(fg, st.pts, { pal: st.pal, tone: 'lo', r: 0.03, lift: 0.15, name: st.name }), st.pal) }));
    const folk = { red: crowd(fg, 28, { pal: 'red', tone: 'mid', name: "Musulmanes que van a Pakistán", o: SA.at, r: 40 }), blue: crowd(fg, 28, { pal: 'blue', tone: 'mid', name: "Hindúes y sijs que van a la India", o: SA.at, r: 40 }) };
    const kg = asm('kashmir', root, { title: "Cachemira", sub: "guerra, octubre de 1947 – enero de 1949; sigue dividida" });
    const kpin = map.pin(kg, 74.8, 34.1, { pal: 'ink', name: "Cachemira", s: 1.6 });
    // the Salt March: the road to the sea, the marchers on it, Gandhi at their head
    const sg = asm('saltmarch', root, { title: "La Marcha de la Sal, 1930", sub: `${M.SALT.km} km en 24 días; ${M.SALT.marchers} salieron con Gandhi` });
    const road = map.growRoute(sg, M.SALT.pts, { pal: 'red', r: 0.025, lift: 0.04, name: "La ruta, de Sabarmati a Dandi" });
    const marchers = crowd(sg, 30, { pal: 'paper', tone: 'mid', name: "Marchistas (se sumaban más en cada aldea)", o: SA.at, r: 40 });
    const gandhi = pawn(sg, { pal: 'red', name: "Gandhi", s: 0.45 }); gandhi.traverse(o => { if (o.userData) o.userData.home = null; });
    const sp = [[...M.SALT.pts[0], "Ashram de Sabarmati"], [...M.SALT.pts[M.SALT.pts.length - 1], 'Dandi']].map(([lo, la, nm]) => ({ nm, lo, la, g: map.pin(sg, lo, la, { pal: 'ink', name: nm, s: 0.6 }) }));
    let look = 0, yr = M.PART.y0, day = M.SALT.start;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const part0 = f => () => look < 0.5 ? f() : null, salt1 = f => () => look >= 0.5 ? f() : null;
    labels.push({ ...mark('', part0(() => P(62, 9, 0.3)), 'board'), text: () => M.monthOf(yr) },
      { ...mark('', salt1(() => P(71.4, 20.7, 0.05)), 'board'), text: () => M.dateOf(Math.min(day, M.SALT.salt)) },
      mark('Pakistan', part0(() => yr >= M.PART.pk ? P(68.5, 28.5, 0.5) : null)), mark("Pakistán Oriental", part0(() => yr >= M.PART.pk ? P(91.5, 22.6, 0.5) : null)),
      mark('India', part0(() => yr >= M.PART.in ? P(78, 21, 0.5) : null)), mark("India británica", part0(() => yr < M.PART.pk ? P(78, 21, 0.5) : null)),
      mark("Punyab", part0(() => yr >= M.PART.line ? P(75.2, 32.6, 0.6) : null)), mark("Bengala", part0(() => yr >= M.PART.line ? P(88.1, 24.6, 0.6) : null)),
      mark("Cachemira", part0(() => yr >= M.ymd(1947, 10, 22) ? P(74.8, 34.1, 0.9).add(V(0.9, 0, 0)) : null)),
      ...sp.map(p => mark(p.nm, salt1(() => P(p.lo, p.la, 0.4).add(V(p.nm === 'Dandi' ? -0.35 : 0.45, 0, 0))))),
      mark("Mar Arábigo", salt1(() => P(70.6, 21.9, 0.05))));
    ups.push((s, lk) => {
      look = lk.salt || 0; yr = M.partYear(s.c); day = M.saltDay(s.c);
      const a = 1 - look;
      pk.set(t => a * smooth(M.PART.pk, M.PART.pk + 0.02, yr));
      ind.set(t => a * smooth(M.PART.in, M.PART.in + 0.02, yr));
      br.set(t => a * (1 - smooth(rajEnd(t) - 0.02, rajEnd(t), yr)));   // the Salt March page leaves the land paper, so the road and the marchers read
      const f = M.flowU(yr) * a;
      for (const k of ['red', 'blue']) folk[k].begin();
      streams.forEach(({ st, r }, j) => {
        r.visible = true; r.fade(f);
        // ten walkers a stream, each crossing in six seconds, spaced along it (6 s divides the run)
        if (f > 0.01) for (let k = 0; k < 7; k++) { const u = frac(s.c / 6 + k / 7 + j * 0.13), p = r.at(u); folk[st.pal].put(p.x, p.y - 0.03 + 0.015 * Math.abs(Math.sin(TAU * 10 * u)), p.z + 0.07 * Math.sin(k * 1.9 + j), 0.5 * f * ends(u, 0.1)); }
      });
      for (const k of ['red', 'blue']) folk[k].end();
      sc(kpin, a * smooth(M.ymd(1947, 10, 22), M.ymd(1947, 11, 5), yr));
      // the march: its road drawn as the days pass, the crowd behind Gandhi growing as villages join
      const u = M.saltU(day);
      road.set(look > 0.01 ? Math.max(u, 0.004) : 0);
      const n = Math.round(6 + 24 * u), lead = road.at(Math.min(u, 1));
      sc(gandhi, look > 0.01 ? 1 : 0); if (gandhi.visible) { gandhi.position.copy(lead).y -= 0.03; const ahead = road.at(Math.min(u + 0.01, 1)); if (u < 0.99) face(gandhi, lead, ahead); }
      marchers.begin();
      if (look > 0.01) for (let k = 0; k < n; k++) { const v = Math.max(u - 0.012 - 0.009 * k, 0), p = road.at(v); T1.set(Math.sin(k * 2.4), 0, Math.cos(k * 1.7)).multiplyScalar(0.035); marchers.put(p.x + T1.x, p.y - 0.03 + 0.008 * Math.abs(Math.sin(TAU * (20 * u + k / 4))), p.z + T1.z, 0.3 * look); }
      marchers.end();
      for (const p of sp) sc(p.g, look);
      map.flush();
    });
  }

  // ---------- 8.9 the unit on one strip: decolonization and resistance above, the Cold War below ----------
  {
    const X = ST.time, tl = timeline(root, { at: [X, 0, 0], from: M.TIME.from, to: M.TIME.to, width: 24, step: M.TIME.step });
    const tg = asm('timeline', root, { title: "La unidad en una sola franja, 1910–2000", sub: "la descolonización arriba, la Guerra Fría abajo" });
    const pal = { dc: 'red', rs: 'dark', cw: 'blue', ink: 'ink' };
    M.SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: pal[sp.k], name: sp.name, row: sp.k === 'cw' ? 1 : sp.k === 'dc' ? -1 : 0, h: 0.08 }));
    // each label ends at its pin (right-anchored); a pin stands one step above every earlier pin of its row that its
    // label would reach over, so no stem crosses a label. CH: the strip's units per character of a label.
    const CH = 0.24, STEP = 0.46, placed = [];
    const pins = M.EVENTS.map(e => {
      const up = e.k === 'cw' ? -1 : 1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, wd = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.up === up && q.x > x - wd).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
      placed.push({ up, x, lvl });
      const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
      const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal[e.k], tone: 'hi', name: e.text }); head.userData.home = null;
      g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
      return { e, g, stem, head, hgt, up, text };
    });
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    let yr = M.TIME.from;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      yr = M.timeYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      for (const p of pins) {
        const a = smooth(p.e.y - 0.5, p.e.y + 1, yr), b = smooth(p.e.y + 0.5, p.e.y + 1.6, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
        sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
