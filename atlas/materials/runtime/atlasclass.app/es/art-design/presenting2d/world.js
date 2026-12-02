// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Works are paper boards in paper frames, their compositions a few cut-paper shapes (a disc, bars, squares: generic,
// never a real artwork); written evidence is a paper card with a bar per field; the rubric is a board of paper tiles;
// viewers and readers are paper pawns; the studio is a lamp, a camera and the work on the wall.
// Colour code: red is what the page is about (the work in hand, the idea, where the evidence sits, the strong entry,
// the transformed work, the scores of 3 and up, the chosen five); blue the second thing (materials, the decision
// rule's gate, the cited source, the Sustained Investigation's share). Light on the wall is shown as value, in greys.
// Every moving thing runs on its scene's loop (model.js RUN), so nothing ever jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { graphBoard, rod, setRod, bars } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { wall: 0, synth: 40, rubric: 76, fields: 116, source: 156, critique: 192, photo: 232, score: 274, choose: 312 };

const { smooth } = M;
const lerp = (a, b, t) => a + (b - a) * t;
const rad = d => d * Math.PI / 180;
const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const RED = shadeMat('red'), PAPER = shadeMat('paper'), DARK = shadeMat('dark'), GLOW = shadeMat('glow');
const slab = (parent, w, h, d, pos, o = {}) => part(parent, box(w, h, d, 0.04), { pal: 'paper', tone: 'mid', ...o, pos });
// a part that update() moves or resizes: the explode springs leave it alone
const mover = (parent, geo, o) => { const m = part(parent, geo, o); m.userData.home = null; return m; };
// a flat disc facing the camera (+z)
const disc = (r, d = 0.12) => cyl(r, d, 48).rotateX(Math.PI / 2);
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
// a person: a paper pawn (body and head)
function pawn(parent, name, x, y, z = 0, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  part(g, cyl(0.34, 0.95, 32, 0.2), { name, pos: [0, 0.48, 0] });
  part(g, new THREE.SphereGeometry(0.26, 24, 16), { name, pos: [0, 1.22, 0] });
  return g;
}
// a work: a paper frame and its board, with a composition of a few cut-paper shapes. kind names the composition;
// the red disc (when there is one) goes into `motif` instead, so it can be lit apart from the rest.
function work(parent, motif, name, kind, w, h) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w + 0.32, h + 0.32, 0.14, 0.03), { pal: 'base', tone: 'lo', name: `${name}: marco`, pos: [0, 0, -0.07] });
  part(g, box(w, h, 0.06, 0.02), { pal: 'board', tone: 'lo', name: `${name}: tablero`, pos: [0, 0, 0.03] });
  const m = new THREE.Group(); (motif || g).add(m);
  const sh = (geo, pal, pos, o = {}) => part(g, geo, { pal, tone: 'mid', name: `${name}: ${o.n || 'shape'}`, pos, rot: o.rot, ex: o.ex });
  const red = (r, x, y) => part(m, disc(r), { pal: 'red', tone: 'hi', name: `${name}: círculo rojo`, pos: [x, y, 0.14], ex: [0, 0, 0.5] });
  const s = w / 3;
  if (kind === 0) { red(0.75 * s, -0.45 * s, 0.75 * s); sh(box(2.4 * s, 0.24 * s, 0.08), 'dark', [0.25 * s, -0.7 * s, 0.1], { rot: [0, 0, rad(28)], n: 'bar' }); }
  if (kind === 1) { red(0.4 * s, 0.7 * s, -1.1 * s); [-0.9, -0.4, 0.1].forEach(x => sh(box(0.22 * s, 2.6 * s, 0.08), 'dark', [x * s, 0.3 * s, 0.1], { n: 'bar' })); }
  if (kind === 2) { red(0.6 * s, 0, 0); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; sh(box(0.34 * s, 0.34 * s, 0.08), 'dark', [1.15 * s * Math.cos(a), 1.15 * s * Math.sin(a), 0.1], { n: 'square', rot: [0, 0, a] }); } }
  if (kind === 3) for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) sh(box(0.62 * s, 0.62 * s, 0.08), (i + j) % 2 ? 'blue' : 'base', [(i - 1) * 0.8 * s, (j - 1.5) * 0.8 * s, 0.1], { n: 'square' });
  if (kind === 4) { part(g, box(1.8 * s, 2.2 * s, 0.04), { name: `${name}: plano`, pos: [-0.3 * s, 0.3 * s, 0.1], mat: fader('blue', 0.55) }); part(g, box(1.8 * s, 2.2 * s, 0.04), { name: `${name}: plano`, pos: [0.35 * s, -0.35 * s, 0.16], mat: fader('dark', 0.5) }); sh(box(0.08 * s, 3.2 * s, 0.04), 'ink', [0, 0, 0.22], { rot: [0, 0, rad(-35)], n: 'line' }); }
  return { g, m };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener and 7.1: five works on the wall, each with its written evidence ----------
  {
    const X = ST.wall, Y = 3, w = 3, h = 3.8, gap = 4.2, xs = i => X + (i - 2) * gap;
    slab(root, 22, 10, 0.3, [X, 2.4, -0.5], { pal: 'base', tone: 'faint', name: "Pared" });
    const wk = asm('works', root, { title: "Las Selected Works", sub: `${M.SW.works} obras, puntuadas juntas como un solo conjunto` });
    const mo = asm('motif', root, { title: "Un motivo compartido", sub: "el círculo rojo relaciona las tres primeras obras; las dos últimas no tienen relación" });
    const cd = asm('cards', root, { title: "Evidencia escrita", sub: "para cada obra: ideas, materiales, procesos, herramientas digitales, cita de la imagen" });
    const W = [], fills = [];
    for (let i = 0; i < M.SW.works; i++) {
      const a = work(wk, mo, `Obra ${i + 1}`, i, w, h); a.g.position.set(xs(i), Y, 0); a.m.position.copy(a.g.position); W.push(a);
      slab(cd, 3.2, 1.6, 0.08, [xs(i), Y - h / 2 - 1.35, 0], { name: `Obra ${i + 1}: evidencia escrita`, tone: 'lo' });
      fills.push([0, 1, 2].map(r => { const b = mover(cd, box(1, 0.18, 0.06, 0.02), { pal: 'dark', tone: 'mid', name: `Obra ${i + 1}: campo de texto` }); b.position.set(xs(i) - 1.3, Y - h / 2 - 0.85 - r * 0.45, 0.08); return b; }));
    }
    const len = [2.5, 1.7, 2.2];
    let k = 0, u = 0;
    labels.push(...W.map((a, i) => mark(`${i + 1}`, () => V(xs(i), Y + h / 2 + 0.55, 0), 'tick')),
      live(() => (look.rel || 0) > 0.5 ? V(xs(1), Y + h / 2 + 1.25, 0) : null, () => "relacionadas: un motivo, tres obras", "vec red"),
      live(() => (look.rel || 0) > 0.5 ? V((xs(3) + xs(4)) / 2, Y + h / 2 + 1.25, 0) : null, () => 'unrelated', "vec grey"),
      live(() => V(X - 10, Y - h / 2 - 3.2, 0), () => `obra ${k + 1} de ${M.SW.works}: su evidencia escrita`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'wall', M.SW.works); k = c.k; u = c.u;
      const pop = smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));
      W.forEach((a, i) => { const z = i === k ? 0.7 * pop : 0; a.g.position.z = z; a.m.position.z = z; });
      fills.forEach((row, i) => row.forEach((b, r) => {
        const f = i < k ? 1 : i > k ? 0 : smooth(0.1 + 0.2 * r, 0.3 + 0.2 * r, u), L = Math.max(len[r] * f, 0.001);
        b.scale.x = L; b.position.x = xs(i) - 1.3 + L / 2; b.visible = f > 0.01;
        b.material = i === k ? RED : DARK;
      }));
    });
  }

  // ---------- 7.2 materials, processes and ideas: unrelated, related, synthesized ----------
  {
    const X = ST.synth, Y = 3.4, R0 = 5.2, R1 = 3.6, R2 = 1.1, r = 2.1;
    const PAL = { materials: 'blue', processes: 'dark', ideas: 'red' };
    const KEY = { materials: 'mat', processes: 'proc', ideas: 'idea' };
    const D = M.MPI.map((c, j) => {
      const g = asm(KEY[c.key], root, { title: c.name, sub: c.def });
      const m = mover(g, disc(r, 0.1), { pal: PAL[c.key], tone: 'hi', name: c.name, mat: fader(PAL[c.key], 0.55) });
      return { m, a: rad(90 + 120 * j), z: 0.08 * j };
    });
    const lk = asm('links', root, { title: "Relaciones", sub: "conexiones visibles entre los componentes: relacionados, aún no uno solo" });
    const links = [0, 1, 2].map(() => rod(lk, { pal: 'ink', tone: 'hi', r: 0.05, name: "Conexión" }));
    const wh = asm('whole', root, { title: "Síntesis", sub: "fusión o integración: el todo es más que las partes" });
    const ring = mover(wh, new THREE.TorusGeometry(3.1, 0.07, 12, 96), { pal: 'ink', tone: 'hi', name: "Síntesis" });
    ring.position.set(X, Y, 0.2);
    let st = 0, R = R0;
    const at = (j, rr = R) => V(X + rr * Math.cos(D[j].a), Y + rr * Math.sin(D[j].a), D[j].z);
    labels.push(...M.MPI.map((c, j) => live(() => at(j, R + (st === 2 ? 2.6 : 0)).add(V(0, 0, 0.4)), () => c.name.toLowerCase(), j === 0 ? "vec blue" : j === 2 ? "vec red" : "vec grey")),
      live(() => V(X - 7.5, Y + 6.2, 0), () => M.STAGES[st], 'board'));
    ups.push(s => {
      const u = M.U(s, 'synth'), p = M.synthU(u);
      st = M.synthStage(u);
      R = lerp(R0 - (R0 - R1) * p.join - (R1 - R2) * p.merge, R0, p.out);
      D.forEach((d, j) => d.m.position.copy(at(j)));
      const on = p.join > 0.6 && p.merge < 0.5 && p.out < 0.5;
      links.forEach((l, j) => { if (on) { const A = at(j), B = at((j + 1) % 3), d = B.clone().sub(A).normalize().multiplyScalar(r * 0.98); setRod(l, A.clone().add(d), B.clone().sub(d)); l.visible = A.distanceTo(B) > 2 * r; } else l.visible = false; });
      const g = p.merge * (1 - p.out); ring.scale.setScalar(Math.max(g, 0.001)); ring.visible = g > 0.02;
    });
  }

  // ---------- 7.3 the rubric: three criteria by five levels; the written-evidence gate; the score ----------
  {
    const X = ST.rubric, cx = c => X - 5.2 + (c - 1) * 2.6, ry = r => 5 - r * 1.5;
    const tb = asm('rubric', root, { title: "La rúbrica de Selected Works", sub: "una puntuación holística, de 1 a 5, con tres criterios" });
    slab(tb, 15.4, 5.6, 0.12, [X - 0.6, 3.5, -0.1], { pal: 'board', tone: 'faint', name: "Rúbrica" });
    const T = [0, 1, 2].map(r => M.LEVELS.map(c => slab(tb, 2.4, 1.2, 0.16, [cx(c), ry(r), 0.05], { name: `${'ABC'[r]} · nivel ${c}`, tone: 'lo' })));
    // where the evidence sits: a red strip under the tile, so the tile's words stay readable
    const U = [0, 1, 2].map(r => M.LEVELS.map(c => mover(tb, box(2.3, 0.16, 0.2, 0.04), { pal: 'red', tone: 'hi', name: "Dónde está la evidencia", pos: [cx(c), ry(r) - 0.48, 0.2] })));
    const gt = asm('gate', root, { title: "La regla de la evidencia escrita", sub: "texto que no identifica materiales, procesos e ideas, o no tiene relación: solo 1 o 2" });
    const gate = mover(gt, box(0.28, 5, 0.9, 0.04), { pal: 'blue', tone: 'hi', name: "La compuerta" });
    const sc = asm('score', root, { title: "La puntuación", sub: "dónde está la evidencia, tras la regla de decisión" });
    M.LEVELS.forEach(c => part(sc, disc(0.42, 0.1), { pal: 'base', tone: 'lo', name: `Puntuación ${c}`, pos: [cx(c), 0.2, 0.05] }));
    const mk = mover(sc, new THREE.SphereGeometry(0.34, 24, 16), { pal: 'red', tone: 'hi', name: "Puntuación" });
    let C = M.CASES[0], show = 0;
    const SHORT = [M.RUB_A, M.RUB_B, M.RUB_C_SHORT];
    labels.push(...M.LEVELS.map(c => mark(`${c}`, () => V(cx(c), 6.6, 0), "vec grey")),
      ...["A · texto", "B · habilidades 2-D", "C · relaciones"].map((t, r) => mark(t, () => V(cx(1) - 2.0, ry(r), 0.2), 'tick')),
      ...[0, 1, 2].flatMap(r => M.LEVELS.map(c => mark(SHORT[r][c], () => V(cx(c), ry(r), 0.2)))),
      mark('score', () => V(cx(1) - 2.0, 0.2, 0.2), 'tick'),
      live(() => V(cx(1) - 1.2, -1.2, 0), () => `${M.WRITTEN[C.written]}; evidencia visual en ${C.level}: puntuación ${C.score}${C.capped ? ' (capped)' : ''}`, 'board'));
    ups.push(s => {
      const c = M.caseAt(s), u = c.u; C = c;
      show = smooth(0.04, 0.14, u) * (1 - smooth(0.9, 0.99, u));
      const hit = (r, k) => show > 0.5 && (r === 0 ? (c.written === 'identifies' ? k >= 3 : k <= 2) : k === c.level);
      U.forEach((row, r) => row.forEach((m, i) => { m.visible = hit(r, i + 1); }));
      const g = c.capped ? smooth(0.22, 0.36, u) * (1 - smooth(0.9, 0.98, u)) : 0;
      gate.position.set((cx(2) + cx(3)) / 2, lerp(10.5, 3.5, g), 0.4); gate.visible = g > 0.01;
      mk.position.set(lerp(cx(c.level), cx(c.score), smooth(0.42, 0.62, u)), 0.2, 0.4); mk.scale.setScalar(Math.max(show, 0.001));
    });
  }

  // ---------- 7.4 the written fields: each one's limit, and an entry typed into it ----------
  {
    const X = ST.fields, K = 0.03, x0 = X - 3, ry = i => 5.6 - i * 1.5;
    slab(root, 15, 8.4, 0.12, [X + 0.6, 2.8, -0.15], { pal: 'board', tone: 'faint', name: "El formulario" });
    const tk = asm('tracks', root, { title: "Los límites", sub: "caracteres, con espacios incluidos: cada barra es tan larga como lo permite su campo" });
    const en = asm('entries', root, { title: "Las entradas", sub: "lo que el estudiante escribió para una obra: débil (gris), luego sólido (rojo)" });
    const fill = M.SW_FIELDS.map((f, i) => {
      slab(tk, f.max * K, 0.5, 0.12, [x0 + f.max * K / 2, ry(i), 0], { pal: 'base', tone: 'lo', name: `${f.name}: ${f.max} caracteres` });
      return mover(en, box(1, 0.5, 0.2, 0.03), { pal: 'red', tone: 'hi', name: `${f.name}: entrada` });
    });
    let p = M.fieldsAt(0);
    const entry = f => (p.strong ? M.STRONG : M.WEAK)[f.key], typed = f => Math.round(M.LEN(entry(f)) * p.type);
    const cut = (t, n = 58) => t.length > n ? `${t.slice(0, n)}…` : t;
    labels.push(...M.SW_FIELDS.map((f, i) => mark(f.name, () => V(x0 - 0.3, ry(i), 0.2), 'tick')),
      ...M.SW_FIELDS.map((f, i) => live(() => V(x0 + f.max * K + 0.3, ry(i), 0.2), () => `${typed(f)} / ${f.max}`, 'board')),
      ...M.SW_FIELDS.map((f, i) => live(() => typed(f) ? V(x0, ry(i) + 0.62, 0.2) : null, () => `<span style="font-size:12px">${cut(entry(f).slice(0, typed(f)))}</span>`, 'board')),
      live(() => V(x0 - 4.6, 7.5, 0), () => p.strong ? "sólida: específica y vista en la obra" : "débil: cierta, pero obvia y escasa", 'board'));
    ups.push(s => {
      p = M.fieldsAt(M.U(s, 'fields'));
      M.SW_FIELDS.forEach((f, i) => { const L = Math.max(typed(f) * K, 0.001), m = fill[i]; m.scale.set(L, 1, 1); m.position.set(x0 + L / 2, ry(i), 0.1); m.visible = typed(f) > 0; m.material = p.strong ? RED : DARK; });
    });
  }

  // ---------- 7.4 a cited source, observably transformed ----------
  {
    const X = ST.source, Y = 3.4, n = 5, sw = 0.72, H = 4.4, S0 = X - 5, S1 = X + 4.2;
    const sa = asm('sourceA', root, { title: "La imagen fuente", sub: "una fotografía preexistente: debe citarse" });
    const tf = asm('transform', root, { title: "La obra del estudiante", sub: "la fuente cortada, desplazada y dibujada encima: transformada de forma observable" });
    const ct = asm('cite', root, { title: "La cita de la imagen", sub: `hasta ${M.limit('citation')} caracteres: de dónde vino la fuente` });
    const band = i => 0.6 + 0.9 * Math.sin(i * 1.3);                            // the photograph's horizon, strip by strip
    for (let i = 0; i < n; i++) { const x = S0 + (i - 2) * sw; slab(sa, sw - 0.02, H, 0.08, [x, Y, 0], { pal: 'blue', tone: 'lo', name: "Fotografía fuente" }); slab(sa, sw - 0.02, 0.5, 0.1, [x, Y + band(i) - 1, 0.06], { pal: 'ink', tone: 'lo', name: "Fotografía fuente" }); }
    slab(ct, 3, 0.7, 0.08, [S0, Y - H / 2 - 0.9, 0], { name: "Cita de la imagen", tone: 'lo' });
    const strips = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); tf.add(g);
      part(g, box(sw - 0.02, H, 0.08, 0.02), { pal: 'blue', tone: 'mid', name: "Tira cortada" });
      part(g, box(sw - 0.02, 0.5, 0.1, 0.02), { pal: 'ink', tone: 'mid', name: "Tira cortada", pos: [0, band(i) - 1, 0.06] });
      return g;
    });
    const marks = [0, 1, 2, 3].map(() => rod(tf, { pal: 'red', tone: 'hi', r: 0.07, name: "Línea dibujada" }));
    let u = 0;
    labels.push(mark("imagen fuente", () => V(S0, Y + H / 2 + 0.5, 0), 'tick'), mark('cited', () => V(S0, Y - H / 2 - 0.9, 0.2), "vec blue"),
      live(() => smooth(0.1, 0.4, u) > 0.5 ? V(S1, Y + H / 2 + 0.9, 0) : null, () => smooth(0.45, 0.7, u) > 0.5 ? "transformada: cortada, desplazada, dibujada encima" : "una copia aún no es una obra", "vec red"));
    ups.push(s => {
      u = M.U(s, 'source');
      const out = smooth(0.9, 1, u), mv = smooth(0.08, 0.4, u) * (1 - out), re = smooth(0.42, 0.66, u) * (1 - out), dr = smooth(0.66, 0.82, u) * (1 - out);
      strips.forEach((g, i) => {
        const x0 = S0 + (i - 2) * sw, x1 = S1 + (i - 2) * (sw + 0.28);
        g.position.set(lerp(x0, lerp(S1 + (i - 2) * sw, x1, re), mv), Y + re * 0.7 * Math.sin(i * 2.1), 0.3 * mv);
        g.rotation.z = re * rad(6) * Math.sin(i * 1.7);
        g.visible = mv > 0.01;
      });
      marks.forEach((m, j) => { const xa = S1 - 1.9, y = Y - 1.4 + j * 0.95, L = 3.8 * dr; setRod(m, V(xa, y, 0.5), V(xa + L, y + 0.35 * Math.sin(j * 2.3) * dr, 0.5)); m.visible = dr > 0.02; });
    });
  }

  // ---------- 7.5 critique: describe, analyze, interpret, evaluate; and the context a work is made and viewed in ----------
  {
    const X = ST.critique, Y = 3.6, w = 4, h = 5;
    const wc = asm('workC', root, { title: "La obra", sub: "una obra hipotética de un estudiante bajo crítica" });
    slab(wc, w + 0.32, h + 0.32, 0.14, [X, Y, -0.07], { pal: 'base', tone: 'lo', name: "Marco" });
    slab(wc, w, h, 0.06, [X, Y, 0.03], { pal: 'board', tone: 'lo', name: "Tablero" });
    const P = { disc: V(X - 0.7, Y + 1.1, 0.14), bars: V(X + 1.0, Y + 0.2, 0.12), sq: V(X - 0.9, Y - 1.4, 0.12) };
    part(wc, disc(0.85), { pal: 'red', tone: 'hi', name: "Círculo rojo", pos: P.disc.toArray() });
    [-0.35, 0, 0.35].forEach(d => part(wc, box(0.2, 3, 0.08), { pal: 'dark', name: "Barra", pos: [P.bars.x + d * 1.4, P.bars.y, 0.1] }));
    part(wc, box(1.2, 1.2, 0.08), { pal: 'blue', name: "Cuadrado azul", pos: P.sq.toArray() });
    const ds = asm('describe', root, { title: "Describir", sub: "los componentes, señalados y enumerados" });
    const tags = [[P.disc, V(X - 4.2, Y + 2.6, 0.2)], [P.bars, V(X + 4.4, Y + 2.2, 0.2)], [P.sq, V(X - 4.2, Y - 2.4, 0.2)]].map(([a, b]) => { const r = rod(ds, { pal: 'dark', tone: 'mid', r: 0.025, name: "Puntero" }); return { r, a, b }; });
    const an = asm('analyze', root, { title: "Analizar", sub: "cómo interactúan los componentes: contraste, repetición, énfasis" });
    const L1 = rod(an, { pal: 'ink', tone: 'hi', r: 0.05, name: "Contraste: círculo rojo contra barras grises" }), L2 = rod(an, { pal: 'ink', tone: 'hi', r: 0.05, name: "Equilibrio: el cuadrado responde al círculo" });
    const vw = asm('viewers', root, { title: "Interpretar", sub: "tres espectadores, tres lecturas: cada una desde su propia experiencia" });
    const pw = [-2.2, 0, 2.2].map(d => pawn(vw, "Espectador", X + d, -1.6, 4, 1.1));
    const cr = asm('criteria', root, { title: "Evaluar", sub: "la obra comparada con criterios, con evidencia visual" });
    slab(cr, 3.2, 3.8, 0.1, [X + 6.6, Y - 0.6, 0], { pal: 'board', tone: 'lo', name: "Criterios" });
    const ticks = [0, 1, 2].map(i => mover(cr, box(0.5, 0.5, 0.14, 0.04), { name: "Criterio", pos: [X + 5.6, Y + 0.6 - i * 1.1, 0.1] }));
    ticks.forEach((t, i) => t.position.set(X + 5.5, Y + 0.6 - i * 1.1, 0.1));
    const cx = asm('context', root, { title: "Contexto", sub: "cuándo, dónde, cómo, por qué y por quién se hizo y se vio una obra" });
    const ring = M.CONTEXT.map((t, i) => { const a = rad(90 + 360 * i / M.CONTEXT.length), p = V(X + 5.2 * Math.cos(a) * 1.15, Y + 4.2 * Math.sin(a), 0.4); const m = mover(cx, box(1.9, 0.7, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: `Contexto: ${t}` }); m.position.copy(p); return { m, p, t }; });
    let k = 0, ctx = 0;
    const VIEW = ["un amanecer", "una advertencia", "alguien solo"], CRIT = ['synthesis', "Habilidades 2-D", "idea evidente"];
    labels.push(...["círculo rojo", "tres barras grises", "cuadrado azul"].map((t, i) => live(() => k >= 0 && ctx < 0.5 ? tags[i].b.clone().add(V(0, 0.35, 0)) : null, () => t, i ? 'tick' : "vec red")),
      live(() => k >= 1 && ctx < 0.5 ? V(X + 0.4, Y + 2.1, 0.6) : null, () => 'contrast', "vec grey"), live(() => k >= 1 && ctx < 0.5 ? V(X - 1.6, Y - 0.2, 0.6) : null, () => 'balance', "vec grey"),
      ...VIEW.map((t, i) => live(() => k >= 2 || ctx > 0.5 ? V(X + (i - 1) * 2.2, 0.35 + 0.55 * (i % 2), 4) : null, () => `“${t}”`, 'mark')),
      ...CRIT.map((t, i) => live(() => k >= 3 && ctx < 0.5 ? V(X + 7.9, Y + 0.6 - i * 1.1, 0.2) : null, () => t, 'tick')),
      ...ring.map(r => live(() => ctx > 0.5 ? r.p.clone().add(V(0, 0, 0.2)) : null, () => r.t, "vec blue")),
      live(() => V(X - 6, Y + 4.6, 0), () => ctx > 0.5 ? "contexto: hecha, y vista" : `${M.STEPS[k].name}: ${M.STEPS[k].text}`, 'board'));
    ups.push(s => {
      ctx = look.ctx || 0;
      const c = M.cycle(s, 'critique', M.STEPS.length); k = c.k;
      const desc = ctx < 0.5;
      tags.forEach(t => { setRod(t.r, t.a, t.b); t.r.visible = desc; });
      setRod(L1, P.disc.clone().add(V(0.8, -0.2, 0.2)), V(P.bars.x - 0.5, P.bars.y + 0.6, 0.3)); setRod(L2, P.disc.clone().add(V(-0.1, -0.85, 0.2)), P.sq.clone().add(V(0.1, 0.6, 0.2)));
      L1.visible = L2.visible = desc && k >= 1;
      pw.forEach(p => { p.visible = k >= 2 || !desc; });
      ticks.forEach((t, i) => { t.material = k >= 3 && desc && c.u > 0.15 + 0.25 * i ? RED : PAPER; t.visible = desc; });
      ring.forEach(r => { r.m.scale.setScalar(Math.max(ctx, 0.001)); r.m.visible = ctx > 0.02; });
      cr.visible = desc;
    });
  }

  // ---------- 7.6 photographing the work: even light, square to the lens, cropped to the edges ----------
  {
    const X = ST.photo, Y = 3.2, s = 0.2, Ww = M.PHOTO.W * s, Hh = M.PHOTO.H * s, N = 12, CX = X + 14.5;
    const wk = asm('workP', root, { title: "La obra en la pared", sub: `${M.PHOTO.W} × ${M.PHOTO.H} pulgadas (hipotética); su valor muestra la luz que recibe` });
    slab(root, 13, 8.6, 0.2, [X, Y, -0.45], { pal: 'base', tone: 'faint', name: "Pared" });
    const tilt = new THREE.Group(); tilt.position.set(X, Y, 0); wk.add(tilt);
    part(tilt, box(Ww + 0.3, Hh + 0.3, 0.12, 0.03), { pal: 'base', tone: 'lo', name: "Marco", pos: [0, 0, -0.06] });
    // value strips: how much light each part of the work gets, as grey
    const geo = (n = N) => { const g = new THREE.PlaneGeometry(1, 1, n, 1); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return g; };
    const flat = g => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true })); m.userData = { noEdge: true }; return m; };
    const wallImg = flat(geo()); wallImg.scale.set(Ww, Hh, 1); wallImg.position.z = 0.02; tilt.add(wallImg);
    const lp = asm('lamps', root, { title: "Dos lámparas a 45°", sub: `cada una a ${M.PHOTO.L} pulgadas del centro de la obra (hipotético)` });
    const lamps = [-1, 1].map(side => {
      const [lx, lz] = M.lampPos(side), p = V(X + lx * s, Y, lz * s), g = new THREE.Group(); g.position.copy(p); lp.add(g);
      g.lookAt(X, Y, 0);
      const head = part(g, cyl(0.32, 0.9, 32, 0.5).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: side < 0 ? "Lámpara izquierda" : "Lámpara derecha" });
      part(lp, cyl(0.06, Y + 1.4, 12), { pal: 'dark', tone: 'lo', name: "Soporte", pos: [p.x, (Y - 1.4) / 2 - 0.2, p.z] });
      return head;
    });
    const cm = asm('camera', root, { title: "La cámara", sub: `sobre la línea central de la obra, a ${M.PHOTO.cam} pulgadas, con el lente paralelo a la superficie` });
    slab(cm, 1.3, 0.9, 0.8, [X, Y, M.PHOTO.cam * s], { pal: 'dark', name: "Cámara" });
    part(cm, cyl(0.3, 0.5, 24).rotateX(Math.PI / 2), { pal: 'ink', name: "Lente", pos: [X, Y, M.PHOTO.cam * s - 0.6] });
    // the photo: what the camera records, with the wall around it until it is cropped
    const ph = asm('photo', root, { title: "La foto", sub: "lo que registra la cámara: luz, forma y recorte" });
    const bg = mover(ph, box(1, 1, 0.06, 0.02), { pal: 'base', tone: 'lo', name: "Fondo en la foto" });
    const img = flat(geo()); img.position.set(CX, Y, 0.06); ph.add(img);
    const crop = [0, 1, 2, 3].map(() => rod(ph, { pal: 'red', tone: 'hi', r: 0.04, name: "Cultivo" }));
    const col = new THREE.Color(), DK = new THREE.Color(COLOR.ink), LT = new THREE.Color(COLOR.paper);
    const top = lux => { let m = 0; for (let j = 0; j <= N; j++) m = Math.max(m, lux(j)); return m; };
    let p = M.photoU(0), uu = 0;
    labels.push(mark("la obra", () => V(X, Y + Hh / 2 + 0.6, 0), 'tick'), mark("la foto", () => V(CX, Y + Hh / 2 + 1.5, 0), 'tick'),
      mark('lamp', () => V(X + M.lampPos(-1)[0] * s, Y + 0.9, M.lampPos(-1)[1] * s), 'tick'), mark('lamp', () => V(X + M.lampPos(1)[0] * s, Y + 0.9, M.lampPos(1)[1] * s), 'tick'),
      mark('camera', () => V(X, Y + 0.9, M.PHOTO.cam * s), 'tick'),
      live(() => V(X - 6, Y + 5.4, 0), () => M.photoStep(uu), 'board'));
    const paint = (mesh, kTop, xs) => {
      const pos = mesh.geometry.attributes.position, cl = mesh.geometry.attributes.color, E = j => M.lux(-M.PHOTO.W / 2 + M.PHOTO.W * j / N, [-1]) + p.two * M.lux(-M.PHOTO.W / 2 + M.PHOTO.W * j / N, [1]);
      const mx = top(j => M.lux(-M.PHOTO.W / 2 + M.PHOTO.W * j / N, [-1]) + M.lux(-M.PHOTO.W / 2 + M.PHOTO.W * j / N, [1]));
      for (let i = 0; i < pos.count; i++) {
        const j = i % (N + 1), up = i < N + 1;                             // PlaneGeometry: the top row first
        col.copy(DK).lerp(LT, Math.min(E(j) / mx, 1)); cl.setXYZ(i, col.r, col.g, col.b);
        if (xs) pos.setXYZ(i, (j / N - 0.5) * xs * (up ? kTop : 1), (up ? 0.5 : -0.5) * Hh, 0);
      }
      cl.needsUpdate = true; pos.needsUpdate = true;
    };
    ups.push(st => {
      uu = M.U(st, 'photo'); p = M.photoU(uu);
      lamps[0].material = GLOW; lamps[1].material = p.two > 0.5 ? GLOW : PAPER;
      tilt.rotation.x = -rad(M.PHOTO.tilt) * p.tilt;
      paint(wallImg, 1, 0);
      const kTop = lerp(1, M.KEY, p.tilt); paint(img, kTop, Ww);
      const m = lerp(0.9, 0, p.crop), w2 = Ww / 2 + m, h2 = Hh / 2 + m;
      bg.scale.set(2 * w2, 2 * h2, 1); bg.position.set(CX, Y, 0);
      const c = [V(CX - w2, Y - h2, 0.12), V(CX + w2, Y - h2, 0.12), V(CX + w2, Y + h2, 0.12), V(CX - w2, Y + h2, 0.12)];
      crop.forEach((r, i) => setRod(r, c[i], c[(i + 1) % 4]));
    });
  }

  // ---------- 7.7 how the portfolio becomes a score: the weights, the readers, the 2025 scores ----------
  {
    const X = ST.score, H = 0.075, x0 = X - 7.5;
    const wt = asm('weights', root, { title: "Los pesos", sub: `Selected Works ${M.SW.weight}%, Sustained Investigation ${M.SI.weight}%` });
    const parts = [...M.SI_ROWS.map(r => ({ name: `SI ${r.key} · ${r.name}`, w: M.ofTotal(r.w), pal: 'blue' })), { name: "Selected Works", w: M.SW.weight, pal: 'red' }];
    const blocks = parts.map(q => ({ q, m: mover(wt, box(2.2, 1, 1.2, 0.04), { pal: q.pal, tone: 'mid', name: `${q.name}: ${q.w}%` }) }));
    const rd = asm('readers', root, { title: "Los lectores", sub: `cada sección la leen al menos ${M.READERS} evaluadores, de forma independiente` });
    for (let i = 0; i < M.READERS; i++) { pawn(rd, "Evaluador: Selected Works", x0 - 2.2 - 0.75 * i, -0.2, 0.6 - 0.5 * (i % 2), 0.85); pawn(rd, "Evaluador: Sustained Investigation", x0 + 2.2 + 0.75 * i, -0.2, 0.6 - 0.5 * (i % 2), 0.85); }
    const B = graphBoard(root, { at: [X - 1, 0, 0], x: [0, 5], y: [0, 50], unit: [1.4, 0.13], grid: [0, 10], ticks: [0, 10] });
    const ds = asm('dist', root, { title: "Las calificaciones de 2025", sub: `AP 2-D Art and Design, ${M.N2025.toLocaleString('en-US')} estudiantes` });
    const hi = bars(B, ds, 3, { pal: 'red', depth: 0.3, name: "Obtuvieron 3 o más" }), lo = bars(B, ds, 2, { pal: 'dark', depth: 0.3, name: "Obtuvieron 1 o 2" });
    const D = s => M.DIST.find(d => d.s === s).p;
    let g = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "% de estudiantes" }), ...M.LEVELS.map(s => mark(`${s}`, () => B.P(s - 0.5, 0).add(V(0, -0.45, 0)), "vec grey")),
      ...M.LEVELS.map(s => live(() => g > 0.95 ? B.P(s - 0.5, D(s)).add(V(0, 0.4, 0.3)) : null, () => `${D(s)}%`, s >= 3 ? "vec red" : 'tick')),
      ...parts.map((q, i) => live(() => g > 0.95 ? V(x0 + 1.4, blocks[i].m.position.y, 0.7) : null, () => `${q.name} ${q.w}%`, 'board')),
      mark("Calificación AP, 2025", () => B.P(2.5, 0).add(V(0, -1.2, 0))));
    ups.push(s => {
      g = M.scoreU(M.U(s, 'score'));
      let y = -0.2;
      blocks.forEach(({ q, m }) => { const hh = Math.max(q.w * H * g, 0.001); m.scale.y = hh; m.position.set(x0, y + hh / 2, 0); y += hh + 0.05 * g; });
      hi.set([3, 4, 5].map(s => [s - 0.85, s - 0.15, D(s) * g])); lo.set([1, 2].map(s => [s - 0.85, s - 0.15, D(s) * g]));
    });
  }

  // ---------- 7.8 choosing the five: ten candidates on the table, the strongest five to the wall ----------
  {
    const X = ST.choose, n = M.POOL.length, tx = i => X - 9.9 + i * 2.2, w = 1.4, h = 1.8;
    slab(root, 23, 0.3, 4.6, [X, -0.2, 1.6], { pal: 'base', tone: 'lo', name: "Mesa" });
    slab(root, 15, 4, 0.3, [X, 5.4, -1.6], { pal: 'base', tone: 'faint', name: "Pared" });
    const pl = asm('pool', root, { title: "Los candidatos", sub: "diez obras terminadas, cada una calificada en habilidad y síntesis (hipotético)" });
    const ch = asm('chosen', root, { title: "Las cinco elegidas", sub: "la habilidad y la síntesis más sólidas, cada una con su idea visible" });
    const slot = new Map(M.CHOSEN.map((i, k) => [i, k]));
    const F = M.POOL.map((c, i) => {
      const a = work(slot.has(i) ? ch : pl, null, `Candidata ${i + 1}`, i % 5, w, h); a.g.position.set(tx(i), 0.95, 1.6); a.g.rotation.x = rad(-62); return a.g;
    });
    labels.push(...M.POOL.map((c, i) => mark(`${c.skill}·${c.mpi}${c.idea ? '' : ' ✗'}`, () => V(tx(i), -0.1, 3.4))),
      mark("habilidad·síntesis, 1–5; ✗ idea no vista", () => V(tx(0) - 0.8, -1.0, 4.4), 'board'), mark("Selected Works", () => V(X - 7, 7.8, -1.4), 'board'));
    ups.push(s => {
      const r = M.chooseU(M.U(s, 'choose')).rise;
      F.forEach((g, i) => {
        if (!slot.has(i)) return;
        const k = slot.get(i), t = smooth(0.08 * k, 0.6 + 0.08 * k, r);
        g.position.set(lerp(tx(i), X - 5.2 + k * 2.6, t), lerp(0.95, 5.4, t) + 0.8 * Math.sin(Math.PI * t), lerp(1.6, -1.3, t));
        g.rotation.x = lerp(rad(-62), 0, t);
      });
    });
  }

  return { labels, update: (s, l = {}) => { look = l; for (const f of ups) f(s); } };
}
