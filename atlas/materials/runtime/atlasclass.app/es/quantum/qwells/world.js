// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Energy diagrams: the potential in grey, each level a rung at its energy, each level's wave function drawn on its rung.
// Colour code: red is a state (the standing waves, the sum being built, the probability outside the classical region);
// blue the coefficients and the ladder operators' climb.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, bars, V } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { mark, live, rungs, dashes, bead } from '../waves.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { well: 0, expand: 30, finite: 60, osc: 90 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const wallsOf = (B, g, x0, x1, y0, y1) => [x0, x1].forEach((x, i) => part(g, box(0.2, (y1 - y0) * B.uy, 0.6, 0.03), { pal: 'dark', tone: 'mid', name: "Pared infinita", pos: [B.P(x, 0).x + (i ? 0.1 : -0.1), B.P(0, (y0 + y1) / 2).y, 0] }));

  // ---------- 3.1 the infinite square well: levels at n², standing waves with n humps ----------
  {
    const X = ST.well, B = graphBoard(root, { at: [X - 3.5, -3.6, 0], x: [0, 1], y: [0, 18], unit: [7, 0.42], grid: [0.125, 1], ticks: [0.5, 4], axes: true });
    const wg = asm('walls', root, { title: "Las paredes", sub: "V = ∞ fuera de 0 < x < L" });
    wallsOf(B, wg, 0, 1, 0, 18);
    const lg = asm('wlevels', root, { title: "Los niveles de energía", sub: "Eₙ = n²π²ħ²/2mL²" });
    rungs(B, lg, [1, 2, 3, 4].map(n => [n * n, 0, 1, `Nivel n = ${n}`]));
    const sg = asm('wstates', root, { title: "Los estados estacionarios", sub: "φₙ = √(2/L) sen(nπx/L): n crestas" });
    const cs = [1, 2, 3, 4].map(n => liveCurve(B, sg, { n: 160, r: 0.03, pal: 'red', name: `φ${'₁₂₃₄'[n - 1]}` }));
    labels.push(...[1, 2, 3, 4].map(n => mark(`<i>n</i> = ${n}`, () => B.P(1, n * n).add(V(0.75, 0, 0)))),
      ...[1, 2, 3, 4].map(n => ({ cls: 'tick', html: `${n * n}<i>E</i><sub>1</sub> = ${M.E[n - 1].toFixed(2)} eV`, at: () => B.P(0, n * n).add(V(-1.55, 0, 0)) })),
      mark('0', () => B.P(0, 0).add(V(-0.2, -0.3, 0)), 'tick'), mark("<i>L</i> = 1 nm", () => B.P(1, 0).add(V(0, -0.35, 0)), 'tick'));
    ups.push(s => cs.forEach((c, i) => { const n = i + 1, b = M.wellBreath(s.c, n); c.set(x => n * n + 1.25 * b * M.wellPhi(n, x, 1) / Math.SQRT2, 0, 1); }));
  }

  // ---------- 3.2 any state is a sum of the φₙ: terms join one by one ----------
  {
    const X = ST.expand;
    const B = graphBoard(root, { at: [X - 4.0, 0.0, 0], x: [0, 1], y: [-0.6, 2.0], unit: [8, 1.7], grid: [0.125, 0.5], ticks: [0.5, 1] });
    const C = graphBoard(root, { at: [X - 4.0, -4.6, 0], x: [0, 12.6], y: [0, 0.45], unit: [0.635, 6.0], grid: [1, 0.1], ticks: [2, 0.2] });
    const tg = asm('target', root, { title: "El Estado", sub: "repartida uniformemente en la mitad izquierda de la caja" });
    curve(B, tg, M.half, 0.002, 0.498, { r: 0.02, pal: 'dark', tone: 'mid', name: "ψ(x)" });
    curve(B, tg, () => 0, 0.502, 0.998, { r: 0.02, pal: 'dark', tone: 'mid', name: "ψ(x)" });
    const pg = asm('sum', root, { title: "La suma hasta ahora", sub: "Σ cₙφₙ, n = 1 hasta N" });
    const ps = liveCurve(B, pg, { n: 300, r: 0.035, pal: 'red', name: "Suma parcial" });
    const cg = asm('coefs', root, { title: "Las probabilidades |cₙ|²", sub: "la probabilidad de que una medición de la energía dé Eₙ" });
    const br = bars(C, cg, M.EXPAND.max, { pal: 'blue', depth: 0.1 });
    labels.push(...B.tickLabels({ xName: 'x/L', yName: 'ψ' }), ...C.tickLabels({ xName: 'n', yName: "|<i>c<sub>n</sub></i>|<sup>2</sup>" }),
      live(() => B.P(0.78, 1.7), () => `<i>N</i> = ${M.expandN(cur)}`),
      live(() => C.P(8.5, 0.38), () => `Σ|<i>c<sub>n</sub></i>|<sup>2</sup> = ${M.HALF_SUM(M.expandN(cur)).toFixed(3)}`, 'vec blue'));
    ups.push(s => {
      const N = M.expandN(s.c);
      ps.set(x => M.partial(x, N), 0, 1);
      br.set(Array.from({ length: M.EXPAND.max }, (_, i) => (i < N && M.cHalf(i + 1) ? [i + 0.62, i + 1.38, M.cHalf(i + 1) ** 2] : null)));
    });
  }

  // ---------- 3.3 a finite well: fewer, lower levels, with tails that leak into the walls ----------
  {
    const X = ST.finite, h = M.FW.L / 2, V0 = M.FW.V0;
    const B = graphBoard(root, { at: [X, -2.6, 0], x: [-1.6, 1.6], y: [-0.4, 2.6], unit: [2.6, 1.9], grid: [0.2, 0.2], ticks: [0.5, 1] });
    const vg = asm('pot', root, { title: "El potencial", sub: `un pozo de ${M.FW.V0.toFixed(2)} eV de profundidad y ${M.FW.L.toFixed(2)} nm de ancho` });
    const seg = (a, b, c, d) => setRod(rod(vg, { r: 0.03, pal: 'ink', name: 'V(x)' }), B.P(a, b, 0.03), B.P(c, d, 0.03));
    seg(-1.6, V0, -h, V0); seg(-h, V0, -h, 0); seg(-h, 0, h, 0); seg(h, 0, h, V0); seg(h, V0, 1.6, V0);
    const fg = asm('leak', root, { title: "La región clásicamente prohibida", sub: "E < V: la onda decae como e^(−κ|x|)" });
    region(B, fg, { pal: 'dark', opacity: 0.12, name: "Región prohibida" }).set(() => 0, () => V0, -1.6, -h);
    region(B, fg, { pal: 'dark', opacity: 0.12, name: "Región prohibida" }).set(() => 0, () => V0, h, 1.6);
    const lg = asm('flevels', root, { title: "Los niveles ligados", sub: `${M.FIN_N} de ellos, cada uno por debajo del pozo infinito` });
    rungs(B, lg, M.FIN.states.map((s, j) => [s.E, -1.6, 1.6, `Nivel ${j + 1}`]), { r: 0.012, tone: 'lo' });
    const ig = asm('inf', root, { title: "Los niveles del pozo infinito", sub: "el mismo ancho, profundidad infinita" });
    rungs(B, ig, M.FIN_INF.filter(e => e < 2.6).map((e, j) => [e, -h, h, `Pozo infinito, nivel ${j + 1}`]), { pal: 'blue', tone: 'lo', r: 0.014 });
    const sg = asm('bound', root, { title: "Los estados ligados", sub: "oscilando adentro, decayendo afuera" });
    const cs = M.FIN.states.map((st, j) => liveCurve(B, sg, { n: 260, r: 0.03, pal: 'red', name: `Estado ${j + 1}` }));
    labels.push(...B.tickLabels({ xName: "<i>x</i> (nm)", yName: "<i>E</i> (eV)" }),
      ...M.FIN.states.map((st, j) => ({ cls: 'tick', html: `${st.E.toFixed(3)} eV`, at: () => B.P(1.6, st.E).add(V(0.7, 0, 0)) })),
      mark(`<i>V</i><sub>0</sub> = ${V0.toFixed(2)} eV`, () => B.P(-1.1, V0 + 0.2)), { cls: 'vec blue', html: "pozo infinito", at: () => B.P(0, M.FIN_INF[1] + 0.2) });
    ups.push(s => cs.forEach((c, j) => { const st = M.FIN.states[j], b = M.finBreath(s.c, j); c.set(x => st.E + 0.3 * b * M.finitePhi(st, x, M.FW.L) / M.FIN_PEAKS[j], -1.6, 1.6); }));
  }

  // ---------- 3.4–3.5 the harmonic oscillator: evenly spaced levels, and the ladder that climbs them ----------
  {
    const X = ST.osc, B = graphBoard(root, { at: [X - 1.0, -3.2, 0], x: [-4, 4], y: [0, 5.2], unit: [0.9, 1.25], grid: [0.5, 0.5], ticks: [1, 1] });
    const pg = asm('parab', root, { title: "El potencial", sub: "V = ½mω²x², un resorte" });
    curve(B, pg, x => x * x / 2, -3.2, 3.2, { r: 0.03, pal: 'ink', name: 'V(x)' });
    const lg = asm('olevels', root, { title: "Los niveles de energía", sub: "Eₙ = (n + ½)ħω: igualmente espaciados" });
    rungs(B, lg, [0, 1, 2, 3, 4].map(n => { const t = Math.sqrt(2 * n + 1); return [M.hoE(n), -t, t, `Nivel n = ${n}`]; }));
    const sg = asm('ostates', root, { title: "Los estados estacionarios", sub: "φₙ: polinomios de Hermite por una gaussiana" });
    const cs = [0, 1, 2, 3, 4].map(n => liveCurve(B, sg, { n: 200, r: 0.028, pal: 'red', name: `φ${'₀₁₂₃₄'[n]}` }));
    const og = asm('outside', root, { title: "Más allá de los puntos de retorno", sub: `el estado base se encuentra allí el ${(100 * M.HO_OUTSIDE).toFixed(1)}% del tiempo` });
    region(B, og, { pal: 'red', opacity: 0.25, name: "|φ₀|² más allá de los puntos de retorno" }).set(() => 0.5, x => 0.5 + 0.9 * M.hoPhi(0, x) ** 2, -3.2, -1);
    region(B, og, { pal: 'red', opacity: 0.25, name: "|φ₀|² más allá de los puntos de retorno" }).set(() => 0.5, x => 0.5 + 0.9 * M.hoPhi(0, x) ** 2, 1, 3.2);
    const ag = asm('ladder', root, { title: "Los operadores de escalera", sub: "a⁺ sube un peldaño, a⁻ baja uno" });
    const bd = bead(ag, 0.16, 'blue', "El estado |n⟩", 'hi');
    const au = arrow(ag, 'blue', { r: 0.04, head: 0.22, headR: 0.12, name: "a⁺ o a⁻" });
    labels.push(...B.tickLabels({ xName: 'ξ', yName: "<i>E</i>/ħω", xTicks: false }),
      ...[0, 1, 2, 3, 4].map(n => mark(`<i>n</i> = ${n}`, () => B.P(-4, M.hoE(n)).add(V(-0.5, 0, 0)))),
      live(() => B.P(4.9, 5.5), () => { const l = M.ladderAt(cur); return l.up === true ? `<i>a</i><sup>+</sup>|${l.from}⟩ = √${l.from + 1} |${l.from + 1}⟩` : l.up === false ? `<i>a</i><sup>−</sup>|${l.from}⟩ = √${l.from} |${l.from - 1}⟩` : l.from === 0 ? "<i>a</i><sup>−</sup>|0⟩ = 0" : ''; }, 'vec blue'));
    ups.push(s => {
      cs.forEach((c, n) => { const b = M.hoBreath(s.c, n); c.set(x => M.hoE(n) + 0.55 * b * M.hoPhi(n, x), -3.6, 3.6); });
      const l = M.ladderAt(s.c);
      bd.position.copy(B.P(4.6, M.hoE(l.n), 0.1));
      const a0 = B.P(5.2, M.hoE(l.from), 0.1);
      if (l.up === null) setArrow(au, a0, tmp.set(0, 0, 0), 0);
      else setArrow(au, a0, tmp.set(0, (l.up ? 1 : -1) * B.uy * 0.95, 0));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
