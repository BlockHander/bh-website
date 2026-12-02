// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A gas is a translucent box of paper atoms bouncing off its walls (instanced, seeded in model.js); graphs are graph
// paper from the kit. Colour code: red is heat and hot (Q, the hotter body, the gas being studied, the pushes on a
// wall, the traced atom); blue is work and cold (W, the colder body, a second gas or curve, its velocity).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, TONE, xAxis } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { kin: 0, mb: 26, law: 52, equil: 80, piston: 108, pv: 136, cond: 162, entropy: 190 };

const { smooth, frac } = M;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (opacity = 0.18) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
// a material of its own that can fade (a gas that fades out at the end of its run, to start again)
const fadeMat = pal => shadeMat(pal, { opacity: 0.999 });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const ball = new THREE.SphereGeometry(1, 18, 12), atomGeo = new THREE.SphereGeometry(0.14, 14, 10);
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
const fx = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

// many copies of one small solid (atoms): put(x, y, z, s) between begin() and end(). The mesh sits at `o` so its
// picking box is where its copies are.
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, o = [0, 0, 0], r = 5, mat }) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a gas in the box with corner (x0, y0, z0) and size (w, h, d): draw(gas, laps, h) places every atom; skip leaves
// some out (the traced one, drawn on its own)
function gasIn(sw, [x0, y0, z0], [w, , d], r = 0.14) {
  const f = [0, 0, 0];
  return (gas, laps, h, skip = -1) => {
    sw.begin();
    gas.forEach((g, i) => { if (i === skip) return; M.gasAt(g, laps, f); sw.put(x0 + r + f[0] * (w - 2 * r), y0 + r + f[1] * (h - 2 * r), z0 + r + f[2] * (d - 2 * r)); });
    sw.end();
  };
}
// dashed line between two world points (extrapolations, levels)
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a thermometer standing at (x, y0, z): returns set(h) that raises its red column to height h (world units)
function thermometer(g, x, y0, z, len, name = "Termómetro") {
  part(g, cyl(0.075, len, 16), { tone: 'lo', name, mat: glassMat(0.35), pos: [x, y0 + len / 2, z] });
  part(g, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  const col = part(g, cyl(0.04, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  col.userData.home = null;
  return h => { col.scale.y = Math.max(0.1 + h, 0.1); };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- 9.1 pressure: atoms striking the walls of a box ----------
  {
    const X = ST.kin, W = 5.6, H = 3.6, D = 2.4, x0 = X - 4.2, y0 = -2.0, z0 = -D / 2, r = 0.14;
    const bg = asm('gasbox', root, { title: "Una caja de argón a 300 K", sub: "átomos en línea recta entre colisiones" });
    part(bg, box(W, H, D, 0.03), { tone: 'lo', name: "Caja", mat: glassMat(), pos: [x0 + W / 2, y0 + H / 2, 0] });
    const sw = swarm(bg, atomGeo, M.KIN.n, { pal: 'paper', tone: 'mid', name: "Átomos de argón", o: [x0 + W / 2, 0, 0], r: 4 });
    const draw = gasIn(sw, [x0, y0, z0], [W, H, D], r);
    const tg = asm('tracer', root, { title: "Un átomo", sub: "su velocidad, entre rebotes" });
    const tr = bead(tg, 0.17, 'red', "El átomo seguido", 'hi');
    const vel = arrow(tg, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "Velocidad" });
    const wg = asm('wall', root, { title: "La pared derecha", sub: "cada rebote le da un empujón: juntos, la presión" });
    part(wg, box(0.08, H, D, 0.01), { pal: 'base', tone: 'mid', name: "Pared", pos: [x0 + W + 0.04, y0 + H / 2, 0] });
    const big = arrow(wg, 'red', { r: 0.05, head: 0.26, headR: 0.14, name: "Empujón del átomo seguido" });
    const pushes = Array.from({ length: 10 }, () => arrow(wg, 'red', { r: 0.03, head: 0.16, headR: 0.08, name: "Empujones de otros átomos" }));
    const f = [0, 0, 0], L = [W - 2 * r, H - 2 * r, D - 2 * r];
    labels.push(mark("2<i>mv</i><sub><i>x</i></sub>", () => tr.position.y > -9 && M.sinceHit(M.KIN_GAS[0], M.kinLaps(cur)) < 0.05 ? V(x0 + W + 1.0, tr.position.y + 0.35, tr.position.z) : null, "vec red"),
      mark("<i>v</i>", () => tmp2.copy(tr.position).add(V(0, 0.38, 0)), "vec blue"),
      mark("<i>P</i> = <i>F</i><sub>⊥</sub>/<i>A</i>", () => V(x0 + W + 0.9, y0 + H + 0.45, 0), 'board'));
    ups.push(s => {
      const laps = M.kinLaps(s.c), g0 = M.KIN_GAS[0];
      draw(M.KIN_GAS, laps, H, 0);
      M.gasAt(g0, laps, f);
      tr.position.set(x0 + r + f[0] * L[0], y0 + r + f[1] * L[1], z0 + r + f[2] * L[2]);
      // velocity: each component's size from its round trips per run, its sign from the way it is going
      tmp.set(...[0, 1, 2].map(d => M.going(g0, laps, d) * Math.abs(g0.k[d]) * L[d] * 2 / M.KIN.run)).multiplyScalar(0.35);
      setArrow(vel, tr.position, tmp);
      const age = M.sinceHit(g0, laps);
      setArrow(big, tmp.set(x0 + W + 0.1, tr.position.y, tr.position.z), tmp2.set(0.5 + 0.5 * (1 - age / 0.05), 0, 0)); big.visible = big.visible && age < 0.05;
      // the other atoms' bounces on the same wall: a short push each, as long as its x-speed
      let k = 0;
      M.KIN_GAS.forEach((g, i) => {
        if (i === 0 || k >= pushes.length || M.sinceHit(g, laps) > 0.025) return;
        M.gasAt(g, laps, f);
        setArrow(pushes[k++], tmp.set(x0 + W + 0.1, y0 + r + f[1] * L[1], z0 + r + f[2] * L[2]), tmp2.set(0.18 * Math.abs(g.k[0]), 0, 0));
      });
      for (; k < pushes.length; k++) pushes[k].visible = false;
    });
  }

  // ---------- 9.1 temperature: the spread of speeds at 300 K, and at a temperature that rises and falls ----------
  {
    const X = ST.mb;
    const B = graphBoard(root, { at: [X - 4.4, -2.2, 0], x: [0, M.MB.vmax], y: [0, 3], unit: [0.0058, 1.35], grid: [100, 0.5], ticks: [300, 10] });
    const y = (v, T) => M.mb(v, T) * 1000;     // per km/s, so the curve stands about 2 high
    const cg = asm('mbCold', root, { title: `Argón a ${M.MB.T1} K`, sub: "cuántos átomos tienen cada rapidez" });
    curve(B, cg, v => y(v, M.MB.T1), 0, M.MB.vmax, { r: 0.035, pal: 'blue', name: `${M.MB.T1} K` });
    const hg = asm('mbHot', root, { title: "El mismo gas, más caliente", sub: "el pico se mueve a la derecha, más bajo y más ancho" });
    const hot = liveCurve(B, hg, { pal: 'red', r: 0.045, n: 200, name: "A la temperatura T" });
    const vg = asm('vrms', root, { title: "La rapidez rms", sub: "½mv²ᵣₘₛ = (3/2)k_BT: crece como √T" });
    const vd = dot(vg, { r: 0.1, pal: 'red', name: "v_rms" }), vr = rod(vg, { r: 0.022, pal: 'red', tone: 'mid', name: "v_rms" });
    const vd1 = dot(vg, { r: 0.09, pal: 'blue', name: "v_rms a 300 K" });
    putAt(B, vd1, M.vrms(M.MB.T1), y(M.vrms(M.MB.T1), M.MB.T1), 0.08);
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m/s)", yName: "número de átomos", skipX: [0] }),
      mark(`${M.MB.T1} K`, () => B.P(M.vPeak(M.MB.T1), y(M.vPeak(M.MB.T1), M.MB.T1)).add(V(-0.75, 0.15, 0)), "vec blue"),
      live(() => { const T = M.mbT(cur), vp = M.vPeak(T); return B.P(vp, y(vp, T)).add(V(0.9, 0.3, 0)); }, () => `${M.mbT(cur).toFixed(0)} K`, "vec red"),
      live(() => B.P(M.vrms(M.mbT(cur)), 0).add(V(0.35, -0.55, 0)), () => "<i>v</i><sub>rms</sub>", "vec red"));
    ups.push(s => {
      const T = M.mbT(s.c), v = M.vrms(T);
      hot.set(x => y(x, T), 0, M.MB.vmax);
      putAt(B, vd, v, y(v, T), 0.1); setRod(vr, B.P(v, 0, 0.06), B.P(v, y(v, T), 0.06));
    });
  }

  // ---------- 9.2 the ideal gas law: a rigid box warmed, and P against T extrapolated to absolute zero ----------
  {
    const X = ST.law, W = 3.4, H = 3.4, D = 2.2, x0 = X - 8.8, y0 = -2.2, r = 0.13;
    const bg = asm('rigid', root, { title: `caja rígida de ${M.LAW.V.toFixed(1)} L, ${M.LAW.n.toFixed(3)} mol`, sub: "más caliente: átomos más rápidos, empujones más fuertes y más frecuentes" });
    part(bg, box(W, H, D, 0.03), { tone: 'mid', name: "Caja rígida", mat: glassMat(0.2), pos: [x0 + W / 2, y0 + H / 2, 0] });
    const sw = swarm(bg, atomGeo, M.LAW_GAS.length, { pal: 'paper', name: "Átomos del gas", o: [x0 + W / 2, 0, 0], r: 3 });
    const draw = gasIn(sw, [x0, y0, -D / 2], [W, H, D], r);
    const cx = x0 + W / 2, cy = y0 + H / 2;
    // the gas pushes out on every wall; the arrows grow with the pressure
    const dirs = [[1, 0.5], [1, -0.5], [-1, 0.5], [-1, -0.5]].map(([sx, oy]) => ({ from: V(cx + sx * (W / 2 + 0.06), cy + oy, 0), d: V(sx, 0, 0) }))
      .concat([[0.7, 1], [-0.7, 1]].map(([ox, sy]) => ({ from: V(cx + ox, cy + sy * (H / 2 + 0.06), 0), d: V(0, sy, 0) })));
    const pg = asm('pushes', root, { title: "La presión sobre las paredes", sub: "la misma en todas direcciones, y sube con T" });
    const pa = dirs.map(() => arrow(pg, 'red', { r: 0.04, head: 0.2, headR: 0.1, name: "Fuerza del gas sobre una pared" }));
    const B = graphBoard(root, { at: [X + 2.0, -2.6, 0], x: [-300, 150], y: [0, 140], unit: [0.019, 0.034], grid: [25, 10], ticks: [100, 20] });
    const kPa = (Tc, n) => M.lawP(Tc, n) / 1000;
    const lg = asm('ptLine', root, { title: `${M.LAW.n.toFixed(3)} mol`, sub: "medida de 0 °C a 100 °C: una recta" });
    curve(B, lg, T => kPa(T, M.LAW.n), 0, 100, { r: 0.04, pal: 'red', name: "P contra T" });
    for (const T of M.LAW_DATA) putAt(B, dot(lg, { r: 0.075, pal: 'ink', name: "Punto medido" }), T, kPa(T, M.LAW.n), 0.07);
    const lg2 = asm('ptLine2', root, { title: `${M.LAW.n2.toFixed(3)} mol`, sub: "la mitad de gas: la mitad de presión a cada T" });
    curve(B, lg2, T => kPa(T, M.LAW.n2), 0, 100, { r: 0.035, pal: 'blue', name: "P contra T" });
    for (const T of M.LAW_DATA) putAt(B, dot(lg2, { r: 0.07, pal: 'ink', name: "Punto medido" }), T, kPa(T, M.LAW.n2), 0.07);
    const zg = asm('zero', root, { title: "Cero absoluto", sub: "−273 °C = 0 K, donde todas las rectas se encuentran con P = 0" });
    putAt(B, dot(zg, { r: 0.11, pal: 'ink', name: "Cero absoluto" }), -M.K0, 0, 0.08);
    for (const n of [M.LAW.n, M.LAW.n2]) dashes(root, B.P(-M.K0, 0, 0.02), B.P(0, kPa(0, n), 0.02), 26);
    const now = dot(lg, { r: 0.12, pal: 'red', name: "La caja ahora" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "<i>P</i> (kPa)", skipY: [140], skipX: [-300] }),
      mark("−273 °C", () => B.P(-M.K0, 0).add(V(0, 0.45, 0))),
      mark(`<i>n</i> = ${M.LAW.n.toFixed(3)} mol`, () => B.P(100, kPa(100, M.LAW.n)).add(V(-0.2, 0.5, 0)), "vec red"),
      mark(`<i>n</i> = ${M.LAW.n2.toFixed(3)} mol`, () => B.P(100, kPa(100, M.LAW.n2)).add(V(0.2, 0.45, 0)), "vec blue"),
      live(() => V(cx, y0 + H + 0.95, 0), () => `${M.lawT(cur).toFixed(0)} °C · ${kPa(M.lawT(cur), M.LAW.n).toFixed(1)} kPa`));
    ups.push(s => {
      const T = M.lawT(s.c), P = kPa(T, M.LAW.n);
      draw(M.LAW_GAS, M.lawLaps(s.c), H);
      putAt(B, now, T, P, 0.12);
      dirs.forEach(({ from, d }, i) => setArrow(pa[i], from, tmp.copy(d).multiplyScalar(0.0065 * P)));
    });
  }

  // ---------- 9.3 two blocks touching: heat from the hotter until their temperatures are equal ----------
  {
    const X = ST.equil, S = 2.4, y0 = -3.0;
    const blocks = [['blockA', 'red', X - 5.8, `Bloque A, ${M.EQ.TA} °C al principio`, "sus átomos vibran con más fuerza", M.tA], ['blockB', 'blue', X - 5.8 + S, `Bloque B, ${M.EQ.TB} °C al principio`, "el mismo metal, la misma masa", M.tB]];
    const sets = blocks.map(([key, pal, bx, title, sub, T]) => {
      const g = asm(key, root, { title, sub });
      part(g, box(S, S, 1.8, 0.03), { tone: 'lo', name: key === 'blockA' ? "Bloque A" : "Bloque B", mat: glassMat(0.16), pos: [bx + S / 2, y0 + S / 2, 0] });
      const mat = fadeMat(pal), sw = swarm(g, atomGeo, 48, { pal, name: "Átomos del metal", o: [bx + S / 2, y0 + S / 2, 0], r: 2.5, mat });
      const home = [];
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) home.push([bx + 0.42 + i * 0.52, y0 + 0.42 + j * 0.52, -0.5 + k * 0.5, i * 7 + j * 3 + k * 5]);
      return { sw, mat, home, T };
    });
    const fg = asm('flow', root, { title: "Calor", sub: "energía que pasa en las colisiones en el contacto, de lo más caliente a lo más frío" });
    const ha = arrow(fg, 'red', { r: 0.055, head: 0.28, headR: 0.15, name: "Calor, de A a B" });
    const G = graphBoard(root, { at: [X + 0.6, -2.6, 0], x: [0, 12], y: [0, 100], unit: [0.5, 0.045], grid: [1, 10], ticks: [2, 20] });
    const tg = asm('tgraph', root, { title: "Temperatura contra tiempo", sub: "A baja y B sube, hasta la misma temperatura" });
    const cA = liveCurve(G, tg, { pal: 'red', r: 0.04, name: "Bloque A" }), cB = liveCurve(G, tg, { pal: 'blue', r: 0.04, name: "Bloque B" });
    dashes(root, G.P(0, M.T_EQ, 0.01), G.P(12, M.T_EQ, 0.01), 30);
    const relaxAt = (T0, t) => M.T_EQ + (T0 - M.T_EQ) * Math.exp(-t / M.EQ.tau);
    labels.push(...G.tickLabels({ xName: "<i>t</i> (s)", yName: "<i>T</i> (°C)", skipY: [100] }),
      mark(`${M.T_EQ} °C`, () => G.P(12, M.T_EQ).add(V(0.7, 0.2, 0))),
      mark('A', () => V(X - 5.8 + S / 2, y0 + S + 0.45, 0), 'board'), mark('B', () => V(X - 5.8 + 1.5 * S, y0 + S + 0.45, 0), 'board'),
      live(() => V(X - 5.8 + S / 2, y0 - 0.45, 1), () => `${M.tA(cur).toFixed(1)} °C`), live(() => V(X - 5.8 + 1.5 * S, y0 - 0.45, 1), () => `${M.tB(cur).toFixed(1)} °C`));
    ups.push(s => {
      const u = frac(s.c / M.EQ.run), fade = ends(u), t = Math.min(M.eqTime(s.c), 12);
      for (const { sw, mat, home, T } of sets) {
        const amp = 0.015 + 0.0014 * T(s.c);   // hotter: wider vibration
        mat.uniforms.uOpacity.value = fade;
        sw.begin();
        for (const [hx, hy, hz, ph] of home) sw.put(hx + amp * Math.sin(2 * Math.PI * (u * 70 + ph / 9)), hy + amp * Math.sin(2 * Math.PI * (u * 77 + ph / 5)), hz + amp * Math.sin(2 * Math.PI * (u * 63 + ph / 7)));
        sw.end();
      }
      const gap = (M.tA(s.c) - M.tB(s.c)) / (M.EQ.TA - M.EQ.TB);
      setArrow(ha, tmp.set(X - 5.8 + S - 0.9, y0 + S + 0.25, 1.0), tmp2.set(1.8 * gap * fade, 0, 0)); ha.visible = ha.visible && gap > 0.05;
      cA.set(tt => relaxAt(M.EQ.TA, tt), 0, Math.max(t, 0.02)); cB.set(tt => relaxAt(M.EQ.TB, tt), 0, Math.max(t, 0.02));
    });
  }

  // ---------- 9.4 the first law: gas under a weighted piston, heated and cooled at constant pressure ----------
  {
    const X = ST.piston, W = 3.0, D = 2.2, x0 = X - 7.4, y0 = -3.0, HC = 4.6, hk = 0.22, r = 0.13;   // hk: world height per litre
    const cg = asm('cylinder', root, { title: `El gas: ${M.PIST.n.toFixed(3)} mol de un gas monoatómico`, sub: "U = (3/2)nRT: solo la energía cinética de los átomos" });
    part(cg, new THREE.BoxGeometry(W, HC, D), { tone: 'lo', name: "Cilindro", mat: glassMat(0.14), pos: [x0 + W / 2, y0 + HC / 2, 0] });
    part(cg, box(W + 0.2, 0.12, D + 0.2, 0.02), { pal: 'base', tone: 'mid', name: "Piso del cilindro", pos: [x0 + W / 2, y0 - 0.06, 0] });
    const sw = swarm(cg, atomGeo, M.PIST_GAS.length, { pal: 'paper', name: "Átomos del gas", o: [x0 + W / 2, y0 + 1.5, 0], r: 3 });
    const draw = gasIn(sw, [x0, y0, -D / 2], [W, 0, D], r);
    const pg = asm('piston', root, { title: "Pistón y peso", sub: `mantenida a presión constante, ${(M.PIST.P / 1000).toFixed(0)} kPa` });
    const pis = part(pg, box(W - 0.04, 0.26, D - 0.04, 0.03), { pal: 'base', tone: 'mid', name: "Émbolo" }); pis.userData.home = null;
    const wt = part(pg, box(1.3, 0.8, 1.2, 0.06), { pal: 'dark', tone: 'mid', name: "Peso" }); wt.userData.home = null;
    const qg = asm('heatQ', root, { title: "Calor Q", sub: "entra mientras el gas se expande, sale mientras se comprime" });
    const qa = [-0.9, 0, 0.9].map(() => arrow(qg, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "Calor" }));
    const wa = arrow(pg, 'blue', { r: 0.045, head: 0.22, headR: 0.12, name: "Desplazamiento del pistón" });
    // the energy bars: Q, W and ΔU from state A, at 1.4 world units per kJ
    const bgp = asm('bars', root, { title: "ΔU = Q + W", sub: "desde el estado A: calor que entra, trabajo realizado sobre el gas, cambio de U" });
    const BY = -0.3, BK = 1.6 / 1000, bx = [X - 2.6, X - 1.6, X - 0.6];
    const bars = ['red', 'blue', 'dark'].map((pal, i) => { const m = part(bgp, new THREE.BoxGeometry(0.6, 1, 0.6), { pal, tone: 'hi', name: ["Q, calor que entra al gas", "W, trabajo realizado sobre el gas", "ΔU, cambio de la energía interna"][i] }); m.userData.home = null; return m; });
    part(bgp, box(3.4, 0.04, 0.9, 0.01), { pal: 'base', tone: 'lo', name: "Cero", pos: [X - 1.6, BY, 0] });
    const B = graphBoard(root, { at: [X + 1.0, -2.6, 0], x: [0, 20], y: [0, 150], unit: [0.29, 0.03], grid: [1, 10], ticks: [5, 50] });
    const vg = asm('pvPath', root, { title: "El estado en un diagrama PV", sub: "de A a B a presión constante, y de regreso" });
    const pk = M.PIST.P / 1000;
    const path = rod(vg, { r: 0.03, pal: 'ink', tone: 'mid', name: "La trayectoria A ↔ B" }); setRod(path, B.P(M.PIST.VA, pk, 0.04), B.P(M.PIST.VB, pk, 0.04));
    for (const [T, nm] of [[M.T_A, "Isoterma por A"], [M.T_B, "Isoterma por B"]]) curve(B, vg, v => M.PIST.n * M.R * T / v, 4, 20, { r: 0.014, pal: 'dark', tone: 'lo', name: nm });
    const sd = dot(vg, { r: 0.12, pal: 'red', name: "El estado ahora" });
    const ag = asm('work', root, { title: "Área bajo la trayectoria", sub: "|W| = PΔV" });
    const area = region(B, ag, { pal: 'blue', opacity: 0.3, name: "Trabajo" });
    const bar = (m, x, val) => { m.visible = Math.abs(val) > 1; m.scale.set(1, Math.max(Math.abs(val) * BK, 1e-3), 1); m.position.set(x, BY + val * BK / 2, 0); };
    labels.push(...B.tickLabels({ xName: "<i>V</i> (L)", yName: "<i>P</i> (kPa)", skipY: [150] }),
      mark('A', () => B.P(M.PIST.VA, pk).add(V(-0.2, 0.35, 0)), 'board'), mark('B', () => B.P(M.PIST.VB, pk).add(V(0.2, 0.35, 0)), 'board'),
      // the names sit on the side of the zero line away from their bars (W hangs down while the gas expands)
      ...["<i>Q</i>", "<i>W</i>", "Δ<i>U</i>"].map((h, i) => mark(h, () => V(bx[i], BY + (i === 1 ? 0.3 : -0.3), 0.5), 'vec ' + ['red', 'blue', 'grey'][i])),
      ...[M.pistQ, M.pistW, M.pistDU].map((fn, i) => live(() => { const v = fn(M.pistV(cur)); return V(bx[i], BY + v * BK + (v >= 0 ? 0.3 : -0.3), 0.5); }, () => `${fx(fn(M.pistV(cur)))} J`, 'tick')),
      mark('weight', () => V(x0 + W / 2, wt.position.y + 0.75, 0.7)));
    ups.push(s => {
      const Vl = M.pistV(s.c), h = Vl * hk, dV = M.pistV(s.c + 0.05) - M.pistV(s.c - 0.05);
      draw(M.PIST_GAS, M.pistLaps(s.c), h);
      pis.position.set(x0 + W / 2, y0 + h + 0.13, 0); wt.position.set(x0 + W / 2, y0 + h + 0.66, 0);
      const k = Math.min(Math.abs(dV) / 0.13, 1);   // how fast the volume changes now, 0…1
      qa.forEach((a, i) => {
        const x = x0 + W / 2 + [-0.9, 0, 0.9][i];
        if (dV > 0) setArrow(a, tmp.set(x, y0 - 1.25, 0.4), tmp2.set(0, 0.95 * k, 0));
        else setArrow(a, tmp.set(x, y0 - 0.2, 0.4), tmp2.set(0, -0.95 * k, 0));
      });
      setArrow(wa, tmp.set(x0 + W + 0.45, y0 + h + 0.13, 0), tmp2.set(0, Math.sign(dV) * 1.1 * k, 0));
      bar(bars[0], bx[0], M.pistQ(Vl)); bar(bars[1], bx[1], M.pistW(Vl)); bar(bars[2], bx[2], M.pistDU(Vl));
      putAt(B, sd, Vl, pk, 0.1);
      area.set(() => 0, () => pk, M.PIST.VA, Vl);
    });
  }

  // ---------- 9.4 four processes from one state, on a PV diagram ----------
  {
    const X = ST.pv;
    const B = graphBoard(root, { at: [X - 5.6, -2.8, 0], x: [0, 25], y: [0, 250], unit: [0.42, 0.021], grid: [1, 10], ticks: [5, 50] });
    const tips = { isobaric: [0.6, 0.3], isothermal: [0.95, 0.15], adiabatic: [0.9, -0.2], isochoric: [-1.35, -0.1] };
    for (const p of M.PROC) {
      const g = asm(p.key, root, { title: `${p.name[0].toUpperCase()}${p.name.slice(1)}`, sub: { isobaric: "presión constante", isothermal: "temperatura constante: ΔU = 0", adiabatic: "sin calor que entre ni salga: Q = 0", isochoric: "volumen constante: W = 0" }[p.key] });
      if (p.P) curve(B, g, p.P, p.V0, p.V1, { r: 0.025, pal: 'dark', tone: 'lo', name: p.name });
      else setRod(rod(g, { r: 0.025, pal: 'dark', tone: 'lo', name: p.name }), B.P(p.V0, M.PV.PA, 0.03), B.P(p.V0, p.P1, 0.03));
      putAt(B, dot(g, { r: 0.08, pal: 'ink', name: `Final del proceso ${p.name}` }), p.V1, p.P1, 0.06);
      labels.push(mark(p.name, () => B.P(p.V1, p.P1).add(V(...tips[p.key], 0))));
    }
    // the faint isotherms of the end states, so "hotter" and "colder" can be read off
    for (const PV of [M.PROC[1].P1 * M.PV.VB, M.PROC[2].P1 * M.PV.VB, 1.5 * M.PV.PA * M.PV.VA]) curve(B, root, v => PV / v, 3, 25, { r: 0.012, pal: 'dark', tone: 'faint', name: "Isoterma" });
    putAt(B, dot(root, { r: 0.1, pal: 'ink', name: "Estado A" }), M.PV.VA, M.PV.PA, 0.06);
    const ng = asm('pvNow', root, { title: "El proceso ahora", sub: "su trayectoria y el trabajo: el área bajo ella" });
    const lc = liveCurve(B, ng, { pal: 'red', r: 0.045, n: 120, name: "Trayectoria hasta ahora" }), sd = dot(ng, { r: 0.12, pal: 'red', name: "El estado ahora" });
    const area = region(B, ng, { pal: 'blue', opacity: 0.3, name: "|W|, el área bajo la trayectoria" });
    const vr = rod(ng, { r: 0.045, pal: 'red', name: "Trayectoria hasta ahora" });   // the isovolumetric path is vertical: a rod, not a curve
    labels.push(...B.tickLabels({ xName: "<i>V</i> (L)", yName: "<i>P</i> (kPa)", skipY: [250] }),
      mark('A', () => B.P(M.PV.VA, M.PV.PA).add(V(-0.35, 0.3, 0)), 'board'),
      live(() => B.P(17.5, 238), () => { const p = M.PROC[M.pvStage(cur)]; return `${p.name}: <i>W</i> = ${fx(M.pvWork(p, M.pvU(cur)))} J`; }));
    ups.push(s => {
      const p = M.PROC[M.pvStage(s.c)], u = Math.max(M.pvU(s.c), 0.002), [Vn, Pn] = M.pvAt(p, u);
      lc.visible = !!p.P;
      if (p.P) { lc.set(p.P, p.V0, Vn); area.set(() => 0, p.P, p.V0, Vn); vr.visible = false; }
      else { area.set(() => 0, () => 0, 0, 0); setRod(vr, B.P(p.V0, M.PV.PA, 0.05), B.P(p.V0, Pn, 0.05)); }
      putAt(B, sd, Vn, Pn, 0.1);
    });
  }

  // ---------- 9.5 specific heat (equal heat, unequal rises) and conduction along a copper rod ----------
  {
    const X = ST.cond, S = 1.7, y0 = -2.6;
    const TK = 0.055;    // thermometer: world height per kelvin of rise
    const sets = [['water', X - 6.7, "Agua"], ['alum', X - 4.4, "Aluminio"]].map(([key, bx, nm]) => {
      const k = key === 'alum' ? 'aluminum' : 'water';
      const g = asm(key, root, { title: `${M.HEAT.m.toFixed(3)} kg de ${nm.toLowerCase()}`, sub: `c = ${M.C_SP[k]} J/(kg·K)` });
      if (key === 'water') { part(g, box(S, S, S, 0.03), { tone: 'lo', name: "Recipiente", mat: glassMat(0.2), pos: [bx, y0 + S / 2, 0] }); const w = part(g, new THREE.BoxGeometry(S - 0.1, S * 0.82, S - 0.1), { tone: 'faint', name: "Agua", mat: shadeMat('blue', { opacity: 0.18 }), pos: [bx, y0 + S * 0.41 + 0.04, 0] }); w.userData.noEdge = true; }
      else part(g, box(S * 0.82, S * 0.82, S * 0.82, 0.04), { pal: 'paper', tone: 'mid', name: "Bloque de aluminio", pos: [bx, y0 + S * 0.41, 0] });
      const set = thermometer(g, bx + 0.45, y0 + 0.3, 0.45, 3.3);
      const qa = arrow(g, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "Entra calor" });
      return { k, bx, set, qa };
    });
    // the rod: 0.50 m drawn 6 long, between a hot and a cold reservoir
    const RX = X - 1.4, RL = 5.0, RY = -1.6;
    const hg = asm('hot', root, { title: `Extremo caliente, ${M.ROD.TH} °C`, sub: "mantenido a esta temperatura" });
    part(hg, box(1.2, 2.0, 1.6, 0.06), { pal: 'red', tone: 'mid', name: "Depósito caliente", pos: [RX - 0.6, RY, 0] });
    const cg = asm('cold', root, { title: `Extremo frío, ${M.ROD.TC} °C`, sub: "mantenido a esta temperatura" });
    part(cg, box(1.2, 2.0, 1.6, 0.06), { pal: 'blue', tone: 'mid', name: "Depósito frío", pos: [RX + RL + 0.6, RY, 0] });
    const rg = asm('rod', root, { title: "Una barra de cobre", sub: `k = ${M.ROD.k} W/(m·K), A = 1.0 cm², L = ${M.ROD.L.toFixed(2)} m` });
    part(rg, xAxis(cyl(0.22, RL, 32)), { pal: 'paper', tone: 'mid', name: "Barra de cobre", pos: [RX + RL / 2, RY, 0] });
    const pk = swarm(rg, new THREE.SphereGeometry(0.1, 12, 8), M.ROD.n, { pal: 'red', tone: 'hi', name: "Energía transportada", o: [RX + RL / 2, RY, 0], r: 3.5 });
    const G = graphBoard(root, { at: [RX, 0.4, 0], x: [0, M.ROD.L], y: [0, 100], unit: [RL / M.ROD.L, 0.026], grid: [0.05, 10], ticks: [0.1, 20] });
    const gg = asm('gradient', root, { title: "Temperatura a lo largo de la barra", sub: "una caída recta de caliente a frío: ΔT/L" });
    curve(G, gg, x => M.ROD.TH - (M.ROD.TH - M.ROD.TC) * x / M.ROD.L, 0, M.ROD.L, { r: 0.04, pal: 'red', name: 'T(x)' });
    labels.push(...G.tickLabels({ xName: "<i>x</i> (m)", yName: "<i>T</i> (°C)", skipY: [100] }),
      mark(`<i>Q</i>/Δ<i>t</i> = ${M.ROD_RATE.toFixed(1)} W`, () => V(RX + RL / 2, RY - 0.75, 0.6)),
      ...sets.map(({ k, bx }) => live(() => V(bx + 0.45, y0 + 3.95, 0.45), () => `Δ<i>T</i> = ${M.heatDT(M.heatQ(cur), k).toFixed(1)} K`)),
      ...sets.map(({ k, bx }) => mark(k, () => V(bx - 0.2, y0 - 0.4, 1.0))),
      live(() => V(X - 5.55, 2.0, 0), () => `<i>Q</i> = ${(M.heatQ(cur) / 1000).toFixed(1)} kJ cada uno`));
    ups.push(s => {
      const Q = M.heatQ(s.c), rate = Math.sin(2 * Math.PI * s.c / M.HEAT.run);   // heating while Q rises, cooling while it falls
      for (const { k, bx, set, qa } of sets) {
        set(M.heatDT(Q, k) * TK);
        if (rate > 0) setArrow(qa, tmp.set(bx - 0.25, y0 + S + 1.2, 0), tmp2.set(0, -0.9 * rate, 0));
        else setArrow(qa, tmp.set(bx - 0.25, y0 + S + 0.25, 0), tmp2.set(0, 0.9 * -rate, 0));
      }
      pk.begin();
      for (let i = 0; i < M.ROD.n; i++) { const u = M.rodU(s.c, i); pk.put(RX + u * RL, RY, 0.24, Math.sin(Math.PI * u) ** 0.5); }
      pk.end();
    });
  }

  // ---------- 9.6 entropy: a partition lifted, the gas spreads and never gathers back ----------
  {
    const X = ST.entropy, W = 7.2, H = 3.4, D = 2.2, x0 = X - 6.0, y0 = -2.0, r = 0.13;
    const eg = asm('expand', root, { title: `${M.ENT.n} átomos, una caja`, sub: "el gas se esparce por la mitad vacía" });
    part(eg, box(W, H, D, 0.03), { tone: 'lo', name: "Caja", mat: glassMat(0.16), pos: [x0 + W / 2, y0 + H / 2, 0] });
    const mat = fadeMat('paper'), sw = swarm(eg, atomGeo, M.ENT.n, { name: "Átomos del gas", o: [x0 + W / 2, 0, 0], r: 4.5, mat });
    const pg = asm('partition', root, { title: "La división", sub: "levantada: nada empuja al gas, simplemente se esparce" });
    const wall = part(pg, box(0.1, H - 0.04, D - 0.04, 0.01), { pal: 'base', tone: 'mid', name: "Separador" }); wall.userData.home = null;
    const sg = asm('sbar', root, { title: "Entropía", sub: "qué tan dispersa está la energía: sube y se queda" });
    const sbMat = fadeMat('red'), sb = part(sg, new THREE.BoxGeometry(0.8, 1, 0.8), { pal: 'red', tone: 'hi', name: "Entropía del gas", mat: sbMat }); sb.userData.home = null;
    part(sg, box(1.2, 0.05, 1.1, 0.01), { pal: 'base', tone: 'lo', name: "Entropía del gas", pos: [X + 2.6, y0, 0] });
    const f = [0, 0, 0];
    labels.push(mark("entropía <i>S</i>", () => V(X + 2.6, y0 - 0.4, 0.6)),
      live(() => V(x0 + W / 4, y0 + H + 0.4, 0), () => `left ${M.entLeft(cur)}`), live(() => V(x0 + 3 * W / 4, y0 + H + 0.4, 0), () => `right ${M.ENT.n - M.entLeft(cur)}`));
    ups.push(s => {
      const u = frac(s.c / M.ENT.run), laps = M.entLaps(s.c), lift = M.entLift(s.c), sp = M.entSpread(s.c);
      mat.uniforms.uOpacity.value = sbMat.uniforms.uOpacity.value = ends(u, M.ENT.fade);   // the bar fades too: entropy never falls
      sw.begin();
      M.ENT_GAS.forEach(g => { M.gasAt(g, laps, f); sw.put(x0 + r + M.entX(g, s.c) * (W - 2 * r), y0 + r + f[1] * (H - 2 * r), -D / 2 + r + f[2] * (D - 2 * r)); });
      sw.end();
      wall.position.set(x0 + W / 2, y0 + H / 2 + lift * (H + 0.2), 0);
      const h = 0.7 + 2.0 * sp;
      sb.scale.set(1, h, 1); sb.position.set(X + 2.6, y0 + h / 2, 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
