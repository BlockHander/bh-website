// The figure for Population and migration: one scene per topic along +x, the camera flying between them page by page.
// Colour code (history/maps.js: red what the page is about, blue the second quantity, dark a third, paper the rest).
//   cover  blue each country's tiles raised by its density (log scale); red India and China; red migrants walking the
//          Mexico–US corridor
//   2.1    red the Nile valley and delta, where Egypt's people live, and physiological density; blue agricultural density;
//          paper arithmetic density
//   2.2    red a model city's population and the demand past a service's capacity; blue the capacity each service has
//   2.3    red the under-15s, blue the 65-and-overs, paper the working ages; a dark cursor climbs the bands
//   2.4    red natural increase on the map, blue natural decrease; the featured country raised
//   2.5    red the natural increase between the two rates; ink the birth rate, dark the death rate; blue the population
//   2.6    red population, blue food: Malthus's model, then the real world from 1961
//   2.7    red antinatalist policies and China's fertility; blue pronatalist; dark immigration laws
//   2.8    red Bangladesh's path, blue Iran's, dark every country: women's schooling against fertility
//   2.9    red Japan's share aged 65+, blue Italy's, dark the US, ink China, base Nigeria; Japan's workers per elder
//   2.10   red the migrants and the push factors; blue the pull of the city; dark the ridge (an intervening obstacle)
//   2.11   red refugees' countries of origin and their routes; blue the countries that host them; dark columns the IDPs
//   2.12   red remittances as a share of GDP and the money going home; blue the Gulf's migrant share; the UAE's pyramid
// Every scene loops once a run (model.js RUN) and its things fade at the run's ends, so no loop jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import { hexMap, crowd, pawn, house, inPoly } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { cover: 0, dist: 60, cap: 110, comp: 160, dyn: 220, dtm: 280, malthus: 330, policy: 380, women: 440, aging: 490, causes: 540, forced: 590, effects: 650 };
const TAU = 2 * Math.PI;
const { frac, smooth, runU } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const Y = y => `${Math.floor(y)}`;
const f1 = x => x.toFixed(1), n0 = x => Math.round(x).toLocaleString('en-US');
// the world as paper relief, cropped to the inhabited latitudes; 40 units for the whole 360°
const CROP = [-130, 156, -45, 64.5];
// a line of text under a world map's south-west corner (row 0, 1, 2 …), clear of the land
const foot = (map, row) => map.P(-128, -51 - 12 * row, 0);
const worldMap = (parent, X, z = 0) => hexMap(parent, 'world', { at: [X, 0, z], width: 40, crop: CROP, graticule: 15, name: "陸" });
// a board on an easel, leaning back by `lean` so a camera above sees it face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
// a series that draws itself with the year: a curve from its first year to the year, a dot riding its tip
function drawn(B, parent, S, { pal = 'red', name, r = 0.05 } = {}) {
  const cv = liveCurve(B, parent, { r, pal, name });
  const tip = dot(parent, { r: 0.11, pal, name: `${name}:今年` }); tip.userData.home = null;
  const f = y => M.at(S, y), y0 = S[0][0], y1 = S[S.length - 1][0];
  return { cv, tip, set(y, e) {
    cv.visible = e > 0.02 && y > y0 + 0.3; if (cv.visible) cv.set(f, y0, Math.min(y, y1));
    sc(tip, e * smooth(y0, y0 + 1, y)); if (tip.visible) putAt(B, tip, Math.min(Math.max(y, y0), y1), f(y), 0.08);
  } };
}
// the middle of a country's tiles on a map, [lon, lat]
const middle = (map, c) => { const ts = map.tiles.filter(t => t.country === c); return [ts.reduce((a, t) => a + t.lon, 0) / ts.length, ts.reduce((a, t) => a + t.lat, 0) / ts.length]; };
// a population pyramid standing in a group: bars per band per sex, scaled to each band's share of the population.
// pal(band, side) picks a bar's colour. Returns { bars, set(grow(band)), h, top }.
function pyramid(g, c, { cx = 0, y0 = 0, h = 0.28, L = 2.6, ref = 0.0906, pal = () => 'paper', name = c } = {}) {
  const P = M.PYR[c], tot = M.COMP[c].tot, geo = box(1, 1, 0.3, 0.02);
  part(g, box(0.05, 18 * h + 0.2, 0.32, 0.01), { pal: 'dark', tone: 'lo', pos: [cx, y0 + 9 * h, 0], name: `${name}：年齢軸` });
  const bars = M.BANDS.map((b, k) => [-1, 1].map(side => {
    const w = L * (side < 0 ? P.male : P.female)[k] / tot / ref;
    const m = part(g, geo, { pal: pal(k, side), tone: 'mid', name: `${name}：${b}歳の${side < 0 ? 'males' : 'females'}` }); m.userData.home = null;
    return { m, w, side, k };
  }));
  const set = grow => { for (const pair of bars) for (const b of pair) { const w = b.w * grow(b.k); b.m.visible = w > 1e-3; if (!b.m.visible) continue;
    b.m.scale.set(w, h - 0.03, 1); b.m.position.set(cx + b.side * (w / 2 + 0.04), y0 + (b.k + 0.5) * h, 0); } };
  return { bars, set, h, top: y0 + 18 * h };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the world's people as relief; the Mexico–US corridor ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    const giants = Object.keys(M.GIANTS);
    const D = map.layer(asm('density', root, { title: "世界の人々はどこに住んでいるか", sub: "各国が密度に応じてせり上がる、2023年（UN WPP）" }), { pal: 'blue', name: "人口密度", lift: 2.4, grow: 0, where: t => t.country in M.DENS && !giants.includes(t.country) });
    const G = map.layer(asm('giants', root, { title: "インドと中国", sub: "人類の3分の1以上" }), { pal: 'red', name: "インドと中国", lift: 2.4, grow: 0, where: t => giants.includes(t.country) });
    const cg = asm('corridor', root, { title: "メキシコからアメリカへ", sub: "最大の移民の回廊、11百万人近く" });
    const rt = map.growRoute(cg, M.CORRIDOR.pts, { pal: 'red', r: 0.08, lift: 2.0, arc: 0.15, name: "回廊" });
    const NW = 8, walkers = crowd(cg, NW, { pal: 'red', tone: 'mid', name: "移住者", o: [rt.at(0.5).x, 0, rt.at(0.5).z], r: 6 });
    let e = 0;
    // the relief stands; a slow swell runs west to east across it once a run
    const rise = (t, u) => 0.88 + 0.12 * Math.cos(TAU * (u - (t.lon - CROP[0]) / (CROP[1] - CROP[0])));
    labels.push(mark(`${M.WORLD.pop}十億人、${M.WORLD.year}`, () => e > 0.3 ? foot(map, 0) : null, 'board'),
      mark(`${M.WORLD.migrants}百万人が生まれた国の外に暮らす`, () => e > 0.3 ? foot(map, 1) : null, 'board'),
      mark(`インドと中国：${Math.round(100 * M.giantShare)}%`, () => e > 0.3 ? map.P(82, -8, 0.5) : null, "vec red"),
      mark("メキシコ → アメリカ", () => e > 0.3 ? map.P(-112, 23, 2.2) : null, "vec red"));
    ups.push(s => {
      const u = runU(s.c); e = 1;
      D.set(t => rise(t, u) * M.relief(M.DENS[t.country])); G.set(t => rise(t, u) * M.relief(M.DENS[t.country]));
      const w = smooth(0.35, 0.5, u) * (1 - smooth(0.9, 0.97, u)); rt.set(w);
      walkers.begin();
      for (let j = 0; j < NW; j++) { const v = frac(4 * u + j / NW), p = rt.at(v * w); walkers.put(p.x, p.y - 0.05, p.z, 1.4 * w * Math.min(1, v * 8, (1 - v) * 8)); }
      walkers.end();
      map.flush();
    });
  }

  // ---------- 2.1 distribution: Egypt, its Nile, and three densities ----------
  {
    const X = ST.dist, A = MAPS.africa, width = 60, cosR = Math.cos(A.ref * Math.PI / 180), k = width / ((A.lon[1] - A.lon[0]) * cosR);
    const lonC = (A.lon[0] + A.lon[1]) / 2, latC = (A.lat[0] + A.lat[1]) / 2, at = [X - 3.5 - (30 - lonC) * cosR * k, 0, (27 - latC) * k];
    const map = hexMap(root, 'africa', { at, width, crop: [24, 37.5, 21, 32.8], graticule: 5, name: "陸" });
    const inNile = t => t.country === 'Egypt' && inPoly(M.NILE, t.lon, t.lat);
    const eg = asm('egypt', root, { title: 'Egypt', sub: "約1百万km²、その大半が砂漠" });
    const Dz = map.layer(eg, { pal: 'base', name: "砂漠", lift: 0.05, where: t => t.country === 'Egypt' && !inNile(t) });
    const ng = asm('nile', root, { title: "ナイル川流域とデルタ", sub: `エジプト人の約${M.NILE_SHARE}%が住む場所` });
    const N = map.layer(ng, { pal: 'red', name: "ナイル川流域とデルタ", lift: 0.3, where: inNile });
    const nileTiles = map.tiles.filter(inNile);
    const folk = crowd(ng, nileTiles.length + 2, { pal: 'paper', tone: 'mid', name: "人数", o: [X - 3.5, 0, 0], r: 7 });
    // the three densities as bars standing east of the map, on one scale
    const bx = X + 3.4, hs = 5 / M.DENSITY[2].v, pals = ['paper', 'blue', 'red'];
    const dg = M.DENSITY.map((d, i) => {
      const g = asm(d.key, root, { title: d.name, sub: d.def });
      const m = part(g, box(1, 1, 1, 0.03), { pal: pals[i], tone: 'mid', name: `${d.name}：1km²あたり${n0(d.v)}人` }); m.userData.home = null;
      return { d, m, x: bx + 1.9 * i };
    });
    part(root, box(5.6, 0.08, 3.2, 0.02), { pal: 'board', tone: 'faint', name: "塩基", pos: [bx + 1.9, -0.04, 0.8] });
    let st = { nile: 0, bars: [0, 0, 0] };
    labels.push(mark("カイロ", () => st.nile > 0.3 ? map.P(31.2, 30.05, 0.9) : null, 'tick'), mark("アスワン", () => st.nile > 0.3 ? map.P(32.9, 24.1, 0.9) : null, 'tick'),
      mark("西部砂漠", () => map.P(27.5, 25.5, 0.4), 'mark'), mark("地中海", () => map.P(28, 32.4, 0.1), 'mark'), mark("紅海", () => map.P(36.2, 23.5, 0.1), 'mark'),
      ...dg.map(({ d, x }, i) => mark('', () => st.bars[i] > 0.05 ? V(x, d.v * hs * st.bars[i] + 0.45, 0) : null, i === 2 ? "vec red" : i === 1 ? "vec blue" : "vec grey", () => `${n0(d.v)}`)),
      ...dg.map(({ d, x }, i) => mark(d.short, () => V(x, 0.05, 0.9 + 0.5 * i), 'mark')),
      mark("1km²あたりの人口", () => V(bx + 1.9, 0.05, 2.5), 'mark'));
    ups.push(s => {
      st = M.distStage(s.c);
      Dz.all(1); N.all(st.nile);
      folk.begin();
      nileTiles.forEach((t, j) => { const p = map.P(t.lon, t.lat, 0.3 * st.nile); folk.put(p.x + 0.1 * Math.sin(j + TAU * runU(s.c)), p.y, p.z, st.nile * (j % 2 ? 0.9 : 1.1)); });
      for (const [lo, la] of [[25.5, 29.2], [28.9, 24.2]]) { const p = map.P(lo, la, 0.05); folk.put(p.x, p.y, p.z, st.nile); }   // the oases: the rest
      folk.end();
      dg.forEach(({ d, m, x }, i) => { const hh = Math.max(d.v * hs * st.bars[i], 1e-3); m.visible = st.bars[i] > 1e-3; m.scale.set(1, hh, 1); m.position.set(x, hh / 2, 0); });
      map.flush();
    });
  }

  // ---------- 2.2 consequences: a model city outgrows its services ----------
  {
    const X = ST.cap, T = M.TOWN, B = graphBoard(root, { at: [X - 9.5, 0.4, 0], x: [0, T.years], y: [0, 350], unit: [0.2, 0.016], grid: [5, 50], ticks: [10, 100] });
    const pg = asm('townpop', root, { title: "都市の人々", sub: `毎年${100 * T.r}%成長（モデル）` });
    const pc = liveCurve(B, pg, { pal: 'red', r: 0.05, name: "母集団" }), tip = dot(pg, { r: 0.12, pal: 'red', name: "現在の個体群" }); tip.userData.home = null;
    const kg = asm('capacity', root, { title: "サービスが対応できる人数", sub: "どれも、整備が進むまでは容量が決まっている" });
    for (const sv of T.services) { const r = rod(kg, { r: 0.022, pal: 'blue', tone: 'mid', name: `${sv.name}：${sv.cap}千人分` }); setRod(r, B.P(0, sv.cap, 0.03), B.P(T.years, sv.cap, 0.03)); }
    // the services, each with a gauge: blue up to its capacity, red for the demand above it
    const Hc = 2.4, gx = i => X + 1.4 + 2.1 * i;
    part(root, box(9.2, 0.08, 4.4, 0.02), { pal: 'board', tone: 'faint', name: "都市", pos: [X + 4.55, -0.04, 1.2] });
    const svc = T.services.map((sv, i) => {
      const g = asm(sv.key, root, { title: sv.name, sub: `${sv.cap}千人分（モデル）` });
      const b = new THREE.Group(); b.position.set(gx(i), 0, 2.4); g.add(b);
      if (sv.key === 'water') { part(b, cyl(0.06, 1, 8), { pal: 'dark', name: "塔の脚", pos: [0, 0.5, 0] }); part(b, cyl(0.4, 0.5, 24), { pal: 'paper', name: "給水タンク", pos: [0, 1.2, 0], ex: [0, 0.4, 0] }); }
      else if (sv.key === 'housing') { part(b, box(0.7, 1.4, 0.6, 0.02), { pal: 'paper', name: "集合住宅", pos: [0, 0.7, 0] }); }
      else house(b, { name: sv.key === 'school' ? "学校名" : "診療所", w: 0.9, d: 0.6, h: 0.5 });
      part(g, cyl(0.32, Hc, 24), { pal: 'paper', tone: 'lo', name: `${sv.name}：容量`, pos: [gx(i), Hc / 2, 0.4], mat: shadeMat('paper', { opacity: 0.22 }) });
      const fill = part(g, cyl(0.26, 1, 24), { pal: 'blue', name: `${sv.name}：容量内の需要` }), over = part(g, cyl(0.26, 1, 24), { pal: 'red', name: `${sv.name}：容量を超えた需要` });
      fill.userData.home = over.userData.home = null;
      return { sv, fill, over, x: gx(i) };
    });
    const NP = 34, folk = crowd(root, NP, { pal: 'red', tone: 'mid', name: "住民", o: [X + 4.5, 0, 0.9], r: 6 });
    let t = 0, e = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "千人" }),
      ...T.services.map(sv => mark(sv.name.toLowerCase(), () => B.P(T.years, sv.cap, 0.05).add(V(0.7, 0, 0)), 'tick')),
      mark('', () => e > 0.2 ? B.P(t, M.townPop(t), 0.1).add(V(0.3, 0.35, 0)) : null, "vec red", () => `${n0(M.townPop(t))} thousand`),
      ...svc.map(q => mark('', () => V(q.x, -0.1, 3.4), 'tick', () => `${Math.round(100 * M.townPop(t) / q.sv.cap)}%`)));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); t = M.townT(s.c);
      pc.visible = t > 0.2; if (pc.visible) pc.set(M.townPop, 0, t); sc(tip, e); putAt(B, tip, t, M.townPop(t), 0.08);
      const P = M.townPop(t);
      for (const q of svc) {
        const r = P / q.sv.cap, a = Math.min(r, 1) * Hc, b = Math.max(r - 1, 0) * Hc;
        q.fill.scale.set(1, Math.max(a, 1e-3), 1); q.fill.position.set(q.x, a / 2, 0.4);
        q.over.visible = b > 1e-3; q.over.scale.set(1.08, Math.max(b, 1e-3), 1.08); q.over.position.set(q.x, Hc + b / 2, 0.4);
      }
      folk.begin();
      const shown = Math.round(NP * P / M.townPop(T.years));
      for (let j = 0; j < shown; j++) folk.put(X + 0.6 + 0.48 * (j % 17) + 0.1 * Math.sin(j * 1.7), 0, 0.3 + 0.55 * Math.floor(j / 17) + 0.05 * Math.sin(TAU * u * 2 + j), 1.2 * e);
      folk.end();
    });
  }

  // ---------- 2.3 composition: three population pyramids, 2023 ----------
  {
    const X = ST.comp, y0 = -0.2, h = 0.28;
    const pal = (k, side) => k < 3 ? 'red' : k >= 13 ? 'blue' : 'paper';
    const pyrs = M.PYRS.map((p, i) => {
      const g = asm(p.key, root, { title: `${p.name}, ${M.YEAR}`, sub: `従属人口指数 ${Math.round(M.COMP[p.c].dr)}（UN WPP）` });
      return { p, cx: X + (i - 1) * 6.6, py: pyramid(g, p.c, { cx: X + (i - 1) * 6.6, y0, h, pal, name: p.name }) };
    });
    const cg = asm('cursor', root, { title: "一つの年齢階級", sub: "それぞれの人口に占める割合" });
    const cur = part(cg, box(19.5, 0.02, 0.36, 0.005), { pal: 'dark', tone: 'mid', name: "年齢階級" }); cur.userData.home = null;
    for (const q of pyrs) q.py.set(() => 1);   // the bars stand still; the cursor moves
    let band = 0;
    labels.push(...pyrs.map(q => mark(q.p.name, () => V(q.cx, q.py.top + 0.5, 0), 'board')),
      ...[0, 15, 65, 85].map(a => mark(a === 85 ? '85+' : `${a}`, () => V(X - 6.6 - 3.2, y0 + Math.min(a / 5, 17) * h + 0.05, 0), 'tick')),
      mark('age', () => V(X - 6.6 - 3.2, y0 + 18 * h + 0.3, 0), 'axis'),
      mark('male', () => V(X - 6.6 - 1.3, y0 - 0.35, 0), 'tick'), mark('female', () => V(X - 6.6 + 1.3, y0 - 0.35, 0), 'tick'),
      mark('', () => V(X + 10.3, y0 + (band + 0.5) * h, 0), 'tick', () => M.BANDS[band]));
    ups.push(s => {
      band = M.pyrLit(s.c); cur.position.set(X, y0 + (band + 0.5) * h, 0.2);
    });
  }

  // ---------- 2.4 dynamics: natural increase on the map, five countries in turn ----------
  {
    const X = ST.dyn, map = worldMap(root, X);
    const up = map.layer(asm('increase', root, { title: "自然増加", sub: `出生が死亡を上回る、${M.YEAR}（UN WPP）` }), { pal: 'red', name: "自然増加", lift: 1.4, grow: 0, where: t => M.RNI[t.country] > 0 });
    const dn = map.layer(asm('decrease', root, { title: "自然減少", sub: "死亡が出生を上回る" }), { pal: 'blue', name: "自然減少", lift: 1.4, grow: 0, where: t => M.RNI[t.country] <= 0 });
    const fg = asm('featured', root, { title: "5か国", sub: "ニジェール、ナイジェリア、インド、アメリカ、日本" });
    const pins = M.FEATURE.map(c => { const [lo, la] = middle(map, c); return { c, lo, la, g: map.pin(fg, lo, la, { pal: 'ink', name: M.nm(c), s: 2 }) }; });
    let k = 0, e = 0;
    labels.push(mark('', () => e > 0.3 ? foot(map, 0) : null, 'board', () => { const c = M.FEATURE[k]; return `${M.nm(c)}: (${f1(M.CBR[c])} − ${f1(M.CDR[c])}) ÷ 10 = ${M.RNI[c].toFixed(2)}%`; }),
      mark('', () => e > 0.3 ? foot(map, 1) : null, 'board', () => { const c = M.FEATURE[k], r = M.RNI[c]; return r > 0 ? `約${Math.round(M.double70(r))}年で倍増` : "移民がなければ縮小"; }),
      ...pins.map((q, i) => mark(M.nm(q.c), () => e > 0.3 && k === i ? map.P(q.lo, q.la, 2.6) : null, "vec red")));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); k = M.featureAt(s.c);
      const r = M.dynRise(s.c), b = Math.sin(Math.PI * M.featureU(s.c)) ** 2, cur = M.FEATURE[k];
      up.set(t => r * (Math.min(M.RNI[t.country] / 3.5, 1) + (t.country === cur ? 0.35 * b : 0)));
      dn.set(t => r * (Math.min(-M.RNI[t.country] / 0.7, 1) * 0.8 + 0.05 + (t.country === cur ? 0.35 * b : 0)));
      pins.forEach((q, i) => sc(q.g, e * (i === k ? 1 : 0.6)));
      map.flush();
    });
  }

  // ---------- 2.5 the demographic transition: five stages, with four real countries set in them ----------
  {
    const X = ST.dtm, B = graphBoard(root, { at: [X - 5, -2.6, 0], x: [0, 5], y: [0, 50], unit: [2, 0.1], grid: [1, 10], ticks: [1, 10] });
    const bg = asm('cbr', root, { title: "粗出生率", sub: "1年間の人口1,000人あたりの出生" }); curve(B, bg, M.dtmCbr, 0, 5, { pal: 'ink', r: 0.045, name: "出生率" });
    const dg = asm('cdr', root, { title: "粗死亡率", sub: "1年間の人口1,000人あたりの死亡" }); curve(B, dg, M.dtmCdr, 0, 5, { pal: 'dark', r: 0.045, name: "死亡率" });
    const gg = asm('gap', root, { title: "自然増加", sub: "二つの率の差：人口は増える" });
    const rg = region(B, gg, { pal: 'red', opacity: 0.3, name: "自然増加" });
    const pg = asm('dpop', root, { title: "総人口", sub: "それ自身の目盛りで描画" });
    const pmax = Math.max(...M.DTM_POP), py = x => 46 * M.dtmPop(x) / pmax;
    const pc = liveCurve(B, pg, { pal: 'blue', r: 0.04, name: "母集団" }), ph = dot(pg, { r: 0.11, pal: 'blue', name: "現在の個体群" }); ph.userData.home = null;
    for (let x = 1; x < 5; x++) { const r = rod(root, { r: 0.008, pal: 'dark', tone: 'faint', name: "段階の境界" }); setRod(r, B.P(x, 0, 0.02), B.P(x, 50, 0.02)); }
    const rlg = asm('real', root, { title: "4か国、2023年", sub: "出生率と死亡率に応じて、それぞれの段階に置く" });
    for (const q of M.DTM_REAL) {
      const a = dot(rlg, { r: 0.1, pal: 'ink', name: `${M.nm(q.c)}：出生率 ${M.CBR[q.c]}` }), b = dot(rlg, { r: 0.1, pal: 'dark', name: `${M.nm(q.c)}：死亡率 ${M.CDR[q.c]}` });
      putAt(B, a, q.x, M.CBR[q.c], 0.1); putAt(B, b, q.x, M.CDR[q.c], 0.1);
      const r = rod(rlg, { r: 0.015, pal: 'dark', tone: 'mid', name: M.nm(q.c) }); setRod(r, B.P(q.x, M.CBR[q.c], 0.08), B.P(q.x, M.CDR[q.c], 0.08));
    }
    const now = rod(root, { r: 0.014, pal: 'red', tone: 'hi', name: "現在" });
    labels.push(...B.tickLabels({ xName: 'time', yName: "1年あたり1,000人につき", xTicks: false, skipY: [50] }),
      ...M.STAGES.map((st, i) => mark(`第 ${i + 1} 段階<br>${st.name.toLowerCase()}`, () => B.P(i + 0.5, 50).add(V(0, 0.7, 0)), 'mark')),
      ...M.STAGES.map((st, i) => mark(st.ets, () => B.P(i + 0.5, 0).add(V(0, i % 2 ? -0.75 : -0.4, 0)), 'mark')),
      mark("出生率", () => B.P(0.5, M.dtmCbr(0.5)).add(V(0, 0.35, 0))), mark("死亡率", () => B.P(0.45, M.dtmCdr(0.45)).add(V(0, -0.45, 0))),
      mark('population', () => B.P(4.3, py(4.3)).add(V(0, 0.35, 0)), "vec blue"),
      ...M.DTM_REAL.map(q => mark(M.nm(q.c), () => B.P(q.x, Math.max(M.CBR[q.c], M.CDR[q.c])).add(V(0.05, 0.4, 0)), 'tick')));
    ups.push(s => {
      const x = Math.max(M.dtmX(s.c), 0.01);
      rg.set(M.dtmCdr, x2 => Math.max(M.dtmCbr(x2), M.dtmCdr(x2)), 0, x); pc.set(py, 0, x); putAt(B, ph, x, py(x), 0.08);
      setRod(now, B.P(x, 0, 0.05), B.P(x, 50, 0.05));
    });
  }

  // ---------- 2.6 Malthus: the model's two series, and the real world since 1961 ----------
  {
    const X = ST.malthus, MA = M.MALTHUS;
    const B1 = graphBoard(root, { at: [X - 7.6, 0, 0], x: [0, MA.n], y: [0, 70], unit: [0.9, 0.07], grid: [1, 10], ticks: [1, 10] });
    const mg = asm('model', root, { title: "マルサスのモデル、1798年", sub: "人口は25年ごとに倍になり、食料は一定量ずつ増える" });
    const mp = liveCurve(B1, mg, { pal: 'red', r: 0.05, name: "人口（幾何級数）" }), mf = liveCurve(B1, mg, { pal: 'blue', r: 0.05, name: "食料（算術級数）" });
    const want = region(B1, mg, { pal: 'red', opacity: 0.22, name: "食料を超えた人々：「貧困と悪徳」" });
    const pd = Array.from({ length: MA.n + 1 }, (_, n) => { const a = dot(mg, { r: 0.09, pal: 'red', name: `人口、期間${n}：${M.mPop(n)}` }), b = dot(mg, { r: 0.09, pal: 'blue', name: `食料、期間${n}：${M.mFood(n)}` }); a.userData.home = b.userData.home = null; putAt(B1, a, n, M.mPop(n), 0.1); putAt(B1, b, n, M.mFood(n), 0.1); return [a, b]; });
    const B2 = graphBoard(root, { at: [X + 1.2 - 1960 * 0.09, 0, 0], x: [1960, 2025], y: [0, 400], unit: [0.09, 0.01225], grid: [5, 50], ticks: [20, 100] });
    const rgp = asm('realpop', root, { title: "世界人口", sub: "1961年 = 100（UN WPP）" }), rgc = asm('realfood', root, { title: "世界の穀物生産", sub: "1961年 = 100（FAO）" });
    const PI = M.POP_W.map(([y]) => [y, M.popIdx(y)]), CI = M.CEREAL.map(([y]) => [y, M.cerIdx(y)]);
    const rp = drawn(B2, rgp, PI, { pal: 'red', name: "世界人口" }), rc = drawn(B2, rgc, CI, { pal: 'blue', name: "穀物生産" });
    let n = 0, y = 1961, e = 0;
    labels.push(...B1.tickLabels({ xName: "25年ごとの期間", yName: "開始時の倍数" }), ...B2.tickLabels({ xName: 'year', yName: "指数、1961年 = 100" }),
      mark("モデル", () => B1.P(MA.n / 2, 70).add(V(0, 0.6, 0)), 'board'), mark("何が起きたか", () => B2.P(1992, 400).add(V(0, 0.6, 0)), 'board'),
      mark('people', () => n > 4 ? B1.P(4.6, 34, 0.1) : null, "vec red"), mark('food', () => n > 4 ? B1.P(5.2, 3.5, 0.1) : null, "vec blue"),
      mark('', () => e > 0.3 ? B2.P(Math.min(y, 2023), M.popIdx(y), 0.1).add(V(0.4, -0.35, 0)) : null, "vec red", () => `people ${Math.round(M.popIdx(y))}`),
      mark('', () => e > 0.3 ? B2.P(Math.min(y, 2023), M.cerIdx(y), 0.1).add(V(0.4, 0.35, 0)) : null, "vec blue", () => `cereal ${Math.round(M.cerIdx(y))}`));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); n = M.malN(s.c); y = M.malYear(s.c);
      mp.visible = mf.visible = n > 0.02; if (n > 0.02) { mp.set(M.mPop, 0, n); mf.set(M.mFood, 0, n); }
      want.visible = n > 1.02; if (want.visible) want.set(M.mFood, M.mPop, 1, n);
      pd.forEach(([a, b], k) => { const on = smooth(k - 0.05, k + 0.15, n); sc(a, on); sc(b, on); });
      rp.set(y, e); rc.set(y, e);
    });
  }

  // ---------- 2.7 policies: the map of famous policies, and China's fertility ----------
  {
    const X = ST.policy, map = worldMap(root, X);
    const pal = { anti: 'red', pro: 'blue', imm: 'dark' }, title = { anti: "出生抑制策", pro: "出生促進策", imm: "移民法" };
    const groups = Object.fromEntries(Object.keys(pal).map(k => [k, asm(k, root, { title: title[k], sub: k === 'anti' ? "出生率を下げるため" : k === 'pro' ? "出生率を上げるため" : "誰が、どんな条件で入国できるか" })]));
    const pins = M.POLICIES.map(p => ({ p, g: map.pin(groups[p.kind], ...p.at, { pal: pal[p.kind], name: `${M.nm(p.c)}, ${p.y}: ${p.what}`, s: 3 }) }));
    const CN = map.layer(asm('onechild', root, { title: "一人っ子政策下の中国", sub: `${M.CHINA.one}–2015` }), { pal: 'red', name: "中国、一人っ子政策", lift: 0.5, where: t => t.country === 'China' });
    const lean = 0.5, eg = easel(root, [X, 0.3, -9.2], lean), ux = 0.3;
    const Bd = graphBoard(eg, { at: [-11.2 - 1950 * ux, 0, 0], x: [1950, 2025], y: [0, 8], unit: [ux, 0.85], grid: [5, 1], ticks: [10, 2] });
    const tg = asm('chinatfr', eg, { title: "中国の合計特殊出生率", sub: "女性1人あたり子ども、1950～2023年（UN WPP）" });
    const tr = drawn(Bd, tg, M.CHINA_TFR, { pal: 'red', name: "合計特殊出生率" });
    const spans = [[M.CHINA.wan, M.CHINA.one, "晩く、長く、少なく", 'dark'], [M.CHINA.one, 2015, "子ども1人", 'red'], [M.CHINA.two, 2025, `2人。${M.CHINA.three}年から3人`, 'dark']];
    for (const [a, b, nmx, p] of spans) { const r = rod(tg, { r: 0.09, pal: p, tone: 'mid', name: `中国：${nmx}、${a}` }); setRod(r, Bd.P(a + 0.3, 7.3, 0.05), Bd.P(b - 0.3, 7.3, 0.05)); }
    const rep = rod(tg, { r: 0.015, pal: 'dark', tone: 'lo', name: "人口置換水準、2.1" }); setRod(rep, Bd.P(1950, 2.1, 0.03), Bd.P(2025, 2.1, 0.03));
    let y = M.POL.from, e = 0;
    const last = () => { let q = null; for (const r of M.POLICIES) if (r.y <= y) q = r; return q; };
    labels.push(...onEasel(eg, [...Bd.tickLabels({ xName: 'year', yName: "女性1人あたり子ども", skipY: [8] }),
      ...spans.map(([a, b, nmx]) => mark(nmx, () => Bd.P((a + b) / 2, 7.3, 0.1).add(V(0, 0.4, 0)), 'mark')), mark("置換水準 2.1", () => Bd.P(1958, 2.1, 0.1).add(V(0, -0.3, 0)), 'mark'),
      mark('', () => e > 0.3 && y > 1951 ? Bd.P(Math.min(y, 2023), M.at(M.CHINA_TFR, y), 0.1).add(V(0.4, 0.35, 0)) : null, "vec red", () => M.at(M.CHINA_TFR, y).toFixed(2))]),
      mark('', () => e > 0.3 ? foot(map, 0) : null, 'board', () => { const q = last(); return `${Y(y)}${q ? ` · 最新：${M.nm(q.c)} ${q.y}` : ''}`; }),
      ...pins.map(q => mark(`${M.nm(q.p.c)} ${q.p.y}`, () => e > 0.3 && y >= q.p.y + 0.5 && y < q.p.y + 14 ? map.P(q.p.at[0], q.p.at[1] - 4.5, 0.3) : null, 'mark')));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); y = M.polYear(s.c);
      for (const q of pins) sc(q.g, e * smooth(q.p.y, q.p.y + 1, y));
      CN.all(e * smooth(M.CHINA.one, M.CHINA.one + 1, y) * (1 - 0.7 * smooth(2015, M.CHINA.two, y)));
      tr.set(y, e);
      map.flush();
    });
  }

  // ---------- 2.8 women: schooling against fertility, and two countries' paths ----------
  {
    const X = ST.women, B = graphBoard(root, { at: [X - 4.6, -2.6, 0], x: [0, 14], y: [0, 7.5], unit: [0.62, 0.72], grid: [1, 0.5], ticks: [2, 1] });
    const ag = asm('countries', root, { title: `${M.SCATTER.length}か国`, sub: "女性の就学と女性1人あたり出生数、2023年" });
    const g0 = new THREE.SphereGeometry(0.075, 12, 8);
    for (const p of M.SCATTER) part(ag, g0, { pal: 'dark', tone: 'lo', name: `${M.nm(p.c)}：就学${p.s}年、女性1人あたり子ども${p.f}人`, pos: B.P(p.s, p.f, 0.06).toArray() });
    const paths = Object.entries(M.PATHS).map(([c, P], i) => {
      const pal = i ? 'blue' : 'red', g = asm(c.toLowerCase(), root, { title: `${c}, ${P[0][0]}–${P[P.length - 1][0]}`, sub: `女性の就学が伸びるにつれ、TFR ${P[0][2]} → ${P[P.length - 1][2]}` });
      const segs = P.slice(1).map((r, k) => { const m = rod(g, { r: 0.035, pal, tone: 'hi', name: `${c}, ${P[k][0]}–${r[0]}` }); return { m, a: P[k], b: r }; });
      const tip = dot(g, { r: 0.13, pal, name: `${c}:今年` }); tip.userData.home = null;
      return { c, P, segs, tip, pal };
    });
    let y = M.WOMEN.from, e = 0;
    labels.push(...B.tickLabels({ xName: "就学年数、25歳以上の女性", yName: "女性1人あたり子ども" }),
      ...['Niger', 'South Korea', 'Afghanistan', "イスラエル", 'USA'].filter(c => c in M.TFR && c in M.SCHOOL).map(c => mark(M.nm(c), () => B.P(M.SCHOOL[c], M.TFR[c], 0.1).add(V(0, 0.28, 0)), 'tick')),
      mark(`r = ${M.CORR.toFixed(2)}`, () => B.P(11.5, 6.6, 0.1), 'board'),
      ...paths.map(q => mark('', () => e > 0.3 ? B.P(...M.pathAt(M.PATHS[q.c], y), 0.1).add(V(0.25, 0.35, 0)) : null, q.pal === 'red' ? "vec red" : "vec blue", () => `${q.c} ${Y(y)}`)));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); y = M.womYear(s.c);
      for (const q of paths) {
        for (const sg of q.segs) { const v = smooth(sg.a[0], sg.b[0], y) * e; sg.m.visible = v > 0.01; if (!sg.m.visible) continue;
          setRod(sg.m, B.P(sg.a[1], sg.a[2], 0.08), B.P(sg.a[1] + (sg.b[1] - sg.a[1]) * v, sg.a[2] + (sg.b[2] - sg.a[2]) * v, 0.08)); }
        sc(q.tip, e); putAt(B, q.tip, ...M.pathAt(M.PATHS[q.c], y), 0.1);
      }
    });
  }

  // ---------- 2.9 aging: the share aged 65+, and Japan's working-age people per older person ----------
  {
    const X = ST.aging, ux = 0.1, B = graphBoard(root, { at: [X - 8.6 - 1950 * ux, -1.8, 0], x: [1950, 2025], y: [0, 32], unit: [ux, 0.17], grid: [5, 4], ticks: [10, 8] });
    const PAL = ['red', 'blue', 'dark', 'ink', 'base'];
    const lines = M.AGING.map((c, i) => { const g = asm(`old${i}`, root, { title: `${M.nm(c)}：65歳以上`, sub: "人口の%、1950～2023年（UN WPP）" }); return { c, d: drawn(B, g, M.OLD[c], { pal: PAL[i], name: `${M.nm(c)}, 65+`, r: i ? 0.035 : 0.055 }) }; });
    // Japan's workers per elder: a red elder and the working-age people standing for them
    const jg = asm('workers', root, { title: "日本：65歳以上1人あたりの15～64歳の人数", sub: `1950年は${M.val(M.WORKERS.Japan, 1950)}、${M.YEAR}年は${M.val(M.WORKERS.Japan, M.YEAR)}` });
    const bx = X + 2.6;
    part(jg, box(5.4, 0.12, 2.2, 0.03), { pal: 'board', tone: 'faint', name: 'Japan', pos: [bx + 2.2, -1.86, 0] });
    const elder = pawn(jg, { pal: 'red', name: "65歳以上の人", s: 2.4 }); elder.position.set(bx, -1.8, 0);
    const MAXW = Math.ceil(M.WORKERS.Japan[0][1]);
    const wk = Array.from({ length: MAXW }, (_, k) => { const p = pawn(jg, { pal: 'paper', name: "15～64歳の人", s: 1.8 }); p.position.set(bx + 1.0 + 0.6 * (k % 6), -1.8, -0.5 + 0.9 * Math.floor(k / 6)); p.userData.home = null; return p; });
    let y = 1950, e = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "65歳以上の%", skipY: [32] }),
      ...lines.map((q, i) => mark(M.nm(q.c), () => e > 0.3 ? B.P(Math.min(y, 2023), M.oldAt(q.c, y), 0.1).add(V(0.5, i === 1 ? -0.2 : 0.15, 0)) : null, i ? 'tick' : "vec red")),
      mark('', () => e > 0.3 ? V(bx + 2.2, 0.4, 0) : null, 'board', () => `日本 ${Y(y)}：高齢者1人あたり${f1(M.at(M.WORKERS['Japan'], y))}人`));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); y = M.ageYear(s.c);
      for (const q of lines) q.d.set(y, e);
      const w = M.at(M.WORKERS['Japan'], y);
      wk.forEach((p, k) => sc(p, e * Math.min(Math.max(w - k, 0), 1)));
      sc(elder, e);
    });
  }

  // ---------- 2.10 causes: push, pull, distance, and what lies between ----------
  {
    const X = ST.causes, Z = 0;
    part(root, box(19, 0.1, 7, 0.03), { pal: 'board', tone: 'faint', name: "領域", pos: [X, -0.05, Z] });
    const town = (g, x, n, nmx, s = 1) => { for (let k = 0; k < n; k++) { const h = house(g, { name: nmx, w: 0.45 * s, d: 0.36 * s, h: 0.28 * s }); h.position.set(x + 0.55 * s * (k % 3) - 0.55 * s, 0, Z - 0.5 + 0.5 * s * Math.floor(k / 3)); } };
    const og = asm('origin', root, { title: "村", sub: "出発地：乏しい仕事、干ばつ、少ない土地" }); town(og, X - 7.6, 6, "村の家");
    const ng = asm('neartown', root, { title: "市場町", sub: "近く：移民の大半はここで止まる" }); town(ng, X - 4.2, 5, "町の家");
    const mg = asm('midcity', root, { title: "地方都市", sub: "介在機会：尾根の手前の仕事" }); town(mg, X - 0.6, 9, "都市の建物", 1.15);
    const rg = asm('ridge', root, { title: "尾根", sub: "介在障害：距離、費用、国境、山" });
    part(rg, box(0.9, 0.9, 3, 0.1), { pal: 'dark', name: "畝", pos: [X + 2.6, 0.45, Z - 1.9] }); part(rg, box(0.9, 0.9, 2.4, 0.1), { pal: 'dark', name: "畝", pos: [X + 2.6, 0.45, Z + 2.2] });
    part(rg, box(0.9, 0.3, 1.1, 0.1), { pal: 'dark', name: "峠", pos: [X + 2.6, 0.15, Z + 0.4] });
    const cg = asm('city', root, { title: "大都市", sub: "目的地：仕事、賃金、学校、病院" });
    [[0, 0, 2.4], [0.8, -0.4, 1.8], [-0.7, 0.5, 1.5], [0.6, 0.8, 1.2], [-0.5, -0.6, 2.0], [1.4, 0.4, 1.0]].forEach(([dx, dz, h]) => part(cg, box(0.6, h, 0.6, 0.02), { pal: 'paper', name: "塔", pos: [X + 6.6 + dx, h / 2, Z + dz], ex: [0, 0.4, 0] }));
    const pg = asm('push', root, { title: "プッシュ要因", sub: "人々を押し出すもの" }), lg = asm('pull', root, { title: "プル要因", sub: "人々を引き寄せるもの" });
    const pushes = [0, 1, 2].map(k => ({ a: arrow(pg, 'red', { name: "押す", r: 0.05, head: 0.3, headR: 0.15 }), d: V(Math.cos(-0.6 + 0.6 * k), 0, Math.sin(-0.6 + 0.6 * k)) }));
    const pulls = [0, 1, 2].map(k => ({ a: arrow(lg, 'blue', { name: "プル", r: 0.05, head: 0.3, headR: 0.15 }), d: V(Math.cos(Math.PI - 0.6 + 0.6 * k), 0, Math.sin(Math.PI - 0.6 + 0.6 * k)) }));
    const mv = asm('migrants', root, { title: "移住者", sub: "大半は近くへ行き、遠くへ行く人は少ない" });
    const folk = crowd(mv, M.MOVERS.length, { pal: 'red', tone: 'mid', name: "移住者", o: [X, 0, Z], r: 10 });
    // a migrant's way: from the village to its destination; the far ones cross the ridge at the pass
    const way = d => d === 0 ? [[X - 7, Z + 0.6], [X - 4.2, Z + 0.9]] : d === 1 ? [[X - 7, Z + 0.6], [X - 4, Z + 1.5], [X - 0.6, Z + 1.0]] : [[X - 7, Z + 0.6], [X - 3.5, Z + 1.7], [X + 1, Z + 1.3], [X + 2.6, Z + 0.4], [X + 6.2, Z + 1.2]];
    const along = (pts, v) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
      let s = v * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const w = Math.min(s / L[i], 1); return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * w, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * w]; } s -= L[i]; } };
    labels.push(mark('origin', () => V(X - 7.6, 0.9, Z - 1.4), 'board'), mark('destination', () => V(X + 6.8, 2.9, Z - 1.4), 'board'),
      mark("介在障害", () => V(X + 2.6, 1.3, Z - 2.6), 'mark'), mark("介在機会", () => V(X - 0.6, 1.1, Z - 1.8), 'mark'),
      mark('push', () => V(X - 6.2, 0.9, Z - 2.6), "vec red"), mark('pull', () => V(X + 4.6, 0.9, Z - 2.6), "vec blue"),
      ...['near', 'between', 'far'].map((t, d) => mark('', () => V([X - 4.2, X - 0.6, X + 6.6][d], 0.05, Z + 2.9), 'mark', () => `${t}: ${M.MOVE_COUNT[d]}`)));
    ups.push(s => {
      const u = runU(s.c), e = ends(u), p = 0.6 + 0.4 * Math.sin(TAU * 3 * u) ** 2;
      for (const q of pushes) setArrow(q.a, V(X - 7.6, 0.6, Z).addScaledVector(q.d, 1.3), q.d.clone().multiplyScalar(1.2 * p * e), e);
      for (const q of pulls) setArrow(q.a, V(X + 6.6, 0.6, Z).addScaledVector(q.d, 1.3 + 1.2 * p), q.d.clone().multiplyScalar(-1.2 * p * e), e);
      folk.begin();
      for (const m of M.MOVERS) { const v = M.moveU(s.c, m); if (v <= 0 || v >= 1) continue;
        const [x, z] = along(way(m.dest), v), hop = m.dest === 2 ? 0.5 * Math.max(0, 1 - Math.abs(x - X - 2.6) / 0.8) : 0;
        folk.put(x + 0.12 * Math.sin(m.j), hop, z + 0.15 * Math.cos(m.j), 1.5 * e * Math.min(1, v * 10, (1 - v) * 10)); }
      folk.end();
    });
  }

  // ---------- 2.11 forced migration: refugees' origins, their hosts, their routes, and the internally displaced ----------
  {
    const X = ST.forced, map = worldMap(root, X);
    const isOrigin = c => (M.REF_FROM[c] || 0) > (M.REF_IN[c] || 0) && M.REF_FROM[c] >= M.REF_MIN, isHost = c => (M.REF_IN[c] || 0) >= (M.REF_FROM[c] || 0) && M.REF_IN[c] >= M.REF_MIN;
    const O = map.layer(asm('origins', root, { title: "難民の出身地", sub: "2024年末（UNHCR）" }), { pal: 'red', name: "難民の出身国", lift: 1.4, grow: 0, where: t => isOrigin(t.country) });
    const H = map.layer(asm('hosts', root, { title: "難民の暮らす場所", sub: "庇護国、2024年末（UNHCR）" }), { pal: 'blue', name: "難民を受け入れている国", lift: 1.4, grow: 0, where: t => isHost(t.country) });
    const fg = asm('flows', root, { title: "難民の経路", sub: "出身地から庇護国へ、記録された最大の組み合わせ" });
    const flows = M.FLOWS.map((f, k) => ({ f, k, r: map.growRoute(fg, f.pts, { pal: 'red', r: 0.06, lift: 1.7, arc: 0.12, name: `${M.nm(f.from)} → ${M.nm(f.to)}` }), b: (() => { const m = part(fg, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: `難民、${M.nm(f.from)}から${M.nm(f.to)}へ` }); m.userData.home = null; return m; })() }));
    const ig = asm('idps', root, { title: "国内避難民", sub: "家を追われ、なお自国の中にいる人々" });
    const cols = M.IDP_TOP.map(([c, v]) => { const [lo, la] = middle(map, c), p = map.P(lo, la, 0); const m = part(ig, cyl(0.28, 1, 18), { pal: 'dark', tone: 'mid', name: `${M.nm(c)}：国内避難民 ${v}百万人` }); m.userData.home = null; return { c, v, p, m, H: 4 * v / M.IDP_TOP[0][1] }; });
    let e = 0;
    const hO = c => Math.sqrt(M.REF_FROM[c] / M.REF_TOP[0][1]), hH = c => Math.sqrt(M.REF_IN[c] / M.HOST_TOP[0][1]);
    const list = L => L.slice(0, 3).map(([c, v]) => `${M.nm(c)} ${v}`).join(' · ');
    labels.push(mark(`難民の出身：${list(M.REF_TOP)}百万人`, () => e > 0.3 ? foot(map, 0) : null, 'board'),
      mark(`難民の受け入れ：${list(M.HOST_TOP)}百万人`, () => e > 0.3 ? foot(map, 1) : null, 'board'),
      mark(`国内の避難民：${list(M.IDP_TOP)}百万人（${M.DISPLACED.year}年末）`, () => e > 0.3 ? foot(map, 2) : null, 'board'),
      mark('Sudan', () => e > 0.3 ? cols[0].p.clone().add(V(0, cols[0].H + 0.5, 0)) : null, 'mark'));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); const r = M.effRise(s.c);
      O.set(t => r * hO(t.country)); H.set(t => r * hH(t.country));
      for (const q of flows) { const w = M.flowU(s.c, q.k); q.r.set(w); const v = frac(3 * u + q.k / 9); sc(q.b, w > 0.9 ? 1 : 0); q.b.position.copy(q.r.at(v)); }
      for (const q of cols) { const hh = Math.max(q.H * r, 1e-3); q.m.visible = r > 1e-3; q.m.scale.set(1, hh, 1); q.m.position.copy(q.p).add(V(0, hh / 2 + 0.05, 0)); }
      map.flush();
    });
  }

  // ---------- 2.12 effects: remittances home, the Gulf's migrant workers, and the UAE's pyramid ----------
  {
    const X = ST.effects, map = worldMap(root, X);
    const R = map.layer(asm('remit', root, { title: "受け取った海外送金", sub: "GDP比%、2024年（世界銀行）" }), { pal: 'red', name: "海外送金、GDP比%", lift: 1.2, grow: 0, where: t => M.REMIT[t.country] >= M.REMIT_MIN && !M.GULF.includes(t.country) });
    const G = map.layer(asm('gulf', root, { title: "湾岸諸国の移民労働者", sub: "人口に占める移民の%、2024年（UN DESA）" }), { pal: 'blue', name: "移民、人口の%", lift: 1.2, grow: 0, where: t => M.GULF.includes(t.country) });
    const sg = asm('sends', root, { title: "故郷へ送られるお金", sub: "海外送金が通る回廊のうち5つ" });
    const sends = M.SENDS.map((f, k) => ({ f, k, r: map.route(sg, f.pts, { pal: 'dark', tone: 'lo', r: 0.035, lift: 1.5, arc: 0.1, name: `${M.nm(f.from)} → ${f.to}` }),
      coins: [0, 1, 2].map(() => { const m = part(sg, cyl(0.2, 0.06, 20), { pal: 'red', tone: 'hi', name: `${f.to}への海外送金` }); m.userData.home = null; return m; }) }));
    const ug = asm('uae', root, { title: `アラブ首長国連邦、${M.YEAR}`, sub: `女性100人あたり男性${Math.round(M.COMP['United Arab Emirates'].sexRatio)}人（UN WPP）` });
    const eg = easel(ug, [map.P(80, -30).x, 0.2, map.P(80, -30).z], 0.75);
    const uae = pyramid(eg, 'United Arab Emirates', { cx: 0, y0: 0, h: 0.26, L: 2.8, ref: M.COMP['United Arab Emirates'].maxShare, pal: (k, side) => side < 0 ? 'blue' : 'paper', name: "UAE" });
    let e = 0;
    labels.push(mark(`海外送金、GDP比%：${M.REMIT_TOP.slice(0, 3).map(([c, v]) => `${M.nm(c)} ${v}`).join(' · ')}`, () => e > 0.3 ? foot(map, 0) : null, 'board'),
      mark(`移民、人口の%：${['Qatar', 'United Arab Emirates'].map(c => `${M.nm(c)} ${M.MIGSHARE[c]}`).join(' · ')}`, () => e > 0.3 ? foot(map, 1) : null, 'board'),
      mark('Tajikistan', () => e > 0.3 ? map.P(71, 42, 2.4) : null, "vec red"), mark("湾岸", () => e > 0.3 ? map.P(46, 14, 1.4) : null, "vec blue"),
      ...onEasel(eg, [mark("UAE、年齢別・性別", () => V(0, uae.top + 0.4, 0), 'mark'), mark('men', () => V(-1.4, -0.3, 0), 'mark'), mark('women', () => V(1.4, -0.3, 0), 'mark')]));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); const r = M.effRise(s.c);
      R.set(t => r * Math.min(M.REMIT[t.country] / 30, 1.6)); G.set(t => r * M.MIGSHARE[t.country] / 50);
      for (const q of sends) q.coins.forEach((m, j) => { const v = frac(M.sendU(s.c, q.k) + j / 3); sc(m, e * Math.min(1, v * 8, (1 - v) * 8)); m.position.copy(q.r.at(v)); });
      uae.set(() => e);
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}

