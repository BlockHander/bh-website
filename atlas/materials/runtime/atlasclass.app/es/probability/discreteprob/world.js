// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the distribution or value the page is about (the PMF, the hypergeometric, the expected counts,
// a match, the face being squared); blue a second distribution beside it (the CDF's partner, the binomial it is
// compared with, the data). Graph paper from the kit; an urn, rows of trials, a grid of corps-years, hats and squares
// built here from parts. Every random outcome comes from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, live, small, ball, block, named, pmfBoard, bracket, wedge, dashed } from '../prob.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { dice: 0, binom: 30, hyper: 60, nbin: 90, poisson: 120, hats: 150, spread: 180 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f3 = x => x.toFixed(3);

  // ---------- 3.1 X = the sum of two dice: its PMF, the rolls so far, and its CDF ----------
  {
    const x0 = ST.dice;
    const B = pmfBoard(root, labels, { at: [x0 - 8.4, 0.3, 0], xs: M.SUMS, ymax: 0.2, unit: [0.6, 26], grid: 0.02, tick: 0.04, xName: "<i>x</i>, la suma", yName: 'P(<i>X</i> = <i>x</i>)' });
    const pg = asm('pmf', root, { title: "La FMP de X", sub: "P(X = x) para la suma de dos dados: un triángulo con su pico en 7" });
    bars(B, pg, 11, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.SUMS.map((s, i) => [B.vx(s) - 0.36, B.vx(s) + 0.36, M.PSUM[i]]));
    labels.push(...[2, 7, 12].map(s => small(`${6 - Math.abs(s - 7)}/36`, () => B.P(B.vx(s), M.PSUM[s - 2]).add(V(0, 0.25, 0)))));
    const rg = asm('rolls', root, { title: "Lanzamientos hasta ahora", sub: "la proporción de lanzamientos con cada suma; se asientan sobre las barras" });
    const obs = M.SUMS.map(() => dot(rg, { pal: 'red', r: 0.1, name: "Proporción de lanzamientos" }));
    const C = pmfBoard(root, labels, { at: [x0 + 0.6, 0.3, 0], xs: M.SUMS, ymax: 1, unit: [0.6, 5.2], grid: 0.1, tick: 0.2, xName: "<i>x</i>", yName: 'F(<i>x</i>) = P(<i>X</i> ≤ <i>x</i>)' });
    const cg = asm('cdf', root, { title: "La FDA de X", sub: "F(x) = P(X ≤ x): da un salto de P(X = x) en cada valor y sube hasta 1" });
    M.SUMS.forEach((s, i) => {
      setRod(rod(cg, { r: 0.03, pal: 'ink', name: `F(${s})` }), C.P(C.vx(s), M.CSUM[i], 0.05), C.P(Math.min(C.vx(s) + 1, 11), M.CSUM[i], 0.05));
      putAt(C, dot(cg, { r: 0.08, name: `F(${s})` }), C.vx(s), M.CSUM[i], 0.06);
      if (i) dashed(cg, C.P(C.vx(s), M.CSUM[i - 1], 0.05), C.P(C.vx(s), M.CSUM[i], 0.05));
    });
    labels.push(small(`F(4) = ${f3(M.CSUM[2])}`, () => C.P(C.vx(4), M.CSUM[2]).add(V(-0.2, 0.35, 0))), small('1', () => C.P(11, 1).add(V(0.3, 0, 0))));
    let n = 1;
    labels.push(live(() => B.P(11, 0.2).add(V(-1.6, 0.55, 0)), () => `${n} rolls`, 'board'));
    ups.push(s => { n = M.rollN(M.clk(s, 'dice')); M.freqAt(n).forEach((v, i) => putAt(B, obs[i], B.vx(M.SUMS[i]), Math.min(v, 0.2), 0.3)); });
  }

  // ---------- 3.2 the binomial: Bin(20, p) as p sweeps from 0.1 to 0.9 and back ----------
  {
    const x0 = ST.binom, N = M.BIN.n, ks = Array.from({ length: N + 1 }, (_, k) => k);
    const B = pmfBoard(root, labels, { at: [x0 - 5.6, 0.6, 0], xs: ks, ymax: 0.3, unit: [0.52, 18], grid: 0.05, tick: 0.1, xName: "<i>k</i>, éxitos en 20 ensayos", yName: 'P(<i>X</i> = <i>k</i>)', every: 2 });
    const bg = asm('binbars', root, { title: 'Bin(20, p)', sub: "P(X = k) = C(20, k) pᵏ (1 − p)²⁰⁻ᵏ" });
    const bb = bars(B, bg, N + 1, { pal: 'blue', opacity: 1, name: 'P(X = k)' });
    const mg = asm('binmean', root, { title: "La media, np", sub: "el punto de equilibrio se desliza con p" });
    const wd = wedge(mg, 'red', "E(X) = np");
    // p on a slider below the board
    const sg = asm('slider', root, { title: "p, la probabilidad de éxito en cada ensayo", sub: "barriendo de 0.1 a 0.9 y de vuelta" });
    const a = B.P(0.5, 0).add(V(0, -1.6, 0)), b = B.P(N + 0.5, 0).add(V(0, -1.6, 0));
    setRod(rod(sg, { r: 0.03, pal: 'dark', name: "p de 0 a 1" }), a, b);
    const knob = ball(sg, 0.2, 'red', 'p', 'hi');
    let p = 0.5;
    labels.push(small('0', () => a.clone().add(V(-0.35, 0, 0))), small('1', () => b.clone().add(V(0.3, 0, 0))),
      live(() => a.clone().lerp(b, p).add(V(0, 0.45, 0)), () => `p = ${p.toFixed(2)}`, "vec red"),
      live(() => B.P(B.vx(N * p), 0).add(V(1.1, -0.45, 0)), () => `np = ${(N * p).toFixed(1)}`, "vec red"));
    ups.push(s => {
      p = M.binP(M.clk(s, 'binom'));
      bb.set(ks.map(k => [B.vx(k) - 0.34, B.vx(k) + 0.34, Math.min(M.binomPdf(k, N, p), 0.3)]));
      wd.position.copy(B.P(B.vx(N * p), 0)).add(V(0, -0.42, 0.1));
      knob.position.copy(a).lerp(b, p);
    });
  }

  // ---------- 3.3 the hypergeometric: an urn of 8 red and 12 black; draw 6 without replacement ----------
  {
    const x0 = ST.hyper, U = M.URN, cellAt = i => V(x0 - 7.4 + (i % 5) * 0.72, 4.8 - Math.floor(i / 5) * 0.72, 0);
    const ug = asm('urn', root, { title: "La urna", sub: `${U.w} bolas rojas y ${U.b} negras; 6 extraídas sin reemplazo` });
    part(ug, box(4.1, 3.3, 0.08, 0.04), { pal: 'board', tone: 'lo', name: "La urna", pos: [x0 - 5.95, 3.7, -0.3] });
    const balls = Array.from({ length: U.w + U.b }, (_, i) => ball(ug, 0.28, i < U.w ? 'red' : 'ink', i < U.w ? "Una bola roja" : "Una bola negra"));
    const slot = j => V(x0 - 7.4 + j * 0.72, 1.1, 0);
    labels.push(mark('drawn', () => slot(0).add(V(-0.2, -0.7, 0)), 'board'));
    const B = pmfBoard(root, labels, { at: [x0 - 0.6, 0.3, 0], xs: M.HKS, ymax: 0.4, unit: [1.05, 13], grid: 0.05, tick: 0.1, xName: "<i>k</i>, bolas rojas extraídas", yName: 'P(<i>X</i> = <i>k</i>)' });
    const hg = asm('hpmf', root, { title: 'HGeom(8, 12, 6)', sub: "sin reemplazo: C(8, k) C(12, 6 − k) / C(20, 6)" });
    const bg = asm('bpmf', root, { title: 'Bin(6, 0.4)', sub: "las mismas extracciones con reemplazo" });
    bars(B, hg, 7, { pal: 'red', opacity: 1, name: "Hipergeométrica" }).set(M.HKS.map(k => [B.vx(k) - 0.4, B.vx(k) + 0.02, M.HPMF[k]]));
    bars(B, bg, 7, { pal: 'blue', opacity: 1, name: "Binomial" }).set(M.HKS.map(k => [B.vx(k) + 0.04, B.vx(k) + 0.4, M.BPMF[k]]));
    labels.push(small(`<span style="color:${COLOR.red}">■</span> sin reemplazo&ensp;<span style="color:${COLOR.blue}">■</span> con reemplazo`, () => B.P(3.5, 0.4).add(V(0, 0.55, 0))));
    const marker = ball(hg, 0.16, 'ink', "La X de esta extracción");
    let di = 0, st = 0;
    labels.push(live(() => slot(3).add(V(0, -1.35, 0)), () => `extracción ${di + 1}: ${M.redOf(M.ORDERS[di].slice(0, Math.min(st, U.n)))} rojas de ${Math.min(st, U.n)}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'hyper'); di = M.drawIdx(c); st = M.drawStep(c);
      const ord = M.ORDERS[di], u = M.smooth(((c % U.each) / U.each) / 0.6);
      balls.forEach((m, i) => { const j = ord.indexOf(i); m.position.copy(j >= 0 && j < st ? slot(j) : j === st && st < U.n ? cellAt(i).lerp(slot(j), u) : cellAt(i)); });
      const k = M.redOf(ord.slice(0, Math.min(st, U.n)));
      marker.visible = st > U.n; marker.position.copy(B.P(B.vx(k) - 0.19, M.HPMF[k], 0.1)).add(V(0, 0.3, 0));
    });
  }

  // ---------- 3.4 the negative binomial: failures before the 3rd success ----------
  {
    const x0 = ST.nbin, P = M.NB;
    const B = pmfBoard(root, labels, { at: [x0 - 5.4, -0.4, 0], xs: M.NKS, ymax: 0.16, unit: [0.64, 30], grid: 0.02, tick: 0.04, xName: "<i>x</i>, fracasos antes del 3.er éxito", yName: 'P(<i>X</i> = <i>x</i>)' });
    const ng = asm('nbars', root, { title: 'NBin(3, 0.4)', sub: "P(X = x) = C(x + 2, 2)(0.4)³(0.6)ˣ" });
    bars(B, ng, P.show, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.NPMF.map((p, k) => [B.vx(k) - 0.34, B.vx(k) + 0.34, p]));
    const mg = asm('nmean', root, { title: "La media, r(1 − p)/p", sub: `${M.NB_MU.toFixed(1)} fracasos en promedio` });
    setRod(rod(mg, { r: 0.035, pal: 'red', name: 'E(X)' }), B.P(B.vx(M.NB_MU), 0, 0.25), B.P(B.vx(M.NB_MU), 0.15, 0.25));
    labels.push(mark(`E(<i>X</i>) = ${M.NB_MU.toFixed(1)}`, () => B.P(B.vx(M.NB_MU), 0.15).add(V(0.9, 0.2, 0)), "vec red"));
    // one run: trials in a row until the 3rd success
    const tg = asm('trials', root, { title: "Una ejecución", sub: "ensayos hasta el 3.er éxito: rojo un éxito, blanco un fracaso" });
    const cube = box(0.5, 0.5, 0.5, 0.05), tx = j => B.P(0, 0.16).x + 0.4 + j * 0.62;
    const cells = Array.from({ length: P.show + P.r }, (_, j) => [part(tg, cube, { pal: 'paper', tone: 'mid', name: "Un fracaso", pos: [tx(j), 6.4, 0] }), part(tg, cube, { pal: 'red', tone: 'mid', name: "Un éxito", pos: [tx(j), 6.4, 0] })]);
    cells.flat().forEach(m => { m.userData.home = null; });
    const land = ball(tg, 0.15, 'ink', "La X de esta ejecución");
    let g = { i: 0, open: 1, done: false };
    labels.push(live(() => V(tx(0) - 0.3, 7.25, 0), () => { const t = M.RUNS[g.i]; return `corrida ${g.i + 1}: ${g.done ? `${t.length - P.r} fracasos antes del 3.er éxito` : `ensayo ${g.open}…`}`; }, 'board'));
    ups.push(s => {
      g = M.nbAt(M.clk(s, 'nbin'));
      const t = M.RUNS[g.i];
      cells.forEach(([fl, sc], j) => { fl.visible = j < g.open && !t[j]; sc.visible = j < g.open && !!t[j]; });
      land.visible = g.done; const x = t.length - P.r;
      land.position.copy(B.P(B.vx(x), M.NPMF[x], 0.1)).add(V(0, 0.25, 0));
    });
  }

  // ---------- 3.5 the Poisson: 200 corps-years of horse-kick deaths, against Pois(0.61) ----------
  {
    const x0 = ST.poisson, K = M.KICKS;
    const B = pmfBoard(root, labels, { at: [x0 - 8.0, 0.2, 0], xs: K.deaths, ymax: 120, unit: [1.25, 0.046], grid: 10, tick: 20, xName: "muertes en un cuerpo-año", yName: 'corps-years' });
    const dg = asm('data', root, { title: "Los datos", sub: "muertes por coces de caballo en 10 cuerpos prusianos durante 20 años: 200 cuerpos-año" });
    const db = bars(B, dg, 5, { pal: 'blue', opacity: 1, name: "Cuerpos-año" });
    const eg = asm('expected', root, { title: "Poisson, λ = 0.61", sub: "200 × e^(−0.61) 0.61ᵏ / k!: los conteos que espera un modelo de Poisson" });
    M.EXPECT.forEach((e, k) => setRod(rod(eg, { r: 0.05, pal: 'red', name: `Esperado, ${k} muertes` }), B.P(B.vx(k) - 0.45, e, 0.25), B.P(B.vx(k) + 0.45, e, 0.25)));
    let n = 0, cnt = [0, 0, 0, 0, 0];
    labels.push(...K.deaths.map(k => live(() => B.P(B.vx(k), Math.max(cnt[k], M.EXPECT[k])).add(V(0, 0.4, 0)), () => `<span style="font-size:12px">${cnt[k]}&ensp;<span style="color:${COLOR.red}">${M.EXPECT[k].toFixed(1)}</span></span>`)));
    // the 200 corps-years: a tile each, darker for more deaths
    const gg = asm('grid', root, { title: "Cuerpos-año", sub: "un mosaico por cuerpo y año: blanco ninguna, gris una, azul dos, rojo tres o cuatro" });
    const tile = box(0.36, 0.36, 0.08, 0.02), at = i => V(x0 + 0.4 + (i % 20) * 0.4, 5.6 - Math.floor(i / 20) * 0.4, 0);
    const tiles = M.YEARS.map((d, i) => { const m = part(gg, tile, { pal: ['paper', 'dark', 'blue', 'red', 'red'][d], tone: d ? 'mid' : 'lo', name: `muertes: ${d}`, pos: [at(i).x, at(i).y, 0] }); m.userData.home = null; return m; });
    labels.push(small("20 años →", () => at(10).add(V(0, 0.45, 0))), small("10 cuerpos", () => at(180).add(V(-0.9, 1.8, 0))),
      live(() => at(190).add(V(0, -0.75, 0)), () => `${n} cuerpos-año, ${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)} muertes`, 'board'));
    ups.push(s => {
      n = M.kickN(M.clk(s, 'poisson')); cnt = M.countsAt(n);
      db.set(K.deaths.map(k => [B.vx(k) - 0.38, B.vx(k) + 0.38, cnt[k]]));
      tiles.forEach((m, i) => { m.visible = i < n; });
    });
  }

  // ---------- 3.6 linearity: 10 hats handed back at random; the number of matches averages 1 ----------
  {
    const x0 = ST.hats, N = M.HATS.n, px = i => x0 - 7.6 + i * 0.86;
    const pg = asm('people', root, { title: "Diez personas", sub: "cada una dejó un sombrero; los sombreros regresan en orden aleatorio" });
    for (let i = 0; i < N; i++) { part(pg, new THREE.CylinderGeometry(0.2, 0.3, 0.9, 20), { pal: 'paper', tone: 'mid', name: `Persona ${i + 1}`, pos: [px(i), 2.0, 0] }); ball(pg, 0.24, 'paper', `Persona ${i + 1}`).position.set(px(i), 2.75, 0); labels.push(small(`${i + 1}`, () => V(px(i), 1.25, 0))); }
    const hg = asm('hatsg', root, { title: "Los sombreros", sub: "el sombrero i en la persona i es una coincidencia (rojo); cada persona coincide con probabilidad 1/10" });
    const hatGeo = new THREE.ConeGeometry(0.28, 0.42, 20);
    const hats = Array.from({ length: N }, (_, i) => [part(hg, hatGeo, { pal: 'ink', tone: 'mid', name: `Sombrero ${i + 1}` }), part(hg, hatGeo, { pal: 'red', tone: 'hi', name: `Sombrero ${i + 1}, una coincidencia` })]);
    hats.flat().forEach(m => { m.userData.home = null; });
    const B = graphBoard(root, { at: [x0 + 1.4, 0.4, 0], x: [0, 120], y: [0, 3], unit: [0.055, 1.6], grid: [20, 0.5], ticks: [40, 1] });
    named(labels, B, { xName: 'rounds', yName: "número promedio de coincidencias" });
    const ag = asm('average', root, { title: "El promedio hasta ahora", sub: "E(coincidencias) = 10 × 1/10 = 1, sea cual sea la dependencia" });
    const avg = liveCurve(B, ag, { n: 240, r: 0.035, pal: 'ink', name: "Promedio de coincidencias" }), now = dot(ag, { r: 0.09, name: "Ahora" });
    setRod(rod(ag, { r: 0.025, pal: 'red', name: "E = 1" }), B.P(0, 1, 0.02), B.P(120, 1, 0.02));
    let k = 0;
    labels.push(mark('1', () => B.P(120, 1).add(V(0.3, 0, 0)), "vec red"),
      live(() => V(px(4.5), 0.55, 0), () => `ronda ${k + 1}, coincidencias: ${M.matches(M.SHUF[k])}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'hats'); k = M.roundIdx(c);
      const u = M.smooth(((c % M.HATS.each) / M.HATS.each) / 0.4), prev = M.SHUF[(k + M.HATS.rounds - 1) % M.HATS.rounds], cur = M.SHUF[k];
      // cur[i] = the hat person i gets back; hat h sits on person cur.indexOf(h)
      for (let h = 0; h < N; h++) {
        const x = px(prev.indexOf(h)) + (px(cur.indexOf(h)) - px(prev.indexOf(h))) * u, y = 3.2 + 0.6 * Math.sin(Math.PI * u), hit = cur.indexOf(h) === h && u > 0.98;
        hats[h].forEach((m, j) => { m.visible = j ? hit : !hit; m.position.set(x, y, 0); });
      }
      avg.set(x => M.meanSoFar(Math.min(Math.max(Math.floor(x), 0), k)), 0, Math.max(k, 0.5)); putAt(B, now, k, M.meanSoFar(k), 0.08);
    });
  }

  // ---------- 3.7 variance: a die's PMF, its mean, and the squared distances (x − μ)² as squares ----------
  {
    const x0 = ST.spread, S = 0.62;
    const B = pmfBoard(root, labels, { at: [x0 - 7.8, 1.6, 0], xs: M.DIE, ymax: 0.25, unit: [0.9, 16], grid: 0.05, tick: 0.05, xName: "<i>x</i>, un lanzamiento", yName: 'P(<i>X</i> = <i>x</i>)' });
    const dg = asm('die', root, { title: "Un dado justo", sub: "cada cara 1/6" });
    bars(B, dg, 6, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.DIE.map(x => [B.vx(x) - 0.35, B.vx(x) + 0.35, 1 / 6]));
    const mg = asm('dmean', root, { title: "μ = 3.5", sub: "el punto de equilibrio" });
    wedge(mg, 'red', 'μ').position.copy(B.P(B.vx(M.D_MU), 0)).add(V(0, -0.42, 0.1));
    const sg = asm('dsd', root, { title: "σ = √(35/12)", sub: `${M.D_SD.toFixed(3)}: una distancia típica a la media` });
    bracket(sg, 'ink', "μ ± σ").set(B.P(B.vx(M.D_MU - M.D_SD), 0.21, 0.2), B.P(B.vx(M.D_MU + M.D_SD), 0.21, 0.2));
    labels.push(mark(`μ = ${M.D_MU}`, () => B.P(B.vx(M.D_MU), 0).add(V(0, -1.0, 0)), "vec red"), mark(`σ = ${M.D_SD.toFixed(2)}`, () => B.P(B.vx(M.D_MU + M.D_SD), 0.21).add(V(0.8, 0, 0))));
    // the squares: side |x − μ|, area (x − μ)²; their average area is the variance
    const qg = asm('squares', root, { title: "Las distancias al cuadrado", sub: "(x − μ)² para cada cara; su promedio, ponderado con 1/6 cada una, es Var(X) = 35/12" });
    const sq = M.DIE.map(x => { const d = Math.abs(x - M.D_MU); const m = part(qg, box(d * S, d * S, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: `(${x} − 3.5)² = ${(d * d).toFixed(2)}` }); m.position.set(x0 + 0.6 + (x - 1) * 1.25, 1.6 + d * S / 2, 0); m.userData.home = null; return m; });
    const hi = M.DIE.map((x, i) => { const m = part(qg, box(Math.abs(x - M.D_MU) * S + 0.02, Math.abs(x - M.D_MU) * S + 0.02, 0.12, 0.02), { pal: 'red', tone: 'hi', name: `(${x} − 3.5)²` }); m.position.copy(sq[i].position); m.userData.home = null; return m; });
    labels.push(...M.DIE.map((x, i) => small(`${x}:&ensp;${((x - M.D_MU) ** 2).toFixed(2)}`, () => V(x0 + 0.6 + i * 1.25, 1.1, 0))),
      mark(`área promedio = ${(M.D_VAR).toFixed(3)} = Var(<i>X</i>)`, () => V(x0 + 3.7, 4.3, 0), 'board'));
    let k = 0;
    ups.push(s => { k = M.faceAt(M.clk(s, 'spread')); hi.forEach((m, i) => { m.visible = i === k; }); sq.forEach((m, i) => { m.visible = i !== k; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
