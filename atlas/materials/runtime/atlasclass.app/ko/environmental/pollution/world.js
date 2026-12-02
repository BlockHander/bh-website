// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for the oxygen sag, oxygen solubility, waste totals and the dose–response curves;
// paper solids for the river, the cell, the mangrove coast, the lake, the pyramid, the landfill, the treatment plant,
// the body and the mosquito.
// Colour code: red for the pollutant or harm the page is about (the point source, the mimic, the storm wave, the
// bloom, the heat, the POP, the toxin, methane, organic waste, the dead, the inhaled particles, the parasite), blue
// for a second actor (nonpoint runoff, the natural hormone, water, dissolved oxygen, leachate, waste kept from the
// landfill, air bubbles, the effective dose, what is swallowed).
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, putAt, bars, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { sources: 0, sag: 26, endo: 52, wet: 78, eutro: 104, thermal: 130, pops: 156, biomag: 182, landfill: 208,
  msw: 234, sewage: 262, ld50: 290, dose: 316, health: 342, vector: 366 };
const TAU = 2 * Math.PI;
const { smooth, frac } = M;
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// wandering that closes on itself: integer harmonics of a loop's phase t
const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const fade = (pal, op) => shadeMat(pal, { opacity: op });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ball = (r, w = 14, h = 10) => new THREE.SphereGeometry(r, w, h);
// a fixed dashed segment on board B from (x0, y0) to (x1, y1)
const dash = (B, x0, y0, x1, y1, n = 24) => { const s = []; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.5) / n; s.push(...B.P(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, 0.01).toArray(), ...B.P(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, 0.01).toArray()); } return s; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 8.1 point and nonpoint sources: a factory pipe and farm runoff entering one river ----------
  {
    const x0 = ST.sources, R = M.RIVER, L = R.len, hw = R.w / 2;
    const rv = asm('river', root, { title: "강", sub: "왼쪽에서 오른쪽으로 흐름" });
    part(rv, box(L, 0.1, R.w, 0.02), { pal: 'blue', tone: 'lo', pos: [x0, -0.05, 0], name: "강" });
    const fl = arrow(rv, 'dark', { r: 0.04, head: 0.3, headR: 0.12, name: "흐름" }); setArrow(fl, V(x0 - 6.8, 0.1, 0), V(1.6, 0, 0));
    const bank = asm('banks', root, { title: "강둑", sub: "양쪽의 땅" });
    part(bank, box(L, 0.3, 3, 0.03), { pal: 'base', tone: 'lo', pos: [x0, -0.05, -hw - 1.5], name: "건너편 둑" });
    part(bank, box(L, 0.3, 3, 0.03), { pal: 'base', tone: 'lo', pos: [x0, -0.05, hw + 1.5], name: "가까운 둑" });
    const fac = asm('factory', root, { title: "공장", sub: "폐수가 관 하나로 나갑니다" });
    part(fac, box(2.2, 1.4, 1.4, 0.05), { pal: 'paper', tone: 'mid', pos: [x0 + R.pipe - 0.4, 0.8, -hw - 1.6], name: "공장" });
    part(fac, cyl(0.16, 1.6, 20), { pal: 'dark', tone: 'mid', pos: [x0 + R.pipe + 0.3, 2.1, -hw - 1.8], name: "굴뚝" });
    const pp = asm('pipe', root, { title: "점오염원", sub: "가리킬 수 있는 하나의 배출관" });
    part(pp, cyl(0.12, 1.1, 16).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', pos: [x0 + R.pipe, 0.18, -hw - 0.45], name: "배출관" });
    const fd = asm('fields', root, { title: "농지", sub: "표면 전체에 뿌린 비료, 분뇨, 농약" });
    for (let k = 0; k < 7; k++) part(fd, box(R.field[1] - R.field[0], 0.12, 0.18, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 + (R.field[0] + R.field[1]) / 2, 0.16, hw + 0.6 + k * 0.36], name: "고랑" });
    const pl = asm('plume', root, { title: "배출", sub: "관에서 나와 하류로 퍼지는 오염 물질" });
    const rn = asm('runoff', root, { title: "유출수", sub: "비가 농지를 씻어 강의 전 구간으로 흘려보냅니다" });
    const gp = ball(0.09), plume = Array.from({ length: R.plumes }, (_, k) => ({ k, s: 0.25 + 0.75 * ((k * 0.618) % 1), m: mover(pl, gp, { pal: 'red', tone: 'hi', name: "오염 물질" }) }));
    const seeps = Array.from({ length: R.seeps }, (_, k) => ({ k, x: R.field[0] + (R.field[1] - R.field[0]) * ((k * 0.381 + 0.05) % 1), z: hw + 0.6 + 2.2 * ((k * 0.73) % 1), m: mover(rn, gp, { pal: 'blue', tone: 'hi', name: "유출수" }) }));
    labels.push(mark("점오염원", () => V(x0 + R.pipe, 1.0, -hw - 0.4)), mark("비점오염원", () => V(x0 + 3.8, 0.9, hw + 2.9)),
      mark('factory', () => V(x0 + R.pipe - 0.4, 1.9, -hw - 1.6), 'tick'), mark("농지", () => V(x0 + 3.8, 0.5, hw + 3.3), 'tick'),
      mark('flow', () => V(x0 - 6.0, 0.45, 0), 'tick'));
    ups.push(s => {
      plume.forEach(P => { const u = M.riverU(s.c, P.k, R.plumes); P.m.position.set(x0 + R.pipe + u * 9, 0.08, -hw + 0.15 + u * 1.9 * P.s); P.m.scale.setScalar(ends(u, 0.1)); });
      seeps.forEach(P => {
        const u = M.riverU(s.c, P.k, R.seeps), a = smooth(0, 0.55, u), b = smooth(0.55, 1, u);
        P.m.position.set(x0 + P.x + 2.2 * b, 0.25 - 0.17 * a, P.z + (hw - 0.2 - P.z) * a - 0.6 * b); P.m.scale.setScalar(ends(u, 0.1) * 0.85);
      });
    });
  }

  // ---------- 8.2 the oxygen sag curve: dissolved oxygen and BOD downstream of a sewage outfall ----------
  {
    const S = M.SAG, B = graphBoard(root, { at: [ST.sag - 4.4, -3.2, 0], x: S.x, y: [0, 10], unit: [0.042, 0.58], grid: [20, 1], ticks: [40, 2] });
    const dg = asm('docurve', root, { title: "용존 산소", sub: "미생물이 폐기물을 분해하며 줄었다가 공기가 녹아 들어오며 회복됩니다" });
    curve(B, dg, M.DO, S.x[0], S.x[1], { pal: 'red', r: 0.045, name: "용존 산소" });
    const bg = asm('bodcurve', root, { title: "생화학적 산소 요구량", sub: "미생물이 폐기물을 분해하는 데 쓸 산소" });
    curve(B, bg, M.bod, S.x[0], -0.01, { pal: 'blue', r: 0.035, name: "BOD" }); curve(B, bg, M.bod, 0, S.x[1], { pal: 'blue', r: 0.035, name: "BOD" });
    const og = asm('outfall', root, { title: "방류구", sub: "하수가 여기서 강으로 들어갑니다" });
    part(og, cyl(0.012, 10 * B.uy, 6), { pal: 'dark', tone: 'lo', pos: B.P(0, 5, 0.02).toArray(), name: "방류구" });
    const fg = asm('fishline', root, { title: `${M.FISH_MIN} mg/L`, sub: "이 값 아래에서는 물고기가 스트레스를 받습니다" });
    lines(fg, dash(B, S.x[0], M.FISH_MIN, S.x[1], M.FISH_MIN, 40), COLOR.axis);
    const pt = mover(dg, ball(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "이곳의 산소" });
    const pb = mover(bg, ball(0.09, 20, 14), { pal: 'blue', tone: 'hi', name: "이곳의 BOD" });
    const gl = guide(root);
    labels.push(...B.tickLabels({ xName: "km 하류", yName: 'mg/L' }), mark('outfall', () => B.P(0, 9).add(V(0.7, 0, 0))),
      mark("용존 O₂", () => B.P(150, M.DO(150)).add(V(0, 0.4, 0))), mark('BOD', () => B.P(120, M.bod(120)).add(V(0, -0.35, 0))),
      mark("최저 산소", () => B.P(M.SAG_XC, M.SAG_MIN).add(V(0, -0.4, 0)), 'tick'), mark(`${M.FISH_MIN} mg/L`, () => B.P(S.x[1], M.FISH_MIN).add(V(0.55, 0, 0)), 'tick'));
    ups.push(s => { const x = M.sagX(s.c); putAt(B, pt, x, M.DO(x), 0.08); putAt(B, pb, x, M.bod(x), 0.08); gl.set(B.P(x, 0, 0.02), B.P(x, 10, 0.02)); });
  }

  // ---------- 8.3 endocrine disruptors: hormones and a mimic taking turns on six receptors ----------
  {
    const x0 = ST.endo, C = V(x0, 0.4, 0), n = M.ENDO.receptors;
    const cg = asm('cell', root, { title: "표적 세포", sub: "수용체를 통해서만 호르몬에 반응합니다" });
    part(cg, ball(2.6, 48, 32), { pal: 'paper', tone: 'lo', pos: C.toArray(), name: "세포막", mat: fade('paper', 0.32) });
    const ng = asm('nucleus', root, { title: "원자핵", sub: "호르몬을 붙잡은 수용체가 여기서 유전자를 켭니다" });
    part(ng, ball(0.75, 32, 20), { pal: 'base', tone: 'mid', pos: C.toArray(), name: "원자핵" });
    const rg = asm('receptors', root, { title: "호르몬 수용체", sub: "각각 한 모양의 분자에만 맞습니다" });
    const hg = asm('hormone', root, { title: "천연 호르몬", sub: "예를 들면 에스트로젠: 몸이 만들고 필요할 때 내놓습니다" });
    const mg = asm('mimic', root, { title: "내분비계 교란 물질", sub: "모방 물질: 호르몬과 모양이 충분히 비슷해 결합하는 외래 화학 물질" });
    const sg = asm('signal', root, { title: "반응", sub: "유전자가 켜지고 성장과 발달이 바뀝니다" });
    const cup = new THREE.TorusGeometry(0.2, 0.06, 10, 24, Math.PI);
    const R = Array.from({ length: n }, (_, k) => {
      const th = TAU * k / n + 0.3, d = V(Math.cos(th), Math.sin(th), 0), mimic = k % 2 === 1;
      const c = part(rg, cup, { pal: 'dark', tone: 'mid', name: "수용체" }); c.position.copy(C).addScaledVector(d, 1.55); c.rotation.z = th + Math.PI / 2;
      return { k, d, mimic, m: mover(mimic ? mg : hg, mimic ? new THREE.OctahedronGeometry(0.17) : ball(0.16, 18, 12), { pal: mimic ? 'red' : 'blue', tone: 'hi', name: mimic ? "모방 물질" : "호르몬" }),
        a: arrow(sg, mimic ? 'red' : 'blue', { r: 0.03, head: 0.14, headR: 0.07, name: "신호" }) };
    });
    const p = V();
    labels.push(mark('hormone', () => C.clone().add(V(-3.2, 2.4, 0))), mark('mimic', () => C.clone().add(V(3.3, 2.2, 0))),
      mark('receptor', () => C.clone().addScaledVector(R[3].d, 1.55).add(V(-0.4, -0.45, 0)), 'tick'), mark('nucleus', () => C.clone().add(V(0, -1.05, 0.8)), 'tick'));
    ups.push(s => {
      const u = M.endoU(s.c);
      R.forEach(r => {
        const v = frac(u + r.k / n), inn = smooth(0, 0.28, v), out = smooth(0.72, 1, v);
        const dist = 1.55 + 0.12 + 2.4 * (1 - inn) + 2.4 * out;
        p.copy(C).addScaledVector(r.d, dist); p.y += 0.3 * Math.sin(Math.PI * (1 - inn + out));
        r.m.position.copy(p); r.m.rotation.set(TAU * v, TAU * v, 0); r.m.scale.setScalar(ends(v, 0.06));
        const live = M.bound(v);
        setArrow(r.a, C.clone().addScaledVector(r.d, 1.38), r.d.clone().multiplyScalar(-0.6 * live), live);
      });
    });
  }

  // ---------- 8.4 a mangrove coast: a storm wave losing height as it crosses the forest ----------
  {
    // the forest's 100 m span 4 units; the crest starts M.WAVE.sea metres out
    const x0 = ST.wet, belt = [x0 - 3, x0 - 3 + M.WAVE.belt * M.WAVE.scale], sea = [belt[1], belt[1] + M.WAVE.sea * M.WAVE.scale], WL = 0;   // water level y = 0
    const ground = asm('shore', root, { title: "해안", sub: "해안 뒤의 집과 농장" });
    part(ground, box(15.5, 0.5, 3.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0 + 0.25, -1.25, 0], name: "해저" });
    part(ground, box(4.3, 1.6, 3.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0 - 5.15, -0.2, 0], name: "육지" });
    part(ground, box(1.2, 0.9, 1.0, 0.04), { pal: 'paper', tone: 'mid', pos: [x0 - 5.6, 1.05, 0], name: "하원" });
    part(ground, new THREE.ConeGeometry(0.95, 0.6, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', pos: [x0 - 5.6, 1.8, 0], name: "지붕" });
    const wg = asm('sea', root, { title: "바다", sub: "얕은 연안의 바다" });
    part(wg, box(10.5, 1.0, 3.0, 0.02), { pal: 'blue', tone: 'faint', pos: [x0 + 2.25, -0.5, 0], name: "물", mat: fade('blue', 0.35) });
    const mg = asm('mangroves', root, { title: "맹그로브", sub: "열대 해안의 염분에 강한 나무" });
    const rg = asm('roots', root, { title: "버팀뿌리", sub: "움직이는 물을 끌어당기고 퇴적물을 붙잡는 얽힌 뿌리" });
    for (let k = 0; k < 6; k++) {
      const tx = belt[0] + 0.35 + k * 0.66, tz = ((k * 0.57) % 1 - 0.5) * 1.4, h = 1.5 + 0.3 * ((k * 0.37) % 1);
      part(mg, cyl(0.07, h, 10), { pal: 'dark', tone: 'mid', pos: [tx, 0.15 + h / 2, tz], name: "줄기" });
      part(mg, new THREE.SphereGeometry(0.45, 18, 12).scale(1, 0.6, 1), { pal: 'paper', tone: 'mid', pos: [tx, 0.3 + h, tz], name: "수관" });
      for (let j = 0; j < 5; j++) {
        const a = TAU * j / 5 + k, rr = rod(rg, { r: 0.03, pal: 'dark', tone: 'mid', name: "버팀뿌리" });
        setRod(rr, V(tx, 0.55, tz), V(tx + 0.45 * Math.cos(a), -1.0, tz + 0.45 * Math.sin(a)));
      }
    }
    const sg = asm('wave', root, { title: "폭풍 파도", sub: "나무 사이를 멀리 지날수록 높이가 낮아집니다" });
    const N = 120, beads = Array.from({ length: N }, () => mover(wg, ball(0.05, 8, 6), { pal: 'blue', tone: 'mid', name: "수면" }));
    const hA = arrow(sg, 'red', { r: 0.04, head: 0.2, headR: 0.1, name: "파도 높이" });
    labels.push(mark('mangroves', () => V((belt[0] + belt[1]) / 2, 2.9, 0)), mark("폭풍 파도", () => V(sea[1] - 1, 1.7, 0)),
      mark("바다", () => V(x0 + 5.5, -1.7, 1.6), 'tick'), mark(`숲 ${M.WAVE.belt} m`, () => V((belt[0] + belt[1]) / 2, -1.85, 1.6), 'tick'));
    ups.push(s => {
      const { d, H } = M.waveAt(s.c), xc = belt[1] - d * M.WAVE.scale;
      beads.forEach((b, i) => { const x = belt[0] + (sea[1] - belt[0]) * i / (N - 1), g = Math.exp(-(((x - xc) / 0.7) ** 2)); b.position.set(x, WL + 1.2 * H * g, 1.3); });
      setArrow(hA, V(xc, WL, 1.4), V(0, Math.max(1.2 * H, 0.001), 0), H > 0.02 ? 1 : 0);
    });
  }

  // ---------- 8.5 eutrophication: one year in a lake fed by fertilizer runoff ----------
  {
    const x0 = ST.eutro, lake = [x0 - 3.2, x0 + 4.8], top = 0, bot = -3;
    const lg = asm('lake', root, { title: "호수", sub: "햇빛이 비치는 표층수와 그 아래의 깊은 물" });
    part(lg, box(8, 3, 3, 0.03), { pal: 'blue', tone: 'faint', pos: [x0 + 0.8, -1.5, 0], name: "호숫물", mat: fade('blue', 0.22) });
    part(lg, box(8.4, 0.3, 3.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0 + 0.8, -3.15, 0], name: "호수 바닥" });
    const fg = asm('field', root, { title: "비료를 준 밭", sub: "봄비에 질소와 인이 씻겨 내려갑니다" });
    part(fg, box(3.4, 3.6, 3.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0 - 4.9, -1.5, 0], name: "전기장" });
    for (let k = 0; k < 4; k++) part(fg, box(3.2, 0.1, 0.16, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 - 4.9, 0.35, -1.1 + k * 0.72], name: "고랑" });
    const ng = asm('nutrients', root, { title: "질소와 인", sub: "질산염과 인산염: 조류의 생장을 제한하는 영양염류" });
    const ag = asm('algae', root, { title: "조류 대발생", sub: "영양염류를 먹고 자라 아래 물에 그늘을 드리웁니다" });
    const dg = asm('decay', root, { title: "죽은 조류와 분해자", sub: "조류를 분해하는 세균이 산소를 다 써 버립니다" });
    const og = asm('oxygen', root, { title: "용존 산소", sub: "물고기와 분해자가 사용" });
    const fh = asm('fishes', root, { title: "물고기", sub: "산소가 적은 물을 떠나거나 그 속에서 죽습니다" });
    const nut = Array.from({ length: 14 }, (_, k) => ({ k, m: mover(ng, ball(0.08), { pal: 'red', tone: 'hi', name: "영양염류" }) }));
    const alg = Array.from({ length: 40 }, (_, k) => ({ k, x: lake[0] + 0.2 + 7.6 * rand(), z: -1.3 + 2.6 * rand(), lag: rand(),
      live: mover(ag, new THREE.SphereGeometry(0.13, 12, 8).scale(1, 0.45, 1), { pal: 'red', tone: 'mid', name: "조류" }),
      corpse: mover(dg, new THREE.SphereGeometry(0.11, 12, 8).scale(1, 0.45, 1), { pal: 'dark', tone: 'mid', name: "죽은 조류" }) }));
    const bac = Array.from({ length: 18 }, (_, k) => ({ k, m: mover(dg, ball(0.05, 8, 6), { pal: 'ink', tone: 'mid', name: "분해자" }), x: lake[0] + 0.3 + 7.4 * rand(), z: -1.3 + 2.6 * rand() }));
    const oxy = Array.from({ length: 36 }, (_, k) => ({ k, x: lake[0] + 0.3 + 7.4 * rand(), y: bot + 0.3 + 2.4 * rand(), z: -1.2 + 2.4 * rand(), ph: rand() * TAU,
      m: mover(og, ball(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "산소" }) }));
    const fishGeo = new THREE.SphereGeometry(0.32, 16, 10).scale(1, 0.4, 0.3), tailGeo = new THREE.ConeGeometry(0.16, 0.3, 10).rotateZ(Math.PI / 2);
    const fish = [0, 1, 2].map(k => { const g = new THREE.Group(); fh.add(g); part(g, fishGeo, { pal: 'paper', tone: 'mid', name: "물고기" }); part(g, tailGeo, { pal: 'paper', tone: 'mid', name: "물고기", pos: [-0.42, 0, 0] }); return { g, k }; });
    let DOnow = M.EUTRO.DOtop;
    labels.push(mark('runoff', () => V(x0 - 3.3, 0.9, 0)), mark("조류 대발생", () => V(x0 + 2.2, 0.8, -1.2)), mark("바닥 물", () => V(x0 + 4.3, -2.6, 1.6), 'tick'),
      mark('hypoxic', () => DOnow < M.EUTRO.hypoxic ? V(x0 + 1, -2.4, 1.7) : null, 'mark'));
    ups.push(s => {
      const u = M.eutroU(s.c), nu = M.nutrients(u), bl = M.bloom(u), de = M.dead(u), DO = M.bottomDO(u), low = (M.EUTRO.DOtop - DO) / (M.EUTRO.DOtop - M.EUTRO.DOlow);
      DOnow = DO;
      nut.forEach(N => { const v = frac(u * 7 + N.k / nut.length), x = lake[0] - 2.4 + 4.2 * v; N.m.position.set(x, x < lake[0] ? 0.5 - 0.3 * (x - lake[0] + 2.4) / 2.4 : 0.15 - 0.7 * smooth(0, 1, (x - lake[0]) / 1.8), -0.9 + 1.8 * ((N.k * 0.618) % 1)); N.m.scale.setScalar(nu * ends(v, 0.15)); });
      alg.forEach(A => {
        const on = smooth(A.lag * 0.5, A.lag * 0.5 + 0.5, bl > 0 ? bl : 0);
        A.live.position.set(A.x, top + 0.05, A.z); A.live.scale.setScalar(Math.max(on, 0.001)); A.live.visible = on > 0.01;
        const sink = smooth(0.38 + 0.1 * A.lag, 0.56 + 0.1 * A.lag, u);
        A.corpse.position.set(A.x, top - 0.1 - (top - bot - 0.25) * sink, A.z); A.corpse.visible = de > 0.01; A.corpse.scale.setScalar(Math.max(de, 0.001));
      });
      bac.forEach(b => { b.m.position.set(b.x, bot + 0.12, b.z); b.m.visible = de > 0.3; b.m.scale.setScalar(de); });
      oxy.forEach(o => { const deep = (o.y - bot) / (top - bot) < 0.55, gone = deep && o.k / oxy.length < low; o.m.position.set(o.x + 0.1 * Math.sin(TAU * u * 3 + o.ph), o.y + 0.1 * Math.cos(TAU * u * 2 + o.ph), o.z); o.m.visible = !gone; });
      fish.forEach(F => { const t = frac(u * 2 + F.k / 3), y = -1.9 + 0.3 * F.k + 1.3 * low; F.g.position.set(lake[0] + 4 + 3 * Math.sin(TAU * t), Math.min(y, -0.5), -0.6 + 0.6 * F.k); F.g.rotation.y = Math.cos(TAU * t) > 0 ? 0 : Math.PI; });
    });
  }

  // ---------- 8.6 thermal pollution: oxygen solubility against water temperature ----------
  {
    const B = graphBoard(root, { at: [ST.thermal - 5.2, -3.2, 0], x: [0, 35], y: [0, 15], unit: [0.27, 0.4], grid: [5, 1], ticks: [5, 5] });
    const cg = asm('sat', root, { title: "산소 용해도", sub: "담수가 각 온도에서 담을 수 있는 최대 산소량" });
    curve(B, cg, M.doSat, 0, 35, { pal: 'blue', r: 0.045, name: "포화" });
    for (const [T, d] of M.DO_TABLE) putAt(B, dot(cg, { r: 0.06, pal: 'dark', name: `${T} °C` }), T, d, 0.05);
    const pg = asm('warm', root, { title: "강의 수온", sub: `상류 ${M.THERMAL.up} °C, 발전소 배출구 아래 ${M.THERMAL.out} °C` });
    const pt = mover(pg, ball(0.12, 20, 14), { pal: 'red', tone: 'hi', name: "이 물" });
    const th = asm('thermo', root, { title: "온도계", sub: "물이 따뜻할수록 산소를 덜 담습니다" });
    part(th, cyl(0.16, 6.2, 20), { pal: 'paper', tone: 'lo', pos: [ST.thermal + 5.6, 0, 0], name: "온도계", mat: fade('paper', 0.4) });
    part(th, ball(0.3, 20, 14), { pal: 'red', tone: 'mid', pos: [ST.thermal + 5.6, -3.2, 0], name: "전구" });
    const col = mover(th, cyl(0.1, 1, 16), { pal: 'red', tone: 'mid', name: "수은" });
    const g1 = guide(root), g2 = guide(root);
    labels.push(...B.tickLabels({ xName: '°C', yName: "O₂ (mg/L)" }), mark('upstream', () => B.P(M.THERMAL.up, M.doSat(M.THERMAL.up)).add(V(-0.2, 0.55, 0)), 'tick'),
      mark("배출구 아래", () => B.P(M.THERMAL.out, M.doSat(M.THERMAL.out)).add(V(0.5, 0.55, 0)), 'tick'));
    ups.push(s => {
      const T = M.thermT(s.c), d = M.doSat(T); putAt(B, pt, T, d, 0.09); g1.set(B.P(T, 0, 0.02), B.P(T, d, 0.02)); g2.set(B.P(0, d, 0.02), B.P(T, d, 0.02));
      const h = 0.4 + 5.3 * T / 35; col.scale.set(1, h, 1); col.position.set(ST.thermal + 5.6, -3.0 + h / 2, 0);
    });
  }

  // ---------- 8.7 persistent organic pollutants: hopping from the warm tropics to the cold Arctic ----------
  {
    const x0 = ST.pops, Rr = 14, C = V(x0, -Rr - 1.5, 0), a0 = Math.PI / 2 + 0.36, a1 = Math.PI / 2 - 0.36;
    const G = (a, h = 0) => V(C.x + (Rr + h) * Math.cos(a), C.y + (Rr + h) * Math.sin(a), 0);
    const eg = asm('earth', root, { title: "지구 표면", sub: "열대(왼쪽)에서 북극(오른쪽)까지" });
    // a curved slab of crust: the sector of a ring between radii r0 and r1, angles a0 … a1, 3 deep
    const slab = (r0, r1, b0, b1) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r1, b0, b1, false); sh.absarc(0, 0, r0, b1, b0, true); return new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false, curveSegments: 64 }).translate(0, 0, -1.5); };
    part(eg, slab(Rr - 0.9, Rr, a1, a0), { pal: 'base', tone: 'lo', pos: C.toArray(), name: "땅" });
    const ig = asm('ice', root, { title: "북극", sub: "화학 물질이 다시 증발하기에는 너무 춥습니다" });
    part(ig, slab(Rr - 0.02, Rr + 0.2, a1, a1 + 0.2), { pal: 'paper', tone: 'mid', pos: C.toArray(), name: "얼음" });
    const wg = asm('wind', root, { title: "바람", sub: "증기를 극 쪽으로 실어 갑니다" });
    const wa = arrow(wg, 'dark', { r: 0.04, head: 0.3, headR: 0.12, name: "바람" }); setArrow(wa, G(a0 - 0.05, 3.4), G(a1 + 0.12, 3.4).sub(G(a0 - 0.05, 3.4)));
    const mg = asm('popmol', root, { title: "잔류성 유기 오염 물질", sub: "DDT나 PCB: 따뜻한 곳에서 증발하고, 차가운 곳에서 응결하며, 분해되지 않습니다" });
    const toks = Array.from({ length: M.POPS.n }, (_, k) => ({ k, off: (rand() - 0.5) * 0.08, z: (rand() - 0.5) * 2.2, m: mover(mg, new THREE.OctahedronGeometry(0.15), { pal: 'red', tone: 'hi', name: "POP 분자" }) }));
    // the hop sites: shorter hops as it gets colder
    const sites = [0, 0.34, 0.6, 0.8, 0.94].map(f => a0 + (a1 + 0.12 - a0) * f), H = M.POPS.hops;
    labels.push(mark("열대: 증발", () => G(a0 - 0.02, 0.7)), mark("북극: 머묾", () => G(a1 + 0.06, 1.0)), mark('wind', () => G(a0 - 0.15, 3.85), 'tick'));
    ups.push(s => toks.forEach(T => {
      const v = M.popU(s.c, T.k), hop = Math.min(v / 0.8, 1) * H, i = Math.min(Math.floor(hop), H - 1), w = hop - i;
      const a = sites[i] + (sites[i + 1] - sites[i]) * smooth(0, 1, w) + T.off, h = v < 0.8 ? (2.6 - 0.5 * i) * Math.sin(Math.PI * w) : 0;
      T.m.position.copy(G(a, 0.15 + h)); T.m.position.z = T.z; T.m.rotation.set(TAU * v * 2, TAU * v, 0); T.m.scale.setScalar(ends(v, 0.05));
    }));
  }

  // ---------- 8.8 biomagnification: four levels, a tenth of the biomass each, the same toxin each ----------
  {
    const x0 = ST.biomag, y0 = -4, L = M.CHAIN, side = L.map((_, i) => 4.4 * (0.1 ** i) ** (1 / 3));
    const base = i => y0 + side.slice(0, i).reduce((a, b) => a + b, 0);
    const tg = asm('toxin', root, { title: "독소", sub: "지방에 저장되므로 먹는 쪽이 먹이가 지닌 것을 그대로 가집니다" });
    L.forEach((v, i) => {
      const s = side[i], g = asm(`lv_${v.key}`, root, { title: v.name, sub: `독소 ${+M.ppm(i).toPrecision(2)} ppm` });
      part(g, box(s, s, s, 0.03), { pal: i ? 'paper' : 'base', tone: 'mid', pos: [x0, base(i) + s / 2, 0], name: v.name, mat: fade(i ? 'paper' : 'base', 0.35) });
      for (let j = 0; j < M.BIOMAG.dots; j++) part(tg, ball(0.07, 10, 8), { pal: 'red', tone: 'hi', name: "독소", pos: [x0 + (rand() - 0.5) * s * 0.8, base(i) + s * (0.1 + 0.8 * rand()), (rand() - 0.5) * s * 0.8] });
      labels.push(mark(`${v.name}<br>${+M.ppm(i).toPrecision(2)} ppm`, () => V(x0 + side[0] / 2 + 2.0, base(i) + s / 2, side[0] / 2)));
    });
    const eg = asm('eaten', root, { title: "먹기", sub: "독소는 먹이를 따라 올라가며 거의 잃지 않습니다" });
    const pk = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) pk.push({ i, j, m: mover(eg, ball(0.09, 12, 8), { pal: 'red', tone: 'hi', name: "먹이 속의 독소" }), x: (j / 5 - 0.5) * side[i] * 0.7 });
    labels.push(mark(`단계마다 × ${M.FACTOR}`, () => V(x0 - side[0] / 2 - 1.3, base(2), 0.3)));
    ups.push(st => pk.forEach(P => {
      const u = frac(st.c / M.BIOMAG.run + P.j / 6 + P.i / 3), a = V(x0 + P.x, base(P.i) + side[P.i] * 0.6, side[P.i] / 2 + 0.2), b = V(x0, base(P.i + 1) + side[P.i + 1] * 0.5, side[P.i + 1] / 2 + 0.2);
      P.m.position.copy(a).lerp(b, u); P.m.position.y += Math.sin(Math.PI * u) * 0.5; P.m.scale.setScalar(ends(u, 0.1));
    }));
  }

  // ---------- 8.9 a sanitary landfill in section ----------
  {
    const x0 = ST.landfill, W = 9, D = 3;
    const gw = asm('groundwater', root, { title: "지하수", sub: "차단막이 보호하는 대수층" });
    part(gw, box(12, 0.8, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0, -5.2, 0], name: "지하수", mat: fade('blue', 0.45) });
    part(gw, box(12, 1.0, D, 0.02), { pal: 'base', tone: 'faint', pos: [x0, -4.3, 0], name: "원래 토양" });
    const cl = asm('clayliner', root, { title: "다진 점토", sub: "물이 아주 천천히 통과하는 두꺼운 층" });
    part(cl, box(W + 0.6, 0.4, D, 0.02), { pal: 'dark', tone: 'mid', pos: [x0, -3.6, 0], name: "점토 차단막" });
    for (const sx of [-1, 1]) part(cl, box(0.3, 3.6, D, 0.02), { pal: 'dark', tone: 'mid', pos: [x0 + sx * (W / 2 + 0.15), -1.6, 0], name: "점토 벽" });
    const pl = asm('plastic', root, { title: "플라스틱 차단막", sub: "점토 위의 고밀도 폴리에틸렌 막" });
    part(pl, box(W, 0.08, D, 0.01), { pal: 'ink', tone: 'mid', pos: [x0, -3.36, 0], name: "플라스틱 차단막" });
    const pg = asm('leachpipes', root, { title: "침출수 수집", sub: "자갈 속의 구멍 뚫린 관이 액체를 처리 시설로 보냅니다" });
    part(pg, box(W, 0.4, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0, -3.12, 0], name: "자갈" });
    const px = [-3, 0, 3];
    for (const p of px) part(pg, cyl(0.14, D, 16).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', pos: [x0 + p, -3.12, 0], name: "침출수 관" });
    const wc = asm('cells', root, { title: "폐기물 셀", sub: "다져진 쓰레기를 매일 흙으로 덮습니다" });
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) part(wc, box(2.1, 0.8, D - 0.2, 0.04), { pal: 'paper', tone: 'lo', pos: [x0 - 3.3 + c * 2.2, -2.45 + r * 0.95, 0], name: "다져진 폐기물" });
      part(wc, box(W, 0.1, D - 0.1, 0.01), { pal: 'base', tone: 'faint', pos: [x0, -1.98 + r * 0.95, 0], name: "매일의 흙 덮개" });
    }
    const cp = asm('cap', root, { title: "덮개", sub: "점토, 차단막, 잔디가 있는 표토: 비를 막습니다" });
    part(cp, box(W + 0.6, 0.3, D, 0.02), { pal: 'dark', tone: 'mid', pos: [x0, 0.12, 0], name: "점토 덮개" });
    part(cp, box(W + 0.6, 0.35, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0, 0.45, 0], name: "표토" });
    const wl = asm('wells', root, { title: "가스 우물", sub: "매립 가스를 빼내는 관" });
    const wx = [-2.2, 2.2];
    for (const w of wx) { part(wl, cyl(0.12, 4.0, 16), { pal: 'paper', tone: 'mid', pos: [x0 + w, -0.6, 1.62], name: "가스 우물" }); part(wl, cyl(0.12, 0.7, 16).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', pos: [x0 + w + 0.35, 1.4, 1.62], name: "가스관" }); }
    const mg = asm('methane', root, { title: "메테인", sub: "산소 없이 폐기물을 분해하는 세균에서 나옵니다: 태우거나 발전에 씁니다" });
    const lg = asm('leachate', root, { title: "침출수", sub: "폐기물을 스며 지나면서 오염 물질을 얻는 비와 액체" });
    const bub = Array.from({ length: M.FILL.bubbles }, (_, k) => ({ k, w: wx[k % 2], dx: (rand() - 0.5) * 2.6, y: -2.6 + 1.8 * rand(), m: mover(mg, ball(0.1, 12, 8), { pal: 'red', tone: 'hi', name: "메테인" }) }));
    const near = x => px.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a);   // the pipe each drop runs to
    const drp = Array.from({ length: M.FILL.drops }, (_, k) => { const x = (rand() - 0.5) * (W - 0.8); return { k, x, p: near(x), m: mover(lg, new THREE.SphereGeometry(0.08, 12, 8).scale(1, 1.4, 1), { pal: 'blue', tone: 'hi', name: "침출수" }) }; });
    labels.push(mark('cap', () => V(x0 - W / 2 - 1.0, 0.4, 0)), mark("폐기물 셀", () => V(x0 - W / 2 - 1.3, -1.5, 0)), mark("점토 및 플라스틱 차단막", () => V(x0 + W / 2 + 1.9, -3.5, 0)),
      mark("침출수 관", () => V(x0 - W / 2 - 1.3, -3.1, 0), 'tick'), mark('groundwater', () => V(x0 + W / 2 + 1.2, -5.2, 0), 'tick'), mark('methane', () => V(x0 + 2.2, 2.0, 1.62)));
    ups.push(s => {
      bub.forEach(B => { const u = frac(s.c / M.FILL.run + B.k / bub.length), a = smooth(0, 0.5, u); B.m.position.set(x0 + B.w + B.dx * (1 - a), B.y + (-0.6 - B.y) * a * 0.6 + 2.1 * smooth(0.5, 1, u), 1.62 + 0.2 * (1 - a)); B.m.scale.setScalar(ends(u, 0.08)); });
      drp.forEach(Dp => { const u = frac(s.c / M.FILL.run + Dp.k / drp.length), a = smooth(0, 0.7, u); Dp.m.position.set(x0 + Dp.x + (Dp.p - Dp.x) * smooth(0.6, 0.8, u), -0.1 - 3.0 * a, 1.55); Dp.m.scale.setScalar(ends(u, 0.08)); });
    });
  }

  // ---------- 8.10 where US municipal solid waste went in 2018: the landfill bar against the rest ----------
  {
    const B = graphBoard(root, { at: [ST.msw - 4.6, -3.2, 0], x: [0, 5], y: [0, 160], unit: [1.7, 0.04], grid: [0, 20], ticks: [0, 40] });
    const rg = asm('landfillbar', root, { title: "매립", sub: `${M.MSW[0][1]}백만 톤: 전체 폐기물의 절반` });
    const bg = asm('divertbars', root, { title: "매립지에 보내지 않음", sub: "재활용, 에너지용 소각, 퇴비화, 또는 동물과 소화조에 먹임" });
    const red = bars(B, rg, 1, { pal: 'red', name: "매립" }), blue = bars(B, bg, 4, { pal: 'blue', name: "전환됨" });
    labels.push(...B.tickLabels({ xName: '', yName: "백만 톤", xTicks: false }),
      ...M.MSW.map(([, t, n], i) => mark(`${n}<br>${t}`, () => B.P(i + 0.5, 0).add(V(0, -0.55, 0.1)), 'tick')));
    ups.push(s => {
      const u = smooth(0, 1, M.ramp(s.c, M.MSW_RUN.run, M.MSW_RUN.rest));
      red.set([[0.15, 0.85, M.MSW[0][1] * u]]); blue.set(M.MSW.slice(1).map(([, t], i) => [i + 1.15, i + 1.85, t * smooth(0.15 * i, 0.4 + 0.15 * i, u)]));
    });
  }

  // ---------- 8.11 sewage treatment: screen, settling, aeration, settling, disinfection ----------
  {
    const x0 = ST.sewage, X = { screen: -8, primary: -4.6, aeration: 0, secondary: 4.6, disinfect: 7.8, out: 10 }, yW = 0.55;
    const pipeG = asm('sewer', root, { title: "하수관", sub: "가정과 사업장에서 나온 날 하수" });
    part(pipeG, cyl(0.16, 2.2, 16).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', pos: [x0 + X.screen - 1.4, yW, 0], name: "하수관" });
    const sc = asm('screen', root, { title: "스크린", sub: "넝마, 플라스틱, 모래를 걸러 냅니다" });
    for (let k = 0; k < 6; k++) part(sc, cyl(0.03, 1.4, 8), { pal: 'dark', tone: 'mid', pos: [x0 + X.screen, 0.4, -0.6 + k * 0.24], name: "막대" });
    const tank = (key, x, title, sub) => {
      const g = asm(key, root, { title, sub });
      part(g, cyl(1.3, 1.2, 40), { pal: 'paper', tone: 'lo', pos: [x0 + x, 0, 0], name: title, mat: fade('paper', 0.35) });
      part(g, cyl(1.25, 0.18, 40), { pal: 'dark', tone: 'mid', pos: [x0 + x, -0.48, 0], name: "슬러지" });
      return g;
    };
    tank('primary', X.primary, "1차 처리", "침전: 고형물의 약 절반이 슬러지로 가라앉습니다");
    const ae = asm('aeration', root, { title: "2차 처리", sub: "공기를 불어 넣고, 세균이 녹아 있는 유기물을 먹습니다" });
    part(ae, box(3.2, 1.2, 2.4, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 + X.aeration, 0, 0], name: "폭기조", mat: fade('paper', 0.35) });
    tank('secondary', X.secondary, "2차 침전지", "세균이 가라앉으며, 일부는 폭기조로 되돌아갑니다");
    const ds = asm('disinfect', root, { title: "3차 처리와 소독", sub: "질소와 인을 제거하고, 염소나 자외선이 병원체를 죽입니다" });
    part(ds, box(1.6, 1.0, 1.4, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 + X.disinfect, 0, 0], name: "접촉조", mat: fade('paper', 0.35) });
    for (let k = 0; k < 3; k++) part(ds, cyl(0.05, 1.1, 10).rotateX(Math.PI / 2), { pal: 'paper', tone: 'hi', pos: [x0 + X.disinfect - 0.5 + k * 0.5, 0.2, 0], name: "자외선 램프" });
    const og = asm('effluent', root, { title: "처리된 방류수", sub: "강으로 방류하거나 관개용으로 재사용합니다" });
    part(og, box(2.6, 0.1, 3, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + X.out + 1.1, -0.6, 0], name: "강" });
    const rg = asm('organic', root, { title: "유기물", sub: "BOD: 강에서 빼앗아 갈 산소량" });
    const sg = asm('solids', root, { title: "고형물", sub: "슬러지로 가라앉아 처리한 뒤 매립하거나 태우거나 비료로 뿌립니다" });
    const ag = asm('air', root, { title: "공기 방울", sub: "호기성 세균에게 주는 산소" });
    const path = x => x < X.out ? yW : yW - 1.0 * smooth(X.out, X.out + 0.8, x);
    const bodAt = x => { const b = M.STAGES.map(s => s.bod); return x < X.primary - 0.6 ? b[0] : x < X.aeration - 1.5 ? b[0] + (b[1] - b[0]) * smooth(X.primary - 0.6, X.primary + 0.6, x) : x < X.secondary - 1 ? b[1] + (b[2] - b[1]) * smooth(X.aeration - 1.5, X.aeration + 1.5, x) : b[2] + (b[3] - b[2]) * smooth(X.secondary - 0.6, X.secondary + 0.6, x); };
    const parcels = Array.from({ length: M.SEWAGE.n }, (_, k) => ({ k, red: mover(rg, ball(0.2, 16, 10), { pal: 'red', tone: 'hi', name: "유기물" }), sol: mover(sg, ball(0.1, 12, 8), { pal: 'ink', tone: 'mid', name: "입체" }), z: ((k * 0.618) % 1 - 0.5) * 1.2 }));
    const bub = Array.from({ length: 16 }, (_, k) => ({ k, x: (rand() - 0.5) * 2.8, z: (rand() - 0.5) * 2, m: mover(ag, ball(0.07, 10, 8), { pal: 'blue', tone: 'hi', name: "공기" }) }));
    labels.push(mark('screen', () => V(x0 + X.screen, 1.6, 0), 'tick'), mark('primary', () => V(x0 + X.primary, 1.2, 0)), mark('secondary', () => V(x0 + X.aeration, 1.2, 0)),
      mark('clarifier', () => V(x0 + X.secondary, 1.2, 0), 'tick'), mark("3차, 소독", () => V(x0 + X.disinfect + 0.6, 1.75, 0), 'tick'), mark('river', () => V(x0 + X.out + 1.1, -1.0, 1.5), 'tick'),
      mark('sludge', () => V(x0 + X.primary, -0.95, 1.4), 'tick'));
    const x1 = X.screen - 2.4, x2 = X.out + 2.2;
    ups.push(s => {
      parcels.forEach(P => {
        const u = M.sewU(s.c, P.k), x = x1 + (x2 - x1) * u, b = bodAt(x);
        P.red.position.set(x0 + x, path(x), P.z); P.red.scale.setScalar(Math.cbrt(b / M.RAW_BOD) * ends(u, 0.05));
        const drop = smooth(X.primary - 0.4, X.primary + 0.4, x);
        P.sol.position.set(x0 + Math.min(x, X.primary + 0.4 * P.z), path(x) - 0.95 * drop - 0.18, P.z + 0.25); P.sol.scale.setScalar(ends(u, 0.05) * (1 - smooth(X.primary + 1.6, X.primary + 2.4, x)));
      });
      bub.forEach(B => { const u = frac(s.c / 3 + B.k / bub.length); B.m.position.set(x0 + X.aeration + B.x, -0.55 + 1.1 * u, B.z); B.m.scale.setScalar(ends(u, 0.15)); });
    });
  }

  // ---------- 8.12 an LD50 test: five dose groups of 20 rats, deaths recorded, the 50% dose read off ----------
  {
    const T = M.TEST, B = graphBoard(root, { at: [ST.ld50 - 5.0, -2.2, 0], x: [0.5, 3.5], y: [0, 100], unit: [2.9, 0.05], grid: [0.5, 10], ticks: [0.5, 25] });
    const alive = asm('rats', root, { title: "실험 동물", sub: `각 용량군에 쥐 ${T.n}마리` });
    const dead = asm('deaths', root, { title: "사망", sub: "14일 뒤에 센 수" });
    const pts = asm('points', root, { title: "각 집단의 사망 비율", sub: "용량마다 한 점" });
    const fit = asm('fit', root, { title: "맞춘 곡선", sub: "용량의 로그에 대해 S자 모양" });
    const ldg = asm('ldmark', root, { title: "LD50", sub: `절반이 죽는 용량: ${M.LD50_TEST} mg/kg` });
    curve(B, fit, x => 100 * 1 / (1 + (M.LD50_TEST / 10 ** x) ** T.h), 0.5, 3.5, { pal: 'dark', tone: 'mid', r: 0.03, name: "맞춘 곡선" });
    lines(ldg, [...dash(B, 0.5, 50, Math.log10(M.LD50_TEST), 50, 12), ...dash(B, Math.log10(M.LD50_TEST), 0, Math.log10(M.LD50_TEST), 50, 12)], COLOR.red);
    const geo = ball(0.07, 10, 8), groups = T.doses.map((d, g) => {
      const lx = Math.log10(d), cx = B.P(lx, 0).x;
      const rats = Array.from({ length: T.n }, (_, k) => { const p = V(cx - 0.3 + (k % 4) * 0.2, -3.0, 0.6 + Math.floor(k / 4) * 0.2); return { a: part(alive, geo, { pal: 'paper', tone: 'mid', pos: p.toArray(), name: "쥐" }), d: part(dead, geo, { pal: 'red', tone: 'hi', pos: p.toArray(), name: "죽은 쥐" }) }; });
      const pt = dot(pts, { r: 0.1, pal: 'ink', name: `${d} mg/kg` }); putAt(B, pt, lx, 100 * T.deaths[g] / T.n, 0.06);
      return { rats, pt, k: T.deaths[g] };
    });
    labels.push(...[10, 30, 100, 300, 1000].map(d => mark(`${d}`, () => B.P(Math.log10(d), 0).add(V(0, -0.3, 0)), 'tick')),
      ...[25, 50, 75, 100].map(y => mark(`${y}`, () => B.P(0.5, y).add(V(-0.3, 0, 0)), 'tick')),
      mark("용량(mg/kg, 로그 눈금)", () => B.P(2, 0).add(V(0, -0.7, 0)), 'axis'), mark("사망 %", () => B.P(0.5, 100).add(V(0.4, 0.35, 0)), 'axis'),
      mark('LD50', () => B.P(Math.log10(M.LD50_TEST), 50).add(V(0.45, -0.3, 0))));
    ups.push(s => {
      const u = M.testU(s.c);
      groups.forEach(G => {
        const k = M.deadNow(G.k, u);
        G.rats.forEach((r, i) => { r.d.visible = i < k; r.a.visible = !r.d.visible; });
        G.pt.visible = u >= 0.85;
      });
    });
  }

  // ---------- 8.13 dose–response: an effect curve and a lethal curve, the margin between them ----------
  {
    const D = M.DR, B = graphBoard(root, { at: [ST.dose - 4.6, -3.0, 0], x: [D.logMin, D.logMax], y: [0, 100], unit: [2.3, 0.058], grid: [0.5, 10], ticks: [1, 25] });
    const eg = asm('edcurve', root, { title: "유효 용량 곡선", sub: `집단의 절반이 ED50 = ${D.ED50} mg/kg에서 반응합니다` });
    const lg = asm('ldcurve', root, { title: "치사량 곡선", sub: `절반이 LD50 = ${D.LD50} mg/kg에서 죽습니다` });
    const tg = asm('threshold', root, { title: "문턱", sub: "그 아래에서는 측정 가능한 해가 없습니다" });
    curve(B, eg, x => 100 * M.resp(10 ** x, D.ED50), D.logMin, D.logMax, { pal: 'blue', r: 0.045, name: "영향" });
    curve(B, lg, x => 100 * M.resp(10 ** x, D.LD50), D.logMin, D.logMax, { pal: 'red', r: 0.045, name: "사망" });
    lines(root, dash(B, D.logMin, 50, D.logMax, 50, 40), COLOR.axis);
    lines(eg, dash(B, Math.log10(D.ED50), 0, Math.log10(D.ED50), 50, 12), COLOR.blue);
    lines(lg, dash(B, Math.log10(D.LD50), 0, Math.log10(D.LD50), 50, 12), COLOR.red);
    lines(tg, dash(B, Math.log10(M.LETHAL_1), 0, Math.log10(M.LETHAL_1), 20, 8), COLOR.axis);
    const pe = mover(eg, ball(0.11, 20, 14), { pal: 'blue', tone: 'hi', name: "현재의 영향" }), pl = mover(lg, ball(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "현재의 사망" });
    const gl = guide(root);
    labels.push(...[0, 1, 2, 3].map(x => mark(`${10 ** x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), ...[25, 50, 75, 100].map(y => mark(`${y}`, () => B.P(D.logMin, y).add(V(-0.3, 0, 0)), 'tick')),
      mark("용량(mg/kg, 로그 눈금)", () => B.P(1.5, 0).add(V(0, -0.7, 0)), 'axis'), mark("집단의 %", () => B.P(D.logMin, 100).add(V(0.8, 0.35, 0)), 'axis'),
      mark('ED50', () => B.P(Math.log10(D.ED50), 0).add(V(-0.35, 0.3, 0))), mark('LD50', () => B.P(Math.log10(D.LD50), 0).add(V(0.4, 0.3, 0))),
      mark('effect', () => B.P(0.4, 80).add(V(0, 0, 0)), 'tick'), mark('death', () => B.P(3.0, 80).add(V(0.5, 0, 0)), 'tick'), mark('threshold', () => B.P(Math.log10(M.LETHAL_1), 20).add(V(0, 0.3, 0)), 'tick'));
    ups.push(s => { const x = M.doseLog(s.c), d = 10 ** x; putAt(B, pe, x, 100 * M.resp(d, D.ED50), 0.08); putAt(B, pl, x, 100 * M.resp(d, D.LD50), 0.08); gl.set(B.P(x, 0, 0.02), B.P(x, 100, 0.02)); });
  }

  // ---------- 8.14 routes of exposure: breathed in, swallowed, through the skin ----------
  {
    const x0 = ST.health, C = V(x0, 0, 0);
    const bg = asm('body', root, { title: "몸", sub: "여러 물질에 동시에 노출됩니다" });
    part(bg, box(1.9, 2.8, 1.0, 0.4), { pal: 'paper', tone: 'lo', pos: [x0, -0.6, 0], name: "몸통", mat: fade('paper', 0.3) });
    part(bg, ball(0.55, 28, 18), { pal: 'paper', tone: 'mid', pos: [x0, 1.45, 0], name: "머리" });
    for (const sx of [-1, 1]) part(bg, box(0.42, 2.4, 0.45, 0.2), { pal: 'paper', tone: 'lo', pos: [x0 + sx * 1.25, -0.5, 0], name: "팔", mat: fade('paper', 0.5) });
    const lu = asm('lungs', root, { title: "폐", sub: "들이마신 입자와 기체가 해를 끼치는 곳" });
    for (const sx of [-1, 1]) part(lu, new THREE.SphereGeometry(0.42, 24, 16).scale(1, 1.5, 0.7), { pal: 'base', tone: 'mid', pos: [x0 + sx * 0.45, 0.0, 0], name: "폐" });
    const air = rod(lu, { r: 0.05, pal: 'dark', tone: 'mid', name: "기관" }); setRod(air, V(x0, 1.15, 0.2), V(x0, 0.5, 0.2)); air.userData.home = air.position.clone();
    const gu = asm('gut', root, { title: "소화관", sub: "삼킨 물과 음식이 흡수되는 곳" });
    part(gu, new THREE.SphereGeometry(0.4, 24, 16).scale(1.3, 0.8, 0.7), { pal: 'base', tone: 'mid', pos: [x0 + 0.1, -1.3, 0], name: "위" });
    const ig = asm('inhaled', root, { title: "들이마심", sub: "입자상 물질, 오존, 석면 섬유" });
    const sw = asm('swallowed', root, { title: "삼킴", sub: "물과 음식 속의 납, 수은, 병원체" });
    const sk = asm('dermal', root, { title: "피부를 통해", sub: "일부 용제와 농약" });
    const route = pts => new THREE.CatmullRomCurve3(pts.map(p => C.clone().add(V(...p))));
    const R = [[ig, 'red', route([[-3.2, 2.2, 0.6], [-1.4, 1.5, 0.6], [0, 1.2, 0.5], [0, 0.6, 0.3], [-0.45, 0.0, 0.3]]), "입자"],
      [ig, 'red', route([[-3.2, 1.7, 0.4], [-1.2, 1.3, 0.6], [0, 1.15, 0.5], [0.1, 0.6, 0.3], [0.45, -0.1, 0.3]]), "입자"],
      [sw, 'blue', route([[3.2, 1.6, 0.6], [1.2, 1.3, 0.6], [0.1, 1.2, 0.5], [0.0, 0.2, 0.35], [0.1, -1.2, 0.35]]), "오염 물질"],
      [sk, 'dark', route([[3.4, -1.6, 0.6], [2.4, -1.0, 0.5], [1.5, -0.7, 0.3]]), "용매"]];
    const toks = [];
    R.forEach(([g, pal, cv, nm], r) => { for (let k = 0; k < M.ROUTES.n; k++) toks.push({ cv, k, r, m: mover(g, ball(0.08, 12, 8), { pal, tone: 'hi', name: nm }) }); });
    labels.push(mark('inhaled', () => C.clone().add(V(-3.3, 2.6, 0.6))), mark('ingested', () => C.clone().add(V(3.3, 2.0, 0.6))), mark("피부로 흡수됨", () => C.clone().add(V(3.4, -2.0, 0.6)), 'tick'),
      mark('lungs', () => C.clone().add(V(-0.9, -0.2, 0.7)), 'tick'), mark('gut', () => C.clone().add(V(0.9, -1.6, 0.7)), 'tick'));
    ups.push(s => toks.forEach(T => { const u = M.routeU(s.c, T.k + T.r * 0.37); T.m.position.copy(T.cv.getPointAt(u)); T.m.scale.setScalar(ends(u, 0.08)); }));
  }

  // ---------- 8.15 a disease vector: a mosquito carries malaria parasites from person to person ----------
  {
    const x0 = ST.vector, PA = V(x0 - 3.2, 0, 0), PB = V(x0 + 3.2, 0, 0);
    const person = (key, P, title) => {
      const g = asm(key, root, { title, sub: "기생충이 혈액에서 증식한다" });
      part(g, cyl(0.55, 2.6, 28), { pal: 'paper', tone: 'lo', pos: [P.x, -1.6, 0], name: "차체", mat: fade('paper', 0.35) });
      part(g, ball(0.48, 24, 16), { pal: 'paper', tone: 'mid', pos: [P.x, 0.2, 0], name: "머리" });
      part(g, cyl(0.16, 1.6, 14).rotateZ(Math.PI / 2.6), { pal: 'paper', tone: 'mid', pos: [P.x + (P.x < x0 ? 0.85 : -0.85), -1.0, 0.2], rot: [0, 0, P.x < x0 ? 0 : Math.PI], name: "팔" });
      return g;
    };
    person('personA', PA, "사람 A"); person('personB', PB, "사람 B");
    const pg = asm('parasites', root, { title: "플라스모디움", sub: "말라리아 기생충: 단세포 원생생물" });
    const inA = Array.from({ length: 8 }, () => mover(pg, ball(0.08, 10, 8), { pal: 'red', tone: 'hi', name: "기생충" }));
    const inB = Array.from({ length: 8 }, () => mover(pg, ball(0.08, 10, 8), { pal: 'red', tone: 'hi', name: "기생충" }));
    const inM = Array.from({ length: 5 }, () => mover(pg, ball(0.06, 10, 8), { pal: 'red', tone: 'hi', name: "기생충" }));
    const mq = asm('mosquito', root, { title: "얼룩날개모기", sub: "매개체: 기생충을 옮기지만 원인은 아니다" });
    const bug = new THREE.Group(); mq.add(bug);
    part(bug, new THREE.SphereGeometry(0.22, 16, 10).scale(2.2, 0.7, 0.7), { pal: 'ink', tone: 'mid', name: "모기" });
    const wings = [-1, 1].map(sd => { const w = part(bug, box(0.5, 0.02, 0.22, 0.01), { pal: 'paper', tone: 'mid', name: "날개", mat: fade('paper', 0.6) }); w.position.set(0, 0.12, sd * 0.2); return { w, sd }; });
    part(bug, cyl(0.015, 0.4, 6).rotateZ(Math.PI / 2.4), { pal: 'ink', tone: 'mid', pos: [0.55, -0.12, 0], name: "주둥이" });
    const homesA = inA.map((_, k) => V(PA.x + (rand() - 0.5) * 0.6, -2.6 + 2 * rand(), 0.3 * (rand() - 0.5)));
    const homesB = inB.map((_, k) => V(PB.x + (rand() - 0.5) * 0.6, -2.6 + 2 * rand(), 0.3 * (rand() - 0.5)));
    const biteA = V(PA.x + 1.5, -0.55, 0.4), biteB = V(PB.x - 1.5, -0.55, 0.4);
    const fly = (a, b, w, up, z) => { const p = a.clone().lerp(b, smooth(0, 1, w)); p.y += up * Math.sin(Math.PI * w); p.z += z * Math.sin(Math.PI * w); return p; };
    let lv = M.infection(0);
    labels.push(mark('infected', () => (lv.a > 0.5 ? PA.clone().add(V(0, 1.1, 0)) : null)), mark('infected', () => (lv.b > 0.5 ? PB.clone().add(V(0, 1.1, 0)) : null)),
      mark('mosquito', () => bug.position.clone().add(V(0, 0.5, 0)), 'tick'));
    ups.push(s => {
      const u = M.vecU(s.c);
      lv = M.infection(u); const { a, b, load } = lv;
      const p = u < 0.1 ? biteA.clone() : u < 0.4 ? fly(biteA, biteB, (u - 0.1) / 0.3, 2.2, 0) : u < 0.6 ? biteB.clone() : u < 0.9 ? fly(biteB, biteA, (u - 0.6) / 0.3, 1.2, 1.6) : biteA.clone();
      p.y += 0.06 * Math.sin(TAU * u * 16);
      // facing its way: toward A (left) while it bites A and flies back to it, toward B (right) otherwise
      bug.position.copy(p); bug.rotation.y = u < 0.1 || u >= 0.6 ? Math.PI : 0;
      wings.forEach(({ w, sd }) => { w.rotation.x = sd * 0.5 * Math.sin(TAU * u * 64); });
      inA.forEach((m, k) => { m.position.copy(homesA[k]); m.position.y += 0.1 * Math.sin(TAU * (u * 2 + k / 8)); m.scale.setScalar(Math.max(a, 0)); m.visible = a > 0.02; });
      inB.forEach((m, k) => { m.position.copy(homesB[k]); m.position.y += 0.1 * Math.sin(TAU * (u * 2 + k / 8)); m.scale.setScalar(Math.max(b, 0)); m.visible = b > 0.02; });
      inM.forEach((m, k) => { m.position.copy(p).add(V(-0.25 + k * 0.12, 0, 0.18)); m.scale.setScalar(Math.max(load, 0)); m.visible = load > 0.02; });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
