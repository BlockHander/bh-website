// The figure for Ancient Greece: one scene per idea along +x, the camera flying between them.
// Colour code. The Greek world (cover, 7.1, 7.4): red the Greek lands and the colonies ships sail out to; on 7.4 blue
// the Persian Empire and its armies' routes, red pins the battles. Athens and Sparta (7.2, 7.3): red Athens' citizens
// voting with raised hands, paper the people who could not vote; blue Sparta's rulers, dark its helots. The golden age
// (7.5): red the Parthenon's column going up, blue the line of teachers. Alexander (7.6): red his march and the land it
// takes, blue the Persian Empire before him. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, ship, crowd, placed, camAt as cam, mark, mover, sc, homeless, smooth, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { sea: 0, polis: 46, golden: 80, alex: 120 };
const MAPS = { sea: { key: 'europe', w: 28, crop: [3, 36, 33.2, 44.5] }, alex: { key: 'islam', w: 32, crop: [14, 80, 20, 46] } };
export const camAt = (s, lon, lat) => { const m = MAPS[s]; return cam(m.key, ST[s], m.w, m.crop, lon, lat); };
const deg = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, title, sub) => { const m = MAPS[s]; return hexMap(asm(`${s}land`, root, { title, sub }), m.key, { ...placed(m.key, ST[s], m.w, m.crop), name: "육지" }); };

  // ---------- cover, 7.1, 7.4: the Greek world, its colonies, and the Persian Wars ----------
  {
    const map = mapOf('sea', "지중해", "산, 섬, 바다: 그리스 세계");
    const greek = t => t.country === 'Greece' || (t.country === 'Turkey' && t.lon < 28.4 && t.lat < 40.4);
    const gg = asm('greeks', root, { title: "그리스 도시 국가", sub: "산과 바다로 서로 떨어진 수백 개의 독립된 폴리스" });
    const home = map.layer(gg, { pal: 'red', name: "그리스 땅", where: greek, grow: 0 });
    const persia = t => !greek(t) && (t.country === 'Turkey' || ["시리아", "레바논", "이라크", 'Iran', "요르단", "아르메니아", "아제르바이잔", "북키프로스", "조지아"].includes(t.country));
    const pg = asm('persia', root, { title: "페르시아 제국", sub: "당시 가장 큰 제국. 이집트에서 인도까지" });
    const per = map.layer(pg, { pal: 'blue', name: "페르시아 제국", where: persia, grow: 0 });
    const cg = asm('poleis', root, { title: "도시 국가", sub: "폴리스마다 도시와 농지가 있고 자기만의 법과 군대가 있음" });
    for (const [n, lo, la] of M.POLEIS) map.pin(cg, lo, la, { pal: 'ink', name: n, s: 1 });
    const og = asm('colonies', root, { title: "식민지", sub: "지중해와 흑해 둘레에 세운 새 그리스 도시들" });
    const cols = M.COLONIES.map(c => ({ c, r: map.route(og, c.pts, { pal: 'paper', tone: 'lo', r: 0.035, lift: 0.05, name: `${c.name}으로 가는 바닷길` }), pin: map.pin(og, c.lon, c.lat, { pal: 'red', name: `${c.name}, ${c.from}년부터`, s: 1 }),
      boat: homeless(ship(og, { s: 0.9, sail: 'red', name: "이주민의 배" })) }));
    const wg = asm('armies', root, { title: "페르시아의 침공", sub: "490 BCE에 다리우스는 바다로. 480 BCE에 크세르크세스는 육지와 바다로" });
    const dar = map.growRoute(wg, M.DARIUS, { pal: 'blue', r: 0.08, lift: 0.15, name: "다리우스의 함대, 490 BCE" });
    const xer = map.growRoute(wg, M.XERXES, { pal: 'blue', r: 0.08, lift: 0.15, name: "크세르크세스의 군대, 480 BCE" });
    const bg = asm('battles', root, { title: "큰 전투들", sub: "마라톤, 테르모필레, 살라미스" });
    const bat = M.BATTLES.map(b => map.pin(bg, b.lon, b.lat, { pal: 'red', name: `${b.name}, ${M.yr(b.y)}`, s: 1.5 }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    let war = 0, now = 0;
    labels.push(mark('Greece', () => war < 0.5 ? P(21.3, 39.6) : null), mark("에게해", () => P(25.2, 38.9), 'tick'), mark("지중해", () => P(18, 35), 'tick'), mark("페르시아 제국", () => war > 0.5 ? P(33.5, 39) : null),
      ...M.POLEIS.slice(0, 2).map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0.6, 0, 0.2)))),
      ...M.COLONIES.map(c => mark(c.name.split(' (')[0], () => war < 0.5 ? P(c.lon, c.lat, 0.9).add(V(0, 0, -0.45)) : null)),
      ...M.BATTLES.map(b => ({ ...mark('', () => war > 0.5 && M.battleOn(b, now) > 0.5 ? P(b.lon, b.lat, 1.2).add(V(b.key === 'salamis' ? 0.4 : -0.4, 0, b.key === 'salamis' ? 0.5 : -0.4)) : null), text: () => `${b.name}<br><small>${M.yr(b.y)}</small>` })));
    ups.push((s, lk) => {
      war = lk.war || 0; now = s.c;
      home.all(1); per.all(war); per.mesh.visible = war > 0.02;
      const u = M.seaU(s.c);
      cols.forEach(({ r, boat }, i) => { const v = M.frac(u + i * 0.25); r.visible = war < 0.5; sc(boat, war < 0.5 ? Math.sin(Math.PI * v) > 0.15 ? 1 : 0 : 0); if (boat.visible) { boat.position.copy(r.curve.getPointAt(v)); const d = r.curve.getTangentAt(v); boat.rotation.y = Math.atan2(-d.z, d.x); } });
      const f = M.warFade(s.c);
      dar.set(war > 0.5 && f > 0.02 ? M.dariusU(s.c) : 0); xer.set(war > 0.5 && f > 0.02 ? M.xerxesU(s.c) : 0);
      M.BATTLES.forEach((b, i) => sc(bat[i], war > 0.5 ? M.battleOn(b, s.c) : 0));
      map.flush();
    });
  }

  // ---------- 7.2, 7.3 Athens' assembly and Sparta's rulers ----------
  {
    const X = ST.polis;
    part(root, box(22, 0.15, 10, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X, -0.08, 0] });
    // Athens: the Assembly on the Pnyx hill, a semicircle of citizens around the speaker's platform
    const ag = asm('voters', root, { title: "아테네 시민", sub: "시민의 부모에게서 태어난 자유로운 남자. 이들만 투표할 수 있었음" });
    const sp = asm('speaker', root, { title: "연설자의 연단", sub: "어느 시민이든 민회에서 발언할 수 있었음" });
    const AX = X - 5.5;
    block(sp, { w: 1.2, d: 0.8, h: 0.5, pal: 'base', name: "연설자의 연단", pos: [AX, 0, -2.2] });
    pawn(sp, { pal: 'paper', name: "연설하는 시민", s: 2.4 }).position.set(AX, 0.5, -2.2);
    const seats = Array.from({ length: M.ATHENS.voters }, (_, i) => { const row = i % 2, j = Math.floor(i / 2), n = M.ATHENS.voters / 2, a = Math.PI * (0.12 + 0.76 * j / (n - 1));
      return V(AX - Math.cos(a) * (2.6 + row * 0.9), 0, -2.2 + Math.sin(a) * (2.6 + row * 0.9)); });
    seats.forEach((p, i) => pawn(ag, { pal: 'red', name: "시민", s: 2 }).position.copy(p));
    const hg = asm('hands', root, { title: "손을 들어 하는 투표", sub: "민회는 법, 전쟁, 평화를 다수결로 결정했음" });
    const handM = seats.map(() => mover(hg, new THREE.SphereGeometry(0.11, 12, 8), { pal: 'red', tone: 'hi', name: "든 손" }));
    const og = asm('nonvoters', root, { title: "투표할 수 없는 사람들", sub: "여성, 노예, 외국인: 아테네 주민의 대부분" });
    const others = crowd(og, M.ATHENS.others, { pal: 'paper', tone: 'lo', name: "여성, 노예, 외국인", o: [AX, 0, 2.6], r: 5 });
    // Sparta: two kings, the council of elders, the ephors, soldiers drilling, and the helots who farmed
    const SX = X + 5.5;
    const kg = asm('kings', root, { title: "두 왕", sub: "전쟁에서 군대를 이끌었음" });
    for (const dx of [-0.6, 0.6]) { block(kg, { w: 0.8, d: 0.8, h: 0.8, pal: 'base', name: "왕좌", pos: [SX + dx, 0, -3.2] }); pawn(kg, { pal: 'blue', name: "왕", s: 2.4 }).position.set(SX + dx, 0.8, -3.2); }
    const eg = asm('elders', root, { title: "원로 회의", sub: `${M.SPARTA.elderAge}세가 넘는 남자 ${M.SPARTA.elders}명과 왕들` });
    const elders = crowd(eg, M.SPARTA.elders, { pal: 'paper', tone: 'mid', name: "원로", o: [SX, 0, -1.8], r: 4 });
    const fg = asm('ephors', root, { title: "다섯 에포로스", sub: "해마다 뽑음. 날마다의 일을 맡고 왕을 감시했음" });
    for (let i = 0; i < M.SPARTA.ephors; i++) pawn(fg, { pal: 'blue', name: "에포로스", s: 1.8 }).position.set(SX + 3.2 + (i - 2) * 0.5, 0, -1.2);
    const lg = asm('soldiers', root, { title: "스파르타 군인", sub: "스파르타 남자는 모두 7살부터 전쟁 훈련을 받았음" });
    const soldiers = crowd(lg, M.SPARTA.soldiers, { pal: 'blue', tone: 'mid', name: "호플리테스", o: [SX, 0, 1], r: 4 });
    const tg = asm('helots', root, { title: "헬로트", sub: "스파르타 사람보다 훨씬 많았고 식량을 기른 노예 농부" });
    const helots = crowd(tg, M.SPARTA.helots, { pal: 'dark', tone: 'mid', name: "헬로트", o: [SX, 0, 3.3], r: 5 });
    labels.push(mark("아테네: 민회", () => V(AX, 2.2, -4.0)), mark("스파르타", () => V(SX, 2.4, -4.0)),
      { ...mark('', () => V(AX + 3.2, 1.6, -2.2), 'tick'), text: () => { const v = M.voteCount(now); return v ? `찬성 ${v.yes} · 반대 ${v.no}` : 'debate'; } },
      mark("투표할 수 없음", () => V(AX, 1.1, 4.3), 'tick'), mark('helots', () => V(SX, 1.1, 4.8), 'tick'));
    let now = 0;
    ups.push(s => {
      now = s.c; const u = M.polU(s.c), h = M.hands(s.c);
      handM.forEach((m, i) => { sc(m, i < M.YES ? h : 0); m.position.copy(seats[i]).add(V(0.18, 0.95 + 0.25 * h, 0)); });
      others.begin(); for (let i = 0; i < M.ATHENS.others; i++) others.put(AX - 4.2 + (i % 13) * 0.7, 0, 3.0 + Math.floor(i / 13) * 0.7, 1.6); others.end();
      elders.begin(); for (let i = 0; i < M.SPARTA.elders; i++) elders.put(SX - 2.6 + (i % 14) * 0.4, 0, -2.0 + Math.floor(i / 14) * 0.45, 1.3); elders.end();
      // the soldiers drill: forward and back in their block, once a loop
      const d = 0.6 * Math.sin(2 * Math.PI * u);
      soldiers.begin(); for (let i = 0; i < M.SPARTA.soldiers; i++) soldiers.put(SX - 1.5 + (i % 6) * 0.6 + d, 0, 0.4 + Math.floor(i / 6) * 0.6, 1.7); soldiers.end();
      helots.begin(); for (let i = 0; i < M.SPARTA.helots; i++) helots.put(SX - 4.3 + (i % 15) * 0.6, 0.05 * Math.max(0, Math.sin(2 * Math.PI * (2 * u + i * 0.13))), 2.8 + Math.floor(i / 15) * 0.6, 1.4); helots.end();
    });
  }

  // ---------- 7.5 the golden age: the Parthenon rises, and a line of teachers ----------
  {
    const X = ST.golden, W = 5.6, D = 11.2, CH = 2.0;
    const tg = asm('parthenon', root, { title: "파르테논", sub: `${M.span(...M.PARTH.built)}에 지은 아크로폴리스의 아테나 신전` });
    part(tg, box(W + 0.7, 0.18, D + 0.7, 0.02), { pal: 'base', tone: 'mid', name: "단계", pos: [X - 2, 0.09, 0] });
    part(tg, box(W + 0.35, 0.18, D + 0.35, 0.02), { pal: 'base', tone: 'mid', name: "단계", pos: [X - 2, 0.27, 0] });
    part(tg, box(W * 0.6, CH * 0.85, D * 0.68, 0.02), { pal: 'base', tone: 'lo', name: "안쪽 홀", pos: [X - 2, 0.36 + CH * 0.425, 0] });
    const spots = [];
    for (let i = 0; i < M.PARTH.cols; i++) spots.push([-W / 2 + W * (i + 0.5) / M.PARTH.cols, D / 2 - 0.3]);
    for (let j = M.PARTH.side - 2; j >= 1; j--) spots.push([W / 2 - 0.3, -D / 2 + D * (j + 0.5) / M.PARTH.side]);
    for (let i = M.PARTH.cols - 1; i >= 0; i--) spots.push([-W / 2 + W * (i + 0.5) / M.PARTH.cols, -D / 2 + 0.3]);
    for (let j = 1; j <= M.PARTH.side - 2; j++) spots.push([-W / 2 + 0.3, -D / 2 + D * (j + 0.5) / M.PARTH.side]);
    const colGeo = cyl(0.24, 1, 16, 0.2); colGeo.translate(0, 0.5, 0);
    const cols = spots.map(([x, z]) => mover(tg, colGeo, { pal: 'paper', tone: 'mid', name: "도리아식 기둥", pos: [X - 2 + x, 0.36, z] }));
    const ng = asm('newcol', root, { title: "올라가는 기둥", sub: "저마다 대리석 원통을 쌓아 만듦" });
    const newc = mover(ng, colGeo, { pal: 'red', tone: 'mid', name: "올라가는 기둥" });
    const rg = asm('roof', root, { title: "지붕과 조각", sub: "페이디아스의 지휘로 새긴 프리즈와 박공" });
    const roof = new THREE.Group(); rg.add(roof); roof.position.set(X - 2, 0.36 + CH, 0);
    part(roof, box(W + 0.2, 0.3, D + 0.2, 0.02), { pal: 'paper', tone: 'mid', name: "프리즈", pos: [0, 0.15, 0] });
    const tri = new THREE.Shape([new THREE.Vector2(-W / 2 - 0.1, 0), new THREE.Vector2(W / 2 + 0.1, 0), new THREE.Vector2(0, 0.9)]);
    const pg = new THREE.ExtrudeGeometry(tri, { depth: D + 0.2, bevelEnabled: false }); pg.translate(0, 0.3, -D / 2 - 0.1);
    part(roof, pg, { pal: 'paper', tone: 'mid', name: "박공과 지붕" });
    homeless(roof);
    // the teachers: each taught the next
    const lg = asm('teachers', root, { title: "스승과 제자", sub: "소크라테스는 플라톤을, 플라톤은 아리스토텔레스를, 아리스토텔레스는 알렉산드로스를 가르쳤음" });
    const tp = M.TEACHERS.map((_, i) => V(X + 3.6 + i * 1.6, 0.25 * (M.TEACHERS.length - i), 2.2 - i * 1.4));
    tp.forEach((p, i) => { block(lg, { w: 0.9, d: 0.9, h: p.y, pal: 'base', name: "받침대", pos: [p.x, 0, p.z] }); pawn(lg, { pal: i === 3 ? 'paper' : 'blue', name: M.TEACHERS[i][0], s: 2.6 }).position.copy(p); });
    const aw = tp.slice(0, -1).map(() => arrow(lg, 'ink', { r: 0.04, head: 0.22, headR: 0.1, name: "가르침" }));
    labels.push(...M.TEACHERS.map(([n], i) => mark(n, () => tp[i].clone().add(V(0, 1.5, 0)))), mark("파르테논", () => V(X - 2, 4.0, D / 2)));
    ups.push(s => {
      const r = M.roofUp(s.c); let cur = -1;
      cols.forEach((m, i) => { const h = M.colUp(i, s.c); m.scale.set(1, Math.max(h * CH, 1e-3), 1); m.visible = h > 0.01; if (h > 0.01 && h < 0.99 && cur < 0) cur = i; });
      newc.visible = cur >= 0; if (cur >= 0) { newc.position.copy(cols[cur].position); newc.scale.set(1.03, Math.max(cols[cur].scale.y, 1e-3) + 0.01, 1.03); }
      sc(roof, r);
      const u = M.parthU(s.c);
      aw.forEach((a, i) => { const w = 0.6 + 0.4 * Math.sin(Math.PI * M.frac(2 * u + i / 3)); const A = tp[i].clone().add(V(0.3, 0.8, -0.2)), B = tp[i + 1].clone().add(V(-0.3, 0.8, 0.2)); setArrow(a, A, B.sub(A).multiplyScalar(w)); });
    });
  }

  // ---------- 7.6 Alexander's march: the Persian Empire falls to him, place by place ----------
  {
    const map = mapOf('alex', "그리스에서 인도까지", "알렉산드로스가 행군한 땅");
    const pts = M.MARCH.map(([, lo, la]) => [lo, la]);
    // the share of the march at which each tile is taken: the first stop within 5 degrees of it
    const takenAt = map.tiles.map(t => { let best = Infinity; M.MARCH.forEach(([, lo, la], i) => { if (deg(t, lo, la) < 5.5) best = Math.min(best, i / (M.MARCH.length - 1)); }); return best; });
    const startGreek = t => t.country === 'Greece' || t.country === 'Macedonia' || (t.country === 'Bulgaria' && t.lat < 42.2);
    const pg = asm('persempire', root, { title: "페르시아 제국", sub: "알렉산드로스 이전: 이집트와 아나톨리아에서 인더스강까지" });
    const per = map.layer(pg, { pal: 'blue', name: "페르시아 제국", where: t => takenAt[t.i] < Infinity && !startGreek(t), grow: 0 });
    const eg = asm('empire', root, { title: "알렉산드로스의 제국", sub: "세계가 본 가장 큰 제국 가운데 하나. 약 10년 만에 이룸" });
    const emp = map.layer(eg, { pal: 'red', name: "알렉산드로스의 제국", where: t => takenAt[t.i] < Infinity || startGreek(t) });
    const rg = asm('march', root, { title: "알렉산드로스의 행군", sub: `${M.yr(M.MARCH[0][3])}부터 ${M.yr(M.ALEX.reign[1])}년 바빌론에서 죽을 때까지` });
    const route = map.growRoute(rg, pts, { pal: 'red', r: 0.09, lift: 0.3, name: "알렉산드로스의 행군", n: 300 });
    const army = homeless(pawn(rg, { pal: 'red', name: "알렉산드로스의 군대", s: 2.6 }));
    const cg = asm('alexcities', root, { title: "가는 길의 도시들", sub: "이집트의 알렉산드리아는 가장 위대한 헬레니즘 도시가 되었습니다" });
    for (const n of ["펠라", "알렉산드리아", "바빌론", "페르세폴리스"]) { const s = M.MARCH.find(m => m[0] === n); map.pin(cg, s[1], s[2], { pal: 'ink', name: n, s: 1.4 }); }
    const P = (lo, la, y = 1.2) => map.P(lo, la, y);
    labels.push(...["펠라", "알렉산드리아", "바빌론", "페르세폴리스"].map(n => { const s = M.MARCH.find(m => m[0] === n); return mark(n, () => P(s[1], s[2]).add(V(0, 0, -0.6))); }),
      { ...mark('', () => { const u = M.marchU(now); return u > 0.01 && M.marchFade(now) > 0.5 ? route.at(u).clone().add(V(0, 1.9, 0)) : null; }, 'tick'), text: () => { const st = M.stopAt(M.marchU(now)); return `${st[0]}, ${M.yr(st[3])}`; } });
    let now = 0;
    ups.push(s => {
      now = s.c; const u = M.marchU(s.c), f = M.marchFade(s.c);
      per.set(t => 1 - (takenAt[t.i] <= u ? 1 : 0) * f); emp.set(t => (startGreek(t) || takenAt[t.i] <= u ? 1 : 0) * f);
      route.set(f > 0.02 ? u : 0); sc(army, u > 0.005 && f > 0.5 ? 1 : 0); if (army.visible) army.position.copy(route.at(u));
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
