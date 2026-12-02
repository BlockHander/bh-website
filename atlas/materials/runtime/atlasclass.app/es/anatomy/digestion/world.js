// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The gut, its glands, villi and molecules as paper solids (../body.js). Colour code: red is what the page is about
// (the organ lit, the squeeze, the enzyme's cut, blood capillaries, ATP); blue the second thing (the enzyme, lacteals and
// fat, bile, the meal's fat share). Every moving thing runs on loops whose periods divide the scene's run, so the
// motion never jumps.
import * as THREE from 'three';
import { part, shadeMat } from '../engine/parts.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { tract: 0, esoph: 36, enzymes: 72, villi: 108, ducts: 146, atp: 182, kcal: 218 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };
const RING = new THREE.TorusGeometry(1, 0.12, 10, 36);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the tract and its helpers on a see-through body ----------
  {
    const X = ST.tract, by = {}, z = 0.25;
    const bd = asm('bodyD', root, { title: "El cuerpo", sub: "dibujados transparentes" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.25) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.ORGANS.find(o => o.key === k).name, sub: M.ORGANS.find(o => o.key === k).does }));
    ball(g('mouth'), 0.2, [X, 7.95, 0.5], { name: "Boca", s: [1.2, 0.5, 0.6] });
    stick(g('esophagus'), V(X, 7.8, 0.1), V(X + 0.15, 6.45, z), 0.09, { name: "Esófago" });
    ball(g('stomach'), 0.5, [X + 0.55, 6.15, z], { name: "Estómago", s: [1.3, 0.85, 0.6] });
    ball(g('liver'), 0.6, [X - 0.55, 6.35, z + 0.1], { name: "Hígado", s: [1.5, 0.7, 0.6] }); ball(g('liver'), 0.12, [X - 0.35, 5.95, z + 0.4], { name: "Vesícula biliar" });
    ball(g('pancreas'), 0.22, [X + 0.25, 5.65, z - 0.1], { name: "Páncreas", s: [2.6, 0.55, 0.6] });
    const SI = []; for (let i = 0; i <= 40; i++) { const a = i * 0.9; SI.push(V(X + 0.45 * Math.sin(a) * (1 - i / 80), 5.35 - 0.95 * i / 40 + 0.1 * Math.cos(a), z + 0.15 + 0.1 * Math.cos(a))); }
    tube(g('small'), [V(X + 0.6, 5.85, z), ...SI], 0.07, { name: "Intestino delgado", seg: 200 });
    const LI = [V(X - 0.75, 4.45, z), V(X - 0.8, 5.0, z), V(X - 0.75, 5.5, z), V(X, 5.62, z + 0.1), V(X + 0.75, 5.5, z), V(X + 0.8, 5.0, z), V(X + 0.7, 4.4, z), V(X + 0.2, 4.1, z)];
    tube(g('large'), LI, 0.13, { name: "Intestino grueso" });
    stick(g('rectum'), V(X + 0.2, 4.1, z), V(X, 3.75, 0), 0.1, { name: "Recto y ano" });
    const light = lighter(M.ORGANS.map(o => meshes(by[o.key])), RED);
    const AT = { mouth: [0.9, 8.0], esophagus: [0.9, 7.2], stomach: [1.6, 6.3], liver: [-2.4, 6.6], pancreas: [1.6, 5.6], small: [1.4, 4.8], large: [-2.6, 5.1], rectum: [1.0, 3.6] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.ORGANS[k].key]; return V(X + a[0], a[1], 0.6); }, () => M.ORGANS[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 3.6, 10.4, 0), () => M.ORGANS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'tract', M.ORGANS.length).k; light(k); });
  }

  // ---------- 8.1 peristalsis down the esophagus ----------
  {
    const X = ST.esoph, top = 9.5, bot = 1.5;
    const es = asm('esoTube', root, { title: "El esófago", sub: "capas de músculo liso (y, en la parte de arriba, esquelético)" });
    stick(es, V(X, bot, 0), V(X, top, 0), 0.75, { name: "Esófago", mat: fader('paper', 0.3) });
    for (let i = 0; i < 9; i++) { const r = part(es, RING, { name: "Músculo circular", pos: [X, bot + 0.5 + i * (top - bot - 1) / 8, 0], mat: fader('paper', 0.5) }); r.rotation.x = Math.PI / 2; r.scale.setScalar(0.78); }
    const st = asm('stomachE', root, { title: "El estómago", sub: `quimo con pH de ${M.PH[0]}–${M.PH[1]}` });
    ball(st, 2.1, [X + 1.6, bot - 1.6, 0], { name: "Estómago", s: [1.3, 0.9, 0.7], mat: fader('paper', 0.35) });
    const sq = asm('squeeze', root, { title: "La compresión", sub: "el músculo circular se contrae detrás del bolo y se relaja delante de él" });
    const ring = still(part(sq, RING, { pal: 'red', name: "Músculo que se contrae" })); ring.rotation.x = Math.PI / 2;
    const bo = asm('bolus', root, { title: "Un bolo", sub: "una masa de alimento masticado y humedecido" });
    const bolus = still(ball(bo, 0.6, [X, top, 0], { pal: 'dark', name: "Bolo", s: [1, 1.3, 1] }));
    let u = 0;
    labels.push(mark('esophagus', () => V(X - 2.6, 8.4, 0), 'tick'), mark('stomach', () => V(X + 3.6, bot - 0.6, 0), 'tick'), mark('bolus', () => V(X + 1.0, bolus.position.y + 0.3, 0), 'tick'),
      mark('squeeze', () => V(X - 2.2, ring.position.y, 0), "vec red"), live(() => V(X - 3, 11.2, 0), () => u < 0.85 ? "peristaltismo: una onda de contracción empuja el bolo hacia abajo" : "el esfínter esofágico inferior se abre: hacia el estómago", 'board'));
    ups.push(s => { u = M.U(s, 'esoph'); const y = lerp(top, bot - 0.6, smooth(0, 0.95, u)); bolus.position.y = y; bolus.visible = u < 0.97;
      ring.position.set(X, Math.min(top, y + 1.2), 0); ring.scale.setScalar(lerp(0.55, 0.7, 0.5 + 0.5 * Math.sin(u * 40))); });
  }

  // ---------- 8.2 chemical digestion: polymers cut into monomers ----------
  {
    const X = ST.enzymes, Y = 5, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: `${M.SPLIT.find(p => p.key === k).name} → ${M.SPLIT.find(p => p.key === k).into}`, sub: M.SPLIT.find(p => p.key === k).enzyme }));
    const unitsC = Array.from({ length: 6 }, (_, i) => still(ball(g('carb'), 0.45, [X - 3 + 1.2 * i, Y, 0], { name: "Unidad de glucosa" })));
    const unitsP = Array.from({ length: 6 }, (_, i) => still(ball(g('prot'), 0.32 + 0.1 * (i % 3), [X - 3 + 1.2 * i, Y, 0], { pal: i % 2 ? 'paper' : 'base', name: "Aminoácido" })));
    const gly = still(slab(g('fat'), 0.5, 2.2, 0.5, [X - 2, Y, 0], { pal: 'base', name: "Glicerol" }));
    const fas = [-0.8, 0, 0.8].map(dy => still(stick(g('fat'), V(0, 0, 0), V(4, 0, 0), 0.12, { name: "Ácido graso" })));
    const bonds = asm('enzymeD', root, { title: "La enzima", sub: "cada enzima digestiva corta un solo tipo de enlace y añade agua (hidrólisis)" });
    const enz = still(ball(bonds, 0.6, [X, Y + 1.6, 0], { pal: 'blue', name: "Enzima", s: [1.4, 1, 1] }));
    let k = 0;
    labels.push(live(() => V(X - 3.6, Y + 3.6, 0), () => `${M.SPLIT[k].name} → ${M.SPLIT[k].into}`, "vec red"), live(() => V(X, Y - 2.6, 0), () => M.SPLIT[k].enzyme, 'tick'),
      mark('enzyme', () => enz.position.clone().add(V(1.2, 0.5, 0)), "vec blue"));
    ups.push(s => { const c = M.cycle(s, 'enzymes', M.SPLIT.length); k = c.k; const f = M.cutAt(c.u);
      by.carb.visible = k === 0; by.prot.visible = k === 1; by.fat.visible = k === 2;
      unitsC.forEach((m, i) => m.position.set(X - 3 + 1.2 * i + (i - 2.5) * 0.5 * f, Y - 0.25 * f * (i % 2), 0));
      unitsP.forEach((m, i) => m.position.set(X - 3 + 1.2 * i + (i - 2.5) * 0.5 * f, Y + 0.25 * f * (i % 2), 0));
      fas.forEach((m, i) => m.position.set(X + 0.3 + 1.4 * f, Y + (i - 1) * (0.8 + 0.5 * f), 0));
      gly.position.set(X - 2 - 0.4 * f, Y, 0);
      enz.position.set(lerp(X - 3.6, X + 3.6, c.u), Y + 1.4, 0.3); });
  }

  // ---------- 8.3 villi: absorption into capillaries and lacteals ----------
  {
    const X = ST.villi, Y = 1.5, H = 4.4;
    const wl = asm('wall', root, { title: "La pared intestinal", sub: "plegada, cubierta de vellosidades, y cada célula cubierta de microvellosidades" });
    slab(wl, 13, 0.8, 2.4, [X, Y - 0.4, 0], { name: "Pared" });
    const vl = asm('villus', root, { title: "Vellosidades", sub: "proyecciones en forma de dedo, cada una con un lecho capilar y un vaso quilífero" });
    const cp = asm('capV', root, { title: "Capilares sanguíneos", sub: "absorben azúcares, aminoácidos y agua: primero van al hígado (vena porta hepática)" });
    const lc = asm('lacteal', root, { title: "Vasos quilíferos", sub: "capilares linfáticos: absorben grasas (como quilomicrones)" });
    const XS = [-5, -2.5, 0, 2.5, 5];
    for (const dx of XS) { stick(vl, V(X + dx, Y, 0), V(X + dx, Y + H, 0), 0.85, { name: "Vellosidad", mat: fader('paper', 0.35) }); ball(vl, 0.85, [X + dx, Y + H, 0], { name: "Punta de la vellosidad", mat: fader('paper', 0.35) });
      tube(cp, [V(X + dx - 0.5, Y, 0.2), V(X + dx - 0.5, Y + H, 0.2), V(X + dx, Y + H + 0.5, 0.2), V(X + dx + 0.5, Y + H, 0.2), V(X + dx + 0.5, Y, 0.2)], 0.08, { pal: 'red', name: "Capilar" });
      stick(lc, V(X + dx, Y - 0.2, 0), V(X + dx, Y + H, 0), 0.14, { pal: 'blue', name: "Vaso quilífero" }); }
    const nu = asm('nutrients', root, { title: "Nutrientes", sub: "las moléculas pequeñas (oscuras) pasan a la sangre; las grasas (azules), a los vasos quilíferos" });
    const sm = swarm(nu, TOKEN, 10, { pal: 'dark', tone: 'hi', name: "Glucosa o aminoácido", o: [X, 5, 0], r: 9 }), ft = swarm(nu, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "Grasa", o: [X, 5, 0], r: 9 });
    labels.push(mark('villus', () => V(X - 6.6, Y + H + 1.0, 0), 'tick'), mark('capillary', () => V(X + 5.8, Y + 2.4, 0.4), "vec red"), mark('lacteal', () => V(X + 3.2, Y + 1.2, 0.4), "vec blue"),
      mark("luz (lado del alimento)", () => V(X - 2, Y + H + 3.0, 0), 'tick'),
      live(() => V(X - 6, Y + H + 4.4, 0), () => `superficie de unos ${M.SI.area} m²: los pliegues, las vellosidades y las microvellosidades la aumentan más de ${M.SI.fold} veces`, 'board'));
    ups.push(s => { const t = M.clk(s, 'villi'); sm.begin(); ft.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 3 + j / 10), dx = XS[j % 5] + (j < 5 ? -0.5 : 0.5); sm.put(X + dx, lerp(Y + H + 2.6, Y + 0.6, f), 0.4, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 6 + j / 5); ft.put(X + XS[j], lerp(Y + H + 2.6, Y + 0.2, f), 0.15, 1.4 * ends(f, 0.1)); }
      sm.end(); ft.end(); });
  }

  // ---------- 8.4 bile and pancreatic juice into the duodenum ----------
  {
    const X = ST.ducts, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.DUCTS.find(d => d.key === k).name, sub: M.DUCTS.find(d => d.key === k).does }));
    ball(g('bile'), 2.2, [X - 3.4, 7.4, -0.5], { name: "Hígado", s: [1.4, 0.75, 0.7] });
    ball(g('bile'), 0.55, [X - 2.2, 5.6, 0.3], { name: "Vesícula biliar", s: [0.8, 1.4, 0.8] });
    const BD = [V(X - 2.8, 6.4, 0.3), V(X - 1.6, 5.4, 0.3), V(X - 0.6, 3.6, 0.3), V(X + 0.1, 2.4, 0.3)];
    tube(g('bile'), BD, 0.13, { name: "Colédoco" });
    ball(g('juice'), 0.75, [X + 3.2, 2.6, -0.2], { name: "Páncreas", s: [3.2, 0.6, 0.6] });
    const PD = [V(X + 4.8, 2.6, 0.3), V(X + 2.4, 2.5, 0.3), V(X + 0.9, 2.4, 0.3), V(X + 0.1, 2.4, 0.3)];
    tube(g('juice'), PD, 0.11, { name: "Conducto pancreático" });
    ball(g('cck'), 1.4, [X + 1.6, 6.3, 0], { name: "Estómago", s: [1.3, 1, 0.7] });
    const DU = [V(X + 0.6, 5.3, 0), V(X - 0.5, 4.2, 0), V(X - 0.7, 2.5, 0), V(X, 1.2, 0), V(X + 1.6, 0.6, 0), V(X + 3.2, 1.0, 0)];
    tube(g('cck'), DU, 0.45, { name: "Duodeno", mat: fader('paper', 0.6) });
    const light = lighter(M.DUCTS.map(d => meshes(by[d.key])), RED);
    const fl = asm('flowsD', root, { title: "Qué fluye", sub: "bilis (azul), jugo pancreático (rojo), quimo (oscuro)" });
    const bb = swarm(fl, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "Bilis", o: [X, 4, 0], r: 8 }), pj = swarm(fl, TOKEN, 4, { pal: 'red', tone: 'hi', name: "Jugo pancreático", o: [X, 4, 0], r: 8 }), ch = swarm(fl, TOKEN, 5, { pal: 'dark', tone: 'hi', name: "Quimo", o: [X, 4, 0], r: 8 });
    let k = 0;
    labels.push(mark('liver', () => V(X - 5.6, 8.8, 0), 'tick'), mark('gallbladder', () => V(X - 4.8, 5.0, 0), 'tick'), mark('pancreas', () => V(X + 3.8, 3.6, 0), 'tick'),
      mark('stomach', () => V(X + 3.2, 7.4, 0), 'tick'), mark('duodenum', () => V(X - 2.8, 1.6, 0), 'tick'),
      live(() => V(X - 5, 11.0, 0), () => `${M.DUCTS[k].name}: ${M.DUCTS[k].does}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'ducts', M.DUCTS.length).k; light(k); const t = M.clk(s, 'ducts'); bb.begin(); pj.begin(); ch.begin();
      for (let j = 0; j < 4; j++) { const f = frac(t / 2 + j / 4); along(BD, f, T1); bb.put(T1.x, T1.y, T1.z + 0.2, 1.2 * ends(f, 0.1)); along(PD, f, T1); pj.put(T1.x, T1.y, T1.z + 0.2, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 3 + j / 5); along(DU, f, T1); ch.put(T1.x, T1.y, T1.z + 0.5, 1.6 * ends(f, 0.08)); }
      bb.end(); pj.end(); ch.end(); });
  }

  // ---------- 8.5 cellular respiration: ATP from one glucose ----------
  {
    const X = ST.atp, Y = 5;
    const gl = asm('glucoseA', root, { title: "Glucosa", sub: "seis carbonos; se divide en dos por la glucólisis en el citoplasma" });
    ball(gl, 0.6, [X - 6, Y + 3, 0], { name: "Glucosa" });
    ball(gl, 0.42, [X - 4.4, Y + 3.6, 0], { name: "Piruvato" }); ball(gl, 0.42, [X - 4.4, Y + 2.4, 0], { name: "Piruvato" });
    const mi = asm('mito', root, { title: "Una mitocondria", sub: "el ciclo de Krebs en su matriz; la cadena de transporte de electrones en su membrana interna plegada" });
    ball(mi, 1.6, [X - 0.6, Y + 3, 0], { name: "Mitocondria", s: [1.8, 1, 0.8], mat: fader('paper', 0.4) });
    for (let i = 0; i < 5; i++) stick(mi, V(X - 2.6 + i, Y + 1.8 + (i % 2) * 0.3, 0), V(X - 2.6 + i, Y + 3.6 + (i % 2) * 0.3, 0), 0.12, { name: "Cresta (pliegue de la membrana interna)" });
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.ATP.find(a => a.key === k).name, sub: `${M.ATP.find(a => a.key === k).n} ATP; ${M.ATP.find(a => a.key === k).where}` }));
    const BX = [X - 3.5, X - 1, X + 1.5], bars = M.ATP.map((a, i) => { slab(g(a.key), 1.4, 0.06, 0.6, [BX[i], -0.6, 0], { pal: 'board', name: "Base" }); return still(slab(g(a.key), 1.2, 1, 0.5, [BX[i], 0, 0], { pal: 'red', name: `${a.name} ATP` })); });
    const scale = 0.12;
    let n = 0;
    labels.push(mark('glucose', () => V(X - 7.2, Y + 4.0, 0), 'tick'), mark("2 piruvato", () => V(X - 4.0, Y + 4.6, 0), 'tick'), mark('mitochondrion', () => V(X + 1.8, Y + 4.8, 0), 'tick'),
      ...M.ATP.map((a, i) => mark(`${a.n}`, () => V(BX[i] - 0.1, -0.6 + a.n * scale + 0.4, 0), "vec red")), ...M.ATP.map((a, i) => mark(a.key === 'glyc' ? 'glycolysis' : a.key === 'krebs' ? "Krebs" : "transporte de electrones", () => V(BX[i] - 0.6, -1.2, 0), 'tick')),
      live(() => V(X - 7, Y + 6.6, 0), () => `${Math.floor(n)} de unos ${M.ATP_TOTAL} ATP de una glucosa`, 'board'));
    ups.push(s => { n = M.atpAt(M.U(s, 'atp')); let left = n;
      M.ATP.forEach((a, i) => { const h = Math.max(Math.min(left, a.n), 0.001) * scale; left -= a.n; bars[i].scale.y = h; bars[i].position.y = -0.6 + h / 2; }); });
  }

  // ---------- 8.6 energy in food ----------
  {
    const X = ST.kcal, s0 = 0.6;
    const pg = asm('perGram', root, { title: "Energía por gramo", sub: `carbohidratos ${M.KCAL.carb}, proteínas ${M.KCAL.prot}, grasa ${M.KCAL.fat} kcal` });
    const keys = ['carb', 'prot', 'fat'], BX = [X - 5.5, X - 3.8, X - 2.1];
    keys.forEach((k, i) => slab(pg, 1.2, M.KCAL[k] * s0, 0.6, [BX[i], M.KCAL[k] * s0 / 2, 0], { pal: k === 'fat' ? 'blue' : 'paper', name: `${k} kcal/g` }));
    const ml = asm('meal', root, { title: "Una comida de ejemplo (hipotética)", sub: `${M.MEAL.carb} g de carbohidratos, ${M.MEAL.prot} g de proteínas, ${M.MEAL.fat} g de grasa: ${M.mealKcal(M.MEAL)} kcal` });
    const sc = 0.018, mx = X + 3.2, parts = keys.map(k => still(slab(ml, 1.8, 1, 0.7, [mx, 0, 0], { pal: k === 'fat' ? 'blue' : k === 'prot' ? 'base' : 'paper', name: `${k} kcal` })));
    let f = 0;
    labels.push(mark('carbohydrate', () => V(BX[0] - 0.4, -0.5, 0), 'tick'), mark('protein', () => V(BX[1], -0.5, 0), 'tick'), mark('fat', () => V(BX[2], -0.5, 0), 'tick'),
      ...keys.map((k, i) => mark(`${M.KCAL[k]}`, () => V(BX[i] - 0.1, M.KCAL[k] * s0 + 0.4, 0), k === 'fat' ? "vec blue" : 'tick')), mark("kcal por gramo", () => V(X - 6, 6.6, 0), 'axis'),
      ...keys.map((k, i) => live(() => V(mx + 2.8, (keys.slice(0, i).reduce((a, q) => a + M.MEAL[q] * M.KCAL[q], 0) + M.MEAL[k] * M.KCAL[k] / 2) * sc, 0), () => f > (i + 1) / 4 ? `${M.MEAL[k]} g × ${M.KCAL[k]} = ${M.MEAL[k] * M.KCAL[k]}` : '', k === 'fat' ? "vec blue" : 'tick')),
      live(() => V(mx - 0.8, M.mealKcal(M.MEAL) * sc + 0.7, 0), () => f > 0.8 ? `${M.mealKcal(M.MEAL)} kcal` : '', "vec red"));
    ups.push(s => { f = M.U(s, 'kcal'); let y = 0;
      keys.forEach((k, i) => { const h = Math.max(M.MEAL[k] * M.KCAL[k] * sc * smooth(i / 4, (i + 1) / 4, f), 0.001); parts[i].scale.y = h; parts[i].position.y = y + h / 2; y += h; }); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
