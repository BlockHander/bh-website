// The figure: science and technology as paper, one scene per idea, spread along +x. Germany, Austria and Switzerland in
// relief with five places of science pinned in turn; a sentence whose unknown word is read from its neighbors; nouns
// closing into one compound that takes the last one's article; German words tied to their English look-alikes, the false
// friends in red; an article tied to the bar it rounds; an interview as turns over two people; instructions as sheets
// dealt in order; the imperative on a board; a separable verb whose prefix slides to the end; a sentence turning passive
// round its verb bracket; three sources tied to claims under one position; an essay as a stack of paragraphs; a
// connector that moves the verb; and the essay's rubric filled row by row.
// Colour code: red is what the page tests (the place now pinned, the unknown word, the last noun and its article, the
// false friend, the link, the negative step, the lit row of forms, the prefix, the verb bracket, the position, the
// connector and the verb it moves, the points earned); blue is what it answers to (the countries, the context cues, the
// first noun, the true cognates, the data, the subject, the sources). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, reorder, board, register, stack, columns, leaf, slab, show, mark, live, rod, setRod } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, context: 60, compound: 100, cognates: 140, chart: 180, interview: 225, steps: 265, imper: 305, split: 345, passive: 385, sources: 425, essay: 465, cohesion: 505, rubric: 550 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Germany, Austria and Switzerland, five places of science pinned in turn ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Europa Central", sub: "Alemania, Austria y Suiza en relieve de papel" });
    const map = hexMap(land, 'europe', { at: [X + 7, 0, 1.8 * 60 / (60 * Math.cos(48 * Math.PI / 180))], width: 60, crop: [3, 19, 44.5, 56], graticule: 5 });
    const dach = asm('dach', root, { title: "Alemania, Austria, Suiza", sub: "donde vive la mayoría de los hablantes de alemán" });
    map.layer(dach, { pal: 'blue', name: "Un país de habla alemana", where: t => M.DACH.includes(t.country) }).all(1);
    const pins = M.PLACES.map((p, i) => {
      const a = asm(`pl${i}`, root, { title: `${p.name}, ${p.city}`, sub: `${p.year}: ${p.what}` });
      const g = map.pin(a, p.lon, p.lat, { pal: 'red', name: p.name, s: 1.6 });
      g.userData.home = null; return g;
    });
    map.flush();
    let r = M.mapU(0);
    labels.push(...M.PLACES.map((p, i) => live(() => r[i] > 0.5 ? pins[i].top().add(V(0, 0.9, 0)) : null, () => `${p.city} · ${p.year}`, "vec red")),
      mark("Deutschland", () => map.P(10.2, 51.6, 0.4), 'tick'), mark("Österreich", () => map.P(14.4, 47.3, 0.4), 'tick'), mark("Schweiz", () => map.P(7.6, 46.7, 0.4), 'tick'));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); pins.forEach((g, i) => show(g, Math.max(r[i], 0))); });
  }

  // ---------- 1.B.5 a word from context: the cues light, then the unknown word is read from them ----------
  {
    const X = ST.context, W = M.CONTEXT.words;
    const cs = asm('csentence', root, { title: "Una oración con una palabra desconocida", sub: M.CONTEXT.en });
    const T = tiles(cs, W, { at: [X, 0, 0], studs: false, unit: 0.22, name: k => k === M.CONTEXT.unknown ? "La palabra desconocida" : M.CONTEXT.cues.includes(k) ? "Una pista de contexto" : "La oración" });
    const uk = asm('unknown', root, { title: "La palabra desconocida", sub: `bewässern: ${M.CONTEXT.gloss}` });
    T.paint(M.CONTEXT.unknown, 'red');
    const post = part(uk, cyl(0.06, 1.2, 10), { pal: 'red', name: "La palabra desconocida", pos: [T.x(M.CONTEXT.unknown), 0.9, -0.3] });
    post.userData.home = null;
    let p = M.contextU(0), was = '';
    labels.push(...W.map((w, k) => live(() => T.at(k, 0.25), () => w, 'mark')),
      live(() => p.guess > 0.5 ? T.at(M.CONTEXT.unknown, 1.6) : null, () => `= ${M.CONTEXT.gloss}`, "vec red"));
    ups.push(s => {
      p = M.contextU(M.U(s, 'context'));
      const st = p.cue.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { M.CONTEXT.cues.forEach((k, i) => T.paint(k, p.cue[i] > 0.5 ? 'blue' : 'paper')); was = st; }
      M.CONTEXT.cues.forEach((k, i) => T.lift(k, 0.3 * Math.sin(Math.PI * (p.cue[i] < 1 ? p.cue[i] : 0))));
      T.lift(M.CONTEXT.unknown, 0.4 * p.guess);
    });
  }

  // ---------- 1.B.5 compound nouns: two nouns close into one word, and the last one's article comes with it ----------
  {
    const X = ST.compound;
    const rows = M.COMPOUNDS.map((c, i) => {
      const a = asm(`c${i}`, root, { title: `${c.art} ${c.word}`, sub: c.en });
      const [f, l] = c.parts;
      const T = tiles(a, [3, f[1] + (c.link || ''), l[1]], { at: [X, 0, -3.4 + 3.4 * i], studs: false, unit: 0.34, gap: 0, name: k => [`El artículo: ${c.art}`, `${f[0]} ${f[1]}`, `${l[0]} ${l[1]}`][k] });
      T.paint(1, 'blue'); T.paint(2, 'red'); T.paint(0, 'red');
      const home = [0, 1, 2].map(k => T.tiles[k].g.position.x);
      return { T, c, home };
    });
    let p = M.compoundU(0);
    labels.push(...rows.flatMap(({ T, c }) => [
      live(() => p.art > 0.5 ? T.at(0, 0.25) : null, () => hue(c.art), 'mark'),
      live(() => T.at(1, 0.25), () => p.join > 0.5 ? c.parts[0][1] + (c.link || '') : `${c.parts[0][0]} ${c.parts[0][1]}`, 'mark'),
      live(() => T.at(2, 0.25), () => p.join > 0.5 ? c.parts[1][1].toLowerCase() : `${c.parts[1][0]} ${c.parts[1][1]}`, 'mark'),
      mark(c.en, () => T.at(2, 0).add(V(T.w(2) / 2 + 2.6, -0.5, 0)), 'tick')]));
    ups.push(s => {
      p = M.compoundU(M.U(s, 'compound'));
      // apart, the two nouns stand 1.6 apart and the article tile is folded away; joined, they touch and it unfolds
      rows.forEach(({ T, home }) => {
        const o = 0.8 * (1 - p.join) + 0.1;
        T.tiles[1].g.position.x = home[1] - o; T.tiles[2].g.position.x = home[2] + o;
        T.tiles[0].g.position.x = home[0] - o - 0.3; show(T.tiles[0].g, p.art);
        T.lift(2, 0.3 * Math.sin(Math.PI * smooth(0.45, 0.6, M.U(s, 'compound'))));
      });
    });
  }

  // ---------- 1.B.5 cognates: ties to the English look-alike; the false friends turn red ----------
  {
    const X = ST.cognates;
    const cg = asm('cog', root, { title: "Cognados y falsos amigos", sub: "Palabras alemanas y sus parecidas en inglés" });
    const C = columns(cg, M.COGNATES.length, { at: [X, 0, 0], apart: 8, w: 3.6, names: (s, i) => s ? M.COGNATES[i].looks : M.COGNATES[i].de, pals: ['paper', 'paper'] });
    let t = M.cognatesU(0), was = '';
    labels.push(...M.COGNATES.map((c, i) => mark(c.de, () => C.at(0, i, 2.1), 'mark')),
      ...M.COGNATES.map((c, i) => live(() => C.at(1, i, -2.1), () => t[i] > 0.5 && !c.true ? `${hue(`≠ ${c.looks}`)}: ${c.means}` : c.looks, 'mark')));
    ups.push(s => {
      t = M.cognatesU(M.U(s, 'cognates'));
      t.forEach((v, i) => C.tie(i, v));
      const st = t.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { M.COGNATES.forEach((c, i) => C.paint(1, i, t[i] > 0.5 ? (c.true ? 'blue' : 'red') : 'paper')); was = st; }
    });
  }

  // ---------- 1.C.1 article and chart: a sentence of the article tied to the bar it rounds ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.4, G = 0.7, k = 0.06, X0 = X + 4;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "un artículo escrito para Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 5.5, 0, 0], width: 5.6, gap: 0.62, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    A.mark(M.ARTICLE.link, 'red');
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    slab(ch, rows.length * (W + G) + 1, 0.2, 2.2, [X0, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = i => X0 + (i - (rows.length - 1) / 2) * (W + G);
    const bars = rows.map(([name, v], i) => { const b = part(ch, box(W, 1, 1.3, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${name}: ${v}%` }); b.userData.home = null; return b; });
    const tl = asm('link', root, { title: "La conexión", sub: "“vier von fünf” es el 81% del gráfico" });
    const tie = rod(tl, { r: 0.05, pal: 'red', name: "La conexión" });
    let p = M.chartU(0);
    labels.push(...rows.map(([n, v], i) => live(() => p.bars[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([n], i) => mark(n, () => V(xs(i) + 0.4, 0.1, 1.8), 'tick')));
    ups.push(s => {
      p = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * p.bars[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = p.bars[i] > 0.01; });
      const a = A.at(M.ARTICLE.link), b = V(xs(M.CHART_KEY), 0.2 + rows[M.CHART_KEY][1] * k + 0.1, 0);
      setRod(tie, a, a.clone().lerp(b, Math.max(p.tie, 1e-3))); tie.visible = p.tie > 0.02;
    });
  }

  // ---------- 1.C.1 an interview: turns rise over the host and the researcher in order ----------
  {
    const X = ST.interview;
    const pp = asm('speakers', root, { title: "La entrevista", sub: "un presentador de radio y una investigadora de glaciares (escrito para Atlas)" });
    const R = register(pp, { at: [X, 0, 0], length: 10, a: "El presentador", b: "La investigadora" });
    R.set(5, 0);
    const tn = asm('turns', root, { title: "Los giros", sub: "pregunta, respuesta, pregunta, respuesta …" });
    const cards = M.INTERVIEW.map(([who]) => { const c = part(tn, box(1.8, 0.14, 1.2, 0.03), { pal: who === 'A' ? 'blue' : 'paper', name: who === 'A' ? "Una pregunta" : "Una respuesta" }); c.userData.home = null; return c; });
    let q = M.interviewU(0);
    labels.push(live(() => R.at(0, 3.0), () => "Moderator", "vec blue"), live(() => R.at(1, 3.0), () => "Forscherin", 'mark'),
      live(() => q.up > 0.5 ? cards[q.k].position.clone().add(V(0, 0.6, 0)) : null, () => M.INTERVIEW[q.k][0] === 'A' ? "Frage" : hue("Antwort"), 'mark'));
    ups.push(s => {
      q = M.interviewU(M.U(s, 'interview'));
      cards.forEach((c, i) => { const A = M.INTERVIEW[i][0] === 'A', on = i === q.k ? q.up : 0; c.position.set(X + (A ? -2.5 : 2.5), 3.6 + 0.6 * on, 0); show(c, on); });
    });
  }

  // ---------- 2.C.3 instructional guidance: five steps dealt in order, the one about what not to do in red ----------
  {
    const X = ST.steps;
    const sp = asm('steps', root, { title: "Cinco escalones", sub: "instrucciones como mandatos con Sie, en orden" });
    const S = stack(sp, M.STEPS.length, { at: [X - 3, 0, 0], w: 3.2, d: 1.6, out: 6, names: k => `Paso ${k + 1}: ${M.STEPS[k].verb}` });
    M.STEPS.forEach((st, k) => { if (st.neg) S.paint(k, 'red'); });
    let f = M.stepsU(0);
    labels.push(...M.STEPS.map((st, k) => live(() => f[k] > 0.5 ? S.at(k, 0.3) : null, () => `${k + 1} · ${st.neg ? hue(st.verb) : st.verb}`, 'mark')));
    ups.push(s => { f = M.stepsU(M.U(s, 'steps')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 2.0 * v * (k - 2); }); });
  }

  // ---------- 2.A.1 the imperative: three rows of forms (Sie, du, ihr), a row lit at a time ----------
  {
    const X = ST.imper;
    const bd = asm('imp', root, { title: "El imperativo", sub: "Sie, du e ihr" });
    const B = board(bd, 3, 3, { at: [X, 0, 0], cw: 3.4, ch: 1.1, name: (r, c) => `${M.IMP_ROWS[r]}: ${M.IMPS[r][c]}` });
    let was = -1;
    labels.push(...M.IMPS.flatMap((row, r) => row.map((v, c) => mark(v, () => B.at(r, c, 0.35)))),
      ...M.IMP_ROWS.map((p, r) => mark(p, () => B.row(r), 'tick')), ...M.IMP_VERBS.map((v, c) => mark(v, () => B.head(c, 0.6), "vec blue")));
    ups.push(s => {
      const t = M.turn(s, 'imper', 3), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.A.1 separable verbs: the infinitive comes apart, the prefix sliding to the end of the clause ----------
  {
    const X = ST.split;
    const rows = M.SPLIT.map((v, i) => {
      const a = asm(`sp${i}`, root, { title: v.infinitive, sub: `${v.sentence} (${v.en})` });
      const T = tiles(a, v.words, { at: [X, 0, -2 + 4 * i], studs: false, unit: 0.3, name: k => k === M.PREFIX ? `El prefijo: ${v.words[0]}` : k === 1 ? "El verbo" : "La oración" });
      T.paint(M.PREFIX, 'red'); T.paint(1, 'blue');
      return { T, v };
    });
    let p = M.splitU(0);
    labels.push(...rows.flatMap(({ T, v }) => v.words.map((_, k) => live(() => T.tiles[k].g.visible ? T.at(k, 0.25) : null, () => (p.s > 0.5 ? v.main : v.show)[k], k === M.PREFIX ? "vec red" : 'mark'))),
      ...rows.map(({ T, v }) => live(() => V(X, -0.2, -2 + 4 * M.SPLIT.indexOf(v) + 1.4), () => p.s > 0.5 ? v.en : v.infinitive, 'tick')));
    ups.push(s => { p = M.splitU(M.U(s, 'split')); rows.forEach(({ T, v }) => reorder(T, v.inf, v.order, p.s, { hop: 1.2 })); });
  }

  // ---------- 2.A.1 the passive: the sentence turns round, werden and the participle bracket the middle ----------
  {
    const X = ST.passive, P = M.PASSIVE;
    const lens = P.passive.words.map((w, k) => Math.max(w.length, (P.active.words[k] || '').length));
    const ps = asm('psentence', root, { title: "La pasiva", sub: "werden + el participio, el participio al final" });
    const T = tiles(ps, lens, { at: [X, 0, 0], studs: false, unit: 0.3, name: k => ["El agente: la planta", "El participio", "El teléfono", "werden: wird"][k] });
    T.paint(2, 'blue'); T.paint(1, 'red'); T.paint(3, 'red');
    const br = asm('bracket', root, { title: "El paréntesis verbal", sub: "wird … recycelt: las dos partes del verbo alrededor del resto" });
    const bar = rod(br, { r: 0.06, pal: 'red', name: "El paréntesis verbal" });
    let p = M.passiveU(0);
    const word = k => (p.s > 0.5 ? P.passive : P.active).words[k];
    labels.push(...P.passive.words.map((_, k) => live(() => T.tiles[k].g.visible ? T.at(k, 0.25) : null, () => word(k), 'mark')),
      live(() => V(X, -0.2, 1.6), () => (p.s > 0.5 ? P.passive : P.active).en, 'tick'));
    const a = V(), b = V();
    ups.push(s => {
      p = M.passiveU(M.U(s, 'passive'));
      reorder(T, P.active.order, P.passive.order, p.s, { hop: 1.2 });
      const on = smooth(0.85, 1, p.s);
      bar.visible = on > 0.02;
      if (bar.visible) { a.copy(T.at(3, 0.9)); b.copy(T.at(1, 0.9)); setRod(bar, a, a.clone().lerp(b, on)); }
    });
  }

  // ---------- 2.C.4 three sources, each tied to a claim under one position ----------
  {
    const X = ST.sources;
    const sr = asm('srcs', root, { title: "Las tres fuentes", sub: "un Hörtext, un Artikel y una Infografik" });
    const C = columns(sr, 3, { at: [X, 0, 0], apart: 9, w: 3.6, names: (s, i) => s ? `Afirmación ${i + 1}` : `${M.SOURCES[i].name}: ${M.SOURCES[i].de}`, pals: ['blue', 'paper'] });
    const ps = asm('position', root, { title: "La postura", sub: M.POSITION });
    slab(ps, 4.4, 0.5, 1.8, [X + 4.5, 4.3, 0], { pal: 'red', name: "La postura" });
    let t = M.sourcesU(0);
    labels.push(...M.SOURCES.map((s, i) => mark(`${s.name} · ${s.de}`, () => C.at(0, i, 2.1), 'mark')),
      ...M.CLAIMS.map((c, i) => live(() => C.at(1, i, -2.1), () => t[i] > 0.5 ? `Argumento ${i + 1}` : '', 'mark')),
      mark("Standpunkt", () => V(X + 4.5, 5.2, 0), "vec red"));
    ups.push(s => { t = M.sourcesU(M.U(s, 'sources')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 2.D.1 the essay as a stack of paragraphs, built in order ----------
  {
    const X = ST.essay;
    const es = asm('paras', root, { title: "El ensayo", sub: "introducción, tres párrafos de desarrollo, conclusión" });
    const S = stack(es, M.PARAS.length, { at: [X - 3.4, 0, 0], w: 3.4, d: 1.7, out: 6.4, names: k => M.PARAS[k].name });
    let f = M.essayU(0), was = -1;
    labels.push(...M.PARAS.map((p, k) => live(() => f[k] > 0.5 ? S.at(k, 0.3) : null, () => p.name, 'mark')));
    ups.push(s => {
      f = M.essayU(M.U(s, 'essay'));
      f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 2.0 * v * (k - 2); });
      const now = f.reduce((a, v, k) => v > 0.5 ? k : a, -1);
      if (now !== was) { M.PARAS.forEach((_, k) => S.paint(k, k === now ? 'red' : 'paper')); was = now; }
    });
  }

  // ---------- 2.D.2 a connector moves the verb: second place after deshalb, the end after weil ----------
  {
    const X = ST.cohesion, L = M.LINK, n = L.turns.length;
    const lk = asm('connector', root, { title: "El conector y el verbo", sub: "deshalb mantiene el verbo en segundo lugar; weil lo manda al final" });
    const T = tiles(lk, L.words, { at: [X, 0, 0], studs: false, unit: 0.3, name: k => ["El conector", "El sujeto", "El verbo", "El resto"][k] });
    T.paint(L.CONJ, 'red'); T.paint(L.VERB, 'red'); T.paint(L.SUBJ, 'blue');
    const fs = asm('first', root, { title: "La oración anterior", sub: L.first });
    slab(fs, 6, 0.3, 1.1, [X, 0.15, -2.6], { pal: 'paper', name: "La oración anterior" });
    let t = { k: 0, u: 0 }, s1 = 0;
    const cap = (w, k) => k === 0 ? w[0].toUpperCase() + w.slice(1) : w;
    // a turn's tile text: the connector as the turn writes it; the first word shown capitalized
    const text = k => { const tu = L.turns[s1 > 0.5 ? (t.k + 1) % n : t.k]; return k === L.CONJ ? tu.c : cap(L.words[k], tu.order.indexOf(k)); };
    labels.push(mark(L.first, () => V(X, 0.6, -2.6)), ...L.words.map((_, k) => live(() => T.tiles[k].g.visible ? T.at(k, 0.25) : null, () => text(k), k === L.VERB ? "vec red" : 'mark')),
      live(() => V(X, -0.2, 1.8), () => L.turns[s1 > 0.5 ? (t.k + 1) % n : t.k].what, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'cohesion', n); s1 = smooth(0.6, 0.95, t.u);
      reorder(T, L.turns[t.k].order, L.turns[(t.k + 1) % n].order, s1, { hop: 1.1 });
    });
  }

  // ---------- the exam: the rubric as a board, rows A–E, one cell per point; a sample essay's points fill in ----------
  {
    const X = ST.rubric, R = M.ROWS;
    const rb = asm('rubric', root, { title: "La rúbrica", sub: `cinco filas, ${M.ESSAY.points} puntos` });
    const B = board(rb, R.length, 3, { at: [X, 0, 0], cw: 1.6, ch: 1.0, name: (r, c) => `Fila ${R[r].row}, punto ${c + 1}` });
    R.forEach((row, r) => { for (let c = row.max; c < 3; c++) show(B.cell(r, c), 0); });
    let f = M.rubricU(0), was = '';
    labels.push(...R.map((row, r) => mark(`${row.row} · ${row.name}`, () => B.row(r), 'tick')),
      live(() => V(X + 0.6, 0.4, -4.4), () => `${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} / ${M.ESSAY.points}`, "vec red"));
    ups.push(s => {
      f = M.rubricU(M.U(s, 'rubric'));
      R.forEach((row, r) => { for (let c = 0; c < row.max; c++) B.raise(r, c, c < M.SCORED[r] ? 0.3 * f[r] : 0); });
      const st = f.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { R.forEach((row, r) => { for (let c = 0; c < row.max; c++) B.paint(r, c, f[r] > 0.5 && c < M.SCORED[r] ? 'red' : 'paper'); }); was = st; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
