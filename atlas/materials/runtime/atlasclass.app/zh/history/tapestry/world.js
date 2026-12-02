// The figure for The global tapestry, c. 1200–1450: one scene per topic along +x, the camera flying between them.
// Colour code. The cover (Afro-Eurasia) and 1.7 (the strip): red Muslim rulers, blue Buddhist, Hindu or Confucian
// rulers, dark Christian rulers, paper the rest (on the strip, paper bars are Mongol or local-faith rulers). 1.1 (East
// Asia): red the Chinese dynasties (Southern Song, then Ming), blue the Mongols (Yuan), dark the Jin and Xi Xia. 1.2 (Dar
// al-Islam): red Muslim rulers, blue the Mongols until they turned Muslim, dark Christian states. 1.3 (South and
// Southeast Asia): red Muslim sultanates, blue Hindu and Buddhist kingdoms. 1.4 (the Americas): red the Mexica and the
// Triple Alliance, blue the Inca, dark the other states (Maya, Tarascans, Tlaxcala, Chimú). 1.5 (Africa): red states
// whose rulers were Muslim, blue states of local faiths, dark Christian Ethiopia and Nubia. 1.6 (the manor): red the
// serfs, blue the lords, dark the Church. Every loop closes on its scene's run (model.js).
// ponytail: the map regions are rules on tile, country and [lon, lat] (model.js), a schematic of control; the polity
// timelines (polities) and the small dioramas live here. Move polities to history/maps.js if other world chapters want it.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { hexMap, ship, pawn, crowd, house, army, timeline } from '../maps-world.js';
import { MAPS } from '../geo-world.js';
import * as M from './model.js';

export const ST = { faith: 0, china: 46, islam: 94, south: 140, am: 178, af: 214, manor: 252, time: 286 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const homeless = g => { g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; };

// a map cropped to `crop` [lon0, lon1, lat0, lat1], the crop `w` units wide and centred at x = X, z = 0
function placed(key, X, w, crop) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = w / ((crop[1] - crop[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  return { at: [X - ((crop[0] + crop[1]) / 2 - lonC) * cosR * k, 0, ((crop[2] + crop[3]) / 2 - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cosR, crop, graticule: 10 };
}

// who rules each tile, year by year: the rules (model.js) turned into each tile's run of coloured segments
// [from, to, layer], computed once. A tile's colour sinks just before it changes hands and the new one rises just after
// (over W years), so a conquest reads as a front running across the map. palOf(rule) → 'red' | 'blue' | 'dark' | null
// (null: paper, but it still holds the tile against rules below it).
const W = 3;
function polities(map, rules, palOf, groups) {
  const PALS = Object.keys(groups);
  const segs = map.tiles.map(t => {
    const own = [];
    for (const e of rules) if (M.pass(e.where, t) && e.where(t)) own.push({ s: e.seed ? e.d0 + (e.d1 - e.d0) * Math.min(M.dist(t, ...e.seed) / e.far, 1) : e.a ?? -Infinity, b: e.b ?? Infinity, p: palOf(e) });
    if (!own.length) return [];
    const at = y => { for (const o of own) if (o.s <= y && y < o.b) return o.p; return null; };
    const ts = [...new Set(own.flatMap(o => [o.s, o.b]).filter(Number.isFinite))].sort((a, b) => a - b), out = [];
    let from = -Infinity, prev = at(-1e9);
    for (const x of ts) { const p = at(x); if (p !== prev) { if (prev) out.push([from, x, PALS.indexOf(prev)]); from = x; prev = p; } }
    if (prev) out.push([from, Infinity, PALS.indexOf(prev)]);
    return out;
  });
  const layers = PALS.map((p, j) => map.layer(groups[p].g, { pal: p, name: groups[p].name, where: t => segs[t.i].some(s => s[2] === j) }));
  const cp = new Int8Array(map.tiles.length), cu = new Float32Array(map.tiles.length);
  return {
    set(y) {
      for (let i = 0; i < segs.length; i++) {
        cp[i] = -1;
        for (const s of segs[i]) if (s[0] <= y && y < s[1]) { cp[i] = s[2]; cu[i] = (s[0] > -Infinity ? smooth(s[0], s[0] + W, y) : 1) * (s[1] < Infinity ? 1 - smooth(s[1] - W, s[1], y) : 1); break; }
      }
      layers.forEach((L, j) => L.set(t => cp[t.i] === j ? cu[t.i] : 0));
    },
    lift: (lon, lat) => { const t = map.near(lon, lat); return cp[t.i] >= 0 ? 0.12 * cu[t.i] : 0; },
  };
}
// a place's pin rises in its year (and sinks at its end)
const riseU = (p, y) => (p.y ? smooth(p.y - 0.5, p.y + 2, y) : 1) * (p.end ? 1 - smooth(p.end, p.end + 2, y) : 1);

// ---------- small dioramas, about 1 across, standing on y = 0 ----------
function stepped(g, steps, { pal = 'paper', name, at = [0, 0, 0] }) {   // [w, d, h] per level, bottom first
  let y = at[1];
  steps.forEach(([w, d, h], i) => { part(g, box(w, h, d, 0.01), { pal, tone: 'mid', name, pos: [at[0], y + h / 2, at[2]], ex: [0, 0.12 * i, 0] }); y += h; });
  return y;
}
function quad(g, { pal = 'paper', name, L = 0.4, H = 0.16, leg = 0.16, hump = false, horns = false }) {   // a toy animal
  const b = new THREE.Group(); g.add(b);
  part(b, box(L, H, H * 0.8, 0.04), { pal, tone: 'mid', name, pos: [0, leg + H / 2, 0] });
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) part(b, cyl(0.022, leg, 6), { pal, tone: 'mid', name, pos: [x * (L / 2 - 0.05), leg / 2, z * H * 0.28] });
  part(b, box(0.08, 0.2, 0.08, 0.02), { pal, tone: 'mid', name, pos: [L / 2 - 0.02, leg + H + 0.04, 0], rot: [0, 0, -0.5] });
  part(b, box(0.13, 0.08, 0.08, 0.02), { pal, tone: 'mid', name, pos: [L / 2 + 0.08, leg + H * 1.35, 0] });
  if (hump) part(b, new THREE.SphereGeometry(H * 0.6, 14, 8), { pal, tone: 'mid', name, pos: [0, leg + H * 0.95, 0] });
  if (horns) for (const z of [-0.05, 0.05]) part(b, cyl(0.01, 0.1, 6), { pal: 'dark', tone: 'mid', name, pos: [L / 2 + 0.06, leg + H * 1.4, z], rot: [z * 12, 0, 0] });
  return b;
}
function templo(g, pal) {           // Tenochtitlan: the Templo Mayor, twin shrines on top, chinampa plots in the lake
  part(g, cyl(0.85, 0.02, 40), { pal: 'dark', tone: 'faint', name: "特斯科科湖", mat: shadeMat('dark', { opacity: 0.3 }), pos: [0, 0.01, 0] });
  const y = stepped(g, [[0.6, 0.6, 0.08], [0.48, 0.48, 0.08], [0.36, 0.36, 0.08], [0.26, 0.26, 0.08]], { pal: 'paper', name: "大神庙" });
  for (const x of [-0.07, 0.07]) part(g, box(0.1, 0.1, 0.14, 0.01), { pal, tone: 'mid', name: "双神殿（威齐洛波契特利和特拉洛克）", pos: [x, y + 0.05, 0], ex: [x, 0.3, 0] });
  for (let k = 0; k < 8; k++) { const a = TAU * (k + 0.5) / 8; part(g, box(0.22, 0.03, 0.09, 0.005), { pal: 'base', tone: 'mid', name: "奇南帕（湖中的垫高农田）", pos: [0.62 * Math.cos(a), 0.03, 0.62 * Math.sin(a)], rot: [0, -a, 0], ex: [0.3 * Math.cos(a), 0.15, 0.3 * Math.sin(a)] }); }
}
function terraces(g, pal) {         // Andean terraces stepping up a hillside, and a row of storehouses
  for (let k = 0; k < 4; k++) part(g, new THREE.CylinderGeometry(0.7 - 0.14 * k, 0.7 - 0.14 * k, 0.08, 28, 1, false, -0.2, Math.PI + 0.4), { pal: k === 3 ? pal : 'base', tone: 'mid', name: "梯田", pos: [0, 0.04 + 0.08 * k, 0], ex: [0, 0.1 * k, -0.1 * k] });
  for (let k = 0; k < 4; k++) { const x = -0.45 + 0.3 * k; part(g, cyl(0.07, 0.12, 14), { pal: 'paper', tone: 'mid', name: "仓库（qollqa）", pos: [x, 0.06, 0.32] }); part(g, new THREE.ConeGeometry(0.085, 0.09, 14), { pal, tone: 'mid', name: "仓库（qollqa）", pos: [x, 0.165, 0.32] }); }
}
function angkor(g, pal) {           // Angkor Wat: a moat, three galleried tiers and five towers in a quincunx
  part(g, box(1.2, 0.02, 1.0, 0.01), { pal: 'dark', tone: 'faint', name: "护城河", mat: shadeMat('dark', { opacity: 0.3 }), pos: [0, 0.01, 0] });
  const y = stepped(g, [[0.9, 0.74, 0.07], [0.66, 0.54, 0.08], [0.44, 0.36, 0.09]], { pal: 'paper', name: "回廊式层台" });
  for (const [x, z, h] of [[0, 0, 0.42], [-0.16, -0.12, 0.28], [0.16, -0.12, 0.28], [-0.16, 0.12, 0.28], [0.16, 0.12, 0.28]])
    part(g, new THREE.CylinderGeometry(0.012, 0.07, h, 8), { pal, tone: 'mid', name: "塔（须弥山的诸峰）", pos: [x, y + h / 2, z], ex: [x, 0.25, z] });
}
function zimbabwe(g, pal) {         // the Great Enclosure: a dry-stone wall round an ellipse, a passage, the conical tower
  const ring = (a, b, n, t0, t1, h, name) => { for (let k = 0; k < n; k++) { const t = t0 + (t1 - t0) * (k + 0.5) / n, x = a * Math.cos(t), z = b * Math.sin(t), L = Math.hypot(a * Math.sin(t), b * Math.cos(t)) * (t1 - t0) / n * 1.06;
    part(g, box(L, h, 0.06, 0.005), { pal, tone: 'mid', name, pos: [x, h / 2, z], rot: [0, -Math.atan2(b * Math.cos(t), -a * Math.sin(t)), 0], ex: [x * 0.4, 0.2, z * 0.4] }); } };
  ring(0.55, 0.42, 34, 0.25, TAU, 0.22, "外墙（干砌石墙，不用灰浆）");
  ring(0.47, 0.34, 10, -0.2, 1.5, 0.16, "平行通道");
  part(g, new THREE.CylinderGeometry(0.05, 0.09, 0.26, 18), { pal: 'paper', tone: 'mid', name: "锥形塔", pos: [0.22, 0.13, -0.08], ex: [0, 0.35, 0] });
  for (const [x, z] of [[0.82, 0.25], [0.95, 0.05]]) quad(g, { pal: 'paper', name: "牛群（财富）", L: 0.24, H: 0.1, leg: 0.07, horns: true }).position.set(x, 0, z);
}
function mosque(g, pal) {           // the Djinguereber mosque, Timbuktu: mud brick, towers bristling with timber
  part(g, box(0.7, 0.16, 0.44, 0.02), { pal: 'paper', tone: 'mid', name: "礼拜殿（泥砖）", pos: [0, 0.08, 0] });
  const tower = (x, z, h, nm) => {
    part(g, new THREE.CylinderGeometry(0.05, 0.09, h, 4).rotateY(Math.PI / 4), { pal, tone: 'mid', name: nm, pos: [x, h / 2, z], ex: [0, 0.3, 0] });
    for (let k = 1; k < 4; k++) for (const s of [-1, 1]) part(g, cyl(0.008, 0.2, 5), { pal: 'dark', tone: 'mid', name: "木梁（toron）", pos: [x, h * k / 4, z], rot: [0, 0, Math.PI / 2], ex: [0, 0.3, 0] });
  };
  tower(-0.22, 0, 0.42, "宣礼塔"); tower(0.24, 0.1, 0.26, "塔");
}
function lalibela(g, pal) {         // Bete Giyorgis: a cross-shaped church cut down into the rock
  for (const [x, z, w, d] of [[0, -0.31, 0.7, 0.08], [0, 0.31, 0.7, 0.08], [-0.31, 0, 0.08, 0.54], [0.31, 0, 0.08, 0.54]]) part(g, box(w, 0.2, d, 0.01), { pal: 'base', tone: 'mid', name: "岩石（教堂凿在地面以下）", pos: [x, 0.1, z] });
  part(g, box(0.38, 0.18, 0.13, 0.01), { pal, tone: 'mid', name: "圣乔治教堂，由整块岩石凿成", pos: [0, 0.09, 0], ex: [0, 0.35, 0] });
  part(g, box(0.13, 0.18, 0.38, 0.01), { pal, tone: 'mid', name: "圣乔治教堂，由整块岩石凿成", pos: [0, 0.09, 0], ex: [0, 0.35, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // pins for a list of places, under one assembly; returns [{ p, g }]
  const pins = (map, g, list, pal = 'ink', s = 1) => list.map(p => ({ p, g: map.pin(g, p.lon, p.lat, { pal: p.pal || pal, name: p.name, s }) }));
  // a diorama too big for its place stands out at sea, a thin leader running from it to the place
  const offshore = (map, g, o, sea, site) => { const p = map.P(...sea); o.position.set(p.x, 0.02, p.z); map.route(g, [sea, site], { pal: 'dark', tone: 'lo', r: 0.018, lift: 0.04, name: "领袖" }); };
  const yearBoard = (P, get) => ({ ...mark('', P, 'board'), text: () => `${Math.round(get())}` });

  // ---------- the cover: Afro-Eurasia by the faith of its rulers, 1200 to 1450 ----------
  {
    const X = ST.faith, map = hexMap(root, 'afroeurasia', { name: "陆地", ...placed('afroeurasia', X, 34, [-18, 146, -35, 60]) });
    const pol = polities(map, M.RULERS, e => ({ islam: 'red', asian: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('islam', root, { title: "穆斯林统治者", sub: "伊斯兰世界：从伊比利亚和萨赫勒到印度和苏门答腊" }), name: "穆斯林统治者治下的土地" },
      blue: { g: asm('dharma', root, { title: "佛教、印度教和儒家统治者", sub: "东亚、南亚和东南亚" }), name: "佛教、印度教或儒家统治者治下的土地" },
      dark: { g: asm('christ', root, { title: "基督教统治者", sub: "拉丁欧洲与东正教欧洲、埃塞俄比亚、努比亚" }), name: "基督教统治者治下的土地" } });
    const cities = pins(map, asm('cities', root, { title: "这一时期的城市", sub: "都城、港口和学术中心" }), M.CITIES, 'ink', 1.6);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const OFF = { 'venice': [-1.2, -0.2], 'constantinople': [1.6, -0.5], 'baghdad': [1.0, 0], 'cairo': [-1.0, 0.1], 'samarkand': [0.9, -0.5], 'karakorum': [0, -0.6], 'kilwa': [1.0, 0], 'great-zimbabwe': [-1.8, 0], 'malacca': [-1.3, 0.3], 'angkor': [0.9, 0.1], 'timbuktu': [0, -0.6] };
    labels.push(yearBoard(() => P(-12, -24), () => year),
      ...cities.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.55]; return mark(p.name, () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 1.0).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.yearOf(s.c);
      pol.set(year);
      for (const { p, g } of cities) sc(g, riseU(p, year));
      map.flush();
    });
  }

  // ---------- 1.1 East Asia: Song and Jin, the Mongol conquest, the Ming; the Grand Canal ----------
  {
    const X = ST.china, map = hexMap(root, 'asia', { name: "陆地", ...placed('asia', X, 26, [72, 146, 8, 55]) });
    const pol = polities(map, M.CHINA, e => ({ song: 'red', ming: 'red', yuan: 'blue', jin: 'dark' })[e.pow] || null, {
      red: { g: asm('chinese', root, { title: "中国的王朝", sub: "南宋（至1279年），然后是明朝（自1368年起）" }), name: "宋，然后是明朝中国" },
      blue: { g: asm('mongols', root, { title: "蒙古人", sub: "成吉思汗的帝国；元朝，1271–1368" }), name: "蒙古统治" },
      dark: { g: asm('jin', root, { title: "金与西夏", sub: "北方的女真人和党项人的国家" }), name: "金与西夏" } });
    const cg = asm('canal', root, { title: "大运河", sub: "稻米从长江流域北运；1283–1293年凿通至大都" });
    const south = map.route(cg, M.CANAL.south, { pal: 'ink', tone: 'hi', r: 0.06, lift: 0.16, name: "大运河（南段）" });
    const north = map.growRoute(cg, M.CANAL.north, { pal: 'ink', tone: 'hi', r: 0.06, lift: 0.16, name: "大运河（元朝凿通至大都的一段）" });
    const whole = map.route(cg, [...M.CANAL.south, ...M.CANAL.north.slice(1)], { r: 0.01, lift: 0.16, name: "大运河" }); whole.visible = false;
    const SOUTH = (() => { const a = south.curve.getLength(), b = north.curve.getLength(); return a / (a + b); })();
    const barge = ship(cg, { s: 0.55, sail: 'red', masts: 1, name: "运粮驳船" }); homeless(barge);
    const PL = [{ name: 'Hangzhou', lon: 120.2, lat: 30.25, now: () => year < 1276 ? "杭州（临安）" : 'Hangzhou' }, { name: "开封", lon: 114.3, lat: 34.8 }, { name: "北京", lon: 116.4, lat: 39.9, now: () => M.capital(year) },
      { name: "哈拉和林", lon: 102.8, lat: 47.2, y: 1220 }, { name: 'Nanjing', lon: 118.8, lat: 32.05, y: 1356 }, { name: "开城", lon: 126.55, lat: 37.97, now: () => year < 1392 ? "开城（高丽）" : "汉城（朝鲜）" },
      { name: 'Kamakura', lon: 139.55, lat: 35.32 }, { name: "升龙", lon: 105.85, lat: 21.03 }];
    const caps = pins(map, asm('capitals', root, { title: "首都", sub: "宋、金、蒙古、元和明的都城，以及它们邻国的都城" }), PL, 'ink', 1.2);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    labels.push(yearBoard(() => P(80, 12, 0.2), () => year),
      win("南宋", 113, 26.5, -Infinity, 1277), win("金", 118.5, 41.5, -Infinity, 1232), win("西夏", 101.5, 39.5, -Infinity, 1226),
      win("蒙古人", 105, 45.5, 1206, 1271), win("元", 103.5, 35.5, 1271, 1368), win("明", 109.5, 25.5, 1368), win("北元", 105, 45.5, 1368),
      win("镰仓幕府", 138, 38.5, -Infinity, 1333), win("足利幕府", 138, 38.5, 1336), win("大越", 104, 17.5, -Infinity),
      ...caps.filter(({ p }) => p.name !== 'Kamakura').map(({ p }) => ({ ...mark('', () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 0.75).add(V(p.name === 'Nanjing' ? 1.1 : p.name === 'Hangzhou' ? 1.6 : 0, 0, p.name === 'Nanjing' ? -0.1 : p.name === 'Hangzhou' ? 0.3 : -0.4)) : null), text: () => p.now ? p.now() : p.name })));
    ups.push(s => {
      year = M.yearOf(s.c);
      pol.set(year);
      for (const { p, g } of caps) sc(g, riseU(p, year));
      const cut = smooth(M.CANAL.cut[0], M.CANAL.cut[1], year);
      north.set(cut);
      // the barge works the canal up and back (three round trips a run), as far north as it has been dug
      const v = frac(s.c / (2 * M.BARGE)), up = v < 0.5, d = (up ? smooth(0.04, 0.46, v) : 1 - smooth(0.54, 0.96, v)) * (SOUTH + (1 - SOUTH) * cut);
      const a = whole.at(d), b = whole.at(Math.min(d + 0.01, 1));
      barge.position.copy(a).y -= 0.04; face(barge, up ? a : b, up ? b : a);
      map.flush();
    });
  }

  // ---------- 1.2 Dar al-Islam: Muslim states, the Mongol conquest and conversion, the shrinking Christian frontiers ----------
  {
    const X = ST.islam, map = hexMap(root, 'islam', { name: "陆地", ...placed('islam', X, 32, [-12, 92, 5, 50]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', mongol: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('muslim', root, { title: "穆斯林统治者", sub: "哈里发、苏丹和埃米尔：突厥人、阿拉伯人、柏柏尔人、波斯人" }), name: "穆斯林统治者" },
      blue: { g: asm('ilkhans', root, { title: "蒙古人", sub: "1219年起的征服者；伊儿汗于1295年皈依伊斯兰教" }), name: "蒙古（非穆斯林）统治者" },
      dark: { g: asm('christian', root, { title: "基督教国家", sub: "拜占庭、十字军、信奉基督教的伊比利亚、努比亚、埃塞俄比亚" }), name: "基督教统治者" } });
    const hg = asm('hulegu', root, { title: "旭烈兀进军巴格达", sub: "1256–1258年：阿拔斯哈里发政权的终结" });
    const road = fader(map.growRoute(hg, M.HULEGU.pts, { pal: 'blue', r: 0.07, lift: 0.18, name: "旭烈兀的路线" }), 'blue');
    const host = army(hg, { pal: 'blue', s: 1.4, name: "旭烈兀的大军" }); homeless(host);
    const places = pins(map, asm('centers', root, { title: "都城与学术中心", sub: "穆斯林世界的学者工作之地" }), M.DI_PLACES, 'ink', 1.3);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'baghdad': [0, 0.55], 'maragheh': [0, -0.5], 'bursa': [-0.2, 0.55], 'konya': [0, 0.5], 'mecca': [0.9, 0.3], 'granada': [0, 0.55], 'samarkand': [0.6, -0.5] };
    labels.push(yearBoard(() => P(-6, 9, 0.2), () => year),
      win("阿拔斯哈里发国", 43.5, 31.5, -Infinity, 1258), win("伊儿汗国", 54, 32.5, 1258, 1335), win("马穆鲁克苏丹国", 29, 26, 1250), win("阿尤布王朝", 29, 26, -Infinity, 1250),
      win("德里苏丹国", 81, 23.5, 1206), win("奥斯曼人", 23.5, 43.3, 1360), win("金帐汗国", 50, 47.5, 1240), win("罗姆苏丹国塞尔柱人", 34, 39.2, -Infinity, 1308), win("帖木儿", 59.5, 43.5, 1370, 1405),
      win("马里", -7, 14, 1240), win("信奉基督教的伊比利亚", -5.5, 41.5, -Infinity),
      ...places.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.5]; return mark(p.name, () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 0.85).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.yearOf(s.c);
      pol.set(year);
      for (const { p, g } of places) sc(g, riseU(p, year));
      // the march grows as the army moves, then fades a few years after Baghdad falls
      const u = smooth(M.HULEGU.from, M.HULEGU.to, year), f = smooth(M.HULEGU.from - 1, M.HULEGU.from, year) * (1 - smooth(M.HULEGU.to + 4, M.HULEGU.to + 9, year));
      road.visible = true; road.set(u); road.fade(f);
      sc(host, f); if (host.visible) { host.position.copy(road.at(u)); face(host, road.at(Math.max(u - 0.02, 0)), road.at(Math.max(u, 0.02))); }
      map.flush();
    });
  }

  // ---------- 1.3 South and Southeast Asia: the sultanates and the Hindu and Buddhist kingdoms; Angkor; a merchant ship ----------
  {
    const X = ST.south, map = hexMap(root, 'indian', { name: "陆地", ...placed('indian', X, 24, [62, 124, -11, 35]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', asian: 'blue' })[e.f] || null, {
      red: { g: asm('sultanates', root, { title: "穆斯林苏丹国", sub: "德里、孟加拉、巴赫曼尼；巴塞和马六甲" }), name: "穆斯林统治者" },
      blue: { g: asm('kingdoms', root, { title: "印度教和佛教王国", sub: "维查耶纳伽尔、拉其普特、高棉、满者伯夷、斯里兰卡" }), name: "印度教和佛教统治者" } });
    const ag = asm('angkor', root, { title: "吴哥窟", sub: `${M.ANGKOR.built}为${M.ANGKOR.god}而建；后来成为佛教寺院` });
    const aw = new THREE.Group(); ag.add(aw); angkor(aw, 'blue'); aw.scale.setScalar(2.2); offshore(map, ag, aw, [113, 11], [103.87, 13.41]);
    const sg = asm('trader', root, { title: "商人与苏菲派", sub: "伊斯兰教随贸易越过孟加拉湾" });
    const lane = map.route(sg, [...M.VOYAGE.pts], { pal: 'dark', tone: 'lo', r: 0.03, lift: 0.04, name: "海路，古吉拉特至马六甲" });
    const dhow = ship(sg, { s: 0.75, sail: 'red', masts: 1, name: "商船" }); homeless(dhow);
    const places = pins(map, asm('sacities', root, { title: "都城与港口", sub: "苏丹国和王国的" }), M.SA_PLACES, 'ink', 1.1);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'hampi': [-0.9, 0.2], 'pasai': [-0.6, -0.4], 'malacca': [0.9, 0.3], 'palembang': [0.8, 0.35], 'trowulan': [0, 0.5], 'delhi': [0, -0.5] };
    labels.push(yearBoard(() => P(66, -6, 0.2), () => year),
      win("德里苏丹国", 80, 26, 1206), win("毗奢耶那伽罗", 78.5, 11.8, 1340), win("巴赫曼尼", 76.5, 18, 1347), win("拉其普特", 72.5, 26.5, -Infinity),
      win("蒲甘", 96, 23, -Infinity, 1287), win("高棉帝国", 104.5, 15.6, -Infinity, 1431), win("阿瑜陀耶", 100.5, 16, 1351), win("大越", 106, 21.5, -Infinity),
      win("室利佛逝", 103, -0.5, -Infinity, 1290), win("满者伯夷", 100, -8, 1293), win("斯里兰卡", 81.5, 6.5, -Infinity),
      mark("吴哥窟", () => map.P(113, 11, 1.6).add(V(0, 0, -1.3))),
      ...places.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.5]; return mark(p.name, () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 0.8).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.yearOf(s.c);
      pol.set(year);
      for (const { p, g } of places) sc(g, riseU(p, year));
      // the ship sails out to Malacca and back on the monsoons (two round trips a run)
      const v = frac(s.c / (2 * M.VOYAGE.leg)), out = v < 0.5, u = out ? smooth(0.03, 0.47, v) : 1 - smooth(0.53, 0.97, v);
      dhow.position.copy(lane.at(u)).y -= 0.05; face(dhow, lane.at(out ? u : Math.min(u + 0.01, 1)), lane.at(out ? Math.min(u + 0.01, 1) : u));
      if (!out) dhow.rotation.y += Math.PI;
      map.flush();
    });
  }

  // ---------- 1.4 the Americas: the Mexica and the Inca grow; Tenochtitlan, Andean terraces, the Inca roads ----------
  {
    const X = ST.am, map = hexMap(root, 'americas', { name: "陆地", ...placed('americas', X, 20, [-118, -34, -40, 33]) });
    const pol = polities(map, M.AMER, e => ({ aztec: 'red', inca: 'blue', other: 'dark' })[e.pow] || null, {
      red: { g: asm('aztec', root, { title: "墨西卡（阿兹特克）帝国", sub: "特诺奇提特兰，1325年；三邦同盟，1428年" }), name: "墨西卡人与三邦同盟" },
      blue: { g: asm('inca', root, { title: "印加帝国", sub: "库斯科；自帕查库提（1438年）起的征服" }), name: "印加人" },
      dark: { g: asm('others', root, { title: "其他国家", sub: "玛雅城邦、塔拉斯卡人、特拉斯卡拉、奇穆" }), name: "其他国家" } });
    const tg = asm('tenochtitlan', root, { title: "特诺奇蒂特兰", sub: `特斯科科湖中的岛城，建于${M.MEXICA.founded}` });
    const tc = new THREE.Group(); tg.add(tc); templo(tc, 'red'); tc.scale.setScalar(1.5); offshore(map, tg, tc, [-108, 12.5], [-99.13, 19.43]);
    const tpin = map.pin(tg, -99.13, 19.43, { pal: 'red', name: "特诺奇蒂特兰", s: 1.1 });
    const cg = asm('terraces', root, { title: "安第斯梯田和仓库", sub: "在山地耕种；为国家储存粮食" });
    const cz = new THREE.Group(); cg.add(cz); terraces(cz, 'blue'); cz.scale.setScalar(1.4); offshore(map, cg, cz, [-87, -17], [-72, -13.5]);
    map.pin(cg, -72, -13.5, { pal: 'blue', name: "库斯科", s: 1.1 });
    const rg = asm('roads', root, { title: "印加道路", sub: `约${M.INCA_FACTS.roads.toLocaleString('en-US')}公里，有接力的信使和驿站` });
    const roads = ['north', 'south'].map(k => map.growRoute(rg, M.ROADS[k], { pal: 'ink', tone: 'hi', r: 0.045, lift: 0.18, name: `印加道路（${k}）` }));
    const places = pins(map, asm('amplaces', root, { title: "其他都城", sub: "玛雅潘、钦琼钦、昌昌、基多" }), M.AM_PLACES, 'ink', 1.0);
    let year = M.AM.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'mayapan': [0.4, -0.45], 'tzintzuntzan': [-1.0, -0.3], 'chan-chan': [-1.5, 0.45], 'quito': [-0.8, -0.2] };
    labels.push(yearBoard(() => P(-112, -30, 0.2), () => year),
      mark("特诺奇蒂特兰", () => year >= M.MEXICA.founded ? map.P(-108, 12.5, 0.6).add(V(0, 0, 1.6)) : null), mark("库斯科", () => P(-72, -13.5, 0.7).add(V(0.9, 0, 0.3))),
      mark("安第斯梯田", () => map.P(-87, -17, 0.6).add(V(0, 0, 1.3))),
      win("三国同盟", -97, 23.8, M.MEXICA.alliance), win("玛雅", -88.5, 18, -Infinity), win("塔万廷苏尤（印加）", -63, -21, 1460), win("奇姆", -83.5, -4.5, -Infinity, 1470),
      ...places.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.45]; return mark(p.name, () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 0.75).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.yearOf(s.c, M.AM.from, M.AM.to);
      pol.set(year);
      for (const { p, g } of places) sc(g, riseU(p, year));
      const t = smooth(M.MEXICA.founded - 2, M.MEXICA.founded + 8, year); sc(tc, 1.5 * t); sc(tpin, t);
      // the roads reach out with the conquests
      roads[0].set(smooth(1450, 1495, year)); roads[1].set(smooth(1455, 1490, year));
      map.flush();
    });
  }

  // ---------- 1.5 Africa: Mali, the Hausa cities, Great Zimbabwe, Ethiopia, the Swahili coast; Mansa Musa's hajj ----------
  {
    const X = ST.af, map = hexMap(root, 'africa', { name: "陆地", ...placed('africa', X, 21, [-20, 55, -36, 33]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', local: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('muslimafrica', root, { title: "穆斯林统治者的国家", sub: "马里、卡奈姆、豪萨城市、斯瓦希里海岸、阿达尔" }), name: "穆斯林统治者" },
      blue: { g: asm('localstates', root, { title: "信奉本地宗教的国家", sub: "大津巴布韦、刚果、贝宁、伊费、早期的豪萨城市" }), name: "信奉本地宗教的统治者" },
      dark: { g: asm('ethiopia', root, { title: "基督教的埃塞俄比亚和努比亚", sub: "扎格韦王朝，随后是所罗门王朝（1270年）" }), name: "基督教统治者" } });
    const dio = (key, title, sub, build, pal, s) => { const g = asm(key, root, { title, sub }), o = new THREE.Group(); g.add(o); build(o, pal); o.scale.setScalar(s); return { g, o }; };
    const mq = dio('mosque', "京加里贝尔清真寺，廷巴克图", `自${M.MALI.mosque}起为曼萨·穆萨建造`, mosque, 'red', 1.3);
    const gz = dio('zimbabwe', "大津巴布韦", "大围场：不用灰浆的干砌石墙", zimbabwe, 'blue', 1.5); offshore(map, gz.g, gz.o, [41, -29], [30.93, -20.27]);
    const lb = dio('lalibela', "拉利贝拉的教堂", `拉利贝拉国王治下从岩石中凿出的${M.LALIBELA.churches}座教堂`, lalibela, 'dark', 1.5); offshore(map, lb.g, lb.o, [53, 7.5], [39.04, 12.03]);
    const hg = asm('hajj', root, { title: "曼萨·穆萨的朝觐", sub: `${M.MALI.hajj}：经开罗前往麦加，带着大量黄金` });
    const road = map.growRoute(hg, M.HAJJ.pts, { pal: 'red', r: 0.05, lift: 0.18, name: "前往麦加的路（示意）" });
    const caravan = new THREE.Group(); hg.add(caravan);
    for (let k = 0; k < 3; k++) quad(caravan, { pal: k ? 'paper' : 'red', name: k ? "骆驼" : "黄金", L: 0.3, H: 0.12, leg: 0.16, hump: true }).position.set(-0.42 * k, 0, 0);
    homeless(caravan);
    const places = pins(map, asm('afplaces', root, { title: "都城与港口", sub: "萨赫勒、森林地带、斯瓦希里海岸和埃及的" }), M.AF_PLACES, 'ink', 1.0);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'kilwa': [1.0, 0], 'mombasa': [1.2, 0], 'mogadishu': [1.3, 0.3], 'benin': [-0.4, 0.45], 'cairo': [-0.5, -0.4], 'mecca': [0.9, 0.3], 'niani': [-0.8, 0.3], 'kano': [0, 0.45], 'mbanza-kongo': [-1.4, 0] };
    labels.push(yearBoard(() => P(-15, -28, 0.2), () => year),
      win("马里", -9, 15, 1240), win("苏苏", -8, 14, -Infinity, 1235), win("卡奈姆", 17, 15.5, -Infinity), win("豪萨城市", 8.5, 13.6, -Infinity), win("刚果", 15.5, -8.5, 1395),
      win("埃塞俄比亚", 38.5, 9.5, -Infinity), win("斯瓦希里海岸", 45, -5, -Infinity), win("穆塔帕", 31, -14.6, 1440),
      mark("通布图", () => P(-3, 16.77, 1.0).add(V(0, 0, -0.55))), mark("拉利贝拉", () => map.P(53, 7.5, 0.8).add(V(0, 0, 0.9))), mark("大津巴布韦", () => map.P(41, -29, 0.8).add(V(0, 0, 1.4))),
      ...places.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.45]; return mark(p.name, () => riseU(p, year) > 0.6 ? P(p.lon, p.lat, 0.75).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.yearOf(s.c);
      pol.set(year);
      for (const { p, g } of places) sc(g, riseU(p, year));
      mq.o.position.copy(map.P(-3.0, 16.77, pol.lift(-3.0, 16.77)));
      const g = smooth(M.HAJJ.grow[0], M.HAJJ.grow[1], year); road.set(g);
      // once the road is drawn, the caravan walks it to Mecca (two trips a run), fading in at Niani and out at Mecca
      const v = frac(s.c / M.HAJJ.walk), u = smooth(0.05, 0.92, v);
      sc(caravan, g > 0.99 ? 1.2 * ends(v, 0.06) : 0);
      if (caravan.visible) { caravan.position.copy(road.at(u)); face(caravan, road.at(Math.max(u - 0.01, 0)), road.at(Math.min(u + 0.01, 1))); }
      map.flush();
    });
  }

  // ---------- 1.6 Europe: a manor and its three fields in rotation; the feudal ladder ----------
  {
    const X = ST.manor;
    part(asm('village', root, { title: "村庄", sub: "农奴的茅舍、公共牧场和林地" }), box(12, 0.2, 8, 0.04), { pal: 'board', tone: 'faint', name: "庄园的土地", pos: [X, -0.1, 0] });
    // the three open fields at the back, each in strips held by different households
    const fg = asm('fields', root, { title: "三块田", sub: "冬季谷物、春季作物、休耕：每块田每年向前挪一步" });
    const FX = [X - 3.7, X - 0.3, X + 3.1], FZ = -1.7, FW = 3.1, FD = 3.2, NS = 6;
    FX.forEach((x, i) => { for (let k = 0; k < NS; k++) part(fg, box(FW / NS - 0.03, 0.04, FD, 0.005), { pal: k % 2 ? 'base' : 'paper', tone: 'lo', name: `${M.FIELDS[i]}，条状分布`, pos: [x - FW / 2 + (k + 0.5) * FW / NS, 0.02, FZ] }); });
    // the crop: stalks per field, one instanced mesh, grown and cut by the season
    const PER = 8, SG = cyl(0.025, 1, 6).translate(0, 0.5, 0), stalks = new THREE.InstancedMesh(SG, shadeMat('paper'), 3 * NS * PER);
    stalks.userData = { tone: TONE.faint, baseTone: TONE.faint, part: "庄稼", home: null, ex: V() }; stalks.frustumCulled = false; fg.add(stalks);
    const SP = []; FX.forEach((x, i) => { for (let k = 0; k < NS; k++) for (let j = 0; j < PER; j++) SP.push([i, x - FW / 2 + (k + 0.5) * FW / NS + (j % 2 ? 0.08 : -0.08), FZ - FD / 2 + (j + 0.5) * FD / PER]); });
    const MX = new THREE.Matrix4(), QI = new THREE.Quaternion(), SV = V();
    // the lord's manor house, the church, the cottages, the windmill
    const mh = house(asm('manorhouse', root, { title: "领主的庄园宅邸", sub: "领主保留自己的田地，即自营地，由农奴耕种" }), { pal: 'blue', roof: 'blue', name: "庄园宅邸", w: 1.0, d: 0.7, h: 0.55 }); mh.position.set(X + 1.0, 0, 1.3);
    const chg = asm('church', root, { title: "教区教堂", sub: "教会收取收成的十分之一，即什一税" });
    house(chg, { pal: 'paper', roof: 'dark', name: "教堂", w: 0.9, d: 0.5, h: 0.45 }).position.set(X - 1.4, 0, 1.0);
    part(chg, box(0.3, 1.0, 0.3, 0.01), { pal: 'dark', tone: 'mid', name: "教堂塔楼", pos: [X - 2.0, 0.5, 1.0], ex: [0, 0.4, 0] });
    const vg = asm('cottages', root, { title: "农奴的茅舍", sub: "被束缚在庄园上：在领主的土地上服劳役，缴纳各种费用和什一税" });
    for (const [x, z] of [[-0.6, 2.5], [0.2, 2.9], [-1.4, 2.8], [-2.6, 2.3], [-3.4, 1.3], [-0.3, 1.7]]) house(vg, { pal: 'paper', roof: 'base', name: "茅舍", w: 0.42, d: 0.34, h: 0.26 }).position.set(X + x, 0, z);
    const wm = asm('mill', root, { title: "领主的磨坊", sub: "农奴要付费才能在这里磨谷子" });
    part(wm, cyl(0.2, 0.7, 16), { pal: 'paper', tone: 'mid', name: "风车", pos: [X - 4.6, 0.35, 2.5] });
    const sails = new THREE.Group(); sails.position.set(X - 4.6, 0.72, 2.72); wm.add(sails);
    for (let k = 0; k < 4; k++) part(sails, box(0.08, 0.5, 0.01, 0.003), { pal: 'base', tone: 'mid', name: "风帆", pos: [0.25 * Math.sin(TAU * k / 4), 0.25 * Math.cos(TAU * k / 4), 0], rot: [0, 0, -TAU * k / 4] });
    homeless(sails);
    // sheep on the fallow; the plough team; the serfs at work
    const shg = asm('sheep', root, { title: "休耕田里的羊", sub: "啃食休耕地，并为来年的谷物施肥" });
    const flock = [0, 1, 2, 3].map(k => { const q = quad(shg, { pal: 'paper', name: "羊", L: 0.24, H: 0.12, leg: 0.07 }); homeless(q); return q; });
    const serfg = asm('serfs', root, { title: "农奴", sub: "不自由的、被束缚在土地上的农民" });
    const team = new THREE.Group(); serfg.add(team);
    quad(team, { pal: 'paper', name: "牛", L: 0.42, H: 0.17, leg: 0.12, horns: true }).position.set(0.35, 0, 0);
    part(team, box(0.4, 0.04, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "重犁", pos: [-0.12, 0.12, 0], rot: [0, 0, -0.35] });
    pawn(team, { pal: 'red', name: "扶犁的人", s: 1.3 }).position.set(-0.45, 0, 0);
    homeless(team);
    const workers = crowd(serfg, 8, { pal: 'red', tone: 'mid', name: "在田里劳作的农奴", o: [X, 0, FZ], r: 6 });
    // the feudal ladder, front right: king, lords, knights, peasants
    const lg = asm('feudal', root, { title: "封建制度", sub: "土地换取服务，自国王逐级下授；劳役自下而上" });
    const LX = X + 4.0, LZ = 2.5, steps = M.FEUDAL.map((_, i) => [3.0 - 0.85 * i, 1.3 - 0.28 * i]);
    steps.forEach(([w, d], i) => part(lg, box(w, 0.28, d, 0.02), { pal: 'base', tone: 'mid', name: `等级:${M.FEUDAL[i].name}`, pos: [LX, 0.14 + 0.28 * i, LZ], ex: [0, 0.2 * i, 0] }));
    M.FEUDAL.forEach((r, i) => { const [w] = steps[i], [w2] = steps[i + 1] || [0]; for (let k = 0; k < r.n; k++) { const top = i === M.FEUDAL.length - 1, side = k % 2 ? 1 : -1, j = k >> 1;
      pawn(lg, { pal: r.pal, name: r.name, s: top ? 1.5 : 1.0 }).position.set(top ? LX : LX + side * (w2 / 2 + 0.1 + 0.14 * (j % 3)), 0.28 * (i + 1), LZ + (top ? 0 : (j >= 3 ? 0.25 : -0.1) + 0.05)); } });
    const fieldOf = (k, role) => [0, 1, 2].find(i => M.roleOf(i, k) === role);
    const centre = i => V(FX[i], 0, FZ);
    labels.push(...M.FIELDS.map((f, i) => mark(f, () => V(FX[i], 0.2, FZ - FD / 2 - 0.35), 'axis')),
      ...M.FIELDS.map((f, i) => ({ ...mark('', () => V(FX[i], 0.2, FZ + FD / 2 + 0.25), 'board'), text: () => M.ROLES[M.roleOf(i, nowK)].key })),
      mark("庄园宅邸", () => V(X + 1.0, 1.25, 1.3)), mark('church', () => V(X - 2.0, 1.35, 1.0)), mark('mill', () => V(X - 4.6, 1.4, 2.5)),
      ...M.FEUDAL.map((r, i) => mark(r.name, () => V(LX, 0.28 * i + 0.12, LZ + steps[i][1] / 2 + 0.05), 'axis')));
    let nowK = 0;
    // the plough team's year: plough the winter field in autumn, the spring field in spring, then home to the barn, and
    // over to next year's winter field as the year turns
    const BARN = V(X - 0.8, 0, 0.55);
    const plough = (k, w) => {
      const wf = centre(fieldOf(k, 0)), sf = centre(fieldOf(k, 1)), nf = centre(fieldOf(k + 1, 0)), L = V(-FW / 2 + 0.3, 0, 0.6), R = V(FW / 2 - 0.3, 0, 0.6);
      const keys = [[0, wf.clone().add(L)], [0.12, wf.clone().add(R)], [0.3, sf.clone().add(L)], [0.42, sf.clone().add(R)], [0.58, BARN], [0.86, BARN], [1, nf.clone().add(L)]];
      for (let j = 1; j < keys.length; j++) if (w <= keys[j][0]) { const [a, A] = keys[j - 1], [b, B] = keys[j]; return { p: A.clone().lerp(B, smooth(a, b, w)), d: B.clone().sub(A) }; }
      return { p: keys[keys.length - 1][1].clone(), d: V(1, 0, 0) };
    };
    ups.push(s => {
      const { k, w, roles } = M.manorNow(s.c); nowK = k;
      // crops: winter grain grows through the winter and is cut in midsummer; spring crops sown in spring, cut in late summer
      const grow = r => r === 0 ? smooth(0.05, 0.55, w) * (1 - smooth(0.76, 0.84, w)) : r === 1 ? smooth(0.32, 0.66, w) * (1 - smooth(0.84, 0.92, w)) : 0;
      SP.forEach(([i, x, z], n) => { const h = 0.55 * M.ROLES[roles[i]].h * grow(roles[i]); SV.set(1, Math.max(h, 1e-3), 1); T1.set(x, 0.04, z); MX.compose(T1, QI, SV); stalks.setMatrixAt(n, MX); });
      stalks.instanceMatrix.needsUpdate = true;
      sails.rotation.z = -TAU * s.c / 7.5;   // four turns a run
      // the flock moves to the new fallow as the year turns, and grazes it
      const f0 = centre(fieldOf(k, 2)), f1 = centre(fieldOf(k + 1, 2)), m = smooth(0.9, 1, w);
      flock.forEach((q, j) => { const off = V(-0.8 + 0.55 * j, 0, (j % 2 ? 0.5 : -0.4) + 0.25 * Math.sin(TAU * (s.c / 10 + j / 4))); q.position.copy(f0).lerp(f1, m).add(off); q.rotation.y = m > 0.01 && m < 0.99 ? Math.atan2(-(f1.z - f0.z), f1.x - f0.x) : Math.PI * (j % 2); });
      const pl = plough(k, w); team.position.copy(pl.p); if (pl.d.lengthSq() > 1e-6) team.rotation.y = Math.atan2(-pl.d.z, pl.d.x);
      // the serfs: in the grain at harvest, hoeing the spring field before it, a step a stride
      const cx = FX[fieldOf(k, 1)] + (FX[fieldOf(k, 0)] - FX[fieldOf(k, 1)]) * smooth(0.62, 0.72, w);
      workers.begin();
      for (let j = 0; j < 8; j++) workers.put(cx - FW / 2 + (j + 0.5) * FW / 8, 0.04, FZ + 1.1 * Math.sin(TAU * (s.c / 15 + j / 8)), 1.25);
      workers.end();
    });
  }

  // ---------- 1.7 the period on one strip: each region's states, coloured by their rulers' faith ----------
  {
    const X = ST.time, Y0 = M.TIME.from, Y1 = M.TIME.to, WD = 17, ux = WD / (Y1 - Y0);
    const xOf = y => X + (Math.min(Math.max(y, Y0), Y1) - (Y0 + Y1) / 2) * ux;
    const tg = asm('timeline', root, { title: "各国，1200–1450", sub: "按地区划分；红色为穆斯林统治者，蓝色为佛教、印度教或儒家，深色为基督教" });
    // lanes: within a row, each bar takes the first lane free at its start
    const LANE = 0.3, GAP = 0.3; let z = -3.0;
    const rows = M.ROWS.map(r => {
      const bars = M.BARS.filter(b => b.r === r.key), ends0 = [];
      for (const b of bars) { const a = Math.max(b.a, Y0); let l = ends0.findIndex(e => e <= a); if (l < 0) { l = ends0.length; ends0.push(0); } ends0[l] = Math.min(b.b, Y1); b.lane = l; }
      const row = { r, z0: z, n: ends0.length }; z += ends0.length * LANE + GAP; return row;
    });
    const Z1 = z - GAP;
    part(tg, box(WD + 0.6, 0.06, Z1 + 3.0 + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "时间带，1200–1450", pos: [X, 0.03, (-3.0 + Z1) / 2] });
    const tl = timeline(root, { at: [X, 0, Z1 + 0.6], from: Y0, to: Y1, width: WD, step: 10, label: 50 });
    const pal = { islam: 'red', asian: 'blue', christ: 'dark', mongol: 'paper', local: 'paper' };
    const BG = new THREE.BoxGeometry(1, 0.14, LANE * 0.7);
    const bars = M.BARS.map(b => { const row = rows.find(q => q.r.key === b.r), m = part(tg, BG, { pal: pal[b.f], tone: 'mid', name: `${b.name}, ${b.a}–${b.b}` }); m.userData.home = null;
      return { b, m, z: row.z0 + (b.lane + 0.5) * LANE }; });
    const cur = part(tg, box(0.05, 0.3, 1, 0.01), { pal: 'red', tone: 'hi', name: "年份" }); cur.userData.home = null;
    let yr = Y0;
    labels.push(...tl.tickLabels(),
      ...rows.map(q => mark(q.r.name, () => V(X - WD / 2 - 0.4 - 0.06 * q.r.name.length, 0.1, q.z0 + q.n * LANE / 2), 'axis')),
      // a bar's name sits just inside its start (labels are centred on their point: ~0.11 units a character here)
      ...bars.map(({ b, z }) => mark(b.name, () => yr > Math.max(b.a, Y0) + 4 ? V(xOf(b.a) + 0.2 + 0.055 * b.name.length, 0.3, z) : null, 'tick')),
      { ...mark('', () => V(xOf(yr), 0.5, -3.4), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      yr = M.yearOf(s.c, Y0, Y1);
      for (const { b, m, z: bz } of bars) {
        const a = xOf(b.a), e = xOf(Math.min(b.b, yr)), w = e - a;
        m.visible = w > 0.01 && yr > b.a; if (!m.visible) continue;
        m.scale.x = w; m.position.set((a + e) / 2, 0.13, bz);
      }
      cur.scale.z = Z1 + 3.4; cur.position.set(xOf(yr), 0.16, (-3.2 + Z1) / 2);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
