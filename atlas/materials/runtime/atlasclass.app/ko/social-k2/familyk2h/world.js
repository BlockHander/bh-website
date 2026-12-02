// The figure: a made-up family of three generations, a week of days, a child's timeline, things from long ago beside
// today's, and a box of clues from the past, one scene per idea along +x. Boards and strips face the reader (xy);
// people stand on them. Colour code: red is now (me, today, the marker on a timeline, the thing being looked at);
// blue is the past (the older generations, the days gone by, the long-ago things). Every age and day comes from model.js.
import * as THREE from 'three';
import { person, child, car, pop, stroke, setStroke, V } from '../town.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, tree: 40, week: 80, line: 120, then: 160, clues: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const shelf = (g, x, y, w, name) => part(g, box(w, 0.12, 1.2, 0.02), { pal: 'board', tone: 'lo', name, pos: [x, y - 0.06, 0] });

  // ---------- opener: Grandma, Mom and me, oldest first ----------
  {
    const ox = ST.open;
    const keys = ['grandma0', 'mom0', 'me0'];
    const fg = M.FAMILY0.map(([nm, age], i) => {
      const g = asm(keys[i], root, { title: nm, sub: `${age}살` });
      (i === 2 ? child : person)(g, { pal: i === 2 ? 'red' : 'blue', name: nm, s: i === 2 ? 1.3 : 1.6 }).position.set(0, 0, 0);
      g.position.set(ox - 2.6 + i * 2.6, 0, 0);
      mark(nm, V(ox - 2.6 + i * 2.6, -0.45, 0.4), i === 2 ? "num sm red" : 'mark');
      mark(`${age}`, () => M.shown0(now) > i ? V(ox - 2.6 + i * 2.6, -1.0, 0.4) : null, i === 2 ? "num red" : 'num');
      return g;
    });
    shelf(root, ox, 0, 8.4, "바닥");
    ups.push(c => { const n = M.shown0(c); fg.forEach((g, i) => pop(g, n > i ? 1 : 0)); });
  }

  // ---------- D2.His.1.K-2 generations: a family tree, oldest at the top ----------
  {
    const ox = ST.tree, rowY = [3.0, 0.6, -1.2], keys = ['gen1a', 'gen1b', 'gen1c'];
    const xs = [[-3.3, -2.1, 2.1, 3.3], [-2.7, 2.7], [-0.7, 0.7]];
    const rows = M.GEN1.map(([nm, n], r) => {
      const g = asm(keys[r], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: r === 0 ? "가장 나이 많은 세대: 우리 부모님의 부모님" : r === 1 ? "우리 엄마와 아빠" : "나와 내 형제" });
      xs[r].forEach((x, i) => (r === 2 ? child : person)(g, { pal: r === 2 ? (i === 0 ? 'red' : 'paper') : 'blue', name: r === 2 && i === 0 ? "Me" : nm }).position.set(ox + x, rowY[r], 0));
      mark(nm, V(ox - 5.4, rowY[r] + 0.45, 0));
      return g;
    });
    const lg = asm('links1', root, { title: "누가 누구에게서 왔을까", sub: "선 하나는 부모와 자녀를 이어 줍니다" });
    const ln = [[-2.7, 3.0, -2.7, 1.6], [2.7, 3.0, 2.7, 1.6], [0, 1.1, 0, -1.35], [-3.3, 3.0, -2.1, 3.0], [2.1, 3.0, 3.3, 3.0], [-2.7, 1.1, 2.7, 1.1], [-0.7, -1.35, 0.7, -1.35]].map(([a, b, c2, d]) => {
      const s = stroke(lg, { r: 0.03, pal: 'dark', tone: 'mid', name: "가족선" }); setStroke(s, V(ox + a, b + 0.45, -0.2), V(ox + c2, d + 0.45, -0.2)); return s;
    });
    const need = [2, 2, 3, 1, 1, 2, 3];   // how many generations must show before each line does
    ups.push(c => { const n = M.gen1(c); rows.forEach((g, r) => { g.visible = n > r; }); ln.forEach((s, k) => { s.visible = n >= need[k]; }); });
  }

  // ---------- D2.His.1.K-2 past, present, future: a week ----------
  {
    const ox = ST.week, W = 1.5, x0 = ox - 3 * W;
    const wg = asm('week2', root, { title: "일주일", sub: "7일이 차례로 이어짐" });
    const tiles = M.DAYS2.map((d, i) => { const m = part(wg, box(W - 0.12, 1.1, 0.3, 0.05), { pal: 'paper', tone: 'mid', name: d, pos: [x0 + i * W, 0, 0] }); m.userData.home = null; mark(d.slice(0, 3), V(x0 + i * W, -0.95, 0.2)); return m; });
    const tg = asm('today2', root, { title: "오늘", sub: "현재: 지금 일어나고 있는 일" });
    const pin = part(tg, new THREE.ConeGeometry(0.28, 0.6, 24).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: "오늘" }); pin.userData.home = null;
    live(() => V(ox, 2.3, 0), () => M.DAYS2[M.day2(now)], "num red");
    mark('past', () => M.day2(now) > 0 ? V(x0 + (M.day2(now) - 1) * W / 2, 1.2, 0.2) : null, 'mark');
    mark('future', () => M.day2(now) < 6 ? V(x0 + (M.day2(now) + 7) * W / 2, 1.2, 0.2) : null, 'mark');
    ups.push(c => { const t = M.day2(c); tiles.forEach((m, i) => { m.material = shadeMat(i < t ? 'blue' : 'paper'); }); });
    ups.push(c => { const t = M.day2(c), p = M.frac(M.U(c) * 7); pin.position.set(x0 + t * W, 1.0 + Math.abs(Math.sin(p * Math.PI)) * 0.2, 0.2); tiles.forEach((m, i) => { m.position.y = i < t ? -0.15 : 0; m.scale.z = i === t ? 1.6 : 1; }); });
  }

  // ---------- D2.His.1.K-2 my timeline ----------
  {
    const ox = ST.line, L = 10, x0 = ox - L / 2, X = a => x0 + a / M.AGE3 * L;
    const lg = asm('line3', root, { title: "나의 연표", sub: `태어났을 때부터 지금까지, ${M.AGE3}살` });
    part(lg, box(L + 0.4, 0.22, 0.2, 0.05), { pal: 'board', tone: 'mid', name: "연표", pos: [ox, 0, 0] });
    for (let a = 0; a <= M.AGE3; a++) { part(lg, box(0.04, 0.4, 0.22, 0.01), { pal: 'dark', tone: 'lo', name: `${a}살`, pos: [X(a), 0, 0.02] }); mark(String(a), V(X(a), -0.6, 0.1), 'tick k2'); }
    mark('age', V(x0 - 0.9, -0.6, 0.1), 'tick k2');
    const eg = asm('events3', root, { title: "있었던 일", sub: "일어난 순서대로" });
    const dots = M.EVENTS3.map(([a, txt], i) => { const m = part(eg, new THREE.SphereGeometry(0.18, 18, 12), { pal: 'blue', tone: 'mid', name: txt, pos: [X(a), 0, 0.15] }); m.userData.home = null; mark(txt, () => M.seen3(now) > i ? V(X(a), i % 2 ? -1.5 : 1.0, 0.1) : null); return m; });
    const ng = asm('now3', root, { title: "현재", sub: "내가 자라면서 표시가 움직입니다" });
    const mk = part(ng, new THREE.ConeGeometry(0.22, 0.5, 24).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: "현재" }); mk.userData.home = null;
    ups.push(c => { mk.position.set(X(M.age3(c)), 0.55, 0.1); const n = M.seen3(c); dots.forEach((d, i) => pop(d, n > i ? 1 : 0)); });
  }

  // ---------- D2.His.2.K-2 then and now ----------
  {
    const ox = ST.then, xs = [-3.6, 0, 3.6], yT = 1.4, yN = -1.4;
    const thenG = asm('then4', root, { title: "옛날", sub: "옛날 사람들이 일을 하던 방법" });
    const nowG = asm('now4', root, { title: "오늘", sub: "오늘날 같은 일을 하는 방법" });
    shelf(thenG, ox, yT, 10.6, "옛날"); shelf(nowG, ox, yN, 10.6, "오늘");
    mark("옛날", V(ox - 6.4, yT + 0.4, 0)); mark('today', V(ox - 6.4, yN + 0.4, 0));
    // light: a candle; an electric bulb
    part(thenG, cyl(0.16, 0.8, 20), { pal: 'paper', tone: 'mid', name: "촛불", pos: [ox + xs[0], yT + 0.4, 0] });
    part(thenG, new THREE.ConeGeometry(0.1, 0.3, 16), { pal: 'blue', tone: 'mid', name: "불꽃", pos: [ox + xs[0], yT + 0.97, 0] });
    part(nowG, cyl(0.14, 0.3, 20), { pal: 'dark', tone: 'mid', name: "전등", pos: [ox + xs[0], yN + 0.15, 0] });
    part(nowG, new THREE.SphereGeometry(0.34, 24, 16), { pal: 'paper', tone: 'mid', name: "전등", pos: [ox + xs[0], yN + 0.6, 0] });
    // getting around: a wagon with big wheels; a car
    part(thenG, box(1.4, 0.4, 0.7, 0.03), { pal: 'base', tone: 'mid', name: "마차", pos: [ox + xs[1], yT + 0.6, 0] });
    for (const sx of [-0.5, 0.5]) part(thenG, cyl(0.32, 0.08, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "마차 바퀴", pos: [ox + xs[1] + sx, yT + 0.32, 0.4] });
    part(thenG, box(0.9, 0.08, 0.08, 0.02), { pal: 'dark', tone: 'mid', name: "말을 매는 막대", pos: [ox + xs[1] + 1.1, yT + 0.5, 0] });
    car(nowG, { len: 1.5, name: "자동차" }).position.set(ox + xs[1], yN, 0);
    // talking far away: a letter in an envelope; a phone
    part(thenG, box(0.9, 0.6, 0.04, 0.01), { pal: 'paper', tone: 'mid', name: "편지", pos: [ox + xs[2], yT + 0.32, 0], rot: [0, 0, 0] });
    part(thenG, new THREE.ConeGeometry(0.5, 0.25, 4).rotateZ(Math.PI).rotateY(Math.PI / 4), { pal: 'base', tone: 'lo', name: "편지", pos: [ox + xs[2], yT + 0.5, 0.03] });
    part(nowG, box(0.45, 0.85, 0.08, 0.06), { pal: 'ink', tone: 'mid', name: "전화", pos: [ox + xs[2], yN + 0.45, 0] });
    M.PAIRS4.forEach(([what], i) => mark(what, V(ox + xs[i], yT + 1.6, 0)));
    const lg = asm('link4', root, { title: "같은 필요", sub: "옛날에도 오늘날에도 사람들에게 필요했고, 방법만 바뀌었습니다" });
    const ar = part(lg, new THREE.ConeGeometry(0.2, 0.45, 20).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: "그때에서 지금까지" }); ar.userData.home = null;
    const st = stroke(lg, { r: 0.05, pal: 'red', name: "그때에서 지금까지" });
    ups.push(c => { const i = M.pair4(c), l = M.lift4(c), x = ox + xs[i]; setStroke(st, V(x + 0.95, yT + 0.3, 0.2), V(x + 0.95, yT + 0.3 - (yT - yN - 0.4) * l, 0.2)); ar.position.set(x + 0.95, yT + 0.2 - (yT - yN - 0.4) * l, 0.2); ar.visible = l > 0.02; });
  }

  // ---------- D2.His.9.K-2 clues from the past ----------
  {
    const ox = ST.clues, xs = [-3.3, -1.1, 1.1, 3.3];
    const tg = asm('table5', root, { title: "과거의 단서", sub: "아주 오래전을 알려 주는 것들" });
    part(tg, box(9.4, 0.15, 1.6, 0.03), { pal: 'board', tone: 'lo', name: "탁자", pos: [ox, -0.08, 0] });
    const cg = asm('clues5', root, { title: "네 가지 단서", sub: M.CLUES5.map(([k]) => k).join(', ') });
    part(cg, box(1.1, 0.85, 0.05, 0.02), { pal: 'paper', tone: 'mid', name: "옛 사진", pos: [ox + xs[0], 0.55, 0] });
    part(cg, box(0.8, 0.55, 0.06, 0.02), { pal: 'base', tone: 'lo', name: "옛 사진", pos: [ox + xs[0], 0.6, 0.03] });
    part(cg, box(0.85, 1.05, 0.03, 0.01), { pal: 'paper', tone: 'mid', name: "편지", pos: [ox + xs[1], 0.55, 0], rot: [0, 0, 0.08] });
    for (let k = 0; k < 5; k++) part(cg, box(0.6, 0.03, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: "편지", pos: [ox + xs[1] + 0.03 - k * 0.016, 0.85 - k * 0.15, 0.03], rot: [0, 0, 0.08] });
    part(cg, box(0.7, 0.3, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: "옛 장난감", pos: [ox + xs[2], 0.3, 0] });
    for (const sx of [-0.22, 0.22]) part(cg, cyl(0.11, 0.06, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "옛 장난감", pos: [ox + xs[2] + sx, 0.08, 0.22] });
    person(cg, { pal: 'blue', name: "조부모" }).position.set(ox + xs[3], 0, 0);
    M.CLUES5.forEach(([k], i) => mark(k, V(ox + xs[i], -0.55, 0.6)));
    const mg = asm('glass5', root, { title: "돋보기", sub: "잘 살펴보고 질문하세요" });
    const lens = new THREE.Group(); mg.add(lens);
    part(lens, new THREE.TorusGeometry(0.42, 0.06, 10, 40), { pal: 'red', tone: 'hi', name: "돋보기" });
    part(lens, cyl(0.05, 0.7, 10), { pal: 'red', tone: 'hi', name: "돋보기", pos: [0.5, -0.5, 0], rot: [0, 0, Math.PI / 4] });
    ups.push(c => { const i = M.clue5(c), p = M.look5(c), j = (i + 1) % xs.length, m = M.smooth(0.8, 1, p); lens.position.set(ox + xs[i] + (xs[j] - xs[i]) * (i === xs.length - 1 ? 0 : m), 1.0 + Math.sin(p * Math.PI * 2) * 0.1, 0.6); lens.visible = !(i === xs.length - 1 && p > 0.85); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
