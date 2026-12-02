// The figure: one scene per topic of Period 6, spread along +x, the camera flying between them page by page.
// Maps are paper relief of hex tiles (../maps.js); the rest are paper dioramas and graph paper.
// Colour code: red is what the page follows — the new railroads, the Indian land and the bison being lost, the
// sharecropper's crop, molten steel, Standard Oil and Carnegie, the strikers, the "new" immigrants and the Chinese,
// the middle class, the tenement's families, U.S. expansion abroad, Bryan and free silver; blue is the second party —
// the cattle trails and mines the railroads served, the settlers, the landowner and merchant, the air blast, the
// troops and Pinkertons, the "old" immigrants and the Japanese, McKinley and gold; dark a third (rival refineries'
// chimneys, territories, the Republic of Hawaii); paper the rest.
// Every moving thing runs on loops whose periods divide its scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, bars, region, dot, putAt, rod, setRod } from '../kit.js';
import { hexMap, ship, army, house, factory, timeline, crowd, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { rail: 0, bison: 60, south: 100, steel: 140, trust: 180, labor: 222, immig: 270, chinese: 322, city: 362, tenement: 402, world: 446, vote: 500, time: 550 };

// a map cut to `crop` and sized so the cut is `w` wide, centred at (x, z): the hexMap options, and P(lon, lat) for pages
export function fit(key, crop, w, [x, z]) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), span = crop[1] - crop[0];
  const width = w * (m.lon[1] - m.lon[0]) / span, k = width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, lc = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  const at = [x - (lc - lonC) * cosR * k, 0, z + (la - latC) * k];
  return { opts: { at, width, crop }, P: (lon, lat) => [at[0] + (lon - lonC) * cosR * k, 0, at[2] - (lat - latC) * k] };
}
// what the readout needs that only the figure knows (filled in as the world is built)
export const LIVE = {};
export const FIT = {
  rail: fit('na', [-126, -65, 23.5, 50], 25, [ST.rail, 0]),
  immig: fit('atlantic', [-82, 42, 28, 64], 22, [ST.immig, 0]),
  world: fit('world', [-170, -50, 3, 72], 26, [ST.world, -1]),
  vote: fit('na', [-125.5, -66, 24, 50], 24, [ST.vote, -1]),
};

const TAU = 2 * Math.PI;
const { frac, smooth, clamp01, lerp } = M;
let seed = 1877;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), T3 = V(), YUP = V(0, 1, 0);
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// one label per dated entry (list sorted by y), each shown only while it is the latest (and for at most `keep` years),
// so a caption changes by one label fading out as the next fades in, never by its text switching in a frame
const captions = (list, getY, at, fmt, keep = Infinity) => list.map((e, i) => mark(fmt(e), () => { const y = getY(), nx = list[i + 1];
  return y >= e.y && (!nx || y < nx.y) && y < e.y + keep ? at(e) : null; }));
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const dbl = pal => { const m = shadeMat(pal).clone(); m.side = THREE.DoubleSide; return m; };
const vis = (o, on) => { o.visible = on; return on; };
const home0 = o => { o.userData.home = null; return o; };

// many copies of one small solid: put(x, y, z, s, q, sy) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s, sz = s) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, sz); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// smoke from a chimney top: n puffs rising, drifting and swelling, each once every `per` seconds (per divides the run)
function smoke(parent, top, { n = 6, name = "연기", rise = 1.1, drift = 0.35, s = 1 } = {}) {
  const m = swarm(parent, new THREE.SphereGeometry(0.09 * s, 12, 8), n, { pal: 'base', tone: 'lo', name, o: top.toArray(), r: 3 });
  m.tick = (c, per, on = 1) => {
    m.begin();
    for (let k = 0; k < n; k++) { const t = frac(c / per + k / n); m.put(top.x + drift * t * s, top.y + rise * t * s, top.z + 0.06 * Math.sin(TAU * (t + k / n)), on * (0.5 + 1.5 * t) * ends(t, 0.18)); }
    m.end();
  };
  return m;
}
// a locomotive: boiler, cab, smokestack (faces +x)
function loco(parent, { s = 1, pal = 'ink', name = "기관차" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const b = cyl(0.07 * s, 0.32 * s, 16); b.rotateZ(Math.PI / 2);
  part(g, b, { pal, tone: 'mid', name, pos: [0.04 * s, 0.11 * s, 0] });
  part(g, box(0.13 * s, 0.17 * s, 0.15 * s, 0.01), { pal, tone: 'mid', name, pos: [-0.17 * s, 0.13 * s, 0] });
  part(g, cyl(0.03 * s, 0.1 * s, 10, 0.045 * s), { pal: 'dark', tone: 'mid', name, pos: [0.15 * s, 0.22 * s, 0] });
  part(g, box(0.42 * s, 0.04 * s, 0.14 * s, 0.01), { pal: 'dark', tone: 'lo', name, pos: [-0.02 * s, 0.03 * s, 0] });
  return g;
}
// point a group along the curve at u (on a route: .at(u)) and stand it on the path
function ride(o, rt, u, du = 0.004) {
  const p = rt.at(u), q = rt.at(Math.min(u + du, 1)), q0 = rt.at(Math.max(u - du, 0));
  o.position.copy(p); o.rotation.set(0, Math.atan2(-(q.z - q0.z), q.x - q0.x), 0);
}
// a dated polyline: how far along [0, 1] it has been built by year y (waypoints [lon, lat, year], chords on the map)
function builder(map, pts) {
  const P = pts.map(([lo, la]) => map.P(lo, la)), L = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  return y => {
    if (y <= pts[0][2]) return 0;
    for (let i = 1; i < pts.length; i++) if (y < pts[i][2]) return (L[i - 1] + (L[i] - L[i - 1]) * (y - pts[i - 1][2]) / (pts[i][2] - pts[i - 1][2])) / L[L.length - 1];
    return 1;
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  LIVE.s = { c: 0, still: false };   // the latest state, for labels that ask where a scene's loop is
  let LOOK = {};

  // ---------- Period 6 and 6.2: the railroads cross the West; trails and mines feed them ----------
  {
    const F = FIT.rail, mg = asm('usmap', root, { title: "미국, 1865–1900", sub: "지형 부조로 표현한 땅" });
    const map = hexMap(mg, 'na', { ...F.opts, name: "육지" });
    map.layer(mg, { where: t => t.country !== 'USA', pal: 'base', lift: -0.12, tone: 'lo', name: "캐나다와 멕시코" }).all(1);
    const tg = asm('transcon', root, { title: "최초의 대륙 횡단 철도", sub: "유니언 퍼시픽과 센트럴 퍼시픽, 1869년 연결" });
    const ll = p => p.map(([lo, la]) => [lo, la]);
    const up = map.growRoute(tg, ll(M.UP), { pal: 'red', r: 0.1, name: "유니언 퍼시픽" }), cp = map.growRoute(tg, ll(M.CP), { pal: 'red', r: 0.1, name: "센트럴 퍼시픽" });
    const upAt = builder(map, M.UP), cpAt = builder(map, M.CP);
    const pins = [["오마하", -95.94, 41.26], ["새크라멘토", -121.49, 38.58]].map(([n, lo, la]) => map.pin(tg, lo, la, { name: n, s: 0.9 }));
    const spike = map.pin(tg, -112.55, 41.62, { pal: 'red', name: "프로몬터리 서밋", s: 1.3 });
    const ng = asm('network', root, { title: "퍼져 가는 철도망", sub: "1893년까지 대륙 횡단 철도 네 개 추가" });
    const lines = M.LINES.map(L => ({ L, r: map.growRoute(ng, L.pts, { pal: 'red', r: 0.075, name: L.name }) }));
    const eg = asm('east', root, { title: "1865년의 철도", sub: "대부분 미시시피강 동쪽(간선, 단순화)" });
    for (const pts of M.EAST) map.route(eg, pts, { pal: 'ink', r: 0.035, name: "1865년까지 건설된 철도" });
    map.pin(eg, -87.63, 41.88, { name: "시카고", s: 0.8 });
    // the through train, once the lines meet: Omaha to Sacramento and back
    const whole = map.route(root, [...ll(M.UP), ...ll(M.CP).reverse().slice(1)], { r: 0.01 }); whole.visible = false;
    const trg = asm('trains', root, { title: "직통 열차", sub: "오마하에서 새크라멘토까지 몇 달이 아니라 며칠" });
    // two trains, one each way; each runs the line once a loop, easing out of one terminus and into the other
    const trains = [0, 1].map(i => home0(loco(trg, { s: 1.6, name: i ? "직통 열차, 동행" : "직통 열차, 서행" })));
    // 6.2: cattle trails north to the railheads, mining strikes, an Exodusters' town
    const wg = asm('trails', root, { title: "소 이동로", sub: "북쪽 철도 종점으로 몰려간 텍사스 롱혼, 1866–1886년경" });
    // the trails draw north from Texas as the page turns to them
    const trails = M.TRAILS.map(T => map.growRoute(wg, T.pts, { pal: 'blue', r: 0.045, name: T.name }));
    const cow = new THREE.BoxGeometry(0.16, 0.09, 0.08); cow.translate(0, 0.05, 0);
    const herd = swarm(wg, cow, M.TRAILS.length * M.HERD.per, { pal: 'blue', tone: 'mid', name: "소 떼", o: F.P(-99, 34), r: 8 });
    const xg = asm('mines', root, { title: "광산 붐", sub: "금, 은, 구리 발견. 붐타운" });
    const mines = M.MINES.map(m => map.pin(xg, m.lon, m.lat, { pal: 'blue', name: `${m.name} (${m.ore}, ${m.y})`, s: 1 }));
    const nic = map.pin(xg, M.NICODEMUS.lon, M.NICODEMUS.lat, { pal: 'paper', name: "캔자스의 니코디머스", s: 0.9 });
    // each strike's pin rises in its year (the Comstock, 1859, is there from the start)
    const towns = [...M.MINES.map((m, i) => ({ g: mines[i], y: m.y })), { g: nic, y: M.NICODEMUS.y }];
    const at = (lo, la) => [lo, la];
    const MINE_AT = [at(-117.4, 38.4), at(-103.7, 43.35), at(-107.4, 38.25), at(-110.4, 30.55), at(-113.6, 44.95)];   // labels clear of the lines
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    let year = 1863, west = 0;
    const page0 = () => west < 0.5, page1 = () => west >= 0.5;
    labels.push(
      mark("유니언 퍼시픽", () => page0() && upAt(year) > 0.2 ? P(-102.5, 39.3, 0.6) : null),
      mark("센트럴 퍼시픽", () => page0() && cpAt(year) > 0.3 ? P(-118.5, 41.6, 0.6) : null),
      mark("프로몬터리 서밋, 1869년 5월 10일", () => P(-112.0, 43.0, 0.9)),
      mark("오마하", () => P(-94.5, 42.2)), mark("새크라멘토", () => P(-121.0, 37.6)),
      mark("시카고", () => page0() ? P(-87.0, 42.9) : null),
      ...M.LINES.slice(1).map((L, i) => mark(`${L.name}, ${Math.floor(L.y1)}`, () => page0() && year >= L.y1 ? P(...[[-100.0, 45.3], [-101.0, 27.8], [-99.0, 35.6], [-110.5, 49.6]][i], 0.6) : null)),
      // the year, large, in the Pacific off Baja California
      { ...mark('', () => P(-119.5, 27.5, 0.2), 'board'), text: () => `${Math.floor(year + 1e-3)}` },
      ...M.TRAILS.map((T, i) => mark(T.name, () => page1() ? P(...[[-96.0, 33.0], [-101.6, 34.2], [-109.4, 35.3]][i], 0.6) : null)),
      mark("애빌린", () => page1() ? P(-95.2, 37.9) : null), mark("도지시티", () => page1() ? P(-100.5, 36.3) : null),
      ...M.MINES.map((m, i) => mark(`${m.town}, ${m.y}`, () => page1() && year >= m.y - 0.3 ? P(...MINE_AT[i], 0.7) : null)),
      mark(`Nicodemus, ${M.NICODEMUS.y}`, () => page1() && year >= M.NICODEMUS.y - 0.3 ? P(-99.2, 40.1) : null));
    ups.push((s, look) => {
      const c = M.T(s, 'rail'); year = M.railYear(c); west = look.west || 0;
      up.set(upAt(year)); cp.set(cpAt(year));
      // the spike swells a little past full size as the lines meet, then settles
      const sp = smooth(M.RAIL.meet - 0.7, M.RAIL.meet, year);
      spike.scale.setScalar(Math.max(sp * (1 + 0.35 * Math.sin(Math.PI * smooth(M.RAIL.meet - 0.2, M.RAIL.meet + 0.8, year))), 1e-3));
      for (const { L, r } of lines) r.set(clamp01((year - L.y0) / (L.y1 - L.y0)));
      // the trains come on smoothly once the line is open, and go off the same way when the years rewind
      const on = smooth(M.RAIL.meet + 0.2, M.RAIL.meet + 1.2, year);
      trains.forEach((tr, i) => {
        const u = frac(c / M.RAIL.train + i / 2), w = 0.01 + 0.98 * smooth(0, 1, u);
        if (!vis(tr, on > 1e-3)) return;
        ride(tr, whole, i ? 1 - w : w); if (i) tr.rotation.y += Math.PI;
        tr.scale.setScalar(Math.max(on * ends(u, 0.07), 1e-3));
      });
      for (const { g, y } of towns) g.scale.setScalar(Math.max(west * smooth(y - 0.6, y, year), 1e-3));
      wg.visible = xg.visible = west > 0.001;
      if (wg.visible) {
        trails.forEach(rt => rt.set(smooth(0, 1, west)));
        herd.begin();
        // cattle walk north (each turned to the trail), on the part of the trail drawn so far
        trails.forEach((rt, i) => { for (let k = 0; k < M.HERD.per; k++) {
          const u = frac(c / M.HERD.run + k / M.HERD.per + i * 0.17), p = rt.at(u), q = rt.at(Math.min(u + 0.01, 1)), q0 = rt.at(Math.max(u - 0.01, 0));
          Q1.setFromAxisAngle(YUP, Math.atan2(-(q.z - q0.z), q.x - q0.x));
          herd.put(p.x, p.y + 0.02 * Math.abs(Math.sin(TAU * (c * 2 + k / 3))), p.z, west * ends(u, 0.06) * smooth(u - 0.02, u + 0.04, smooth(0, 1, west)), Q1); } });
        herd.end();
      }
      map.flush();
    });
  }

  // ---------- 6.3: the bison, on a log scale; a reservation divided by allotment ----------
  {
    const X = ST.bison;
    const B = graphBoard(root, { at: [X - 7.6, -3.1, 0], x: [0, 100], y: [2, 8], unit: [0.06, 0.72], grid: [10, 1], ticks: [20, 1] });
    const hg = asm('herd', root, { title: "들소, 1800–1900", sub: "수천만 마리에서 약 천 마리" });
    const curveL = liveCurve(B, hg, { pal: 'red', r: 0.045, name: "무리(알려진 양 끝 사이는 개략적)" });
    const yb = Math.log10(M.BISON.lo), yt = Math.log10(M.BISON.hi);
    part(hg, box(0.16, (yt - yb) * B.uy, 0.08, 0.02), { pal: 'red', tone: 'hi', name: "추정 30–60 million마리", pos: [B.P(0, 0).x, B.P(0, (yb + yt) / 2).y, 0.05] });
    putAt(B, dot(hg, { name: `호너데이의 집계, ${M.BISON.y1}`, r: 0.1 }), M.BISON.y1 - 1800, Math.log10(M.BISON.left), 0.06);
    const head = home0(dot(hg, { pal: 'red', r: 0.1, name: "현재" }));
    region(B, hg, { pal: 'dark', opacity: 0.16, name: "가죽 사냥" }).set(() => 2, () => 8, M.BISON.hunt[0] - 1800, M.BISON.hunt[1] - 1800);
    // a herd beside the chart: one figure for each million bison (the count between the known ends is schematic)
    const bg = asm('bisonherd', root, { title: "한 무리", sub: "한 마리가 백만 마리" });
    const bgeo = (() => { const b = new THREE.BoxGeometry(0.22, 0.12, 0.1); b.translate(0, 0.1, 0); const hp = new THREE.SphereGeometry(0.075, 10, 8); hp.translate(0.07, 0.17, 0);
      const pos = [...b.toNonIndexed().attributes.position.array, ...hp.toNonIndexed().attributes.position.array], nor = [...b.toNonIndexed().attributes.normal.array, ...hp.toNonIndexed().attributes.normal.array];
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g; })();
    part(bg, box(6.9, 0.06, 1.5, 0.02), { pal: 'base', tone: 'faint', name: "평원", pos: [X - 4.6, -3.85, 1.2] });
    const herd = swarm(bg, bgeo, 60, { pal: 'dark', tone: 'mid', name: "들소", o: [X - 4.6, -3.8, 1.2], r: 4 });
    // each figure grazes a little way and back, facing one way or the other (fixed at build)
    const spots = Array.from({ length: 60 }, () => [X - 7.8 + rand() * 6.4, 0.55 + rand() * 1.3, rand() * TAU, new THREE.Quaternion().setFromAxisAngle(YUP, (rand() - 0.5) * 0.9 + (rand() < 0.5 ? 0 : Math.PI))]);
    // the wars on the chart's top edge: a dot rises in each one's year, the latest named above
    const warDots = M.WARS.map(w => { const d = home0(dot(hg, { pal: 'ink', r: 0.075, name: `${w.name}, ${w.y}` })); putAt(B, d, w.y - 1800, 7.9, 0.08); return d; });
    // the reservation: 12 × 12 plots, first one holding; then allotted, the rest sold
    const D = M.DAWES, n = D.n, sz = 0.4, C = V(X + 2.4, -2.4, 0.4);
    const rg = asm('reserve', root, { title: "할당(도스법, 1887)", sub: "부족 토지를 가족별 구획으로 나누고 “잉여지”는 판매" });
    const sg = asm('settlers', root, { title: "정착민에게 판매", sub: "“잉여지”와 팔렸거나 잃은 할당지" });
    const plotG = new THREE.BoxGeometry(1, 1, 1); plotG.translate(0, 0.5, 0);
    const held = swarm(rg, plotG, n * n, { pal: 'red', tone: 'mid', name: "인디언 소유 토지", o: C.toArray(), r: 4 });
    const sold = swarm(sg, plotG, n * n, { pal: 'blue', tone: 'mid', name: "정착민에게 팔린 땅", o: C.toArray(), r: 4 });
    const plots = Array.from({ length: n * n }, (_, i) => ({ x: C.x + ((i % n) - (n - 1) / 2) * sz, z: C.z + (Math.floor(i / n) - (n - 1) / 2) * sz, r: rand() }));
    const order = [...plots].sort((a, b) => b.r - a.r);            // first sold first
    const farms = order.slice(0, 9).map(p => { const h = house(sg, { w: 0.2, d: 0.16, h: 0.13, roof: 'blue', name: "정착민의 농장" }); h.position.set(p.x, C.y + 0.1, p.z); home0(h); return { h, p }; });
    part(rg, box(n * sz + 0.3, 0.08, n * sz + 0.3, 0.02), { pal: 'base', tone: 'faint', name: "보호 구역", pos: [C.x, C.y - 0.04, C.z] });
    let yr = 1800, dy = D.y, left = n * n;
    labels.push(...[0, 20, 40, 60, 80, 100].map(x => ({ cls: 'tick', html: `${1800 + x}`, at: () => B.P(x, 2).add(V(0.15, -0.22, 0)) })),
      ...[2, 3, 4, 5, 6, 7, 8].map(y => ({ cls: 'tick', html: ['100', '1,000', '10,000', '100,000', "1 million", "10 million", "100 million"][y - 2], at: () => B.P(0, y).add(V(-0.12, 0, 0)) })),
      mark("들소(로그 눈금)", () => B.P(10, 8.45), 'axis'), mark("30–60백만 (추정)", () => B.P(25, 7.0)),
      mark(`약 1,000마리(호너데이, ${M.BISON.y1})`, () => B.P(66, 2.55)), mark("가죽 사냥", () => B.P(77.5, 7.35), 'axis'),
      ...captions(M.WARS, () => frac(M.T(LIVE.s, 'bison') / M.BRUN.run) < 0.94 ? yr : -Infinity, w => B.P(Math.min(w.y - 1800, 84), 8.45), w => `${w.y} · ${w.name}`, 5),
      mark("공동 소유의 보호 구역", () => dy < D.y + 0.5 ? V(C.x, C.y + 0.55, C.z - n * sz / 2 - 0.45) : null),
      mark("할당지: 한 가족당 160에이커", () => dy >= D.y + 0.5 ? V(C.x, C.y + 0.55, C.z - n * sz / 2 - 0.45) : null),
      { ...mark('', () => dy > D.y + 2 ? V(C.x, C.y - 0.2, C.z + n * sz / 2 + 0.6) : null), text: () => "파랑: 정착민에게 판매" });
    ups.push(s => {
      const c = M.T(s, 'bison'), u = frac(c / M.BRUN.run);
      yr = M.bisonYear(c);
      curveL.set(x => M.bisonLog(1800 + x), 0, Math.max(yr - 1800, 0.3));
      putAt(B, head, yr - 1800, M.bisonLog(yr), 0.08);
      // a figure per million: the last one fades as the count falls through it, rather than vanishing
      const nb = Math.min(60, 10 ** M.bisonLog(yr) / 1e6);
      herd.begin(); for (let i = 0; i < Math.ceil(nb); i++) { const [x, z, a, q] = spots[i]; herd.put(x + 0.08 * Math.sin(TAU * c / M.BRUN.run * 2 + a), -3.8, z, smooth(0, 1, clamp01(nb - i)), q); } herd.end();
      M.WARS.forEach((w, i) => warDots[i].scale.setScalar(Math.max(smooth(w.y - 1800 - 1.5, w.y - 1800, yr - 1800), 1e-3)));
      const cd = M.T(s, 'bison'); dy = M.dawesYear(cd);
      const ud = M.dawesU(cd), split = M.ramp(ud, 0.06, 0.13, 0.97), keep = M.dawesKeep(cd);
      held.begin(); sold.begin(); left = 0;
      // a plot passes to settlers as the share held falls through it: the red sinks while the blue rises in its place
      for (const p of plots) {
        const s1 = sz * (1 - 0.1 * split), o = smooth(keep, keep + 0.05, p.r);
        if (o < 1) held.put(p.x, C.y, p.z, s1, Q0, (0.1 + 0.08 * split) * (1 - o), s1);
        if (o > 0) sold.put(p.x, C.y, p.z, s1, Q0, 0.08 * o, s1);
        if (p.r < keep) left++;
      }
      held.end(); sold.end();
      for (const { h, p } of farms) h.scale.setScalar(Math.max(smooth(keep, keep + 0.05, p.r), 1e-3));
    });
    LIVE.bison = () => ({ left, total: n * n });
  }

  // ---------- 6.4: the New South: a sharecropper's year; a mill; Louisiana's voters ----------
  {
    const X = ST.south, G = -1.4;
    const fg = asm('field', root, { title: "소작", sub: "한 가족이 수확물의 일부를 대가로 지주의 땅을 경작한다" });
    part(fg, box(11, 0.1, 6.2, 0.03), { pal: 'base', tone: 'faint', name: "땅", pos: [X, G - 0.05, 0] });
    for (let r = 0; r < 5; r++) part(fg, box(5.0, 0.06, 0.22, 0.02), { pal: 'paper', tone: 'lo', name: "면화 이랑", pos: [X - 1.2, G + 0.03, -1.6 + r * 0.55] });
    const stalks = swarm(fg, cyl(0.025, 0.4, 6), 50, { pal: 'dark', tone: 'lo', name: "목화 식물", o: [X - 1.2, G, -0.5], r: 4 });
    const bolls = swarm(fg, new THREE.SphereGeometry(0.08, 10, 8), 50, { pal: 'paper', tone: 'mid', name: "목화 꼬투리", o: [X - 1.2, G, -0.5], r: 4 });
    const plants = Array.from({ length: 50 }, (_, i) => [X - 3.5 + (i % 10) * 0.5, -1.6 + Math.floor(i / 10) * 0.55, rand()]);
    const cab = asm('cabin', root, { title: "소작농의 오두막", sub: "가진 것이라곤 노동력뿐인 가족" });
    house(cab, { w: 0.8, d: 0.6, h: 0.45, roof: 'red', name: "객실" }).position.set(X - 4.6, G, 1.8);
    const pl = asm('planter', root, { title: "지주", sub: "수확의 절반을 소작료로 가져간다" });
    house(pl, { w: 1.6, d: 1.0, h: 0.85, roof: 'blue', name: "지주의 집" }).position.set(X + 3.6, G, -1.9);
    const st = asm('store', root, { title: "물품 공급 상인", sub: "작물 저당: 씨앗과 식량을 외상으로 주고 면화로 갚는다" });
    house(st, { w: 1.1, d: 0.8, h: 0.6, roof: 'blue', name: "시골 가게" }).position.set(X + 3.4, G, 1.7);
    const bales = Array.from({ length: M.CROP.bales }, () => home0(part(cab, box(0.3, 0.24, 0.22, 0.03), { pal: 'red', tone: 'hi', name: "목화 곤포" })));
    const mill = asm('mill', root, { title: "신남부의 산업", sub: "방직 공장, 담배, 버밍햄의 철과 강철" });
    factory(mill, { s: 1.5, teeth: 4, name: "방직 공장" }).position.set(X - 2.0, G, -3.6);
    const millSmoke = smoke(mill, V(X - 2.0 + 0.96 - 0.18, G + 1.2, -3.6 - 0.225), { name: "공장 연기", s: 1.3 });
    // the family: two adults and three children, one to a row, picking down the rows and carrying the cotton home
    const fam = crowd(fg, 5, { pal: 'red', tone: 'mid', name: "소작인의 가족", o: [X - 1.2, G, 0], r: 6 });
    const famS = [1, 0.95, 0.8, 0.72, 0.66];
    // a railroad coach with its partition: Louisiana's Separate Car Act (1890), upheld in Plessy v. Ferguson (1896)
    const co = asm('coach', root, { title: "“분리 객차”", sub: "루이지애나, 1890년. 1896년 플레시 대 퍼거슨 판결에서 합헌" });
    part(co, box(2.4, 0.62, 0.7, 0.05), { pal: 'paper', tone: 'mid', name: "Coach", pos: [X + 0.5, G + 0.45, 3.1], mat: shadeMat('paper', { opacity: 0.35 }) });
    part(co, box(0.05, 0.6, 0.66, 0.01), { pal: 'red', tone: 'hi', name: "칸막이", pos: [X + 0.5, G + 0.45, 3.1], ex: [0, 0.8, 0] });
    for (const dx of [-0.8, 0.8]) for (const dz of [-0.3, 0.3]) { const w = cyl(0.12, 0.05, 16); w.rotateX(Math.PI / 2); part(co, w, { pal: 'ink', tone: 'mid', name: "바퀴", pos: [X + 0.5 + dx, G + 0.12, 3.1 + dz] }); }
    part(co, box(4.2, 0.03, 0.1, 0.01), { pal: 'dark', tone: 'lo', name: "레일", pos: [X + 0.5, G + 0.015, 3.1] });
    // Louisiana's registered Black voters, before and after the 1898 constitution
    const vg = asm('vote', root, { title: "루이지애나의 투표권 박탈", sub: "등록된 흑인 유권자, 1896년과 1904년" });
    const B = graphBoard(root, { at: [X + 5.2, G + 0.3, -1.5], x: [0, 2.4], y: [0, 140], unit: [1.0, 0.025], grid: [0, 20], ticks: [1, 20], axes: true });
    const vb = bars(B, vg, 2, { pal: 'red', name: "등록된 흑인 유권자" });
    const tip = (x, y) => B.P(x, y).add(V(0, 0.22, 0.1));
    labels.push(mark('cabin', () => V(X - 4.6, G + 1.15, 1.8)), mark('landowner', () => V(X + 3.6, G + 2.35, -1.9)), mark("상인의 가게", () => V(X + 3.4, G + 1.75, 1.7)),
      mark("방직 공장", () => V(X - 2.3, G + 1.6, -3.6)), mark("“분리 객차”(1890)", () => V(X + 0.5, G + 1.05, 3.1)),
      ...[20, 40, 60, 80, 100, 120].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.08, 0, 0)) })), mark('thousands', () => B.P(-0.3, 153), 'axis'),
      mark(`${M.LA_REG[0][0]}: ${M.thousands(M.LA_REG[0][1])}`, () => la1 > 0.95 ? tip(0.65, M.LA_REG[0][1] / 1000) : null),
      mark("1898년 헌법", () => la2 > 0.3 && la2c < 0.9 ? tip(1.75, Math.max(la2v, 6)) : null),
      mark(`${M.LA_REG[1][0]}: ${M.thousands(M.LA_REG[1][1])}`, () => la2 > 0.3 && la2c > 0.97 ? tip(1.75, 6) : null),
      mark("루이지애나", () => B.P(1.2, 162), 'board'));
    let la1 = 1, la2 = 1, la2c = 1, la2v = M.LA_REG[1][1] / 1000;
    const spot = [V(X - 4.0, G, 2.25), V(X + 3.0, G, -1.1), V(X + 2.6, G, 2.4)];
    ups.push(s => {
      const c = M.T(s, 'south'), u = M.cropU(c);
      // the bolls open over the summer and are picked where the family passes along the rows (0.28–0.42)
      const grow = smooth(0.02, 0.28, u), x0 = X - 3.7, x1 = X + 1.1;
      stalks.begin(); bolls.begin();
      for (const [x, z, r] of plants) { const tp = 0.28 + 0.14 * (x - x0) / (x1 - x0); stalks.put(x, G + 0.2, z, 1, Q0, 1); bolls.put(x + 0.05 * (r - 0.5), G + 0.42, z, grow * (1 - smooth(tp - 0.006, tp + 0.006, u)) * (0.8 + 0.4 * r)); }
      stalks.end(); bolls.end();
      fam.begin();
      famS.forEach((sc, k) => {
        const zr = -1.6 + k * 0.55 + 0.26, a = smooth(0.2 + k * 0.006, 0.27, u), b = smooth(0.28, 0.42, u), d = smooth(0.43, 0.5 + k * 0.006, u);
        const hx = X - 4.15 + k * 0.22, hz = 2.55;   // by the cabin door
        const px = hx + a * (x0 - hx) + b * (x1 - x0) + d * (hx - x1), pz = hz + a * (zr - hz) + d * (hz - zr);
        fam.put(px, G + 0.015 * Math.abs(Math.sin(TAU * c * 2 + k)), pz, sc);
      });
      fam.end();
      millSmoke.tick(c, 4);
      bales.forEach((b, i) => {
        const a = smooth(0.42 + i * 0.01, 0.47 + i * 0.01, u), toOwner = i < M.CROP.bales * M.CROP.owner, mv = toOwner ? smooth(0.5 + i * 0.015, 0.62 + i * 0.015, u) : smooth(0.66 + (i - 3) * 0.015, 0.8 + (i - 3) * 0.015, u);
        const k = toOwner ? i : i - 3, from = T1.copy(spot[0]).add(V((k % 3) * 0.33, 0.12 + 0, (Math.floor(i / 3)) * 0.26)), to = T2.copy(spot[toOwner ? 1 : 2]).add(V((k % 3) * 0.33, 0.12, 0));
        b.position.copy(from).lerp(to, mv); b.position.y += 0.5 * Math.sin(Math.PI * mv);
        b.scale.setScalar(Math.max(a * (1 - smooth(0.88, 0.96, u)), 1e-3));
      });
      // 1896 rises; then the 1904 bar rises to match it and collapses under the 1898 constitution; both rewind at the end
      la1 = smooth(0.02, 0.12, u) * (1 - smooth(0.94, 1, u));
      la2 = smooth(0.4, 0.47, u) * (1 - smooth(0.94, 1, u));
      la2c = smooth(0.5, 0.7, u); la2v = lerp(M.LA_REG[0][1], M.LA_REG[1][1], la2c) / 1000 * la2;
      vb.set([[0.3, 1.0, M.LA_REG[0][1] / 1000 * la1], [1.4, 2.1, la2v]]);
    });
  }

  // ---------- 6.5: a Bessemer converter; U.S. steel output ----------
  {
    const X = ST.steel, H = V(X - 2.2, 1.3, 0);
    const cg = asm('converter', root, { title: "베세머 전로", sub: "녹은 철에 공기를 불어 넣으면 탄소가 타 없어진다" });
    for (const dz of [-1.35, 1.35]) part(cg, box(0.2, 2.6, 0.2, 0.03), { pal: 'dark', tone: 'mid', name: "기둥", pos: [H.x, H.y - 1.3, dz] });
    const ax = cyl(0.12, 2.9, 16); ax.rotateX(Math.PI / 2); part(cg, ax, { pal: 'ink', tone: 'mid', name: "트러니언" , pos: H.toArray() });
    const pivot = new THREE.Group(); pivot.position.copy(H); cg.add(pivot);
    const prof = [[0.01, -1.15], [0.7, -1.15], [0.95, -0.8], [1.02, -0.1], [0.95, 0.45], [0.6, 0.98], [0.42, 1.28], [0.44, 1.32]].map(([r, y]) => new THREE.Vector2(r, y));
    part(pivot, new THREE.LatheGeometry(prof, 48, Math.PI * 0.3, Math.PI * 1.4), { pal: 'dark', tone: 'mid', name: "전로(단면)", mat: dbl('dark'), ex: [0, 0, -1.2] });
    const bath = part(pivot, new THREE.SphereGeometry(0.88, 32, 16, 0, TAU, Math.PI * 0.55, Math.PI * 0.45), { pal: 'red', tone: 'hi', name: "녹은 철이 강철이 되다", pos: [0, -0.28, 0] });
    const tuy = part(pivot, cyl(0.5, 0.25, 24), { pal: 'ink', tone: 'mid', name: "송풍구(공기 상자)", pos: [0, -1.27, 0], ex: [0, -0.6, 0] });
    const blasts = [-0.35, 0, 0.35].map(dx => ({ a: arrow(pivot, 'blue', { r: 0.03, head: 0.14, headR: 0.07, name: "공기 송풍" }), dx }));
    const spark = swarm(cg, new THREE.SphereGeometry(0.045, 8, 6), 40, { pal: 'red', tone: 'hi', name: "불꽃과 화염", o: H.toArray(), r: 5 });
    // the blow's flame from the mouth: it flickers while the air is on
    const flG = new THREE.ConeGeometry(0.3, 1, 20); flG.translate(0, 0.5, 0);
    const flame = home0(part(pivot, flG, { pal: 'red', tone: 'hi', name: "송풍의 불꽃", pos: [0, 1.3, 0], mat: shadeMat('red', { opacity: 0.55 }) }));
    const sp = Array.from({ length: 40 }, () => [rand() * TAU, 0.6 + rand() * 0.8, rand()]);
    const lg = asm('ladle', root, { title: "국자와 틀", sub: "철이 들어가 강철이 나온다" });
    const lad = new THREE.Group(); lad.position.set(X + 0.2, 1.6, 0); lg.add(lad); home0(lad);
    // the ladle hangs from an overhead crane: it comes in full, pours, and is hoisted away to refill
    part(lg, box(2.0, 0.14, 1.1, 0.02), { pal: 'dark', tone: 'mid', name: "크레인 거더", pos: [X - 0.1, 3.9, -0.4] });
    const cable = rod(lg, { r: 0.018, pal: 'ink', name: "크레인 케이블" });
    const bail = new THREE.TorusGeometry(0.5, 0.025, 6, 24, Math.PI); part(lad, bail, { pal: 'ink', tone: 'mid', name: "국자 손잡이", pos: [0, 0.34, 0] });
    part(lad, new THREE.LatheGeometry([[0.01, -0.35], [0.4, -0.35], [0.5, 0.3], [0.52, 0.34]].map(([r, y]) => new THREE.Vector2(r, y)), 32), { pal: 'dark', tone: 'mid', name: "철 국자", mat: dbl('dark') });
    const ladIron = part(lad, cyl(0.42, 0.4, 24), { pal: 'red', tone: 'mid', name: "녹은 선철", pos: [0, 0.0, 0] });
    // ingot molds: open-topped boxes; the steel rises inside each in turn
    const molds = [-0.5, 0, 0.5].map(dz => { for (const [w, d, ox, oz] of [[0.45, 0.06, 0, -0.17], [0.45, 0.06, 0, 0.17], [0.06, 0.4, -0.2, 0], [0.06, 0.4, 0.2, 0]]) part(lg, box(w, 0.8, d, 0.01), { pal: 'dark', tone: 'mid', name: "잉곳 틀", pos: [X - 4.6 + ox, -0.85, dz * 1.2 + oz] });
      const m = home0(part(lg, box(0.34, 0.72, 0.28, 0.02), { pal: 'red', tone: 'hi', name: "강철 잉곳", pos: [X - 4.6, -1.25, dz * 1.2] })); m.geometry.translate(0, 0.36, 0); return m; });
    part(lg, box(4.2, 0.1, 3.2, 0.02), { pal: 'base', tone: 'faint', name: "바닥", pos: [X - 2.6, -1.3, 0] });
    const pour = rod(cg, { r: 0.07, pal: 'red', name: "쏟아지는 금속" });
    const O = graphBoard(root, { at: [X + 1.6, -1.2, -0.6], x: [0, 45], y: [0, 11], unit: [0.115, 0.4], grid: [5, 1], ticks: [5, 2] });
    const og = asm('output', root, { title: "미국의 강철 생산량", sub: "연간 백만 롱톤" });
    const ob = bars(O, og, M.STEEL.length, { pal: 'red', name: "강철 생산량" });
    const og2 = M.STEEL.map(() => 0);   // how far each bar has risen this loop
    labels.push(...[0, 10, 20, 30, 40].map(x => ({ cls: 'tick', html: `${1860 + x}`, at: () => O.P(x, 0).add(V(0.15, -0.22, 0)) })),
      ...[2, 4, 6, 8, 10].map(y => ({ cls: 'tick', html: `${y}`, at: () => O.P(0, y).add(V(-0.08, 0, 0)) })), mark("백만 롱톤", () => O.P(1, 11.5), 'axis'),
      ...M.STEEL.map(([y, t], i) => mark(`${(t / 1e6).toFixed(2)}`, () => og2[i] > 0.95 ? O.P(y - 1860, t / 1e6 + 0.55) : null, 'tick')),
      mark('converter', () => V(H.x - 1.4, H.y + 1.7, 0)), mark('air', () => V(H.x + 0.7, H.y - 1.9, 0.6)),
      mark("선철", () => lad.position.clone().add(V(0.15, 0.85, 0))), mark("잉곳 틀", () => V(X - 4.6, -1.3, 2.3)));
    ups.push(s => {
      const c = M.T(s, 'steel'), u = M.bessU(c);
      // one swing per loop: lying toward the ladle to take the iron, upright for the blow, over to pour, and back
      // through upright to the ladle again (so the loop's end meets its start)
      const tilt = 1.2 * (1 - smooth(0.12, 0.2, u)) - 1.75 * smooth(0.7, 0.78, u) * (1 - smooth(0.88, 1, u)) + 1.2 * smooth(0.88, 1, u);
      pivot.rotation.z = -tilt;
      const lt = smooth(0.02, 0.07, u) * (1 - smooth(0.13, 0.19, u)), away = smooth(0.2, 0.34, u) - smooth(0.82, 0.97, u);
      lad.position.set(X + 0.2, 1.6 + 1.5 * away, -0.8 * away);
      lad.rotation.z = 1.4 * lt; ladIron.scale.set(1, Math.max(1 - smooth(0.05, 0.17, u) + smooth(0.4, 0.5, u), 1e-3), 1);
      setRod(cable, T3.set(lad.position.x, 3.82, lad.position.z), lad.localToWorld(T2.set(0, 0.84, 0)));
      bath.scale.setScalar(Math.max(smooth(0.05, 0.16, u) * (1 - smooth(0.74, 0.9, u)), 1e-3));
      const blow = smooth(0.2, 0.24, u) * (1 - smooth(0.58, 0.64, u));
      blasts.forEach(({ a, dx }, i) => setArrow(a, T1.set(dx, -1.55, 0), T2.set(0, 0.4 + 0.5 * blow * (0.8 + 0.2 * Math.sin(TAU * (c * 2 + i / 3))), 0), blow > 0.02 ? 1 : 0));
      pivot.updateMatrixWorld(true); lad.updateMatrixWorld(true);
      const mouth = pivot.localToWorld(T1.set(0, 1.35, 0)).clone();
      flame.visible = blow > 0.01;
      flame.scale.set(blow * (0.9 + 0.1 * Math.sin(TAU * c * 4)), Math.max(blow * (1.1 + 0.3 * Math.sin(TAU * c * 3) + 0.15 * Math.sin(TAU * c * 5)), 1e-3), blow * (0.9 + 0.1 * Math.cos(TAU * c * 4)));
      spark.begin();
      if (blow > 0.02) for (const [a, v, ph] of sp) { const t = frac(c + ph); spark.put(mouth.x + Math.cos(a) * v * 0.6 * t, mouth.y + 2.4 * v * t - 2.2 * t * t, mouth.z + Math.sin(a) * v * 0.6 * t, blow * (1 - t)); }
      spark.end();
      const inS = smooth(0.06, 0.08, u) * (1 - smooth(0.15, 0.17, u)), outS = smooth(0.76, 0.78, u) * (1 - smooth(0.88, 0.9, u));
      // the stream thickens and thins rather than switching; the pour into the molds moves from one to the next
      if (inS > 0.01) setRod(pour, lad.localToWorld(T2.set(-0.5, 0.32, 0)).clone(), mouth);
      else if (outS > 0.01) setRod(pour, mouth, T3.set(X - 4.6, -0.5, lerp(-0.6, 0.6, smooth(0.78, 0.89, u))));
      else pour.visible = false;
      if (pour.visible) { const w = Math.max(inS, outS); pour.scale.x = pour.scale.z = w; }
      molds.forEach((m, i) => m.scale.set(1, Math.max(smooth(0.78 + i * 0.035, 0.83 + i * 0.035, u) * (1 - smooth(0.95, 1, u)), 1e-3), 1));
      // the output bars rise decade by decade, hold, and sink at the loop's end
      M.STEEL.forEach((_, i) => { og2[i] = smooth(0.03 + i * 0.09, 0.12 + i * 0.09, u) * (1 - smooth(0.95, 1, u)); });
      ob.set(M.STEEL.map(([y, t], i) => og2[i] > 1e-3 ? [y - 1860 - 1.2, y - 1860 + 1.2, t / 1e6 * og2[i]] : null));
    });
  }

  // ---------- 6.6: vertical integration (Carnegie) and horizontal (Standard Oil) ----------
  {
    const X = ST.trust, G = -1.2;
    const vg = asm('vertical', root, { title: "수직 통합: 카네기 철강", sub: "한 회사가 광석에서 레일까지 모든 단계를 소유한다" });
    const ZV = -2.4;
    part(vg, box(8.6, 0.12, 1.6, 0.03), { pal: 'red', tone: 'mid', name: "하나의 소유주", pos: [X, G - 0.06, ZV] });
    const sx = i => X - 3.6 + i * 1.45, top = [];
    // the stages, left to right
    part(vg, new THREE.ConeGeometry(0.42, 0.5, 6), { pal: 'dark', tone: 'mid', name: "철광석 광산", pos: [sx(0), G + 0.25, ZV] }); top.push(V(sx(0), G + 0.55, ZV));
    ship(vg, { s: 0.8, name: "광석 운반선" }).position.set(sx(1), G, ZV); top.push(V(sx(1), G + 0.45, ZV));
    loco(vg, { s: 2.2, name: "철도" }).position.set(sx(2), G, ZV); top.push(V(sx(2), G + 0.6, ZV));
    for (let k = 0; k < 3; k++) part(vg, new THREE.SphereGeometry(0.2, 16, 8, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "코크스 가마", pos: [sx(3) - 0.42 + k * 0.42, G, ZV] });
    top.push(V(sx(3), G + 0.4, ZV));
    factory(vg, { s: 1.0, teeth: 3, name: "제철소" }).position.set(sx(4), G, ZV); top.push(V(sx(4), G + 0.8, ZV));
    const vSmoke = smoke(vg, V(sx(4) + 0.48 - 0.12, G + 0.8, ZV - 0.15), { name: "공장 연기", n: 5 });
    for (let k = 0; k < 4; k++) part(vg, box(0.9, 0.07, 0.12, 0.01), { pal: 'ink', tone: 'mid', name: "레일과 빔", pos: [sx(5), G + 0.05 + k * 0.08, ZV - 0.2 + (k % 2) * 0.2] });
    top.push(V(sx(5), G + 0.5, ZV));
    const ore = home0(part(vg, new THREE.SphereGeometry(0.13, 16, 10), { pal: 'red', tone: 'hi', name: "광석이 강철이 되다" }));
    const hg = asm('standard', root, { title: "수평 통합: 스탠더드 오일", sub: "경쟁 정유소를 매수하거나 망하게 한다" });
    const rv = asm('rivals', root, { title: "경쟁 정유소", sub: "독립 상태였다가 매수되거나 쫓겨난다" });
    const SC = V(X, G, 2.1);
    part(hg, cyl(0.75, 0.9, 32), { pal: 'red', tone: 'mid', name: "스탠더드 오일", pos: [SC.x, G + 0.45, SC.z] });
    const N = M.STD.n, refs = Array.from({ length: N }, (_, i) => {
      const a = TAU * i / N + 0.1, g = new THREE.Group(); root.add(g); home0(g);
      const tankR = part(g, cyl(0.2, 0.42, 20), { pal: 'red', tone: 'mid', name: "이제 스탠더드 오일 소유가 된 정유소", pos: [0, 0.21, 0] });
      const tankP = part(g, cyl(0.2, 0.42, 20), { pal: 'paper', tone: 'mid', name: "독립 정유소", pos: [0, 0.21, 0] });
      part(g, cyl(0.035, 0.6, 8), { pal: 'dark', tone: 'mid', name: "정유소 굴뚝", pos: [0.2, 0.3, 0.1] });
      hg.add(tankR); rv.add(tankP); tankR.position.copy(V(0, 0.21, 0)); tankP.position.copy(V(0, 0.21, 0));
      return { g, a, tankR, tankP, rank: (i * 7) % N };
    });
    let yr = M.STD.y0, share = 0;
    labels.push(...M.CHAIN.map((t, i) => mark(t, () => V(sx(i), G - 0.3, ZV + 0.95))),
      mark("카네기 철강: 수직", () => V(X, G + 1.6, ZV - 0.4), 'board'), { ...mark('', () => V(SC.x, G, SC.z + 2.75)), text: () => `스탠더드 오일: 수평<br>${Math.floor(yr + 1e-3)} · 미국 정유의 ${Math.round(share * 100)}%` },
      mark("경쟁 정유소", () => V(SC.x + 4.1, G + 0.5, SC.z + 0.3)));
    ups.push(s => {
      const c = M.T(s, 'trust'), v = frac(c / M.VERT.run) * (M.CHAIN.length - 1 + 0.6), i = Math.min(Math.floor(v), M.CHAIN.length - 2), w = smooth(0.15, 0.85, v - i);
      // the ore grows in at the mine, hops stage to stage stretching toward a rail, and fades out at the end of the line
      const sIn = smooth(0, 0.25, v), st = lerp(1 + i * 0.25, 1 + (i + 1) * 0.25, w);
      if (v < M.CHAIN.length - 1) { ore.position.copy(top[i]).lerp(top[i + 1], w); ore.position.y += 0.6 * Math.sin(Math.PI * w); ore.scale.set(st * sIn, sIn / Math.sqrt(st), sIn / Math.sqrt(st)); }
      else { const o = Math.max(1 - smooth(M.CHAIN.length - 1, M.CHAIN.length - 0.4, v), 1e-3), e = 1 + (M.CHAIN.length - 1) * 0.25; ore.position.copy(top[M.CHAIN.length - 1]); ore.scale.set(e * o, o / Math.sqrt(e), o / Math.sqrt(e)); }
      vSmoke.tick(c, 4);
      yr = M.stdYear(c); share = M.stdShare(yr);
      const owned = share * N;
      // a refinery taken over is drawn in: its white tank sinks as the red one rises in its place
      for (const r of refs) {
        const k = clamp01(owned - r.rank), rad = lerp(2.9, 1.2, smooth(0, 1, k)), o = smooth(0.25, 0.75, k);
        r.g.position.set(SC.x + rad * Math.cos(r.a), G, SC.z + rad * Math.sin(r.a) * 0.75);
        r.tankR.visible = o > 0.005; r.tankP.visible = o < 0.995;
        r.tankR.scale.set(1, Math.max(o, 1e-3), 1); r.tankP.scale.set(1, Math.max(1 - o, 1e-3), 1);
        r.tankR.position.set(r.g.position.x, G + 0.21 * o, r.g.position.z); r.tankP.position.set(r.g.position.x, G + 0.21 * (1 - o), r.g.position.z);
      }
    });
  }

  // ---------- 6.7: unions and the great strikes on a timeline ----------
  {
    const X = ST.labor, L = M.LRUN, W = 13;
    const tg = asm('tl', root, { title: "노동, 1865–1900", sub: "노조와 대파업" });
    part(tg, box(W + 4.4, 0.06, 6.6, 0.03), { pal: 'board', tone: 'faint', name: "게시판", pos: [X, -0.06, -0.5] });
    const TL = timeline(tg, { at: [X, 0, 2.2], from: L.y0, to: L.y1, width: W, step: 1, label: 5, name: "연도" });
    const ug = asm('unions', root, { title: "노조", sub: "지역과 전국, 숙련과 비숙련" });
    // each union's bar draws out behind the moving year, from its founding to its end (a unit box, stretched)
    const ubars = M.UNIONS.map(un => home0(part(ug, box(1, 0.12, 0.26, 0.03), { pal: 'red', tone: 'mid', name: un.name, pos: [TL.X(un.a).x, 0.06, 1.4 - un.row * 0.6] })));
    const sg = asm('strikers', root, { title: "대규모 파업", sub: '1877, 1886, 1892, 1894' });
    const fg = asm('troops', root, { title: "군대와 핑커턴", sub: "주 민병대, 연방군, 사설 경비원" });
    const crowdM = crowd(sg, 4 * 14, { pal: 'red', tone: 'mid', name: "파업 노동자", o: [X, 0, -2.2], r: 10 });
    const ppl = Array.from({ length: 14 }, () => [(rand() - 0.5) * 0.9, (rand() - 0.5) * 0.7]);
    const troops = M.STRIKES.map(() => home0(army(fg, { pal: 'blue', s: 0.9, name: "군대" })));
    const cur = home0(part(tg, box(0.04, 0.5, 6.0, 0.01), { pal: 'red', tone: 'hi', name: "이 해", pos: [X, 0.25, -0.5] }));
    let yr = L.y0;
    labels.push(...TL.tickLabels(), ...M.UNIONS.map(un => mark(`${un.name}, ${un.a}`, () => yr > un.a + 0.5 ? V((TL.X(un.a).x + TL.X(Math.min(yr, un.b)).x) / 2, 0.3, 1.4 - un.row * 0.6 - 0.25) : null)),
      ...M.STRIKES.map((k, i) => mark(`${k.name}, ${k.y}`, () => yr > k.y - 0.4 ? V(TL.X(k.y).x, 1.0, -2.2 - 0.5 - (i % 2) * 0.55) : null)));
    ups.push(s => {
      const c = M.T(s, 'labor'); yr = M.laborYear(c);
      cur.position.x = TL.X(yr).x;
      M.UNIONS.forEach((un, i) => { const b = Math.min(Math.max(yr, un.a), un.b), w = TL.X(b).x - TL.X(un.a).x, m = ubars[i];
        m.visible = w > 0.01; m.scale.set(Math.max(w, 1e-3), 1, 1); m.position.x = TL.X(un.a).x + w / 2; });
      crowdM.begin();
      // each strike: the crowd gathers (people arriving one after another), sways, and is pushed back as the troops
      // advance; then it scatters
      M.STRIKES.forEach((k, i) => {
        const x = TL.X(k.y).x, push = smooth(k.y + 0.3, k.y + 1.0, yr), end = 1 - smooth(k.y + 1.4, k.y + 2.2, yr);
        ppl.forEach(([dx, dz], j) => { const on = smooth(k.y - 0.6 + j * 0.03, k.y - 0.1 + j * 0.03, yr) * end;
          crowdM.put(x + dx * 0.7 - 0.45 * push + 0.03 * Math.sin(TAU * (c + j / 14)), 0, -2.2 + dz * (1 + 0.4 * push), on * 1.05); });
        const on = smooth(k.y - 0.2, k.y + 0.2, yr) * end;
        const t = troops[i]; t.position.set(x + 1.6 - 1.2 * smooth(k.y + 0.1, k.y + 0.9, yr), 0, -2.2 + 0.4); t.rotation.y = Math.PI; t.scale.setScalar(Math.max(on, 1e-3));
      });
      crowdM.end();
    });
  }

  // ---------- 6.8: immigration by country, decade by decade, and the ships to New York ----------
  {
    const F = FIT.immig, ag = asm('atl', root, { title: "유럽과 북아메리카", sub: "이민자들이 온 곳" });
    const map = hexMap(ag, 'atlantic', { ...F.opts, name: "육지", graticule: 10 });
    const GROUPS = { ireland: ["아일랜드"], uk: ['United Kingdom'], germany: ["독일"], scand: ["노르웨이", "스웨덴", "덴마크"], nwOther: ["네덜란드", "벨기에", "룩셈부르크", "프랑스", "스위스"],
      italy: ["이탈리아"], ah: ["오스트리아", "헝가리", "체코", "슬로바키아", "슬로베니아", "크로아티아", "보스니아 헤르체고비나"], russia: ['Russia', "폴란드", "리투아니아", "라트비아", "에스토니아", "벨라루스", "우크라이나", "몰도바", "핀란드"],
      south: ["그리스", "포르투갈", "스페인", "루마니아"] };
    const og = asm('old', root, { title: "“구” 이민", sub: "북유럽과 서유럽" }), ng = asm('new', root, { title: "“신” 이민", sub: "남유럽과 동유럽" });
    const lay = Object.fromEntries(Object.entries(GROUPS).map(([k, list]) => [k, map.layer(M.OLD.includes(k) ? og : ng, { where: t => list.includes(t.country), pal: M.OLD.includes(k) ? 'blue' : 'red', lift: 1, grow: 0, name: list.join(', ') })]));
    const us = map.layer(ag, { where: t => t.country === 'USA', pal: 'paper', lift: 0.05, name: "미국" }); us.all(1);
    const sh = asm('ships', root, { title: "뉴욕행 증기선", sub: "1880년대에는 대서양 횡단에 약 10일" });
    const NY = [-74.04, 40.69];
    const ROUTES = [
      { from: "퀸스타운", g: ['ireland'], pts: [[-8.29, 51.85], [-20, 50], [-45, 45], [-62, 41.5], NY] },
      { from: "리버풀", g: ['uk', 'scand'], pts: [[-2.98, 53.41], [-5.5, 52.2], [-10, 51], [-40, 46.5], [-60, 42.4], NY] },
      { from: "르아브르", g: ['nwOther'], pts: [[0.11, 49.49], [-5, 48.8], [-25, 46.5], [-55, 42], NY] },
      { from: "브레멘", g: ['germany', 'ah'], pts: [[8.58, 53.54], [4, 53.2], [1.4, 51.2], [-5, 49.2], [-30, 45.5], [-58, 41.2], NY] },
      { from: "함부르크", g: ['russia'], pts: [[9.99, 53.55], [7, 54.3], [3, 53.8], [-3, 50.4], [-28, 44.5], [-56, 40.5], NY] },
      { from: "나폴리", g: ['italy', 'south'], pts: [[14.27, 40.85], [9, 38.6], [-5.6, 36.0], [-25, 37.6], [-52, 38.9], NY] },
    ].map(R => { const pal = R.g.some(k => M.NEW.includes(k)) ? 'red' : 'blue', rt = map.route(sh, R.pts, { pal, r: 0.03, lift: 0.04, name: `${R.from}발 뉴욕행` });
      return { ...R, rt, ships: [0, 1].map(() => home0(ship(sh, { s: 0.45, name: `${R.from}발 증기선`, masts: 1 }))) }; });
    const eg = asm('ellis', root, { title: "엘리스 섬", sub: "연방 이민 심사소, 1892년" });
    map.pin(eg, NY[0], NY[1], { pal: 'red', name: "엘리스 섬, 뉴욕", s: 1.4 });
    // the decades, on graph paper standing at the back of the map
    const B = graphBoard(root, { at: [ST.immig - 4.0, 0.6, F.P(0, 64)[2] - 0.8], x: [0, 5], y: [0, 6], unit: [1.6, 0.62], grid: [1, 1], ticks: [1, 1] });
    const dg = asm('decades', root, { title: "10년 단위 이민자", sub: "구와 신, 백만 명(국토안보부)" });
    const bo = bars(B, dg, 5, { pal: 'blue', name: "구 이민" }), bn = bars(B, dg, 5, { pal: 'red', name: "신 이민" });
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    labels.push(...M.DECADES.map((d, i) => ({ cls: 'tick', html: d, at: () => B.P(i + 0.5, 0).add(V(0, -0.22, 0)) })),
      ...[1, 2, 3, 4, 5, 6].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.08, 0, 0)) })), mark('millions', () => B.P(0.2, 6.35), 'axis'),
      mark("아일랜드", () => P(-14.0, 53.3, 0.4)), mark("영국", () => P(-4.5, 59.3, 0.4)), mark("독일", () => P(5.5, 55.6, 0.4)), mark("스칸디나비아", () => P(14, 62, 1.4)),
      mark("이탈리아", () => P(13.5, 37.2, 0.4)), mark('Austria-Hungary', () => P(24.5, 42.6, 0.4)), mark("러시아 제국", () => P(32, 54, 2.0)),
      mark("뉴욕", () => P(-73.5, 39.2, 1.3)),
      // the decade, large, in mid-Atlantic
      ...M.DECADES.map((dd, i) => mark(dd, () => Math.min(4, Math.floor(d)) === i ? P(-38, 34, 0.2) : null, 'board')));
    let d = 0;
    ups.push(s => {
      const c = M.T(s, 'immig'); d = M.immD(c);
      for (const [k, L] of Object.entries(lay)) { const v = M.immAt(k, c); L.all(0.08 + v / 1.6e6); }
      for (const R of ROUTES) {
        const v = R.g.reduce((a, k) => a + M.immAt(k, c), 0), sc = Math.sqrt(v / 1.5e6);
        R.ships.forEach((sp, k) => { const u = frac(c / M.IRUN.per + k / 2 + R.pts[0][0] * 0.01); ride(sp, R.rt, u); sp.scale.setScalar(Math.max(sc * ends(u, 0.05), 1e-3)); });
      }
      // each decade's pair of bars rises in its turn; all sink together as the last decade hands back to the first
      const di = Math.floor(d), w = d - di, back = 1 - smooth(4.72, 4.98, d);
      bo.set(M.DECADES.map((_, i) => i <= di ? [i + 0.1, i + 0.48, M.oldN(i) / 1e6 * (i < di ? 1 : smooth(0, 0.5, w)) * back] : null));
      bn.set(M.DECADES.map((_, i) => i <= di ? [i + 0.52, i + 0.9, M.newN(i) / 1e6 * (i < di ? 1 : smooth(0, 0.5, w)) * back] : null));
      map.flush();
    });
  }

  // ---------- 6.9: Chinese exclusion in the numbers; a settlement house ----------
  {
    const X = ST.chinese;
    const B = graphBoard(root, { at: [X - 7.2, -1.8, 0], x: [0, 6], y: [0, 140], unit: [0.85, 0.03], grid: [1, 20], ticks: [1, 20] });
    const cg = asm('asia', root, { title: "중국과 일본에서 온 이민자", sub: "10년 단위(국토안보부)" });
    const bc = bars(B, cg, 6, { pal: 'red', name: "중국에서" }), bj = bars(B, cg, 6, { pal: 'blue', name: "일본에서" });
    const xg = asm('excl', root, { title: "1882년 중국인 배제법", sub: "중국인 노동자 입국 금지: 국적에 따라 한 민족을 막은 최초의 법" });
    const xr = rod(xg, { r: 0.04, pal: 'red', name: "중국인 배제법, 1882" });   // drawn up in its decade, in front of the bars
    const hg = asm('hull', root, { title: "시카고의 헐 하우스(1889)", sub: "인보관: 수업, 동아리, 유치원" });
    const HC = V(X + 2.2, -1.8, -0.4);
    part(hg, box(6.0, 0.06, 4.6, 0.02), { pal: 'base', tone: 'faint', name: "거리", pos: [HC.x, HC.y - 0.03, HC.z + 0.8] });
    house(hg, { w: 2.6, d: 1.6, h: 1.3, roof: 'base', name: "헐 하우스" }).position.copy(HC);
    for (let k = 0; k < 4; k++) part(hg, cyl(0.06, 0.9, 12), { pal: 'paper', tone: 'mid', name: "현관 기둥", pos: [HC.x - 0.9 + k * 0.6, HC.y + 0.45, HC.z + 1.05] });
    // the old mansion's face: a door and two storeys of tall windows
    part(hg, box(0.36, 0.62, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: "현관문", pos: [HC.x, HC.y + 0.31, HC.z + 0.81] });
    for (const wy of [0.42, 1.0]) for (const wx of [-1.0, -0.55, 0.55, 1.0]) part(hg, box(0.2, 0.34, 0.02, 0.005), { pal: 'base', tone: 'mid', name: "창문", pos: [HC.x + wx, HC.y + wy, HC.z + 0.81] });
    part(hg, box(2.4, 0.08, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "현관 지붕", pos: [HC.x, HC.y + 0.94, HC.z + 1.05] });
    const ig = asm('newcomers', root, { title: "이민자 이웃", sub: "이탈리아인, 그리스인, 러시아계 유대인, 독일인, 아일랜드인" });
    const walkers = crowd(ig, 14, { pal: 'paper', tone: 'mid', name: "이웃", o: HC.toArray(), r: 4 });
    const workers = crowd(hg, 3, { pal: 'red', tone: 'mid', name: "인보관 활동가", o: HC.toArray(), r: 2 });
    let di = 0;
    labels.push(...M.CHN_DEC.map((dd, i) => ({ cls: 'tick', html: dd, at: () => B.P(i + 0.5, 0).add(V(0, -0.22, 0)) })),
      ...[20, 40, 60, 80, 100, 120, 140].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.08, 0, 0)) })), mark('thousands', () => B.P(0.2, 148), 'axis'),
      mark("배제법, 1882", () => di >= 3 ? B.P(3.3, 104).add(V(0.85, 0, 0.1)) : null), mark('China', () => B.P(2.3, 142)), mark("일본", () => B.P(4.6, 125)),
      mark("헐 하우스", () => V(HC.x, HC.y + 2.2, HC.z)));
    ups.push(s => {
      const c = M.T(s, 'chinese'), u = frac(c / M.SRUN.run), g = d => smooth(d / 7 + 0.02, d / 7 + 0.12, u) * (1 - smooth(0.94, 1, u));
      di = Math.min(5, Math.floor(u * 7));
      bc.set(M.CHN.map((v, i) => [i + 0.1, i + 0.5, v / 1000 * g(i)])); bj.set(M.JPN.map((v, i) => [i + 0.5, i + 0.9, v / 1000 * g(i)]));
      const gx = g(3); setRod(xr, B.P(3.2, 0, 0.2), B.P(3.2, Math.max(145 * gx, 0.5), 0.2)); xr.visible = gx > 0.01;
      walkers.begin();
      for (let k = 0; k < 14; k++) { const w = frac(c / M.SRUN.run * 2 + k / 14), x = lerp(-2.8, 0, smooth(0, 0.45, w)), z = lerp(2.6, 1.0, smooth(0.3, 0.5, w)), sc = (1 - smooth(0.45, 0.5, w)) * smooth(0, 0.04, w) + smooth(0.6, 0.65, w) * (1 - smooth(0.96, 1, w));
        const out = w > 0.6; walkers.put(HC.x + (out ? lerp(0.2, 2.8, smooth(0.65, 1, w)) : x), HC.y, HC.z + (out ? lerp(1.0, 2.7, smooth(0.65, 0.8, w)) : z) + 0.15 * Math.sin(k), sc); }
      walkers.end();
      workers.begin(); for (let k = 0; k < 3; k++) workers.put(HC.x - 0.5 + k * 0.5, HC.y, HC.z + 1.35); workers.end();
    });
  }

  // ---------- 6.10: the middle class: offices, a department store, a library, a streetcar suburb ----------
  {
    const X = ST.city, G = -1.2;
    part(root, box(11.5, 0.08, 4.6, 0.02), { pal: 'base', tone: 'faint', name: "땅", pos: [X, G - 0.04, 0] });
    const tw = asm('tower', root, { title: "사무실 탑", sub: "관리자와 사무원: 화이트칼라 노동" });
    for (let f = 0; f < 10; f++) part(tw, box(1.0, 0.22, 1.0, 0.01), { pal: f % 2 ? 'paper' : 'base', tone: 'mid', name: "사무실 층(시카고의 홈 인슈어런스 빌딩, 1885처럼 10층)", pos: [X - 4.7, G + 0.11 + f * 0.23, -0.9], ex: [0, f * 0.05, 0] });
    const dg = asm('store2', root, { title: "백화점", sub: "마셜 필드, 메이시스, 워너메이커스" });
    part(dg, box(2.0, 1.1, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "백화점", pos: [X - 3.0, G + 0.55, -0.9] });
    for (let k = 0; k < 4; k++) part(dg, box(0.36, 0.42, 0.04, 0.01), { pal: 'base', tone: 'lo', name: "진열창", pos: [X - 3.7 + k * 0.47, G + 0.3, -0.24] });
    const lg = asm('library', root, { title: "무료 도서관", sub: "카네기의 기부: 부의 복음" });
    part(lg, box(1.6, 0.7, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "도서관", pos: [X - 1.0, G + 0.35, -0.9] });
    for (let k = 0; k < 4; k++) part(lg, cyl(0.06, 0.7, 12), { pal: 'paper', tone: 'mid', name: "기둥", pos: [X - 1.55 + k * 0.37, G + 0.35, -0.3] });
    const ped = new THREE.Shape([new THREE.Vector2(-0.85, 0), new THREE.Vector2(0.85, 0), new THREE.Vector2(0, 0.35)]), pg = new THREE.ExtrudeGeometry(ped, { depth: 1.4, bevelEnabled: false }); pg.translate(0, 0, -0.7);
    part(lg, pg, { pal: 'base', tone: 'mid', name: "페디먼트", pos: [X - 1.0, G + 0.7, -0.6] });
    const sb = asm('suburb', root, { title: "전차 교외", sub: "도심에서 전차로 닿는 단독 주택" });
    for (let k = 0; k < 8; k++) house(sb, { w: 0.6, d: 0.5, h: 0.38, roof: 'red', name: "교외 주택" }).position.set(X + 1.3 + (k % 4) * 1.1, G, k < 4 ? -1.2 : 1.7);
    const cg = asm('streetcar', root, { title: "전기 노면 전차", sub: "1888년부터: 도시가 노선을 따라 퍼진다" });
    for (const dz of [0.25, 0.55]) part(cg, box(10.6, 0.03, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: "레일", pos: [X, G + 0.015, dz] });
    part(cg, box(10.6, 0.02, 0.02, 0.005), { pal: 'ink', tone: 'mid', name: "가공선", pos: [X, G + 1.25, 0.4] });
    const car = new THREE.Group(); cg.add(car); home0(car);
    part(car, box(1.2, 0.5, 0.48, 0.05), { pal: 'paper', tone: 'mid', name: "전차", pos: [0, 0.38, 0] });
    part(car, box(1.3, 0.06, 0.54, 0.02), { pal: 'red', tone: 'mid', name: "전차 지붕", pos: [0, 0.66, 0] });
    const pole = cyl(0.015, 0.75, 6); pole.rotateZ(-0.6); part(car, pole, { pal: 'ink', tone: 'mid', name: "트롤리 폴", pos: [0.2, 0.95, 0] });
    for (const dx of [-0.4, 0.4]) { const w = cyl(0.09, 0.5, 16); w.rotateX(Math.PI / 2); part(car, w, { pal: 'ink', tone: 'mid', name: "바퀴", pos: [dx, 0.09, 0] }); }
    for (let k = 0; k < 4; k++) part(car, box(0.18, 0.16, 0.5, 0.01), { pal: 'base', tone: 'lo', name: "전차 창", pos: [-0.39 + k * 0.26, 0.48, 0] });
    // four commuters: each walks from a suburban house to the car, rides in, walks into an office or the store,
    // and goes home the same way in the evening
    const riders = crowd(cg, 4, { pal: 'red', tone: 'mid', name: "사무원과 관리자", o: [X, G, 0.4], r: 8 });
    const homeAt = [0, 1, 4, 6].map(k => V(X + 1.3 + (k % 4) * 1.1, G, k < 4 ? -0.85 : 1.35)), work = [V(X - 4.7, G, -0.35), V(X - 4.5, G, -0.35), V(X - 3.3, G, -0.2), V(X - 2.7, G, -0.2)];
    labels.push(mark('offices', () => V(X - 4.7, G + 2.75, -0.9)), mark("백화점", () => V(X - 3.0, G + 1.5, -0.9)), mark('library', () => V(X - 1.0, G + 1.4, -0.9)),
      mark("전차 교외", () => V(X + 2.9, G + 1.2, -1.2)), mark('streetcar', () => V(car.position.x, G + 1.55, 0.4)));
    let u = 0;
    ups.push(s => {
      const c = M.T(s, 'city'); u = frac(c / M.CITY.run);
      const x = M.sweep(c, X + 4.6, X - 4.0, M.CITY.run);
      car.position.set(x, G, 0.4);
      riders.begin();
      for (let k = 0; k < 4; k++) {
        const seat = T1.set(x - 0.4 + k * 0.27, G + 0.15, 0.4), h = homeAt[k], d = work[k], e = k * 0.008;
        // home → car (0–0.06), ride (0.06–0.38), car → work (0.38–0.45), inside (0.45–0.55), work → car (0.55–0.62),
        // ride home (0.62–0.94), car → home (0.94–1)
        const p = T2;
        if (u < 0.06) p.copy(h).lerp(seat, smooth(e, 0.06, u));
        else if (u < 0.38) p.copy(seat);
        else if (u < 0.5) p.copy(seat).lerp(d, smooth(0.38, 0.45 - e, u));
        else if (u < 0.62) p.copy(d).lerp(seat, smooth(0.55 + e, 0.62, u));
        else if (u < 0.94) p.copy(seat);
        else p.copy(seat).lerp(h, smooth(0.94, 1 - e, u));
        const vis = smooth(0, 0.03, u) * (1 - smooth(0.43, 0.45, u)) + smooth(0.55, 0.57, u) * (1 - smooth(0.97, 1, u));
        riders.put(p.x, p.y, p.z, 0.95 * vis);
      }
      riders.end();
    });
  }

  // ---------- 6.11: a dumbbell tenement, cut away; Riis's camera on the sidewalk ----------
  {
    const X = ST.tenement, G = -1.6, FH = 0.62, W = 2.6, D = 5.2;
    const tg = asm('tenement', root, { title: "아령형 공동주택", sub: "뉴욕의 1879년 설계: 한 층에 4가구" });
    // the floor plan: full width at front and rear, pinched in the middle for the air shaft
    const ind = 0.45, sh = new THREE.Shape([[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, -0.9], [W / 2 - ind, -0.9], [W / 2 - ind, 0.9], [W / 2, 0.9], [W / 2, D / 2], [-W / 2, D / 2], [-W / 2, 0.9], [-W / 2 + ind, 0.9], [-W / 2 + ind, -0.9], [-W / 2, -0.9]].map(([x, z]) => new THREE.Vector2(x, z)));
    const slab = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }); slab.rotateX(Math.PI / 2);
    for (let f = 0; f <= M.TEN.floors; f++) part(tg, slab, { pal: f === M.TEN.floors ? 'base' : 'paper', tone: 'mid', name: f === M.TEN.floors ? "지붕" : "바닥", pos: [X, G + f * FH + 0.06, 0], ex: [0, f * 0.25, 0] });
    for (let f = 0; f < M.TEN.floors; f++) {
      const y = G + f * FH + FH / 2 + 0.03, wall = (w, d, x, z, nm = "벽") => part(tg, box(w, FH - 0.06, d, 0.005), { pal: 'paper', tone: 'lo', name: nm, pos: [X + x, y, z], ex: [0, f * 0.25, 0] });
      wall(W, 0.05, 0, -D / 2);                                   // rear wall
      wall(0.05, D / 2 - 0.9, -W / 2, -(D / 2 + 0.9) / 2); wall(0.05, D / 2 - 0.9, -W / 2, (D / 2 + 0.9) / 2);   // left wall, front and rear parts
      wall(0.05, 1.8, -W / 2 + ind, 0, "통풍구 벽"); wall(ind, 0.05, -W / 2 + ind / 2, -0.9, "통풍구 벽"); wall(ind, 0.05, -W / 2 + ind / 2, 0.9, "통풍구 벽");
      wall(0.04, D / 2 - 0.9, 0, -(D / 2 + 0.9) / 2, "칸막이"); wall(0.04, D / 2 - 0.9, 0, (D / 2 + 0.9) / 2, "칸막이");
      wall(W - 2 * ind, 0.04, 0, -0.9, "칸막이"); wall(W - 2 * ind, 0.04, 0, 0.9, "칸막이");
    }
    // next door: the neighbor whose matching notch makes the shaft
    const ng = asm('shaft', root, { title: "통풍구", sub: "이론상 안쪽 방에 빛과 공기" });
    const nb = new THREE.ExtrudeGeometry(sh, { depth: M.TEN.floors * FH, bevelEnabled: false }); nb.rotateX(Math.PI / 2); nb.translate(0, M.TEN.floors * FH, 0);
    part(ng, nb, { pal: 'base', tone: 'mid', name: "옆 공동주택", pos: [X - W, G + 0.06, 0] });
    const fg = asm('families', root, { title: "가족들", sub: "한 아파트에 한 가족, 흔히 하숙인과 함께" });
    const fam = crowd(fg, M.TEN_PEOPLE, { pal: 'red', tone: 'mid', name: "거주자", o: [X, G, 0], r: 6 });
    const homes = [];
    for (let f = 0; f < M.TEN.floors; f++) for (const [ax, az] of [[-0.6, 1.75], [0.6, 1.75], [-0.6, -1.75], [0.6, -1.75]]) for (let p = 0; p < M.TEN.per; p++) homes.push([X + ax + (p % 3 - 1) * 0.22, G + f * FH + 0.09, az + (Math.floor(p / 3) - 0.5) * 0.4]);
    const rg = asm('riis', root, { title: "제이컵 리스의 카메라", sub: "공동주택 생활의 섬광 사진, 1887–1890" });
    const RC = V(X + 2.6, G, 4.0);
    for (let k = 0; k < 3; k++) { const a = TAU * k / 3, l = cyl(0.015, 0.8, 6); part(rg, l, { pal: 'ink', tone: 'mid', name: "삼각대", pos: [RC.x + 0.12 * Math.cos(a), G + 0.38, RC.z + 0.12 * Math.sin(a)], rot: [0.15 * Math.sin(a), 0, -0.15 * Math.cos(a)] }); }
    part(rg, box(0.3, 0.24, 0.28, 0.02), { pal: 'ink', tone: 'mid', name: "카메라", pos: [RC.x, G + 0.86, RC.z] });
    const flash = home0(part(rg, new THREE.SphereGeometry(0.22, 20, 14), { pal: 'red', tone: 'hi', name: "마그네슘 섬광", pos: [RC.x + 0.1, G + 1.2, RC.z] }));
    pawn(rg, { pal: 'paper', name: "제이컵 리스", s: 1.6 }).position.set(RC.x + 0.55, G, RC.z + 0.15);
    part(root, box(8.5, 0.05, 2.0, 0.02), { pal: 'base', tone: 'faint', name: "인도", pos: [X + 0.5, G - 0.025, 3.9] });
    let n = 0;
    const roof = G + M.TEN.floors * FH + 0.45;
    labels.push(mark("통풍구", () => V(X - W / 2, roof, 0)), mark("앞쪽 아파트", () => V(X - 0.8, G, D / 2 + 1.0)),
      mark("뒤쪽 아파트", () => V(X + W / 2 + 1.0, G + M.TEN.floors * FH + 0.4, -D / 2)), mark("리스의 카메라", () => V(RC.x + 0.4, G + 1.75, RC.z)));
    ups.push(s => {
      const c = M.T(s, 'tenement'), u = frac(c / M.TEN.run);
      n = M.tenN(c);
      // residents move in one after another (each grows in as the count passes it), and all move out at the loop's end
      const nf = M.TEN_PEOPLE * M.ramp(u, 0.04, 0.6, 0.93);
      fam.begin(); homes.forEach(([x, y, z], i) => fam.put(x, y, z, 0.8 * smooth(0, 1, clamp01(nf - i)))); fam.end();
      flash.scale.setScalar(Math.max(smooth(0.66, 0.675, u) * (1 - smooth(0.68, 0.76, u)) * 1.15, 1e-3));
    });
  }

  // ---------- 6.12: the government at home and abroad: Alaska, Hawaii, sea lanes; laws and cases on a line ----------
  {
    const F = FIT.world, wg = asm('globe', root, { title: "태평양과 아메리카", sub: "시장, 석탄 보급소, 섬" });
    const map = hexMap(wg, 'world', { ...F.opts, name: "육지", graticule: 15 });
    const akg = asm('alaska', root, { title: "알래스카, 1867", sub: "러시아로부터 $7.2 million에 구입" });
    const ak = map.layer(akg, { where: t => t.state === 'AK', pal: 'red', lift: 0.6, name: "알래스카" });
    const usl = map.layer(wg, { where: t => t.country === 'USA' && t.state !== 'AK', pal: 'paper', lift: 0.2, name: "미국" }); usl.all(1);
    // Hawaii is smaller than this map's tiles: its islands as hexes of their own
    const hg = asm('hawaii', root, { title: "하와이", sub: "왕국. 농장주들의 공화국(1894). 1898년 병합" });
    const isl = [[-155.5, 19.6, 1.0], [-156.3, 20.8, 0.6], [-158.0, 21.45, 0.55], [-159.5, 22.05, 0.5]];
    const hexG = cyl(1, 1, 6); hexG.translate(0, 0.5, 0);
    const hw = { blue: [], dark: [], red: [] };
    for (const pal of ['blue', 'dark', 'red']) for (const [lo, la, s] of isl) { const p = map.P(lo, la); const m = part(hg, hexG, { pal, tone: 'mid', name: "하와이 제도", pos: [p.x, p.y - map.h, p.z] }); m.scale.set(0.22 * s, map.h + 0.3, 0.22 * s); hw[pal].push(m); }
    // Pearl Harbor (1887) and Washington, the first Pan-American Conference (1889): pins that rise in their years
    const gp = [[-157.97, 21.35, 1887.5, "진주만, 1887"], [-77.04, 38.9, 1889, "워싱턴: 범미 회의, 1889"]].map(([lo, la, y, n], i) => ({ y, g: map.pin(i ? wg : hg, lo, la, { pal: 'red', name: n, s: 1.1 }) }));
    const rg = asm('routes', root, { title: "해상 항로", sub: "아시아와 라틴 아메리카 시장으로" });
    const lanes = [[[-122.42, 37.77], [-140, 30], [-157.86, 21.3], [-169.5, 24]], [[-74.0, 40.7], [-74.5, 30], [-79.8, 22.5], [-79.9, 9.4]]].map(pts => map.route(rg, pts, { pal: 'blue', r: 0.035, lift: 0.04, arc: 0.02, name: "증기선 항로" }));
    const boats = lanes.map(l => home0(ship(rg, { s: 0.45, masts: 1, name: "증기선" })));
    // the line of laws, cases and acquisitions, along the front
    const zF = F.P(-110, 3)[2] + 1.6, TL = timeline(root, { at: [ST.world, 0, zF], from: M.GRUN.y0, to: M.GRUN.y1, width: 22, step: 1, label: 5, name: "연도" });
    const lg = asm('govtl', root, { title: "법, 판례, 영토 획득", sub: "빨강: 해외. 먹색: 국내" });
    const pegs = M.GOV.map(e => home0(part(lg, cyl(0.09, 1, 14), { pal: e.abroad ? 'red' : 'ink', tone: 'mid', name: e.what, pos: [TL.X(e.y).x, 0.06, zF - 0.05] })));
    const cur = home0(part(lg, box(0.04, 0.6, 0.6, 0.01), { pal: 'red', tone: 'hi', name: "이 해", pos: [0, 0.3, zF] }));
    let yr = M.GRUN.y0;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    labels.push(...TL.tickLabels(), mark("러시아령 아메리카", () => yr < M.ALASKA.y ? P(-150, 72.5, 0.4) : null), mark(`Alaska, ${M.ALASKA.y}`, () => yr >= M.ALASKA.y ? P(-150, 72.5, 0.4) : null),
      ...captions([{ y: 0, t: "하와이 왕국" }, { y: M.HAWAII.coup, t: "하와이 공화국" }, { y: M.HAWAII.y, t: `하와이, ${M.HAWAII.y}년 병합` }], () => yr, () => P(-156.5, 14.6, 0.4), e => e.t),
      mark("샌프란시스코", () => P(-121, 36.2)), mark("일본과 중국으로", () => P(-163, 31.5)), mark("파나마", () => P(-78, 7.5)),
      mark("진주만", () => yr >= 1887.5 ? P(-148.0, 24.5, 0.3) : null),
      ...captions(M.GOV, () => frac(M.T(LIVE.s, 'world') / M.GRUN.run) < 0.94 ? yr : -Infinity, () => V(ST.world, 1.3, zF - 0.3), e => `${Math.floor(e.y)}: ${e.what}`));
    ups.push(s => {
      const c = M.T(s, 'world'); yr = M.govYear(c);
      ak.all(smooth(M.ALASKA.y - 1.5, M.ALASKA.y, yr));
      // Hawaii's islands sink in one colour as they rise in the next: kingdom, planters' republic, annexed
      const wt = { blue: 1 - smooth(M.HAWAII.coup - 0.5, M.HAWAII.coup, yr), red: smooth(M.HAWAII.y - 0.5, M.HAWAII.y, yr) };
      wt.dark = 1 - wt.blue - wt.red;
      for (const k in hw) for (const m of hw[k]) { m.visible = wt[k] > 0.01; m.scale.y = (map.h + 0.3) * Math.max(wt[k], 1e-3); }
      for (const { y, g } of gp) g.scale.setScalar(Math.max(smooth(y - 0.6, y, yr), 1e-3));
      M.GOV.forEach((e, i) => pegs[i].scale.set(1, Math.max(0.1 + 0.5 * smooth(e.y - 0.3, e.y, yr), 1e-3), 1));
      pegs.forEach((p, i) => { p.position.y = 0.06 + p.scale.y / 2; });
      cur.position.x = TL.X(yr).x;
      lanes.forEach((l, i) => { const u = frac(c / (M.GRUN.run / 2) + i * 0.5); ride(boats[i], l, u); boats[i].scale.setScalar(Math.max(ends(u, 0.06), 1e-3)); });
      map.flush();
    });
  }

  // ---------- 6.13: the election of 1896 by state; electoral votes; gold against silver ----------
  {
    const F = FIT.vote, vg = asm('usvote', root, { title: "1896년 선거", sub: "브라이언(빨강) 대 매킨리(파랑)" });
    const map = hexMap(vg, 'na', { ...F.opts, name: "육지" });
    map.layer(vg, { where: t => t.country !== 'USA', pal: 'base', lift: -0.12, tone: 'lo', name: "캐나다와 멕시코" }).all(1);
    const bg = asm('bryan', root, { title: "브라이언: 민주당과 인민당", sub: "남부, 대평원, 산악 서부" });
    const mg = asm('mckinley', root, { title: "매킨리: 공화당", sub: "북동부와 중서부" });
    const tg = map.layer(vg, { where: t => ['AZ', 'NM', 'OK'].includes(t.state), pal: 'dark', lift: 0.1, name: "준주(선거인단 표 없음)" });
    const S = M.EV96, cent = {};
    for (const t of map.tiles) if (t.state && S[t.state]) { (cent[t.state] ||= [0, 0]); cent[t.state][0] += t.lon; cent[t.state][1]++; }
    const when = Object.fromEntries(Object.entries(cent).map(([k, [s, n]]) => [k, 0.06 + 0.5 * clamp01((s / n + 124) / 57)]));
    const by = side => map.layer(side === 'B' ? bg : mg, { where: t => t.state && S[t.state] && S[t.state][1] === side, pal: side === 'B' ? 'red' : 'blue', lift: 0.5, name: side === 'B' ? "브라이언이 차지" : "매킨리가 차지" });
    const LB = by('B'), LM = by('M');
    // the electoral votes, as two bars on graph paper in front of the map
    const zF = F.P(-95, 24)[2] + 2.0;
    const B = graphBoard(root, { at: [ST.vote + 4.2, -0.2, zF], x: [0, 2.2], y: [0, 300], unit: [1.5, 0.012], grid: [0, 50], ticks: [1, 50] });
    const eg = asm('ev', root, { title: "선거인단 표", sub: `${M.evOf('M')} 대 ${M.evOf('B')}. 과반은 224` });
    const eb = bars(B, eg, 2, { pal: 'red', name: "브라이언" }), em = bars(B, eg, 2, { pal: 'blue', name: "매킨리" });
    const half = rod(eg, { r: 0.02, pal: 'ink', name: "과반: 224" }); setRod(half, B.P(0, 224, 0.15), B.P(2.2, 224, 0.15));
    // the balance: one ounce of gold against ounces of silver
    const sg = asm('scale', root, { title: "금 대 은", sub: `브라이언의 조폐소에서는 16 대 1. 1896년 시장에서는 약 ${Math.round(M.MARKET_RATIO)} 대 1` });
    const BC = V(ST.vote - 5.0, -0.2, zF + 1.3);
    const CH = 0.05;   // a coin's thickness
    part(sg, box(3.4, 0.1, 1.1, 0.02), { pal: 'base', tone: 'mid', name: "염기", pos: [BC.x, BC.y + 0.05, BC.z] });
    part(sg, cyl(0.08, 2.7, 12), { pal: 'ink', tone: 'mid', name: "기둥", pos: [BC.x, BC.y + 1.35, BC.z] });
    const beam = new THREE.Group(); beam.position.set(BC.x, BC.y + 2.7, BC.z); sg.add(beam); home0(beam);
    part(beam, box(3.4, 0.09, 0.12, 0.02), { pal: 'ink', tone: 'mid', name: "보" });
    const pans = [-1.6, 1.6].map(dx => { const g = new THREE.Group(); sg.add(g); home0(g); part(g, cyl(0.5, 0.05, 28), { pal: 'paper', tone: 'mid', name: "접시" }); return { g, dx, str: rod(sg, { r: 0.015, pal: 'dark', name: "끈" }) }; });
    part(pans[0].g, box(0.42, 0.16, 0.24, 0.02), { pal: 'blue', tone: 'hi', name: "금, 1온스", pos: [0, 0.1, 0] });
    const coins = Array.from({ length: 34 }, (_, i) => part(pans[1].g, cyl(0.17, CH, 20), { pal: 'red', tone: 'mid', name: "은, 1온스", pos: [0.07 * Math.sin(i * 1.7), 0.05 + i * (CH + 0.002), 0.07 * Math.cos(i * 1.7)] }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    let ev = { B: 0, M: 0 }, oz = 0;
    labels.push(...[50, 100, 150, 200, 250, 300].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.08, 0, 0)) })),
      { ...mark('', () => B.P(0.55, ev.B + 18)), text: () => `${Math.round(ev.B)}` }, { ...mark('', () => B.P(1.65, ev.M + 18)), text: () => `${Math.round(ev.M)}` },
      mark("브라이언", () => B.P(0.55, -22)), mark('McKinley', () => B.P(1.65, -22)), mark("이기려면 224", () => B.P(1.1, 238), 'axis'),
      mark('territories', () => P(-108, 33, 0.9), 'axis'), mark('gold', () => pans[0].g.position.clone().add(V(0, 0.45, 0))),
      { ...mark('', () => pans[1].g.position.clone().add(V(0.75, 0.3 + oz * (CH + 0.002), 0))), text: () => `은: ${oz}온스` },
      mark('16 : 1', () => pans[1].g.position.clone().add(V(-0.6, 0.05 + 16 * (CH + 0.002), 0)), 'axis'));
    ups.push(s => {
      const c = M.T(s, 'vote'), u = M.voteU(c), out = 1 - smooth(0.9, 0.98, u);
      const rise = k => smooth(when[k], when[k] + 0.05, u) * out;
      LB.set(t => rise(t.state)); LM.set(t => rise(t.state)); tg.all(Math.max(out * smooth(0.02, 0.06, u), 1e-4));
      ev = { B: 0, M: 0 };
      for (const [k, [n, w, kept]] of Object.entries(S)) { const r = rise(k); if (w === 'M') { ev.M += (kept ?? n) * r; ev.B += (n - (kept ?? n)) * r; } else ev.B += n * r; }
      eb.set([[0.2, 0.9, ev.B], null]); em.set([null, [1.3, 2.0, ev.M]]);
      // coins drop onto the pan one at a time (and lift off again on the way back): the top one is still falling
      const ozf = M.sweep(c, 0, 34, M.VRUN.run); oz = Math.round(ozf);
      coins.forEach((m, i) => { const f = clamp01(ozf - i); m.visible = f > 0.01; m.scale.setScalar(Math.max(smooth(0, 0.35, f), 1e-3)); m.position.y = 0.05 + i * (CH + 0.002) + 0.9 * (1 - smooth(0, 1, f)) ** 2; });
      const ang = Math.max(-0.32, Math.min(0.32, 0.5 * (ozf / M.MARKET_RATIO - 1)));
      beam.rotation.z = -ang; beam.updateMatrixWorld(true);
      for (const p of pans) {
        const e = beam.localToWorld(T1.set(p.dx, 0, 0)).clone();
        p.g.position.set(e.x, e.y - 1.6, e.z);
        setRod(p.str, e, p.g.position.clone().add(V(0, 0.02, 0)));
      }
      map.flush();
    });
    LIVE.vote = () => ({ ev, oz });
  }

  // ---------- 6.14: the whole period on one line ----------
  {
    const X = ST.time, W = 16, L = M.TRUN;
    const pg = asm('period', root, { title: "6시기, 1865–1898", sub: "경제, 서부, 노동, 사회, 정치" });
    part(pg, box(W + 3.2, 0.06, 7.6, 0.03), { pal: 'board', tone: 'faint', name: "게시판", pos: [X - 0.6, -0.06, -0.4] });
    const TL = timeline(pg, { at: [X, 0, 2.9], from: L.y0, to: L.y1, width: W, step: 1, label: 5, name: "연도" });
    const rz = r => 2.0 - r * 1.2;
    M.ROWS.forEach((_, r) => part(pg, box(W + 0.4, 0.03, 0.9, 0.02), { pal: r % 2 ? 'board' : 'base', tone: 'faint', name: `행: ${M.ROWS[r]}`, pos: [X, 0.0, rz(r)] }));
    for (const [a, b] of M.DEPRESSIONS) part(pg, box(TL.X(b).x - TL.X(a).x, 0.05, 0.62, 0.01), { pal: 'dark', tone: 'lo', name: `불황, ${a}–${b}`, pos: [(TL.X(a).x + TL.X(b).x) / 2, 0.03, rz(0)] });
    const evg = asm('events', root, { title: "사건들", sub: "해가 지나면서 각각 솟아오른다" });
    const pegs = M.EVENTS.map(e => ({ e, m: home0(part(evg, cyl(0.1, 1, 16), { pal: 'red', tone: 'mid', name: e.what, pos: [TL.X(e.y).x, 0, rz(e.row)] })), g: home0(part(evg, cyl(0.1, 0.08, 16), { pal: 'dark', tone: 'lo', name: e.what, pos: [TL.X(e.y).x, 0.04, rz(e.row)] })) }));
    const cur = home0(part(pg, box(0.05, 0.6, 6.4, 0.01), { pal: 'red', tone: 'hi', name: "이 해", pos: [X, 0.3, -0.4] }));
    let yr = L.y0;
    labels.push(...TL.tickLabels(), ...M.ROWS.map((r, i) => mark(r, () => V(X - W / 2 - 0.9, 0.1, rz(i)), 'axis')),
      mark('depression', () => V(TL.X(1876).x, 0.5, rz(0) - 0.05), 'axis'), mark('depression', () => V(TL.X(1895).x, 0.5, rz(0) - 0.05), 'axis'),
      ...captions(M.EVENTS, () => frac(M.T(LIVE.s, 'time') / M.TRUN.run) < 0.955 ? yr : -Infinity, e => TL.X(Math.min(Math.max(e.y, L.y0 + 3), L.y1 - 3)).add(V(0, 0, 0.95)), e => `${Math.floor(e.y)} · ${e.what}`));
    ups.push(s => {
      const c = M.T(s, 'time'); yr = M.tlYear(c);
      cur.position.x = TL.X(yr).x;
      // each peg rises out of its stub a little past its height and settles back
      for (const { e, m } of pegs) { const h = smooth(e.y - 0.25, e.y + 0.05, yr), o = 0.55 * h + 0.2 * Math.sin(Math.PI * smooth(e.y - 0.1, e.y + 0.9, yr)) * h; m.visible = h > 0.01; m.scale.set(1, Math.max(o, 1e-3), 1); m.position.y = o / 2; }
    });
  }

  return { labels, update: (s, look) => { LIVE.s = s; for (const f of ups) f(s, look); } };
}
