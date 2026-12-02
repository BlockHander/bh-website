// The figure: families and communities as paper, one scene per idea, spread along +x. The German-speaking countries as
// map relief with pins for the places too small for its tiles; a Sunday coffee table standing on its perspective; an
// article and a flyer as leaves; a survey's bars; sentences as rows of word tiles (gender studs, case markers, the verb
// held in second place while the rest moves round it); the definite articles as a case board; a family as pawns;
// syllables as tiles; the Project Q&A as questions passed across a gap; an exam set as a passage and five sheets.
// Colour code: red is what the page tests (a place coming in, the perspective, the main idea, the article that agrees or
// marks the case, the verb in second place, the stressed syllable, the question now asked); blue is what it answers to
// (the noun, the details, the thing liked, the other bars' data, the interlocutor). On the gender row the first stud is
// red for feminine and blue for neuter, the second red for plural. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, reorder, board, register, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, read: 100, chart: 140, agree: 180, cases: 220, v2: 260, tree: 300, gefallen: 340, gap: 380, stress: 420, qa: 460, sets: 500 };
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

  // ---------- the opener: where German is an official language, a place at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Eropa Tengah", sub: "negara-negara berbahasa Jerman dan tetangganya, sebagai relief kertas" });
    const map = hexMap(land, 'europe', { at: [X, 0, 0], width: 60, crop: [2.5, 19.5, 44.5, 56], graticule: 5 });
    const L = M.REGIONS.map((r, i) => map.layer(asm(`r${i}`, root, { title: r.name, sub: `${r.de}: ${r.note}` }), { pal: 'red', name: r.name, where: t => r.has.includes(t.country) }));
    const P = M.PINS.map((p, i) => map.pin(asm(`p${i}`, root, { title: p.name, sub: `${p.de}: ${p.note}` }), p.lon, p.lat, { pal: 'red', name: p.name, s: 2.2 }));
    const mid = L.map(l => { const n = l.tiles.length; return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    const at = [...mid, ...M.PINS.map((p, i) => P[i].top().add(V(0, 0.6, 0)))];
    let r = M.mapU(0);
    labels.push(...[...M.REGIONS, ...M.PINS].map((g, i) => live(() => r[i] > 0.5 ? at[i] : null, () => g.de, "vec red")));
    ups.push(s => {
      r = M.mapU(M.U(s, 'map'));
      L.forEach((l, i) => l.all(r[i]));
      P.forEach((p, i) => show(p, Math.max(r[M.REGIONS.length + i], 0)));
      map.flush();
    });
  }

  // ---------- 3.A.1 Kaffee und Kuchen: the product and the practice stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "Perspektif", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "Perspektif" }); base.userData.home = null;
    const pr = asm('product', root, { title: "Produk", sub: M.PPP[0].eg });
    const table = group(pr, [X, 0.5, 0]);
    part(table, box(4.4, 0.18, 2.4, 0.04), { pal: 'paper', name: "Tabel", pos: [0, 1.0, 0] });
    [[-1.9, -1], [1.9, -1], [-1.9, 1], [1.9, 1]].forEach(([x, z]) => part(table, cyl(0.08, 0.9, 10), { pal: 'dark', name: "Tabel", pos: [x, 0.45, z] }));
    part(table, cyl(0.62, 0.34, 32), { pal: 'blue', name: "Kuenya", pos: [0, 1.26, 0] });
    [[-1.4, -0.6], [1.4, -0.6], [-1.4, 0.6], [1.4, 0.6], [-0.6, -0.7], [0.6, 0.7]].forEach(([x, z]) => part(table, cyl(0.16, 0.2, 18), { pal: 'paper', name: "Secangkir kopi", pos: [x, 1.19, z] }));
    const pa = asm('practice', root, { title: "Praktik", sub: M.PPP[1].eg });
    const seats = [[-1.2, -1.7], [1.2, -1.7], [-1.2, 1.7], [1.2, 1.7], [-2.9, 0], [2.9, 0]];
    const folk = seats.map(([x, z], i) => { const p = pawn(pa, { name: "Keluarga di meja makan", s: 2.2, pos: [X + x * 1.6, 0.5, z * 1.4] }); return { p, x, z, i }; });
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.6, -1.4) : null, () => "Kuchen", "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 1.8, 2.4) : null, () => "Kaffee und Kuchen", 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => "Sonntagsruhe", "vec red"));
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
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "sebuah artikel yang ditulis untuk Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(l => [...l].length), { pos: [X - 4.6, 0, 0], width: 6.4, gap: 0.62, name: "Artikelnya", lineName: i => `Kalimat ${i + 1}` });
    const fl = asm('flyer', root, { title: M.FLYER.lines[0], sub: "materi promosi yang ditulis untuk Atlas" });
    const F = leaf(fl, M.FLYER.lines.map(l => [...l].length), { pos: [X + 4.6, 0, 0], width: 4.6, gap: 0.62, name: "Selebaran", lineName: i => `Garis ${i + 1}` });
    let p = M.readU(0);
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.main) : null, () => "Hauptidee", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.details[2]) : null, () => "Detail", "vec blue"),
      live(() => p.main > 0.5 && p.back < 0.5 ? F.at(M.FLYER.purpose) : null, () => "Zweck", "vec red"),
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
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Diagram" });
    const bars = rows.map(([name], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: rows[i][0], sub: "baris yang disorot laporan" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${name}: ${rows[i][1]}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "Laporan audio", sub: "sebuah laporan radio dari Wina (ditulis untuk Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "Radio", pos: [X - 7.4, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "Sang pembicara", pos: [X - 7.4, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([name], i) => mark(name, () => V(xs(i) + 0.4, 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 2.A.1 gender: the noun changes and the article, adjective and verb follow it ----------
  {
    const X = ST.agree, F = M.FORMS, n = F[0].words.length;
    const lens = F[0].words.map((_, k) => Math.max(...F.map(f => [...f.words[k]].length)));
    const stems = F[0].words.map((_, k) => stem(F.map(f => f.words[k])));
    const se = asm('sentence', root, { title: "Sebuah kalimat yang selaras", sub: "artikel, adjektiva, nomina, dan kata kerja" });
    const T = tiles(se, lens, { at: [X, 0, 0], name: k => ["Artikelnya", "Kata sifat", "Kata benda", "Kata kerja", "Adverbia"][k] });
    T.paint(M.NOUN, 'blue');
    let cur = [0, 0, 0, 0, 0];   // which form each word shows
    labels.push(...F[0].words.map((_, k) => live(() => T.at(k, 0.25), () => k === M.NOUN ? F[cur[k]].words[k] : red(F[cur[k]].words[k], stems[k]), k === M.NOUN ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => M.GENDER[F[cur[M.NOUN]].g], 'tick'));
    ups.push(s => {
      const t = M.turn(s, 'agree', F.length), prev = (t.k + F.length - 1) % F.length, p = M.agreeU(t.u), at = [p.art, p.adj, p.noun, p.verb, 1];
      cur = at.map(v => v > 0.5 ? t.k : prev);
      for (let k = 0; k < n; k++) {
        const g = F[cur[k]].g, hop = Math.sin(Math.PI * Math.min(Math.max(at[k] < 1 ? at[k] : 0, 0), 1));
        T.lift(k, 0.5 * hop);
        if (k === 4) continue;
        T.stud(k, 0, k === M.VERB ? 'base' : g === 'f' ? 'red' : g === 'n' ? 'blue' : 'base'); T.stud(k, 1, g === 'p' ? 'red' : 'base');
      }
    });
  }

  // ---------- 2.A.1 the four cases: a sentence over the board of articles; each phrase's article lights its cell ----------
  {
    const X = ST.cases, W = M.SENTENCE.words;
    const se = asm('casesent', root, { title: "Satu kalimat, empat kasus", sub: M.SENTENCE.en });
    const T = tiles(se, W, { at: [X, 0, 3.4], studs: false, name: k => `${W[k]}` });
    ["Vater", "Sohn", "Bola", "Nachbarn"].forEach(w => T.paint(W.indexOf(w), 'blue'));
    const bd = asm('artboard', root, { title: "Artikel tentu", sub: "empat kasus × tiga gender dan bentuk jamak" });
    const B = board(bd, 4, 4, { at: [X, 0, -2.6], cw: 2.2, ch: 0.9, name: (r, c) => `${M.CASES[r]}, ${M.GENDERS[c]}: ${M.ART[r][c]}` });
    let k = 0, was = -1;
    labels.push(...W.map((w, i) => live(() => T.at(i, 0.25), () => M.ROLES[k].art === i ? hue(w) : w, 'mark')),
      ...M.ROLES.map((r, i) => live(() => T.at(r.art, 0).add(V(T.w(r.art) / 2 + 0.1, -0.6, 1.0)), () => i === k ? hue(M.CASES[r.c].slice(0, 3) + '.') : M.CASES[r.c].slice(0, 3) + '.', 'tick')),
      ...M.ART.flatMap((row, r) => row.map((a, c) => mark(a, () => B.at(r, c, 0.35)))),
      ...M.CASES.map((c, r) => mark(c, () => B.row(r).add(V(-0.6, 0, 0)), 'tick')),
      ...M.GENDERS.map((g, c) => mark(g, () => B.head(c, 0.6), 'tick')));
    ups.push(s => {
      const t = M.turn(s, 'cases', M.ROLES.length); k = t.k;
      const R = M.ROLES[k], y = 0.35 * smooth(0.05, 0.25, t.u) * (1 - smooth(0.85, 1, t.u));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) B.raise(r, c, r === R.c && c === R.g ? y : 0);
      M.ROLES.forEach(o => T.lift(o.art, o === R ? y : 0));
      if (was !== k) { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) B.paint(r, c, r === R.c && c === R.g ? 'red' : 'paper'); M.ROLES.forEach(o => T.paint(o.art, o === R ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.A.1 verb second: the phrases trade places, the verb stays in slot 2 ----------
  {
    const X = ST.v2, O = M.V2.orders;
    const se = asm('v2', root, { title: "Kata kerja di posisi kedua", sub: M.V2.en });
    const T = tiles(se, M.V2.words, { at: [X, 0, 0], studs: false, name: k => k === M.V2.verb ? "Kata kerja" : M.V2.words[k] });
    T.paint(M.V2.verb, 'red');
    let t = { k: 0, u: 0 };
    labels.push(...M.V2.words.map((w, i) => live(() => T.at(i, 0.25), () => w, i === M.V2.verb ? "vec red" : 'mark')),
      live(() => T.at(M.V2.verb, 0).add(V(0, -0.5, 1.2)), () => "Posisi 2", 'tick'),
      live(() => T.at(O[t.k][0], 0).add(V(0, -0.5, 1.2)), () => M.V2.first[t.k], 'tick'));
    ups.push(s => { t = M.turn(s, 'v2', O.length); reorder(T, O[t.k], O[(t.k + 1) % O.length], M.v2U(t.u)); });
  }

  // ---------- 2.A.2 a family in three generations; a red line walks from "ich" to each relative ----------
  {
    const X = ST.tree, Z = [-3.2, 0, 3.2];
    const fam = asm('family', root, { title: "Satu keluarga", sub: "tiga generasi" });
    slab(fam, 11, 0.2, 9.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Keluarga" });
    const P = Object.fromEntries(M.TREE.map(t => [t.key, { t, g: pawn(fam, { name: `${t.de} (${t.en})`, s: 2.0, pal: t.key === 'ich' ? 'blue' : 'paper', pos: [X + t.x, 0.2, Z[t.gen]] }) }]));
    const tie = (a, b) => { const r = rod(fam, { r: 0.03, pal: 'dark', tone: 'lo', name: "Hubungan keluarga" }); setRod(r, P[a].g.position.clone().add(V(0, 0.4, 0)), P[b].g.position.clone().add(V(0, 0.4, 0))); };
    [['opa', 'oma'], ['mutter', 'vater'], ['oma', 'vater'], ['oma', 'tante'], ['vater', 'ich'], ['vater', 'schwester'], ['tante', 'cousin']].forEach(([a, b]) => tie(a, b));
    const wk = asm('walk', root, { title: "Dari “ich”", sub: "setiap kerabat disebut seperti yang akan disebut si pembicara" });
    const line = rod(wk, { r: 0.07, pal: 'red', name: "Hubungannya" });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.TREE.map(t => live(() => P[t.key].g.position.clone().add(V(0, 1.9, 0)), () => t.key === M.WALK[at.k] ? hue(t.de) : t.de, t.key === 'ich' ? "vec blue" : 'mark')));
    ups.push(s => {
      at = M.turn(s, 'tree', M.WALK.length);
      const to = P[M.WALK[at.k]].g.position, from = P.ich.g.position, g = smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u));
      setRod(line, from.clone().add(V(0, 1.2, 0)), from.clone().lerp(to, Math.max(g, 1e-3)).add(V(0, 1.2, 0)));
      if (was !== at.k) { M.WALK.forEach(w => paintAll(P[w].g, w === M.WALK[at.k] ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.C.1 gefallen: the thing liked becomes plural, and the verb follows it ----------
  {
    const X = ST.gefallen, G = M.GEFALLEN, lens = G[0].words.map((_, k) => Math.max(...G.map(g => [...g.words[k]].length)));
    const stems = G[0].words.map((_, k) => stem(G.map(g => g.words[k])));
    const gs = asm('gsentence', root, { title: "Sebuah pendapat dengan gefallen", sub: "mir gefällt + satu hal, mir gefallen + lebih dari satu" });
    const T = tiles(gs, lens, { at: [X, 0, 0], name: k => ["Bagiku", "Kata kerja", "Artikelnya", "Apa yang disukai", "Di desa"][k] });
    T.paint(M.GVERB, 'red'); T.paint(M.LIKED, 'blue');
    let p = M.gefallenU(0);
    const form = k => (k === M.GVERB ? p.follow : p.swap) > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...G[0].words.map((_, k) => live(() => T.at(k, 0.25), () => red(G[form(k)].words[k], stems[k]), k === M.GVERB ? "vec red" : k === M.LIKED ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => G[form(M.GVERB)].en, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'gefallen'); p = M.gefallenU(u);
      T.lift(M.LIKED, 0.5 * Math.sin(Math.PI * smooth(0.36, 0.54, u))); T.lift(M.GVERB, 0.5 * Math.sin(Math.PI * smooth(0.5, 0.66, u)));
      [M.LIKED, M.LIKED - 1, M.GVERB].forEach(k => T.stud(k, 1, G[form(k)].n === 'p' ? 'red' : 'base'));
    });
  }

  // ---------- 2.B.1 circumlocution: a missing word, and a description of it laid into the gap ----------
  {
    const X = ST.gap, w = [M.GAP.before, ...M.GAP.fill];
    const cs = asm('circ', root, { title: "Sirkumlokusi", sub: "katakan apa itu, ketika kamu tidak punya katanya" });
    const T = tiles(cs, w, { at: [X, 0, 0], studs: false, name: k => k === 0 ? "Kalimat" : "Deskripsinya" });
    const fill = M.GAP.fill.map((_, i) => i + 1);
    fill.forEach(k => T.paint(k, 'blue'));
    const ms = asm('missing', root, { title: "Kata yang hilang", sub: `si pembicara tidak tahu “${M.GAP.missing}” dalam bahasa Jerman` });
    const x0 = T.x(1) - T.w(1) / 2, x1 = T.x(w.length - 1) + T.w(w.length - 1) / 2;
    const hole = part(ms, box(x1 - x0, 0.6, 1.1, 0.06), { pal: 'red', name: "Kata yang hilang", pos: [(x0 + x1) / 2, 0.3, 0] });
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
      ...rows.map(({ T, w }) => mark(w.word, () => T.at(0, 0).add(V(-T.w(0) / 2 - 1.6, -0.5, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'stress', rows.length);
      rows.forEach(({ T, w }, i) => T.lift(w.at, i === at.k ? 0.6 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T, w }, i) => w.syl.forEach((_, k) => T.paint(k, i === at.k && k === w.at ? 'red' : 'paper'))); was = at.k; }
    });
  }

  // ---------- the Project Q&A: four questions cross from the interlocutor to the student ----------
  {
    const X = ST.qa;
    const pp = asm('people', root, { title: "Lawan bicara dan kamu", sub: "suara rekaman bertanya; kamu menjawab dalam 40 detik" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Lawan bicara", b: "Kamu" });
    R.set(8, 0);
    const qs = asm('questions', root, { title: "Empat pertanyaan", sub: "masing-masing didengar dua kali, tidak pernah terlihat sebelumnya" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pertanyaan ${k + 1}` });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => "Interviewerin", "vec blue"), live(() => R.at(1, 3.0), () => 'du', 'mark'),
      live(() => S.at(q.k, 0.5), () => `Frage ${q.k + 1}`, "vec red"));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.out : 0);
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  // ---------- the exam's multiple choice: one passage (or audio), five questions dealt beside it ----------
  {
    const X = ST.sets;
    const ps = asm('passage', root, { title: "Sumbernya", sub: "sebuah artikel, bagan, teks sastra, materi promosi, atau audio" });
    leaf(ps, [44, 52, 48, 50, 30, 0, 46, 50, 38], { pos: [X - 3.6, 0, 0], width: 4.4, gap: 0.5, name: "Sumbernya" });
    const qs = asm('five', root, { title: "Lima soal", sub: "setiap set pada ujian berisi lima soal" });
    const S = stack(qs, 5, { at: [X + 0.6, 0, 1.4], w: 2.2, d: 1.5, out: 3.4, names: k => `Pertanyaan ${k + 1}` });
    let f = M.setsU(0);
    labels.push(...[0, 1, 2, 3, 4].map(k => live(() => f[k] > 0.5 ? S.at(k, 0.4) : null, () => `${k + 1}`, 'tick')));
    ups.push(s => { f = M.setsU(M.U(s, 'sets')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 1.4 * v * (k - 2) / 2; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
