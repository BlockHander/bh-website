// The figure: one scene per idea, spread along +x. A landscape cut open to show what people settle near (a river,
// fertile soil, groundwater, coal, ore); a seismogram and energy cubes for quakes of magnitude 6, 7 and 8; life-cycle
// emissions of six ways to make electricity; a simulated fishery fished gently and too hard; and the ozone hole
// opening and closing as chlorine rises and falls.
// Colour code: red for what the page is about (the ore, the quake, coal, the overfished stock, chlorine), blue for
// water and the second quantity (the river and aquifer, the sustainable stock, the ozone layer).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, slab, ring, tube, path, guide, prng } from '../es.js';
import * as M from './model.js';

export const ST = { land: 0, hazards: 28, energy: 56, sustain: 84, ozone: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 24, 16);

  // ---------- 8.1 a landscape cut open: what people settle near ----------
  {
    const x0 = ST.land, D = 3, r = prng(31);
    const ld = asm('ground', root, { title: "La tierra", sub: "montañas, un valle fluvial y una costa" });
    part(ld, slab([[-8, -3], [8, -3], [8, -0.4], [5.2, -0.4], [4, 0], [-1.5, 0], [-3, 0.6], [-4.5, 2.6], [-5.6, 3.4], [-6.6, 2.6], [-8, 1.6]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Roca" });
    const sl = asm('soil', root, { title: "Suelo fértil de llanura de inundación", sub: "depositado por las crecidas: las primeras granjas crecieron en suelos como este" });
    part(sl, slab([[-1.5, -0.45], [4, -0.45], [4, 0.02], [-1.5, 0.02]], D + 0.04), { pal: 'dark', tone: 'mid', pos: [x0, 0, 0], name: "Suelo" });
    const aq = asm('aquifer', root, { title: "Un acuífero", sub: "roca porosa que contiene agua subterránea, a la que se llega con pozos" });
    part(aq, slab([[-3, -1.6], [5, -1.6], [5, -1.0], [-3, -1.0]], D + 0.04), { pal: 'blue', tone: 'lo', pos: [x0, 0, 0], name: "Agua subterránea", mat: shadeMat('blue', { opacity: 0.75 }) });
    const co = asm('seam', root, { title: "Una veta de carbón", sub: "plantas de pantano enterradas y comprimidas durante millones de años" });
    part(co, slab([[-2, -2.5], [6, -2.5], [6, -2.15], [-2, -2.15]], D + 0.04), { pal: 'ink', tone: 'mid', pos: [x0, 0, 0], name: "Carbón" });
    const or = asm('ore', root, { title: "Un yacimiento de mena", sub: "metales concentrados por fluidos calientes alrededor de magma antiguo, bajo las montañas" });
    for (let i = 0; i < 9; i++) part(or, new THREE.DodecahedronGeometry(0.22 + 0.12 * r()), { pal: 'red', tone: 'hi', pos: [x0 - 5.6 + 1.6 * (r() - 0.5), 0.2 + 1.8 * r(), D / 2 - 0.1], name: "Mena" });
    const oc = asm('ocean', root, { title: "La costa", sub: "puertos, pesca y comercio" });
    part(oc, box(2.8, 0.36, D, 0.01), { pal: 'blue', tone: 'mid', pos: [x0 + 6.6, -0.2, 0], name: "Mar", mat: shadeMat('blue', { opacity: 0.6 }) });
    const tw = asm('town', root, { title: "Un pueblo", sub: "junto a un río, en terreno plano y fértil, cerca de la costa" });
    [[0.4, 0.5], [0.95, 0.8], [1.5, 0.6], [2.1, 1.0], [2.7, 0.55]].forEach(([x, h]) => part(tw, box(0.45, h, 0.45, 0.01), { pal: 'paper', tone: 'hi', pos: [x0 + x, h / 2 + 0.02, -0.7], name: "Edificio" }));
    const rv = asm('river', root, { title: "Un río", sub: "agua dulce, transporte, energía y crecidas fértiles; también peligro de inundación" });
    const bank = [V(x0 - 4.6, 2.65, 0.3), V(x0 - 3, 0.7, 0.4), V(x0 - 1.4, 0.08, 0.5), V(x0 + 2, 0.08, 0.6), V(x0 + 5.3, -0.2, 0.6)];
    tube(rv, bank, { r: 0.09, pal: 'blue', tone: 'mid', name: "Río" });
    const rp = path(bank), drops = [...Array(8)].map((_, i) => ({ ph: i / 8, m: mover(rv, ball, { pal: 'blue', tone: 'hi', name: "Agua" }) }));
    const wl = asm('well', root, { title: "Un pozo", sub: "bombear agua subterránea más rápido de lo que la lluvia la repone baja el nivel freático" });
    part(wl, cyl(0.06, 1.3, 10), { pal: 'ink', tone: 'hi', pos: [x0 + 3.4, -0.55, 0.9], name: "Pozo" });
    const wd = mover(wl, ball, { pal: 'blue', tone: 'hi', name: "Agua" });
    ups.push(s => {
      const u0 = s.c / M.LAND.run;
      drops.forEach(d => { const u = M.frac(u0 + d.ph); rp.at(u, d.m.position); d.m.position.y += 0.1; d.m.scale.setScalar(0.1 * ends(u, 0.06)); });
      const u = M.frac(u0 * 3); wd.position.set(x0 + 3.4, -1.25 + 1.4 * u, 0.9); wd.scale.setScalar(0.09 * ends(u, 0.1));
    });
    labels.push(mark('mountains', () => V(x0 - 5.6, 4.0, 0), 'tick'), mark('valley', () => V(x0 + 1.2, 2.0, 0), 'tick'), mark('coast', () => V(x0 + 6.6, 0.8, 0), 'tick'),
      mark('ore', () => V(x0 - 5.6, -0.5, D / 2), 'vec red'), mark('groundwater', () => V(x0 + 1, -1.3, D / 2 + 0.1), 'tick'), mark('coal', () => V(x0 + 2, -2.8, D / 2 + 0.1), 'tick'));
  }

  // ---------- 8.2 earthquakes: ground motion ×10 and energy ×32 per magnitude ----------
  {
    const x0 = ST.hazards, B = graphBoard(root, { at: [x0 - 7.6, 0.6, 0], x: [0, 30], y: [-3.4, 3.4], unit: [0.2, 0.55], grid: [5, 1], axes: false });
    const sg = asm('seismo', root, { title: "Un sismograma", sub: "la misma estación, sismos de magnitud 6, 7 y 8: cada oscilación es 10× la anterior" });
    curve(B, sg, () => 0, 0, 30, { pal: 'dark', tone: 'lo', r: 0.015, name: "Línea base" });
    const lc = liveCurve(B, sg, { n: 700, pal: 'red', r: 0.025, name: "Movimiento del suelo" });
    const cubes = [6, 7, 8].map((m, i) => {
      const g = asm(`m${m}`, root, { title: `Magnitud ${m}`, sub: i ? `cerca de ${Math.round(M.ENERGY_STEP)}× la energía de la magnitud ${m - 1}` : "la más pequeña dibujada" });
      const s = 0.32 * Math.cbrt(M.ENERGY_STEP) ** i;
      part(g, box(s, s, s, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 0.6 + [0, 1.4, 4.1][i], -3.6 + s / 2, 0], name: `Energía, magnitud ${m}` });
      labels.push(mark(`M${m}`, () => V(x0 + 0.6 + [0, 1.4, 4.1][i], -4.0, s / 2 + 0.1), 'tick'));
      return part(g, box(s * 1.01, s * 1.01, s * 1.01, 0.02), { pal: 'red', tone: 'hi', pos: [x0 + 0.6 + [0, 1.4, 4.1][i], -3.6 + s / 2, 0], name: `Magnitud ${m} ahora` });
    });
    cubes.forEach(c => { c.userData.home = null; });
    let mNow = 6;
    const wave = (A, x) => { const t = x - 4; return t < 0 ? 0 : A * Math.exp(-t / 6) * Math.sin(TAU * t / 1.3) * Math.min(1, t / 0.6); };
    ups.push(s => {
      const m = mNow = M.magAt(s.c), u = M.magU(s.c), A = 0.003 * M.AMP_STEP ** (m - 6 + 1.5);   // 0.095, 0.95, 9.5 board units: clipped at the top
      lc.set(x => Math.max(-3.4, Math.min(3.4, wave(A, x))), 0, 30 * Math.min(1, u / 0.8));
      cubes.forEach((c, i) => { c.visible = i === m - 6; });
    });
    labels.push({ cls: 'vec red', html: '', at: () => B.P(7, 3.0, 0.1), text: () => `magnitude ${mNow}` }, mark("energía liberada", () => V(x0 + 3, -0.4, 0), 'tick'));
  }

  // ---------- 8.3 life-cycle emissions of electricity ----------
  {
    const x0 = ST.energy, w = 1.2, gap = 0.5, H = 6.4 / 820;
    const bs = M.LIFE.map((L, i) => {
      const g = asm(L.key, root, { title: L.name, sub: `cerca de ${L.g} g de CO₂ equivalente por kWh, de la extracción al desecho` });
      const x = x0 - 4.2 + i * (w + gap);
      labels.push(mark(L.key, () => V(x, -3.7, 0.7), 'tick'), mark(`${L.g}`, () => V(x, -3.2 + L.g * H + 0.4, 0.7), 'tick'));
      return { L, m: mover(g, box(1, 1, 1, 0.02), { pal: L.key === 'coal' ? 'red' : L.key === 'gas' ? 'dark' : 'blue', tone: 'mid', name: L.name }), x };
    });
    const ax = asm('axis3', root, { title: "Gramos de CO₂ equivalente por kWh", sub: "Medianas del ciclo de vida del IPCC AR5" });
    part(ax, box(11, 0.04, 1.4, 0.005), { pal: 'ink', tone: 'hi', pos: [x0, -3.22, 0], name: "Base" });
    ups.push(s => { const u = M.frac(s.c / M.ENERGY.run), f = M.smooth(u / 0.35) * Math.min(1, (1 - u) / 0.06 + 0.0001);
      bs.forEach(b => { const h = Math.max(0.02, b.L.g * H * Math.max(0.02, f)); b.m.scale.set(w, h, 1.2); b.m.position.set(b.x, -3.2 + h / 2, 0); }); });
    labels.push(mark("g CO₂e por kWh", () => V(x0 - 4.6, 3.9, 0), 'axis'));
  }

  // ---------- 8.4 a fishery, simulated: fished gently, and too hard ----------
  {
    const x0 = ST.sustain, B = graphBoard(root, { at: [x0 - 5.4, -3.2, 0], x: [0, 50], y: [0, 110], unit: [0.21, 0.06], grid: [10, 20], axes: false });
    const cp = asm('capacity', root, { title: "Lo máximo que el mar puede contener", sub: `${M.FISH.K} miles de toneladas de peces (números inventados)` });
    const gl = guide(cp); gl.set(B.P(0, M.FISH.K, 0.02), B.P(50, M.FISH.K, 0.02));
    const lo = asm('gentle', root, { title: `Captura de ${M.FISH.low} al año`, sub: `por debajo de los ${M.MSY} que los peces pueden reponer: la población se estabiliza` });
    const hi = asm('hard', root, { title: `Captura de ${M.FISH.high} al año`, sub: `más de lo que los peces pueden reponer: la población colapsa` });
    const lcL = liveCurve(B, lo, { pal: 'blue', r: 0.045, name: "Población, captura moderada" }), lcH = liveCurve(B, hi, { pal: 'red', r: 0.045, name: "Población, captura excesiva" });
    const dL = dot(lo, { r: 0.12, pal: 'blue', name: "Ahora" }), dH = dot(hi, { r: 0.12, pal: 'red', name: "Ahora" }); dL.userData.home = dH.userData.home = null;
    ups.push(s => {
      const y = Math.max(0.02, M.fishY(s.c));
      lcL.set(x => M.at(M.LOW, x), 0, y); lcH.set(x => M.at(M.HIGH, x), 0, y);
      dL.position.copy(B.P(y, M.at(M.LOW, y), 0.08)); dH.position.copy(B.P(y, M.at(M.HIGH, y), 0.08));
    });
    labels.push(...[0, 10, 20, 30, 40, 50].map(t => mark(`${t}`, () => B.P(t, 0).add(V(0, -0.35, 0)), 'tick')),
      ...[0, 50, 100].map(n => mark(`${n}`, () => B.P(0, n).add(V(-0.45, 0, 0)), 'tick')),
      mark('years', () => B.P(25, 0).add(V(0, -0.85, 0)), 'axis'), mark("peces (miles de toneladas)", () => B.P(0, 110).add(V(1.6, 0.4, 0)), 'axis'));
  }

  // ---------- 8.5 the ozone hole opens and closes with chlorine ----------
  {
    const x0 = ST.ozone, B = graphBoard(root, { at: [x0 - 7.6, -3.0, 0], x: [0, 120], y: [0, 4], unit: [0.065, 1.4], grid: [20, 1], axes: false });
    const X = t => t - M.OZ.t0;
    const ch = asm('chlorine', root, { title: "Cloro en la estratosfera", sub: "de los CFC; con su máximo a finales de la década de 1990 y descendiendo desde entonces (esquemático)" });
    const lc = liveCurve(B, ch, { pal: 'red', r: 0.045, name: "Cloro" });
    const mp = asm('protocol', root, { title: "El Protocolo de Montreal, 1987", sub: "todos los países acordaron eliminar gradualmente los CFC" });
    const g1 = guide(mp); g1.set(B.P(X(M.MONTREAL), 0, 0.02), B.P(X(M.MONTREAL), 4, 0.02));
    const oz = asm('ozone', root, { title: "La capa de ozono sobre la Antártida", sub: "absorbe la luz ultravioleta dañina del Sol" });
    const R = 2.4, cx = x0 + 4.6;
    part(oz, ring(0, 0.5, 0.06, 48), { pal: 'board', tone: 'mid', pos: [cx, 0.4, -0.05], name: "Antártida" }).scale.setScalar(R * 0.55 / 0.5);
    const layer = mover(oz, ring(0, R, 0.12, 96), { pal: 'blue', tone: 'mid', name: "Ozono", mat: shadeMat('blue', { opacity: 0.8 }) });
    const ho = asm('hole', root, { title: "El agujero de ozono", sub: `de regreso a los niveles de 1980 hacia ${M.RECOVER.antarctic}` });
    const hole = mover(ho, ring(0, 1, 0.13, 96), { pal: 'red', tone: 'hi', name: "Agujero de ozono", mat: shadeMat('red', { opacity: 0.35 }) });
    let tNow = M.OZ.t0;
    ups.push(s => {
      tNow = M.ozT(s.c);
      lc.set(x => M.chlorine(x + M.OZ.t0), 0, X(tNow));
      const h = 0.1 + 1.6 * M.holeAt(tNow);
      layer.position.set(cx, 0.4, 0); hole.position.set(cx, 0.4, 0.01); hole.scale.setScalar(h); hole.visible = M.holeAt(tNow) > 0.01;
    });
    labels.push(...[1960, 1980, 2000, 2020, 2040, 2060, 2080].map(t => mark(`${t}`, () => B.P(X(t), 0).add(V(0, -0.35, 0)), 'tick')),
      mark("cloro (esquemático)", () => B.P(0, 4).add(V(1.4, 0.4, 0)), 'axis'), mark("Protocolo de Montreal", () => B.P(X(M.MONTREAL), 3.6).add(V(1.6, 0, 0)), 'tick'),
      { cls: 'vec red', html: '', at: () => V(cx, 0.4 + R + 0.5, 0.1), text: () => `${Math.floor(tNow)}` }, mark("Antártida", () => V(cx, 0.4 - R - 0.4, 0.1), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
