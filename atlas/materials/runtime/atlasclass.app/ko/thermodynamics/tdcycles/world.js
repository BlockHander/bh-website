// The figure: one scene per cycle, spread along +x. Piston engines are a cylinder beside their P–v loop; the Brayton,
// Rankine and refrigeration cycles are drawn as flow loops of paper components with a stream of beads, and their energy
// as bars or a T–s diagram. Red is heat, blue is work and the cold side.
import * as THREE from 'three';
import { graphBoard, dot, putAt, region } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, swarm, atomGeo, cylinder, energyBars, stream, polyTube, tsDome, mark, live, V } from '../thermo.js';
import { SAT_S, CRIT } from '../props.js';
import * as M from './model.js';

export const ST = { otto: 0, diesel: 30, brayton: 60, rankine: 92, vcr: 128 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const LEGPAL = ['dark', 'red', 'dark', 'blue'];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // a closed piston engine beside its P–v diagram: the cylinder, the loop, the net-work area, the state now
  const pvEngine = (key, X, { S, legs, run, Pmax, names, top, bottom, heatTop }) => {
    const cx = X - 7.6, y0 = -2.4, W = 2.2, D = 1.8, hk = 4.0;
    const cg = asm(`${key}기체`, root, { title: "공기 1 kg", sub: "공기 표준 작동 유체" });
    const pg = asm(`${key}피스톤`, root, { title: "피스톤", sub: "이동 거리가 부피를 결정한다" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 3.9, weight: false });
    const GAS = M.makeGas(24), sw = swarm(cg, atomGeo, GAS.length, { name: "공기", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const hg = asm(`${key}열`, root, { title: "열이 들어가고 나온다", sub: heatTop });
    const qin = arrow(hg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "들어오는 열" }), qout = arrow(hg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "나가는 열" });
    const B = graphBoard(root, { at: [X - 3.0, -2.6, 0], x: [0, 0.9], y: [0, Pmax], unit: [7.6, 4.4 / Pmax], grid: [0.1, Pmax / 10], ticks: [0.2, Pmax / 5] });
    const lg = asm(`${key}고리`, root, { title: names.loop, sub: names.loopSub });
    legs.forEach((L, i) => polyTube(lg, Array.from({ length: 61 }, (_, j) => { const s = L(j / 60); return B.P(s.v, s.P, 0.03); }), { r: 0.03, pal: LEGPAL[i], tone: 'mid', name: names.legs[i] }));
    S.forEach((s, i) => { putAt(B, dot(lg, { r: 0.08, pal: 'ink', name: `상태 ${i + 1}` }), s.v, s.P, 0.05); });
    const wg = asm(`${key}일`, root, { title: "알짜 일", sub: "고리 안쪽의 넓이" });
    region(B, wg, { pal: 'blue', opacity: 0.18, name: "알짜 일" }).set(bottom, top, S[1].v, S[0].v);
    const ng = asm(`${key}현재`, root, { title: "지금의 상태", sub: "사이클당 한 바퀴" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "현재 상태" });
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>P</i> (kPa)", skipY: [Pmax] }),
      ...S.map((s, i) => mark(`${i + 1}`, () => B.P(s.v, s.P).add(V(i === 0 || i === 3 ? 0.25 : -0.3, 0.3, 0)), 'board')),
      live(() => V(cx, y0 + 4.5, 0), () => { const s = M.cycleAt(legs, cur, run); return `${s.T.toFixed(0)} K · ${s.P.toFixed(0)} kPa`; }));
    ups.push(s => {
      const st = M.cycleAt(legs, s.c, run), h = st.v * hk, u = M.frac(s.c / run) * 4 - st.i;
      c0.set(h); putAt(B, sd, st.v, st.P, 0.1);
      sw.begin(); GAS.forEach(g => { M.gasAt(g, s.c / run * 4 * Math.sqrt(st.T / 600), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      const a = Math.sin(Math.PI * Math.min(Math.max(u, 0), 1));
      setArrow(qin, tmp.set(cx - W / 2 - 1.7, y0 + h / 2 + 0.2, 0), tmp2.set(1.4, 0, 0), st.i === 1 ? a : 0);
      setArrow(qout, tmp.set(cx + W / 2 + 0.2, y0 + h / 2, 0), tmp2.set(1.4, 0, 0), st.i === 3 ? a : 0);
    });
    return B;
  };
  const isenP = (a, k = M.AIR.k) => v => a.P * (a.v / v) ** k;

  // ---------- 7.1 the Otto cycle ----------
  {
    const S = M.OT_S;
    const B = pvEngine('ot', ST.otto, { S, legs: M.OT_LEGS, run: M.OT.run, Pmax: 5000, heatTop: "일정한 부피에서 열이 더해지고(불꽃) 일정한 부피에서 방출된다",
      names: { loop: "오토 사이클", loopSub: "등엔트로피 곡선 두 개와 정적 과정 두 개", legs: ["등엔트로피 압축", "일정한 부피에서 열 흡수", "등엔트로피 팽창", "일정한 부피에서 열 방출"] },
      bottom: isenP(S[0]), top: isenP(S[2]) });
    labels.push(mark(`<i>r</i> = ${M.OT.r}`, () => B.P(0.5, 4000), "vec blue"), mark(`η = ${f(100 * M.OT_ETA, 1)}%`, () => B.P(0.5, 3400), 'board'));
  }

  // ---------- 7.2 the Diesel cycle ----------
  {
    const S = M.DI_S;
    const B = pvEngine('di', ST.diesel, { S, legs: M.DI_LEGS, run: M.DI.run, Pmax: 6000, heatTop: "일정한 압력에서 열이 더해진다(분사되며 연료가 탐)",
      names: { loop: "디젤 사이클", loopSub: "일정한 압력에서 열 흡수", legs: ["등엔트로피 압축", "일정한 압력에서 열 흡수", "등엔트로피 팽창", "일정한 부피에서 열 방출"] },
      bottom: isenP(S[0]), top: v => v < S[2].v ? S[1].P : isenP(S[2])(v) });
    labels.push(mark(`<i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}`, () => B.P(0.5, 4800), "vec blue"), mark(`η = ${f(100 * M.DI_ETA, 1)}%`, () => B.P(0.5, 4100), 'board'));
  }

  // ---------- 7.3 the Brayton cycle: compressor, combustor, turbine on one shaft ----------
  {
    const X = ST.brayton, y = 0.6;
    const horiz = (r1, r2, L) => new THREE.CylinderGeometry(r2, r1, L, 40).rotateZ(-Math.PI / 2);   // r1 at −x, r2 at +x
    const cg = asm('compressor', root, { title: "압축기", sub: `${M.BR.T1} K로 들어가 ${f(M.BR_T2, 1)} K로 나옴, 압력 ×${M.BR.rp}` });
    part(cg, horiz(1.2, 0.65, 2.4), { pal: 'paper', tone: 'mid', name: "압축기", mat: shadeMat('paper', { opacity: 0.6 }), pos: [X - 6.6, y, 0] });
    const bg = asm('combustor', root, { title: "연소실", sub: `일정한 압력에서 ${M.BR.T3} K까지 열 흡수` });
    part(bg, horiz(0.65, 0.65, 2.0), { pal: 'red', tone: 'mid', name: "연소기", mat: shadeMat('red', { opacity: 0.45 }), pos: [X - 4.4, y, 0] });
    const tg = asm('turbine', root, { title: "터빈", sub: `${M.BR.T3} K로 들어가 ${f(M.BR_T4, 1)} K로 나옴` });
    part(tg, horiz(0.65, 1.25, 2.4), { pal: 'paper', tone: 'mid', name: "터빈", mat: shadeMat('paper', { opacity: 0.6 }), pos: [X - 2.2, y, 0] });
    const sg = asm('shaft', root, { title: "자루", sub: `터빈이 압축기를 구동하며, 터빈 일의 ${f(100 * M.BR_BWR, 1)}%가 되돌아간다` });
    part(sg, cyl(0.1, 7.4, 16).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', name: "축", pos: [X - 3.4, y - 1.7, 0] });
    for (const x of [X - 6.6, X - 2.2]) part(sg, box(0.18, 1.0, 0.18, 0.02), { pal: 'base', tone: 'mid', name: "축", pos: [x, y - 1.2, 0] });
    part(sg, box(1.2, 1.2, 1.2, 0.06), { pal: 'dark', tone: 'mid', name: "발전기", pos: [X + 0.6, y - 1.7, 0] });
    const ag = asm('airflow', root, { title: `공기 ${M.BR.m} kg/s`, sub: "차갑게 들어와 뜨겁게 나감: 열린 사이클을 닫힌 것으로 모형화" });
    const n1 = 12, n2 = 12;
    const s1 = stream(ag, [V(X - 8.6, y, 0), V(X - 5.4, y, 0)], n1, { pal: 'blue', name: "압축된 공기", r: 0.1 });
    const s2 = stream(ag, [V(X - 5.4, y, 0), V(X - 0.2, y, 0)], n2, { pal: 'red', name: "뜨거운 기체", r: 0.1 });
    const bx = [X + 3.0, X + 4.2, X + 5.4], K = 0.005;
    const eb = asm('bwork', root, { title: "킬로그램당 일", sub: `터빈 ${f(M.BR_WT, 1)}, 압축기 ${f(M.BR_WC, 1)}, 알짜 ${f(M.BR_W, 1)} kJ/kg` });
    const setB = energyBars(eb, bx, -0.6, { k: K, pals: ['red', 'blue', 'dark'], names: ["터빈 일", "압축기 일(되돌려 받음)", "알짜 일"] });
    labels.push(mark('1', () => V(X - 8.0, y + 0.6, 0), 'board'), mark('2', () => V(X - 5.4, y + 0.8, 0), 'board'), mark('3', () => V(X - 3.4, y + 0.8, 0), 'board'), mark('4', () => V(X - 0.6, y + 1.5, 0), 'board'),
      mark("<i>w</i><sub>T</sub>", () => V(bx[0], -1.0, 0.6), "vec red"), mark("<i>w</i><sub>C</sub>", () => V(bx[1], 0.0 - 0.6 + 0.4, 0.6), "vec blue"), mark("<i>w</i><sub>net</sub>", () => V(bx[2], -1.0, 0.6), 'tick'),
      mark(`${f(M.BR_WT, 1)}`, () => V(bx[0], -0.6 + M.BR_WT * K + 0.35, 0.6), 'tick'), mark(`−${f(M.BR_WC, 1)}`, () => V(bx[1], -0.6 - M.BR_WC * K - 0.35, 0.6), 'tick'), mark(`${f(M.BR_W, 1)} kJ/kg`, () => V(bx[2] + 0.3, -0.6 + M.BR_W * K + 0.35, 0.6), 'tick'),
      mark(`η = ${f(100 * M.BR_ETA, 1)}%`, () => V(X - 4.4, y + 2.0, 0), 'board'));
    ups.push(s => {
      const p = s.c / M.BR.run;
      s1.set(i => [(i / n1 + 2 * p) % 1, 1]); s2.set(i => [(i / n2 + 2.5 * p) % 1, 1.25]);
      const g = M.smooth(0.05, 0.5, M.frac(p / 2)) * (1 - M.smooth(0.9, 0.99, M.frac(p / 2)));
      setB([M.BR_WT * g, -M.BR_WC * g, M.BR_W * g]);
    });
  }

  // ---------- 7.4 the Rankine cycle: the plant as a loop, and the cycle on water's T–s diagram ----------
  {
    const X = ST.rankine, L = X - 10.0, Rr = X - 5.6, T = 2.2, Bt = -2.2;
    const pg = asm('plant', root, { title: "증기 발전소", sub: "보일러, 터빈, 응축기, 펌프: 물이 돈다" });
    const loop = [V(L, Bt, 0), V(L, T, 0), V(Rr, T, 0), V(Rr, Bt, 0), V(L, Bt, 0)];
    for (let i = 0; i < 4; i++) polyTube(pg, [loop[i], loop[i + 1]], { r: 0.06, pal: 'base', tone: 'lo', name: "관" });
    const flow = stream(pg, loop, 26, { pal: 'blue', name: "물과 증기", r: 0.1 });
    const bo = asm('boiler', root, { title: "보일러", sub: `${M.RK.PH / 1000} MPa에서 열 흡수: ${f(M.RK_QIN, 1)} kJ/kg` });
    part(bo, box(1.4, 2.8, 1.4, 0.06), { pal: 'red', tone: 'mid', name: "보일러", mat: shadeMat('red', { opacity: 0.5 }), pos: [L, 0.2, 0] });
    const tu = asm('rturbine', root, { title: "터빈", sub: `증기를 ${M.RK.PL} kPa까지 팽창시킴: ${f(M.RK_WT, 1)} kJ/kg 방출` });
    part(tu, new THREE.CylinderGeometry(0.5, 1.1, 2.2, 40), { pal: 'paper', tone: 'mid', name: "터빈", mat: shadeMat('paper', { opacity: 0.6 }), pos: [Rr, 0.9, 0] });
    const co = asm('condenser', root, { title: "응축기", sub: `${f(M.RK_T1, 1)} °C에서 열 방출: ${f(M.RK_QOUT, 1)} kJ/kg` });
    part(co, box(1.6, 1.5, 1.4, 0.06), { pal: 'blue', tone: 'mid', name: "응축기", mat: shadeMat('blue', { opacity: 0.5 }), pos: [Rr, -1.4, 0] });
    const pu = asm('pump', root, { title: "펌프", sub: `액체를 ${M.RK.PH / 1000} MPa까지: 겨우 ${f(M.RK_WP, 2)} kJ/kg` });
    part(pu, cyl(0.45, 0.8, 30).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "주유기", pos: [(L + Rr) / 2, Bt, 0] });
    const ar = asm('rflows', root, { title: "들어가고 나가는 에너지", sub: "열 흡수, 일 방출, 열 방출, 약간의 일 흡수" });
    setArrow(arrow(ar, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "들어오는 열" }), V(L - 2.2, 0.2, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'blue', { r: 0.06, head: 0.26, headR: 0.14, name: "나가는 일" }), V(Rr + 1.2, 0.9, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "방출한 열" }), V(Rr + 0.9, -1.4, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "펌프 일" }), V((L + Rr) / 2, Bt - 1.4, 0), V(0, 0.85, 0));
    // the T–s diagram (T in kelvins)
    const B = graphBoard(root, { at: [X - 2.4, -2.6, 0], x: [0, 9], y: [0, 700], unit: [0.75, 0.0063], grid: [1, 50], ticks: [2, 100] });
    const dg = asm('rdome', root, { title: "물의 T–s 선도", sub: "포화 돔" });
    tsDome(B, dg, SAT_S, CRIT, { dot, putAt, yOf: t => t + M.K0 });
    const K = t => t + M.K0, TL = M.RK_T1, TB = M.RK_TB;
    const heatLiq = SAT_S.filter(r => r[0] > TL && r[0] < TB).map(r => [r[1], r[0]]);
    const path = [[M.RK_S1, TL], [M.RK_S1, TL + 0.1], ...heatLiq, [M.RK_SB[0], TB], [M.RK_SB[1], TB], ...M.RK_SUPER.slice(1).map(([t, s]) => [s, t]), [M.RK_S3, TL], [M.RK_S1, TL]];
    const pts = path.map(([s, t]) => B.P(s, K(t), 0.04));
    const cyg = asm('rcycle', root, { title: "이상적인 랭킨 사이클", sub: "펌프, 보일러, 등엔트로피 터빈, 응축기" });
    const iTop = path.length - 3;
    polyTube(cyg, pts.slice(1, iTop + 1), { r: 0.035, pal: 'red', name: "열 흡수: 보일러" });
    polyTube(cyg, [pts[iTop], pts[iTop + 1]], { r: 0.035, pal: 'dark', name: "등엔트로피 팽창: 터빈" });
    polyTube(cyg, [pts[iTop + 1], pts[iTop + 2]], { r: 0.035, pal: 'blue', name: "열 방출: 응축기" });
    [[M.RK_S1, TL, '1', [-0.3, -0.3]], [M.RK_SB[0], TB, '', [0, 0]], [M.RK_S3, M.RK.T3, '3', [0.3, 0.3]], [M.RK_S3, TL, '4', [0.3, -0.3]]].forEach(([s, t, nm, o]) => { if (nm) labels.push(mark(nm, () => B.P(s, K(t)).add(V(o[0], o[1], 0)), 'board')); });
    // the state now: along the path by arc length
    const seg = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), Ltot = seg.reduce((a, b) => a + b, 0);
    const ng = asm('rnow', root, { title: "지금의 물", sub: "발전소를 한 바퀴" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "현재 상태" });
    labels.push(...B.tickLabels({ xName: "<i>s</i> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [700] }),
      mark(`${M.RK.T3} °C, ${M.RK.PH / 1000} MPa`, () => B.P(M.RK_S3, K(M.RK.T3)).add(V(1.7, 0.45, 0)), 'tick'), mark(`<i>x</i><sub>4</sub> = ${f(M.RK_X4, 4)}`, () => B.P(M.RK_S3, K(TL)).add(V(0.9, 0.3, 0)), 'tick'),
      mark(`η = ${f(100 * M.RK_ETA, 1)}%`, () => B.P(4.4, 120), 'board'));
    ups.push(s => {
      const u = M.rkU(s.c);
      flow.set(i => [(i / 26 + 2 * u) % 1, 1]);
      let d = u * Ltot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
      sd.position.copy(pts[i]).lerp(pts[i + 1], Math.min(d / seg[i], 1)); sd.position.z = 0.1;
    });
  }

  // ---------- 7.5 the vapor-compression refrigeration cycle ----------
  {
    const X = ST.vcr, L = X - 9.0, Rr = X - 3.6, T = 2.2, Bt = -2.2;
    const lp = asm('vloop', root, { title: "순환하는 R-134a", sub: `${M.VC.m} kg/s, ${M.VC.PL / 1000}와 ${M.VC.PH / 1000} MPa 사이` });
    const loop = [V(Rr, Bt, 0), V(Rr, T, 0), V(L, T, 0), V(L, Bt, 0), V(Rr, Bt, 0)];
    for (let i = 0; i < 4; i++) polyTube(lp, [loop[i], loop[i + 1]], { r: 0.06, pal: 'base', tone: 'lo', name: "관" });
    const flow = stream(lp, loop, 24, { pal: 'blue', name: "냉매", r: 0.1 });
    const cg = asm('vcomp', root, { title: "압축기", sub: `${f(M.VC_T1, 1)} °C에서 ${f(M.VC_T2, 1)} °C까지 증기, 등엔트로피` });
    part(cg, cyl(0.7, 1.6, 36), { pal: 'dark', tone: 'mid', name: "압축기", pos: [Rr, 0, 0] });
    const kg = asm('vcond', root, { title: "응축기", sub: `방으로 열 방출, ${f(M.VC_T3, 1)} °C에서 응축` });
    part(kg, box(3.2, 0.9, 1.3, 0.06), { pal: 'red', tone: 'mid', name: "응축기", mat: shadeMat('red', { opacity: 0.5 }), pos: [(L + Rr) / 2, T, 0] });
    const vg = asm('valve', root, { title: "팽창 밸브", sub: `교축: h는 ${f(M.VC_H3, 2)} kJ/kg으로 일정, 압력은 떨어짐` });
    part(vg, box(0.8, 0.8, 0.8, 0.06), { pal: 'base', tone: 'mid', name: "팽창 밸브", pos: [L, 0, 0] });
    const eg = asm('vevap', root, { title: "증발기", sub: `냉장고 안쪽, ${f(M.VC_T1, 1)} °C에서 끓음` });
    part(eg, box(3.2, 0.9, 1.3, 0.06), { pal: 'blue', tone: 'mid', name: "증발기", mat: shadeMat('blue', { opacity: 0.5 }), pos: [(L + Rr) / 2, Bt, 0] });
    setArrow(arrow(kg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "나가는 열" }), V((L + Rr) / 2, T + 0.6, 0), V(0, 1.2, 0));
    setArrow(arrow(eg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "들어오는 열" }), V((L + Rr) / 2, Bt - 1.8, 0), V(0, 1.2, 0));
    setArrow(arrow(cg, 'blue', { r: 0.06, head: 0.26, headR: 0.14, name: "들어가는 일" }), V(Rr + 2.0, 0, 0), V(-1.2, 0, 0));
    const bx = [X + 0.6, X + 1.8, X + 3.0], Kb = 0.35;
    const eb = asm('vbars', root, { title: "에너지 유량", sub: `Q̇_L + Ẇ = Q̇_H: ${f(M.VC_QL, 2)} + ${f(M.VC_W, 2)} = ${f(M.VC_QH, 2)} kW` });
    const setB = energyBars(eb, bx, -2.2, { k: Kb, pals: ['red', 'blue', 'red'], names: ["제거한 열, Q_L", "압축기 동력, W", "방출한 열, Q_H"] });
    labels.push(mark('1', () => V(Rr + 0.35, Bt + 0.4, 0), 'board'), mark('2', () => V(Rr + 0.35, T - 0.4, 0), 'board'), mark('3', () => V(L - 0.35, T - 0.4, 0), 'board'), mark('4', () => V(L - 0.35, Bt + 0.4, 0), 'board'),
      mark("<i>Q̇</i><sub>L</sub>", () => V(bx[0], -2.6, 0.6), "vec red"), mark("<i>Ẇ</i>", () => V(bx[1], -2.6, 0.6), "vec blue"), mark("<i>Q̇</i><sub>H</sub>", () => V(bx[2], -2.6, 0.6), "vec red"),
      mark(`${f(M.VC_QL, 2)}`, () => V(bx[0], -2.2 + M.VC_QL * Kb + 0.35, 0.6), 'tick'), mark(`${f(M.VC_W, 2)}`, () => V(bx[1], -2.2 + M.VC_W * Kb + 0.35, 0.6), 'tick'), mark(`${f(M.VC_QH, 2)} kW`, () => V(bx[2] + 0.3, -2.2 + M.VC_QH * Kb + 0.35, 0.6), 'tick'),
      mark(`COP<sub>R</sub> = ${f(M.VC_COP, 2)}`, () => V((L + Rr) / 2, 0, 0), 'board'));
    ups.push(s => {
      const p = s.c / M.VC.run;
      flow.set(i => [(i / 24 + 2 * p) % 1, 1]);
      const g = M.smooth(0.05, 0.5, M.frac(p / 2)) * (1 - M.smooth(0.9, 0.99, M.frac(p / 2)));
      setB([M.VC_QL * g, M.VC_W * g, M.VC_QH * g]);
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
