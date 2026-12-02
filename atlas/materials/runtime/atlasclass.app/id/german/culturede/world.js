// The figure: language and culture as paper, one scene per idea, spread along +x. The German-speaking countries as map
// relief, lit a greeting at a time; register as the distance between two people; one thing's three countries' words on
// a board; an article and its survey; two points of view as columns with one tie of agreement; a poem as a leaf; the
// Perfekt as tiles closing a bracket round the sentence; haben and sein on a board; one evening told twice on a time
// line; idioms as tiles; a sentence's written marks fixed tile by tile; sources tied to claims; two Christmases compared.
// Colour code: red is what the page tests (the region whose greeting is heard, the gap of formality, the row lit, the
// audience line, the common ground, the "you" the poem turns to, the bracket: helping verb and participle, the spoken
// Perfekt, the idiom, the fixed mark, the tie from a source to a claim, the point of comparison); blue is what it answers
// to (the written Präteritum, the stillness of the world in the poem, the first point of view, sein's column, the first
// culture). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, cyl, box, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, reorder, timeline, board, register, columns, leaf, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, reg: 70, words: 110, article: 150, report: 190, poem: 230, klammer: 270, aux: 310, line: 350, idioms: 390, marks: 430, sources: 470, compare: 510 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const ALL = [...M.REGIONS, ...M.PINS];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the German-speaking countries, a greeting at a time ----------
  {
    const X = ST.map, { key, width: W, crop, mid } = M.MAP;
    // the map is centred on its whole extent: shift it so the crop's middle sits at the scene's origin
    const lonC = (-12 + 48) / 2, latC = (33 + 64) / 2, k = W / (60 * Math.cos(48 * Math.PI / 180));
    const land = asm('land', root, { title: "Eropa Tengah", sub: "tempat bahasa Jerman menjadi bahasa resmi" });
    const map = hexMap(land, key, { at: [X - (mid[0] - lonC) * W / 60, 0, (mid[1] - latC) * k], width: W, crop, graticule: 5 });
    const L = M.REGIONS.map((r, i) => map.layer(asm(`r${i}`, root, { title: r.name, sub: `${r.de}: ${r.hi}` }), { pal: 'red', name: r.name, where: r.has }));
    const P = M.PINS.map((p, i) => { const a = asm(`p${i}`, root, { title: p.name, sub: `${p.de}: ${p.hi}` }); return map.pin(a, p.lon, p.lat, { pal: 'red', name: p.name, s: 2.6 }); });
    const at = [...L.map(l => { const n = l.tiles.length; return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.6); }), ...P.map(p => p.top().add(V(0, 0.6, 0)))];
    let r = M.mapU(0);
    labels.push(...ALL.map((g, i) => live(() => r[i] > 0.5 ? at[i] : null, () => g.hi, "vec red")),
      ...ALL.map((g, i) => live(() => r[i] > 0.5 ? at[i].clone().add(V(0, 0, 2.2)) : null, () => g.de, 'tick')));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); L.forEach((l, i) => l.all(r[i])); P.forEach((p, i) => show(p, r[M.REGIONS.length + i])); map.flush(); });
  }

  // ---------- 1.B.2 register as distance: a friend close, friends, a neighbor and a principal far ----------
  {
    const X = ST.reg, n = M.SITUATIONS.length;
    const pr = asm('pair', root, { title: "Penutur dan pendengar", sub: "jarak di antara mereka adalah register" });
    const R = register(pr, { at: [X, 0, 0], length: 11, a: "Sang pembicara", b: "Pendengar" });
    let at = { k: 0, u: 0 };
    labels.push(live(() => R.at(1, 2.6), () => M.SITUATIONS[at.k].who, 'mark'),
      live(() => V(X, 0.9, 0), () => M.SITUATIONS[at.k].form, "vec red"),
      live(() => V(X, -0.4, 2.2), () => M.SITUATIONS[at.k].de, 'tick'));
    ups.push(s => {
      at = M.turn(s, 'reg', n);
      const from = M.SITUATIONS[(at.k + n - 1) % n].gap, to = M.SITUATIONS[at.k].gap;
      R.set(lerp(from, to, smooth(0, 0.3, at.u)), 1);
    });
  }

  // ---------- 2.A.2 one thing, three countries' words: a board lit a row at a time ----------
  {
    const X = ST.words, nr = M.WORDS.length;
    const bd = asm('wordboard', root, { title: "Satu benda, tiga kata", sub: "Jerman, Austria, Swiss" });
    const B = board(bd, nr, 3, { at: [X, 0, 0], cw: 3.2, ch: 1.0, name: (r, c) => `${M.WORDS[r].en} di ${M.PLACES[c]}: ${M.WORDS[r].w[c]}` });
    let was = -1;
    labels.push(...M.WORDS.flatMap((w, r) => w.w.map((x, c) => mark(x, () => B.at(r, c, 0.35)))),
      ...M.WORDS.map((w, r) => mark(w.en, () => B.row(r), 'tick')), ...M.PLACES.map((p, c) => mark(p, () => B.head(c, 0.6), 'vec')));
    ups.push(s => {
      const t = M.turn(s, 'words', nr), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      // a word that differs from Germany's lights red; one that matches stays paper
      if (was !== t.k) { for (let r = 0; r < nr; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r !== t.k ? 'paper' : c === 0 ? 'blue' : M.WORDS[r].w[c] !== M.WORDS[r].w[0] ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 1.B.2 an article for new apprentices and its survey: the line that names the audience lit red ----------
  {
    const X = ST.article, rows = M.CHART.rows, W = 1.4, G = 2.6, k = 0.05;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "sebuah artikel yang ditulis untuk Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 5, 0, 0], width: 6.4, gap: 0.62, name: "Artikelnya", lineName: i => `Kalimat ${i + 1}` });
    const ch = asm('chart', root, { title: M.CHART.title, sub: M.CHART.place });
    const x0 = X + 5, xs = i => x0 + i * (W + G), two = n => { const w = n.split(' '), k = Math.floor(w.length / 2); return k ? `${w.slice(0, k).join(' ')}<br>${w.slice(k).join(' ')}` : n; };   // names on two lines so neighbours don't touch
    slab(ch, rows.length * (W + G) + 0.6, 0.2, 2.2, [x0 + (rows.length - 1) * (W + G) / 2, 0.1, 0], { pal: 'base', tone: 'lo', name: "Diagram" });
    const bars = rows.map(([n, v]) => { const b = part(ch, box(W, 1, 1.2, 0.04), { pal: 'blue', name: `${n}: ${v}%` }); b.userData.home = null; return b; });
    let p = M.articleU(0), was = null;
    labels.push(live(() => p.aud > 0.5 && p.back < 0.5 ? V(X + 1.2, A.at(M.ARTICLE.audience).y, 0.1) : null, () => "das Publikum", "vec red"),   // past the leaf's edge, clear of its lines
      mark(M.ARTICLE.title.replace('? ', '?<br>'), () => V(X - 8.2, A.height + 0.9, 0), 'board'),
      ...rows.map(([n, v], i) => live(() => p.bars[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, 'mark')),
      ...rows.map(([n], i) => mark(two(n), () => V(xs(i) + W / 2 + 0.2, -0.7, 1.7), 'tick')));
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
    const vw = asm('views', root, { title: "Dua sudut pandang", sub: "seorang ahli bahasa dan seorang wartawan tentang kata-kata Inggris" });
    const C = columns(vw, 4, { at: [X, 0, 0], apart: 8, w: 3.4, h: 0.8, names: (s, i) => i < 3 ? `${M.VIEWS[s].en}: ${M.VIEWS[s].points[i]}` : "Titik temu" });
    let p = M.reportU(0);
    labels.push(...M.VIEWS.map((v, s) => mark(v.who, () => C.top(s, 0.9), s ? 'mark' : "vec blue")),
      ...M.VIEWS.flatMap((v, s) => v.points.map((pt, i) => live(() => (s ? p.b : p.a) > 0.5 && p.back < 0.5 ? C.at(s, i) : null, () => pt, s ? 'board' : 'tick'))),
      live(() => p.tie > 0.5 && p.back < 0.5 ? C.at(1, 3) : null, () => M.AGREE, 'board'));
    C.paint(0, 3, 'red'); C.paint(1, 3, 'red');
    ups.push(s => { p = M.reportU(M.U(s, 'report')); C.tie(3, p.tie * (1 - p.back)); });
  }

  // ---------- 1.B.3 a poem as a leaf: the still world (blue), then the turn to "you" (red) ----------
  {
    const X = ST.poem;
    const pm = asm('poem', root, { title: `${M.POEM.who}, ${M.POEM.title}`, sub: `ditulis ${M.POEM.written}` });
    const L = leaf(pm, M.POEM.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 5.4, gap: 0.62, name: "Puisinya", lineName: i => `Garis ${i + 1}` });
    let p = M.poemU(0), was = '';
    labels.push(live(() => p.world > 0.5 && p.out < 0.5 ? L.at(1) : null, () => 'Ruh’', "vec blue"),
      live(() => p.you > 0.5 && p.out < 0.5 ? L.at(7) : null, () => "Ruhest du auch", "vec red"),
      mark(M.POEM.title, () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.poemU(M.U(s, 'poem'));
      const st = `${p.world > 0.5 && p.out < 0.5}|${p.you > 0.5 && p.out < 0.5}`;
      if (st === was) return; was = st;
      const [w, y] = st.split('|').map(x => x === 'true');
      M.POEM.world.forEach(i => L.mark(i, w ? 'blue' : 'paper')); M.POEM.you.forEach(i => L.mark(i, y ? 'red' : 'paper'));
    });
  }

  // ---------- 2.A.1 the Perfekt: the present verb folds away, the helping verb takes second place, the participle the end ----------
  {
    const X = ST.klammer;
    const rows = M.KLAMMER.map((k, i) => {
      const a = asm(`k${i}`, root, { title: k.words[k.aux] === 'haben' ? "Sebuah Perfekt dengan haben" : "Sebuah Perfekt dengan sein", sub: k.en });
      const T = tiles(a, k.words, { at: [X, 0, -2.2 + 4.4 * i], studs: false, unit: 0.3, name: j => j === k.aux ? "Verba bantu" : j === k.part ? "Participe" : `${k.words[j]}` });
      T.paint(k.aux, 'red'); T.paint(k.part, 'red');
      return T;
    });
    const brk = M.KLAMMER.map((_, i) => { const r = slab(rows[i].group.parent, 1, 0.08, 0.16, [X, 0, 0], { pal: 'red', name: "Kurung kalimat" }); r.userData.home = null; return r; });
    let at = { k: 0, u: 0 }, go = [0, 0];
    labels.push(...M.KLAMMER.flatMap((k, i) => k.words.map((w, j) => live(() => rows[i].tiles[j].g.visible ? rows[i].at(j, 0.25) : null, () => (j === k.aux || j === k.part) ? hue(w) : w, 'mark'))),
      ...M.KLAMMER.map((k, i) => live(() => go[i] > 0.5 ? V(X, -0.2, -2.2 + 4.4 * i + 1.3) : null, () => k.en, 'tick')));
    ups.push(s => {
      at = M.turn(s, 'klammer', 2);
      M.KLAMMER.forEach((k, i) => {
        go[i] = i === at.k ? M.klammerU(at.u).go : 0;
        reorder(rows[i], k.now, k.perf, go[i]);
        // the bracket: a red rail under the sentence from the helping verb to the participle, once both are in place
        const b = brk[i], x0 = rows[i].x(k.aux), x1 = rows[i].x(k.part), on = smooth(0.85, 1, go[i]);
        b.visible = on > 0.01; b.scale.x = Math.max(x1 - x0, 0.01) * on; b.position.set(lerp(x0, (x0 + x1) / 2, on), 0.04, -2.2 + 4.4 * i + 0.75);
      });
    });
  }

  // ---------- 2.A.1 haben and sein: a board lit a person at a time ----------
  {
    const X = ST.aux;
    const bd = asm('auxboard', root, { title: "Haben dan sein", sub: "dua verba bantu Perfekt" });
    const B = board(bd, 6, 2, { at: [X, 0, 0], cw: 3, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${(c ? M.SEIN : M.HABEN)[r]}` });
    let was = -1;
    labels.push(...M.HABEN.flatMap((v, r) => [mark(v, () => B.at(r, 0, 0.35)), mark(M.SEIN[r], () => B.at(r, 1, 0.35))]),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')), mark('haben', () => B.head(0, 0.6), "vec red"), mark('sein', () => B.head(1, 0.6), "vec blue"));
    ups.push(s => {
      const t = M.turn(s, 'aux', 6), y = 0.35 * smooth(0, 0.25, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < 6; r++) { B.paint(r, 0, r === t.k ? 'red' : 'paper'); B.paint(r, 1, r === t.k ? 'blue' : 'paper'); } was = t.k; }
    });
  }

  // ---------- 1.B.3 one evening told twice: the events as posts, named in the written Präteritum, then the spoken Perfekt ----------
  {
    const X = ST.line;
    const tl = asm('timeline', root, { title: "Satu malam, diceritakan dua kali", sub: "tertulis, lalu lisan" });
    const T = timeline(tl, { at: [X, 0, 0], from: -1, to: 1, width: 16, name: "Malam itu", now: false });
    const ev = asm('events', root, { title: "Peristiwa-peristiwa", sub: "Präteritum dalam tulisan, Perfekt dalam percakapan" });
    const posts = M.STORY.map(x => { const g = group(ev, [X + T.X(x.at), 0, 0]); part(g, cyl(0.05, 1.6, 10), { pal: 'dark', name: x.v[0], pos: [0, 0.9, 0] }); const head = part(g, new THREE.SphereGeometry(0.26, 18, 12), { pal: 'blue', tone: 'hi', name: x.v[0], pos: [0, 1.8, 0] }); return { g, head }; });
    let p = M.lineU(0), was = null;
    labels.push(...M.STORY.map((x, i) => live(() => p.posts[i] > 0.5 ? T.P(x.at, 2.6) : null, () => p.spoken > 0.5 ? hue(x.v[1]) : x.v[0], 'mark')),
      live(() => V(X, -0.3, 2.0), () => p.spoken > 0.5 ? "lisan: Perfekt" : "tertulis: Präteritum", 'tick'));
    ups.push(s => {
      p = M.lineU(M.U(s, 'line'));
      posts.forEach((x, i) => show(x.g, p.posts[i]));
      const sp = p.spoken > 0.5;
      if (sp !== was) { posts.forEach(x => paint(x.head, sp ? 'red' : 'blue')); was = sp; }
    });
  }

  // ---------- 2.A.3 idioms: five rows of tiles, one lifted and lit at a time ----------
  {
    const X = ST.idioms, n = M.IDIOMS.length;
    const rows = M.IDIOMS.map((d, i) => {
      const a = asm(`i${i}`, root, { title: d.de.join(' '), sub: `artinya: ${d.means}` });
      return tiles(a, d.de, { at: [X, 0, -6 + 3 * i], studs: false, unit: 0.34, gap: 0.12, name: () => d.de.join(' ') });
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.IDIOMS.flatMap((d, i) => d.de.map((w, k) => live(() => rows[i].at(k, 0.25), () => i === at.k ? hue(w) : w, 'mark'))),
      live(() => rows[at.k].at(rows[at.k].tiles.length - 1, 0.2).add(V(rows[at.k].w(rows[at.k].tiles.length - 1) / 2 + 0.6, 0, 0)), () => `“${M.IDIOMS[at.k].means}”`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'idioms', n);
      const y = 0.5 * smooth(0, 0.2, at.u) * (1 - smooth(0.85, 1, at.u));
      rows.forEach((T, i) => T.tiles.forEach((_, k) => T.lift(k, i === at.k ? y : 0)));
      if (was !== at.k) { rows.forEach((T, i) => T.tiles.forEach((_, k) => T.paint(k, i === at.k ? 'red' : 'paper'))); was = at.k; }
    });
  }

  // ---------- 2.B.5 written conventions: the sentence's tiles fixed one mark at a time ----------
  {
    const X = ST.marks, W = M.MARKS;
    const lens = W.right.map((w, k) => Math.max([...w].length, [...W.wrong[k]].length));
    const mk = asm('sentence', root, { title: "Sebuah kalimat, tertulis", sub: "ß, koma sebelum dass, kata benda berhuruf kapital" });
    const T = tiles(mk, lens, { at: [X, 0, 0], studs: false, name: k => `Kata ${k + 1}` });
    let p = M.marksU(0), was = '';
    const fixed = j => p.fix[j] > 0.5;
    const wordAt = k => { const j = W.fixes.findIndex(f => f[0] === k); return j >= 0 && fixed(j) ? hue(W.right[k]) : W.wrong[k]; };
    labels.push(...W.right.map((_, k) => live(() => T.at(k, 0.25), () => wordAt(k), 'mark')),
      live(() => V(X, -0.3, 2.2), () => { let j = -1; p.fix.forEach((v, i) => { if (v > 0.5) j = i; }); return j < 0 ? "seperti diketik tergesa-gesa" : W.fixes[j][1]; }, 'tick'));
    ups.push(s => {
      p = M.marksU(M.U(s, 'marks'));
      W.fixes.forEach(([k], j) => T.lift(k, 0.6 * Math.sin(Math.PI * Math.min(Math.max(p.fix[j], 0), 1))));
      const st = p.fix.map(v => v > 0.5).join();
      if (st !== was) { W.fixes.forEach(([k], j) => T.paint(k, fixed(j) ? 'red' : 'paper')); was = st; }
    });
  }

  // ---------- 2.C.4 three sources tied to three claims, one at a time ----------
  {
    const X = ST.sources, n = M.SOURCES.length;
    const sr = asm('srcs', root, { title: "Tiga sumber", sub: "sebuah audio, sebuah artikel, dan sebuah bagan" });
    const C = columns(sr, n, { at: [X, 0, 0], apart: 8, w: 3.2, h: 0.9, names: (s, i) => s ? M.SOURCES[i].claim : `${M.SOURCES[i].name} (${M.SOURCES[i].kind})`, pals: ['blue', 'paper'] });
    let f = M.sourcesU(0);
    labels.push(...M.SOURCES.map((x, i) => mark(`${x.name} · ${x.kind}`, () => C.at(0, i), 'tick')),
      ...M.SOURCES.map((x, i) => live(() => f[i] > 0.5 ? C.at(1, i) : null, () => x.cite, 'board')),
      mark("Quellen", () => C.top(0, 1.4), "vec blue"), mark("dein Aufsatz", () => C.top(1, 1.4), 'mark'));
    ups.push(s => { f = M.sourcesU(M.U(s, 'sources')); f.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 3.A.2 two Christmases compared, row by row ----------
  {
    const X = ST.compare, n = M.COMPARE.rows.length;
    const cp = asm('compare', root, { title: "Sebuah perbandingan budaya", sub: `${M.COMPARE.left} dan ${M.COMPARE.right}` });
    const C = columns(cp, n, { at: [X, 0, 0], apart: 9, w: 3, h: 0.8, names: (s, i) => s ? M.COMPARE.rows[i].r : M.COMPARE.rows[i].l, pals: ['blue', 'paper'] });
    let f = M.compareU(0);
    labels.push(...M.COMPARE.rows.map((r, i) => mark(r.l, () => C.at(0, i), 'tick')), ...M.COMPARE.rows.map((r, i) => mark(r.r, () => C.at(1, i), 'board')),
      mark(M.COMPARE.left, () => C.top(0, 1.4), "vec blue"), mark(M.COMPARE.right, () => C.top(1, 1.4), 'mark'));
    ups.push(s => { f = M.compareU(M.U(s, 'compare')); f.forEach((v, i) => C.tie(i, v)); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
