// The figure: one sheet of graph paper per page, spread along +x.
// Color code: blue is velocity, red is acceleration (and the point the page is about); ink is what stays put.
//   open      a wheel rolling: the velocity of its points grows from zero at the ground (chapter opener)
//   spin      a flywheel spun up, coasting and stopped; ω against t, the area is θ (5.1)
//   gears     two gears in mesh: one speed where the teeth meet (5.2)
//   crank     a slider-crank: v_B = v_A + ω × r (5.3)
//   ladder    a ladder sliding down a wall about its instantaneous center (5.4)
//   crankacc  the same slider-crank's accelerations (5.5)
//   roll      a disk rolling faster and faster: its contact point accelerates straight up (5.6)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, trace, dashes, liveDashes, path, ball, dot, putAt, V } from '../mech.js';
import { curve, region } from '../kit.js';
import { arrow, part, box } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], spin: [30, 0], gears: [60, 0], crank: [90, 0], ladder: [120, 0], crankacc: [150, 0], roll: [180, 0] };
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));
const deg = r => r * 180 / Math.PI;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // ---------- opener: a rolling wheel and the velocity of its points (1 m drawn 2.6 m) ----------
  {
    const [cx, cy] = SPOT.open, k = 2.6, R = M.WH.r * k, kv = 0.4, y0 = -1.6;
    const S = sheet(root, { c: [cx, cy + 0.2], w: 11, h: 5 });
    ground(S, root, [-5.3, y0], [5.3, y0], { name: "道路" });
    const gw = asm('wWheel', root, { title: "車輪", sub: `半径 ${M.WH.r} m、滑らずに ${M.WH.v} m/s で転がる` }), wh = wheel(S, gw, R, { name: "車輪", spokes: 4 });
    const gv = asm('wVel', root, { title: "各点の速度", sub: "それぞれ ω × (地面の接触点からの距離)" });
    const hs = [0.5, 1, 1.5, 2], va = hs.map(h => arrow(gv, 'blue', { name: h === 1 ? "中心の速度" : "ある点の速度" }));
    const side = [0, Math.PI].map(a => ({ a, ar: arrow(gv, 'blue', { name: "リム上の点の速度" }) }));
    const gi = asm('wIC', root, { title: "接触点", sub: "一瞬静止している: すべての速度はそのまわりの回転である" });
    const ic = dot(gi, { pal: 'red', r: 0.11, name: "接触点" }), dl = liveDashes(S, gi, { n: 14 });
    const gc = asm('wCyc', root, { title: "リム上の一点", sub: "サイクロイドを描き、接地するたびに止まる" });
    const pt = ball(S, gc, 0.1, { pal: 'red', name: "リム上の点" }), tr = trace(S, gc, { r: 0.025, n: 160 });
    const x0 = -4.1, pos = d => [x0 + k * d, y0 + R], rimPt = d => { const [x, y] = pos(d), th = -k * d / R - Math.PI / 2; return [x + R * Math.cos(th), y + R * Math.sin(th)]; };
    updates.push(s => {
      const u = M.phase('open', s), d = M.whX(u), [x, y] = pos(d), e = ends(u);
      wh.put(x, y, -k * d / R); wh.scale.setScalar(Math.max(e, 1e-3));
      hs.forEach((h, i) => { vec(S, va[i], [x, y0 + h * R], [M.W_WH * h * M.WH.r, 0], kv * e, 0.45); });
      side.forEach(({ a, ar }) => vec(S, ar, [x + R * Math.cos(a), y + R * Math.sin(a)], M.rimV(a), kv * e, 0.45));
      putAt(S, ic, x, y0, 0.06); ic.visible = e > 0.5; dl.set([x, y0], [x + 2 * M.WH.v * kv * e, y0 + 2 * R]);
      const p = rimPt(d); pt.put(...p); pt.visible = e > 0.5; tr.set(dd => rimPt(dd)[0], dd => rimPt(dd)[1], 0, Math.max(d, 1e-4));
    });
    mark("<b>v</b><sub>上端</sub> = 2<i>v</i>", () => tip(va[3]), "vec blue"); mark("<b>v</b><sub>G</sub>", () => tip(va[1]), "vec blue");
    mark('IC', () => ic.position.clone().add(V(-0.35, -0.3, 0.2)), "vec red");
  }

  // ---------- 5.1 a flywheel: spun up, coasting, stopped (1 m drawn 4.5 m) ----------
  {
    const [cx, cy] = SPOT.spin, R = M.FW.r * 4.5, C = [-3.2, 0];
    const S = sheet(root, { c: [cx - 2.6, cy], w: 5.4, h: 5 }); C[0] = -2.6;
    const Gb = board(root, { c: [cx + 3.2, cy - 0.2], x: [0, M.FW_TOT + 0.2], y: [0, 7], unit: 1.0, k: 3.6 / 7, grid: [0.5, 1], ticks: [1, 2], names: { xName: "t (s)", yName: "ω (rad/s)" } });
    labels.push(...Gb.labels);
    const gw = asm('fWheel', root, { title: "はずみ車", sub: `半径 ${M.FW.r} m、固定された車軸まわりに回る` }), fwh = wheel(S, gw, R, { name: "はずみ車", spokes: 3 });
    fwh.put(C[0] + 2.6, C[1]);
    const gp = asm('fPoint', root, { title: "リム上の点", sub: "リムに沿って v = ωr" }), pt = ball(S, gp, 0.12, { pal: 'red', name: "円周上の点" }), av = arrow(gp, 'blue', { name: "速度" });
    const ga = asm('fAcc', root, { title: "その加速度", sub: "aₜ = αr はリムに沿い、aₙ = ω²r は車軸に向かう" }), at = thin(ga, 'red', 'aₜ'), an = thin(ga, 'red', 'aₙ'), aa = arrow(ga, 'red', { name: "加速度" });
    const gg = asm('fGraph', root, { title: "ω と t の関係", sub: "傾きが α、その下の面積が回った角 θ" });
    curve(Gb, gg, t => M.fw(t).w, 0, M.FW_TOT, { tone: 'mid', n: 200 });
    const reg = region(Gb, gg, { pal: 'blue', opacity: 0.25, name: "θ、面積" }), dp = dot(gg, { pal: 'blue', r: 0.09, name: "現在" });
    updates.push(s => {
      const t = M.fwT(M.phase('spin', s)), { w, al, th } = M.fw(t), c = [C[0] + 2.6, C[1]];
      fwh.rotation.z = th; const a = th + Math.PI / 2, p = [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)], ut = [-Math.sin(a), Math.cos(a)], un = [-Math.cos(a), -Math.sin(a)];
      pt.put(...p); vec(S, av, p, [ut[0] * w * M.FW.r, ut[1] * w * M.FW.r], 0.55, 0.5);
      const aT = al * M.FW.r, aN = w * w * M.FW.r, ka = 0.11;
      vec(S, at, p, [ut[0] * aT, ut[1] * aT], ka, 0.55); vec(S, an, p, [un[0] * aN, un[1] * aN], ka, 0.55); vec(S, aa, p, [ut[0] * aT + un[0] * aN, ut[1] * aT + un[1] * aN], ka, 0.6);
      reg.set(() => 0, tt => M.fw(tt).w, 0, Math.max(t, 1e-3)); putAt(Gb, dp, t, w, 0.08);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<b>a</b>", () => tip(aa), "vec red");
    mark("α = 3", () => Gb.P(0.55, 4.6), 'tick'); mark("α = −3", () => Gb.P(M.FW_TOT - 0.75, 4.6), 'tick');
  }

  // ---------- 5.2 two gears in mesh (1 m drawn 6 m) ----------
  {
    const [cx, cy] = SPOT.gears, k = 6, rA = M.GR.rA * k, rB = M.GR.rB * k, cA = [-1.6, 0], cB = [cA[0] + rA + rB, 0];
    const S = sheet(root, { c: [cx, cy], w: 8.4, h: 4.6 });
    const gear = (g, r, nT, off, pal, name) => {
      const w = wheel(S, g, r, { name, spokes: nT > 10 ? 3 : 2, pal, d: 0.25 });
      for (let i = 0; i < nT; i++) { const a = off + 2 * Math.PI * i / nT, t = part(w, box(0.22, 0.2, 0.25, 0.02), { pal, tone: 'hi', name: `${name} 歯` }); t.position.set((r * S.ux + 0.07) * Math.cos(a), (r * S.ux + 0.07) * Math.sin(a), 0); t.rotation.z = a; }
      return w;
    };
    const gA = asm('gA', root, { title: "歯車 A", sub: `半径 ${M.GR.rA} m、${M.GR.wA} rad/s で駆動される` }), wA = gear(gA, rA, 8, 0, 'paper', "歯車 A");
    const gB = asm('gB', root, { title: "歯車 B", sub: `半径 ${M.GR.rB} m: ${M.GR.rB / M.GR.rA} 倍遅く、逆向きに回る` }), wB = gear(gB, rB, 20, Math.PI / 20, 'red', "歯車 B");
    const gv = asm('gV', root, { title: "歯が噛み合う点", sub: `ここでは両方のリムが ${M.V_PITCH} m/s で動く` }), av = arrow(gv, 'blue', { name: "接触点での速度" });
    const dp = dot(gv, { pal: 'blue', r: 0.08, name: "接触点" }); putAt(S, dp, cA[0] + rA, 0, 0.4);
    dashes(S, root, cA, [cB[0], 0], { name: "中心線" });
    updates.push(s => {
      const u = M.phase('gears', s), th = 4 * Math.PI * u;
      wA.put(...cA, th); wB.put(...cB, -th * M.GR.rA / M.GR.rB);
      vec(S, av, [cA[0] + rA, 0], [0, M.V_PITCH], 0.25, 0.45);
    });
    mark("<i>ω</i><sub>A</sub>", () => S.P(cA[0], rA + 0.6), 'vec'); mark("<i>ω</i><sub>B</sub>", () => S.P(cB[0], rB + 0.55), "vec red");
    mark("<b>v</b> = <i>ω</i><sub>A</sub><i>r</i><sub>A</sub> = <i>ω</i><sub>B</sub><i>r</i><sub>B</sub>", () => tip(av), "vec blue");
  }

  // ---------- 5.3 and 5.5 a slider-crank (1 m drawn 4 m), with v or a, and the graph of B's motion ----------
  function slider(key, acc) {
    const [cx, cy] = SPOT[key], k = 4, O = [-3.0, 0];
    const S = sheet(root, { c: [cx, cy + 1.9], w: 9.4, h: 3.4 });
    const P = ([x, y]) => [O[0] + k * x, O[1] + k * y];
    ground(S, root, [O[0] + k * (M.SC.l - M.SC.r) - 0.6, -0.3], [O[0] + k * (M.SC.l + M.SC.r) + 0.6, -0.3], { name: "ガイド" });
    const pre = acc ? 'x' : 'c';
    const gm = asm(`${pre}クランク`, root, acc ? { title: "機構", sub: `クランク ${M.SC.r} m が一定の ${M.SC.w} rad/s で回り、棒は ${M.SC.l} m` } : { title: "クランク OA", sub: `${M.SC.r} m、一定の ${M.SC.w} rad/s で回る` });
    const crank = bar(S, gm, { w: 0.16, name: "クランク OA" }), rodAB = bar(S, gm, { w: 0.13, name: "連接棒 AB", z: 0.32 }), sl = block(S, gm, 0.7, 0.5, { name: "スライダ B" });
    pin(S, gm, ...O, { name: "ピン O" }); const pA = pin(S, gm, 0, 0, { name: "ピン A", z: 0.42 }), pB = pin(S, gm, 0, 0, { name: "ピン B", z: 0.42 });
    const g1 = asm(`${pre}主`, root, acc ? { title: "二つの加速度", sub: "A はすべて O に向かう (クランクは一定の速さで回る)、B はガイドに沿う" } : { title: "二つの速度", sub: "A はクランクに直交し、B はガイドに沿う" });
    const A1 = arrow(g1, acc ? 'red' : 'blue', { name: acc ? "A の加速度" : "A の速度" }), B1 = arrow(g1, acc ? 'red' : 'blue', { name: acc ? "B の加速度" : "B の速度" });
    const g2 = asm(`${pre}相対`, root, acc ? { title: "B で足し合わせる", sub: "A の加速度、次に α × r、次に −ω² r" } : { title: "B で足し合わせる", sub: "A の速度、次に A から B への ω × r" });
    const r1 = thin(g2, acc ? 'red' : 'blue', "A と同じ項"), r2 = thin(g2, acc ? 'red' : 'blue', "相対項"), r3 = acc ? thin(g2, 'red', "ω² r の項") : null;
    const Gb = board(root, { c: [cx, cy - 2.1], x: [0, 360], y: acc ? [-45, 25] : [-4, 4], unit: 6.4 / 360, k: (acc ? 2.6 / 70 : 2.6 / 8) * 360 / 6.4, grid: [30, acc ? 5 : 1], ticks: [90, acc ? 20 : 2], names: { xName: "θ (度)", yName: acc ? "<i>a</i><sub>B</sub> (m/s²)" : "<i>v</i><sub>B</sub> (m/s)" } });
    labels.push(...Gb.labels);
    const gg = asm(`${pre}グラフ`, root, { title: acc ? "一回転にわたる a_B" : "一回転にわたる v_B", sub: `点は現在の角で、本文は θ = ${M.SC.deg}° として計算する` });
    curve(Gb, gg, d => acc ? M.crank(d * Math.PI / 180).aB : M.crank(d * Math.PI / 180).vB, 0, 360, { tone: 'mid', n: 240 }); const dp = dot(gg, { pal: acc ? 'red' : 'blue', r: 0.09, name: "現在" });
    dashes(Gb, gg, [M.SC.deg, acc ? -45 : -4], [M.SC.deg, acc ? 25 : 4]);
    const kv = acc ? 0.045 : 0.36;
    updates.push(s => {
      const th = M.scTh(M.phase(key, s)), c = M.crank(th), A = P(c.A), B = P(c.B);
      crank.set(O, A); rodAB.set(A, B); sl.put(B[0], B[1]); pA.position.copy(S.P(...A, 0.42)); pB.position.copy(S.P(...B, 0.42));
      const vA = acc ? c.aA : c.vA, vB = acc ? [c.aB, 0] : [c.vB, 0];
      vec(S, A1, A, vA, kv, 0.5); vec(S, B1, B, vB, kv, 0.6);
      if (!acc) { const rel = M.kx(c.wAB, c.rBA); vec(S, r1, B, vA, kv, 0.55); vec(S, r2, [B[0] + vA[0] * kv, B[1] + vA[1] * kv], rel, kv, 0.55); }
      else { const t = M.kx(c.aAB, c.rBA), n = [-(c.wAB ** 2) * c.rBA[0], -(c.wAB ** 2) * c.rBA[1]]; vec(S, r1, B, vA, kv, 0.55); const p1 = [B[0] + vA[0] * kv, B[1] + vA[1] * kv]; vec(S, r2, p1, t, kv, 0.55); vec(S, r3, [p1[0] + t[0] * kv, p1[1] + t[1] * kv], n, kv, 0.55); }
      const d = ((deg(th) % 360) + 360) % 360; putAt(Gb, dp, d, acc ? c.aB : c.vB, 0.08);
    });
    mark('O', () => S.P(O[0] - 0.3, O[1] - 0.35)); mark('A', () => pA.position.clone().add(V(-0.25, 0.3, 0))); mark('B', () => pB.position.clone().add(V(0, 0.45, 0)));
    mark(acc ? "<b>a</b><sub>A</sub>" : "<b>v</b><sub>A</sub>", () => tip(A1), acc ? "vec red" : "vec blue"); mark(acc ? "<b>a</b><sub>B</sub>" : "<b>v</b><sub>B</sub>", () => tip(B1), acc ? "vec red" : "vec blue");
  }
  slider('crank', false);
  slider('crankacc', true);

  // ---------- 5.4 a ladder sliding down a wall, turning about its IC (drawn full size) ----------
  {
    const [cx, cy] = SPOT.ladder, O = [-2.6, -2.5], kv = 0.5;
    const S = sheet(root, { c: [cx, cy + 0.1], w: 8.6, h: 6.6 });
    ground(S, root, [O[0], O[1]], [O[0] + 5.2, O[1]], { name: "床" }); ground(S, root, [O[0], O[1] + 4.6], [O[0], O[1]], { name: "壁" });
    const P = (x, y) => [O[0] + x, O[1] + y];
    const gl = asm('lLadder', root, { title: "はしご", sub: `${M.LD.L} m、下端 B は ${M.LD.vB} m/s で引き出される` }), ld = bar(S, gl, { w: 0.14, name: "はしご" });
    const pA = ball(S, gl, 0.1, { pal: 'ink', name: "上端 A" }), pB = ball(S, gl, 0.1, { pal: 'ink', name: "下端 B" });
    const gi = asm('lIC', root, { title: "瞬間中心", sub: "両端の速度に垂直な線が交わる点" });
    const ic = dot(gi, { pal: 'red', r: 0.13, name: "IC" }), d1 = liveDashes(S, gi, { n: 14, pal: 'red' }), d2 = liveDashes(S, gi, { n: 14, pal: 'red' });
    const gv = asm('lVel', root, { title: "両端の速度", sub: "それぞれ ω × IC からの距離" }), vA = arrow(gv, 'blue', { name: "A の速度" }), vB = arrow(gv, 'blue', { name: "B の速度" });
    const gG = asm('lG', root, { title: "中点 G", sub: `隅からも IC からも常に ${M.LD.L / 2} m: 円周上を動く` });
    path(S, gG, t => O[0] + M.LD.L / 2 * Math.cos(t), t => O[1] + M.LD.L / 2 * Math.sin(t), 0.02, Math.PI / 2 - 0.02, { pal: 'dark', r: 0.018, name: "G の軌跡" });
    const pg = ball(S, gG, 0.11, { pal: 'red', name: 'G' }), vG = arrow(gG, 'blue', { name: "G の速度" });
    updates.push(s => {
      const u = M.phase('ladder', s), th = M.ldTh(u), vb = M.ldVB(u), L = M.LD.L, xB = L * Math.cos(th), yA = L * Math.sin(th), w = vb / yA;
      const A = P(0, yA), B = P(xB, 0), I = P(xB, yA), G = P(xB / 2, yA / 2);
      ld.set(A, B); pA.put(...A); pB.put(...B); pg.put(...G);
      putAt(S, ic, ...I, 0.1); d1.set(A, I); d2.set(B, I);
      vec(S, vA, A, [0, -w * xB], kv, 0.4); vec(S, vB, B, [vb, 0], kv, 0.4);
      vec(S, vG, G, [w * yA / 2, -w * xB / 2], kv, 0.45);
    });
    mark('A', () => pA.position.clone().add(V(-0.35, 0.1, 0))); mark('B', () => pB.position.clone().add(V(0, -0.4, 0))); mark('G', () => pg.position.clone().add(V(-0.35, -0.1, 0.1)));
    mark('IC', () => ic.position.clone().add(V(0.3, 0.3, 0)), "vec red");
    mark("<b>v</b><sub>A</sub>", () => tip(vA), "vec blue"); mark("<b>v</b><sub>B</sub>", () => tip(vB), "vec blue");
  }

  // ---------- 5.6 a disk rolling faster and faster: accelerations of its points (1 m drawn 3 m) ----------
  {
    const [cx, cy] = SPOT.roll, k = 3, R = M.RL.r * k, y0 = -1.7, ka = 0.1, x0 = -3.5;
    const S = sheet(root, { c: [cx, cy + 0.3], w: 11, h: 5.2 });
    ground(S, root, [-5.3, y0], [5.3, y0], { name: "床" });
    const gd = asm('rDisk', root, { title: "円板", sub: `半径 ${M.RL.r} m、1.5 から 2.5 m/s まで、1 秒ごとに ${M.RL.a} m/s ずつ増して転がる` }), dk = wheel(S, gd, R, { name: "円板", spokes: 3 });
    const gG = asm('rAG', root, { title: "中心", sub: `${M.RL.a} m/s²、床に沿う; α = a/r` }), aG = arrow(gG, 'red', { name: "中心の加速度" }), vG = arrow(gG, 'blue', { name: "中心の速度" });
    const gc = asm('rContact', root, { title: "接触点", sub: "v = 0 だが、a = ω²r で真上向き" }), cp = dot(gc, { pal: 'red', r: 0.11, name: "接触点" }), aC = arrow(gc, 'red', { name: "接触点の加速度" });
    const gr = asm('rRim', root, { title: "頂点と側面", sub: "中心の加速度に α × r を足し、ω² r を引く" });
    const rim = [Math.PI / 2, 0, Math.PI].map(a => ({ a, ar: thin(gr, 'red', "リム上の点の加速度") }));
    updates.push(s => {
      const u = M.phase('roll', s), t = M.rlT(u), v = M.rlV(t), x = x0 + k * M.rlX(t), y = y0 + R, e = ends(u);
      dk.put(x, y, -k * M.rlX(t) / R); dk.scale.setScalar(Math.max(e, 1e-3));
      vec(S, aG, [x, y], [M.RL.a, 0], 0.5 * e, 0.55); vec(S, vG, [x, y + 0.25], [v, 0], 0.3 * e, 0.55);
      putAt(S, cp, x, y0, 0.06); cp.visible = e > 0.5; vec(S, aC, [x, y0], M.rollA(-Math.PI / 2, v), ka * e, 0.55);
      rim.forEach(({ a, ar }) => vec(S, ar, [x + R * Math.cos(a), y + R * Math.sin(a)], M.rollA(a, v), ka * e, 0.55));
    });
    mark("<b>a</b><sub>G</sub>", () => tip(aG), "vec red"); mark("<b>v</b><sub>G</sub>", () => tip(vG), "vec blue"); mark("<b>a</b> = <i>ω</i>²<i>r</i>", () => tip(aC), "vec red");
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
