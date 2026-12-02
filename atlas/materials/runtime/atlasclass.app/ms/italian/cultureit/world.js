// The figure: language and culture as paper, one scene per idea, spread along +x. Italy and its neighbours as map
// relief, where Italian is spoken and where another language stands beside it; register as the distance between two
// people; the forms of "you" on a board; an article and its survey; two points of view as columns with one tie of
// agreement; a poem as a leaf; a story on a time line (scenes as spans, events as posts); the two past tenses on a board;
// idioms and regional words as tiles and a board; a sentence's written marks fixed tile by tile; an essay's paragraphs
// dealt from a stack; sources tied to claims; two celebrations compared row by row.
// Colour code: red is what the page tests (Italian, the gap of formality, the row lit, the audience line, the common
// ground, the thought that drowns, the events in the passato prossimo, the idiom, the fixed mark, the tie from a source
// to a claim, the point of comparison); blue is what it answers to (German or French beside Italian, the imperfetto's
// scene, the hedge, the first point of view, the first culture). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, board, register, stack, columns, leaf, slab, group, show, mark, live, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, reg: 60, vos: 100, article: 140, report: 180, poem: 220, line: 260, past: 300, idioms: 340, words: 380, marks: 420, essay: 460, sources: 500, compare: 540 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Italian (red), Italian beside another country's language (small red tiles), and the two
  // regions of Italy where German or French is co-official (blue) ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Itali dan jiran-jirannya", sub: "di mana bahasa Itali dituturkan, dan apa yang dituturkan di sebelahnya" });
    // the europe map centred on Italy (12.5°E, 42°N) at x = X
    const map = hexMap(land, 'europe', { at: [X + 11, 0, -19.4], width: 120, crop: [5, 20, 35.5, 48], graticule: 2 });
    const G = map.layer(asm('general', root, { title: 'Italy', sub: "Bahasa Itali, bahasa kebangsaan" }), { pal: 'red', name: 'Italy', where: M.isItaly });
    const P = map.layer(asm('partial', root, { title: "Bahasa Itali di luar Itali", sub: "Ticino dan Switzerland berbahasa Itali; Istria" }), { pal: 'red', name: "Bahasa Itali di luar Itali", lift: 0.06, inset: 0.55, where: M.isBeside });
    const S = map.layer(asm('other', root, { title: "Bahasa Jerman dan Perancis di sebelah bahasa Itali", sub: "South Tyrol dan Lembah Aosta" }), { pal: 'blue', name: "Bahasa Jerman atau Perancis yang turut rasmi", where: M.isOther });
    let p = M.mapU(0);
    labels.push(live(() => p.gen > 0.5 && p.back < 0.5 ? map.P(13.5, 42.2, 0.6) : null, () => 'italiano', "vec red"),
      live(() => p.part > 0.5 && p.back < 0.5 ? map.P(8.9, 46.3, 0.6).add(V(-2, 0, -1)) : null, () => "Ticino", 'mark'),
      live(() => p.part > 0.5 && p.back < 0.5 ? map.P(13.9, 45.2, 0.6).add(V(2, 0, 0)) : null, () => "Istria", 'mark'),
      live(() => p.vos > 0.5 && p.back < 0.5 ? map.P(11.4, 46.7, 0.6).add(V(1, 0, -1.6)) : null, () => "Deutsch", "vec blue"),
      live(() => p.vos > 0.5 && p.back < 0.5 ? map.P(7.3, 45.7, 0.6).add(V(-2.4, 0, 0)) : null, () => 'français', "vec blue"));
    ups.push(s => { p = M.mapU(M.U(s, 'map')); G.all(p.gen * (1 - p.back)); P.all(p.part * (1 - p.back)); S.all(p.vos * (1 - p.back)); map.flush(); });
  }

  // ---------- 1.B.2 register as distance: a friend close, an older neighbor and a principal far ----------
  {
    const X = ST.reg, n = M.SITUATIONS.length;
    const pr = asm('pair', root, { title: "Penutur dan pendengar", sub: "jarak antara mereka ialah laras bahasa" });
    const R = register(pr, { at: [X, 0, 0], length: 11, a: "Penutur", b: "Pendengar" });
    let at = { k: 0, u: 0 }, gap = M.SITUATIONS[0].gap;
    labels.push(live(() => R.at(1, 2.6), () => M.SITUATIONS[at.k].who, 'mark'),
      live(() => V(X, 0.9, 0), () => M.SITUATIONS[at.k].form, "vec red"),
      live(() => V(X, -0.4, 2.2), () => M.SITUATIONS[at.k].it, 'tick'));
    ups.push(s => {
      at = M.turn(s, 'reg', n);
      const from = M.SITUATIONS[(at.k + n - 1) % n].gap, to = M.SITUATIONS[at.k].gap;
      gap = lerp(from, to, smooth(0, 0.3, at.u)); R.set(gap, 1);
    });
  }

  // ---------- 1.B.2 the five forms of "you": a board lit a row at a time ----------
  {
    const X = ST.vos, nr = M.YOU.length;
    const bd = asm('you', root, { title: "Empat cara untuk mengatakan “anda”", sub: "tu, Lei, voi, Loro" });
    const B = board(bd, nr, 3, { at: [X, 0, 0], cw: 2.6, ch: 1.0, name: (r, c) => `${M.YOU[r]}: ${M.FORMS[r][c]}` });
    let k = 0, was = -1;
    labels.push(...M.FORMS.flatMap((row, r) => row.map((f, c) => mark(f, () => B.at(r, c, 0.35)))),
      ...M.YOU.map((y, r) => mark(y, () => B.row(r), 'tick')), ...M.VERBS.map((v, c) => mark(v, () => B.head(c, 0.6), 'vec')));
    ups.push(s => {
      const t = M.turn(s, 'vos', nr); k = t.k;
      const y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === k ? y : 0);
      if (was !== k) { for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- 1.B.2 an article for newcomers and its survey: the line that names the audience lit red ----------
  {
    const X = ST.article, rows = M.CHART.rows, W = 1.3, G = 1.9, k = 0.05;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "sebuah artikel yang ditulis untuk Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 5, 0, 0], width: 6.4, gap: 0.62, name: "Artikel itu", lineName: i => `Ayat ${i + 1}` });
    const ch = asm('chart', root, { title: M.CHART.title, sub: M.CHART.place });
    const x0 = X + 2.6, xs = i => x0 + i * (W + G);
    slab(ch, rows.length * (W + G) + 0.6, 0.2, 2.2, [x0 + (rows.length - 1) * (W + G) / 2, 0.1, 0], { pal: 'base', tone: 'lo', name: "Carta" });
    const bars = rows.map(([n, v]) => { const b = part(ch, box(W, 1, 1.2, 0.04), { pal: 'blue', name: `${n}: ${v}%` }); b.userData.home = null; return b; });
    let p = M.articleU(0), was = null;
    labels.push(live(() => p.aud > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.audience) : null, () => "il pubblico", "vec red"),
      mark(M.ARTICLE.title, () => V(X - 5, A.height + 0.5, 0), 'board'),
      ...rows.map(([n, v], i) => live(() => p.bars[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, 'mark')),
      ...rows.map(([n], i) => mark(n, () => V(xs(i) + W / 2 + 0.2, 0.1, 1.7), 'tick')));
    ups.push(s => {
      p = M.articleU(M.U(s, 'article'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * p.bars[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = p.bars[i] > 0.01; });
      const on = p.aud > 0.5 && p.back < 0.5;
      if (on !== was) { A.mark(M.ARTICLE.audience, on ? 'red' : 'paper'); was = on; }
    });
  }

  // ---------- 1.B.3 two points of view: each speaker's points rise, then one tie of agreement joins them ----------
  {
    const X = ST.report;
    const vw = asm('views', root, { title: "Dua sudut pandangan", sub: "seorang ahli bahasa dan seorang penulis tentang perkataan Inggeris dalam bahasa Itali" });
    const C = columns(vw, 4, { at: [X, 0, 0], apart: 8, w: 3.4, h: 0.8, names: (s, i) => i < 3 ? `${M.VIEWS[s].en}: ${M.VIEWS[s].points[i]}` : "Kesamaan pandangan" });
    let p = M.reportU(0);
    labels.push(...M.VIEWS.map((v, s) => mark(v.who, () => C.top(s, 0.9), s ? 'mark' : "vec blue")),
      ...M.VIEWS.flatMap((v, s) => v.points.map((pt, i) => live(() => (s ? p.b : p.a) > 0.5 && p.back < 0.5 ? C.at(s, i) : null, () => pt, s ? 'board' : 'tick'))),
      live(() => p.tie > 0.5 && p.back < 0.5 ? C.at(1, 3) : null, () => M.AGREE, 'board'));
    C.paint(0, 3, 'red'); C.paint(1, 3, 'red');
    ups.push(s => { p = M.reportU(M.U(s, 'report')); C.tie(3, p.tie * (1 - p.back)); });
  }

  // ---------- 1.B.3 a poem as a leaf: what returns (blue), what will not (red) ----------
  {
    const X = ST.poem;
    const pm = asm('poem', root, { title: `${M.POEM.who}, ${M.POEM.title}`, sub: "kesemua lima belas baris" });
    const L = leaf(pm, M.POEM.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 7, gap: 0.5, name: "Puisi", lineName: i => `Garis ${i + 1}` });
    let p = M.poemU(0), was = '';
    labels.push(live(() => p.back > 0.5 && p.out < 0.5 ? L.at(1) : null, () => "questa siepe", "vec blue"),
      live(() => p.gone > 0.5 && p.out < 0.5 ? L.at(14) : null, () => "il naufragar m’è dolce", "vec red"),
      mark(M.POEM.title, () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.poemU(M.U(s, 'poem'));
      const st = `${p.back > 0.5 && p.out < 0.5}|${p.gone > 0.5 && p.out < 0.5}`;
      if (st === was) return; was = st;
      const [b, g] = st.split('|').map(x => x === 'true');
      M.POEM.back.forEach(i => L.mark(i, b ? 'blue' : 'paper')); M.POEM.gone.forEach(i => L.mark(i, g ? 'red' : 'paper'));
    });
  }

  // ---------- 1.B.3 a story on a time line: the scene as spans (imperfect), the events as posts (preterite) ----------
  {
    const X = ST.line;
    const tl = asm('timeline', root, { title: "Malam sebelum Befana, diceritakan", sub: "latar dan peristiwa" });
    const T = timeline(tl, { at: [X, 0, 0], from: -1, to: 1, width: 16, name: "Malam itu" });
    const sc = asm('scene', root, { title: "Latar", sub: "imperfetto: apa yang sedang berlaku" });
    const spans = M.STORY.filter(x => x.span).map((x, i) => T.span(sc, { pal: 'blue', name: x.verb, y: 0.4 + 0.5 * i, d: 0.5 }));
    const ev = asm('events', root, { title: "Peristiwa", sub: "passato prossimo: apa yang berlaku" });
    // the events stand taller than the spans, in front of them, so each reads as a moment inside the scene
    const pts = M.STORY.filter(x => x.at !== undefined).map(x => { const g = group(ev, [X + T.X(x.at), 0, 0.9]); part(g, cyl(0.05, 2.0, 10), { pal: 'dark', name: x.verb, pos: [0, 1.0, 0] }); part(g, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'red', tone: 'hi', name: x.verb, pos: [0, 2.1, 0] }); return g; });
    let p = M.lineU(0);
    const sp = M.STORY.filter(x => x.span), po = M.STORY.filter(x => x.at !== undefined);
    labels.push(...sp.map((x, i) => live(() => p.spans[i] > 0.5 ? T.P(x.span[0], 0.4 + 0.5 * i).add(V(-0.3, 0, 0)) : null, () => x.verb, 'tick')),
      ...po.map((x, i) => live(() => p.points[i] > 0.5 ? T.P(x.at, 2.7).add(V(0, 0, 0.9)) : null, () => x.verb, "vec red")));
    ups.push(s => {
      p = M.lineU(M.U(s, 'line'));
      sp.forEach((x, i) => spans[i].set(x.span[0], lerp(x.span[0], x.span[1], p.spans[i])));
      pts.forEach((g, i) => show(g, p.points[i]));
    });
  }

  // ---------- 2.A.1 the two past tenses of celebrar, a person at a time ----------
  {
    const X = ST.past;
    const bd = asm('pastboard', root, { title: "Festeggiare dalam kala lampau", sub: "passato prossimo dan imperfetto" });
    const B = board(bd, 6, 2, { at: [X, 0, 0], cw: 4.2, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${(c ? M.IMPF : M.PERF)[r]}` });
    let was = -1;
    labels.push(...M.PERF.flatMap((v, r) => [mark(v, () => B.at(r, 0, 0.35)), mark(M.IMPF[r], () => B.at(r, 1, 0.35))]),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')), mark("passato prossimo", () => B.head(0, 0.6), "vec red"), mark('imperfetto', () => B.head(1, 0.6), "vec blue"));
    ups.push(s => {
      const t = M.turn(s, 'past', 6), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < 6; r++) { B.paint(r, 0, r === t.k ? 'red' : 'paper'); B.paint(r, 1, r === t.k ? 'blue' : 'paper'); } was = t.k; }
    });
  }

  // ---------- 2.A.3 idioms: five rows of tiles, one lifted and lit at a time ----------
  {
    const X = ST.idioms, n = M.IDIOMS.length;
    const rows = M.IDIOMS.map((d, i) => {
      const a = asm(`i${i}`, root, { title: d.it.join(' '), sub: `bermaksud: ${d.means}` });
      return tiles(a, d.it, { at: [X, 0, -6 + 3 * i], studs: false, unit: 0.34, gap: 0.12, name: () => d.it.join(' ') });
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.IDIOMS.flatMap((d, i) => d.it.map((w, k) => live(() => rows[i].at(k, 0.25), () => i === at.k ? hue(w) : w, 'mark'))),
      live(() => rows[at.k].at(rows[at.k].tiles.length - 1, 0.2).add(V(rows[at.k].w(rows[at.k].tiles.length - 1) / 2 + 0.6, 0, 0)), () => `“${M.IDIOMS[at.k].means}”`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'idioms', n);
      const y = 0.5 * smooth(0, 0.2, at.u) * (1 - smooth(0.85, 1, at.u));
      rows.forEach((T, i) => T.tiles.forEach((_, k) => T.lift(k, i === at.k ? y : 0)));
      if (was !== at.k) { rows.forEach((T, i) => T.tiles.forEach((_, k) => T.paint(k, i === at.k ? 'red' : 'paper'))); was = at.k; }
    });
  }

  // ---------- 2.A.2 one thing, three countries' words: a board lit a row at a time ----------
  {
    const X = ST.words, nr = M.WORDS.length;
    const bd = asm('wordboard', root, { title: "Satu benda, tiga perkataan", sub: "Utara, Tengah dan Selatan Itali" });
    const B = board(bd, nr, 3, { at: [X, 0, 0], cw: 3.2, ch: 1.0, name: (r, c) => `${M.WORDS[r].en} di ${M.PLACES[c]}: ${M.WORDS[r].w[c]}` });
    let was = -1;
    labels.push(...M.WORDS.flatMap((w, r) => w.w.map((x, c) => mark(x, () => B.at(r, c, 0.35)))),
      ...M.WORDS.map((w, r) => mark(w.en, () => B.row(r), 'tick')), ...M.PLACES.map((p, c) => mark(p, () => B.head(c, 0.6), 'vec')));
    ups.push(s => {
      const t = M.turn(s, 'words', nr), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.B.5 written conventions: the sentence's tiles fixed one mark at a time ----------
  {
    const X = ST.marks, W = M.MARKS;
    const lens = W.right.map((w, k) => Math.max([...w].length, [...W.wrong[k]].length));
    const mk = asm('sentence', root, { title: "Satu soalan, ditulis", sub: "loghat dan huruf kecil" });
    const T = tiles(mk, lens, { at: [X, 0, 0], studs: false, name: k => `Perkataan ${k + 1}` });
    let p = M.marksU(0), was = '';
    const fixed = j => p.fix[j] > 0.5;
    const wordAt = k => { const j = W.fixes.findIndex(f => f[0] === k); return j >= 0 && fixed(j) ? hue(W.right[k]) : W.wrong[k]; };
    labels.push(...W.right.map((_, k) => live(() => T.at(k, 0.25), () => wordAt(k), 'mark')),
      live(() => V(X, -0.3, 2.2), () => { let j = -1; p.fix.forEach((v, i) => { if (v > 0.5) j = i; }); return j < 0 ? "ditaip tergesa-gesa" : W.fixes[j][1]; }, 'tick'));
    ups.push(s => {
      p = M.marksU(M.U(s, 'marks'));
      W.fixes.forEach(([k], j) => T.lift(k, 0.6 * Math.sin(Math.PI * Math.min(Math.max(p.fix[j], 0), 1))));
      const st = p.fix.map(v => v > 0.5).join();
      if (st !== was) { W.fixes.forEach(([k], j) => T.paint(k, fixed(j) ? 'red' : 'paper')); was = st; }
    });
  }

  // ---------- 2.D.1 an essay dealt from a stack: five paragraphs, each with the words that open it ----------
  {
    const X = ST.essay, n = M.ESSAY.length;
    const es = asm('essay', root, { title: "Sebuah esei dalam lima perenggan", sub: "setiap satu dibuka oleh sebuah penghubung" });
    const S = stack(es, n, { at: [X - 5, 0, 0], w: 3.2, d: 2.0, out: 7, names: k => M.ESSAY[k].part });
    let f = M.essayU(0);
    labels.push(...M.ESSAY.map((e, k) => live(() => f[k] > 0.5 ? S.at(k, 0.2) : null, () => e.it, 'board')));
    let was = -1;
    ups.push(s => {
      f = M.essayU(M.U(s, 'essay'));
      f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = (k - 2) * 2.5 * smooth(0.3, 1, v); S.sheets[k].position.y -= 0.6 * smooth(0.6, 1, v); });
      let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; });
      if (k !== was) { S.sheets.forEach((_, i) => S.paint(i, i === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.C.4 three sources tied to three claims, one at a time ----------
  {
    const X = ST.sources, n = M.SOURCES.length;
    const sr = asm('srcs', root, { title: "Tiga sumber", sub: "sebuah audio, sebuah artikel dan sebuah carta" });
    const C = columns(sr, n, { at: [X, 0, 0], apart: 8, w: 3.2, h: 0.9, names: (s, i) => s ? M.SOURCES[i].claim : `${M.SOURCES[i].name} (${M.SOURCES[i].kind})`, pals: ['blue', 'paper'] });
    let f = M.sourcesU(0);
    labels.push(...M.SOURCES.map((x, i) => mark(`${x.name} · ${x.kind}`, () => C.at(0, i), 'tick')),
      ...M.SOURCES.map((x, i) => live(() => f[i] > 0.5 ? C.at(1, i) : null, () => x.cite, 'board')),
      mark('fonti', () => C.top(0), "vec blue"), mark("il tuo saggio", () => C.top(1), 'mark'));
    ups.push(s => { f = M.sourcesU(M.U(s, 'sources')); f.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 3.A.2 two celebrations compared, row by row ----------
  {
    const X = ST.compare, n = M.COMPARE.rows.length;
    const cp = asm('compare', root, { title: "Perbandingan budaya", sub: `${M.COMPARE.left} dan ${M.COMPARE.right}` });
    const C = columns(cp, n, { at: [X, 0, 0], apart: 9, w: 3, h: 0.8, names: (s, i) => s ? M.COMPARE.rows[i].r : M.COMPARE.rows[i].l, pals: ['blue', 'paper'] });
    let f = M.compareU(0);
    labels.push(...M.COMPARE.rows.map((r, i) => mark(r.l, () => C.at(0, i), 'tick')), ...M.COMPARE.rows.map((r, i) => mark(r.r, () => C.at(1, i), 'board')),
      mark(M.COMPARE.left, () => C.top(0), "vec blue"), mark(M.COMPARE.right, () => C.top(1), 'mark'));
    ups.push(s => { f = M.compareU(M.U(s, 'compare')); f.forEach((v, i) => C.tie(i, v)); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
