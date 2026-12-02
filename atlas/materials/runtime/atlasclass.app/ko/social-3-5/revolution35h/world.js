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
const board = (g, x, w, d, name = "땅") => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, ly = M.FROM, wy = 1752;

  // ---------- cover: the road to independence, 1754–1783 ----------
  {
    const g = asm('timeline', root, { title: "전쟁에서 독립까지", sub: `${M.FROM}–${M.TO}` });
    const tl = timeline(g, { at: [ST.line, 0, 0], from: M.FROM - 1, to: M.TO + 1, width: 18, step: 1, label: 5 });
    labels.push(...tl.tickLabels());
    const eg = asm('events', root, { title: "사건을 순서대로", sub: "하나하나가 독립으로 가는 한 걸음" });
    const posts = M.EVENTS.map(([y], i) => { const p = new THREE.Group(); p.position.copy(tl.X(y)); eg.add(p);
      loose(part(p, cyl(0.03, 0.8 + 0.5 * (i % 3), 8), { pal: 'dark', tone: 'mid', name: M.EVENTS[i][1], pos: [0, (0.8 + 0.5 * (i % 3)) / 2, -0.2] }));
      loose(part(p, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: M.EVENTS[i][1], pos: [0, 0.8 + 0.5 * (i % 3), -0.2] })); return p; });
    const cur = loose(part(eg, new THREE.ConeGeometry(0.18, 0.4, 12).rotateX(Math.PI), { pal: 'blue', tone: 'hi', name: "현재" }));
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
    const g = asm('namap', root, { title: "북아메리카", sub: "1754년, 그리고 1763년 이후" });
    const map = hexMap(g, 'na', { at: [ST.war, 0, 0], width: W, crop: CROP });
    const bg = asm('britain', root, { title: "영국의 땅", sub: "식민지, 그다음 캐나다와 미시시피강까지의 땅" });
    const fg = asm('france', root, { title: "프랑스의 땅", sub: "1763년에 잃음" });
    const sg = asm('spain', root, { title: "스페인의 땅", sub: "1763년부터 미시시피강 서쪽의 루이지애나" });
    const lay = (parent, who, pal) => map.layer(parent, { where: t => M.holder(t, 1754) === who || M.holder(t, 1770) === who, pal, lift: who === 'brit' ? 0.35 : 0.2, name: parent.userData.title });
    const L = { brit: lay(bg, 'brit', 'red'), france: lay(fg, 'france', 'blue'), spain: lay(sg, 'spain', 'dark') };
    const pl = asm('proclamation', root, { title: "1763년의 포고선", sub: "식민지 사람들은 그 서쪽에 정착하지 말라는 말을 들었음" });
    const line = map.route(pl, M.PROCLAMATION, { pal: 'ink', r: 0.09, lift: 0.5, name: "포고선" });
    let last = null;
    ups.push(c => {
      wy = M.warYear(c);
      const after = wy >= M.WAR.to;
      if (after !== last) { last = after; for (const [k, Lk] of Object.entries(L)) Lk.set(t => M.holder(t, after ? 1770 : 1754) === k ? 1 : 0); }
      line.visible = after;
      map.flush();
    });
    labels.push({ cls: 'board', html: '', at: () => map.P(-66, 31, 0.3), text: () => `${Math.round(wy)}` },
      mark("영국 식민지", () => map.P(-77.5, 40.5, 0.8), "vec red"), mark("뉴프랑스", () => wy < M.WAR.to ? map.P(-88, 44, 0.6) : null, "vec blue"),
      mark("포고선", () => wy >= M.WAR.to ? map.P(-88.5, 33, 0.9) : null, 'vec'), mark("스페인", () => wy >= M.WAR.to ? map.P(-99, 38, 0.6) : null),
      mark("미시시피강", () => map.P(-91, 33, 0.6), 'tick'));
  }

  // ---------- 5.2 the Boston Tea Party: chests over the side of a ship at Griffin's Wharf ----------
  {
    const X = ST.party, g = asm('harbor', root, { title: "보스턴 항구", sub: M.PARTY.date });
    board(g, X, 12, 8, "부두");
    part(g, box(12, 0.06, 4, 0.02), { pal: 'blue', tone: 'lo', name: "보스턴 항구", pos: [X, 0.03, 2] });
    for (const [dx, dz] of [[-4.4, -2.6], [-3.4, -2.8], [-2.2, -2.6]]) house(g, { w: 0.8, d: 0.6, h: 0.6, name: "Boston" }).position.set(X + dx, 0, dz);
    const sg = asm('teaship', root, { title: "차를 실은 배", sub: "세 척 중 하나인 다트머스호" });
    const sh = ship(sg, { pal: 'paper', sail: 'paper', s: 4, masts: 2, name: "차 배" }); sh.position.set(X, 0.05, 1.2);
    const cg = asm('tea', root, { title: "차 상자", sub: `항구에 던져진 ${M.PARTY.chests}` });
    const chests = Array.from({ length: M.CRATES }, (_, i) => loose(part(cg, box(0.3, 0.26, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "차 상자" })));
    const crew = asm('patriots', root, { title: "자유의 아들들", sub: "배에 올라탄 식민지 사람들" });
    const men = [-0.9, 0, 0.9].map(dx => { const p = pawn(crew, { pal: 'blue', s: 2, name: "자유의 아들들" }); p.children.forEach(loose); p.position.set(X + dx, 0.9, 1.0); return p; });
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
    labels.push(mark("Boston", () => V(X - 3.4, 1.4, -2.7)), mark('tea', () => V(X + 1.8, 1.4, 2.6), "vec red"), mark("자유의 아들들", () => V(X - 1.6, 1.8, 0.8), "vec blue"));
  }

  // ---------- 5.3 Lexington and Concord: British soldiers march out from Boston and back ----------
  {
    const X = ST.march, g = asm('road', root, { title: "콩코드로 가는 길", sub: M.BATTLE.date });
    board(g, X, 14, 6, "매사추세츠의 시골");
    // the places along a schematic road, west (left) of Boston
    const xs = { Boston: X + 5.5, Lexington: X - 0.5, Concord: X - 5 };
    part(g, box(11, 0.04, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "도로", pos: [X + 0.25, 0.02, 0] });
    for (const [n, x] of Object.entries(xs)) for (const [dx, dz] of [[-0.3, -0.9], [0.4, -1.0], [0, 0.9]]) house(g, { w: 0.5, d: 0.4, h: 0.35, name: n }).position.set(x + dx, 0, dz);
    const rg = asm('redcoats', root, { title: "영국 군인들", sub: "콩코드에서 식민지 사람들의 무기를 빼앗으려고 보내짐" });
    const red = army(rg, { pal: 'red', s: 2, name: "영국 군인들(붉은 외투)" }); red.traverse(o => { if (o.isMesh) loose(o); });
    const mg = asm('militia', root, { title: "식민지 민병대", sub: "미닛맨, 즉시 나설 준비가 된 사람들" });
    for (const n of ["렉싱턴", "콩코드"]) { const a = army(mg, { pal: 'blue', s: 1.6, name: `${n}의 민병대` }); a.position.set(xs[n], 0, 1.6); a.rotation.y = Math.PI / 2; }
    ups.push(c => { const u = M.march(c); red.position.set(xs.Boston - 1 - (xs.Boston - 1 - xs.Concord) * u, 0, -0.1); red.rotation.y = M.U(c) < 0.5 ? Math.PI : 0; });
    for (const [n, x] of Object.entries(xs)) labels.push(mark(n, () => V(x, 1.2, -1.2)));
    labels.push(mark('redcoats', () => red.position.clone().add(V(0, 1.6, 0)), "vec red"), mark('militia', () => V(xs.Lexington, 1.4, 2.2), "vec blue"));
  }

  // ---------- 5.4 the Declaration of Independence: a sheet, its lines, and the signatures filling in ----------
  {
    const X = ST.decl, g = asm('declaration', root, { title: "독립 선언서", sub: `${M.DECL.date}에 채택` });
    part(g, box(5.2, 0.06, 6.8, 0.03), { pal: 'paper', tone: 'mid', name: "양피지", pos: [X, 0.03, 0] });
    let s = 7;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) part(g, box(4.2 - (i % 5 === 4 ? 1.6 : 0.4 * r()), 0.01, 0.05, 0.005), { pal: 'dark', tone: 'faint', name: "텍스트", pos: [X - 0.1, 0.07, -2.9 + i * 0.16] });
    part(g, box(3.4, 0.012, 0.14, 0.005), { pal: 'ink', tone: 'lo', name: "제목", pos: [X, 0.07, -3.15] });
    const sg = asm('signers', root, { title: "서명자들", sub: `대륙 회의 대표 ${M.DECL.signers}명` });
    const sigs = Array.from({ length: M.DECL.signers }, (_, i) => { const col = i % 6, row = Math.floor(i / 6);
      return loose(part(sg, box(0.55 + 0.2 * r(), 0.012, 0.06, 0.005), { pal: 'red', tone: 'hi', name: "서명", pos: [X - 2.0 + col * 0.8, 0.075, 0.9 + row * 0.24] })); });
    const quill = asm('quill', root, { title: "깃펜", sub: "잉크에 담근" });
    const q = loose(part(quill, cyl(0.02, 1.2, 6), { pal: 'paper', tone: 'hi', name: "깃펜", rot: [0.5, 0, 0.3] }));
    ups.push(c => { const n = M.signed(c); sigs.forEach((m, i) => { m.visible = i < n; }); const k = Math.min(n, M.DECL.signers - 1), p = sigs[k].position; q.position.set(p.x + 0.3, 0.6, p.z - 0.2); });
    labels.push(mark("의회에서, 1776년 7월 4일", () => V(X, 0.3, -3.5), 'tick'), mark('signatures', () => V(X + 3.2, 0.3, 1.8), "vec red"));
  }

  // ---------- 5.5 winning independence: the United States of 1783, and Yorktown ----------
  {
    const g = asm('usmap', root, { title: "북아메리카, 1783", sub: "파리 조약 뒤" });
    const map = hexMap(g, 'na', { at: [ST.win, 0, 0], width: W, crop: CROP });
    const ug = asm('us1783', root, { title: "미국, 1783년", sub: "대서양에서 미시시피강까지" });
    const L = map.layer(ug, { where: t => t.country === 'USA' && M.in1783(t), pal: 'red', lift: 0.4, name: "미국" });
    const yk = asm('yorktown', root, { title: "버지니아주 요크타운", sub: `영국군이 항복함, ${M.WIN.yorktown}` });
    const pin = map.pin(yk, ...M.YORKTOWN, { pal: 'blue', s: 2.4, name: "요크타운" }); pin.position.y += 0.4;
    const sea = asm('fleet', root, { title: "프랑스 함대", sub: "영국 배가 요크타운에 닿지 못하게 막음" });
    const fl = ship(sea, { pal: 'paper', sail: 'blue', s: 2, masts: 3, name: "프랑스 군함" }); fl.traverse(o => { if (o.isMesh) loose(o); });
    const P0 = map.P(-74.8, 36.9, 0.05);
    ups.push(c => { const u = M.grow1783(c); L.set(t => M.clamp01(u * 3 - Math.max(0, -76 - t.lon) / 8)); fl.position.copy(P0).add(V(0.6 * Math.sin(2 * Math.PI * M.U(c)), 0, 0)); map.flush(); });
    labels.push(mark("미국", () => map.P(-82, 39.5, 1.0), 'board'), mark("요크타운, 1781", () => map.P(...M.YORKTOWN, 2.4), "vec blue"),
      mark("영국령 캐나다", () => map.P(-80, 49, 0.3)), mark("스페인령 루이지애나", () => map.P(-98, 38, 0.3)), mark("스페인령 플로리다", () => map.P(-82, 27.5, 0.3)), mark("미시시피강", () => map.P(-90.6, 41, 0.6), 'tick'));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
