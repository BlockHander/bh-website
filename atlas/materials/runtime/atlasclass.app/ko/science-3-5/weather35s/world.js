// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// weather station through a day, a year of Chicago's rain as bars, a globe banded by climate, and a river town with a
// levee and a lightning rod.
// Colour code: red for what the page is about (the thermometer's liquid, the month being drawn, the hot tropics, the
// lightning); blue for water and cold (rain, the rain gauge, the polar caps, the river).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { V, D2R, mark, mover, ends, ground, cloud, ball, tube, slab, ghost, bar, setBar } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { station: 0, year: 30, globe: 62, hazard: 92 };
// an HTML label whose text can change (text: () => html)
const lab = (html, at, cls, text) => ({ cls, html, at, text });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 3.1: a weather station through one day ----------
  {
    const x0 = ST.station;
    const gr = asm('ground1', root, { title: "배경", sub: "건물과 나무에서 떨어진 탁 트인 곳" });
    ground(gr, x0, 14, 6);
    // thermometer: a glass tube with red liquid that rises as the air warms
    const th = asm('thermo1', root, { title: "온도계", sub: "공기가 얼마나 따뜻한지 재요" });
    const T0 = 0.4, TH = 4;
    part(th, cyl(0.22, TH + 0.2, 20), { pal: 'paper', tone: 'mid', pos: [x0 - 4, T0 + TH / 2, 0], name: "온도계 관", mat: ghost('paper', 0.5) });
    part(th, ball, { pal: 'red', tone: 'hi', pos: [x0 - 4, T0, 0], name: "전구" }).scale.setScalar(0.34);
    const liq = mover(th, cyl(0.12, 1, 12), { pal: 'red', tone: 'hi', name: "액체" });
    const yOf = F => T0 + TH * (F - 30) / 60;     // the scale reads 30 °F at the bottom to 90 °F at the top
    for (let F = 30; F <= 90; F += 10) part(th, box(0.3, 0.03, 0.03, 0.005), { pal: 'ink', tone: 'mid', pos: [x0 - 3.7, yOf(F), 0.2], name: "표시" });
    // rain gauge: a clear tube that collects rain
    const rg = asm('gauge1', root, { title: "우량계", sub: "비를 모아서 얼마나 내렸는지 잴 수 있어요" });
    const GH = 2.2;
    part(rg, cyl(0.45, GH, 24), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, GH / 2, 0], name: "우량계", mat: ghost('paper', 0.45) });
    const water = mover(rg, cyl(0.4, 1, 24), { pal: 'blue', tone: 'mid', name: "모인 비" });
    // wind vane and anemometer on a pole
    const pole = asm('pole1', root, { title: "기둥", sub: "바람 도구를 탁 트인 바람 속에 높이 들어 올려요" });
    part(pole, cyl(0.08, 5, 12), { pal: 'dark', tone: 'mid', pos: [x0 + 2.5, 2.5, 0], name: "기둥" });
    const vg = asm('vane1', root, { title: "풍향계", sub: "화살표가 바람이 불어오는 쪽을 가리켜요" });
    const vane = new THREE.Group(); vane.position.set(x0 + 2.5, 5.1, 0); vg.add(vane);
    part(vane, cyl(0.04, 2.2, 8).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "베인" });
    part(vane, new THREE.ConeGeometry(0.16, 0.4, 16).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [-1.2, 0, 0], name: "풍향계 화살표" });
    part(vane, slab([[0, 0], [0.6, 0.35], [0.6, -0.35]], 0.04), { pal: 'paper', tone: 'mid', pos: [0.6, 0, 0], name: "풍향계 꼬리" });
    const ag = asm('cups1', root, { title: "풍속계", sub: "바람이 세게 불면 컵이 더 빨리 돌아요" });
    const cups = new THREE.Group(); cups.position.set(x0 + 2.5, 3.9, 0); ag.add(cups);
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; part(cups, cyl(0.03, 1.2, 8).rotateZ(Math.PI / 2).rotateY(a).translate(0.6 * Math.cos(a), 0, -0.6 * Math.sin(a)), { pal: 'dark', tone: 'mid', name: "팔" });
      part(cups, new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI), { pal: 'paper', tone: 'mid', pos: [1.2 * Math.cos(a), 0, -1.2 * Math.sin(a)], rot: [0, a, 0], name: "컵" }); }
    // the day's cloud, passing over and raining
    const cg = asm('cloud1', root, { title: "비구름", sub: "오후에 지나가요" });
    const cl = cloud(cg, { s: 1.2, name: "구름" });
    const drops = [...Array(8)].map((_, i) => ({ i, m: mover(cg, new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), { pal: 'blue', tone: 'hi', name: "빗방울" }) }));
    const wind = asm('wind1', root, { title: "바람", sub: `${M.DAY.from}쪽에서 불어요` });
    const wa = arrow(wind, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "바람" });
    ups.push(c => {
      const u = M.U(c), t = M.tempAt(c), h = yOf(t) - T0;
      liq.scale.y = h; liq.position.set(x0 - 4, T0 + h / 2, 0);
      const r = M.rainAt(c) / M.DAY.rain * 0.9 + 0.001; water.scale.y = r; water.position.set(x0 - 1.4, r / 2 + 0.02, 0);
      vane.rotation.y = M.vaneDeg(c) * D2R; cups.rotation.y = 2 * Math.PI * c * M.CUPS_TURN;
      const cx = -8 + 16 * u; cl.position.set(x0 + cx, 7.2, -0.5); cl.scale.setScalar(ends(u, 0.1) + 0.001);
      const rn = M.raining(c);
      drops.forEach(D => { const t2 = M.frac(c / 0.75 + D.i / 8); D.m.position.set(x0 + cx - 1 + 0.28 * D.i, 6.6 - 6.4 * t2, -0.5 + 0.2 * (D.i % 3)); D.m.visible = rn > 0.5 && t2 < 0.96; });
      setArrow(wa, V(x0 - 6, 6, 1.4), V(2.2, 0, 0));
    });
    labels.push(lab('', () => V(x0 - 4, T0 + TH + 0.7, 0), "vec red", () => `${Math.round(M.tempAt(now))} °F`),
      lab('', () => V(x0 - 1.4, GH + 0.5, 0), "vec blue", () => `${M.rainAt(now).toFixed(1)} in`),
      mark('thermometer', () => V(x0 - 4, -0.5, 1.5), 'tick'), mark("우량계", () => V(x0 - 1.4, -0.5, 1.5), 'tick'),
      mark("풍향계", () => V(x0 + 2.5, 5.8, 0), 'tick'), mark('anemometer', () => V(x0 + 4.2, 3.9, 0), 'tick'),
      mark("서쪽에서 부는 바람", () => V(x0 - 5, 6.6, 1.4), 'tick'));
  }

  // ---------- 3.2 a year of rain in Chicago: one bar per month, drawn month by month ----------
  {
    const x0 = ST.year, W = 1.1, S = 1.4;       // bar spacing; S figure units per inch of rain
    const ax = asm('axis2', root, { title: "그래프", sub: "아래쪽은 달, 옆쪽은 비의 인치" });
    part(ax, box(12 * W + 0.6, 0.06, 1.2, 0.01), { pal: 'ink', tone: 'mid', pos: [x0, -0.03, 0], name: "축" });
    part(ax, box(0.06, 5 * S + 0.3, 0.06, 0.01), { pal: 'ink', tone: 'mid', pos: [x0 - 6 * W - 0.3, (5 * S + 0.3) / 2, -0.6], name: "축" });
    for (let i = 1; i <= 5; i++) part(ax, box(12 * W + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', pos: [x0, i * S, -0.6], name: "격자선" });
    const bg = asm('bars2', root, { title: "달별 비", sub: "시카고의 평년 강수량, 1991–2020(NWS)" });
    const bs = M.PRECIP.map((p, i) => bar(bg, x0 + (i - 5.5) * W, { w: 0.8, d: 0.8, pal: 'blue', name: `${M.MONTHS[i]} 비` }));
    const mg = asm('month2', root, { title: "지금 그리고 있는 달", sub: "일 년의 달마다 막대가 하나씩 있어요" });
    const hl = bar(mg, x0, { w: 0.86, d: 0.86, pal: 'red', name: "이번 달" });
    ups.push(c => { const k = M.drawn(c), m = M.monthAt(c);
      bs.forEach((b, i) => { setBar(b, i < k ? M.PRECIP[i] * S : 0.001); b.visible = i < k; });
      hl.visible = k >= 0; setBar(hl, M.PRECIP[m] * S); hl.position.x = x0 + (m - 5.5) * W; });
    M.MONTHS.forEach((n, i) => labels.push(mark(n, () => V(x0 + (i - 5.5) * W, -0.45, 0.6), 'tick')));
    for (let i = 1; i <= 5; i++) labels.push(mark(`${i} in`, () => V(x0 - 6 * W - 1.0, i * S, -0.6), 'tick'));
    labels.push(lab('', () => M.drawn(now) >= 0 ? V(x0 + (M.monthAt(now) - 5.5) * W, M.PRECIP[M.monthAt(now)] * S + 0.5, 0) : null, "vec red", () => `${M.PRECIP[M.monthAt(now)].toFixed(2)} in`),
      mark("시카고: 달별 비와 눈", () => V(x0, 5 * S + 1.2, 0), 'board'));
  }

  // ---------- 3.3 a globe banded by climate, turning ----------
  {
    const x0 = ST.globe, R = 4;
    const band = (key, title, sub, pal, a, b) => { const g = asm(key, root, { title, sub });
      return part(g, new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, a * D2R, (b - a) * D2R), { pal, tone: 'mid', pos: [x0, 0, 0], name: title }); };
    const parts = [
      band('tropics3', "열대 지역", "적도 근처: 일 년 내내 더워요", 'red', M.POLAR, 180 - M.POLAR),
      band('northT3', "온대 지역(북쪽)", "여름은 따뜻하고 겨울은 추워요: 미국 대부분", 'paper', M.TILT, M.POLAR),
      band('southT3', "온대 지역(남쪽)", "여름은 따뜻하고 겨울은 시원해요", 'paper', 180 - M.POLAR, 180 - M.TILT),
      band('northP3', "극지방(북쪽)", "북극: 일 년 내내 추워요", 'blue', 0, M.TILT),
      band('southP3', "극지방(남쪽)", "남극 대륙: 가장 춥고 바람이 세고 건조한 대륙", 'blue', 180 - M.TILT, 180),
    ];
    parts.forEach(m => { m.userData.home = null; });
    const sg = asm('sun3', root, { title: "햇빛", sub: "적도 근처에서 곧게 닿는 곳이 가장 강해요" });
    for (const lat of [0, 30, 60]) setArrow(arrow(sg, 'dark', { r: 0.035, head: 0.22, headR: 0.09, name: "햇빛" }), V(x0 - R * Math.cos(lat * D2R) - 3.2, R * Math.sin(lat * D2R), 0), V(2.8, 0, 0));
    ups.push(c => { const a = 2 * Math.PI * M.SPIN_TURNS * M.U(c); parts.forEach(m => { m.rotation.y = a; }); });
    labels.push(mark('tropical', () => V(x0 + R + 1.4, 0, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, R + 0.6, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, -R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, -R - 0.6, 0), 'mark'), mark('sunlight', () => V(x0 - R - 3, 0.5, 0), 'tick'));
  }

  // ---------- 3.4 a river town: a levee holds back the flood; a lightning rod takes the strike ----------
  {
    const x0 = ST.hazard, D = 5;
    const ld = asm('land4', root, { title: "마을의 땅", sub: "강가의 낮은 땅" });
    part(ld, box(9, 0.6, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 2.5, -0.3, 0], name: "육지" });
    part(ld, box(5, 0.4, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 - 5, -1.4, 0], name: "강바닥" });
    const rv = asm('river4', root, { title: "강", sub: "며칠 동안 큰비가 오면 불어나요" });
    const river = mover(rv, box(4.9, 1, D - 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "강물", mat: ghost('blue', 0.55) });
    const lv = asm('levee4', root, { title: "제방", sub: "홍수가 난 강이 마을로 들어가지 못하게 막는 긴 흙벽" });
    part(lv, slab([[-1.4, -1.2], [1.4, -1.2], [0.4, 1.2], [-0.4, 1.2]], D), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, 0, 0], name: "제방" });
    const hs = asm('house4', root, { title: "주택", sub: "제방 덕분에 마르고, 피뢰침 덕분에 안전해요" });
    part(hs, box(2.4, 1.8, 2, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 3, 0.9, 0], name: "하원" });
    part(hs, slab([[-1.4, 0], [1.4, 0], [0, 1.1]], 2.1), { pal: 'dark', tone: 'mid', pos: [x0 + 3, 1.8, 0], name: "지붕" });
    const rd = asm('rod4', root, { title: "피뢰침", sub: "지붕 위의 금속 막대로, 전선이 땅속까지 이어져요" });
    part(rd, cyl(0.04, 1.2, 8), { pal: 'ink', tone: 'hi', pos: [x0 + 3, 3.4, 0], name: "피뢰침" });
    tube(rd, [V(x0 + 3, 2.9, 0), V(x0 + 4.4, 1.8, 0.1), V(x0 + 4.3, 0.2, 1.05), V(x0 + 4.3, -0.6, 1.05)], { r: 0.03, pal: 'ink', tone: 'mid', name: "접지선" });
    const bl = asm('bolt4', root, { title: "번개", sub: "번개는 집이 아니라 높은 막대에 떨어져 안전하게 땅으로 흘러가요" });
    const bolt = tube(bl, [V(x0 + 1.6, 9, 0), V(x0 + 3.4, 7.4, 0), V(x0 + 2.4, 6.2, 0), V(x0 + 3.3, 4.8, 0), V(x0 + 3, 4.0, 0)], { r: 0.07, pal: 'red', tone: 'hi', name: "번개" });
    const sc = asm('storm4', root, { title: "폭풍 구름", sub: "큰비와 번개" });
    cloud(sc, { s: 1.6, name: "폭풍 구름" }).position.set(x0 + 1, 9.4, -0.5);
    ups.push(c => { const f = M.flood(c), h = 1.0 + 1.6 * f; river.scale.y = h; river.position.set(x0 - 5, -1.2 + h / 2, 0); bolt.visible = M.strike(c); });
    labels.push(mark('levee', () => V(x0 - 1.4, 1.8, D / 2), 'mark'), mark('river', () => V(x0 - 5, -1.6, D / 2 + 0.4), 'tick'),
      mark("피뢰침", () => V(x0 + 3.6, 4.3, 0), 'tick'), mark('flood', () => M.flood(now) > 0.8 ? V(x0 - 5, 1.2, D / 2) : null, "vec blue"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
