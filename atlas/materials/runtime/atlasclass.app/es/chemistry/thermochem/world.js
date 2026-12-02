// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Apparatus (beakers, a coffee-cup calorimeter, thermometers) are paper solids; plots are graph paper from the kit;
// particles and molecules are balls from the molecules kit. Colour code: red is energy leaving a system (heat out,
// the curve being drawn, ΔH), blue is energy coming in (heat in, bonds broken) or a second actor.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { atom, molecule, domains } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { exo: 0, diag: 26, equil: 52, cal: 78, phase: 104, rxn: 132, bond: 158, form: 186, hess: 212 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };   // 0…1…0, period 2
const glassMat = (opacity = 0.22) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
const ball = new THREE.SphereGeometry(1, 18, 12);
// a small sphere placed by hand each frame (never by the explode springs)
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a translucent fill that is seen but draws no ink edges (water in a vessel)
const fill = (parent, geo, pos, name, opacity = 0.16) => { const m = part(parent, geo, { tone: 'faint', name, mat: shadeMat('blue', { opacity }), pos }); m.userData.noEdge = true; return m; };
// dashed level line between two world points
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a thermometer standing at (x, y0, z): returns set(T) that raises its red column, for T in [lo, hi]
function thermometer(g, x, y0, z, len, lo, hi, name = "Termómetro") {
  part(g, cyl(0.075, len, 16), { tone: 'lo', name, mat: glassMat(0.35), pos: [x, y0 + len / 2, z] });
  part(g, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  const col = part(g, cyl(0.04, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  col.userData.home = null;
  return T => { col.scale.y = 0.1 + (len - 0.35) * M.clamp01((T - lo) / (hi - lo)); };
}
// a beaker: open glass wall, glass floor, and water to height fh
function beaker(g, x, y, r, h, fh, name = "Vaso de precipitados") {
  part(g, new THREE.CylinderGeometry(r, r * 0.97, h, 40, 1, true), { tone: 'lo', name, mat: glassMat(), pos: [x, y + h / 2, 0] });
  part(g, cyl(r * 0.97, 0.05, 40), { tone: 'lo', name, mat: glassMat(), pos: [x, y + 0.025, 0] });
  fill(g, cyl(r * 0.94, fh, 40), [x, y + 0.05 + fh / 2, 0], name);
}
// bonds drawn between moving atoms: [[a, b, order], …] → set(i, visible) after the atoms have moved
function bondSet(parent, list, name = "Enlace") {
  const rods = list.map(([, , order = 1]) => Array.from({ length: order }, () => rod(parent, { r: 0.05, pal: 'dark', tone: 'lo', name })));
  const d = V(), s = V(), Z = V(0, 0, 1), A = V(), B = V();
  return (i, show) => {
    const [a, b] = list[i], rs = rods[i];
    d.subVectors(b.position, a.position); s.crossVectors(Z, d).normalize().multiplyScalar(0.07);
    rs.forEach((m, k) => {
      m.visible = show;
      if (!show) return;
      const o = rs.length === 1 ? 0 : k ? 1 : -1;
      setRod(m, A.copy(a.position).addScaledVector(s, o), B.copy(b.position).addScaledVector(s, o));
    });
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- 6.1 a cold pack and a hot pack dissolving ----------
  {
    const X = ST.exo, Y = -1.6, R = 1.15, Hb = 2.5, FH = 1.9;
    for (const [k, dx, key, title, sub] of [
      ['cold', -2.7, 'coldpack', "Una compresa fría", "Disolución de NH₄NO₃: endotérmica"],
      ['hot', 2.7, 'hotpack', "Una compresa caliente", "Disolución de CaCl₂: exotérmica"]]) {
      const x = X + dx, g = asm(key, root, { title, sub });
      beaker(g, x, Y, R, Hb, FH, "Vaso de precipitados con agua");
      const cube = part(g, box(1, 1, 1, 0.08), { pal: 'paper', tone: 'hi', name: "Cristal de sal" }); cube.userData.home = null;
      const ions = Array.from({ length: 16 }, (_, i) => ({ m: bead(g, i % 2 ? 0.1 : 0.075, i % 2 ? 'dark' : 'base', "Iones disueltos"),
        to: V(x + (rnd(i, dx) - 0.5) * 1.7, Y + 0.25 + rnd(i + 40, dx) * (FH - 0.4), (rnd(i + 80, dx) - 0.5) * 1.5) }));
      const setT = thermometer(g, x + 0.62, Y + 0.3, 0.3, 3.2, 0, 45);
      const pal = k === 'cold' ? 'blue' : 'red';
      const ag = asm(k === 'cold' ? 'heatIn' : 'heatOut', root, k === 'cold' ? { title: "Entra calor", sub: "de los alrededores hacia el sistema" } : { title: "Sale calor", sub: "del sistema hacia los alrededores" });
      const angs = (k === 'cold' ? [115, 155, 195, 235] : [65, 25, -15, -55]).map(a => a * Math.PI / 180);
      const arrows = angs.map(() => arrow(ag, pal, { r: 0.045, head: 0.22, headR: 0.12, name: k === 'cold' ? "Calor absorbido" : "Calor liberado" }));
      labels.push(mark(k === 'cold' ? 'endothermic' : 'exothermic', () => V(x - 1.0, Y + Hb + 1.9, 0), 'board'),
        mark(M.SALTS[k].html, () => V(x, Y - 0.35, 0.8)),
        live(() => V(x + 0.62, Y + 3.85, 0.3), () => `${M.packT(k, cur).toFixed(1)} °C`));
      ups.push(s => {
        const u = M.packU(s.c), side = 0.62 * Math.cbrt(Math.max(1 - u, 0));
        cube.visible = side > 0.02; cube.scale.setScalar(Math.max(side, 1e-3)); cube.position.set(x - 0.35, Y + 0.06 + side / 2, 0);
        ions.forEach(({ m, to }, i) => {
          const w = M.clamp01(u * 18 - i);
          m.visible = w > 0;
          m.position.set(x - 0.35, Y + 0.3, 0).lerp(to, M.ease(w));
          m.position.x += 0.05 * Math.sin(s.c * 3 + i); m.position.y += 0.05 * Math.cos(s.c * 2.6 + i * 1.7);
        });
        setT(M.packT(k, s.c));
        const rate = M.packU(s.c + 0.1) - M.packU(s.c - 0.1);       // how fast it is dissolving now
        arrows.forEach((a, i) => {
          const c0 = Math.cos(angs[i]), s0 = Math.sin(angs[i]), f = (s.c * 0.9 + i / 4) % 1;
          const r0 = k === 'cold' ? 2.35 - 0.35 * f : 1.45 + 0.35 * f, r1 = k === 'cold' ? r0 - 0.75 : r0 + 0.75;
          tmp.set(x + r0 * c0, -0.5 + r0 * s0, 0); tmp2.set((r1 - r0) * c0, (r1 - r0) * s0, 0);
          setArrow(a, tmp, tmp2);
          a.visible = a.visible && rate > 0.012;
        });
      });
    }
  }
  // ---------- 6.2 energy diagrams: exothermic and endothermic ----------
  {
    const X = ST.diag;
    for (const [k, dx, r, p, top, key, title, sub, from, to, dh] of [
      ['exo', -7.3, 3.4, 0.9, 4.5, 'exoDiag', "Una reacción exotérmica", "productos más bajos que los reactivos: ΔH < 0", "CH<sub>4</sub> + 2 O<sub>2</sub>", "CO<sub>2</sub> + 2 H<sub>2</sub>O", M.DH_COMB],
      ['endo', 2.3, 1.0, 3.3, 4.5, 'endoDiag', "Una reacción endotérmica", "productos más altos que los reactivos: ΔH > 0", "N<sub>2</sub> + O<sub>2</sub>", "2 NO", M.DH_NO]]) {
      const B = graphBoard(root, { at: [X + dx, -2.5, 0], x: [0, 5], y: [0, 5], grid: [0.5, 0.5] });
      const prof = M.profile(r, p, top), fy = x => prof(x / 5);
      let peakX = 0; for (let x = 0; x <= 5; x += 0.01) if (fy(x) > fy(peakX)) peakX = x;
      const g = asm(key, root, { title, sub });
      curve(B, g, fy, 0.05, 4.95, { r: 0.045 });
      const ballM = dot(g, { r: 0.17, pal: 'ink', name: "El sistema en reacción" });
      dashes(root, B.P(0, r, 0.01), B.P(5, r, 0.01)); dashes(root, B.P(3.2, p, 0.01), B.P(5, p, 0.01), 12);
      const hg = asm(k === 'exo' ? 'dHexo' : 'dHendo', root, { title: "ΔH", sub: k === 'exo' ? "hacia abajo: se libera calor" : "hacia arriba: se absorbe calor" });
      setArrow(arrow(hg, 'red', { r: 0.045, head: 0.26, headR: 0.13, name: "ΔH" }), B.P(4.6, r, 0.1), V(0, p - r, 0));
      const eg = asm(k === 'exo' ? 'eaExo' : 'eaEndo', root, { title: "Energía de activación", sub: "el ascenso desde los reactivos hasta la cima de la barrera" });
      setArrow(arrow(eg, 'blue', { r: 0.03, head: 0.2, headR: 0.1, name: "Eₐ" }), B.P(peakX, r, 0.1), V(0, fy(peakX) - r - 0.05, 0));
      labels.push(mark(k === 'exo' ? 'exothermic' : 'endothermic', () => B.P(0, 5.55), 'board'),
        mark("avance de la reacción", () => B.P(2.5, -0.35), 'axis'), mark("<i>H</i>", () => B.P(-0.25, 4.8), 'axis'),
        mark(from, () => B.P(0.9, r + (k === 'exo' ? -0.35 : 0.35))), mark(to, () => B.P(k === 'exo' ? 3.4 : 4.0, p + (k === 'exo' ? -0.35 : 0.5))),
        mark(`Δ<i>H</i> = ${(dh > 0 ? '+' : '−') + Math.abs(dh).toFixed(1)} kJ`, () => k === 'exo' ? B.P(6.1, (r + p) / 2) : B.P(3.75, (r + p) / 2)),
        mark("<i>E</i><sub>a</sub>", () => B.P(peakX, fy(peakX) + 0.4)));
      ups.push(s => {
        const x = 0.05 + 4.9 * M.diagU(s.c), sl = (fy(x + 0.01) - fy(x - 0.01)) / 0.02, n = Math.hypot(1, sl);
        ballM.position.copy(B.P(x - 0.17 * sl / n, fy(x) + 0.17 / n, 0.1));
      });
    }
  }

  // ---------- 6.3 a hot copper block in cold water, toward one temperature ----------
  {
    const X = ST.equil;
    const G = graphBoard(root, { at: [X - 3.4, 0.4, 0], x: [0, 12], y: [0, 100], unit: [0.55, 0.035], grid: [1, 10], ticks: [2, 20] });
    const tg = asm('tgraph', root, { title: "Temperatura contra tiempo", sub: "el cobre baja, el agua sube, ambos hasta T_f" });
    const cuC = liveCurve(G, tg, { pal: 'red', r: 0.035, name: "Cobre" }), wC = liveCurve(G, tg, { pal: 'blue', r: 0.035, name: "Agua" });
    dashes(root, G.P(0, M.T_FINAL, 0.01), G.P(12, M.T_FINAL, 0.01), 30);
    // the copper: a lattice of atoms that vibrate about fixed places
    const cu = asm('copper', root, { title: "Cobre, 50.0 g a 95.0 °C", sub: "sus átomos vibran con más fuerza: mayor energía cinética promedio" });
    part(cu, box(2.0, 2.0, 1.6, 0.03), { tone: 'lo', name: "Bloque de cobre", mat: glassMat(0.18), pos: [X - 2.0, -2.0, 0] });
    const lat = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) lat.push({ m: bead(cu, 0.17, 'red', "Átomos de cobre"), p: V(X - 2.75 + i * 0.5, -2.75 + j * 0.5, -0.5 + k * 0.5) });
    // the water: molecules moving freely in a tank
    const wg = asm('water', root, { title: "Agua, 100.0 g a 22.0 °C", sub: "sus moléculas se aceleran un poco" });
    part(wg, box(3.8, 2.4, 1.6, 0.03), { tone: 'lo', name: "Agua", mat: glassMat(0.18), pos: [X + 1.0, -2.0, 0] });
    fill(wg, new THREE.BoxGeometry(3.7, 2.3, 1.5), [X + 1.0, -2.0, 0], "Agua", 0.08);
    const mols = Array.from({ length: 34 }, (_, i) => ({ m: bead(wg, 0.13, 'blue', "Moléculas de agua"), a: V(rnd(i, 1), rnd(i, 2), rnd(i, 3)), v: V(rnd(i, 4) * 0.5 + 0.3, rnd(i, 5) * 0.5 + 0.3, rnd(i, 6) * 0.4 + 0.2), ph: V() }));
    const fg = asm('flow', root, { title: "Calor", sub: "energía transferida en las colisiones, de lo caliente a lo frío" });
    const packets = Array.from({ length: 8 }, (_, i) => bead(fg, 0.075, 'red', "Energía transferida", 'hi'));
    const big = arrow(fg, 'red', { r: 0.05, head: 0.26, headR: 0.14, name: "Calor del cobre al agua" });
    labels.push(...G.tickLabels({ xName: 'time', yName: "<i>T</i> (°C)", xTicks: false, skipY: [100] }),
      mark("<i>T</i><sub>f</sub>", () => G.P(12, M.T_FINAL).add(V(0.35, 0.18, 0))),
      live(() => V(X - 2.0, -3.35, 0.8), () => `cobre ${M.tCu(cur).toFixed(1)} °C`), live(() => V(X + 1.0, -3.55, 0.8), () => `agua ${M.tW(cur).toFixed(1)} °C`));
    let last = 0;
    ups.push(s => {
      const dt = Math.min(Math.max(s.c - last, 0), 0.1); last = s.c;
      const t = Math.min(M.eqTime(s.c), 12), Tc = M.tCu(s.c), Tw = M.tW(s.c), gap = (Tc - Tw) / (M.EQ.TCu - M.EQ.TW);
      cuC.set(tt => M.T_FINAL + (M.EQ.TCu - M.T_FINAL) * Math.exp(-tt / M.EQ.tau), 0, Math.max(t, 0.02));
      wC.set(tt => M.T_FINAL - (M.T_FINAL - M.EQ.TW) * Math.exp(-tt / M.EQ.tau), 0, Math.max(t, 0.02));
      const amp = 0.015 + 0.11 * M.clamp01((Tc - 20) / 75);
      lat.forEach(({ m, p }, i) => m.position.set(p.x + amp * Math.sin(s.c * 17 + i * 2.1), p.y + amp * Math.sin(s.c * 19 + i * 1.3), p.z + amp * Math.sin(s.c * 23 + i * 0.7)));
      const sp = 0.55 + 0.9 * M.clamp01((Tw - 20) / 75);   // speed tracks the water's own temperature
      mols.forEach(({ m, a, v, ph }) => {
        ph.addScaledVector(v, dt * sp);
        m.position.set(X - 0.75 + 3.5 * tri(a.x * 2 + ph.x), -3.05 + 2.1 * tri(a.y * 2 + ph.y), -0.6 + 1.2 * tri(a.z * 2 + ph.z));
      });
      packets.forEach((m, i) => {
        const f = (s.c * 0.55 + i / 8) % 1;
        m.visible = i / 8 < gap * 1.05;
        m.position.set(X - 1.3 + f * (0.4 + 3.0 * rnd(i, 9)), -2.8 + 1.6 * rnd(i, 10) + 0.2 * Math.sin(f * 6), -0.4 + 0.8 * rnd(i, 11));
      });
      setArrow(big, tmp.set(X - 2.2, -0.45, 0), tmp2.set(0.6 + 1.6 * gap, 0, 0)); big.visible = big.visible && gap > 0.04;
    });
  }

  // ---------- 6.4 a coffee-cup calorimeter: acid and base neutralize, the water warms ----------
  {
    const X = ST.cal, cx = X - 2.8, Y = -2.4, Hc = 2.8;
    const cup = asm('cup', root, { title: "Calorímetro de vaso de café", sub: "dos vasos de unicel encajados y una tapa: escapa poco calor" });
    part(cup, new THREE.CylinderGeometry(1.2, 0.88, Hc, 44, 1, true), { tone: 'mid', name: "Vaso exterior", mat: glassMat(0.32), pos: [cx, Y + Hc / 2, 0] });
    part(cup, new THREE.CylinderGeometry(1.1, 0.8, Hc - 0.1, 44, 1, true), { tone: 'lo', name: "Vaso interior", mat: glassMat(0.2), pos: [cx, Y + Hc / 2 + 0.05, 0] });
    part(cup, cyl(0.88, 0.06, 44), { tone: 'lo', name: "Vaso exterior", mat: glassMat(0.32), pos: [cx, Y + 0.03, 0] });
    part(cup, cyl(1.27, 0.12, 44), { tone: 'mid', name: "Tapa", mat: glassMat(0.5), pos: [cx, Y + Hc + 0.06, 0] });
    const sg = asm('soln', root, { title: "La solución", sub: "100.0 g de agua: lo que calienta el calor" });
    fill(sg, new THREE.CylinderGeometry(0.98, 0.8, 1.95, 44), [cx, Y + 0.1 + 0.975, 0], "Solución", 0.18);
    const pairs = Array.from({ length: 12 }, (_, i) => {
      const at = V(cx + (rnd(i, 21) - 0.5) * 1.3, Y + 0.35 + rnd(i, 22) * 1.4, (rnd(i, 23) - 0.5) * 1.1);
      return { at, h: bead(sg, 0.1, 'red', "H₃O⁺ (del HCl)"), oh: bead(sg, 0.1, 'blue', "OH⁻ (del NaOH)"), w: bead(sg, 0.13, 'paper', "H₂O formada") };
    });
    const st = rod(cup, { r: 0.03, pal: 'dark', tone: 'mid', name: "Agitador" });
    const th = asm('thermo', root, { title: "El termómetro", sub: "mide la temperatura de la disolución" });
    const setT = thermometer(th, cx + 0.45, Y + 0.45, 0.25, 4.2, 20, 31);
    const B = graphBoard(root, { at: [X + 0.4, -2.2 - 20 * 0.4, 0], x: [0, 12], y: [20, 30], unit: [0.42, 0.4], grid: [1, 1], ticks: [2, 2] });
    const tc = asm('tcurve', root, { title: "Temperatura contra tiempo", sub: "plana, y luego un aumento de ΔT mientras ocurre la reacción" });
    const lc = liveCurve(B, tc, { pal: 'red', r: 0.035, name: 'T(t)' }), td = dot(tc, { r: 0.09, pal: 'red', name: "Ahora" });
    const dT = rod(tc, { r: 0.03, pal: 'blue', name: "ΔT" });
    dashes(root, B.P(0, M.CAL.Tf, 0.01), B.P(12, M.CAL.Tf, 0.01), 30);
    labels.push(...B.tickLabels({ xName: 'time', yName: "<i>T</i> (°C)", xTicks: false, skipY: [30] }),
      live(() => V(cx + 0.45, Y + 4.95, 0.25), () => `${M.calT(cur).toFixed(1)} °C`),
      { ...mark('', () => M.calTime(cur) > 8 ? B.P(11.7, (M.CAL.Ti + M.CAL.Tf) / 2).add(V(-1.0, 0, 0)) : null), text: () => `Δ<i>T</i> = ${M.CAL_DT.toFixed(1)} °C` },
      mark("HCl + NaOH", () => V(cx, Y - 0.4, 1.2)));
    ups.push(s => {
      const t = Math.min(M.calTime(s.c), 12), after = M.calTime(s.c) - M.CAL.mix;   // the board's time axis ends at 12
      lc.set(M.calTofT, 0, Math.max(t, 0.02)); putAt(B, td, t, M.calTofT(t), 0.08);
      dT.visible = t > 8; if (dT.visible) setRod(dT, B.P(11.7, M.CAL.Ti, 0.06), B.P(11.7, M.CAL.Tf, 0.06));
      setT(M.calT(s.c));
      const jig = 0.03 + 0.05 * M.clamp01((M.calT(s.c) - 20) / 9);
      pairs.forEach(({ at, h, oh, w }, i) => {
        const go = M.clamp01((after - i * 0.09) / 0.55);             // the OH⁻ poured in falls to its partner
        const met = go >= 1;
        h.visible = !met; oh.visible = after > i * 0.09 && !met; w.visible = met;
        const jx = jig * Math.sin(s.c * 9 + i * 2.3), jy = jig * Math.cos(s.c * 8 + i * 1.9);
        h.position.set(at.x + jx, at.y + jy, at.z);
        w.position.copy(h.position);
        oh.position.set(cx - 0.3, Y + 2.3, 0).lerp(at, M.ease(go));
      });
      const sy = after > 0 ? 0.25 * Math.sin(s.c * 4) : 0;
      setRod(st, tmp.set(cx - 0.45, Y + 0.3 + sy, 0.1), tmp2.set(cx - 0.45, Y + Hc + 0.9 + sy, 0.1));
    });
  }

  // ---------- 6.5 the heating curve: ice to steam, with flat steps while the phase changes ----------
  {
    const X = ST.phase, bx = X - 5.1, by0 = -1.9, BW = 2.6, BH = 3.0;
    const B = graphBoard(root, { at: [X - 3.3, -1.2, 0], x: [0, 160], y: [-20, 120], unit: [0.055, 0.035], grid: [10, 10], ticks: [40, 20] });
    const hc = asm('hcurve', root, { title: "La curva de calentamiento", sub: "50.0 g de agua calentada a ritmo constante" });
    curve(B, hc, M.heatT, 0, M.HEAT_TOTAL, { r: 0.016, pal: 'dark', tone: 'lo', n: 600, name: "Curva completa" });
    const lc = liveCurve(B, hc, { pal: 'red', r: 0.04, n: 300, name: "Calor agregado hasta ahora" }), pd = dot(hc, { r: 0.1, pal: 'red', name: "Ahora" });
    const sm = asm('sample', root, { title: "La muestra", sub: "sólido, luego líquido, luego gas" });
    part(sm, box(BW, BH, 1.6, 0.03), { tone: 'lo', name: "Recipiente", mat: glassMat(0.16), pos: [bx, by0 + BH / 2, 0] });
    const flame = part(sm, new THREE.ConeGeometry(0.32, 0.6, 24), { pal: 'red', tone: 'mid', name: "Fuente de calor", pos: [bx, by0 - 0.4, 0] }); flame.userData.home = null;
    const ps = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
      const n = ps.length;
      ps.push({ m: bead(sm, 0.15, 'blue', "Moléculas de agua"), s: V(bx - 0.42 + i * 0.42, by0 + 0.3 + j * 0.42, -0.42 + k * 0.42),
        l: V(bx + (rnd(n, 31) - 0.5) * 2.1, by0 + 0.2 + rnd(n, 32) * 0.55, (rnd(n, 33) - 0.5) * 1.1), g: V(rnd(n, 34), rnd(n, 35), rnd(n, 36)), v: V(0.5 + rnd(n, 37), 0.5 + rnd(n, 38), 0.4 + rnd(n, 39) * 0.6) });
    }
    // which particle goes first: shuffled, so melting and boiling look scattered
    const order = ps.map((_, i) => i).sort((a, b) => rnd(a, 40) - rnd(b, 40));
    const qMelt = (M.HEAT_AT[1] + M.HEAT_AT[2]) / 2, qBoil = (M.HEAT_AT[3] + M.HEAT_AT[4]) / 2;
    labels.push(...B.tickLabels({ xName: "<i>q</i> (kJ)", yName: "<i>T</i> (°C)", skipY: [120] }),
      mark('melting', () => B.P(qMelt, 0).add(V(-0.3, 0.3, 0))), mark('boiling', () => B.P(qBoil, 100).add(V(0, 0.3, 0))),
      mark('ice', () => B.P(2, -10).add(V(-0.45, 0, 0))), mark('water', () => B.P(29, 50).add(V(-0.55, 0, 0))), mark('steam', () => B.P(154, 110).add(V(0.55, -0.1, 0))),
      live(() => V(bx, by0 + BH + 0.4, 0), () => { const q = M.heatQ(cur); return `${M.heatStage(q)}`; }));
    ups.push(s => {
      const q = M.heatQ(s.c), T = M.heatT(q), mf = M.melted(q) * 27, bf = M.boiled(q) * 27;
      lc.set(M.heatT, 0, Math.max(q, 0.2)); putAt(B, pd, q, T, 0.08);
      flame.scale.set(1, 0.85 + 0.15 * Math.sin(s.c * 13) + 0.1 * Math.sin(s.c * 7.3), 1);
      const amp = 0.02 + 0.03 * M.clamp01((T + 20) / 20);
      order.forEach((idx, r) => {
        const P = ps[idx], wm = M.clamp01(mf - r), wb = M.clamp01(bf - r), i = idx;
        tmp.set(P.s.x + amp * Math.sin(s.c * 15 + i), P.s.y + amp * Math.sin(s.c * 17 + i * 1.7), P.s.z + amp * Math.sin(s.c * 13 + i * 2.9));
        tmp2.set(P.l.x + 0.12 * Math.sin(s.c * 1.3 + i), P.l.y + 0.06 * Math.sin(s.c * 2.1 + i * 2), P.l.z + 0.12 * Math.cos(s.c * 1.1 + i));
        tmp.lerp(tmp2, M.ease(wm));
        tmp2.set(bx - BW / 2 + 0.17 + (BW - 0.34) * tri(P.g.x * 2 + s.c * P.v.x * 0.9), by0 + 0.17 + (BH - 0.34) * tri(P.g.y * 2 + s.c * P.v.y * 0.9), -0.63 + 1.26 * tri(P.g.z * 2 + s.c * P.v.z * 0.9));
        P.m.position.copy(tmp.lerp(tmp2, M.ease(wb)));
      });
    });
  }

  // ---------- 6.6 hydrogen burning, one mole of reaction at a time ----------
  {
    const X = ST.rxn, bx = X - 1.4, R = M.RXN;
    const mg = asm('mix', root, { title: "2 H₂ + O₂ → 2 H₂O", sub: "cada evento: un «mol de reacción» tal como está escrita" });
    part(mg, box(5.6, 3.6, 1.8, 0.04), { tone: 'lo', name: "Recipiente", mat: glassMat(0.14), pos: [bx, 0, 0] });
    const cols = [-1.8, 0, 1.8].map(dx => bx + dx);
    const H = [], O = [], rp = [], pp = [];      // atoms, and each atom's reactant and product positions
    for (let e = 0; e < 3; e++) {
      const x = cols[e];
      for (const [row, kind] of [[1.1, 'H2'], [0, 'O2'], [-1.1, 'H2']]) {
        if (kind === 'H2') for (const dx of [-0.3, 0.3]) { H.push(atom(mg, 'H', [0, 0, 0], { scale: 0.85, name: "Hidrógeno" })); rp.push(['H', V(x + dx, row, 0)]); }
        else for (const dx of [-0.33, 0.33]) { O.push(atom(mg, 'O', [0, 0, 0], { scale: 0.8, name: "Oxígeno" })); rp.push(['O', V(x + dx, row, 0)]); }
      }
    }
    for (const m of [...H, ...O]) m.userData.home = null;
    // reactant/product positions by atom: H atoms 4e…4e+3, O atoms 2e, 2e+1
    const hR = [], oR = [], hP = [], oP = [];
    rp.forEach(([el, p]) => (el === 'H' ? hR : oR).push(p));
    for (let e = 0; e < 3; e++) for (const [k, wy] of [[0, 0.75], [1, -0.75]]) {
      const o = V(cols[e], wy, 0); oP[2 * e + k] = o;
      hP[4 * e + 2 * k] = o.clone().add(V(-0.45, -0.32, 0)); hP[4 * e + 2 * k + 1] = o.clone().add(V(0.45, -0.32, 0));
    }
    const rb = [], pb = [];
    for (let e = 0; e < 3; e++) {
      rb.push([H[4 * e], H[4 * e + 1]], [H[4 * e + 2], H[4 * e + 3]], [O[2 * e], O[2 * e + 1], 2]);
      pb.push([O[2 * e], H[4 * e]], [O[2 * e], H[4 * e + 1]], [O[2 * e + 1], H[4 * e + 2]], [O[2 * e + 1], H[4 * e + 3]]);
    }
    const setR = bondSet(mg, rb), setP = bondSet(mg, pb);
    const flashes = cols.map(x => { const m = part(mg, ball, { tone: 'faint', name: "Energía liberada", mat: shadeMat('red', { opacity: 0.3 }), pos: [x, 0, 0] }); m.userData.noEdge = true; m.userData.home = null; return m; });
    const hb = asm('heatbar', root, { title: "Calor liberado", sub: "571.6 kJ por cada mol de reacción" });
    const bar = part(hb, new THREE.BoxGeometry(1, 1, 1), { pal: 'red', tone: 'hi', name: "Calor liberado, kJ" }); bar.userData.home = null;
    const BY = -1.8, STEP = 1.15, BX = X + 2.4;
    part(hb, box(1.0, 0.06, 1.0, 0.01), { pal: 'base', tone: 'lo', name: "Calor liberado, kJ", pos: [BX, BY - 0.03, 0] });
    const tk = []; for (let e = 1; e <= 3; e++) tk.push(BX - 0.55, BY + e * STEP, 0.01, BX + 0.55, BY + e * STEP, 0.01);
    lines(root, tk, COLOR.axis);
    labels.push(...[1, 2, 3].map(e => ({ cls: 'tick', html: `${(e * -M.DH_H2).toFixed(1)}`, at: () => V(BX + 1.25, BY + e * STEP, 0) })),
      mark("calor liberado (kJ)", () => V(BX, BY - 0.4, 0.6)),
      live(() => V(bx, 2.25, 0), () => `${M.rxnDone(cur).toFixed(2)} mol de reacción`));
    let done = 0;
    ups.push(s => {
      done = M.rxnDone(s.c);
      for (let e = 0; e < 3; e++) {
        const p = M.clamp01(done - e), w = M.ease(p), pull = Math.sin(Math.PI * p) * 0.55, mid = V(cols[e], 0, 0);
        const drift = (i, k) => 0.06 * Math.sin(s.c * (1.1 + 0.2 * k) + i);
        for (let k = 0; k < 4; k++) { const i = 4 * e + k; H[i].position.lerpVectors(hR[i], hP[i], w).lerp(mid, pull); H[i].position.y += drift(e, k); }
        for (let k = 0; k < 2; k++) { const i = 2 * e + k; O[i].position.lerpVectors(oR[i], oP[i], w).lerp(mid, pull); O[i].position.y += drift(e, k); }
        for (let b = 0; b < 3; b++) setR(3 * e + b, p < 0.5);
        for (let b = 0; b < 4; b++) setP(4 * e + b, p >= 0.5);
        const f = flashes[e], fl = M.clamp01((p - 0.4) / 0.5);
        f.visible = fl > 0 && fl < 1; f.scale.setScalar(0.3 + 1.3 * fl); f.material.uniforms.uOpacity.value = 0.35 * (1 - fl);
      }
      bar.visible = done > 0.005; bar.scale.set(0.8, Math.max(done * STEP, 1e-3), 0.8); bar.position.set(BX, BY + done * STEP / 2, 0);
    });
  }

  // ---------- 6.7 bond enthalpies: CH4 + 2 O2 → CO2 + 2 H2O, bond by bond, on an energy ladder ----------
  {
    const X = ST.bond, ox = X - 3.0;
    const ag = asm('atoms', root, { title: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", sub: "cada enlace roto y luego cada enlace formado" });
    const els = ['C', 'H', 'H', 'H', 'H', 'O', 'O', 'O', 'O'];
    const A = els.map(el => { const m = atom(ag, el, [0, 0, 0], { scale: 0.75, name: { C: "Carbono", H: "Hidrógeno", O: "Oxígeno" }[el] }); m.userData.home = null; return m; });
    const P2 = (x, y, z = 0) => V(ox + x, y, z);
    const tet = domains(4);
    const Rp = [P2(-1.0, 0.1), ...tet.map(d => P2(-1.0, 0.1).addScaledVector(d, 0.8)), P2(0.75, 1.2), P2(1.5, 1.2), P2(0.75, -1.0), P2(1.5, -1.0)];
    const Sp = [P2(-0.2, 0.3), P2(-1.9, 1.8), P2(-2.0, -1.5), P2(-0.7, -2.0), P2(-0.9, 1.95), P2(0.6, 2.0), P2(2.0, 0.9), P2(0.9, -0.9), P2(2.0, -2.0)];
    const Pp = [P2(-0.6, 1.2), P2(-1.75, -1.5), P2(-0.65, -1.5), P2(0.45, -1.5), P2(1.55, -1.5), P2(-1.4, 1.2), P2(0.2, 1.2), P2(-1.2, -1.1), P2(1.0, -1.1)];
    const brk = [3, 0, 1, 2, 3, 4, 4, 5, 5];          // the step in which each atom is freed
    const mk = [6, 8, 9, 10, 11, 6, 7, 8, 10];        // the step in which each atom joins its product
    const setB = bondSet(ag, [[A[0], A[1]], [A[0], A[2]], [A[0], A[3]], [A[0], A[4]], [A[5], A[6], 2], [A[7], A[8], 2],
      [A[0], A[5], 2], [A[0], A[6], 2], [A[7], A[1]], [A[7], A[2]], [A[8], A[3]], [A[8], A[4]]]);
    const B = graphBoard(root, { at: [X + 0.4, -0.5, 0], x: [0, 13], y: [-1000, 2800], unit: [0.4, 0.0014], grid: [1, 200], ticks: [1, 1000] });
    const lg = asm('ladder', root, { title: "La escalera de energía", sub: "sube con cada enlace roto y baja con cada enlace formado" });
    const lc = liveCurve(B, lg, { pal: 'ink', r: 0.035, n: 300, name: "Entalpía" }), ld = dot(lg, { r: 0.11, pal: 'blue', name: "Ahora" });
    dashes(root, B.P(0, 0, 0.01), B.P(13, 0, 0.01), 30);
    const dg = asm('dHbond', root, { title: "ΔH de la reacción", sub: "enlaces rotos − enlaces formados" });
    const dh = arrow(dg, 'red', { r: 0.05, head: 0.26, headR: 0.14, name: "ΔH" });
    labels.push(...B.tickLabels({ xName: 'step', yName: "<i>H</i> (kJ)", xTicks: false }),
      mark("CH<sub>4</sub> + 2 O<sub>2</sub>", () => B.P(0.2, 0).add(V(1.1, -0.3, 0))),
      mark("átomos libres", () => B.P(6, M.BE_IN).add(V(0, 0.25, 0))),
      mark("CO<sub>2</sub> + 2 H<sub>2</sub>O", () => B.P(10.6, M.DH_BOND).add(V(0, -0.3, 0))),
      { ...mark('', () => bs >= 12 ? B.P(12.6, M.DH_BOND / 2).add(V(1.2, 0, 0)) : null), text: () => `Δ<i>H</i> = −${-M.DH_BOND} kJ` },
      live(() => V(ox, -2.45, 0.5), () => { const k = Math.min(Math.floor(bs), 11), [b, e] = M.BSTEPS[k]; return bs === 6 ? "átomos libres" : bs <= 0 || bs >= 12 ? (bs <= 0 ? 'reactants' : 'products') : `${e > 0 ? 'breaking' : 'making'} ${b}: ${e > 0 ? '+' : '−'}${Math.abs(e)} kJ`; }));
    let bs = 0;
    ups.push(s => {
      bs = M.bondStep(s.c);
      A.forEach((m, i) => {
        if (bs < 6) m.position.lerpVectors(Rp[i], Sp[i], M.ease((bs - brk[i]) / 0.9));
        else m.position.lerpVectors(Sp[i], Pp[i], M.ease((bs - mk[i]) / 0.9));
        if (bs < 6) m.position.z += 0.04 * Math.sin(s.c * 5 + i);
      });
      for (let k = 0; k < 6; k++) setB(k, bs < k + 0.85);
      for (let k = 6; k < 12; k++) setB(k, bs > k + 0.7);
      lc.set(M.bondH, 0, Math.max(bs, 0.02)); putAt(B, ld, bs, M.bondH(bs), 0.09);
      setArrow(dh, tmp.copy(B.P(12.6, 0, 0.1)), tmp2.set(0, M.DH_BOND * 0.0014, 0)); dh.visible = dh.visible && bs >= 12;
    });
  }

  // ---------- 6.8 enthalpy of formation: up to the elements, down to the products ----------
  const ladderMol = (parent, kind, x, y, z = 0) => {
    const D = { CH4: { atoms: [['C', 0, 0, 0], ...domains(4).map(d => ['H', d.x * 1.09, d.y * 1.09, d.z * 1.09])], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
      O2: { atoms: [['O', -0.6, 0], ['O', 0.6, 0]], bonds: [[0, 1, 2]] }, H2: { atoms: [['H', -0.37, 0], ['H', 0.37, 0]], bonds: [[0, 1]] },
      CO2: { atoms: [['O', -1.16, 0], ['C', 0, 0], ['O', 1.16, 0]], bonds: [[0, 1, 2], [1, 2, 2]] }, CO: { atoms: [['C', -0.56, 0], ['O', 0.56, 0]], bonds: [[0, 1, 3]] },
      H2O: { atoms: [['O', 0, 0.2], ['H', -0.76, -0.39], ['H', 0.76, -0.39]], bonds: [[0, 1], [0, 2]] }, C: { atoms: [['C', 0, 0]], bonds: [] } }[kind];
    const m = molecule(parent, { ...D, at: [x, y, z], unit: 0.42, stick: true, name: kind });
    return m.group;
  };
  const spinners = [];
  const slab = (g, x, y, w, name) => part(g, box(w, 0.08, 1.4, 0.02), { pal: 'base', tone: 'mid', name, pos: [x, y - 0.04, 0] });
  {
    const X = ST.form, k = 0.0045, yE = 2.3, yR = yE + M.DHF.CH4 * k, yP = yE + (M.DHF.CO2 + 2 * M.DHF.H2Ol) * k;
    const xR = X - 3.9, xE = X, xP = X + 3.9;
    const eg = asm('elements', root, { title: "Los elementos", sub: "en sus estados estándar: H = 0 por definición" });
    slab(eg, xE, yE, 3.4, "Elementos, ΔH°f = 0");
    [['C', -1.45], ['H2', -0.85], ['H2', -0.3], ['O2', 0.4], ['O2', 1.25]].forEach(([m, dx]) => spinners.push(ladderMol(eg, m, xE + dx, yE + 0.3)));
    const rg = asm('reactants', root, { title: "CH₄ + 2 O₂", sub: `ΔH°f del CH₄ = ${M.DHF.CH4} kJ/mol; el O₂ es un elemento` });
    slab(rg, xR, yR, 2.8, "Reactivos");
    [['CH4', -0.8], ['O2', 0.25], ['O2', 1.0]].forEach(([m, dx]) => spinners.push(ladderMol(rg, m, xR + dx, yR + 0.42)));
    const pg = asm('products', root, { title: "CO₂ + 2 H₂O(l)", sub: `ΔH°f: ${M.DHF.CO2} y ${M.DHF.H2Ol} kJ/mol` });
    slab(pg, xP, yP, 2.8, "Productos");
    [['CO2', -0.65], ['H2O', 0.45], ['H2O', 1.1]].forEach(([m, dx]) => spinners.push(ladderMol(pg, m, xP + dx, yP + 0.35)));
    const fg = asm('formPath', root, { title: "El camino a través de los elementos", sub: "descomponer los reactivos y luego formar los productos" });
    const up = arrow(fg, 'blue', { r: 0.045, head: 0.16, headR: 0.11, name: "Reactivos → elementos" });
    const dn = arrow(fg, 'blue', { r: 0.045, head: 0.26, headR: 0.13, name: "Elementos → productos" });
    const hg = asm('dHform', root, { title: "ΔH° de la reacción", sub: "Σ ΔH°f(productos) − Σ ΔH°f(reactivos)" });
    const dh = arrow(hg, 'red', { r: 0.05, head: 0.28, headR: 0.14, name: "ΔH°rxn" });
    dashes(root, V(xR + 1.4, yR, 0), V(xE - 1.8, yR, 0), 5); dashes(root, V(xE + 2.3, yR, 0), V(X + 6.0, yR, 0), 12); dashes(root, V(xP + 1.4, yP, 0), V(X + 6.0, yP, 0), 6);
    labels.push(mark("<i>H</i> = 0", () => V(xE + 1.1, yE - 0.35, 0.7)),
      mark('C(s) + 2 H<sub>2</sub>(g) + 2 O<sub>2</sub>(g)', () => V(xE, yE + 0.85, 0)),
      mark("CH<sub>4</sub>(g) + 2 O<sub>2</sub>(g)", () => V(xR, yR - 0.35, 0.7)),
      mark("CO<sub>2</sub>(g) + 2 H<sub>2</sub>O(l)", () => V(xP, yP - 0.35, 0.7)),
      mark(`+${-M.DHF.CH4} kJ`, () => V(xE - 2.45, yE + 0.45, 0)),
      mark(`${(M.DHF.CO2 + 2 * M.DHF.H2Ol).toFixed(1).replace('-', '−')} kJ`, () => V(xE + 2.85, 0.2, 0)),
      { ...mark('', () => fu >= 1 ? V(X + 7.45, (yR + yP) / 2, 0) : null), text: () => `Δ<i>H</i>° = ${M.DH_COMB.toFixed(1).replace('-', '−')} kJ` });
    let fu = 0;
    ups.push(s => {
      fu = M.formU(s.c);
      const a = M.clamp01(fu * 2), b = M.clamp01(fu * 2 - 1);
      setArrow(up, tmp.set(xE - 2.1, yR, 0.3), tmp2.set(0, (yE - yR) * Math.max(a, 0.05), 0)); up.visible = up.visible && a > 0;
      setArrow(dn, tmp.set(xE + 2.05, yE, 0.3), tmp2.set(0, (yP - yE) * b, 0)); dn.visible = dn.visible && b > 0;
      setArrow(dh, tmp.set(X + 6.0, yR, 0.3), tmp2.set(0, yP - yR, 0)); dh.visible = dh.visible && fu >= 1;
    });
  }

  // ---------- 6.9 Hess's law: one step or two, the same ΔH ----------
  {
    const X = ST.hess, k = 0.0105, yT = 2.1, yM = yT + M.HESS.co * k, yB = yT + M.HESS.co2 * k;
    const tg = asm('hessTop', root, { title: 'C(s) + O₂(g)', sub: "los elementos: H = 0" });
    slab(tg, X, yT, 6.4, 'C(s) + O₂(g)');
    spinners.push(ladderMol(tg, 'C', X - 0.8, yT + 0.3), ladderMol(tg, 'O2', X + 0.2, yT + 0.3));
    const mg = asm('hessMid', root, { title: 'CO(g) + ½ O₂(g)', sub: "la parada en el camino" });
    slab(mg, X + 1.9, yM, 2.6, 'CO(g) + ½ O₂(g)');
    spinners.push(ladderMol(mg, 'CO', X + 1.6, yM + 0.3));
    const bg = asm('hessBot', root, { title: "CO₂(g)", sub: `${M.HESS.co2} kJ por debajo de los elementos` });
    slab(bg, X, yB, 6.4, 'CO₂(g)');
    spinners.push(ladderMol(bg, 'CO2', X, yB + 0.3));
    const dg = asm('direct', root, { title: "Un paso", sub: `C + O₂ → CO₂, ΔH = ${M.HESS.co2} kJ` });
    const d1 = arrow(dg, 'red', { r: 0.05, head: 0.28, headR: 0.14, name: "C + O₂ → CO₂" }), dd = dot(dg, { r: 0.12, pal: 'red', name: "El sistema" });
    const sg = asm('twostep', root, { title: "Dos pasos", sub: "a través del CO: los valores de ΔH se suman" });
    const s1 = arrow(sg, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "C + ½O₂ → CO" }), s2 = arrow(sg, 'blue', { r: 0.05, head: 0.28, headR: 0.14, name: "CO + ½O₂ → CO₂" });
    const sd = dot(sg, { r: 0.12, pal: 'blue', name: "El sistema" });
    const fx = n => n.toFixed(1).replace('-', '−');
    labels.push(mark('C(s) + O<sub>2</sub>(g)', () => V(X - 2.2, yT + 0.3, 0.6)), mark('CO(g) + ½ O<sub>2</sub>(g)', () => V(X + 1.9, yM - 0.35, 0.7)), mark("CO<sub>2</sub>(g)", () => V(X - 1.5, yB + 0.3, 0.6)),
      mark(`${fx(M.HESS.co2)} kJ`, () => V(X - 4.35, (yT + yB) / 2, 0)),
      mark(`${fx(M.HESS.co)} kJ`, () => V(X + 4.95, (yT + yM) / 2, 0)), mark(`${fx(M.HESS_2)} kJ`, () => V(X + 4.95, (yM + yB) / 2, 0)));
    ups.push(s => {
      const t = M.hessU(s.c), a = M.ease((t - 0.5) / 3), b1 = M.ease((t - 4) / 2), b2 = M.ease((t - 6.2) / 2.6);
      setArrow(d1, tmp.set(X - 3.6, yT, 0.3), tmp2.set(0, (yB - yT) * Math.max(a, 0.02), 0)); d1.visible = d1.visible && a > 0;
      dd.position.set(X - 3.6, yT + (yB - yT) * a, 0.3);
      setArrow(s1, tmp.set(X + 3.6, yT, 0.3), tmp2.set(0, (yM - yT) * Math.max(b1, 0.02), 0)); s1.visible = s1.visible && b1 > 0;
      setArrow(s2, tmp.set(X + 3.6, yM, 0.3), tmp2.set(0, (yB - yM) * Math.max(b2, 0.02), 0)); s2.visible = s2.visible && b2 > 0;
      sd.position.set(X + 3.6, b2 > 0 ? yM + (yB - yM) * b2 : yT + (yM - yT) * b1, 0.3);
    });
  }
  ups.push(s => spinners.forEach((g, i) => { g.rotation.y = 0.5 * Math.sin(s.c * 0.5 + i); }));

  return { labels, update: s => { for (const f of ups) f(s); } };
}
