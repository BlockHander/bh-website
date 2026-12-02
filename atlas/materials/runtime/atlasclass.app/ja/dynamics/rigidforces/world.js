// The figure: one sheet of graph paper per page, spread along +x.
// Color code: red is the force or moment the page is about; blue is velocity; ink is weight, normal forces and what stays put.
//   open     a sphere, a disk and a hoop race down a slope: the hoop is last (chapter opener)
//   inertia  the same moment on a rod pivoted at its middle and at its end (6.1)
//   tip      a cabinet on a truck bed that is speeding up: the rear foot takes more weight (6.2)
//   pinned   a rod pinned at one end, swinging: the pin's push, and its energy (6.3 and 6.5)
//   incline  a disk rolling down a slope: friction makes it turn (6.4)
//   strike   a ball hits a hanging rod and sticks: angular momentum about the pin is kept (6.6)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, dashes, arc, prism, ball, rod, setRod, dot, putAt, V } from '../mech.js';
import { bars } from '../kit.js';
import { arrow, part } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], inertia: [30, 0], tip: [60, 0], pinned: [90, 0], incline: [120, 0], strike: [150, 0] };
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));
const rad = d => d * Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // ---------- opener: three shapes race down a 15° slope (1 m drawn 1.8 m) ----------
  {
    const [cx, cy] = SPOT.open, k = 1.8, th = rad(M.RACE.deg), r = 0.32, dx = Math.cos(th), dy = -Math.sin(th);
    const S = sheet(root, { c: [cx, cy + 0.1], w: 11, h: 6.6 });
    const lane = i => [-3.6, 2.3 - 1.9 * i], along = (i, s) => { const [x, y] = lane(i); return [x + dx * k * s - dy * r, y + dy * k * s + dx * r]; };
    const hoop = (g, name) => { const h = new THREE.Group(); g.add(h); part(h, new THREE.TorusGeometry(r * S.ux, 0.05, 10, 48), { pal: 'red', tone: 'hi', name }); part(h, new THREE.BoxGeometry(r * 1.9 * S.ux, 0.03, 0.03), { pal: 'dark', tone: 'mid', name: `${name} スポーク` }); h.userData.home = null; h.put = (x, y, a) => { h.position.copy(S.P(x, y, 0.12)); h.rotation.set(0, 0, a); }; return h; };
    const keys = ['oSphere', 'oDisk', 'oHoop'], subs = ["I = ⅖mr²: 質量が外側にある割合が最小", "I = ½mr²", "I = mr²: 質量がすべてリムにある"];
    const bodies = M.SHAPES.map((sh, i) => {
      const g = asm(keys[i], root, { title: sh.name, sub: subs[i] });
      const [x, y] = lane(i); ground(S, g, [x, y], [x + dx * k * M.RACE.L + 0.4 * dx, y + dy * k * M.RACE.L + 0.4 * dy], { name: "傾き" });
      const b = i === 0 ? (() => { const m = ball(S, g, r, { name: sh.name, pal: 'paper' }); m.put0 = m.put; m.put = (xx, yy) => m.put0(xx, yy); return m; })() : i === 1 ? wheel(S, g, r, { name: sh.name, spokes: 2, d: 0.2 }) : hoop(g, sh.name);
      return b;
    });
    const gf = asm('oFinish', root, { title: "ゴール", sub: `斜面を ${M.RACE.L} m 下る` });
    M.SHAPES.forEach((_, i) => { const [x, y] = lane(i), e = [x + dx * k * M.RACE.L, y + dy * k * M.RACE.L]; dashes(S, gf, [e[0], e[1] - 0.15], [e[0], e[1] + 0.85], { pal: 'red', name: "ゴールライン" }); });
    updates.push(s => {
      const t = M.raceT(M.phase('open', s));
      bodies.forEach((b, i) => { const sd = M.raceS(i, t), [x, y] = along(i, sd); b.put(x, y, -k * sd / r); });
    });
    M.SHAPES.forEach((sh, i) => { const [x, y] = lane(i); mark(sh.name.toLowerCase(), () => S.P(x + 0.2, y + 0.95), 'tick'); });
  }

  // ---------- 6.1 the same moment on a rod about its middle and about its end (1 m drawn 2 m) ----------
  {
    const [cx, cy] = SPOT.inertia, k = 2, L = M.ROD.L * k, cM = [-2.6, 0], cE = [1.4, 0];
    const S = sheet(root, { c: [cx, cy], w: 11, h: 6 });
    const moment = (g, c, rr) => { arc(S, g, c, rr, rad(20), rad(160), { pal: 'red', tone: 'hi', r: 0.025, name: "モーメント" }); return thin(g, 'red', "モーメント"); };
    const gM = asm('iMid', root, { title: "中央を支点とする", sub: `I = mL²/12 = ${M.I_G.toFixed(2)} kg·m²` }), rM = bar(S, gM, { w: 0.14, name: "棒" }); pin(S, gM, ...cM, { name: "支点" });
    const gE = asm('iEnd', root, { title: "端を支点とする", sub: `I = mL²/3 = ${M.I_END.toFixed(2)} kg·m²` }), rE = bar(S, gE, { w: 0.14, name: "棒", pal: 'red' }); pin(S, gE, ...cE, { name: "支点" });
    const gq = asm('iMoment', root, { title: "それぞれに同じモーメント", sub: `${M.TORQUE} N·m、その後同じ時間だけ逆向き` });
    const tM = moment(gq, cM, 0.55), tE = moment(gq, cE, 0.55);
    updates.push(s => {
      const u = M.phase('inertia', s), aM = M.inTh(M.AL_G, u), aE = M.inTh(M.AL_END, u), sgn = u < 0.5 ? 1 : -1;
      rM.set([cM[0] - L / 2 * Math.cos(aM), cM[1] - L / 2 * Math.sin(aM)], [cM[0] + L / 2 * Math.cos(aM), cM[1] + L / 2 * Math.sin(aM)]);
      rE.set(cE, [cE[0] + L * Math.cos(aE), cE[1] + L * Math.sin(aE)]);
      const on = u > 0.05 && u < 0.95;
      [[tM, cM], [tE, cE]].forEach(([t, c]) => { const a = sgn > 0 ? rad(160) : rad(20); vec(S, t, [c[0] + 0.55 * Math.cos(a), c[1] + 0.55 * Math.sin(a)], [-Math.sin(a) * sgn, Math.cos(a) * sgn], on ? 0.35 : 0, 0.3); });
    });
    mark("<i>M</i>", () => S.P(cM[0], 0.75), "vec red"); mark("<i>M</i>", () => S.P(cE[0], 0.75), "vec red");
    mark('G', () => S.P(cM[0] - 0.25, -0.35)); mark('O', () => S.P(cE[0] - 0.25, -0.35));
  }

  // ---------- 6.2 a cabinet on a truck that is speeding up (1 m drawn 1.3 m) ----------
  {
    const [cx, cy] = SPOT.tip, k = 1.3, w = M.CAB.w * k, h = M.CAB.h * k, yb = -1.3, xc = -0.6, kf = 0.0026;
    const S = sheet(root, { c: [cx, cy + 0.3], w: 11, h: 5.6 });
    const road = rod(root, { r: 0.03, pal: 'ink', tone: 'mid', name: "道路" }); setRod(road, S.P(-5.4, -2.3, 0.05), S.P(5.4, -2.3, 0.05));
    const ticks = Array.from({ length: 22 }, () => rod(root, { r: 0.012, pal: 'dark', tone: 'mid', name: "道路" }));
    const gt = asm('tTruck', root, { title: "トラック", sub: `${M.CAB.a} m/s² で加速` });
    const bed = block(S, gt, 4.2, 0.35, { name: "荷台", pal: 'board' }); bed.put(-0.3, yb - 0.175);
    const cab = block(S, gt, 1.2, 1.4, { name: "運転席", pal: 'board' }); cab.put(2.5, yb - 0.35 + 0.7);
    const wh = [-1.6, 1.4].map(x => { const m = wheel(S, gt, 0.42, { name: "車輪", spokes: 2, d: 0.25, pal: 'dark' }); return { m, x }; });
    const aT = arrow(gt, 'red', { name: "加速度" });
    const gc = asm('tCab', root, { title: "キャビネット", sub: `${M.CAB.m} kg、幅 ${M.CAB.w} m、高さ ${M.CAB.h} m、G は中央` });
    const cb = block(S, gc, w, h, { name: "キャビネット" }); cb.put(xc, yb + h / 2);
    const gn = asm('tFeet', root, { title: "床が各脚を押す力", sub: "トラックが加速するにつれて、後ろの脚の受け持ちが増える" });
    const nR = force(gn, 'red', "垂直抗力、後ろの脚"), nF = force(gn, 'red', "垂直抗力、前の脚"), fR = thin(gn, 'red', "摩擦力、後ろ"), fF = thin(gn, 'red', "摩擦力、前");
    const gw = asm('tKin', root, { title: "重力と ma", sub: "G での ΣF = ma、回転しないので G まわりの正味のモーメントはなし" });
    const W = force(gw, 'ink', "重力"), ma = arrow(gw, 'blue', { name: "ma" });
    updates.push(s => {
      const u = M.phase('tip', s), on = M.tipOn(u), a = on ? M.CAB.a : 0, F = M.CAB.m * a, d = M.tipD(u);
      ticks.forEach((t, i) => { const x = ((i * 0.5 - d) % 11 + 11) % 11 - 5.5; setRod(t, S.P(x, -2.3, 0.02), S.P(x - 0.15, -2.45, 0.02)); });
      wh.forEach(({ m, x }) => m.put(x, -1.88, d / 0.42));
      const nr = M.CAB.m * M.G / 2 + F * M.CAB.h / (2 * M.CAB.w), nf = M.CAB.m * M.G - nr;
      vec(S, nR, [xc - w / 2 + 0.06, yb - nr * kf], [0, nr], kf, 0.5); vec(S, nF, [xc + w / 2 - 0.06, yb - nf * kf], [0, nf], kf, 0.5);
      vec(S, fR, [xc - w / 2 + 0.06, yb + 0.06], [F / 2, 0], kf * 1.6, 0.5); vec(S, fF, [xc + w / 2 - 0.06, yb + 0.06], [F / 2, 0], kf * 1.6, 0.5);
      vec(S, W, [xc, yb + h / 2], [0, -M.CAB.m * M.G], kf, 0.6); vec(S, ma, [xc, yb + h / 2 + 0.1], [F, 0], kf * 2.5, 0.6);
      vec(S, aT, [2.0, 1.1], [a, 0], 0.5, 0.3);
    });
    mark("<i>W</i>", () => tip(W)); mark("<i>m</i><b>a</b>", () => tip(ma), "vec blue"); mark("<i>N</i><sub>後</sub>", () => S.P(xc - w / 2 - 0.55, yb - 1.0), "vec red"); mark("<i>N</i><sub>前</sub>", () => S.P(xc + w / 2 + 0.5, yb - 0.6), "vec red");
    mark("<b>a</b>", () => tip(aT), "vec red"); mark('G', () => S.P(xc - 0.25, yb + h / 2 - 0.2));
  }

  // ---------- 6.3 and 6.5 a rod pinned at one end, swinging (1 m drawn 2.4 m), with its energy ----------
  {
    const [cx, cy] = SPOT.pinned, k = 2.4, L = M.ROD.L * k, P0 = [-0.6, 1.3], kf = 0.025;
    const S = sheet(root, { c: [cx - 1.4, cy], w: 7.6, h: 5.6 });
    const gr = asm('pRod', root, { title: "棒", sub: `${M.ROD.m} kg、${M.ROD.L} m、水平から放す` }), rr = bar(S, gr, { w: 0.15, name: "棒" });
    pin(S, gr, ...P0, { name: "ピン O" }); const pg = dot(gr, { pal: 'ink', r: 0.07, name: 'G' });
    block(S, gr, 0.5, 0.25, { name: "ブラケット", pal: 'board' }).put(P0[0], P0[1] + 0.2);
    const W = force(gr, 'ink', "重力"), vG = arrow(gr, 'blue', { name: "G の速度" });
    const gp = asm('pPin', root, { title: "ピンが押す力", sub: "放した瞬間は mg/4 上向き、最下点では 2.5mg" }), PF = force(gp, 'red', "ピンの反力");
    dashes(S, root, [P0[0] - L - 0.2, P0[1]], [P0[0] + L + 0.2, P0[1]], { name: "水平" });
    // energy bars: kinetic, potential (from G's lowest point) and their sum
    const n = 3, max = 20, Bd = board(root, { c: [cx + 3.6, cy - 0.2], x: [0, n], y: [0, max], unit: 0.5, k: 3.2 / (max * 0.5), grid: [0, 2.5], ticks: [0, 5], names: { xName: '', yName: 'J' }, xTicks: false });
    labels.push(...Bd.labels.filter(l => l.cls === 'tick' || l.html.includes('J')));
    const ge = asm('pBars', root, { title: "エネルギー", sub: `運動エネルギー ½Iω² と位置エネルギー mgh: その和は ${M.T_BOT.toFixed(2)} J のまま` });
    const bs = ['red', 'amber', 'ink'].map((p, i) => bars(Bd, ge, 1, { pal: p, name: ['T', 'V', "T + V"][i], depth: 0.18, opacity: 0.95 }));
    ["<i>T</i>", "<i>V</i>", "<i>T</i> + <i>V</i>"].forEach((nm, i) => mark(nm, () => Bd.P(i + 0.5, 0).add(V(0, -0.3, 0)), 'tick'));
    updates.push(s => {
      const u = M.phase('pinned', s), th = M.pinTh(u), dir = M.pinDir(u), c = Math.cos(th), sn = Math.sin(th);
      const end = [P0[0] + L * c, P0[1] - L * sn], Gp = [P0[0] + L / 2 * c, P0[1] - L / 2 * sn];
      rr.set(P0, end); putAt(S, pg, ...Gp, 0.3);
      vec(S, W, Gp, [0, -M.ROD.m * M.G], kf, 0.5);
      const w = M.pinW(th) * dir, vg = w * M.ROD.L / 2; vec(S, vG, Gp, [-sn * vg, -c * vg], 0.5, 0.55);
      const An = M.pinAn(th), At = M.pinAt(th); vec(S, PF, P0, [An * -c + At * sn, An * sn + At * c], kf, 0.55);
      const T = 0.5 * M.I_END * M.pinW(th) ** 2, Vg = M.T_BOT - T;
      [T, Vg, M.T_BOT].forEach((v, i) => bs[i].set([[i + 0.18, i + 0.82, v]]));
    });
    mark('O', () => S.P(P0[0] - 0.3, P0[1] + 0.3)); mark("<i>mg</i>", () => tip(W)); mark("<b>A</b>", () => tip(PF), "vec red"); mark("<b>v</b><sub>G</sub>", () => tip(vG), "vec blue");
  }

  // ---------- 6.4 a disk rolling down a 30° slope (the slope drawn 1.2 m per m, the disk larger) ----------
  {
    const [cx, cy] = SPOT.incline, k = 1.2, R = 0.55, th = rad(M.DK.deg), ux = Math.cos(th), uy = -Math.sin(th), nx = -uy, ny = ux, kf = 0.014;
    const S = sheet(root, { c: [cx, cy], w: 10, h: 5.6 });
    const A0 = [-3.2, 1.7], A1 = [A0[0] + ux * k * M.DK.L, A0[1] + uy * k * M.DK.L];
    prism(S, root, [[A0[0], A0[1]], [A1[0], A1[1]], [A0[0], A1[1]]], { name: "傾き", d: 0.6 });
    ground(S, root, [A0[0] - 0.6, A1[1]], [A1[0] + 1.2, A1[1]], { name: "床" });
    const gd = asm('dDisk', root, { title: "円板", sub: `${M.DK.m} kg、半径 ${M.DK.r} m、I = ½mr²` }), dk = wheel(S, gd, R, { name: "円板", spokes: 3 });
    const gf = asm('dForces', root, { title: "重力と垂直抗力", sub: "どちらも G を通るか斜面に垂直: G まわりのモーメントなし" }), W = force(gf, 'ink', "重力"), N = force(gf, 'ink', "垂直抗力");
    const gF = asm('dFric', root, { title: "摩擦力", sub: `斜面の上向きに ${M.F_DK.toFixed(2)} N: G まわりにモーメントをもつ唯一の力` }), F = force(gF, 'red', "摩擦力");
    const ga = asm('dAcc', root, { title: "その加速度", sub: `a = ⅔ g sin θ = ${M.A_DK.toFixed(2)} m/s²; α = a/r` }), aG = arrow(ga, 'blue', { name: "G の加速度" });
    updates.push(s => {
      const u = M.phase('incline', s), t = M.dkT(u), sd = 0.5 * M.A_DK * t * t, e = ends(u);
      const c = [A0[0] + ux * k * sd + nx * R, A0[1] + uy * k * sd + ny * R], C = [c[0] - nx * R, c[1] - ny * R];
      dk.put(...c, -k * sd / R); dk.scale.setScalar(Math.max(e, 1e-3));
      vec(S, W, c, [0, -M.DK.m * M.G], kf * e, 0.5); vec(S, N, [C[0] - nx * M.N_DK * kf, C[1] - ny * M.N_DK * kf], [nx * M.N_DK, ny * M.N_DK], kf * e, 0.5);
      vec(S, F, C, [-ux * M.F_DK, -uy * M.F_DK], kf * 3 * e, 0.5); vec(S, aG, [c[0] + nx * 0.3, c[1] + ny * 0.3], [ux * M.A_DK, uy * M.A_DK], 0.3 * e, 0.55);
    });
    mark("<i>W</i>", () => tip(W)); mark("<i>N</i>", () => tip(N)); mark("<i>F</i>", () => tip(F), "vec red"); mark("<b>a</b><sub>G</sub>", () => tip(aG), "vec blue");
    mark('30°', () => S.P(A1[0] - 1.0, A1[1] + 0.2), 'tick');
  }

  // ---------- 6.6 a ball strikes the hanging rod's end and sticks (1 m drawn 2.4 m) ----------
  {
    const [cx, cy] = SPOT.strike, k = 2.4, L = M.ROD.L * k, P0 = [0.8, 2.0];
    const S = sheet(root, { c: [cx, cy - 0.1], w: 10, h: 6 });
    const gr = asm('sRod', root, { title: "棒", sub: `${M.ROD.m} kg、${M.ROD.L} m、ピンから吊られている` }), rr = bar(S, gr, { w: 0.15, name: "棒" });
    pin(S, gr, ...P0, { name: "ピン O" }); block(S, gr, 0.5, 0.25, { name: "ブラケット", pal: 'board' }).put(P0[0], P0[1] + 0.2);
    const gb = asm('sBall', root, { title: "ボール", sub: `${M.HIT.v} m/s の ${M.HIT.m} kg、付着する` }), bl = ball(S, gb, 0.16, { name: "球", pal: 'red' }), vb = arrow(gb, 'blue', { name: "速度" });
    const gs = asm('sSwing', root, { title: "その後の振れ", sub: `ω = ${M.W_HIT.toFixed(3)} rad/s、${(M.PHI_HIT * 180 / Math.PI).toFixed(1)}° まで上がる` });
    arc(S, gs, P0, L + 0.25, -Math.PI / 2, -Math.PI / 2 + M.PHI_HIT, { pal: 'dark', r: 0.02, name: "スウィング" }); const ve = arrow(gs, 'blue', { name: "端の速度" });
    dashes(S, gs, P0, [P0[0] + L * Math.sin(M.PHI_HIT), P0[1] - L * Math.cos(M.PHI_HIT)], { name: "最高位置" });
    const gp = asm('sPerc', root, { title: "打撃の中心", sub: `ピンの ${M.X_PERC} m 下: ここを打つとピンに衝撃がかからない` });
    const dp = dot(gp, { pal: 'red', r: 0.09, name: "打撃の中心" });
    updates.push(s => {
      const u = M.phase('strike', s), th = M.strikeTh(u), e = ends(u), end = [P0[0] + L * Math.sin(th), P0[1] - L * Math.cos(th)];
      rr.set(P0, end); putAt(S, dp, P0[0] + M.X_PERC * k * Math.sin(th), P0[1] - M.X_PERC * k * Math.cos(th), 0.3);
      if (u < M.HIT_U) { const x = end[0] - 0.16 - 4.6 * (1 - u / M.HIT_U); bl.put(x, end[1]); vec(S, vb, [x, end[1] + 0.3], [M.HIT.v, 0], 0.09 * e, 0.5); vec(S, ve, end, [0, 0], 0); }
      else { bl.put(end[0] - 0.16 * Math.cos(th), end[1] - 0.16 * Math.sin(th)); vec(S, vb, end, [0, 0], 0); const cs = Math.cos(2 * Math.PI * (u - M.HIT_U) * M.RUN.strike * 0.6 / M.P_HIT), w = Math.sign(cs) * Math.sqrt(Math.max(M.W_HIT ** 2 - 2 * M.MGD * (1 - Math.cos(th)) / M.I_HIT, 0)); vec(S, ve, end, [w * M.ROD.L * Math.cos(th), w * M.ROD.L * Math.sin(th)], 0.9 * e, 0.5); }
      bl.scale.setScalar(Math.max(e, 1e-3));
    });
    mark('O', () => S.P(P0[0] - 0.35, P0[1] + 0.25)); mark("<b>v</b>", () => tip(vb), "vec blue"); mark("<b>v</b><sub>端</sub>", () => tip(ve), "vec blue");
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
