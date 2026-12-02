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
  const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "वर्ष" }); cur.userData.home = null;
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
  const S = series.map(sr => { const g = asm(sr.key, root, { title: sr.title, sub: sr.sub }); const c = liveCurve(Bd, g, { r: 0.05, pal: sr.pal, name: sr.name }); const d = dot(g, { r: 0.11, pal: sr.pal, name: `${sr.name}, अब` }); d.userData.home = null; return { ...sr, c, d }; });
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
    const map = hexMap(root, EUM.key, { at: [ST.eu, 0, 0], width: EUM.width, graticule: 5, name: "भूमि" });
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
      bloc: { r: L('nato', 'NATO', `${M.NATO.founders} राज्यों द्वारा ${M.dateOf(M.NATO.founded)} में स्थापित`, 'red', "नाटो के सदस्य", has(bloc, 'w')),
        b: L('east', "साम्यवादी शासन", "सोवियत संघ और वे राज्य जिन पर उसका प्रभुत्व था; 1948 तक यूगोस्लाविया", 'blue', "साम्यवादी राज्य", has(bloc, 'e')),
        d: L('neutral', "तटस्थ और गुटनिरपेक्ष", "स्वीडन, फ़िनलैंड, स्विट्ज़रलैंड, आयरलैंड, ऑस्ट्रिया, तीतो का यूगोस्लाविया", 'dark', "तटस्थ या गुटनिरपेक्ष", has(bloc, 'n')) },
      war: { r: L('allies', "पश्चिमी मित्र राष्ट्र", "सिसिली 1943, नॉरमैंडी 1944, राइन 1945", 'red', "पश्चिमी मित्र राष्ट्रों द्वारा लिया गया", has(war, 'r')),
        b: L('redarmy', "लाल सेना", "बेलारूस और यूक्रेन 1944, पोलैंड, बाल्कन, बर्लिन 1945", 'blue', "लाल सेना द्वारा लिया गया", has(war, 'b')),
        d: L('partisans', "छापामार", "यूगोस्लाविया और अल्बानिया, मुख्यतः अपने ही प्रतिरोध द्वारा मुक्त", 'dark', "छापामारों द्वारा मुक्त", has(war, 'd')) },
      aid: { r: L('aid', "मार्शल सहायता, 1948–1951", `लगभग $${(M.AID_TOTAL / 1000).toFixed(1)} billion, अप्रैल 1948 से 1951 के मध्य तक`, 'red', "मार्शल योजना के प्राप्तकर्ता", t => !!aidRow[t.i], { grow: 0, lift: 1 }),
        b: L('refused', "सोवियत गुट", "मॉस्को ने योजना ठुकराने को कहा", 'blue', "मार्शल योजना ठुकराई", t => M.REFUSED.includes(t.country) || (t.country === 'Germany' && M.eastG(ll(t)))),
        d: L('spain', "फ़्रांको का स्पेन", "योजना से छोड़ा गया", 'dark', 'Spain', t => t.country === 'Spain') },
      fall: { r: L('left', "साम्यवादी शासन से बाहर, 1989–1992", "1989 में पूर्वी यूरोप, 1990–1991 में सोवियत गणराज्य", 'red', "साम्यवादी शासन या USSR को छोड़ा", has(fall, 'r')),
        b: L('still', "साम्यवादी शासन", "उसके समाप्त होने तक", 'blue', "साम्यवादी शासन", has(fall, 'b')),
        d: L('russia', 'Russia', "सोवियत संघ का उत्तराधिकारी, दिसंबर 1991 से", 'dark', "रूसी संघ", has(fall, 'd')) },
      vote: { r: L('equal', "महिलाओं का मताधिकार", "वह वर्ष जब राष्ट्रीय मताधिकार समान शर्तों पर मिला", 'red', "महिलाएँ समान रूप से मत देती हैं", has(vote, 'r')),
        b: L('partial', "एक पहला, सीमित मताधिकार", "ब्रिटेन 1918 (30 से अधिक आयु की महिलाएँ), आयरलैंड 1918, पुर्तगाल 1931", 'blue', "महिलाओं के लिए सीमित मताधिकार", has(vote, 'b')),
        d: null },
      eu: { r: L('members', "यूरोपीय समुदाय और संघ", "1952 में छह, 2013 तक अट्ठाईस", 'red', "सदस्य", has(eu, 'r')),
        b: L('brexit', "ब्रेक्ज़िट के बाद ब्रिटेन", `छोड़ने के पक्ष में मत ${M.dateOf(M.BREXIT.vote)}; छोड़ा ${M.dateOf(M.BREXIT.left)}`, 'blue', "यूरोपीय संघ छोड़ा", has(eu, 'b')),
        d: null },
    };
    // the Iron Curtain, drawn from Churchill's speech to 1950
    const cg = asm('curtain', root, { title: "लौह आवरण", sub: "बाल्टिक से एड्रियाटिक तक, चर्चिल ने मार्च 1946 में कहा" });
    const curtain = map.growRoute(cg, M.CURTAIN.pts, { pal: 'ink', tone: 'hi', r: 0.07, lift: 0.2, name: "लौह आवरण" });
    const bpin = map.pin(cg, 13.4, 52.5, { pal: 'ink', name: "बर्लिन, विभाजित", s: 1.1 });
    // 9.1: Torgau, where the armies met
    const tg = asm('torgau', root, { title: "एल्बे पर टोरगाउ", sub: "25 अप्रैल 1945: अमेरिकी और सोवियत सैनिक मिलते हैं" });
    const tpin = map.pin(tg, M.TORGAU.lon, M.TORGAU.lat, { pal: 'ink', name: "टोरगाउ", s: 1.2 });
    // 9.7: where communist rule broke
    const fg = asm('places', root, { title: "जहाँ यह टूटा", sub: "ग्दान्स्क, बर्लिन, प्राग, तिमिशोआरा, विल्नियस, मॉस्को" });
    const fpins = M.FALL_PINS.map(p => ({ p, g: map.pin(fg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.note}`, s: 1.1 }) }));
    // 9.11: the routes, a walker on each every few seconds
    const mg = asm('labour', root, { title: "श्रम-प्रवासन, 1950 के दशक–1973", sub: "तेज़ी के दौर के लिए भर्ती: तुर्क, यूगोस्लाव, इतालवी, पुर्तगाली, उत्तर अफ़्रीकी" });
    const ag = asm('asylum', root, { title: "बाल्कन मार्ग, 2015", sub: `उस वर्ष यूरोपीय संघ में पहली बार शरण माँगने वाले ${M.ASYLUM.eu.toLocaleString('en-US')}` });
    const routes = M.ROUTES.map((r, j) => ({ r, j, m: fader(map.route(r.pal === 'red' ? mg : ag, r.pts, { pal: r.pal, tone: 'mid', r: 0.08, lift: 0.08, name: r.name }), r.pal) }));
    const folk = { red: crowd(mg, 40, { pal: 'red', tone: 'mid', name: "प्रवासी श्रमिक", o: [ST.eu, 0, 0], r: 22 }), blue: crowd(ag, 14, { pal: 'blue', tone: 'mid', name: "शरण माँगने वाले", o: [ST.eu, 0, 0], r: 22 }) };
    let w = { bloc: 1 }, yb = M.BLOCS.y0, yw = M.WAR.y0, ya = M.PLAN.a, yf = M.FALL.y0, yv = M.VOTES.y0, ye = M.EUC.y0, era = 'boom';
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const on = (k, cond = () => true) => p => () => w[k] > 0.5 && cond() ? p : null;
    const KEYS = ['war', 'aid', 'fall', 'vote', 'eu', 'mig'];
    const BOARD = () => w.war > 0.5 ? M.monthOf(yw) : w.aid > 0.5 ? M.monthOf(ya) : w.fall > 0.5 ? M.monthOf(yf) : w.vote > 0.5 ? `${Math.floor(yv)}` : w.eu > 0.5 ? `${Math.floor(ye)}` : w.mig > 0.5 ? (era === 'boom' ? '1955–1973' : '2015') : `${Math.floor(yb)}`;
    const AID_LBL = [['United Kingdom', -2.5, 53], ["फ़्रांस", 2.4, 46.6], ["पश्चिम जर्मनी", 9.2, 50.2], ["इटली", 12.6, 42.8], ["नीदरलैंड", 5.4, 52.4], ["ऑस्ट्रिया", 14.6, 47.6], ["यूनान", 22, 39.6]];
    labels.push({ ...mark('', () => P(-9.5, 36.5, 0.2), 'board'), text: BOARD },
      mark('NATO', on('bloc', () => yb > 1949.4)(P(-1, 47, 0.5))), mark("वारसॉ संधि", on('bloc', () => yb > 1955.4)(P(27, 52, 0.5))), mark("सोवियत संघ", on('bloc')(P(40, 56, 0.5))),
      mark("यूगोस्लाविया", on('bloc', () => yb > 1948.5)(P(19.5, 44, 0.5))), mark("आयरन कर्टन", on('bloc', () => yb > 1947)(P(11.6, 49.3, 0.7))),
      mark("नॉरमैंडी", on('war', () => yw > M.ymd(1944, 6, 6))(P(-0.6, 49.3, 0.5))), mark("सिसिली", on('war', () => yw > M.ymd(1943, 7, 10))(P(14, 37.5, 0.5))),
      mark("टोरगाउ", on('war', () => yw > M.TORGAU.y)(P(M.TORGAU.lon, M.TORGAU.lat, 0.9).add(V(0.9, 0, 0)))), mark("बेलग्रेड", on('war', () => yw > M.ymd(1944, 10, 20))(P(20.5, 44.8, 0.5))),
      ...AID_LBL.map(([nm, lo, la]) => { const r = M.AID.find(x => x.c === nm); return { ...mark('', on('aid')(P(lo, la, 0.45))), text: () => `${nm} $${Math.round(M.aidAt(r, ya)).toLocaleString('en-US')}m` }; }),
      mark("सोवियत गुट: इनकार", on('aid')(P(27, 51, 0.4))),
      ...fpins.map(({ p }) => mark(p.name, () => w.fall > 0.5 && yf >= p.y ? P(p.lon, p.lat, 1.1) : null)),
      mark('Russia', on('fall', () => yf > M.FALL.soviet)(P(40, 56, 0.5))),
      ...[["फ़िनलैंड 1906", 1906, 26, 63], ["नॉर्वे 1913", 1913, 9, 61.5], ["जर्मनी 1918", 1918, 10.2, 51.2], ["ब्रिटेन 1918/1928", 1918, -2.5, 53], ["स्पेन 1931", 1931, -3.7, 40.2], ["फ़्रांस 1944", 1944, 2.4, 46.6], ["इटली 1945", 1945, 12.6, 42.8], ["यूनान 1952", 1952, 22, 39.6], ["स्विट्ज़रलैंड 1971", 1971, 8.2, 46.8], ["पुर्तगाल 1976", 1976, -8, 39.8]]
        .map(([nm, y, lo, la]) => mark(nm, on('vote', () => yv >= y)(P(lo, la, 0.45)))),
      ...[["छह देश, 1952", 1952, 6, 49.5], ['1973', 1973, -2, 54], ['1981', 1981, 22, 39.6], ['1986', 1986, -4.5, 40], ['1995', 1995, 18, 62], ['2004', M.ymd(2004, 5, 1), 20, 51.5], ['2007', 2007, 25, 44.5], ['2013', M.ymd(2013, 7, 1), 16, 45.2]]
        .map(([nm, y, lo, la]) => mark(nm, on('eu', () => ye >= y)(P(lo, la, 0.45)))),
      ...[["लंदन", -0.12, 51.5], ["पेरिस", 2.35, 48.85], ["कोलोन", 6.96, 50.94], ["एम्स्टर्डम", 4.9, 52.37], ["म्यूनिख", 11.58, 48.14], ["इस्तांबुल", 29, 41], ["अल्जीयर्स", 3.05, 36.75], ["अलेप्पो", 37.2, 36.2]]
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
    const map = hexMap(root, GLB.key, { at: [ST.globe, 0, 0], width: GLB.width, graticule: 15, name: "भूमि" });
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
      gbloc: { r: L('west', "संयुक्त राज्य अमेरिका और उसके सहयोगी", "नाटो, ANZUS और जापान व दक्षिण कोरिया के साथ अमेरिकी संधियाँ", 'red', "अमेरिका के सहयोगी", has(gb, 'w')),
        b: L('reds', "साम्यवादी राज्य", "सोवियत संघ, पूर्वी यूरोप, चीन, उत्तर कोरिया, वियतनाम, क्यूबा, …", 'blue', "साम्यवादी राज्य", has(gb, 'e')),
        d: L('nam', "गुटनिरपेक्ष आंदोलन", "बेलग्रेड में 1961 में स्थापित, तीतो, नेहरू, नासिर, सुकर्णो, एनक्रूमा द्वारा", 'dark', "गुटनिरपेक्ष संस्थापक", has(gb, 'n')) },
      decol: { r: L('british', "ब्रिटिश साम्राज्य", "भारत, बर्मा, मलाया, अफ़्रीका का अधिकांश भाग: सबसे बड़ा साम्राज्य", 'red', "ब्रिटिश उपनिवेश और संरक्षित राज्य", has(col, 'r')),
        b: L('french', "फ़्रांसीसी साम्राज्य", "उत्तरी और पश्चिमी अफ्रीका, इंडोचीन, मेडागास्कर", 'blue', "फ़्रांसीसी उपनिवेश और संरक्षित राज्य", has(col, 'b')),
        d: L('others', "अन्य यूरोपीय साम्राज्य", "डच, बेल्जियन, पुर्तगाली, इतालवी, स्पेनी", 'dark', "अन्य यूरोपीय उपनिवेश", has(col, 'd')) },
    };
    const pg = asm('hot', root, { title: "गर्म युद्ध और संकट", sub: "जहाँ महाशक्तियों ने विपरीत पक्षों का साथ दिया" });
    const hot = M.HOT.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}, ${Math.floor(p.a)}`, s: 1.3 }) }));
    let wg = 0, yg = M.GLOBE.y0, yd = M.DECOL.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const LBL = [["भारत 1947", 1947, 79, 22], ["इंडोनेशिया 1949", 1949, 114, -1], ["घाना 1957", 1957, -2, 7.5], ["कांगो 1960", 1960, 23, -3], ["अल्जीरिया 1962", 1962, 2.5, 28], ["केन्या 1963", 1963, 38, 0.5], ["अंगोला 1975", 1975, 17.5, -12], ["वियतनाम 1954", 1954, 106, 16], ["ज़िम्बाब्वे 1980", 1980, 29.8, -19]];
    labels.push({ ...mark('', () => P(-32, -40, 0.3), 'board'), text: () => `${Math.floor(wg > 0.5 ? yg : yd)}` },
      ...hot.map(({ p }) => mark(p.name, () => wg > 0.5 && yg >= p.a + 0.3 ? P(p.lon, p.lat, 1.2) : null)),
      mark('NATO', () => wg > 0.5 && yg > 1949.5 ? P(-100, 42, 0.5) : null), mark("सोवियत संघ", () => wg > 0.5 ? P(90, 60, 0.5) : null),
      ...LBL.map(([nm, y, lo, la]) => mark(nm, () => wg < 0.5 && yd >= y + 0.3 ? P(lo, la, 0.4) : null)),
      mark("ब्रिटेन", () => wg < 0.5 ? P(-9, 57, 0.4) : null), mark("फ़्रांस", () => wg < 0.5 ? P(-4, 44, 0.4) : null));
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
    const cityg = asm('city', root, { title: "बर्लिन", sub: "दीवार के पीछे पूर्वी बर्लिन, सामने पश्चिम बर्लिन" });
    part(cityg, box(14, 0.12, 9, 0.03), { pal: 'base', tone: 'faint', name: "शहर", pos: [X, -0.06, 0] });
    for (const [x, z, wd] of [[-5, -3.6, 0.9], [-1.4, -3.8, 1.2], [1.6, -3.5, 0.8], [4.6, -3.7, 1.1], [-4.6, 3.3, 1.0], [-1.0, 3.5, 0.8], [2.4, 3.2, 1.2], [5.2, 3.4, 0.7]]) {
      const hgt = 0.5 + 0.3 * ((x * 7 + z * 3) % 1 + 1) % 1;
      house(cityg, { name: z < 0 ? "पूर्वी बर्लिन" : "पश्चिम बर्लिन", w: wd, d: 0.7, h: hgt }).position.set(X + x, 0, z);
    }
    const gg = asm('gate', root, { title: "ब्रैंडेनबर्ग गेट", sub: "पूर्व में, दीवार के ठीक पीछे; 1961–1989 में बंद" });
    const GX = X - 3.6, GZ = -2.5;
    part(gg, box(2.4, 0.12, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: "ब्रैंडेनबर्ग गेट", pos: [GX, 0.06, GZ] });
    for (let i = 0; i < 6; i++) part(gg, cyl(0.07, 0.95, 16), { pal: 'paper', tone: 'mid', name: "ब्रैंडेनबर्ग गेट", pos: [GX - 1.0 + 0.4 * i, 0.6, GZ] });
    part(gg, box(2.5, 0.3, 0.75, 0.02), { pal: 'paper', tone: 'mid', name: "ब्रैंडेनबर्ग गेट", pos: [GX, 1.22, GZ], ex: [0, 0.4, 0] });
    part(gg, box(0.8, 0.22, 0.4, 0.02), { pal: 'dark', tone: 'mid', name: "क्वाड्रिगा", pos: [GX, 1.48, GZ], ex: [0, 0.7, 0] });
    // the Wall: concrete segments with a round pipe on top, rising in August 1961; the middle four open in November 1989
    const wg = asm('wall', root, { title: "बर्लिन की दीवार", sub: `पश्चिम बर्लिन के चारों ओर ${M.WALL.km} km, 1961–1989` });
    const segs = Array.from({ length: NS }, (_, i) => {
      const g = new THREE.Group(); wg.add(g); g.position.set(X - (NS / 2 - 0.5) * SW + i * SW, 0, 0.6);
      part(g, box(SW - 0.03, 1.2, 0.14, 0.02).translate(0, 0.6, 0), { pal: 'red', tone: 'mid', name: "दीवार (कंक्रीट, 3.6 m ऊँची)" });
      part(g, cyl(0.09, SW - 0.03, 12).rotateZ(Math.PI / 2).translate(0, 1.22, 0), { pal: 'red', tone: 'mid', name: "दीवार (कंक्रीट, 3.6 m ऊँची)" });
      g.traverse(o => { if (o.userData) o.userData.home = null; });
      return { g, i, gap: i >= NS / 2 - 2 && i < NS / 2 + 2, keep: i < 4 };
    });
    // the border strip behind it: the inner wall, the raked sand of the death strip, a watchtower
    const sg = asm('strip', root, { title: "मृत्यु-पट्टी", sub: `एक भीतरी दीवार, कंघी की गई रेत, बत्तियाँ और ${M.WALL.towers} निगरानी-मीनारें` });
    const inner = part(sg, box(NS * SW, 0.7, 0.12, 0.02).translate(0, 0.35, 0), { pal: 'dark', tone: 'mid', name: "भीतरी दीवार", pos: [X, 0, -1.4] });
    const sand = part(sg, box(NS * SW, 0.03, 1.8, 0.01), { pal: 'paper', tone: 'lo', name: "मृत्यु-पट्टी", pos: [X, 0.015, -0.4] });
    const tower = new THREE.Group(); sg.add(tower); tower.position.set(X + 2.6, 0, -0.5);
    part(tower, cyl(0.13, 1.9, 16).translate(0, 0.95, 0), { pal: 'dark', tone: 'mid', name: "एक निगरानी-मीनार" });
    part(tower, box(0.46, 0.34, 0.46, 0.02).translate(0, 2.07, 0), { pal: 'dark', tone: 'mid', name: "एक निगरानी-मीनार" });
    for (const o of [inner, sand]) o.userData.home = null; tower.traverse(o => { if (o.userData) o.userData.home = null; });
    // East Germans walking west: across the open border before 1961, through the gap after 9 November 1989
    const pg = asm('people', root, { title: "पश्चिम जाते पूर्वी जर्मन", sub: `लगभग ${M.WALL.fled} million गए, 1945–1961` });
    const folk = crowd(pg, 60, { pal: 'blue', tone: 'mid', name: "पूर्वी जर्मन", o: [X, 0, 0], r: 9 });
    let yr = M.BERLIN.y0;
    labels.push({ ...mark('', () => V(X - 6.2, 0.1, 4.1), 'board'), text: () => `${Math.floor(yr)}` },
      mark("पूर्वी बर्लिन", () => V(X + 5.6, 0.1, -2.6)), mark("पश्चिम बर्लिन", () => V(X + 5.6, 0.1, 2.4)), mark("ब्रांडेनबर्ग गेट", () => V(GX, 1.85, GZ)),
      mark("दीवार", () => yr > M.WALL.up + 0.1 ? V(X - 5.2, 1.6, 0.6) : null), mark("मृत्यु-पट्टी", () => yr > M.WALL.up + 0.4 ? V(X + 4.4, 0.6, -0.9) : null),
      mark("दीवार खुलती है", () => yr > M.WALL.open && yr < M.WALL.unity + 0.6 ? V(X, 1.7, 0.6) : null));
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
    const map = hexMap(root, BAL.key, { at: BAL.at, width: BAL.width, crop: BAL.crop, graticule: 2, name: "भूमि" }), tiles = map.tiles;
    const segs = tiles.map(t => {
      if (!M.YUGO.includes(t.country)) return null;
      const e = M.YU.find(x => x.c === t.country);
      if (!e) return [{ s: 'b', a: NEVER, b: EVER }];   // Serbia: the rump of Yugoslavia
      if (e.un) return [{ s: 'b', a: NEVER, b: e.un }, { s: 'd', a: e.un, b: e.y }, { s: 'r', a: e.y, b: EVER }];
      return [{ s: 'b', a: NEVER, b: e.y }, { s: 'r', a: e.y, b: EVER }];
    });
    const has = s => t => segs[t.i]?.some(g => g.s === s);
    const L = (key, title, sub, pal, nm, s) => map.layer(asm(key, root, { title, sub }), { pal, name: nm, where: has(s) });
    const red = L('seceded', "नए राज्य", "स्लोवेनिया, क्रोएशिया, मैसेडोनिया, बोस्निया और हर्ज़ेगोविना, मोंटेनेग्रो, कोसोवो", 'red', "यूगोस्लाविया से स्वतंत्र", 'r');
    const blue = L('yugo', "यूगोस्लाविया", "तीतो के अधीन छह गणराज्य; 1992 के बाद सर्बिया और मोंटेनेग्रो", 'blue', "यूगोस्लाविया", 'b');
    const dark = L('kosovo', "संयुक्त राष्ट्र के अधीन कोसोवो", "नाटो की बमबारी के बाद जून 1999 से; 2008 में स्वतंत्र", 'dark', "संयुक्त राष्ट्र प्रशासन", 'd');
    const pg = asm('atrocities', root, { title: "घेराबंदियाँ, नरसंहार और बमबारी", sub: `बोस्निया के युद्ध में लगभग ${M.BOSNIA.dead.toLocaleString('en-US')} मारे गए (अनुमान)` });
    const pins = M.YU_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.note}`, s: 2.2 }) }));
    let yr = M.YUGO_CLOCK.y0;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const NM = [["स्लोवेनिया", 14.8, 46.1], ["क्रोएशिया", 16.0, 45.6], ["बोस्निया", 17.8, 44.2], ["सर्बिया", 20.9, 44.0], ["मोंटेनेग्रो", 19.2, 42.8], ["कोसोवो", 20.9, 42.6], ["मैसेडोनिया", 21.7, 41.6]];
    labels.push({ ...mark('', () => P(13.8, 40.6, 0.3), 'board'), text: () => `${Math.floor(yr)}` },
      ...NM.map(([nm, lo, la]) => mark(nm, () => P(lo, la, 0.45))),
      ...pins.map(({ p }) => mark(p.name, () => yr >= p.y ? P(p.lon, p.lat, 2.0) : null)),
      mark("हंगरी", () => P(19, 46.9, 0.3)), mark("अल्बानिया", () => P(20, 40.9, 0.3)), mark("एड्रियाटिक सागर", () => P(15.5, 42.6, 0.05)));
    ups.push(s => {
      yr = M.yuYear(s.c);
      red.set(t => segU(segs[t.i], 'r', yr, 0.25)); blue.set(t => segU(segs[t.i], 'b', yr, 0.25)); dark.set(t => segU(segs[t.i], 'd', yr, 0.25));
      for (const { p, g } of pins) sc(g, smooth(p.y, p.y + 0.3, yr));
      map.flush();
    });
  }

  // ---------- 9.6 the boom and its end; 9.12 life expectancy; 9.14 births: graph paper ----------
  graph(root, asm, labels, ups, { X: ST.growth, x: [1950, 2020], y: [0, 40], unit: [0.2, 0.2], grid: [10, 5], ticks: [10, 10], yName: "हज़ार $ प्रति व्यक्ति", yearOf: M.growYear,
    series: [{ key: 'westgdp', title: "पश्चिमी यूरोप", sub: "प्रति व्यक्ति GDP, 2011 के डॉलर (मैडिसन)", pal: 'red', name: "पश्चिमी यूरोप", label: "पश्चिम", f: y => M.gdpAt('west', y) / 1000 },
      { key: 'eastgdp', title: "पूर्वी यूरोप", sub: "USSR के बिना सोवियत गुट (मैडिसन)", pal: 'blue', name: "पूर्वी यूरोप", label: "पूर्व", f: y => M.gdpAt('east', y) / 1000 }],
    marks: M.GROW_MARKS, markKey: 'turns', markTitle: "निर्णायक मोड़", markSub: "रोम की संधि, तेल संकट, थैचर, 1989, संकट", fmt: v => `$${Math.round(v * 1000).toLocaleString('en-US')}` });
  graph(root, asm, labels, ups, { X: ST.life, x: [1900, 2023], y: [0, 90], unit: [0.11, 0.09], grid: [10, 10], ticks: [20, 20], yName: 'years', yearOf: M.lifeYear,
    series: [{ key: 'francelife', title: "फ़्रांस", sub: "जन्म के समय जीवन प्रत्याशा", pal: 'red', name: "फ़्रांस", label: "फ़्रांस", f: y => M.lifeAt('fr', y) },
      { key: 'russialife', title: 'Russia', sub: "सोवियत संघ का मुख्य क्षेत्र, फिर रूसी संघ", pal: 'blue', name: 'Russia', label: 'Russia', f: y => M.lifeAt('ru', y) }],
    marks: M.MED.map(([y, s]) => [y, s]), markKey: 'medicine', markTitle: "चिकित्सा", markSub: "पेनिसिलिन, NHS, गोली, IVF, क्लोनिंग, जीनोम", fmt: v => v.toFixed(0) });
  {
    const Bd = graph(root, asm, labels, ups, { X: ST.births, x: [1950, 2023], y: [0, 3.2], unit: [0.18, 2.6], grid: [10, 0.5], ticks: [10, 1], yName: 'children', yearOf: M.birthYear,
      series: [{ key: 'frbirths', title: "फ़्रांस", sub: "1939 से परिवार भत्ते", pal: 'red', name: "फ़्रांस", label: "फ़्रांस", f: y => M.tfrAt('fr', y) },
        { key: 'itbirths', title: "इटली", sub: "दुनिया की सबसे निम्न जन्म दरों में से", pal: 'blue', name: "इटली", label: "इटली", f: y => M.tfrAt('it', y) },
        { key: 'debirths', title: 'Germany', sub: "1970 से प्रतिस्थापन स्तर से नीचे", pal: 'dark', name: 'Germany', label: 'Germany', f: y => M.tfrAt('de', y) }],
      fmt: v => v.toFixed(2) });
    const rg = asm('replace', root, { title: "प्रतिस्थापन", sub: `प्रति महिला लगभग ${M.REPLACE} बच्चे जनसंख्या को स्थिर रखते हैं` });
    const a = Bd.P(1950, M.REPLACE, 0.02), b = Bd.P(2023, M.REPLACE, 0.02);
    part(rg, box(b.x - a.x, 0.03, 0.03, 0.005), { pal: 'dark', tone: 'mid', name: "प्रतिस्थापन स्तर", pos: [(a.x + b.x) / 2, a.y, a.z] });
    labels.push(mark(`replacement ${M.REPLACE}`, () => Bd.P(2008, M.REPLACE + 0.12, 0.05), 'tick'));
  }

  // ---------- 9.13 the technologies of connection; 9.15 the unit on one strip ----------
  strip(root, asm, labels, ups, { X: ST.tech, ...M.TECH, events: M.TECH_EVENTS, spans: [{ a: 1945, b: 1991, k: 'us', name: "अमेरिकी युग" }, { a: 1990, b: 2020, k: 'tc', name: "इंटरनेट" }],
    pal: { tc: 'red', us: 'dark', gr: 'blue' }, below: k => k === 'gr', key: 'connect', title: "संपर्क, 1920–2020", sub: "रेडियो, टेलीविज़न, उपग्रह, वेब, फ़ोन; और आलोचक", yearOf: M.techYear });
  strip(root, asm, labels, ups, { X: ST.time, ...M.TIME, events: M.EVENTS, spans: M.SPANS,
    pal: { cw: 'blue', eu: 'red', so: 'dark', ink: 'ink' }, below: k => k === 'cw', key: 'timeline', title: "एक पट्टी पर इकाई, 1910–2030", sub: "नया यूरोप और समाज ऊपर, शीत युद्ध नीचे", yearOf: M.timeYear });

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
