// The figure: one sheet of graph paper per page, spread along +x. Each body carries its free-body diagram:
// ink arrows are the individual forces (weight, normal force, friction, tension, drag); red is the acceleration, or
// ma, the one thing ΣF must equal; blue is velocity.
//   open     a crate on a rough ramp: the free-body diagram beside the kinetic diagram
//   pull     a crate pulled at 30° across a rough floor (2.1)
//   incline  a crate sliding down a 30° ramp, forces split along and across the slope (2.2)
//   pair     a block on a table tied over a pulley to a hanging one (2.3)
//   drag     a falling skydiver: weight against growing drag, and v against t (2.4)
//   bank     a car on a banked curve, seen from behind: friction flips as the speed grows (2.5)
//   collar   a frictionless collar flung out along a turning arm, seen from above (2.6)
//   orbit    a satellite on an ellipse about the Earth: gravity always toward the center (2.7)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, path, trace, dashes, arc, prism, ball, rod, setRod, dot, putAt, V } from '../mech.js';
import { curve } from '../kit.js';
import { arrow } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], pull: [30, 0], incline: [60, 0], pair: [90, 0], drag: [120, 0], bank: [150, 0], collar: [180, 0], orbit: [210, 0] };
const rad = d => d * Math.PI / 180;
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const U = k => M.phase(k, now);

  // a crate on the 30° ramp of 2.2, at distance s down the slope from the top; returns its center
  const TH = rad(M.INC.deg), D = [Math.cos(TH), -Math.sin(TH)], Nn = [Math.sin(TH), Math.cos(TH)];
  const rampAt = (top, s) => [top[0] + D[0] * s + Nn[0] * 0.34, top[1] + D[1] * s + Nn[1] * 0.34];
  function ramp(S, g, top, len) {
    const foot = [top[0] + D[0] * len, top[1] + D[1] * len];
    prism(S, g, [[top[0], foot[1]], foot, top], { name: "Landasan", opacity: 0.85 });
    ground(S, g, [top[0] - 0.6, foot[1]], [foot[0] + 0.8, foot[1]], { name: "Lantai" });
    arc(S, g, foot, 0.9, Math.PI - TH, Math.PI);
    mark(`${M.INC.deg}°`, () => S.P(foot[0] - 1.25, foot[1] + 0.25), 'tick');
  }

  // ---------- opener: the free-body diagram and the kinetic diagram ----------
  {
    const [cx, cy] = SPOT.open;
    const S = sheet(root, { c: [cx - 2, cy], w: 7, h: 6.4 }), K = sheet(root, { c: [cx + 3.9, cy + 0.6], w: 4, h: 3.6 });
    const top = [-2.9, 1.5], k = 0.017;
    const gr = asm('fRamp', root, { title: "Satah condong", sub: `${M.INC.deg}°, kasar: μk = ${M.INC.mu}` }); ramp(S, gr, top, 5.8);
    const gc = asm('fCrate', root, { title: "Peti", sub: `${M.INC.m} kg, menggelongsor ke bawah` }), crate = block(S, gc, 0.9, 0.6, { name: "Peti" });
    const gf = asm('fFBD', root, { title: "Gambar rajah jasad bebas", sub: "setiap daya pada peti, dan tiada yang lain" });
    const fw = force(gf, 'ink', "Berat"), fn = force(gf, 'ink', "Daya normal"), ff = force(gf, 'ink', "Geseran");
    const gk = asm('fKin', root, { title: "Gambar rajah kinetik", sub: "ma: jumlah daya" });
    const kb = block(K, gk, 0.9, 0.6, { name: "Peti", pal: 'paper' }); kb.put(-0.6, 0, -TH);
    const ma = arrow(gk, 'red', { name: "ma" }); vec(K, ma, [-0.6, 0], [D[0] * M.INC.m * M.A2, D[1] * M.INC.m * M.A2], 0.05, 0.4);
    updates.push(s => {
      const u = M.phase('open', s), c = rampAt(top, 0.8 + 3.8 * M.head(u) ** 2);
      crate.put(c[0], c[1], -TH);
      vec(S, fw, c, [0, -M.INC.m * M.G], k, 0.4); vec(S, fn, c, [Nn[0] * M.N2, Nn[1] * M.N2], k, 0.4); vec(S, ff, c, [-D[0] * M.F2, -D[1] * M.F2], k, 0.4);
    });
    mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>f</i>", () => tip(ff), 'vec');
    mark("<i>m</i><b>a</b>", () => tip(ma), "vec red"); mark('=', () => K.P(-1.85, 0.15), 'board');
    mark('forces', () => S.P(1.6, 2.7), 'board'); mark("<i>m</i><b>a</b>", () => K.P(0, 1.45), 'board');
  }

  // ---------- 2.1 a crate pulled at 30° across a rough floor ----------
  {
    const S = sheet(root, { c: SPOT.pull, w: 10, h: 6 }), k = 0.008, Y = -1.6;
    ground(S, root, [-4.8, Y], [4.8, Y], { name: "Lantai kasar", rough: true });
    const gc = asm('pCrate', root, { title: "Peti", sub: `${M.PULL.m} kg pada lantai kasar, μk = ${M.PULL.mu}` }), crate = block(S, gc, 1.4, 1.0, { name: "Peti" });
    const gp = asm('pPull', root, { title: "Tarikan P", sub: `${M.PULL.P} N pada ${M.PULL.deg}°: ${M.PX.toFixed(1)} N ke hadapan, ${M.PY} N ke atas` });
    const fp = force(gp, 'ink', "Tarikan P"), px = thin(gp, 'dark', "P cos 30°"), py = thin(gp, 'dark', "P sin 30°"), rope = rod(gp, { pal: 'ink', r: 0.02, name: "Tali" });
    const gw = asm('pNormal', root, { title: "Berat dan daya normal", sub: `N = W − P sin 30° = ${M.N1.toFixed(1)} N` });
    const fw = force(gw, 'ink', "Berat"), fn = force(gw, 'ink', "Daya normal");
    const gf = asm('pFric', root, { title: "Geseran", sub: `μk N = ${M.F1.toFixed(2)} N, ke belakang` }), ff = force(gf, 'ink', "Geseran");
    const ga = asm('pAcc', root, { title: "Pecutan", sub: `(P cos 30° − f)/m = ${M.A1.toFixed(2)} m/s²` }), aa = arrow(ga, 'red', { name: "Pecutan" });
    updates.push(s => {
      const x = -3 + M.pullX(M.phase('pull', s)) * 0.5, c = [x, Y + 0.52], q = [x + 0.7, Y + 0.75];
      crate.put(...c);
      vec(S, fp, q, [M.PX, M.PY], k, 0.4); vec(S, px, q, [M.PX, 0], k, 0.42); vec(S, py, q, [0, M.PY], k, 0.42);
      setRod(rope, S.P(...q, 0.3), S.P(q[0] + 2.4 * Math.cos(rad(M.PULL.deg)), q[1] + 2.4 * Math.sin(rad(M.PULL.deg)), 0.3));
      vec(S, fw, c, [0, -M.W1], k, 0.4); vec(S, fn, [x, Y + 0.02], [0, M.N1], k, 0.44); vec(S, ff, [x - 0.7, Y + 0.08], [-M.F1, 0], k * 2, 0.42);
      vec(S, aa, [x - 0.6, Y + 1.9], [M.A1, 0], 0.5, 0.44);
    });
    mark("<i>P</i>", () => tip(fp), 'vec'); mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>f</i>", () => tip(ff), 'vec'); mark("<b>a</b>", () => tip(aa), "vec red");
  }

  // ---------- 2.2 a crate down a 30° ramp: axes along and across the slope ----------
  {
    const S = sheet(root, { c: SPOT.incline, w: 9, h: 7 }), top = [-3.6, 2.3], k = 0.022;
    const gr = asm('iRamp', root, { title: "Satah condong", sub: `${M.INC.deg}°, μk = ${M.INC.mu}; ${M.INC.d} m cerun` }); ramp(S, gr, top, 7.4);
    const gc = asm('iCrate', root, { title: "Peti", sub: `${M.INC.m} kg, dilepaskan daripada keadaan rehat` }), crate = block(S, gc, 0.9, 0.6, { name: "Peti" });
    const gw = asm('iWeight', root, { title: "Berat, dileraikan", sub: "mg sin θ menuruni cerun, mg cos θ ke dalamnya" });
    const fw = force(gw, 'ink', "Berat"), wx = thin(gw, 'dark', "mg sin θ"), wy = thin(gw, 'dark', "mg cos θ");
    const gn = asm('iNF', root, { title: "Daya normal dan geseran", sub: `N = mg cos θ = ${M.N2.toFixed(1)} N; f = μk N = ${M.F2.toFixed(1)} N` });
    const fn = force(gn, 'ink', "Daya normal"), ff = force(gn, 'ink', "Geseran");
    const ga = asm('iAcc', root, { title: "Pecutan", sub: `g(sin θ − μk cos θ) = ${M.A2.toFixed(2)} m/s²` }), aa = arrow(ga, 'red', { name: "Pecutan" }), av = arrow(ga, 'blue', { name: "Halaju" });
    updates.push(s => {
      const u = M.phase('incline', s), sd = M.incS(u), c = rampAt(top, 0.7 + sd), W = M.INC.m * M.G, t = M.T2 * M.head(u);
      crate.put(c[0], c[1], -TH);
      vec(S, fw, c, [0, -W], k, 0.4); vec(S, wx, c, [D[0] * W * M.SIN, D[1] * W * M.SIN], k, 0.42); vec(S, wy, c, [-Nn[0] * W * M.COS, -Nn[1] * W * M.COS], k, 0.42);
      vec(S, fn, c, [Nn[0] * M.N2, Nn[1] * M.N2], k, 0.4); vec(S, ff, c, [-D[0] * M.F2, -D[1] * M.F2], k, 0.4);
      const p = [c[0] + Nn[0] * 1.0, c[1] + Nn[1] * 1.0];
      vec(S, aa, p, [D[0] * M.A2, D[1] * M.A2], 0.35, 0.44); vec(S, av, [p[0] + Nn[0] * 0.3, p[1] + Nn[1] * 0.3], [D[0] * M.A2 * t, D[1] * M.A2 * t], 0.25, 0.44);
    });
    mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>f</i>", () => tip(ff), 'vec'); mark("<b>a</b>", () => tip(aa), "vec red"); mark("<b>v</b>", () => tip(av), "vec blue");
    mark("<i>mg</i> sin θ", () => tip(wx), 'tick'); mark("<i>mg</i> cos θ", () => tip(wy), 'tick');
  }

  // ---------- 2.3 two blocks on one cord, over a pulley ----------
  {
    const S = sheet(root, { c: SPOT.pair, w: 9, h: 7 }), k = 0.06, TOP = 0.4, EDGE = 1.6, R = 0.3;
    prism(S, root, [[-4, -3.2], [EDGE, -3.2], [EDGE, TOP], [-4, TOP]], { name: "Meja", opacity: 0.85 });
    ground(S, root, [-4.3, -3.2], [4.3, -3.2], { name: "Lantai" });
    const gp = asm('cPulley', root, { title: "Takal", sub: "ringan dan tanpa geseran: tegangan sama pada kedua-dua belah" });
    const pw = wheel(S, gp, R, { name: "Takal", d: 0.2, spokes: 3 }); pw.put(EDGE + R, TOP + R);
    const gA = asm('cA', root, { title: `Bongkah A, ${M.PAIR.mA} kg`, sub: `di atas meja, μk = ${M.PAIR.mu}` }), bA = block(S, gA, 1.0, 0.7, { name: "Bongkah A" });
    const gB = asm('cB', root, { title: `Bongkah B, ${M.PAIR.mB} kg`, sub: "tergantung; beratnya menggerakkan kedua-duanya" }), bB = block(S, gB, 0.6, 0.6, { name: "Bongkah B" });
    const gc = asm('cCord', root, { title: "Tali", sub: `tegangan T = ${M.T3.toFixed(2)} N` });
    const c1 = rod(gc, { pal: 'ink', r: 0.02, name: "Tali" }), c2 = rod(gc, { pal: 'ink', r: 0.02, name: "Tali" });
    const tA = force(gc, 'ink', "T pada A"), tB = force(gc, 'ink', "T pada B");
    const gf = asm('cForces', root, { title: "Daya lain", sub: "Berat B, dan geseran pada A" }), wB = force(gf, 'ink', "Berat B"), fA = force(gf, 'ink', "Geseran pada A");
    const ga = asm('cAcc', root, { title: "Pecutan sepunya", sub: `${M.A3.toFixed(3)} m/s², sama besar bagi kedua-duanya` }), aA = arrow(ga, 'red', { name: "a bagi A" }), aB = arrow(ga, 'red', { name: "a bagi B" });
    updates.push(s => {
      const d = M.pairS(M.phase('pair', s)), xA = -2.6 + d, yB = -0.9 - d;
      bA.put(xA, TOP + 0.37); bB.put(EDGE + 2 * R, yB);
      setRod(c1, S.P(xA + 0.5, TOP + 2 * R, 0.1), S.P(EDGE + R, TOP + 2 * R, 0.1)); setRod(c2, S.P(EDGE + 2 * R, TOP + R, 0.1), S.P(EDGE + 2 * R, yB + 0.3, 0.1));
      pw.rotation.z = -d / R;
      vec(S, tA, [xA + 0.5, TOP + 0.37], [M.T3, 0], k, 0.4); vec(S, tB, [EDGE + 2 * R, yB + 0.3], [0, M.T3], k, 0.4);
      vec(S, wB, [EDGE + 2 * R, yB - 0.3], [0, -M.PAIR.mB * M.G], k, 0.4); vec(S, fA, [xA - 0.5, TOP + 0.1], [-M.PAIR.mu * M.PAIR.mA * M.G, 0], k, 0.4);
      vec(S, aA, [xA, TOP + 1.0], [M.A3, 0], 0.7, 0.44); vec(S, aB, [EDGE + 2 * R + 0.55, yB], [0, -M.A3], 0.7, 0.44);
    });
    mark("<i>T</i>", () => tip(tA), 'vec'); mark("<i>T</i>", () => tip(tB), 'vec'); mark("<i>m<sub>B</sub>g</i>", () => tip(wB), 'vec'); mark("<i>f</i>", () => tip(fA), 'vec');
    mark("<b>a</b>", () => tip(aA), "vec red"); mark("<b>a</b>", () => tip(aB), "vec red");
    mark('A', () => bA.position.clone().add(V(0, 0, 0.3))); mark('B', () => bB.position.clone().add(V(0, 0, 0.3)));
  }

  // ---------- 2.4 a skydiver: weight against drag, and v(t) approaching terminal speed ----------
  {
    const [cx, cy] = SPOT.drag;
    const S = sheet(root, { c: [cx - 3.8, cy], w: 3.6, h: 7 }), k = 0.0028;
    const Gb = board(root, { c: [cx + 2.2, cy], x: [0, 20], y: [0, 60], unit: 0.32, k: 0.105, grid: [2, 10], ticks: [5, 10], names: { xName: "t (s)", yName: "v (m/s)" } });
    labels.push(...Gb.labels);
    const gd = asm('dBody', root, { title: "Penerjun payung", sub: `${M.DRAG.m} kg, seretan F = cv², c = ${M.DRAG.c} kg/m` });
    const body = block(S, gd, 0.6, 1.3, { name: "Badan" }), hd = ball(S, gd, 0.22, { name: "Kepala" });
    body.put(0, 0.2); hd.put(0, 1.1);
    const streaks = Array.from({ length: 6 }, () => rod(gd, { pal: 'dark', r: 0.012, tone: 'lo', name: "Udara menderu lalu" }));
    const gf = asm('dForces', root, { title: "Berat dan seretan", sub: "seretan bertambah sebagai v² sehingga sama dengan berat" });
    const fw = force(gf, 'ink', "Berat"), fd = force(gf, 'ink', "Seretan");
    const ga = asm('dAcc', root, { title: "Pecutan", sub: "a = g − (c/m)v²: mengecil kepada sifar" }), aa = arrow(ga, 'red', { name: "Pecutan" });
    const gc = asm('dCurve', root, { title: "v melawan t", sub: `v = v_t tanh(gt/v_t), v_t = ${M.VT.toFixed(1)} m/s` });
    curve(Gb, gc, M.dv, 0, M.T_DR, { tone: 'mid' }); dashes(Gb, gc, [0, M.VT], [M.T_DR, M.VT], { pal: 'blue' });
    const dp = dot(gc, { pal: 'blue', r: 0.12, name: "Sekarang" });
    updates.push(s => {
      const u = M.phase('drag', s), t = M.dragT(u), v = M.dv(t), D = M.DRAG.c * v * v, e = ends(u);
      vec(S, fw, [0.12, 0], [0, -M.DRAG.m * M.G], k, 0.4); vec(S, fd, [-0.12, 1.3], [0, D], k, 0.4); vec(S, aa, [0.75, 0.6], [0, -(M.G - D / M.DRAG.m)], 0.12, 0.44);
      streaks.forEach((r, i) => { const x = -1.4 + 2.8 * (i + 0.5) / 6, y0 = -3 + 6 * M.frac(i * 0.37 + t * v / 60), L = 0.15 + v / 60; r.visible = Math.abs(x) > 0.45 && e > 0.3; setRod(r, S.P(x, y0, 0.1), S.P(x, y0 + L, 0.1)); });
      putAt(Gb, dp, t, v, 0.08); dp.scale.setScalar(Math.max(e, 1e-3));
    });
    mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>F<sub>D</sub></i>", () => tip(fd), 'vec'); mark("<b>a</b>", () => tip(aa), "vec red");
    mark("<i>v<sub>t</sub></i>", () => Gb.P(18.8, M.VT + 4), "vec blue");
  }

  // ---------- 2.5 a car on a banked curve, from behind ----------
  {
    const S = sheet(root, { c: SPOT.bank, w: 9, h: 6.6 }), th = rad(M.BANK.deg), k = 0.09;
    const L = 7, x0 = -3.6, y0 = -2.2, d = [Math.cos(th), Math.sin(th)], n = [-Math.sin(th), Math.cos(th)];
    const gr = asm('kRoad', root, { title: "Jalan condong", sub: `${M.BANK.deg}°, melengkung mengelilingi pusat ${M.BANK.R} m ke kiri` });
    prism(S, gr, [[x0, y0], [x0 + L * d[0], y0], [x0 + L * d[0], y0 + L * d[1]]], { name: "Jalan condong", opacity: 0.85 });
    ground(S, gr, [x0 - 0.4, y0], [x0 + L * d[0] + 0.4, y0], { name: "Tanah" });
    arc(S, gr, [x0, y0], 1.1, 0, th); mark(`${M.BANK.deg}°`, () => S.P(x0 + 1.5, y0 + 0.2), 'tick');
    const cs = 4.3, c = [x0 + cs * d[0] + n[0] * 0.42, y0 + cs * d[1] + n[1] * 0.42];
    const gc = asm('kCar', root, { title: "Kereta, dari belakang", sub: "menuju ke dalam halaman" });
    const car = block(S, gc, 1.6, 0.55, { name: "Kereta" }); car.put(...c, th);
    const cab = block(S, gc, 0.9, 0.38, { name: "Kabin" }); cab.put(c[0] + n[0] * 0.45, c[1] + n[1] * 0.45, th);
    const gf = asm('kForces', root, { title: "Berat, daya normal, geseran", sub: "geseran menghala menuruni cerun apabila laju, menaikinya apabila perlahan" });
    const fw = force(gf, 'ink', "Berat"), fn = force(gf, 'ink', "Daya normal"), ff = force(gf, 'ink', "Geseran");
    const ga = asm('kAcc', root, { title: "Pecutan normal", sub: "v²/R, mengufuk, ke arah pusat lengkung" }), aa = arrow(ga, 'red', { name: "a_n" });
    updates.push(s => {
      const v = M.bankV(M.phase('bank', s)), F = M.bankF(v), N = M.bankN(v);
      vec(S, fw, c, [0, -M.G], k, 0.5); vec(S, fn, c, [n[0] * N, n[1] * N], k, 0.5);
      const fb = [c[0] - n[0] * 0.3, c[1] - n[1] * 0.3]; vec(S, ff, fb, [-d[0] * F, -d[1] * F], k * 1.4, 0.52);
      vec(S, aa, [c[0], c[1] + 1.4], [-v * v / M.BANK.R, 0], k, 0.54);
    });
    mark("<i>W</i>", () => tip(fw), 'vec'); mark("<i>N</i>", () => tip(fn), 'vec'); mark("<i>f</i>", () => tip(ff), 'vec'); mark("<i>a<sub>n</sub></i>", () => tip(aa), "vec red");
    mark("ke arah pusat ←", () => S.P(-3.2, 2.6), 'tick');
  }

  // ---------- 2.6 a collar on an arm turning in a horizontal plane, from above ----------
  {
    const S = sheet(root, { c: SPOT.collar, w: 8, h: 8 }), Lp = 2.4;               // the 1 m arm drawn 2.4 m long
    const ga = asm('rArm', root, { title: "Lengan", sub: `berputar pada ${M.COL.w} rad/s yang tetap, dalam satah mengufuk` });
    const arm = bar(S, ga, { w: 0.1, name: "Lengan" }); pin(S, ga, 0, 0, { name: "Pangsi" });
    const gc = asm('rCollar', root, { title: "Kolar", sub: `${M.COL.m} kg, bebas menggelongsor: tiada apa menolaknya ke luar` });
    const col = block(S, gc, 0.36, 0.28, { name: "Kolar", d: 0.4 }), tr = trace(S, gc, { pal: 'dark', tone: 'mid', r: 0.02 });
    const gf = asm('rForce', root, { title: "Tolakan lengan", sub: "F_θ = m(2ṙθ̇): ke sisi, tidak pernah sepanjang lengan" }), fF = force(gf, 'ink', "Tolakan lengan");
    const gv = asm('rVel', root, { title: "Halaju", sub: "ṙ sepanjang lengan, rθ̇ melintanginya" }), av = arrow(gv, 'blue', { name: "Halaju" });
    const at = t => { const r = M.colR(t), th = M.COL.w * t; return [Lp * r * Math.cos(th), Lp * r * Math.sin(th)]; };
    updates.push(s => {
      const t = M.colT(M.phase('collar', s)), th = M.COL.w * t, c = Math.cos(th), sn = Math.sin(th), r = M.colR(t), rd = M.colRd(t), [x, y] = at(t);
      arm.set([-0.2 * c, -0.2 * sn], [Lp * c, Lp * sn]); col.put(x, y, th); tr.set(tt => at(tt)[0], tt => at(tt)[1], 0, t);
      vec(S, fF, [x, y], [-sn * M.colF(t), c * M.colF(t)], 0.2, 0.5);
      vec(S, av, [x, y], [rd * c - r * M.COL.w * sn, rd * sn + r * M.COL.w * c], 0.4, 0.52);
    });
    mark("<i>F</i><sub>θ</sub>", () => tip(fF), 'vec'); mark("<b>v</b>", () => tip(av), "vec blue");
  }

  // ---------- 2.7 an orbit: gravity toward the center, equal areas in equal times ----------
  {
    const S = sheet(root, { c: SPOT.orbit, w: 8, h: 6.6 });
    const ge = asm('oEarth', root, { title: "Bumi", sub: "pusatnya ialah fokus bagi setiap orbit" }), earth = ball(S, ge, 0.62, { name: "Bumi", pal: 'paper' });
    const ox = (M.ELL.ra - M.ELL.rp) / 2; earth.put(ox, 0);
    const go = asm('oPath', root, { title: "Orbit", sub: "elips dengan Bumi di satu fokus" });
    const pos = th => [ox + M.rOf(th) * Math.cos(th), M.rOf(th) * Math.sin(th)];
    path(S, go, th => pos(th)[0], th => pos(th)[1], 0, 2 * Math.PI, { name: "Orbit", tone: 'mid', r: 0.02 });
    path(S, go, t => ox + 2 * Math.cos(t), t => 2 * Math.sin(t), 0, 2 * Math.PI, { name: "Orbit membulat", pal: 'dark', tone: 'lo', r: 0.012 });
    const gs = asm('oSat', root, { title: "Satelit", sub: "paling laju berhampiran Bumi: r²θ̇ kekal sama" }), sat = block(S, gs, 0.28, 0.18, { name: "Satelit" });
    const gg = asm('oGrav', root, { title: "Graviti", sub: "F = GMm/r², ke arah pusat: satu-satunya daya" }), fg = arrow(gg, 'red', { name: "Graviti" }), av = arrow(gs, 'blue', { name: "Halaju" });
    const sweepR = rod(gg, { pal: 'dark', r: 0.012, tone: 'mid', name: "Jejari" });
    updates.push(s => {
      const u = M.phase('orbit', s), th = M.orbTh(u), [x, y] = pos(th), r = M.rOf(th), h = 0.35;
      sat.put(x, y, th + Math.PI / 2); setRod(sweepR, S.P(ox, 0, 0.05), S.P(x, y, 0.05));
      vec(S, fg, [x, y], [-(x - ox) / r, -y / r], 1.6 / (r * r), 0.4);
      const thd = h * 7 / (r * r), rdot = M.E7 * Math.sin(th) * r * r * thd / M.P_ELL;
      vec(S, av, [x, y], [rdot * Math.cos(th) - r * thd * Math.sin(th), rdot * Math.sin(th) + r * thd * Math.cos(th)], 0.45, 0.42);
    });
    mark("<b>F</b>", () => tip(fg), "vec red"); mark("<b>v</b>", () => tip(av), "vec blue");
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
