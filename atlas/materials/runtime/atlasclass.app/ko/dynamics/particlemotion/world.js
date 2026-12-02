// The figure: one sheet of graph paper per page, spread along +x so the camera flies from one to the next.
// Color code: red is acceleration (and the moving particle); blue is velocity. Ink and grey are what stays put.
//   open     a particle on an oval: velocity along the path, acceleration toward the middle
//   rect     s(t) = t³ − 9t² + 15t on a line, with s, v and a against t (1.1)
//   brake    a car stopping at constant deceleration, and v against s (1.2)
//   erratic  a v–t graph in three pieces, its area becoming s (1.3)
//   proj     a projectile, its velocity in x and y parts (1.4)
//   nt       a car on a circle: tangential and normal acceleration (1.5)
//   polar    a collar on a turning arm: radial and transverse parts (1.6)
//   pulley   two blocks on one cord: 2s_B + s_A = L (1.7)
//   rel      two cars at a crossing, and B as A sees it (1.8)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, path, trace, dashes, arc, rod, setRod, dot, putAt, V } from '../mech.js';
import { curve, liveCurve, region } from '../kit.js';
import { part, cyl, arrow } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], rect: [30, 0], brake: [60, 0], erratic: [90, 0], proj: [120, 0], nt: [150, 0], polar: [180, 0], pulley: [210, 0], rel: [240, 0] };
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));
const fade = (o, e) => o.scale.setScalar(Math.max(e, 1e-3));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const U = k => M.phase(k, now);

  // ---------- opener: an oval, a particle, its velocity and its acceleration ----------
  {
    const S = sheet(root, { c: SPOT.open, w: 11, h: 7 });
    const g = asm('oPath', root, { title: "경로", sub: "x = 4 cos θ, y = 2.2 sin θ" });
    path(S, g, t => M.opos(t)[0], t => M.opos(t)[1], 0, 2 * Math.PI, { name: "경로" });
    dot(g, { pal: 'dark', r: 0.07, name: "중심" }).position.copy(S.P(0, 0, 0.05));
    const p = asm('oParticle', root, { title: "입자", sub: "위치 r(t)" });
    const pt = dot(p, { pal: 'red', r: 0.16, name: "입자" });
    const pv = asm('oVel', root, { title: "속도", sub: "항상 경로 방향" }), av = arrow(pv, 'blue', { name: "속도" });
    const pa = asm('oAcc', root, { title: "가속도", sub: "여기서는 항상 중심 방향" }), aa = arrow(pa, 'red', { name: "가속도" });
    updates.push(s => {
      const th = 2 * Math.PI * M.phase('open', s), [x, y] = M.opos(th);
      putAt(S, pt, x, y, 0.16); vec(S, av, [x, y], M.ovel(th), 0.45, 0.2); vec(S, aa, [x, y], M.oacc(th), 0.4, 0.22);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<b>a</b>", () => tip(aa), "vec red");
  }

  // ---------- 1.1 rectilinear motion: the particle on its line, and s, v, a against t ----------
  {
    const [cx, cy] = SPOT.rect;
    const L = board(root, { c: [cx, cy + 3], x: [-30, 10], y: [-1, 1], unit: 0.25, k: 1, grid: [5, 0], ticks: [10, 0], names: { xName: "s (m)", yName: '' }, skipY: [] });
    const Sb = board(root, { c: [cx - 4, cy - 1.6], x: [0, 6], y: [-30, 10], unit: 0.5, k: 0.12, grid: [1, 10], ticks: [1, 10], names: { xName: 't', yName: 's' } });
    const Vb = board(root, { c: [cx, cy - 1.6], x: [0, 6], y: [-15, 30], unit: 0.5, k: 0.108, grid: [1, 5], ticks: [1, 15], names: { xName: 't', yName: 'v' } });
    const Ab = board(root, { c: [cx + 4, cy - 1.6], x: [0, 6], y: [-20, 20], unit: 0.5, k: 0.12, grid: [1, 5], ticks: [1, 10], names: { xName: 't', yName: 'a' } });
    labels.push(...L.labels.filter(l => l.cls !== 'axis' || l.html.includes('s')), ...Sb.labels, ...Vb.labels, ...Ab.labels);
    const p = asm('rParticle', root, { title: "입자", sub: "s(t) = t³ − 9t² + 15t" });
    const pt = dot(p, { pal: 'red', r: 0.16, name: "입자" }), av = arrow(p, 'blue', { name: "속도" });
    const gs = asm('rS', root, { title: 's(t)', sub: "위치: 7 m까지 나갔다가 −25 m까지 되돌아간 뒤 다시 나감" });
    curve(Sb, gs, M.s1, 0, 6, { tone: 'mid' }); const ds = dot(gs, { pal: 'red', r: 0.1, name: 's(t)' });
    const gv = asm('rV', root, { title: "v(t) = ds/dt", sub: "t = 1 s와 5 s에서 0: 질점이 되돌아간다" });
    curve(Vb, gv, M.v1, 0, 6, { tone: 'mid' }); const dv = dot(gv, { pal: 'blue', r: 0.1, name: 'v(t)' });
    for (const t of M.STOPS1) putAt(Vb, dot(gv, { pal: 'dark', r: 0.07, name: `t = ${t} s에서 v = 0` }), t, 0, 0.05);
    const ga = asm('rA', root, { title: "a(t) = dv/dt", sub: "직선이며 t = 3 s에서 0을 지난다" });
    curve(Ab, ga, M.a1, 0, 6, { tone: 'mid' }); const da = dot(ga, { pal: 'red', r: 0.1, name: 'a(t)' });
    const tr = trace(L, p, { r: 0.03, pal: 'dark', tone: 'mid' });
    updates.push(s => {
      const u = M.phase('rect', s), t = M.t1(u), e = ends(u);
      putAt(L, pt, M.s1(t), 0, 0.18); vec(L, av, [M.s1(t), 0.45], [M.v1(t), 0], 0.12, 0.2);
      tr.set(tt => M.s1(tt), () => 0.18, 0, t);
      putAt(Sb, ds, t, M.s1(t), 0.08); putAt(Vb, dv, t, M.v1(t), 0.08); putAt(Ab, da, t, M.a1(t), 0.08);
      for (const o of [pt, ds, dv, da]) fade(o, e);
    });
    mark("<i>s</i> 대 <i>t</i>", () => Sb.P(3, 13), 'board'); mark("<i>v</i> 대 <i>t</i>", () => Vb.P(3, 34), 'board'); mark("<i>a</i> 대 <i>t</i>", () => Ab.P(3, 23.5), 'board');
    mark('O', () => L.P(0, -0.75), 'tick');
  }

  // ---------- 1.2 constant deceleration: a car stopping, and its speed against distance ----------
  {
    const [cx, cy] = SPOT.brake;
    const R = sheet(root, { c: [cx, cy + 3.2], w: 11.6, h: 2.4, unit: 1, grid: 0.5 });
    const Gb = board(root, { c: [cx, cy - 1.9], x: [0, 70], y: [0, 30], unit: 0.15, k: 1, grid: [5, 5], ticks: [10, 5], names: { xName: "s (m)", yName: "v (m/s)" } });
    labels.push(...Gb.labels);
    const k = 9.6 / 70, X0 = -5.2;                                            // the road: 70 m drawn as 9.6 m of paper
    ground(R, root, [-5.8, -0.55], [5.8, -0.55], { name: "도로" });
    const c = asm('bCar', root, { title: "자동차", sub: `${M.BRAKE.v0} m/s, ${-M.BRAKE.a} m/s²로 제동` });
    const body = block(R, c, 1.3, 0.45, { name: "자동차 차체" }), cab = block(R, c, 0.7, 0.3, { name: "자동차 실내" });
    const w1 = wheel(R, c, 0.2, { name: "바퀴", d: 0.15, spokes: 2 }), w2 = wheel(R, c, 0.2, { name: "바퀴", d: 0.15, spokes: 2 });
    const av = arrow(c, 'blue', { name: "속도" }), aa = arrow(c, 'red', { name: "가속도" });
    const gc = asm('bCurve', root, { title: "v–s", sub: "v² = v₀² + 2a(s − s₀): 옆으로 누운 포물선" });
    curve(Gb, gc, M.vOfS, 0, M.S_STOP - 1e-6, { tone: 'mid', n: 300 });
    const dp = dot(gc, { pal: 'blue', r: 0.12, name: "현재" });
    const gstop = asm('bStop', root, { title: "정지 거리", sub: `v₀²/(2|a|) = ${M.S_STOP} m` });
    dashes(R, gstop, [X0 + k * M.S_STOP + 0.65, -0.55], [X0 + k * M.S_STOP + 0.65, 0.9]);
    updates.push(s => {
      const t = M.tb(M.phase('brake', s)), sd = M.bs(t), v = M.bv(t), x = X0 + k * sd;
      body.put(x, -0.1); cab.put(x - 0.1, 0.27); w1.put(x - 0.42, -0.35, -sd / 0.2 * k); w2.put(x + 0.42, -0.35, -sd / 0.2 * k);
      vec(R, av, [x + 0.7, 0.75], [v, 0], 0.06, 0.4); vec(R, aa, [x - 0.7, 0.75], [v > 0 ? M.BRAKE.a : 0, 0], 0.2, 0.4);
      putAt(Gb, dp, sd, v, 0.08);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<b>a</b>", () => tip(aa), "vec red");
    mark(`${M.S_STOP} m`, () => R.P(X0 + k * M.S_STOP + 0.65, 1.15), 'tick');
  }

  // ---------- 1.3 erratic motion: the v–t graph, and its area as s ----------
  {
    const [cx, cy] = SPOT.erratic;
    const Vb = board(root, { c: [cx, cy + 2.3], x: [0, 40], y: [0, 25], unit: 0.25, k: 0.6, grid: [5, 5], ticks: [5, 5], names: { xName: "t (s)", yName: "v (m/s)" } });
    const Sb = board(root, { c: [cx, cy - 2.2], x: [0, 40], y: [0, 600], unit: 0.25, k: 0.0233, grid: [5, 100], ticks: [5, 100], names: { xName: "t (s)", yName: "s (m)" } });
    labels.push(...Vb.labels, ...Sb.labels);
    const gv = asm('eV', root, { title: "v–t 그래프", sub: "세 개의 직선 구간: 가속, 순항, 제동" });
    path(Vb, gv, t => t, M.ve, 0, M.T_ER, { n: 140, r: 0.035, tone: 'hi', pal: 'blue', name: 'v(t)' });
    const ga = asm('eArea', root, { title: "그 아래의 넓이", sub: "Δs = ∫ v dt: 100 + 400 + 50 = 550 m" });
    const reg = region(Vb, ga, { pal: 'blue', opacity: 0.22, name: "넓이 = 거리" });
    const gs = asm('eS', root, { title: "s–t 그래프", sub: "기울기가 v: 곡선, 직선, 곡선" });
    const sc = liveCurve(Sb, gs, { pal: 'red', name: 's(t)' }); const ds = dot(gs, { pal: 'red', r: 0.12, name: "현재" }), dv = dot(gv, { pal: 'blue', r: 0.12, name: "현재" });
    updates.push(s => {
      const u = M.phase('erratic', s), t = Math.max(M.te(u), 0.02), e = ends(u);
      reg.set(() => 0, M.ve, 0, t); sc.set(M.se, 0, t); putAt(Sb, ds, t, M.se(t), 0.08); putAt(Vb, dv, t, M.ve(t), 0.08);
      reg.visible = sc.visible = e > 0.05; fade(ds, e); fade(dv, e);
    });
    mark("<i>a</i> = 2 m/s²", () => Vb.P(3, 14), 'tick'); mark("<i>a</i> = 0", () => Vb.P(20, 22.5), 'tick'); mark("<i>a</i> = −4 m/s²", () => Vb.P(36.5, 14), 'tick');
  }

  // ---------- 1.4 a projectile, its velocity split into x and y ----------
  {
    const S = board(root, { c: SPOT.proj, x: [-2, 38], y: [-1, 8], unit: 0.27, k: 1, grid: [1, 1], ticks: [5, 2], names: { xName: "x (m)", yName: "y (m)" } });
    labels.push(...S.labels);
    const gp = asm('pPath', root, { title: "경로", sub: `포물선: 사거리 ${M.RANGE.toFixed(1)} m, 최고점 ${M.H_MAX.toFixed(2)} m` });
    path(S, gp, M.px, M.py, 0, M.T_FLIGHT, { tone: 'lo', pal: 'dark', name: "경로", r: 0.02 });
    const p = asm('pBall', root, { title: "공", sub: `${M.PROJ.v0} m/s로 ${M.PROJ.deg}° 위쪽으로 발사` });
    const pt = dot(p, { pal: 'paper', r: 0.2, name: "공" }), tr = trace(S, p, { pal: 'red', r: 0.035 });
    const gv = asm('pVel', root, { title: "속도와 그 성분", sub: "vₓ는 변하지 않고, v_y는 매초 9.81 m/s씩 줄어든다" });
    const av = arrow(gv, 'blue', { name: "속도" }), ax = thin(gv, 'blue', 'vₓ'), ay = thin(gv, 'blue', 'v_y');
    const ga = asm('pAcc', root, { title: "가속도", sub: "g, 비행 내내 연직 아래로" }), aa = arrow(ga, 'red', { name: 'g' });
    ground(S, root, [-2, 0], [38, 0], { name: "평지" });
    updates.push(s => {
      const u = M.phase('proj', s), t = M.tp(u), x = M.px(t), y = M.py(t), e = ends(u);
      putAt(S, pt, x, y, 0.2); tr.set(M.px, M.py, 0, t);
      vec(S, av, [x, y], [M.VX0, M.pvy(t)], 0.25); vec(S, ax, [x, y], [M.VX0, 0], 0.25); vec(S, ay, [x, y], [0, M.pvy(t)], 0.25);
      vec(S, aa, [x, y], [0, -M.G], 0.12, 0.14); fade(pt, e); for (const a of [av, ax, ay, aa]) a.visible &&= e > 0.5;
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<i>v<sub>x</sub></i>", () => tip(ax), "vec blue"); mark("<i>v<sub>y</sub></i>", () => tip(ay), "vec blue"); mark("<b>g</b>", () => tip(aa), "vec red");
  }

  // ---------- 1.5 normal and tangential: a car on a circle, speeding up and slowing ----------
  {
    const S = sheet(root, { c: SPOT.nt, w: 9, h: 8, unit: 1 });    // the 50 m road drawn as 3 m of paper
    const gp = asm('nPath', root, { title: "도로", sub: `반지름 ${M.NT_R} m의 원` });
    path(S, gp, t => 3 * Math.cos(t), t => 3 * Math.sin(t), 0, 2 * Math.PI, { name: "도로", r: 0.04 });
    dot(gp, { pal: 'dark', r: 0.08, name: "곡률 중심" }).position.copy(S.P(0, 0, 0.05));
    const c = asm('nCar', root, { title: "자동차", sub: "한 바퀴마다 속력이 한 번 커졌다 작아진다" });
    const car = block(S, c, 0.55, 0.32, { name: "자동차" });
    const rad = rod(c, { pal: 'dark', r: 0.016, tone: 'mid', name: "곡률반지름 ρ" });
    const gv = asm('nVel', root, { title: "속도", sub: "진행 방향 uₜ를 따라" }), av = arrow(gv, 'blue', { name: "속도" });
    const gat = asm('nAt', root, { title: "접선 가속도 aₜ", sub: "dv/dt: 속력을 바꾼다" }), at = thin(gat, 'red', 'aₜ');
    const gan = asm('nAn', root, { title: "법선 가속도 aₙ", sub: "v²/ρ: 속도의 방향을 틀며 중심을 향한다" }), an = thin(gan, 'red', 'aₙ');
    const ga = asm('nA', root, { title: "전체 가속도", sub: "a = aₜ uₜ + aₙ uₙ" }), aa = arrow(ga, 'red', { name: "가속도" });
    updates.push(s => {
      const u = M.phase('nt', s), th = M.ntTh(u), x = 3 * Math.cos(th), y = 3 * Math.sin(th);
      const tx = -Math.sin(th), ty = Math.cos(th), nx = -Math.cos(th), ny = -Math.sin(th), A = M.ntAt(u), N = M.ntAn(u);
      car.put(x, y, th); setRod(rad, S.P(0, 0, 0.05), S.P(x, y, 0.05));
      vec(S, av, [x, y], [tx * M.ntV(u), ty * M.ntV(u)], 0.07, 0.4);
      vec(S, at, [x, y], [tx * A, ty * A], 0.2, 0.42); vec(S, an, [x, y], [nx * N, ny * N], 0.2, 0.42);
      vec(S, aa, [x, y], [tx * A + nx * N, ty * A + ny * N], 0.2, 0.44);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<i>a<sub>t</sub></i>", () => tip(at), "vec red"); mark("<i>a<sub>n</sub></i>", () => tip(an), "vec red"); mark("<b>a</b>", () => tip(aa), "vec red");
    mark('ρ', () => { const th = M.ntTh(U('nt')); return S.P(1.5 * Math.cos(th) + 0.25 * Math.sin(th), 1.5 * Math.sin(th) - 0.25 * Math.cos(th)); }, 'vec');
  }

  // ---------- 1.6 polar coordinates: a collar on a turning arm ----------
  {
    const S = sheet(root, { c: SPOT.polar, w: 7, h: 7, unit: 1.15 });
    const ga = asm('cArm', root, { title: "팔", sub: "O를 중심으로 회전: θ(t)" });
    const arm = bar(S, ga, { w: 0.08, name: "팔" }); pin(S, ga, 0, 0, { name: "피벗 O" });
    const gc = asm('cCollar', root, { title: "칼라", sub: "암을 따라 미끄러짐: r(t)" });
    const col = block(S, gc, 0.36, 0.26, { name: "칼라", d: 0.4 }), tr = trace(S, gc, { pal: 'dark', tone: 'mid', r: 0.02, n: 200 });
    const gv = asm('cVel', root, { title: "속도 성분", sub: "v_r = ṙ은 암 방향, v_θ = rθ̇는 암에 수직" });
    const vr = thin(gv, 'blue', 'v_r'), vt = thin(gv, 'blue', 'v_θ'), av = arrow(gv, 'blue', { name: "속도" });
    const gA = asm('cAcc', root, { title: "가속도", sub: "a_r = r̈ − rθ̇², a_θ = rθ̈ + 2ṙθ̇" }), aa = arrow(gA, 'red', { name: "가속도" });
    updates.push(s => {
      const u = M.phase('polar', s), q = M.poRates(u), c = Math.cos(q.th), sn = Math.sin(q.th), x = q.r * c, y = q.r * sn;
      arm.set([-0.3 * c, -0.3 * sn], [2.3 * c, 2.3 * sn]); col.put(x, y, q.th);
      tr.set(uu => M.poR(uu) * Math.cos(M.poTh(uu)), uu => M.poR(uu) * Math.sin(M.poTh(uu)), Math.max(0, u - 0.5), u);
      vec(S, vr, [x, y], [q.vr * c, q.vr * sn], 0.9, 0.5); vec(S, vt, [x, y], [-q.vth * sn, q.vth * c], 0.9, 0.5);
      vec(S, av, [x, y], [q.vr * c - q.vth * sn, q.vr * sn + q.vth * c], 0.9, 0.52);
      vec(S, aa, [x, y], [q.ar * c - q.ath * sn, q.ar * sn + q.ath * c], 0.6, 0.54);
    });
    mark("<i>v<sub>r</sub></i>", () => tip(vr), "vec blue"); mark("<i>v</i><sub>θ</sub>", () => tip(vt), "vec blue"); mark("<b>a</b>", () => tip(aa), "vec red");
    mark('O', () => S.P(-0.3, -0.35), 'mark'); mark('θ', () => { const th = M.poTh(U('polar')); return S.P(0.75 * Math.cos(th / 2), 0.75 * Math.sin(th / 2)); }, 'vec');
    dashes(S, root, [0, 0], [2.9, 0], { name: "θ = 0" });
  }

  // ---------- 1.7 dependent motion: one cord, two blocks ----------
  {
    const S = sheet(root, { c: SPOT.pulley, w: 7, h: 9, unit: 0.9 });
    const CEIL = 3.9, XF = 1.2, XM = -0.4, R = 0.4;                          // fixed pulley at (XF, CEIL − 0.8), movable one at XM
    ground(S, root, [-2.5, CEIL], [2.8, CEIL], { name: "천장", side: -1 });
    const gf = asm('dFixed', root, { title: "고정 도르래", sub: "줄의 방향만 바꾸고 움직이지 않는다" });
    const fp = wheel(S, gf, R, { name: "고정 도르래", d: 0.2, spokes: 3 }); fp.put(XF, CEIL - 0.8);
    const hang = rod(gf, { pal: 'dark', r: 0.03, tone: 'mid', name: "걸이" }); setRod(hang, S.P(XF, CEIL, 0.1), S.P(XF, CEIL - 0.8, 0.1));
    const gc = asm('dCord', root, { title: "줄", sub: "전체 길이 L: 2s_B + s_A = L" });
    const c1 = rod(gc, { pal: 'ink', r: 0.02, name: "끈" }), c2 = rod(gc, { pal: 'ink', r: 0.02, name: "끈" }), c3 = rod(gc, { pal: 'ink', r: 0.02, name: "끈" });
    const gB = asm('dB', root, { title: "블록 B와 그 도르래", sub: "두 가닥이 지탱: 절반만큼 움직인다" });
    const mp = wheel(S, gB, R, { name: "움직도르래", d: 0.2, spokes: 3 }), bB = block(S, gB, 0.9, 0.7, { name: "금속 덩어리 B" }), hb = rod(gB, { pal: 'dark', r: 0.03, tone: 'mid', name: "걸이" });
    const gA = asm('dA', root, { title: "금속 덩어리 A", sub: "자유단에" });
    const bA = block(S, gA, 0.6, 0.6, { name: "금속 덩어리 A", pal: 'paper' });
    const vA = arrow(gA, 'blue', { name: "v_A" }), vB = arrow(gB, 'blue', { name: "v_B" });
    updates.push(s => {
      const u = M.phase('pulley', s), dA = M.puA(u), dB = M.puB(u), yB = -0.6 - dB, yA = 0.2 - dA;
      const sp = 2 * Math.PI * u, vAy = -Math.cos(sp), vBy = -vAy / 2;      // the figure's rates (shape only)
      mp.put(XM, yB + 0.9, dB / R); bB.put(XM, yB); setRod(hb, S.P(XM, yB + 0.35, 0.1), S.P(XM, yB + 0.9, 0.1));
      fp.rotation.z = -dA / R;
      setRod(c1, S.P(XM - R, CEIL, 0.1), S.P(XM - R, yB + 0.9, 0.1)); setRod(c2, S.P(XM + R, yB + 0.9, 0.1), S.P(XF - R, CEIL - 0.8, 0.1));
      setRod(c3, S.P(XF + R, CEIL - 0.8, 0.1), S.P(XF + R, yA + 0.3, 0.1)); bA.put(XF + R, yA);
      vec(S, vA, [XF + R + 0.6, yA], [0, vAy], 0.8, 0.3); vec(S, vB, [XM - 0.85, yB], [0, vBy], 0.8, 0.3);
    });
    mark('A', () => bA.position.clone().add(V(0, 0, 0.3)), 'mark'); mark('B', () => bB.position.clone().add(V(0, 0, 0.3)), 'mark');
    mark("<i>v<sub>A</sub></i>", () => tip(vA), "vec blue"); mark("<i>v<sub>B</sub></i>", () => tip(vB), "vec blue");
  }

  // ---------- 1.8 relative motion: two cars at a crossing ----------
  {
    const [cx, cy] = SPOT.rel;
    const S = sheet(root, { c: [cx - 2.2, cy], w: 8, h: 7, unit: 0.9 }), k = 0.09;    // 1 m/s of velocity → 0.09 m of paper; 1 s of driving → 0.1 m of road per m/s
    const T = sheet(root, { c: [cx + 4, cy + 0.4], w: 4.4, h: 5, unit: 1 });
    const gr = asm('lRoads', root, { title: "교차로", sub: "A는 동쪽으로, B는 북쪽으로 달린다" });
    for (const [a, b] of [[[-4, -0.45], [4, -0.45]], [[-4, 0.45], [4, 0.45]], [[-0.45, -3.5], [-0.45, 3.5]], [[0.45, -3.5], [0.45, 3.5]]]) setRod(rod(gr, { pal: 'dark', r: 0.02, tone: 'lo', name: "도로 가장자리" }), S.P(...a, 0.03), S.P(...b, 0.03));
    const gA = asm('lA', root, { title: "자동차 A", sub: `동쪽으로 ${M.REL.vA[0]} m/s` }), cA = block(S, gA, 0.7, 0.4, { name: "자동차 A" });
    const gB = asm('lB', root, { title: "자동차 B", sub: `북쪽으로 ${M.REL.vB[1]} m/s` }), cB = block(S, gB, 0.4, 0.7, { name: "자동차 B" });
    const aA = arrow(gA, 'blue', { name: "v_A" }), aB = arrow(gB, 'blue', { name: "v_B" });
    const gt = asm('lTri', root, { title: "벡터 삼각형", sub: "v_B = v_A + v_B/A" });
    const tA = arrow(gt, 'blue', { name: "v_A" }), tB = arrow(gt, 'blue', { name: "v_B" }), tR = arrow(gt, 'red', { name: "v_B/A" });
    const O = [-1.4, -1.6];
    vec(T, tB, O, M.REL.vB, k); vec(T, tA, O, M.REL.vA, k, 0.1); vec(T, tR, [O[0] + M.REL.vA[0] * k, O[1]], M.VBA, k, 0.14);
    const ghost = asm('lSeen', root, { title: "A가 본 B", sub: `${M.VBA_MAG} m/s, 서쪽에서 북쪽으로 ${M.VBA_DEG.toFixed(1)}°` });
    const rv = arrow(ghost, 'red', { name: "v_B/A" });
    updates.push(s => {
      const t = M.relT(M.phase('rel', s)), xA = M.REL.vA[0] * t * 0.1, yB = M.REL.vB[1] * t * 0.1;
      cA.put(xA, -0.2); cB.put(0.2, yB); vec(S, aA, [xA + 0.4, -0.2], M.REL.vA, k * 0.8, 0.4); vec(S, aB, [0.2, yB + 0.4], M.REL.vB, k * 0.8, 0.4);
      vec(S, rv, [0.2, yB], M.VBA, k * 0.8, 0.45);
    });
    mark('A', () => cA.position.clone().add(V(0, -0.4, 0.3)), 'mark'); mark('B', () => cB.position.clone().add(V(0.45, 0, 0.3)), 'mark');
    mark("<b>v</b><sub>A</sub>", () => tip(tA), "vec blue"); mark("<b>v</b><sub>B</sub>", () => tip(tB), "vec blue"); mark("<b>v</b><sub>B/A</sub>", () => T.P(O[0] + M.REL.vA[0] * k / 2 + 0.45, O[1] + M.VBA[1] * k / 2 + 0.3), "vec red");
    mark("<b>v</b><sub>B/A</sub>", () => tip(rv), "vec red"); mark('triangle', () => T.P(0, 2.2), 'board');
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
