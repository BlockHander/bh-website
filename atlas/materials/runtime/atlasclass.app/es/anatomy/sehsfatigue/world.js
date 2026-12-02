// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The nerve-to-muscle chain, a muscle fiber and an ice bath as paper solids (../body.js); traces on graph paper (../kit.js).
// Colour code: red is what the page is about (the fatigue: falling power, depletion, H⁺, the dangerous heat, the plan or
// recovery named); blue the second thing (the comparison: with carbohydrate, with fluids, the fast component,
// passive recovery, the cold water). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region, bars } from '../kit.js';
import { V, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, person, along, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { sprints: 0, chain: 40, pcr: 80, glycogen: 120, acid: 160, heat: 200, epoc: 240, resynth: 280, lactate: 320, cold: 360, over: 400 };

const TAU = 2 * Math.PI;
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = (Array.isArray(k) ? k.includes(i) : i === k) ? RED : mats[i][j]; }));
}
const free = m => { m.userData.home = null; return m; };
// a graph traced from a to b over the run: the curves grow together, then reset (as the sibling chapters do)
const traceT = (u, a, b) => a + (b - a) * 0.999 * smooth(0.03, 0.86, u);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: ten repeated sprints, peak power falling ----------
  {
    const X = ST.sprints;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.SPR.n], y: [0, 1100], unit: [1.5, 0.0065], grid: [1, 100], ticks: [1, 200] });
    const sg = asm('power', root, { title: "Potencia máxima, sprint por sprint", sub: `${M.SPR.n} sprints de ${M.SPR.work} s con ${M.SPR.rest} s de descanso (hipotético)` });
    const br = bars(B, sg, M.SPR.n, { pal: 'red', depth: 0.4 });
    const lg = asm('index', root, { title: "Índice de fatiga", sub: "(máximo − mínimo) ÷ máximo × 100" });
    for (const p of [M.P_PEAK, M.P_LOW]) setRod(rod(lg, { pal: 'dark', r: 0.04, tone: 'mid', name: `${p} W` }), B.P(0, p, 0.45), B.P(M.SPR.n, p, 0.45));
    let k = 0;
    labels.push(...B.tickLabels({ xName: 'sprint', yName: "potencia máxima (W)", xTicks: false }), ...M.POWER.map((_, i) => mark(`${i + 1}`, () => B.P(i + 0.5, 0).add(V(0, -0.4, 0)), 'tick')),
      mark(`pico ${M.P_PEAK} W`, () => B.P(M.SPR.n, M.P_PEAK).add(V(1.4, 0, 0)), 'tick'), mark(`mínimo ${M.P_LOW} W`, () => B.P(M.SPR.n, M.P_LOW).add(V(1.4, 0, 0)), 'tick'),
      live(() => k > 0 ? B.P(k - 0.5, M.POWER[k - 1], 0.5).add(V(0, 0.5, 0)) : null, () => `${M.POWER[k - 1]} W`, "vec red"),
      live(() => k >= M.SPR.n ? B.P(M.SPR.n / 2, 1100, 0.1).add(V(0, 0.5, 0)) : null, () => `índice de fatiga ${M.f(M.FI, 1)}%`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'sprints'), out = 1 - smooth(0.93, 0.99, u), g = i => smooth(0.04 + 0.075 * i, 0.09 + 0.075 * i, u) * out;
      k = M.POWER.filter((_, i) => g(i) > 0.5).length;
      br.set(M.POWER.map((p, i) => [i + 0.15, i + 0.85, p * g(i)]));
    });
  }

  // ---------- central and peripheral fatigue: the chain from brain to muscle fiber ----------
  {
    const X = ST.chain, tmp = V(), lists = [];
    const path = [V(X - 8, 7.6, 0), V(X - 8, 2.4, 0), V(X - 6.5, 1.6, 0), V(X - 1, 1.6, 0), V(X + 2.6, 1.8, 0), V(X + 3.4, 1.8, 0), V(X + 9.4, 1.8, 0)];
    const add = (c, build) => { const g = asm(c.key, root, { title: c.name, sub: `${c.side}: ${c.is}` }); build(g); lists.push(meshes(g)); };
    add(M.CHAIN[0], g => ball(g, 1.6, [X - 8, 8.4, 0], { name: "Corteza motora", s: [1.25, 1, 1] }));
    add(M.CHAIN[1], g => stick(g, V(X - 8, 7.2, 0), V(X - 8, 2.2, 0), 0.45, { name: "Médula espinal" }));
    add(M.CHAIN[2], g => tube(g, [V(X - 8, 2.2, 0), V(X - 6.8, 1.6, 0), V(X - 1, 1.6, 0), V(X + 2.8, 1.8, 0)], 0.18, { name: "Axón de la neurona motora" }));
    add(M.CHAIN[3], g => part(g, cyl(0.7, 0.3, 24), { pal: 'dark', name: "Unión neuromuscular", pos: [X + 3.1, 1.8, 0], rot: [0, 0, Math.PI / 2] }));
    add(M.CHAIN[4], g => { part(g, cyl(1.2, 6, 32), { name: "Fibra muscular", pos: [X + 6.4, 1.8, 0], rot: [0, 0, Math.PI / 2] }); for (let j = 0; j < 12; j++) part(g, cyl(1.21, 0.06, 32), { pal: 'dark', name: "Estriación", pos: [X + 3.8 + 0.48 * j + 0.2, 1.8, 0], rot: [0, 0, Math.PI / 2] }); });
    const light = lighter(lists, RED);
    const ap = asm('signals', root, { title: "Potenciales de acción", sub: "el impulso del cerebro; con fatiga central se debilita antes de llegar al músculo" });
    const sig = swarm(ap, TOKEN, 6, { pal: 'blue', tone: 'hi', name: "Potencial de acción", o: [X, 4, 0], r: 12 });
    let central = true;
    labels.push(...M.CHAIN.map((c, i) => mark(c.name.toLowerCase(), () => [V(X - 5.2, 9.4, 0), V(X - 6.6, 4.8, 0), V(X - 2, 0.6, 0.6), V(X + 3.1, 3.2, 0), V(X + 6.4, -0.2, 1.4)][i], 'tick')),
      live(() => central ? V(X - 4, 10.8, 0) : null, () => "fatiga central: cerebro, médula espinal, neuronas motoras", "vec red"),
      live(() => central ? null : V(X + 5, 4.6, 0), () => "fatiga periférica: unión y fibra muscular", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'chain') / M.RUN.chain, half = frac(c) < 0.5; central = half; light(half ? [0, 1, 2] : [3, 4]);
      sig.begin(); for (let i = 0; i < 6; i++) { const t = frac(3 * c + i / 6); along(path, t, tmp); sig.put(tmp.x, tmp.y, 0.5, 1.6 * ends(t, 0.06)); } sig.end();
    });
  }

  // ---------- phosphocreatine: used up in a 10 s sprint, rebuilt in recovery ----------
  {
    const X = ST.pcr;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.PCR.span], y: [0, 100], unit: [0.08, 0.07], grid: [10, 10], ticks: [30, 25] });
    const sw = asm('sprint', root, { title: "El sprint", sub: `${M.PCR.sprint} s máximos` });
    region(B, sw, { pal: 'red', opacity: 0.2 }).set(() => 0, () => 100, 0, M.PCR.sprint);
    setRod(rod(sw, { pal: 'red', r: 0.04, tone: 'mid', name: "Final del sprint" }), B.P(M.PCR.sprint, 0, 0.04), B.P(M.PCR.sprint, 100, 0.04));
    const pg = asm('pcrline', root, { title: "Fosfocreatina muscular", sub: `% de la reserva en reposo; se reconstruye con un tiempo medio de unos ${M.PCR.half} s (ilustrativo)` });
    const cv = liveCurve(B, pg, { pal: 'red', r: 0.06, name: "Fosfocreatina", n: 240 }), hd = free(dot(pg, { r: 0.17, pal: 'red', name: "Ahora" }));
    const rg = asm('resttimes', root, { title: "Intervalos de descanso", sub: "qué parte de la PCr usada se ha recuperado después de cada uno" });
    const ticks = M.REST_TIMES.map(r => { const m = rod(rg, { pal: 'blue', r: 0.03, name: `${r} s de descanso` }); setRod(m, B.P(M.PCR.sprint + r, 0, 0.05), B.P(M.PCR.sprint + r, M.pcrAt(M.PCR.sprint + r), 0.05)); return m; });
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'seconds', yName: "PCr (% del reposo)" }), mark('sprint', () => B.P(M.PCR.sprint / 2, 104, 0.1), "vec red"), mark('illustrative', () => B.P(M.PCR.span, 100).add(V(-1, 0.4, 0)), 'tick'),
      ...M.REST_TIMES.map(r => live(() => t >= M.PCR.sprint + r ? B.P(M.PCR.sprint + r, M.pcrAt(M.PCR.sprint + r), 0.1).add(V(0.2, -0.9, 0)) : null, () => `${r} s: ${M.f(M.restored(r), 0)}% recuperado`, "vec blue")),
      live(() => B.P(t, M.pcrAt(t), 0.1).add(V(0.6, 0.7, 0)), () => `${M.f(M.pcrAt(t), 0)}%`, 'board'));
    ups.push(s => { t = traceT(M.U(s, 'pcr'), 0, M.PCR.span); cv.visible = t > 0.3; if (cv.visible) cv.set(M.pcrAt, 0, t); putAt(B, hd, t, M.pcrAt(t), 0.1); ticks.forEach((m, i) => { m.visible = t >= M.PCR.sprint + M.REST_TIMES[i]; }); });
  }

  // ---------- glycogen depletion on a long ride, with and without carbohydrate ----------
  {
    const X = ST.glycogen;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.GLY.span], y: [0, 130], unit: [0.085, 0.055], grid: [15, 10], ticks: [30, 40] });
    const wo = asm('without', root, { title: "Sin carbohidratos durante el recorrido", sub: `el glucógeno escasea después de unos ${Math.round(M.wallAt(M.GLY.without))} min (ilustrativo)` });
    const c1 = liveCurve(B, wo, { pal: 'red', r: 0.06, name: "Glucógeno, solo agua" });
    const wi = asm('with', root, { title: `${M.CARB_H} g de carbohidrato por hora`, sub: "la glucosa en sangre ahorra glucógeno muscular y mantiene alimentado el cerebro" });
    const c2 = liveCurve(B, wi, { pal: 'blue', r: 0.06, name: `Glucógeno, ${M.CARB_H} g/h` });
    const wl = asm('wall', root, { title: "“Chocar con el muro”", sub: "glucógeno casi agotado: el ritmo debe bajar a lo que puede sostener la grasa" });
    setRod(rod(wl, { pal: 'dark', r: 0.04, tone: 'mid', name: "La pared" }), B.P(0, M.GLY.wall, 0.05), B.P(M.GLY.span, M.GLY.wall, 0.05));
    let t = 0;
    labels.push(...B.tickLabels({ xName: "minutos de pedaleo", yName: "glucógeno muscular (mmol/kg)" }), mark('illustrative', () => B.P(M.GLY.span, 130).add(V(-1, 0.4, 0)), 'tick'),
      mark("“el muro”", () => B.P(M.GLY.span - 15, M.GLY.wall + 7, 0.1), 'tick'),
      live(() => t > 20 ? B.P(Math.min(t, M.GLY.without - 10), M.glyAt(Math.min(t, M.GLY.without - 10), M.GLY.without), 0.1).add(V(-1.0, -0.6, 0)) : null, () => "solo agua", "vec red"),
      live(() => t > 20 ? B.P(t, M.glyAt(t, M.GLY.with), 0.1).add(V(0.4, 0.6, 0)) : null, () => `${M.CARB_H} g/h`, "vec blue"));
    ups.push(s => { t = traceT(M.U(s, 'glycogen'), 0, M.GLY.span); for (const [c, T] of [[c1, M.GLY.without], [c2, M.GLY.with]]) { c.visible = t > 1; if (c.visible) c.set(x => M.glyAt(x, T), 0, t); } });
  }

  // ---------- H⁺: a muscle fiber filling with hydrogen ions as its pH falls ----------
  {
    const X = ST.acid, Y = 4, N = 60;
    const fb = asm('cell', root, { title: "Dentro de una fibra muscular", sub: "el sarcoplasma, donde ocurre la glucólisis" });
    part(fb, cyl(3.4, 11, 40), { name: "Fibra muscular", pos: [X - 1.5, Y, 0], rot: [0, 0, Math.PI / 2], mat: fader('paper', 0.35) });
    const hg = asm('hions', root, { title: "Iones de hidrógeno (H⁺)", sub: "se liberan cuando la glucólisis funciona rápido; bajan el pH" });
    const hs = swarm(hg, TOKEN, N, { pal: 'red', tone: 'hi', name: "Ion H⁺", o: [X - 1.5, Y, 0], r: 8 });
    let seed = 5; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const pos = Array.from({ length: N }, () => { const a = TAU * rand(), r = 2.9 * Math.sqrt(rand()); return [X - 6.5 + 10 * rand(), Y + r * Math.cos(a), r * Math.sin(a), rand()]; });
    const gg = asm('gauge', root, { title: "pH", sub: `${M.f(M.PH.rest, 1)} en reposo a cerca de ${M.f(M.PH.end, 1)} después de un minuto intenso (hipotético)` });
    const GX = X + 6.4, py = ph => Y - 3 + 6 * (ph - 6.4) / 0.8;
    slab(gg, 0.6, 6.4, 0.6, [GX, Y, 0], { pal: 'base', name: "Escala de pH" });
    const needle = free(slab(gg, 1.6, 0.18, 0.8, [GX, py(M.PH.rest), 0], { pal: 'red', name: "pH actual" }));
    let ph = M.PH.rest;
    labels.push(...[6.4, 6.6, 6.8, 7.0, 7.2].map(v => mark(M.f(v, 1), () => V(GX + 1.0, py(v), 0), 'tick')), mark('pH', () => V(GX, Y + 4.0, 0), 'axis'),
      live(() => V(X - 1.5, Y + 4.4, 0), () => `pH ${M.f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L`, 'board'), mark('H⁺', () => V(X - 7.6, Y + 2.6, 0), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'acid'), c = M.clk(s, 'acid') / M.RUN.acid; ph = M.phAt(u);
      const n = Math.round(N * M.hplus(ph) / M.hplus(M.PH.end));
      hs.begin(); pos.forEach(([x, y, z, q], i) => { if (i < n) hs.put(x + 0.3 * Math.sin(TAU * (2 * c + q)), y + 0.25 * Math.cos(TAU * (c + q)), z, 1.3); }); hs.end();
      needle.position.y = py(ph);
    });
  }

  // ---------- heat and dehydration: core temperature in a run in the heat ----------
  {
    const X = ST.heat;
    const B = graphBoard(root, { at: [X - 8, -36.5 * 1.6, 0], x: [0, M.HEAT.span], y: [36.5, 41], unit: [0.25, 1.6], grid: [5, 0.5], ticks: [10, 1] });
    const dg = asm('dry', root, { title: "Sin beber", sub: "deshidratado: menos sudor y flujo sanguíneo en la piel, así que la temperatura central sube más" });
    const c1 = liveCurve(B, dg, { pal: 'red', r: 0.06, name: "Temperatura central, sin líquidos" });
    const fg = asm('fluids', root, { title: "Beber para reponer el sudor", sub: "volumen plasmático mantenido: la temperatura central se estabiliza más baja" });
    const c2 = liveCurve(B, fg, { pal: 'blue', r: 0.06, name: "Temperatura central, con líquidos" });
    const cg = asm('critical', root, { title: "Temperatura central crítica", sub: `alrededor de ${M.HEAT.critical} °C, el cerebro corta el impulso a los músculos` });
    setRod(rod(cg, { pal: 'dark', r: 0.04, tone: 'mid', name: `${M.HEAT.critical} °C` }), B.P(0, M.HEAT.critical, 0.05), B.P(M.HEAT.span, M.HEAT.critical, 0.05));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "temperatura central (°C)" }), mark('illustrative', () => B.P(M.HEAT.span, 41).add(V(-1, 0.4, 0)), 'tick'),
      mark(`${M.HEAT.critical} °C`, () => B.P(3, M.HEAT.critical + 0.2, 0.1), 'tick'),
      live(() => t > 5 ? B.P(t, M.coreAt(t, M.HEAT.dry), 0.1).add(V(0, 0.6, 0)) : null, () => `sin líquido ${M.f(M.coreAt(t, M.HEAT.dry), 1)} °C`, "vec red"),
      live(() => t > 5 ? B.P(t, M.coreAt(t, M.HEAT.fluids), 0.1).add(V(0, -0.6, 0)) : null, () => `con líquido ${M.f(M.coreAt(t, M.HEAT.fluids), 1)} °C`, "vec blue"));
    ups.push(s => { t = traceT(M.U(s, 'heat'), 0, M.HEAT.span); for (const [c, top] of [[c1, M.HEAT.dry], [c2, M.HEAT.fluids]]) { c.visible = t > 0.3; if (c.visible) c.set(x => M.coreAt(x, top), 0, t); } });
  }

  // ---------- EPOC: oxygen in recovery, fast and slow components ----------
  {
    const X = ST.epoc;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.EP.span], y: [0, 2.6], unit: [0.5, 2.7], grid: [2, 0.25], ticks: [5, 0.5] });
    const sg = asm('slow', root, { title: M.EPOC_PHASES[1].name, sub: `${M.EPOC_PHASES[1].when}: ${M.EPOC_PHASES[1].does}` });
    region(B, sg, { pal: 'red', opacity: 0.3 }).set(() => M.EP.rest, t => M.EP.rest + M.epSlow(t), 0, M.EP.span);
    const fg = asm('fast', root, { title: M.EPOC_PHASES[0].name, sub: `${M.EPOC_PHASES[0].when}: ${M.EPOC_PHASES[0].does}` });
    region(B, fg, { pal: 'blue', opacity: 0.35 }).set(t => M.EP.rest + M.epSlow(t), M.vo2At, 0, M.EP.span);
    const vg = asm('recvo2', root, { title: "Consumo de oxígeno en la recuperación", sub: `bajando de nuevo hacia ${M.EP.rest} L/min en reposo` });
    curve(B, vg, M.vo2At, 0, M.EP.span, { pal: 'ink', r: 0.05, name: "Consumo de oxígeno" });
    curve(B, vg, () => M.EP.rest, 0, M.EP.span, { pal: 'dark', r: 0.03, tone: 'mid', name: "Consumo en reposo" });
    const hd = free(dot(vg, { r: 0.17, pal: 'ink', name: "Ahora" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: "minutos después del ejercicio", yName: "consumo de O₂ (L/min)" }), mark('hypothetical', () => B.P(M.EP.span, 2.6).add(V(-1, 0.4, 0)), 'tick'),
      mark(`rápido: ${M.f(M.EP_FAST, 1)} L`, () => B.P(1.6, 1.4, 0.1), "vec blue"), mark(`lento: ${M.f(M.EP_SLOW, 1)} L`, () => B.P(9, 0.55, 0.1), "vec red"), mark('resting', () => B.P(26, M.EP.rest - 0.12, 0.1), 'tick'),
      live(() => B.P(t, M.vo2At(t), 0.1).add(V(0.8, 0.5, 0)), () => `${M.f(t, 1)} min: ${M.f(M.vo2At(t), 2)} L/min`, 'board'));
    ups.push(s => { t = M.EP.span * 0.999 * smooth(0.02, 0.92, M.U(s, 'epoc')) ** 2; putAt(B, hd, t, M.vo2At(t), 0.12); });
  }

  // ---------- glycogen resynthesis over 48 hours ----------
  {
    const X = ST.resynth, cs = [], lists = [];
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.RS.span], y: [0, 130], unit: [0.32, 0.055], grid: [4, 10], ticks: [12, 40] });
    M.RS_PLANS.forEach((p, i) => { const g = asm(p.key, root, { title: p.name, sub: `unos ${p.rate} mmol/kg por hora${p.delay ? ` después de un retraso de ${p.delay} h` : ''} (ilustrativo)` }); cs.push(liveCurve(B, g, { pal: ['red', 'blue', 'dark'][i], r: 0.06, name: p.name })); lists.push(meshes(g)); });
    const fl = asm('full', root, { title: "Reservas llenas", sub: `${M.RS.full} mmol/kg (ilustrativo)` });
    setRod(rod(fl, { pal: 'dark', r: 0.03, tone: 'lo', name: "Reservas llenas" }), B.P(0, M.RS.full, 0.05), B.P(M.RS.span, M.RS.full, 0.05));
    let t = 0;
    labels.push(...B.tickLabels({ xName: "horas después del ejercicio", yName: "glucógeno muscular (mmol/kg)" }), mark('illustrative', () => B.P(M.RS.span, 130).add(V(-1, 0.4, 0)), 'tick'),
      mark(`de inmediato: lleno en ~${Math.round(M.rsHours(M.RS_PLANS[0]))} h`, () => B.P(26, 124, 0.1), "vec red"),
      live(() => t > 6 ? B.P(t, M.rsAt(M.RS_PLANS[2], t), 0.1).add(V(0, -0.6, 0)) : null, () => "pocos carbohidratos", 'tick'),
      live(() => t > 4 && t < 18 ? B.P(t, M.rsAt(M.RS_PLANS[1], t), 0.1).add(V(1.2, -0.5, 0)) : null, () => "2 h después", "vec blue"));
    ups.push(s => { t = traceT(M.U(s, 'resynth'), 0, M.RS.span); M.RS_PLANS.forEach((p, i) => { cs[i].visible = t > 0.2; if (cs[i].visible) cs[i].set(x => M.rsAt(p, x), 0, t); }); });
  }

  // ---------- active against passive recovery: blood lactate ----------
  {
    const X = ST.lactate;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.LR.span], y: [0, 13], unit: [0.25, 0.55], grid: [5, 1], ticks: [10, 2] });
    const ag = asm('active', root, { title: "Recuperación activa", sub: "trote o ciclismo suave: los músculos que trabajan y el corazón queman lactato como combustible" });
    const c1 = liveCurve(B, ag, { pal: 'red', r: 0.06, name: "Lactato, recuperación activa" });
    const pg = asm('passive', root, { title: "Recuperación pasiva", sub: "sentado o acostado sin moverse" });
    const c2 = liveCurve(B, pg, { pal: 'blue', r: 0.06, name: "Lactato, recuperación pasiva" });
    const mk = asm('mark20', root, { title: `Después de ${M.LR.at} minutos`, sub: "la diferencia entre ambas" });
    setRod(rod(mk, { pal: 'dark', r: 0.03, tone: 'lo', name: `${M.LR.at} min` }), B.P(M.LR.at, 0, 0.05), B.P(M.LR.at, 13, 0.05));
    let t = 0;
    labels.push(...B.tickLabels({ xName: "minutos de recuperación", yName: "lactato en sangre (mmol/L)" }), mark('illustrative', () => B.P(M.LR.span, 13).add(V(-1, 0.4, 0)), 'tick'),
      live(() => t > M.LR.at ? B.P(M.LR.at, M.lacAt(M.LR.at, M.LR.tauActive), 0.1).add(V(1.6, -0.4, 0)) : null, () => `active ${M.f(M.lacAt(M.LR.at, M.LR.tauActive), 1)}`, "vec red"),
      live(() => t > M.LR.at ? B.P(M.LR.at, M.lacAt(M.LR.at, M.LR.tauPassive), 0.1).add(V(1.8, 0.4, 0)) : null, () => `passive ${M.f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)}`, "vec blue"));
    ups.push(s => { t = traceT(M.U(s, 'lactate'), 0, M.LR.span); for (const [c, tau] of [[c1, M.LR.tauActive], [c2, M.LR.tauPassive]]) { c.visible = t > 0.2; if (c.visible) c.set(x => M.lacAt(x, tau), 0, t); } });
  }

  // ---------- cold-water immersion ----------
  {
    const X = ST.cold;
    const tb = asm('tub', root, { title: "La tina", sub: `agua a ${M.CWI.range[0]}–${M.CWI.range[1]} °C, durante ${M.CWI.dur[0]}–${M.CWI.dur[1]} minutos, es un protocolo común` });
    slab(tb, 7, 0.3, 4, [X - 1, 0.15, 0], { pal: 'base', name: "Fondo de la tina" });
    for (const s of [-1, 1]) { slab(tb, 0.3, 4.8, 4, [X - 1 + 3.5 * s, 2.4, 0], { pal: 'base', name: "Pared de la tina" }); slab(tb, 7, 4.8, 0.3, [X - 1, 2.4, 2 * s], { name: "Pared de la tina", mat: fader('paper', 0.25) }); }
    const wg = asm('water', root, { title: "Agua fría", sub: "enfría las piernas, estrecha sus vasos, y su presión empuja el líquido de regreso hacia el corazón" });
    slab(wg, 6.6, 4.0, 3.6, [X - 1, 2.3, 0], { name: "Agua", mat: fader('blue', 0.3) });
    const ag = asm('athlete', root, { title: "El atleta", sub: "sumergido hasta la cintura después de un partido" });
    const P = person(ag, { pos: [X - 1, 0.3, 0], tone: 'mid' });
    const rp = asm('ripples', root, { title: "Ondas", sub: "el agua que se mueve mientras el atleta se acomoda" });
    const rings = [0, 1].map(() => free(part(rp, new THREE.TorusGeometry(1, 0.03, 8, 48), { pal: 'blue', name: "Onda", rot: [Math.PI / 2, 0, 0] })));
    const th = asm('thermo', root, { title: "Termómetro", sub: `${M.CWI.temp} °C` });
    const TX = X + 5, ty = c => 0.5 + 6 * c / 40;
    stick(th, V(TX, 0.5, 0), V(TX, 6.5, 0), 0.32, { name: "Termómetro", mat: fader('paper', 0.5) });
    stick(th, V(TX, 0.5, 0), V(TX, ty(M.CWI.temp), 0), 0.2, { pal: 'blue', name: `${M.CWI.temp} °C` });
    let m = 0;
    labels.push(mark(`${M.CWI.temp} °C`, () => V(TX + 1.2, ty(M.CWI.temp), 0), "vec blue"), ...[0, 20, 40].map(c => mark(`${c}`, () => V(TX - 0.9, ty(c), 0), 'tick')),
      live(() => V(X - 1, 10.6, 0), () => `${M.f(m, 1)} de ${M.CWI.min} min`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'cold'), c = M.clk(s, 'cold') / M.RUN.cold; m = M.CWI.min * u;
      P.group.position.y = 0.06 * Math.sin(TAU * 2 * c);
      rings.forEach((r, i) => { const q = frac(2 * c + i / 2); r.position.set(X - 1, 4.32, 0); r.scale.set(1 + 2.2 * q, 1 + 2.2 * q, 1); r.visible = ends(q, 0.1) > 0.05 && q < 0.9; });
    });
  }

  // ---------- overreaching and overtraining: performance after a hard block (illustrative) ----------
  {
    const X = ST.over, lists = [];
    const B = graphBoard(root, { at: [X - 8, -0.8 * 26, 0], x: [0, M.OWEEKS], y: [0.8, 1.06], unit: [1.25, 26], grid: [1, 0.02], ticks: [2, 0.1] });
    curve(B, root, () => 1, 0, M.OWEEKS, { pal: 'dark', r: 0.03, tone: 'lo', name: "Rendimiento inicial" });
    M.OVER.forEach(o => { const g = asm(o.key, root, { title: o.name, sub: `rendimiento recuperado en ${o.back}` }); curve(B, g, o.f, 0, M.OWEEKS, { pal: 'ink', r: 0.06, name: o.name, n: 300 }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const hd = free(dot(root, { r: 0.18, pal: 'red', name: "Ahora" }));
    let k = 0, w = 0;
    labels.push(...B.tickLabels({ xName: "semanas después de un bloque duro", yName: "rendimiento (× inicial)" }), mark('illustrative', () => B.P(M.OWEEKS, 1.06).add(V(-1, 0.4, 0)), 'tick'),
      live(() => B.P(w, M.OVER[k].f(w), 0.1).add(V(0, 0.7, 0)), () => M.OVER[k].name.toLowerCase(), "vec red"));
    ups.push(s => { const c = M.cycle(s, 'over', 3); k = c.k; light(k); w = M.OWEEKS * 0.999 * smooth(0.05, 0.9, c.u); putAt(B, hd, w, M.OVER[k].f(w), 0.12); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
