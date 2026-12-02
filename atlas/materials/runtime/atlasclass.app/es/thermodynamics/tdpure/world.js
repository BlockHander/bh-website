// The figure: one scene per idea, spread along +x. Water as liquid is a translucent blue body; as vapor, paper molecules
// bouncing in what is left of the space. Colour code: red is heat and the state being followed (the moving point, the
// burner's arrows, the saturation curve); blue is liquid water and the liquid side of the dome; ink is the dome itself.
// Graphs of T against v use log10(v) along x, since v grows about 1600 times on boiling at 1 atm.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat, swarm, atomGeo, glassMat, dashes, cylinder, energyBars, dome, polyTube, mark, live, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { heat: 0, psat: 30, dome: 56, quality: 84, z: 112 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const lg = Math.log10;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 2.0 / 2.1 water heated at 1 atm: the cylinder, and its state on a T-v diagram ----------
  {
    const X = ST.heat, cx = X - 7.2, y0 = -2.6, W = 2.6, D = 1.9;
    const cg = asm('water', root, { title: "Agua en un cilindro con pistón", sub: "mantenida a 1 atm por el pistón con pesas" });
    const pg = asm('piston', root, { title: "Pistón y peso", sub: "constantes 101.325 kPa sobre el agua" });
    const cyl0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 5.0 });
    const liq = part(cg, new THREE.BoxGeometry(W - 0.1, 1, D - 0.1), { tone: 'faint', name: "Agua líquida", mat: shadeMat('blue', { opacity: 0.3 }) }); liq.userData.home = null; liq.userData.noEdge = true;
    const vap = swarm(cg, atomGeo, M.HEAT_GAS.length, { name: "Vapor de agua", o: [cx, y0 + 2, 0], r: 3 });
    const qg = asm('burner', root, { title: "Calor", sub: "entra al calentar, sale al enfriar" });
    const qa = [-0.8, 0, 0.8].map(() => arrow(qg, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "Calor" }));
    // the T-v diagram, log10 v along x
    const B = graphBoard(root, { at: [X + 3.4, -2.8, 0], x: [-3.3, 0.7], y: [0, 400], unit: [2.05, 0.0125], grid: [0.5, 50], ticks: [1, 100] });
    const dg = asm('dome', root, { title: "La campana de vapor", sub: "líquido saturado a la izquierda, vapor saturado a la derecha" });
    dome(B, dg, M.SAT, M.CRIT, { dot, putAt });
    const ig = asm('isobar', root, { title: "La isobara de 1 atm", sub: "el líquido se calienta, hierve a 99.97 °C y luego se sobrecalienta" });
    polyTube(ig, Array.from({ length: 121 }, (_, i) => { const st = M.heatState(i / 120); return B.P(lg(st.v), st.T, 0.025); }), { r: 0.025, pal: 'dark', tone: 'lo', name: "isobara de 1 atm" });
    const ng = asm('state', root, { title: "El estado del agua", sub: "un punto del diagrama en cada instante" });
    const sd = dot(ng, { r: 0.13, pal: 'red', name: "El estado ahora" });
    const pts = [[M.HEAT.T1, M.V20], [M.ATM.T, M.ATM.vf], [M.ATM.T, (M.ATM.vf + M.ATM.vg) / 2], [M.ATM.T, M.ATM.vg], [M.HEAT.T5, M.HOT.v]];
    pts.forEach(([T, v], i) => { putAt(B, dot(ig, { r: 0.07, pal: 'ink', name: `Estado ${i + 1}` }), lg(v), T, 0.05); labels.push(mark(`${i + 1}`, () => B.P(lg(v), T).add(V(i === 0 ? 0.3 : i === 4 ? 0.3 : 0, i === 0 || i === 4 ? 0 : 0.32, 0)), 'board')); });
    // tick labels as the v they stand for
    labels.push(...[-3, -2, -1, 0].map(e => mark(`10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`, () => B.P(e, 0).add(V(0, -0.3, 0)), 'tick')),
      ...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>T</i> (°C)", skipY: [400], xTicks: false }),
      live(() => V(cx, y0 + 5.65, 0), () => { const st = M.heatState(M.heatU(cur)); return `${st.T.toFixed(1)} °C · ${st.phase}`; }, 'mark'));
    ups.push(s => {
      const u = M.heatU(s.c), st = M.heatState(u), heat = M.heating(s.c);
      // drawn on a log scale: the piston's height grows with log v (the real volume grows 1600 times)
      const h = 0.55 + (lg(st.v) - lg(M.V20)) * 1.08, lfrac = st.x === null ? (u < M.HEAT.a ? 1 : 0) : 1 - st.x;
      cyl0.set(h);
      const lh = 0.5 * lfrac + (u < M.HEAT.a ? 0.05 * (st.v - M.V20) / (M.ATM.vf - M.V20) : 0);
      liq.visible = lh > 0.01; liq.scale.y = Math.max(lh, 0.01); liq.position.set(cx, y0 + lh / 2, 0);
      const nv = Math.round(M.HEAT_GAS.length * (st.x === null ? (u < M.HEAT.a ? 0 : 1) : st.x)), laps = s.c / M.HEAT.run * 4;
      vap.begin(); M.HEAT_GAS.forEach((g, i) => { if (i >= nv) return; M.gasAt(g, laps, g3); vap.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + lh + 0.15 + g3[1] * Math.max(h - lh - 0.3, 0.01), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); vap.end();
      const k = Math.min(Math.abs(Math.sin(2 * Math.PI * s.c / M.HEAT.run)) * 2, 1);
      qa.forEach((a, i) => { const x = cx + [-0.8, 0, 0.8][i]; if (heat) setArrow(a, tmp.set(x, y0 - 1.3, 0.4), tmp2.set(0, 1.0 * k, 0)); else setArrow(a, tmp.set(x, y0 - 0.25, 0.4), tmp2.set(0, -1.0 * k, 0)); });
      putAt(B, sd, lg(st.v), st.T, 0.1);
    });
  }

  // ---------- 2.2 saturation: the boiling point against pressure ----------
  {
    const X = ST.psat;
    const B = graphBoard(root, { at: [X - 4.0, -2.6, 0], x: [0, 150], y: [0, 500], unit: [0.052, 0.0095], grid: [10, 50], ticks: [50, 100] });
    const cg = asm('psat', root, { title: "La curva de saturación", sub: "la presión a la que hierve el agua, a cada temperatura" });
    curve(B, cg, M.psat, 0.01, 150, { r: 0.04, pal: 'red', name: "Presión de saturación" });
    const pg = asm('places', root, { title: "Cuatro lugares para hervir agua", sub: "cuanto menor es la presión, menor es el punto de ebullición" });
    for (const p of M.PLACES) { putAt(B, dot(pg, { r: 0.08, pal: 'ink', name: p.name }), p.T, p.P, 0.06); labels.push(mark(`${p.name}<br>${p.T.toFixed(2)} °C`, () => B.P(p.T, p.P).add(V(...({ 'pressure cooker': [-1.1, 0.4], Denver: [-1.35, 0.3], 'sea level': [1.0, -0.35] }[p.name] || [-1.05, 0.2]), 0)))); }
    const ng = asm('boilNow', root, { title: "Una presión y su punto de ebullición", sub: "fija la presión y la temperatura se sigue de ella" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "Estado de saturación" });
    const h = rod(ng, { r: 0.014, pal: 'ink', tone: 'lo', name: "Nivel de presión" }), v = rod(ng, { r: 0.014, pal: 'ink', tone: 'lo', name: "Punto de ebullición" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "<i>P</i> (kPa)", skipY: [500] }),
      live(() => B.P(M.tsat(M.psatNow(cur)), M.psatNow(cur)).add(V(-1.9, 0.75, 0)), () => `${M.psatNow(cur).toFixed(0)} kPa → ${M.tsat(M.psatNow(cur)).toFixed(1)} °C`, "vec red"),
      mark('liquid', () => B.P(40, 300)), mark('vapor', () => B.P(138, 30)));
    ups.push(s => {
      const P = M.psatNow(s.c), T = M.tsat(P);
      putAt(B, sd, T, P, 0.1); setRod(h, B.P(0, P, 0.04), B.P(T, P, 0.04)); setRod(v, B.P(T, 0, 0.04), B.P(T, P, 0.04));
    });
  }

  // ---------- 2.3 the T-v diagram: three isobars across the dome ----------
  {
    const X = ST.dome;
    const B = graphBoard(root, { at: [X + 0.6, -2.9, 0], x: [-3.3, 2.4], y: [0, 450], unit: [1.45, 0.0118], grid: [0.5, 50], ticks: [1, 100] });
    const dg = asm('dome2', root, { title: "La campana de vapor", sub: "dentro de ella coexisten líquido y vapor" });
    dome(B, dg, M.SAT, M.CRIT, { dot, putAt });
    const bg = asm('isobars', root, { title: "Tres isobaras", sub: "mayor presión: un tramo plano más alto y más corto" });
    M.ISOBARS.forEach((b, i) => {
      polyTube(bg, Array.from({ length: 151 }, (_, k) => { const [v, T] = M.isobarAt(i, k / 150); return B.P(lg(v), T, 0.025); }), { r: 0.025, pal: 'dark', tone: 'mid', name: `Isobara de ${b.name}` });
      const [v, T] = M.isobarAt(i, 1); labels.push(mark(b.name, () => B.P(lg(v), T).add(V(0.5, 0.1, 0))));
    });
    const ng = asm('tour', root, { title: "Un estado que avanza por una isobara", sub: "líquido, luego mezcla, luego vapor" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "El estado ahora" });
    labels.push(...[-3, -2, -1, 0, 1, 2].map(e => mark(`10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`, () => B.P(e, 0).add(V(0, -0.3, 0)), 'tick')),
      ...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>T</i> (°C)", skipY: [450], xTicks: false }),
      mark("líquido<br>comprimido", () => B.P(-3.05, 260).add(V(-0.9, 0, 0))), mark("mezcla<br>saturada", () => B.P(-1.4, 150)), mark("vapor<br>sobrecalentado", () => B.P(0.9, 330)),
      mark(`punto crítico<br>${M.CRIT.T} °C, ${(M.CRIT.P / 1000).toFixed(3)} MPa`, () => B.P(lg(M.CRIT.v), M.CRIT.T).add(V(0.3, 0.55, 0))));
    ups.push(s => { const [v, T] = M.isobarAt(M.domeIsobar(s.c), M.domeU(s.c)); putAt(B, sd, lg(v), T, 0.1); });
  }

  // ---------- 2.4 quality: a rigid tank of saturated water at 200 kPa, and the lever ----------
  {
    const X = ST.quality, tx = X - 5.4, y0 = -2.4, W = 2.6, H = 3.6, D = 2.0;
    const tg = asm('tank', root, { title: "Agua saturada a 200 kPa", sub: `líquido y vapor juntos a ${M.Q2.T} °C` });
    part(tg, box(W, H, D, 0.05), { tone: 'lo', name: "Tanque rígido", mat: glassMat(0.18), pos: [tx, y0 + H / 2, 0] });
    const liq = part(tg, new THREE.BoxGeometry(W - 0.1, 1, D - 0.1), { tone: 'faint', name: "Líquido saturado", mat: shadeMat('blue', { opacity: 0.35 }) }); liq.userData.home = null; liq.userData.noEdge = true;
    const vap = swarm(tg, atomGeo, M.QUAL_GAS.length, { name: "Vapor saturado", o: [tx, y0 + H / 2, 0], r: 2.5 });
    // the masses: liquid and vapor, k world units per kg of the 1 kg shown
    const mg = asm('masses', root, { title: "Líquido y vapor en masa", sub: "la calidad x es la parte del vapor" });
    const setM = energyBars(mg, [X - 2.2, X - 1.1], y0, { k: 3.2, pals: ['blue', 'dark'], names: ["Masa de líquido", "Masa de vapor"] });
    // the lever: v on a linear line from vf to vg
    const L0 = X + 0.4, L1 = X + 6.4, LY = 0.6;
    const lv = asm('lever', root, { title: "La regla de la palanca", sub: "v queda a una fracción x del camino de vf a vg" });
    setRod(rod(lv, { r: 0.03, pal: 'ink', tone: 'mid', name: "De vf a vg" }), V(L0, LY, 0), V(L1, LY, 0));
    for (const x of [L0, L1]) setRod(rod(lv, { r: 0.02, pal: 'ink', tone: 'mid', name: "Extremo" }), V(x, LY - 0.25, 0), V(x, LY + 0.25, 0));
    const seg = rod(lv, { r: 0.06, pal: 'red', name: 'x(vg − vf)' }), sd = dot(lv, { r: 0.13, pal: 'red', name: "La v de la mezcla" });
    labels.push(mark(`<i>v</i><sub>f</sub> = ${M.Q2.vf}`, () => V(L0, LY - 0.6, 0)), mark(`<i>v</i><sub>g</sub> = ${M.Q2.vg}`, () => V(L1, LY - 0.6, 0)),
      live(() => V(L0 + (L1 - L0) * M.qualX(cur), LY + 0.6, 0), () => `<i>x</i> = ${M.qualX(cur).toFixed(2)} · <i>v</i> = ${M.mix(M.qualX(cur), M.Q2.vf, M.Q2.vg - M.Q2.vf).toFixed(4)}`, "vec red"),
      mark("<i>m</i><sub>f</sub>", () => V(X - 2.2, y0 - 0.4, 0.5), "vec blue"), mark("<i>m</i><sub>g</sub>", () => V(X - 1.1, y0 - 0.4, 0.5), "vec grey"),
      mark('m³/kg', () => V((L0 + L1) / 2, LY - 0.6, 0), 'tick'));
    ups.push(s => {
      const x = M.qualX(s.c), v = M.mix(x, M.Q2.vf, M.Q2.vg - M.Q2.vf);
      // the liquid's true share of the volume is tiny ((1 − x)vf/v, about 1% at x = 0.1); drawn at least as a film
      const lh = Math.max((1 - x) * M.Q2.vf / v * H, 0.06);
      liq.scale.y = lh; liq.position.set(tx, y0 + lh / 2, 0);
      const nv = Math.round(M.QUAL_GAS.length * x), laps = s.c / M.QUAL.run * 3;
      vap.begin(); M.QUAL_GAS.forEach((g, i) => { if (i >= nv) return; M.gasAt(g, laps, g3); vap.put(tx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + lh + 0.15 + g3[1] * (H - lh - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); vap.end();
      setM([1 - x, x]);
      setRod(seg, V(L0, LY, 0.02), V(L0 + (L1 - L0) * x, LY, 0.02)); sd.position.set(L0 + (L1 - L0) * x, LY, 0.05);
    });
  }

  // ---------- 2.5 how ideal is steam? Z = Pv/(RT) at 400 °C ----------
  {
    const X = ST.z;
    const B = graphBoard(root, { at: [X - 4.2, -2.6, 0], x: [0, 30], y: [0, 1.1], unit: [0.27, 4.2], grid: [2, 0.1], ticks: [10, 0.2] });
    const zg = asm('zcurve', root, { title: "Vapor a 400 °C", sub: "Z = Pv/(RT): 1 para un gas ideal" });
    curve(B, zg, M.zAt, 0.1, 30, { r: 0.04, pal: 'red', name: "Z a 400 °C" });
    for (const [P, Z] of M.Z400) putAt(B, dot(zg, { r: 0.075, pal: 'ink', name: `Z a ${P} MPa` }), P, Z, 0.06);
    const ig = asm('ideal', root, { title: "El gas ideal", sub: "Pv = RT exactamente: Z = 1" });
    dashes(ig, B.P(0, 1, 0.02), B.P(30, 1, 0.02), 40);
    const ng = asm('zNow', root, { title: "Una presión y su Z", sub: "qué tanto se aparta la ley del gas ideal" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "Z ahora" });
    labels.push(...B.tickLabels({ xName: "<i>P</i> (MPa)", yName: "<i>Z</i>", skipY: [1.1] }),
      mark("gas ideal, <i>Z</i> = 1", () => B.P(24, 1).add(V(0, 0.3, 0))),
      live(() => B.P(M.zP(cur), M.zAt(M.zP(cur))).add(V(-0.4, -0.45, 0)), () => `<i>Z</i> = ${M.zAt(M.zP(cur)).toFixed(3)}`, "vec red"));
    ups.push(s => { const P = M.zP(s.c); putAt(B, sd, P, M.zAt(P), 0.1); });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
