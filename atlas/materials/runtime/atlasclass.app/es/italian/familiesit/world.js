// The figure: families and communities as paper, one scene per idea, spread along +x. The Italian-speaking world as
// map relief; a Sunday lunch table standing on its perspective; an article and a flyer as leaves; a survey's bars;
// sentences as rows of word tiles whose studs mark gender and number; essere and avere as a conjugation board; a family
// as pawns; syllables as tiles; the Project Q&A as questions passed across a gap; an exam set as a passage and five sheets.
// Colour code: red is what the page tests (an area coming in, the perspective, the main idea, the ending that agrees,
// the verb that follows, the stressed syllable, the question now asked); blue is what it answers to (the noun agreed
// with, the details, the thing liked, the other bars' data, the interlocutor). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, board, register, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, read: 100, chart: 140, agree: 180, board: 220, tree: 260, piacere: 300, gap: 340, stress: 380, qa: 420, sets: 460 };
const { smooth } = M;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
// how much of a word stays the same across its forms: the rest is the ending that agrees
const stem = forms => { const a = forms[0]; let n = 0; while (n < a.length && forms.every(f => f[n] === a[n])) n++; return n; };
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const red = (w, n) => n >= w.length ? w : `${w.slice(0, n)}<b style="color:var(--red)">${w.slice(n)}</b>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: where Italian is spoken, an area at a time; San Marino and the Vatican pinned ----------
  {
    const X = ST.map, { width, crop, centre } = M.MAP;
    // the map is placed so Italy's middle (MAP.centre) sits at the scene's origin: europe's centre is 18°E 48.5°N, ref 48°
    const k = width / (60 * Math.cos(48 * Math.PI / 180)), at = [X - (centre[0] - 18) * Math.cos(48 * Math.PI / 180) * k, 0, (centre[1] - 48.5) * k];
    const land = asm('land', root, { title: "Italia y sus vecinos", sub: "el Mediterráneo central como relieve de papel" });
    const map = hexMap(land, 'europe', { at, width, crop, graticule: 5 });
    const L = M.AREAS.map((r, i) => map.layer(asm(`r${i}`, root, { title: r.name, sub: `${r.it}: ${r.note}` }), { pal: 'red', name: r.name, where: r.where }));
    const mid = L.map(l => { const n = Math.max(l.tiles.length, 1); return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    const mi = asm('micro', root, { title: "San Marino and Vatican City", sub: "dos estados demasiado pequeños para las baldosas del mapa, marcados" });
    const pins = M.MICRO.map(p => map.pin(mi, p.lon, p.lat, { pal: 'blue', name: p.name, s: 2.2 }));
    let r = M.mapU(0);
    labels.push(...M.AREAS.map((g, i) => live(() => r[i] > 0.5 ? mid[i].clone().add(V(0, 0, 0.8)) : null, () => g.it, "vec red")),
      ...M.MICRO.map((p, i) => mark(p.it, () => pins[i].top().add(V(i ? -1.6 : 1.8, 0.3, 0)), 'mark')));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); L.forEach((l, i) => l.all(r[i])); map.flush(); });
  }

  // ---------- 3.A.1 a Sunday table: the product and the practice stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: M.PPP[0].eg });
    const table = group(pr, [X, 0.5, 0]);
    part(table, box(4.4, 0.18, 2.4, 0.04), { pal: 'paper', name: "La tabla", pos: [0, 1.0, 0] });
    [[-1.9, -1], [1.9, -1], [-1.9, 1], [1.9, 1]].forEach(([x, z]) => part(table, cyl(0.08, 0.9, 10), { pal: 'dark', name: "La tabla", pos: [x, 0.45, z] }));
    M.COURSES.forEach(([c], i) => part(table, cyl(0.34, 0.08, 24), { pal: 'blue', name: `Un curso: ${c}`, pos: [-1.5 + i, 1.13, 0] }));
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const seats = [[-1.2, -1.7], [1.2, -1.7], [-1.2, 1.7], [1.2, 1.7], [-2.9, 0], [2.9, 0]];
    const folk = seats.map(([x, z], i) => { const p = pawn(pa, { name: "La familia en la mesa", s: 2.2, pos: [X + x * 1.6, 0.5, z * 1.4] }); return { p, x, z, i }; });
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.6, -1.4) : null, () => 'prodotto', "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 1.8, 2.4) : null, () => 'pratica', 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => 'prospettiva', "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(table, a);
      folk.forEach(f => { const k = smooth(f.i / 6 * 0.7, f.i / 6 * 0.7 + 0.3, b); f.p.position.set(X + lerp(f.x * 3.4, f.x * 1.6, k), 0.5, lerp(f.z * 3, f.z * 1.4, k)); show(f.p, k); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.B.1, 1.A.1 an article and a flyer as leaves: the main idea lit red, the details blue ----------
  {
    const X = ST.read;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "un artículo escrito para Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 4.6, 0, 0], width: 6.4, gap: 0.62, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    const fl = asm('flyer', root, { title: M.FLYER.lines[0], sub: "material promocional escrito para Atlas" });
    const F = leaf(fl, M.FLYER.lines.map(l => [...l].length), { pos: [X + 4.6, 0, 0], width: 4.6, gap: 0.62, name: "El volante", lineName: i => `Línea ${i + 1}` });
    let p = M.readU(0);
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.main) : null, () => "idea principale", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.details[2]) : null, () => 'dettagli', "vec blue"),
      live(() => p.main > 0.5 && p.back < 0.5 ? F.at(M.FLYER.purpose) : null, () => 'scopo', "vec red"),
      mark(M.ARTICLE.title, () => V(X - 4.6, A.height + 0.5, 0), 'board'), mark(M.FLYER.lines[0], () => V(X + 4.6, F.height + 0.5, 0), 'board'));
    let was = '';
    ups.push(s => {
      p = M.readU(M.U(s, 'read'));
      const st = `${p.main > 0.5 && p.back < 0.5}|${p.det > 0.5 && p.back < 0.5}`;
      if (st === was) return; was = st;
      const [m, d] = st.split('|').map(x => x === 'true');
      A.mark(M.ARTICLE.main, m ? 'red' : 'paper'); M.ARTICLE.details.forEach(i => A.mark(i, d ? 'blue' : 'paper')); F.mark(M.FLYER.purpose, m ? 'red' : 'paper');
    });
  }

  // ---------- 1.A.1 audio and chart: the survey's bars rise, the one the report singles out in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.07;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([name], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: rows[i][0], sub: "la fila que destaca el reportaje" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${name}: ${rows[i][1]}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportaje de radio desde Bari, Apulia (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 7.4, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 7.4, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([name, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([name], i) => mark(name, () => V(xs(i) + 0.4, 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 2.A.1 agreement: the noun changes and the article, adjective and verb follow it ----------
  {
    const X = ST.agree, F = M.FORMS, n = F[0].words.length;
    const lens = F[0].words.map((_, k) => Math.max(...F.map(f => [...f.words[k]].length)));
    const stems = F[0].words.map((_, k) => stem(F.map(f => f.words[k])));
    const se = asm('sentence', root, { title: "Una oración que concuerda", sub: "artículo, sustantivo, adjetivo y verbo" });
    const T = tiles(se, lens, { at: [X, 0, 0], name: k => ["El artículo", "El sustantivo", "El adjetivo", "El verbo", "El objeto"][k] });
    T.paint(M.NOUN, 'blue');
    let cur = [0, 0, 0, 0, 0];   // which form each word shows
    const step = (s) => { const t = M.turn(s, 'agree', F.length), prev = (t.k + F.length - 1) % F.length, p = M.agreeU(t.u); return { t, prev, p }; };
    labels.push(...F[0].words.map((_, k) => live(() => T.at(k, 0.25), () => red(F[cur[k]].words[k], stems[k]), k === M.NOUN ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => `${F[cur[M.NOUN]].g === 'f' ? 'feminine' : 'masculine'} · ${F[cur[M.NOUN]].n === 'p' ? 'plural' : 'singular'}`, 'tick'));
    ups.push(s => {
      const { t, prev, p } = step(s), at = [p.art, p.noun, p.adj, p.verb, 1];
      cur = at.map(v => v > 0.5 ? t.k : prev);
      for (let k = 0; k < n; k++) {
        const f = F[cur[k]], hop = Math.sin(Math.PI * Math.min(Math.max(at[k] < 1 ? at[k] : 0, 0), 1));
        T.lift(k, 0.5 * hop);
        if (k === 4) continue;
        T.stud(k, 0, k === 3 ? 'base' : f.g === 'f' ? 'red' : 'base'); T.stud(k, 1, f.n === 'p' ? 'red' : 'base');
      }
    });
  }

  // ---------- 2.A.1 ser and estar: a conjugation board, a row lit at a time ----------
  {
    const X = ST.board;
    const bd = asm('conj', root, { title: "Essere y avere", sub: "presente, las seis personas" });
    const B = board(bd, 6, 2, { at: [X, 0, 0], cw: 3, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${(c ? M.AVERE : M.ESSERE)[r]}` });
    let k = 0, u = 0;
    labels.push(...M.ESSERE.flatMap((v, r) => [mark(v, () => B.at(r, 0, 0.35)), mark(M.AVERE[r], () => B.at(r, 1, 0.35))]),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')),
      mark('essere', () => B.head(0, 0.6), "vec red"), mark('avere', () => B.head(1, 0.6), "vec blue"));
    let was = -1;
    ups.push(s => {
      const t = M.turn(s, 'board', 6); k = t.k; u = t.u;
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, u)) + 0.25 * smooth(0.3, 0.5, u) * (1 - smooth(0.8, 1, u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === k ? y : 0);
      if (was !== k) { for (let r = 0; r < 6; r++) { B.paint(r, 0, r === k ? 'red' : 'paper'); B.paint(r, 1, r === k ? 'blue' : 'paper'); } was = k; }
    });
  }

  // ---------- 2.A.2 a family in three generations; a red line walks from "io" to each relative, named with the possessive ----------
  {
    const X = ST.tree, Z = [-3.2, 0, 3.2];
    const fam = asm('family', root, { title: "Una familia", sub: "tres generaciones" });
    slab(fam, 11, 0.2, 9.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La familia" });
    const P = Object.fromEntries(M.TREE.map(t => [t.key, { t, g: pawn(fam, { name: `${t.it} (${t.en})`, s: 2.0, pal: t.key === 'io' ? 'blue' : 'paper', pos: [X + t.x, 0.2, Z[t.gen]] }) }]));
    // marriages and children, as faint rods
    const tie = (a, b) => { const r = rod(fam, { r: 0.03, pal: 'dark', tone: 'lo', name: "Parentesco" }); setRod(r, P[a].g.position.clone().add(V(0, 0.4, 0)), P[b].g.position.clone().add(V(0, 0.4, 0))); };
    [['nonno', 'nonna'], ['madre', 'padre'], ['nonna', 'padre'], ['nonna', 'zia'], ['padre', 'io'], ['padre', 'sorella'], ['zia', 'cugino']].forEach(([a, b]) => tie(a, b));
    const wk = asm('walk', root, { title: "Desde “io”", sub: "cada pariente nombrado con el posesivo, como lo haría el hablante" });
    const line = rod(wk, { r: 0.07, pal: 'red', name: "La relación" });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.TREE.map(t => live(() => P[t.key].g.position.clone().add(V(0, 1.9, 0)), () => t.key === M.WALK[at.k] ? hue(t.mine) : t.it, t.key === 'io' ? "vec blue" : 'mark')));
    ups.push(s => {
      at = M.turn(s, 'tree', M.WALK.length);
      const to = P[M.WALK[at.k]].g.position, from = P.io.g.position, g = smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u));
      setRod(line, from.clone().add(V(0, 1.2, 0)), from.clone().lerp(to, Math.max(g, 1e-3)).add(V(0, 1.2, 0)));
      if (was !== at.k) { M.WALK.forEach(w => paintAll(P[w].g, w === M.WALK[at.k] ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.C.1 piacere: the thing liked becomes plural, and the verb follows it ----------
  {
    const X = ST.piacere, G = M.PIACERE, lens = G[0].words.map((_, k) => Math.max(...G.map(g => [...g.words[k]].length)));
    const stems = G[0].words.map((_, k) => stem(G.map(g => g.words[k])));
    const gs = asm('psentence', root, { title: "Una opinión con piacere", sub: "mi piace + one thing, mi piacciono + more" });
    const T = tiles(gs, lens, { at: [X, 0, 0], name: k => ["A mí", "El verbo", "El artículo", "Lo que gusta", "Del pueblo"][k] });
    T.paint(M.PVERB, 'red'); T.paint(M.LIKED, 'blue');
    let p = M.piacereU(0);
    const form = k => (k === M.PVERB ? p.follow : p.swap) > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...G[0].words.map((_, k) => live(() => T.at(k, 0.25), () => red(G[form(k)].words[k], stems[k]), k === M.PVERB ? "vec red" : k === M.LIKED ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => G[form(M.PVERB)].en, 'tick'));
    ups.push(s => {
      p = M.piacereU(M.U(s, 'piacere'));
      T.lift(M.LIKED, 0.5 * Math.sin(Math.PI * smooth(0.36, 0.54, M.U(s, 'piacere')))); T.lift(M.PVERB, 0.5 * Math.sin(Math.PI * smooth(0.5, 0.66, M.U(s, 'piacere'))));
      [M.LIKED, M.LIKED - 1, M.PVERB].forEach(k => T.stud(k, 1, G[form(k)].n === 'p' ? 'red' : 'base'));
    });
  }

  // ---------- 2.B.1 circumlocution: a missing word, and a description of it laid into the gap ----------
  {
    const X = ST.gap, w = [M.GAP.before[0], ...M.GAP.fill, M.GAP.before[1]];
    const cs = asm('circ', root, { title: "Circunlocución", sub: "di qué es, cuando no tienes la palabra" });
    const T = tiles(cs, w, { at: [X, 0, 0], studs: false, name: k => k === 0 || k === w.length - 1 ? "La oración" : "La descripción" });
    const fill = M.GAP.fill.map((_, i) => i + 1);
    fill.forEach(k => T.paint(k, 'blue'));
    const ms = asm('missing', root, { title: "La palabra que falta", sub: `el hablante no sabe “${M.GAP.missing}” en italiano` });
    const x0 = T.x(1) - T.w(1) / 2, x1 = T.x(w.length - 2) + T.w(w.length - 2) / 2;
    const hole = part(ms, box(x1 - x0, 0.6, 1.1, 0.06), { pal: 'red', name: "La palabra que falta", pos: [(x0 + x1) / 2, 0.3, 0] });
    hole.userData.home = null;
    let p = M.gapU(0);
    labels.push(...w.map((t, k) => live(() => fill.includes(k) ? (p.fill > 0.5 && p.back < 0.5 ? T.at(k, 0.25) : null) : T.at(k, 0.25), () => t, fill.includes(k) ? "vec blue" : 'mark')),
      live(() => p.ask > 0.5 && p.fill < 0.5 ? V((x0 + x1) / 2, 1.3, 0) : null, () => '?', "vec red"));
    ups.push(s => {
      p = M.gapU(M.U(s, 'gap'));
      const f = p.fill * (1 - p.back);
      fill.forEach((k, i) => { const v = smooth(i / fill.length * 0.6, i / fill.length * 0.6 + 0.4, f); show(T.tiles[k].g, v); T.lift(k, 1.5 * (1 - v)); });
      hole.scale.set(1, Math.max(p.ask * (1 - f), 1e-3), 1); hole.position.y = 0.3 * p.ask * (1 - f); hole.visible = p.ask * (1 - f) > 0.01;
    });
  }

  // ---------- 2.B.3 stress: four words as syllable tiles; the stressed syllable rises, a word at a time ----------
  {
    const X = ST.stress;
    const rows = M.STRESS.map((w, i) => {
      const a = asm(`w${i}`, root, { title: w.word, sub: w.why });
      return { T: tiles(a, w.syl, { at: [X, 0, -4.5 + 3 * i], studs: false, unit: 0.5, gap: 0.08, name: k => `${w.word}: ${w.syl[k]}` }), w };
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, w }, i) => w.syl.map((sy, k) => live(() => T.at(k, 0.25), () => i === at.k && k === w.at ? hue(sy) : sy, 'mark'))),
      ...rows.map(({ T, w }) => mark(w.word, () => T.at(0, 0).add(V(-T.w(0) / 2 - 1.2, -0.5, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'stress', rows.length);
      rows.forEach(({ T, w }, i) => T.lift(w.at, i === at.k ? 0.6 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T, w }, i) => w.syl.forEach((_, k) => T.paint(k, i === at.k && k === w.at ? 'red' : 'paper'))); was = at.k; }
    });
  }

  // ---------- the Project Q&A: four questions cross from the interlocutor to the student ----------
  {
    const X = ST.qa;
    const pp = asm('people', root, { title: "El interlocutor y tú", sub: "una voz grabada pregunta; respondes en 40 segundos" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "El interlocutor", b: "Tú" });
    R.set(8, 0);
    const qs = asm('questions', root, { title: "Cuatro preguntas", sub: "cada una oída dos veces, nunca vista de antemano" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pregunta ${k + 1}` });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => 'intervistatore', "vec blue"), live(() => R.at(1, 3.0), () => 'tu', 'mark'),
      live(() => S.at(q.k, 0.5), () => `domanda ${q.k + 1}`, "vec red"));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.out : 0);
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  // ---------- the exam's multiple choice: one passage (or audio), five questions dealt beside it ----------
  {
    const X = ST.sets;
    const ps = asm('passage', root, { title: "La fuente", sub: "un artículo, gráfico, texto literario, material promocional o audio" });
    leaf(ps, [44, 52, 48, 50, 30, 0, 46, 50, 38], { pos: [X - 3.6, 0, 0], width: 4.4, gap: 0.5, name: "La fuente" });
    const qs = asm('five', root, { title: "Cinco preguntas", sub: "cada conjunto del examen tiene cinco" });
    const S = stack(qs, 5, { at: [X + 0.6, 0, 1.4], w: 2.2, d: 1.5, out: 3.4, names: k => `Pregunta ${k + 1}` });
    let f = M.setsU(0);
    labels.push(...[0, 1, 2, 3, 4].map(k => live(() => f[k] > 0.5 ? S.at(k, 0.4) : null, () => `${k + 1}`, 'tick')));
    ups.push(s => { f = M.setsU(M.U(s, 'sets')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 1.4 * v * (k - 2) / 2; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
