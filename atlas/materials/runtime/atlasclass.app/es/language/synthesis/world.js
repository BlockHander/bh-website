// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The synthesis essay as a paper diorama: the six sources are paper cards (lines of text, a small bar chart, a
// picture), the writer's position is a pin, claims are blocks and stepping stones, and evidence runs from a card
// to a claim as a thread. Colour code: red is the writer's own (the position, the claims, commentary, the line of
// reasoning, the during-closure bars); blue is what comes from the sources (the evidence threads, the opposing push,
// the before-closure bars, the broader context). Every moving thing runs on loops whose periods divide the scene's
// run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { table: 0, prompt: 32, timing: 62, sources: 94, sort: 128, pin: 158, threads: 186, cite: 214, line: 244, chart: 276, counter: 304, stair: 332, context: 360 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1955;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const SRC = k => M.SOURCES.find(s => s.key === k);

const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', ex } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, ex });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));

// a thread: a tube from A to B along an arc, drawn out to fraction u (sag < 0 hangs it below the straight line)
function thread(parent, name, { r = 0.045, n = 40, pal = 'blue', tone = 'hi' } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (A, B, h, u = 1) => {
    m.visible = u > 0.01; if (!m.visible) return;
    for (let i = 0; i <= n; i++) arcAt(A, B, h, u * i / n, pts[i]);
    geo.update(pts);
  };
  return m;
}

// a source as a paper card: the introductory line as a tab across the top, then its body: lines of text, a small
// bar chart (Source B), or a picture (Source E). Faces +z; flat: lies on the table, face up.
const P_BODY = new THREE.CylinderGeometry(0.06, 0.09, 0.26, 10), P_HEAD = new THREE.SphereGeometry(0.075, 12, 8);
function card(parent, src, { pos = [0, 0, 0], flat = false, name } = {}) {
  const g = new THREE.Group(); parent.add(g); g.position.set(...pos); if (flat) g.rotation.x = -Math.PI / 2;
  const nm = name || `Source ${src.key} (${src.short})`;
  slab(g, 2.2, 2.9, 0.08, [0, 0, 0], { name: nm });
  g.tab = part(g, box(1.9, 0.26, 0.05, 0.02), { pal: 'base', tone: 'mid', name: `Source ${src.key}: información introductoria`, pos: [0, 1.15, 0.07], ex: [0, 0.45, 0.35] });
  if (src.kind === 'text') for (let j = 0; j < 7; j++) {
    const w = j === 6 ? 0.9 : 1.45 + 0.35 * rand();
    part(g, box(w, 0.07, 0.03, 0.01), { pal: 'dark', tone: 'faint', name: nm, pos: [-0.9 + w / 2, 0.76 - j * 0.27, 0.05] });
  }
  if (src.kind === 'chart') {
    part(g, box(1.7, 0.04, 0.03, 0.01), { pal: 'ink', tone: 'lo', name: nm, pos: [0, -1.05, 0.05] });
    M.CHART.cats.forEach((_, i) => [M.CHART.before[i], M.CHART.during[i]].forEach((v, j) => {
      const h = 1.85 * v / M.CHART.max;
      part(g, box(0.3, h, 0.06, 0.01), { pal: j ? 'red' : 'blue', tone: 'mid', name: `${nm}: ${M.CHART.cats[i]}, ${j ? 'during' : 'before'}`, pos: [-0.55 + i * 1.0 + j * 0.34, -1.05 + h / 2, 0.08] });
    }));
  }
  if (src.kind === 'image') {
    part(g, box(1.9, 2.0, 0.03, 0.01), { pal: 'base', tone: 'lo', name: nm, pos: [0, -0.1, 0.05] });
    // a street in relief: two café tables, people on foot, a bike rack, a loading-zone sign
    [[-0.5, -0.6], [0.35, -0.75]].forEach(([x, y]) => { part(g, box(0.42, 0.05, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: `${nm}: una mesa de café`, pos: [x, y, 0.1] }); part(g, box(0.05, 0.22, 0.05, 0.01), { pal: 'paper', tone: 'mid', name: `${nm}: una mesa de café`, pos: [x, y - 0.13, 0.1] }); });
    [[-0.75, -0.2], [-0.3, -0.05], [0.1, -0.25], [0.55, -0.1], [0.75, -0.35]].forEach(([x, y]) => {
      const b = part(g, P_BODY, { pal: 'paper', tone: 'mid', name: `${nm}: gente a pie`, pos: [x, y, 0.1] });
      part(g, P_HEAD, { pal: 'paper', tone: 'mid', name: `${nm}: gente a pie`, pos: [x, y + 0.2, 0.1] }); b.scale.z = 0.5;
    });
    part(g, box(0.04, 0.7, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: `${nm}: una señal de zona de carga`, pos: [0.8, 0.45, 0.1] });
    part(g, box(0.3, 0.22, 0.04, 0.01), { pal: 'blue', tone: 'mid', name: `${nm}: una señal de zona de carga`, pos: [0.8, 0.82, 0.12] });
    for (let i = 0; i < 4; i++) part(g, new THREE.TorusGeometry(0.1, 0.018, 6, 16), { pal: 'dark', tone: 'mid', name: `${nm}: un estacionamiento de bicicletas`, pos: [-0.75 + i * 0.16, 0.45, 0.1] });
  }
  return g;
}
// a pin: the writer's position, a needle with a red head
function pin(parent, name, { pal = 'red', h = 2.2, r = 0.36, mat } = {}) {
  const g = new THREE.Group(); parent.add(g);
  g.needle = part(g, cyl(0.05, h, 12, 0.012), { pal: 'ink', tone: 'mid', name, pos: [0, h / 2, 0], mat: mat && fader('ink') });
  g.head = part(g, new THREE.SphereGeometry(r, 24, 16), { pal, tone: 'hi', name, pos: [0, h + r * 0.7, 0], mat });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and the sample essay: six sources on a table, threads drawn to the position ----------
  {
    const X = ST.table, PIN = V(X, 0, 1.0);
    const tb = asm('tablesrc', root, { title: "Las seis fuentes", sub: "cuatro textos, una gráfica y una imagen" });
    slab(tb, 18, 0.4, 10.4, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "La tabla" });
    const at = [[-6.6, -3.0], [-2.2, -3.0], [2.2, -3.0], [6.6, -3.0], [-6.6, 2.4], [6.6, 2.4]];
    M.SOURCES.forEach((s, i) => card(tb, s, { pos: [X + at[i][0], 0.06, at[i][1]], flat: true }));
    const ps = asm('pin', root, { title: "Tu postura", sub: "la afirmación que defiende todo el ensayo" });
    const p = pin(ps, "Tu postura"); p.position.copy(PIN);
    const ev = asm('threads6', root, { title: "Evidencia", sub: "un hilo de una fuente a tu postura" });
    const th = M.SOURCES.map(s => thread(ev, `Evidencia de la Source ${s.key}`));
    const HEAD = V(X, 2.65, 1.0);
    // the sample essay's score: row A, row B, row C, one cube per point
    const sc = asm('score', root, { title: "El puntaje del ensayo de muestra", sub: "6 de 6: fila A 1, fila B 4, fila C 1" });
    const cubes = [[1, 'A'], [4, 'B'], [1, 'C']].flatMap(([n, r], j) => Array.from({ length: n }, (_, k) => ({ m: block(sc, 'red', `Fila ${r}: un punto`), j, k })));
    let n = 0, sw = 0;
    labels.push(...M.SOURCES.map((s, i) => mark(`Source ${s.key}`, () => V(X + at[i][0], 0.2, at[i][1] + 2.1), 'tick')),
      mark("tu postura", () => V(X, -0.2, 2.9), "vec red"),
      live(() => V(X, 5.2, -3.4), () => `${n} ${n === 1 ? 'source' : 'sources'} usadas · se necesitan al menos ${M.EXAM.minSources}`, 'board'),
      ...['A', 'B', 'C'].map((r, j) => live(() => sw > 0.5 ? V(X + 10.4 + j * 1.0, -0.4, 1.4) : null, () => r, 'tick')),
      live(() => sw > 0.5 ? V(X + 11.4, 4.7, 0.9) : null, () => `${M.EXAM.points} of ${M.EXAM.points}`, "vec red"));
    ups.push((s, look) => {
      const u = M.U(s, 'table'), t = M.tableU(u), o = 1 - t.out;
      sw = look.score || 0;
      // on the sample essay's page every source is in use: all six threads held
      n = sw > 0.5 ? M.SOURCES.length : M.tableN(u);
      th.forEach((m, i) => { const g = Math.max(smooth(i / 6, (i + 1) / 6, t.grow) * o, sw); m.set(V(X + at[i][0], 0.25, at[i][1]), HEAD, 2.2 + 0.4 * (i % 2), g); });
      cubes.forEach(({ m, j, k }) => { const x = X + 10.4 + j * 1.0, y = k * 0.86; m.visible = sw > 0.02; place(m, x - 0.38, x + 0.38, y + 0.02, y + 0.02 + 0.78 * sw, 0.6, 1.36); });
    });
  }

  // ---------- the prompt: fixed wording, with two slots that change from exam to exam ----------
  {
    const X = ST.prompt;
    const sh = asm('sheet', root, { title: "La redacción fija", sub: "igual en toda pregunta de síntesis" });
    slab(sh, 10, 11.6, 0.16, [X, 5.6, 0], { pal: 'board', tone: 'lo', name: "El prompt" });
    [7.6, 7.15, 6.7, 5.9].forEach((y, j) => part(sh, box(j === 2 ? 5.6 : 8.2, 0.12, 0.05, 0.02), { pal: 'dark', tone: 'lo', name: "La redacción fija", pos: [X - 4.1 + (j === 2 ? 2.8 : 4.1), y, 0.12] }));
    part(sh, box(3.6, 0.12, 0.05, 0.02), { pal: 'dark', tone: 'lo', name: "La redacción fija", pos: [X - 2.3, 5.45, 0.12] });
    [3.0, 2.4, 1.8, 1.2].forEach(y => part(sh, box(7.6, 0.1, 0.04, 0.02), { pal: 'paper', tone: 'faint', name: "La lista de tareas: tesis, evidencia de tres fuentes, comentario, gramática", pos: [X - 0.2, y, 0.12] }));
    const sl = asm('slots', root, { title: "Los espacios", sub: "la introducción del tema y el tema específico" });
    const intro = block(sl, 'blue', "La introducción del tema (varía)"), subj = block(sl, 'red', "El tema específico (varía)");
    const W1 = [6.8, 7.6, 8.0], W2 = [4.6, 5.8, 5.2];
    let at = { k: 0, u: 0 };
    labels.push(mark("el prompt", () => V(X, 12.0, 0), 'board'),
      mark("introducción del tema · varía", () => V(X - 4.3, 10.25, 0.3), "vec blue"),
      mark("igual en todos los exámenes", () => V(X + 5.4, 7.0, 0.2), 'mark'),
      mark("your position on … · varía", () => V(X + 3.6, 4.65, 0.3), "vec red"),
      mark("luego las cuatro tareas", () => V(X + 4.6, 2.1, 0.2), 'tick'),
      live(() => V(X, -0.7, 0.4), () => `${M.TOPICS[at.k].from}: <i>${M.TOPICS[at.k].subject}</i>`, 'mark'));
    ups.push(s => {
      at = M.promptAt(s);
      const g = smooth(0.04, 0.2, at.u) * (1 - smooth(0.86, 0.98, at.u)), w1 = W1[at.k] * g, w2 = W2[at.k] * g;
      const x0 = X - 4.4;
      intro.visible = subj.visible = g > 0.01;
      place(intro, x0, x0 + w1, 9.15, 9.75, 0.08, 0.3);
      place(subj, X - 0.3, X - 0.3 + w2, 5.25, 5.65, 0.08, 0.3);
    });
  }

  // ---------- the clock: the 15-minute reading period, then about 40 minutes for each essay ----------
  {
    const X = ST.timing, k = 0.13, x0 = X - k * M.EXAM.sectionMin / 2, xm = m => x0 + k * m;
    const sec = asm('section', root, { title: "Sección II", sub: `${M.EXAM.sectionMin} minutos, incluido el período de lectura` });
    slab(sec, k * M.EXAM.sectionMin + 1.2, 0.2, 5.2, [X, -0.1, 0.4], { pal: 'base', tone: 'lo', name: "Sección II" });
    M.SEGS.forEach((g, i) => slab(sec, k * g.min - 0.1, 0.6, 1.6, [xm(M.segStart(i) + g.min / 2), 0.3, -0.6], { pal: i === 0 ? 'blue' : i === 1 ? 'red' : 'paper', name: g.name, ex: [0, 0.6, 0] }));
    const pl = asm('plan', root, { title: "Un plan para la pregunta 1", sub: `${M.EXAM.readingMin} minutos de lectura, luego ${M.PLAN_Q1} de escritura` });
    let m0 = 0;
    M.PLAN.forEach(p => { slab(pl, k * p.min - 0.1, 0.36, 1.2, [xm(m0 + p.min / 2), 0.18, 1.5], { pal: p.key === 'read' ? 'blue' : p.key === 'write' ? 'red' : 'paper', tone: 'mid', name: `${p.name}: ${p.min} min`, ex: [0, 0, 0.8] }); m0 += p.min; });
    const cu = asm('now', root, { title: "El reloj", sub: "dónde estás en la sección" });
    const bar = rod(cu, { r: 0.04, pal: 'ink', name: "Ahora" }), head = dot(cu, { r: 0.2, pal: 'red', name: "Ahora" }); head.userData.home = null;
    let m = 0;
    labels.push(...M.SEGS.map((g, i) => mark(g.name, () => V(xm(M.segStart(i) + g.min / 2), 1.0, -0.6), i === 1 ? "vec red" : i === 0 ? "vec blue" : 'tick')),
      ...[0, 15, 55, 95, 135].map(t => mark(`${t}`, () => V(xm(t), -0.1, -1.9), 'tick')),
      mark('minutes', () => V(xm(M.EXAM.sectionMin) + 1.2, -0.1, -1.9), 'axis'),
      ...M.PLAN.map((p, i) => mark(`${p.min}`, () => V(xm(M.PLAN.slice(0, i).reduce((a, q) => a + q.min, 0) + p.min / 2), 0.5, 2.5), 'tick')),
      mark("el plan de la P1", () => V(xm(0) - 1.6, 0.3, 1.5), 'tick'),
      live(() => V(xm(m), 3.7, 0.4), () => `minute ${Math.floor(m)}`, "vec red"));
    ups.push(s => {
      m = M.timeMin(M.U(s, 'timing'));
      setRod(bar, V(xm(m), 0, 0.4), V(xm(m), 3.0, 0.4)); head.position.set(xm(m), 3.1, 0.4);
    });
  }

  // ---------- six sources, each read from its introductory line ----------
  {
    const X = ST.sources, dx = 3.4;
    slab(root, 6 * dx + 1, 0.3, 3.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El estante" });
    const cards = M.SOURCES.map((s, i) => {
      const a = asm(`src${s.key}`, root, { title: `Source ${s.key}`, sub: `${s.who}; ${s.where} (hipotético)` });
      return card(a, s, { pos: [X - 2.5 * dx + i * dx, 1.6, 0] });
    });
    const rd = asm('reading', root, { title: "La línea introductoria", sub: "quién la escribió, dónde y por qué" });
    const hl = block(rd, 'red', "La línea que se lee: quién, dónde, cuándo");
    let at = { k: 0, u: 0 };
    labels.push(...M.SOURCES.map((s, i) => mark(`Source ${s.key}<br>${s.kind}`, () => V(X - 2.5 * dx + i * dx, -0.6, 1.4), 'tick')),
      live(() => cards[at.k].position.clone().add(V(0, 2.25, 0)), () => `${M.SOURCES[at.k].who}`, "vec red"),
      live(() => cards[at.k].position.clone().add(V(0, 1.85, 0)), () => `${M.SOURCES[at.k].where}`, 'mark'));
    ups.push(s => {
      at = M.srcAt(s);
      const up = smooth(0.05, 0.25, at.u) * (1 - smooth(0.8, 0.98, at.u));
      cards.forEach((c, i) => { const e = i === at.k ? up : 0; c.position.set(X - 2.5 * dx + i * dx, 1.6 + 0.35 * e, 1.1 * e); });
      const c = cards[at.k].position; hl.visible = up > 0.02;
      place(hl, c.x - 0.97, c.x - 0.97 + 1.94 * smooth(0.2, 0.55, at.u), c.y + 1.0, c.y + 1.3, c.z + 0.06, c.z + 0.14);
    });
  }

  // ---------- sorting: each source supports, complicates or challenges the position ----------
  {
    const X = ST.sort, TR = { for: X - 6, complicates: X, against: X + 6 };
    const tr = asm('trays', root, { title: "Tres pilas", sub: "apoyan, complican, cuestionan" });
    Object.values(TR).forEach(x => slab(tr, 4.2, 0.3, 4.4, [x, -0.15, 2.0], { pal: 'base', tone: 'lo', name: "Una pila" }));
    const pp = asm('position2', root, { title: "Una postura contra la cual clasificar", sub: "close Main Street to cars" });
    const p = pin(pp, "La postura: close Main Street", { h: 1.6, r: 0.3 }); p.position.set(X, 0, -4.4);
    const cs = asm('sorted', root, { title: "Las seis fuentes", sub: "la postura de cada una frente a la postura" });
    const cards = M.SOURCES.map(s => card(cs, s, { flat: true }));
    const start = i => [X - 8.5 + i * 3.4, 0.06, -1.6];
    const slot = M.SOURCES.map((s, i) => { const k = M.SOURCES.slice(0, i).filter(t => t.stance === s.stance).length; return [TR[s.stance] + (k ? 0.5 : -0.5), 0.12 + 0.12 * k, 2.0 + (k ? 0.4 : -0.4)]; });
    labels.push(mark('supports', () => V(TR.for, -0.4, 4.6), "vec red"), mark('complicates', () => V(TR.complicates, -0.4, 4.6), 'mark'), mark('challenges', () => V(TR.against, -0.4, 4.6), "vec blue"),
      mark("close Main Street?", () => V(X, 2.8, -4.4), 'board'),
      ...M.SOURCES.map((s, i) => live(() => cards[i].position.clone().add(V(0, 0.3, 1.7)), () => `Source ${s.key}`, 'tick')));
    ups.push(s => {
      const w = M.sortW(M.U(s, 'sort'));
      cards.forEach((c, i) => {
        const g = smooth(i * 0.08, i * 0.08 + 0.6, w), a = start(i), b = slot[i];
        c.position.set(lerp(a[0], b[0], g), lerp(a[1], b[1], g) + 1.4 * Math.sin(Math.PI * g), lerp(a[2], b[2], g));
        c.rotation.z = 0.12 * (i % 3 - 1) * g;
      });
    });
  }

  // ---------- Row A: a thesis that stands, and two that don't ----------
  {
    const X = ST.pin;
    const bd = asm('board', root, { title: "La pregunta del enunciado", sub: "donde hay que tomar una postura" });
    slab(bd, 11, 0.3, 6.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La pregunta" });
    const ps = asm('thesis', root, { title: "La tesis propuesta", sub: "un punto, o ninguno" });
    const red = pin(ps, "Una postura defendible"), greys = [-1.8, 1.8].map(() => pin(ps, "Some say … others say", { pal: 'dark', mat: fader('dark') }));
    const ring = part(ps, new THREE.TorusGeometry(0.9, 0.05, 8, 40), { pal: 'red', tone: 'hi', name: "Una postura defendible", rot: [Math.PI / 2, 0, 0], mat: fader('red') }); ring.userData.home = null;
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 5.2, 0), () => M.THESES[at.k].name, 'board'),
      live(() => V(X, 4.5, 0), () => `${M.THESES[at.k].pts} ${M.THESES[at.k].pts === 1 ? 'point' : 'points'}`, M.THESES[at.k].pts ? "vec red" : 'mark'));
    ups.push(s => {
      at = M.pinAt(s);
      const t = M.THESES[at.k], g = smooth(0.08, 0.4, at.u), o = ends(at.u, 0.08);
      red.visible = t.key !== 'some' && o > 0.02;
      if (t.key === 'restate') { red.position.set(X - 0.8, 0.18, 0.4); red.rotation.set(0, 0, -Math.PI / 2 * (0.5 + 0.5 * g)); }
      else { red.position.set(X, lerp(2.4, 0, g), 0.4); red.rotation.set(0, 0, 0); }
      greys.forEach((p, i) => {
        p.visible = t.key === 'some' && o > 0.02;
        const sway = 0.35 * Math.sin(TAU * at.u * 2 + i * Math.PI);
        p.position.set(X + (i ? 1.8 : -1.8), lerp(1.4, -0.2, g), 0.4); p.rotation.set(0, 0, sway);
        setFade(p.head, 0.55 * o); setFade(p.needle, 0.55 * o);
      });
      setFade(ring, t.key === 'defend' ? smooth(0.4, 0.55, at.u) * o : 0); ring.position.set(X, 0.04, 0.4);
    });
  }

  // ---------- evidence, not summary: a thread holds only when commentary ties it to the claim ----------
  {
    const X = ST.threads, A = V(X - 3.9, 2.6, 0.1);
    const sa = asm('srcB2', root, { title: "Fuente B", sub: "la gráfica de la Oficina de Planeación" });
    slab(sa, 12, 0.3, 4.6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La página" });
    card(sa, SRC('B'), { pos: [X - 5, 1.9, 0] });
    const cl = asm('claim', root, { title: "Tu afirmación", sub: "una razón por la que tu postura es correcta" });
    const cg = new THREE.Group(); cl.add(cg); cg.position.set(X + 4.6, 0, 0);
    part(cg, box(1.6, 3.0, 1.6, 0.05), { pal: 'red', tone: 'mid', name: "Tu afirmación: closing the street brings people", pos: [0, 1.5, 0] });
    const ev = asm('evthread', root, { title: "La evidencia", sub: "sin comentario cuelga suelta" });
    const th = thread(ev, "La evidencia de la Source B");
    const cm = asm('commentary', root, { title: "Comentario", sub: "tu explicación de cómo la evidencia apoya la afirmación" });
    const knot = dot(cm, { r: 0.32, pal: 'red', name: "Comentario: lo que muestra la evidencia y por qué importa" }); knot.userData.home = null;
    let p = M.threadsU(0);
    labels.push(mark("Fuente B", () => V(X - 5, -0.3, 1.0), 'tick'), mark("tu afirmación", () => V(X + 4.6, -0.3, 1.4), "vec red"),
      live(() => V(X, 6.0, 0), () => p.tie < 0.5 ? "resumen: el hilo cuelga suelto" : "comentario: el hilo se sostiene", 'board'),
      live(() => p.tie > 0.5 ? knot.position.clone().add(V(0, 0.7, 0)) : null, () => 'commentary', "vec red"));
    ups.push(s => {
      p = M.threadsU(M.U(s, 'threads'));
      const o = 1 - p.out, lean = 1 - p.tie;
      // the claim lies fallen until the evidence holds it up
      const th0 = -1.25 * lean * o - 1.25 * (1 - o); cg.rotation.z = th0;
      // where the thread ties on: the claim's near face, 2.4 up, turned with it
      const top = V(X + 4.6 - 0.8 * Math.cos(th0) - 2.4 * Math.sin(th0), -0.8 * Math.sin(th0) + 2.4 * Math.cos(th0), 0.1);
      const loose = V(X + 1.2, 0.35, 0.3), B = loose.clone().lerp(top, p.tie);
      th.set(A, B, -1.8 * lean, p.hang * o);
      knot.visible = p.tie > 0.02 && o > 0.02; arcAt(A, B, -1.8 * lean, 0.5, knot.position); knot.scale.setScalar(Math.max(p.tie * o, 0.01));
    });
  }

  // ---------- citing: quotation, paraphrase or summary, and the tag that names the source ----------
  {
    const X = ST.cite, y = 0.4;
    const sn = asm('sentence', root, { title: "Tu oración", sub: "tus palabras alrededor de las de la fuente" });
    slab(sn, 15, 0.3, 3.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    const own = [[X - 7, X - 5.6], [X - 5.4, X - 4.0], [X + 2.2, X + 3.4], [X + 3.6, X + 4.6]];
    own.forEach(([a, b]) => { const m = block(sn, 'paper', "Tus propias palabras"); place(m, a, b, y - 0.25, y + 0.25, -0.5, 0.5); });
    const bo = asm('borrowed', root, { title: "La parte tomada", sub: "una cita textual, una paráfrasis o un resumen" });
    const qt = [0, 1, 2].map(() => block(bo, 'red', "Citado: las palabras exactas de la fuente")), qm = [0, 1].map(() => block(bo, 'ink', "Comillas"));
    const pa = [0, 1, 2, 3].map(() => block(bo, 'paper', "Parafraseado: la idea de la fuente con tus palabras")), su = block(bo, 'base', "Resumido: el punto principal de la fuente, comprimido");
    const tg = asm('tag', root, { title: "La cita", sub: "Source C, o la descripción entre paréntesis" });
    const tag = block(tg, 'blue', "La cita: (Source C) o (Lin article)");
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 3.3, 0), () => M.CITE[at.k].name, 'board'),
      live(() => V(X + 5.9, 1.3, 0.4), () => M.CITE[at.k].tag, "vec blue"),
      mark("tus palabras", () => V(X - 5.5, 1.1, 0.4), 'tick'),
      live(() => V(X - 0.9, 1.3, 0.4), () => ["sus palabras", "su idea, tus palabras", "su punto, comprimido"][at.k], "vec red"));
    ups.push(s => {
      at = M.citeAt(s);
      const g = smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 0.98, at.u)), t = smooth(0.35, 0.5, at.u) * (1 - smooth(0.85, 0.98, at.u)), k = M.CITE[at.k].key, h = 0.5 * g;
      const span = [X - 3.6, X + 1.8];
      qt.forEach((m, i) => { m.visible = k === 'quote' && g > 0.01; const a = lerp(span[0] + 0.3, span[1] - 0.3, i / 3) + 0.06, b = lerp(span[0] + 0.3, span[1] - 0.3, (i + 1) / 3) - 0.06; place(m, a, b, y - h / 2, y + h / 2, -0.5, 0.5); });
      qm.forEach((m, i) => { m.visible = k === 'quote' && g > 0.01; const x = i ? span[1] - 0.1 : span[0] + 0.1; place(m, x - 0.06, x + 0.06, y - 0.4 * g, y + 0.4 * g, -0.4, 0.4); });
      const pw = [1.0, 1.7, 0.8, 1.5];
      let x = span[0];
      pa.forEach((m, i) => { m.visible = k === 'para' && g > 0.01; place(m, x + 0.05, x + pw[i] * (span[1] - span[0]) / 5 - 0.05, y - h / 2, y + h / 2, -0.5, 0.5); x += pw[i] * (span[1] - span[0]) / 5; });
      su.visible = k === 'sum' && g > 0.01; place(su, span[0] + 0.1, lerp(span[0] + 0.1, span[1] - 0.1, g), y - 0.25, y + 0.25, -0.5, 0.5);
      tag.visible = t > 0.01; place(tag, X + 4.9, X + 4.9 + 2.0 * t, y - 0.3, y + 0.3, -0.5, 0.5);
    });
  }

  // ---------- a line of reasoning: claims as stepping stones, each held by threads from the sources ----------
  {
    const X = ST.line;
    slab(root, 22, 0.3, 11, [X, -0.15, -0.6], { pal: 'base', tone: 'lo', name: "El ensayo" });
    const cs = asm('cards6', root, { title: "Las fuentes", sub: "seis sobre la mesa; cita al menos tres" });
    // the cards laid out in the order the claims use them, so the threads do not cross
    const cx = M.SOURCES.map(s => X - 8.5 + M.CLAIM_SRC.indexOf(s.key) * 3.1);
    M.SOURCES.forEach((s, i) => card(cs, s, { pos: [cx[i], 0.06, -4.4], flat: true }));
    const ln = asm('linereason', root, { title: "La línea de razonamiento", sub: "afirmaciones que llevan, paso a paso, a la tesis" });
    const SX = [X - 6, X - 1.5, X + 3], SY = [0.5, 1.1, 1.7];
    const stones = M.CLAIMS.map((c, i) => { slab(ln, 3.0, SY[i], 2.2, [SX[i], SY[i] / 2, 1.6], { pal: 'paper', name: `Afirmación ${i + 1}: ${c.name}` }); return block(ln, 'red', `Afirmación ${i + 1}: ${c.name}, sustentada`); });
    const tp = asm('thesis2', root, { title: "La tesis", sub: "la postura a la que suman las afirmaciones" });
    slab(tp, 2.4, 2.3, 2.4, [X + 7.6, 1.15, 1.6], { pal: 'paper', name: "La tesis" });
    const p = pin(tp, "La tesis", { h: 1.4, r: 0.32 }); p.position.set(X + 7.6, 2.3, 1.6);
    const ev = asm('lineev', root, { title: "La evidencia", sub: "cada afirmación sostenida por dos fuentes" });
    const pairs = M.CLAIMS.flatMap((c, i) => c.src.map(k => ({ i, k })));
    const th = pairs.map(({ k }) => thread(ev, `Evidencia de la Source ${k}`));
    let u = 0;
    labels.push(...M.CLAIMS.map((c, i) => mark(c.name, () => V(SX[i], -0.5, 3.4), 'tick')), mark('thesis', () => V(X + 7.6, 4.6, 1.6), "vec red"),
      ...M.SOURCES.map((s, i) => mark(`Source ${s.key}`, () => V(cx[i], 0.2, -2.7), 'tick')),
      live(() => V(X, 6.4, -1), () => `${M.lineSources(u)} fuentes citadas · se necesitan ${M.EXAM.minSources}`, 'board'));
    ups.push(s => {
      u = M.U(s, 'line');
      const n = M.lineShown(u);
      pairs.forEach(({ i, k }, j) => { const si = M.SOURCES.findIndex(t => t.key === k); th[j].set(V(cx[si], 0.25, -4.4), V(SX[i] + (j % 2 ? 0.6 : -0.6), SY[i] + 0.05, 1.2), 2.0, j < n ? 1 : 0); });
      stones.forEach((m, i) => { const ok = pairs.filter((q, j) => q.i === i && j < n).length === 2; m.visible = ok; place(m, SX[i] - 1.45, SX[i] + 1.45, SY[i], SY[i] + 0.14, 0.55, 2.65); });
    });
  }

  // ---------- reading the quantitative source: Source B's chart, and the differences it shows ----------
  {
    const X = ST.chart, C = M.CHART;
    const B = graphBoard(root, { at: [X - 5, 0, 0], x: [0, 6], y: [0, C.max], unit: [1.6, 0.0011], grid: [0, 1000], ticks: [1, 2000] });
    const bs = asm('chartbars', root, { title: "Source B: la gráfica", sub: `${C.title.toLowerCase()} (hipotético)` });
    const bars = C.cats.map((_, i) => [block(bs, 'blue', `${C.cats[i]}, antes del cierre`), block(bs, 'red', `${C.cats[i]}, durante el cierre`)]);
    const df = asm('diff', root, { title: "La diferencia", sub: "durante menos antes, y como porcentaje" });
    const arr = C.cats.map(() => arrow(df, 'ink', { r: 0.05, head: 0.3, headR: 0.15, name: "El aumento" }));
    const lvl = C.cats.map(() => rod(df, { r: 0.025, pal: 'dark', name: "El nivel de antes" }));
    const bx = i => 1.5 + 3 * i;
    let p = M.chartU(0);
    labels.push(...[2000, 4000, 6000].map(y => ({ cls: 'tick', html: M.n0(y), at: () => B.P(0, y).add(V(-0.15, 0, 0)) })),
      { cls: 'axis', html: "visitantes por día", at: () => B.P(0, C.max).add(V(0.4, 0.45, 0)) },
      mark(C.title + " (Source B)", () => B.P(3, C.max).add(V(0, 1.1, 0)), 'board'),
      ...C.cats.map((c, i) => mark(c, () => B.P(bx(i), 0).add(V(0, -0.4, 0.2)), 'tick')),
      mark('before', () => B.P(6, 5600).add(V(1.1, 0, 0)), "vec blue"), mark('during', () => B.P(6, 4900).add(V(1.1, 0, 0)), "vec red"),
      ...C.cats.flatMap((_, i) => [live(() => p.before > 0.9 ? B.P(bx(i) - 0.45, C.before[i] * p.before).add(V(0, 0.3, 0.3)) : null, () => M.n0(C.before[i]), 'tick'),
        live(() => p.during > 0.9 ? B.P(bx(i) + 0.45, C.during[i] * p.during).add(V(0, 0.3, 0.3)) : null, () => M.n0(C.during[i]), 'tick'),
        live(() => p.diff > 0.5 ? B.P(bx(i) + 1.25, (C.before[i] + C.during[i]) / 2).add(V(0.2, 0, 0.4)) : null, () => `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`, "vec red")]));
    ups.push(s => {
      p = M.chartU(M.U(s, 'chart'));
      const o = 1 - p.out;
      C.cats.forEach((_, i) => {
        const a = B.P(bx(i) - 0.8, 0), b = B.P(bx(i) - 0.1, C.before[i] * p.before * o); place(bars[i][0], a.x, b.x, a.y, b.y, 0.02, 0.5); bars[i][0].visible = p.before * o > 0.01;
        const c = B.P(bx(i) + 0.1, 0), d = B.P(bx(i) + 0.8, C.during[i] * p.during * o); place(bars[i][1], c.x, d.x, c.y, d.y, 0.02, 0.5); bars[i][1].visible = p.during * o > 0.01;
        const g = p.diff * o, from = B.P(bx(i) + 1.05, C.before[i], 0.4);
        setArrow(arr[i], from, V(0, (C.during[i] - C.before[i]) * B.uy * Math.max(g, 0.01), 0), g > 0.02 ? 1 : 0);
        setRod(lvl[i], B.P(bx(i) - 0.8, C.before[i], 0.52), B.P(bx(i) + 1.15, C.before[i], 0.52)); lvl[i].visible = g > 0.02;
      });
    });
  }

  // ---------- sources that disagree: concede part, then rebut with another source ----------
  {
    const X = ST.counter;
    slab(root, 16, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    const cl = asm('claim2', root, { title: "Tu afirmación", sub: "closing Main Street helps its businesses" });
    const pg = new THREE.Group(); cl.add(pg); pg.position.set(X, 0, 0);
    part(pg, box(1.4, 4.0, 1.4, 0.05), { pal: 'red', tone: 'mid', name: "Tu afirmación", pos: [0, 2.0, 0] });
    const op = asm('opposing', root, { title: "Fuente A", sub: "la dueña de la ferretería: una calle cerrada ahuyenta a los clientes" });
    card(op, SRC('A'), { pos: [X + 6, 1.9, 0] });
    const push = arrow(op, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: "El argumento contrario" });
    const qa = asm('concede', root, { title: "La concesión", sub: "concede la parte que es cierta: las tiendas de artículos voluminosos pierden algo" });
    const wedge = block(qa, 'paper', "La concesión: para la mayoría de las tiendas, no para todas");
    const rb = asm('rebut', root, { title: "La refutación", sub: "otra fuente responde el resto" });
    card(rb, SRC('C'), { pos: [X - 6, 1.9, 0] });
    const back = arrow(rb, 'red', { r: 0.08, head: 0.5, headR: 0.24, name: "La refutación, con la Source C" });
    let u = 0;
    labels.push(mark("Fuente A", () => V(X + 6, -0.3, 1.0), 'tick'), mark("Fuente C", () => V(X - 6, -0.3, 1.0), 'tick'), mark("tu afirmación", () => V(X, 5.0, 0.4), "vec red"),
      live(() => V(X, 6.6, 0), () => M.counterStep(u), 'board'),
      live(() => M.counterU(u).concede > 0.5 ? V(X - 1.6, 1.3, 1.3) : null, () => "for most shops", 'mark'));
    ups.push(s => {
      u = M.U(s, 'counter');
      const p = M.counterU(u), o = 1 - p.out;
      pg.rotation.z = 0.3 * p.push * (1 - p.rebut) * o;
      setArrow(push, V(X + 4.7, 3.2, 0.3), V(-3.0 * p.push, 0, 0), p.push * (1 - p.rebut) * o > 0.05 ? 1 : 0);
      wedge.visible = p.concede * o > 0.01; place(wedge, X - 0.7 - 1.8 * p.concede, X - 0.7, 0, 1.6 * p.concede * o, -0.8, 0.8);
      setArrow(back, V(X - 4.7, 3.0, 0.3), V(3.4 * p.rebut, 0, 0), p.rebut * o > 0.05 && u < 0.86 ? 1 : 0);
    });
  }

  // ---------- Row B as a stair: 0 to 4 points, one rule per step ----------
  {
    const X = ST.stair, w = 2.4;
    const st = asm('stair', root, { title: "Fila B: evidencia y comentario", sub: "de 0 a 4 puntos" });
    const sx = i => X - 2 * w + i * w, sy = i => 0.3 + 0.8 * i;
    M.ROWB.forEach((b, i) => slab(st, w - 0.06, sy(i), 3.2, [sx(i), sy(i) / 2, 0], { pal: i === 4 ? 'base' : 'paper', name: `${b.pts} puntos: ${b.comm}`, ex: [0, 0, 0.3 * i] }));
    const cb = asm('climber', root, { title: "Una respuesta", sub: "que sube a medida que mejora su comentario" });
    const p = pin(cb, "La respuesta", { h: 1.2, r: 0.3 });
    let at = { k: 0, u: 0 };
    labels.push(...M.ROWB.map((b, i) => mark(`${b.pts}`, () => V(sx(i), sy(i) / 2, 1.75), 'tick')),
      live(() => V(X, 6.4, 0), () => `${M.ROWB[at.k].pts} ${M.ROWB[at.k].pts === 1 ? 'point' : 'points'}: ${M.ROWB[at.k].evid}`, 'board'),
      live(() => V(X, 5.8, 0), () => M.ROWB[at.k].comm, 'mark'));
    ups.push(s => {
      at = M.stairAt(s);
      const k = at.k, hop = smooth(0.0, 0.18, at.u), prev = k === 0 ? 0 : k - 1, back = k === 0 ? 1 - smooth(0, 0.18, at.u) : 0;
      const from = k === 0 ? 4 : prev, t = k === 0 ? 1 - back : hop;
      const x = lerp(sx(from), sx(k), t), y = lerp(sy(from), sy(k), t) + 0.9 * Math.sin(Math.PI * t);
      p.position.set(x, y, 0.4);
    });
  }

  // ---------- Row C: the tension across the sources, inside a broader context ----------
  {
    const X = ST.context;
    slab(root, 18, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La tabla" });
    const tn = asm('tension', root, { title: "Una tensión entre las fuentes", sub: "más visitantes (Source B) frente a una vía de acceso para todos (Source F)" });
    card(tn, SRC('B'), { pos: [X - 6, 1.9, 0] }); card(tn, SRC('F'), { pos: [X + 6, 1.9, 0] });
    const rope = thread(tn, "La tensión", { pal: 'red', r: 0.06 });
    const ps = asm('pin3', root, { title: "Tu postura", sub: "sostenida entre las dos y matizada por ambas" });
    const p = pin(ps, "Tu postura"); p.position.set(X, 0, 0);
    const cx = asm('ctx', root, { title: "El contexto más amplio", sub: "para quién es una calle pública" });
    const ring = part(cx, new THREE.TorusGeometry(1, 0.06, 8, 80), { pal: 'blue', tone: 'hi', name: "El contexto más amplio", rot: [Math.PI / 2, 0, 0], mat: fader('blue') }); ring.userData.home = null;
    let c = M.contextU(0);
    labels.push(mark("Source B: más visitantes", () => V(X - 6, -0.3, 1.0), 'tick'), mark("Source F: sin vía de acceso", () => V(X + 6, -0.3, 1.0), 'tick'),
      live(() => c.taut > 0.5 ? V(X - 2.4, 3.3, 0.6) : null, () => "la tensión", "vec red"),
      live(() => c.ring > 0.5 ? V(X, 0.3, 5.0 + 3.0 * c.ring) : null, () => "contexto más amplio: para quién es una calle pública", "vec blue"));
    ups.push(s => {
      c = M.contextU(M.U(s, 'context'));
      const o = 1 - c.out, top = V(X, 2.65, 0);
      rope.set(V(X - 4.9, 2.4, 0.1), top, -1.6 * (1 - c.taut), o);
      const r = lerp(2.5, 7.6, c.ring); ring.scale.set(r, r, 1); ring.position.set(X, 0.05, 0); setFade(ring, c.ring * o);
    });
    // the second half of the rope, from the pin to Source F
    const rope2 = thread(tn, "La tensión", { pal: 'red', r: 0.06 });
    ups.push(() => rope2.set(V(X, 2.65, 0), V(X + 4.9, 2.4, 0.1), -1.6 * (1 - c.taut), 1 - c.out));
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
