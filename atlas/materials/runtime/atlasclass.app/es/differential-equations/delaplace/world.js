// The figure: pairs of sheets, a function of t above or beside what the transform makes of it. The definition is an
// area (red) that becomes one height on the curve F(s); a convolution is an area too, swept as the time t moves.
// Colour code: red is the quantity being computed (an area, the solution); blue is the input (the forcing, the step, the
// impulse, the pole an answer can't pass); grey is everything else.
import * as THREE from 'three';
import { curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { board, centers, dashes, coil, path, V } from '../de.js';
import * as M from './model.js';

const S = {
  defT: { at: [-3.6, 0.4, 0], x: [0, 8], y: [0, 1.2], sx: 0.9, sy: 3.4, grid: [0.5, 0.1], ticks: [1, 0.5], names: ['t', "<i>e</i><sup>−<i>st</i></sup><i>f</i>(<i>t</i>)"] },
  defS: { at: [-3.6, -4.4, 0], x: [0, 3.2], y: [0, 4], sx: 2.25, sy: 0.8, grid: [0.25, 0.5], ticks: [0.5, 1], names: ['s', "<i>F</i>(<i>s</i>)"] },
  ivp: { at: [12, -3.3, 0], x: [0, 2], y: [0, 20], sx: 3.5, sy: 0.33, grid: [0.25, 2], ticks: [0.5, 5], names: ['t', 'y'] },
  step: { at: [25, -2.6, 0], x: [0, 10], y: [-0.2, 1.2], sx: 0.75, sy: 4.5, grid: [0.5, 0.1], ticks: [1, 0.5], names: ['t', 'y'] },
  impulse: { at: [40, -1.6, 0], x: [0, 10], y: [-0.15, 0.4], sx: 0.75, sy: 11, grid: [0.5, 0.05], ticks: [1, 0.1], names: ['t', 'y'] },
  convTau: { at: [53, 0.5, 0], x: [0, 10], y: [-0.2, 1.2], sx: 0.75, sy: 2.6, grid: [0.5, 0.1], ticks: [1, 0.5], names: ['τ', ''] },
  convY: { at: [53, -3.8, 0], x: [0, 10], y: [-0.1, 0.7], sx: 0.75, sy: 4.5, grid: [0.5, 0.1], ticks: [1, 0.2], names: ['t', 'y'] },
};
export const CENTER = centers(S);
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);
// a pulse u_a − u_b of height 1 as a path of corners
const pulse = (a, b, x1) => [[0, 0], [a, 0], [a, 1], [b, 1], [b, 0], [x1, 0]];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const live = (html, at, text, cls = 'mark') => labels.push({ cls, html, at, text });

  // ---------- opener and 5.1 · the area under e^(−st)f(t) is F(s) ----------
  const bt = B.defT, bs = B.defS;
  const dI = asm('integrand', root, { title: "e^(−st) e^(t/2)", sub: "la función ponderada, para esta s" });
  const dCurve = liveCurve(bt, dI, { pal: 'ink', r: 0.035 });
  const dA = asm('area', root, { title: "El área", sub: "∫₀^∞ e^(−st)f(t) dt = F(s)" });
  const dReg = region(bt, dA, { pal: 'red', opacity: 0.32 });
  const dF = asm('transform', root, { title: 'F(s) = 1/(s − ½)', sub: "un área para cada s" });
  curve(bs, dF, M.Fdef, 0.75, 3.2, { name: 'F(s)' });
  const dP = asm('pole', root, { title: "s = ½", sub: "debajo de ella el área es infinita" });
  dashes(bs, dP, [M.A1, 0], [M.A1, 4], { n: 14, pal: 'blue', tone: 'mid' });
  const dN = asm('sNow', root, { title: "Esta s", sub: "el área de arriba, como altura" });
  const sDot = dot(dN, { pal: 'red' }), sDrop = rod(dN, { pal: 'red', r: 0.016 });
  live('', () => bt.P(5.5, 1.0), () => `<i>s</i> = ${fmt(sNow)}<br>área = ${fmt(M.Fdef(sNow))}`);
  let sNow = 2;

  // ---------- 5.2 · the IVP, solved by partial fractions ----------
  const bi = B.ivp;
  const iA = asm('ivpA', root, { title: "⅓e^(2t)", sub: "del polo s = 2" });
  curve(bi, iA, t => Math.exp(2 * t) / 3, 0, 2, { pal: 'blue', r: 0.03 });
  const iB = asm('ivpB', root, { title: "⅔e^(−t)", sub: "del polo s = −1" });
  curve(bi, iB, t => 2 / 3 * Math.exp(-t), 0, 2, { pal: 'dark', r: 0.03 });
  const iS = asm('ivpSol', root, { title: "y = ⅓e^(2t) + ⅔e^(−t)", sub: "la transformada inversa de Y(s)" });
  curve(bi, iS, M.yivp, 0, 2, { pal: 'red', r: 0.042 });
  const iN = asm('ivpNow', root, { title: "Los dos términos", sub: "apilados en el t móvil" });
  const iDot = dot(iN, { pal: 'red' }), iBar1 = rod(iN, { pal: 'dark', r: 0.035 }), iBar2 = rod(iN, { pal: 'blue', r: 0.035 });

  // ---------- 5.3 · switched on, switched off ----------
  const bp = B.step;
  const pG = asm('pulse', root, { title: "u₁(t) − u₄(t)", sub: "encendido en t = 1, apagado en t = 4" });
  path(bp, pG, pulse(M.ON, M.OFF, 10), { pal: 'blue', r: 0.03 });
  const pY = asm('stepSol', root, { title: 'y(t)', sub: "u₁(1 − e^(−(t−1))) − u₄(1 − e^(−(t−4)))" });
  curve(bp, pY, M.ystep, 0, 10, { pal: 'dark', tone: 'mid', r: 0.024, n: 400 });
  const pL = asm('stepNow', root, { title: "La respuesta hasta ahora", sub: "sube mientras está encendido, decae después" });
  const pCurve = liveCurve(bp, pL, { r: 0.042, n: 300 }), pDot = dot(pL, { pal: 'red' });
  mark('on', () => bp.P(M.ON, 1).add(V(-0.2, 0.3, 0)));
  mark('off', () => bp.P(M.OFF, 1).add(V(-0.2, 0.3, 0)));

  // ---------- 5.4 · the kick ----------
  const bk = B.impulse, HX = bk.P(0, 0).x - 2.0, TOP = bk.P(0, 0.4).y + 1.4;
  const kM = asm('kicked', root, { title: "La masa", sub: "en reposo hasta que recibe el golpe en t = π" });
  part(kM, box(1.2, 0.12, 0.8, 0.02), { tone: 'mid', pal: 'board', name: "Apoyo", pos: [HX, TOP + 0.06, 0] });
  const blk = part(kM, box(0.6, 0.6, 0.6, 0.04), { tone: 'hi', pal: 'red', name: "Masa" }); blk.userData.home = null;
  const sp = coil(kM, { coils: 10, R: 0.15, wire: 0.02 });
  const kD = asm('delta', root, { title: "δ(t − π)", sub: "un golpe de impulso total 1, todo de una vez" });
  setArrow(arrow(kD, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "Impulso" }), bk.P(M.TI, 0, 0.05), V(0, 2.2, 0));
  const hitA = arrow(kD, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: "Golpe" });
  const kY = asm('impSol', root, { title: "y = u_π(t) e^(−(t−π)) sin(t − π)", sub: "nada, y luego una oscilación amortiguada" });
  const kCurve = liveCurve(bk, kY, { r: 0.042, n: 300 }), kDot = dot(kY, { pal: 'red' }), kGuide = rod(kY, { pal: 'dark', r: 0.012, name: "Nivel" });
  mark("δ(<i>t</i> − π)", () => bk.P(M.TI, 0).add(V(0.15, 2.45, 0)));

  // ---------- 5.5 · convolution ----------
  const bc = B.convTau, by = B.convY;
  const cG = asm('input', root, { title: "g(τ) = u₁ − u₄", sub: "la entrada, en τ" });
  path(bc, cG, pulse(M.ON, M.OFF, 10), { pal: 'blue', r: 0.03 });
  const cH = asm('flipped', root, { title: 'h(t − τ)', sub: "la respuesta al impulso, invertida y deslizada hasta t" });
  const hCurve = liveCurve(bc, cH, { pal: 'dark', r: 0.03, n: 300 });
  const cP = asm('product', root, { title: 'h(t − τ) g(τ)', sub: "su área es y(t)" });
  const cReg = region(bc, cP, { pal: 'red', opacity: 0.35, n: 200 });
  const cY = asm('convSol', root, { title: "y = (h ∗ g)(t)", sub: "la respuesta al pulso" });
  curve(by, cY, M.conv, 0, 10, { name: 'y(t)', n: 300 });
  const cN = asm('convNow', root, { title: "Este t", sub: "el área de arriba, como altura" });
  const cDot = dot(cN, { pal: 'red' }), cDrop = rod(cN, { pal: 'red', r: 0.016 }), cMark = rod(cN, { pal: 'red', r: 0.016 });
  live('', () => bc.P(7.2, 1.05), () => `<i>t</i> = ${fmt(tNow)}`);
  let tNow = 3;

  return {
    labels,
    update(s) {
      // definition
      sNow = M.defS(M.clk(s, 'def'));
      const g = M.integrand(sNow);
      dCurve.set(g, 0, M.DEF_T); dReg.set(() => 0, g, 0, M.DEF_T);
      putAt(bs, sDot, sNow, M.Fdef(sNow), 0.09); setRod(sDrop, bs.P(sNow, 0, 0.05), bs.P(sNow, M.Fdef(sNow), 0.05));
      // IVP
      const ti = M.grow(M.clk(s, 'ivp'), M.IVP_T), a = 2 / 3 * Math.exp(-ti), b = Math.exp(2 * ti) / 3;
      putAt(bi, iDot, ti, a + b, 0.09); setRod(iBar1, bi.P(ti - 0.012, 0, 0.06), bi.P(ti - 0.012, a, 0.06)); setRod(iBar2, bi.P(ti + 0.012, a, 0.06), bi.P(ti + 0.012, a + b, 0.06));
      // step
      const tp = M.grow(M.clk(s, 'step'), M.STEP_T);
      pCurve.visible = tp > 0.05; if (pCurve.visible) pCurve.set(M.ystep, 0, tp); putAt(bp, pDot, tp, M.ystep(tp), 0.09);
      // impulse
      const tk = M.grow(M.clk(s, 'impulse'), M.IMP_T), yk = M.yimp(tk), cy = bk.P(0, yk).y;
      blk.position.set(HX, cy, 0); sp.set(V(HX, TOP, 0), V(HX, cy + 0.3, 0));
      setArrow(hitA, V(HX, cy - 1.3, 0.4), V(0, Math.abs(tk - M.TI) < 0.35 ? 0.9 : 0, 0));
      kCurve.visible = tk > 0.05; if (kCurve.visible) kCurve.set(M.yimp, 0, tk); putAt(bk, kDot, tk, yk, 0.09);
      setRod(kGuide, V(HX + 0.35, cy, 0.03), bk.P(tk, yk, 0.03));
      // convolution
      tNow = M.convT(M.clk(s, 'conv'));
      const hf = tau => M.h(tNow - tau);
      hCurve.set(hf, 0, 10); cReg.set(() => 0, tau => hf(tau) * M.gconv(tau), 0, 10);
      putAt(by, cDot, tNow, M.conv(tNow), 0.09); setRod(cDrop, by.P(tNow, 0, 0.05), by.P(tNow, M.conv(tNow), 0.05));
      setRod(cMark, bc.P(tNow, -0.2, 0.05), bc.P(tNow, 1.2, 0.05));
    },
  };
}
