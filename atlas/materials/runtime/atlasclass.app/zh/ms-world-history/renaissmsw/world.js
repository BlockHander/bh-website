// The figure for Renaissance, Reformation and exploration: one scene per idea along +x, the camera flying between them.
// Colour code. Europe (cover, 12.1): red Florence and the other Italian city-states. Europe (12.4): red Lutheran, blue
// Reformed (Calvinist), gray the Church of England; paper stayed Catholic. The dome (12.2): red the ring being built.
// The press (12.3): red the inked type, blue the printed sheets. The world (12.5): red the voyage under way, gray the
// ones before it. The Atlantic (12.6): red goods going west to the Americas, blue goods going east. The sky (12.7): red
// the Sun at the center, blue the Earth. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { hexMap, ship, placed, camAt as cam, mark, mover, sc, homeless, smooth, block, TAU } from '../ancient.js';
import * as M from './model.js';

export const ST = { eu: 0, dome: 42, press: 74, world: 112, sky: 162 };
const MAP = { eu: { key: 'europe', w: 24, crop: [-11, 32, 36, 62] }, world: { key: 'world', w: 36, crop: [-170, 190, -56, 76] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent, opts = {}) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "陆地", ...opts });
  let now = 0, look = {};

  // ---------- cover, 12.1, 12.4: Europe — the Italian city-states; then the Reformation's churches ----------
  {
    const map = mapOf('eu', asm('euland', root, { title: "欧洲", sub: "约 1450–1600 年" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const ig = asm('italy', root, { title: "意大利城邦", sub: "靠贸易和银行业致富；新艺术的赞助人" });
    const italy = map.layer(ig, { pal: 'red', name: "意大利城邦", where: t => t.country === 'Italy' && t.lat > 41.2, grow: 0 });
    const cg = asm('cities', root, { title: "文艺复兴的城市", sub: M.CITIES.map(c => c.name).join(', ') });
    const pins = M.CITIES.map(c => map.pin(cg, ...c.at, { pal: c.key === 'florence' ? 'red' : 'ink', name: `${c.name}: ${c.what}`, s: 1.2 }));
    const faiths = M.FAITHS.map(F => { const g = asm(F.key, root, { title: F.name, sub: { lutheran: "从路德所在的维滕贝格传到德国北部和斯堪的纳维亚", reformed: "从加尔文所在的日内瓦传到苏格兰和荷兰", anglican: `英格兰，自 ${M.SUPREMACY} 年起` }[F.key] });
      return { F, L: map.layer(g, { pal: F.pal, name: F.name, where: F.where, lift: 0.16 }) }; });
    const rg = asm('reformers', root, { title: "宗教改革开始的地方", sub: "维滕贝格（路德）、日内瓦（加尔文）；特伦托，天主教会开会的地方" });
    const rpins = ['wittenberg', 'geneva', 'trent'].map(k => map.pin(rg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 }));
    const pg = asm('mainz', root, { title: "美因茨", sub: `古腾堡印刷的地方，约 ${M.PRESS.year} 年` });
    map.pin(pg, ...M.PL.mainz, { pal: 'blue', name: "美因茨", s: 1.1 });
    const R = () => (look.reform || 0) > 0.5;
    labels.push(...M.CITIES.map(c => mark(c.name, () => R() ? null : P(...c.at).add(V(c.key === 'genoa' ? -0.9 : 0.8, 0, c.key === 'milan' ? -0.3 : 0.25)), 'tick')),
      ...['wittenberg', 'geneva', 'trent'].map(k => mark(k[0].toUpperCase() + k.slice(1), () => R() ? P(...M.PL[k]).add(V(0.9, 0, 0.2)) : null, 'tick')),
      mark("美因茨", () => P(...M.PL.mainz).add(V(-0.8, 0, 0.2)), 'tick'));
    ups.push((s, lk) => {
      const r = lk.reform || 0;
      italy.all(1 - r);
      for (const { F, L } of faiths) L.set(t => r * M.faithOn(F, t, s.c));
      pins.forEach(p => sc(p, 1 - r)); rpins.forEach(p => sc(p, r));
      map.flush();
    });
  }

  // ---------- 12.2 Brunelleschi's dome, ring by ring ----------
  {
    const X = ST.dome, R0 = 2.6, H0 = 2.2, n = M.DOME.rings;
    part(root, box(13, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.1, 0] });
    const cg = asm('cathedral', root, { title: "佛罗伦萨大教堂", sub: "1296 年开工；它的十字交叉处一直敞开，因为太宽，已知的办法都无法给它加顶" });
    block(cg, { w: 9.5, d: 2.8, h: 1.6, pal: 'paper', name: "中殿", pos: [X - 4.2, 0, 0] });
    part(cg, cyl(R0, H0, 8), { pal: 'paper', tone: 'mid', name: "八角形鼓座", pos: [X + 1.6, H0 / 2, 0], rot: [0, Math.PI / 8, 0] });
    const dg = asm('dome', root, { title: "布鲁内莱斯基的穹顶", sub: `${M.DOME.from}–${M.DOME.to}：不用木架建成，砖以人字形图案砌筑` });
    // the dome as n rings of an eight-sided shell, ring 0 at the drum, each a band of a sphere stretched upward (pointed)
    const dbl = shadeMat('base').clone(); dbl.side = THREE.DoubleSide;   // open bands: both faces show; base, so the dome reads apart from the drum
    const rings = Array.from({ length: n }, (_, i) => {
      const a0 = Math.PI / 2 - (Math.PI / 2) * (i + 1) / n, a1 = Math.PI / 2 - (Math.PI / 2) * i / n;
      const m = mover(dg, new THREE.SphereGeometry(R0, 8, 2, 0, TAU, a0, a1 - a0), { pal: 'base', tone: 'hi', name: "穹顶的一圈", mat: dbl });
      m.position.set(X + 1.6, H0, 0); m.rotation.y = Math.PI / 8;
      return m;
    });
    const ng = asm('newring', root, { title: "正在砌的那一圈", sub: "每一圈一合拢就能自己撑住" });
    const cur = mover(ng, new THREE.TorusGeometry(1, 0.06, 8, 8), { pal: 'red', tone: 'hi', name: "正在砌的那一圈" });
    const lg = asm('lantern', root, { title: "采光亭", sub: "顶上的小型大理石塔，在穹顶完工后加上" });
    const lantern = mover(lg, cyl(0.28, 0.9, 8, 0.18), { pal: 'base', tone: 'mid', name: "采光亭" });
    labels.push(mark("佛罗伦萨大教堂", () => V(X - 5, 2.3, 0)), { ...mark('', () => V(X + 1.6, H0 + R0 * 1.35 + 1.8, 0), 'board'), text: () => `${Math.floor(M.domeYear(now))}<br><small>已砌圈数：${Math.floor(M.ringsUp(now) + 1e-6)}，共 ${n} 圈</small>` });
    ups.push(s => {
      const k = M.ringsUp(s.c);
      rings.forEach((m, i) => { const on = Math.min(Math.max(k - i, 0), 1); m.visible = on > 0.02; m.scale.set(1, 1.35 * Math.max(on, 1e-3), 1); });
      const i = Math.min(Math.floor(k), n - 1), lay = k > 0.02 && k < n - 0.02;
      sc(cur, lay ? 1 : 0);
      if (lay) { const a = Math.PI / 2 * (i + 0.5) / n, r = R0 * Math.cos(a); cur.scale.set(r, r, 1); cur.rotation.set(Math.PI / 2, 0, Math.PI / 8); cur.position.set(X + 1.6, H0 + R0 * Math.sin(a) * 1.35, 0); }
      sc(lantern, k > n - 0.02 ? 1 : 0); lantern.position.set(X + 1.6, H0 + R0 * 1.35 + 0.4, 0);
    });
  }

  // ---------- 12.3 the printing press: ink the type, press, pull the sheet ----------
  {
    const X = ST.press;
    part(root, box(10, 0.2, 7, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.1, 0] });
    const fg = asm('frame', root, { title: "新闻界", sub: "木制螺旋压印机，就像压榨葡萄和纸张用的那种" });
    for (const dx of [-1.3, 1.3]) part(fg, box(0.3, 4.2, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "门框", pos: [X + dx, 2.1, 0] });
    part(fg, box(2.9, 0.35, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "头部", pos: [X, 4.0, 0] });
    part(fg, box(2.9, 0.5, 1.6, 0.02), { pal: 'base', tone: 'mid', name: "台面", pos: [X, 1.0, 0] });
    const screw = mover(fg, cyl(0.12, 1.2, 12), { pal: 'dark', tone: 'mid', name: "螺杆" });
    const bar = mover(fg, box(1.4, 0.06, 0.06, 0.02), { pal: 'dark', tone: 'mid', name: "压杆" });
    const platen = mover(fg, box(1.8, 0.14, 1.2, 0.02), { pal: 'paper', tone: 'mid', name: "压板" });
    const tg = asm('type', root, { title: "活字", sub: "每个字母一小块金属，排成行，反复使用" });
    const T = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.12, 0.1), shadeMat('red'), 96);
    T.userData = { tone: 0.6, baseTone: 0.6, part: "活字", home: null, ex: V() }; tg.add(T);
    { const M4 = new THREE.Matrix4(); let k = 0; for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) { M4.makeTranslation(X - 0.66 + c * 0.12, 1.31, -0.45 + r * 0.12 + (r > 3 ? 0.06 : 0)); T.setMatrixAt(k++, M4); } T.instanceMatrix.needsUpdate = true; }
    const sg = asm('sheets', root, { title: "印好的纸张", sub: `古腾堡《圣经》：约 ${M.PRESS.copies} 部，约 ${M.PRESS.bible} 年完成` });
    const sheet = mover(sg, box(1.6, 0.02, 1.1, 0.005), { pal: 'paper', tone: 'mid', name: "带电平面" });
    const pile = Array.from({ length: M.PRESS.pulls }, (_, i) => mover(sg, box(1.6, 0.04, 1.1, 0.005), { pal: 'blue', tone: 'mid', name: "印好的纸张", pos: [X + 3.2, 0.03 + i * 0.05, 0] }));
    labels.push(mark('platen', () => V(X - 2.2, 2.6, 0.6), 'tick'), mark("活字，已上墨", () => V(X - 2.3, 1.3, 0.8), 'tick'), mark("印好的纸张", () => V(X + 3.2, 0.9, 0.8), 'tick'),
      { ...mark('', () => V(X, 5.4, 0), 'board'), text: () => `本次印出的纸张：${M.sheetsDone(now)}` });
    ups.push(s => {
      const p = M.platen(s.c), u = M.pullU(s.c), yP = 2.6 - 1.2 * p;
      platen.position.set(X, yP, 0); screw.position.set(X, yP + 0.67, 0); screw.rotation.y = TAU * p; bar.position.set(X, yP + 0.9, 0); bar.rotation.y = TAU * p * 0.75;
      // the sheet slides in over the type, is pressed, then slides off to the pile
      const inS = smooth(0.08, 0.25, u), outS = smooth(0.75, 0.92, u);
      sheet.position.set(X - 3 + 3 * inS + 3.2 * outS, 1.4 + 0.3 * outS * (1 - outS) * 4 - 0.02, 0); sc(sheet, u < 0.95 ? 1 : 0);
      const n = M.sheetsDone(s.c); pile.forEach((q, i) => sc(q, i < n ? 1 : 0));
    });
  }

  // ---------- 12.5, 12.6 the world: the voyages; then the Columbian Exchange ----------
  {
    const map = mapOf('world', asm('worldland', root, { title: "世界", sub: "就像 1487–1522 年的航行把它连起来的那样" }), { graticule: 30 });
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const vg = asm('voyages', root, { title: "各次航行", sub: M.VOY.map(v => `${v.who.split(' ').at(-1)} ${v.years}`).join('; ') });
    const voys = M.VOY.map(v => ({ v, legs: v.legs.map(pts => map.growRoute(vg, pts, { pal: 'red', r: 0.08, lift: 0.2, name: `${v.who}, ${v.years}`, n: 140 })), boat: homeless(ship(vg, { pal: 'paper', sail: 'red', masts: 3, name: `${v.who} 的船`, s: 1.1 })) }));
    const og = asm('oldroutes', root, { title: "已经完成的航行", sub: "每一次新的航行都建立在之前的航行之上" });
    const done = M.VOY.map(v => v.legs.map(pts => map.route(og, pts, { pal: 'dark', tone: 'mid', r: 0.05, lift: 0.18, name: `${v.who}, ${v.years}` })));
    const xg = asm('exchange', root, { title: "哥伦布大交换", sub: "植物、动物、人和疾病在大西洋两岸往来传播" });
    const lane = map.route(xg, M.EX.route, { pal: 'dark', tone: 'lo', r: 0.04, lift: 0.12, arc: 0.04, name: "横渡大西洋" });
    const westG = asm('westward', root, { title: "传入美洲", sub: M.TO_AMERICAS.join(', ') });
    const eastG = asm('eastward', root, { title: "传入欧洲、非洲和亚洲", sub: M.TO_EUROPE.join(', ') });
    const ships = [0, 1].map(j => [0, 1].map(() => homeless(ship(j ? eastG : westG, { pal: 'paper', sail: j ? 'blue' : 'red', masts: 2, name: j ? "向东航行的船" : "向西航行的船", s: 1.0 }))));
    const X = () => (look.ex || 0) > 0.5;
    labels.push(...M.VOY.map((v, i) => mark(v.who.split(' ').at(-1), () => !X() && M.voyNow(now) === i ? P(...v.legs[0][Math.floor(v.legs[0].length / 2)]).add(V(0, 0, 0.8)) : null, 'tick')),
      mark(`← ${M.TO_AMERICAS.slice(0, 4).join(', ')} …`, () => X() ? P(-38, 37) : null, 'tick'), mark(`${M.TO_EUROPE.join(', ')} →`, () => X() ? P(-42, 13) : null, 'tick'),
      mark("美洲", () => P(-95, 5)), mark("欧洲", () => P(15, 56)), mark("非洲", () => P(20, 2)), mark("亚洲", () => P(95, 50)));
    ups.push((s, lk) => {
      const ex = lk.ex || 0, vis = 1 - ex, at = M.voyNow(s.c);
      voys.forEach(({ legs, boat }, i) => {
        const u = M.voyAlong(i, s.c) * vis, L = legs.length;
        legs.forEach((g, k) => g.set(Math.min(Math.max(u * L - k, 0), 1)));
        const k = Math.min(Math.floor(u * L), L - 1), uk = Math.min(Math.max(u * L - k, 0), 1), live = i === at && u > 0.01 && u < 0.999;
        sc(boat, live ? 1 : 0);
        if (live) { const a = legs[k].at(uk), b = legs[k].at(Math.min(uk + 0.01, 1)); boat.position.copy(a); face(boat, a, b); }
      });
      done.forEach((legs, i) => legs.forEach(r => { r.visible = vis > 0.5 && i < at; }));
      lane.visible = ex > 0.5;
      ships.forEach((f, j) => f.forEach((b, k) => {
        const u0 = M.exU(s.c, j * 0.5 + k * 0.25 + (j ? 0.12 : 0)), u = j ? 1 - u0 : u0, a = ex * smooth(0, 0.06, u0) * (1 - smooth(0.94, 1, u0));
        sc(b, a); if (!b.visible) return;
        const p = lane.curve.getPointAt(u), q = lane.curve.getPointAt(Math.min(Math.max(u + (j ? -0.01 : 0.01), 0), 1));
        b.position.copy(p).add(V(0, 0, j ? 0.5 : -0.5)); face(b, p, q);
      }));
      map.flush();
    });
  }

  // ---------- 12.7 the sky: the Sun at the center ----------
  {
    const X = ST.sky;
    const sg = asm('sun', root, { title: "太阳，在中心", sub: `哥白尼，${M.COPERNICUS} 年：地球和行星绕着太阳转` });
    part(sg, new THREE.SphereGeometry(0.75, 32, 20), { pal: 'red', tone: 'mid', name: "太阳", pos: [X, 0, 0] });
    const og = asm('orbits', root, { title: "轨道", sub: "未按比例：外侧的行星实际上运动慢得多" });
    for (const [, r] of M.PLANETS) part(og, new THREE.TorusGeometry(r, 0.018, 6, 96), { pal: 'dark', tone: 'faint', name: "轨道", pos: [X, 0, 0], rot: [Math.PI / 2, 0, 0] });
    const pg = asm('planets', root, { title: "行星", sub: "望远镜出现之前已知的六颗：水星、金星、地球、火星、木星、土星" });
    const eg = asm('earth', root, { title: "地球和它的卫星月球", sub: "众多行星中的一颗，每天绕自己的轴自转一圈" });
    const jg = asm('jupiter', root, { title: "木星的卫星", sub: `${M.GALILEO.moons} 年伽利略通过望远镜看到：证明并非所有天体都绕着地球转` });
    const bodies = M.PLANETS.map(([nm, r, turns], k) => ({ r, turns, k, m: mover(nm === 'Earth' ? eg : pg, new THREE.SphereGeometry(nm === 'Jupiter' ? 0.36 : nm === 'Saturn' ? 0.3 : 0.17, 20, 14), { pal: nm === 'Earth' ? 'blue' : 'paper', tone: 'mid', name: nm }) }));
    const sat = mover(pg, new THREE.TorusGeometry(0.46, 0.04, 6, 40), { pal: 'paper', tone: 'mid', name: 'Saturn', rot: [Math.PI / 2.4, 0, 0] });
    const moon = mover(eg, new THREE.SphereGeometry(0.07, 12, 8), { pal: 'paper', tone: 'mid', name: "月球" });
    const jm = [0, 1, 2, 3].map(() => mover(jg, new THREE.SphereGeometry(0.06, 10, 8), { pal: 'paper', tone: 'hi', name: "木星的一颗卫星" }));
    labels.push(...M.PLANETS.map(([nm], k) => mark(nm, () => bodies[k].m.position.clone().add(V(0, 0.55, 0)), 'tick')), mark("太阳", () => V(X, 1.2, 0)));
    ups.push(s => {
      for (const b of bodies) { const a = M.angleOf(b.turns, s.c, b.k); b.m.position.set(X + Math.cos(a) * b.r, 0, -Math.sin(a) * b.r); }
      sat.position.copy(bodies[5].m.position); const e = bodies[2].m.position, j = bodies[4].m.position;
      const am = M.angleOf(48, s.c); moon.position.set(e.x + Math.cos(am) * 0.35, 0, e.z - Math.sin(am) * 0.35);
      jm.forEach((m, i) => { const a = M.angleOf([96, 48, 24, 12][i], s.c, i); const r = 0.5 + i * 0.12; m.position.set(j.x + Math.cos(a) * r, 0, j.z - Math.sin(a) * r); });
    });
  }

  return { labels, update: (s, lk) => { now = s.c; look = lk; for (const f of ups) f(s, lk); } };
}
