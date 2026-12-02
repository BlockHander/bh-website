// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A complex wave function is drawn as a helix: real part up, imaginary part toward the reader, so its phase can be seen
// turning. Colour code: red is ψ and the probability it gives (|ψ|², the shaded probability, the histogram's mean);
// blue is the second thing set beside it (the faster wave, the real-valued ψ under its square, the spread, ⟨x⟩).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, bars, V } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { mark, live, helix, fx } from '../waves.js';
import * as M from './model.js';

export const ST = { plane: 0, born: 30, expect: 60, slosh: 90 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  // the walls of a well of width 1 on board B: two paper slabs standing on the axis
  const walls = (B, g, y0, y1) => [0, 1].forEach(x => part(g, box(0.18, (y1 - y0) * B.uy, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "Pared infinita", pos: [B.P(x, 0).x + (x ? 0.09 : -0.09), B.P(0, (y0 + y1) / 2).y, 0] }));

  // ---------- 2.3–2.4 plane waves e^(i(kx − ωt)): a helix whose phase turns; twice the k turns four times as fast ----------
  {
    const X = ST.plane;
    const mk = (y, k, mult, key, pal, title, sub) => {
      const B = graphBoard(root, { at: [X - 5.2, y, 0], x: [0, 3 * Math.PI], y: [-1.3, 1.3], unit: [1.1, 1.2], grid: [Math.PI / 2, 0.5], ticks: [Math.PI, 1], axes: true });
      const g = asm(key, root, { title, sub });
      const h = helix(B, g, { n: 300, r: 0.035, pal, name: title, sz: 1.1, lift: 1.25 });
      setRod(rod(root, { r: 0.012, pal: 'dark', tone: 'lo', name: "El eje x de la hélice" }), B.P(0, 0, 1.25), B.P(3 * Math.PI, 0, 1.25));
      const ph = arrow(g, pal, { r: 0.03, head: 0.18, headR: 0.09, name: "ψ en x = 0, como una flecha en el plano complejo" });
      return { B, h, ph, k, mult };
    };
    const A = mk(1.7, M.PLANE.k, 1, 'wave1', 'red', "Una onda plana", "ψ = e^(i(kx − ωt)): p = ħk, |ψ|² igual en todas partes");
    const Bw = mk(-2.6, 2 * M.PLANE.k, 4, 'wave2', 'blue', "El doble del número de onda", "el doble de momento: ω = ħk²/2m la hace girar cuatro veces más rápido");
    const mg = asm('modsq', root, { title: "|ψ|²", sub: "una onda plana es igualmente probable de encontrarse en cualquier lugar" });
    for (const W of [A, Bw]) curve(W.B, mg, () => 1, 0, 3 * Math.PI, { r: 0.016, pal: 'dark', tone: 'lo', name: "|ψ|² = 1" });
    labels.push(...A.B.tickLabels({ xName: 'x', yName: "Re ψ", xTicks: false }), ...Bw.B.tickLabels({ xName: 'x', yName: "Re ψ", xTicks: false }),
      mark("|ψ|<sup>2</sup> = 1", () => A.B.P(3 * Math.PI, 1).add(V(0.5, 0.1, 0)), 'tick'),
      mark("<i>k</i>", () => A.B.P(1.5 * Math.PI, 1.55)), { cls: 'vec blue', html: "2<i>k</i>: ω × 4", at: () => Bw.B.P(1.5 * Math.PI, 1.55) },
      mark("Im ψ: hacia ti", () => A.B.P(0, -1.6).add(V(0.4, 0, 0)), 'tick'));
    ups.push(s => {
      for (const W of [A, Bw]) {
        const ph = M.planePh(s.c, W.mult);
        W.h.set(x => [Math.cos(W.k * x + ph), Math.sin(W.k * x + ph)], 0, 3 * Math.PI);
        setArrow(W.ph, W.B.P(0, 0, 1.25), tmp.set(0, Math.cos(ph) * 1.2, Math.sin(ph) * 1.1));
      }
    });
  }

  // ---------- 2.1 Born's rule: the shaded area under |ψ|² is the probability of finding it there ----------
  {
    const X = ST.born, B = graphBoard(root, { at: [X - 4.0, -2.4, 0], x: [0, 1], y: [-0.6, 2.2], unit: [8, 2.0], grid: [0.125, 0.25], ticks: [0.25, 1] });
    const wg = asm('walls', root, { title: "Las paredes", sub: "un pozo infinito: ψ = 0 en x = 0 y en x = L" });
    walls(B, wg, -0.6, 2.2);
    const pg = asm('psi', root, { title: "La función de onda ψ", sub: "√(2/L) sen(πx/L): su altura no es una probabilidad" });
    curve(B, pg, x => M.wellPhi(1, x, 1), 0, 1, { r: 0.03, pal: 'blue', name: "ψ(x)" });
    const rg = asm('rho', root, { title: "La densidad de probabilidad", sub: "|ψ|²: probabilidad por unidad de longitud" });
    curve(B, rg, x => M.wellPhi(1, x, 1) ** 2, 0, 1, { r: 0.035, pal: 'red', name: "|ψ(x)|²" });
    const ag = asm('area', root, { title: "Una probabilidad", sub: "el área bajo |ψ|² de a a b" });
    const ar = region(B, ag, { pal: 'red', opacity: 0.22, name: 'P(0 < x < b)' });
    const edge = rod(ag, { r: 0.02, pal: 'red', name: 'b' });
    labels.push(...B.tickLabels({ xName: 'x/L', yName: '' }),
      mark("|ψ|<sup>2</sup>", () => B.P(0.62, 2.05)), { cls: 'vec blue', html: 'ψ', at: () => B.P(0.82, 1.15) },
      live(() => B.P(0.5, -0.4), () => { const b = M.bornB(cur); return `<i>P</i>(0 < <i>x</i> < ${b.toFixed(2)}<i>L</i>) = ${M.wellP(1, b, 1).toFixed(3)}`; }));
    ups.push(s => {
      const b = M.bornB(s.c);
      ar.set(() => 0, x => M.wellPhi(1, x, 1) ** 2, 0.001, b);
      setRod(edge, B.P(b, 0, 0.05), B.P(b, M.wellPhi(1, b, 1) ** 2, 0.05));
    });
  }

  // ---------- 2.2 expectation values: measurements pile up into |ψ|², their average ⟨x⟩ and spread σ ----------
  {
    const X = ST.expect, nb = M.EXP.bins, B = graphBoard(root, { at: [X - 4.0, -2.4, 0], x: [0, 1], y: [0, 2.4], unit: [8, 2.0], grid: [0.125, 0.25], ticks: [0.25, 1] });
    const hg = asm('hist', root, { title: "Mediciones de x", sub: "cada una de una partícula nueva en el mismo estado" });
    const br = bars(B, hg, nb, { pal: 'base', depth: 0.1, opacity: 1 });
    const dg = asm('density', root, { title: "|ψ|²", sub: "a lo que se acerca el histograma" });
    curve(B, dg, x => M.wellPhi(1, x, 1) ** 2, 0, 1, { r: 0.03, pal: 'red', name: "|ψ(x)|²" });
    const mg = asm('mean', root, { title: "El valor esperado ⟨x⟩", sub: "∫ x|ψ|² dx: el promedio de muchas mediciones" });
    const mr = rod(mg, { r: 0.03, pal: 'red', name: "⟨x⟩" });
    const sg = asm('spread', root, { title: "La dispersión σx", sub: "√(⟨x²⟩ − ⟨x⟩²)" });
    const sr = rod(sg, { r: 0.03, pal: 'blue', name: "σx a cada lado de ⟨x⟩" });
    labels.push(...B.tickLabels({ xName: 'x/L', yName: '' }),
      live(() => B.P(0.5, 2.55), () => { const n = M.expN(cur); return `${n} measurements`; }),
      live(() => B.P(0.84, 2.1), () => { const n = M.expN(cur); return n > 1 ? `media ${M.runMean(n).toFixed(3)}<i>L</i>` : ''; }),
      live(() => B.P(0.84, 1.85), () => { const n = M.expN(cur); return n > 1 ? `dispersión ${M.runSigma(n).toFixed(3)}<i>L</i>` : ''; }, 'vec blue'));
    ups.push(s => {
      const n = M.expN(s.c), h = M.hist(n), w = 1 / nb;
      br.set(h.map((c, i) => (n >= 5 ? [i * w + 0.004, (i + 1) * w - 0.004, Math.min(c / (n * w), 2.4)] : null)));
      const m = n > 1 ? M.runMean(n) : 0.5, sd = n > 1 ? M.runSigma(n) : 0;
      setRod(mr, B.P(m, 0, 0.14), B.P(m, 2.2, 0.14)); mr.visible = n > 1;
      setRod(sr, B.P(m - sd, 1.45, 0.14), B.P(m + sd, 1.45, 0.14)); sr.visible = n > 1;
    });
  }

  // ---------- 2.5 a stationary state only turns its phase; a superposition of two sloshes ----------
  {
    const X = ST.slosh;
    const T = graphBoard(root, { at: [X - 4.0, 1.2, 0], x: [0, 1], y: [-1.6, 2.2], unit: [8, 1.0], grid: [0.125, 0.5], ticks: [0.25, 1] });
    const Bt = graphBoard(root, { at: [X - 4.0, -4.6, 0], x: [0, 1], y: [0, 3.6], unit: [8, 1.0], grid: [0.125, 0.5], ticks: [0.25, 1] });
    const sg = asm('stat', root, { title: "Un estado estacionario", sub: "φ₁(x)e^(−iE₁t/ħ): solo gira su fase" });
    const sh = helix(T, sg, { n: 200, r: 0.03, pal: 'red', name: "Ψ₁(x, t)", sz: 0.8, lift: 1.3 });
    setRod(rod(root, { r: 0.012, pal: 'dark', tone: 'lo', name: "El eje x de la hélice" }), T.P(0, 0, 1.3), T.P(1, 0, 1.3));
    const rg = asm('statrho', root, { title: "Su densidad de probabilidad", sub: "|φ₁|²: igual en todo momento" });
    curve(T, rg, x => M.wellPhi(1, x, 1) ** 2, 0, 1, { r: 0.02, pal: 'dark', tone: 'mid', name: "|φ₁|²" });
    walls(T, root, -1.6, 2.2); walls(Bt, root, 0, 3.6);
    const pg = asm('super', root, { title: "Una superposición", sub: "(φ₁ + φ₂)/√2: |Ψ|² se mece a (E₂ − E₁)/ħ" });
    const rc = liveCurve(Bt, pg, { n: 200, r: 0.035, pal: 'red', name: "|Ψ(x, t)|²" });
    const xg = asm('xmean', root, { title: "⟨x⟩(t)", sub: "oscila entre las mitades del pozo" });
    const xd = dot(xg, { r: 0.12, pal: 'blue', name: "⟨x⟩" }), xr = rod(xg, { r: 0.02, pal: 'blue', name: "⟨x⟩" });
    labels.push(...T.tickLabels({ xName: 'x/L', yName: '' }), ...Bt.tickLabels({ xName: 'x/L', yName: '' }),
      mark("φ<sub>1</sub><i>e</i><sup>−<i>iE</i><sub>1</sub><i>t</i>/ħ</sup>", () => T.P(0.5, 2.5)), mark("|Ψ|<sup>2</sup> para (φ<sub>1</sub> + φ<sub>2</sub>)/√2", () => Bt.P(0.5, 3.9)),
      live(() => Bt.P(0.86, 3.2), () => `⟨<i>x</i>⟩ = ${M.xMean(M.sloshW(cur)).toFixed(2)}<i>L</i>`, 'vec blue'));
    ups.push(s => {
      const wt = M.sloshW(s.c), a = -wt / 3;
      sh.set(x => { const p = M.wellPhi(1, x, 1); return [p * Math.cos(a), p * Math.sin(a)]; }, 0, 1);
      rc.set(x => M.rho12(x, wt), 0, 1);
      const xm = M.xMean(wt);
      putAt(Bt, xd, xm, 0, 0.1); setRod(xr, Bt.P(xm, 0, 0.08), Bt.P(xm, 3.4, 0.08));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
