// The figure: one sheet of graph paper per page, spread along +x.
// Color code: red is force and impulse (and the body acted on); blue is velocity and momentum; ink is what stays put.
//   open     a bat meets a baseball: the force pulse, its area, and the ball's velocity (chapter opener)
//   crate    a crate pushed by a growing force: the area under P − f is the momentum gained (4.1)
//   couple   two rail cars couple: momentum kept, kinetic energy not (4.2)
//   central  a head-on impact with e = 0.5 (4.3)
//   oblique  two disks meet at an angle: only the line of centers changes (4.4)
//   string   a ball on a string pulled in through a hole: r × mv is kept (4.5)
//   rocket   a rocket throwing mass back to go forward (4.6)
import * as THREE from 'three';
import { board, sheet, vec, force, thin, tip, block, wheel, bar, pin, ground, path, trace, dashes, arc, prism, ball, spring, rod, setRod, dot, putAt, V } from '../mech.js';
import { curve, liveCurve, region, bars } from '../kit.js';
import { arrow } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], crate: [30, 0], couple: [60, 0], central: [90, 0], oblique: [120, 0], string: [150, 0], rocket: [180, 0] };
const ends = u => M.smooth(0, 0.03, u) * (1 - M.smooth(0.97, 1, u));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });

  // momentum bars: two bodies and their total, on a small board
  function pbars(c, names, pals, max, { key, title, sub, tick, yName = 'kg·m/s', h = 3, min = 0 }) {
    const Bd = board(root, { c, x: [0, names.length], y: [min, max], unit: 0.5, k: h / ((max - min) * 0.5), grid: [0, tick / 2], ticks: [0, tick], names: { xName: '', yName }, xTicks: false });
    labels.push(...Bd.labels.filter(l => l.cls === 'tick' || l.html.includes(yName)));
    const g = asm(key, root, { title, sub }), bs = pals.map((p, i) => bars(Bd, g, 1, { pal: p, name: names[i].replace(/<[^>]+>/g, ''), depth: 0.18, opacity: 0.95 }));
    names.forEach((nm, i) => mark(nm, () => Bd.P(i + 0.5, Bd.y0).add(V(0, -0.3, 0)), 'tick'));
    return { B: Bd, set: vals => vals.forEach((v, i) => bs[i].set([[i + 0.18, i + 0.82, v]])) };
  }

  // ---------- opener: the bat and the ball ----------
  {
    const [cx, cy] = SPOT.open;
    const S = sheet(root, { c: [cx, cy + 2.4], w: 10, h: 2.6 });
    const Fb = board(root, { c: [cx - 2.4, cy - 1.8], x: [-0.6, 1.6], y: [0, 22], unit: 2.2, k: 3.2 / (22 * 2.2), grid: [0.2, 2], ticks: [0.5, 5], names: { xName: "t (ms)", yName: "F (kN)" } });
    const Vb = board(root, { c: [cx + 2.8, cy - 1.8], x: [-0.6, 1.6], y: [-40, 50], unit: 1.6, k: 3.2 / (90 * 1.6), grid: [0.2, 10], ticks: [0.5, 20], names: { xName: "t (ms)", yName: "v (m/s)" } });
    labels.push(...Fb.labels, ...Vb.labels);
    const gb = asm('bBat', root, { title: "El bate", sub: "fijo aquí: la pelota es la que se mueve" }), bat = block(S, gb, 0.35, 2.0, { name: "Murciélago" }); bat.put(2.2, 0);
    const gball = asm('bBall', root, { title: "La pelota", sub: `${M.BAT.m} kg: entra a ${M.BAT.u} m/s, sale a ${M.BAT.v} m/s` }), bl = ball(S, gball, 0.3, { name: "Pelota de béisbol" }), av = arrow(gball, 'blue', { name: "Velocidad" });
    const ff = arrow(gb, 'red', { name: "Fuerza del bate" });
    const gp = asm('bPulse', root, { title: "El pulso de fuerza", sub: `unos ${(M.F_AVG / 1000).toFixed(1)} kN en promedio, durante ${M.BAT.tau * 1000} ms` });
    curve(Fb, gp, t => M.batF(t / 1000) / 1000, -0.6, 1.6, { tone: 'mid', n: 300 });
    const reg = region(Fb, gp, { pal: 'red', opacity: 0.3, name: "Impulso" });
    const gv = asm('bVel', root, { title: "La velocidad de la pelota", sub: "de −40 a +50 m/s: Δv = J/m" });
    curve(Vb, gv, t => M.batV(t / 1000), -0.6, 1.6, { tone: 'mid', n: 300 }); const dv = dot(gv, { pal: 'blue', r: 0.1, name: "Ahora" });
    updates.push(s => {
      const t = M.batT(M.phase('open', s)), v = M.batV(t), x = 2.2 - 0.17 - 0.3 + (t < 0 ? M.BAT.u * t * 80 : t > M.BAT.tau ? M.BAT.v * (t - M.BAT.tau) * -80 : 0);
      bl.put(Math.max(x, -4.6), 0); vec(S, av, [Math.max(x, -4.6), 0.55], [v, 0], 0.04, 0.6);
      vec(S, ff, [2.2 - 0.17, -0.5], [-M.batF(t) / 1000, 0], 0.12, 0.6);
      reg.set(() => 0, tt => M.batF(tt / 1000) / 1000, -0.0, Math.max(Math.min(t * 1000, 1), 1e-3)); putAt(Vb, dv, t * 1000, v, 0.08);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<b>F</b>", () => tip(ff), "vec red");
    mark(`<i>J</i> = ${M.J_BAT.toFixed(2)} N·s`, () => Fb.P(0.5, 7), "vec red");
  }

  // ---------- 4.1 a crate pushed by P = 100t on a rough floor ----------
  {
    const [cx, cy] = SPOT.crate;
    const S = sheet(root, { c: [cx, cy + 2.6], w: 11, h: 2.4 });
    const Fb = board(root, { c: [cx, cy - 1.6], x: [0, 4.4], y: [0, 450], unit: 1.8, k: 3.4 / (450 * 1.8), grid: [0.5, 50], ticks: [1, 100], names: { xName: "t (s)", yName: "F (N)" } });
    labels.push(...Fb.labels);
    ground(S, root, [-5.3, -0.7], [5.3, -0.7], { name: "Piso rugoso", rough: true });
    const gc = asm('kCrate', root, { title: "La caja", sub: `${M.CR.m} kg, en reposo hasta que el empuje vence a la fricción` }), cr = block(S, gc, 1.1, 0.9, { name: "Caja" });
    const fp = force(gc, 'ink', "Empuje P"), ffr = force(gc, 'ink', "Fricción"), av = arrow(gc, 'blue', { name: "Velocidad" });
    const gP = asm('kPush', root, { title: "P = 100t", sub: "un empuje que crece de manera uniforme durante 4 s" }); curve(Fb, gP, t => M.CR.k * t, 0, M.CR.T, { tone: 'mid' });
    const gF = asm('kFric', root, { title: "Fricción", sub: `μN = ${M.F_FR.toFixed(2)} N una vez que se desliza` }); dashes(Fb, gF, [0, M.F_FR], [4.4, M.F_FR], { pal: 'dark' });
    const gI = asm('kImp', root, { title: "El impulso neto", sub: "el área entre P y f, desde que empieza a moverse" });
    const reg = region(Fb, gI, { pal: 'red', opacity: 0.28, name: "Impulso neto" });
    updates.push(s => {
      const t = M.crT(M.phase('crate', s)), v = M.crV(t), x = -4.4 + M.crX(t) * 0.11;
      cr.put(x, -0.25); vec(S, fp, [x - 0.55 - M.CR.k * t * 0.0045, -0.2], [M.CR.k * t, 0], 0.0045, 0.6);
      vec(S, ffr, [x + 0.3, -0.68], [-Math.min(M.F_FR, M.CR.k * t), 0], 0.01, 0.6); vec(S, av, [x, 0.6], [v, 0], 0.05, 0.6);
      reg.set(() => M.F_FR, tt => M.CR.k * tt, M.T0, Math.max(t, M.T0 + 1e-4)); reg.visible = t > M.T0;
    });
    mark("<i>P</i>", () => tip(fp, -0.1), 'vec'); mark("<i>f</i>", () => tip(ffr), 'vec'); mark("<b>v</b>", () => tip(av), "vec blue");
    mark("<i>t</i>₀", () => Fb.P(M.T0, -45), 'tick');
  }

  // ---------- 4.2 two rail cars couple ----------
  {
    const [cx, cy] = SPOT.couple;
    const S = sheet(root, { c: [cx - 1.6, cy + 1.4], w: 9, h: 3.2 });
    ground(S, root, [-4.4, -0.8], [4.4, -0.8], { name: "Riel" });
    const car = (g, w, name) => { const b = block(S, g, w, 0.8, { name }), wa = wheel(S, g, 0.18, { name: "Rueda", d: 0.12, spokes: 2 }), wb = wheel(S, g, 0.18, { name: "Rueda", d: 0.12, spokes: 2 }); return (x, d) => { b.put(x, -0.2); wa.put(x - w / 3, -0.62, -d / 0.18); wb.put(x + w / 3, -0.62, -d / 0.18); }; };
    const g1 = asm('uCar1', root, { title: `Carro 1, ${M.CPL.m1} kg`, sub: `rueda a ${M.CPL.u1} m/s` }), p1 = car(g1, 1.6, "Auto 1"), a1 = arrow(g1, 'blue', { name: "Velocidad" });
    const g2 = asm('uCar2', root, { title: `Carro 2, ${M.CPL.m2} kg`, sub: "en reposo, hasta que lo golpean" }), p2 = car(g2, 1.2, "Auto 2"), a2 = arrow(g2, 'blue', { name: "Velocidad" });
    const pb = pbars([cx + 4.2, cy - 0.4], ["<i>p</i>₁", "<i>p</i>₂", 'total'], ['blue', 'blue', 'ink'], 6000, { key: 'uBars', title: "Cantidad de movimiento", sub: `el total se mantiene en ${M.CPL.m1 * M.CPL.u1} kg·m/s`, tick: 2000, h: 3.2 });
    const ke = pbars([cx - 1.6, cy - 2.6], ["<i>T</i> antes", "<i>T</i> después"], ['red', 'red'], 9000, { key: 'uKE', title: "Energía cinética", sub: `${(M.KE_LOST / M.KE1 * 100).toFixed(0)}% se pierde en el acoplamiento`, tick: 3000, yName: 'J', h: 1.6 });
    updates.push(s => {
      const u = M.phase('couple', s), T = 3.2, t = (u - M.TC) * T, k = 0.5;           // 1 m of track drawn 0.5 m
      const x1 = -0.8 - 0.6 + k * (t < 0 ? M.CPL.u1 * t : M.V_CPL * t), x2 = t < 0 ? 0 : k * M.V_CPL * t;
      p1(x1, x1 / 0.5); p2(x2, x2 / 0.5);
      const v1 = t < 0 ? M.CPL.u1 : M.V_CPL, v2 = t < 0 ? 0 : M.V_CPL;
      vec(S, a1, [x1, 0.5], [v1, 0], 0.45, 0.6); vec(S, a2, [x2, 0.5], [v2, 0], 0.45, 0.6);
      pb.set([M.CPL.m1 * v1, M.CPL.m2 * v2, M.CPL.m1 * M.CPL.u1]); ke.set([M.KE1, t < 0 ? M.KE1 : M.KE2]);
    });
    mark('1', () => S.P(-3.2, 0.45), 'tick');
  }

  // ---------- 4.3 central impact, e = 0.5 ----------
  {
    const [cx, cy] = SPOT.central;
    const S = sheet(root, { c: [cx, cy + 1.8], w: 10, h: 2.6 }), k = 0.4;
    ground(S, root, [-4.8, -0.6], [4.8, -0.6], { name: "Piso liso" });
    const gA = asm('eA', root, { title: `A, ${M.CI.mA} kg`, sub: `entra a ${M.CI.uA} m/s; sale a ${M.CI_OUT.v1} m/s` }), bA = ball(S, gA, 0.4, { name: "Bola A", pal: 'paper' }), aA = arrow(gA, 'blue', { name: "Velocidad de A" });
    const gB = asm('eB', root, { title: `B, ${M.CI.mB} kg`, sub: `en reposo; sale a ${M.CI_OUT.v2} m/s` }), bB = ball(S, gB, 0.5, { name: "Bola B", pal: 'red' }), aB = arrow(gB, 'blue', { name: "Velocidad de B" });
    const Gb = board(root, { c: [cx, cy - 2.2], x: [0, 1], y: [-3, 7], unit: 6, k: 3.4 / 60, grid: [0.1, 1], ticks: [0.5, 2], names: { xName: 'e', yName: "v′ (m/s)" } });
    labels.push(...Gb.labels);
    const ge = asm('eGraph', root, { title: "Rapideces después, para cada e", sub: "e = 1: elástico; e = 0: quedan unidos" });
    curve(Gb, ge, e => M.collide(M.CI.mA, M.CI.uA, M.CI.mB, 0, e).v1, 0, 1, { pal: 'ink', tone: 'mid', name: "A después" });
    curve(Gb, ge, e => M.collide(M.CI.mA, M.CI.uA, M.CI.mB, 0, e).v2, 0, 1, { pal: 'red', tone: 'mid', name: "B después" });
    putAt(Gb, dot(ge, { pal: 'ink', r: 0.1, name: "A con e = 0.5" }), M.CI.e, M.CI_OUT.v1); putAt(Gb, dot(ge, { pal: 'red', r: 0.1, name: "B con e = 0.5" }), M.CI.e, M.CI_OUT.v2);
    dashes(Gb, ge, [M.CI.e, -3], [M.CI.e, 7]);
    updates.push(s => {
      const u = M.phase('central', s), t = (u - 0.45) * 2.6, e = ends(u), xc = 0;
      const xA = t < 0 ? xc - 0.9 + k * M.CI.uA * t : xc - 0.9 + k * M.CI_OUT.v1 * t, xB = t < 0 ? xc : xc + k * M.CI_OUT.v2 * t;
      bA.put(xA, -0.2); bB.put(xB, -0.1);
      vec(S, aA, [xA, 0.45], [t < 0 ? M.CI.uA : M.CI_OUT.v1, 0], 0.22, 0.6); vec(S, aB, [xB, 0.65], [t < 0 ? 0 : M.CI_OUT.v2, 0], 0.22, 0.6);
      bA.scale.setScalar(Math.max(e, 1e-3)); bB.scale.setScalar(Math.max(e, 1e-3));
    });
    mark('A', () => bA.position.clone().add(V(0, -0.1, 0.5))); mark('B', () => bB.position.clone().add(V(0, -0.1, 0.6)));
    mark("<i>v′<sub>B</sub></i>", () => Gb.P(0.9, 5.2), "vec red"); mark("<i>v′<sub>A</sub></i>", () => Gb.P(0.9, -1.2), 'vec');
  }

  // ---------- 4.4 oblique impact, from above ----------
  {
    const S = sheet(root, { c: SPOT.oblique, w: 9, h: 7.4 }), r = 0.5, k = 0.45, tl = 1.6;
    const B0 = [0, 0], A0 = [B0[0] - 2 * r * M.NV[0], B0[1] - 2 * r * M.NV[1]];    // where A is at contact
    const gL = asm('qLine', root, { title: "La línea de impacto", sub: "pasa por ambos centros en el contacto: el eje n" });
    dashes(S, gL, [A0[0] - M.NV[0] * 2.5, A0[1] - M.NV[1] * 2.5], [B0[0] + M.NV[0] * 3.5, B0[1] + M.NV[1] * 3.5], { name: "eje n" });
    const gA = asm('qA', root, { title: "Disco A", sub: `entra a ${M.OB.u} m/s; sale a ${M.VA_OB.toFixed(2)} m/s` }), dA = wheel(S, gA, r, { name: "Disco A", spokes: 0, d: 0.2, hub: false }), aA = arrow(gA, 'blue', { name: "Velocidad de A" });
    const gB = asm('qB', root, { title: "Disco B", sub: `en reposo; sale a ${M.VB_OB.toFixed(2)} m/s a lo largo de n` }), dB = wheel(S, gB, r, { name: "Disco B", spokes: 0, d: 0.2, hub: false, pal: 'red' }), aB = arrow(gB, 'blue', { name: "Velocidad de B" });
    const gC = asm('qComp', root, { title: "Las dos partes de A", sub: "a lo largo de t: sin cambio; a lo largo de n: actúa el impacto" }), cn = thin(gC, 'blue', "parte n"), ct = thin(gC, 'blue', "parte t");
    updates.push(s => {
      const u = M.phase('oblique', s), t = (u - 0.42) * tl * 1.4, e = ends(u);
      const vA = t < 0 ? [M.OB.u, 0] : M.VA2, vB = t < 0 ? [0, 0] : M.VB2;
      const pA = [A0[0] + k * vA[0] * t, A0[1] + k * vA[1] * t], pB = [B0[0] + k * vB[0] * t, B0[1] + k * vB[1] * t];
      dA.put(...pA); dB.put(...pB); dA.scale.setScalar(Math.max(e, 1e-3)); dB.scale.setScalar(Math.max(e, 1e-3));
      vec(S, aA, pA, vA, 0.35, 0.5); vec(S, aB, pB, vB, 0.35, 0.5);
      const vn = vA[0] * M.NV[0] + vA[1] * M.NV[1]; vec(S, cn, pA, [vn * M.NV[0], vn * M.NV[1]], 0.35, 0.52); vec(S, ct, pA, [vA[0] - vn * M.NV[0], vA[1] - vn * M.NV[1]], 0.35, 0.52);
    });
    mark('A', () => dA.position.clone().add(V(0, 0, 0.4))); mark('B', () => dB.position.clone().add(V(0, 0, 0.4)));
    mark("<i>n</i>", () => S.P(B0[0] + M.NV[0] * 3.7, B0[1] + M.NV[1] * 3.7 - 0.2), 'vec');
    mark("<b>v</b><sub>A</sub>", () => tip(aA), "vec blue"); mark("<b>v</b><sub>B</sub>", () => tip(aB), "vec blue");
  }

  // ---------- 4.5 a ball on a string pulled in through a hole, from above ----------
  {
    const S = sheet(root, { c: SPOT.string, w: 7.4, h: 7.4 }), k = 5;                // 1 m drawn 5 m
    const gh = asm('sHole', root, { title: "El hueco", sub: "el jalón del hilo siempre apunta hacia él: no hay momento respecto a él" });
    pin(S, gh, 0, 0, { name: "Orificio" });
    const gb = asm('sBall', root, { title: "La pelota", sub: `${M.ST.m} kg sobre una mesa lisa` }), bl = ball(S, gb, 0.2, { name: "Pelota", pal: 'red' }), str = rod(gb, { pal: 'ink', r: 0.015, name: "Cuerda" });
    const tr = trace(S, gb, { pal: 'dark', tone: 'mid', r: 0.018, n: 200 });
    const gv = asm('sVel', root, { title: "Velocidad", sub: `se duplica cuando r se reduce a la mitad: ${M.ST.v1} → ${M.V2_ST} m/s` }), av = arrow(gv, 'blue', { name: "Velocidad" });
    const gt = asm('sPull', root, { title: "El jalón", sub: "tensión, hacia el orificio" }), ft = arrow(gt, 'red', { name: "Tensión" });
    const pos = uu => { const r = M.stR(uu), th = M.stTh(uu); return [k * r * Math.cos(th), k * r * Math.sin(th)]; };
    updates.push(s => {
      const u = M.phase('string', s), r = M.stR(u), th = M.stTh(u), [x, y] = pos(u), v = M.H_ST / (M.ST.m * r);
      bl.put(x, y); setRod(str, S.P(0, 0, 0.22), S.P(x, y, 0.22)); tr.set(uu => pos(uu)[0], uu => pos(uu)[1], Math.max(0, u - 0.18), u);
      vec(S, av, [x, y], [-Math.sin(th) * v, Math.cos(th) * v], 0.45, 0.5); vec(S, ft, [x, y], [-Math.cos(th), -Math.sin(th)], 0.25 * (M.ST.m * v * v / r), 0.5);
    });
    mark("<b>v</b>", () => tip(av), "vec blue"); mark("<b>T</b>", () => tip(ft), "vec red"); mark('O', () => S.P(-0.3, -0.35));
  }

  // ---------- 4.6 a rocket ----------
  {
    const [cx, cy] = SPOT.rocket;
    const S = sheet(root, { c: [cx, cy + 2.4], w: 11, h: 2.6 });
    const Gb = board(root, { c: [cx, cy - 1.7], x: [0, 1], y: [0, 4500], unit: 7, k: 3.2 / (4500 * 7), grid: [0.1, 500], ticks: [0.25, 1000], names: { xName: "combustible quemado (del 75%)", yName: "v (m/s)" } });
    labels.push(...Gb.labels);
    const gr = asm('tRocket', root, { title: "El cohete", sub: `gases de escape a ${M.RK.u} m/s relativos a él; ¾ de su masa es combustible` });
    const body = block(S, gr, 1.8, 0.5, { name: "Carrocería" }), nose = ball(S, gr, 0.25, { name: "Nariz" });
    const puffs = Array.from({ length: 14 }, () => ball(S, gr, 0.07, { name: "Gases de escape", pal: 'dark' }));
    const gt = asm('tThrust', root, { title: "Empuje", sub: "(dm/dt)·u: el empuje de reacción del gas expulsado" }), ft = arrow(gt, 'red', { name: "Empuje" });
    const gc = asm('tCurve', root, { title: "Su rapidez", sub: `v = u ln(m₀/m): ${M.DV_RK.toFixed(0)} m/s al agotarse el combustible` });
    curve(Gb, gc, f => M.rkV(f), 0, 1, { tone: 'mid' }); const dp = dot(gc, { pal: 'blue', r: 0.1, name: "Ahora" }); dashes(Gb, gc, [0, M.RK.u], [1, M.RK.u], { pal: 'dark' });
    updates.push(s => {
      const u = M.phase('rocket', s), f = M.rkF(u), x = -1.6 + 2.8 * f, burning = f > 0.001 && f < 0.999;
      body.put(x, 0); nose.put(x + 1.0, 0); vec(S, ft, [x + 0.2, -0.55], [1, 0], burning ? 1.4 : 0, 0.6);
      puffs.forEach((p, i) => { const a = M.frac(i / puffs.length + u * 6); p.put(x - 1.0 - a * 3.2, (i % 3 - 1) * 0.12); p.visible = burning && x - 1.0 - a * 3.2 > -5.4; });
      putAt(Gb, dp, f, M.rkV(f), 0.08);
    });
    mark('thrust', () => tip(ft), "vec red"); mark("<i>u</i>", () => Gb.P(0.06, M.RK.u + 300), 'tick');
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
