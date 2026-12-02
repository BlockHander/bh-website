// The figure for Ancient China: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 6.1, 6.5): red the land the ruling dynasty holds as the years pass (broken up in the
// Warring States), blue the two great rivers, ink the Silk Road with a blue caravan. The dynastic cycle (6.2): red the
// stage the cycle is at, blue the Mandate of Heaven, which fades as a dynasty fails. The five relationships (6.3): blue
// the one above, red the duty owed upward, ink the duty owed down. The Qin (6.4): red the wall built section by
// section and the one coin that replaced the states' many, paper the terracotta army. Every loop closes on its scene's
// run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, crowd, placed, camAt as cam, inPoly, mark, mover, sc, homeless, smooth, wall, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, cycle: 48, five: 80, qin: 114 };
const MAP = { key: 'asia', w: 30, crop: [70, 135, 15, 50] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);

// a Qin coin: round, with a square hole, lying flat
function banliang(r) {
  const s = new THREE.Shape(); s.absarc(0, 0, r, 0, 2 * Math.PI, false);
  const h = new THREE.Path(); const q = r * 0.3; h.moveTo(-q, -q); h.lineTo(q, -q); h.lineTo(q, q); h.lineTo(-q, q); h.lineTo(-q, -q); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false, curveSegments: 28 }); g.rotateX(-Math.PI / 2); return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover, 6.1, 6.5: the land, the rivers, and the dynasties as the years pass ----------
  {
    const map = hexMap(asm('land', root, { title: "东亚", sub: "中国的河流，被山脉、沙漠和大海环绕" }), MAP.key, { ...placed(MAP.key, ST.map, MAP.w, MAP.crop), name: "陆地" });
    const inD = map.tiles.map(t => M.DYN.map(d => inPoly(d.poly, t.lon, t.lat)));
    const dg = asm('dyn', root, { title: "当时在位的朝代", sub: "它每年拥有的土地（轮廓经过简化）" });
    const lay = map.layer(dg, { pal: 'red', name: "当时在位朝代的土地", where: t => inD[t.i].some(Boolean) });
    const rg = asm('rivers', root, { title: "两条大河", sub: "北方的黄河，南方的长江" });
    for (const r of Object.values(M.RIVERS)) map.route(rg, r.pts, { pal: 'blue', r: 0.07, lift: 0.18, name: r.name });
    const cg = asm('cities', root, { title: "都城与绿洲", sub: "商、周、汉的都城，以及丝绸之路上的各站" });
    for (const [n, lo, la] of M.CITIES) map.pin(cg, lo, la, { pal: 'ink', name: n, s: 1.2 });
    const sg = asm('silk', root, { title: "丝绸之路", sub: "从汉朝都城向西的贸易路线，在张骞出使之后开辟" });
    const road = map.route(sg, M.SILK.pts, { pal: 'ink', r: 0.06, lift: 0.2, name: "丝绸之路" });
    const caravan = homeless(pawn(sg, { pal: 'blue', name: "一支商队", s: 1.8 }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    let silk = 0;
    labels.push(...M.BARRIERS.map(([n, lo, la]) => mark(n, () => P(lo, la), 'tick')), mark("黄河", () => P(113.5, 37.2)), mark("长江", () => P(112, 29.2)),
      mark("太平洋", () => P(127, 27), 'tick'), ...M.CITIES.map(([n, lo, la]) => mark(n, () => silk > 0.5 || la > 34.4 && lo > 108 && lo < 115 ? P(lo, la, 1.1).add(V(0, 0, -0.5)) : null)));
    ups.push((s, lk) => {
      silk = lk.silk || 0;
      // on the Silk Road page the map holds at the height of the Han
      const y = silk > 0.5 ? -100 : M.yearOf(s.c), out = silk > 0.5 ? 1 : M.fadeOut(s.c), war = y >= M.WARRING[0] && y < M.WARRING[1];
      lay.set(t => { let u = 0; M.DYN.forEach((d, j) => { if (inD[t.i][j]) u = Math.max(u, smooth(d.a - 20, d.a + 20, y) * (1 - smooth(d.b - 20, d.b + 20, y))); });
        return u * out * (war ? 0.3 + 0.7 * ((t.i * 7) % 5) / 4 : 1); });
      road.visible = silk > 0.05; sc(caravan, silk > 0.5 ? 1 : 0);
      if (silk > 0.5) { const u = M.silkU(s.c), w = u < 0.5 ? u * 2 : 2 - u * 2; caravan.position.copy(road.curve.getPointAt(Math.min(Math.max(w, 0), 1))); }
      map.flush();
    });
  }

  // ---------- 6.2 the dynastic cycle: a ring of five stages, the Mandate of Heaven at its centre ----------
  {
    const X = ST.cycle, R = 5, n = M.CYCLE.length;
    const at = i => { const a = Math.PI / 2 - i * 2 * Math.PI / n; return V(X + R * Math.cos(a), R * Math.sin(a), 0); };
    const rg = asm('ring', root, { title: "王朝循环", sub: "兴起、治理、衰落、灭亡，然后新的王朝出现" });
    const ring = part(rg, new THREE.TorusGeometry(R, 0.06, 8, 120), { pal: 'paper', tone: 'lo', name: "循环", pos: [X, 0, -0.2] });
    void ring;
    const stages = M.CYCLE.map((t, i) => part(rg, box(2.2, 1.2, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: t, pos: at(i).toArray() }));
    const ng = asm('now', root, { title: "循环现在所处的位置", sub: "每个王朝都要经历这些阶段" });
    const lit = mover(ng, box(2.3, 1.3, 0.44, 0.06), { pal: 'red', tone: 'hi', name: "这个阶段" });
    const token = mover(ng, new THREE.SphereGeometry(0.28, 20, 14), { pal: 'red', tone: 'hi', name: "转动的循环" });
    const mg = asm('mandate', root, { title: "天命", sub: "上天对统治者的认可；治理不善的统治者会失去它" });
    const mand = mover(mg, cyl(1.6, 0.3, 48), { pal: 'blue', tone: 'mid', name: "天命", rot: [Math.PI / 2, 0, 0] });
    mand.position.set(X, 0, 0);
    labels.push(...M.CYCLE.map((t, i) => mark(`${i + 1}. ${M.CYCLE_SHORT[i]}`, () => at(i).add(V(0, 0, 0.6)))), mark("天命", () => V(X, -2.1, 0.4)));
    ups.push(s => {
      const u = M.cycU(s.c), i = M.cycStep(s.c), a = Math.PI / 2 - u * 2 * Math.PI;
      token.position.set(X + R * Math.cos(a), R * Math.sin(a), 0.1);
      lit.position.copy(at(i)).add(V(0, 0, 0.25));
      stages.forEach((m, j) => { m.visible = j !== i; });
      // full while the dynasty rules well; it fades from stage 3 and returns with the new dynasty
      const m = 1 - smooth(0.42, 0.8, u) + smooth(0.96, 1, u);
      mand.scale.set(Math.max(m, 0.05), 1, Math.max(m, 0.05));
    });
  }

  // ---------- 6.3 Confucius: the five relationships ----------
  {
    const X = ST.five;
    part(root, box(22, 0.15, 4, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.08, 0] });
    const ag = asm('above', root, { title: "上位者", sub: "应当仁慈，做好榜样" });
    const bg = asm('below', root, { title: "下位者", sub: "应当忠诚、尊敬" });
    const ug = asm('upward', root, { title: "向上应尽的责任", sub: "忠诚、尊敬、顺从" });
    const dg = asm('downward', root, { title: "向下应尽的责任", sub: "仁慈、善良、关爱" });
    const pairs = M.FIVE.map(([hi, lo, down, up], i) => {
      const x = X - 8.8 + i * 4.4, eq = hi === lo;
      if (!eq) block(ag, { w: 0.9, d: 0.9, h: 0.7, pal: 'base', name: `上位：${hi}`, pos: [x - 0.7, 0, 0] });
      pawn(eq ? bg : ag, { pal: eq ? 'paper' : 'blue', name: eq ? "朋友" : `${hi}`, s: 3 }).position.set(x - 0.7, eq ? 0 : 0.7, 0);
      pawn(bg, { pal: 'paper', name: eq ? "朋友" : `${lo}`, s: 3 }).position.set(x + 0.7, 0, 0);
      const ua = arrow(ug, 'red', { r: 0.05, head: 0.26, headR: 0.12, name: `向上应尽：${up}` }), da = arrow(dg, 'ink', { r: 0.05, head: 0.26, headR: 0.12, name: `向下应尽：${down}` });
      return { x, eq, ua, da };
    });
    labels.push(...M.FIVE.map(([hi, lo, down, up], i) => mark(`${hi} – ${lo}<br><small>${down} ↓ · ${up} ↑</small>`, () => V(X - 8.8 + i * 4.4, -1.0, 1.2), 'tick')));
    ups.push(s => {
      const u = M.relU(s.c), w = 0.75 + 0.25 * Math.sin(2 * Math.PI * u), v = 0.75 + 0.25 * Math.sin(2 * Math.PI * u + Math.PI);
      for (const p of pairs) {
        const top = p.eq ? 0.9 : 1.6;
        setArrow(p.da, V(p.x - 0.45, top + 0.3, 0.35), V(0.9, (p.eq ? 0 : -0.7) * w, 0).setX(0.9 * w));
        setArrow(p.ua, V(p.x + 0.45, 1.3, -0.35), V(-0.9 * v, p.eq ? 0 : 0.7 * v, 0));
      }
    });
  }

  // ---------- 6.4 the Qin: a wall built section by section, the terracotta army, one coin for all ----------
  {
    const X = ST.qin;
    part(root, box(20, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.1, 0] });
    // hills under the wall
    const hg = asm('hills', root, { title: "北方的丘陵", sub: "城墙沿着山脊和河流修建" });
    for (const [hx, hw, hh] of [[-6, 4, 0.5], [-1.5, 5, 0.7], [3.5, 4.5, 0.55], [7.5, 3.5, 0.4]]) part(hg, new THREE.SphereGeometry(1, 28, 12, 0, 2 * Math.PI, 0, Math.PI / 2), { pal: 'base', tone: 'lo', name: "山丘", pos: [X + hx, 0, -4.9] }).scale.set(hw / 2, hh, 1.0);
    const wg = asm('wall', root, { title: "秦长城", sub: "原来的城墙连成一道，大部分是夯土筑成；今天的砖砌长城是很久以后（明朝）才修的" });
    const pts = Array.from({ length: M.WALL_N + 1 }, (_, i) => [X - 8.5 + i * 1.7, -3.3 + (i % 2 ? -0.7 : 0.5)]);
    const secs = pts.slice(0, -1).map((a, i) => { const g = homeless(wall(wg, a, pts[i + 1], { h: 0.5, t: 0.22, pal: 'red', name: "城墙的一段" })); return g; });
    const towers = pts.map(([x, z]) => block(wg, { w: 0.42, d: 0.42, h: 0.75, pal: 'paper', name: "瞭望塔", pos: [x, 0, z] }));
    const bld = homeless(pawn(wg, { pal: 'paper', name: "民夫", s: 2 }));
    // the army in its pit, rows uncovered from the back
    const ag = asm('army', root, { title: "兵马俑", sub: `埋在第一位皇帝陵墓附近、与真人一样大的泥塑士兵；约 ${M.k(M.QIN.army)} 个（估计数）` });
    part(ag, box(7.4, 0.12, 4.2, 0.02), { pal: 'dark', tone: 'lo', name: "坑", pos: [X - 4.5, 0.02, 2.2] });
    const rows = 5, cols = 9, army = crowd(ag, rows * cols, { pal: 'paper', tone: 'mid', name: "泥塑士兵", o: [X - 4.5, 0, 2.2], r: 5 });
    // the coins: four kinds before 221 BCE; one after
    const og = asm('oldcoins', root, { title: "秦朝以前的钱币", sub: "每个国家都有自己的：铲形、刀形、贝形、环形" });
    const ng = asm('coin', root, { title: "全中国统一的一种钱币", sub: "圆形，中间有方孔：秦朝的标准，此后2,000 年里以多种形式沿用" });
    const olds = [box(0.7, 0.07, 0.9, 0.02), box(1.1, 0.07, 0.25, 0.02), new THREE.SphereGeometry(0.4, 18, 10), cyl(0.38, 0.08, 28)].map((g, i) => {
      const m = mover(og, g, { pal: 'paper', tone: 'mid', name: M.COINS[i][0].toUpperCase() + M.COINS[i].slice(1) }); if (i === 2) m.scale.y = 0.3; return m; });
    const news = M.COINS.map(() => mover(ng, banliang(0.42), { pal: 'red', tone: 'mid', name: "秦半两" }));
    const cx = i => X + 2.2 + i * 1.45;
    labels.push(mark("长城", () => V(X - 8.6, 1.4, -3.4)), mark("兵马俑", () => V(X - 4.5, 1.4, 4.6)),
      { ...mark('', () => V(X + 4.4, 1.2, 2.2)), text: () => `${M.coinMix(now) > 0.5 ? 'after' : 'before'} 公元前 221 年` });
    let now = 0;
    ups.push(s => {
      now = s.c; const u = M.qinU(s.c), cur = M.wallNow(s.c);
      secs.forEach((g, i) => { const h = M.wallUp(i, s.c); g.scale.set(1, Math.max(h, 1e-3), 1); g.visible = h > 0.01; });
      towers.forEach((t, i) => { t.visible = M.wallUp(Math.max(i - 1, 0), s.c) > 0.5; });
      sc(bld, cur >= 0 ? 1 : 0); if (cur >= 0) bld.position.set((pts[cur][0] + pts[cur + 1][0]) / 2, 0, (pts[cur][1] + pts[cur + 1][1]) / 2 + 0.6);
      army.begin();
      for (let r = 0; r < rows; r++) { const up = smooth(0.1 + r * 0.08, 0.2 + r * 0.08, u) * (1 - smooth(0.93, 0.99, u)); for (let c = 0; c < cols; c++) army.put(X - 4.5 - 3.2 + c * 0.8, 0.08, 2.2 - 1.6 + r * 0.8, 2.4 * up); }
      army.end();
      const m = M.coinMix(s.c);
      olds.forEach((o, i) => { o.position.set(cx(i), 0.3, 2.2); o.visible = m < 0.5; const k = Math.max(1 - 2 * m, 1e-3); o.scale.set(k, i === 2 ? 0.3 * k : k, k); });
      news.forEach((o, i) => { o.position.set(cx(i), 0.2, 2.2); sc(o, Math.max(2 * m - 1, 0)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
