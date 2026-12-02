// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the part being looked at (a slice of the joint PMF, the points below a line, a conditional mean,
// the coins that land heads); blue the totals and the other view (marginals, a variance, the trials so far). Graph
// paper from the kit; the joint PMF as bars standing on a floor, built here from parts. Every random draw comes
// from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, live, small, grey, ball, block, named, pmfBoard, swarm } from '../prob.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { grid: 0, cloud: 32, conv: 62, adam: 92 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

  // ---------- 5.1, 5.2 the joint PMF of L (the smaller die) and H (the larger), as bars on a floor ----------
  {
    const x0 = ST.grid - 4.2, z0 = -2.6, C = 1.25, Hs = 36 * 0.62;     // a cell is C wide; probability 1/36 is 0.62 tall
    const at = (i, j) => V(x0 + (j - 1) * C, 0, z0 + (i - 1) * C);      // L = i runs toward the reader, H = j to the right
    const fg = asm('floor', root, { title: "Los 36 resultados", sub: "cada celda un par (L, H), L ≤ H" });
    part(fg, box(6 * C + 0.4, 0.1, 6 * C + 0.4), { tone: 'faint', pal: 'board', pos: [x0 + 2.5 * C, -0.05, z0 + 2.5 * C], name: "El piso" });
    const jg = asm('joint', root, { title: "La FMP conjunta", sub: "P(L = i, H = j): 1/36 en la diagonal, 2/36 arriba de ella, 0 abajo" });
    const sg = asm('slice', root, { title: "El corte L = i", sub: "una fila de la FMP conjunta: reescalada para sumar 1, la FMP condicional de H" });
    const cells = [];
    for (const i of M.FACES) for (const j of M.FACES) {
      const p = M.joint(i, j); if (!p) continue;
      const h = p * Hs, c = at(i, j);
      const a = part(jg, box(C * 0.7, h, C * 0.7), { pal: 'base', tone: 'mid', pos: [c.x, h / 2, c.z], name: `P(L = ${i}, H = ${j}) = ${i === j ? 1 : 2}/36` });
      const b = part(sg, box(C * 0.72, h + 0.02, C * 0.72), { pal: 'red', tone: 'hi', pos: [c.x, h / 2, c.z], name: `P(L = ${i}, H = ${j}) = ${i === j ? 1 : 2}/36` });
      a.userData.home = b.userData.home = null; cells.push({ i, a, b });
    }
    // the marginals: H's at the back (summing each column), L's at the right (summing each row)
    const mg = asm('margH', root, { title: "La FMP marginal de H", sub: "cada columna de la FMP conjunta sumada: (2j − 1)/36" });
    const lg = asm('margL', root, { title: "La FMP marginal de L", sub: "cada fila de la FMP conjunta sumada: (13 − 2i)/36" });
    const Ms = 36 * 0.2;
    M.FACES.forEach((v, k) => {
      const hh = M.PH[k] * Ms, ch = at(0, v).add(V(0, 0, -0.6)); const a = part(mg, box(C * 0.7, hh, 0.3), { pal: 'blue', tone: 'mid', pos: [ch.x, hh / 2, ch.z], name: `P(H = ${v}) = ${2 * v - 1}/36` }); a.userData.home = null;
      const hl = M.PL[k] * Ms, cl = at(v, 7).add(V(0.6, 0, 0)); const b = part(lg, box(0.3, hl, C * 0.7), { pal: 'blue', tone: 'mid', pos: [cl.x, hl / 2, cl.z], name: `P(L = ${v}) = ${13 - 2 * v}/36` }); b.userData.home = null;
      labels.push(small(`${v}`, () => at(6.75, v)), small(`${v}`, () => at(v, 0.35)));
    });
    labels.push(mark("<i>H</i>, el mayor", () => at(7.5, 3.5)), mark("<i>L</i>, el menor", () => at(3.5, -0.9).add(V(-0.6, 0, 0))),
      mark(grey('P(<i>H</i> = <i>j</i>)'), () => at(0, 6).add(V(1.1, 1.7, -0.6))), mark(grey('P(<i>L</i> = <i>i</i>)'), () => at(6, 7).add(V(1.0, 1.0, 0.4))));
    // the conditional PMF of H given L = i, on a board to the right
    const B = pmfBoard(root, labels, { at: [ST.grid + 6.0, 0.2, 0], xs: M.FACES, ymax: 1, unit: [0.62, 3.2], grid: 0.1, tick: 0.2, xName: 'h', yName: 'P(<i>H</i> = <i>h</i> | <i>L</i> = <i>i</i>)' });
    const cg = asm('cond', root, { title: "La FMP condicional de H", sub: "dado L = i: el corte dividido entre P(L = i)" });
    const cb = bars(B, cg, 6, { pal: 'red', opacity: 1, name: 'P(H = h | L = i)' });
    let i = 1;
    labels.push(live(() => B.P(3, 0).add(V(0, -1.2, 0)), () => `dado <i>L</i> = ${i}: E(<i>H</i> | <i>L</i> = ${i}) = ${f(M.E_H_GIVEN_L[i - 1], 2)}`, 'board'));
    ups.push(s => {
      i = M.sliceOf(M.clk(s, 'grid')) + 1;
      cells.forEach(o => { o.b.visible = o.i === i; });
      const ph = M.condH(i); cb.set(ph.map((p, k) => [B.vx(k + 1) - 0.25, B.vx(k + 1) + 0.25, p]));
    });
  }

  // ---------- 5.3 a standard bivariate normal cloud, its correlation ρ sweeping; Var(X + Y) = 2 + 2ρ beside it ----------
  {
    const x0 = ST.cloud, Cl = M.CLOUD;
    const A = graphBoard(root, { at: [x0 - 3.2, 3.4, 0], x: [-3, 3], y: [-3, 3], unit: 1.0, grid: [1, 1], ticks: [1, 1] });
    named(labels, A, { xName: '', yName: '' });
    labels.push(mark("<i>X</i>", () => A.P(3, 0).add(V(0.35, 0.2, 0))), mark("<i>Y</i>", () => A.P(0, 3).add(V(0.25, 0.25, 0))));
    const pg = asm('points', root, { title: "400 extracciones de (X, Y)", sub: "X y Y cada una N(0, 1), con correlación ρ" });
    const sw = swarm(pg, Cl.n, 0.065, 'red', "Un valor", 'hi');
    const lg = asm('rhoLine', root, { title: "La recta y = ρx", sub: "la mejor estimación de Y a partir de X: E(Y | X = x) = ρx" });
    const ln = rod(lg, { r: 0.04, pal: 'blue', name: "y = ρx" });
    const V2 = graphBoard(root, { at: [x0 + 3.9, 0.9, 0], x: [-1, 1], y: [0, 4], unit: [2.4, 1.15], grid: [0.25, 0.5], ticks: [0.5, 1] });
    named(labels, V2, { xName: 'ρ', yName: "Var(<i>X</i> + <i>Y</i>) = 2 + 2ρ" });
    const vg = asm('varsum', root, { title: 'Var(X + Y)', sub: "Var X + Var Y + 2 Cov(X, Y) = 2 + 2ρ" });
    curve(V2, vg, r => 2 + 2 * r, -1, 1, { r: 0.04, pal: 'blue', name: 'Var(X + Y)' });
    const vd = dot(vg, { pal: 'red', r: 0.13, name: "Var(X + Y) ahora" });
    let r = 0;
    labels.push(live(() => A.P(-3, 3).add(V(1.5, 0.6, 0)), () => `ρ = ${f(r)}   <i>r</i> muestral = ${f(M.corrOf(r))}`, 'board'));
    const tmp = V();
    ups.push(s => {
      r = M.rhoAt(M.clk(s, 'cloud'));
      sw.begin(); for (let k = 0; k < Cl.n; k++) { const x = M.Z1[k], y = M.yOf(k, r); if (Math.abs(x) < 3 && Math.abs(y) < 3) sw.put(tmp.copy(A.P(x, y, 0.1))); } sw.end();
      const e = Math.min(3, 3 / Math.max(Math.abs(r), 1e-6)); setRod(ln, A.P(-e, -e * r, 0.06), A.P(e, e * r, 0.06));
      putAt(V2, vd, r, 2 + 2 * r, 0.08);
    });
  }

  // ---------- 5.4 convolution: pairs (U1, U2) in the unit square, the line u1 + u2 = t, and the triangle density ----------
  {
    const x0 = ST.conv, S = 5.2;
    const Q = graphBoard(root, { at: [x0 - 7.4, 0.8, 0], x: [0, 1], y: [0, 1], unit: S, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    named(labels, Q, { xName: "<i>U</i><sub>1</sub>", yName: "<i>U</i><sub>2</sub>" });
    const qg = asm('pairs', root, { title: "400 pares (U₁, U₂)", sub: "Unif(0, 1) independientes: repartidos parejo sobre el cuadrado" });
    const lo = swarm(qg, M.CONV.n, 0.06, 'red', "Un par con U₁ + U₂ ≤ t", 'hi'), hi = swarm(qg, M.CONV.n, 0.06, 'blue', "Un par con U₁ + U₂ > t");
    const lg = asm('tline', root, { title: "La recta u₁ + u₂ = t", sub: "bajo ella, T ≤ t: un triángulo para t ≤ 1, todo menos una esquina después" });
    const ln = rod(lg, { r: 0.045, pal: 'ink', name: "u₁ + u₂ = t" });
    const T = graphBoard(root, { at: [x0 + 0.4, 0.8, 0], x: [0, 2], y: [0, 1], unit: [3.4, 4.6], grid: [0.25, 0.1], ticks: [0.5, 0.2] });
    named(labels, T, { xName: "<i>t</i>", yName: "densidad de <i>T</i> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub>" });
    const tg = asm('tri', root, { title: "La densidad de T", sub: "la convolución de dos densidades planas: un triángulo" });
    curve(T, tg, M.triPdf, 0, 2, { r: 0.045, name: "f_T(t)" });
    const ag = asm('tarea', root, { title: 'P(T ≤ t)', sub: "el área bajo el triángulo hasta t" });
    const reg = region(T, ag, { pal: 'red', opacity: 0.45, name: 'P(T ≤ t)' });
    const edge = rod(ag, { r: 0.03, pal: 'red', name: 't' });
    let t = 0;
    labels.push(live(() => T.P(1.55, 0.92), () => `<i>t</i> = ${f(t)}<br>P(<i>T</i> ≤ <i>t</i>) = ${f(M.triCdf(t), 3)}<br>proporción de pares ${f(M.belowShare(t), 3)}`, 'board'));
    const tmp = V();
    ups.push(s => {
      t = M.tAt(M.clk(s, 'conv'));
      lo.begin(); hi.begin(); M.UV.forEach(([a, b]) => (a + b <= t ? lo : hi).put(tmp.copy(Q.P(a, b, 0.1)))); lo.end(); hi.end();
      const p = t <= 1 ? [t, 0] : [1, t - 1], q = t <= 1 ? [0, t] : [t - 1, 1]; setRod(ln, Q.P(...p, 0.15), Q.P(...q, 0.15));
      reg.set(() => 0, M.triPdf, 0, t); setRod(edge, T.P(t, 0, 0.05), T.P(t, M.triPdf(t), 0.05));
    });
  }

  // ---------- 5.5 roll a die X, flip X coins, Y = heads: the trials, E(Y | X) = X/2, and E(Y) = 1.75 ----------
  {
    const x0 = ST.adam, A = M.ADAM;
    const B = graphBoard(root, { at: [x0 - 5.6, 0.6, 0], x: [0, 7], y: [0, 6], unit: [1.25, 0.8], grid: [1, 1], ticks: [1, 1] });
    named(labels, B, { xName: "<i>X</i>, el dado", yName: "<i>Y</i>, las caras" });
    const tg = asm('trials', root, { title: "Los ensayos hasta ahora", sub: "un punto por ensayo, en (X, Y), desplazado a un lado para que no se encimen" });
    const sw = swarm(tg, A.n, 0.075, 'blue', "Un ensayo", 'mid');
    const eg = asm('condmean', root, { title: "E(Y | X) = X/2", sub: "dado el dado, Y es Bin(X, 1/2)" });
    M.FACES.forEach(x => setRod(rod(eg, { r: 0.05, pal: 'red', name: `E(Y | X = ${x}) = ${x / 2}` }), B.P(x - 0.4, x / 2, 0.2), B.P(x + 0.4, x / 2, 0.2)));
    const mg = asm('mean', root, { title: "E(Y) = 1.75", sub: "Ley de Adam: el promedio de X/2 sobre el dado" });
    setRod(rod(mg, { r: 0.03, pal: 'ink', name: "E(Y) = 1.75" }), B.P(0, M.E_Y, 0.15), B.P(7, M.E_Y, 0.15));
    const ag = asm('avg', root, { title: "El promedio de Y hasta ahora", sub: "se asienta cerca de 1.75" });
    const av = rod(ag, { r: 0.04, pal: 'blue', name: "El promedio hasta ahora" });
    // this trial: the die and its coins, above the board
    const cg = asm('coins', root, { title: "Este ensayo", sub: "el dado y ese número de monedas: rojo para cara" });
    const die = part(cg, box(0.9, 0.9, 0.9, 0.12), { pal: 'base', tone: 'mid', pos: [x0 - 5.0, 7.3, 0], name: "El dado" });
    const heads = M.FACES.map(k => ball(cg, 0.32, 'red', "Águilas")), tails = M.FACES.map(k => ball(cg, 0.32, 'paper', "Soles"));
    const jit = k => ((k * 0.6180339887) % 1 - 0.5) * 0.6;
    let k = 1;
    labels.push(live(() => die.position.clone().add(V(0, 0, 0.6)), () => `${M.TRIALS[k - 1].x}`, 'vec'),
      live(() => B.P(7, 6).add(V(-1.4, 1.45, 0)), () => { const t = M.TRIALS[k - 1]; return `ensayo ${k}: <i>X</i> = ${t.x}, <i>Y</i> = ${t.y}<br>promedio de <i>Y</i> hasta ahora ${f(M.meanY(k), 3)}`; }, 'board'),
      mark(grey("E(<i>Y</i>) = 1.75"), () => B.P(7, M.E_Y).add(V(0.9, 0, 0))));
    const tmp = V();
    ups.push(s => {
      k = M.trialAt(M.clk(s, 'adam'));
      sw.begin(); for (let q = 0; q < k; q++) { const t = M.TRIALS[q]; sw.put(tmp.copy(B.P(t.x + jit(q), t.y + jit(q * 7 + 3) * 0.5, 0.1))); } sw.end();
      const t = M.TRIALS[k - 1];
      M.FACES.forEach((_, q) => { const on = q < t.x, hd = on && t.coins[q]; heads[q].visible = hd; tails[q].visible = on && !hd; heads[q].position.set(x0 - 3.6 + q * 0.85, 7.3, 0); tails[q].position.copy(heads[q].position); });
      const m = M.meanY(k); setRod(av, B.P(0, m, 0.18), B.P(7, m, 0.18));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
