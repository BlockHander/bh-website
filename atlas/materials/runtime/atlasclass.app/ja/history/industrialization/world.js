// The figure for Industrialization and its effects: one scene per idea along +x, the camera flying between them.
// Colour code (history/maps.js): red is what the page is about, blue the second party, dark a third, paper the rest.
//   cover   Europe, 1780–1900: red Britain's industrial districts, blue the continent's as industry spreads; railway
//           lines in ink, growing in their building years
//   6.2     the same map, 1820–1904: coal output as columns, red the United Kingdom, blue the continent
//   6.1     Watt's engine: red live steam pushing the piston, blue the spent steam going to the separate condenser
//   6.3     the Bessemer converter and the steel works: red hot metal (melt, ingots, rails), blue the blast of air
//   6.4     a day in an industrial town: red the working-class family (the tenement, the mill hands), blue the
//           middle-class family (the villa, the clerk)
//   6.5     the Concert of Europe, 1814–1825: red the eastern powers (Austria, Prussia, Russia) and Austria's marches,
//           blue Britain, dark France and its march into Spain; the congresses as ink pins
//   6.6     revolutions, 1820–1849: red each rising; blue once it was crushed
//   6.7     the ideologies: liberalism and radicalism blue, the socialisms red, anarchism dark
//   6.8     the SPD's share of the Reichstag vote in red bars; the Anti-Socialist Laws a blue band
//   6.9     the city remade: red the new boulevard's blocks and lamps, blue the water in the new sewer
//   6.10    industry and the economy red, society and reform blue, politics and revolution dark; causes linked in ink
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, bars } from '../kit.js';
import { hexMap, house, factory, pawn, crowd, timeline } from '../maps-europe.js';
import * as M from './model.js';

export const ST = { ind: 0, engine: 46, steel: 92, town: 138, order: 186, ideas: 234, spd: 278, city: 324, cause: 372 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const free = m => { m.userData.home = null; return m; };
const UP = V(0, 1, 0), Q = new THREE.Quaternion(), T1 = V(), T2 = V();
// a unit rod (a cylinder 1 long along y) stretched between two points
const rodBetween = (m, a, b) => { T1.subVectors(b, a); const L = T1.length(); m.position.copy(a).addScaledVector(T1, 0.5); Q.setFromUnitVectors(UP, T1.normalize()); m.quaternion.copy(Q); m.scale.set(1, Math.max(L, 1e-3), 1); };
const rod = (g, r, pal, name, tone = 'mid') => free(part(g, cyl(r, 1, 12), { pal, tone, name }));
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover and 6.2: industry and railways spreading from Britain; coal output ----------
  {
    const X = ST.ind, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 26, graticule: 10 });
    const date = new Float32Array(map.tiles.length).fill(Infinity), side = new Array(map.tiles.length).fill(null), reg = new Array(map.tiles.length).fill(null);
    for (const d of M.DISTRICTS) {
      const seeds = [[d.lon, d.lat], ...(d.extra || [])];
      for (const t of map.tiles) {
        const dd = Math.min(...seeds.map(([lo, la]) => map.deg(t, lo, la)));
        if (dd <= d.r && d.y + 3 * dd / d.r < date[t.i]) { date[t.i] = d.y + 3 * dd / d.r; side[t.i] = d.side; reg[t.i] = d; }
      }
    }
    const brL = map.layer(asm('britain', root, { title: "イギリスの工業地帯", sub: "綿、鉄、石炭、機械工業、1780年代から" }), { pal: 'red', name: "イギリスの工業地帯", where: t => side[t.i] === 'br' });
    const ctL = map.layer(asm('continent', root, { title: "大陸の工業", sub: "まずベルギー、次いでフランスとドイツ諸邦、そして東と南" }), { pal: 'blue', name: "大陸の工業地帯", where: t => side[t.i] === 'ct' });
    const rg = asm('railways', root, { title: "鉄道", sub: "いくつかの最初のものと主要幹線" });
    const rails = M.LINES.map(l => ({ l, r: fader(map.growRoute(rg, l.pts, { pal: 'ink', r: 0.05, lift: 0.08, name: l.name }), 'ink') }));
    const cg = asm('coal', root, { title: "石炭", sub: "石炭と褐炭の産出量、年間百万トン" });
    const cols = M.COAL.map(row => {
      const m = free(part(cg, cyl(0.42, 1, 28), { pal: row.side === 'br' ? 'red' : 'blue', tone: 'mid', name: `石炭:${row.name}` }));
      return { row, m, base: map.P(row.at[0], row.at[1], 0) };
    });
    let year = M.IND.from, coal = 0;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const NAMES = [["マンチェスター", -2.25, 53.5, 1782, [-1.9, 0.3]], ["ベルギー", 4.6, 50.6, 1822, [0.4, -1.0]], ["ルール", 7.2, 51.45, 1852, [1.5, -0.5]], ["ザクセン", 12.9, 50.8, 1842, [1.2, 0.5]],
      ["シュレジエン", 18.7, 50.3, 1862, [1.3, 0.4]], ["北イタリア", 8.6, 45.3, 1892, [0, 1.1]], ["ドンバス", 37.8, 48, 1892, [0, 1.1]], ["モスクワ", 37.6, 55.75, 1892, [1.2, 0.3]], ["カタルーニャ", 2.1, 41.5, 1852, [0, 1.0]]];
    labels.push(
      { ...mark('', () => P(-9, 36, 0.3), 'board'), text: () => `${Math.round(year)}` },
      ...NAMES.map(([n, lo, la, y, [dx, dz]]) => mark(n, () => coal < 0.5 && year >= y ? P(lo, la, 0.6).add(V(dx, 0, dz)) : null)),
      mark("大西洋", () => P(-9, 46, 0.1), 'axis'), mark("北海", () => P(3.2, 56, 0.1), 'axis'), mark("地中海", () => P(17, 36, 0.1), 'axis'),
      ...cols.map(({ row, base }) => ({ ...mark('', () => coal > 0.5 && M.coalNow(row, year) > 0.3 ? base.clone().add(V(0, 0.4 + M.coalNow(row, year) * 0.022 + 0.35, 0)) : null, 'tick'),
        text: () => `${row.name}: ${M.coalNow(row, year).toFixed(M.coalNow(row, year) < 10 ? 1 : 0)}` })));
    ups.push((s, lk) => {
      coal = lk.coal || 0; year = M.indYear(s.c, coal > 0.5 ? 1 : 0);
      const e = ends(frac(s.c / M.RUN), 0.03), ramp = t => e * smooth(date[t.i], date[t.i] + 3, year);
      brL.set(ramp); ctL.set(ramp);
      for (const { l, r } of rails) { r.set(smooth(l.y0, l.y1 + 0.5, year) * e); r.fade(1 - coal); }
      for (const { row, m, base } of cols) { const h = M.coalNow(row, year) * 0.022 * coal * e; m.visible = h > 0.01; m.scale.set(1, Math.max(h, 1e-3), 1); m.position.copy(base).add(V(0, 0.4 + h / 2, 0)); }
      map.flush();
    });
  }

  // ---------- 6.1 Watt's engine: boiler, cylinder, separate condenser, beam, crank and flywheel, a spinning frame ----------
  {
    const X = ST.engine, g = new THREE.Group(); root.add(g); g.position.set(X, 0, 0);
    const base = asm('enginehouse', root, { title: "機関室", sub: "1780年代のボールトン・ワット式機関を簡略化したもの" });
    part(base, box(15, 0.3, 4.2, 0.04), { pal: 'base', tone: 'lo', name: "機関室の床", pos: [X + 0.5, 0.15, 0] });
    // the boiler over its fire
    const bo = asm('boiler', root, { title: "ボイラー", sub: "石炭が水を熱して蒸気にする" });
    part(bo, cyl(0.85, 2.4, 32), { pal: 'paper', tone: 'mid', name: "ボイラー", pos: [X - 5.6, 1.45, 0], rot: [Math.PI / 2, 0, 0], ex: [0, 0.4, 0] });
    part(bo, box(2.1, 0.55, 2.0, 0.04), { pal: 'dark', tone: 'mid', name: "火室", pos: [X - 5.6, 0.58, 0] });
    const fire = free(part(bo, new THREE.ConeGeometry(0.22, 0.5, 14), { pal: 'red', tone: 'mid', name: "石炭の火" }));
    const fire2 = free(part(bo, new THREE.ConeGeometry(0.18, 0.4, 14), { pal: 'red', tone: 'mid', name: "石炭の火" }));
    part(bo, cyl(0.07, 2.3, 12), { pal: 'dark', tone: 'mid', name: "蒸気管", pos: [X - 4.1, 2.3, 0], rot: [0, 0, Math.PI / 2] });
    part(bo, cyl(0.07, 0.9, 12), { pal: 'dark', tone: 'mid', name: "蒸気管", pos: [X - 5.25, 2.1, 0] });
    // the cylinder, cut away so the piston shows; live steam red on one side of the piston, spent steam blue on the other
    const cy = asm('cylinder', root, { title: "シリンダー", sub: "複動式:蒸気がピストンを上下に押す" });
    const CX = X - 2.6, CB = 0.42, CT = 3.0, PY = 1.75, AMP = 0.85;
    part(cy, cyl(0.62, CT - CB, 36), { pal: 'paper', tone: 'mid', name: "シリンダー(切断図)", pos: [CX, (CB + CT) / 2, 0], mat: shadeMat('paper', { opacity: 0.3 }) });
    part(cy, cyl(0.68, 0.1, 36), { pal: 'paper', tone: 'mid', name: "シリンダーのふた", pos: [CX, CT + 0.05, 0] });
    part(cy, box(0.3, CT - CB, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "弁箱", pos: [CX - 0.78, (CB + CT) / 2, 0] });
    const piston = free(part(cy, cyl(0.56, 0.16, 32), { pal: 'dark', tone: 'hi', name: "ピストン" }));
    const vol = (pal, nm) => free(part(cy, cyl(0.55, 1, 32), { pal, tone: 'lo', name: nm, mat: shadeMat(pal, { opacity: 0.55 }) }));
    const lowR = vol('red', "生蒸気"), lowB = vol('blue', "使い終えた蒸気、凝縮器へ"), hiR = vol('red', "生蒸気"), hiB = vol('blue', "使い終えた蒸気、凝縮器へ");
    const prod = rod(cy, 0.06, 'dark', "ピストン棒", 'hi');
    // the separate condenser in its tank of cold water: Watt's idea (1769)
    const co = asm('condenser', root, { title: "分離凝縮器", sub: "ワットの1769年の特許:シリンダーは熱いまま" });
    part(co, box(1.6, 1.3, 1.6, 0.04), { pal: 'blue', tone: 'mid', name: "冷水槽", pos: [CX + 1.45, 0.95, 0.4], mat: shadeMat('blue', { opacity: 0.3 }) });
    part(co, cyl(0.32, 1.0, 24), { pal: 'paper', tone: 'mid', name: "凝縮器", pos: [CX + 1.45, 0.95, 0.4], ex: [0, 0.6, 0] });
    part(co, cyl(0.06, 0.95, 12), { pal: 'dark', tone: 'mid', name: "排気管", pos: [CX + 0.8, 0.55, 0.2], rot: [0, 0, Math.PI / 2] });
    const drop = free(part(co, new THREE.SphereGeometry(0.09, 12, 8), { pal: 'blue', tone: 'mid', name: "凝縮する使用済み蒸気" }));
    // the beam on its column, and the crank and flywheel
    const bm = asm('beam', root, { title: "天秤棒", sub: "軸を中心に揺れ、押す力を回転に変える" });
    const PX = CX + 3, PYv = 4.45, HALF = 3;
    part(bm, box(0.5, PYv - 0.3, 0.6, 0.04), { pal: 'base', tone: 'mid', name: "ビームの支柱", pos: [PX, 0.3 + (PYv - 0.3) / 2 - 0.15, -0.5] });
    const beam = new THREE.Group(); beam.position.set(PX, PYv, 0); bm.add(beam);
    part(beam, box(2 * HALF + 0.4, 0.26, 0.24, 0.04), { pal: 'paper', tone: 'hi', name: "はり" });
    const fw = asm('flywheel', root, { title: "クランクとはずみ車", sub: "ワットの回転運動(1781年):機械を回す機関" });
    const HX = PX + HALF, HY = 1.85, CR = AMP;
    const wheel = new THREE.Group(); wheel.position.set(HX, HY, 0.55); fw.add(wheel);
    part(wheel, new THREE.TorusGeometry(1.35, 0.1, 10, 48), { pal: 'paper', tone: 'hi', name: "はずみ車" });
    for (let k = 0; k < 6; k++) part(wheel, box(0.07, 2.6, 0.07, 0.01), { pal: 'paper', tone: 'mid', name: "はずみ車", rot: [0, 0, k * Math.PI / 6] });
    part(wheel, cyl(0.18, 0.3, 20), { pal: 'dark', tone: 'mid', name: "ハブ", rot: [Math.PI / 2, 0, 0] });
    part(fw, box(0.3, HY, 0.3, 0.02), { pal: 'base', tone: 'mid', name: "車輪の台", pos: [HX, 0.3 + HY / 2 - 0.15, 0.9] });
    const crankArm = rod(fw, 0.06, 'dark', "クランク", 'hi'), conrod = rod(fw, 0.06, 'dark', "連接棒", 'hi');
    // a spinning frame driven from the flywheel by a belt
    const sp = asm('spinning', root, { title: "工場の機械", sub: "機関で駆動される紡績機" });
    part(sp, box(2.2, 0.9, 1.0, 0.04), { pal: 'paper', tone: 'mid', name: "紡績機", pos: [X + 5.9, 0.75, 0] });
    const spindles = Array.from({ length: 6 }, (_, k) => free(part(sp, cyl(0.06, 0.5, 8, 0.03), { pal: 'red', tone: 'mid', name: "紡錘と糸", pos: [X + 5.0 + 0.36 * k, 1.45, 0] })));
    const pulley = free(part(sp, cyl(0.3, 0.12, 24), { pal: 'dark', tone: 'mid', name: "プーリー", pos: [X + 5.9, 1.55, 0.6], rot: [Math.PI / 2, 0, 0] }));
    const belt1 = rod(sp, 0.03, 'dark', "駆動ベルト"), belt2 = rod(sp, 0.03, 'dark', "駆動ベルト");
    rodBetween(belt1, V(HX, HY + 0.2, 0.75), V(X + 5.9, 1.85, 0.6)); rodBetween(belt2, V(HX, HY - 0.2, 0.75), V(X + 5.9, 1.25, 0.6));
    labels.push(mark('boiler', () => V(X - 5.6, 2.6, 1.1)), mark('cylinder', () => V(CX - 0.1, 3.5, 0.6)), mark("分離凝縮器", () => V(CX + 1.6, 1.85, 1.3)),
      mark('beam', () => V(PX, PYv + 0.6, 0)), mark('flywheel', () => V(HX + 1.5, HY + 1.5, 0.6)), mark("紡績機", () => V(X + 5.9, 2.2, 0.5)),
      mark('steam', () => V(CX - 1.3, 2.6, 0.3), "vec red"), mark("凝縮器へ", () => V(CX + 1.0, 0.25, 1.4), "vec blue"));
    ups.push(s => {
      const p = M.pistonAt(s.c), phi = M.crank(s.c), up = M.strokeUp(s.c), py = PY + AMP * p;
      piston.position.set(CX, py, 0);
      const below = py - 0.08 - (CB + 0.05), above = CT - 0.05 - (py + 0.08);
      const setV = (m, y0, h, on) => { m.visible = on && h > 0.02; m.scale.set(1, Math.max(h, 1e-3), 1); m.position.set(CX, y0 + h / 2, 0); };
      setV(lowR, CB + 0.05, below, up); setV(lowB, CB + 0.05, below, !up); setV(hiR, py + 0.08, above, !up); setV(hiB, py + 0.08, above, up);
      // the beam: its left end follows the piston rod, its right end the connecting rod
      const sn = AMP * p / HALF; beam.rotation.z = -Math.asin(sn);
      const L = V(PX - HALF * Math.cos(beam.rotation.z), PYv + AMP * p, 0), R = V(PX + HALF * Math.cos(beam.rotation.z), PYv - AMP * p, 0);
      rodBetween(prod, V(CX, py, 0), L);
      wheel.rotation.z = -phi;
      const pin = V(HX + CR * Math.sin(phi), HY + CR * Math.cos(phi), 0.25);   // high when the beam's right end is high
      rodBetween(crankArm, V(HX, HY, 0.25), pin); rodBetween(conrod, R, pin);
      for (const [m, k, a] of [[fire, 0, 0], [fire2, 1, 2]]) { const f = 1 + 0.2 * Math.sin(TAU * (12 + k * 3) * s.c / M.RUN + a); m.scale.set(1, f, 1); m.position.set(X - 5.9 + 0.6 * k, 0.86 + 0.25 * f, 0.4); }
      const w = frac(2 * M.ENGINE.turns * s.c / M.RUN); drop.position.set(CX + 0.6 + 0.85 * w, 0.55 - 0.1 * Math.sin(Math.PI * w), 0.2); sc(drop, Math.sin(Math.PI * w) ** 0.5);
      spindles.forEach((m, k) => { m.rotation.y = 4 * phi + k; }); pulley.rotation.y = 2 * phi;
    });
  }

  // ---------- 6.3 the Bessemer converter and the steel works ----------
  {
    const X = ST.steel, T = M.STEEL_T;
    const shop = asm('works', root, { title: "製鋼所", sub: "新しい規模の大量生産:エッセン、シェフィールド、ル・クルーゾ" });
    part(shop, box(16, 0.3, 4.4, 0.04), { pal: 'base', tone: 'lo', name: "工場の作業場", pos: [X + 0.5, 0.15, 0] });
    const shed = factory(shop, { pal: 'paper', name: "圧延工場の建屋", s: 3.2, teeth: 3 }); shed.position.set(X + 4.6, 0.3, -1.2);
    for (const z of [-0.12, 0.12]) part(shop, box(13, 0.05, 0.06, 0.01), { pal: 'dark', tone: 'mid', name: "インゴット車のためのレール", pos: [X + 0.5, 0.33, z] });
    // the converter: an egg-shaped vessel on trunnions; air blown in through the bottom
    const cv = asm('converter', root, { title: "ベッセマー転炉", sub: "溶けた鉄に吹き込まれた空気が炭素を燃やし去る(1856年)" });
    const VX = X - 4.6, VY = 2.6;
    for (const z of [-1.0, 1.0]) part(cv, box(0.4, VY, 0.4, 0.03), { pal: 'base', tone: 'mid', name: "軸受けの台", pos: [VX, 0.3 + VY / 2 - 0.15, z] });
    const vessel = new THREE.Group(); vessel.position.set(VX, VY, 0); cv.add(vessel);
    const prof = [[0, -1.2], [0.6, -1.15], [0.85, -0.8], [0.9, -0.1], [0.75, 0.55], [0.42, 1.05], [0.36, 1.25]].map(([x, y]) => new THREE.Vector2(x, y));
    const shell = new THREE.LatheGeometry(prof, 36);
    part(vessel, shell, { pal: 'dark', tone: 'mid', name: "転炉", mat: shadeMat('dark', { opacity: 0.45 }) });
    const melt = free(part(vessel, new THREE.SphereGeometry(0.72, 24, 16, 0, TAU, Math.PI / 2, Math.PI / 2), { pal: 'red', tone: 'mid', name: "溶けた鉄、鋼になりつつある", pos: [0, -0.35, 0] }));
    part(vessel, cyl(0.12, 0.4, 12), { pal: 'dark', tone: 'mid', name: "軸受け", rot: [Math.PI / 2, 0, 0], pos: [0, 0, 0.98] });
    const flame = free(part(vessel, new THREE.ConeGeometry(0.3, 1.0, 16), { pal: 'red', tone: 'mid', name: "炎:炭素が燃え去る", mat: shadeMat('red', { opacity: 0.6 }) }));
    const air = asm('air', root, { title: "空気の吹き込み", sub: "底の羽口から吹き込まれる" });
    part(air, cyl(0.08, 2.4, 12), { pal: 'blue', tone: 'mid', name: "送風管", pos: [VX - 1.4, 1.3, 0] });
    const bubbles = Array.from({ length: 8 }, () => free(part(vessel, new THREE.SphereGeometry(0.08, 10, 8), { pal: 'blue', tone: 'mid', name: "溶けた金属を通る空気" })));
    const stream = free(part(cv, cyl(0.1, 1, 12), { pal: 'red', tone: 'mid', name: "鋼の注ぎ出し" }));
    // the ingot car under the pour, and the rolling mill
    const car = new THREE.Group(); shop.add(car);
    const cg = asm('ingots', root, { title: "インゴット", sub: "型に流し込まれ、熱いうちに工場へ運ばれる" });
    part(car, box(1.8, 0.2, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: "インゴット車", pos: [0, 0.5, 0] });
    for (const x of [-0.6, 0.6]) part(car, cyl(0.14, 0.75, 14), { pal: 'dark', tone: 'mid', name: "車輪", pos: [x, 0.38, 0], rot: [Math.PI / 2, 0, 0] });
    const molds = [-0.55, 0, 0.55].map(x => part(car, box(0.42, 0.6, 0.42, 0.03), { pal: 'paper', tone: 'mid', name: "インゴット型", pos: [x, 0.9, 0], mat: shadeMat('paper', { opacity: 0.4 }) }));
    const ing = [-0.55, 0, 0.55].map(x => { const m = free(part(cg, box(0.32, 1, 0.32, 0.02), { pal: 'red', tone: 'mid', name: "熱いインゴット" })); m.dx = x; return m; });
    const mill = asm('mill', root, { title: "圧延工場", sub: "インゴットが押されてレール、板、桁になる" });
    const MX = X + 2.6;
    for (const z of [-0.8, 0.8]) part(mill, box(0.3, 1.6, 0.3, 0.03), { pal: 'base', tone: 'mid', name: "圧延機の機枠", pos: [MX, 1.1, z] });
    const rolls = [1.0, 1.45].map(y => free(part(mill, cyl(0.2, 1.4, 24), { pal: 'paper', tone: 'hi', name: "ロール", pos: [MX, y, 0], rot: [Math.PI / 2, 0, 0] })));
    const railOut = free(part(cg, box(1, 0.12, 0.16, 0.02), { pal: 'red', tone: 'mid', name: "まだ熱いレール" }));
    const stack = asm('rails', root, { title: "完成したレール", sub: "鉄道、船、橋、桁のための安価な鋼" });
    for (let k = 0; k < 6; k++) part(stack, box(4.2, 0.1, 0.14, 0.02), { pal: 'dark', tone: 'mid', name: "鋼のレール", pos: [X + 6.0, 0.4 + 0.11 * Math.floor(k / 3), 0.6 + 0.2 * (k % 3)] });
    let c0 = 0;
    labels.push(mark("ベッセマー転炉", () => V(VX, 4.5, 0.4)), mark('air', () => V(VX - 1.9, 1.6, 0.4), "vec blue"), mark("圧延工場", () => V(MX, 2.2, 0.6)),
      mark('ingots', () => frac(c0 / M.RUN) > T.pour[0] && frac(c0 / M.RUN) < T.ride[1] ? car.position.clone().add(V(0, 1.6, 0.4)) : null), mark('rails', () => V(X + 6.0, 0.9, 1.5)),
      { ...mark('', () => V(X - 1, 4.8, 0), 'tick'), text: () => M.steelPhase(c0) });
    const CAR0 = VX + 1.25 * Math.sin(1.75), CAR1 = MX - 1.35;
    ups.push(s => {
      c0 = s.c; const u = frac(s.c / M.RUN), e = ends(u, 0.03);
      const tip = smooth(...T.tip, u) * (1 - smooth(...T.back, u)), blow = smooth(T.blow[0], T.blow[0] + 0.03, u) * (1 - smooth(T.blow[1] - 0.02, T.blow[1], u));
      vessel.rotation.z = -1.75 * tip;
      const fill = 1 - smooth(...T.pour, u);   // the melt drains as it pours
      sc(melt, Math.max(0.25, fill) * e); melt.position.y = -0.35;
      const fl = blow * (1 + 0.15 * Math.sin(TAU * 20 * s.c / M.RUN)); flame.visible = fl > 0.02; flame.scale.set(fl, Math.max(fl, 1e-3), fl); flame.position.set(0, 1.25 + 0.5 * fl, 0);
      bubbles.forEach((b, k) => { const v = frac(10 * s.c / M.RUN + k / 8); b.position.set(0.45 * Math.sin(k * 2.4), -1.05 + 1.3 * v, 0.45 * Math.cos(k * 2.4)); sc(b, blow * Math.sin(Math.PI * v)); });
      // the pour: from the tipped mouth down into the molds
      const pour = smooth(T.pour[0], T.pour[0] + 0.02, u) * (1 - smooth(T.pour[1] - 0.02, T.pour[1], u));
      const mouth = V(VX + 1.25 * Math.sin(1.75), VY + 1.25 * Math.cos(1.75), 0);
      stream.visible = pour > 0.02; if (stream.visible) { rodBetween(stream, mouth, V(mouth.x, 1.25, 0)); stream.scale.x = stream.scale.z = pour; }
      const ride = smooth(...T.ride, u), show = smooth(0.0, 0.03, u) * (1 - smooth(0.95, 0.98, u));
      car.position.set(CAR0 + (CAR1 - CAR0) * ride, 0, 0); car.visible = show > 0.02;
      const hIng = 0.5 * smooth(...T.pour, u), roll = smooth(...T.roll, u);
      ing.forEach((m, k) => { const h = k === 2 ? hIng * (1 - roll) : hIng; m.visible = h > 0.01 && show > 0.02; m.scale.set(1, Math.max(h, 1e-3), 1); m.position.set(car.position.x + m.dx, 0.62 + h / 2, 0); });
      rolls.forEach((r, k) => { r.rotation.y = (k ? -1 : 1) * TAU * 6 * s.c / M.RUN; });
      const len = 4 * roll; railOut.visible = len > 0.02 && show > 0.02; railOut.scale.set(Math.max(len, 1e-3), 1, 1); railOut.position.set(MX + 0.2 + len / 2, 1.22, 0);
    });
  }

  // ---------- 6.4 a day in an industrial town: the tenement, the mill, the villa ----------
  {
    const X = ST.town;
    const gr = asm('townground', root, { title: "工業都市", sub: "ある日の仕事、午前5時から午後11時まで" });
    part(gr, box(17, 0.3, 6, 0.04), { pal: 'base', tone: 'lo', name: "地面", pos: [X, 0.15, 0] });
    part(gr, box(15, 0.04, 0.9, 0.01), { pal: 'paper', tone: 'faint', name: "通り", pos: [X, 0.32, 1.7] });
    // the tenement: four storeys, one family to a room; a shared pump and privy in the court
    const tn = asm('tenement', root, { title: "長屋", sub: "働く家族。しばしば一部屋に一家族" });
    const TX = X - 2.2;
    part(tn, box(3.2, 3.2, 2.0, 0.03), { pal: 'paper', tone: 'mid', name: "長屋の棟", pos: [TX, 1.9, -0.4] });
    part(tn, box(3.4, 0.16, 2.2, 0.02), { pal: 'red', tone: 'mid', name: "長屋の屋根", pos: [TX, 3.58, -0.4] });
    const wins = [];
    for (let fl = 0; fl < 4; fl++) for (let k = 0; k < 4; k++) {
      const pos = [TX - 1.1 + 0.73 * k, 0.75 + 0.75 * fl, 0.61];
      part(tn, box(0.36, 0.42, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: "ある家族の部屋", pos });
      wins.push(free(part(tn, box(0.38, 0.44, 0.05, 0.01), { pal: 'red', tone: 'mid', name: "ある家族の部屋、明かりがともる", pos: [pos[0], pos[1], 0.63] })));
    }
    part(tn, box(0.25, 0.7, 0.25, 0.02), { pal: 'dark', tone: 'mid', name: "共用のポンプと便所", pos: [TX - 1.9, 0.65, 0.9] });
    // the mill across the street, its chimney smoking while it runs
    const ml = asm('townmill', root, { title: "工場", sub: "十二時間勤務。工場法まで子どもも" });
    const mill = factory(ml, { pal: 'paper', name: "綿工場", s: 3.0, teeth: 3 }); mill.position.set(X + 4.4, 0.3, -0.6);
    const smoke = Array.from({ length: 7 }, () => free(part(ml, new THREE.SphereGeometry(0.22, 14, 10), { pal: 'dark', tone: 'lo', name: "煙", mat: shadeMat('dark', { opacity: 0.45 }) })));
    const chim = V(X + 4.4 + 0.32 * 3 * 3.0 / 2 - 0.12 * 3.0, 0.3 + 0.8 * 3.0, -0.6 - 0.6 * 3.0 / 4);
    // the villa on the edge of town: the middle-class family's separate spheres
    const vl = asm('villa', root, { title: "邸宅", sub: "中産階級の家庭:家庭崇拝" });
    const villa = house(vl, { pal: 'paper', roof: 'blue', name: "中産階級の邸宅", w: 1.9, d: 1.4, h: 1.0 }); villa.position.set(X - 6.5, 0.3, -0.8);
    part(vl, box(2.6, 0.06, 1.0, 0.01), { pal: 'blue', tone: 'lo', name: "庭", pos: [X - 6.5, 0.33, 0.6], mat: shadeMat('blue', { opacity: 0.35 }) });
    const mother = pawn(vl, { pal: 'blue', name: "家にいる母", s: 1.4 }); mother.position.set(X - 6.9, 0.33, 0.6);
    const kids = [0, 1].map(k => { const p = pawn(vl, { pal: 'blue', name: "子どもたち、家と学校で", s: 0.9 }); p.position.set(X - 6.1 + 0.3 * k, 0.33, 0.7); return p; });
    const father = pawn(vl, { pal: 'blue', name: "父、事務員または管理職", s: 1.4 }); father.children.forEach(free);
    // the mill hands: men, women and children, out at the bell and home after the shift
    const hands = crowd(tn, 14, { pal: 'red', tone: 'mid', name: "工場労働者", o: [X, 0, 0], r: 12 });
    const HAND = Array.from({ length: 14 }, (_, j) => ({ dz: -0.25 + 0.5 * rand(), lag: 0.35 * rand(), s: j % 4 === 3 ? 0.7 : 1.15 }));
    const door = V(TX + 0.2, 0.33, 0.9), gate = V(X + 3.0, 0.33, 0.6), office = V(X + 7.5, 0.33, 1.7), home = V(X - 6.5, 0.33, 0.1);
    let hr = M.DAY.from;
    labels.push(mark('tenement', () => V(TX, 4.2, -0.4)), mark('mill', () => V(X + 4.4, 1.9, 0.4)), mark('villa', () => V(X - 6.5, 2.3, -0.8)),
      mark("工場労働者たち", () => hr > 6.2 && hr < 17.8 ? null : V(TX + 1.6, 1.0, 1.9), "vec red"), mark("別々の領域", () => V(X - 6.5, 0.5, 2.0), "vec blue"),
      { ...mark('', () => V(X - 1, 4.9, 0), 'board'), text: () => { const h = Math.floor(hr), m = Math.floor((hr - h) * 60 / 15) * 15; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`; } });
    ups.push(s => {
      hr = M.hourOf(s.c);
      const run = smooth(M.SHIFT.in - 0.2, M.SHIFT.in, hr) * (1 - smooth(M.SHIFT.out, M.SHIFT.out + 0.2, hr));   // the mill at work
      // windows lit before dawn and after dark: a candle or lamp in each family's room
      const night = 1 - smooth(5.6, 6.0, hr) + smooth(19.5, 20, hr);
      wins.forEach((m, k) => sc(m, Math.min(1, night) * (k % 5 === 2 ? 0.6 : 1)));
      smoke.forEach((m, k) => { const v = frac(6 * s.c / M.RUN + k / 7); m.position.copy(chim).add(V(1.6 * v, 0.2 + 2.2 * v, 0)); sc(m, run * (0.6 + 1.2 * v) * Math.sin(Math.PI * v) ** 0.4); });
      hands.begin();
      HAND.forEach((h, j) => {
        const go = smooth(5.0 + h.lag, 5.8 + h.lag, hr), back = smooth(18.0 + h.lag, 18.8 + h.lag, hr), w = go * (1 - back);
        const inside = go > 0.995 && back < 0.005, p = V().lerpVectors(door, gate, w);
        if (!inside) hands.put(p.x, p.y, p.z + h.dz + (j % 3) * 0.2, h.s);
      });
      hands.end();
      const fgo = smooth(8.3, 9.0, hr), fback = smooth(17.2, 17.9, hr), fw = fgo * (1 - fback), fp = V().lerpVectors(home, office, fw);
      father.position.copy(fp); sc(father, fw > 0.995 ? 0 : 1);
      kids.forEach((k, i) => { k.position.y = 0.33 + 0.08 * Math.max(0, Math.sin(TAU * (6 + i) * s.c / M.RUN)); });
    });
  }

  // ---------- 6.5 and 6.6: the Concert of Europe, and the revolutions it met ----------
  {
    const X = ST.order, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 26, graticule: 10 });
    const owner = new Array(map.tiles.length).fill(null);
    for (const t of map.tiles) for (const p of M.POWERS) if (!owner[t.i] && p.where(t)) owner[t.i] = p;
    const PL = M.POWERS.map(p => ({ p, L: map.layer(asm(p.key, root, { title: p.name[0].toUpperCase() + p.name.slice(1), sub: { austria: "メッテルニヒの帝国、協調体制の中心", prussia: "オーストリアとロシアの同盟者", russia: "アレクサンドル1世の神聖同盟", uk: "四国同盟に加入。介入には反対", france: "1818年に加入が認められる" }[p.key] }),
      { pal: p.pal, name: p.name, where: t => owner[t.i] === p }) }));
    const kg = asm('congresses', root, { title: "会議", sub: "列強は平和と旧来の秩序を保つために集まった" });
    const cong = M.CONGRESSES.map(k => ({ k, g: map.pin(kg, k.lon, k.lat, { pal: 'ink', name: k.text, s: 1.3 }) }));
    const mg = asm('marches', root, { title: "国王を復位させるために派遣された軍", sub: "オーストリアがナポリとピエモンテへ(1821年)、フランスがスペインへ(1823年)" });
    const marches = M.MARCHES.map(m => ({ m, r: fader(map.growRoute(mg, m.pts, { pal: m.pal, r: 0.07, lift: 0.15, name: m.name }), m.pal) }));
    const rv = asm('revolts', root, { title: "革命、1820–1849年", sub: "持ちこたえている間は赤、鎮圧されると青" });
    const revs = M.REVS.map(r => ({ r, red: map.pin(rv, r.lon, r.lat, { pal: 'red', name: `${r.name}, ${Math.floor(r.y)}`, s: 1.4 }), blue: map.pin(rv, r.lon, r.lat, { pal: 'blue', name: `${r.name}: ${r.by}`, s: 1.4 }) }));
    let look = 0, year = M.CONCERT.from;
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const COFF = { vienna: [1.3, 0.3], aix: [-2.6, 0.4], carlsbad: [0.9, -0.9], troppau: [1.5, -0.4], laibach: [1.4, 0.4], verona: [-1.3, 0.5] };
    const ROFF = { spain: [0, 0.8], naples: [1.3, 0.3], piedmont: [-1.5, 0.3], greece: [0, 0.8], decembrists: [-1.6, 0.3], paris1830: [-2.0, 0], brussels: [-1.6, -0.5], warsaw: [1.6, 0], palermo: [0, 0.8],
      paris1848: [-2.6, 0], vienna: [1.3, 0.2], budapest: [1.5, 0.4], berlin: [1.2, -0.4], milan: [-1.2, -0.4], venice: [1.3, 0.3], frankfurt: [-2.2, -0.1], prague: [0.6, -0.8], rome: [-1.0, 0.6] };
    labels.push({ ...mark('', () => P(-9, 36, 0.3), 'board'), text: () => look > 0.5 ? `${Math.floor(year)}` : `${Math.floor(year)}` },
      ...[["オーストリア", 15.5, 48.8], ["プロイセン", 13.5, 52.8], ['Russia', 32, 55], ["イギリス", -2, 53.5], ['France', 2.4, 46.8]].map(([n, lo, la]) => mark(n, () => look < 0.5 ? P(lo, la) : null)),
      ...cong.map(({ k }) => { const [dx, dz] = COFF[k.key]; return mark(`${k.name} ${Math.floor(k.y)}`, () => look < 0.5 && year >= k.y ? P(k.lon, k.lat, 0.9).add(V(dx, 0, dz)) : null); }),
      ...revs.map(({ r }) => { const [dx, dz] = ROFF[r.key]; return mark(r.name, () => look > 0.5 && year >= r.y && (year < 1847 ? r.y < 1840 : r.y > 1840) ? P(r.lon, r.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push((s, lk) => {
      look = lk.rev || 0; year = look > 0.5 ? M.revYear(s.c) : M.concertYear(s.c);
      const e = ends(frac(s.c / M.RUN), 0.03), show = 1 - look;
      for (const { p, L } of PL) L.all(show * e * 0.5 * (p.y ? smooth(p.y + 0.6, p.y + 1, year) * 0.6 + 0.4 : 1));
      for (const { k, g } of cong) sc(g, show * e * smooth(k.y - 0.1, k.y + 0.3, year));
      for (const { m, r } of marches) { r.set(smooth(m.y0, m.y1, year) * e); r.fade(show); }
      // a revolution's red pin rises in its month; when it is crushed the blue one replaces it. The 1820s–30s pins go
      // down as the run reaches 1848, so the two waves read apart
      const wave2 = smooth(1846, 1847.5, year);
      for (const { r, red, blue } of revs) {
        const first = r.y < 1840, keep = first ? 1 - wave2 * 0.85 : 1, on = look * e * smooth(r.y - 0.02, r.y + 0.06, year) * keep;
        const crushed = r.end ? smooth(r.end, r.end + 0.05, year) : 0;
        sc(red, on * (1 - crushed)); sc(blue, on * crushed);
      }
      map.flush();
    });
  }

  // ---------- 6.7 the ideologies of change, on five plinths ----------
  {
    const X = ST.ideas, ZP = 0.6, XS = [-7.2, -3.6, 0, 3.6, 7.2].map(x => X + x);
    const G = M.IDEAS.map(m => asm(m.key, root, { title: m.name[0].toUpperCase() + m.name.slice(1), sub: m.what }));
    const items = G.map((g, i) => { part(g, box(3.1, 0.3, 2.6, 0.04), { pal: 'base', tone: 'mid', name: `台座:${M.IDEAS[i].name}`, pos: [XS[i], 0.15, ZP] }); const o = new THREE.Group(); g.add(o); o.position.set(XS[i], 0.3, ZP); return o; });
    const P = (o, geo, pal, name, pos, rot, ex) => part(o, geo, { pal, tone: 'mid', name, pos, rot, ex });
    // liberalism: a constitution, and a ballot box up the steps of property
    let scales;
    { const o = items[0];
      P(o, box(0.7, 0.12, 0.95, 0.02), 'blue', "憲法と権利章典", [-0.7, 0.06, 0.4], null, [0, 0.3, 0.2]);
      for (let k = 0; k < 3; k++) P(o, box(0.9 - 0.2 * k, 0.16, 0.8, 0.02), 'paper', "財産資格", [0.65, 0.08 + 0.16 * k, -0.3]);
      P(o, box(0.4, 0.34, 0.34, 0.02), 'blue', "投票箱(財産所有者のみ)", [0.65, 0.65, -0.3], null, [0, 0.4, 0]);
      scales = new THREE.Group(); scales.position.set(-0.6, 0, -0.5); o.add(scales);
      P(scales, cyl(0.03, 0.9, 8), 'dark', "正義の天秤", [0, 0.45, 0]);
      const arm = new THREE.Group(); arm.position.y = 0.9; scales.add(arm); scales.arm = arm;
      P(arm, box(0.9, 0.04, 0.04, 0.01), 'dark', "正義の天秤", [0, 0, 0]);
      for (const x of [-0.42, 0.42]) P(arm, cyl(0.14, 0.04, 16), 'blue', "正義の天秤", [x, -0.25, 0]); }
    // radicalism: a ballot box and the queue of every man (and, some said, every woman)
    const queue = [];
    { const o = items[1];
      P(o, box(0.5, 0.42, 0.42, 0.02), 'blue', "投票箱:普通選挙", [0.9, 0.21, 0], null, [0, 0.3, 0]);
      for (let k = 0; k < 5; k++) { const p = pawn(o, { pal: k === 4 ? 'paper' : 'blue', name: k === 4 ? "女性:一部の急進派は選挙権を主張した" : "財産にかかわらず、すべての男性", s: 1.3 }); p.position.set(0.35 - 0.38 * k, 0, 0.1 * (k % 2)); queue.push(p); }
      P(o, cyl(0.16, 0.7, 16), 'paper', "人民憲章、請願書(1838年)", [-0.6, 0.16, 0.8], [0, 0, Math.PI / 2], [0, 0.3, 0.2]); }
    // utopian socialism: a model community round a square
    { const o = items[2];
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, h = house(o, { pal: 'paper', roof: 'red', name: "モデル共同体(ニュー・ラナーク、ファランステール)", w: 0.42, d: 0.32, h: 0.26 }); h.position.set(0.85 * Math.cos(a), 0, 0.75 * Math.sin(a)); h.rotation.y = -a + Math.PI / 2; }
      P(o, cyl(0.28, 0.08, 24), 'red', "共同の広間と学校", [0, 0.04, 0]); }
    // Marxism: the factory, the workers, the red flag
    let flag;
    { const o = items[3];
      const f = factory(o, { pal: 'paper', name: "資本:工場", teeth: 3 }); f.position.set(-0.4, 0, -0.45);
      for (let k = 0; k < 4; k++) { const p = pawn(o, { pal: 'red', name: "プロレタリアート", s: 1.2 }); p.position.set(-0.6 + 0.3 * k, 0, 0.6); }
      P(o, cyl(0.015, 0.9, 8), 'dark', "旗竿", [0.85, 0.45, 0.5]);
      flag = P(o, box(0.4, 0.24, 0.015, 0.005), 'red', "赤旗", [1.06, 0.78, 0.5], null, [0, 0.3, 0]); }
    // anarchism: a toppled crown and a broken column of state
    let crown;
    { const o = items[4];
      P(o, cyl(0.2, 0.5, 20), 'paper', "折れた円柱:国家", [-0.55, 0.25, -0.2]);
      P(o, cyl(0.2, 0.45, 20), 'paper', "折れた円柱:国家", [-0.05, 0.2, 0.35], [0, 0, Math.PI / 2 - 0.15]);
      crown = new THREE.Group(); crown.position.set(0.6, 0.0, -0.3); o.add(crown);
      P(crown, cyl(0.3, 0.22, 24, 0.34), 'dark', "倒された王冠", [0, 0.11, 0]);
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; P(crown, new THREE.ConeGeometry(0.06, 0.16, 8), 'dark', "倒された王冠", [0.32 * Math.cos(a), 0.3, 0.32 * Math.sin(a)]); } }
    labels.push(...M.IDEAS.map((m, i) => mark(m.name, () => V(XS[i], 0.2, ZP + 1.75), 'axis')));
    ups.push(s => {
      items.forEach((o, i) => { const k = M.ideaU(s.c, i); sc(o, k); o.position.y = 0.3 - 0.3 * (1 - k); });
      scales.arm.rotation.z = 0.12 * Math.sin(TAU * 2 * s.c / M.RUN);
      queue.forEach((p, k) => { p.position.x = 0.35 - 0.38 * k + 0.12 * Math.max(0, Math.sin(TAU * 3 * s.c / M.RUN - k * 0.6)); });
      flag.rotation.y = 0.3 * Math.sin(TAU * 4 * s.c / M.RUN);
      crown.rotation.z = 1.2 + 0.08 * Math.sin(TAU * 2 * s.c / M.RUN); crown.position.y = 0.3;
    });
  }

  // ---------- 6.8 the SPD's share of the Reichstag vote, 1877–1912 ----------
  {
    const X = ST.spd, ux = 0.36, uy = 0.2;
    const Bd = graphBoard(root, { at: [X - 1894 * ux, 0.6, 0], x: [1874, 1914], y: [0, 40], unit: [ux, uy], grid: [2, 5], ticks: [10, 10] });
    const sg = asm('spd', root, { title: "SPDの得票率", sub: "帝国議会選挙、1877–1912年" });
    const br = bars(Bd, sg, M.SPD.length, { pal: 'red', name: "帝国議会におけるSPDの得票率", depth: 0.25 });
    const ag = asm('antisocialist', root, { title: "社会主義者鎮圧法", sub: `${M.ANTISOC.from}–${M.ANTISOC.to}年:党は禁止されたが、その議員は選ばれ続けた` });
    const band = bars(Bd, ag, 1, { pal: 'blue', name: "有効だった社会主義者鎮圧法", depth: 0.05, opacity: 0.22 });
    band.set([[M.ANTISOC.from, M.ANTISOC.to, 40]]);
    let c0 = 0;
    labels.push(...Bd.tickLabels({ xName: 'election', yName: "得票率(%)" }),
      ...M.SPD.map(([y, p], i) => mark(`${p}`, () => M.spdU(c0, i) > 0.95 ? Bd.P(y, p + 2.2, 0.3) : null, 'tick')),
      mark("社会主義者鎮圧法", () => Bd.P(1884, 37, 0.1), "vec blue"),
      mark(`${M.SPD_SEATS[1912]}議席:最大政党`, () => M.spdU(c0, M.SPD.length - 1) > 0.95 ? Bd.P(1905.5, 38.5, 0.3) : null, "vec red"));
    ups.push(s => { c0 = s.c; br.set(M.SPD.map(([y, p], i) => [y - 0.6, y + 0.6, p * M.spdU(s.c, i)])); });
  }

  // ---------- 6.9 the city remade: old lanes cleared, a sewer dug, a boulevard built and lit ----------
  {
    const X = ST.city, T = M.CITY_T;
    const gd = asm('street', root, { title: "断面で見た街路", sub: "新しい大通りの下にあったもの" });
    part(gd, box(15, 1.6, 6, 0.04), { pal: 'base', tone: 'lo', name: "地面(切断図)", pos: [X, -0.8, 0], mat: shadeMat('base', { opacity: 0.35 }) });
    // the old quarter: crooked houses packed over the line of the new street
    const og = asm('oldquarter', root, { title: "旧市街", sub: "狭い路地、排水設備なし、コレラ" });
    const old = Array.from({ length: 16 }, (_, k) => { const h = house(og, { pal: 'paper', roof: 'dark', name: "古い家々", w: 0.7 + 0.3 * rand(), d: 0.6 + 0.3 * rand(), h: 0.5 + 0.7 * rand() }); h.position.set(X - 6 + 0.8 * k + 0.2 * rand(), 0, -1.6 + 3.2 * rand()); h.rotation.y = 0.5 * (rand() - 0.5); h.children.forEach(free); return h; });
    // the new boulevard: uniform blocks on both sides, trees and gas lamps between
    const ng = asm('boulevard', root, { title: "大通り", sub: "オスマンのパリ、1853–1870年:広く、まっすぐで、明るい" });
    const blocks = [];
    for (const z of [-2.1]) for (let k = 0; k < 5; k++) {   // the far side only: the near side is cut away to show the section
      const b = new THREE.Group(); b.position.set(X - 5.6 + 2.8 * k, 0, z); ng.add(b);
      part(b, box(2.5, 1.7, 1.3, 0.03), { pal: 'paper', tone: 'mid', name: "集合住宅、六階建て", pos: [0, 0.85, 0] });
      part(b, box(2.6, 0.18, 1.4, 0.02), { pal: 'red', tone: 'mid', name: "マンサード屋根", pos: [0, 1.79, 0] });
      b.children.forEach(free); blocks.push(b);
    }
    const lg = asm('lamps', root, { title: "ガス灯", sub: "安全と夜の人出のための照明" });
    const lamps = [], trees = [];
    for (const z of [-1.1, 1.1]) for (let k = 0; k < 6; k++) {
      const l = new THREE.Group(); l.position.set(X - 6 + 2.4 * k, 0, z); lg.add(l);
      part(l, cyl(0.03, 0.9, 8), { pal: 'dark', tone: 'mid', name: "ガス灯", pos: [0, 0.45, 0] });
      part(l, new THREE.SphereGeometry(0.09, 12, 8), { pal: 'red', tone: 'hi', name: "ガス灯", pos: [0, 0.95, 0] });
      l.children.forEach(free); lamps.push(l);
      const t = new THREE.Group(); t.position.set(X - 4.8 + 2.4 * k, 0, z * 0.8); ng.add(t);
      part(t, cyl(0.05, 0.6, 8), { pal: 'dark', tone: 'mid', name: "プラタナス", pos: [0, 0.3, 0] }); part(t, new THREE.SphereGeometry(0.32, 14, 10), { pal: 'paper', tone: 'mid', name: "プラタナス", pos: [0, 0.8, 0] });
      t.children.forEach(free); trees.push(t);
    }
    // the sewer under the boulevard, water flowing along it
    const sw = asm('sewer', root, { title: "下水道", sub: "汚物が、清潔な水とは別に運び去られる" });
    const tunnel = free(part(sw, cyl(0.5, 1, 24), { pal: 'paper', tone: 'mid', name: "下水道のトンネル", rot: [0, 0, Math.PI / 2], mat: shadeMat('paper', { opacity: 0.5 }) }));
    const water = Array.from({ length: 14 }, () => free(part(sw, box(0.5, 0.12, 0.5, 0.02), { pal: 'blue', tone: 'mid', name: "流れ去る水と汚水" })));
    const main = free(part(sw, cyl(0.1, 1, 12), { pal: 'blue', tone: 'mid', name: "清潔な水の水道管", rot: [0, 0, Math.PI / 2] }));
    let c0 = 0;
    labels.push({ ...mark('', () => V(X, 3.4, -2.1), 'tick'), text: () => M.cityPhase(c0) },
      mark('sewer', () => frac(c0 / M.RUN) > T.dig[0] + 0.05 ? V(X + 6.4, -0.9, 2.4) : null, "vec blue"),
      mark('boulevard', () => frac(c0 / M.RUN) > T.build[1] ? V(X + 6.4, 2.3, -2.1) : null, "vec red"));
    ups.push(s => {
      c0 = s.c; const u = frac(s.c / M.RUN), back = smooth(...T.back, u);
      old.forEach((h, k) => { const gone = smooth(T.clear[0] + 0.01 * k, T.clear[0] + 0.06 + 0.01 * k, u) * (1 - back); h.scale.set(1, Math.max(1 - gone, 1e-3), 1); h.visible = gone < 0.995; });
      const dig = smooth(...T.dig, u) * (1 - back), L = 14 * dig;
      tunnel.visible = L > 0.02; tunnel.scale.set(1, Math.max(L, 1e-3), 1); tunnel.position.set(X - 7 + L / 2, -0.85, 0);
      main.visible = tunnel.visible; main.scale.set(1, Math.max(L, 1e-3), 1); main.position.set(X - 7 + L / 2, -0.25, -0.7);
      water.forEach((m, k) => { const v = frac(5 * s.c / M.RUN + k / 14), x = X - 7 + 14 * v; sc(m, (x < X - 7 + L ? 1 : 0) * smooth(T.dig[1] - 0.02, T.dig[1], u) * (1 - back) * Math.sin(Math.PI * v) ** 0.3); m.position.set(x, -1.2, 0); });
      blocks.forEach((b, k) => { const r = smooth(T.build[0] + 0.012 * (k % 5), T.build[0] + 0.1 + 0.012 * (k % 5), u) * (1 - back); b.scale.set(1, Math.max(r, 1e-3), 1); b.visible = r > 0.005; });
      trees.forEach(t => sc(t, smooth(T.build[1] - 0.06, T.build[1], u) * (1 - back)));
      lamps.forEach((l, k) => sc(l, smooth(T.lamps[0] + 0.005 * k, T.lamps[0] + 0.04 + 0.005 * k, u) * (1 - back)));
    });
  }

  // ---------- 6.10 causation: the age on one line, causes joined to their effects ----------
  {
    const X = ST.cause, from = M.CAUSE.from, to = M.CAUSE.to, W = 40;
    const g = asm('line', root, { title: "一本の線で見る工業の時代", sub: `${from}~${to}年:原因とその結果` });
    const tl = timeline(g, { at: [X, 0, 2.2], from, to, width: W, step: 5, label: 25, name: "年表" });
    labels.push(...tl.tickLabels());
    const ROWS = [["工業と経済", 'red', "機械、鉄道、市場"], ["社会と改革", 'blue', "都市、階級、法律、思想"], ["政治と革命", 'dark', "旧来の秩序とその挑戦者たち"]];
    const rowG = ROWS.map(([n, , sub], r) => asm(`row${r}`, root, { title: n[0].toUpperCase() + n.slice(1), sub }));
    const RZ = r => -4.5 * r;
    const ev = M.EVENTS.map(e => ({ ...e, x: tl.X(e.y).x, z: RZ(e.row) }));
    ev.forEach(e => { e.m = free(part(rowG[e.row], box(0.62, 1, 0.62, 0.04), { pal: ROWS[e.row][1], tone: 'mid', name: `${e.name}, ${e.y}` })); });
    const ag = asm('causes', root, { title: "原因と結果", sub: "何が何につながったか" });
    const NA = 40, arcs = ev.filter(e => e.cause >= 0).map(e => {
      const c = ev[e.cause], geo = liveTube(NA, 0.035, 8), m = free(part(ag, geo, { pal: 'ink', tone: 'hi', name: `${c.name} → ${e.name}` }));
      return { c, e, geo, m, pts: Array.from({ length: NA + 1 }, () => V()) };
    });
    const top = (e, h) => V(e.x, h + 0.1, e.z);
    let cy = from;
    labels.push(...ROWS.map(([n], r) => mark(n, () => V(tl.X(from).x + 3.4, 0.3, RZ(r) - 1.9), 'axis')),
      ...ev.map(e => mark(e.name, () => cy >= e.y ? V(e.x, 0.5, e.z + 0.85 * e.side) : null)),
      mark('', () => tl.X(cy, 0.3).add(V(0, 0.25, 0.1)), "vec red", () => `${Math.floor(cy)}`));
    const mk = free(part(g, box(0.14, 0.4, 0.6, 0.03), { pal: 'red', tone: 'hi', name: "年" }));
    ups.push(s => {
      const u = frac(s.c / M.CAUSE.run), y = M.causeYear(s.c), f = ends(u, 0.05); cy = y;
      for (const e of ev) {
        const pop = smooth(e.y, e.y + 1, y) * (1 - smooth(e.y + 1, e.y + 3.5, y)), h = Math.max(0.6 * smooth(e.y, e.y + 2, y) * (1 + 0.45 * pop) * f, 1e-3);
        const w = Math.max(smooth(e.y - 1.2, e.y, y) * f, 1e-3);
        e.m.scale.set(w, h, w); e.m.position.set(e.x, h / 2, e.z); e.h = h;
      }
      for (const a of arcs) {
        const w = smooth(a.e.y, a.e.y + 4, y) * f;
        a.m.visible = w > 0.01; if (!a.m.visible) continue;
        const A = top(a.c, a.c.h), Bp = top(a.e, a.e.h), L = A.distanceTo(Bp);
        for (let i = 0; i <= NA; i++) { const t = w * i / NA; a.pts[i].lerpVectors(A, Bp, t); a.pts[i].y += Math.sin(Math.PI * t) * Math.min(0.4 + 0.12 * L, 2.4); }
        a.geo.update(a.pts);
      }
      mk.position.copy(tl.X(y, 0.2)); mk.scale.setScalar(Math.max(f, 1e-3));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
