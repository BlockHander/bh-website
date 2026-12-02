// The figure: a market stand, a needs bin and a wants bin, a baker and a painter, a choice between two things, a
// worker earning coins and a jar filling week by week, one scene per idea along +x, standing on the ground (xz).
// Colour code: red is the thing being chosen, bought or earned (the apple, a want, the ball, the coins earned, the
// kite); blue the needs and the work done for someone (bread, painted boards, the bank). Coins are US coins at their
// real proportions (Math K–2's kit). Every price and count comes from model.js.
import * as THREE from 'three';
import { person, child, house, building, ground, crate, coin, pop, V } from '../town.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, needs: 40, goods: 80, choice: 120, earn: 160, save: 200 };
const K = 0.035;
const boardMat = on => shadeMat(on ? 'blue' : 'paper');   // a fence board, painted or not                                       // world metres per millimetre for the coins

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const still = g => { g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; };
  const lerp3 = (o, A, B, t, h = 0.8) => o.position.set(A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t + Math.sin(Math.PI * t) * h, A.z + (B.z - A.z) * t);
  // a market stand: a counter and a roof on four posts
  function stand(g, x, z, w = 3.4) {
    part(g, box(w, 0.9, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "카운터", pos: [x, 0.45, z] });
    for (const sx of [-1, 1]) part(g, cyl(0.05, 2.2, 10), { pal: 'dark', tone: 'mid', name: "기둥", pos: [x + sx * (w / 2 - 0.1), 1.1, z - 0.4] });
    part(g, box(w + 0.4, 0.1, 1.5, 0.03), { pal: 'paper', tone: 'mid', name: "지붕", pos: [x, 2.25, z - 0.2] });
  }
  // an item: a little solid for each thing the chapter names
  function item(g, kind, pal = 'paper') {
    const o = new THREE.Group(); g.add(o); const nm = kind[0].toUpperCase() + kind.slice(1);
    if (kind === 'food') { part(o, new THREE.SphereGeometry(0.28, 20, 14), { pal, name: nm, pos: [0, 0.28, 0] }); }
    else if (kind === 'water') { part(o, cyl(0.16, 0.6, 20), { pal, name: nm, pos: [0, 0.3, 0] }); part(o, cyl(0.07, 0.12, 12), { pal, name: nm, pos: [0, 0.66, 0] }); }
    else if (kind === 'clothes') { part(o, box(0.6, 0.55, 0.12, 0.04), { pal, name: nm, pos: [0, 0.3, 0] }); part(o, box(1.0, 0.2, 0.12, 0.04), { pal, name: nm, pos: [0, 0.5, 0] }); }
    else if (kind === 'a home') { house(o, { w: 0.7, d: 0.6, h: 0.45, pal, name: nm }); }
    else if (kind === 'a toy') { part(o, new THREE.SphereGeometry(0.3, 20, 14), { pal, name: "장난감 공", pos: [0, 0.3, 0] }); }
    else { part(o, box(0.7, 0.12, 0.45, 0.04), { pal, name: nm, pos: [0, 0.06, 0] }); part(o, box(0.5, 0.35, 0.05, 0.02), { pal: 'ink', name: nm, pos: [0, 0.3, -0.18] }); }
    return still(o);
  }

  // ---------- opener: buying an apple ----------
  {
    const ox = ST.open;
    const sg = asm('stand0', root, { title: "장터 가판대", sub: "팔 사과를 가진 파는 사람" });
    ground(sg, 9, 6, [ox, 0], { name: "시장" }); stand(sg, ox, -0.8);
    for (let k = 0; k < 6; k++) part(sg, new THREE.SphereGeometry(0.2, 18, 12), { pal: 'paper', tone: 'mid', name: "사과", pos: [ox - 1.2 + (k % 3) * 0.42, 1.08 + Math.floor(k / 3) * 0.3, -0.8 - Math.floor(k / 3) * 0.2] });
    person(sg, { pal: 'blue', name: "파는 사람" }).position.set(ox + 0.6, 0, -1.9);
    mark(`사과 한 개에 ${M.money(M.PRICE0)}`, V(ox, 2.6, -0.2), "num sm");
    const bg = asm('buyer0', root, { title: "사는 사람", sub: `사과 한 개 값으로 ${M.money(M.PRICE0)}을(를) 냅니다` });
    child(bg, { name: "사는 사람" }).position.set(ox + 0.4, 0, 1.4);
    const ag = asm('apple0', root, { title: "사과", sub: "물건: 살 수 있는 것" });
    const ap = part(ag, new THREE.SphereGeometry(0.22, 18, 12), { pal: 'red', tone: 'hi', name: "사과" }); ap.userData.home = null;
    const qg = asm('coin0', root, { title: "쿼터 동전", sub: `${M.VALUE.quarter}¢` });
    const q = still(coin(qg, 'quarter', { k: K }));
    ups.push(c => { lerp3(q, V(ox + 0.85, 0.75, 1.4), V(ox + 0.6, 1.25, -0.6), M.pay0(c), 0.4); lerp3(ap, V(ox - 0.3, 1.1, -0.6), V(ox + 0.4, 0.9, 1.15), M.apple0(c), 0.5); });
  }

  // ---------- D2.Eco.2.K-2 needs and wants ----------
  {
    const ox = ST.needs, bins = { need: V(ox - 2.4, 0, 0.4), want: V(ox + 2.6, 0, 0.4) };
    const ng = asm('needs1', root, { title: "필수 지출", sub: "살아가려면 꼭 있어야 하는 것: " + M.NEEDS1.join(', ') });
    const wg = asm('wants1', root, { title: "선택 지출", sub: "갖고 싶지만 없어도 살 수 있는 것: " + M.WANTS1.join(', ') });
    ground(ng, 11, 6, [ox, 0], { name: "바닥" });
    for (const [k, g] of [['need', ng], ['want', wg]]) { part(g, box(3.6, 0.5, 2.2, 0.05), { pal: k === 'need' ? 'blue' : 'board', tone: 'mid', name: k === 'need' ? "필요 통" : "욕구 통", pos: [bins[k].x, 0.25, bins[k].z] }); mark(k === 'need' ? 'NEEDS' : 'WANTS', V(bins[k].x, 0.2, bins[k].z + 1.6), k === 'need' ? "num blue" : "num red"); }
    const per = { need: 0, want: 0 };
    const its = M.ITEMS1.map(([nm, k], i) => {
      const o = item(k === 'need' ? ng : wg, nm, k === 'need' ? 'paper' : 'red'), j = per[k]++, end = bins[k].clone().add(V(-1.1 + (j % 3) * 1.1, 0.5, -0.45 + Math.floor(j / 3) * 0.9));
      mark(nm, () => M.slot1(now, i) > 0.02 && M.U(now) < 0.94 ? o.position.clone().add(V(0, -0.15, 0.6)) : null);
      return { o, end, start: V(ox + 0.1, 0.4, -2.4) };
    });
    ups.push(c => { const n = M.sorted1(c); its.forEach(({ o, end, start }, i) => { const t = M.slot1(c, i); lerp3(o, start, end, t, 1.4); pop(o, (n > i || t > 0) && M.U(c) < 0.94 ? 1 : 0); }); });
  }

  // ---------- D2.Eco.3.K-2 goods and services ----------
  {
    const ox = ST.goods;
    const bg = asm('baker2', root, { title: "제빵사", sub: "물건을 만듭니다: 사서 집에 가져갈 수 있는 빵" });
    ground(bg, 5, 5, [ox - 3, 0], { name: "빵집" });
    part(bg, box(2.8, 0.9, 0.9, 0.03), { pal: 'base', tone: 'mid', name: "카운터", pos: [ox - 3, 0.45, -0.6] });
    person(bg, { pal: 'paper', name: "제빵사" }).position.set(ox - 3, 0, -1.6);
    const lg = asm('bread2', root, { title: "빵", sub: `물건: 빵 ${M.LOAVES2}개` });
    const loaves = Array.from({ length: M.LOAVES2 }, (_, i) => { const m = part(lg, new THREE.CapsuleGeometry(0.16, 0.36, 6, 14).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "빵 한 덩이", pos: [ox - 4 + i * 0.65, 1.06, -0.6] }); m.userData.home = null; return m; });
    const pg = asm('painter2', root, { title: "페인트공", sub: "서비스를 합니다: 누군가를 위해 해 주는 일" });
    ground(pg, 5, 5, [ox + 3, 0], { name: "마당" });
    const pa = still(person(pg, { pal: 'paper', name: "페인트공" }));
    const fg = asm('fence2', root, { title: "울타리", sub: `판자 ${M.BOARDS2}장, 하나씩 칠함` });
    const boards = Array.from({ length: M.BOARDS2 }, (_, i) => part(fg, box(0.36, 1.3, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: "울타리 판자", pos: [ox + 1.6 + i * 0.5, 0.65, -0.8] }));
    mark('goods', V(ox - 3, 0, 2.2), 'num'); mark('services', V(ox + 3, 0, 2.2), 'num');
    ups.push(c => { const n = M.loaves2(c), p = M.painted2(c); loaves.forEach((m, i) => pop(m, n > i ? 1 : 0)); boards.forEach((m, i) => { m.material = boardMat(i < p); }); pa.position.set(ox + 1.6 + Math.max(p - 1, 0) * 0.5, 0, -0.1); });
  }

  // ---------- D2.Eco.1.K-2 scarcity: a ball or a book, not both ----------
  {
    const ox = ST.choice;
    const tg = asm('shelf3', root, { title: "가게 선반", sub: `공과 책, 각각 ${M.money(M.BALL3)}` });
    ground(tg, 9, 6, [ox, 0], { name: "가게" });
    part(tg, box(5, 0.9, 1.2, 0.03), { pal: 'base', tone: 'mid', name: "선반", pos: [ox, 0.45, -1] });
    const bg = asm('ball3', root, { title: "공", sub: `값 ${M.money(M.BALL3)}: 내가 고른 것` });
    part(bg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', name: "공", pos: [ox - 1.2, 1.32, -1] });
    const kg = asm('book3', root, { title: "책", sub: `값 ${M.money(M.BOOK3)}: 포기한 것` });
    const bk = part(kg, box(0.8, 1.0, 0.25, 0.03), { pal: 'paper', tone: 'mid', name: "책", pos: [ox + 1.2, 1.4, -1] }); bk.userData.home = null;
    mark(M.money(M.BALL3), V(ox - 1.2, 0.5, -0.3), "num sm"); mark(M.money(M.BOOK3), V(ox + 1.2, 0.5, -0.3), "num sm");
    const mg = asm('money3', root, { title: "내 돈", sub: `${M.money(M.HAVE3)}: 쿼터 동전 두 개` });
    child(mg, { name: "Me" }).position.set(ox, 0, 1.6);
    const cs = M.HAND3.map(k => still(coin(mg, k, { k: K })));
    ups.push(c => { const t = M.choose3(c); cs.forEach((q, i) => lerp3(q, V(ox - 0.3 + i * 0.6, 0.8, 1.9), V(ox - 1.5 + i * 0.6, 0.6, -0.35), t, 0.6)); bk.scale.setScalar(1 - 0.35 * t); bk.position.y = 1.4 - 0.18 * t; });
  }

  // ---------- D2.Eco.6.K-2 earning money: move the boxes, get paid ----------
  {
    const ox = ST.earn, A = V(ox - 3.2, 0, 0.2), B = V(ox + 2.2, 0, 0.2);
    const wg = asm('work4', root, { title: "작업", sub: `트럭에서 가게로 상자 ${M.BOXES4}개를 옮깁니다` });
    ground(wg, 11, 6, [ox, 0], { name: "땅" });
    building(wg, { w: 2.4, d: 1.6, h: 1.6, name: "가게" }).position.set(ox + 3.4, 0, -1.4);
    part(wg, box(2.2, 1.2, 1.4, 0.05), { pal: 'base', tone: 'mid', name: "트럭", pos: [ox - 4.2, 0.75, -0.6] });
    const pg = asm('worker4', root, { title: "일꾼", sub: "돈을 벌려고 일합니다: 소득" });
    const wk = still(person(pg, { pal: 'blue', name: "일꾼" }));
    const bx = Array.from({ length: M.BOXES4 }, () => { const b = crate(pg, 0.45, { name: "상자" }); b.userData.home = null; return b; });
    const eg = asm('pay4', root, { title: "받는 돈", sub: `상자 하나에 ${M.money(M.PAY4)}` });
    const qs = Array.from({ length: M.BOXES4 }, () => still(coin(eg, 'quarter', { k: K, pal: 'red' })));
    live(() => V(ox, 2.8, 0), () => `earned ${M.money(M.earned4(now))}`, "num red");
    ups.push(c => { const n = M.moved4(c), back = M.U(c) >= 0.94, o = M.ends(M.U(c)); let carry = 0;
      bx.forEach((b, i) => { const t = back ? 0 : M.box4(c, i);
        if (t <= 0) b.position.copy(A).add(V(0, 0.23 + i * 0.46, -0.6));
        else if (t >= 1) b.position.copy(B).add(V(0.5 * (i % 2), 0.23 + Math.floor(i / 2) * 0.46, -0.6));
        else { b.position.set(A.x + (B.x - A.x) * t, 1.0, 0.1); carry = t; }
        pop(b, o); });
      wk.position.set(A.x + (B.x - A.x) * carry - 0.4, 0, 0.6);
      qs.forEach((q, i) => { q.position.set(ox - 1.5 + i * 0.9, 0.55, 2.2); pop(q, n > i ? 1 : 0); }); });
  }

  // ---------- D2.Eco.9.K-2, Eco.10 saving ----------
  {
    const ox = ST.save, jx = ox - 1.2;
    const jg = asm('jar5', root, { title: "저금통", sub: `매주 넣는 돈 ${M.money(M.SAVE5)}` });
    ground(jg, 9, 6, [ox, 0], { name: "탁자" });
    part(jg, cyl(0.85, 2.0, 40), { pal: 'paper', tone: 'mid', name: "병", pos: [jx, 1.0, 0], mat: shadeMat('paper', { opacity: 0.3 }) });
    const cg = asm('coins5', root, { title: "모은 동전", sub: `한 주에 쿼터 동전 한 개씩, ${M.WEEKS5}주` });
    const qs = Array.from({ length: M.WEEKS5 }, () => still(coin(cg, 'quarter', { k: K, pal: 'blue' })));
    const kg = asm('kite5', root, { title: "연", sub: `값 ${M.money(M.KITE5)}: 목표` });
    const kite = still(new THREE.Group()); kg.add(kite);
    part(kite, new THREE.OctahedronGeometry(0.75, 0).scale(0.7, 1, 0.08), { pal: 'red', tone: 'mid', name: "연" });
    part(kite, cyl(0.02, 1.2, 6), { pal: 'dark', tone: 'lo', name: "연 꼬리", pos: [0, -1.2, 0] });
    kite.position.set(ox + 1.4, 2.4, 0);
    const bg = asm('bank5', root, { title: "은행", sub: "나중을 위해 돈을 안전하게 지켜 줍니다" });
    building(bg, { w: 2.0, d: 1.2, h: 1.2, name: "강둑", pal: 'base' }).position.set(ox + 3.4, 0, -2.4);
    mark(`kite ${M.money(M.KITE5)}`, V(ox + 1.4, 0.7, 0.2), "num sm");
    live(() => V(jx, 2.6, 0), () => `saved ${M.money(M.saved5(now))}`, "num blue");
    ups.push(c => { const n = M.week5(c); qs.forEach((q, i) => { q.rotation.x = -Math.PI / 2; q.position.set(jx, 0.1 + i * 0.12, 0); pop(q, n > i ? 1 : 0); }); kite.rotation.z = n >= M.WEEKS5 ? Math.sin(M.U(c) * Math.PI * 12) * 0.15 : 0; });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
