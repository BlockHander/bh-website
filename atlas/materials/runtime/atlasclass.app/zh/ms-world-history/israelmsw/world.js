// The figure for Ancient Israel and Judaism: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 4.1, 4.4, 4.5): blue the rivers; red Canaan, and Abraham's journey as the Bible tells it
// (4.1); on 4.4 red the one kingdom and then Judah, blue Israel in the north after the split; on 4.5 red Judah
// and the exiles' road to Babylon and back. The tablets (4.2): red the commandment being read. The scroll (4.3): red
// the book of the Torah the scroll is open at, and the Torah in the Hebrew Bible. The diaspora (4.6): red the roads
// from Jerusalem to the Jewish communities abroad. The roots (4.7): red Judaism, blue the two faiths that grew from it.
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, inPoly, mark, mover, sc, homeless, strip, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, tab: 44, scroll: 74, dias: 112, roots: 160 };
const MAP = { map: { key: 'islam', w: 24, crop: [28, 49, 26, 39] }, dias: { key: 'islam', w: 34, crop: [-10, 52, 24, 48] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "陆地" });
  let now = 0, lk = {};

  // ---------- cover, 4.1, 4.2, 4.4, 4.5: Canaan between Egypt and Mesopotamia ----------
  {
    const map = mapOf('map', asm('land', root, { title: "西南亚和埃及", sub: "迦南位于尼罗河和新月沃地之间" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const cg = asm('canaan', root, { title: "迦南", sub: "约旦河和地中海之间的土地" });
    const canaan = map.layer(cg, { pal: 'red', name: "迦南", where: t => inPoly(M.CANAAN, t.lon, t.lat), grow: 0 });
    const kg = asm('kingdom', root, { title: "大卫和所罗门的王国", sub: `一个王国，约从 ${yr(M.DAVID)} 到约 ${yr(M.SPLIT)}` });
    const unitedI = map.layer(kg, { pal: 'red', name: "统一的王国", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const ig = asm('israel', root, { title: "以色列王国", sub: `北方，首都撒马利亚；约在 ${yr(M.ASSYRIA)} 被亚述征服` });
    const israel = map.layer(ig, { pal: 'blue', name: "以色列", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const jg = asm('judah', root, { title: "犹大王国", sub: `南方，首都耶路撒冷；在 ${yr(M.EXILE.fall)} 被巴比伦征服` });
    const judah = map.layer(jg, { pal: 'red', name: "犹大", where: t => inPoly(M.JUDAH, t.lon, t.lat), grow: 0 });
    const ag = asm('abraham', root, { title: "亚伯拉罕的旅程", sub: "按《创世记》所讲述的：从乌尔出发，经哈兰，到迦南" });
    const abe = map.growRoute(ag, M.ABRAHAM_ROUTE, { pal: 'red', r: 0.07, lift: 0.3, name: "亚伯拉罕的旅程", n: 120 });
    const abeP = homeless(pawn(ag, { pal: 'red', name: "亚伯拉罕和他的家人", s: 2 }));
    const eg = asm('exile', root, { title: "流亡之路", sub: `从耶路撒冷到巴比伦，${yr(M.EXILE.fall)}；${yr(M.EXILE.cyrus)} 之后重返家园` });
    const exr = map.route(eg, M.EXILE_ROUTE, { pal: 'red', tone: 'hi', r: 0.06, lift: 0.25, name: "通往巴比伦的路" });
    const exP = [0, 1, 2].map(() => homeless(pawn(eg, { pal: 'red', name: "来自犹大的流亡者", s: 1.6 })));
    const wg = asm('rivers', root, { title: "几条大河", sub: "埃及的尼罗河；美索不达米亚的幼发拉底河和底格里斯河" });
    for (const [n, pts] of Object.entries(M.RIVERS)) map.route(wg, pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.12, name: n[0].toUpperCase() + n.slice(1) });
    const pg = asm('places', root, { title: "数位", sub: "故事和王国中的城市" });
    for (const k of ['ur', 'harran', 'jerusalem', 'samaria', 'babylon', 'memphis', 'nineveh', 'damascus']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    const on = (key, html, at) => mark(html, () => (lk[key] || 0) > 0.5 ? at() : null);
    const any = (keys, html, at, cls) => mark(html, () => keys.some(k => (lk[k] || 0) > 0.5) || (keys.includes('cover') && !['abe', 'king', 'exile'].some(k => (lk[k] || 0) > 0.5)) ? at() : null, cls);
    labels.push(mark("地中海", () => P(31, 34, 0)), mark("阿拉伯沙漠", () => P(41, 29, 0), 'tick'),
      mark("幼发拉底河", () => P(40.6, 35.6, 0), 'tick'), mark("底格里斯河", () => P(44.6, 35.4, 0), 'tick'), mark("尼罗河", () => P(31.9, 27.6, 0), 'tick'),
      any(['abe', 'exile'], "乌尔", () => P(...M.PL.ur).add(V(0.7, 0, 0.3))), on('abe', "哈兰", () => P(...M.PL.harran).add(V(0, 0, -0.5))),
      any(['cover', 'abe'], "迦南", () => P(35.4, 32.4, 0.4).add(V(1.4, 0, 0))), mark("埃及", () => P(30.2, 28.0, 0), 'tick'),
      any(['king', 'exile'], "耶路撒冷", () => P(...M.PL.jerusalem).add(V(-1.3, 0, 0.3))), on('king', "撒马利亚", () => P(...M.PL.samaria).add(V(-1.2, 0, -0.3))),
      on('king', "以色列", () => P(36.9, 33.0, 0.3)), on('king', "犹大", () => P(36.6, 31.0, 0.3)), on('king', "亚述", () => P(...M.PL.nineveh).add(V(0, 0, -0.5))),
      any(['exile'], "巴比伦", () => P(...M.PL.babylon).add(V(0.4, 0, 0.6))));
    ups.push((s, look) => {
      lk = look; const ab = look.abe || 0, ki = look.king || 0, xl = look.exile || 0;
      const yk = M.kingYear(s.c), ye = M.exYear(s.c);
      canaan.all(Math.max(0, 1 - ki - xl));
      unitedI.all(ki * (yk < M.SPLIT ? 1 : 0)); israel.all(ki * (yk >= M.SPLIT && yk < M.ASSYRIA ? 1 : 0));
      judah.all(Math.max(ki, xl * (ye < M.EXILE.fall || ye >= M.EXILE.cyrus + 12 ? 1 : 0.15)));
      const ua = M.abeU(s.c); abe.set(ab > 0.5 ? ua : 0); sc(abeP, ab > 0.5 && ua > 0.01 ? 1 : 0); if (abeP.visible) abeP.position.copy(abe.at(ua));
      exr.visible = xl > 0.5; const uu = M.exU(ye);
      exP.forEach((p, i) => { sc(p, xl > 0.5 && ye >= M.EXILE.first ? 1 : 0); if (p.visible) p.position.copy(exr.at(Math.max(uu - i * 0.03, 0))); });
      map.flush();
    });
  }

  // ---------- 4.2 the Ten Commandments: two tablets, read one line at a time ----------
  {
    const X = ST.tab;
    part(root, box(16, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.1, 0] });
    const mg = asm('sinai', root, { title: "西奈山", sub: "《圣经》说，神在这里把诫命赐给了摩西" });
    part(mg, new THREE.ConeGeometry(3.4, 4.2, 7), { pal: 'base', tone: 'lo', name: "西奈山", pos: [X, 2.1, -3.2] });
    const tg = asm('tablets', root, { title: "两块石板", sub: "刻在两块石板上的十条诫命（《出埃及记》20 章，《申命记》5 章）" });
    const rows = [];
    for (const [sx, k0] of [[-1, 0], [1, 5]]) {
      const tx = X + sx * 1.15;
      part(tg, box(1.9, 2.4, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "石板", pos: [tx, 1.4, 0] });
      part(tg, cyl(0.95, 0.3, 32), { pal: 'paper', tone: 'mid', name: "石板", pos: [tx, 2.6, 0], rot: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 5; i++) rows.push(part(tg, box(1.4, 0.1, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: M.TEN[k0 + i], pos: [tx, 2.6 - i * 0.48, 0.17] }));
    }
    const lg = asm('law', root, { title: "正在诵读的诫命", sub: "关于神的律法，以及关于怎样对待别人的律法" });
    const lit = mover(lg, box(1.5, 0.14, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "这条诫命" });
    const who = pawn(mg, { pal: 'paper', name: "摩西", s: 3 }); who.position.set(X - 3.2, 0, 1.2);
    labels.push(mark("西奈山", () => V(X, 4.7, -3.2)), mark("摩西", () => V(X - 3.2, 1.4, 1.2), 'tick'),
      { ...mark('', () => V(X, 3.9, 0.6), 'board'), text: () => `${M.tabStep(now) + 1}. ${M.TEN[M.tabStep(now)]}` });
    ups.push(s => { const i = M.tabStep(s.c); lit.position.copy(rows[i].position).add(V(0, 0, 0.03)); });
  }

  // ---------- 4.3 the Torah scroll, and the three parts of the Hebrew Bible ----------
  {
    const X = ST.scroll, W = 7, N = M.BOOKS.length;
    part(root, box(16, 0.2, 8, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X + 2, -0.1, 0] });
    const sg = asm('scroll', root, { title: "一卷律法书（托拉）卷轴", sub: "摩西五经，用手抄写在羊皮纸上，卷在两根轴上" });
    const rollers = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(X - 1.5 + sx * (W / 2 + 0.2), 0, 0); sg.add(g);
      part(g, cyl(0.06, 3.6, 10), { pal: 'dark', tone: 'mid', name: "木轴", pos: [0, 1.8, 0] });
      part(g, cyl(0.26, 2.4, 24), { pal: 'paper', tone: 'mid', name: "卷起的羊皮纸", pos: [0, 1.8, 0] }); return homeless(g); });
    part(sg, box(W, 2.3, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "羊皮纸", pos: [X - 1.5, 1.8, 0] });
    const cols = M.BOOKS.map((b, i) => part(sg, box(W / N - 0.3, 1.8, 0.06, 0.01), { pal: 'base', tone: 'lo', name: `${b}卷`, pos: [X - 1.5 - W / 2 + W * (i + 0.5) / N, 1.8, 0.04] }));
    const bg = asm('book', root, { title: "卷轴翻开的那一卷书", sub: "在犹太会堂里大声朗读，每周读一部分" });
    const lit = mover(bg, box(W / N - 0.28, 1.82, 0.08, 0.01), { pal: 'red', tone: 'mid', name: "这一卷书" });
    const hg = asm('tanakh', root, { title: "希伯来圣经", sub: "律法书、先知书和圣录：用希伯来语说，就是《塔纳赫》" });
    M.TANAKH.forEach(([n], i) => part(hg, box(1.8, 0.5, 1.2, 0.03), { pal: i ? 'paper' : 'red', tone: 'mid', name: n, pos: [X + 5.2, 0.25 + i * 0.52, 0] }));
    labels.push(...M.BOOKS.map((b, i) => mark(b, () => V(X - 1.5 - W / 2 + W * (i + 0.5) / N, 0.4, 0.3), 'tick')), mark("律法书（托拉）", () => V(X - 1.5, 3.9, 0)),
      ...M.TANAKH.map(([n], i) => mark(n, () => V(X + 6.6, 0.25 + i * 0.52, 0.6), 'tick')), mark("希伯来圣经", () => V(X + 5.2, 2.2, 0)));
    ups.push(s => {
      const i = M.bookAt(s.c), u = M.scrollU(s.c);
      lit.position.copy(cols[i].position).add(V(0, 0, 0.02));
      rollers.forEach(r => { r.rotation.y = 6 * u; });
    });
  }

  // ---------- 4.6 the diaspora: from Jerusalem to Jewish communities around the Mediterranean and beyond ----------
  {
    const map = mapOf('dias', asm('diasland', root, { title: "地中海世界", sub: "从西班牙到波斯" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('jerusalem', root, { title: "耶路撒冷", sub: `第二圣殿在公元 ${M.TEMPLE_FALL} 年被罗马摧毁` });
    map.pin(jg, ...M.PL.jerusalem, { pal: 'red', name: "耶路撒冷", s: 1.8 });
    const dg = asm('diaspora', root, { title: "大流散", sub: "生活在以色列故土以外的犹太社群" });
    const roads = M.COMMUNITIES.map(([n, k]) => map.growRoute(dg, [M.PL.jerusalem, M.PL[k]], { pal: 'red', r: 0.06, lift: 0.2, arc: 0.12, name: `前往${n}`, n: 48 }));
    const cg = asm('communities', root, { title: "犹太社群", sub: "罗马时代及其后一些最大的社群" });
    const pins = M.COMMUNITIES.map(([n, k]) => homeless(map.pin(cg, ...M.PL[k], { pal: 'ink', name: n, s: 1.4 })));
    labels.push(mark("耶路撒冷", () => P(...M.PL.jerusalem).add(V(0.4, 0, 0.8))), ...M.COMMUNITIES.map(([n, k], i) => mark(n, () => M.diaU(i, now) > 0.5 ? P(...M.PL[k], 0.8).add(V(0, 0, -0.5)) : null)),
      mark("地中海", () => P(18, 35, 0), 'tick'));
    ups.push(s => {
      roads.forEach((r, i) => r.set(M.diaU(i, s.c)));
      pins.forEach((p, i) => { const u = M.diaU(i, s.c); p.visible = u > 0.95; });
      map.flush();
    });
  }

  // ---------- 4.7 roots: Judaism, and the two faiths that grew from it ----------
  {
    const X = ST.roots, T = M.ROOTS;
    const tg = asm('timeline', root, { title: "三种信仰的时间线", sub: "每种信仰的横条从历史学家推定它开始的时间起算" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 15, step: 100, label: 400 });
    const g0 = asm('judaism', root, { title: 'Judaism', sub: M.FAITHS[0].what });
    const g1 = asm('daughters', root, { title: "基督教和伊斯兰教", sub: "都把自己的信仰追溯到亚伯拉罕和唯一的神" });
    const bars = M.FAITHS.map((f, i) => ({ f, i, m: mover(i ? g1 : g0, box(1, 0.3, 0.5, 0.03), { pal: i ? 'blue' : 'red', tone: 'mid', name: f.name }) }));
    const links = [1, 2].map(i => arrow(g1, 'ink', { r: 0.05, head: 0.3, headR: 0.14, name: `${M.FAITHS[i].name}从犹太教发展而来` }));
    const Z = i => -1 - i * 1.3;
    labels.push(...tl.tickLabels(), ...bars.map(({ f, i }) => mark(f.name, () => now && M.rootsYear(now) > f.from ? tl.X(f.from, 0.6).add(V(0.9, 0, Z(i))) : null)),
      { ...mark('', () => V(X, 3.2, -2.5), 'board'), text: () => yr(Math.round(M.rootsYear(now) / 10) * 10) });
    ups.push(s => {
      const y = M.rootsYear(s.c);
      for (const { f, i, m } of bars) {
        const w = Math.max((y - f.from) * tl.u, 0); m.visible = w > 0.02; m.scale.set(Math.max(w, 1e-3), 1, 1);
        m.position.copy(tl.X(f.from, 0.2)).add(V(w / 2, 0, Z(i)));
      }
      links.forEach((a, j) => { const f = M.FAITHS[j + 1], on = y > f.from; a.visible = on; if (on) setArrow(a, tl.X(f.from, 0.4).add(V(0, 0, Z(0) - 0.2)), V(0, 0, Z(j + 1) - Z(0) + 0.5)); });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
