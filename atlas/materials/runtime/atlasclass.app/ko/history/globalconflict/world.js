// The figure for Global conflict: one scene per idea along +x, the camera flying between them page by page.
// Maps are hex relief (../maps.js) over world/geo.js; who holds a tile is set per frame from a date clock, each tile's
// dates worked out at build from a few dated regions (model.js). Colour code. 7.1 (the world, 1900–1924): red where an
// old regime fell (revolution, defeat, partition), raised paper the old regimes still standing, blue Japan's empire,
// dark the Western European empires that held on. 7.2 (Europe) and 7.3 (the world at war): red the Central Powers,
// blue the Allies; on 7.3 the routes and ships that brought men from the colonies. 7.4: the spiral of world trade in
// red on polar graph paper. 7.5: red the League of Nations mandates, blue the new nation-states, dark Japan's empire,
// ink the protests of 1919. Cover, 7.6, 7.7 (Afro-Eurasia, 1931–1945): red the Axis and what it held, blue the Allies,
// dark the Soviet Union while it was Germany's partner and Vichy France. 7.8: red the estimated dead of each mass
// atrocity, dark the range of the estimates. 7.9: red the wars, blue the economic cause, dark the political ones,
// paper the results. Every loop closes on its 30 s run (model.js).
import * as THREE from 'three';
import { part, box, cyl, lines, liveTube, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { graphBoard, dot, rod, setRod } from '../kit.js';
import { hexMap, ship } from '../maps-world.js';
import { MAPS } from '../geo-world.js';
import * as M from './model.js';

const { frac, smooth } = M;
const TAU = 2 * Math.PI;
export const ST = { fall: 0, july: 50, ww1: 100, spiral: 145, peace: 185, axis: 240, atro: 290, cause: 326 };
// where each map sits (hexMap options), so pages.js can aim the camera at a place without building the map
export const MAPAT = {
  fall: { key: 'world', at: [ST.fall, 0, 0], width: 36, crop: [-125, 150, -15, 72] },
  july: { key: 'europe', at: [ST.july, 0, 0], width: 24 },
  ww1: { key: 'world', at: [ST.ww1, 0, 0], width: 36, crop: [-130, 180, -46, 72] },
  peace: { key: 'afroeurasia', at: [ST.peace, 0, 0], width: 30 },
  axis: { key: 'afroeurasia', at: [ST.axis, 0, 0], width: 34, crop: [-20, 150, -12, 62] },
};
// the world point of (lon, lat) on a named map, as hexMap's P (the land's top, y = 0.3)
export function geoAt(name, lon, lat) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [o.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0.3, o.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a part's own see-through material, so a route can fade in and out rather than switch
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
// each tile's region (the first that holds it) and, per anchor point, its place in the region's spread: 0 at the
// point, 1 at the region's farthest tile, so a change can run across a region from where it began
function claim(map, regions) {
  const reg = new Int16Array(map.tiles.length).fill(-1);
  regions.forEach((r, j) => { for (const t of map.tiles) if (reg[t.i] < 0 && (r.near ? map.deg(t, ...r.seed) < r.near : r.where(t))) reg[t.i] = j; });
  const spread = pt => {
    const f = new Float32Array(map.tiles.length), far = regions.map(() => 1e-6);
    for (const t of map.tiles) { const j = reg[t.i], p = j >= 0 && pt(regions[j]); if (p) far[j] = Math.max(far[j], map.deg(t, ...p)); }
    for (const t of map.tiles) { const j = reg[t.i], p = j >= 0 && pt(regions[j]); f[t.i] = p ? map.deg(t, ...p) / far[j] : 0; }
    return f;
  };
  return { reg, spread };
}
// a base status (blue / dark / none) from dated steps, eased over w years
const status = (steps, s, t, w = 0.05) => { let v = 0, prev = 0; for (const [d, st] of steps) { const now = st === s ? 1 : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; } return v; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 7.1 the old regimes fall: Mexico, Qing China, Russia, the Ottomans; Japan rises ----------
  {
    const map = hexMap(root, 'world', MAPAT.fall), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const { reg, spread } = claim(map, M.REGIMES), f = spread(r => r.seed);
    const fell = new Float32Array(map.tiles.length).fill(Infinity);
    for (const t of map.tiles) { const r = M.REGIMES[reg[t.i]]; if (r) fell[t.i] = r.fell[0] + (r.fell[1] - r.fell[0]) * f[t.i]; }
    const old = map.layer(asm('regimes', root, { title: "옛 체제들", sub: "1900년에 서 있던 제국들과 독재" }), { pal: 'base', name: "아직 서 있는 옛 체제", where: t => reg[t.i] >= 0 });
    const rev = map.layer(asm('revolution', root, { title: "혁명, 패배, 붕괴", sub: "옛 체제가 무너진 곳, 1910–1923" }), { pal: 'red', name: "무너진 옛 체제", where: t => reg[t.i] >= 0 });
    const korea = t => t.country === 'North Korea' || t.country === 'South Korea';
    const jp = map.layer(asm('japan', root, { title: "일본 제국", sub: "1895년부터 타이완, 1910년 한국 병합" }), { pal: 'blue', name: "일본과 그 식민지", where: t => ["일본", "타이완"].includes(t.country) || korea(t) });
    const held = [...M.HELD.uk, ...M.HELD.fr, ...M.HELD.other];
    const emp = map.layer(asm('empires', root, { title: "서유럽의 제국들", sub: "영국, 프랑스, 네덜란드, 벨기에, 포르투갈" }), { pal: 'dark', tone: 'lo', name: "버텨 낸 식민 제국", where: t => held.includes(t.country) });
    const pg = asm('fallpins', root, { title: "전환점", sub: "각각 일어난 해에 솟아오른다" });
    const pins = M.FALL_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.3 }) }));
    let year = M.FALL.y0;
    const R = Object.fromEntries(M.REGIMES.map(r => [r.key, r]));
    const name = (key, lo, la) => ({ ...mark('', () => P(lo, la, 0.5)), text: () => year >= R[key].fell[1] ? R[key].after : R[key].name });
    const PIN_OFF = { 'beijing': [-0.9, -0.9], 'tsushima': [1.5, 0.55], 'wuchang': [0.4, 0.9], 'mexico': [-1.5, 0.35], 'petrograd': [-1.3, -0.35], 'ankara': [-0.9, 0.5] };
    labels.push(name('mexico', -104, 31.5), name('qing', 86, 33), name('russia', 75, 62), name('turkey', 35, 36.6),
      mark("일본", () => P(141, 42, 0.5)), mark("유럽의 식민 제국들", () => P(22, 3, 0.5)),
      { ...mark('', () => P(-112, 4, 0.2), 'board'), text: () => `${Math.floor(year)}` },
      ...pins.map(({ p }) => { const [dx, dz] = PIN_OFF[p.key] || [0, 0]; return mark(`${p.name} ${Math.floor(p.y)}`, () => year >= p.y + 0.2 ? P(p.lon, p.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.fallYear(s.c);
      const W = 0.35;   // a tile's turn: the old regime sinks just before it, the red rises just after
      old.set(t => 0.5 * (1 - smooth(fell[t.i] - W, fell[t.i], year)));
      rev.set(t => smooth(fell[t.i], fell[t.i] + W, year));
      jp.set(t => korea(t) ? 0.5 * smooth(M.JAPAN.korea[0], M.JAPAN.korea[0] + 0.3, year) + 0.5 * smooth(M.JAPAN.korea[1], M.JAPAN.korea[1] + 0.3, year) : 1);
      emp.all(0.5);
      for (const { p, g } of pins) sc(g, smooth(p.y - 0.2, p.y + 0.3, year));
      map.flush();
    });
  }

  // ---------- 7.2 the July crisis: alliances to war, day by day; Germany's sweep; the front sets ----------
  {
    const map = hexMap(root, 'europe', MAPAT.july), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const CAP = { de: [13.4, 52.5], ah: [16.4, 48.2], it: [12.5, 41.9], ot: [28.97, 41.0], bg: [23.3, 42.7], fr: [2.35, 48.86], ru: [30.3, 59.9], uk: [-0.13, 51.5], rs: [20.46, 44.8], me: [18.9, 42.4], be: [4.35, 50.85], pt: [-9.1, 38.7], ro: [26.1, 44.4], gr: [23.7, 37.98] };
    const pol = map.tiles.map(t => { const k = M.polity1914(t); return M.SIDES[k] ? k : null; });
    const far = {}; map.tiles.forEach((t, i) => { const k = pol[i]; if (k) far[k] = Math.max(far[k] || 1e-6, map.deg(t, ...CAP[k])); });
    const lag = map.tiles.map((t, i) => pol[i] ? 0.012 * map.deg(t, ...CAP[pol[i]]) / far[pol[i]] : 0);   // the news reaches the far provinces over about four days
    const red = map.layer(asm('central', root, { title: "동맹국", sub: "독일, 오스트리아-헝가리, 오스만 제국, 불가리아" }), { pal: 'red', name: "동맹국", where: t => !!pol[t.i] });
    const blue = map.layer(asm('allies', root, { title: "연합국(협상국)", sub: "프랑스, 러시아, 영국, 세르비아, 벨기에, 1915년부터 이탈리아" }), { pal: 'blue', name: "연합국", where: t => !!pol[t.i] });
    const sg = asm('sarajevo', root, { title: "사라예보, 1914년 6월 28일", sub: "프란츠 페르디난트 대공 암살" });
    const pin = map.pin(sg, M.SARAJEVO.lon, M.SARAJEVO.lat, { pal: 'ink', name: "사라예보: 암살", s: 1.6 });
    const wg = asm('sweep', root, { title: "독일의 벨기에 진격", sub: "슐리펜 계획, 1914년 8월–9월" });
    const sweep = fader(map.growRoute(wg, M.SWEEP.pts, { pal: 'red', r: 0.09, lift: 0.18, name: "독일군의 진격" }), 'red');
    const head = part(wg, new THREE.ConeGeometry(0.2, 0.42, 24), { pal: 'red', tone: 'hi', name: "독일군의 진격" }); head.userData.home = null;
    const fg = asm('front', root, { title: "서부 전선", sub: "해협에서 스위스까지 이어진 참호, 1914년 말" });
    const front = map.growRoute(fg, M.FRONT.pts, { pal: 'ink', r: 0.08, lift: 0.16, name: "참호선" });
    let t0 = M.JULY.a0;
    const on = (k, lo, la) => mark(M.SIDES[k].name, () => { const st = M.SIDES[k].steps; return st[0][0] <= t0 + 1e-6 ? P(lo, la, 0.5) : null; });
    labels.push(on('de', 10.3, 51.2), on('ah', 18.6, 47.4), on('ru', 37, 55.5), on('fr', 2.2, 46.4), on('uk', -2.2, 53.4), on('it', 13.2, 42.6), on('ot', 34, 39.2), on('rs', 21.2, 43.5), on('bg', 25.4, 42.7), on('ro', 25.5, 45.4),
      mark("사라예보", () => P(M.SARAJEVO.lon - 1.6, M.SARAJEVO.lat + 0.6, 1.0)), mark("파리", () => t0 > M.SWEEP.t0 + 0.02 && t0 < M.FRONT.t1 + 0.1 ? P(2.35, 48.6, 0.6).add(V(-0.9, 0, 0.4)) : null),
      mark("서부 전선", () => t0 > M.FRONT.t1 ? P(5.2, 50.4, 0.6).add(V(0.4, 0, -0.9)) : null),
      { ...mark('', () => P(-9.5, 61.5, 0.2), 'board'), text: () => M.dayText(t0) });
    ups.push(s => {
      const t = M.julyDate(s.c); t0 = t;
      red.set(x => { const k = pol[x.i]; return k ? M.sideLevel(M.SIDES[k].steps, 'red', t - lag[x.i]) : 0; });
      blue.set(x => { const k = pol[x.i]; return k ? M.sideLevel(M.SIDES[k].steps, 'blue', t - lag[x.i]) : 0; });
      sc(pin, 1 + 0.12 * Math.sin(TAU * s.c / 2.5) * (1 - smooth(M.JULY.a0 + 0.1, M.JULY.a0 + 0.12, t)));   // it pulses through the crisis
      const u = smooth(M.SWEEP.t0, M.SWEEP.t1, t), fade = 1 - smooth(M.FRONT.t1, M.FRONT.t1 + 0.15, t);
      sweep.set(u); sweep.fade(fade * (u > 0.004 ? 1 : 0));
      sc(head, u > 0.01 ? fade : 0);
      if (head.visible) { const a = sweep.at(Math.max(u - 0.02, 0)), b = sweep.at(u); head.position.copy(b); head.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); }
      front.set(smooth(M.FRONT.t0, M.FRONT.t1, t));
      map.flush();
    });
  }

  // ---------- 7.3 the world at war, 1914–1918: who fought, and the men shipped in from the colonies ----------
  {
    const map = hexMap(root, 'world', MAPAT.ww1), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const { reg, spread } = claim(map, M.WORLD14);
    // a small ripple from each region's middle, so a whole empire doesn't switch in one frame
    const mid = M.WORLD14.map((r, j) => { const ts = map.tiles.filter(t => reg[t.i] === j); return ts.length ? [ts.reduce((a, t) => a + t.lon, 0) / ts.length, ts.reduce((a, t) => a + t.lat, 0) / ts.length] : null; });
    const f = spread(r => mid[M.WORLD14.indexOf(r)]);
    const red = map.layer(asm('centralw', root, { title: "동맹국", sub: "그리고 점령되기 전까지의 독일 식민지" }), { pal: 'red', name: "동맹국", where: t => reg[t.i] >= 0 });
    const blue = map.layer(asm('alliesw', root, { title: "연합국과 그 제국들", sub: "1914–1917년, 하나씩 참전" }), { pal: 'blue', name: "연합국", where: t => reg[t.i] >= 0 });
    const rts = M.ROUTES.map((r, k) => {
      const g = asm(r.key, root, { title: `${r.name} 출신`, sub: `${r.who}: ${r.n}` });
      const line = fader(map.route(g, r.pts, { pal: 'dark', tone: 'mid', r: 0.045, lift: 0.08, name: `${r.who}: 항로` }), 'dark');
      const boat = ship(g, { s: 1.2, sail: 'blue', name: `${r.name}에서 온 수송선` });
      boat.traverse(o => { if (o.userData) o.userData.home = null; });
      return { r, line, boat, k };
    });
    const pg = asm('ww1pins', root, { title: "싸운 곳", sub: "서부 전선, 갈리폴리" });
    const pins = M.WW1_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.4 }) }));
    let t0 = M.WW1.t0;
    const START = { india: [0.3, 0.4], wafrica: [-0.9, 0.3], anzac: [0, 0.5], canada: [-0.7, -0.3], china: [0.6, -0.3], usa: [-0.8, 0.4] };
    labels.push(...rts.map(({ r }) => mark(r.name, () => t0 >= r.from ? P(...r.pts[0], 0.5).add(V(START[r.key][0], 0, START[r.key][1])) : null)),
      ...pins.map(({ p }) => mark(p.name, () => t0 >= p.t && !(p.end && t0 > p.end + 0.1) ? P(p.lon, p.lat, 0.9).add(V(p.name === 'Gallipoli' ? 1.1 : -1.5, 0, -0.35)) : null)),
      mark("동맹국", () => P(35, 44, 0.6).add(V(0.6, 0, 0.6))),
      { ...mark('', () => P(-35, -32, 0.2), 'board'), text: () => M.monthText(t0) });
    ups.push(s => {
      const t = M.ww1Date(s.c); t0 = t;
      const lag = x => 0.06 * f[x.i];
      red.set(x => reg[x.i] >= 0 ? M.sideLevel(M.WORLD14[reg[x.i]].steps, 'red', t - lag(x), 0.04) : 0);
      blue.set(x => reg[x.i] >= 0 ? M.sideLevel(M.WORLD14[reg[x.i]].steps, 'blue', t - lag(x), 0.04) : 0);
      for (const { r, line, boat, k } of rts) {
        const on = smooth(r.from, r.from + 0.08, t);
        line.fade(on);
        const v = frac(s.c / M.ROUTE_TRIP + k * 0.29), u = smooth(0.04, 0.96, v);
        sc(boat, on * ends(v, 0.06)); if (!boat.visible) continue;
        boat.position.copy(line.at(u)); face(boat, line.at(Math.max(u - 0.01, 0)), line.at(Math.min(u + 0.01, 1)));
        boat.rotation.z = 0.05 * Math.sin(TAU * s.c / 2.5 + k);   // a roll on the swell, twelve a run
      }
      for (const { p, g } of pins) sc(g, smooth(p.t, p.t + 0.05, t) * (p.end ? 1 - smooth(p.end, p.end + 0.05, t) : 1));
      map.flush();
    });
  }

  // ---------- 7.4 the contracting spiral of world trade, January 1929 to January 1933, on polar graph paper ----------
  {
    const X = ST.spiral, C = V(X, 4.4, 0), K = 3.7 / 3000;   // world units per million dollars
    const pt = (y, v, lift = 0.06) => { const a = TAU * (y - M.SPIRAL[0][0]); return V(C.x + K * v * Math.sin(a), C.y + K * v * Math.cos(a), lift); };
    const gg = asm('grid', root, { title: "나선 읽기", sub: "방사선 하나가 한 달, 시계 방향이며 중심에서의 거리가 무역량이다" });
    part(gg, box(9.4, 9.4, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "극좌표 그래프 용지", pos: [C.x, C.y, -0.04] });
    const seg = [], ring = [];
    for (let v = 500; v <= 3000; v += 500) for (let i = 0; i < 96; i++) { const a = TAU * i / 96, b = TAU * (i + 1) / 96; (v % 1000 ? seg : ring).push(C.x + K * v * Math.sin(a), C.y + K * v * Math.cos(a), 0.003, C.x + K * v * Math.sin(b), C.y + K * v * Math.cos(b), 0.003); }
    for (let m = 0; m < 12; m++) { const a = TAU * m / 12; seg.push(C.x + K * 120 * Math.sin(a), C.y + K * 120 * Math.cos(a), 0.003, C.x + K * 3150 * Math.sin(a), C.y + K * 3150 * Math.cos(a), 0.003); }
    lines(gg, seg, COLOR.grid); lines(gg, ring, COLOR.faint);
    const tg = asm('trade', root, { title: "세계 무역, 1929–1933", sub: "75개국의 총수입액, 월 백만 금 달러 단위" });
    const N = 240, geo = liveTube(N, 0.045, 8), tube = part(tg, geo, { pal: 'red', tone: 'hi', name: "75개국의 수입액" }); tube.userData.home = null;
    const q = Array.from({ length: N + 1 }, () => V());
    const jan = M.SPIRAL.map(([y, v]) => { const d = dot(tg, { r: 0.13, pal: 'red', name: `${y}년 1월: ${v.toLocaleString('en-US')}백만` }); d.userData.home = null; d.position.copy(pt(y, v, 0.08)); return { d, y, v }; });
    const tip = dot(tg, { r: 0.15, pal: 'ink', name: "이번 달" }); tip.userData.home = null;
    let yr = M.SPIRAL[0][0];
    const MON = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
    const JOFF = { 1929: [-1.15, 0.28], 1930: [-1.15, 0.28], 1931: [-1.15, 0.26], 1932: [-1.15, 0.24], 1933: [-1.15, 0.22] };
    labels.push(...MON.map((m, i) => mark(m, () => { const a = TAU * i / 12; return V(C.x + K * 3420 * Math.sin(a), C.y + K * 3420 * Math.cos(a) - 0.1, 0.05); }, 'tick')),
      ...[1000, 2000, 3000].map(v => mark(v.toLocaleString('en-US'), () => V(C.x + 0.12, C.y - K * v - 0.16, 0.05), 'tick')),
      ...jan.map(({ y, v }) => mark(`${y}: ${Math.round(v).toLocaleString('en-US')}`, () => yr >= y - 0.02 ? pt(y, v, 0.1).add(V(JOFF[y][0], JOFF[y][1], 0)) : null, 'axis')),
      { ...mark('', () => V(C.x + 3.0, C.y - 4.3, 0.1), 'board'), text: () => `${M.monthText(yr)}: $${Math.round(M.tradeAt(yr)).toLocaleString('en-US')}백만` });
    ups.push(s => {
      yr = M.spiralYear(s.c);
      const span = yr - M.SPIRAL[0][0];
      tube.visible = span > 0.01;
      if (tube.visible) { for (let i = 0; i <= N; i++) { const y = M.SPIRAL[0][0] + span * i / N; q[i].copy(pt(y, M.tradeAt(y))); } geo.update(q); }
      for (const j of jan) sc(j.d, j.y === M.SPIRAL[0][0] ? 1 : smooth(j.y - 0.04, j.y + 0.02, yr));
      sc(tip, smooth(0, 0.05, span)); tip.position.copy(pt(yr, M.tradeAt(yr), 0.1));
    });
  }

  // ---------- 7.5 the peace and what it left unresolved: new states, mandates, Japan, and 1919's protests ----------
  {
    const map = hexMap(root, 'afroeurasia', MAPAT.peace), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const ns = claim(map, M.NEWSTATES), nsF = ns.spread(r => r.seed);
    const md = claim(map, M.MANDATES), mdF = md.spread(r => r.seed);
    const jp = claim(map, M.JAPAN_EMPIRE), jpF = jp.spread(r => r.seed);
    const newL = map.layer(asm('newstates', root, { title: "새 민족 국가들", sub: "무너진 제국들에서, 1917–1932" }), { pal: 'blue', name: "새 민족 국가", where: t => ns.reg[t.i] >= 0 });
    const manL = map.layer(asm('mandates', root, { title: "국제 연맹 위임통치령", sub: "영국, 프랑스 등이 맡은 독일의 식민지와 오스만의 아랍 영토" }), { pal: 'red', name: "위임통치령", where: t => md.reg[t.i] >= 0 });
    const jpL = map.layer(asm('japanpeace', root, { title: "일본 제국", sub: "한국, 타이완, 산둥(1919–1922), 만주(1931)" }), { pal: 'dark', name: "일본 제국", where: t => jp.reg[t.i] >= 0 });
    const pg = asm('protests', root, { title: "1919년과 그 이후", sub: "식민지 민중이 자치를 요구하다" });
    const pins = M.PROTESTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal || 'ink', name: `${p.name}: ${p.what}`, s: 1.5 }) }));
    let year = M.PEACE.y0;
    const at = y => year >= y;
    const PIN_OFF = { 'cairo': [-1.5, 0.15], 'seoul': [1.1, 0.3], 'amritsar': [1.5, 0.35], 'beijing': [-1.3, -0.3], 'versailles': [-1.4, -0.3], 'dandi': [-1.2, 0.35] };
    labels.push(mark('Poland', () => at(M.D(1918, 11, 11)) ? P(19.5, 52.5, 0.5) : null), mark("체코슬로바키아", () => at(M.D(1918, 11, 11)) ? P(17, 48.6, 0.5).add(V(0, 0, 0.35)) : null), mark("유고슬라비아", () => at(1918.95) ? P(19, 44, 0.5).add(V(0, 0, 0.35)) : null),
      mark("시리아, 레바논(프랑스)", () => at(1920.3) ? P(38.5, 35.4, 0.5).add(V(0.9, 0, -0.2)) : null), mark("이라크(영국)", () => at(1920.3) && year < 1932.76 ? P(44, 33, 0.5).add(V(0.7, 0, 0.1)) : null),
      mark("팔레스타인(영국)", () => at(1920.3) ? P(35, 31, 0.5).add(V(0.7, 0, 1.0)) : null), mark("탕가니카(영국)", () => at(1919.5) ? P(35, -6, 0.5) : null),
      mark("남서아프리카", () => at(1919.5) ? P(17.5, -22, 0.5) : null), mark("일본", () => P(138.5, 38, 0.5).add(V(0.4, 0, 0))), mark("만주", () => at(1932) ? P(126, 46, 0.5) : null),
      ...pins.map(({ p }) => mark(`${p.name} ${Math.floor(p.y)}`, () => at(p.y) ? P(p.lon, p.lat, 0.9).add(V(PIN_OFF[p.key][0], 0, PIN_OFF[p.key][1])) : null)),
      { ...mark('', () => P(-14, -4, 0.2), 'board'), text: () => M.monthText(year) });
    ups.push(s => {
      year = M.peaceYear(s.c);
      newL.set(t => { const r = M.NEWSTATES[ns.reg[t.i]], d = r.y + 0.2 * nsF[t.i]; return (r.level || 1) * smooth(d, d + 0.15, year); });
      manL.set(t => { const r = M.MANDATES[md.reg[t.i]], d = r.y + 0.2 * mdF[t.i]; return smooth(d, d + 0.15, year) * (r.end ? 1 - smooth(r.end - 0.15, r.end, year) : 1); });
      jpL.set(t => { const r = M.JAPAN_EMPIRE[jp.reg[t.i]], d = r.y + ((r.y1 || r.y) - r.y) * jpF[t.i]; return 0.6 * smooth(d, d + 0.12, year) * (r.end ? 1 - smooth(r.end, r.end + 0.12, year) : 1); });
      for (const { p, g } of pins) sc(g, smooth(p.y, p.y + 0.12, year));
      map.flush();
    });
  }

  // ---------- cover, 7.6, 7.7: the Axis rise and fall, 1931–1945 ----------
  {
    const map = hexMap(root, 'afroeurasia', MAPAT.axis), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const ax = claim(map, M.AXIS_RULE), fOn = ax.spread(r => r.seed), fBack = ax.spread(r => r.back), fIn = ax.spread(r => r.inward ? r.seed : null);
    const on = new Float32Array(map.tiles.length).fill(Infinity), off = new Float32Array(map.tiles.length).fill(Infinity);
    for (const t of map.tiles) { const r = M.AXIS_RULE[ax.reg[t.i]]; if (!r) continue; on[t.i] = r.on[0] + (r.on[1] - r.on[0]) * fOn[t.i]; off[t.i] = r.off[0] + (r.off[1] - r.off[0]) * (r.inward ? 1 - fIn[t.i] : fBack[t.i]); }
    const base = claim(map, M.AXIS_BASE).reg;
    const red = map.layer(asm('axis', root, { title: "추축국과 그 지배 지역", sub: "독일, 이탈리아, 일본, 그 동맹국과 정복지" }), { pal: 'red', name: "추축국 지배", where: t => ax.reg[t.i] >= 0 });
    const blue = map.layer(asm('alliesx', root, { title: "연합국", sub: "영국과 그 제국, 중국, 1941년 6월부터의 소련, 해방된 지역" }), { pal: 'blue', name: "연합국 측", where: t => base[t.i] >= 0 });
    const dark = map.layer(asm('neutralx', root, { title: "소련(1941년 6월까지)과 비시 프랑스", sub: "1939년 조약으로 독일의 파트너가 된 나라, 협력 정권인 프랑스 국가" }), { pal: 'dark', name: "소련(1941년까지) 또는 비시 프랑스", where: t => base[t.i] >= 0 });
    const pg = asm('axispins', root, { title: "전환점", sub: "각각 해당 날짜에 솟아오른다" });
    const pins = M.AXIS_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.5 }) }));
    let t0 = M.AXIS.a0, win = [M.AXIS.a0, M.AXIS.b1];
    const rv = new Float32Array(map.tiles.length);
    const pinOn = p => p.t >= win[0] - 0.01 && p.t <= win[1] + 0.01 && t0 >= p.t;
    const PIN_OFF = { 'mukden': [1.4, 0.2], 'addis': [1.5, 0.3], 'rhine': [-1.5, -0.3], 'madrid': [0, 0.6], 'nanjing': [1.3, 0.3], 'munich': [1.0, 0.45], 'pact': [1.2, -0.3], 'alamein': [-1.2, 0.5], 'stalingrad': [1.5, 0.2], 'normandy': [-1.6, -0.3], 'hiroshima': [1.0, 0.6] };
    labels.push(mark('Germany', () => P(10.2, 51.3, 0.5).add(V(-0.2, 0, 0.1))), mark('Italy', () => P(12.5, 42.5, 0.5).add(V(-0.5, 0, 0.3))), mark("일본", () => P(139, 37, 0.5).add(V(0.9, 0, 0.1))),
      mark("소련", () => P(60, 57, 0.5)), mark('China', () => P(102, 33, 0.5)), mark("영국", () => P(-2, 53.5, 0.5).add(V(-1.0, 0, 0))), mark("인도", () => P(78, 21, 0.5)),
      ...pins.map(({ p }) => mark(p.name, () => pinOn(p) ? P(p.lon, p.lat, 1.0).add(V(PIN_OFF[p.key][0], 0, PIN_OFF[p.key][1])) : null)),
      { ...mark('', () => P(-14, 3, 0.2), 'board'), text: () => M.monthText(t0) });
    ups.push((s, look) => {
      win = M.axisWindow(look); const t = M.axisDate(s.c, look); t0 = M.NOW.axis = t;
      const W = 0.05;
      red.set(x => (rv[x.i] = smooth(on[x.i], on[x.i] + W, t) * (1 - smooth(off[x.i], off[x.i] + W, t))));
      // the base shows only where the Axis does not: it sinks as a red tile grows over it
      const under = x => 1 - smooth(0.2, 0.35, rv[x.i]);
      blue.set(x => 0.5 * status(M.AXIS_BASE[base[x.i]].steps, 'blue', t) * under(x));
      dark.set(x => 0.5 * status(M.AXIS_BASE[base[x.i]].steps, 'dark', t) * under(x));
      for (const { p, g } of pins) sc(g, pinOn(p) ? smooth(p.t, p.t + 0.06, t) : 0);
      map.flush();
    });
  }

  // ---------- 7.8 mass atrocities: the estimated dead, on one sheet of graph paper ----------
  {
    const X = ST.atro, ux = 0.1, uy = 0.78;
    const Bd = graphBoard(root, { at: [X - 1950 * ux, 0.6, 0], x: [1900, 2000], y: [0, 7], unit: [ux, uy], grid: [10, 1], ticks: [20, 1] });
    const bars = M.ATROCITIES.map(a => {
      const g = asm(a.key, root, { title: a.name, sub: `${M.yearsOf(a)}: ${a.who}` });
      const w = Math.max((a.b - a.a) * ux, 0.22), xm = (a.a + a.b) / 2;
      const bar = part(g, box(1, 1, 1, 0.01), { pal: 'red', tone: 'mid', name: `${a.name}: 약 ${a.mid}백만 명(추정)` }); bar.userData.home = null;
      const rg = part(g, cyl(0.025, 1, 10), { pal: 'dark', tone: 'mid', name: `추정 범위: ${a.lo}–${a.hi}백만 명` }); rg.userData.home = null;
      const caps = [a.lo, a.hi].map(() => { const c = part(g, box(0.26, 0.03, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: `추정 범위: ${a.lo}–${a.hi}백만 명` }); c.userData.home = null; return c; });
      return { a, bar, rg, caps, w, xm };
    });
    const cur = part(root, box(0.03, 7 * uy, 0.03, 0.01), { pal: 'dark', tone: 'lo', name: "해" }); cur.userData.home = null;
    let yr = M.ATRO.y0;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: "사망자 수백만 명(추정)" }),
      ...bars.map(({ a, xm }) => mark(a.short, () => yr >= a.b ? Bd.P(xm, a.hi + 0.42, 0.1) : null)),
      { ...mark('', () => Bd.P(1903, 6.55, 0.1), 'board'), text: () => `${Math.floor(yr)}` });
    ups.push(s => {
      yr = M.atroYear(s.c);
      for (const { a, bar, rg, caps, w, xm } of bars) {
        const k = smooth(a.a, Math.max(a.b, a.a + 1.5), yr), h = Math.max(a.mid * uy * k, 1e-3);
        bar.visible = k > 0.002; bar.scale.set(w, h, 0.22); bar.position.copy(Bd.P(xm, 0, 0.12)).add(V(0, h / 2, 0));
        const r = smooth(a.b, a.b + 2, yr);   // the range of estimates appears once the bar stands
        rg.visible = r > 0.01; if (rg.visible) setRod(rg, Bd.P(xm, a.mid - (a.mid - a.lo) * r, 0.26), Bd.P(xm, a.mid + (a.hi - a.mid) * r + 1e-3, 0.26));
        caps.forEach((c, i) => { c.visible = r > 0.5; c.position.copy(Bd.P(xm, i ? a.hi : a.lo, 0.26)); });
      }
      cur.position.copy(Bd.P(yr, 3.5, 0.05));
    });
  }

  // ---------- 7.9 causation: the chain of causes from 1900 to the Cold War, a link at a time ----------
  {
    const X = ST.cause, DX = 3.6, DZ = 1.35, x0 = X - 2.5 * DX;
    const at = n => V(x0 + n.col * DX, 0.3, (n.row - 1.5) * DZ);
    part(root, box(6 * DX + 0.6, 0.12, 5 * DZ + 0.6, 0.03), { pal: 'board', tone: 'faint', name: "원인의 사슬", pos: [X, -0.06, 0] });
    const PAL = { war: 'red', economic: 'blue', political: 'dark', result: 'paper' };
    const nodes = Object.fromEntries(M.CHAIN.map(n => {
      const g = asm(n.key, root, { title: n.name[0].toUpperCase() + n.name.slice(1), sub: { war: "세계 대전", economic: "경제적 원인", political: "정치적 원인", result: "결과" }[n.kind] });
      const o = new THREE.Group(); g.add(o); o.position.copy(at(n)).setY(0);
      part(o, box(2.7, 0.3, 0.95, 0.04), { pal: PAL[n.kind], tone: 'mid', name: n.name, pos: [0, 0.15, 0] });
      return [n.key, { n, o }];
    }));
    const lg = asm('links', root, { title: "원인과 결과", sub: "각 화살표: 이것이 저것을 일으키는 데 기여했다" });
    const links = M.LINKS.map(([a, b]) => {
      const A = at(nodes[a].n), B = at(nodes[b].n), d = B.clone().sub(A);
      const from = A.clone().add(V(1.38, 0.08, d.z / d.x * 1.38)), to = B.clone().sub(V(1.38, -0.08, d.z / d.x * 1.38));
      return { ar: arrow(lg, 'ink', { r: 0.04, head: 0.26, headR: 0.12, name: `${nodes[a].n.name} → ${nodes[b].n.name}` }), from, vec: to.sub(from) };
    });
    let cc = 0;
    labels.push(...M.CHAIN.map(n => mark(n.name, () => M.nodeU(cc, n.key) > 0.6 ? at(n).add(V(0, 0.35, 0)) : null)));
    ups.push(s => {
      cc = s.c;
      for (const { n, o } of Object.values(nodes)) { const u = M.nodeU(s.c, n.key); sc(o, u); o.position.y = -0.3 * (1 - u); }
      links.forEach((l, i) => { const u = M.linkU(s.c, i); setArrow(l.ar, l.from, l.vec.clone().multiplyScalar(Math.max(u, 1e-3)), u); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
