// The figure for Ancient Egypt and Kush: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 3.2, 3.6): blue the Nile; red Egypt's farmland along it (the "black land"); on 3.2 red
// Upper Egypt and blue Lower Egypt until they are united; on 3.6 red Kush and its army going north, blue Egypt.
// The year of the Nile (3.1): red the flood water, blue the river at its usual level. The pyramid (3.4): red the
// course being laid; the weighing of the heart (3.3): red the heart, blue the feather of Ma'at. The timeline (3.5):
// red the kingdom the years have reached, and the Rosetta Stone's band of hieroglyphs. Every loop closes on its run.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, army, placed, camAt as cam, mark, mover, sc, smooth, fadeMat, pyramid, strip, homeless, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, nile: 44, pyr: 82, time: 124 };
const MAP = { key: 'islam', w: 17, crop: [24, 42, 13, 33] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, lk = {};

  // ---------- cover, 3.2, 3.6: the Nile, Upper and Lower Egypt, and Kush ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "북동아프리카", sub: "나일강 양쪽의 사하라" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "사막" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const ug = asm('upper', root, { title: "상이집트", sub: "남쪽(강 위쪽)의 좁은 골짜기" });
    const lg = asm('lower', root, { title: "하이집트", sub: "나일강이 바다와 만나는 북쪽의 넓은 삼각주" });
    const upper = map.layer(ug, { pal: 'red', name: "상이집트", where: t => M.isUpper(t.lon, t.lat), grow: 0 });
    const lowerR = map.layer(lg, { pal: 'red', name: "하이집트", where: t => M.isLower(t.lon, t.lat), grow: 0 });
    const lowerB = map.layer(lg, { pal: 'blue', name: "하이집트", where: t => M.isLower(t.lon, t.lat), grow: 0 });
    const eg = asm('egypt', root, { title: "이집트", sub: "700년대 BCE에 쿠시가 정복" });
    const egyptB = map.layer(eg, { pal: 'blue', name: "이집트", where: t => M.isUpper(t.lon, t.lat) || M.isLower(t.lon, t.lat), grow: 0 });
    const kg = asm('kush', root, { title: "쿠시", sub: "나일강 위쪽 누비아의 왕국: 금, 철, 자기만의 피라미드" });
    const kush = map.layer(kg, { pal: 'red', name: "쿠시", where: t => M.isKush(t.lon, t.lat), grow: 0 });
    const march = map.growRoute(kg, [[31.82, 18.53], [30.5, 19.7], [30.7, 20.7], [31.4, 21.9], [32.4, 23.1], [32.85, 24.3], [32.6, 25.7], [31.2, 27.2], [31.1, 29.6]], { pal: 'red', r: 0.06, lift: 0.3, name: "쿠시의 군대가 북쪽으로 감" });
    const host = homeless(army(kg, { pal: 'red', name: "쿠시의 군대", s: 1.4 }));
    const ng = asm('nile', root, { title: "나일강", sub: `길이 약 ${M.k(M.NILE_KM)}km, 지중해로 북쪽으로 흐름` });
    map.route(ng, M.NILE, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "나일강" });
    const pg = asm('places', root, { title: "자리", sub: "강을 따라 있는 수도, 무덤, 신전" });
    for (const p of M.PLACES) map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.2 });
    const OFF = { giza: [-1.2, -0.2], memphis: [-1.4, 0.5], thebes: [1.3, 0], abusimbel: [-1.6, 0], kerma: [-1.2, 0], napata: [1.3, 0], meroe: [1.3, 0] };
    labels.push(...M.PLACES.map(p => mark(p.name, () => P(p.lon, p.lat, 0.7).add(V(OFF[p.key][0], 0, OFF[p.key][1])))),
      mark("지중해", () => P(28, 33.2, 0)), mark("홍해", () => P(37.2, 21.5, 0)), mark("사하라", () => P(27, 23, 0)),
      mark("상이집트", () => (lk.unite || 0) > 0.5 ? P(34.4, 26.2) : null, 'tick'), mark("하이집트", () => (lk.unite || 0) > 0.5 ? P(33.6, 31.2) : null, 'tick'),
      mark("쿠시", () => (lk.kush || 0) > 0.5 ? P(35.3, 19) : null, 'tick'));
    ups.push((s, look) => {
      lk = look; const un = look.unite || 0, ku = look.kush || 0, m = M.united(s.c);
      const blueLow = un * (1 - m);
      upper.all(1 - ku); lowerR.all((1 - blueLow) * (1 - ku)); lowerB.all(blueLow * (1 - ku)); egyptB.all(ku); kush.all(ku);
      const u = M.marchU(s.c); march.set(ku > 0.5 ? u : 0); march.visible = march.visible && ku > 0.5;
      sc(host, ku > 0.5 && u > 0.02 && u < 0.98 ? 1 : 0); if (host.visible) { host.position.copy(march.at(u)); host.rotation.y = Math.PI / 2; }
      map.flush();
    });
  }

  // ---------- 3.1 the year of the Nile: a cross-section of the valley ----------
  {
    const X = ST.nile;
    const dg = asm('desert', root, { title: "붉은 땅", sub: "양쪽의 사막: 비가 거의 내리지 않음" });
    for (const sx of [-1, 1]) part(dg, box(3.4, 1.1, 7, 0.04), { pal: 'base', tone: 'mid', name: "사막의 절벽", pos: [X + sx * 6.3, 0.35, 0] });
    const bg = asm('blackland', root, { title: "검은 땅", sub: "홍수가 남기는 검은 흙: 이집트 사람들은 자기 나라를 “검은 땅”이라는 뜻의 케메트라고 불렀음" });
    for (const sx of [-1, 1]) part(bg, box(3.6, 0.2, 7, 0.03), { pal: 'dark', tone: 'mid', name: "검은 땅(밭)", pos: [X + sx * 2.8, -0.1, 0] });
    const sg = asm('silt', root, { title: "침니(실트)", sub: "해마다 홍수가 쌓아 놓는 새 진흙" });
    const silts = [-1, 1].map(sx => mover(sg, box(3.5, 0.06, 6.9, 0.02), { pal: 'dark', tone: 'lo', name: "침니(실트)", pos: [X + sx * 2.8, 0.03, 0] }));
    const rg = asm('river', root, { title: "나일강", sub: "한 해의 대부분은 강둑 안에 있음" });
    part(rg, box(2.0, 0.24, 7, 0.03), { pal: 'blue', tone: 'mid', name: "나일강", pos: [X, -0.1, 0] });
    const fg = asm('inundation', root, { title: "홍수", sub: "에티오피아 고원의 비가 해마다 여름에 나일강을 불어나게 함" });
    const fm = fadeMat('red', 0), sheet = mover(fg, box(9.6, 0.4, 6.95, 0.03), { pal: 'red', tone: 'lo', name: "범람한 물", mat: fm });
    const cg = asm('crops', root, { title: "작물", sub: "물이 빠질 때 심는 밀, 보리, 아마" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [];
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) stalks.push(mover(cg, stalk, { pal: 'paper', tone: 'lo', name: "밀", pos: [X + sx * (1.4 + i * 0.5), 0.05, -3 + j * 0.75] }));
    // a shaduf: a post, a pivoting pole with a weight at one end and a bucket at the other
    const hg = asm('shaduf', root, { title: "샤두프", sub: "강물을 밭으로 퍼 올리는 막대와 양동이" });
    part(hg, cyl(0.07, 1.6, 10), { pal: 'paper', tone: 'mid', name: "기둥", pos: [X - 1.3, 0.8, 2.6] });
    const pole = new THREE.Group(); pole.position.set(X - 1.3, 1.6, 2.6); hg.add(pole);
    part(pole, box(2.6, 0.06, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: "기둥", pos: [0.4, 0, 0] });
    part(pole, box(0.3, 0.3, 0.3, 0.05), { pal: 'dark', tone: 'mid', name: "균형추(진흙)", pos: [-0.85, -0.1, 0] });
    const bucket = mover(hg, cyl(0.16, 0.24, 14, 0.2), { pal: 'paper', tone: 'mid', name: "두레박" });
    homeless(pole);
    const who = pawn(hg, { pal: 'paper', name: "농부", s: 2 }); who.position.set(X - 2.1, 0, 2.6);
    labels.push(mark('desert', () => V(X - 6.3, 1.4, -3.2)), mark('desert', () => V(X + 6.3, 1.4, -3.2)), mark("나일강", () => V(X, 0.4, -3.9), 'tick'), mark("검은 땅", () => V(X + 2.8, 0.5, -3.8), 'tick'),
      mark('shaduf', () => V(X - 1.3, 2.4, 2.6), 'tick'), { ...mark('', () => V(X, 3.2, 0), 'board'), text: () => M.season(now) });
    ups.push(s => {
      const f = M.flood(s.c), g = M.crops(s.c), si = M.silt(s.c), d = M.dip(s.c);
      fm.uniforms.uOpacity.value = 0.38 * f; sheet.visible = f > 0.02; sheet.position.set(X, -0.1 + 0.3 * f, 0); sheet.scale.y = Math.max(f, 1e-3);
      silts.forEach(m => { m.scale.y = Math.max(si, 1e-3); m.visible = si > 0.02; });
      stalks.forEach(m => { m.scale.set(1, Math.max(0.8 * g, 1e-3), 1); m.visible = g > 0.02; });
      pole.rotation.z = -0.35 + 0.7 * d;
      const a = pole.rotation.z, tip = V(X - 1.3 + 1.7 * Math.cos(a), 1.6 + 1.7 * Math.sin(a), 2.6);
      bucket.position.set(tip.x, tip.y - 0.35, tip.z);
    });
  }

  // ---------- 3.3 the weighing of the heart; 3.4 the pyramid, course by course ----------
  {
    const X = ST.pyr, N = M.BUILD.courses, H = 0.42, B = 6.4;
    part(root, box(22, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X + 3, -0.1, 0] });
    const pg = asm('pyramid', root, { title: "쿠푸의 대피라미드", sub: `완성되었을 때 높이 약 ${M.KHUFU.h}m, 약 ${M.bce(M.KHUFU.y)}` });
    const side = i => B * (1 - i / N);
    const courses = Array.from({ length: N }, (_, i) => mover(pg, box(side(i), H, side(i), 0.01), { pal: 'paper', tone: 'mid', name: `석회암 돌덩이의 ${i + 1}번째 층`, pos: [X, H * i + H / 2, 0] }));
    const cm = fadeMat('paper', 0), shell = pyramid(pg, { w: B + 0.1, h: H * N + 0.6, name: "매끈한 흰 덧돌", pos: [X, 0, 0] }); shell.material = cm; shell.userData.home = null;
    const ng = asm('course', root, { title: "쌓고 있는 층", sub: "돌덩이를 한 겹씩 놓은 뒤에 다음 겹을 놓음" });
    const fresh = mover(ng, box(1, H * 1.02, 1, 0.01), { pal: 'red', tone: 'mid', name: "쌓고 있는 층" });
    // a ramp up the side, and teams hauling a block on a sledge
    const rg = asm('ramp', root, { title: "경사로와 썰매", sub: "돌덩이를 나무 썰매에 실어 경사로로 끌어 올렸음" });
    const ramp = mover(rg, box(1.2, 0.2, 1, 0.02), { pal: 'base', tone: 'mid', name: "진흙 벽돌과 돌 부스러기로 만든 경사로" });
    const block = mover(rg, box(0.5, 0.36, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "석회암 돌덩이" });
    const team = [0, 1, 2].map(() => homeless(pawn(rg, { pal: 'paper', name: "일꾼", s: 1.4 })));
    // the weighing of the heart: a balance, the heart on one pan, the feather of Ma'at on the other
    const S = X + 9.5, hg = asm('scales', root, { title: "심장의 무게 재기", sub: "저승에서 아누비스가 심장을 진실의 깃털과 비교해 무게를 잼" });
    part(hg, cyl(0.08, 2.6, 12), { pal: 'paper', tone: 'mid', name: "저울", pos: [S, 1.3, 0] });
    part(hg, box(1.2, 0.12, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "저울", pos: [S, 0.06, 0] });
    const beam = new THREE.Group(); beam.position.set(S, 2.6, 0); hg.add(beam);
    part(beam, box(3, 0.08, 0.08, 0.01), { pal: 'paper', tone: 'mid', name: "보" });
    homeless(beam);
    const pans = [-1, 1].map(() => mover(hg, cyl(0.45, 0.06, 24), { pal: 'paper', tone: 'mid', name: "접시" }));
    const cords = [-1, 1].map(() => mover(hg, cyl(0.015, 0.9, 6), { pal: 'dark', tone: 'mid', name: "끈" }));
    const heartG = asm('heart', root, { title: "심장", sub: "이집트 사람들은 사람의 행동이 담겨 있다고 믿었음" });
    const heart = mover(heartG, new THREE.SphereGeometry(0.22, 18, 12), { pal: 'red', tone: 'hi', name: "심장" });
    const featherG = asm('feather', root, { title: "마아트의 깃털", sub: "진실, 정의, 질서" });
    const feather = mover(featherG, box(0.08, 0.6, 0.18, 0.03), { pal: 'blue', tone: 'hi', name: "깃털" });
    const anubis = pawn(hg, { pal: 'dark', name: "심장의 무게를 재는 아누비스", s: 2.6 }); anubis.position.set(S - 0.9, 0, 1.0);
    labels.push(mark("대피라미드", () => V(X, H * N + 1.4, 0)), mark('ramp', () => V(X + 4.8, 0.8, 2.2), 'tick'),
      mark('heart', () => heart.position.clone().add(V(0, 0.55, 0)), 'tick'), mark('feather', () => feather.position.clone().add(V(0, 0.65, 0)), 'tick'), mark("아누비스", () => V(S - 0.9, 1.4, 1.0), 'tick'));
    ups.push(s => {
      const L = M.laid(s.c), show = M.shown(s.c), cs = M.casing(s.c);
      courses.forEach((m, i) => { const u = Math.min(Math.max(L - i, 0), 1) * show; m.visible = u > 0.01; m.scale.set(1, Math.max(u, 1e-3), 1); m.position.y = H * i + H * u / 2; });
      cm.uniforms.uOpacity.value = cs; shell.visible = cs > 0.01;
      const cur = Math.min(N - 1, Math.floor(L)), building = L < N - 0.01 && show > 0.5;
      fresh.visible = building; if (building) { const sd = side(cur); fresh.scale.set(sd, 1, sd); fresh.position.set(X, H * cur + H / 2, 0); }
      // the ramp reaches the course being laid; the block rides up it every HAUL seconds
      const top = building ? H * cur : 0, len = 2 + top * 2.2;
      ramp.visible = building; ramp.scale.set(1, 1, len); ramp.position.set(X + side(cur) / 2 + 0.7, top / 2, B / 2 + len / 2 - 0.4); ramp.rotation.set(Math.atan2(top, len), 0, 0);
      const u = M.frac(s.c / M.HAUL), bz = B / 2 + len - 0.4 - u * len, by = top * u + 0.28;
      block.visible = building; block.position.set(X + side(cur) / 2 + 0.7, by, bz);
      team.forEach((p, i) => { sc(p, building ? 1 : 0); p.position.set(X + side(cur) / 2 + 0.7 + (i - 1) * 0.35, top * Math.min(u + 0.12, 1), bz - 0.7); });
      // the balance
      const a = M.tilt(s.c); beam.rotation.z = a;
      [-1, 1].forEach((sx, i) => { const ex = S + sx * 1.4 * Math.cos(a), ey = 2.6 + sx * 1.4 * Math.sin(a); pans[i].position.set(ex, ey - 0.9, 0); cords[i].position.set(ex, ey - 0.45, 0); });
      heart.position.copy(pans[0].position).add(V(0, 0.25, 0)); feather.position.copy(pans[1].position).add(V(0, 0.33, 0));
    });
  }

  // ---------- 3.5 the kingdoms on a timeline, and the Rosetta Stone ----------
  {
    const X = ST.time, T = M.TL;
    const tg = asm('timeline', root, { title: "이집트의 역사", sub: "세 번의 긴 왕국과 그 사이의 혼란한 시기" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 18, step: 100, label: 500 });
    const kg = asm('kingdoms', root, { title: "세 왕국", sub: "강하고 통일된 통치가 이어진 시기" });
    const bars = M.KINGDOMS.map(K => ({ K, lo: tl.span(K.from, K.to, { pal: 'paper', name: K.name, h: 0.24, parent: kg }), hi: tl.span(K.from, K.to, { pal: 'red', name: K.name, h: 0.26, parent: kg }) }));
    bars.forEach(b => { b.hi.userData.home = null; });
    const eg = asm('events', root, { title: "사건들", sub: "첫 파라오에서 로제타석까지" });
    for (const e of M.EVENTS) part(eg, cyl(0.04, 0.9, 8), { pal: 'dark', tone: 'mid', name: e.text, pos: [tl.X(e.y).x, 0.5, -0.4] });
    const cg = asm('cursor', root, { title: "해", sub: "3200 BCE에서 기원후(Common Era)를 향해 움직임" });
    const cur = mover(cg, new THREE.ConeGeometry(0.16, 0.4, 16).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "해" });
    // the Rosetta Stone: one decree in three scripts
    const R = X + 11.2, rg = asm('rosetta', root, { title: "로제타석", sub: `${M.bce(M.ROSETTA.decree)}의 칙령 하나를 세 가지 문자로 적은 것으로, 상형 문자를 읽는 열쇠` });
    part(rg, box(2.4, 3.4, 0.6, 0.08), { pal: 'dark', tone: 'mid', name: "로제타석(화강섬록암)", pos: [R, 1.7, 0] });
    const bands = [[3.0, 'red', "상형 문자"], [1.9, 'paper', "민중 문자(데모틱)"], [0.8, 'paper', "그리스어"]];
    for (const [y, pal, nm] of bands) for (let i = 0; i < 4; i++) part(rg, box(2.0, 0.07, 0.04, 0.01), { pal, tone: 'mid', name: nm, pos: [R, y - i * 0.2, 0.32] });
    labels.push(...tl.tickLabels(), ...M.KINGDOMS.map(K => mark(K.name, () => tl.X((K.from + K.to) / 2, 0.9).add(V(0, 0, -0.6)), 'tick')),
      mark("로제타석", () => V(R, 3.9, 0)), ...bands.map(([y, , nm]) => mark(nm, () => V(R + 2.0, y - 0.3, 0.3), 'tick')),
      { ...mark('', () => V(X, 3, 0), 'board'), text: () => { const y = M.tlYear(now), e = M.eventAt(y), K = M.kingdomAt(y); return `${yr(Math.round(y / 10) * 10)}${K ? `: ${K.name}` : ''}<br><small>${e ? `${e.c ? 'c. ' : ''}${M.bce(e.y)}: ${e.text}` : ''}</small>`; } });
    ups.push(s => {
      const y = M.tlYear(s.c);
      bars.forEach(({ K, hi }) => { hi.visible = y >= K.from && y < K.to; });
      cur.position.copy(tl.X(y, 0.9));
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
