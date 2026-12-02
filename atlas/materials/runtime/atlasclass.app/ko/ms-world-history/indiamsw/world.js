// The figure for Ancient India: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 5.1, 5.5): blue the Indus and the Ganges and the wet summer monsoon winds (dry winter
// winds in grey); red the lands of the Indus civilization on the cover, then the Maurya Empire spreading from Magadha
// (5.5), its edicts as blue pins; the Himalaya raised in grey. The Indus city (5.2): red the water running in its
// covered drains, blue the Great Bath. The ideas (5.3, 5.4, 5.6): red the soul going round the cycle of rebirth, the
// spoke of the Eightfold Path being read, and the zero holding an empty place. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, homeless, block, tiers, dome, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, city: 42, ideas: 80 };
const MAP = { key: 'asia', w: 22, crop: [60, 98, 5, 38] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);
const TAU = 2 * Math.PI;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, lk = {};

  // ---------- cover, 5.1, 5.5: the subcontinent, its rivers, mountains and monsoon, and the Maurya Empire ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "남아시아", sub: "인도 아대륙" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "육지" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const hg = asm('himalaya', root, { title: "히말라야", sub: `세계에서 가장 높은 산맥. 에베레스트는 ${M.k(M.EVEREST)} m` });
    map.layer(hg, { pal: 'dark', name: "히말라야", where: t => M.inPoly(M.HIMALAYA, t.lon, t.lat), lift: 0.5, grow: 0 }).all(1);
    const ig = asm('indusland', root, { title: "인더스 문명", sub: `인더스강 가의 도시들, 약 ${M.bce(M.INDUS_AGE.from)}–${M.bce(M.INDUS_AGE.to)}` });
    const indus = map.layer(ig, { pal: 'red', name: "인더스 문명의 땅", where: t => M.inPoly(M.INDUS_LAND, t.lon, t.lat), grow: 0 });
    const mg = asm('maurya', root, { title: "마우리아 제국", sub: `${M.bce(M.MAURYA.from)}년경부터. 아소카 때 가장 컸음` });
    const maurya = map.layer(mg, { pal: 'red', name: "마우리아 제국", where: t => M.inMaurya(t.lon, t.lat) });
    const rg = asm('rivers', root, { title: "인더스강과 갠지스강", sub: "둘 다 히말라야의 눈과 비로 불어남" });
    map.route(rg, M.INDUS, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "인더스강" });
    map.route(rg, M.GANGES, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "갠지스강" });
    const pg = asm('places', root, { title: "자리", sub: "인더스의 도시들, 그리고 갠지스 평원의 도시들" });
    for (const p of M.PLACES) map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.3 });
    const eg = asm('edicts', root, { title: "아소카의 칙령", sub: "제국 곳곳의 바위와 돌기둥에 새김" });
    const edicts = M.EDICTS.map(([lo, la, nm]) => homeless(map.pin(eg, lo, la, { pal: 'blue', name: `칙령: ${nm}`, s: 1.1 })));
    // the monsoon: blue wet winds from the sea in summer, grey dry winds from the land in winter
    const wg = asm('monsoon', root, { title: "몬순", sub: "바다에서 오는 여름 바람이 농작물에 필요한 비를 가져옴" });
    const SUM = [[64, 12, 8, 7], [70, 9, 8, 7], [80, 7, 4, 8], [86, 12, 2, 8]], WIN = [[90, 26, -6, -7], [84, 24, -7, -6], [78, 22, -7, -6]];
    const wet = SUM.map(() => arrow(wg, 'blue', { r: 0.09, head: 0.5, headR: 0.22, name: "습한 여름 바람" }));
    const dry = WIN.map(() => arrow(wg, 'dark', { r: 0.07, head: 0.42, headR: 0.18, name: "건조한 겨울 바람" }));
    const OFF = { harappa: [1.6, -0.2], mohenjo: [-2.0, 0], pataliputra: [1.3, -0.4], bodhgaya: [1.3, 0.5] };
    labels.push(...M.PLACES.map(p => mark(p.name, () => P(p.lon, p.lat, 0.7).add(V(OFF[p.key][0], 0, OFF[p.key][1])))),
      mark("인더스강", () => P(70.6, 29.2, 0.3).add(V(-0.9, 0, 0)), 'tick'), mark("갠지스강", () => P(81.5, 25.8, 0.3).add(V(0, 0, -0.6)), 'tick'), mark("히말라야", () => P(84, 31.5, 1.2)),
      mark("아라비아해", () => P(64, 16, 0)), mark("벵골만", () => P(89, 15, 0)), mark("인도양", () => P(78, 6.5, 0)));
    ups.push((s, look) => {
      lk = look; const emp = look.emp || 0, mon = look.mon || 0, w = M.wind(s.c);
      indus.all(1 - emp);
      maurya.set(t => emp * M.mauryaOn(t.lon, t.lat, s.c));
      const y = M.mauryaYear(s.c), live = 1 - M.smooth(0.92, 0.99, M.mauryaU(s.c));
      edicts.forEach(e => sc(e, emp * M.smooth(M.ASHOKA.from, M.ASHOKA.from + 6, y) * live));
      const pulse = M.frac(s.c / 4);
      SUM.forEach(([lo, la, dx, dy], i) => { const a = Math.max(w, 0) * mon; const p0 = P(lo, la, 0.6), p1 = P(lo + dx, la + dy, 0.6); setArrow(wet[i], p0, p1.sub(p0).multiplyScalar(0.55 + 0.35 * pulse), a); wet[i].visible = a > 0.02; });
      WIN.forEach(([lo, la, dx, dy], i) => { const a = Math.max(-w, 0) * mon; const p0 = P(lo, la, 0.6), p1 = P(lo + dx, la + dy, 0.6); setArrow(dry[i], p0, p1.sub(p0).multiplyScalar(0.55 + 0.35 * pulse), a); dry[i].visible = a > 0.02; });
      map.flush();
    });
  }

  // ---------- 5.2 an Indus city: a grid of streets, a raised citadel with the Great Bath, covered drains ----------
  {
    const X = ST.city, [nx, nz] = M.CITY.blocks, BW = 1.9, SW = 0.6;   // block width, street width
    part(root, box(16, 0.2, 12, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X + 1, -0.1, 0] });
    const hg = asm('houses', root, { title: "구운 벽돌집", sub: "많은 집에 욕실, 우물, 안뜰이 있었음" });
    const x0 = X - 4.5, z0 = -3.5;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (const [dx, dz] of [[0, 0], [0.95, 0], [0, 0.95], [0.95, 0.95]])
      block(hg, { w: 0.85, d: 0.85, h: 0.3 + 0.18 * ((i + j + dx * 2) % 2), pal: 'paper', name: "벽돌집", pos: [x0 + i * (BW + SW) + dx, 0, z0 + j * (BW + SW) + dz] });
    // the drains: covered brick channels down the middle of each street, water running to the outfall
    const dg = asm('drains', root, { title: "덮개 있는 배수로", sub: "길 밑의 벽돌 수로가 오수를 도시 밖으로 내보냈음" });
    const sx = i => x0 - SW / 2 - 0.05 + i * (BW + SW), sz = j => z0 - SW / 2 - 0.05 + j * (BW + SW);
    const xEnd = x0 + nx * (BW + SW) - SW / 2, zEnd = z0 + nz * (BW + SW) - SW / 2;
    for (let j = 1; j < nz; j++) part(dg, box(xEnd - x0 + SW, 0.08, 0.22, 0.02), { pal: 'dark', tone: 'mid', name: "덮개 있는 배수로", pos: [(x0 - SW + xEnd) / 2, 0.04, sz(j)] });
    part(dg, box(0.22, 0.08, zEnd - z0 + SW, 0.02), { pal: 'dark', tone: 'mid', name: "본 배수로", pos: [xEnd + 0.15, 0.04, (z0 - SW + zEnd) / 2] });
    const drops = Array.from({ length: 24 }, () => mover(dg, new THREE.SphereGeometry(0.1, 10, 8), { pal: 'red', tone: 'hi', name: "오수" }));
    // each drop runs along a street's drain to the main drain, then down it to the outfall
    const runs = Array.from({ length: nz - 1 }, (_, j) => [V(x0 - SW / 2, 0.14, sz(j + 1)), V(xEnd + 0.15, 0.14, sz(j + 1)), V(xEnd + 0.15, 0.14, zEnd + 0.8)]);
    const along = (p, u) => { const a = p[0].distanceTo(p[1]), b = p[1].distanceTo(p[2]), d = u * (a + b); return d < a ? p[0].clone().lerp(p[1], d / a) : p[1].clone().lerp(p[2], (d - a) / b); };
    // the citadel: a raised platform of brick, with the Great Bath on it
    const C = [X + 8.2, 0, -1.2], cg = asm('citadel', root, { title: "성채", sub: "큰 공공 건물이 있는 높은 벽돌 단" });
    part(cg, box(4.0, 1.0, 5.0, 0.04), { pal: 'base', tone: 'mid', name: "성채 언덕", pos: [C[0], 0.5, C[2]] });
    const bg = asm('bath', root, { title: "대욕장", sub: "물이 새지 않는 벽돌 수영장. 종교적인 몸 씻기에 쓰였을지도 모름" });
    part(bg, box(2.0, 0.3, 1.4, 0.03), { pal: 'paper', tone: 'mid', name: "대욕장", pos: [C[0], 1.15, C[2] - 0.6] });
    part(bg, box(1.6, 0.06, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "대욕장의 물", pos: [C[0], 1.28, C[2] - 0.6] });
    const pg = asm('people', root, { title: "도시 사람들", sub: `모헨조다로에는 ${M.k(M.MOHENJO_POP)}명이 살았을 수도 있음` });
    const walkers = [0, 1, 2, 3].map(() => homeless(pawn(pg, { pal: 'paper', name: "도시 사람", s: 1.5 })));
    labels.push(mark('houses', () => V(x0 + 1, 1.0, z0 - 1.0)), mark("덮개 있는 배수로", () => V(x0 - 1.4, 0.4, sz(2)), 'tick'), mark('citadel', () => V(C[0], 1.9, C[2] + 2.6)), mark("대욕장", () => V(C[0], 1.8, C[2] - 1.6), 'tick'),
      mark("격자 모양의 거리", () => V(X + 1, 0.4, zEnd + 1.4), 'tick'));
    ups.push(s => {
      drops.forEach((d, i) => { const u = M.frac(s.c / M.CITY.run * 2 + i / drops.length); d.position.copy(along(runs[i % runs.length], u)); sc(d, Math.sin(Math.PI * u) ** 0.3); });
      walkers.forEach((p, i) => { const u = M.frac(s.c / M.CITY.run + i / 4), z = sz(1 + (i % (nz - 1))), x = x0 - SW / 2 + (xEnd - x0) * (i % 2 ? 1 - u : u); p.position.set(x, 0, z + 0.25); });
    });
  }

  // ---------- 5.3 the cycle of rebirth; 5.4 the wheel of the teaching; 5.6 place value with a zero ----------
  {
    const X = ST.ideas;
    // samsara: a ring with four stations; the red soul goes round it
    const R = 2.2, rgp = asm('samsara', root, { title: "삼사라", sub: "태어나고 죽고 다시 태어나는 고리. 카르마가 새 삶을 빚음" });
    part(rgp, new THREE.TorusGeometry(R, 0.08, 10, 80).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "윤회의 고리", pos: [X - 6, 0.2, 0] });
    M.SAMSARA.forEach(([u]) => part(rgp, cyl(0.25, 0.3, 20), { pal: 'base', tone: 'mid', name: "역", pos: [X - 6 + R * Math.sin(TAU * u), 0.15, R * Math.cos(TAU * u)] }));
    const soulG = asm('soul', root, { title: "영혼(아트만)", sub: "자유로워질 때(해탈)까지 거듭 다시 태어남" });
    const soul = homeless(pawn(soulG, { pal: 'red', name: "영혼", s: 2.4 }));
    // the dharma wheel: eight spokes for the Eightfold Path
    const W = [X + 1.5, 2.4, 0], wg = asm('wheel', root, { title: "가르침의 수레바퀴", sub: "팔정도를 나타내는 여덟 개의 살" });
    const wheel = new THREE.Group(); wheel.position.set(...W); wg.add(wheel);
    part(wheel, new THREE.TorusGeometry(2.0, 0.12, 12, 64), { pal: 'paper', tone: 'mid', name: "테두리" });
    part(wheel, cyl(0.35, 0.3, 24).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "허브" });
    M.PATH8.forEach((nm, i) => { const a = TAU * i / 8, m = part(wheel, cyl(0.06, 1.65, 8), { pal: 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1) }); m.position.set(Math.sin(a) * 1.18, Math.cos(a) * 1.18, 0); m.rotation.z = -a; });
    homeless(wheel);
    const sg = asm('spoke', root, { title: "길의 한 단계", sub: "여덟 가지는 차례로 하는 것이 아니라 함께 실천함" });
    const lit = mover(sg, cyl(0.1, 1.65, 8), { pal: 'red', tone: 'hi', name: "길의 단계" });
    part(wg, cyl(0.1, 0.4, 10), { pal: 'paper', tone: 'mid', name: "받침대", pos: [W[0], 0.2, 0] });
    // a stupa, a Buddhist shrine (Ashoka built many)
    const tg = asm('stupa', root, { title: "스투파", sub: "유물을 모신 둥근 지붕의 사당. 아소카는 산치처럼 많이 지었음" });
    const st = tiers(tg, { n: 1, w0: 2.6, h: 0.3, pal: 'base', name: "스투파의 단" }); st.group.position.set(X + 6.2, 0, 0);
    dome(tg, { r: 1.0, h: 0.2, pal: 'paper', name: "스투파의 둥근 지붕", pos: [X + 6.2, 0.3, 0] });
    // place value: four columns of counters; an empty column is held by a zero
    const N0 = X + 11, ng = asm('placevalue', root, { title: "자릿값", sub: "숫자의 값은 그 자리에 따라 정해짐: 천, 백, 십, 일" });
    part(ng, box(5.4, 0.12, 1.6, 0.03), { pal: 'board', tone: 'lo', name: "셈판", pos: [N0 + 1.5, 0.06, 0] });
    const counters = [0, 1, 2, 3].map(col => Array.from({ length: 9 }, (_, j) => mover(ng, cyl(0.38, 0.14, 24), { pal: 'paper', tone: 'mid', name: `셈돌(${['thousands', 'hundreds', 'tens', 'ones'][col]})`, pos: [N0 + col * 1.3 - 0.45, 0.19 + j * 0.16, 0] })));
    const zg = asm('zero', root, { title: "0", sub: "“이 자리에는 아무것도 없음”을 뜻하는 기호. 그래서 205를 25로 읽을 수 없음" });
    const zeros = [0, 1, 2, 3].map(col => mover(zg, new THREE.TorusGeometry(0.34, 0.07, 10, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "0", pos: [N0 + col * 1.3 - 0.45, 0.2, 0] }));
    labels.push(mark('samsara', () => V(X - 6, 0.6, R + 1.1)), ...M.SAMSARA.map(([u, t]) => mark(t.split(':')[0].split(',')[0], () => V(X - 6 + (R + 0.9) * Math.sin(TAU * u), 0.5, (R + 0.9) * Math.cos(TAU * u)), 'tick')),
      mark("팔정도", () => V(W[0], 4.9, 0)), mark('stupa', () => V(X + 6.2, 2.0, 0.6), 'tick'),
      ...['1000s', '100s', '10s', '1s'].map((t, col) => mark(t, () => V(N0 + col * 1.3 - 0.45, 0.2, 1.2), 'tick')),
      { ...mark('', () => V(N0 + 1.5, 2.6, 0), 'board'), text: () => `${M.numNow(now)}` },
      { ...mark('', () => lit.position.clone().add(V(0, 0, 0.4)), 'tick'), text: () => M.PATH8[M.spoke(now)] });
    ups.push(s => {
      const u = M.ringU(s.c); soul.position.set(X - 6 + R * Math.sin(TAU * u), 0.2, R * Math.cos(TAU * u));
      const turn = -TAU * M.frac(s.c / M.WHEEL.run); wheel.rotation.z = turn;
      const a = TAU * M.spoke(s.c) / 8 - turn;
      lit.position.set(W[0] + Math.sin(a) * 1.18, W[1] + Math.cos(a) * 1.18, 0.05); lit.rotation.set(0, 0, -a);
      const d = M.digits(M.numNow(s.c)), lead = String(M.numNow(s.c)).length;
      counters.forEach((col, c) => col.forEach((m, j) => { m.visible = j < d[c]; }));
      zeros.forEach((z, c) => { z.visible = d[c] === 0 && c >= 4 - lead; });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
