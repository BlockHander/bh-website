// The figure: a timeline, maps of paper relief (../maps.js) and paper dioramas, the ground in the xz plane, north toward
// −z. Colour code: red is Britain (its colonies and land, its soldiers, the tea it taxed); blue is the Patriots and the
// new United States' allies of the moment (the militia, the Continental Army; on the 1754 map, France); dark is Spain;
// ink the Proclamation Line. On the last map the United States of 1783 is red, as the page is about it. Every date
// and number comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, ship, army, house, timeline, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { line: 0, war: 40, party: 90, march: 120, decl: 150, win: 190 };
const W = 30, CROP = [-120, -58, 24, 52];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const board = (g, x, w, d, name = "地面") => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, ly = M.FROM, wy = 1752;

  // ---------- cover: the road to independence, 1754–1783 ----------
  {
    const g = asm('timeline', root, { title: "从战争到独立", sub: `${M.FROM}–${M.TO}` });
    const tl = timeline(g, { at: [ST.line, 0, 0], from: M.FROM - 1, to: M.TO + 1, width: 18, step: 1, label: 5 });
    labels.push(...tl.tickLabels());
    const eg = asm('events', root, { title: "按顺序排列的事件", sub: "每一件都是迈向独立的一步" });
    const posts = M.EVENTS.map(([y], i) => { const p = new THREE.Group(); p.position.copy(tl.X(y)); eg.add(p);
      loose(part(p, cyl(0.03, 0.8 + 0.5 * (i % 3), 8), { pal: 'dark', tone: 'mid', name: M.EVENTS[i][1], pos: [0, (0.8 + 0.5 * (i % 3)) / 2, -0.2] }));
      loose(part(p, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: M.EVENTS[i][1], pos: [0, 0.8 + 0.5 * (i % 3), -0.2] })); return p; });
    const cur = loose(part(eg, new THREE.ConeGeometry(0.18, 0.4, 12).rotateX(Math.PI), { pal: 'blue', tone: 'hi', name: "此刻" }));
    ups.push(c => {
      ly = M.lineYear(c);
      posts.forEach((p, i) => { const s = M.smooth(M.EVENTS[i][0] - 0.3, M.EVENTS[i][0] + 0.3, ly); p.scale.set(1, Math.max(s, 0.001), 1); p.visible = s > 0.01; });
      cur.position.copy(tl.X(ly)).add(V(0, 0.35, 0.45));
    });
    // each post's year on its head; the latest event's name above the line
    M.EVENTS.forEach(([y], i) => labels.push(mark(String(y), () => ly >= y ? tl.X(y).add(V(0, 1.05 + 0.5 * (i % 3), -0.2)) : null, 'tick')));
    labels.push({ cls: 'board', html: '', at: () => M.eventAt(ly) ? tl.X((M.FROM + M.TO) / 2).add(V(0, 2.8, -0.2)) : null, text: () => M.eventAt(ly)?.[1] ?? '' });
  }

  // ---------- 5.1 the French and Indian War: North America in 1754 and after 1763 ----------
  {
    const g = asm('namap', root, { title: "北美洲", sub: "1754 年，以及 1763 年之后" });
    const map = hexMap(g, 'na', { at: [ST.war, 0, 0], width: W, crop: CROP });
    const bg = asm('britain', root, { title: "英国的土地", sub: "殖民地，然后是加拿大和直到密西西比河的土地" });
    const fg = asm('france', root, { title: "法国的土地", sub: "1763 年失去" });
    const sg = asm('spain', root, { title: "西班牙的土地", sub: "密西西比河以西的路易斯安那，从 1763 年起" });
    const lay = (parent, who, pal) => map.layer(parent, { where: t => M.holder(t, 1754) === who || M.holder(t, 1770) === who, pal, lift: who === 'brit' ? 0.35 : 0.2, name: parent.userData.title });
    const L = { brit: lay(bg, 'brit', 'red'), france: lay(fg, 'france', 'blue'), spain: lay(sg, 'spain', 'dark') };
    const pl = asm('proclamation', root, { title: "1763 年的《皇家公告》分界线", sub: "殖民者被告知不要在这条线以西定居" });
    const line = map.route(pl, M.PROCLAMATION, { pal: 'ink', r: 0.09, lift: 0.5, name: "公告线" });
    let last = null;
    ups.push(c => {
      wy = M.warYear(c);
      const after = wy >= M.WAR.to;
      if (after !== last) { last = after; for (const [k, Lk] of Object.entries(L)) Lk.set(t => M.holder(t, after ? 1770 : 1754) === k ? 1 : 0); }
      line.visible = after;
      map.flush();
    });
    labels.push({ cls: 'board', html: '', at: () => map.P(-66, 31, 0.3), text: () => `${Math.round(wy)}` },
      mark("不列颠殖民地", () => map.P(-77.5, 40.5, 0.8), "vec red"), mark("新法兰西", () => wy < M.WAR.to ? map.P(-88, 44, 0.6) : null, "vec blue"),
      mark("公告线", () => wy >= M.WAR.to ? map.P(-88.5, 33, 0.9) : null, 'vec'), mark("西班牙", () => wy >= M.WAR.to ? map.P(-99, 38, 0.6) : null),
      mark("密西西比河", () => map.P(-91, 33, 0.6), 'tick'));
  }

  // ---------- 5.2 the Boston Tea Party: chests over the side of a ship at Griffin's Wharf ----------
  {
    const X = ST.party, g = asm('harbor', root, { title: "波士顿港", sub: M.PARTY.date });
    board(g, X, 12, 8, "码头");
    part(g, box(12, 0.06, 4, 0.02), { pal: 'blue', tone: 'lo', name: "波士顿港", pos: [X, 0.03, 2] });
    for (const [dx, dz] of [[-4.4, -2.6], [-3.4, -2.8], [-2.2, -2.6]]) house(g, { w: 0.8, d: 0.6, h: 0.6, name: "Boston" }).position.set(X + dx, 0, dz);
    const sg = asm('teaship', root, { title: "一艘茶船", sub: "“达特茅斯号”，3 艘船之一" });
    const sh = ship(sg, { pal: 'paper', sail: 'paper', s: 4, masts: 2, name: "茶船" }); sh.position.set(X, 0.05, 1.2);
    const cg = asm('tea', root, { title: "茶叶箱", sub: `${M.PARTY.chests} 被扔进港里` });
    const chests = Array.from({ length: M.CRATES }, (_, i) => loose(part(cg, box(0.3, 0.26, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "茶叶箱" })));
    const crew = asm('patriots', root, { title: "自由之子", sub: "登上船的殖民者" });
    const men = [-0.9, 0, 0.9].map(dx => { const p = pawn(crew, { pal: 'blue', s: 2, name: "自由之子" }); p.children.forEach(loose); p.position.set(X + dx, 0.9, 1.0); return p; });
    ups.push(c => {
      const d = M.dumped(c);
      chests.forEach((m, i) => {
        const t = M.clamp01(d - i), x = X - 1.4 + (i % 6) * 0.5, z = 1.05 + Math.floor(i / 6) * 0.35;
        // on deck, lifted over the rail, then into the water, sinking
        const arc = Math.sin(Math.PI * Math.min(t, 0.6) / 0.6);
        m.position.set(x, 0.95 + 0.8 * arc - 0.9 * M.smooth(0.6, 1, t), z + 2.0 * M.smooth(0, 0.6, t));
        m.rotation.x = 2.5 * t; m.visible = t < 0.98;
      });
      men.forEach((p, i) => { p.rotation.y = 0.5 * Math.sin(2 * Math.PI * (3 * M.U(c) + i / 3)); });
    });
    labels.push(mark("Boston", () => V(X - 3.4, 1.4, -2.7)), mark('tea', () => V(X + 1.8, 1.4, 2.6), "vec red"), mark("自由之子", () => V(X - 1.6, 1.8, 0.8), "vec blue"));
  }

  // ---------- 5.3 Lexington and Concord: British soldiers march out from Boston and back ----------
  {
    const X = ST.march, g = asm('road', root, { title: "通往康科德之路", sub: M.BATTLE.date });
    board(g, X, 14, 6, "马萨诸塞的乡间");
    // the places along a schematic road, west (left) of Boston
    const xs = { Boston: X + 5.5, Lexington: X - 0.5, Concord: X - 5 };
    part(g, box(11, 0.04, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "路面", pos: [X + 0.25, 0.02, 0] });
    for (const [n, x] of Object.entries(xs)) for (const [dx, dz] of [[-0.3, -0.9], [0.4, -1.0], [0, 0.9]]) house(g, { w: 0.5, d: 0.4, h: 0.35, name: n }).position.set(x + dx, 0, dz);
    const rg = asm('redcoats', root, { title: "英国士兵", sub: "被派往康科德没收殖民者的武器" });
    const red = army(rg, { pal: 'red', s: 2, name: "英国士兵（红衫军）" }); red.traverse(o => { if (o.isMesh) loose(o); });
    const mg = asm('militia', root, { title: "殖民地民兵", sub: "“一分钟人”，一分钟内就能出发" });
    for (const n of ["列克星敦", "康科德"]) { const a = army(mg, { pal: 'blue', s: 1.6, name: `在 ${n} 的民兵` }); a.position.set(xs[n], 0, 1.6); a.rotation.y = Math.PI / 2; }
    ups.push(c => { const u = M.march(c); red.position.set(xs.Boston - 1 - (xs.Boston - 1 - xs.Concord) * u, 0, -0.1); red.rotation.y = M.U(c) < 0.5 ? Math.PI : 0; });
    for (const [n, x] of Object.entries(xs)) labels.push(mark(n, () => V(x, 1.2, -1.2)));
    labels.push(mark('redcoats', () => red.position.clone().add(V(0, 1.6, 0)), "vec red"), mark('militia', () => V(xs.Lexington, 1.4, 2.2), "vec blue"));
  }

  // ---------- 5.4 the Declaration of Independence: a sheet, its lines, and the signatures filling in ----------
  {
    const X = ST.decl, g = asm('declaration', root, { title: "《独立宣言》", sub: `于 ${M.DECL.date} 通过` });
    part(g, box(5.2, 0.06, 6.8, 0.03), { pal: 'paper', tone: 'mid', name: "羊皮纸", pos: [X, 0.03, 0] });
    let s = 7;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) part(g, box(4.2 - (i % 5 === 4 ? 1.6 : 0.4 * r()), 0.01, 0.05, 0.005), { pal: 'dark', tone: 'faint', name: "文本", pos: [X - 0.1, 0.07, -2.9 + i * 0.16] });
    part(g, box(3.4, 0.012, 0.14, 0.005), { pal: 'ink', tone: 'lo', name: "标题", pos: [X, 0.07, -3.15] });
    const sg = asm('signers', root, { title: "签署者", sub: `${M.DECL.signers} 名大陆会议代表` });
    const sigs = Array.from({ length: M.DECL.signers }, (_, i) => { const col = i % 6, row = Math.floor(i / 6);
      return loose(part(sg, box(0.55 + 0.2 * r(), 0.012, 0.06, 0.005), { pal: 'red', tone: 'hi', name: "签名", pos: [X - 2.0 + col * 0.8, 0.075, 0.9 + row * 0.24] })); });
    const quill = asm('quill', root, { title: "一支羽毛笔", sub: "蘸着墨水" });
    const q = loose(part(quill, cyl(0.02, 1.2, 6), { pal: 'paper', tone: 'hi', name: "羽毛笔", rot: [0.5, 0, 0.3] }));
    ups.push(c => { const n = M.signed(c); sigs.forEach((m, i) => { m.visible = i < n; }); const k = Math.min(n, M.DECL.signers - 1), p = sigs[k].position; q.position.set(p.x + 0.3, 0.6, p.z - 0.2); });
    labels.push(mark("IN CONGRESS, JULY 4, 1776", () => V(X, 0.3, -3.5), 'tick'), mark('signatures', () => V(X + 3.2, 0.3, 1.8), "vec red"));
  }

  // ---------- 5.5 winning independence: the United States of 1783, and Yorktown ----------
  {
    const g = asm('usmap', root, { title: "北美洲，1783 年", sub: "《巴黎条约》之后" });
    const map = hexMap(g, 'na', { at: [ST.win, 0, 0], width: W, crop: CROP });
    const ug = asm('us1783', root, { title: "美利坚合众国，1783 年", sub: "从大西洋到密西西比河" });
    const L = map.layer(ug, { where: t => t.country === 'USA' && M.in1783(t), pal: 'red', lift: 0.4, name: "美国" });
    const yk = asm('yorktown', root, { title: "弗吉尼亚州约克敦", sub: `英军投降，${M.WIN.yorktown}` });
    const pin = map.pin(yk, ...M.YORKTOWN, { pal: 'blue', s: 2.4, name: "约克镇" }); pin.position.y += 0.4;
    const sea = asm('fleet', root, { title: "法国舰队", sub: "挡住了英国船只，使它们到不了约克敦" });
    const fl = ship(sea, { pal: 'paper', sail: 'blue', s: 2, masts: 3, name: "法国战舰" }); fl.traverse(o => { if (o.isMesh) loose(o); });
    const P0 = map.P(-74.8, 36.9, 0.05);
    ups.push(c => { const u = M.grow1783(c); L.set(t => M.clamp01(u * 3 - Math.max(0, -76 - t.lon) / 8)); fl.position.copy(P0).add(V(0.6 * Math.sin(2 * Math.PI * M.U(c)), 0, 0)); map.flush(); });
    labels.push(mark("美国", () => map.P(-82, 39.5, 1.0), 'board'), mark("约克镇,1781 年", () => map.P(...M.YORKTOWN, 2.4), "vec blue"),
      mark("英属加拿大", () => map.P(-80, 49, 0.3)), mark("西属路易斯安那", () => map.P(-98, 38, 0.3)), mark("西属佛罗里达", () => map.P(-82, 27.5, 0.3)), mark("密西西比河", () => map.P(-90.6, 41, 0.6), 'tick'));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
