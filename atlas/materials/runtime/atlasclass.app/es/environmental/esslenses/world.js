// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Three treaties on a
// timeline over the fall of ozone-destroying chemicals; three tiers of law over a factory, an inspector and an NGO; a
// polluting market's supply and demand; an open-access fishery; two firms under one carbon price; a wetland's value
// stacked up; a project's benefits discounted year by year; a balance of instrumental and intrinsic value; a dam seen
// through three ethical lenses; emissions by income tenth; a century of generations with damage discounted to today.
// Colour code: red for what the page is about (the treaty in force, the inspector and the fine, the social cost, the
// open-access fleet, the carbon price, non-use values, the cost, intrinsic value, the lens in use, the richest tenth,
// the damage); blue for a second actor (ozone-destroying chemicals, the NGO, the market, revenue, the cheaper firm,
// use values, discounted benefits, the poorest half, its present value). Every motion loops on its scene's run.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, bars, region, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

export const ST = { treaties: 0, enforce: 40, extern: 80, commons: 120, tax: 160, value: 200, cba: 240, intrinsic: 280, frames: 320, justice: 360, future: 400 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ghost = (pal, opacity) => { const m = shadeMat(pal, { opacity }); m.depthWrite = false; return m; };
const SPH = new THREE.SphereGeometry(1, 16, 12);
const frac1 = x => x - Math.floor(x);
function person(g, at, name, pal = 'paper', s = 1) {
  part(g, cyl(0.3 * s, 1.0 * s, 18, 0.2 * s), { pal, tone: 'mid', pos: [at.x, at.y + 0.5 * s, at.z], name });
  const h = part(g, SPH, { pal, tone: 'mid', pos: [at.x, at.y + 1.3 * s, at.z], name }); h.scale.setScalar(0.25 * s);
}
function factory(g, at, name, pal = 'paper') {
  part(g, box(1.8, 1.2, 1.4, 0.04), { pal, tone: 'mid', pos: [at.x, at.y + 0.6, at.z], name });
  part(g, cyl(0.18, 1.6, 14), { pal: 'dark', tone: 'mid', pos: [at.x + 0.5, at.y + 2, at.z], name: `${name}: chimenea` });
  return V(at.x + 0.5, at.y + 2.8, at.z);
}
export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };

  // ---------- HL.a international agreements ----------
  {
    const x0 = ST.treaties, ux = 0.16, uy = 0.04, B = graphBoard(root, { at: [x0 - 4 - 1970 * ux, 0.6, 0], x: [1970, 2020], y: [0, 110], unit: [ux, uy], grid: [10, 20], ticks: [10, 50] });
    const og = asm('ods', root, { title: "Sustancias químicas que destruyen el ozono usadas en el mundo", sub: "un índice, 1987 = 100, dibujado de forma esquemática: baja cerca de 99% para 2010" });
    curve(B, og, M.odsIndex, 1970, 2020, { pal: 'blue', tone: 'mid', r: 0.045, name: "Sustancias que destruyen el ozono" });
    const cur = mover(og, SPH, { pal: 'blue', tone: 'hi', name: "Este año" }); cur.scale.setScalar(0.14);
    const docs = M.TREATIES.map(t => {
      const g = asm(t.key, root, { title: `${t.name} (${t.year})`, sub: t.what });
      const x = B.P(t.year, 0).x;
      part(g, cyl(0.025, 4.8, 8), { pal: 'dark', tone: 'lo', pos: [x, 3.0, -0.05], name: `${t.name}, ${t.year}` });
      const d = mover(g, box(0.9, 1.15, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: `${t.name}: el texto` });
      const seal = mover(g, cyl(0.16, 0.04, 20).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: `${t.name}: en vigor` });
      labels.push(mark(`${t.name}`, () => V(x, 7.0, 0), 'tick'));
      return { x, d, seal };
    });
    labels.push(...B.tickLabels({ xName: 'year', yName: 'index' }));
    ups.push(s => {
      const u = M.U(s, 'treaties'), y = M.yearAt(u), lit = M.treatyAt(u);
      cur.position.copy(B.P(y, M.odsIndex(y), 0.08));
      docs.forEach((t, i) => { const up = i === lit ? 0.35 : 0; t.d.position.set(t.x, 5.9 + up, 0.1); t.seal.position.set(t.x + 0.22, 5.55 + up, 0.15); t.seal.visible = i === lit; });
    });
  }

  // ---------- HL.a national and local law, NGOs and enforcement ----------
  {
    const x0 = ST.enforce - 2, D = M.DETER, tiers = [['local', 9, 0], ['national', 6.4, 0.6], ['international', 3.8, 1.2]];
    const tg = asm('tiers', root, { title: "Niveles de la ley", sub: "los tratados internacionales obligan a los Estados; los Estados aprueban leyes nacionales; las normas locales las aplican sobre el terreno" });
    tiers.forEach(([n, w, y], i) => { part(tg, box(w, 0.55, 3.4 - i * 0.7, 0.05), { pal: ['base', 'paper', 'dark'][i], tone: 'mid', pos: [x0, y + 0.27, 0], name: `Ley ${n[0].toUpperCase() + n.slice(1)}` }); labels.push(mark(n, () => V(x0 - w / 2 + 0.9, y + 0.3, (3.4 - i * 0.7) / 2 + 0.05), 'tick')); });
    const fg = asm('factory', root, { title: "Una fábrica", sub: `verter residuos le ahorraría $${M.k(D.gain)}` });
    const top = factory(fg, V(x0 + 3.2, 0.55, 0.6), "Una fábrica");
    const ng = asm('ngo', root, { title: "Una ONG", sub: "vigila, toma muestras del río, publica, hace cabildeo y puede llevar a un contaminador a los tribunales" });
    person(ng, V(x0 - 3.6, 0.55, 0.8), "Voluntario de una ONG", 'blue', 1);
    const ig = asm('inspector', root, { title: "El inspector", sub: `aplicación de la ley: aquí las inspecciones detectan cerca de ${D.p * 100}% de las infracciones` });
    const insp = mover(ig, SPH, { pal: 'red', tone: 'hi', name: "Inspector" }); insp.scale.setScalar(0.3);
    // deterrence: the gain against the expected fine, as two columns ($20,000 a unit of height)
    const dg = asm('deter', root, { title: "Disuasión", sub: `una multa disuade solo si la multa esperada, probabilidad × multa, supera la ganancia: por encima de $${M.k(D.fmin)}` });
    const h = v => v / 20000, xc = x0 + 6.6;
    part(dg, box(0.8, h(D.gain), 0.8, 0.03), { pal: 'blue', tone: 'mid', pos: [xc, h(D.gain) / 2, 0], name: `Ganancia por verter: $${M.k(D.gain)}` });
    const ef = mover(dg, box(0.8, 1, 0.8, 0.03), { pal: 'red', tone: 'mid', name: "Multa esperada" });
    labels.push(mark('gain', () => V(xc, h(D.gain) + 0.4, 0), "vec blue"),
      live(() => V(xc + 1.1, h(D.p * M.fineAt(M.U(now, 'enforce'))) + 0.4, 0), () => `${D.p * 100}% × $${M.k(M.fineAt(M.U(now, 'enforce')))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'enforce'), F = M.fineAt(u), e = h(D.p * F);
      ef.scale.set(1, Math.max(e, 0.01), 1); ef.position.set(xc + 1.1, e / 2, 0);
      // the inspector comes down from the national tier to the factory and back, once a run
      const v = M.sweep(u, 0, 1), a = V(x0, 1.8 + 0.6, 0.4), b = top.clone().add(V(-1.6, -1.6, 0.6));
      insp.position.copy(a.lerp(b, v)).add(V(0, 0.6 * Math.sin(Math.PI * v), 0));
    });
  }

  // ---------- HL.b externalities: a polluting market ----------
  {
    const x0 = ST.extern, K = M.MKT, B = graphBoard(root, { at: [x0 - 3.6, 0.4, 0], x: [0, 60], y: [0, 110], unit: [0.12, 0.045], grid: [10, 20], ticks: [10, 20] });
    const dm = asm('demand', root, { title: "Demanda", sub: `el beneficio para los compradores: P = ${K.a} − Q` });
    curve(B, dm, q => K.a - q, 0, 60, { pal: 'ink', tone: 'mid', name: "Demanda" });
    const mp = asm('mpc', root, { title: "Costo privado (oferta)", sub: `lo que paga la empresa: P = ${K.c} + Q` });
    curve(B, mp, q => K.c + q, 0, 60, { pal: 'blue', tone: 'mid', name: "Costo privado marginal" });
    const ms = asm('msc', root, { title: "Costo social", sub: `costo privado más $${K.e} de daño por contaminación por unidad, pagado por otros` });
    curve(B, ms, q => K.c + K.e + q, 0, 60, { pal: 'red', tone: 'mid', name: "Costo social marginal" });
    const dw = asm('dwl', root, { title: "La pérdida de bienestar", sub: `unidades producidas cuyo costo para la sociedad supera su beneficio: $${K.dwl} mil` });
    region(B, dw, { pal: 'red', opacity: 0.3, name: "Pérdida de peso muerto" }).set(q => K.a - q, q => K.c + K.e + q, K.qs, K.q);
    const tx = asm('ptax', root, { title: "Un impuesto a la contaminación", sub: `un impuesto de $${K.e} por unidad hace que la empresa pague el costo social completo (un impuesto pigouviano)` });
    const tl = rod(tx, { r: 0.03, pal: 'red', name: "Oferta con el impuesto" });
    const eq = mover(tx, SPH, { pal: 'red', tone: 'hi', name: "Equilibrio" }); eq.scale.setScalar(0.15);
    const m0 = dot(dm, { pal: 'blue', name: "Equilibrio de mercado" }); m0.position.copy(B.P(K.q, K.p, 0.06));
    labels.push(...B.tickLabels({ xName: 'Q', yName: "P ($)" }), mark('demand', () => B.P(55, K.a - 55 + 6), 'tick'), mark("costo privado", () => B.P(56, K.c + 56 - 8), "vec blue"), mark("costo social", () => B.P(50, K.c + K.e + 50 + 7), "vec red"),
      live(() => B.P(M.qWithTax(M.taxAt(M.U(now, 'extern'))), K.a - M.qWithTax(M.taxAt(M.U(now, 'extern'))), 0.1).add(V(-0.9, 0.35, 0)), () => `impuesto $${M.r0(M.taxAt(M.U(now, 'extern')))}`, "vec red"));
    ups.push(s => {
      const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t);
      setRod(tl, B.P(0, K.c + t, 0.05), B.P(60, K.c + t + 60, 0.05)); tl.visible = t > 0.2;
      eq.position.copy(B.P(q, K.a - q, 0.08));
    });
  }

  // ---------- HL.b the commons: an open-access fishery ----------
  {
    const x0 = ST.commons, Fi = M.FISH, B = graphBoard(root, { at: [x0 - 3.5, 1.8, 0], x: [0, 70], y: [0, 260], unit: [0.1, 0.016], grid: [10, 50], ticks: [10, 50] });
    const rv = asm('revenue', root, { title: "El ingreso de la flota", sub: `la captura sube con los barcos y luego baja a medida que el stock se agota; es máxima con ${Fi.msy} barcos (rendimiento máximo sostenible)` });
    curve(B, rv, M.revenue, 0, 70, { pal: 'blue', tone: 'mid', name: "Ingreso total" });
    const cs = asm('cost', root, { title: "El costo de la flota", sub: `$${Fi.c} mil por barco al año` });
    curve(B, cs, M.cost, 0, 65, { pal: 'ink', tone: 'mid', name: "Costo total" });
    const fl = asm('fleet', root, { title: "La flota", sub: `con acceso abierto siguen llegando barcos mientras a un barco todavía le sale a cuenta: hasta ${Fi.open}, donde desaparece la ganancia` });
    part(fl, box(7.6, 0.2, 2.2, 0.04), { pal: 'blue', tone: 'lo', pos: [x0, 0.2, 0], name: "El caladero", mat: ghost('blue', 0.5) });
    const boats = Array.from({ length: Fi.emax }, (_, i) => mover(fl, box(0.16, 0.1, 0.08, 0.02), { pal: 'red', tone: 'hi', name: "Un barco de pesca" }));
    boats.forEach((b, i) => b.position.set(x0 - 3.6 + (i % 35) * 0.21, 0.36, -0.5 + Math.floor(i / 35) * 0.9));
    const line = rod(fl, { r: 0.025, pal: 'red', name: "Barcos ahora" });
    labels.push(...B.tickLabels({ xName: 'boats', yName: "miles de $" }), mark('revenue', () => B.P(62, M.revenue(62) + 30), "vec blue"), mark('cost', () => B.P(66, M.cost(66) + 18), 'tick'),
      mark(`best ${Fi.best}`, () => B.P(Fi.best, -28), 'tick'), mark(`acceso abierto ${Fi.open}`, () => B.P(Fi.open, -28), 'tick'));
    ups.push(s => {
      const E = M.boatsAt(M.U(s, 'commons'));
      boats.forEach((b, i) => { b.visible = i < Math.round(E); });
      setRod(line, B.P(E, 0, 0.05), B.P(E, Math.max(M.revenue(E), M.cost(E)), 0.05));
    });
  }

  // ---------- HL.b carbon tax and cap-and-trade ----------
  {
    const x0 = ST.tax, Fm = M.FIRMS, B = graphBoard(root, { at: [x0 - 1.2, 0.6, 0], x: [0, 60], y: [0, 120], unit: [0.11, 0.035], grid: [10, 20], ticks: [10, 20] });
    const ga = asm('firmA', root, { title: "Empresa A", sub: `barato de limpiar: cada mil toneladas más reducidas cuestan $${Fm.sa} más por tonelada` });
    const gb = asm('firmB', root, { title: "Empresa B", sub: `más caro de limpiar: $${Fm.sb} más por tonelada por cada mil toneladas adicionales` });
    curve(B, ga, q => Fm.sa * q, 0, 60, { pal: 'blue', tone: 'mid', name: "Costo marginal de reducción de la empresa A" });
    curve(B, gb, q => Fm.sb * q, 0, 60, { pal: 'ink', tone: 'mid', name: "Costo marginal de reducción de la empresa B" });
    const tA = factory(ga, V(x0 - 5.2, 0, 0.4), "Empresa A"), tB = factory(gb, V(x0 - 2.8, 0, -0.4), "Empresa B", 'base');
    const puffs = [[tA, 'blue'], [tB, 'dark']].map(([t, pal], j) => Array.from({ length: 5 }, () => mover(j ? gb : ga, SPH, { pal: 'dark', tone: 'lo', name: "Dióxido de carbono" })).map(m => [m, t]));
    const pg = asm('price', root, { title: "El precio del carbono", sub: `un impuesto de $${Fm.tax} por tonelada, o el precio de permiso que fija un tope de ${Fm.cut} mil toneladas de reducción: aquí es el mismo` });
    const pl = rod(pg, { r: 0.035, pal: 'red', name: "Precio del carbono" });
    const dA = mover(pg, SPH, { pal: 'blue', tone: 'hi', name: "Reducción de la empresa A" }), dB = mover(pg, SPH, { pal: 'ink', tone: 'hi', name: "Reducción de la empresa B" });
    dA.scale.setScalar(0.13); dB.scale.setScalar(0.13);
    labels.push(...B.tickLabels({ xName: "kt reducidas", yName: "$ por tonelada" }), mark('A', () => B.P(58, Fm.sa * 58 + 8), "vec blue"), mark('B', () => B.P(52, Fm.sb * 52 + 8), 'tick'),
      live(() => B.P(60, M.priceAt(M.U(now, 'tax')) + 6), () => `$${M.r0(M.priceAt(M.U(now, 'tax')))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'tax'), p = M.priceAt(u), qa = p / Fm.sa, qb = p / Fm.sb;
      setRod(pl, B.P(0, p, 0.05), B.P(60, p, 0.05)); pl.visible = p > 0.5;
      dA.position.copy(B.P(qa, p, 0.08)); dB.position.copy(B.P(qb, p, 0.08));
      puffs.forEach((list, j) => { const left = 1 - (j ? qb : qa) / Fm.emit; list.forEach(([m, t], i) => { const v = frac1(u * 4 + i / 5); m.position.copy(t).add(V(0.3 * Math.sin(TAU * (v + i * 0.3)), v * 2.4, 0)); m.scale.setScalar((0.12 + 0.3 * v) * left * Math.min(1, (1 - v) * 4)); }); });
    });
  }

  // ---------- HL.b valuing a wetland ----------
  {
    const x0 = ST.value, S = 0.12, w = 1.7;
    const wg = asm('wetland', root, { title: "Un humedal", sub: "juncos, aguas abiertas y las grullas que anidan allí" });
    part(wg, box(6, 0.24, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 2.6, 0.12, 0], name: "Pantano" });
    part(wg, box(3.8, 0.1, 2.2, 0.04), { pal: 'blue', tone: 'mid', pos: [x0 - 2.4, 0.3, 0.2], name: "Aguas abiertas" });
    for (let i = 0; i < 26; i++) part(wg, cyl(0.03, 0.7 + (i * 0.37) % 0.6, 5), { pal: 'dark', tone: 'mid', pos: [x0 - 5.3 + (i * 0.61) % 5.6, 0.6, -1.5 + ((i * 0.43) % 0.6)], name: "Juncos" });
    let y = 0;
    const blocks = M.TEV.map((t, i) => {
      const g = asm(t.key, root, { title: `${t.name}: $${t.v} millones al año`, sub: `${t.eg}; valorado por ${t.how}` });
      const m = mover(g, box(w, 1, w, 0.03), { pal: i >= 3 ? 'red' : ['paper', 'base', 'paper'][i], tone: 'mid', name: t.name });
      const y0 = y; y += t.v * S;
      labels.push(mark(`${t.name.toLowerCase()} ${t.v}`, () => V(x0 + 2.8 + w / 2 + 1.5, y0 + t.v * S / 2 + 0.3, 0), i >= 3 ? "vec red" : 'tick'));
      return [m, y0, t.v];
    });
    labels.push(mark('use', () => V(x0 + 2.8 - w / 2 - 0.8, 0.3 + 8 * S, 0), 'tick'), mark('non-use', () => V(x0 + 2.8 - w / 2 - 0.9, 0.3 + 28 * S, 0), "vec red"),
      live(() => V(x0 + 2.8, 0.6 + M.TEV.reduce((a, t) => a + t.v, 0) * S, 0), () => { const n = M.tevAt(M.U(now, 'value')); return `$${M.r0(M.TEV.reduce((a, t, i) => a + t.v * Math.min(Math.max(n - i, 0), 1), 0))} millones al año`; }, 'mark'));
    ups.push(s => {
      const n = M.tevAt(M.U(s, 'value'));
      blocks.forEach(([m, y0, v], i) => { const t = Math.min(Math.max(n - i, 0), 1); m.visible = t > 0.01; m.scale.set(1, Math.max(v * S * t, 0.001), 1); m.position.set(x0 + 2.8, 0.3 + y0 + v * S * t / 2, 0); });
    });
  }

  // ---------- HL.b cost–benefit analysis and discounting ----------
  {
    const x0 = ST.cba, C = M.CBA, B = graphBoard(root, { at: [x0 - 4.2, 0.6, 0], x: [0, 30], y: [0, 0.1], unit: [0.2, 40], grid: [5, 0.02], ticks: [5, 0.05] });
    const bg = asm('benefits', root, { title: "El beneficio de cada año, descontado", sub: `$${C.b * 1000} mil al año durante ${C.n} años, cada uno vale menos hoy cuanto más tarde llega` });
    const bs = bars(B, bg, C.n, { pal: 'blue', opacity: 0.9, name: "Valor actual del beneficio de un año" });
    const S = 2.2, xc = x0 + 3.4;
    const cg = asm('upfront', root, { title: "El costo", sub: `$${C.cost} millones, pagados ahora: sin descontar` });
    part(cg, box(0.9, C.cost * S, 0.9, 0.03), { pal: 'red', tone: 'mid', pos: [xc, 0.6 + C.cost * S / 2, 0], name: "Costo ahora" });
    const sg = asm('pvsum', root, { title: "Valor actual de todos los beneficios", sub: "la suma de las barras azules; el proyecto pasa si supera el costo" });
    const sum = mover(sg, box(0.9, 1, 0.9, 0.03), { pal: 'blue', tone: 'mid', name: "Valor actual de los beneficios" });
    labels.push(...B.tickLabels({ xName: 'year', yName: "$ millones" }), mark('cost', () => V(xc, 0.6 + C.cost * S + 0.35, 0), "vec red"),
      live(() => V(xc + 1.1, 0.6 + C.b * M.annuity(M.rateAt(M.U(now, 'cba')), C.n) * S + 0.3, 0), () => `beneficios $${M.f(C.b * M.annuity(M.rateAt(M.U(now, 'cba')), C.n), 2)}M`, "vec blue"));
    ups.push(s => {
      const r = M.rateAt(M.U(s, 'cba')), tot = C.b * M.annuity(r, C.n);
      bs.set(Array.from({ length: C.n }, (_, i) => [i + 0.1, i + 0.9, M.pv(C.b, r, i + 1)]));
      sum.scale.set(1, tot * S, 1); sum.position.set(xc + 1.1, 0.6 + tot * S / 2, 0);
    });
  }

  // ---------- HL.c intrinsic and instrumental value: a balance ----------
  {
    const x0 = ST.intrinsic, L = 2.6;
    const fr = asm('balance', root, { title: "La balanza", sub: "cuál pesa más depende del sistema de valores de quien pesa" });
    part(fr, box(2.4, 0.2, 1.4, 0.04), { pal: 'base', tone: 'mid', pos: [x0, 0.1, 0], name: "Base" });
    part(fr, cyl(0.12, 3.2, 14), { pal: 'dark', tone: 'mid', pos: [x0, 1.8, 0], name: "Poste" });
    const beam = new THREE.Group(); beam.position.set(x0, 3.4, 0); fr.add(beam);
    part(beam, box(2 * L + 0.4, 0.14, 0.24, 0.03), { pal: 'dark', tone: 'mid', name: "Viga" });
    const pans = [-1, 1].map(sd => { const g = new THREE.Group(); fr.add(g); part(g, cyl(1.05, 0.08, 30), { pal: 'paper', tone: 'mid', name: "Platillo" }); return g; });
    const ins = asm('instrumental', root, { title: "Valor instrumental", sub: "valor como medio para fines humanos: madera, agua limpia, turismo, medicinas" });
    let yy = 0.04; const stack = M.INSTR.map(([n, v], i) => { const m = part(ins, box(0.9 - i * 0.1, v * 0.18, 0.9 - i * 0.1, 0.03), { pal: ['paper', 'base', 'paper'][i], tone: 'mid', name: n[0].toUpperCase() + n.slice(1), pos: [0, yy + v * 0.09, 0] }); yy += v * 0.18; m.userData.home = null; return m; });
    const stg = new THREE.Group(); ins.add(stg); stack.forEach(m => stg.add(m));
    const ig = asm('intrinsic', root, { title: "Valor intrínseco", sub: "valor en sí mismo, sirva o no a alguien: el corazón del pensamiento ecocéntrico" });
    const heart = new THREE.Group(); ig.add(heart);
    part(heart, new THREE.IcosahedronGeometry(0.62, 0), { pal: 'red', tone: 'mid', name: "Valor en sí mismo", pos: [0, 0.62, 0] }).userData.home = null;
    labels.push(mark('instrumental', () => stg.position.clone().add(V(0, 2.2, 0)), 'tick'), mark('intrinsic', () => heart.position.clone().add(V(0, 1.75, 0)), "vec red"));
    ups.push(s => {
      const a = 0.22 * M.tiltAt(M.U(s, 'intrinsic'));
      beam.rotation.z = a;
      [-1, 1].forEach((sd, i) => { const p = V(x0 + sd * L * Math.cos(a), 3.4 + sd * L * Math.sin(a) - 1.1, 0); pans[i].position.copy(p); });
      stg.position.copy(pans[0].position).add(V(0, 0.04, 0)); heart.position.copy(pans[1].position).add(V(0, 0.04, 0));
    });
  }

  // ---------- HL.c three ethical frameworks on one dam ----------
  {
    const x0 = ST.frames;
    const dg = asm('dam', root, { title: "Una presa propuesta", sub: `energía y agua para ${M.k(M.DAM.gainers)} personas; ${M.k(M.DAM.losers)} hogares de aldeanos inundados` });
    part(dg, box(10, 0.3, 4, 0.04), { pal: 'base', tone: 'lo', pos: [x0, 0.15, -1.2], name: "Fondo del valle" });
    part(dg, box(1, 2.6, 4, 0.06), { pal: 'dark', tone: 'mid', pos: [x0 + 1.2, 1.6, -1.2], name: "Muro de la presa" });
    part(dg, box(4.6, 1.6, 3.6, 0.04), { pal: 'blue', tone: 'mid', pos: [x0 - 1.6, 1.1, -1.2], name: "Embalse", mat: ghost('blue', 0.6) });
    for (let i = 0; i < 5; i++) part(dg, box(0.5, 0.45, 0.5, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 - 3.2 + i * 0.75, 0.5, -1.2 + (i % 2) * 0.8], name: "Una casa inundada de un pueblo" });
    const lenses = M.FRAMES.map((fr, i) => {
      const g = asm(fr.key, root, { title: fr.name, sub: `pregunta ${fr.q}` });
      const x = x0 - 3.6 + i * 3.6;
      const ring = mover(g, new THREE.TorusGeometry(0.9, 0.09, 10, 48), { pal: 'dark', tone: 'mid', name: `Lente ${fr.name}` });
      ring.position.set(x, 2.6, 2.2);
      const v = mover(g, box(0.8, 0.8, 0.2, 0.04), { pal: fr.verdict === true ? 'blue' : fr.verdict === false ? 'red' : 'paper', tone: 'mid', name: `${fr.name}: ${fr.verdict === true ? "construirla" : fr.verdict === false ? "no construirla como se planeó" : "depende del carácter de la decisión"}` });
      v.position.set(x, 4.3, 2.2);
      labels.push(mark(fr.name, () => V(x, 1.35, 2.3), 'tick'), mark(fr.verdict === true ? 'yes' : fr.verdict === false ? 'no' : "depende", () => V(x, 5.1, 2.3), fr.verdict === true ? "vec blue" : fr.verdict === false ? "vec red" : 'tick'));
      return [ring, v, x];
    });
    const red = mover(dg, new THREE.TorusGeometry(0.98, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "El enfoque en uso" });
    ups.push(s => { const i = M.frameAt(M.U(s, 'frames')), [, v, x] = lenses[i]; red.position.set(x, 2.6, 2.25); lenses.forEach(([, b], j) => b.scale.setScalar(j === i ? 1.25 : 1)); void v; });
  }

  // ---------- HL.c environmental justice: who emits ----------
  {
    const x0 = ST.justice, S = 0.09, w = 0.7;
    const pg = asm('poorhalf', root, { title: "La mitad más pobre del mundo", sub: `cerca de ${M.POOR_HALF}% de las emisiones del consumo, pero los más expuestos a inundaciones, sequías y calor` });
    const rg = asm('richtenth', root, { title: "El décimo más rico", sub: `cerca de ${M.RICH_TENTH}% de las emisiones del consumo` });
    const mg = asm('middle', root, { title: "Los cuatro décimos intermedios", sub: `cerca de ${100 - M.POOR_HALF - M.RICH_TENTH}% de las emisiones` });
    const cols = M.DECILES.map((v, i) => { const g = i < 5 ? pg : i === 9 ? rg : mg; return mover(g, box(w, v * S, w, 0.03), { pal: i < 5 ? 'blue' : i === 9 ? 'red' : 'paper', tone: 'mid', name: `Décimo de ingreso ${i + 1}: ${v}% de las emisiones` }); });
    cols.forEach((m, i) => m.position.set(x0 - 3.6 + i * 0.8, 0.3 + M.DECILES[i] * S / 2, 0));
    part(pg, box(8.6, 0.3, 1.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.0, 0.15, 0], name: "La población mundial, de la más pobre a la más rica" });
    labels.push(mark(`mitad más pobre ${M.POOR_HALF}%`, () => V(x0 - 2, 1.2, 0), "vec blue"), mark(`décimo más rico ${M.RICH_TENTH}%`, () => V(x0 + 3.6, 0.3 + 50 * S + 0.4, 0), "vec red"),
      mark('poorest', () => V(x0 - 3.6, -0.3, 0.8), 'tick'), mark('richest', () => V(x0 + 3.6, -0.3, 0.8), 'tick'));
    const hl = mover(pg, box(w + 0.12, 0.08, w + 0.12, 0.02), { pal: 'ink', tone: 'mid', name: "Este décimo" });
    ups.push(s => { const i = M.decileAt(M.U(s, 'justice')); hl.position.set(x0 - 3.6 + i * 0.8, 0.3 + M.DECILES[i] * S + 0.06, 0); });
  }

  // ---------- HL.c intergenerational equity ----------
  {
    const x0 = ST.future, F = M.FUT, S = 0.0042, ts = [0, 25, 50, 75, 100], X = t => x0 - 4.6 + t * 0.092;
    const tg = asm('generations', root, { title: "Cinco generaciones", sub: "las personas de hoy, y las que aún no han nacido y vivirán con las decisiones de hoy" });
    part(tg, box(10.4, 0.2, 1.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, 0.1, 0], name: "Un siglo" });
    ts.forEach((t, i) => { person(tg, V(X(t) - 0.55, 0.2, 0.3), t ? `Una generación dentro de ${t} años` : "Hoy", 'paper', 0.8); labels.push(mark(t ? `+${t} años` : 'today', () => V(X(t), -0.3, 0.8), 'tick')); });
    const dg = asm('damage', root, { title: "El daño dentro de un siglo", sub: `$${M.k(F.damage)} mil millones de daño en el año ${F.years}` });
    part(dg, box(0.6, F.damage * S, 0.6, 0.03), { pal: 'red', tone: 'mid', pos: [X(100) + 0.15, 0.2 + F.damage * S / 2, 0], name: "El daño, en su propio año" });
    const vg = asm('pvnow', root, { title: "Lo que ese daño cuenta hoy", sub: "su valor presente: cuanto mayor es la tasa de descuento, menos pesa el futuro" });
    const cols = ts.slice(0, 4).map(t => mover(vg, box(0.6, 1, 0.6, 0.03), { pal: 'blue', tone: 'mid', name: `Valor presente de $${M.k(F.damage)} mil millones que se deben dentro de ${t || "año 0"}` }));
    const now0 = mover(vg, box(0.6, 1, 0.6, 0.03), { pal: 'blue', tone: 'hi', name: "Valor actual del daño del siglo" });
    labels.push(mark(`$${M.k(F.damage)} mil millones`, () => V(X(100) + 0.15, 0.2 + F.damage * S + 0.4, 0), "vec red"),
      live(() => V(X(0) + 0.15, 0.2 + M.pv(F.damage, M.futRateAt(M.U(now, 'future')), F.years) * S + 0.45, 0), () => `$${M.k(M.pv(F.damage, M.futRateAt(M.U(now, 'future')), F.years))} mil millones hoy con ${M.f(100 * M.futRateAt(M.U(now, 'future')), 1)}%`, "vec blue"));
    ups.push(s => {
      const r = M.futRateAt(M.U(s, 'future'));
      // each column: the value, seen from that generation, of the damage due in year 100
      cols.forEach((m, i) => { const t = ts[i], v = M.pv(F.damage, r, F.years - t) * S; m.scale.set(1, Math.max(v, 0.01), 1); m.position.set(X(t) + 0.15, 0.2 + v / 2, 0); m.visible = i > 0; });
      const v0 = M.pv(F.damage, r, F.years) * S; now0.scale.set(1, Math.max(v0, 0.01), 1); now0.position.set(X(0) + 0.15, 0.2 + v0 / 2, 0);
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
