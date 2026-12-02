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
  part(g, cyl(0.85, 0.02, 40), { pal: 'dark', tone: 'faint', name: "Hồ Texcoco", mat: shadeMat('dark', { opacity: 0.3 }), pos: [0, 0.01, 0] });
  const y = stepped(g, [[0.6, 0.6, 0.08], [0.48, 0.48, 0.08], [0.36, 0.36, 0.08], [0.26, 0.26, 0.08]], { pal: 'paper', name: "Templo Mayor" });
  for (const x of [-0.07, 0.07]) part(g, box(0.1, 0.1, 0.14, 0.01), { pal, tone: 'mid', name: "Hai điện thờ song song (Huitzilopochtli và Tlaloc)", pos: [x, y + 0.05, 0], ex: [x, 0.3, 0] });
  for (let k = 0; k < 8; k++) { const a = TAU * (k + 0.5) / 8; part(g, box(0.22, 0.03, 0.09, 0.005), { pal: 'base', tone: 'mid', name: "Chinampa (ruộng nâng cao trong hồ)", pos: [0.62 * Math.cos(a), 0.03, 0.62 * Math.sin(a)], rot: [0, -a, 0], ex: [0.3 * Math.cos(a), 0.15, 0.3 * Math.sin(a)] }); }
}
function terraces(g, pal) {         // Andean terraces stepping up a hillside, and a row of storehouses
  for (let k = 0; k < 4; k++) part(g, new THREE.CylinderGeometry(0.7 - 0.14 * k, 0.7 - 0.14 * k, 0.08, 28, 1, false, -0.2, Math.PI + 0.4), { pal: k === 3 ? pal : 'base', tone: 'mid', name: "Ruộng bậc thang", pos: [0, 0.04 + 0.08 * k, 0], ex: [0, 0.1 * k, -0.1 * k] });
  for (let k = 0; k < 4; k++) { const x = -0.45 + 0.3 * k; part(g, cyl(0.07, 0.12, 14), { pal: 'paper', tone: 'mid', name: "Kho chứa (qollqa)", pos: [x, 0.06, 0.32] }); part(g, new THREE.ConeGeometry(0.085, 0.09, 14), { pal, tone: 'mid', name: "Kho chứa (qollqa)", pos: [x, 0.165, 0.32] }); }
}
function angkor(g, pal) {           // Angkor Wat: a moat, three galleried tiers and five towers in a quincunx
  part(g, box(1.2, 0.02, 1.0, 0.01), { pal: 'dark', tone: 'faint', name: "Hào nước", mat: shadeMat('dark', { opacity: 0.3 }), pos: [0, 0.01, 0] });
  const y = stepped(g, [[0.9, 0.74, 0.07], [0.66, 0.54, 0.08], [0.44, 0.36, 0.09]], { pal: 'paper', name: "Các tầng có hành lang" });
  for (const [x, z, h] of [[0, 0, 0.42], [-0.16, -0.12, 0.28], [0.16, -0.12, 0.28], [-0.16, 0.12, 0.28], [0.16, 0.12, 0.28]])
    part(g, new THREE.CylinderGeometry(0.012, 0.07, h, 8), { pal, tone: 'mid', name: "Các tháp (các đỉnh núi Meru)", pos: [x, y + h / 2, z], ex: [x, 0.25, z] });
}
function zimbabwe(g, pal) {         // the Great Enclosure: a dry-stone wall round an ellipse, a passage, the conical tower
  const ring = (a, b, n, t0, t1, h, name) => { for (let k = 0; k < n; k++) { const t = t0 + (t1 - t0) * (k + 0.5) / n, x = a * Math.cos(t), z = b * Math.sin(t), L = Math.hypot(a * Math.sin(t), b * Math.cos(t)) * (t1 - t0) / n * 1.06;
    part(g, box(L, h, 0.06, 0.005), { pal, tone: 'mid', name, pos: [x, h / 2, z], rot: [0, -Math.atan2(b * Math.cos(t), -a * Math.sin(t)), 0], ex: [x * 0.4, 0.2, z * 0.4] }); } };
  ring(0.55, 0.42, 34, 0.25, TAU, 0.22, "Tường ngoài (đá xếp khan, không vữa)");
  ring(0.47, 0.34, 10, -0.2, 1.5, 0.16, "Lối đi song song");
  part(g, new THREE.CylinderGeometry(0.05, 0.09, 0.26, 18), { pal: 'paper', tone: 'mid', name: "Tháp hình nón", pos: [0.22, 0.13, -0.08], ex: [0, 0.35, 0] });
  for (const [x, z] of [[0.82, 0.25], [0.95, 0.05]]) quad(g, { pal: 'paper', name: "Gia súc (của cải)", L: 0.24, H: 0.1, leg: 0.07, horns: true }).position.set(x, 0, z);
}
function mosque(g, pal) {           // the Djinguereber mosque, Timbuktu: mud brick, towers bristling with timber
  part(g, box(0.7, 0.16, 0.44, 0.02), { pal: 'paper', tone: 'mid', name: "Phòng cầu nguyện (gạch bùn)", pos: [0, 0.08, 0] });
  const tower = (x, z, h, nm) => {
    part(g, new THREE.CylinderGeometry(0.05, 0.09, h, 4).rotateY(Math.PI / 4), { pal, tone: 'mid', name: nm, pos: [x, h / 2, z], ex: [0, 0.3, 0] });
    for (let k = 1; k < 4; k++) for (const s of [-1, 1]) part(g, cyl(0.008, 0.2, 5), { pal: 'dark', tone: 'mid', name: "Xà gỗ (toron)", pos: [x, h * k / 4, z], rot: [0, 0, Math.PI / 2], ex: [0, 0.3, 0] });
  };
  tower(-0.22, 0, 0.42, "Tháp minaret"); tower(0.24, 0.1, 0.26, "Tháp");
}
function lalibela(g, pal) {         // Bete Giyorgis: a cross-shaped church cut down into the rock
  for (const [x, z, w, d] of [[0, -0.31, 0.7, 0.08], [0, 0.31, 0.7, 0.08], [-0.31, 0, 0.08, 0.54], [0.31, 0, 0.08, 0.54]]) part(g, box(w, 0.2, d, 0.01), { pal: 'base', tone: 'mid', name: "Nền đá (nhà thờ được đục xuống dưới mặt đất)", pos: [x, 0.1, z] });
  part(g, box(0.38, 0.18, 0.13, 0.01), { pal, tone: 'mid', name: "Nhà thờ Thánh George, đục từ một khối đá", pos: [0, 0.09, 0], ex: [0, 0.35, 0] });
  part(g, box(0.13, 0.18, 0.38, 0.01), { pal, tone: 'mid', name: "Nhà thờ Thánh George, đục từ một khối đá", pos: [0, 0.09, 0], ex: [0, 0.35, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // pins for a list of places, under one assembly; returns [{ p, g }]
  const pins = (map, g, list, pal = 'ink', s = 1) => list.map(p => ({ p, g: map.pin(g, p.lon, p.lat, { pal: p.pal || pal, name: p.name, s }) }));
  // a diorama too big for its place stands out at sea, a thin leader running from it to the place
  const offshore = (map, g, o, sea, site) => { const p = map.P(...sea); o.position.set(p.x, 0.02, p.z); map.route(g, [sea, site], { pal: 'dark', tone: 'lo', r: 0.018, lift: 0.04, name: "Người dẫn đầu" }); };
  const yearBoard = (P, get) => ({ ...mark('', P, 'board'), text: () => `${Math.round(get())}` });

  // ---------- the cover: Afro-Eurasia by the faith of its rulers, 1200 to 1450 ----------
  {
    const X = ST.faith, map = hexMap(root, 'afroeurasia', { name: "Đất liền", ...placed('afroeurasia', X, 34, [-18, 146, -35, 60]) });
    const pol = polities(map, M.RULERS, e => ({ islam: 'red', asian: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('islam', root, { title: "Các nhà cầm quyền Hồi giáo", sub: "Dar al-Islam: từ Iberia và vùng Sahel đến Ấn Độ và Sumatra" }), name: "Những vùng đất dưới sự cai trị của người Hồi giáo" },
      blue: { g: asm('dharma', root, { title: "Các nhà cai trị theo Phật giáo, Ấn Độ giáo và Nho giáo", sub: "Đông Á, Nam Á và Đông Nam Á" }), name: "Những vùng đất dưới sự cai trị của người theo Phật giáo, Ấn Độ giáo hoặc Nho giáo" },
      dark: { g: asm('christ', root, { title: "Các nhà cầm quyền Cơ Đốc giáo", sub: "Châu Âu Latin và Chính thống, Ethiopia, Nubia" }), name: "Những vùng đất dưới sự cai trị của người Cơ Đốc giáo" } });
    const cities = pins(map, asm('cities', root, { title: "Các thành phố của giai đoạn này", sub: "kinh đô, hải cảng và trung tâm học thuật" }), M.CITIES, 'ink', 1.6);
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
    const X = ST.china, map = hexMap(root, 'asia', { name: "Đất liền", ...placed('asia', X, 26, [72, 146, 8, 55]) });
    const pol = polities(map, M.CHINA, e => ({ song: 'red', ming: 'red', yuan: 'blue', jin: 'dark' })[e.pow] || null, {
      red: { g: asm('chinese', root, { title: "Các triều đại Trung Quốc", sub: "Nam Tống (đến 1279), rồi nhà Minh (từ 1368)" }), name: "Trung Quốc thời Tống, rồi thời Minh" },
      blue: { g: asm('mongols', root, { title: "Người Mông Cổ", sub: "Đế quốc của Thành Cát Tư Hãn; nhà Nguyên, 1271–1368" }), name: "Sự cai trị của Mông Cổ" },
      dark: { g: asm('jin', root, { title: "Kim và Tây Hạ", sub: "các quốc gia của người Nữ Chân và người Đảng Hạng ở phía bắc" }), name: "Kim và Tây Hạ" } });
    const cg = asm('canal', root, { title: "Đại Vận Hà", sub: "gạo từ sông Dương Tử chở lên phía bắc; đào thông đến Đại Đô, 1283–1293" });
    const south = map.route(cg, M.CANAL.south, { pal: 'ink', tone: 'hi', r: 0.06, lift: 0.16, name: "Đại Vận Hà (các đoạn phía nam)" });
    const north = map.growRoute(cg, M.CANAL.north, { pal: 'ink', tone: 'hi', r: 0.06, lift: 0.16, name: "Đại Vận Hà (đoạn nhà Nguyên đào đến Đại Đô)" });
    const whole = map.route(cg, [...M.CANAL.south, ...M.CANAL.north.slice(1)], { r: 0.01, lift: 0.16, name: "Đại Vận Hà" }); whole.visible = false;
    const SOUTH = (() => { const a = south.curve.getLength(), b = north.curve.getLength(); return a / (a + b); })();
    const barge = ship(cg, { s: 0.55, sail: 'red', masts: 1, name: "Thuyền chở lương" }); homeless(barge);
    const PL = [{ name: 'Hangzhou', lon: 120.2, lat: 30.25, now: () => year < 1276 ? "Hàng Châu (Lâm An)" : 'Hangzhou' }, { name: "Khai Phong", lon: 114.3, lat: 34.8 }, { name: "Bắc Kinh", lon: 116.4, lat: 39.9, now: () => M.capital(year) },
      { name: "Karakorum", lon: 102.8, lat: 47.2, y: 1220 }, { name: 'Nanjing', lon: 118.8, lat: 32.05, y: 1356 }, { name: "Khai Thành", lon: 126.55, lat: 37.97, now: () => year < 1392 ? "Khai Thành (Cao Ly)" : "Hán Thành (Triều Tiên)" },
      { name: 'Kamakura', lon: 139.55, lat: 35.32 }, { name: "Thăng Long", lon: 105.85, lat: 21.03 }];
    const caps = pins(map, asm('capitals', root, { title: "Các kinh đô", sub: "của nhà Tống, nhà Kim, người Mông Cổ, nhà Nguyên và nhà Minh, cùng các nước láng giềng" }), PL, 'ink', 1.2);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    labels.push(yearBoard(() => P(80, 12, 0.2), () => year),
      win("Nam Tống", 113, 26.5, -Infinity, 1277), win("Kim", 118.5, 41.5, -Infinity, 1232), win("Tây Hạ", 101.5, 39.5, -Infinity, 1226),
      win("Người Mông Cổ", 105, 45.5, 1206, 1271), win("Nguyên", 103.5, 35.5, 1271, 1368), win("Minh", 109.5, 25.5, 1368), win("Bắc Nguyên", 105, 45.5, 1368),
      win("Mạc phủ Kamakura", 138, 38.5, -Infinity, 1333), win("Mạc phủ Ashikaga", 138, 38.5, 1336), win("Đại Việt", 104, 17.5, -Infinity),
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
    const X = ST.islam, map = hexMap(root, 'islam', { name: "Đất liền", ...placed('islam', X, 32, [-12, 92, 5, 50]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', mongol: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('muslim', root, { title: "Các nhà cầm quyền Hồi giáo", sub: "caliph, sultan và emir: người Turk, Ả Rập, Berber, Ba Tư" }), name: "Các nhà cầm quyền Hồi giáo" },
      blue: { g: asm('ilkhans', root, { title: "Người Mông Cổ", sub: "những kẻ chinh phục từ năm 1219; các Ilkhan theo Hồi giáo năm 1295" }), name: "Các nhà cai trị Mông Cổ (không theo Hồi giáo)" },
      dark: { g: asm('christian', root, { title: "Các quốc gia Cơ Đốc giáo", sub: "Byzantium, quân thập tự chinh, Iberia Cơ Đốc giáo, Nubia, Ethiopia" }), name: "Các nhà cầm quyền Cơ Đốc giáo" } });
    const hg = asm('hulegu', root, { title: "Cuộc hành quân của Hülegü tiến đánh Baghdad", sub: "1256–1258: chấm dứt chế độ caliphate Abbasid" });
    const road = fader(map.growRoute(hg, M.HULEGU.pts, { pal: 'blue', r: 0.07, lift: 0.18, name: "Đường hành quân của Hülegü" }), 'blue');
    const host = army(hg, { pal: 'blue', s: 1.4, name: "Quân của Hülegü" }); homeless(host);
    const places = pins(map, asm('centers', root, { title: "Kinh đô và trung tâm học thuật", sub: "nơi các học giả của thế giới Hồi giáo làm việc" }), M.DI_PLACES, 'ink', 1.3);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'baghdad': [0, 0.55], 'maragheh': [0, -0.5], 'bursa': [-0.2, 0.55], 'konya': [0, 0.5], 'mecca': [0.9, 0.3], 'granada': [0, 0.55], 'samarkand': [0.6, -0.5] };
    labels.push(yearBoard(() => P(-6, 9, 0.2), () => year),
      win("Caliphate Abbasid", 43.5, 31.5, -Infinity, 1258), win("Hãn quốc Y Nhi", 54, 32.5, 1258, 1335), win("Vương quốc Hồi giáo Mamluk", 29, 26, 1250), win("Người Ayyubid", 29, 26, -Infinity, 1250),
      win("Vương quốc Hồi giáo Delhi", 81, 23.5, 1206), win("Ottoman", 23.5, 43.3, 1360), win("Hãn quốc Kim Trướng", 50, 47.5, 1240), win("Người Seljuk ở Rum", 34, 39.2, -Infinity, 1308), win("Timur", 59.5, 43.5, 1370, 1405),
      win("Mali", -7, 14, 1240), win("Iberia Cơ Đốc giáo", -5.5, 41.5, -Infinity),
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
    const X = ST.south, map = hexMap(root, 'indian', { name: "Đất liền", ...placed('indian', X, 24, [62, 124, -11, 35]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', asian: 'blue' })[e.f] || null, {
      red: { g: asm('sultanates', root, { title: "Các vương quốc Hồi giáo", sub: "Delhi, Bengal, người Bahmani; Pasai và Malacca" }), name: "Các nhà cầm quyền Hồi giáo" },
      blue: { g: asm('kingdoms', root, { title: "Các vương quốc Ấn Độ giáo và Phật giáo", sub: "Vijayanagara, người Rajput, người Khmer, Majapahit, Sri Lanka" }), name: "Các nhà cai trị theo Ấn Độ giáo và Phật giáo" } });
    const ag = asm('angkor', root, { title: "Angkor Wat", sub: `xây ${M.ANGKOR.built} để thờ ${M.ANGKOR.god}; sau này theo Phật giáo` });
    const aw = new THREE.Group(); ag.add(aw); angkor(aw, 'blue'); aw.scale.setScalar(2.2); offshore(map, ag, aw, [113, 11], [103.87, 13.41]);
    const sg = asm('trader', root, { title: "Thương nhân và các nhà Sufi", sub: "Hồi giáo vượt vịnh Bengal theo đường buôn bán" });
    const lane = map.route(sg, [...M.VOYAGE.pts], { pal: 'dark', tone: 'lo', r: 0.03, lift: 0.04, name: "Tuyến đường biển, từ Gujarat đến Malacca" });
    const dhow = ship(sg, { s: 0.75, sail: 'red', masts: 1, name: "Thuyền buôn" }); homeless(dhow);
    const places = pins(map, asm('sacities', root, { title: "Kinh đô và hải cảng", sub: "của các vương quốc Hồi giáo (sultanate) và các vương quốc khác" }), M.SA_PLACES, 'ink', 1.1);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'hampi': [-0.9, 0.2], 'pasai': [-0.6, -0.4], 'malacca': [0.9, 0.3], 'palembang': [0.8, 0.35], 'trowulan': [0, 0.5], 'delhi': [0, -0.5] };
    labels.push(yearBoard(() => P(66, -6, 0.2), () => year),
      win("Vương quốc Hồi giáo Delhi", 80, 26, 1206), win("Vijayanagara", 78.5, 11.8, 1340), win("Bahmani", 76.5, 18, 1347), win("Người Rajput", 72.5, 26.5, -Infinity),
      win("Pagan", 96, 23, -Infinity, 1287), win("Đế quốc Khmer", 104.5, 15.6, -Infinity, 1431), win("Ayutthaya", 100.5, 16, 1351), win("Đại Việt", 106, 21.5, -Infinity),
      win("Srivijaya", 103, -0.5, -Infinity, 1290), win("Majapahit", 100, -8, 1293), win("Sri Lanka", 81.5, 6.5, -Infinity),
      mark("Angkor Wat", () => map.P(113, 11, 1.6).add(V(0, 0, -1.3))),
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
    const X = ST.am, map = hexMap(root, 'americas', { name: "Đất liền", ...placed('americas', X, 20, [-118, -34, -40, 33]) });
    const pol = polities(map, M.AMER, e => ({ aztec: 'red', inca: 'blue', other: 'dark' })[e.pow] || null, {
      red: { g: asm('aztec', root, { title: "Đế quốc Mexica (Aztec)", sub: "Tenochtitlan, 1325; Liên minh Ba bên, 1428" }), name: "Người Mexica và Liên minh Ba bên" },
      blue: { g: asm('inca', root, { title: "Đế quốc Inca", sub: "Cuzco; các cuộc chinh phục từ Pachacuti (1438)" }), name: "Người Inca" },
      dark: { g: asm('others', root, { title: "Các quốc gia khác", sub: "Các thành bang Maya, người Tarasca, Tlaxcala, người Chimú" }), name: "Các quốc gia khác" } });
    const tg = asm('tenochtitlan', root, { title: "Tenochtitlan", sub: `một thành phố trên đảo giữa hồ Texcoco, được lập nên năm ${M.MEXICA.founded}` });
    const tc = new THREE.Group(); tg.add(tc); templo(tc, 'red'); tc.scale.setScalar(1.5); offshore(map, tg, tc, [-108, 12.5], [-99.13, 19.43]);
    const tpin = map.pin(tg, -99.13, 19.43, { pal: 'red', name: "Tenochtitlan", s: 1.1 });
    const cg = asm('terraces', root, { title: "Ruộng bậc thang và kho chứa vùng Andes", sub: "canh tác trên núi; lương thực được cất giữ cho nhà nước" });
    const cz = new THREE.Group(); cg.add(cz); terraces(cz, 'blue'); cz.scale.setScalar(1.4); offshore(map, cg, cz, [-87, -17], [-72, -13.5]);
    map.pin(cg, -72, -13.5, { pal: 'blue', name: "Cuzco", s: 1.1 });
    const rg = asm('roads', root, { title: "Những con đường của người Inca", sub: `khoảng ${M.INCA_FACTS.roads.toLocaleString('en-US')} km, có các chasqui chạy tiếp sức và trạm dừng chân` });
    const roads = ['north', 'south'].map(k => map.growRoute(rg, M.ROADS[k], { pal: 'ink', tone: 'hi', r: 0.045, lift: 0.18, name: `Đường Inca (${k})` }));
    const places = pins(map, asm('amplaces', root, { title: "Các kinh đô khác", sub: "Mayapán, Tzintzuntzan, Chan Chan, Quito" }), M.AM_PLACES, 'ink', 1.0);
    let year = M.AM.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'mayapan': [0.4, -0.45], 'tzintzuntzan': [-1.0, -0.3], 'chan-chan': [-1.5, 0.45], 'quito': [-0.8, -0.2] };
    labels.push(yearBoard(() => P(-112, -30, 0.2), () => year),
      mark("Tenochtitlan", () => year >= M.MEXICA.founded ? map.P(-108, 12.5, 0.6).add(V(0, 0, 1.6)) : null), mark("Cuzco", () => P(-72, -13.5, 0.7).add(V(0.9, 0, 0.3))),
      mark("Ruộng bậc thang vùng Andes", () => map.P(-87, -17, 0.6).add(V(0, 0, 1.3))),
      win("Liên minh Ba bên", -97, 23.8, M.MEXICA.alliance), win("Maya", -88.5, 18, -Infinity), win("Tawantinsuyu (Inca)", -63, -21, 1460), win("Chimú", -83.5, -4.5, -Infinity, 1470),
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
    const X = ST.af, map = hexMap(root, 'africa', { name: "Đất liền", ...placed('africa', X, 21, [-20, 55, -36, 33]) });
    const pol = polities(map, M.RULERS.filter(e => e.r !== 'ea'), e => ({ islam: 'red', local: 'blue', christ: 'dark' })[e.f] || null, {
      red: { g: asm('muslimafrica', root, { title: "Các quốc gia có nhà cai trị Hồi giáo", sub: "Mali, Kanem, các thành phố Hausa, bờ biển Swahili, Adal" }), name: "Các nhà cầm quyền Hồi giáo" },
      blue: { g: asm('localstates', root, { title: "Các quốc gia theo tín ngưỡng địa phương", sub: "Great Zimbabwe, Kongo, Benin, Ife, các thành phố Hausa thời đầu" }), name: "Các nhà cai trị theo tín ngưỡng địa phương" },
      dark: { g: asm('ethiopia', root, { title: "Ethiopia và Nubia Cơ Đốc giáo", sub: "vương triều Zagwe, rồi vương triều Solomon (1270)" }), name: "Các nhà cầm quyền Cơ Đốc giáo" } });
    const dio = (key, title, sub, build, pal, s) => { const g = asm(key, root, { title, sub }), o = new THREE.Group(); g.add(o); build(o, pal); o.scale.setScalar(s); return { g, o }; };
    const mq = dio('mosque', "Nhà thờ Hồi giáo Djinguereber, Timbuktu", `xây cho Mansa Musa từ năm ${M.MALI.mosque}`, mosque, 'red', 1.3);
    const gz = dio('zimbabwe', "Great Zimbabwe", "Great Enclosure: những bức tường đá xếp khan, không dùng vữa", zimbabwe, 'blue', 1.5); offshore(map, gz.g, gz.o, [41, -29], [30.93, -20.27]);
    const lb = dio('lalibela', "Các nhà thờ ở Lalibela", `${M.LALIBELA.churches} nhà thờ đục từ đá dưới thời vua Lalibela`, lalibela, 'dark', 1.5); offshore(map, lb.g, lb.o, [53, 7.5], [39.04, 12.03]);
    const hg = asm('hajj', root, { title: "Chuyến hành hương hajj của Mansa Musa", sub: `${M.MALI.hajj}: đến Mecca qua Cairo, cùng một khối tài sản bằng vàng` });
    const road = map.growRoute(hg, M.HAJJ.pts, { pal: 'red', r: 0.05, lift: 0.18, name: "Con đường đến Mecca (sơ đồ)" });
    const caravan = new THREE.Group(); hg.add(caravan);
    for (let k = 0; k < 3; k++) quad(caravan, { pal: k ? 'paper' : 'red', name: k ? "Lạc đà" : "Vàng", L: 0.3, H: 0.12, leg: 0.16, hump: true }).position.set(-0.42 * k, 0, 0);
    homeless(caravan);
    const places = pins(map, asm('afplaces', root, { title: "Kinh đô và hải cảng", sub: "của vùng Sahel, rừng, bờ biển Swahili và Ai Cập" }), M.AF_PLACES, 'ink', 1.0);
    let year = M.PERIOD.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const win = (html, lo, la, a, b = Infinity) => mark(html, () => year >= a && year < b ? P(lo, la) : null);
    const OFF = { 'kilwa': [1.0, 0], 'mombasa': [1.2, 0], 'mogadishu': [1.3, 0.3], 'benin': [-0.4, 0.45], 'cairo': [-0.5, -0.4], 'mecca': [0.9, 0.3], 'niani': [-0.8, 0.3], 'kano': [0, 0.45], 'mbanza-kongo': [-1.4, 0] };
    labels.push(yearBoard(() => P(-15, -28, 0.2), () => year),
      win("Mali", -9, 15, 1240), win("Sosso", -8, 14, -Infinity, 1235), win("Kanem", 17, 15.5, -Infinity), win("Các thành phố Hausa", 8.5, 13.6, -Infinity), win("Kongo", 15.5, -8.5, 1395),
      win("Ethiopia", 38.5, 9.5, -Infinity), win("Bờ biển Swahili", 45, -5, -Infinity), win("Mutapa", 31, -14.6, 1440),
      mark("Timbuktu", () => P(-3, 16.77, 1.0).add(V(0, 0, -0.55))), mark("Lalibela", () => map.P(53, 7.5, 0.8).add(V(0, 0, 0.9))), mark("Great Zimbabwe", () => map.P(41, -29, 0.8).add(V(0, 0, 1.4))),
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
    part(asm('village', root, { title: "Ngôi làng", sub: "những túp lều của nông nô, đồng cỏ chung và rừng" }), box(12, 0.2, 8, 0.04), { pal: 'board', tone: 'faint', name: "Đất đai của lãnh địa", pos: [X, -0.1, 0] });
    // the three open fields at the back, each in strips held by different households
    const fg = asm('fields', root, { title: "Ba cánh đồng", sub: "ngũ cốc mùa đông, cây vụ xuân, bỏ hoang: mỗi năm một cánh đồng dịch một bước" });
    const FX = [X - 3.7, X - 0.3, X + 3.1], FZ = -1.7, FW = 3.1, FD = 3.2, NS = 6;
    FX.forEach((x, i) => { for (let k = 0; k < NS; k++) part(fg, box(FW / NS - 0.03, 0.04, FD, 0.005), { pal: k % 2 ? 'base' : 'paper', tone: 'lo', name: `${M.FIELDS[i]}, chia thành từng dải`, pos: [x - FW / 2 + (k + 0.5) * FW / NS, 0.02, FZ] }); });
    // the crop: stalks per field, one instanced mesh, grown and cut by the season
    const PER = 8, SG = cyl(0.025, 1, 6).translate(0, 0.5, 0), stalks = new THREE.InstancedMesh(SG, shadeMat('paper'), 3 * NS * PER);
    stalks.userData = { tone: TONE.faint, baseTone: TONE.faint, part: "Cây trồng", home: null, ex: V() }; stalks.frustumCulled = false; fg.add(stalks);
    const SP = []; FX.forEach((x, i) => { for (let k = 0; k < NS; k++) for (let j = 0; j < PER; j++) SP.push([i, x - FW / 2 + (k + 0.5) * FW / NS + (j % 2 ? 0.08 : -0.08), FZ - FD / 2 + (j + 0.5) * FD / PER]); });
    const MX = new THREE.Matrix4(), QI = new THREE.Quaternion(), SV = V();
    // the lord's manor house, the church, the cottages, the windmill
    const mh = house(asm('manorhouse', root, { title: "Dinh thự của lãnh chúa", sub: "lãnh chúa giữ những cánh đồng riêng của mình, gọi là demesne, do nông nô cày cấy" }), { pal: 'blue', roof: 'blue', name: "Dinh thự", w: 1.0, d: 0.7, h: 0.55 }); mh.position.set(X + 1.0, 0, 1.3);
    const chg = asm('church', root, { title: "Nhà thờ giáo xứ", sub: "Giáo hội thu một phần mười vụ thu hoạch, gọi là thuế thập phân" });
    house(chg, { pal: 'paper', roof: 'dark', name: "Nhà thờ", w: 0.9, d: 0.5, h: 0.45 }).position.set(X - 1.4, 0, 1.0);
    part(chg, box(0.3, 1.0, 0.3, 0.01), { pal: 'dark', tone: 'mid', name: "Tháp nhà thờ", pos: [X - 2.0, 0.5, 1.0], ex: [0, 0.4, 0] });
    const vg = asm('cottages', root, { title: "Những túp lều của nông nô", sub: "bị ràng buộc vào lãnh địa: lao động trên đất của lãnh chúa, các khoản nộp, thuế thập phân" });
    for (const [x, z] of [[-0.6, 2.5], [0.2, 2.9], [-1.4, 2.8], [-2.6, 2.3], [-3.4, 1.3], [-0.3, 1.7]]) house(vg, { pal: 'paper', roof: 'base', name: "Túp lều", w: 0.42, d: 0.34, h: 0.26 }).position.set(X + x, 0, z);
    const wm = asm('mill', root, { title: "Cối xay của lãnh chúa", sub: "nông nô phải trả tiền để xay ngũ cốc ở đây" });
    part(wm, cyl(0.2, 0.7, 16), { pal: 'paper', tone: 'mid', name: "Cối xay gió", pos: [X - 4.6, 0.35, 2.5] });
    const sails = new THREE.Group(); sails.position.set(X - 4.6, 0.72, 2.72); wm.add(sails);
    for (let k = 0; k < 4; k++) part(sails, box(0.08, 0.5, 0.01, 0.003), { pal: 'base', tone: 'mid', name: "Cánh quạt", pos: [0.25 * Math.sin(TAU * k / 4), 0.25 * Math.cos(TAU * k / 4), 0], rot: [0, 0, -TAU * k / 4] });
    homeless(sails);
    // sheep on the fallow; the plough team; the serfs at work
    const shg = asm('sheep', root, { title: "Cừu trên ruộng bỏ hoang", sub: "gặm cỏ và bón phân cho ngũ cốc năm sau" });
    const flock = [0, 1, 2, 3].map(k => { const q = quad(shg, { pal: 'paper', name: "Cừu", L: 0.24, H: 0.12, leg: 0.07 }); homeless(q); return q; });
    const serfg = asm('serfs', root, { title: "Nông nô", sub: "nông dân không tự do, bị ràng buộc vào đất" });
    const team = new THREE.Group(); serfg.add(team);
    quad(team, { pal: 'paper', name: "Bò", L: 0.42, H: 0.17, leg: 0.12, horns: true }).position.set(0.35, 0, 0);
    part(team, box(0.4, 0.04, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "Cái cày nặng", pos: [-0.12, 0.12, 0], rot: [0, 0, -0.35] });
    pawn(team, { pal: 'red', name: "Người cày", s: 1.3 }).position.set(-0.45, 0, 0);
    homeless(team);
    const workers = crowd(serfg, 8, { pal: 'red', tone: 'mid', name: "Nông nô làm việc trên đồng", o: [X, 0, FZ], r: 6 });
    // the feudal ladder, front right: king, lords, knights, peasants
    const lg = asm('feudal', root, { title: "Chế độ phong kiến", sub: "đất đổi lấy sự phục vụ, từ nhà vua xuống dưới; lao động từ dưới lên" });
    const LX = X + 4.0, LZ = 2.5, steps = M.FEUDAL.map((_, i) => [3.0 - 0.85 * i, 1.3 - 0.28 * i]);
    steps.forEach(([w, d], i) => part(lg, box(w, 0.28, d, 0.02), { pal: 'base', tone: 'mid', name: `Thứ hạng: ${M.FEUDAL[i].name}`, pos: [LX, 0.14 + 0.28 * i, LZ], ex: [0, 0.2 * i, 0] }));
    M.FEUDAL.forEach((r, i) => { const [w] = steps[i], [w2] = steps[i + 1] || [0]; for (let k = 0; k < r.n; k++) { const top = i === M.FEUDAL.length - 1, side = k % 2 ? 1 : -1, j = k >> 1;
      pawn(lg, { pal: r.pal, name: r.name, s: top ? 1.5 : 1.0 }).position.set(top ? LX : LX + side * (w2 / 2 + 0.1 + 0.14 * (j % 3)), 0.28 * (i + 1), LZ + (top ? 0 : (j >= 3 ? 0.25 : -0.1) + 0.05)); } });
    const fieldOf = (k, role) => [0, 1, 2].find(i => M.roleOf(i, k) === role);
    const centre = i => V(FX[i], 0, FZ);
    labels.push(...M.FIELDS.map((f, i) => mark(f, () => V(FX[i], 0.2, FZ - FD / 2 - 0.35), 'axis')),
      ...M.FIELDS.map((f, i) => ({ ...mark('', () => V(FX[i], 0.2, FZ + FD / 2 + 0.25), 'board'), text: () => M.ROLES[M.roleOf(i, nowK)].key })),
      mark("dinh thự", () => V(X + 1.0, 1.25, 1.3)), mark('church', () => V(X - 2.0, 1.35, 1.0)), mark('mill', () => V(X - 4.6, 1.4, 2.5)),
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
    const tg = asm('timeline', root, { title: "Các quốc gia, 1200–1450", sub: "theo khu vực; màu đỏ là nhà cai trị Hồi giáo, màu xanh là Phật giáo, Ấn Độ giáo hoặc Nho giáo, màu tối là Cơ Đốc giáo" });
    // lanes: within a row, each bar takes the first lane free at its start
    const LANE = 0.3, GAP = 0.3; let z = -3.0;
    const rows = M.ROWS.map(r => {
      const bars = M.BARS.filter(b => b.r === r.key), ends0 = [];
      for (const b of bars) { const a = Math.max(b.a, Y0); let l = ends0.findIndex(e => e <= a); if (l < 0) { l = ends0.length; ends0.push(0); } ends0[l] = Math.min(b.b, Y1); b.lane = l; }
      const row = { r, z0: z, n: ends0.length }; z += ends0.length * LANE + GAP; return row;
    });
    const Z1 = z - GAP;
    part(tg, box(WD + 0.6, 0.06, Z1 + 3.0 + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "Dải thời gian, 1200–1450", pos: [X, 0.03, (-3.0 + Z1) / 2] });
    const tl = timeline(root, { at: [X, 0, Z1 + 0.6], from: Y0, to: Y1, width: WD, step: 10, label: 50 });
    const pal = { islam: 'red', asian: 'blue', christ: 'dark', mongol: 'paper', local: 'paper' };
    const BG = new THREE.BoxGeometry(1, 0.14, LANE * 0.7);
    const bars = M.BARS.map(b => { const row = rows.find(q => q.r.key === b.r), m = part(tg, BG, { pal: pal[b.f], tone: 'mid', name: `${b.name}, ${b.a}–${b.b}` }); m.userData.home = null;
      return { b, m, z: row.z0 + (b.lane + 0.5) * LANE }; });
    const cur = part(tg, box(0.05, 0.3, 1, 0.01), { pal: 'red', tone: 'hi', name: "Năm tháng" }); cur.userData.home = null;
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
