// The figure for Cities and urban land use: one scene per topic along +x, the camera flying between them page by page.
// Colour code (as history/maps.js: red what the page is about, blue the second quantity, dark a third, paper the rest).
//   cover  a city (hypothetical) built out with the world's urban share, 1950–2050: red the CBD, blue the rail lines
//   6.1    red the first urban hearths, each rising at its date; blue the rivers they stood on
//   6.2    red each region raised to its urban share (2018); blue the ten largest cities, 2018 growing to 2030
//   6.3    red the world cities of GaWC 2020, taller by tier; blue the flows between the top ones
//   6.4    red the ten largest US metros (2020 Census); blue the rank-size rule; Christaller's lattice: red the city and its
//          range, blue the towns, paper the villages
//   6.5    seven city models held in turn: red commerce (CBD, spine, edge cities), blue the wealthiest housing, dark industry,
//          disamenity and squatter land
//   6.6    bid rent: red commercial, blue residential, dark agriculture, on the transect and on the graph behind it
//   6.7    red the rail line and its trains; blue the water and sewer mains under the streets
//   6.8    the same households sprawled and compact: red the mixed-use blocks and the transit stop, blue the greenbelt
//   6.9    red Detroit's census counts, blue Houston's
//   6.10   red the redline round the D-graded blocks; dark the decayed houses; blue the renovated ones and the rent
//   6.11   a brownfield: dark the factory and its contaminated soil, red the new buildings, blue the park
// Every scene's loop closes on its run (model.js), and things fade at the ends, so no loop jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, house, factory } from '../maps.js';
import { MAPS } from '../geo.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { cover: 0, hearth: 60, urban: 110, global: 160, size: 210, models: 250, density: 280, infra: 310, sustain: 340, data: 370, change: 400, brown: 430 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const scY = (o, s) => { o.scale.y = Math.max(s, 1e-3); o.visible = s > 1e-3; };
const up = g => (g.translate(0, 0.5, 0), g);   // a unit solid standing on y = 0, scaled up by scale.y
const Y = y => `${Math.floor(y)}`;
const mil = v => `${v.toFixed(1)} million`;

// the world map as paper relief, cropped to the inhabited latitudes; 40 units for the whole 360° (as world/globalization)
const CROP = [-130, 156, -45, 64.5];
const worldMap = (parent, X) => hexMap(parent, 'world', { at: [X, 0, 0], width: 40, crop: CROP, graticule: 15, name: "भूमि" });
// where (lon, lat) falls on a scene's world map, for the pages' cameras (hexMap's own projection)
export function mapAt(scene, lon, lat) {
  const m = MAPS.world, cosR = Math.cos(m.ref * Math.PI / 180), k = 40 / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[scene] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}

// a zone of a city model: an annular sector (or several), a full ring or a disc, extruded h high from the board.
// Shapes are drawn in the xy plane and laid flat, so shape y is world −z (north, away from the reader).
function zoneGeo(z) {
  const shapes = [], ang = a => a * Math.PI / 180;
  const sector = ([r0, r1, a0, a1]) => {
    const s = new THREE.Shape();
    s.absarc(0, 0, r1, ang(a0), ang(a1), false);
    if (r0 > 0) s.absarc(0, 0, r0, ang(a1), ang(a0), true); else s.lineTo(0, 0);
    s.closePath(); shapes.push(s);
  };
  if (z.disc) { const [cx, cz, r] = z.disc, s = new THREE.Shape(); s.absarc(cx, -cz, r, 0, TAU, false); shapes.push(s); }
  else if (z.ring) {
    const [r0, r1] = z.ring, s = new THREE.Shape(); s.absarc(0, 0, r1, 0, TAU, false);
    if (r0 > 0) { const h = new THREE.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h); }
    shapes.push(s);
  } else for (const q of (Array.isArray(z.sector[0]) ? z.sector : [z.sector])) sector(q);
  const g = new THREE.ExtrudeGeometry(shapes, { depth: z.h, bevelEnabled: false, curveSegments: 48 });
  g.rotateX(-Math.PI / 2);
  return g;
}
// a zone's label point (board coordinates): rings on a diagonal toward the reader, sectors mid-way, discs at their centre
function zoneAt(z) {
  if (z.disc) return [z.disc[0], z.disc[1]];
  if (z.ring) { const big = !z.ring[0] && z.ring[1] > 1.2, r = z.ring[0] ? (z.ring[0] + z.ring[1]) / 2 : big ? z.ring[1] * 0.85 : 0, a = big ? 2.4 : -0.75; return [r * Math.cos(a), -r * Math.sin(a)]; }
  const q = Array.isArray(z.sector[0]) ? z.sector[0] : z.sector, r = (q[0] + q[1]) / 2, a = (q[2] + q[3]) / 2 * Math.PI / 180;
  return [r * Math.cos(a), -r * Math.sin(a)];
}

// a flat ring (a range, a ripple) whose opacity is set per frame
function ripple(parent, pal, name, r = 1, t = 0.04) {
  const m = part(parent, new THREE.TorusGeometry(r, t, 6, 64).rotateX(Math.PI / 2), { pal, tone: 'mid', name, mat: shadeMat(pal, { opacity: 0.999 }) });
  m.userData.home = null; return m;
}
const fade = (m, o) => { m.material.uniforms.uOpacity.value = o; if (o < 0.02) m.visible = false; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: a city built out with the world's urban share, 1950–2050 ----------
  {
    const X = ST.cover, C = M.CITY, half = (C.n - 1) / 2;
    const cg = asm('city', root, { title: "शहर", sub: "विश्व के शहरी हिस्से के अनुसार बने खंड (काल्पनिक नगर)" });
    const kg = asm('cbd', root, { title: "केंद्रीय व्यावसायिक ज़िला", sub: "सबसे ऊँचे, सबसे घने खंड, जहाँ भूमि सबसे महँगी है" });
    const tg = asm('transit', root, { title: "रेल लाइनें", sub: "केंद्र पर एक-दूसरे को काटती दो लाइनें" });
    part(cg, box(C.n * C.step + 0.8, 0.1, C.n * C.step + 0.8, 0.03), { pal: 'board', tone: 'faint', name: "ज़मीन", pos: [X, -0.05, 0] });
    const geo = up(box(0.74, 1, 0.74, 0.02)), blocks = [];
    for (let i = 0; i < C.n; i++) for (let j = 0; j < C.n; j++) {
      const x = (i - half) * C.step, z = (j - half) * C.step;
      if (i === half || j === half) continue;   // the rail lines run along the middle row and column
      const d = Math.hypot(x, z), cbd = d < C.cbd;
      const m = part(cbd ? kg : cg, geo, { pal: cbd ? 'red' : 'paper', tone: 'mid', name: cbd ? "CBD के दफ़्तर टावर" : "नगर खंड", pos: [X + x, 0, z], ex: [x * 0.15, 0, z * 0.15] });
      blocks.push({ m, d });
    }
    const L = C.n * C.step / 2;
    for (const dir of [0, 1]) {
      const r = rod(tg, { r: 0.06, pal: 'blue', tone: 'mid', name: dir ? "उत्तर–दक्षिण लाइन" : "पूर्व–पश्चिम लाइन" });
      setRod(r, dir ? V(X, 0.06, -L) : V(X - L, 0.06, 0), dir ? V(X, 0.06, L) : V(X + L, 0.06, 0));
    }
    const trains = [];
    for (let k = 0; k < M.TRAINS * 2; k++) {
      const m = part(tg, box(0.7, 0.22, 0.24, 0.04), { pal: 'blue', tone: 'hi', name: "रेल" }); m.userData.home = null;
      trains.push({ m, dir: k % 2, ph: Math.floor(k / 2) / M.TRAINS });
    }
    let year = M.COVER.from, e = 0;
    labels.push(mark('', () => e > 0.3 ? V(X - L + 0.4, 0.1, L + 1.1) : null, 'board', () => `${Y(year)}: विश्व शहरी का ${Math.round(M.at(M.WORLD, year))}%`),
      mark('CBD', () => V(X + 1.6, M.blockH(1.5) + 0.4, -1.4)));
    ups.push(s => {
      const u = M.runU(s.c); year = M.coverYear(s.c); e = ends(u);
      const R = M.builtR(M.at(M.WORLD, year));
      for (const b of blocks) scY(b.m, M.blockH(b.d) * smooth(R, R - 0.8, b.d) * e);
      for (const t of trains) {
        const v = frac(s.c / M.RUN * 2 + t.ph), p = -L + 0.5 + (2 * L - 1) * v, k = Math.sin(Math.PI * v) ** 0.3 * e;
        t.m.position.set(X + (t.dir ? 0.16 : p), 0.17, t.dir ? p : 0.16); t.m.rotation.y = t.dir ? Math.PI / 2 : 0; sc(t.m, k);
      }
    });
  }

  // ---------- 6.1 the first urban hearths, on their rivers ----------
  {
    const X = ST.hearth, map = worldMap(root, X);
    const rg = asm('rivers', root, { title: "नदियाँ", sub: "दजला, फ़रात, नील, सिंधु, ह्वांग हो" });
    const rivers = M.RIVERS.map(r => map.growRoute(rg, r.pts, { pal: 'blue', r: 0.07, lift: 0.04, name: `${r.name}` }));
    const hg = asm('hearths', root, { title: "पहले शहरी उद्गम क्षेत्र", sub: "मेसोपोटामिया, नील, सिंधु, ह्वांग हो, मेसोअमेरिका, पेरू" });
    const pins = M.HEARTHS.map(h => ({ h, g: map.pin(hg, h.lon, h.lat, { pal: 'red', name: `${h.city}, ${h.name}: लगभग ${M.bce(h.y)}`, s: 2.2 }) }));
    let y = M.HEARTH.from, e = 0;
    const OFF = { meso: [1.6, -0.5], nile: [-2.4, 0.3], indus: [0.6, 0.8], peru: [2.2, 0], huang: [0.4, -1.0], olmec: [-2.6, -0.4] };
    labels.push(mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => M.bce(y)),
      ...pins.map(p => mark(`${p.h.name}<br>${p.h.city}, लगभग ${M.bce(p.h.y)}`, () => e > 0.3 && y >= p.h.y ? map.P(p.h.lon, p.h.lat, 1.0).add(V(OFF[p.h.key][0], 0, OFF[p.h.key][1])) : null)));
    ups.push(s => {
      const u = M.runU(s.c); y = M.hearthYear(s.c); e = ends(u);
      const r = smooth(0.0, 0.08, u) * (1 - smooth(0.95, 1, u));
      rivers.forEach(rv => rv.set(r));
      for (const p of pins) sc(p.g, e * smooth(p.h.y, p.h.y + 120, y));
    });
  }

  // ---------- 6.2 urbanization by region (2018) and the largest cities, 2018 → 2030 ----------
  {
    const X = ST.urban, map = worldMap(root, X), LIFT = 2.4;
    const L = map.layer(asm('urbanshare', root, { title: "प्रदेश के अनुसार शहरी हिस्सा, 2018", sub: "ऊँचाई: शहरी क्षेत्रों में लोगों का हिस्सा (UN WUP 2018)" }), { pal: 'red', name: "प्रदेश का शहरी हिस्सा", lift: LIFT, grow: 0 });
    const mg = asm('megacities', root, { title: "दस सबसे बड़े नगर", sub: "नगरीय समूह, 2018 और अनुमानित 2030 (UN WUP 2018)" });
    const geo = up(cyl(0.22, 1, 20));
    const cols = M.MEGA.map(c => { const m = part(mg, geo, { pal: 'blue', tone: 'mid', name: `${c.name}` }); m.userData.home = null; const t = map.near(c.lon, c.lat); return { c, m, share: M.regionU(M.regionOf(t.country)), at: map.P(c.lon, c.lat) }; });
    const SPOT = { na: [-100, 46], la: [-58, -12], eu: [22, 54], oc: [134, -24], as: [92, 42], af: [20, 6] };
    let y = 2018, k = 0, rise = 0;
    labels.push(mark('', () => k > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => `${Y(y)}${y > 2018.5 ? ' (projected)' : ''}`),
      ...M.REGIONS.map(r => mark(`${r.name} ${r.u}%`, () => k > 0.5 ? map.P(...SPOT[r.key], LIFT * r.u / 100 + 0.5) : null)),
      ...cols.slice(0, 3).map((q, i) => mark('', () => k > 0.5 && rise > 0.5 ? q.at.clone().add(V([1.2, -1.6, 1.6][i], LIFT * q.share / 100 + 0.25 * M.megaAt(q.c, y) * k * rise + 0.3, [-0.4, 0, 0.5][i])) : null, 'tick', () => `${q.c.name} ${M.megaAt(q.c, y).toFixed(1)} M`)));
    ups.push(s => {
      k = M.urbanRise(s.c); y = M.urbanYear(s.c);
      L.set(t => k * M.regionU(M.regionOf(t.country)) / 100);
      rise = smooth(0.2, 0.45, M.runU(s.c));
      for (const q of cols) { q.m.position.set(q.at.x, q.at.y + LIFT * q.share / 100 * k, q.at.z); scY(q.m, 0.25 * M.megaAt(q.c, y) * rise * k); }
      map.flush();
    });
  }

  // ---------- 6.3 world cities: GaWC 2020 tiers and the flows between the top ones ----------
  {
    const X = ST.global, map = worldMap(root, X);
    const ag = asm('alpha', root, { title: "विश्व नगर (GaWC 2020)", sub: "Alpha++, Alpha+ और Alpha: जितना ऊँचा, उतना अधिक जुड़ा" });
    const geo = up(cyl(0.12, 1, 16)), head = new THREE.SphereGeometry(0.24, 16, 12);
    const at = Object.fromEntries(M.WORLD_CITIES.map(c => [c.name, map.P(c.lon, c.lat)]));
    const posts = M.WORLD_CITIES.map(c => {
      const g = new THREE.Group(); g.position.copy(at[c.name]); ag.add(g);
      part(g, geo, { pal: c.tier === 'Alpha' ? 'dark' : 'red', tone: 'mid', name: `${c.name}: ${c.tier}` }).scale.y = M.TIER_H[c.tier];
      part(g, head, { pal: c.tier === 'Alpha' ? 'dark' : 'red', tone: 'hi', name: `${c.name}: ${c.tier}`, pos: [0, M.TIER_H[c.tier], 0] });
      return { c, g };
    });
    const fg = asm('links', root, { title: "विश्व नगरों के बीच प्रवाह", sub: "धन, लोग, सूचना" });
    const lanes = M.FLOWS.map(([a, b]) => {
      const A = M.WORLD_CITIES.find(c => c.name === a), B = M.WORLD_CITIES.find(c => c.name === b);
      const r = map.route(fg, [[A.lon, A.lat], [(A.lon + B.lon) / 2, (A.lat + B.lat) / 2], [B.lon, B.lat]], { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.4, arc: 0.12, name: `${a} – ${b}` });
      const dots = Array.from({ length: M.PULSES }, () => { const m = part(fg, new THREE.SphereGeometry(0.16, 12, 8), { pal: 'blue', tone: 'hi', name: `प्रवाह, ${a} – ${b}` }); m.userData.home = null; return m; });
      return { r, dots };
    });
    let e = 0;
    // label offsets in M.WORLD_CITIES order (London, New York, Hong Kong, Singapore, Shanghai, Beijing, Dubai, Paris, Tokyo): by index, as the names are translated
    const OFF = [[-1.4, -0.8], [-1.6, -0.6], [1.4, 0.5], [-1.2, 0.8], [1.6, -0.2], [0, -1.0], [-0.8, 0.9], [-1.3, 0.5], [1.3, 0]], off = c => OFF[M.WORLD_CITIES.indexOf(c)];
    labels.push(...M.WORLD_CITIES.filter(c => c.tier !== 'Alpha').map(c => mark(c.name, () => e > 0.3 ? at[c.name].clone().add(V(off(c)[0], M.TIER_H[c.tier] + 0.3, off(c)[1])) : null)),
      mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => `GaWC ${M.GAWC.year}: ${M.GAWC.cities} नगर क्रमित`));
    ups.push(s => {
      const u = M.runU(s.c); e = ends(u);
      for (const p of posts) sc(p.g, e * smooth(0.02 + 0.1 * M.TIERS.indexOf(p.c.tier), 0.1 + 0.1 * M.TIERS.indexOf(p.c.tier), u));
      lanes.forEach(({ r, dots }, i) => { r.visible = e > 0.05; dots.forEach((d, j) => { const v = frac(M.PULSE_N * s.c / M.RUN + j / M.PULSES + i * 0.13); d.position.copy(r.at(i % 2 ? 1 - v : v)); sc(d, e * Math.sin(Math.PI * v) ** 0.4); }); });
    });
  }

  // ---------- 6.4 rank-size (US metros, 2020) on graph paper; Christaller's lattice beside it ----------
  {
    const X = ST.size, B = graphBoard(root, { at: [X - 11.6, 0, 0], x: [0, 10.8], y: [0, 22], unit: [0.9, 0.3], grid: [1, 2], ticks: [1, 4] });
    const rg = asm('ranksize', root, { title: "दस सबसे बड़े अमेरिकी महानगरीय क्षेत्र", sub: "जनसंख्या, 2020 की जनगणना (मिलियन में)" });
    const br = bars(B, rg, M.MSA.length, { pal: 'red', name: "महानगरीय जनसंख्या", depth: 0.16, opacity: 1 });
    const pg = asm('predicted', root, { title: "रैंक-आकार नियम", sub: "n-वें नगर के लोग सबसे बड़े के 1/n होते हैं" });
    curve(B, pg, M.rankSize, 1, 10.5, { pal: 'blue', r: 0.045, name: "रैंक-आकार अनुमान", lift: 0.2 });
    const pdots = M.MSA.map((_, i) => { const d = dot(pg, { r: 0.11, pal: 'blue', name: `रैंक ${i + 1}: अनुमानित` }); putAt(B, d, i + 1, M.rankSize(i + 1), 0.22); return d; });
    let ry = 0;
    labels.push(...B.tickLabels({ xName: 'rank', yName: 'millions', skipX: [0] }),
      ...M.MSA.slice(0, 3).map(([n, p], i) => mark(n, () => ry > (i + 0.6) / 10 ? B.P(i + 1, p + 1.6, 0.2).add(V(i ? 0.1 : 0.5, 0, 0)) : null, 'tick')),
      mark("न्यूयॉर्क का 1/<i>n</i>", () => B.P(6.2, 7.2, 0.2), "vec blue"));
    // Christaller's hexagons on a board standing up, tilted back to face the camera
    const cg = new THREE.Group(); cg.position.set(X + 5.8, 3.2, -0.6); cg.rotation.x = 1.05; root.add(cg);
    const CH = M.CHRIST, hexPts = (cx, cz, r, a0) => Array.from({ length: 6 }, (_, k) => [cx + r * Math.cos(a0 + k * Math.PI / 3), cz + r * Math.sin(a0 + k * Math.PI / 3)]);
    part(cg, box(10.4, 0.08, 10.0, 0.03), { pal: 'board', tone: 'faint', name: "मैदान (एकसमान, समान रूप से बसा)", pos: [0, -0.04, 0] });
    const kg = asm('christaller', cg, { title: "केंद्रीय स्थान सिद्धांत", sub: "वाल्टर क्रिस्टालर, 1933: एक नगर, कस्बे और गाँव" });
    const towns = hexPts(0, 0, CH.hexR, 0), centers = [[0, 0], ...towns];
    // the villages: the corners of every town-order hexagon (each shared by three), a few beyond the city's hexagon
    const vil = new Map();
    for (const [cx, cz] of centers) for (const [x, z] of hexPts(cx, cz, CH.townR, Math.PI / 6)) vil.set(`${x.toFixed(2)},${z.toFixed(2)}`, [x, z]);
    const seg = [], ring = (pts, y) => pts.forEach((p, k) => { const q = pts[(k + 1) % 6]; seg.push(p[0], y, p[1], q[0], y, q[1]); });
    for (const [cx, cz] of centers) ring(hexPts(cx, cz, CH.townR, Math.PI / 6), 0.01);
    lines(cg, seg, COLOR.lo);
    // the city's own market area: lower-order places sit at the corners of a higher-order hexagon (k = 3)
    const big = hexPts(0, 0, CH.hexR, 0);
    big.forEach((p, k) => { const q = big[(k + 1) % 6]; setRod(rod(kg, { r: 0.05, pal: 'red', tone: 'hi', name: "नगर का बाज़ार क्षेत्र" }), V(p[0], 0.05, p[1]), V(q[0], 0.05, q[1])); });
    part(kg, up(cyl(0.38, 1, 24)), { pal: 'red', tone: 'mid', name: "नगर (उच्च क्रम: अस्पताल, स्टेडियम, डिपार्टमेंट स्टोर)", ex: [0, 0.6, 0] }).scale.y = 1.6;
    towns.forEach(([x, z]) => { const m = part(kg, up(cyl(0.24, 1, 20)), { pal: 'blue', tone: 'mid', name: "कस्बा (मध्यम क्रम: सुपरमार्केट, उच्च विद्यालय)", pos: [x, 0, z], ex: [0, 0.4, 0] }); m.scale.y = 0.85; });
    for (const [x, z] of vil.values()) { const m = part(kg, up(cyl(0.13, 1, 14)), { pal: 'paper', tone: 'mid', name: "गाँव (निम्न क्रम: पेट्रोल पंप, किराना दुकान)", pos: [x, 0, z], ex: [0, 0.2, 0] }); m.scale.y = 0.35; }
    const ag = asm('range', cg, { title: "परास और देहली", sub: "लोग कितनी दूर जाएँगे; खुले रहने के लिए कितने चाहिए" });
    const rings = [ripple(ag, 'red', "नगर की परास, फैलती हुई", 1, 0.06), ripple(ag, 'blue', "एक कस्बे की परास, फैलती हुई", 1, 0.045)];
    const W = v => (cg.updateMatrixWorld(true), cg.localToWorld(v));
    labels.push(mark('city', () => W(V(0.5, 1.9, -0.4))), mark('town', () => W(V(towns[0][0] + 0.4, 1.2, towns[0][1] - 0.3))), mark('village', () => { const v = [...vil.values()][0]; return W(V(v[0] + 0.3, 0.7, v[1] - 0.2)); }),
      mark("बाज़ार क्षेत्र", () => W(V(big[4][0] + 0.3, 0.3, big[4][1] + 0.9)), "vec red"));
    ups.push(s => {
      const u = M.runU(s.c); ry = M.rankYear(s.c);
      br.set(M.MSA.map(([, p], i) => [i + 1 - 0.32, i + 1 + 0.32, p * smooth(i / 10, (i + 1) / 10, ry)]));
      pdots.forEach((d, i) => sc(d, smooth(i / 10, (i + 1) / 10, ry)));
      const v = M.rangeU(s.c), e = ends(u, 0.03);
      rings[0].position.set(0, 0.08, 0); sc(rings[0], 0.4 + (CH.hexR * 1.1 - 0.4) * v); fade(rings[0], e * (1 - v));
      const w = frac(v + 0.5); rings[1].position.set(towns[0][0], 0.08, towns[0][1]); sc(rings[1], (0.25 + CH.townR * 1.15 * w)); fade(rings[1], e * (1 - w));
    });
  }

  // ---------- 6.5 the internal structure of cities: seven models, each risen in turn ----------
  {
    const X = ST.models, R = 5;
    const bg = asm('board', root, { title: "बोर्ड", sub: "एक नगर, उसके सात मॉडल" });
    part(bg, cyl(R + 0.35, 0.08, 72), { pal: 'board', tone: 'faint', name: "बोर्ड", pos: [X, -0.04, 0] });
    const models = M.MODELS.map(md => {
      const a = asm(md.key, root, { title: md.name, sub: md.who });
      const g = new THREE.Group(); g.position.set(X, 0, 0); a.add(g);
      md.zones.forEach((z, k) => part(g, zoneGeo(z), { pal: z.pal, tone: 'mid', name: z.name, ex: [0, 0.35 * k, 0] }));
      const seen = new Set(), lab = md.zones.filter(z => !seen.has(z.short) && seen.add(z.short));
      return { md, g, lab };
    });
    let cur = 0, e = 0;
    for (const [k, { md, lab }] of models.entries())
      for (const z of lab) { const [x, zz] = zoneAt(z); labels.push(mark(z.short, () => cur === k && e > 0.6 ? V(X + x, z.h + 0.15, zz) : null, z.pal === 'red' ? "vec red" : z.pal === 'blue' ? "vec blue" : 'mark')); }
    labels.push(mark('', () => V(X - R, 0.1, R + 1.2), 'board', () => `${M.MODELS[cur].name} · ${M.MODELS[cur].who}`));
    ups.push(s => {
      const { k, u } = M.modelAt(s.c); cur = k; e = smooth(0, 0.14, u) * (1 - smooth(0.88, 1, u));
      models.forEach((m, j) => scY(m.g, j === k ? e : 0));
    });
  }

  // ---------- 6.6 density and bid rent: a transect from the CBD with the bid-rent lines behind it ----------
  {
    const X = ST.density, S = 1.45, x0 = X - M.TRANSECT * S / 2, D = d => x0 + d * S;
    const B = graphBoard(root, { at: [x0, 0.5, -2.6], x: [0, M.TRANSECT], y: [0, 100], unit: [S, 0.05], grid: [1, 10], ticks: [1, 20] });
    const bg = asm('bidrent', root, { title: "बोली-किराया रेखाएँ", sub: "हर उपयोग हर दूरी पर भूमि के लिए क्या देगा (काल्पनिक)" });
    const PAL = { com: 'red', res: 'blue', ag: 'dark' };
    for (const r of M.BID) curve(B, bg, d => M.bid(r.key, d), 0, Math.min(r.a / r.b, M.TRANSECT), { pal: PAL[r.key], r: 0.045, name: `बोली-किराया: ${r.name}` });
    for (const d of [M.D_CR, M.D_RA]) setRod(rod(bg, { r: 0.018, pal: 'dark', tone: 'lo', name: "जहाँ सबसे ऊँची बोली वाला बदलता है" }), V(D(d), 0.5, -2.5), V(D(d), 0.5 + M.topBid(d) * 0.05, -2.5));
    part(root, box(M.TRANSECT * S + 0.4, 0.08, 2.6, 0.03), { pal: 'board', tone: 'faint', name: "अनुप्रस्थ काट", pos: [X, -0.04, 0.4] });
    const cg = asm('commercial', root, { title: "व्यावसायिक", sub: "दफ़्तर और दुकानें केंद्र के पास सबसे ऊँची बोली लगाते हैं" });
    [[0.25, 3.4], [0.7, 2.9], [1.15, 2.3], [1.55, 1.8]].forEach(([d, h], i) => part(cg, up(box(0.5, 1, 0.9, 0.02)), { pal: 'red', tone: 'mid', name: "दफ़्तर टावर", pos: [D(d), 0, 0.4 + (i % 2 ? 0.45 : -0.3)], ex: [0, 0.4, 0] }).scale.y = h);
    const rg = asm('residential', root, { title: "आवासीय", sub: "उच्च, फिर मध्यम, फिर निम्न घनत्व" });
    [[2.0, 1.5], [2.35, 1.25], [2.68, 1.0]].forEach(([d, h], i) => part(rg, up(box(0.36, 1, 0.8, 0.02)), { pal: 'blue', tone: 'mid', name: "अपार्टमेंट टावर (उच्च घनत्व)", pos: [D(d), 0, 0.4 + (i % 2 ? 0.4 : -0.3)], ex: [0, 0.4, 0] }).scale.y = h);
    for (let d = 2.95; d < 4.05; d += 0.27) for (const z of [-0.2, 0.9]) part(rg, up(box(0.34, 1, 0.5, 0.02)), { pal: 'blue', tone: 'mid', name: "पंक्ति मकान (मध्यम घनत्व)", pos: [D(d), 0, z], ex: [0, 0.3, 0] }).scale.y = 0.42;
    for (let d = 4.3; d < M.D_RA - 0.2; d += 0.55) for (const z of [-0.25, 1.05]) { const h = house(rg, { pal: 'blue', roof: 'blue', name: "अपने भूखंड पर अलग मकान (निम्न घनत्व)", w: 0.36, d: 0.3, h: 0.22 }); h.position.set(D(d), 0, z); }
    const fg = asm('farm', root, { title: "कृषि", sub: "सबसे सस्ती भूमि, नगर के किनारे के आगे" });
    for (let d = M.D_RA + 0.2; d < M.TRANSECT - 0.2; d += 0.75) part(fg, box(0.95, 0.06, 2.1, 0.02), { pal: Math.round(d * 4) % 2 ? 'dark' : 'base', tone: 'lo', name: "क्षेत्र", pos: [D(d + 0.32), 0.03, 0.4] });
    const prg = asm('probe', root, { title: "भूमि का एक भूखंड", sub: "उसे बेचा जाता है जो उसके लिए सबसे अधिक बोली लगाए" });
    const pin = dot(prg, { r: 0.14, pal: 'ink', name: "यहाँ की सबसे ऊँची बोली" }); pin.userData.home = null;
    const stem = rod(prg, { r: 0.05, pal: 'ink', tone: 'hi', name: "भूखंड" });
    let d = 0;
    labels.push(...B.tickLabels({ xName: "केंद्र से km", yName: 'rent', skipY: [100] }),
      mark('commercial', () => B.P(0.55, 92, 0.1), "vec red"), mark('residential', () => B.P(3.3, 25, 0.1), "vec blue"), mark('agriculture', () => B.P(7.6, 11, 0.1), 'tick'),
      mark('high', () => V(D(2.3), 1.9, 0.4), 'tick'), mark('medium', () => V(D(3.5), 0.9, 0.4), 'tick'), mark('low', () => V(D(5.0), 0.8, 0.4), 'tick'));
    ups.push(s => {
      d = M.probeD(s.c);
      putAt(B, pin, d, M.topBid(d), 0.12); setRod(stem, V(D(d), 0, 2.0), V(D(d), 0.9, 2.0));
    });
  }

  // ---------- 6.7 infrastructure: a rail line above the streets, water and sewer mains under them ----------
  {
    const X = ST.infra, W = 12, Dp = 9;
    const sg = asm('streets', root, { title: "सड़कें और बेल्टवे", sub: "सड़कों का जाल और एक वलय मार्ग" });
    part(sg, box(W, 0.1, Dp, 0.03), { pal: 'board', tone: 'faint', name: "ज़मीन (मुख्य लाइनें दिखाने के लिए कटी हुई)", pos: [X, -0.05, 0], mat: shadeMat('board', { opacity: 0.55 }) });
    const seg = []; for (let x = -W / 2 + 1; x < W / 2; x += 1) seg.push(X + x, 0.006, -Dp / 2, X + x, 0.006, Dp / 2); for (let z = -Dp / 2 + 1; z < Dp / 2; z += 1) seg.push(X - W / 2, 0.006, z, X + W / 2, 0.006, z);
    lines(sg, seg, COLOR.faint);
    part(sg, new THREE.TorusGeometry(3.9, 0.09, 8, 96).rotateX(Math.PI / 2).scale(1.35, 1, 1), { pal: 'dark', tone: 'mid', name: "बेल्टवे", pos: [X, 0.08, 0] });
    const rg = asm('rail', root, { title: "रेल लाइन", sub: "हर कुछ खंडों पर स्टेशन" });
    setRod(rod(rg, { r: 0.07, pal: 'red', tone: 'mid', name: "पटरी" }), V(X - W / 2, 0.08, 0), V(X + W / 2, 0.08, 0));
    const stx = Array.from({ length: M.INFRA.stations }, (_, i) => -4.4 + 2.2 * i);
    stx.forEach(x => part(rg, up(cyl(0.32, 1, 20)), { pal: 'red', tone: 'mid', name: "स्टेशन", pos: [X + x, 0, 0.55], ex: [0, 0.3, 0] }).scale.y = 0.18);
    const trains = Array.from({ length: M.INFRA.trains }, () => { const m = part(rg, box(1.2, 0.26, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "रेल" }); m.userData.home = null; return m; });
    // buildings: taller nearer a station (development follows the line)
    const bgp = asm('buildings', root, { title: "इमारतें", sub: "स्टेशनों के पास ज़्यादा ऊँची" }), geo = up(box(0.6, 1, 0.6, 0.02));
    for (let x = -W / 2 + 1.5; x < W / 2 - 0.6; x += 1) for (let z = -Dp / 2 + 1.5; z < Dp / 2 - 0.6; z += 1) {
      if (Math.abs(z) < 0.6) continue;
      const near = Math.min(...stx.map(q => Math.hypot(x - q, z))), m = part(bgp, geo, { pal: 'paper', tone: 'mid', name: "भवन", pos: [X + x, 0, z], ex: [0, 0.3, 0] });
      m.scale.y = 0.25 + 1.8 * Math.exp(-near / 1.3);
    }
    // the mains under the ground: a trunk along z, branches along x; packets of water flow along them
    const ug = asm('utilities', root, { title: "जल और सीवर की मुख्य लाइनें", sub: "सड़कों के नीचे: वह आधारभूत संरचना जिसे कोई नहीं देखता" });
    const yU = -0.7, pipes = [[V(X - 4, yU, -Dp / 2 + 0.4), V(X - 4, yU, Dp / 2 - 0.4)], ...[-3, -1, 1, 3].map(z => [V(X - 4, yU, z), V(X + W / 2 - 0.6, yU, z)])];
    pipes.forEach(([a, b]) => setRod(rod(ug, { r: 0.09, pal: 'blue', tone: 'mid', name: "जल की मुख्य लाइन" }), a, b));
    const flows = Array.from({ length: M.INFRA.flows }, (_, k) => { const m = part(ug, new THREE.SphereGeometry(0.13, 12, 8), { pal: 'blue', tone: 'hi', name: "जल" }); m.userData.home = null; return { m, k }; });
    labels.push(mark("रेल लाइन", () => V(X + W / 2 - 1.2, 0.5, -0.5), "vec red"), mark('beltway', () => V(X - 5.4, 0.3, -2.4)), mark("जल और सीवर की मुख्य लाइनें", () => V(X + 2.5, yU, 3.6), "vec blue"));
    ups.push(s => {
      trains.forEach((t, j) => { const v = M.trainU(s.c, j); t.position.set(X - W / 2 + 0.8 + (W - 1.6) * v, 0.22, j ? -0.22 : 0.22); });
      for (const { m, k } of flows) { const p = pipes[1 + (k % 4)], v = frac(s.c / M.RUN * 3 + k / M.INFRA.flows); m.position.lerpVectors(p[0], p[1], v); sc(m, Math.sin(Math.PI * v) ** 0.3); }
    });
  }

  // ---------- 6.8 sustainability: the same households, sprawled and compact ----------
  {
    const X = ST.sustain, A = X - 5, Bx = X + 5, S = 8;
    const pg = asm('sprawl', root, { title: "फैलाव", sub: `बड़े भूखंडों पर ${M.HH} परिवार, जहाँ केवल कार से पहुँचा जा सकता है (काल्पनिक)` });
    part(pg, box(S, 0.08, S, 0.03), { pal: 'board', tone: 'faint', name: "भूमि", pos: [A, -0.04, 0] });
    for (const z of [-1.9, 0.1, 2.1]) setRod(rod(pg, { r: 0.07, pal: 'dark', tone: 'mid', name: "बंद गली" }), V(A - 3.6, 0.05, z), V(A + 3.0, 0.05, z));
    setRod(rod(pg, { r: 0.09, pal: 'dark', tone: 'mid', name: "मुख्य सड़क" }), V(A + 3.4, 0.05, -3.8), V(A + 3.4, 0.05, 3.8));
    const lots = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) lots.push([A - 3.5 + c * 0.85, -2.65 + r * 1.0 + (r % 2 ? -0.3 : 0.3)]);
    const homes = lots.slice(0, M.HH).map(([x, z]) => { const h = house(pg, { pal: 'paper', roof: 'base', name: "बड़े भूखंड पर अलग मकान", w: 0.5, d: 0.4, h: 0.3 }); h.position.set(x, 0, z); return h; });
    const cgp = asm('smart', root, { title: "स्मार्ट ग्रोथ", sub: `वही ${M.HH} परिवार परिवहन स्टॉप के चारों ओर मिश्रित-उपयोग खंडों में` });
    part(cgp, box(S, 0.08, S, 0.03), { pal: 'board', tone: 'faint', name: "भूमि", pos: [Bx, -0.04, 0] });
    part(cgp, up(cyl(0.32, 1, 20)), { pal: 'red', tone: 'hi', name: "परिवहन स्टॉप", pos: [Bx, 0, 0] }).scale.y = 0.2;
    const floors = [];
    [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(([x, z]) => {
      part(cgp, up(box(1.2, 1, 1.2, 0.02)), { pal: 'red', tone: 'mid', name: "भू-तल पर दुकानें", pos: [Bx + x, 0, z] }).scale.y = 0.3;
      for (let f = 0; f < 4; f++) { const m = part(cgp, up(box(1.1, 1, 1.1, 0.02)), { pal: 'paper', tone: 'mid', name: "ऊपर अपार्टमेंट (हर मंज़िल पर 3 परिवार)", pos: [Bx + x, 0.3 + f * 0.36, z], ex: [x * 0.4, 0.2 * f, z * 0.4] }); m.scale.y = 0.34; floors.push(m); }
    });
    const gg = asm('greenbelt', root, { title: "हरित पट्टी", sub: "सघन कस्बे के चारों ओर रखी गई खुली भूमि" });
    const gs = new THREE.Shape(); gs.moveTo(-3.8, -3.8); gs.lineTo(3.8, -3.8); gs.lineTo(3.8, 3.8); gs.lineTo(-3.8, 3.8); gs.closePath();
    const hole = new THREE.Path(); hole.absarc(0, 0, 2.1, 0, TAU, true); gs.holes.push(hole);
    const green = part(gg, new THREE.ExtrudeGeometry(gs, { depth: 0.1, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2), { pal: 'blue', tone: 'lo', name: "हरित पट्टी: खेत, जंगल और पार्क", pos: [Bx, 0, 0], mat: shadeMat('blue', { opacity: 0.999 }) });
    let n = 0;
    labels.push(mark('sprawl', () => V(A - 3.8, 0.1, 4.6), 'board'), mark("स्मार्ट ग्रोथ", () => V(Bx - 3.8, 0.1, 4.6), 'board'),
      mark('', () => V(A + 3.8, 0.1, 5.4), 'tick', () => `${Math.round(n)} परिवार · ${(n * M.LOT.sprawl).toFixed(1)} ha`),
      mark('', () => V(Bx + 3.8, 0.1, 5.4), 'tick', () => `${Math.round(n)} परिवार · ${(n * M.LOT.compact).toFixed(1)} ha`),
      mark('greenbelt', () => V(Bx + 2.9, 0.3, -3.0), "vec blue"));
    ups.push(s => {
      const k = M.builtU(s.c); n = M.HH * k;
      homes.forEach((h, i) => sc(h, smooth(i, i + 1, n)));
      floors.forEach((m, i) => { const f = i % 4, b = Math.floor(i / 4), j = f * 4 + b;   // floor by floor across the four blocks
        scY(m, 0.34 * smooth(j * 3, j * 3 + 3, n)); });
      fade(green, 0.35 + 0.45 * k);
    });
  }

  // ---------- 6.9 urban data: two cities' census counts, 1950–2020 ----------
  {
    const X = ST.data, ux = 0.15, B = graphBoard(root, { at: [X - 5.6 - 1950 * ux, 0, 0], x: [1945, 2025], y: [0, 2.5], unit: [ux, 2.4], grid: [10, 0.25], ticks: [10, 0.5] });
    const series = [['detroit', "डेट्रॉइट", M.DETROIT, 'red'], ['houston', "ह्यूस्टन", M.HOUSTON, 'blue']].map(([key, name, S, pal]) => {
      const g = asm(key, root, { title: `${name}: जनगणना के अनुसार जनसंख्या`, sub: "नगर की सीमा के भीतर, 1950–2020 (US Census Bureau)" });
      const cv = liveCurve(B, g, { r: 0.05, pal, name: `${name}, जनसंख्या` });
      const pts = S.map(([y, p]) => { const d = dot(g, { r: 0.13, pal, name: `${name}, ${y} जनगणना: ${p.toLocaleString('en-US')}` }); d.userData.home = null; putAt(B, d, y, p / 1e6, 0.1); return { d, y }; });
      return { S, cv, pts, name, pal };
    });
    let y = 1950, e = 0;
    labels.push(...B.tickLabels({ xName: "जनगणना वर्ष", yName: 'millions', skipX: [1945], skipY: [2.5] }),
      ...series.map(q => mark('', () => e > 0.3 ? B.P(Math.min(y, 2020), M.at(q.S, y) / 1e6 + 0.2, 0.1).add(V(0.3, 0, 0)) : null, `vec ${q.pal}`, () => `${q.name} ${(M.at(q.S, y) / 1e6).toFixed(2)}M`)));
    ups.push(s => {
      const u = M.runU(s.c); y = M.dataYear(s.c); e = ends(u);
      for (const q of series) {
        q.cv.visible = y > 1950.5 && e > 0.02; if (q.cv.visible) q.cv.set(x => M.at(q.S, x) / 1e6, 1950, y);
        for (const p of q.pts) sc(p.d, e * smooth(p.y - 0.5, p.y + 1, y));
      }
    });
  }

  // ---------- 6.10 challenges of urban change: one neighborhood, 1937 to today ----------
  {
    const X = ST.change, { cols, rows } = M.HOOD, sp = 1.1, x0 = X - (cols - 1) * sp / 2 - 1.2, z0 = -(rows - 1) * sp / 2;
    const gradeOf = c => c < 2 ? 'A' : c < 4 ? 'B' : c < 5 ? 'C' : 'D';
    const ng = asm('grades', root, { title: "मोहल्ले की श्रेणियाँ, 1937", sub: "A सर्वश्रेष्ठ, B अब भी वांछनीय, C गिरता हुआ, D ख़तरनाक (HOLC)" });
    part(ng, box(cols * sp + 0.6, 0.08, rows * sp + 0.6, 0.03), { pal: 'board', tone: 'faint', name: "मोहल्ला", pos: [x0 + (cols - 1) * sp / 2, -0.04, 0] });
    const lg = asm('redline', root, { title: "रेडलाइन", sub: "D खंड जहाँ ऋणदाताओं ने ऋण देने से इनकार किया" });
    const dx0 = x0 + 4.5 * sp, dx1 = x0 + (cols - 0.5) * sp, dz0 = z0 - 0.5 * sp, dz1 = z0 + (rows - 0.5) * sp;
    const frame = [[dx0, dz0, dx1, dz0], [dx1, dz0, dx1, dz1], [dx1, dz1, dx0, dz1], [dx0, dz1, dx0, dz0]].map(([a, b, c, d]) => { const r = rod(lg, { r: 0.07, pal: 'red', tone: 'hi', name: "रेडलाइन" }); return { r, a: V(a, 0.08, b), b: V(c, 0.08, d) }; });
    const dg = asm('decay', root, { title: "निवेश की कमी और छनना", sub: "न ऋण, न मरम्मत: मकान गरीब मालिकों को चले जाते हैं" });
    const gg = asm('gentrify', root, { title: "संभ्रांतीकरण", sub: "नवीनीकरण और नया निर्माण, किराये बढ़े" });
    const lots = [];
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const x = x0 + c * sp, z = z0 + r * sp, gr = gradeOf(c);
      const old = house(ng, { pal: 'paper', roof: 'base', name: `मकान, श्रेणी ${gr}`, w: 0.6, d: 0.5, h: 0.36 }); old.position.set(x, 0, z);
      const L = { old, gr, c, r };
      if (gr === 'D') {
        L.bad = house(dg, { pal: 'dark', roof: 'dark', name: "बिगड़ने के लिए छोड़ा गया मकान", w: 0.6, d: 0.5, h: 0.28 }); L.bad.position.set(x, 0, z);
        L.neu = part(gg, up(box(0.72, 1, 0.66, 0.02)), { pal: 'blue', tone: 'mid', name: "नवीनीकृत या नया आवास", pos: [x, 0, z], ex: [0, 0.4, 0] });
        L.order = (c - 5) * 0.5 + ((r * 7) % rows) / rows;   // gentrification spreads in from the C side
      }
      lots.push(L);
    }
    const tg = asm('rent', root, { title: "किराया सूचकांक", sub: "1937 = 100 (काल्पनिक)" });
    const bx = X + 4.6, bar = part(tg, up(box(0.7, 1, 0.7, 0.02)), { pal: 'blue', tone: 'mid', name: "किराया सूचकांक", pos: [bx, 0, 0] }); bar.userData.home = null;
    let y = 1937;
    labels.push(...M.GRADES.map((g, i) => mark(g, () => V(x0 + [0.5, 2.5, 4, 6][i] * sp, 0.1, z0 - 1.2), 'board')),
      mark('', () => V(bx - 0.4, M.at(M.RENT, y) / 100 * 1.4 + 0.4, 0), "vec blue", () => `rent ${Math.round(M.at(M.RENT, y))}`),
      mark('', () => V(x0 - 0.6, 0.1, z0 + rows * sp + 0.3), 'board', () => M.phaseAt(cl).name));
    let cl = 0;
    ups.push(s => {
      cl = s.c; const u = M.runU(s.c); y = M.changeYear(s.c);
      const red = smooth(0.03, 0.1, u) * (1 - smooth(0.93, 1, u)), decay = smooth(0.25, 0.4, u), gent = smooth(0.55, 0.85, u), back = 1 - smooth(0.9, 1, u);
      for (const f of frame) { setRod(f.r, f.a, f.b); f.r.scale.x = f.r.scale.z = Math.max(red, 1e-3); f.r.visible = red > 1e-3; }
      for (const L of lots) if (L.gr === 'D') {
        const g = smooth(L.order * 0.5, L.order * 0.5 + 0.3, gent) * back, d = decay * back * (1 - g);
        sc(L.old, 1 - Math.max(d, g)); sc(L.bad, d); scY(L.neu, 1.3 * g);
      }
      scY(bar, M.at(M.RENT, y) / 100 * 1.4);
    });
  }

  // ---------- 6.11 sustainability's challenges: a brownfield cleaned and rebuilt ----------
  {
    const X = ST.brown, W = 8, Dp = 6;
    const sg = asm('site', root, { title: "स्थल", sub: "नदी के किनारे की भूमि, कभी औद्योगिक" });
    part(sg, box(W, 0.6, Dp, 0.03), { pal: 'base', tone: 'faint', name: "नीचे साफ़ ज़मीन", pos: [X, -0.6, 0] });
    const cap = part(sg, up(box(W - 0.4, 1, Dp - 0.4, 0.02)), { pal: 'paper', tone: 'faint', name: "साफ़ भराव और ढक्कन", pos: [X, -0.3, 0] }); cap.userData.home = null;
    const bg = asm('brownfield', root, { title: "ब्राउनफ़ील्ड", sub: "दूषित मिट्टी के ऊपर एक बंद कारखाना" });
    const soil = part(bg, up(box(W - 0.4, 1, Dp - 0.4, 0.02)), { pal: 'dark', tone: 'mid', name: "दूषित मिट्टी (तेल, विलायक, भारी धातुएँ)", mat: shadeMat('dark', { opacity: 0.999 }) }); soil.userData.home = null;
    const fx = factory(bg, { pal: 'dark', s: 3.2, teeth: 4, name: "बंद कारखाना" }); fx.position.set(X - 0.6, 0, -0.6);
    const ng = asm('redevelop', root, { title: "पुनर्विकास", sub: "मिश्रित-उपयोग आवास और दुकानें" });
    const bl = [[-2.4, -1.6, 1.6], [-0.6, -1.6, 2.1], [1.2, -1.6, 1.4], [-2.4, 0.2, 1.2]].map(([x, z, h]) => { const m = part(ng, up(box(1.4, 1, 1.2, 0.02)), { pal: 'red', tone: 'mid', name: "मिश्रित-उपयोग इमारत", pos: [X + x, 0, z], ex: [0, 0.4, 0] }); return { m, h }; });
    const pk = asm('park', root, { title: "पार्क", sub: "नदी के किनारे खुली जगह और पेड़" });
    const lawn = part(pk, up(box(3.2, 1, 2.4, 0.02)), { pal: 'blue', tone: 'lo', name: "पार्क", pos: [X + 1.9, 0, 1.2], mat: shadeMat('blue', { opacity: 0.999 }) }); lawn.userData.home = null;
    const trees = [[0.8, 0.6], [1.6, 1.8], [2.6, 0.6], [3.0, 1.9], [1.2, 1.4]].map(([x, z]) => { const t = new THREE.Group(); t.position.set(X + x, 0, z); pk.add(t); part(t, new THREE.ConeGeometry(0.28, 0.8, 14).translate(0, 0.55, 0), { pal: 'blue', tone: 'mid', name: "पेड़" }); part(t, cyl(0.05, 0.2, 8).translate(0, 0.1, 0), { pal: 'dark', tone: 'mid', name: "पेड़" }); return t; });
    let ph = M.BROWN[0];
    labels.push(mark('', () => V(X - W / 2, 0.1, Dp / 2 + 1.0), 'board', () => ph.name));
    ups.push(s => {
      const u = M.runU(s.c); ph = M.brownAt(s.c);
      const gone = smooth(0.3, 0.42, u) * (1 - smooth(0.93, 1, u)), dug = smooth(0.38, 0.5, u) * (1 - smooth(0.93, 1, u)), built = smooth(0.55, 0.82, u) * (1 - smooth(0.9, 0.97, u));
      sc(fx, 1 - gone);
      soil.position.set(X, -0.3 + 2.4 * dug, 0); scY(soil, 0.3); soil.visible = dug < 0.98; fade(soil, 1 - dug);
      cap.position.y = -0.3; scY(cap, 0.3 * smooth(0.45, 0.55, u) * (1 - smooth(0.95, 1, u)) + 1e-3);
      bl.forEach(({ m, h }, i) => scY(m, h * smooth(i * 0.08, i * 0.08 + 0.4, built)));
      fade(lawn, built); scY(lawn, 0.05 * built); trees.forEach((t, i) => sc(t, smooth(0.3 + i * 0.1, 0.6 + i * 0.1, built)));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
