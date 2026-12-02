// The figure: informational text as paper solids, one scene per page along +x. Colour code: red is what the page is
// about (the main idea, the feature being read, the structure, the first cause, the author's point, the event); blue
// is what holds it up or explains it (key details, signal words, evidence, the accounts of it).
import * as THREE from 'three';
import { tile, slab, swarm, pawn, block, place, courier, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, V } from '../ela.js';
import { part, cyl, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { table: [0, 0], features: [30, 0], structure: [60, 0], domino: [90, 0], support: [120, 0], accounts: [150, 0] };
const T1 = V(), T2 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 4.1 main idea: a table top held up by three key-detail legs; an extra detail drifts off ----------
  {
    const [cx, cy] = SPOT.table, y0 = cy - 2;
    const dt = asm('mnDetails', root, { title: "Detalles clave", sub: M.KEY.join('; ') });
    const legs = M.KEY.map((k, i) => block(dt, 'blue', k));
    const mi = asm('mnIdea', root, { title: "La idea principal", sub: M.MAIN });
    const top = slab(mi, 8.4, 0.45, 2.4, [cx, cy, 0], { pal: 'red', name: `La idea principal: ${M.MAIN}` }); top.userData.home = null;
    const ex = asm('mnExtra', root, { title: "Un detalle interesante", sub: "es cierto, pero no hace falta para sostener la idea principal" });
    const extra = tile(ex, labels, M.EXTRA, { pal: 'paper', w: 3.6, h: 0.6, d: 0.3, moves: true, cls: 'mark' });
    const H = c => 0.3 + 2.6 * M.legs1(c);
    ups.push(c => { const h = H(c); legs.forEach((m, i) => place(m, cx - 3.4 + 3.4 * i - 0.4, cx - 3.4 + 3.4 * i + 0.4, y0, y0 + h, -0.4, 0.4)); top.position.y = y0 + h + 0.22;
      const k = M.legs1(c); extra.position.set(lerp(cx + 1.7, cx, k), lerp(y0 + 1.2, y0 - 1.3, k), lerp(0.6, 1.6, k)); });
    M.KEY.forEach((k, i) => labels.push(mark(k, () => V(cx - 3.4 + 3.4 * i, y0 - 0.45, 0.8))));
    labels.push(live(() => V(cx, y0 + H(now) + 1.1, 0.6), () => M.MAIN, "vec red"));
  }

  // ---------- 4.2 text features: a page whose parts light in turn ----------
  {
    const [cx, cy] = SPOT.features;
    const pg = asm('ftPage', root, { title: "Una página de un artículo", sub: "las palabras y las partes que las rodean" });
    slab(pg, 6.4, 7.6, 0.12, [cx - 1.2, cy, 0], { pal: 'paper', tone: 'lo', name: "La página" });
    for (let i = 0; i < 6; i++) slab(pg, i % 3 === 2 ? 2.2 : 3, 0.16, 0.06, [cx - 2.9 + (i % 3 === 2 ? -0.4 : 0), cy + 1.4 - 0.5 * i, 0.1], { pal: 'base', tone: 'lo', name: "Una línea de texto" });
    const ft = asm('ftFeatures', root, { title: "Elementos del texto", sub: M.FEATURES.map(f => f[0]).join(', ') });
    const parts = [
      slab(ft, 5.2, 0.6, 0.12, [cx - 1.2, cy + 3, 0.1], { name: "Título" }),
      slab(ft, 1.9, 1.7, 0.12, [cx + 0.6, cy + 1.4, 0.1], { name: "Foto" }),
      slab(ft, 1.9, 0.22, 0.08, [cx + 0.6, cy + 0.3, 0.1], { name: "Pie de foto" }),
      slab(ft, 0.9, 0.2, 0.08, [cx - 2.9, cy + 0.4, 0.14], { name: "Palabra en negritas" }),
      slab(ft, 5.2, 2.2, 0.12, [cx - 1.2, cy - 2.2, 0.1], { name: "Recuadro" }),
    ];
    ups.push(c => { const k = M.feat2(c); parts.forEach((m, i) => { paint(m, i === k ? 'red' : 'base'); m.position.z = i === k ? 0.35 : 0.1; }); });
    M.FEATURES.forEach(([n, what], i) => labels.push(live(() => V(cx + 2.6, cy + 2.6 - 1.2 * i, 0.3), () => i === M.feat2(now) ? `<span style="color: var(--red)">${n}</span>: ${what}` : n, 'board')));
  }

  // ---------- 4.3 text structure: five small models, each lit and brought forward in turn ----------
  {
    const [cx, cy] = SPOT.structure;
    const g = asm('srShapes', root, { title: "Estructuras del texto", sub: M.STRUCT.map(s => s[0]).join(', ') });
    const groups = M.STRUCT.map((s, i) => { const gg = new THREE.Group(); gg.position.set(cx - 7.2 + 3.6 * i, cy, 0); g.add(gg); return gg; });
    const bl = (gg, x, y, pal = 'paper', s = 0.6) => slab(gg, s, s, s, [x, y, 0], { pal, name: "Una idea" });
    // description: a topic with facts around it
    bl(groups[0], 0, 0, 'red', 0.9); for (let k = 0; k < 4; k++) bl(groups[0], 1.1 * Math.cos(k * Math.PI / 2), 1.1 * Math.sin(k * Math.PI / 2), 'blue', 0.45);
    // sequence: steps in a row, rising
    for (let k = 0; k < 4; k++) bl(groups[1], -1.05 + 0.7 * k, -0.6 + 0.4 * k, k === 0 ? 'red' : 'paper', 0.55);
    // compare and contrast: two stacks side by side, one shared middle
    for (let k = 0; k < 3; k++) { bl(groups[2], -0.55, -0.7 + 0.65 * k, 'red', 0.55); bl(groups[2], 0.55, -0.7 + 0.65 * k, k === 1 ? 'red' : 'blue', 0.55); }
    // cause and effect: one block, an arrow, another
    bl(groups[3], -0.9, 0, 'red', 0.7); bl(groups[3], 0.9, 0, 'blue', 0.7);
    setArrow(arrow(groups[3], 'ink', { r: 0.04, head: 0.3, headR: 0.12, name: "Conduce a" }), V(-0.45, 0, 0.1), V(0.85, 0, 0));
    // problem and solution: a gap, and a block that fills it
    bl(groups[4], -0.85, -0.4, 'paper', 0.7); bl(groups[4], 0.85, -0.4, 'paper', 0.7); const fix = bl(groups[4], 0, -0.4, 'red', 0.62); fix.userData.home = null;
    ups.push(c => { const k = M.struct3(c), u = M.frac(M.U(c) * M.STRUCT.length); groups.forEach((gg, i) => { gg.position.z = i === k ? 1.2 : 0; gg.scale.setScalar(i === k ? 1.15 : 1); }); fix.position.y = -0.4 + (k === 4 ? 1.6 * (1 - smooth(0.1, 0.6, u)) : 1.6); });
    M.STRUCT.forEach(([n], i) => labels.push(live(() => V(cx - 7.2 + 3.6 * i, cy - 1.9, 1), () => i === M.struct3(now) ? `<span style="color: var(--red)">${n}</span>` : n, 'mark')));
    labels.push(live(() => V(cx, cy + 2.4, 0.5), () => `palabras clave: ${M.STRUCT[M.struct3(now)][2]}`, 'vec'));
  }

  // ---------- 4.4 cause and effect: dominoes, each fall the cause of the next ----------
  {
    const [cx, cy] = SPOT.domino, n = M.CHAIN.length, y0 = cy - 2, sp = 1.8;
    const g = asm('dmChain', root, { title: "Una cadena de causas y efectos", sub: "el ciclo del agua, del sol a la lluvia" });
    part(g, new THREE.BoxGeometry(n * sp + 1.6, 0.12, 2), { pal: 'base', tone: 'faint', name: "La tabla", pos: [cx, y0 - 0.06, 0] });
    const ds = M.CHAIN.map((t, i) => { const p = new THREE.Group(); p.position.set(cx - (n - 1) * sp / 2 + sp * i - 0.25, y0, 0); g.add(p);
      part(p, new THREE.BoxGeometry(0.5, 2.6, 1.4), { pal: i ? 'paper' : 'red', name: t, pos: [0.25, 1.3, 0] }); return p; });
    ups.push(c => ds.forEach((p, i) => { p.rotation.z = -Math.asin((sp - 0.5) / 2.6) * M.fall4(c, i); }));
    M.CHAIN.forEach((t, i) => labels.push(live(() => V(cx - (n - 1) * sp / 2 + sp * i, y0 + (i % 2 ? 3.3 : 4.1), 0.3), () => M.fall4(now, i) > 0.5 ? `<span style="color: var(--red)">${t}</span>` : t, 'mark')));
  }

  // ---------- 4.5 reasons and evidence: the author's point on pillars; the pillar with no evidence rocks ----------
  {
    const [cx, cy] = SPOT.support, y0 = cy - 2.4;
    const pt = asm('spPoint', root, { title: "La idea del autor", sub: M.POINT });
    slab(pt, 9, 0.45, 2, [cx, y0 + 3.9, 0], { pal: 'red', name: `La idea: ${M.POINT}` });
    const rs = asm('spReasons', root, { title: "Razones", sub: M.REASONS.map(r => r.reason).join('; ') });
    const ev = asm('spEvidence', root, { title: "Evidencia", sub: "datos y ejemplos que apoyan una razón" });
    let wob;
    M.REASONS.forEach((r, i) => {
      const x = cx - 3.4 + 3.4 * i;
      if (r.evidence) { slab(ev, 1.6, 0.7, 1.4, [x, y0 + 0.35, 0], { pal: 'blue', name: `Evidencia: ${r.evidence}` }); slab(rs, 0.8, 2.6, 0.8, [x, y0 + 0.7 + 1.3, 0], { name: `Razón: ${r.reason}` }); }
      else { const p = new THREE.Group(); p.position.set(x, y0, 0); rs.add(p); part(p, new THREE.BoxGeometry(0.8, 2.6, 0.8), { name: `Razón: ${r.reason} (sin evidencias)`, pos: [0, 1.3, 0] }); wob = p; }
      labels.push(mark(r.reason, () => V(x, y0 - 0.45, 1)));
      if (!r.evidence) labels.push(mark("sin evidencias", () => V(x, y0 - 1.05, 1), "vec grey"));
    });
    ups.push(c => { wob.rotation.z = -M.lean5(c); });
    labels.push(mark(M.POINT, () => V(cx, y0 + 4.7, 0.5), "vec red"));
  }

  // ---------- 4.6 accounts: a witness at the event, and a writer far off who learns of it from records ----------
  {
    const [cx, cy] = SPOT.accounts, y0 = cy - 2;
    const evt = asm('acEvent', root, { title: "El evento", sub: "the Riverside Bridge opens" });
    slab(evt, 5.4, 0.35, 1.4, [cx - 2.4, y0 + 0.9, 0], { pal: 'red', name: "El puente" });
    for (const x of [-4.6, -0.2]) slab(evt, 0.5, 0.9, 1.2, [cx + x, y0 + 0.45, 0], { pal: 'paper', name: "Un muelle" });
    const f = asm('acFirst', root, { title: "Un relato de primera mano", sub: M.ACCOUNTS.first });
    pawn(f, { pal: 'blue', name: "El testigo", pos: [cx - 2.4, y0 + 1.07, 0.2], s: 1.6 });
    const s = asm('acSecond', root, { title: "Un relato de segunda mano", sub: M.ACCOUNTS.second });
    pawn(s, { pal: 'paper', name: "El reportero", pos: [cx + 4.4, y0, 0], s: 2 });
    slab(s, 1.6, 2, 0.1, [cx + 5.9, y0 + 1, 0], { pal: 'paper', tone: 'lo', name: "Registros de la ciudad" });
    const link = courier(s, "Se entera por registros y testigos", { pal: 'blue' });
    ups.push(c => link.set(V(cx + 5.4, y0 + 1.6, 0.3), V(cx + 4.6, y0 + 1.6, 0.3), 0.6, 0.4, M.look6(c)));
    labels.push(mark("de primera mano: “I held my dad’s hand”", () => V(cx - 2.4, y0 + 3.2, 0.3), "vec blue"), mark("de segunda mano: “City records show”", () => V(cx + 4.8, y0 + 3.2, 0.3), 'vec'),
      mark("estuvo ahí", () => V(cx - 2.4, y0 - 0.5, 1)), mark("no estuvo ahí", () => V(cx + 4.4, y0 - 0.5, 1)));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
