// The figure: science and technology as paper, one scene per idea, spread along +x. Three sources tied to the claims of
// one position; a sentence whose unknown word is read from its neighbors; words split into prefix, root and ending;
// cognates tied to their English look-alikes, the faux amis in red; an article tied to the bar it rounds; an interview
// as turns rising over two people; instructions as sheets dealt in order; the imperative on a conjugation board; triggers
// as levers that flip a clause into the subjunctive, beside a board of éteindre in both moods; the pronominal passive and
// the noun its verb follows; an essay as a stack of paragraphs; connectors between sentences; and the essay's rubric.
// Colour code: red is what the page tests (the position, the unknown word, the prefix, the faux ami, the link, the
// negative command, the lit row of forms, the subjunctive, the verb that follows, the connector, the points earned);
// blue is what it answers to (the sources, the context cues, the root, the true cognates, the data, the noun, the
// sentence the connector introduces). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { tiles, board, register, stack, columns, switches, leaf, slab, group, paint, show, mark, live, rod, setRod, block, place } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { sources: 0, context: 50, parts: 90, cognates: 130, chart: 170, interview: 215, steps: 255, commands: 295, subj: 335, se: 375, essay: 415, cohesion: 455, rubric: 500 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const stem = forms => { const a = forms[0]; let n = 0; while (n < a.length && forms.every(f => f[n] === a[n])) n++; return n; };
const red = (w, n) => n >= w.length ? w : `${w.slice(0, n)}<b style="color:var(--red)">${w.slice(n)}</b>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener, 1.C.1 and 2.C.4: three sources, each tied to a claim under one position ----------
  {
    const X = ST.sources;
    const sr = asm('srcs', root, { title: "Las tres fuentes", sub: "un reportaje de audio, un artículo y una infografía" });
    const C = columns(sr, 3, { at: [X, 0, 0], apart: 9, w: 3.6, names: (s, i) => s ? `Afirmación ${i + 1}` : `${M.SOURCES[i].name}: ${M.SOURCES[i].fr}`, pals: ['blue', 'paper'] });
    const ps = asm('position', root, { title: "La postura", sub: M.POSITION });
    slab(ps, 4.4, 0.5, 1.8, [X + 4.5, 4.3, 0], { pal: 'red', name: "La postura" });
    let t = M.sourcesU(0);
    labels.push(...M.SOURCES.map((s, i) => mark(`${s.name} · ${s.fr}`, () => C.at(0, i, 2.1), 'mark')),
      ...M.CLAIMS.map((c, i) => live(() => C.at(1, i, -2.1),() => t[i] > 0.5 ? `argument ${i + 1}` : '', 'mark')),
      mark('position', () => V(X + 4.5, 5.2, 0), "vec red"));
    ups.push(s => { t = M.sourcesU(M.U(s, 'sources')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 1.B.5 a word from context: the cues light, then the unknown word is read from them ----------
  {
    const X = ST.context, W = M.CONTEXT.words;
    const cs = asm('csentence', root, { title: "Una oración con una palabra desconocida", sub: M.CONTEXT.en });
    const T = tiles(cs, W, { at: [X, 0, 0], studs: false, name: k => k === M.CONTEXT.unknown ? "La palabra desconocida" : M.CONTEXT.cues.includes(k) ? "Una pista de contexto" : "La oración" });
    const uk = asm('unknown', root, { title: "La palabra desconocida", sub: `la houle: ${M.CONTEXT.gloss}` });
    T.paint(M.CONTEXT.unknown, 'red');
    // the unknown tile's assembly is the sentence's; a marker post over it is its own, so it lights and opens alone
    const post = part(uk, cyl(0.06, 1.2, 10), { pal: 'red', name: "La palabra desconocida", pos: [T.x(M.CONTEXT.unknown), 0.9, -0.3] });
    post.userData.home = null;
    let p = M.contextU(0), was = '';
    labels.push(...W.map((w, k) => live(() => T.at(k, 0.25), () => w, 'mark')),
      live(() => p.guess > 0.5 ? T.at(M.CONTEXT.unknown, 1.6) : null, () => `= ${M.CONTEXT.gloss}`, "vec red"));
    ups.push(s => {
      p = M.contextU(M.U(s, 'context'));
      const st = p.cue.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { M.CONTEXT.cues.forEach((k, i) => T.paint(k, p.cue[i] > 0.5 ? 'blue' : 'paper')); was = st; }
      M.CONTEXT.cues.forEach((k, i) => T.lift(k, 0.3 * Math.sin(Math.PI * smooth(0, 1, (p.cue[i] < 1 ? p.cue[i] : 0)))));
      T.lift(M.CONTEXT.unknown, 0.4 * p.guess);
    });
  }

  // ---------- 1.B.5 word formation: each word splits into prefix, root and ending ----------
  {
    const X = ST.parts;
    const rows = M.PARTS.map((w, i) => {
      const a = asm(`p${i}`, root, { title: w.word, sub: w.why });
      const T = tiles(a, w.bits, { at: [X, 0, -3.2 + 3.2 * i], studs: false, unit: 0.42, gap: 0.08, name: k => `${w.word}: ${w.bits[k]}` });
      T.paint(1, 'blue');
      return { T, w };
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, w }, i) => w.bits.map((b, k) => live(() => T.at(k, 0.25), () => k === 0 && i === at.k ? hue(b) : b, 'mark'))),
      ...rows.map(({ T, w }) => mark(w.en, () => T.at(2, 0).add(V(T.w(2) / 2 + 2.2, -0.5, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'parts', rows.length);
      // the word splits apart while it is lit, and closes again
      rows.forEach(({ T }, i) => { const o = i === at.k ? 0.6 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.8, 1, at.u)) : 0; T.tiles[0].g.position.x = T.tiles[0].home - o; T.tiles[2].g.position.x = T.tiles[2].home + o; T.lift(0, o * 0.6); });
      if (was !== at.k) { rows.forEach(({ T }, i) => T.paint(0, i === at.k ? 'red' : 'paper')); was = at.k; }
    });
    rows.forEach(({ T }) => T.tiles.forEach(t => { t.home = t.g.position.x; }));
  }

  // ---------- 1.B.5 cognates: ties to the English look-alike; the false ones turn red ----------
  {
    const X = ST.cognates;
    const cg = asm('cog', root, { title: "Cognados y faux amis", sub: "Palabras francesas y sus parecidas en inglés" });
    const C = columns(cg, M.COGNATES.length, { at: [X, 0, 0], apart: 8, w: 3.6, names: (s, i) => s ? M.COGNATES[i].looks : M.COGNATES[i].fr, pals: ['paper', 'paper'] });
    let t = M.cognatesU(0), was = '';
    labels.push(...M.COGNATES.map((c, i) => mark(c.fr, () => C.at(0, i, 2.1), 'mark')),
      ...M.COGNATES.map((c, i) => live(() => C.at(1, i, -2.1),() => t[i] > 0.5 && !c.true ? `${hue(`≠ ${c.looks}`)}: ${c.means}` : c.looks, 'mark')));
    ups.push(s => {
      t = M.cognatesU(M.U(s, 'cognates'));
      t.forEach((v, i) => C.tie(i, v));
      const st = t.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { M.COGNATES.forEach((c, i) => C.paint(1, i, t[i] > 0.5 ? (c.true ? 'blue' : 'red') : 'paper')); was = st; }
    });
  }

  // ---------- 1.C.1 article and chart: a sentence of the article tied to the bar it rounds ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.4, G = 1.4, k = 0.06, X0 = X + 4.6;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "un artículo escrito para Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 5.5, 0, 0], width: 5.6, gap: 0.62, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    A.mark(M.ARTICLE.link, 'red');
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    slab(ch, rows.length * (W + G) + 1, 0.2, 2.2, [X0, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = i => X0 + (i - (rows.length - 1) / 2) * (W + G);
    const bars = rows.map(([name, v], i) => { const b = part(ch, box(W, 1, 1.3, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${name}: ${v}%` }); b.userData.home = null; return b; });
    const tl = asm('link', root, { title: "La conexión", sub: `“plus de deux clients sur trois” es el ${rows[M.CHART_KEY][1]}% de la gráfica` });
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

  // ---------- 1.C.1 an interview: turns rise over the interviewer and the engineer in order ----------
  {
    const X = ST.interview;
    const pp = asm('speakers', root, { title: "La entrevista", sub: "un presentador de radio y una ingeniera en Lieja (escritos para Atlas)" });
    const R = register(pp, { at: [X, 0, 0], length: 10, a: "El entrevistador", b: "La ingeniera" });
    R.set(5, 0);
    const tn = asm('turns', root, { title: "Los giros", sub: "pregunta, respuesta, pregunta, respuesta …" });
    const cards = M.INTERVIEW.map(([who], i) => { const c = part(tn, box(1.8, 0.14, 1.2, 0.03), { pal: who === 'A' ? 'blue' : 'paper', name: who === 'A' ? "Una pregunta" : "Una respuesta" }); c.userData.home = null; return c; });
    let q = M.interviewU(0);
    labels.push(live(() => R.at(0, 3.0), () => 'journaliste', "vec blue"), live(() => R.at(1, 3.0), () => 'ingénieure', 'mark'),
      live(() => q.up > 0.5 ? cards[q.k].position.clone().add(V(0, 0.6, 0)) : null, () => M.INTERVIEW[q.k][0] === 'A' ? 'question' : hue('réponse'), 'mark'));
    ups.push(s => {
      q = M.interviewU(M.U(s, 'interview'));
      cards.forEach((c, i) => { const A = M.INTERVIEW[i][0] === 'A', on = i === q.k ? q.up : 0; c.position.set(X + (A ? -2.5 : 2.5), 3.6 + 0.6 * on, 0); show(c, on); });
    });
  }

  // ---------- 2.C.3 instructional guidance: five steps dealt in order, the negative command in red ----------
  {
    const X = ST.steps;
    const sp = asm('steps', root, { title: "Cinco escalones", sub: "instrucciones como mandatos, en orden" });
    const S = stack(sp, M.STEPS.length, { at: [X - 3, 0, 0], w: 3.2, d: 1.6, out: 6, names: k => `Paso ${k + 1}: ${M.STEPS[k].verb}` });
    M.STEPS.forEach((st, k) => { if (st.neg) S.paint(k, 'red'); });
    let f = M.stepsU(0);
    labels.push(...M.STEPS.map((st, k) => live(() => f[k] > 0.5 ? S.at(k, 0.3) : null, () => `${k + 1} · ${st.neg ? hue(st.verb) : st.verb}`, 'mark')));
    ups.push(s => { f = M.stepsU(M.U(s, 'steps')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 2.0 * v * (k - 2); }); });
  }

  // ---------- 2.A.1 commands: four rows of forms, a row lit at a time ----------
  {
    const X = ST.commands;
    const bd = asm('cmd', root, { title: "El imperativo", sub: "tu, nous y vous, afirmativo y negativo" });
    const B = board(bd, 4, 3, { at: [X, 0, 0], cw: 4.2, ch: 1.1, name: (r, c) => `${M.CMD_ROWS[r]}: ${M.CMDS[r][c]}` });
    let was = -1;
    labels.push(...M.CMDS.flatMap((row, r) => row.map((v, c) => mark(v, () => B.at(r, c, 0.35)))),
      ...M.CMD_ROWS.map((p, r) => mark(p, () => B.row(r), 'tick')), ...M.CMD_VERBS.map((v, c) => mark(v, () => B.head(c, 0.6), "vec blue")));
    ups.push(s => {
      const t = M.turn(s, 'commands', 4), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.A.1 the subjunctive: a trigger's lever is thrown, and the clause's verb changes mood ----------
  {
    const X = ST.subj, N = M.TRIG.length;
    const sw = asm('triggers', root, { title: "Desencadenantes", sub: "necesidad, recomendaciones, deseos: el subjuntivo" });
    const L = switches(sw, N, { at: [X, 0, -2.6], gap: 3.6, names: i => `${M.TRIG[i].fr} (${M.TRIG[i].why})` });
    const cl = asm('clause', root, { title: "La cláusula", sub: "su verbo en subjuntivo o en indicativo" });
    const T = tiles(cl, [M.TRIG.reduce((a, t) => Math.max(a, t.fr.length), 0), M.CLAUSE.subj, M.CLAUSE.rest], { at: [X, 0, 1.6], studs: false, name: k => ["El desencadenante", "El verbo", "El resto de la cláusula"][k] });
    let t = { k: 0, u: 0 }, p = M.subjU(0), was = '';
    const on = () => M.TRIG[t.k].subj && p.throw > 0.5;
    labels.push(live(() => T.at(0, 0.25), () => M.TRIG[t.k].fr, 'mark'), live(() => T.at(1, 0.25), () => on() ? red(M.CLAUSE.subj, 6) : M.CLAUSE.ind, 'mark'),
      mark(M.CLAUSE.rest, () => T.at(2, 0.25), 'mark'), ...M.TRIG.map((g, i) => mark(g.fr.replace(/ que tu$/, ''), () => L.at(i, 2.1), 'tick')));
    ups.push(s => {
      t = M.turn(s, 'subj', N); p = M.subjU(t.u);
      for (let i = 0; i < N; i++) L.set(i, i === t.k && M.TRIG[i].subj ? p.throw : 0);
      const st = `${t.k}|${on()}`;
      if (st !== was) { for (let i = 0; i < N; i++) L.paint(i, i === t.k ? (M.TRIG[i].subj ? 'red' : 'blue') : 'paper'); T.paint(1, on() ? 'red' : M.TRIG[t.k].subj ? 'paper' : 'blue'); was = st; }
      T.lift(1, 0.4 * Math.sin(Math.PI * smooth(0.3, 0.5, t.u)) * (M.TRIG[t.k].subj ? 1 : 0));
    });
    // beside it, éteindre in both moods, a person at a time: the subjunctive's stem is the ils form's
    const fb = asm('forms', root, { title: "Éteindre, dos modos", sub: "presente de indicativo y presente de subjuntivo, las seis personas" });
    const B = board(fb, 6, 2, { at: [X + 12, 0, 0], cw: 3, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${(c ? M.SUBJ : M.IND)[r]}` });
    labels.push(...M.IND.flatMap((v, r) => [mark(v, () => B.at(r, 0, 0.35)), mark(M.SUBJ[r], () => B.at(r, 1, 0.35))]),
      ...M.PERSONS.map((q, r) => mark(q, () => B.row(r), 'tick')), mark('indicatif', () => B.head(0, 0.6), "vec blue"), mark('subjonctif', () => B.head(1, 0.6), "vec red"));
    let wb = -1;
    ups.push(s => {
      const r = M.turn(s, 'subj', 6), y = 0.3 * smooth(0, 0.25, r.u) * (1 - smooth(0.8, 1, r.u));
      for (let i = 0; i < 6; i++) for (let c = 0; c < 2; c++) B.raise(i, c, i === r.k ? y : 0);
      if (wb !== r.k) { for (let i = 0; i < 6; i++) { B.paint(i, 0, i === r.k ? 'blue' : 'paper'); B.paint(i, 1, i === r.k ? 'red' : 'paper'); } wb = r.k; }
    });
  }

  // ---------- 2.A.1 se: the noun becomes plural, and the verb follows it ----------
  {
    const X = ST.se, G = M.SE, lens = G[0].words.map((_, k) => Math.max(...G.map(g => [...g.words[k]].length)));
    const stems = G[0].words.map((_, k) => stem(G.map(g => g.words[k])));
    const ss = asm('sesentence', root, { title: "La pasiva pronominal", sub: "sustantivo + se + verbo, con el verbo concordando con el sustantivo" });
    const T = tiles(ss, lens, { at: [X, 0, 0], name: k => ["El determinante", "El sustantivo", "Se", "El verbo", "El adverbio"][k] });
    T.paint(M.SE_VERB, 'red'); T.paint(M.SE_NOUN, 'blue');
    let p = M.seU(0);
    const form = k => (k === M.SE_VERB ? p.follow : p.swap) > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...G[0].words.map((_, k) => live(() => T.at(k, 0.25), () => red(G[form(k)].words[k], stems[k]), 'mark')),
      live(() => V(X, -0.2, 2.2), () => G[form(M.SE_VERB)].en, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'se'); p = M.seU(u);
      T.lift(M.SE_NOUN, 0.5 * Math.sin(Math.PI * smooth(0.36, 0.54, u))); T.lift(M.SE_VERB, 0.5 * Math.sin(Math.PI * smooth(0.5, 0.66, u)));
      [0, 1, 3].forEach(k => T.stud(k, 1, G[form(k)].n === 'p' ? 'red' : 'base'));
    });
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

  // ---------- 2.D.2 a connector between two sentences: what the second sentence does changes with it ----------
  {
    const X = ST.cohesion, P = M.LINK.pairs;
    const lk = asm('connector', root, { title: "El conector", sub: "de plus, cependant, c’est pourquoi, par exemple" });
    const T = tiles(lk, [M.LINK.a.length, Math.max(...P.map(p => p.c.length)), Math.max(...P.map(p => p.b.length))], { at: [X, 0, 0], studs: false, unit: 0.2, name: k => ["La primera oración", "El conector", "La segunda oración"][k] });
    T.paint(1, 'red'); T.paint(2, 'blue');
    let t = { k: 0, u: 0 };
    labels.push(mark(M.LINK.a, () => T.at(0, 0.25)), live(() => T.at(1, 0.25), () => P[t.k].c, 'mark'), live(() => T.at(2, 0.25), () => P[t.k].b, 'mark'),
      live(() => V(X, -0.2, 2.2), () => `${P[t.k].en}: él ${P[t.k].does}`, 'tick'));
    ups.push(s => { t = M.turn(s, 'cohesion', P.length); const h = Math.sin(Math.PI * smooth(0, 0.2, t.u)); T.lift(1, 0.5 * h); T.lift(2, 0.3 * h); });
  }

  // ---------- the exam: the rubric as a board, rows A–E, one cell per point; a sample essay's points fill in ----------
  {
    const X = ST.rubric, R = M.ROWS;
    const rb = asm('rubric', root, { title: "La rúbrica", sub: `cinco filas, ${M.ESSAY.points} puntos` });
    const B = board(rb, R.length, 3, { at: [X, 0, 0], cw: 1.6, ch: 1.0, name: (r, c) => `Fila ${R[r].row}, punto ${c + 1}` });
    // cells beyond a row's maximum are not points at all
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
