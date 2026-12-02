// The figure: a map of North America's culture areas (../maps.js), then a paper diorama for each way of life, the ground
// in the xz plane. Colour code: red is what the page reads (the area named, the crop or animal a people lived by, the
// home and its builders' work); blue is water and the second thing (beans in the garden, the river and its salmon, a
// nation's capital today); the rest paper. Every number and place comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, pawn, house } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { areas: 0, woodlands: 50, plains: 80, southwest: 110, northwest: 140 };
const W = 32, CROP = [-130, -64, 24, 54];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const ground = (g, x, w, d, name) => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, today = 0;

  // ---------- cover and 3.5: the culture areas, one lit at a time; today, three nations' capitals ----------
  {
    const g = asm('namap', root, { title: "북아메리카", sub: "수백 개 원주민 부족의 고향" });
    const map = hexMap(g, 'na', { at: [ST.areas, 0, 0], width: W, crop: CROP });
    const ag = asm('area', root, { title: "문화권", sub: "땅 때문에 비슷한 삶의 방식을 가지게 된 부족들" });
    const A = new Map(map.tiles.map(t => [t.i, M.areaOf(t)]));
    const grey = map.layer(g, { where: t => A.get(t.i), pal: 'base', lift: 0.1, grow: 0, name: "문화권" });
    const red = map.layer(ag, { where: t => A.get(t.i), pal: 'red', lift: 0.45, grow: 0, name: "문화권" });
    const tg = asm('today', root, { title: "오늘날의 원주민 부족", sub: `미국이 인정한 부족 ${M.TRIBES}개` });
    const pins = M.CAPS.map(([n, , lo, la]) => { const p = map.pin(tg, lo, la, { pal: 'blue', s: 2.4, name: n }); p.children.forEach(loose); return p; });
    let last = '';
    ups.push((c, look) => {
      today = look.today ?? 0;
      const key = today > 0.5 ? '' : M.AREAS[M.areaAt(c)].key;
      if (key !== last) { last = key; grey.set(t => A.get(t.i) && A.get(t.i) !== key ? 1 : 0); red.set(t => A.get(t.i) === key ? 1 : 0); }
      pins.forEach((p, i) => { p.visible = today > 0.5; p.scale.setScalar(i === M.capAt(c) ? 1.4 : 1); });
      map.flush();
    });
    M.AREAS.forEach((a, i) => labels.push(mark(a.name, () => today > 0.5 ? null : map.P(...a.at, i === M.areaAt(now) ? 0.9 : 0.4), 'board')));
    M.CAPS.forEach(([n, , lo, la], i) => labels.push(mark(n, () => today > 0.5 ? map.P(lo, la, i === M.capAt(now) ? 1.8 : 1.3) : null, "vec blue")));
    labels.push(mark("태평양", () => map.P(-127, 37, 0.1)), mark("대서양", () => map.P(-68, 35, 0.1)));
  }

  // ---------- 3.1 Eastern Woodlands: a longhouse and a Three Sisters garden ----------
  {
    const X = ST.woodlands, g = asm('longhouse', root, { title: "하우데노사우니의 롱하우스", sub: "한 씨족의 여러 가족이 한 지붕 아래" });
    ground(g, X, 12, 8, "숲속 빈터");
    // the arched roof: a cylinder along the house, its lower half hidden in the walls
    const roof = new THREE.CylinderGeometry(1.1, 1.1, 5, 24).rotateZ(Math.PI / 2).scale(1, 0.85, 1);
    part(g, box(5, 0.8, 2.2, 0.05), { pal: 'paper', tone: 'mid', name: "롱하우스 벽(느릅나무 껍질)", pos: [X - 2.4, 0.4, -1.4] });
    part(g, roof, { pal: 'paper', tone: 'mid', name: "롱하우스 지붕(느릅나무 껍질)", pos: [X - 2.4, 0.8, -1.4], ex: [0, 0.6, 0] });
    for (const dx of [-2.52, 2.52]) part(g, box(0.06, 0.6, 0.5, 0.01), { pal: 'dark', tone: 'mid', name: "문", pos: [X - 2.4 + dx, 0.3, -1.4] });
    for (let i = 0; i < 4; i++) part(g, box(0.25, 0.08, 0.25, 0.01), { pal: 'dark', tone: 'mid', name: "연기 구멍", pos: [X - 4 + i * 1.07, 1.72, -1.4] });
    for (const [dx, dz] of [[-4.6, 1.2], [-3.9, 1.6], [-0.6, 0.8]]) pawn(g, { s: 2.2, name: "하우데노사우니 사람들" }).position.set(X + dx, 0, dz);
    for (const [dx, dz] of [[-5.5, -3.4], [-4.5, -3.6], [5.3, -3.4], [4.8, 3.3]]) part(g, new THREE.ConeGeometry(0.45, 1.6, 12), { pal: 'paper', tone: 'lo', name: "숲", pos: [X + dx, 0.8, dz] });
    const ss = asm('sisters', root, { title: "세 자매", sub: "함께 심은 옥수수, 콩, 호박" });
    const grow = [];
    for (let i = 0; i < 6; i++) {
      const mx = X + 1.2 + (i % 3) * 1.4, mz = -0.6 + Math.floor(i / 3) * 1.6;
      part(ss, new THREE.SphereGeometry(0.45, 16, 8, 0, 2 * Math.PI, 0, Math.PI / 2).scale(1, 0.4, 1), { pal: 'paper', tone: 'lo', name: "둔덕", pos: [mx, 0, mz] });
      const cornM = loose(part(ss, cyl(0.05, 1, 8), { pal: 'red', tone: 'hi', name: "옥수수", pos: [mx, 0, mz] }));
      const ear = loose(part(ss, new THREE.SphereGeometry(0.08, 10, 8).scale(1, 2.2, 1), { pal: 'red', tone: 'hi', name: "옥수수", pos: [mx + 0.08, 0, mz] }));
      const beans = Array.from({ length: 4 }, () => loose(part(ss, new THREE.TorusGeometry(0.08, 0.025, 6, 16), { pal: 'blue', tone: 'hi', name: "콩", rot: [Math.PI / 2, 0, 0] })));
      const sq = [0, 1, 2].map(k => loose(part(ss, new THREE.SphereGeometry(0.2, 14, 10).scale(1, 0.6, 1), { pal: 'paper', tone: 'mid', name: "호박" })));
      grow.push(c => {
        const h = 1.8 * M.corn(c), b = M.beans(c), s = M.squash(c);
        cornM.scale.y = Math.max(h, 0.001); cornM.position.y = h / 2; cornM.visible = h > 0.02;
        ear.position.y = h * 0.6; ear.visible = h > 1.2;
        beans.forEach((r, k) => { const y = (k + 1) / 5 * h * b; r.position.set(mx, y, mz); r.visible = b > (k + 1) / 5 && h > 0.05; });
        sq.forEach((m, k) => { const a = k * 2.1 + i; m.position.set(mx + 0.55 * s * Math.cos(a), 0.1, mz + 0.55 * s * Math.sin(a)); m.scale.setScalar(Math.max(s, 0.001)); m.visible = s > 0.02; });
      });
    }
    ups.push(c => grow.forEach(f => f(c)));
    labels.push(mark('longhouse', () => V(X - 2.4, 2.6, -1.4)), mark('corn', () => V(X + 1.2, 2.2, -0.6), "vec red"), mark('beans', () => M.beans(now) > 0.3 ? V(X + 2.6, 1.2, -0.6) : null, "vec blue"),
      mark('squash', () => M.squash(now) > 0.3 ? V(X + 4.3, 0.4, 1.4) : null));
  }

  // ---------- 3.2 Great Plains: tipis, and a bison herd crossing the grass ----------
  {
    const X = ST.plains, g = asm('camp', root, { title: "라코타의 야영지", sub: "접어서 옮길 수 있는 티피" });
    ground(g, X, 13, 8, "초원");
    for (const [dx, dz, s] of [[-4.5, -1.8, 1], [-3, -2.6, 0.85], [-4.2, -0.2, 0.8]]) {
      part(g, new THREE.ConeGeometry(0.8 * s, 2 * s, 20, 1, true), { pal: 'paper', tone: 'mid', name: "티피(들소 가죽)", pos: [X + dx, s, dz] });
      for (let k = 0; k < 5; k++) { const a = k * 2 * Math.PI / 5; part(g, cyl(0.02, 0.7 * s, 6), { pal: 'dark', tone: 'mid', name: "티피 기둥", pos: [X + dx + 0.08 * Math.cos(a), 2.15 * s, dz + 0.08 * Math.sin(a)], rot: [0.3 * Math.sin(a), 0, -0.3 * Math.cos(a)] }); }
    }
    const bg = asm('bison', root, { title: "들소 떼", sub: "음식, 옷, 집, 도구" });
    const herd = Array.from({ length: M.HERD }, (_, i) => {
      const b = new THREE.Group(); bg.add(b);
      loose(part(b, box(0.9, 0.5, 0.42, 0.12), { pal: 'red', tone: 'mid', name: "들소", pos: [0, 0.55, 0] }));
      loose(part(b, box(0.42, 0.62, 0.46, 0.12), { pal: 'red', tone: 'mid', name: "들소", pos: [0.32, 0.68, 0] }));
      loose(part(b, box(0.22, 0.3, 0.26, 0.06), { pal: 'red', tone: 'mid', name: "들소", pos: [0.62, 0.5, 0] }));
      for (const [lx, lz] of [[-0.3, -0.12], [-0.3, 0.12], [0.25, -0.12], [0.25, 0.12]]) loose(part(b, cyl(0.05, 0.36, 6), { pal: 'dark', tone: 'mid', name: "들소", pos: [lx, 0.18, lz] }));
      b.userData.o = [(i % 3) * 1.1 + (i * 0.37 % 0.5), -0.6 + Math.floor(i / 3) * 1.1]; b.scale.setScalar(0.9 + 0.1 * (i % 2));
      return b;
    });
    const rider = asm('rider', root, { title: "말을 탄 사람", sub: "말이 스페인 식민지에서 북쪽으로 왔습니다" });
    const hr = new THREE.Group(); rider.add(hr);
    loose(part(hr, box(0.8, 0.4, 0.3, 0.1), { pal: 'paper', tone: 'mid', name: "말", pos: [0, 0.7, 0] }));
    loose(part(hr, box(0.2, 0.45, 0.2, 0.06), { pal: 'paper', tone: 'mid', name: "말", pos: [0.45, 0.95, 0] }));
    for (const [lx, lz] of [[-0.3, -0.1], [-0.3, 0.1], [0.3, -0.1], [0.3, 0.1]]) loose(part(hr, cyl(0.04, 0.5, 6), { pal: 'paper', tone: 'mid', name: "말", pos: [lx, 0.25, lz] }));
    pawn(hr, { pal: 'blue', s: 2, name: "탑승객" }).position.set(0, 0.9, 0);
    ups.push(c => {
      const u = M.herd(c), dir = Math.sin(2 * Math.PI * M.U(c)) >= 0 ? 0 : Math.PI;
      herd.forEach((b, i) => { b.position.set(X - 2.2 + 5.2 * u + b.userData.o[0], 0, 1.6 + b.userData.o[1] + 0.08 * Math.sin(9 * u + i)); b.rotation.y = dir; });
      hr.position.set(X - 3.6 + 5.2 * u, 0, 3.2); hr.rotation.y = dir;
    });
    labels.push(mark('tipis', () => V(X - 4, 2.8, -1.8)), mark('bison', () => V(X - 1 + 5.2 * M.herd(now), 1.8, 1.0), "vec red"));
  }

  // ---------- 3.3 Southwest: a pueblo of stepped adobe stories, and a Diné hogan ----------
  let ladderTop = [];
  {
    const X = ST.southwest, g = asm('pueblo', root, { title: "푸에블로", sub: "층층이 쌓은 어도비 집" });
    ground(g, X, 12, 8, "사막");
    const w = 5, d = 3, h = 0.9;
    for (let k = 0; k < M.STORIES; k++) part(g, box(w - k * 1.4, h, d - k * 0.7, 0.04), { pal: 'red', tone: 'mid', name: `${k + 1}층(어도비)`, pos: [X - 1.4 + k * 0.7, h * (k + 0.5), -1.2 - k * 0.35], ex: [0, 0.3 * k, 0] });
    for (let k = 0; k < M.STORIES; k++) for (let j = 0; j < 3 - k; j++) part(g, box(0.3, 0.45, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "출입구", pos: [X - 2.9 + k * 0.7 + j * 1.3 + 0.6, h * k + 0.3, -1.2 - k * 0.35 + (d - k * 0.7) / 2 + 0.02] });
    // a ladder up each story's front edge
    const lad = (x, z, y0) => { const lg = new THREE.Group(); lg.position.set(x, y0, z); g.add(lg); for (const dx of [-0.15, 0.15]) part(lg, cyl(0.025, 1.4, 6), { pal: 'dark', tone: 'mid', name: "사다리", pos: [dx, 0.7, 0], rot: [-0.2, 0, 0] }); for (let r = 0; r < 4; r++) part(lg, cyl(0.02, 0.3, 6), { pal: 'dark', tone: 'mid', name: "사다리", pos: [0, 0.25 + r * 0.32, -0.05 * r], rot: [0, 0, Math.PI / 2] }); };
    ladderTop = Array.from({ length: M.STORIES }, (_, k) => [X + 0.4 - 0.5 * k, -1.2 - k * 0.35 + (d - k * 0.7) / 2 + 0.2, h * k]);
    ladderTop.forEach(([x, z, y]) => lad(x, z, y));
    const cl = asm('climber', root, { title: "지붕으로 올라가기", sub: "지붕은 방이자 일하는 공간이기도 했습니다" });
    const p = pawn(cl, { pal: 'blue', s: 2.2, name: "푸에블로 사람" }); p.children.forEach(loose);
    for (let i = 0; i < 6; i++) part(g, box(4.6, 0.05, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "옥수수밭", pos: [X + 0.2, 0.03, 1.6 + i * 0.45] });
    const hg = asm('hogan', root, { title: "디네(나바호)의 호건", sub: "통나무와 흙으로 지은 둥근 집, 문은 동쪽" });
    part(hg, cyl(0.9, 0.7, 8), { pal: 'paper', tone: 'mid', name: "호건", pos: [X + 4.2, 0.35, -1.5] });
    part(hg, new THREE.ConeGeometry(1.0, 0.6, 8), { pal: 'paper', tone: 'mid', name: "호건 지붕", pos: [X + 4.2, 1.0, -1.5], ex: [0, 0.4, 0] });
    part(hg, box(0.05, 0.45, 0.35, 0.01), { pal: 'dark', tone: 'mid', name: "문(동쪽을 향함)", pos: [X + 5.1, 0.25, -1.5] });
    ups.push(c => {
      const s = M.climb(c), k = Math.min(M.STORIES - 1, Math.floor(s)), f = s - k, [x, z, y] = ladderTop[k];
      p.position.set(x, y + h * f, z + 0.15 - 0.3 * f);
    });
    labels.push(mark('pueblo', () => V(X - 1.4, 3.4, -1.2)), mark('ladder', () => V(ladderTop[0][0] + 0.6, 0.9, ladderTop[0][1])), mark('hogan', () => V(X + 4.2, 1.8, -1.5)), mark('corn', () => V(X + 2.8, 0.3, 4.2)));
  }

  // ---------- 3.4 Northwest Coast: a plank house, a totem pole, salmon running upriver, a cedar canoe ----------
  {
    const X = ST.northwest, g = asm('plankhouse', root, { title: "삼나무 판자집", sub: "여러 가족이 살 만큼 큼" });
    ground(g, X, 13, 8, "해안");
    const hs = house(g, { w: 3.6, d: 2.6, h: 1.1, name: "판자집(삼나무)", roof: 'paper' }); hs.position.set(X - 2.6, 0, -2);
    for (let i = 0; i < 8; i++) part(g, box(0.02, 1.05, 0.04, 0.005), { pal: 'dark', tone: 'lo', name: "삼나무 판자", pos: [X - 4.2 + i * 0.45, 0.55, -0.69] });
    const tp = asm('totem', root, { title: "토템 기둥", sub: "한 가족의 역사를 들려주려고 새김" });
    for (let k = 0; k < 5; k++) part(tp, cyl(0.3 - k * 0.02, 0.6, 16), { pal: 'red', tone: 'mid', name: "토템 기둥", pos: [X + 0.2, 0.3 + k * 0.62, -1.8] });
    part(tp, box(1.6, 0.1, 0.3, 0.02), { pal: 'red', tone: 'mid', name: "토템 기둥(날개)", pos: [X + 0.2, 3.0, -1.8] });
    const rv = asm('salmon', root, { title: "연어의 회귀", sub: "해마다 연어는 알을 낳으러 강을 거슬러 올라갑니다" });
    part(rv, box(13, 0.04, 1.4, 0.02), { pal: 'blue', tone: 'lo', name: "강", pos: [X, 0.02, 1.8] });
    const fish = Array.from({ length: M.SALMON }, () => loose(part(rv, new THREE.SphereGeometry(1, 12, 8).scale(0.32, 0.1, 0.1), { pal: 'blue', tone: 'hi', name: "연어" })));
    const cn = asm('canoe', root, { title: "삼나무 카누", sub: "커다란 나무 한 그루를 깎아 만듦" });
    const boat = new THREE.Group(); cn.add(boat);
    loose(part(boat, new THREE.SphereGeometry(1, 24, 10, 0, 2 * Math.PI, Math.PI / 2, Math.PI / 2).scale(1.2, 0.25, 0.25), { pal: 'paper', tone: 'mid', name: "카누", pos: [0, 0.22, 0] }));
    for (const dx of [-0.5, 0, 0.5]) pawn(boat, { s: 1.6, name: "노 젓는 사람들" }).position.set(dx, 0.1, 0);
    ups.push(c => {
      fish.forEach((m, i) => { const u = M.salmon(c, i); m.position.set(X + 6 - 12 * u, 0.12 + 0.25 * Math.max(0, Math.sin(Math.PI * (u * 12 % 1))), 1.5 + 0.5 * ((i * 0.37) % 1)); });
      boat.position.set(X - 4 + 6 * M.canoe(c), 0, 2.0);
    });
    labels.push(mark("판자집", () => V(X - 2.6, 2.6, -2)), mark("토템 기둥", () => V(X + 0.2, 3.6, -1.8), "vec red"), mark('salmon', () => V(X + 4.5, 0.6, 1.3), "vec blue"));
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
