// The figure: one sheet of graph paper per page, spread along +x, with energy bars beside each machine.
// Color code: red is kinetic energy T (and the moving body); amber is gravitational potential energy (the book's
// shared potential-energy hue); blue is energy in a spring, or power in; ink and grey are what stays put.
//   open    a pendulum trading T for V and back (chapter opener)
//   work    a spring's force against its stretch: the work is the area (3.1)
//   ramp    the ramp of chapter 2, its work tallied: weight +, friction −, T at the bottom (3.2)
//   hoist   a hoist lifting a crate at steady speed: power out, power in (3.3)
//   paths   two frictionless tracks between the same heights: the same speed at the bottom (3.4)
//   launch  a spring fires a block up a curved track and it comes back (3.5)
//   loop    a ball released from 2.5R gets just round a loop (3.6)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, path, trace, dashes, arc, prism, ball, spring, rod, setRod, dot, putAt, V } from '../mech.js';
import { curve, region, bars } from '../kit.js';
import { arrow } from '../engine/parts.js';
import '../engine/colors.js';   // registers the amber potential-energy hue
import * as M from './model.js';

export const SPOT = { open: [0, 0], work: [30, 0], ramp: [60, 0], hoist: [90, 0], paths: [120, 0], launch: [150, 0], loop: [180, 0] };
const rad = d => d * Math.PI / 180;
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // energy bars on a small board: names and palettes, set(values) in the board's units (J, W)
  function ebars(c, names, pals, max, { unit = 0.5, h = 3, key = "Energi", title, sub, tick = max / 2, yName = 'J' } = {}) {
    const n = names.length, Bd = board(root, { c, x: [0, n], y: [Math.min(0, -max * 0.6 * (key === 'Work' ? 1 : 0)), max], unit, k: h / (max * unit), grid: [0, tick / 2], ticks: [0, tick], names: { xName: '', yName }, xTicks: false });
    labels.push(...Bd.labels.filter(l => l.cls === 'tick' || l.html.includes(yName)));
    const g = asm(key, root, { title, sub });
    const bs = pals.map((p, i) => bars(Bd, g, 1, { pal: p, name: names[i].replace(/<[^>]+>/g, ''), depth: 0.18, opacity: 0.95 }));
    names.forEach((nm, i) => mark(nm, () => Bd.P(i + 0.5, Bd.y0).add(V(0, -0.3, 0)), 'tick'));
    return { B: Bd, set: vals => vals.forEach((v, i) => bs[i].set([[i + 0.18, i + 0.82, v]])) };
  }

  // ---------- opener: a pendulum, T and V trading places ----------
  {
    const [cx, cy] = SPOT.open;
    const S = sheet(root, { c: [cx - 1.6, cy], w: 7, h: 6.4 }), L = 2.2, P0 = [0, 2.4];  // 2 m drawn 2.2 m long
    ground(S, root, [-1, P0[1]], [1, P0[1]], { name: "Penyangga", side: -1 });
    const gp = asm('oPend', root, { title: "Bandul", sub: `${M.PEN.m} kg pada ${M.PEN.L} m, dilepas dari ${M.PEN.deg}°` });
    const str = rod(gp, { pal: 'ink', r: 0.018, name: "Tali" }), bob = ball(S, gp, 0.28, { name: "Bandul" });
    path(S, gp, a => P0[0] + L * Math.sin(a), a => P0[1] - L * Math.cos(a), -rad(M.PEN.deg), rad(M.PEN.deg), { pal: 'dark', tone: 'lo', r: 0.015, name: "Swing" });
    dashes(S, gp, [-3, P0[1] - L], [3, P0[1] - L], { name: "Titik terendah: V = 0" });
    const gv = asm('oVel', root, { title: "Kecepatan", sub: `paling cepat di dasar: ${M.PEN_V.toFixed(2)} m/s` }), av = arrow(gv, 'blue', { name: "Kecepatan" });
    const eb = ebars([cx + 3.6, cy - 0.3], ["<i>T</i>", "<i>V</i>", "<i>T</i> + <i>V</i>"], ['red', 'amber', 'ink'], 10, { key: 'oBars', title: "Energi", sub: "T + V tetap sama", tick: 5 });
    updates.push(s => {
      const u = M.phase('open', s), th = M.penTh(u), x = P0[0] + L * Math.sin(th), y = P0[1] - L * Math.cos(th);
      setRod(str, S.P(...P0, 0.3), S.P(x, y, 0.3)); bob.put(x, y);
      const T = M.penT(th), v = Math.sqrt(2 * Math.max(T, 0) / M.PEN.m), dir = -Math.sin(2 * Math.PI * u) >= 0 ? 1 : -1;
      vec(S, av, [x, y], [dir * v * Math.cos(th), dir * v * Math.sin(th)], 0.35, 0.6);
      eb.set([T, M.penV(th), M.PEN_E]);
    });
    mark("<b>v</b>", () => tip(av), "vec blue");
  }

  // ---------- 3.1 work of a spring: the area under F against s ----------
  {
    const [cx, cy] = SPOT.work;
    const S = sheet(root, { c: [cx, cy + 2.6], w: 10, h: 2.2 });
    const Gb = board(root, { c: [cx, cy - 1.6], x: [0, 0.4], y: [0, 200], unit: 20, k: 0.000875, grid: [0.05, 25], ticks: [0.1, 50], names: { xName: "s (m)", yName: "F (N)" } });
    labels.push(...Gb.labels);
    const X0 = -3.2, sk = 10;                                                 // the block's center is at X0 + sk·s (m of paper)
    ground(S, root, [-4.8, -0.5], [4.8, -0.5], { name: "Lantai licin" });
    ground(S, root, [-4.6, -0.5], [-4.6, 0.8], { name: "Dinding", side: -1 });
    const gs = asm('wSpring', root, { title: "Mata air", sub: `k = ${M.SPR.k} N/m: F = ks` }), sp = spring(S, gs, { coils: 10, r: 0.18 });
    const gb = asm('wBlock', root, { title: "Blok", sub: "ditarik keluar dari s = 0.1 m sampai 0.3 m, lalu dilepas kembali" }), bk = block(S, gb, 0.8, 0.8, { name: "Balok" });
    const fs = force(gb, 'ink', "Gaya pegas pada balok");
    const gl = asm('wLine', root, { title: "F terhadap s", sub: "garis lurus melalui titik asal" }); curve(Gb, gl, x => M.SPR.k * x, 0, 0.4, { tone: 'mid' });
    const ga = asm('wArea', root, { title: "Karya", sub: `luas di antara s₁ dan s₂: ½k(s₂² − s₁²) = ${-M.U_SPR} J` });
    const reg = region(Gb, ga, { pal: 'blue', opacity: 0.25, name: 'Work' }); const dp = dot(gl, { pal: 'red', r: 0.1, name: "Sekarang" });
    updates.push(s => {
      const sv = M.sprS(M.phase('work', s)), x = X0 + sk * sv;
      sp.set([-4.6, -0.1], [x - 0.4, -0.1]); bk.put(x, -0.1);
      vec(S, fs, [x - 0.4, 0.15], [-M.SPR.k * sv, 0], 0.012, 0.6);
      reg.set(() => 0, xx => M.SPR.k * xx, M.SPR.s1, Math.max(sv, M.SPR.s1 + 1e-4)); putAt(Gb, dp, sv, M.SPR.k * sv, 0.08);
    });
    mark("<i>F</i> = <i>ks</i>", () => tip(fs), 'vec'); mark("<i>s</i>₁", () => Gb.P(M.SPR.s1, -22), 'tick'); mark("<i>s</i>₂", () => Gb.P(M.SPR.s2, -22), 'tick');
  }

  // ---------- 3.2 the ramp's work, tallied ----------
  {
    const [cx, cy] = SPOT.ramp;
    const S = sheet(root, { c: [cx - 1.8, cy], w: 7.4, h: 6.4 }), TH = rad(M.RAMP.deg), D = [Math.cos(TH), -Math.sin(TH)], Nn = [Math.sin(TH), Math.cos(TH)];
    const top = [-3.1, 1.9], len = 6.4, foot = [top[0] + D[0] * len, top[1] + D[1] * len], k = 0.016;
    prism(S, root, [[top[0], foot[1]], foot, top], { name: "Bidang miring", opacity: 0.85 }); ground(S, root, [top[0] - 0.4, foot[1]], [foot[0] + 0.4, foot[1]], { name: "Lantai" });
    const gc = asm('rCrate', root, { title: "Peti", sub: `${M.RAMP.m} kg, ${M.RAMP.d} m menuruni bidang miring ${M.RAMP.deg}°, μk = ${M.RAMP.mu}` }), crate = block(S, gc, 0.9, 0.6, { name: "Peti" });
    const fw = force(gc, 'ink', "Berat"), ff = force(gc, 'ink', "Gaya gesek"), fn = force(gc, 'ink', "Gaya normal");
    const eb = ebars([cx + 3.7, cy - 0.2], ["<i>U<sub>W</sub></i>", "<i>U<sub>f</sub></i>", "<i>T</i>"], ['amber', 'blue', 'red'], 250, { key: 'rBars', title: "Rekap usaha", sub: "T₂ = T₁ + U_W + U_f", tick: 100, h: 3.4 });
    updates.push(s => {
      const sd = M.rampS(M.phase('ramp', s)), d = 0.7 + sd * (len - 1.6) / M.RAMP.d, c = [top[0] + D[0] * d + Nn[0] * 0.34, top[1] + D[1] * d + Nn[1] * 0.34];
      crate.put(c[0], c[1], -TH);
      const W = M.RAMP.m * M.G, Nf = W * M.R_COS, f = M.RAMP.mu * Nf;
      vec(S, fw, c, [0, -W], k, 0.4); vec(S, fn, c, [Nn[0] * Nf, Nn[1] * Nf], k, 0.4); vec(S, ff, c, [-D[0] * f, -D[1] * f], k, 0.4);
      const uw = W * M.R_SIN * sd, uf = -f * sd; eb.set([uw, -uf, uw + uf]);
    });
    mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>f</i>", () => tip(ff), 'vec');
    mark('(−)', () => eb.B.P(1.5, 30), 'tick');
  }

  // ---------- 3.3 power: a hoist lifting a crate ----------
  {
    const [cx, cy] = SPOT.hoist;
    const S = sheet(root, { c: [cx - 1.8, cy], w: 6, h: 7.4 }), TOPY = 3.0, R = 0.5;
    ground(S, root, [-2.8, TOPY + 0.5], [2.8, TOPY + 0.5], { name: "Balok", side: -1 }); ground(S, root, [-2.8, -3.4], [2.8, -3.4], { name: "Lantai" });
    const gm = asm('hMotor', root, { title: "Motor dan drum", sub: `efisiensi ${M.HOIST.eff * 100}%: ${(M.P_IN / 1000).toFixed(2)} kW masuk untuk ${(M.P_OUT / 1000).toFixed(2)} kW keluar` });
    const drum = wheel(S, gm, R, { name: "Drum", d: 0.4, spokes: 3 }); drum.put(0, TOPY);
    const gc = asm('hCrate', root, { title: "Beban", sub: `${M.HOIST.m} kg naik dengan laju tetap ${M.HOIST.v} m/s` }), crate = block(S, gc, 1.4, 1.1, { name: "Peti" });
    const cable = rod(gc, { pal: 'ink', r: 0.025, name: "Kabel" }), ft = force(gc, 'ink', "Tegangan kabel"), fw = force(gc, 'ink', "Berat"), av = arrow(gc, 'blue', { name: "Kecepatan" });
    const eb = ebars([cx + 3.2, cy - 0.3], ["<i>P</i><sub>masuk</sub>", "<i>P</i><sub>keluar</sub>", 'lost'], ['blue', 'red', 'dark'], 14, { key: 'hBars', title: "Daya", sub: "P = Fv; ε = P_out / P_in", tick: 5, yName: 'kW', h: 3.4 });
    eb.set([M.P_IN / 1000, M.P_OUT / 1000, (M.P_IN - M.P_OUT) / 1000]);
    updates.push(s => {
      const u = M.phase('hoist', s), y = -2.85 + M.hoistY(u) * 0.9, e = ends(u);
      crate.put(R, y); crate.scale.setScalar(Math.max(e, 1e-3)); setRod(cable, S.P(R, TOPY, 0.3), S.P(R, y + 0.55, 0.3)); drum.rotation.z = -M.hoistY(u) / R;
      const W = M.HOIST.m * M.G; vec(S, ft, [R - 0.25, y + 0.55], [0, W], 0.00014, 0.6); vec(S, fw, [R + 0.25, y], [0, -W], 0.00014, 0.6);
      vec(S, av, [R + 1.05, y], [0, M.HOIST.v], 0.5, 0.6); for (const a of [ft, fw, av]) a.visible &&= e > 0.5;
    });
    mark("<i>T</i>", () => tip(ft), 'vec'); mark("<i>W</i>", () => tip(fw), 'vec'); mark("<b>v</b>", () => tip(av), "vec blue");
  }

  // ---------- 3.4 two tracks between the same heights ----------
  {
    const S = board(root, { c: SPOT.paths, x: [-0.5, 4.5], y: [-0.5, 3.5], unit: 1.7, grid: [0.5, 0.5], ticks: [1, 1], names: { xName: "x (m)", yName: "y (m)" } });
    labels.push(...S.labels);
    const gl = asm('cLine', root, { title: "Lintasan lurus", sub: `${M.LINE.T.toFixed(2)} s sampai di dasar` });
    path(S, gl, i => M.LINE_PTS[Math.round(i)][0], i => M.LINE_PTS[Math.round(i)][1], 0, M.LINE_PTS.length - 1, { n: 60, name: "Lintasan lurus" });
    const bl = ball(S, gl, 0.14, { name: "Bola pada lintasan lurus", pal: 'paper' });
    const gc = asm('cCurve', root, { title: "Lintasan lengkung", sub: `lebih curam di awal: ${M.CYC.T.toFixed(2)} s sampai di dasar` });
    path(S, gc, i => M.CYC_PTS[Math.round(i)][0], i => M.CYC_PTS[Math.round(i)][1], 0, M.CYC_PTS.length - 1, { n: 200, name: "Lintasan lengkung" });
    const bc = ball(S, gc, 0.14, { name: "Bola pada lintasan lengkung", pal: 'red' });
    const gv = asm('cSpeed', root, { title: "Laju di dasar", sub: `√(2gh) = ${M.V_DROP.toFixed(2)} m/s pada kedua lintasan` });
    dashes(S, gv, [-0.5, 0], [4.5, 0], { name: "y = 0" }); dashes(S, gv, [-0.5, M.DROP.h], [4.5, M.DROP.h], { name: "y = 3 m" });
    const vl = arrow(gl, 'blue', { name: "Kecepatan" }), vc = arrow(gc, 'blue', { name: "Kecepatan" });
    const vAt = (T, t) => { const a = T.pos(t), b = T.pos(t + 1e-3); return [(b[0] - a[0]) / 1e-3, (b[1] - a[1]) / 1e-3]; };
    updates.push(s => {
      const t = M.pathsT(M.phase('paths', s)), e = ends(M.phase('paths', s));
      for (const [T, b, a] of [[M.LINE, bl, vl], [M.CYC, bc, vc]]) {
        const [x, y] = T.pos(t); b.put(x, y); b.scale.setScalar(Math.max(e, 1e-3));
        if (t < T.T - 1e-3) vec(S, a, [x, y], vAt(T, t), 0.08, 0.3); else a.visible = false;
      }
    });
    mark('A', () => S.P(-0.25, 3.2)); mark('B', () => S.P(4.25, 0.25));
  }

  // ---------- 3.5 a spring launcher and a curved track ----------
  {
    const [cx, cy] = SPOT.launch, k = 0.62;                                    // 1 m of track drawn 0.62 m long
    const S = board(root, { c: [cx - 1.2, cy], x: [-1, 8], y: [-0.5, 9], unit: k, grid: [0.5, 0.5], ticks: [1, 1], names: { xName: "x (m)", yName: "y (m)" } });
    labels.push(...S.labels);
    const gt = asm('lTrack', root, { title: "Lintasan", sub: "licin: tanpa gesekan di mana pun" });
    path(S, gt, x => x, M.trackY, -0.8, 6.96, { name: "Lintasan", n: 300 });
    ground(S, gt, [-0.8, -0.05], [-0.8, 1], { name: "Berhenti", side: -1 });
    dashes(S, gt, [-1, M.LAU_H], [8, M.LAU_H], { name: `Titik tertinggi, ${M.LAU_H.toFixed(2)} m` });
    const gs = asm('lSpring', root, { title: "Mata air", sub: `k = ${M.LAU.k} N/m, ditekan ${M.LAU.x} m: ${M.LAU_E} J tersimpan` }), sp = spring(S, gs, { coils: 8, r: 0.13 });
    const gb = asm('lBlock', root, { title: "Blok", sub: `${M.LAU.m} kg` }), bk = block(S, gb, 0.4, 0.3, { name: "Balok" }), av = arrow(gb, 'blue', { name: "Kecepatan" });
    const eb = ebars([cx + 4.4, cy - 0.3], ["<i>V<sub>e</sub></i>", "<i>V<sub>g</sub></i>", "<i>T</i>"], ['blue', 'amber', 'red'], 40, { key: 'lBars', title: "Energi", sub: `T + V_g + V_e = ${M.LAU_E} J sepanjang waktu`, tick: 10, h: 3.6 });
    updates.push(s => {
      const u = M.phase('launch', s), [x, y] = M.lauPos(u), sl = Math.atan(x < 2.5 ? 0 : 2 * (x - 2.5) / 2.5), dir = u < 0.5 ? 1 : -1;
      bk.put(x - Math.sin(sl) * 0.16, y + Math.cos(sl) * 0.16, sl);
      sp.set([-0.8, 0.16], [Math.min(x, 0) - 0.2, 0.16]);
      const Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y, T = Math.max(M.LAU_E - Ve - Vg, 0), v = Math.sqrt(2 * T / M.LAU.m);
      vec(S, av, [x - Math.sin(sl) * 0.5, y + Math.cos(sl) * 0.5], [dir * v * Math.cos(sl), dir * v * Math.sin(sl)], 0.12, 0.4);
      eb.set([Ve, Vg, T]);
    });
    mark("<b>v</b>", () => tip(av), "vec blue");
  }

  // ---------- 3.6 the loop ----------
  {
    const [cx, cy] = SPOT.loop, k = 0.55;
    const S = board(root, { c: [cx - 1.6, cy], x: [-6.5, 4.5], y: [-0.5, 5.5], unit: k, grid: [0.5, 0.5], ticks: [1, 1], names: { xName: "x (m)", yName: "y (m)" } });
    labels.push(...S.labels);
    const gt = asm('pTrack', root, { title: "Lintasan dan loop", sub: `jari-jari loop ${M.LOOP.R} m, tanpa gesekan` });
    const P = M.LOOP_PTS; path(S, gt, i => P[Math.round(i)][0], i => P[Math.round(i)][1], 0, P.length - 1, { n: 500, name: "Lintasan" });
    dashes(S, gt, [-6.5, M.H_MIN], [4.5, M.H_MIN], { name: "Tinggi lepas 2.5R" });
    const gb = asm('pBall', root, { title: "Bola", sub: `dilepas dari keadaan diam pada h = 2.5R = ${M.H_MIN} m` }), bl = ball(S, gb, 0.25, { name: "Bola", pal: 'red' });
    const gn = asm('pNormal', root, { title: "Dorongan lintasan", sub: "N + mg = mv²/R di puncak: N turun menjadi nol di sana" }), fn = force(gn, 'ink', "Gaya normal"), fg = force(gn, 'ink', "Berat");
    const eb = ebars([cx + 4.4, cy - 0.3], ["<i>V<sub>g</sub></i>", "<i>T</i>"], ['amber', 'red'], 50, { key: 'pBars', title: "Energi", sub: `mgh = ${(M.LOOP.m * M.G * M.H_MIN).toFixed(2)} J, dibagi`, tick: 10, h: 3.4 });
    updates.push(s => {
      const u = M.phase('loop', s), [x, y] = M.loopPos(u), e = ends(u), Vg = M.LOOP.m * M.G * y, T = Math.max(M.LOOP.m * M.G * M.H_MIN - Vg, 0);
      bl.put(x, y); bl.scale.setScalar(Math.max(e, 1e-3)); eb.set([Vg, T]);
      // on the loop (between entering and leaving it), the normal force toward the center
      const onLoop = Math.hypot(x, y - M.LOOP.R) > M.LOOP.R * 0.97 && Math.hypot(x, y - M.LOOP.R) < M.LOOP.R * 1.03 && y > 0.05 && x > -M.LOOP.R - 0.1;
      const v2 = 2 * T / M.LOOP.m, cosA = (M.LOOP.R - y) / M.LOOP.R, Nv = M.LOOP.m * v2 / M.LOOP.R - M.LOOP.m * M.G * cosA;
      if (onLoop) { const d = [-x / M.LOOP.R, (M.LOOP.R - y) / M.LOOP.R]; vec(S, fn, [x, y], [d[0] * Nv, d[1] * Nv], 0.045, 0.5); vec(S, fg, [x, y], [0, -M.LOOP.m * M.G], 0.045, 0.5); }
      else { fn.visible = fg.visible = false; }
    });
    mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>mg</i>", () => tip(fg), 'vec'); mark("2.5<i>R</i>", () => S.P(-6.1, M.H_MIN + 0.35), 'tick');
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
