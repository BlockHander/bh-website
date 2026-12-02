// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Land is paper slabs seen in cross-section where what happens underground matters (a soil, an aquifer, a seam);
// herds, insects, fish and trees are many small paper solids; graphs stand on the calculus kit's graph paper.
// Colour code: red is what the page is about, usually what is lost or overused (the cows past the best number,
// eroding soil, leached nitrate, water lost from irrigation, resistant insects, manure runoff, the catch, the ore,
// salt water, the carbon footprint, the harvest, runoff, aphids, farm waste, the trees selected for cutting);
// blue is water and the second quantity (rain, streams, fresh groundwater, biocapacity, regrowth, infiltration,
// ladybugs, wild fish).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, rod, setRod, putAt, bars, region } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { commons: 0, clear: 30, green: 60, till: 90, irrig: 120, pests: 150, cafo: 180, graze: 210, fish: 240, mine: 270,
  urban: 300, foot: 330, yield: 360, runoff: 390, ipm: 420, terrace: 450, aqua: 480, forest: 510 };

const TAU = 2 * Math.PI, { frac, smooth } = M;
let seed = 1970;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), QY = new THREE.Quaternion(), UP = V(0, 1, 0), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// wandering that closes on itself: integer harmonics of the run
const wob = (t, a, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + 2.1 * a);
const yaw = a => QY.setFromAxisAngle(UP, a);

// many copies of one small solid: put(x, y, z, s, q, sy) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3 || sy < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// several swarms drawn as one thing (a cow is legs, body and head)
const group = (...ss) => ({ begin() { ss.forEach(s => s.begin()); }, put(...a) { ss.forEach(s => s.put(...a)); }, end() { ss.forEach(s => s.end()); } });
// cattle: legs, body and head, facing +x before turning
const LEGS = box(0.3, 0.12, 0.13, 0.02).translate(0, 0.06, 0), BODY = box(0.42, 0.2, 0.2, 0.05).translate(0, 0.21, 0), HEAD = box(0.15, 0.14, 0.13, 0.03).translate(0.27, 0.3, 0);
const cattle = (parent, n, { pal = 'paper', name, o, r }) => group(swarm(parent, LEGS, n, { pal: 'dark', tone: 'lo', name, o, r }), swarm(parent, BODY, n, { pal, tone: 'mid', name, o, r }), swarm(parent, HEAD, n, { pal, tone: 'mid', name, o, r }));
// trees: trunk and crown, standing on y
const TRUNK = cyl(0.05, 0.5, 8).translate(0, 0.25, 0), CROWN = new THREE.ConeGeometry(0.3, 0.9, 14).translate(0, 0.85, 0);
const trees = (parent, n, { pal = 'paper', name = "나무", o, r }) => group(swarm(parent, TRUNK, n, { pal: 'dark', tone: 'lo', name, o, r }), swarm(parent, CROWN, n, { pal, tone: 'mid', name, o, r }));
// people as pawns
const PAWN = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14).translate(0, 0.22, 0), PHEAD = new THREE.SphereGeometry(0.13, 16, 12).translate(0, 0.56, 0);
const DROP = new THREE.SphereGeometry(0.06, 10, 8), GRAIN = new THREE.SphereGeometry(0.07, 10, 8), TUFT = new THREE.ConeGeometry(0.07, 0.4, 6).translate(0, 0.2, 0);
const BUG = new THREE.SphereGeometry(0.08, 12, 8).scale(1.4, 0.7, 1), FISHG = new THREE.SphereGeometry(0.1, 12, 8).scale(2.2, 0.8, 0.7);
const SEED = new THREE.ConeGeometry(0.14, 0.5, 10).translate(0, 0.25, 0);
// a solid that stays where it is built, and one placed every frame
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, opacity, ex } = {}) =>
  part(parent, box(w, h, d, 0.03), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// a dashed horizontal line on board B at height y, from x a to b
const dashH = (B, y, a, b, step) => { const s = []; for (let x = a; x < b; x += step) s.push(...B.P(x, y, 0.01).toArray(), ...B.P(Math.min(x + step / 2, b), y, 0.01).toArray()); return s; };
const dashV = (B, x, a, b, step) => { const s = []; for (let y = a; y < b; y += step) s.push(...B.P(x, y, 0.01).toArray(), ...B.P(x, Math.min(y + step / 2, b), 0.01).toArray()); return s; };
// scattered points in a rectangle [x0, x1] × [z0, z1], fixed at build
const scatter = (n, x0, x1, z0, z1) => Array.from({ length: n }, () => [x0 + (x1 - x0) * rand(), z0 + (z1 - z0) * rand()]);
const pct = x => `${Math.round(100 * x)}%`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 5.1 the commons: a shared pasture, its herd, and the milk the whole pasture gives ----------
  {
    const x0 = ST.commons, C = V(x0 - 3.4, -2.4, 0.4), R = 3, H = M.HERD;
    const pg = asm('pasture', root, { title: "공유지", sub: `목초지 하나, 목동 ${H.herders}명에게 열려 있음` });
    part(pg, cyl(R, 0.2, 64), { pal: 'base', tone: 'lo', pos: [C.x, C.y - 0.1, C.z], name: "목초지" });
    const gg = asm('grass', root, { title: "풀", sub: "소 떼가 커지면 풀이 자라는 것보다 빨리 먹힙니다" });
    const grass = swarm(gg, TUFT, 110, { pal: 'paper', tone: 'lo', name: "풀", o: C.toArray(), r: 3.4 });
    const tufts = Array.from({ length: 110 }, (_, k) => { const r = R * 0.95 * Math.sqrt((k + 0.5) / 110), a = k * 2.39996 + 0.4; return [C.x + r * Math.cos(a), C.z + r * Math.sin(a)]; });
    const cg = asm('herd', root, { title: "소 떼", sub: `처음 ${M.BEST}마리: 목초지가 줄 수 있는 가장 많은 우유` });
    const xg = asm('extra', root, { title: "최적 마릿수를 넘은 소", sub: "소마다 주인에게는 이익이 되고 다른 목동들에게는 손해를 줍니다" });
    const herdA = cattle(cg, M.BEST, { name: "소", o: C.toArray(), r: 3.2 }), herdB = cattle(xg, H.max - M.BEST, { pal: 'red', name: "추가된 소", o: C.toArray(), r: 3.2 });
    const spots = Array.from({ length: H.max }, (_, k) => { const r = 2.55 * Math.sqrt((k + 0.6) / H.max), a = k * 2.39996; return { x: C.x + r * Math.cos(a), z: C.z + r * Math.sin(a), yaw: rand() * TAU, ph: rand() * TAU }; });
    const hg = asm('herders', root, { title: "다섯 목동", sub: "각자 혼자서 몇 마리를 방목할지 정합니다" });
    const people = group(swarm(hg, PAWN, H.herders, { pal: 'paper', tone: 'mid', name: "목동", o: C.toArray(), r: 3.6 }), swarm(hg, PHEAD, H.herders, { pal: 'paper', tone: 'mid', name: "목동", o: C.toArray(), r: 3.6 }));
    people.begin(); for (let k = 0; k < H.herders; k++) { const a = TAU * k / H.herders + 0.9; people.put(C.x + (R + 0.35) * Math.cos(a), C.y, C.z + (R + 0.35) * Math.sin(a)); } people.end();
    const B = graphBoard(root, { at: [x0 + 1.6, -3.2, 0], x: [0, H.max], y: [0, 1000], unit: [0.16, 0.0058], grid: [5, 100], ticks: [10, 200] });
    const mg = asm('milk', root, { title: "목초지 전체의 우유", sub: `소 n마리 × 각 ${H.v0}(1 − n/${H.max}) L` });
    curve(B, mg, M.total, 0, H.max, { r: 0.035 });
    const now = mover(mg, new THREE.SphereGeometry(0.12, 20, 14), { pal: 'red', tone: 'hi', name: "이 소 떼" });
    lines(root, dashV(B, M.BEST, 0, M.total(M.BEST), 25), COLOR.axis);
    labels.push(...B.tickLabels({ xName: "목초지의 소", yName: "우유, 전체 소 (L/일)" }),
      mark(`최대 우유: 소 ${M.BEST}마리`, () => B.P(M.BEST, M.total(M.BEST)).add(V(0, 0.4, 0)), 'tick'),
      mark("공유지", () => V(C.x, C.y + 0.6, C.z - R - 0.3), 'board'));
    ups.push(s => {
      const n = M.cows(s.c), h = Math.max(M.perCow(n) / H.v0, 0.05), t = s.c / H.run;
      grass.begin(); tufts.forEach(([x, z]) => grass.put(x, C.y, z, 1, Q0, h)); grass.end();
      herdA.begin(); herdB.begin();
      spots.forEach((p, k) => { if (k >= n) return; (k < M.BEST ? herdA : herdB).put(p.x + 0.08 * wob(t, p.ph, 1, 2), C.y, p.z + 0.08 * wob(t, p.ph + 1, 2, 3), 1, yaw(p.yaw + 0.3 * wob(t, p.ph, 1, 3))); });
      herdA.end(); herdB.end();
      putAt(B, now, n, M.total(n), 0.08);
    });
  }

  // ---------- 5.2 clearcutting: a forested hillside, a block cut, rain washing its soil into the stream ----------
  {
    const x0 = ST.clear, a = 0.22, y0 = -1.4, ca = Math.cos(a), sa = Math.sin(a);
    const S = (x, z, out = V()) => out.set(x0 + x, y0 + 0.15 * ca - z * sa, 0.15 * sa + z * ca);
    const hill = asm('hill', root, { title: "산비탈", sub: "뿌리가 토양을 붙잡고 임관이 그늘을 드리웁니다" });
    part(hill, box(9.6, 0.3, 6.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0, y0, 0], rot: [a, 0, 0], name: "산비탈" });
    const sg = asm('stream', root, { title: "하천", sub: "비탈 아래: 씻겨 내려온 것이 여기서 끝납니다" });
    const sp = S(0, 3.75); part(sg, box(10, 0.14, 0.7, 0.04), { pal: 'blue', tone: 'mid', pos: [sp.x, sp.y - 0.3, sp.z], name: "하천" });
    const cols = M.CLEAR.cols, rows = M.CLEAR.rows, at = (i, j) => [-4 + i + 0.18 * (rand() - 0.5), -2.6 + 1.15 * j + 0.18 * (rand() - 0.5)];
    const fg = asm('forest', root, { title: "서 있는 숲", sub: "뿌리가 토양을 붙잡고 임관이 땅과 하천에 그늘을 드리웁니다" });
    const cg = asm('cut', root, { title: "개벌지", sub: "구획 안의 나무를 모두 한꺼번에 벱니다" });
    const stand = trees(fg, M.N_TREES - M.N_CUT, { name: "나무", o: [x0, y0, 0], r: 6 }), felled = trees(cg, M.N_CUT, { name: "벤 나무", o: [x0, y0, 0], r: 6 });
    const cutAt = [];
    stand.begin();
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const [x, z] = at(i, j), p = S(x, z);
      if (M.isCut(i)) { cutAt.push(p.clone()); part(cg, cyl(0.06, 0.12, 8), { pal: 'dark', tone: 'lo', pos: [p.x, p.y + 0.06, p.z], name: "그루터기" }); } else stand.put(p.x, p.y, p.z, 1);
    }
    stand.end();
    const rg = asm('rain', root, { title: "비", sub: "맨땅에서는 스며들지 않고 유출됩니다" });
    const rain = swarm(rg, DROP, 70, { pal: 'blue', tone: 'mid', name: "빗방울", o: [x0, 1, 0], r: 6 }), drops = scatter(70, -4.6, 4.6, -2.9, 2.9);
    const eg = asm('erosion', root, { title: "침식되는 토양", sub: "개간된 구획에서 하천으로 씻겨 갑니다" });
    const soil = swarm(eg, GRAIN, 40, { pal: 'red', tone: 'hi', name: "토양", o: [x0, y0, 2], r: 6 }), grains = scatter(40, -1.4, 1.4, -2.6, 2.2);
    const p = V();
    labels.push(mark('clearcut', () => S(0, -3.4).add(V(0, 1.6, 0)), 'board'), mark('forest', () => S(-3.2, -3.4).add(V(0, 1.6, 0)), 'board'),
      mark('stream', () => S(4.4, 3.75).add(V(0, -0.1, 0.4))));
    ups.push(s => {
      const st = M.clearAt(s.c), k = M.cutSize(st), t = s.c / M.CLEAR.run;
      felled.begin(); cutAt.forEach(q => felled.put(q.x, q.y, q.z, k)); felled.end();
      rain.begin(); drops.forEach(([x, z], j) => { const v = frac(12 * t + j * 0.37); S(x, z, p); rain.put(p.x, p.y + 4 * (1 - v), p.z, st.rain * Math.min(1, (1 - v) * 8)); }); rain.end();
      soil.begin(); grains.forEach(([x, z], j) => {
        const v = frac(6 * t + j / 40), down = Math.min(1, v * 1.5), along = Math.max(0, v * 1.5 - 1) / 0.5;
        S(x + along * 2.5, z + (3.75 - z) * down, p); soil.put(p.x, p.y + 0.08 - (down >= 1 ? 0.22 : 0), p.z, st.rain * (1 - along));
      }); soil.end();
    });
  }

  // ---------- 5.3 the Green Revolution: world cereal yield, and a stand of grain whose heads grow with it ----------
  {
    const x0 = ST.green, Y = M.YIELD, top = Y[Y.length - 1][1];
    const B = graphBoard(root, { at: [x0 - 6.4 - 1960 * 0.11, -3.2, 0], x: [1960, 2020], y: [0, 5], unit: [0.11, 1.1], grid: [10, 1], ticks: [20, 1] });
    const yg = asm('cereal', root, { title: "세계 곡물 수확량", sub: `${Y[0][0]}에 약 ${Y[0][1].toFixed(1)} t/ha, ${Y[Y.length - 1][0]}에 ${top.toFixed(1)} t/ha` });
    const lc = liveCurve(B, yg, { pal: 'ink', r: 0.04, name: "수확량" });
    const head = mover(yg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "현재" });
    const pts = Y.map(([yr, v]) => { const d = mover(yg, new THREE.SphereGeometry(0.07, 14, 10), { pal: 'dark', tone: 'mid', name: `${yr}` }); putAt(B, d, yr, v, 0.05); return d; });
    const F = V(x0 + 3.6, -3.1, 0);
    const field = asm('field', root, { title: "밀밭", sub: "이삭을 수확량에 비례해 그렸습니다" });
    part(field, box(4.4, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: [F.x, F.y - 0.15, F.z], name: "전기장" });
    const stalks = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
      const x = F.x - 1.7 + 0.85 * i, z = F.z - 1.1 + 0.73 * j;
      part(field, cyl(0.025, 1.6, 8), { pal: 'dark', tone: 'lo', pos: [x, F.y + 0.8, z], name: "줄기" });
      stalks.push(V(x, F.y + 1.6, z));
    }
    const hg = asm('heads', root, { title: "낟알", sub: "다수확 품종은 식물의 더 많은 부분을 낟알에 씁니다" });
    const heads = swarm(hg, new THREE.SphereGeometry(0.1, 14, 10).scale(1, 2.5, 1).translate(0, 0.25, 0), 20, { pal: 'paper', tone: 'mid', name: "이삭", o: F.toArray(), r: 4 });
    const ig = asm('inputs', root, { title: "입력", sub: "관개, 합성 비료, 농약, 기계, 그리고 그것을 움직이는 연료" });
    const IN = [['irrigation', 'blue', -1.5], ['fertilizer', 'red', -0.5], ['pesticide', 'dark', 0.5], ["기계, 연료", 'dark', 1.5]];
    IN.forEach(([nm, pal, dx], i) => { const a = arrow(ig, pal, { r: 0.035, head: 0.22, headR: 0.1, name: nm }); setArrow(a, V(F.x + dx, F.y + 4.6, F.z + 0.6), V(0, -1.4, 0)); labels.push(mark(nm, () => V(F.x + dx, F.y + 4.95 + 0.4 * i, F.z + 0.6), 'tick')); });
    labels.push(...B.tickLabels({ xName: 'year', yName: 't/ha' }));
    ups.push(s => {
      const yr = Math.max(M.grYear(s.c), Y[0][0] + 0.2), v = M.yieldAt(yr);
      lc.set(M.yieldAt, Y[0][0], yr); putAt(B, head, yr, v, 0.08);
      pts.forEach((d, i) => { d.visible = Y[i][0] <= yr + 1e-6; });
      heads.begin(); stalks.forEach(q => heads.put(q.x, q.y - 0.05, q.z, 1, Q0, v / top)); heads.end();
    });
  }

  // ---------- 5.4 tilled against untilled ground: soil washed off, fertilizer nitrogen taken up or leached ----------
  {
    const x0 = ST.till, top = -0.2;
    const gw = asm('groundwater', root, { title: "지하수", sub: "스며든 질산염이 닿는 곳" });
    slab(gw, 10, 0.4, 3, [x0, -2.5, 0], { pal: 'blue', tone: 'lo', opacity: 0.45, name: "지하수" });
    const ditch = asm('ditch', root, { title: "도랑", sub: "유출수가 흙과 영양염류를 하천으로 실어 나릅니다" });
    slab(ditch, 10, 0.16, 0.5, [x0, -0.95, 1.85], { pal: 'blue', tone: 'mid', name: "도랑" });
    const crops = [];
    [['tilled', -2.6, "경운한 밭", "갈아서 맨땅이 됨: 토양이 풀어지고 드러나 있음"], ['notill', 2.6, "무경운 밭", "지난해의 잔재를 지표면에 남겨 둠"]].forEach(([key, dx, title, sub]) => {
      const g = asm(key, root, { title, sub });
      slab(g, 4.4, 1.6, 3, [x0 + dx, -1.5, 0], { pal: 'paper', tone: 'lo', name: "하층토" });
      slab(g, 4.4, 0.4, 3, [x0 + dx, top - 0.2, 0], { pal: 'base', tone: 'mid', name: "표토" });
      if (key === 'tilled') for (let r = 0; r < 5; r++) part(g, cyl(0.13, 4.3, 12).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', pos: [x0 + dx, top, -1.1 + 0.55 * r], name: "이랑" });
      else for (const [x, z] of scatter(40, -2, 2, -1.3, 1.3)) part(g, box(0.28, 0.03, 0.06, 0.01), { pal: 'dark', tone: 'lo', pos: [x0 + dx + x, top + 0.02, z], rot: [0, rand() * 3, 0], name: "작물 잔재" });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const p = [x0 + dx - 1.5 + i, top, -0.55 + 1.1 * j]; part(g, SEED, { pal: 'paper', tone: 'mid', pos: p, name: "작물" }); crops.push(V(...p)); }
    });
    const rg = asm('rain2', root, { title: "비", sub: "두 밭에 똑같이 내립니다" });
    const rain = swarm(rg, DROP, 60, { pal: 'blue', tone: 'mid', name: "빗방울", o: [x0, 1, 0], r: 6 }), drops = scatter(60, -4.8, 4.8, -1.4, 1.4);
    const eg = asm('soilloss', root, { title: "씻겨 나간 표토", sub: "맨땅으로 갈아 놓은 밭에서 훨씬 많음" });
    const soil = swarm(eg, GRAIN, 30, { pal: 'red', tone: 'hi', name: "토양", o: [x0, 0, 1], r: 6 });
    const grains = [...scatter(27, -4.6, -0.6, -1.3, 1.3), ...scatter(3, 0.6, 4.6, -1.3, 1.3)];
    const ng = asm('nitrate', root, { title: "비료 질소", sub: `헥타르당 ${M.FERT.applied} kg: 약 절반은 작물로, 나머지는 씻겨 가거나 스며들어 사라짐` });
    const intoCrop = swarm(ng, GRAIN, 16, { pal: 'ink', tone: 'hi', name: "흡수된 질소", o: [x0, -1, 0], r: 6 });
    const lost = swarm(ng, GRAIN, 16, { pal: 'red', tone: 'hi', name: "스며든 질산염", o: [x0, -1, 0], r: 6 });
    const N = 16, nUp = Math.round(N * M.FERT.uptake);
    labels.push(mark('tilled', () => V(x0 - 2.6, 1.2, -1.5), 'board'), mark('no-till', () => V(x0 + 2.6, 1.2, -1.5), 'board'),
      mark('groundwater', () => V(x0 + 5.2, -2.5, 1.6), 'tick'), mark('ditch', () => V(x0 + 5.3, -1.3, 2.2), 'tick'));
    ups.push(s => {
      const t = s.c / M.FERT.run;
      rain.begin(); drops.forEach(([x, z], j) => { const v = frac(2 * t + j * 0.37); rain.put(x0 + x, top + 3.2 * (1 - v), z, Math.min(1, (1 - v) * 8)); }); rain.end();
      soil.begin(); grains.forEach(([x, z], j) => {
        const v = frac(t + j / 9), down = Math.min(1, v * 1.4), dz = 1.85 - z;
        soil.put(x0 + x + 0.4 * Math.max(0, v * 1.4 - 1), down < 1 ? top + 0.08 : top - 0.68, z + dz * down, ends(v, 0.1));
      }); soil.end();
      intoCrop.begin(); lost.begin();
      for (let j = 0; j < N; j++) {
        const v = frac(t + j / N), c = crops[j % crops.length];
        if (j % 2 === 0 && j / 2 < nUp) intoCrop.put(c.x + 0.3 * (1 - v), top + 0.05 + 0.45 * smooth(0.3, 1, v), c.z, ends(v, 0.15));
        else lost.put(c.x + 0.3, top - 0.1 - 2.2 * v, c.z + 0.3, ends(v, 0.15));
      }
      intoCrop.end(); lost.end();
    });
  }

  // ---------- 5.5 irrigation: four methods side by side, each drop to the roots (blue) or lost (red) ----------
  {
    const x0 = ST.irrig, top = -1.2;
    M.IRRIG.forEach((m, k) => {
      const cx = x0 - 4.8 + 3.2 * k, g = asm(m.key, root, { title: `${m.name} 관개`, sub: `${m.how}: 증발과 유출로 약 ${pct(m.lost)} 손실` });
      slab(g, 2.6, 0.6, 3.4, [cx, top - 0.3, 0], { pal: 'base', tone: 'lo', name: "전기장" });
      const plants = [];
      for (const x of [-0.8, 0, 0.8]) for (const z of [-1.2, -0.4, 0.4, 1.2]) { part(g, SEED, { pal: 'paper', tone: 'mid', pos: [cx + x, top, z], name: "작물" }); plants.push([x, z]); }
      if (m.key === 'furrow') for (const x of [-0.4, 0.4]) slab(g, 0.2, 0.05, 3.3, [cx + x, top + 0.02, 0], { pal: 'blue', tone: 'mid', name: "고랑의 물" });
      if (m.key === 'flood') slab(g, 2.55, 0.06, 3.35, [cx, top + 0.04, 0], { pal: 'blue', tone: 'lo', opacity: 0.45, name: "범람한 물" });
      if (m.key === 'spray') { part(g, cyl(0.04, 2.6, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: [cx, top + 1.3, 0], name: "살포관" }); for (const x of [-1.1, 1.1]) part(g, cyl(0.03, 1.3, 8), { pal: 'dark', tone: 'lo', pos: [cx + x, top + 0.65, 0], name: "기둥" }); }
      if (m.key === 'drip') for (const x of [-0.8, 0, 0.8]) part(g, cyl(0.025, 3.3, 8).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [cx + x + 0.12, top + 0.03, 0], name: "점적 호스" });
      // the bar behind: water that reaches the roots, and on top what is lost
      const H = 2.6;
      slab(g, 0.5, H * (1 - m.lost), 0.5, [cx, top + H * (1 - m.lost) / 2, -2.3], { pal: 'blue', tone: 'mid', name: "뿌리에 닿는 양" });
      slab(g, 0.5, H * m.lost, 0.5, [cx, top + H * (1 - m.lost) + H * m.lost / 2, -2.3], { pal: 'red', tone: 'mid', name: "잃음" });
      labels.push(mark(`${m.name}<br>${pct(m.lost)} 손실`, () => V(cx, top + H + 0.6, -2.3), 'board'));
      const toRoots = swarm(g, DROP, M.IRR.drops, { pal: 'blue', tone: 'hi', name: "뿌리에 가는 물", o: [cx, top, 0], r: 3 });
      const away = swarm(g, DROP, M.IRR.drops, { pal: 'red', tone: 'hi', name: "손실된 물", o: [cx, top, 0], r: 3 });
      const nLost = M.lostDrops(m), p = V(), q = V();
      ups.push(s => {
        toRoots.begin(); away.begin();
        for (let j = 0; j < M.IRR.drops; j++) {
          const v = frac(2 * s.c / M.IRR.run + j / M.IRR.drops), [px, pz] = plants[(j * 5) % plants.length];
          // where the drop starts: the head of a furrow, the field's edge, a nozzle, or the hose beside the plant
          if (m.key === 'furrow') p.set(cx + (px < 0 ? -0.4 : 0.4), top + 0.08, -1.7); else if (m.key === 'flood') p.set(cx + px, top + 0.1, -1.7);
          else if (m.key === 'spray') p.set(cx + px * 0.6, top + 1.3, 0); else p.set(cx + px + 0.12, top + 0.06, pz);
          q.set(cx + px + (m.key === 'furrow' ? (px < 0 ? -0.4 : 0.4) - px : 0), top + 0.08, pz);
          const go = smooth(0, 0.5, v), lostOne = j < nLost, w = (v - 0.5) / 0.5;
          if (v < 0.5) (lostOne ? away : toRoots).put(p.x + (q.x - p.x) * go, p.y + (q.y - p.y) * go, p.z + (q.z - p.z) * go, Math.min(1, v * 12));
          else if (lostOne) away.put(q.x, q.y + 1.6 * w, q.z, 1 - w);
          else toRoots.put(q.x, q.y - 0.3 * w, q.z, 1 - w);
        }
        toRoots.end(); away.end();
      });
    });
    labels.push(mark(`농업: 사람이 쓰는 담수의 약 ${pct(M.AG_SHARE)}`, () => V(x0, top + 4.2, -2.3), 'tick'));
  }

  // ---------- 5.6 pesticide resistance: spray, the resistant few survive and breed, the field fills with them ----------
  {
    const x0 = ST.pests, F = V(x0 - 2.6, -2.4, 0), R = M.RESIST;
    const fg = asm('crop', root, { title: "작물 밭", sub: "세대마다 같은 살충제를 뿌립니다" });
    part(fg, box(5.6, 0.3, 4, 0.04), { pal: 'base', tone: 'lo', pos: [F.x, F.y - 0.15, F.z], name: "전기장" });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) part(fg, SEED, { pal: 'paper', tone: 'lo', pos: [F.x - 2.3 + 0.92 * i, F.y, F.z - 1.35 + 0.9 * j], name: "작물" });
    const sg = asm('susceptible', root, { title: "감수성 곤충", sub: `살충제가 그중 ${pct(1 - R.sS)}를 죽입니다` });
    const rg = asm('resistant', root, { title: "내성 곤충", sub: `유전되는 형질: 살포에서 ${pct(R.sR)}가 살아남습니다` });
    const sus = swarm(sg, BUG, R.n, { pal: 'ink', tone: 'mid', name: "감수성 곤충", o: F.toArray(), r: 4 }), res = swarm(rg, BUG, R.n, { pal: 'red', tone: 'hi', name: "내성 곤충", o: F.toArray(), r: 4 });
    const spots = scatter(R.n, -2.6, 2.6, -1.8, 1.8).map(([x, z]) => [F.x + x, F.z + z]);
    const bg = asm('boom', root, { title: "살포 붐", sub: "세대마다 한 번 지나갑니다" });
    const boom = mover(bg, cyl(0.04, 4.2, 10).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "살포 붐" });
    const mist = swarm(bg, DROP, 24, { pal: 'dark', tone: 'lo', name: "살충제", o: F.toArray(), r: 4 });
    const B = graphBoard(root, { at: [x0 + 1.5, -3.2, 0], x: [0, 5], y: [0, 100], unit: [1.2, 0.055], grid: [1, 10], ticks: [1, 20] });
    const pg = asm('share', root, { title: "내성 비율", sub: "각 세대에서, 살포하기 전" });
    const bar = bars(B, pg, R.gens + 1, { pal: 'red', name: "내성 비율" });
    labels.push(...B.tickLabels({ xName: 'generation', yName: "내성 %" }));
    ups.push(s => {
      const { u, g, t } = M.resAt(s.c), fade = ends(u, 0.04), Rg = M.nRes(g), Rn = M.nRes(g + 1);
      const rS = Math.round(Rg * R.sR), sC = Math.round((R.n - Rg) * R.sS), d = smooth(0.38, 0.56, t), b = smooth(0.62, 0.92, t);
      sus.begin(); res.begin();
      spots.forEach(([x, z], k) => {
        const red = t < 0.6 ? k < Rg : k < rS || (k >= rS && k < Rn && k < R.n - sC);
        const survivor = k < rS || k >= R.n - sC;
        const sc = t < 0.6 ? (survivor ? 1 : 1 - d) : survivor ? 1 : b;
        const yy = F.y + 0.5 + 0.05 * Math.sin(TAU * (s.c / R.run * 8) + k);
        (red ? res : sus).put(x, yy, z, sc * fade);
      });
      sus.end(); res.end();
      const sw = smooth(0.3, 0.6, t); boom.visible = t > 0.28 && t < 0.62;
      boom.position.set(F.x - 3 + 6 * sw, F.y + 1.6, F.z);
      mist.begin(); for (let j = 0; j < 24; j++) { const v = frac(s.c * 2 + j / 24); if (boom.visible) mist.put(boom.position.x + 0.2 * Math.sin(j), F.y + 1.55 - 1 * v, F.z - 1.8 + 3.6 * ((j * 0.618) % 1), 1 - v); } mist.end();
      bar.set(Array.from({ length: R.gens + 1 }, (_, i) => i <= g ? [i + 0.2, i + 0.8, 100 * M.pGen(i) * fade] : i === g + 1 ? [i + 0.2, i + 0.8, 100 * M.pGen(i) * b * fade] : null));
    });
  }

  // ---------- 5.7 meat production: a feedlot (CAFO) and a pasture holding the same herd ----------
  {
    const x0 = ST.cafo, gy = -1.5, P = V(x0 - 3.8, gy, -0.4), n = M.CAFO.n;
    const sh = asm('shed', root, { title: "CAFO", sub: `동물 ${n}마리를 가두고 곡물과 콩을 먹입니다` });
    slab(sh, 3.4, 0.08, 2.4, [P.x, gy + 0.04, P.z], { pal: 'base', tone: 'lo', name: "우리 바닥" });
    slab(sh, 3.6, 0.08, 2.6, [P.x, gy + 1.5, P.z], { pal: 'paper', tone: 'lo', opacity: 0.55, name: "지붕" });
    for (const [dx, dz] of [[-1.7, -1.2], [1.7, -1.2], [-1.7, 1.2], [1.7, 1.2]]) part(sh, cyl(0.04, 1.5, 8), { pal: 'dark', tone: 'lo', pos: [P.x + dx, gy + 0.75, P.z + dz], name: "기둥" });
    const fd = asm('feed', root, { title: "사료", sub: "다른 땅에서 기른 곡물과 콩을 트럭으로 실어 옵니다" });
    part(fd, cyl(0.45, 2.4, 24), { pal: 'paper', tone: 'mid', pos: [P.x - 2.4, gy + 1.2, P.z - 0.6], name: "사료 저장고" });
    slab(fd, 0.25, 0.25, 2.2, [P.x - 1.45, gy + 0.12, P.z], { pal: 'dark', tone: 'mid', name: "사료 구유" });
    const feed = swarm(fd, GRAIN, 8, { pal: 'dark', tone: 'mid', name: "사료", o: P.toArray(), r: 3 });
    const ch = asm('cafoherd', root, { title: "가두어 기르는 무리", sub: "좁은 땅에 많은 동물: 거름이 한곳에 집중됩니다" });
    const pen = cattle(ch, n, { name: "동물", o: P.toArray(), r: 3 });
    const lg = asm('lagoon', root, { title: "거름 저장지", sub: "무리의 거름을 모아 두는 구덩이" });
    slab(lg, 2.6, 0.1, 1.2, [P.x, gy - 0.02, P.z + 2.0], { pal: 'dark', tone: 'mid', name: "거름 저장지" });
    const st = asm('stream2', root, { title: "개울", sub: "둘 다의 아래쪽" });
    slab(st, 13, 0.12, 0.6, [x0, gy - 0.25, 3.6], { pal: 'blue', tone: 'mid', name: "하천" });
    const rg = asm('manure', root, { title: "거름 유출수", sub: "질소, 인, 세균이 개울에 닿습니다" });
    const leak = swarm(rg, GRAIN, 14, { pal: 'red', tone: 'hi', name: "거름 유출수", o: [P.x, gy, 2.5], r: 3 });
    const Q = V(x0 + 3, gy, -0.2);
    const pa = asm('pasture2', root, { title: "목초지", sub: "같은 무리가 훨씬 더 넓은 땅에: 거름이 떨어지는 대로 퍼집니다" });
    part(pa, box(6.4, 0.12, 5, 0.04), { pal: 'base', tone: 'lo', pos: [Q.x, gy - 0.06, Q.z], name: "목초지" });
    const tg = swarm(pa, TUFT, 90, { pal: 'paper', tone: 'lo', name: "풀", o: Q.toArray(), r: 4 });
    tg.begin(); for (const [x, z] of scatter(90, -3, 3, -2.3, 2.3)) tg.put(Q.x + x, gy, Q.z + z, 1, Q0, 0.8); tg.end();
    for (const [x, z] of scatter(10, -2.8, 2.8, -2.1, 2.1)) part(pa, cyl(0.1, 0.03, 12), { pal: 'dark', tone: 'lo', pos: [Q.x + x, gy + 0.02, Q.z + z], name: "거름" });
    const fr = asm('freerange', root, { title: "방사 무리", sub: "생애 대부분 동안 풀이나 사료 식물을 뜯습니다" });
    const field = cattle(fr, n, { name: "동물", o: Q.toArray(), r: 4 });
    const home = scatter(n, -2.4, 2.4, -1.8, 1.8), pens = Array.from({ length: n }, (_, k) => [P.x - 1.1 + 0.75 * (k % 4), P.z - 0.9 + 0.6 * Math.floor(k / 4)]);
    labels.push(mark(`CAFO: 동물 ${n}마리`, () => V(P.x, gy + 2.2, P.z - 1.3), 'board'), mark(`목초지: 같은 ${n}마리`, () => V(Q.x, gy + 1.4, Q.z - 2.6), 'board'),
      mark("거름 저장지", () => V(P.x + 1.9, gy + 0.2, P.z + 2.5)), mark('stream', () => V(x0 + 6, gy - 0.1, 3.9)), mark('feed', () => V(P.x - 2.4, gy + 2.7, P.z - 0.6)));
    const a = V(), b = V();
    ups.push(s => {
      const t = s.c / M.CAFO.run;
      pen.begin(); pens.forEach(([x, z], k) => pen.put(x + 0.05 * wob(t, k, 2, 3), gy + 0.08, z, 1, yaw(Math.PI))); pen.end();
      field.begin(); home.forEach(([x, z], k) => {
        const f = tt => a.set(Q.x + x + 0.5 * wob(tt, k * 1.3, 1, 2), gy, Q.z + z + 0.4 * wob(tt, k * 2.1 + 1, 1, 3));
        f(t + 0.003); b.copy(a); f(t);
        field.put(a.x, a.y, a.z, 1, yaw(Math.atan2(-(b.z - a.z), b.x - a.x)));
      }); field.end();
      feed.begin(); for (let j = 0; j < 8; j++) { const v = frac(2 * t + j / 8); feed.put(P.x - 2.4 + 0.95 * v, gy + 2.4 - 2.1 * v, P.z - 0.6 + 0.6 * v, ends(v, 0.15)); } feed.end();
      leak.begin(); for (let j = 0; j < 14; j++) { const v = frac(2 * t + j / 14); leak.put(P.x - 1 + 2 * ((j * 0.618) % 1) + 0.6 * v, gy + 0.05, P.z + 2.0 + 1.6 * v, ends(v, 0.12)); } leak.end();
    });
  }

  // ---------- 5.7 grazing: one pasture grazed without rest, four paddocks grazed in turn ----------
  {
    const x0 = ST.graze, gy = -1.5, A = V(x0 - 3.6, gy, 0), Bc = V(x0 + 3.4, gy, 0), n = M.GRAZE.n;
    const og = asm('overgrazed', root, { title: "쉬지 않고 방목", sub: "풀이 다시 자랄 수 있는 것보다 많은 가축" });
    part(og, box(4.4, 0.15, 4.4, 0.04), { pal: 'base', tone: 'lo', pos: [A.x, gy - 0.08, A.z], name: "목초지" });
    const gA = swarm(og, TUFT, 80, { pal: 'paper', tone: 'lo', name: "풀", o: A.toArray(), r: 3.4 }), tA = scatter(80, -2, 2, -2, 2);
    const oh = asm('overherd', root, { title: "소 떼", sub: `동물 ${n}마리를 한 목초지에 둡니다` });
    const herdA = cattle(oh, n, { name: "동물", o: A.toArray(), r: 3 }), hA = scatter(n, -1.6, 1.6, -1.6, 1.6);
    const dg = asm('dust', root, { title: "날리고 씻겨 가는 토양", sub: "벌거벗고 다져진 땅이 침식됩니다: 사막화로 가는 길" });
    const dust = swarm(dg, GRAIN, 26, { pal: 'red', tone: 'hi', name: "침식되는 토양", o: A.toArray(), r: 4 }), dA = scatter(26, -2, 2, -2, 2);
    const pd = asm('paddocks', root, { title: "네 개의 구획", sub: "차례로 방목하며, 나머지가 방목되는 동안 각 구획은 쉽니다" });
    part(pd, box(4.4, 0.15, 4.4, 0.04), { pal: 'base', tone: 'lo', pos: [Bc.x, gy - 0.08, Bc.z], name: "목초지" });
    for (const [w, d, dx, dz] of [[4.4, 0.04, 0, -2.2], [4.4, 0.04, 0, 2.2], [0.04, 4.4, -2.2, 0], [0.04, 4.4, 2.2, 0], [4.4, 0.04, 0, 0], [0.04, 4.4, 0, 0]]) slab(pd, w, 0.25, d, [Bc.x + dx, gy + 0.12, Bc.z + dz], { pal: 'dark', tone: 'lo', name: "울타리" });
    const C4 = [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]];   // paddocks in grazing order, round the square
    const gB = swarm(pd, TUFT, 88, { pal: 'paper', tone: 'lo', name: "풀", o: Bc.toArray(), r: 3.4 }), tB = C4.map(([cx, cz]) => scatter(22, cx - 0.95, cx + 0.95, cz - 0.95, cz + 0.95));
    const rh = asm('rotherd', root, { title: "옮겨 다니는 무리", sub: `같은 동물 ${n}마리가 각 구획에 4분의 1씩 머뭅니다` });
    const herdB = cattle(rh, n, { name: "동물", o: Bc.toArray(), r: 3 }), hB = scatter(n, -0.75, 0.75, -0.75, 0.75);
    labels.push(mark("연속 방목", () => V(A.x, gy + 1.2, A.z - 2.5), 'board'), mark("윤환 방목", () => V(Bc.x, gy + 1.2, Bc.z - 2.5), 'board'));
    ups.push(s => {
      const u = frac(s.c / M.GRAZE.run), g = M.overGrass(u), on = M.overHerd(u), t = s.c / M.GRAZE.run;
      gA.begin(); tA.forEach(([x, z]) => gA.put(A.x + x, gy, A.z + z, 1, Q0, Math.max(g, 0.06))); gA.end();
      herdA.begin(); hA.forEach(([x, z], k) => herdA.put(A.x + x + 0.2 * wob(t, k, 1, 2), gy, A.z + z + 0.2 * wob(t, k + 2, 2, 3), on, yaw(k * 1.7))); herdA.end();
      const bare = smooth(0.55, 0.15, g);
      dust.begin(); dA.forEach(([x, z], j) => { const v = frac(4 * t + j / 26); dust.put(A.x + x + 1.4 * v, gy + 0.05 + 0.9 * v * v, A.z + z, bare * ends(v, 0.15)); }); dust.end();
      gB.begin(); tB.forEach((list, j) => { const h = M.padGrass(j, u); list.forEach(([x, z]) => gB.put(Bc.x + x, gy, Bc.z + z, 1, Q0, h)); }); gB.end();
      // the herd crosses to the next paddock in the last 6% of each quarter
      const q = u * 4, k0 = Math.floor(q) % 4, mv = smooth(0.94, 1, q - Math.floor(q)), k1 = (k0 + 1) % 4;
      const cx = C4[k0][0] + (C4[k1][0] - C4[k0][0]) * mv, cz = C4[k0][1] + (C4[k1][1] - C4[k0][1]) * mv;
      herdB.begin(); hB.forEach(([x, z], k) => herdB.put(Bc.x + cx + x + 0.12 * wob(t, k, 2, 3), gy, Bc.z + cz + z + 0.12 * wob(t, k + 1, 1, 4), 1, yaw(k * 1.7))); herdB.end();
    });
  }

  // ---------- 5.8 overfishing: a stock fished above its maximum sustainable yield collapses, then a moratorium ----------
  {
    const x0 = ST.fish, F = M.FISH, S = V(x0 - 4.6, -1.4, 0);
    const B = graphBoard(root, { at: [x0 - 1.2, -3.2, 0], x: [0, F.years], y: [0, 1000], unit: [0.21, 0.0055], grid: [5, 100], ticks: [10, 200] });
    const sg = asm('stock', root, { title: "어족 자원", sub: `로지스틱 재생, K = ${F.K}천 t` });
    const lc = liveCurve(B, sg, { pal: 'ink', r: 0.04, name: "자원량" });
    const cg = asm('catch', root, { title: "어획량", sub: `해마다 ${F.H}천 t, 최대 지속 가능 수확량을 넘습니다` });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.035, name: "어획량" });
    const yg = asm('msy', root, { title: "최대 지속 가능 수확량", sub: `rK/4 = 해마다 ${M.MSY}천 t, N = K/2에서 얻습니다` });
    lines(yg, dashH(B, M.MSY, 0, F.years, 0.6), COLOR.axis);
    lines(root, dashV(B, M.BAN, 0, 1000, 40), COLOR.lo);
    const sea = asm('sea', root, { title: "어장", sub: "물고기를 한 마리 건질 때마다 자원량 25천 t씩 줄어듭니다" });
    slab(sea, 4.4, 3, 2.6, S.toArray(), { pal: 'blue', tone: 'faint', opacity: 0.22, name: "바다" });
    const fish = swarm(sea, FISHG, 40, { pal: 'paper', tone: 'mid', name: "물고기", o: S.toArray(), r: 3 });
    const fl = asm('fleet', root, { title: "어선단", sub: "어획물을 잡는 트롤선; 혼획도 함께 올라옵니다" });
    slab(fl, 1.3, 0.35, 0.6, [S.x, S.y + 1.7, S.z], { pal: 'paper', tone: 'mid', name: "트롤선" });
    const net = mover(fl, new THREE.ConeGeometry(0.6, 1.4, 16, 1, true).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "트롤 그물", mat: shadeMat('dark', { opacity: 0.4 }) });
    net.position.set(S.x + 1.2, S.y + 0.3, S.z);
    const school = Array.from({ length: 40 }, () => ({ r: 0.4 + 1.3 * rand(), y: -1.2 + 2.2 * rand(), ph: rand() * TAU, z: (rand() - 0.5) * 1.6, k: rand() < 0.5 ? 1 : 2 }));
    labels.push(...B.tickLabels({ xName: 'year', yName: "천 t" }), mark('MSY', () => B.P(F.years, M.MSY).add(V(0.4, 0, 0)), 'tick'),
      live(() => B.P(M.BAN, 1000).add(V(0, 0.3, 0)), () => 'moratorium', 'tick'), mark('stock', () => B.P(2, M.fishN(2)).add(V(0.3, 0.35, 0)), 'tick'),
      mark('catch', () => B.P(2, F.H).add(V(0.3, 0.3, 0)), 'tick'));
    ups.push(s => {
      const yr = Math.max(M.fishT(s.c), 0.05), N = M.fishN(yr), shown = Math.round(40 * N / F.K), t = s.c / (F.run + F.rest);
      lc.set(M.fishN, 0, yr); cc.set(M.fishCatch, 0, yr);
      net.visible = yr < M.BAN;
      fish.begin(); school.forEach((f, k) => { if (k >= shown) return; const a = TAU * f.k * t + f.ph; fish.put(S.x + f.r * Math.cos(a), S.y + f.y * 0.6, S.z + f.z + 0.3 * Math.sin(a), 1, yaw(-a - Math.PI / 2)); }); fish.end();
    });
  }

  // ---------- 5.9 strip mining: overburden cast into the last pit, the seam hauled away, then backfill ----------
  {
    const x0 = ST.mine, n = M.STRIP.n, w = 1.4, xs = k => x0 - 3.4 + w * k, D = 3;
    const bg = asm('bedrock', root, { title: "광맥 아래의 암석", sub: "그대로 둡니다" });
    slab(bg, w * n + 3.4, 0.8, D, [x0 - 3.4 + w * (n - 1) / 2 - 0.9, -2.2, 0], { pal: 'dark', tone: 'lo', name: "기반암" });
    const og = asm('overburden', root, { title: "표층 제거물", sub: "광맥 위의 토양과 암석으로, 광맥에 닿으려고 제거합니다" });
    const rg = asm('ore', root, { title: "광맥", sub: `금속 ${(100 * M.ORE.grade).toFixed(1)}%: 금속 1 t당 광석 ${M.rockPer(M.ORE.grade)} t` });
    const ob = Array.from({ length: n }, (_, k) => mover(og, box(w - 0.04, 1.2, D, 0.03), { pal: 'base', tone: 'mid', name: `표층 제거물, 스트립 ${k + 1}` }));
    const ore = Array.from({ length: n }, (_, k) => mover(rg, box(w - 0.04, 0.6, D, 0.03), { pal: 'red', tone: 'mid', name: `광석, 스트립 ${k + 1}` }));
    const home = k => V(xs(k), -0.6, 0), dump = k => (k === 0 ? V(xs(0) - 1.6, 0.6, 0) : V(xs(k - 1), -1.2, 0));
    const ag = asm('acid', root, { title: "산성 광산 배수", sub: "빗물이 부서진 암석과 폐석을 지나 산과 금속을 실어 냅니다" });
    slab(ag, w * n + 3.4, 0.12, 0.5, [x0 - 3.4 + w * (n - 1) / 2 - 0.9, -1.85, D / 2 + 0.6], { pal: 'blue', tone: 'mid', name: "하천" });
    const acid = swarm(ag, GRAIN, 12, { pal: 'red', tone: 'hi', name: "산성 배수", o: [x0, -1, 2], r: 4 });
    const arc = (A, Bp, v, out) => out.copy(A).lerp(Bp, v).add(T1.set(0, 2.2 * 4 * v * (1 - v), 0));
    labels.push(mark('overburden', () => V(xs(n - 1), 1.0, -D / 2), 'tick'), mark("광맥", () => V(xs(n - 1) + 2.6, -1.5, D / 2 + 0.2), 'tick'),
      mark('spoil', () => V(xs(0) - 1.6, 2.1, 0), 'tick'), mark('stream', () => V(xs(n - 1) + 2.6, -1.85, D / 2 + 0.8), 'tick'));
    const p = V();
    ups.push(s => {
      const st = M.stripAt(s.c);
      for (let k = 0; k < n; k++) {
        const mv = k < st.k ? 1 : k === st.k ? smooth(0, 0.5, st.t) : 0, dug = k < st.k ? 1 : k === st.k ? smooth(0.55, 1, st.t) : 0;
        arc(home(k), dump(k), mv * (1 - st.back), p); ob[k].position.copy(p);
        ore[k].position.set(xs(k), -1.5 + 1.8 * dug, D * dug * 0.6); ore[k].scale.setScalar(Math.max(1e-3, Math.max(1 - dug, st.back)));
        if (st.back > 0) ore[k].position.set(xs(k), -1.5, 0);
      }
      acid.begin(); for (let j = 0; j < 12; j++) { const v = frac(3 * s.c / M.STRIP.run + j / 12); acid.put(xs(0) - 1.6 + 0.4 * Math.sin(j), 0.6 - 2.3 * v, 0.6 + (D / 2) * v, ends(v, 0.12) * (1 - st.back)); } acid.end();
    });
  }

  // ---------- 5.10 a coastal city's wells: pumping lowers the water table and draws salt water inland ----------
  {
    const x0 = ST.urban, G = M.GH;
    const B = graphBoard(root, { at: [x0 - 2.6, 2.2, 0], x: [-400, 2000], y: [-80, 10], unit: [0.004, 0.062], grid: [200, 10], ticks: [400, 20] });
    const sg = asm('sea2', root, { title: "바다", sub: "해수, 1.025 g/cm³" });
    region(B, sg, { pal: 'red', opacity: 0.16, name: "바다" }).set(() => -80, () => 0, -400, 0);
    const salt = asm('salt', root, { title: "대수층 속의 염수", sub: "더 밀도가 높아서 담수 아래에 놓입니다" });
    const sr = region(B, salt, { pal: 'red', opacity: 0.32, name: "염분이 있는 지하수" }), il = liveCurve(B, salt, { pal: 'red', r: 0.035, name: "담수와 염수의 경계" });
    const fresh = asm('fresh', root, { title: "담수 지하수", sub: `염수 위에 떠 있는 렌즈 모양으로, 해수면 아래 깊이가 지하수면의 해수면 위 높이의 ${Math.round(M.GH_RATIO)}배입니다` });
    const fr = region(B, fresh, { pal: 'blue', opacity: 0.38, name: "담수 지하수" }), tl = liveCurve(B, fresh, { pal: 'blue', r: 0.03, name: "지하수면" });
    const city = asm('city', root, { title: "도시", sub: "지붕과 포장: 대수층을 다시 채울 비가 거의 스며들지 않습니다" });
    for (let i = 0; i < 9; i++) { const x = 500 + 160 * i, h = 0.5 + 1.1 * ((i * 0.618) % 1), p = B.P(x, 10); slab(city, 0.5, h, 0.8, [p.x, p.y + h / 2, -0.4], { pal: 'paper', tone: 'mid', name: "건물" }); }
    const wg = asm('well', root, { title: "도시 우물", sub: `해수면 아래 ${G.wellDepth} m, 해안에서 ${G.well} m 지점에 스크린 설치` });
    const wr = rod(wg, { r: 0.05, pal: 'dark', name: "우물" }); setRod(wr, B.P(G.well, 10, 0.1), B.P(G.well, -G.wellDepth, 0.1));
    const wFresh = swarm(wg, DROP, 6, { pal: 'blue', tone: 'hi', name: "퍼 올린 물", o: B.P(G.well, -15).toArray(), r: 3 }), wSalt = swarm(wg, DROP, 6, { pal: 'red', tone: 'hi', name: "퍼 올린 물", o: B.P(G.well, -15).toArray(), r: 3 });
    labels.push(mark('sea', () => B.P(-200, -10)), mark("해수면", () => B.P(-200, 0).add(V(0, 0.25, 0)), 'tick'),
      mark("담수", () => B.P(1700, -12)), mark("염수", () => B.P(1500, -70)), mark('well', () => B.P(G.well, 10).add(V(0.3, 1.9, 0))),
      mark(`${G.wellDepth} m`, () => B.P(G.well, -G.wellDepth).add(V(0.45, 0, 0)), 'tick'), mark('shore', () => B.P(0, 10).add(V(0, 0.3, 0)), 'tick'),
      mark("내륙으로의 거리(m)", () => B.P(1000, -80).add(V(0, -0.5, 0)), 'axis'), mark("해수면 위 m", () => B.P(-400, 10).add(V(0.4, 0.3, 0)), 'axis'));
    for (const x of [0, 800, 1600]) labels.push(mark(`${x}`, () => B.P(x, -80).add(V(0, -0.22, 0)), 'tick'));
    for (const y of [-80, -40, 0]) labels.push(mark(`${y === 0 ? 0 : '−' + -y}`, () => B.P(-400, y).add(V(-0.3, 0, 0)), 'tick'));
    ups.push(s => {
      const h = M.ghHead(s.c), salty = M.wellSalty(h), lo = x => -Math.min(M.iface(x, h), 80);
      sr.set(() => -80, lo, 0, G.L); fr.set(lo, x => M.table(x, h), 0, G.L);
      il.set(lo, 0, G.L); tl.set(x => M.table(x, h), 0, G.L);
      wFresh.begin(); wSalt.begin();
      for (let j = 0; j < 6; j++) { const v = frac(s.c * 6 / G.run + j / 6), p = B.P(G.well, -G.wellDepth + (G.wellDepth + 10) * v, 0.2); (salty ? wSalt : wFresh).put(p.x, p.y, p.z, ends(v, 0.1)); }
      wFresh.end(); wSalt.end();
    });
  }

  // ---------- 5.11 the ecological footprint: what people use against what Earth renews ----------
  {
    const x0 = ST.foot, F = M.FOOT, k = 2, y0 = -3, carbon = F.per * F.carbon, other = F.per - carbon;
    const fg = asm('footprint', root, { title: "생태 발자국", sub: `1인당 약 ${F.per} 글로벌 헥타르` });
    slab(fg, 1.1, k * other, 1.1, [x0 - 4.6, y0 + k * other / 2, 0], { pal: 'paper', tone: 'mid', name: "경작지, 방목지, 숲, 어장, 건설 용지" });
    const cg = asm('carbon', root, { title: "탄소 발자국", sub: `그중 약 ${pct(F.carbon)}: 화석 연료의 CO₂를 흡수하는 데 필요한 숲` });
    slab(cg, 1.1, k * carbon, 1.1, [x0 - 4.6, y0 + k * other + k * carbon / 2, 0], { pal: 'red', tone: 'mid', name: "탄소 흡수 용지" });
    const bg = asm('biocap', root, { title: "생물 수용력", sub: `1인당 약 ${F.bio} 글로벌 헥타르: 지구가 재생하는 양` });
    slab(bg, 1.1, k * F.bio, 1.1, [x0 - 2.6, y0 + k * F.bio / 2, 0], { pal: 'blue', tone: 'mid', name: "생물 수용력" });
    lines(root, [x0 - 5.3, y0 + k * F.bio, 0.6, x0 - 1.9, y0 + k * F.bio, 0.6], COLOR.axis);
    const eg = asm('earths', root, { title: `지구 ${M.EARTHS.toFixed(1)}개`, sub: "사람이 1년에 쓰는 모든 것을 재생하는 데 필요한 양" });
    const e1 = part(eg, new THREE.SphereGeometry(1.1, 40, 28), { pal: 'paper', tone: 'mid', name: "지구 한 개" });
    const e2 = part(eg, new THREE.SphereGeometry(1.1, 40, 28, 0, TAU * (M.EARTHS - 1)), { pal: 'red', tone: 'mid', name: "과잉" });
    e1.position.set(x0 + 0.2, 0.3, 0); e2.position.set(x0 + 2.8, 0.3, 0); e1.userData.home = e2.userData.home = null;
    const yg = asm('year', root, { title: "1년", sub: `수요가 약 ${M.OVERSHOOT_DAY}일째에 지구의 재생량을 넘어섭니다` });
    const C = V(x0 + 6.4, 0.3, 0), R = 1.5, cut = TAU * M.OVERSHOOT_DAY / 365;
    // the ring runs clockwise from the top: day 0 at 12 o'clock
    const ring = (pal, a, b, name) => { const g = new THREE.TorusGeometry(R, 0.07, 10, 80, b - a).rotateZ(Math.PI / 2 - b); part(yg, g, { pal, tone: 'mid', pos: C.toArray(), name }); };
    ring('ink', 0, cut, "올해 재생된 양"); ring('red', cut, TAU, "과잉");
    const tok = mover(yg, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'ink', tone: 'hi', name: "오늘" });
    labels.push(mark('footprint', () => V(x0 - 3.95, y0 + k * F.per + 0.4, 0.55), 'tick'), mark('biocapacity', () => V(x0 - 1.75, y0 + k * F.bio + 0.45, 0.55), 'tick'),
      mark('carbon', () => V(x0 - 5.25, y0 + k * (other + carbon / 2), 0.55), 'tick'), mark("1인당 gha", () => V(x0 - 3.6, y0 - 0.45, 0.6), 'axis'),
      mark("지구 1개", () => V(x0 + 0.2, -1.2, 0), 'tick'), mark(`+${(M.EARTHS - 1).toFixed(1)}`, () => V(x0 + 2.8, -1.2, 0), 'tick'),
      mark("1월 1일", () => C.clone().add(V(0, R + 0.35, 0)), 'tick'), mark(`day ${M.OVERSHOOT_DAY}`, () => C.clone().add(V(Math.sin(cut) * (R + 0.6), Math.cos(cut) * (R + 0.4), 0)), 'tick'));
    ups.push(s => {
      const a = TAU * M.footDay(s.c) / 365;
      tok.position.set(C.x + R * Math.sin(a), C.y + R * Math.cos(a), C.z + 0.05);
      e1.rotation.y = e2.rotation.y = TAU * s.c / F.run;
    });
  }

  // ---------- 5.12 sustainable yield: a stock filled by regrowth and drained by the harvest ----------
  {
    const x0 = ST.yield, Y = M.YLD, T = V(x0, -3, 0), Hh = 4.4, r = 1.5, hgt = L => Hh * L / Y.cap;
    const tg = asm('stock2', root, { title: "자원량", sub: "재생 가능한 자원: 호수의 물고기, 숲의 목재" });
    part(tg, cyl(r, Hh, 48), { pal: 'paper', tone: 'lo', pos: [T.x, T.y + Hh / 2, T.z], name: "탱크", mat: shadeMat('paper', { opacity: 0.25 }) });
    const fill = mover(tg, cyl(r - 0.06, 1, 48).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: "자원량", mat: shadeMat('dark', { opacity: 0.6 }) });
    fill.position.copy(T);
    lines(root, [T.x - r - 0.3, T.y + hgt(Y.L0), 0, T.x + r + 0.3, T.y + hgt(Y.L0), 0], COLOR.axis);
    const ig = asm('regrowth', root, { title: "재생", sub: `연간 ${Y.R}단위` });
    const ia = arrow(ig, 'blue', { r: 0.06, head: 0.3, headR: 0.16, name: "재생" });
    setArrow(ia, V(T.x - 4.4, T.y + Hh + 0.8, 0), V(3.2, -0.6, 0));
    const og = asm('harvest', root, { title: "수확량", sub: `재생량을 중심으로 ±${pct(Y.swing)}만큼 오르내린다` });
    const oa = arrow(og, 'red', { r: 0.06, head: 0.3, headR: 0.16, name: "수확량" });
    const inT = swarm(ig, DROP, 6, { pal: 'blue', tone: 'hi', name: "재생", o: T.toArray(), r: 5 }), outT = swarm(og, DROP, 6, { pal: 'red', tone: 'hi', name: "수확량", o: T.toArray(), r: 5 });
    const q = Y.R * Y.run / 12;   // units of harvest per token step: 12 steps a run, so the tokens close
    labels.push(live(() => V(T.x - 3.4, T.y + Hh + 1.3, 0), () => `재생 ${Y.R}/yr`, 'tick'), live(() => V(T.x + 3.6, T.y - 0.5, 0), () => 'harvest', 'tick'),
      mark("처음 저장량", () => V(T.x - r - 1.1, T.y + hgt(Y.L0), 0), 'tick'));
    ups.push(s => {
      const L = M.stock(s.c), H = M.harvest(s.c);
      fill.scale.set(1, hgt(L), 1);
      setArrow(oa, V(T.x + r + 0.1, T.y + 0.4, 0), V(1.0 + 3.0 * H / (Y.R * (1 + Y.swing)), 0, 0));
      inT.begin(); for (let j = 0; j < 6; j++) { const v = frac(12 * s.c / Y.run + j / 6); inT.put(T.x - 4.4 + 3.2 * v, T.y + Hh + 0.8 - 0.6 * v, 0.1, ends(v, 0.1)); } inT.end();
      outT.begin(); for (let j = 0; j < 6; j++) { const v = frac(M.cumHarvest(s.c) / q + j / 6); outT.put(T.x + r + 0.2 + 3.2 * v, T.y + 0.4, 0.1, ends(v, 0.1)); } outT.end();
    });
  }

  // ---------- 5.13 where rain goes as ground is paved: evapotranspiration, runoff, infiltration ----------
  {
    const x0 = ST.runoff, top = -1, s4 = 0.04;
    M.COVER.forEach((cv, i) => {
      const cx = x0 - 5.1 + 3.4 * i, g = asm(`cover${i}`, root, { title: cv.name, sub: `유출 ${cv.run}%, 침투 ${cv.shallow + cv.deep}%` });
      slab(g, 2.8, 0.4, 2.8, [cx, top - 0.2, 0], { pal: 'base', tone: 'mid', name: "땅" });
      slab(g, 2.8, 2, 2.8, [cx, top - 1.4, 0], { pal: 'paper', tone: 'faint', opacity: 0.3, name: "토양" });
      const imp = [0, 0.15, 0.42, 0.88][i];
      if (imp) slab(g, 2.8 * imp, 0.04, 2.8, [cx - 1.4 + 1.4 * imp, top + 0.02, 0], { pal: 'dark', tone: 'mid', name: "포장 도로와 지붕" });
      if (i === 0) for (const [x, z] of [[-0.8, -0.7], [0.6, -0.9], [-0.3, 0.8], [0.9, 0.5]]) { part(g, TRUNK, { pal: 'dark', tone: 'lo', pos: [cx + x, top, z], name: "줄기" }); part(g, CROWN, { pal: 'paper', tone: 'mid', pos: [cx + x, top, z], name: "나무" }); }
      for (let b = 0; b < [0, 1, 2, 3][i]; b++) slab(g, 0.5, 0.4 + 0.4 * i, 0.6, [cx - 1.0 + 0.7 * b, top + 0.2 + 0.2 * i, -0.8], { pal: 'paper', tone: 'mid', name: "건물" });
      const C = V(cx, top + 0.05, 0.3);
      const routes = [['et', 'dark', V(0, s4 * cv.et, 0)], ['run', 'red', V(0, 0, s4 * cv.run)], ['shallow', 'blue', V(0.7, -0.7, 0).multiplyScalar(s4 * cv.shallow)], ['deep', 'blue', V(0, -s4 * cv.deep, 0)]];
      const NAMES = { et: "증발산", run: "유출수", shallow: "얕은 침투", deep: "깊은 침투" };
      for (const [k, pal, vec] of routes) {
        const ag = asm(i === 3 && k === 'run' ? 'runoff' : `${k}${i}`, root, { title: NAMES[k], sub: `${cv.name}에 내린 비의 ${cv[k]}%` });
        const a = arrow(ag, pal, { r: 0.04, head: 0.22, headR: 0.1, name: NAMES[k] }); setArrow(a, k === 'run' ? C.clone().add(V(0, 0.08, 0.2)) : C, vec);
        labels.push(mark(`${cv[k]}%`, () => C.clone().add(vec).add(V(k === 'run' ? 0.35 : 0.3, k === 'deep' ? -0.2 : 0.15, 0)), 'tick'));
      }
      labels.push(mark(cv.imp === '0%' ? "자연 피복" : `${cv.imp} impervious`, () => V(cx, top + 2.4, -1.4), 'board'));
      // 20 drops of rain, each one 5%: so many go each way
      const counts = routes.map(([k]) => Math.round(cv[k] / 5)), route = counts.flatMap((n, r) => Array(n).fill(r));
      const rainS = swarm(g, DROP, 20, { pal: 'blue', tone: 'hi', name: "비", o: C.toArray(), r: 4 });
      const redS = swarm(g, DROP, 20, { pal: 'red', tone: 'hi', name: "유출수", o: C.toArray(), r: 4 }), darkS = swarm(g, DROP, 20, { pal: 'dark', tone: 'hi', name: "수증기", o: C.toArray(), r: 4 });
      ups.push(s => {
        rainS.begin(); redS.begin(); darkS.begin();
        route.forEach((r, j) => {
          const v = frac(s.c / M.RUNOFF.run * 2 + j / 20), [, pal, vec] = routes[r], dx = 0.5 * Math.sin(j * 2.3), dz = 0.4 * Math.cos(j * 1.7);
          if (v < 0.4) rainS.put(C.x + dx, C.y + 2.6 * (1 - v / 0.4), C.z + dz, 1);
          else { const w = (v - 0.4) / 0.6, sw = pal === 'red' ? redS : pal === 'dark' ? darkS : rainS; sw.put(C.x + dx * (1 - w) + vec.x * w, C.y + vec.y * w, C.z + dz * (1 - w) + vec.z * w, 1 - w * w); }
        });
        rainS.end(); redS.end(); darkS.end();
      });
    });
  }

  // ---------- 5.14 integrated pest management: scouting, a threshold, ladybugs released ----------
  {
    const x0 = ST.ipm, I = M.IPM, Pl = V(x0 - 4.2, -3, 0);
    const B = graphBoard(root, { at: [x0 - 1.4, -3.2, 0], x: [0, I.days], y: [0, I.K], unit: [0.066, 0.0135], grid: [10, 50], ticks: [20, 100] });
    const ng = asm('nocontrol', root, { title: "방제 없음", sub: `진딧물이 식물당 ${I.K}마리까지 늘어난다` });
    curve(B, ng, M.aphidsFree, 0, I.days, { r: 0.02, pal: 'dark', tone: 'lo', name: "방제 없음" });
    const th = asm('threshold', root, { title: "방제 기준", sub: `식물당 진딧물 ${I.thr}마리: 이보다 적으면 피해가 방제보다 비용이 덜 든다` });
    lines(th, dashH(B, I.thr, 0, I.days, 3), COLOR.axis);
    const ig = asm('ipmcurve', root, { title: "IPM에서의 진딧물", sub: "매주 예찰하고, 기준에 이르면 무당벌레를 풀어 놓는다" });
    const lc = liveCurve(B, ig, { pal: 'red', r: 0.04, name: "진딧물" });
    const hd = mover(ig, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "현재" });
    lines(root, dashV(B, M.T_THR, 0, I.K, 20), COLOR.lo);
    const pg = asm('plant', root, { title: "작물 식물", sub: "빨간 점 하나는 진딧물 10마리" });
    part(pg, cyl(0.06, 3.6, 10), { pal: 'dark', tone: 'mid', pos: [Pl.x, Pl.y + 1.8, Pl.z], name: "줄기" });
    const leaves = [];
    for (let j = 0; j < 6; j++) { const a = j * 2.4, y = 0.8 + 0.48 * j, p = V(Pl.x + 0.55 * Math.cos(a), Pl.y + y, Pl.z + 0.55 * Math.sin(a)); part(pg, new THREE.SphereGeometry(0.5, 16, 10).scale(1, 0.18, 0.55), { pal: 'paper', tone: 'mid', pos: p.toArray(), rot: [0, -a, 0.3], name: "잎" }); leaves.push(p); }
    const ag = asm('aphids', root, { title: "진딧물", sub: "즙을 빨아 먹는 해충" });
    const aph = swarm(ag, new THREE.SphereGeometry(0.06, 10, 8), I.K / 10, { pal: 'red', tone: 'hi', name: "진딧물", o: Pl.toArray(), r: 4 });
    const spots = Array.from({ length: I.K / 10 }, (_, k) => { const L = leaves[k % 6], a = rand() * TAU, r = 0.4 * Math.sqrt(rand()); return [L.x + r * Math.cos(a), L.y + 0.1, L.z + r * Math.sin(a) * 0.55]; });
    const lb = asm('ladybugs', root, { title: "무당벌레", sub: "진딧물의 천적: 생물학적 방제" });
    const bugs = swarm(lb, new THREE.SphereGeometry(0.1, 14, 8, 0, TAU, 0, Math.PI / 2), 6, { pal: 'blue', tone: 'hi', name: "무당벌레", o: Pl.toArray(), r: 4 });
    labels.push(...B.tickLabels({ xName: 'day', yName: "식물당 진딧물" }), mark("방제 기준", () => B.P(I.days, I.thr).add(V(0.6, 0.25, 0)), 'tick'),
      mark("통제 없음", () => B.P(70, M.aphidsFree(70)).add(V(0, 0.3, 0)), 'tick'),
      live(() => B.P(M.T_THR, I.K).add(V(0, 0.3, 0)), () => (M.ipmT(lastC) >= M.T_THR ? "무당벌레 방사" : ''), 'tick'));
    let lastC = 0;
    ups.push(s => {
      lastC = s.c;
      const d = Math.max(M.ipmT(s.c), 0.2), N = M.aphids(d), t = s.c / (I.run + I.rest);
      lc.set(M.aphids, 0, d); putAt(B, hd, d, N, 0.08);
      aph.begin(); spots.forEach(([x, y, z], k) => { if (k < Math.round(N / 10)) aph.put(x, y, z); }); aph.end();
      bugs.begin(); if (d >= M.T_THR) for (let j = 0; j < 6; j++) { const L = leaves[j], a = TAU * (2 * t + j / 6); bugs.put(L.x + 0.3 * Math.cos(a), L.y + 0.1, L.z + 0.18 * Math.sin(a), smooth(M.T_THR, M.T_THR + 4, d)); } bugs.end();
    });
  }

  // ---------- 5.15 terraces against rows run straight downhill ----------
  {
    const x0 = ST.terrace, base = -2.6, n = M.TERR.steps, dz = 0.9;
    const tg = asm('terraces', root, { title: "계단식 밭", sub: "비탈에 깎아 낸 평평한 계단: 물이 멈추어 스며든다" });
    for (let j = 0; j < n; j++) {
      const h = (n - j) * 0.5, z = -2.25 + dz * j;
      slab(tg, 4, h, dz, [x0 - 2.3, base + h / 2, z], { pal: 'base', tone: 'mid', name: "계단" });
      slab(tg, 3.9, 0.04, 0.45, [x0 - 2.3, base + h + 0.02, z - 0.15], { pal: 'blue', tone: 'lo', opacity: 0.6, name: "계단에 고인 물" });
      for (let i = 0; i < 4; i++) part(tg, SEED, { pal: 'paper', tone: 'lo', pos: [x0 - 3.7 + 0.95 * i, base + h, z + 0.25], name: "작물" });
    }
    const dg = asm('downhill', root, { title: "비탈 아래로 곧게 난 이랑", sub: "이랑마다 물길이 되어 유출을 빠르게 한다" });
    const z0 = -2.7, z1 = 1.8, y1 = base + n * 0.5, ang = Math.atan2(y1 - base, z1 - z0), len = Math.hypot(y1 - base, z1 - z0);
    const surf = (x, v, out = V()) => out.set(x0 + 2.3 + x, y1 - (y1 - base) * v + 0.05, z0 + (z1 - z0) * v);
    const sl = part(dg, box(4, 0.3, len, 0.04), { pal: 'base', tone: 'mid', name: "기울기", rot: [ang, 0, 0] });
    sl.position.copy(surf(0, 0.5)).add(V(0, -0.2, 0));
    for (let i = 0; i < 5; i++) { const r = rod(dg, { r: 0.03, pal: 'dark', name: "고랑" }); setRod(r, surf(-1.6 + 0.8 * i, 0), surf(-1.6 + 0.8 * i, 1)); r.userData.home = r.position.clone(); }
    const wg = asm('washoff', root, { title: "씻겨 나간 토양", sub: "이랑을 따라 실려 내려가 아래에 쌓인다" });
    slab(wg, 4, 0.08, 0.9, [x0 + 2.3, base + 0.04, z1 + 0.5], { pal: 'red', tone: 'lo', opacity: 0.45, name: "씻겨 나간 토양" });
    const soil = swarm(wg, GRAIN, 30, { pal: 'red', tone: 'hi', name: "토양", o: [x0 + 2.3, base + 1, 0], r: 4 });
    const rg = asm('rain3', root, { title: "비", sub: "두 비탈에 내리는 같은 폭풍" });
    const rain = swarm(rg, DROP, 60, { pal: 'blue', tone: 'mid', name: "빗방울", o: [x0, 1, 0], r: 6 }), drops = scatter(60, -4.2, 4.2, -2.6, 1.8);
    const p = V();
    labels.push(mark('terraced', () => V(x0 - 2.3, base + n * 0.5 + 1.1, -2.6), 'board'), mark("비탈 아래로 난 이랑", () => V(x0 + 2.3, y1 + 1.1, z0), 'board'));
    ups.push(s => {
      const t = s.c / M.TERR.run;
      rain.begin(); drops.forEach(([x, z], j) => { const v = frac(2 * t + j * 0.37), ground = x < 0 ? base + (n - Math.min(n - 1, Math.max(0, Math.floor((z + 2.7) / dz)))) * 0.5 : y1 - (y1 - base) * Math.min(1, Math.max(0, (z - z0) / (z1 - z0))); rain.put(x0 + x, ground + 3 * (1 - v) + 0.05, z, Math.min(1, (1 - v) * 8)); }); rain.end();
      soil.begin(); for (let j = 0; j < 30; j++) { const v = frac(t + j / 30); surf(-1.6 + 0.8 * (j % 5), Math.min(v * 1.15, 1), p); soil.put(p.x, p.y + 0.03, p.z + (v > 0.87 ? (v - 0.87) * 3 : 0), ends(v, 0.08)); } soil.end();
    });
  }

  // ---------- 5.16 aquaculture: a net pen in a bay, its waste drifting off, one fish escaping to the wild ----------
  {
    const x0 = ST.aqua, A = M.AQUA, Pn = V(x0 - 2.4, -1, 0), R = 1.4;
    const bay = asm('bay', root, { title: "해안의 만", sub: "열린 바다: 가두리에서 나온 것이 퍼진다" });
    slab(bay, 11, 2.4, 5, [x0, -1.2, 0], { pal: 'blue', tone: 'faint', opacity: 0.16, name: "만" });
    slab(bay, 11, 0.2, 5, [x0, -2.5, 0], { pal: 'base', tone: 'lo', name: "해저" });
    const pen = asm('pen', root, { title: "그물 가두리", sub: "높은 밀도로 기르는 물고기" });
    part(pen, new THREE.CylinderGeometry(R, R, 1.8, 40, 1, true), { pal: 'paper', tone: 'lo', pos: [Pn.x, Pn.y - 0.1, Pn.z], name: "전체", mat: shadeMat('paper', { opacity: 0.3 }) });
    part(pen, new THREE.TorusGeometry(R, 0.08, 10, 48).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: [Pn.x, Pn.y + 0.8, Pn.z], name: "부력 고리" });
    const fg = asm('farmed', root, { title: "양식 물고기", sub: `${A.n}마리를 그림, 빽빽하게 모여 있어 질병이 쉽게 퍼진다` });
    const farmed = swarm(fg, FISHG, A.n, { pal: 'paper', tone: 'mid', name: "양식 물고기", o: Pn.toArray(), r: 2 });
    const fish = Array.from({ length: A.n }, (_, k) => ({ r: 0.35 + 0.8 * rand(), y: -0.8 + 1.4 * rand(), ph: rand() * TAU, k: k % 3 === 0 ? 2 : 1 }));
    const wg = asm('waste', root, { title: "배설물", sub: "먹지 않은 사료와 배설물: 영양소와 때로는 항생제" });
    const waste = swarm(wg, GRAIN, 30, { pal: 'red', tone: 'hi', name: "배설물", o: [x0, -1.5, 0], r: 6 });
    const eg = asm('escapee', root, { title: "탈출한 물고기", sub: "야생 물고기와 경쟁하거나 교배할 수 있고, 질병을 옮길 수 있다" });
    const esc = mover(eg, FISHG, { pal: 'red', tone: 'hi', name: "탈출한 물고기" });
    const W = V(x0 + 3, -1.1, -1.2);
    const wl = asm('wild', root, { title: "야생 물고기", sub: "밖에 있는 토착 개체군" });
    const wild = swarm(wl, FISHG, A.wild, { pal: 'blue', tone: 'mid', name: "야생 물고기", o: W.toArray(), r: 2 });
    const p = V(), q = V();
    labels.push(mark("그물 가두리", () => V(Pn.x, Pn.y + 1.4, Pn.z - R), 'board'), mark("야생 물고기", () => W.clone().add(V(0, 1.2, 0)), 'tick'), mark('waste', () => V(x0 + 2.6, -2.2, 1.6), 'tick'));
    ups.push(s => {
      const t = s.c / A.run, u = frac(t);
      farmed.begin(); fish.forEach(f => { const a = TAU * f.k * t + f.ph; farmed.put(Pn.x + f.r * Math.cos(a), Pn.y + f.y * 0.9, Pn.z + f.r * Math.sin(a), 1, yaw(-a - Math.PI / 2)); }); farmed.end();
      waste.begin(); for (let j = 0; j < 30; j++) { const v = frac(3 * t + j / 30); waste.put(Pn.x + 0.6 + 6.4 * v, Pn.y - 1.0 - 0.9 * v, Pn.z + 1.6 * Math.sin(j * 1.9) * v, ends(v, 0.1)); } waste.end();
      const wildAt = (k, out) => { const a = TAU * 2 * t + k * TAU / A.wild; return out.set(W.x + 0.8 * Math.cos(a), W.y + 0.2 * Math.sin(3 * a), W.z + 0.6 * Math.sin(a)); };
      wild.begin(); for (let k = 0; k < A.wild; k++) { wildAt(k, p); wild.put(p.x, p.y, p.z, 1, yaw(-TAU * 2 * t - k * TAU / A.wild - Math.PI / 2)); } wild.end();
      // the escapee: circling in the pen, through the net, then swimming with the wild school
      const a0 = TAU * t * 2;
      if (u < 0.3) p.set(Pn.x + 0.9 * Math.cos(a0), Pn.y, Pn.z + 0.9 * Math.sin(a0));
      else if (u < 0.5) { q.set(Pn.x + 0.9 * Math.cos(TAU * 0.6), Pn.y, Pn.z + 0.9 * Math.sin(TAU * 0.6)); wildAt(0.5, p); p.lerp(q, 1 - smooth(0.3, 0.5, u)); }
      else wildAt(0.5, p);
      esc.position.copy(p); esc.scale.setScalar(Math.max(ends(u, 0.05), 1e-3)); esc.rotation.y = u < 0.3 ? -a0 - Math.PI / 2 : 0;
    });
  }

  // ---------- 5.17 sustainable forestry: selective cutting in a stand of mixed ages, and a prescribed burn ----------
  {
    const x0 = ST.forest, gy = -2, S = M.STAND;
    const fl = asm('floor', root, { title: "숲 바닥", sub: "토양이 덮여 있다: 택벌은 임분을 그대로 서 있게 한다" });
    part(fl, box(7.4, 0.2, 5.2, 0.04), { pal: 'base', tone: 'lo', pos: [x0, gy - 0.1, 0], name: "숲 바닥" });
    const sg = asm('stand2', root, { title: "나이가 다양한 임분", sub: "나무마다 성숙하면 베고 그 자리에 묘목을 심는다" });
    const cg = asm('select', root, { title: "벌채하려고 고른 나무", sub: "성숙한 나무만 한 번에 몇 그루씩" });
    const stand = trees(sg, S.n, { name: "나무", o: [x0, gy, 0], r: 5 }), chosen = trees(cg, S.n, { pal: 'red', name: "벨 나무", o: [x0, gy, 0], r: 5 });
    const spots = Array.from({ length: S.n }, (_, i) => [x0 - 3 + 1.2 * (i % 6) + 0.3 * (rand() - 0.5), -2 + Math.floor(i / 6) + 0.3 * (rand() - 0.5)]);
    const size = a => 1.5 * Math.pow(a, 0.8);
    const fu = asm('fuel', root, { title: "바닥의 연료", sub: "죽은 잎, 가지, 덤불이 쌓인다" });
    const litter = mover(fu, box(7, 1, 4.8, 0.02), { pal: 'dark', tone: 'lo', name: "연료" }); litter.position.set(x0, gy, 0);
    const bu = asm('burn', root, { title: "계획 화입", sub: "작고 통제된 불이 산불이 나기 전에 연료를 없앤다" });
    const flames = swarm(bu, new THREE.ConeGeometry(0.12, 0.5, 8).translate(0, 0.25, 0), 30, { pal: 'red', tone: 'mid', name: "불꽃", o: [x0, gy, 0], r: 5 });
    const fire = scatter(30, -3.3, 3.3, -2.2, 2.2);
    labels.push(mark("택벌", () => V(x0, gy + 3.4, -2.6), 'board'), mark('fuel', () => V(x0 + 3.9, gy + 0.1, 2.4), 'tick'));
    ups.push(s => {
      stand.begin(); chosen.begin();
      spots.forEach(([x, z], i) => { const a = M.treeAge(i, s.c); if (a < S.cutAt) stand.put(x, gy, z, size(a)); else chosen.put(x, gy, z, size(S.cutAt) * (1 - smooth(S.cutAt + 0.03, 1, a))); });
      stand.end(); chosen.end();
      litter.scale.set(1, 0.06 * M.fuel(s.c), 1); litter.position.y = gy + 0.03 * M.fuel(s.c);
      const b = M.burning(s.c);
      flames.begin(); fire.forEach(([x, z], j) => flames.put(x0 + x, gy, z, 1, Q0, b * (0.6 + 0.4 * Math.sin(j * 1.7 + 25 * s.c / S.run * TAU) ** 2))); flames.end();
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
