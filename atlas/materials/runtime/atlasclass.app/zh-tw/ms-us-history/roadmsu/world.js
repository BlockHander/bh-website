// The figure: four scenes along +x, the camera flying between them page by page.
// North America, 1754 → 1763: the land changes hands in the French and Indian War, and the Proclamation Line is drawn.
// The acts and the answers, 1763–1775, as blocks on a timeline. Boston harbor, December 16, 1773: tea chests over the
// side. The road from Boston to Concord, April 19, 1775.
// Colour code: red is Britain (its land, its acts, its tea, its regulars); blue the French (1754) or the colonists'
// answers and militia; dark Spain. Every moving thing runs on its scene's run, so the loop never jumps.
import * as THREE from 'three';
import { part, box, shadeMat } from '../engine/parts.js';
import { fitMap, proj, ship, army, house, swarm, strip, tablet, crowd, own, grow, ends, mark, live, smooth, rng, TAU, V } from '../ush.js';
import { DIVIDE, MISSISSIPPI, THIRTEEN, lonAt } from '../lines.js';
import * as M from './model.js';

export const ST = { na: 0, acts: 52, tea: 96, road: 136 };
export const NA = { crop: [-110, -54, 22, 53], W: 26 };
export const NP = proj('na', NA.crop, NA.W, ST.na);
const YW = 1.5;                                           // timeline: world units per year
export const yearX = y => ST.acts + (y - (M.TL.y0 + M.TL.y1) / 2) * YW;
const rand = rng(1765);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- North America, 1754 → 1763 ----------
  {
    const land = asm('na', root, { title: "北美洲", sub: "陸地,做成紙的浮雕地形" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.na, 0, { graticule: 10, name: "陸地" });
    const west = t => t.lon < lonAt(MISSISSIPPI, t.lat), coast = t => t.lon > lonAt(DIVIDE, t.lat);
    const SPAIN = ['Mexico', "古巴", "瓜地馬拉", "宏都拉斯", "尼加拉瓜", "薩爾瓦多", "貝里斯", "多明尼加", "波多黎各"];
    const own54 = t => {
      if (SPAIN.includes(t.country)) return 'S';
      if (t.country === 'Canada') return t.lat > 51 || (t.lon > -66.4 && t.lat < 46) || (t.lon > -59.5 && t.lat > 46.6) ? 'B' : 'F';
      if (t.country !== 'USA') return null;
      if (t.state === 'FL') return 'S';
      if (THIRTEEN.includes(t.state) && coast(t)) return 'B';
      if (['TX', 'NM', 'AZ', 'CA', 'NV', 'UT'].includes(t.state)) return 'S';
      return t.lon > -106 ? 'F' : null;
    };
    const own63 = t => {
      if (SPAIN.includes(t.country)) return 'S';
      if (t.country === 'Canada') return 'B';
      if (t.country !== 'USA') return null;
      if (t.state === 'FL') return 'B';
      if (!west(t)) return 'B';
      return t.lon > -106 || ['TX', 'NM', 'AZ', 'CA', 'NV', 'UT'].includes(t.state) ? 'S' : null;
    };
    // when a tile changes hands: the Ohio country with Fort Duquesne (1758), Canada with Quebec and Montreal (1759–60),
    // Louisiana west of the river to Spain (late 1762), the rest at the peace (1763); each drawn a little early, so the
    // turnover (which ripples outward over about a year) is done by the treaty
    const when = t => t.country === 'Canada' ? 1759.7 : t.country === 'USA' && west(t) ? 1761.9 : t.lat > 38 && t.lat < 42.5 && t.lon > -84 ? 1758.6 : 1762.1;
    for (const t of map.tiles) { t.a = own54(t); t.b = own63(t); t.w = when(t) + 0.02 * map.deg(t, -80, 40); }
    const sides = [['B', 'britain', 'red', "英屬北美", "十三個殖民地、新斯科細亞、哈德遜灣;1760 年後包括整個加拿大"],
      ['F', 'france', 'blue', "新法蘭西與路易斯安那", "加拿大、五大湖與密西西比河流域,直到 1763 年"],
      ['S', 'spain', 'dark', "西屬美洲", "墨西哥與佛羅里達;1762 年起包括密西西比河以西的路易斯安那"]].map(([o, key, pal, title, sub]) =>
      ({ o, L: map.layer(asm(key, root, { title, sub }), { where: t => t.a === o || t.b === o, pal, name: title, lift: 0.5 }) }));
    const pg = asm('proc', root, { title: "1763 年的《皇家公告》界線", sub: "阿帕拉契分水嶺以西不得有殖民地居民定居" });
    const line = map.growRoute(pg, DIVIDE.map(([la, lo]) => [lo, la]), { pal: 'ink', r: 0.08, lift: 0.62, name: "公告界線" });
    const eg = asm('battles', root, { title: "法國與印第安戰爭的戰役", sub: "從必要堡到蒙特婁" });
    const PINS = [["必要堡,1754 年", -79.59, 39.81, 1754], ["杜肯堡,1758 年", -80.0, 40.44, 1758], ["魁北克,1759 年", -71.21, 46.81, 1759], ["蒙特婁,1760 年", -73.57, 45.5, 1760]];
    const pins = PINS.map(([n, lo, la, y]) => { const p = own(map.pin(eg, lo, la, { name: n, s: 1.3 })); p.base = p.position.clone(); return { p, y }; });
    labels.push(live(V(...NP(-108, 51)).setY(1), () => `${Math.floor(M.warYear(now))}`, 'board'),
      mark("新法蘭西", () => M.after(now) < 0.5 ? V(...NP(-90, 46)).setY(1.2) : null, "vec blue"),
      mark("英屬殖民地", V(...NP(-76, 36)).setY(1.2), "vec red"),
      mark("西班牙語", V(...NP(-102, 29)).setY(1.2)),
      mark("公告界線", () => line.visible ? V(...NP(-87, 32)).setY(1.2) : null));
    ups.push((s, look) => {
      const y = M.warYear(s.c), f = M.warFade(s.c);
      for (const { o, L } of sides) L.set(t => f * ((t.a === o ? 1 - smooth(t.w, t.w + 0.3, y) : 0) + (t.b === o ? smooth(t.w + 0.3, t.w + 0.6, y) : 0)));
      map.flush();
      line.set(Math.max(look.proc ?? 0, smooth(M.WAR.y1 - 0.4, M.WAR.y1, y)) * (look.proc > 0.5 ? 1 : f));
      for (const { p, y: py } of pins) { const u = smooth(py, py + 0.4, y) * f; grow(p, u); }
    });
  }

  // ---------- the acts (front row, red) and the answers (back row, blue), 1763–1775 ----------
  {
    const X = ST.acts, W = (M.TL.y1 - M.TL.y0) * YW;
    const tg = asm('timeline', root, { title: "時間軸,1763–1776 年", sub: "前面是英國的法令,後面是殖民地居民的回應" });
    strip(tg, W + 1.2, 4.2, [X, 0, 0], "時間軸");
    for (let y = M.TL.y0; y <= M.TL.y1; y++) { part(tg, box(0.03, 0.02, 0.4, 0.005), { pal: 'dark', tone: 'faint', name: "時間軸", pos: [yearX(y), 0.07, 1.9] }); labels.push(mark(`${y}`, V(yearX(y), 0, 2.5), 'tick')); }
    const ag = asm('acts', root, { title: "英國的法令", sub: "來自倫敦的法律與措施,以及英軍" }), cg = asm('answers', root, { title: "殖民地居民的回應", sub: "請願、抵制、大會、群眾" });
    // each act and each answer a little taller than the one before: the quarrel escalates
    const nth = { act: 0, answer: 0 };
    const blocks = M.ACTS.map(([y, name, kind], i) => {
      const act = kind === 'act', z = act ? 0.8 : -0.8, h = 0.8 + 0.32 * nth[kind]++;
      const m = tablet(act ? ag : cg, { w: 0.8, h, d: 0.5, pal: act ? 'red' : 'blue', name: `${name} (${Math.floor(y)})`, pos: [yearX(y), 0.06, z] });
      m.userData.home = null; m.base = m.position.clone();
      const top = V(yearX(y), h + 0.45, z);
      // named while it is recent (the last two and a half years), so the names never pile up
      labels.push(mark(name, () => M.shown(now, y) > 0.6 && M.tlYear(now) - y < 2.5 ? top.clone() : null));
      return { m, y };
    });
    const nowMark = part(tg, box(0.06, 0.04, 4.0, 0.01), { pal: 'ink', tone: 'hi', name: "現在" }); nowMark.userData.home = null;
    ups.push(s => {
      for (const { m, y } of blocks) { const u = M.shown(s.c, y); m.visible = u > 1e-3; m.scale.set(1, Math.max(u, 1e-3), 1); m.position.copy(m.base).setY(0.06 + (m.base.y - 0.06) * u); }
      nowMark.position.set(yearX(M.tlYear(s.c)), 0.08, 0);
    });
  }

  // ---------- Boston harbor, December 16, 1773: 342 chests over the side ----------
  {
    const X = ST.tea;
    const hb = asm('harbor', root, { title: "波士頓的格里芬碼頭", sub: "三艘茶葉船停靠,1773 年 12 月" });
    part(hb, box(22, 0.06, 12, 0.02), { pal: 'dark', tone: 'faint', name: "港口的水", pos: [X, -0.03, 0], mat: shadeMat('dark', { opacity: 0.16 }) });
    part(hb, box(22, 0.8, 2.4, 0.04), { pal: 'paper', tone: 'mid', name: "碼頭", pos: [X, 0.4, -4.5] });
    const sg = asm('ships', root, { title: "茶葉船", sub: M.TEA.ships.join(', ') });
    const deck = M.TEA.ships.map((n, i) => { const g = ship(sg, { pal: 'paper', s: 4.2, name: `${n}`, masts: 2 }); g.position.set(X - 6.5 + i * 6.5, 0, -1.6); g.rotation.y = -0.45; return V(X - 6.5 + i * 6.5, 1.0, -1.6); });
    const cg = asm('chests', root, { title: "茶葉箱", sub: `${M.TEA.chests} 箱東印度公司的茶葉` });
    const geo = box(0.42, 0.32, 0.32, 0.03), fly = swarm(cg, geo, M.FLY * 3, { pal: 'red', name: "一箱茶葉" }), piles = swarm(cg, geo, 3 * 12, { pal: 'red', name: "甲板上的箱子" });
    const spots = Array.from({ length: M.FLY }, () => ({ dx: (rand() - 0.5) * 3.2, dz: 1.6 + rand() * 2.4, ph: rand() }));
    labels.push(live(V(X - 9.5, 0.3, 4.2), () => `${M.TEA.chests} 箱中有 ${M.dumped(now)} 箱在港裡`, 'board'),
      ...M.TEA.ships.map((n, i) => mark(`<i>${n}</i>`, V(X - 6.5 + i * 6.5, 3.6, -1.6))), mark("格里芬碼頭", V(X + 9, 1.1, -4.5)));
    const Q = new THREE.Quaternion(), E3 = new THREE.Euler();
    ups.push(s => {
      const u = M.teaU(s.c), k = M.dumped(s.c) / M.TEA.chests, on = M.smooth(M.TEA.a, M.TEA.a + 0.02, u) * (1 - M.smooth(M.TEA.b, M.TEA.b + 0.02, u));
      fly.begin();
      deck.forEach((d, i) => spots.forEach((sp, j) => {
        const w = (u * 11 + sp.ph + i / 3) % 1;                               // eleven throws a run from each spot
        if (!on || w > 0.85) return;
        const a = Math.min(w / 0.5, 1), sink = Math.max(0, (w - 0.5) / 0.35);
        const x = d.x + sp.dx * 0.35, z = d.z + 0.4 + sp.dz * a, y = d.y + 1.4 * Math.sin(Math.PI * a) * (1 - a * 0.5) - 1.0 * a - 0.5 * sink;
        E3.set(TAU * a * 0.6, sp.ph * TAU, 0); Q.setFromEuler(E3);
        fly.put(x, y, z, 1 - 0.7 * sink, Q);
      }));
      fly.end();
      piles.begin();
      deck.forEach(d => { const n = Math.round(12 * (1 - k)); for (let j = 0; j < n; j++) piles.put(d.x - 0.9 + (j % 4) * 0.46, d.y + 0.2 + Math.floor(j / 4) * 0.34, d.z - 0.1); });
      piles.end();
    });
  }

  // ---------- April 19, 1775: Boston → Lexington → Concord and back ----------
  {
    const X = ST.road, L = 22, x0 = X - L / 2;
    const rg = asm('road', root, { title: "通往康科德之路", sub: "從波士頓向西的鄉間道路" });
    strip(rg, L + 3, 7, [X, 0, 0], "鄉間");
    const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return V(x0 + L * u, 0.08, 0.9 * Math.sin(TAU * u * 1.5)); });
    const curve = new THREE.CatmullRomCurve3(pts);
    part(rg, new THREE.TubeGeometry(curve, 160, 0.12, 8), { pal: 'base', tone: 'lo', name: "道路" });
    const tg = asm('towns', root, { title: "城鎮", sub: "波士頓、列克星敦與康科德" });
    const TOWN = [["Boston", 0.0], ["列克星敦", 0.62], ["康科德", 1.0]];
    for (const [n, u] of TOWN) {
      const p = curve.getPointAt(u);
      for (let j = 0; j < 4; j++) { const h = house(tg, { name: n, w: 0.6, d: 0.5, h: 0.4 }); h.position.set(p.x - 0.9 + (j % 2) * 1.6, 0.06, p.z + (j < 2 ? -1.4 : 1.5)); }
      labels.push(mark(n, p.clone().add(V(0, 1.6, -2.2))));
    }
    // the river and the North Bridge at Concord
    const C = curve.getPointAt(1);
    part(tg, box(0.5, 0.05, 6.4, 0.02), { pal: 'dark', tone: 'lo', name: "康科德河", pos: [C.x + 1.4, 0.07, 0] });
    part(tg, box(1.4, 0.16, 0.7, 0.03), { pal: 'paper', tone: 'mid', name: "北橋", pos: [C.x + 1.4, 0.25, C.z] });
    labels.push(mark("北橋", V(C.x + 2.6, 0.6, C.z + 1.2), 'tick'));
    const bg = asm('regulars', root, { title: "英軍正規軍", sub: "約 700 名士兵,奉命到康科德奪取民兵的補給" });
    const col = own(army(bg, { pal: 'red', s: 2.2, name: "英國正規軍" }));
    const mg = asm('militia', root, { title: "民兵", sub: "來自附近各鎮的即時民兵與民兵" });
    const N = 60, men = crowd(mg, N, { pal: 'blue', tone: 'mid', name: "民兵" });
    const spots = Array.from({ length: N }, (_, i) => { const u = 0.08 + 0.92 * rand(); const p = curve.getPointAt(u); return { p: p.add(V(0, 0, (i % 2 ? 1 : -1) * (0.9 + rand() * 1.4))), r: rand() }; });
    const T = V();
    ups.push(s => {
      const u = M.roadU(s.c), w = M.column(s.c), p = curve.getPointAt(Math.min(Math.max(w, 0), 1));
      grow(col, ends(u, 0.03)); col.position.copy(p).setY(0.1);
      T.copy(curve.getTangentAt(Math.min(Math.max(w, 0.001), 0.999)));
      col.rotation.y = Math.atan2(-T.z, T.x) + (u > 0.5 ? Math.PI : 0);
      const k = M.militia(s.c) * N;
      men.begin(); spots.forEach((m, i) => { if (i < k) men.put(m.p.x, 0.06, m.p.z, 2.2 * Math.min(1, k - i)); }); men.end();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
