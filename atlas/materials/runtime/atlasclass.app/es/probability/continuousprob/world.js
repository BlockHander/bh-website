// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the probability as an area (the region under a density, the tail, the band, an arrival); blue
// the other view of the same variable (its CDF, a histogram of draws). Graph paper from the kit; balls that carry
// draws through a CDF or a function, and a timeline of arrivals, built here from parts. Every random draw comes from
// model.js (seeded).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { mark, live, small, named, pmfBoard, swarm, block } from '../prob.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { pdf: 0, universal: 30, expo: 60, normal: 90, transform: 120, process: 150 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f3 = x => x.toFixed(3);

  // ---------- 4.1 a PDF, the area under it, and the CDF that area traces ----------
  {
    const x0 = ST.pdf;
    const A = graphBoard(root, { at: [x0 - 7.6, 0.6, 0], x: [0, 2], y: [0, 0.8], unit: [3.0, 6.0], grid: [0.25, 0.1], ticks: [0.5, 0.2] });
    named(labels, A, { xName: 'x', yName: "densidad f(<i>x</i>)" });
    const fg = asm('density', root, { title: "La FDP", sub: "f(x) = ¾ x(2 − x) en [0, 2]: la probabilidad es el área bajo ella" });
    curve(A, fg, M.pdf1, 0, 2, { r: 0.045, name: 'f(x)' });
    const ag = asm('area', root, { title: 'P(X ≤ x)', sub: "el área bajo f de 0 a x" });
    const reg = region(A, ag, { pal: 'red', opacity: 0.45, name: 'P(X ≤ x)' });
    const edge = rod(ag, { r: 0.03, pal: 'red', name: 'x' });
    const C = graphBoard(root, { at: [x0 + 0.9, 0.6, 0], x: [0, 2], y: [0, 1], unit: [3.0, 4.8], grid: [0.25, 0.1], ticks: [0.5, 0.2] });
    named(labels, C, { xName: 'x', yName: 'F(<i>x</i>) = P(<i>X</i> ≤ <i>x</i>)' });
    const cg = asm('cdfc', root, { title: "La FDA", sub: "F(x) = (3x² − x³)/4: sube de 0 a 1, y su pendiente es f" });
    curve(C, cg, M.cdf1, 0, 2, { r: 0.045, pal: 'blue', name: 'F(x)' });
    const cd = dot(cg, { pal: 'red', r: 0.12, name: 'F(x)' }), cr = rod(cg, { r: 0.025, pal: 'red', name: 'F(x)' });
    let x = 1;
    labels.push(live(() => A.P(Math.max(x, 0.35) / 2, 0.15).add(V(0, 0, 0.2)), () => `${f3(M.cdf1(x))}`, "vec red"),
      live(() => C.P(x, M.cdf1(x)).add(V(-0.75, 0.35, 0)), () => `F(${x.toFixed(2)}) = ${f3(M.cdf1(x))}`, "vec red"));
    ups.push(s => {
      x = M.pdfX(M.clk(s, 'pdf'));
      reg.set(() => 0, M.pdf1, 0, x); setRod(edge, A.P(x, 0, 0.05), A.P(x, M.pdf1(x), 0.05));
      putAt(C, cd, x, M.cdf1(x), 0.08); setRod(cr, C.P(x, 0, 0.05), C.P(x, M.cdf1(x), 0.05));
    });
  }

  // ---------- 4.2 universality of the uniform: uniform heights through the Expo(1) CDF land exponential ----------
  {
    const x0 = ST.universal, U = M.UNI;
    const C = graphBoard(root, { at: [x0 - 6.6, 1.2, 0], x: [0, 5], y: [0, 1], unit: [1.9, 5.0], grid: [0.5, 0.1], ticks: [1, 0.2] });
    named(labels, C, { xName: '', yName: "u = F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>" });
    const cg = asm('ecdf', root, { title: "La FDA de Expo(1)", sub: 'F(x) = 1 − e^(−x); its inverse is x = −ln(1 − u)' });
    curve(C, cg, x => 1 - Math.exp(-x), 0, 5, { r: 0.045, pal: 'blue', name: 'F(x)' });
    const H = graphBoard(root, { at: [x0 - 6.6, -4.4, 0], x: [0, 5], y: [0, 1], unit: [1.9, 3.6], grid: [0.5, 0.25], ticks: [1, 0.5] });
    named(labels, H, { xName: "x = −ln(1 − u)", yName: 'density' });
    const hg = asm('ehist', root, { title: "Los valores obtenidos", sub: "un histograma de x: toma la forma de e^(−x)" });
    const hb = bars(H, hg, U.bins, { pal: 'blue', opacity: 1, name: "Proporción de valores" });
    curve(H, hg, x => Math.exp(-x), 0, 5, { r: 0.035, pal: 'ink', name: "e^(−x)" });
    const bg = asm('udraws', root, { title: "Valores uniformes", sub: "u uniforme en (0, 1): hasta la curva y luego hacia abajo" });
    const sw = swarm(bg, 40, 0.09, 'red', "Un valor", 'hi');
    let k = 0;
    labels.push(live(() => H.P(5, 1).add(V(-1.2, 0.3, 0)), () => `${k} draws`, 'board'), mark("<i>u</i>", () => C.P(0, 1).add(V(-0.7, -0.3, 0)), "vec red"));
    const tmp = V();
    ups.push(s => {
      const t = M.uniT(M.clk(s, 'universal')); k = M.landedU(t);
      const h = M.histU(k); hb.set(h.map((c, j) => [j * U.w, (j + 1) * U.w, k ? Math.min(c / (k * U.w), 1) : 0]));
      sw.begin();
      for (let i = Math.max(0, k - 2); i < U.n; i++) {
        const u = (t - i * U.each) / U.travel; if (u <= 0) break; if (u >= 1) continue;
        const ui = M.US[i], xi = Math.min(M.XS[i], 5);
        if (u < 0.5) tmp.copy(C.P(xi * M.smooth(u / 0.5), ui, 0.15)); else tmp.copy(C.P(xi, ui, 0.15)).lerp(H.P(xi, 1, 0.15), M.smooth((u - 0.5) / 0.5));
        sw.put(tmp);
      }
      sw.end();
    });
  }

  // ---------- 4.3 the exponential: the tail past 10 minutes, slid back and stretched, is the whole curve ----------
  {
    const x0 = ST.expo, Bs = M.BUS;
    const B = graphBoard(root, { at: [x0 - 7.0, 0.6, 0], x: [0, 40], y: [0, 0.12], unit: [0.34, 45], grid: [5, 0.02], ticks: [10, 0.04] });
    named(labels, B, { xName: "minutos de espera", yName: "densidad, λ e<sup>−λ<i>x</i></sup>, λ = 1/10" });
    const eg = asm('epdf', root, { title: 'Expo(1/10)', sub: "una espera con media de 10 minutos" });
    curve(B, eg, M.expPdf, 0, 40, { r: 0.045, name: 'f(x)' });
    const tg = asm('tail', root, { title: "La cola después de 10 minutos", sub: `P(X > 10) = e^(−1) = ${M.P_GT10.toFixed(3)}` });
    const reg = region(B, tg, { pal: 'red', opacity: 0.45, name: "La cola" });
    const top = liveCurve(B, tg, { n: 160, r: 0.035, pal: 'red', name: "La cola, desplazada" });
    setRod(rod(eg, { r: 0.025, pal: 'ink', name: "10 minutos" }), B.P(Bs.s, 0, 0.03), B.P(Bs.s, 0.12, 0.03));
    let w = 0;
    labels.push(mark('10', () => B.P(Bs.s, 0.12).add(V(0, 0.3, 0)), 'vec'),
      live(() => B.P(26, 0.09), () => w < 0.05 ? "la cola después de 10" : w < 0.5 ? "deslizada hacia atrás 10 minutos" : "estirada por e<sup>1</sup>: la curva completa", 'board'));
    ups.push(s => {
      w = M.expoU(M.clk(s, 'expo'));
      const slide = M.smooth(w / 0.5), stretch = M.smooth((w - 0.5) / 0.5), sh = Bs.s * slide, k = Math.exp(M.LAM * Bs.s * stretch);
      const g = x => M.expPdf(x + sh) * k;
      reg.set(() => 0, g, Bs.s - sh, 40); top.set(g, Bs.s - sh, 40);
    });
  }

  // ---------- 4.4 the normal: the bands within 1, 2 and 3 standard deviations ----------
  {
    const x0 = ST.normal;
    const B = graphBoard(root, { at: [x0 - 1.0, 0.6, 0], x: [-4, 4], y: [0, 0.45], unit: [1.5, 11], grid: [0.5, 0.05], ticks: [1, 0.1], axes: false });
    named(labels, B, { yName: "φ(<i>z</i>)", xTicks: false, skipY: [0.1, 0.2, 0.3, 0.4] });
    const ng = asm('npdf', root, { title: "La normal estándar", sub: "φ(z) = e^(−z²/2)/√(2π)" });
    curve(B, ng, M.normPdf, -4, 4, { r: 0.045, name: "φ(z)" });
    setRod(rod(ng, { r: 0.02, pal: 'dark', name: "El eje" }), B.P(-4, 0, 0.01), B.P(4, 0, 0.01));
    const bg = asm('band', root, { title: "A menos de k desviaciones estándar", sub: "68%, 95% y 99.7%" });
    const reg = region(B, bg, { pal: 'red', opacity: 0.45, name: "La banda" });
    labels.push(...[-3, -2, -1, 0, 1, 2, 3].map(z => small(`${z < 0 ? '−' : ''}${Math.abs(z)}`, () => B.P(z, 0).add(V(0, -0.3, 0)))),
      ...[-3, -2, -1, 0, 1, 2, 3].map(z => small(`<span style="color:${COLOR.mid}">${M.IQ.mu + z * M.IQ.sd}</span>`, () => B.P(z, 0).add(V(0, -0.62, 0)))),
      small(`<span style="color:${COLOR.mid}">CI</span>`, () => B.P(-4, 0).add(V(-0.3, -0.62, 0))), small("<i>z</i>", () => B.P(-4, 0).add(V(-0.3, -0.3, 0))));
    let k = 1;
    labels.push(live(() => B.P(0, 0.2).add(V(0, 0, 0.2)), () => `${(100 * M.WITHIN[k - 1]).toFixed(1)}%`, "vec red"),
      live(() => B.P(k, 0).add(V(0.3, 0.9, 0)), () => `±${k}σ`, "vec red"));
    ups.push(s => { k = M.bandK(M.clk(s, 'normal')); reg.set(() => 0, M.normPdf, -k, k); });
  }

  // ---------- 4.5 Y = X², X uniform on (0, 1): draws up to the curve and across; their histogram on the y-axis ----------
  {
    const x0 = ST.transform, T = M.TR, S = 5.4;
    const B = graphBoard(root, { at: [x0 - 2.0, 0.6, 0], x: [0, 1], y: [0, 1], unit: S, grid: [0.1, 0.1], ticks: [0.2, 0.2] });
    named(labels, B, { xName: "<i>x</i>, uniforme en (0, 1)", yName: '' });
    const gg = asm('square', root, { title: "y = x²", sub: "la función que lleva cada x a su y" });
    curve(B, gg, x => x * x, 0, 1, { r: 0.045, name: "y = x²" });
    // the histogram of Y, as bars growing left from the y-axis, and the density 1/(2√y) over them
    const hg = asm('yhist', root, { title: "Los valores de Y", sub: "amontonados cerca de 0: elevar al cuadrado acerca a 0 las x pequeñas" });
    const left = B.P(0, 0).x - 0.45, SC = 1.25;
    const hb = Array.from({ length: T.bins }, (_, j) => { const m = block(hg, 'blue', `Y entre ${j / 10} y ${(j + 1) / 10}`); return m; });
    const D = { P: (y, d, lift = 0) => V(left - d * SC, B.P(0, y).y, lift), y0: 0, y1: 4.4 };
    const dc = liveCurve(D, hg, { n: 120, r: 0.035, pal: 'ink', name: "f_Y(y) = 1/(2√y)" });
    dc.set(M.fY, 0.022, 1);
    labels.push(mark("<i>y</i> = <i>x</i>²", () => B.P(0, 1).add(V(-0.1, 0.45, 0)), 'board'), mark("f<sub>Y</sub>(<i>y</i>) = 1/(2√<i>y</i>)", () => V(left - 2.6, B.P(0, 0.75).y, 0)),
      ...[0.2, 0.4, 0.6, 0.8].map(d => small(`${d * 2}`, () => V(left - d * 2 * SC, B.P(0, 0).y - 0.3, 0))), small('density', () => V(left - 2.3, B.P(0, 0).y - 0.65, 0)));
    const sg = asm('xdraws', root, { title: "Valores uniformes de X", sub: "desde el eje x hasta la curva y luego hacia el lado hasta y = x²" });
    const sw = swarm(sg, 40, 0.08, 'red', "Un valor", 'hi');
    let k = 0;
    labels.push(live(() => B.P(0.5, 0).add(V(0, -1.6, 0)), () => `${k} valores<br>P(Y < 0.25) = P(X < 0.5) = 0.5<br>hasta ahora ${k ? f3(M.TYS.slice(0, k).filter(y => y < 0.25).length / k) : '–'}`, 'board'));
    const tmp = V();
    ups.push(s => {
      const t = M.trT(M.clk(s, 'transform')); k = M.landedT(t);
      M.histT(k).forEach((c, j) => { const d = k ? c / (k * 0.1) : 0, len = Math.max(Math.min(d, 3.4) * SC, 0.001), y = B.P(0, (j + 0.5) / 10).y; hb[j].visible = d > 0; hb[j].scale.set(len, S / 10 - 0.04, 0.12); hb[j].position.set(left - len / 2, y, 0.06); });
      sw.begin();
      for (let i = Math.max(0, k - 2); i < T.n; i++) {
        const u = (t - i * T.each) / T.travel; if (u <= 0) break; if (u >= 1) continue;
        const xi = M.TXS[i], yi = M.TYS[i];
        if (u < 0.5) tmp.copy(B.P(xi, yi * M.smooth(u / 0.5), 0.15)); else tmp.copy(B.P(xi * (1 - M.smooth((u - 0.5) / 0.5)), yi, 0.15)).setX(B.P(xi, 0).x + (left - B.P(xi, 0).x) * M.smooth((u - 0.5) / 0.5));
        sw.put(tmp);
      }
      sw.end();
    });
  }

  // ---------- 4.6 the Poisson process: an hour of arrivals at rate 3 a minute, and the count in each minute ----------
  {
    const x0 = ST.process, P = M.PP, W = 1.2, rowY = r => 6.2 - r * 1.25, at = t => V(x0 - 9.0 + (t % 10) * W, rowY(Math.floor(t / 10)), 0);
    const lg = asm('timeline', root, { title: "Una hora, en seis filas de diez minutos", sub: "una marca por minuto" });
    for (let r = 0; r < P.rows; r++) {
      setRod(rod(lg, { r: 0.025, pal: 'dark', name: "Tiempo" }), at(r * 10), at(r * 10).add(V(10 * W, 0, 0)));
      for (let m = 0; m <= 10; m++) setRod(rod(lg, { r: 0.015, pal: 'dark', name: "Un minuto" }), at(r * 10).add(V(m * W, -0.15, 0)), at(r * 10).add(V(m * W, 0.15, 0)));
      labels.push(small(`${r * 10}`, () => at(r * 10).add(V(-0.45, 0, 0))));
    }
    const ag = asm('arrivals', root, { title: "Llegadas", sub: "los tiempos entre ellas son Expo(3) independientes: media de 1/3 de minuto" });
    const sw = swarm(ag, M.ARRIVALS.length, 0.1, 'red', "Una llegada", 'hi');
    const nowRod = rod(lg, { r: 0.03, pal: 'ink', name: "Ahora" });
    const B = pmfBoard(root, labels, { at: [x0 + 4.3, 0.6, 0], xs: Array.from({ length: M.KMAX + 1 }, (_, k) => k), ymax: 16, unit: [0.5, 0.3], grid: 2, tick: 4, xName: "llegadas en un minuto", yName: 'minutes' });
    const cg = asm('counts', root, { title: "Llegadas por minuto", sub: "el conteo de cada minuto es Pois(3); minutos distintos son independientes" });
    const cb = bars(B, cg, M.KMAX + 1, { pal: 'blue', opacity: 1, name: "Minutos" });
    const pg = asm('ppois', root, { title: "60 × Pois(3)", sub: "los conteos que un modelo de Poisson espera en 60 minutos" });
    for (let k = 0; k <= M.KMAX; k++) setRod(rod(pg, { r: 0.04, pal: 'red', name: `Esperado, ${k}` }), B.P(B.vx(k) - 0.42, 60 * M.pois(k, P.rate), 0.25), B.P(B.vx(k) + 0.42, 60 * M.pois(k, P.rate), 0.25));
    let T = 0;
    labels.push(live(() => at(55).add(V(0, -1.0, 0)), () => `${Math.floor(T)} minutos, ${M.ARRIVALS.filter(t => t < T).length} llegadas`, 'board'));
    ups.push(s => {
      T = M.ppT(M.clk(s, 'process'));
      sw.begin(); M.ARRIVALS.forEach(t => { if (t < T) sw.put(at(t).setZ(0.05)); }); sw.end();
      const m = Math.min(T, P.minutes - 1e-6); setRod(nowRod, at(m).add(V(0, -0.35, 0)), at(m).add(V(0, 0.35, 0)));
      cb.set(M.histPP(T).map((c, k) => [B.vx(k) - 0.36, B.vx(k) + 0.36, c]));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
