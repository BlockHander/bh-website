// The figure for Agriculture and rural land use: one scene per topic along +x, the camera flying between them page by page.
// Colour code (history/maps.js: red what the page is about, blue the second quantity, dark a third, paper the rest).
//   cover   red the countries where half or more of all workers farm, raised by the share; blue under 5%; paper between
//   5.1     red the intensive systems' labor and capital per hectare, blue the extensive systems'; each plot's crop or herd moves
//   5.2     red the parcel being surveyed (metes and bounds) and the section being numbered (township and range); blue the river
//   5.3     red farming spreading from its hearths; blue the crops the Americas sent out, dark what came to them
//   5.4     red farmers' share of the US labor force; blue the labor-hours to grow 100 bushels of wheat
//   5.5     red India's wheat harvest and the semi-dwarf wheat; blue the inputs that came with it
//   5.6     red the wet tropics, blue the dry lands; the place being read lit red
//   5.7     red the integrator that owns the chain; blue the contract grower's barns; red the average farm, blue the farm count
//   5.8     the four rings in von Thünen's order: red market gardening and dairy, dark forest, blue grain, ink ranching
//   5.9     red coffee growers, raised by their harvest; blue the largest importers; red beans on the sea lanes
//   5.10    red what is lost (soil washed off the slope, salt in the topsoil); blue water
//   5.11    red the homes more than a mile from a supermarket; blue the supermarkets
//   5.12    red women in the farm workforce and women's plots
// Every scene loops on model.js RUN; things fade at a run's ends, so no loop jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars, region } from '../kit.js';
import { hexMap, crowd, house, factory } from '../maps.js';
import * as M from './model.js';

export const ST = { cover: 0, systems: 60, survey: 100, hearths: 150, second: 210, green: 245, regions: 280, spatial: 315, thunen: 350, global: 400, impacts: 460, challenges: 490, women: 520 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const runU = M.runU;
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const n0 = x => Math.round(x).toLocaleString('en-US');
// the world as paper relief, cropped to the inhabited latitudes (as world/globalization does)
const CROP = [-130, 156, -45, 64.5];
const worldMap = (parent, X) => hexMap(parent, 'world', { at: [X, 0, 0], width: 40, crop: CROP, graticule: 15, name: "육지" });
let seed = 20261111;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

// many small copies drawn as one InstancedMesh (government/ideologies): begin(), put(x, y, z, s), end()
const Q0 = new THREE.Quaternion(), P3 = V(), S3 = V(), M4 = new THREE.Matrix4();
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, r = 12 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const geoBase = (g, y0 = 0) => { g.computeBoundingBox(); g.translate(0, y0 - g.boundingBox.min.y, 0); return g; };   // stand it on y = y0
const SPH = r => new THREE.SphereGeometry(r, 14, 10);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block sized and placed every frame: place(m, x0, x1, y0, y1, z0, z1)
const block = (parent, pal, name, { opacity = 1, tone = 'mid' } = {}) => { const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined }); m.userData.home = null; return m; };
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = y1 - y0 > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a flat polygon of [x, z] points, lifted h, as a paper solid
const slab = (pts, h) => { const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; };
// trees as two swarms (trunks dark, crowns base): put(x, z, s)
function trees(parent, n, name) {
  const trunk = swarm(parent, geoBase(cyl(0.035, 0.22, 8)), n, { pal: 'dark', name }), crown = swarm(parent, geoBase(SPH(0.15), 0.16), n, { pal: 'base', name });
  return { begin() { trunk.begin(); crown.begin(); }, put(x, z, s) { trunk.put(x, 0, z, s); crown.put(x, 0, z, s); }, end() { trunk.end(); crown.end(); } };
}
// a graph that draws itself with the year: a curve from the series' start to the year, a dot riding its tip
function drawn(B, parent, S, { pal = 'red', name, r = 0.05 } = {}) {
  const cv = liveCurve(B, parent, { r, pal, name });
  const tip = dot(parent, { r: 0.11, pal, name: `${name}: 올해` }); tip.userData.home = null;
  const f = y => M.at(S, y);
  return { cv, tip, set(y, e) {
    cv.visible = e > 0.02 && y > S[0][0] + 0.3; if (cv.visible) cv.set(f, S[0][0], Math.min(y, S[S.length - 1][0]));
    sc(tip, e * smooth(S[0][0], S[0][0] + 1, y)); if (tip.visible) putAt(B, tip, Math.min(y, S[S.length - 1][0]), f(y), 0.08);
  } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the share of all workers who work in agriculture, 2023 ----------
  {
    const X = ST.cover, map = worldMap(root, X), share = t => M.AGEMP[t.country];
    const opt = (pal, name, where) => ({ pal, name, where, lift: 2.6, grow: 0 });
    const F = map.layer(asm('farmers', root, { title: "농업 국가", sub: `2023년 전체 노동자의 ${M.AG_FARM}% 이상이 농업에 종사(ILO)` }), opt('red', "노동자의 절반 이상이 농업에 종사", t => share(t) >= M.AG_FARM));
    const Md = map.layer(asm('between', root, { title: "사이", sub: `노동자의 ${M.AG_FEW}–${M.AG_FARM - 1}%가 농업에 종사` }), opt('paper', "일부 노동자가 농업에 종사", t => share(t) >= M.AG_FEW && share(t) < M.AG_FARM));
    const Fw = map.layer(asm('few', root, { title: "농사짓는 사람이 거의 없음", sub: `노동자의 ${M.AG_FEW}% 미만이 농업에 종사` }), opt('blue', `노동자의 ${M.AG_FEW}% 미만이 농업에 종사`, t => share(t) < M.AG_FEW));
    const pg = asm('agpin', root, { title: "여섯 나라", sub: "부룬디에서 미국까지" });
    const pins = M.AG_PINS.map(([c, lon, lat, w]) => { const p = map.pin(pg, lon, lat, { pal: 'ink', name: `${w}: 노동자의 ${M.AGEMP[c]}%가 농업에 종사`, s: 2 }); p.position.y += 2.6 * M.AGEMP[c] / 100; return { p, c, lon, lat, w }; });
    let g = 0, k = 0;
    labels.push(mark('', () => g > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => `세계: 노동자의 ${M.AG_WORLD}%가 농사를 짓는다`),
      mark('', () => { const q = pins[k]; return g > 0.3 ? map.P(q.lon, q.lat, 2.6 * M.AGEMP[q.c] / 100 + 1.3) : null; }, "vec red", () => { const q = pins[k]; return `${q.w} ${M.AGEMP[q.c]}%`; }));
    ups.push(s => {
      g = M.agGrow(s.c); k = M.agPin(s.c);
      const h = t => g * share(t) / 100;
      F.set(h); Md.set(h); Fw.set(t => Math.max(h(t), g * 0.04));
      const v = frac(runU(s.c) * pins.length);
      pins.forEach((q, i) => sc(q.p, i === k ? g * smooth(0, 0.08, v) * (1 - smooth(0.92, 1, v)) : 0));
      map.flush();
    });
  }

  // ---------- 5.1 six farming systems: land used against labor and capital per hectare ----------
  {
    // two rows: the intensive systems behind, the extensive in front, each row centred on X
    const X = ST.systems, GAP = 1.5, ROWZ = { intensive: -2.4, extensive: 2.6 };
    const P = [];
    for (const kind of ['intensive', 'extensive']) {
      const row = M.SYSTEMS.filter(s => s.kind === kind), W = row.reduce((a, s) => a + s.side, 0) + GAP * (row.length - 1), big = Math.max(...row.map(s => s.side));
      let x0 = X - W / 2;
      for (const s of row) { const cx = x0 + s.side / 2; x0 += s.side + GAP; P.push({ s, cx, cz: ROWZ[kind], lz: ROWZ[kind] + big / 2 + 0.55 }); }
    }
    const runs = [];
    for (const { s, cx, cz, lz } of P) {
      const g0 = new THREE.Group(); g0.position.z = cz; root.add(g0);
      const g = asm(s.key, g0, { title: s.name, sub: `${s.kind}, ${s.econ}: ${s.what}` });
      const half = s.side / 2;
      part(g, box(s.side, 0.12, s.side, 0.02), { pal: 'board', tone: 'lo', name: `${s.name}: 땅`, pos: [cx, -0.06, 0], ex: [0, -0.3, 0] });
      // the pillar: labor and capital per hectare (schematic)
      part(g, box(0.36, s.input, 0.36, 0.02), { pal: s.kind === 'intensive' ? 'red' : 'blue', tone: 'mid', name: `${s.name}: 헥타르당 노동력과 자본`, pos: [cx, s.input / 2, -half - 0.45], ex: [0, 0.4, -0.4] });
      if (s.key === 'garden') {   // rows of vegetables, three crops a run
        const veg = swarm(g, geoBase(SPH(0.09)), 25, { pal: 'base', name: "채소(한 해 세 번 수확)" });
        runs.push(c => { const u = frac(s.harvests * c / M.RUN), k = smooth(0, 0.7, u) * (1 - smooth(0.88, 1, u)); veg.begin(); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) veg.put(cx - 0.4 + 0.2 * i, 0, -0.4 + 0.2 * j, k, 0.8 * k); veg.end(); });
      } else if (s.key === 'plantation') {   // rows of trees, the crop ripening once a run
        const T = trees(g, 16, "줄지어 심은 나무(수출 작물 한 가지)"), fruit = swarm(g, SPH(0.06), 16, { pal: 'red', name: "작물(바나나, 커피, 카카오)" });
        T.begin(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) T.put(cx - 0.54 + 0.36 * i, -0.54 + 0.36 * j, 1.2); T.end();
        runs.push(c => { const u = runU(c), k = smooth(0.1, 0.6, u) * (1 - smooth(0.8, 0.92, u)); fruit.begin(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) fruit.put(cx - 0.54 + 0.36 * i + 0.1, 0.3, -0.54 + 0.36 * j, k); fruit.end(); });
      } else if (s.key === 'mixed') {   // corn and a barn; the hogs eat the corn
        const corn = swarm(g, geoBase(cyl(0.025, 0.5, 6)), 30, { pal: 'base', name: "옥수수와 대두(사료)" });
        const barn = house(g, { name: "헛간과 돼지우리", w: 0.6, d: 0.45, h: 0.35 }); barn.position.set(cx + 0.55, 0, 0.55);
        const hogs = swarm(g, geoBase(box(0.16, 0.1, 0.09, 0.02)), 4, { pal: 'dark', name: "돼지와 소" });
        runs.push(c => { const u = runU(c), k = smooth(0.05, 0.6, u) * (1 - smooth(0.85, 0.95, u));
          corn.begin(); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) corn.put(cx - 0.8 + 0.16 * i, 0, -0.8 + 0.18 * j, 1, Math.max(k, 1e-3)); corn.end();
          hogs.begin(); for (let j = 0; j < 4; j++) { const a = TAU * (c / M.RUN + j / 4); hogs.put(cx + 0.45 + 0.35 * Math.cos(a), 0, -0.1 + 0.25 * Math.sin(a)); } hogs.end(); });
      } else if (s.key === 'ranch') {   // cattle grazing a big fenced holding
        const cows = swarm(g, geoBase(box(0.2, 0.12, 0.1, 0.02)), 7, { pal: 'dark', name: "소" });
        const home = Array.from({ length: 7 }, () => [cx + (rand() - 0.5) * (s.side - 0.8), (rand() - 0.5) * (s.side - 0.8), rand()]);
        const rh = house(g, { name: "목장 주택", w: 0.4, d: 0.32, h: 0.24 }); rh.position.set(cx - half + 0.35, 0, half - 0.35);
        runs.push(c => { cows.begin(); for (const [x, z, p] of home) { const a = TAU * (c / M.RUN + p); cows.put(x + 0.25 * Math.sin(a), 0, z + 0.2 * Math.sin(2 * a)); } cows.end(); });
      } else if (s.key === 'nomad') {   // the herd moves between summer and winter pasture, the tent with it
        for (const z of [-0.9, 0.9]) part(g, new THREE.CylinderGeometry(0.75, 0.75, 0.03, 40), { pal: 'base', tone: 'lo', name: z < 0 ? "여름 목초지" : "겨울 목초지", pos: [cx, 0.02, z] });
        const herd = swarm(g, geoBase(box(0.13, 0.1, 0.08, 0.02)), 10, { pal: 'dark', name: "가축 떼(염소, 양, 낙타)" });
        const tent = part(g, geoBase(new THREE.ConeGeometry(0.16, 0.2, 12)), { pal: 'paper', name: "천막(가족이 가축 떼와 함께 이동한다)" }); tent.userData.home = null;
        runs.push(c => { const a0 = TAU * c / M.RUN; herd.begin(); for (let j = 0; j < 10; j++) { const a = a0 - 0.09 * j; herd.put(cx + 0.95 * Math.sin(a) + 0.08 * Math.sin(5 * j), 0, -0.9 * Math.cos(a) + 0.08 * Math.cos(3 * j)); } herd.end();
          tent.position.set(cx + 1.2 * Math.sin(a0 - 0.5), 0.02, -1.15 * Math.cos(a0 - 0.5)); });
      } else if (s.key === 'shifting') {   // slash, burn, farm, then leave to regrow: one plot a turn, round a ring of forest
        const NP = M.SHIFT.plots, T = trees(g, NP * 4, "옛 구획에서 다시 자라는 숲(휴경)");
        const ash = swarm(g, new THREE.CylinderGeometry(0.28, 0.28, 0.03, 20), NP, { pal: 'dark', name: "불태운 구획(재가 토양을 비옥하게 한다)" });
        const crop = swarm(g, geoBase(cyl(0.03, 0.22, 6)), NP * 5, { pal: 'red', name: "작물: 카사바, 옥수수, 마" });
        const spot = i => [cx + 1.15 * Math.cos(TAU * i / NP), 1.15 * Math.sin(TAU * i / NP)];
        const hut = house(g, { name: "마을", w: 0.36, d: 0.3, h: 0.2 }); hut.position.set(cx, 0, 0);
        runs.push(c => {
          const v = runU(c) * NP, k = Math.floor(v) % NP, f = frac(v);
          T.begin(); ash.begin(); crop.begin();
          for (let i = 0; i < NP; i++) {
            const a = ((k - i + NP) % NP) + f, [px, pz] = spot(i);   // years-ish since this plot was cleared, 0…NP
            const tr = a < 1 ? 1 - smooth(0, 0.15, a) : smooth(1.2, NP - 0.5, a);
            for (let j = 0; j < 4; j++) T.put(px + 0.17 * Math.cos(j * 1.7 + i), pz + 0.17 * Math.sin(j * 1.7 + i), tr);
            if (a < 1) { ash.put(px, 0.015, pz, smooth(0.08, 0.2, a) * (1 - smooth(0.85, 1, a)));
              const ck = smooth(0.25, 0.7, a) * (1 - smooth(0.88, 1, a)); for (let j = 0; j < 5; j++) crop.put(px + 0.15 * Math.cos(j * 1.3), 0, pz + 0.15 * Math.sin(j * 1.3), 1, Math.max(ck, 1e-3)); }
          }
          T.end(); ash.end(); crop.end();
        });
      }
      labels.push(mark(s.name.replace(' agriculture', '').replace(' and ', ' &amp; '), () => V(cx, 0, lz)), mark(s.econ, () => V(cx, 0, lz + 0.5), 'tick'));
    }
    labels.push(mark("헥타르당 노동력과 자본", () => V(P[0].cx - 0.3, 2.5, ROWZ.intensive - 1.0), 'tick'), mark('intensive', () => V(X - 6.2, 0, ROWZ.intensive), 'board'), mark('extensive', () => V(X - 8.6, 0, ROWZ.extensive), 'board'));
    ups.push(s => { for (const f of runs) f(s.c); });
  }

  // ---------- 5.2 three ways of dividing land, and the settlement each made ----------
  {
    const X = ST.survey, PW = 7, xs = [X - 9, X, X + 9];
    for (const x of xs) part(root, box(PW, 0.1, PW, 0.02), { pal: 'board', tone: 'faint', name: "육지", pos: [x, -0.05, 0] });
    // (a) metes and bounds: the parcel walked from mark to mark, its neighbours, the creek, a clustered village
    const mx = xs[0], S = 1 / 34, C = [75, 30], W = ([x, z]) => [mx + (x - C[0]) * S, (z - C[1]) * S];
    const mg = asm('metes', root, { title: "메츠 앤드 바운즈", sub: "표지, 방위, 거리로 서술한 필지" });
    const parcel = part(mg, slab(M.METES.corners.map(W), 0.14), { pal: 'red', tone: 'mid', name: "증서에 적힌 필지", ex: [0, 0.5, 0] });
    const NB = [[[0, 0], [18, 96], [-55, 120], [-80, 20]], [[0, 0], [-80, 20], [-60, -70], [55, -90], [96, -40]], [[96, -40], [55, -90], [170, -80], [150, 30]], [[150, 30], [170, -80], [190, 50], [170, 140], [104, 118]], [[104, 118], [170, 140], [90, 140], [18, 96]]];
    const ng = asm('village', root, { title: "이웃 필지와 집촌 마을", sub: "불규칙한 소유지, 녹지를 둘러싸고 모인 집들" });
    NB.forEach((p, i) => part(ng, slab(p.map(W), 0.07), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: "이웃의 필지" }));
    const vc = W([-30, 60]);
    for (let j = 0; j < 7; j++) { const a = TAU * j / 7, h = house(ng, { name: "녹지를 둘러싼 집들(집촌)", w: 0.3, d: 0.24, h: 0.2 }); h.position.set(vc[0] + 0.55 * Math.cos(a), 0.07, vc[1] + 0.55 * Math.sin(a)); h.rotation.y = -a; }
    const church = house(ng, { name: "집회소", w: 0.3, d: 0.42, h: 0.4 }); church.position.set(vc[0], 0.07, vc[1]);
    const creekPts = [[130, -100], [150, 30], [135, 80], [150, 150]].map(W).map(([x, z]) => V(x, 0.1, z));
    part(asm('creek', root, { title: "개울", sub: "증서가 따르는 자연 경계" }), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(creekPts), 40, 0.06, 8), { pal: 'blue', name: "크리크" });
    const walker = part(mg, SPH(0.12), { pal: 'ink', tone: 'hi', name: "측량사" }); walker.userData.home = null;
    const corners = M.METES.corners.map(W);
    let mk = 0;
    // (b) township and range: 36 sections of a mile, numbered back and forth; farmsteads on quarter sections
    const tx = xs[1], tg = asm('township', root, { title: "타운십", sub: `한 변이 ${M.PLSS.miles}마일인 정사각형: ${M.PLSS.acres}에이커짜리 구획 ${M.PLSS.sections}개` });
    const secs = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      const no = M.sectionNo(r, c), x = tx - 2.5 + c, z = -2.5 + r;
      const m = part(tg, box(0.94, 0.1, 0.94, 0.02), { pal: 'base', tone: 'mid', name: `${no}번 구획` }); m.position.set(x, 0.05, z); m.userData.home = null;
      const hi = block(tg, 'red', `${no}번 구획`); secs.push({ no, x, z, m, hi });
    }
    const hg = asm('homesteads', root, { title: "4분의 1 구획마다 농가 하나", sub: `${M.PLSS.homestead}년 자영농지법: ${M.PLSS.quarter}에이커` });
    for (let j = 0; j < 22; j++) { const c = Math.floor(rand() * 12), r = Math.floor(rand() * 12), h = house(hg, { name: "농가(산촌)", w: 0.17, d: 0.14, h: 0.12 }); h.position.set(tx - 2.75 + 0.5 * c + 0.12, 0.1, -2.75 + 0.5 * r + 0.12); }
    let tn = 0, te = 0;
    // (c) long lots: narrow strips back from the river, a house at each front (a linear settlement)
    const lx = xs[2], lg = asm('longlots', root, { title: "긴 필지", sub: "강에서 뒤쪽으로 뻗은 좁은 띠: 프랑스령 퀘벡과 루이지애나" });
    const LW = 6.3 / M.LONGLOT.lots, LD = LW * M.LONGLOT.ratio;
    for (let i = 0; i < M.LONGLOT.lots; i++) {
      const x = lx - 3.15 + LW * (i + 0.5);
      part(lg, box(LW - 0.05, 0.08 + 0.02 * (i % 2), LD, 0.01), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: "긴 필지 하나", pos: [x, 0.04, -2.6 + LD / 2] });
      const h = house(lg, { name: "강변 도로 위의 농가(열촌)", w: 0.3, d: 0.22, h: 0.18 }); h.position.set(x, 0.1, -2.25);
    }
    const rg = asm('river', root, { title: "강", sub: "초기 정착민의 길: 모든 필지에 선착장이 있었다" });
    part(rg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(lx - 3.5, 0.06, -3.05), V(lx - 1, 0.06, -3.2), V(lx + 1.5, 0.06, -3.0), V(lx + 3.5, 0.06, -3.15)]), 40, 0.16, 8), { pal: 'blue', tone: 'mid', name: "강" });
    const boat = part(rg, box(0.4, 0.12, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: "보트" }); boat.userData.home = null;
    labels.push(mark("메츠 앤드 바운즈", () => V(mx, 0, -4.1), 'board'), mark("타운십 앤드 레인지", () => V(tx, 0, -4.1), 'board'), mark("긴 필지", () => V(lx, 0, -4.1), 'board'),
      mark("집촌 마을", () => V(vc[0], 0.5, vc[1] - 0.95), 'tick'), mark('creek', () => creekPts[3].clone().add(V(0.3, 0.2, 0)), 'tick'),
      mark('', () => V(mx, 0, 4.0), 'tick', () => { const k = M.calls[mk]; return `${k.ns} ${k.deg}° ${k.ew}, ${k.rods}로드, ${k.to}까지`; }),
      ...secs.map(q => mark(`${q.no}`, () => te > 0.3 && q.no <= tn ? V(q.x, q.no === tn ? 0.55 : 0.15, q.z) : null, 'tick')),
      mark('N', () => V(tx + 3.1, 0, -3.4), 'tick'), mark('river', () => V(lx + 3.3, 0.3, -3.5), 'tick'));
    ups.push(s => {
      const w = M.metesAt(s.c); mk = w.k;
      const a = corners[w.k], b = corners[(w.k + 1) % corners.length];
      walker.position.set(a[0] + (b[0] - a[0]) * w.f, 0.26, a[1] + (b[1] - a[1]) * w.f);
      tn = M.surveyOrder(s.c); te = ends(runU(s.c), 0.03);
      const v = frac(runU(s.c) * (M.PLSS.sections + 4));
      for (const q of secs) { const on = q.no === tn ? te * smooth(0, 0.3, v) * (q.no === M.PLSS.sections ? 1 : 1 - smooth(0.85, 1, v)) : 0; place(q.hi, q.x - 0.47, q.x + 0.47, 0.1, 0.1 + 0.3 * on, q.z - 0.47, q.z + 0.47); }
      boat.position.set(lx - 3.2 + 6.4 * M.boatX(s.c), 0.18, -3.1);
    });
  }

  // ---------- 5.3 hearths, the spread of farming, and the Columbian Exchange ----------
  {
    const X = ST.hearths, map = worldMap(root, X);
    // each tile's start, years ago: the latest a hearth's farming could reach it at the spread rate (schematic)
    const start = new Map();
    for (const t of map.tiles) {
      if (t.country === 'Australia' || t.country === 'New Zealand' || t.lat > 60) continue;
      if (t.lat > 16 && t.lat < 31 && t.lon > -17 && t.lon < 58 && !(t.lon > 29 && t.lon < 34)) continue;   // the Sahara and Arabia, save the Nile
      let s = -Infinity;
      for (const h of M.HEARTHS) { const d = map.deg(t, h.lon, h.lat); if (d <= h.reach) s = Math.max(s, h.ago - d * M.KM_DEG / M.SPREAD_KM); }
      if (s > M.HEARTH_SPAN.to) start.set(t.i, s);
    }
    const L = map.layer(asm('spread', root, { title: "농업의 확산", sub: `각 발상지에서 바깥으로 해마다 약 ${M.SPREAD_KM}km(도식)` }), { pal: 'red', name: "농지", where: t => start.has(t.i) });
    const hg = asm('hearths', root, { title: "발상지", sub: "식물과 동물이 처음 길들여진 곳" });
    const pins = M.HEARTHS.map(h => ({ h, p: map.pin(hg, h.lon, h.lat, { pal: 'red', name: `${h.name}, 약 ${n0(h.ago)}년 전: ${h.crops}`, s: 2 }) }));
    const xg = asm('exchange', root, { title: "콜럼버스 교환", sub: `${M.COLUMBUS}년부터: 바다를 건너는 작물, 동물, 질병` });
    const routes = M.EXCHANGE.filter(r => r.key !== 'manila').map(r => ({ r, m: map.growRoute(xg, r.pts, { pal: r.dir === 'east' ? 'blue' : 'dark', r: 0.11, lift: 0.4, arc: 0.04, name: `${r.name}: ${r.what}` }) }));
    let ago = M.HEARTH_SPAN.from, xu = 0, hf = 1;
    const OFF = { fertile: [0, -1.6], china: [1.2, -1.4], indus: [-1.4, 1.2], meso: [-1.6, 1.0], andes: [-2.0, 0.6], sea: [1.6, 1.2], wafrica: [-1.2, 1.4] };
    labels.push(mark('', () => map.P(-112, -38, 0.4), 'board', () => xu > 0.05 ? `${M.COLUMBUS}년 이후: 콜럼버스 교환` : `${n0(Math.round(ago / 100) * 100)}년 전`),
      ...pins.map(q => mark(q.h.name, () => hf > 0.3 && ago <= q.h.ago ? map.P(q.h.lon, q.h.lat, 1).add(V(OFF[q.h.key][0], 0, OFF[q.h.key][1])) : null)),
      mark("옥수수, 감자, 토마토", () => xu > 0.6 ? map.P(-48, 40, 1) : null, "vec blue"), mark("밀, 소, 말, 천연두", () => xu > 0.6 ? map.P(-42, 14, 1) : null, "vec grey"),
      mark("카사바, 땅콩", () => xu > 0.6 ? map.P(-14, -10, 1) : null, "vec blue"));
    ups.push(s => {
      ago = M.hearthAgo(s.c); xu = M.exchangeU(s.c); hf = M.hearthFade(s.c);
      L.set(t => hf * smooth(start.get(t.i), start.get(t.i) - 250, ago));
      for (const q of pins) sc(q.p, hf * smooth(q.h.ago + 100, q.h.ago - 150, ago));
      for (const q of routes) q.m.set(xu);
      map.flush();
    });
  }

  // ---------- 5.4 the Second Agricultural Revolution: fewer farmers, fewer hours, and the move to the city ----------
  {
    const X = ST.second, ux = 0.05, L0 = X - 8;
    const B1 = graphBoard(root, { at: [L0 - 1780 * ux, 5.4, 0], x: [1780, 2000], y: [0, 100], unit: [ux, 0.045], grid: [10, 10], ticks: [40, 20] });
    const B2 = graphBoard(root, { at: [L0 - 1780 * ux, 0, 0], x: [1780, 2000], y: [0, 300], unit: [ux, 0.015], grid: [10, 50], ticks: [40, 100] });
    const fg = asm('farmshare', root, { title: "미국 노동력 중 농민", sub: "퍼센트, 1790–1990년(USDA)" });
    const fc = drawn(B1, fg, M.FARMERS, { pal: 'red', name: "농민, 노동력 중 %" });
    const wg = asm('wheat', root, { title: "밀 100부셸당 노동 시간", sub: "미국, 1830–1987년(USDA)" });
    const wb = bars(B2, wg, M.WHEAT_H.length, { pal: 'blue', name: "100부셸당 노동 시간", depth: 0.16 });
    const ig = asm('inventions', root, { title: "기계와 화학", sub: "수확기, 강철 쟁기, 비료, 트랙터" });
    const inv = M.INVENT.filter(r => r.y >= 1790).map(r => { const d = dot(ig, { r: 0.12, pal: 'ink', name: `${r.name}, ${r.y}: ${r.who}` }); d.userData.home = null; putAt(B1, d, r.y, M.at(M.FARMERS, r.y), 0.1); return { r, d }; });
    // the farm and the factory town; a pawn is a tenth of the labor force, walking to town as farming needs fewer hands
    const FX = X + 6.5, TX = X + 11;
    const pg = asm('people', root, { title: "노동자가 있는 곳", sub: "노동력의 10분의 1마다 사람 모양 하나" });
    part(pg, box(3, 0.1, 2.4, 0.02), { pal: 'base', tone: 'lo', name: "농지", pos: [FX, -0.05, 0] });
    const fh = house(pg, { name: "농가", w: 0.7, d: 0.55, h: 0.45 }); fh.position.set(FX - 0.6, 0, -0.5);
    const fx = factory(pg, { name: "공장 도시", s: 1.6, teeth: 3 }); fx.position.set(TX, 0, -0.4);
    const folk = crowd(pg, M.FOLK, { pal: 'red', tone: 'mid', name: "노동자", r: 12 });
    let yr = M.SECOND.from, e = 0;
    labels.push(...B1.tickLabels({ xName: 'year', yName: "농민 %", skipY: [100] }), ...B2.tickLabels({ xName: 'year', yName: 'hours', skipY: [300] }),
      ...inv.map((q, i) => mark(`${q.r.name} ${q.r.y}`, () => e > 0.3 && yr >= q.r.y ? B1.P(q.r.y + (i % 2 ? 2 : -14), M.at(M.FARMERS, q.r.y) + (i % 2 ? -12 : 12), 0.1) : null, 'tick')),
      mark('farm', () => V(FX, 0, 1.6), 'mark'), mark('city', () => V(TX, 0, 1.6), 'mark'),
      mark('', () => e > 0.3 ? B1.P(Math.min(yr, 1990), M.at(M.FARMERS, yr), 0.1).add(V(0.3, 0.35, 0)) : null, "vec red", () => `${M.at(M.FARMERS, yr).toFixed(1)}%`),
      mark("100부셸당 시간", () => B2.P(1905, 230, 0.1), 'tick'), mark("농민, 전체 노동자 중 %", () => B1.P(1925, 80, 0.1), 'tick'));
    ups.push(s => {
      yr = M.secondYear(s.c); e = ends(runU(s.c));
      fc.set(yr, e);
      wb.set(M.WHEAT_H.map(([y, h]) => [y - 3, y + 3, h * e * smooth(y - 1, y + 2, yr)]));
      for (const q of inv) sc(q.d, e * smooth(q.r.y, q.r.y + 2, yr));
      const onFarm = M.at(M.FARMERS, yr) / 10;
      folk.begin();
      for (let j = 0; j < M.FOLK; j++) {
        const t = Math.min(Math.max(onFarm - j, 0), 1), bob = 0.03 * Math.abs(Math.sin(TAU * 6 * s.c / M.RUN + j));
        const ax = FX - 1.1 + 0.25 * j, bx = TX - 1.2 + 0.25 * j;
        folk.put(bx + (ax - bx) * smooth(0, 1, t), bob, 0.6 + 0.12 * (j % 2), e);
      }
      folk.end();
    });
  }

  // ---------- 5.5 the Green Revolution: India's wheat, and the semi-dwarf wheat that would not fall over ----------
  {
    const X = ST.green, ux = 0.12, L0 = X - 9;
    const B = graphBoard(root, { at: [L0 - 1955 * ux, 0, 0], x: [1955, 2025], y: [0, 120], unit: [ux, 0.045], grid: [5, 10], ticks: [10, 20] });
    const bg = asm('indiawheat', root, { title: "인도의 밀 수확량", sub: "백만 톤, 1960–61년부터 2020–21년까지" });
    const br = bars(B, bg, M.WHEAT_IN.length, { pal: 'red', name: "밀 수확량, 백만 톤", depth: 0.2 });
    // the two wheats, three stalks each: the tall one falls over (lodges) under a heavy head; the semi-dwarf stands
    const plant = (key, x, tall) => {
      const g = asm(key, root, tall ? { title: "전통적인 키 큰 밀", sub: "비료로 이삭이 무거워지면 쓰러진다(도복)" } : { title: "반왜성 밀", sub: "볼로그의 고수확 품종: 키가 작고 뻣뻣하며 이삭이 무겁다" });
      const H = tall ? 2.4 : 1.2;
      return { H, tall, st: [-0.35, 0, 0.35].map((dz, i) => {
        const o = new THREE.Group(); o.position.set(x + 0.35 * (i - 1), 0, dz); o.scale.setScalar(1.6); g.add(o);
        const stem = part(o, geoBase(cyl(0.03, 1, 8)), { pal: tall ? 'paper' : 'base', tone: 'mid', name: tall ? "키 큰 줄기" : "짧고 뻣뻣한 줄기" }); stem.userData.home = null;
        const head = part(o, new THREE.CapsuleGeometry(0.07, 0.24, 4, 10), { pal: tall ? 'paper' : 'red', tone: 'mid', name: "이삭" }); head.userData.home = null;
        return { o, stem, head };
      }) };
    };
    const plants = [plant('tall', X + 5.5, true), plant('dwarf', X + 2.5, false)];
    const ig = asm('inputs', root, { title: "묶음", sub: "종자, 비료, 관개, 기계" });
    M.INPUTS.forEach((q, i) => part(ig, box(0.5, 0.35, 0.5, 0.03), { pal: 'blue', tone: 'mid', name: `${q.name}: ${q.what}`, pos: [X + 4.2 + 1.2 * (i - 1.5), 0.175, -1.6], ex: [0, 0.4, 0.3] }));
    part(ig, box(7.6, 0.06, 4.0, 0.02), { pal: 'board', tone: 'faint', name: "전기장", pos: [X + 4.4, -0.03, 0.6] });
    let gy = 1960, ge = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "백만 t", skipY: [120] }),
      mark('', () => ge > 0.3 ? B.P(Math.min(Math.floor(gy / 10) * 10, 2020), M.at(M.WHEAT_IN, Math.floor(gy / 10) * 10) + 9, 0.2) : null, "vec red", () => `${M.at(M.WHEAT_IN, Math.floor(gy / 10) * 10)}`),
      mark('traditional', () => V(X + 5.5, 0, 0.9), 'tick'), mark('semi-dwarf', () => V(X + 2.3, 0, 0.9), 'tick'),
      mark("종자, 비료, 물, 기계", () => V(X + 4.2, 0.7, -2.1), 'tick'));
    ups.push(s => {
      gy = M.greenYear(s.c); ge = ends(runU(s.c));
      br.set(M.WHEAT_IN.map(([y, v]) => [y - 3, y + 3, v * ge * smooth(y - 1.5, y + 0.5, gy)]));
      const u = M.plantU(s.c), grow = smooth(0, 0.45, u), fill = smooth(0.3, 0.7, u), cut = 1 - smooth(0.9, 0.98, u);
      for (const p of plants) for (const q of p.st) {
        const h = Math.max(p.H * grow * cut, 1e-3);
        q.stem.scale.set(1, h, 1); q.stem.visible = cut > 0.01;
        sc(q.head, (0.5 + 0.7 * fill) * cut * smooth(0.2, 0.4, u)); q.head.position.set(0, h + 0.15, 0);
        q.o.rotation.z = p.tall ? -1.25 * smooth(0.62, 0.8, u) : 0;   // lodging: the heavy head pulls the tall stalk down
      }
    });
  }

  // ---------- 5.6 climate and agriculture: places on graph paper, temperature against rainfall ----------
  {
    const X = ST.regions, ux = 0.005, uy = 0.18;
    const B = graphBoard(root, { at: [X - 6.5, 0.9, 0], x: [0, 2500], y: [-5, 30], unit: [ux, uy], grid: [250, 5], ticks: [500, 10] });
    const dg = asm('dry', root, { title: "건조 지대", sub: `연 약 ${M.DRY}mm 미만: 방목, 아니면 관개를 해야만 작물을 기를 수 있음` });
    region(B, dg, { pal: 'blue', opacity: 0.2, name: "건조 지대" }).set(() => -5, () => 30, 0, M.DRY);
    const wg = asm('tropics', root, { title: "습윤 열대", sub: `일 년 내내 따뜻하고 약 ${n0(M.WET_P)}mm 넘음` });
    region(B, wg, { pal: 'red', opacity: 0.2, name: "습윤 열대" }).set(() => M.WET_T, () => 30, M.WET_P, 2500);
    const pg = asm('places', root, { title: "열 곳과 그곳의 농업 방식", sub: "평균 기온과 강수량, 반올림" });
    const dots = M.PLACES.map(p => { const d = dot(pg, { r: 0.12, pal: 'dark', name: `${p.name}: ${p.farm}` }); d.userData.home = null; putAt(B, d, p.p, p.t, 0.1); return d; });
    const lit = dot(pg, { r: 0.2, pal: 'red', name: "이곳" }); lit.userData.home = null;
    let pk = 0;
    labels.push(...B.tickLabels({ xName: "강수량(연 mm)", yName: "평균 기온(°C)", skipY: [30] }),
      mark("건조: 유목, 방목 목축", () => B.P(250, 27, 0.1), 'tick'), mark("습윤 열대", () => B.P(2000, 28.5, 0.1), 'tick'),
      mark('', () => { const p = M.PLACES[pk]; return B.P(p.p, p.t, 0.2).add(V(p.p > 1800 ? -2.2 : 0.3, 0.5, 0)); }, "vec red", () => { const p = M.PLACES[pk]; return `${p.name}: ${p.farm}`; }));
    ups.push(s => {
      const a = M.placeAt(s.c); pk = a.k;
      const p = M.PLACES[a.k]; putAt(B, lit, p.p, p.t, 0.14); sc(lit, smooth(0, 0.1, a.f) * (1 - smooth(0.9, 1, a.f)));
      dots.forEach((d, i) => sc(d, i === a.k ? 0.4 : 1));
    });
  }

  // ---------- 5.7 agribusiness: a vertically integrated chicken chain; farms fewer and bigger ----------
  {
    const X = ST.spatial, xs = M.CHAIN.map((_, i) => X - 6 + 3 * i);
    const ig = asm('integrator', root, { title: "통합 업체", sub: "한 회사가 사료, 병아리, 닭, 공장을 소유한다" });
    part(ig, box(xs[3] - xs[0] + 2, 0.14, 0.3, 0.03), { pal: 'red', tone: 'mid', name: "한 회사의 사슬(수직 통합)", pos: [(xs[0] + xs[3]) / 2, 0.07, -1.6], ex: [0, 0, -0.5] });
    for (const dx of [-0.35, 0.35]) part(ig, geoBase(cyl(0.32, 1.6, 24)), { pal: 'paper', name: "사료 공장: 옥수수와 대두박", pos: [xs[0] + dx, 0, -0.3], ex: [dx, 0.3, 0] });
    const hatch = house(ig, { name: "종계장과 부화장", w: 1.0, d: 0.8, h: 0.5 }); hatch.position.set(xs[1], 0, -0.3);
    const plantF = factory(ig, { name: "가공 공장", s: 1.5, teeth: 3 }); plantF.position.set(xs[3], 0, -0.3);
    const gg = asm('grower', root, { title: "계약 농가", sub: "축사와 땅은 소유하지만 닭은 소유하지 않는다" });
    for (const dz of [-0.75, 0.05]) part(gg, box(2.2, 0.45, 0.6, 0.03), { pal: 'blue', tone: 'mid', name: "육성 축사(농가의 것)", pos: [xs[2], 0.225, dz - 0.3], ex: [0, 0.3, dz] });
    const sg = asm('store', root, { title: "슈퍼마켓", sub: "사슬 끝의 소매업자" });
    part(sg, box(1.4, 0.6, 1.0, 0.03), { pal: 'paper', name: "슈퍼마켓", pos: [xs[4], 0.3, -0.3] });
    part(sg, box(1.5, 0.06, 0.3, 0.01), { pal: 'base', name: "차양", pos: [xs[4], 0.5, 0.3] });
    const birds = swarm(asm('birds', root, { title: "닭", sub: `알에서 공장까지 약 ${M.BROILER.weeks}주` }), SPH(1), M.FLOW, { pal: 'paper', name: "닭" });
    // the farms of the United States: the average farm's area (red square) and the number of farms (blue column)
    const fg = asm('scale', root, { title: "더 적고 더 큰 농장", sub: "미국, 1935년과 2022년(USDA)" });
    const sq = block(fg, 'red', "평균 농장(면적은 축척에 맞춤)"), col = block(fg, 'blue', "농장 수");
    const SX = X - 3.5, CX = X + 3.5, Z = 5.4, side = a => 0.09 * Math.sqrt(a);
    let fu = 0;
    const F = () => { const a = M.FARMS[1935], b = M.FARMS[2022]; return { n: a.n + (b.n - a.n) * fu, acres: a.acres + (b.acres - a.acres) * fu }; };
    labels.push(...M.CHAIN.map((q, i) => mark(["사료 공장", 'hatchery', "육성 축사", "가공 공장", 'supermarket'][i], () => V(xs[i], 0, 1.3))), ...M.CHAIN.map((q, i) => mark(q.who, () => V(xs[i], 0, 1.75), 'tick')),
      mark("한 회사", () => V((xs[0] + xs[3]) / 2, 0.55, -1.6), "vec red"),
      mark('', () => V(SX, 0, Z + 1.4), 'tick', () => `평균 농장 ${Math.round(F().acres)}에이커`), mark('', () => V(CX, 0, Z + 1.4), 'tick', () => `농장 ${F().n.toFixed(1)}백만 개`),
      mark('', () => V(X, 0, Z + 1.9), 'board', () => fu < 0.02 ? '1935' : fu > 0.98 ? '2022' : '1935 → 2022'));
    ups.push(s => {
      birds.begin();
      for (let j = 0; j < M.FLOW; j++) {
        const v = frac(2 * s.c / M.RUN + j / M.FLOW), x = xs[1] + (xs[4] - xs[1]) * v;
        const r = x < xs[2] - 1.1 ? 0.05 : x < xs[2] + 1.1 ? 0.05 + 0.07 * smooth(xs[2] - 1.1, xs[2] + 1.1, x) : 0.12 * (1 - smooth(xs[4] - 0.6, xs[4] - 0.2, x));
        birds.put(x, 0.03 + r, 0.75, r);
      }
      birds.end();
      fu = smooth(0.1, 0.9, M.farmsU(s.c));
      const f = F(), h = side(f.acres) / 2;
      place(sq, SX - h, SX + h, 0, 0.12, Z - h, Z + h); place(col, CX - 0.3, CX + 0.3, 0, 0.45 * f.n, Z - 0.3, Z + 0.3);
    });
  }

  // ---------- 5.8 von Thünen: rings round the market town, and the bid-rent lines that make them ----------
  {
    const X = ST.thunen, s = 0.08, TX = X - 6, TZ = 1.5;
    const B = graphBoard(root, { at: [TX, 0.6, -11.5], x: [0, M.THUNEN.dmax], y: [0, 1000], unit: [s, 0.006], grid: [10, 100], ticks: [25, 200] });
    const RING_H = [0.36, 0.27, 0.18, 0.09];
    const U = M.USES.map((u, i) => {
      const g = asm(u.key, root, { title: u.name, sub: `도시에서의 지대는 헥타르당 $${n0(u.E * (u.p - u.c))}이며 1km마다 $${n0(u.E * u.f)}씩 내려감(가상)` });
      const disc = part(g, geoBase(new THREE.CylinderGeometry(1, 1, RING_H[i], 96)), { pal: u.pal === 'ink' ? 'base' : u.pal === 'dark' ? 'dark' : u.pal, tone: 'mid', name: `${u.name}(고리)` }); disc.userData.home = null; disc.position.set(TX, 0, TZ);
      const thin = rod(g, { r: 0.022, pal: u.pal, tone: 'lo', name: `${u.name}: 지대 곡선` });
      const thick = rod(g, { r: 0.06, pal: u.pal, tone: 'hi', name: `${u.name}: 가장 높게 입찰하는 곳` });
      const drop = rod(g, { r: 0.015, pal: 'dark', tone: 'lo', name: `${u.name.toLowerCase()}이(가) 끝나는 곳` });
      return { u, disc, thin, thick, drop };
    });
    const tg = asm('town', root, { title: "시장 도시", sub: "유일한 시장. 기른 것은 모두 수레로 이곳에 실려 온다" });
    for (let j = 0; j < 5; j++) { const h = house(tg, { name: "마을", pal: 'paper', roof: 'dark', w: 0.22, d: 0.18, h: 0.18 }); h.position.set(TX + 0.22 * Math.cos(TAU * j / 5), RING_H[0], TZ + 0.22 * Math.sin(TAU * j / 5)); }
    const pg = asm('probe', root, { title: "이 거리의 농장", sub: "이곳에서 지대를 가장 높게 낼 수 있는 것을 기른다" });
    const cart = part(pg, box(0.3, 0.18, 0.2, 0.03), { pal: 'ink', tone: 'hi', name: "농장의 수레" }); cart.userData.home = null;
    const pdot = dot(pg, { r: 0.13, pal: 'ink', name: "이곳에서 가장 높은 입찰" }); pdot.userData.home = null;
    let k = 1, d = 0;
    labels.push(...B.tickLabels({ xName: "시장까지의 거리(km)", yName: "지대(헥타르당 $)", skipY: [1000] }),
      mark('town', () => V(TX, 0.8, TZ), 'board'),
      ...U.map((q, i) => mark(["원예와 낙농", 'forest', 'grain', 'ranching'][i], () => { const e0 = i ? M.edges(k)[i - 1] : 0, r = s * (e0 + M.edges(k)[i]) / 2 + (i ? 0 : 2.8), a = [Math.PI, 0.6, 2.3, 1.75][i]; return V(TX + r * Math.cos(a), RING_H[i] + 0.1, TZ + r * Math.sin(a)); }, i === 0 ? "vec red" : 'mark')),
      mark('wilderness', () => V(TX + 0.2, 0, TZ + s * M.edges(k)[3] + 0.6), 'tick'),
      mark('', () => V(TX + s * d, 0.9, TZ), 'tick', () => `${Math.round(d)} km`));
    ups.push(st => {
      k = M.freightK(st.c); d = M.probeD(st.c);
      const ed = M.edges(k);
      U.forEach((q, i) => {
        const u = q.u, A = u.E * (u.p - u.c), z = A / (u.E * u.f * k), xe = Math.min(z, M.THUNEN.dmax);
        setRod(q.thin, B.P(0, A, 0.04), B.P(xe, M.rent(u, xe, k), 0.04));
        const d0 = i ? ed[i - 1] : 0, d1 = Math.min(ed[i], M.THUNEN.dmax);
        setRod(q.thick, B.P(d0, M.rent(u, d0, k), 0.07), B.P(d1, M.rent(u, d1, k), 0.07));
        q.disc.scale.set(Math.max(s * ed[i], 1e-3), 1, Math.max(s * ed[i], 1e-3));
        if (ed[i] < M.THUNEN.dmax) setRod(q.drop, B.P(ed[i], 0, 0.02), V(TX + s * ed[i], RING_H[i] + 0.02, TZ)); else q.drop.visible = false;
      });
      const b = M.best(d, k), i = M.USES.indexOf(b);
      cart.position.set(TX + s * d, (i < 0 ? 0 : RING_H[i]) + 0.09, TZ);
      putAt(B, pdot, d, b ? M.rent(b, d, k) : 0, 0.1);
    });
  }

  // ---------- 5.9 the global system: where coffee grows, where it is drunk, and the lanes between ----------
  {
    const X = ST.global, map = worldMap(root, X), T = Object.fromEntries(M.COFFEE), top = M.COFFEE[0][1];
    const C = map.layer(asm('coffee', root, { title: "커피 생산국", sub: `생두, ${M.COFFEE_YEAR}년(FAOSTAT): 수확량만큼 솟음` }), { pal: 'red', name: "커피 생산 국가", where: t => t.country in T, lift: 2.4, grow: 0 });
    const I = map.layer(asm('importers', root, { title: "가장 큰 수입국", sub: "미국, 유럽, 일본, 캐나다" }), { pal: 'blue', name: "커피 수입 국가", where: t => M.IMPORTERS.includes(t.country) });
    const rg = asm('routes', root, { title: "해상 항로", sub: "생산국의 항구에서 로스터까지 가는 생두" });
    const routes = M.ROUTES.map(r => map.route(rg, r.pts, { pal: 'dark', tone: 'mid', r: 0.05, lift: 0.35, name: `${r.from}에서 ${r.to}까지` }));
    const beans = swarm(rg, SPH(0.2), M.ROUTES.length * M.BEANS, { pal: 'red', name: "운송 중인 커피 원두" });
    // where a cup's price goes (hypothetical), stacked in the south Pacific, each share added as the beans arrive
    const vg = asm('value', root, { title: "돈이 가는 곳", sub: "사슬을 따라 본 소매 커피 1달러(가상)" }), V0 = map.P(-112, -22);
    const VPAL = ['red', 'paper', 'base', 'blue'];
    const vb = M.VALUE.map((q, i) => block(vg, VPAL[i], `${q.who}: ${Math.round(q.v * 100)}¢`));
    let ce = 0, ph = 0;
    const VH = 7, vOn = i => smooth(i / 4, i / 4 + 0.15, ph) * (1 - smooth(0.93, 1, ph));
    labels.push(mark('', () => map.P(-112, -42, 0.4), 'board', () => `${M.COFFEE_YEAR}: ${n0(M.COFFEE_WORLD / 1e6 * 10) / 10}백만 t 생산`),
      mark(`브라질 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%`, () => ce > 0.3 ? map.P(-60, -14, 3.2) : null, "vec red"), mark(`베트남 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`, () => ce > 0.3 ? map.P(115, 12, 2.4) : null, "vec red"),
      ...M.VALUE.map((q, i) => mark(`${q.who} ${Math.round(q.v * 100)}¢`, () => { const y0 = M.VALUE.slice(0, i).reduce((a, r) => a + r.v, 0) * VH; return ce > 0.3 && vOn(i) > 0.9 ? V0.clone().add(V(1.4, y0 + q.v * VH / 2, 0)) : null; }, 'tick')));
    ups.push(s => {
      const u = runU(s.c); ce = ends(u) * smooth(0, 0.12, u);
      C.set(t => ce * T[t.country] / top); I.all(ce * 0.6);
      beans.begin();
      routes.forEach((r, i) => { for (let j = 0; j < M.BEANS; j++) { const v = frac(3 * s.c / M.RUN + j / M.BEANS + i * 0.13); const p = r.at(v); beans.put(p.x, p.y + 0.12, p.z, ce * Math.sin(Math.PI * v) ** 0.3); } });
      beans.end();
      ph = frac(3 * s.c / M.RUN);
      let y0 = 0;
      M.VALUE.forEach((q, i) => { const h = q.v * VH * ce * vOn(i); place(vb[i], V0.x - 0.6, V0.x + 0.6, V0.y + y0, V0.y + y0 + h, V0.z - 0.6, V0.z + 0.6); y0 += h; });
      map.flush();
    });
  }

  // ---------- 5.10 consequences: a bare slope against terraces in a storm; irrigation that salts the soil ----------
  {
    const X = ST.impacts;
    // the bare slope: a wedge rising to the left; the terraced hill: steps
    const bg = asm('bare', root, { title: "맨 경작 비탈", sub: "비가 흘러내리며 표토를 함께 쓸어 간다" });
    const wedge = new THREE.Shape([[0, 0], [4, 0], [0, 2.2]].map(([x, y]) => new THREE.Vector2(x, y)));
    const wg = new THREE.ExtrudeGeometry(wedge, { depth: 2, bevelEnabled: false }); wg.translate(X - 10, 0, -1);
    part(bg, wg, { pal: 'base', tone: 'mid', name: "산비탈", ex: [0, 0, 0] });
    const soil = swarm(bg, SPH(0.07), 30, { pal: 'red', name: "씻겨 나가는 표토" });
    const tg = asm('terraces', root, { title: "계단식 밭", sub: "언덕에 판 평평한 단이 물과 토양을 붙잡는다" });
    const STEPS = 5;
    for (let i = 0; i < STEPS; i++) part(tg, box(0.8, 2.2 * (STEPS - i) / STEPS, 2, 0.02), { pal: 'base', tone: 'mid', name: "계단밭 단", pos: [X - 5 + 0.8 * i + 0.4, 1.1 * (STEPS - i) / STEPS, 0], ex: [0, 0.2 * i, 0] });
    const pools = Array.from({ length: STEPS }, (_, i) => block(tg, 'blue', "계단밭에 고인 물(발리와 필리핀 코르디예라처럼 물을 댄 논벼)", { opacity: 0.7 }));
    const rain = swarm(root, SPH(0.04), 60, { pal: 'blue', name: "비" });
    const drops = Array.from({ length: 60 }, () => [rand(), rand(), rand()]);
    // salinization: a cut through the soil; the water table rises under irrigation, salt is left at the surface
    const SX = X + 4, sgp = asm('salt', root, { title: "염류화", sub: "관개가 지하수면을 올리고, 증발이 염분을 남긴다" });
    part(sgp, box(5, 2.4, 2, 0.02), { pal: 'base', tone: 'mid', name: "토양(단면)", pos: [SX, -1.2, 0], mat: shadeMat('base', { opacity: 0.55 }) });
    const table = block(sgp, 'blue', "지하수(지하수면)", { opacity: 0.6 });
    part(sgp, box(0.5, 0.25, 2, 0.02), { pal: 'blue', tone: 'mid', name: "관개 수로", pos: [SX - 2.75, 0.12, 0] });
    const salt = swarm(sgp, box(0.08, 0.04, 0.08, 0.01), 70, { pal: 'red', name: "소금 껍질" });
    const saltAt = Array.from({ length: 70 }, () => [SX - 2.3 + 4.6 * rand(), -0.9 + 1.8 * rand(), rand()]);
    const crops = swarm(sgp, geoBase(cyl(0.04, 0.6, 6)), 10, { pal: 'paper', name: "작물(염분이 쌓이면서 자라지 못함)" });
    let su = 0;
    labels.push(mark("맨 비탈", () => V(X - 9, 0, 1.6)), mark('terraces', () => V(X - 3, 0, 1.6)), mark('salinization', () => V(SX, 0, 1.6)),
      mark("지하수면", () => V(SX + 2.6, -2.4 + 2.2 * su, 1.1), "vec blue"), mark('salt', () => su > 0.3 ? V(SX + 1.5, 0.3, -1.1) : null, "vec red"),
      mark('', () => V(SX - 1.5, -2.9, 1.0), 'tick', () => `배수 없이 관개한 지 ${Math.round(M.SALT.years * su)}년`));
    ups.push(s => {
      const r = M.rainU(s.c), storm = Math.sin(Math.PI * r) ** 0.5;
      rain.begin();
      for (const [a, b, p] of drops) { const v = frac(r * 3 + p); rain.put(X - 10 + 9 * a, 4.5 - 4.2 * v, -0.9 + 1.8 * b, storm); }
      rain.end();
      soil.begin();
      for (let j = 0; j < 30; j++) { const v = frac(r + j / 30), x = 0.6 + 3.8 * v, y = Math.max(2.2 * (1 - x / 4), 0); soil.put(X - 10 + x, y + 0.06, -0.8 + 1.6 * ((j * 7) % 30) / 30, storm * (1 - smooth(0.85, 1, v))); }
      soil.end();
      pools.forEach((m, i) => { const top = 2.2 * (STEPS - i) / STEPS, h = 0.12 * smooth(0.1, 0.6, r) * (1 - smooth(0.8, 1, r)); place(m, X - 5 + 0.8 * i + 0.05, X - 5 + 0.8 * i + 0.75, top, top + h, -0.9, 0.9); });
      su = M.saltU(s.c);
      place(table, SX - 2.45, SX + 2.45, -2.35, -2.35 + 2.15 * su + 0.05, -0.95, 0.95);
      salt.begin(); for (const [x, z, p] of saltAt) salt.put(x, 0.02, z, smooth(p * 0.6 + 0.2, p * 0.6 + 0.4, su)); salt.end();
      crops.begin(); for (let j = 0; j < 10; j++) crops.put(SX - 2.0 + 0.45 * j, 0, 0.3 * ((j % 2) * 2 - 1), 1, Math.max(1 - 0.8 * smooth(0.4, 1, su), 0.05)); crops.end();
    });
  }

  // ---------- 5.11 a food desert in a hypothetical city; aquaculture overtakes fishing ----------
  {
    const X = ST.challenges, U = 2, N = M.CITY.n, W0 = X - 4 - N * M.CITY.block * U / 2, Z0 = -N * M.CITY.block * U / 2;
    const wx = mi => W0 + mi * U, wz = mi => Z0 + mi * U;
    const dg = asm('desert', root, { title: "슈퍼마켓에서 먼 집", sub: `${M.DESERT.urbanMi}마일 넘게 떨어짐: USDA의 도시 기준` });
    const near = swarm(asm('homes', root, { title: "1마일 이내의 집", sub: "슈퍼마켓에서" }), geoBase(box(0.3, 0.22, 0.3, 0.02)), N * N, { pal: 'paper', name: "슈퍼마켓에서 1마일 이내의 집" });
    const far = swarm(dg, geoBase(box(0.3, 0.22, 0.3, 0.02)), N * N, { pal: 'red', name: "슈퍼마켓에서 1마일 넘게 떨어진 집" });
    part(root, box(N * M.CITY.block * U + 0.4, 0.06, N * M.CITY.block * U + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "거리", pos: [W0 + N * M.CITY.block * U / 2, -0.03, 0] });
    const sg = asm('stores', root, { title: "슈퍼마켓", sub: "각각의 1마일 반경" });
    const stores = M.STORES.map(q => {
      const b = part(sg, geoBase(box(0.42, 0.5, 0.42, 0.03)), { pal: 'blue', tone: 'mid', name: q.name }); b.userData.home = null; b.position.set(wx(q.x), 0, wz(q.z));
      const ring = part(sg, new THREE.TorusGeometry(1, 0.03, 6, 96).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: `${q.name}: 반경 1마일` }); ring.userData.home = null; ring.position.set(wx(q.x), 0.05, wz(q.z));
      return { q, b, ring };
    });
    const fg = asm('fish', root, { title: "물고기: 양식과 어획", sub: `수산동물, ${M.FISH.year}년(FAO)` });
    const FX = X + 3.6, fc = block(fg, 'blue', `어로 어업: ${M.FISH.caught}백만 t`), ff = block(fg, 'red', `양식업: ${M.FISH.farmed}백만 t`);
    let nf = 0, open = 1, fe = 0;
    labels.push(...stores.map(q => mark(q.q.key.toUpperCase(), () => q.b.visible ? q.b.position.clone().add(V(0, 0.8, 0)) : null, 'tick')),
      mark('', () => V(wx(N * M.CITY.block / 2), 0, Z0 + N * M.CITY.block * U + 0.7), 'board', () => `${N * N}개 블록 중 ${nf}개가 슈퍼마켓에서 1마일 넘게 떨어져 있음`),
      mark('', () => fe > 0.3 ? V(FX - 2.0, 0.03 * M.FISH.caught * fe, 0) : null, "vec blue", () => `caught ${M.FISH.caught}`), mark('', () => fe > 0.3 ? V(FX + 1.3, 0.03 * M.FISH.farmed * fe, 0) : null, "vec red", () => `farmed ${M.FISH.farmed}`),
      mark("물고기 백만 t", () => V(FX, 0, 1.1), 'tick'));
    ups.push(s => {
      open = M.storeOpen(s.c);
      const rad = stores.map((q, i) => i === 2 ? open : 1);
      stores.forEach((q, i) => { sc(q.b, rad[i]); q.ring.scale.set(Math.max(U * rad[i], 1e-3), 1, Math.max(U * rad[i], 1e-3)); q.ring.visible = rad[i] > 0.02; });
      near.begin(); far.begin(); nf = 0;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const x = M.blockMi(i), z = M.blockMi(j);
        const ok = M.STORES.some((q, k) => Math.hypot(q.x - x, q.z - z) <= M.DESERT.urbanMi * rad[k]);
        (ok ? near : far).put(wx(x), 0, wz(z)); if (!ok) nf++;
      }
      near.end(); far.end();
      fe = ends(runU(s.c)) * smooth(0, 0.2, runU(s.c));
      place(fc, FX - 1.0, FX - 0.2, 0, 0.03 * M.FISH.caught * fe, -0.4, 0.4); place(ff, FX + 0.2, FX + 1.0, 0, 0.03 * M.FISH.farmed * fe, -0.4, 0.4);
    });
  }

  // ---------- 5.12 women in agriculture: a hundred farm workers, and the yield gap closing ----------
  {
    const X = ST.women, C = M.WGRID.cols, R = M.WGRID.rows, SP = 0.42, NW = Math.round(M.WOMEN.labor);
    const wg = asm('women', root, { title: "농업 노동력 중 여성", sub: `개발도상국에서 약 ${M.WOMEN.labor}%(FAO)` });
    const mg = asm('men', root, { title: "농업 노동력 중 남성", sub: `약 ${100 - M.WOMEN.labor}%` });
    const W = crowd(wg, NW, { pal: 'red', tone: 'mid', name: "여성 농업 노동자", r: 8 }), Mn = crowd(mg, C * R - NW, { pal: 'paper', tone: 'mid', name: "남성 농업 노동자", r: 8 });
    part(root, box(C * SP + 0.4, 0.06, R * SP + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "전기장", pos: [X - 3, -0.03, 0] });
    const yg = asm('yields', root, { title: "헥타르당 수확량", sub: `여성의 농지는 땅, 신용, 종자, 조언이 부족해 ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% 낮음(FAO)` });
    const BX = X + 3.2, HM = 3, men = block(yg, 'paper', "남성 농지의 수확량"), wom = block(yg, 'red', "여성 농지의 수확량");
    let gu = 0;
    const wy = () => HM / (1 + M.WGAP / 100) * (1 + gu * M.WGAP / 100);
    labels.push(mark('', () => V(X - 3, 0, R * SP / 2 + 0.8), 'board', () => `농업 노동자 100명 중 ${NW}명이 여성`),
      mark("남성의 농지", () => V(BX - 1.0, 0, 1.0), 'tick'), mark("여성의 농지", () => V(BX + 0.9, 0, 1.0), 'tick'),
      mark('', () => V(BX + 0.85, wy() + 0.35, 0), "vec red", () => gu > 0.98 ? "접근 기회가 같아지면 격차가 줄어듦" : `${Math.round(100 * (1 - wy() / HM))}% 낮음`));
    ups.push(s => {
      gu = M.gapU(s.c);
      let a = 0, b = 0; W.begin(); Mn.begin();
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const i = r * C + c, isW = ((i * 37) % 100) < NW, bob = 0.04 * Math.abs(Math.sin(TAU * 5 * s.c / M.RUN + i * 0.7));
        const x = X - 3 - (C - 1) * SP / 2 + c * SP, z = -(R - 1) * SP / 2 + r * SP;
        if (isW && a < NW) { W.put(x, bob, z); a++; } else if (b < C * R - NW) { Mn.put(x, bob, z); b++; } else { W.put(x, bob, z); a++; }
      }
      W.end(); Mn.end();
      place(men, BX - 1.3, BX - 0.4, 0, HM, -0.4, 0.4); place(wom, BX + 0.4, BX + 1.3, 0, wy(), -0.4, 0.4);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
