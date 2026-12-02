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
  function ebars(c, names, pals, max, { unit = 0.5, h = 3, key = "Energía", title, sub, tick = max / 2, yName = 'J' } = {}) {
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
    ground(S, root, [-1, P0[1]], [1, P0[1]], { name: "Apoyo", side: -1 });
    const gp = asm('oPend', root, { title: "El péndulo", sub: `${M.PEN.m} kg en ${M.PEN.L} m, soltada desde ${M.PEN.deg}°` });
    const str = rod(gp, { pal: 'ink', r: 0.018, name: "Cuerda" }), bob = ball(S, gp, 0.28, { name: "Péndulo" });
    path(S, gp, a => P0[0] + L * Math.sin(a), a => P0[1] - L * Math.cos(a), -rad(M.PEN.deg), rad(M.PEN.deg), { pal: 'dark', tone: 'lo', r: 0.015, name: "Swing" });
    dashes(S, gp, [-3, P0[1] - L], [3, P0[1] - L], { name: "Punto más bajo: V = 0" });
    const gv = asm('oVel', root, { title: "Velocidad", sub: `más rápida en el punto más bajo: ${M.PEN_V.toFixed(2)} m/s` }), av = arrow(gv, 'blue', { name: "Velocidad" });
    const eb = ebars([cx + 3.6, cy - 0.3], ["<i>T</i>", "<i>V</i>", "<i>T</i> + <i>V</i>"], ['red', 'amber', 'ink'], 10, { key: 'oBars', title: "Energía", sub: "T + V se mantiene igual", tick: 5 });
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
    ground(S, root, [-4.8, -0.5], [4.8, -0.5], { name: "Piso liso" });
    ground(S, root, [-4.6, -0.5], [-4.6, 0.8], { name: "Pared", side: -1 });
    const gs = asm('wSpring', root, { title: "El manantial", sub: `k = ${M.SPR.k} N/m: F = ks` }), sp = spring(S, gs, { coils: 10, r: 0.18 });
    const gb = asm('wBlock', root, { title: "El bloque", sub: "jalado de s = 0.1 m a 0.3 m, y luego dejado regresar" }), bk = block(S, gb, 0.8, 0.8, { name: "Bloque" });
    const fs = force(gb, 'ink', "Fuerza del resorte sobre el bloque");
    const gl = asm('wLine', root, { title: "F contra s", sub: "una recta que pasa por el origen" }); curve(Gb, gl, x => M.SPR.k * x, 0, 0.4, { tone: 'mid' });
    const ga = asm('wArea', root, { title: "La obra", sub: `el área entre s₁ y s₂: ½k(s₂² − s₁²) = ${-M.U_SPR} J` });
    const reg = region(Gb, ga, { pal: 'blue', opacity: 0.25, name: 'Work' }); const dp = dot(gl, { pal: 'red', r: 0.1, name: "Ahora" });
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
    prism(S, root, [[top[0], foot[1]], foot, top], { name: "Rampa", opacity: 0.85 }); ground(S, root, [top[0] - 0.4, foot[1]], [foot[0] + 0.4, foot[1]], { name: "Piso" });
    const gc = asm('rCrate', root, { title: "La caja", sub: `${M.RAMP.m} kg, ${M.RAMP.d} m por una rampa de ${M.RAMP.deg}°, μk = ${M.RAMP.mu}` }), crate = block(S, gc, 0.9, 0.6, { name: "Caja" });
    const fw = force(gc, 'ink', "Peso"), ff = force(gc, 'ink', "Fricción"), fn = force(gc, 'ink', "Fuerza normal");
    const eb = ebars([cx + 3.7, cy - 0.2], ["<i>U<sub>W</sub></i>", "<i>U<sub>f</sub></i>", "<i>T</i>"], ['amber', 'blue', 'red'], 250, { key: 'rBars', title: "El balance del trabajo", sub: "T₂ = T₁ + U_W + U_f", tick: 100, h: 3.4 });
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
    ground(S, root, [-2.8, TOPY + 0.5], [2.8, TOPY + 0.5], { name: "Viga", side: -1 }); ground(S, root, [-2.8, -3.4], [2.8, -3.4], { name: "Piso" });
    const gm = asm('hMotor', root, { title: "Motor y tambor", sub: `${M.HOIST.eff * 100}% de eficiencia: entran ${(M.P_IN / 1000).toFixed(2)} kW para ${(M.P_OUT / 1000).toFixed(2)} kW de salida` });
    const drum = wheel(S, gm, R, { name: "Tambor", d: 0.4, spokes: 3 }); drum.put(0, TOPY);
    const gc = asm('hCrate', root, { title: "La carga", sub: `${M.HOIST.m} kg que sube a ${M.HOIST.v} m/s constantes` }), crate = block(S, gc, 1.4, 1.1, { name: "Caja" });
    const cable = rod(gc, { pal: 'ink', r: 0.025, name: "Cable" }), ft = force(gc, 'ink', "Tensión del cable"), fw = force(gc, 'ink', "Peso"), av = arrow(gc, 'blue', { name: "Velocidad" });
    const eb = ebars([cx + 3.2, cy - 0.3], ["<i>P</i><sub>ent</sub>", "<i>P</i><sub>sal</sub>", 'lost'], ['blue', 'red', 'dark'], 14, { key: 'hBars', title: "Potencia", sub: "P = Fv; ε = P_sal / P_ent", tick: 5, yName: 'kW', h: 3.4 });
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
    const gl = asm('cLine', root, { title: "La pista recta", sub: `${M.LINE.T.toFixed(2)} s hasta abajo` });
    path(S, gl, i => M.LINE_PTS[Math.round(i)][0], i => M.LINE_PTS[Math.round(i)][1], 0, M.LINE_PTS.length - 1, { n: 60, name: "Pista recta" });
    const bl = ball(S, gl, 0.14, { name: "Bola en la pista recta", pal: 'paper' });
    const gc = asm('cCurve', root, { title: "La pista curva", sub: `más empinada al principio: ${M.CYC.T.toFixed(2)} s hasta abajo` });
    path(S, gc, i => M.CYC_PTS[Math.round(i)][0], i => M.CYC_PTS[Math.round(i)][1], 0, M.CYC_PTS.length - 1, { n: 200, name: "Pista curva" });
    const bc = ball(S, gc, 0.14, { name: "Bola en la pista curva", pal: 'red' });
    const gv = asm('cSpeed', root, { title: "La rapidez en el punto más bajo", sub: `√(2gh) = ${M.V_DROP.toFixed(2)} m/s en cualquiera de las dos pistas` });
    dashes(S, gv, [-0.5, 0], [4.5, 0], { name: "y = 0" }); dashes(S, gv, [-0.5, M.DROP.h], [4.5, M.DROP.h], { name: "y = 3 m" });
    const vl = arrow(gl, 'blue', { name: "Velocidad" }), vc = arrow(gc, 'blue', { name: "Velocidad" });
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
    const gt = asm('lTrack', root, { title: "La pista", sub: "lisa: sin fricción en ningún punto" });
    path(S, gt, x => x, M.trackY, -0.8, 6.96, { name: "Riel", n: 300 });
    ground(S, gt, [-0.8, -0.05], [-0.8, 1], { name: "Detener", side: -1 });
    dashes(S, gt, [-1, M.LAU_H], [8, M.LAU_H], { name: `Punto más alto, ${M.LAU_H.toFixed(2)} m` });
    const gs = asm('lSpring', root, { title: "El manantial", sub: `k = ${M.LAU.k} N/m, comprimido ${M.LAU.x} m: ${M.LAU_E} J almacenados` }), sp = spring(S, gs, { coils: 8, r: 0.13 });
    const gb = asm('lBlock', root, { title: "El bloque", sub: `${M.LAU.m} kg` }), bk = block(S, gb, 0.4, 0.3, { name: "Bloque" }), av = arrow(gb, 'blue', { name: "Velocidad" });
    const eb = ebars([cx + 4.4, cy - 0.3], ["<i>V<sub>e</sub></i>", "<i>V<sub>g</sub></i>", "<i>T</i>"], ['blue', 'amber', 'red'], 40, { key: 'lBars', title: "Energía", sub: `T + V_g + V_e = ${M.LAU_E} J en todo momento`, tick: 10, h: 3.6 });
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
    const gt = asm('pTrack', root, { title: "La pista y el rizo", sub: `radio del rizo ${M.LOOP.R} m, sin fricción` });
    const P = M.LOOP_PTS; path(S, gt, i => P[Math.round(i)][0], i => P[Math.round(i)][1], 0, P.length - 1, { n: 500, name: "Riel" });
    dashes(S, gt, [-6.5, M.H_MIN], [4.5, M.H_MIN], { name: "Altura de liberación 2.5R" });
    const gb = asm('pBall', root, { title: "La pelota", sub: `soltada desde el reposo a h = 2.5R = ${M.H_MIN} m` }), bl = ball(S, gb, 0.25, { name: "Pelota", pal: 'red' });
    const gn = asm('pNormal', root, { title: "El empuje de la pista", sub: "N + mg = mv²/R en la cima: ahí N cae a cero" }), fn = force(gn, 'ink', "Fuerza normal"), fg = force(gn, 'ink', "Peso");
    const eb = ebars([cx + 4.4, cy - 0.3], ["<i>V<sub>g</sub></i>", "<i>T</i>"], ['amber', 'red'], 50, { key: 'pBars', title: "Energía", sub: `mgh = ${(M.LOOP.m * M.G * M.H_MIN).toFixed(2)} J, repartidos`, tick: 10, h: 3.4 });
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
