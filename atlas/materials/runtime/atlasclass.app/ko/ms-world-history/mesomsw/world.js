// The figure for Mesopotamia: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 2.4, 2.6): blue the Tigris and Euphrates and the Phoenician ships; red the Fertile
// Crescent on the cover, then each empire in turn. Irrigation (2.1): blue the river and its flood, red the water the
// canals carry to the fields. The city (2.2): red the shrine on top of the ziggurat, where the city's god was served.
// Writing (2.3, 2.5): red the wedge being pressed and the law being read; blue the cart's wheels. Every loop closes on
// its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, ship, placed, camAt as cam, mark, mover, sc, smooth, fadeMat, tiers, wall, block, inPoly, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, canal: 44, city: 82, tablet: 122 };
const MAP = { key: 'islam', w: 24, crop: [30, 56, 24, 40] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover, 2.4, 2.6: the land between the rivers, and its empires ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "서남아시아", sub: "비옥한 초승달 지대와 그 둘레의 땅" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "육지" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const cg = asm('crescent', root, { title: "비옥한 초승달 지대", sub: "페르시아만에서 지중해까지 이어진 농경지의 호" });
    const cres = map.layer(cg, { pal: 'red', name: "비옥한 초승달 지대", where: t => inPoly(M.CRESCENT, t.lon, t.lat), grow: 0 });
    const eg = asm('empires', root, { title: "제국", sub: "한 통치자가 여러 도시 국가와 민족을 다스림" });
    const emps = M.EMPIRES.map(e => map.layer(eg, { pal: 'red', name: e.name[0].toUpperCase() + e.name.slice(1), where: t => inPoly(e.poly, t.lon, t.lat), lift: 0.16 }));
    const rg = asm('rivers', root, { title: "티그리스강과 유프라테스강", sub: "해마다 봄에 북쪽 산의 눈이 녹으면서 범람한다" });
    map.route(rg, M.TIGRIS, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "티그리스강" });
    map.route(rg, M.EUPHRATES, { pal: 'blue', tone: 'hi', r: 0.08, lift: 0.06, name: "유프라테스강" });
    const pg = asm('cities', root, { title: "도시", sub: "우루크, 우르, 바빌론, 니네베" });
    for (const c of M.CITIES) map.pin(pg, c.lon, c.lat, { pal: 'ink', name: `${c.name}: ${c.what}`, s: 1.5 });
    // Phoenician ships sail west from Tyre and back (2.6)
    const fg = asm('phoenicians', root, { title: "페니키아 상인", sub: "티레, 시돈, 비블로스에서 지중해로 항해했다" });
    const tyre = [35.2, 33.27], lane = map.route(fg, [tyre, [33.6, 33.5], [31.8, 33.8], [30.2, 34.0]], { pal: 'blue', tone: 'lo', r: 0.03, lift: 0.04, name: "항로" });
    map.pin(fg, ...tyre, { pal: 'blue', name: "티레", s: 1.2 });
    const boats = [0, 1].map(() => { const b = ship(fg, { s: 1.1, masts: 1, sail: 'blue', name: "페니키아의 배" }); b.traverse(o => { if (o.userData) o.userData.home = null; }); return b; });
    const MARK = { uruk: [0.9, 0.3], ur: [0.9, 0.9], babylon: [-1.2, 0], nineveh: [-1.2, 0] };
    labels.push(...M.CITIES.map(c => mark(c.name, () => P(c.lon, c.lat, 0.9).add(V(MARK[c.key][0], 0, MARK[c.key][1])))),
      mark("티그리스강", () => P(43.6, 35.2, 0.3).add(V(0.9, 0, 0)), 'tick'), mark("유프라테스강", () => P(40.2, 34.6, 0.3).add(V(0, 0, 0.7)), 'tick'),
      mark("페르시아만", () => P(51, 27.5, 0)), mark("지중해", () => P(32.2, 35.4, 0)), mark("페니키아", () => (lk.emp || 0) > 0.5 ? P(36.6, 34.2, 0.4) : null, 'tick'));
    let lk = {};
    ups.push((s, look) => {
      lk = look; const emp = look.emp || 0;
      cres.all(1 - emp);
      emps.forEach((L, i) => L.all(emp * M.empOn(i, s.c)));
      boats.forEach((b, j) => { const u = M.frac(s.c / 12 + j / 2), v = u < 0.5 ? 2 * u : 2 - 2 * u; b.position.copy(lane.at(v)); b.rotation.y = u < 0.5 ? Math.PI : 0; sc(b, emp * Math.sin(Math.PI * M.frac(2 * u)) ** 0.3); });
      map.flush();
    });
  }

  // ---------- 2.1 irrigation: the flood, the silt, and canals that carry water to the fields ----------
  {
    const X = ST.canal;
    part(root, box(15, 0.3, 9.5, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X, -0.15, 0.4] });
    const rg = asm('river', root, { title: "강", sub: "해마다 봄에 산의 눈이 녹으면서 불어난다" });
    const river = mover(rg, box(15, 0.3, 1.6, 0.03), { pal: 'blue', tone: 'mid', name: "강" });
    for (const z of [-3.8, -1.6]) part(rg, box(15, 0.36, 0.3, 0.03), { pal: 'base', tone: 'mid', name: "제방: 흙으로 쌓은 둑", pos: [X, 0.18, z] });
    const fm = fadeMat('blue', 0), floodSheet = mover(rg, box(14, 0.06, 7, 0.02), { pal: 'blue', tone: 'lo', name: "범람한 물", mat: fm });
    floodSheet.position.set(X, 0.32, 1.3);
    // canals: a main canal from the river, and branches between the fields
    const cg = asm('canals', root, { title: "관개 수로", sub: "도시 지도자 아래에서 농부들이 함께 파고 청소했다" });
    const CAN = [[[X - 2.6, -1.45], [X - 2.6, 4.4]], [[X - 6.6, 1.2], [X + 6.6, 1.2]], [[X - 6.6, 3.6], [X + 6.6, 3.6]]];
    for (const [[x0, z0], [x1, z1]] of CAN) part(cg, box(Math.abs(x1 - x0) + 0.3, 0.06, Math.abs(z1 - z0) + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "운하", pos: [(x0 + x1) / 2, 0.03, (z0 + z1) / 2] });
    const gate = part(cg, box(0.5, 0.5, 0.2, 0.02), { pal: 'base', tone: 'mid', name: "수문: 물을 들이려고 열었다", pos: [X - 2.6, 0.25, -1.45] });
    const drops = Array.from({ length: 18 }, () => mover(cg, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'red', tone: 'hi', name: "밭에 줄 물" }));
    // the path a drop takes: through the gate, down the main canal, then along one branch
    const paths = [1.2, 3.6].flatMap(zb => [-1, 1].map(dir => [V(X - 2.6, 0.12, -1.4), V(X - 2.6, 0.12, zb), V(X - 2.6 + dir * 4, 0.12, zb)]));
    const along = (p, u) => { const a = p[0].distanceTo(p[1]), b = p[1].distanceTo(p[2]), d = u * (a + b); return d < a ? p[0].clone().lerp(p[1], d / a) : p[1].clone().lerp(p[2], (d - a) / b); };
    // fields of grain between the canals, and the silt the flood leaves on them
    const fg = asm('fields', root, { title: "밭", sub: "수로의 물로 키운 보리와 밀" });
    const sg = asm('silt', root, { title: "침니(실트)", sub: "홍수가 남긴 기름진 진흙: 흙을 비옥하게 했다" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [], silts = [];
    for (const zc of [-0.1, 2.4]) for (const xc of [X - 4.8, X - 0.4, X + 4.0]) {
      part(fg, box(3.4, 0.05, 1.9, 0.02), { pal: 'base', tone: 'lo', name: "전기장", pos: [xc, 0.02, zc] });
      silts.push(mover(sg, box(3.3, 0.05, 1.8, 0.02), { pal: 'dark', tone: 'lo', name: "침니(실트)", pos: [xc, 0.05, zc] }));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) stalks.push(mover(fg, stalk, { pal: 'paper', tone: 'lo', name: "낟알", pos: [xc - 1.4 + i * 0.47, 0.06, zc - 0.7 + j * 0.47] }));
    }
    const farmers = [0, 1, 2].map(i => { const p = pawn(fg, { pal: 'paper', name: "농부", s: 2 }); p.position.set(X - 6.6 + i * 6.2, 0, 5.1); return p; });
    labels.push(mark('river', () => V(X + 6.2, 0.9, -2.7)), mark('levee', () => V(X + 6.4, 0.6, -1.4), 'tick'), mark('canal', () => V(X - 3.6, 0.5, -0.9), 'tick'), mark('fields', () => V(X + 5.6, 0.5, 0.1), 'tick'),
      { ...mark('', () => V(X, 3.6, 0), 'board'), text: () => M.yearStep(now) });
    ups.push(s => {
      const f = M.flood(s.c), w = M.water(s.c), g = M.grain(s.c), si = M.silt(s.c);
      river.position.set(X, 0.15 + 0.25 * f, -2.7); river.scale.y = 1 + 1.6 * f;
      fm.uniforms.uOpacity.value = 0.35 * f; floodSheet.visible = f > 0.02;
      silts.forEach(m => { m.scale.y = Math.max(si, 1e-3); m.visible = si > 0.02; });
      drops.forEach((d, i) => { const u = M.frac(s.c / 4 + i / drops.length); sc(d, w * Math.sin(Math.PI * u) ** 0.4); if (d.visible) d.position.copy(along(paths[i % 4], u)); });
      stalks.forEach(m => { m.scale.set(1, Math.max(0.7 * g, 1e-3), 1); m.visible = g > 0.02; });
      gate.position.y = 0.25 + 0.4 * w;
    });
  }

  // ---------- 2.2 a Sumerian city-state: a wall, houses, and the ziggurat at its heart ----------
  {
    const X = ST.city;
    part(root, box(15, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X + 1.5, -0.1, 0] });
    const zg = asm('ziggurat', root, { title: "지구라트", sub: "진흙 벽돌로 쌓은 계단식 신전. 꼭대기의 신전에서 도시의 신을 섬겼다" });
    const zig = tiers(zg, { n: M.ZIG.tiers, w0: 4.4, w1: 2.0, d0: 3.2, d1: 1.4, h: 0.75, pal: 'base', name: "지구라트" });
    zig.group.position.set(X, 0, -0.6);
    part(zg, box(0.7, 0.05, 2.5, 0.02), { pal: 'paper', tone: 'mid', name: "계단", pos: [X, 0.75, 1.75], rot: [0.62, 0, 0] });
    part(zg, box(1.0, 0.55, 0.8, 0.02), { pal: 'red', tone: 'mid', name: "도시의 신을 모신 신전", pos: [X, 2.25 + 0.27, -0.6] });
    const wg = asm('citywall', root, { title: "도시 성벽", sub: `우루크의 성벽은 길이가 약 ${M.URUK_WALL} km였다` });
    const W = [[X - 5, -4.4], [X + 5, -4.4], [X + 5, 4.4], [X - 5, 4.4]];
    W.forEach((a, i) => { const b = W[(i + 1) % 4]; if (i === 2) { wall(wg, a, [X + 0.8, 4.4], { h: 0.55 }); wall(wg, [X - 0.8, 4.4], b, { h: 0.55 }); } else wall(wg, a, b, { h: 0.55 }); });
    const hg = asm('homes', root, { title: "집과 작업장", sub: "진흙 벽돌로 지었고, 안뜰을 둘러싸며 좁은 길을 따라 늘어섰다" });
    for (const [hx, hz] of [[-3.8, -3.2], [-2.7, -3.2], [-3.8, -2.1], [3.6, -3.2], [3.6, -2.1], [2.5, -3.2], [-3.8, 1.6], [-2.7, 2.7], [-3.8, 2.7], [3.6, 1.6], [3.6, 2.7], [2.5, 2.7]])
      block(hg, { w: 0.95, d: 0.95, h: 0.45 + 0.15 * ((hx * 7 + hz * 3) % 2 === 0), pal: 'paper', name: "흙벽돌집", pos: [X + hx, 0, hz] });
    // people walk in through the gate with offerings and climb to the shrine
    const pg = asm('worshippers', root, { title: "제물을 가져오는 사람들", sub: "신과 신전의 창고에 바치는 곡식, 동물, 물건" });
    const walkers = Array.from({ length: M.CITY.walkers }, () => { const p = pawn(pg, { pal: 'paper', name: "예배하는 사람", s: 1.6 }); p.traverse(o => { if (o.userData) o.userData.home = null; }); return p; });
    const route = [V(X, 0, 6.2), V(X, 0, 4.4), V(X, 0, 2.9), V(X, 0.75, 1.75 - 0.9), V(X, 1.5, 0.6), V(X, 2.25, -0.1)];
    const curve = new THREE.CatmullRomCurve3(route);
    // the social classes, as a stack of slabs beside the city (widest at the bottom: most people)
    const kg = asm('classes', root, { title: "사회 계급", sub: "위에는 소수, 대부분은 농사를 지었다" });
    M.CLASSES.forEach(([nm], i) => part(kg, box(3.2 - 0.6 * i, 0.5, 1.2, 0.03), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [X + 8.4, 0.25 + 0.5 * (M.CLASSES.length - 1 - i), 0] }));
    labels.push(mark('ziggurat', () => V(X - 2.8, 2.6, -0.6)), mark('shrine', () => V(X, 3.3, -0.6), 'tick'), mark("도시 성벽", () => V(X + 5.2, 1.1, -4.6), 'tick'),
      ...M.CLASSES.map(([nm], i) => mark(nm, () => V(X + 11.6, 0.3 + 0.5 * (M.CLASSES.length - 1 - i), 0), 'tick')));
    ups.push(s => {
      walkers.forEach((p, i) => { const u = M.frac(s.c / M.CITY.run + i / walkers.length); p.position.copy(curve.getPointAt(Math.min(u / 0.9, 1))); sc(p, smooth(0, 0.06, u) * (1 - smooth(0.86, 0.92, u))); });
    });
  }

  // ---------- 2.3 writing and inventions; 2.5 Hammurabi's stele ----------
  {
    const X = ST.tablet;
    const tg = asm('tablet', root, { title: "점토판", sub: "젖은 점토에 갈대 첨필로 눌러 쓰고 단단하게 말렸다" });
    part(tg, box(3.6, 0.3, 2.6, 0.12), { pal: 'base', tone: 'mid', name: "점토판", pos: [X - 3, 0.15, 0] });
    const wedge = new THREE.ConeGeometry(0.09, 0.3, 3); wedge.rotateZ(Math.PI / 2);
    const wedges = Array.from({ length: M.WEDGES }, (_, i) => { const r = Math.floor(i / M.TABLET.per), c = i % M.TABLET.per;
      return mover(tg, wedge, { pal: 'ink', tone: 'mid', name: "부채꼴", pos: [X - 4.5 + c * 0.45 + (r % 2) * 0.12, 0.33, -0.85 + r * 0.55] }); });
    const ng = asm('newwedge', root, { title: "눌러 새기는 쐐기", sub: "설형 문자는 “쐐기 모양”이라는 뜻이다" });
    const fresh = mover(ng, wedge, { pal: 'red', tone: 'hi', name: "새 쐐기" });
    const stylus = mover(ng, cyl(0.05, 1.8, 10, 0.02), { pal: 'paper', tone: 'mid', name: "갈대 첨필" });
    // a cart on solid wheels, rolling back and forth (the wheel, about 3500 BCE)
    const wg = asm('wheel', root, { title: "바퀴", sub: "단단한 나무 바퀴, 약 3500 BCE" });
    const cart = new THREE.Group(); wg.add(cart);
    part(cart, box(1.6, 0.35, 0.9, 0.04), { pal: 'paper', tone: 'mid', name: "수레", pos: [0, 0.55, 0] });
    const wheels = [-0.5, 0.5].flatMap(x => [-0.52, 0.52].map(z => { const w = part(cart, cyl(M.CART.r, 0.1, 24), { pal: 'blue', tone: 'mid', name: "바퀴", pos: [x, M.CART.r, z], rot: [Math.PI / 2, 0, 0] }); w.userData.home = null; return w; }));
    cart.traverse(o => { if (o.userData) o.userData.home = null; });
    // the stele: a stone pillar, the king before the sun god at the top, the laws below
    const sg = asm('stele', root, { title: "함무라비 비석", sub: `모두가 볼 수 있게 돌에 새긴 약 ${M.HAMMURABI.laws}개의 법` });
    part(sg, box(1.7, 3.6, 0.6, 0.06), { pal: 'dark', tone: 'mid', name: "비석", pos: [X + 4.6, 1.8, 0] });
    part(sg, new THREE.CylinderGeometry(0.85, 0.85, 0.6, 32, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "비석", pos: [X + 4.6, 3.6, 0] });
    for (const [dx, h] of [[-0.3, 0.75], [0.3, 0.6]]) part(sg, cyl(0.12, h, 12), { pal: 'paper', tone: 'mid', name: dx < 0 ? "함무라비" : "샤마시, 정의의 신", pos: [X + 4.6 + dx, 3.15 + h / 2, 0.32] });
    const lines = Array.from({ length: M.STELE.lines }, (_, i) => part(sg, box(1.3, 0.06, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "새겨진 법", pos: [X + 4.6, 2.9 - i * 0.18, 0.31] }));
    const lg = asm('law', root, { title: "읽히는 법", sub: "다친 사람이 누구인지에 따라 처벌이 달랐다" });
    const lit = mover(lg, box(1.36, 0.1, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "읽히는 법" });
    labels.push(mark("점토판", () => V(X - 3, 0.5, 1.8)), mark('stylus', () => V(X - 1.0, 2.2, 0), 'tick'), mark("바퀴", () => V(X + 1.2, 1.4, 2.6)),
      mark("함무라비 비석", () => V(X + 4.6, 4.9, 0)),
      { ...mark('', () => V(X + 4.6, -0.8, 0.8), 'tick'), text: () => { const L = M.lawNow(now); return `law ${L.n}`; } });
    ups.push(s => {
      const n = M.pressed(s.c), fade = 1 - smooth(0.9, 0.96, M.tabU(s.c));
      wedges.forEach((w, i) => { w.visible = i < n - 1 && fade > 0.02; });
      const cur = Math.max(0, Math.min(n - 1, M.WEDGES - 1)), p = wedges[cur].position, bob = 0.25 * Math.abs(Math.sin(Math.PI * M.WEDGES * M.tabU(s.c) / 0.8));
      fresh.visible = n > 0 && fade > 0.02; fresh.position.copy(p);
      stylus.position.set(p.x - 0.43, p.y + 0.82 + bob, p.z); stylus.rotation.set(0, 0, 0.5);   // its lower tip on the new wedge
      const x = M.cartX(s.c); cart.position.set(X + 1.2 + x, 0, 2.6); wheels.forEach(w => { w.rotation.y = -x / M.CART.r; });
      const k = Math.floor(M.steleU(s.c) * M.STELE.lines); lit.position.set(X + 4.6, 2.9 - k * 0.18, 0.33);
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
