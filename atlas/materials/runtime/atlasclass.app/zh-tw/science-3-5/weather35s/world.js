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
    const gr = asm('ground1', root, { title: "背景", sub: "一塊空曠的地方,遠離建築物和樹" });
    ground(gr, x0, 14, 6);
    // thermometer: a glass tube with red liquid that rises as the air warms
    const th = asm('thermo1', root, { title: "溫度計", sub: "測量空氣有多暖" });
    const T0 = 0.4, TH = 4;
    part(th, cyl(0.22, TH + 0.2, 20), { pal: 'paper', tone: 'mid', pos: [x0 - 4, T0 + TH / 2, 0], name: "溫度計的管子", mat: ghost('paper', 0.5) });
    part(th, ball, { pal: 'red', tone: 'hi', pos: [x0 - 4, T0, 0], name: "燈泡" }).scale.setScalar(0.34);
    const liq = mover(th, cyl(0.12, 1, 12), { pal: 'red', tone: 'hi', name: "液體" });
    const yOf = F => T0 + TH * (F - 30) / 60;     // the scale reads 30 °F at the bottom to 90 °F at the top
    for (let F = 30; F <= 90; F += 10) part(th, box(0.3, 0.03, 0.03, 0.005), { pal: 'ink', tone: 'mid', pos: [x0 - 3.7, yOf(F), 0.2], name: "標記" });
    // rain gauge: a clear tube that collects rain
    const rg = asm('gauge1', root, { title: "雨量筒", sub: "收集雨水,讓你測量下了多少" });
    const GH = 2.2;
    part(rg, cyl(0.45, GH, 24), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, GH / 2, 0], name: "雨量筒", mat: ghost('paper', 0.45) });
    const water = mover(rg, cyl(0.4, 1, 24), { pal: 'blue', tone: 'mid', name: "收集到的雨水" });
    // wind vane and anemometer on a pole
    const pole = asm('pole1', root, { title: "桿子", sub: "把測風的工具舉得高高的,在開闊的風裡" });
    part(pole, cyl(0.08, 5, 12), { pal: 'dark', tone: 'mid', pos: [x0 + 2.5, 2.5, 0], name: "桿子" });
    const vg = asm('vane1', root, { title: "風向標", sub: "它的箭頭指向風吹來的方向" });
    const vane = new THREE.Group(); vane.position.set(x0 + 2.5, 5.1, 0); vg.add(vane);
    part(vane, cyl(0.04, 2.2, 8).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "葉片" });
    part(vane, new THREE.ConeGeometry(0.16, 0.4, 16).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [-1.2, 0, 0], name: "風向標箭頭" });
    part(vane, slab([[0, 0], [0.6, 0.35], [0.6, -0.35]], 0.04), { pal: 'paper', tone: 'mid', pos: [0.6, 0, 0], name: "風向標尾巴" });
    const ag = asm('cups1', root, { title: "風速計", sub: "風吹得越大,它的杯子轉得越快" });
    const cups = new THREE.Group(); cups.position.set(x0 + 2.5, 3.9, 0); ag.add(cups);
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; part(cups, cyl(0.03, 1.2, 8).rotateZ(Math.PI / 2).rotateY(a).translate(0.6 * Math.cos(a), 0, -0.6 * Math.sin(a)), { pal: 'dark', tone: 'mid', name: "手臂" });
      part(cups, new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI), { pal: 'paper', tone: 'mid', pos: [1.2 * Math.cos(a), 0, -1.2 * Math.sin(a)], rot: [0, a, 0], name: "杯子" }); }
    // the day's cloud, passing over and raining
    const cg = asm('cloud1', root, { title: "一朵雨雲", sub: "下午飄過" });
    const cl = cloud(cg, { s: 1.2, name: "雲" });
    const drops = [...Array(8)].map((_, i) => ({ i, m: mover(cg, new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), { pal: 'blue', tone: 'hi', name: "雨滴" }) }));
    const wind = asm('wind1', root, { title: "風", sub: `從${M.DAY.from}吹來` });
    const wa = arrow(wind, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "風" });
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
      mark('thermometer', () => V(x0 - 4, -0.5, 1.5), 'tick'), mark("雨量筒", () => V(x0 - 1.4, -0.5, 1.5), 'tick'),
      mark("風向標", () => V(x0 + 2.5, 5.8, 0), 'tick'), mark('anemometer', () => V(x0 + 4.2, 3.9, 0), 'tick'),
      mark("風從西邊來", () => V(x0 - 5, 6.6, 1.4), 'tick'));
  }

  // ---------- 3.2 a year of rain in Chicago: one bar per month, drawn month by month ----------
  {
    const x0 = ST.year, W = 1.1, S = 1.4;       // bar spacing; S figure units per inch of rain
    const ax = asm('axis2', root, { title: "圖形", sub: "月份在底部,雨量(英寸)在側邊" });
    part(ax, box(12 * W + 0.6, 0.06, 1.2, 0.01), { pal: 'ink', tone: 'mid', pos: [x0, -0.03, 0], name: "軸" });
    part(ax, box(0.06, 5 * S + 0.3, 0.06, 0.01), { pal: 'ink', tone: 'mid', pos: [x0 - 6 * W - 0.3, (5 * S + 0.3) / 2, -0.6], name: "軸" });
    for (let i = 1; i <= 5; i++) part(ax, box(12 * W + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', pos: [x0, i * S, -0.6], name: "格線" });
    const bg = asm('bars2', root, { title: "每個月的雨量", sub: "芝加哥平年降水量,1991–2020(NWS)" });
    const bs = M.PRECIP.map((p, i) => bar(bg, x0 + (i - 5.5) * W, { w: 0.8, d: 0.8, pal: 'blue', name: `${M.MONTHS[i]}的雨量` }));
    const mg = asm('month2', root, { title: "正在畫的那個月", sub: "一年中的每個月各有一根長條" });
    const hl = bar(mg, x0, { w: 0.86, d: 0.86, pal: 'red', name: "本月" });
    ups.push(c => { const k = M.drawn(c), m = M.monthAt(c);
      bs.forEach((b, i) => { setBar(b, i < k ? M.PRECIP[i] * S : 0.001); b.visible = i < k; });
      hl.visible = k >= 0; setBar(hl, M.PRECIP[m] * S); hl.position.x = x0 + (m - 5.5) * W; });
    M.MONTHS.forEach((n, i) => labels.push(mark(n, () => V(x0 + (i - 5.5) * W, -0.45, 0.6), 'tick')));
    for (let i = 1; i <= 5; i++) labels.push(mark(`${i} in`, () => V(x0 - 6 * W - 1.0, i * S, -0.6), 'tick'));
    labels.push(lab('', () => M.drawn(now) >= 0 ? V(x0 + (M.monthAt(now) - 5.5) * W, M.PRECIP[M.monthAt(now)] * S + 0.5, 0) : null, "vec red", () => `${M.PRECIP[M.monthAt(now)].toFixed(2)} in`),
      mark("芝加哥:每個月的雨和雪", () => V(x0, 5 * S + 1.2, 0), 'board'));
  }

  // ---------- 3.3 a globe banded by climate, turning ----------
  {
    const x0 = ST.globe, R = 4;
    const band = (key, title, sub, pal, a, b) => { const g = asm(key, root, { title, sub });
      return part(g, new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, a * D2R, (b - a) * D2R), { pal, tone: 'mid', pos: [x0, 0, 0], name: title }); };
    const parts = [
      band('tropics3', "熱帶", "靠近赤道:一整年都很熱", 'red', M.POLAR, 180 - M.POLAR),
      band('northT3', "溫帶(北)", "夏天溫暖,冬天寒冷:美國大部分地區", 'paper', M.TILT, M.POLAR),
      band('southT3', "溫帶(南)", "夏天溫暖,冬天涼爽", 'paper', 180 - M.POLAR, 180 - M.TILT),
      band('northP3', "極地(北)", "北極:一整年都很冷", 'blue', 0, M.TILT),
      band('southP3', "極地(南)", "南極洲:最冷、風最大、最乾燥的大陸", 'blue', 180 - M.TILT, 180),
    ];
    parts.forEach(m => { m.userData.home = null; });
    const sg = asm('sun3', root, { title: "陽光", sub: "直直照到的地方最強,靠近赤道" });
    for (const lat of [0, 30, 60]) setArrow(arrow(sg, 'dark', { r: 0.035, head: 0.22, headR: 0.09, name: "陽光" }), V(x0 - R * Math.cos(lat * D2R) - 3.2, R * Math.sin(lat * D2R), 0), V(2.8, 0, 0));
    ups.push(c => { const a = 2 * Math.PI * M.SPIN_TURNS * M.U(c); parts.forEach(m => { m.rotation.y = a; }); });
    labels.push(mark('tropical', () => V(x0 + R + 1.4, 0, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, R + 0.6, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, -R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, -R - 0.6, 0), 'mark'), mark('sunlight', () => V(x0 - R - 3, 0.5, 0), 'tick'));
  }

  // ---------- 3.4 a river town: a levee holds back the flood; a lightning rod takes the strike ----------
  {
    const x0 = ST.hazard, D = 5;
    const ld = asm('land4', root, { title: "小鎮的土地", sub: "河邊的低地" });
    part(ld, box(9, 0.6, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 2.5, -0.3, 0], name: "陸地" });
    part(ld, box(5, 0.4, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 - 5, -1.4, 0], name: "河床" });
    const rv = asm('river4', root, { title: "河流", sub: "連續幾天下大雨後,水會上漲" });
    const river = mover(rv, box(4.9, 1, D - 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "河水", mat: ghost('blue', 0.55) });
    const lv = asm('levee4', root, { title: "堤防", sub: "一道長長的土牆,在河水氾濫時把河水擋在小鎮外面" });
    part(lv, slab([[-1.4, -1.2], [1.4, -1.2], [0.4, 1.2], [-0.4, 1.2]], D), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, 0, 0], name: "堤防" });
    const hs = asm('house4', root, { title: "一棟房屋", sub: "堤防讓它保持乾燥,避雷針讓它保持安全" });
    part(hs, box(2.4, 1.8, 2, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 3, 0.9, 0], name: "眾議院" });
    part(hs, slab([[-1.4, 0], [1.4, 0], [0, 1.1]], 2.1), { pal: 'dark', tone: 'mid', pos: [x0 + 3, 1.8, 0], name: "屋頂" });
    const rd = asm('rod4', root, { title: "一支避雷針", sub: "屋頂上的一根金屬桿,有一條導線往下通到地裡" });
    part(rd, cyl(0.04, 1.2, 8), { pal: 'ink', tone: 'hi', pos: [x0 + 3, 3.4, 0], name: "避雷針" });
    tube(rd, [V(x0 + 3, 2.9, 0), V(x0 + 4.4, 1.8, 0.1), V(x0 + 4.3, 0.2, 1.05), V(x0 + 4.3, -0.6, 1.05)], { r: 0.03, pal: 'ink', tone: 'mid', name: "接地線" });
    const bl = asm('bolt4', root, { title: "閃電", sub: "閃電打在高高的桿子上,而不是房子上,並安全地流進地下" });
    const bolt = tube(bl, [V(x0 + 1.6, 9, 0), V(x0 + 3.4, 7.4, 0), V(x0 + 2.4, 6.2, 0), V(x0 + 3.3, 4.8, 0), V(x0 + 3, 4.0, 0)], { r: 0.07, pal: 'red', tone: 'hi', name: "閃電" });
    const sc = asm('storm4', root, { title: "一朵暴風雲", sub: "大雨和閃電" });
    cloud(sc, { s: 1.6, name: "風暴雲" }).position.set(x0 + 1, 9.4, -0.5);
    ups.push(c => { const f = M.flood(c), h = 1.0 + 1.6 * f; river.scale.y = h; river.position.set(x0 - 5, -1.2 + h / 2, 0); bolt.visible = M.strike(c); });
    labels.push(mark('levee', () => V(x0 - 1.4, 1.8, D / 2), 'mark'), mark('river', () => V(x0 - 5, -1.6, D / 2 + 0.4), 'tick'),
      mark("避雷針", () => V(x0 + 3.6, 4.3, 0), 'tick'), mark('flood', () => M.flood(now) > 0.8 ? V(x0 - 5, 1.2, D / 2) : null, "vec blue"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
