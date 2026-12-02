// The figure: families and communities as paper, one scene per idea, spread along +x. The French-speaking world as
// map relief; a naming-ceremony bowl standing on its perspective; an article and a flyer as leaves; a survey's bars;
// sentences as rows of word tiles whose studs mark gender and number; être and avoir as a conjugation board; a family
// as pawns; spelled pieces of words for the sound rules; the Project Q&A as questions passed across a gap; an exam set
// as a passage and five sheets.
// Colour code: red is what the page tests (a region coming in, the perspective, the main idea, the ending that agrees,
// the article that follows the verb, the piece of a word a sound rule is about, the question now asked); blue is what
// it answers to (where French is widely used but not official, the noun agreed with, the details, the verb of liking,
// the other bars' data, the interlocutor). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, board, register, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, read: 100, chart: 140, agree: 180, board: 220, tree: 260, opinion: 300, gap: 340, sound: 380, qa: 420, sets: 460 };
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

  // ---------- the opener: where French is an official language, a region at a time; then where it is widely used ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Eropa, Afrika, dan Benua Amerika", sub: "dunia Atlantik sebagai relief kertas" });
    const map = hexMap(land, 'atlantic', { at: [X, 0, 0], width: 38, crop: [-100, 52, -30, 62], graticule: 15 });
    const L = M.REGIONS.map((r, i) => map.layer(asm(`r${i}`, root, { title: r.name, sub: `${r.fr}: ${r.has.length} ${r.has.length > 1 ? 'countries' : 'country'}` }),
      { pal: 'red', name: r.name, where: t => r.has.includes(t.country) }));
    const W = map.layer(asm('wide', root, { title: M.WIDE.name, sub: "Maghreb, Sahel, Louisiana" }),
      { pal: 'blue', name: M.WIDE.name, where: t => M.WIDE.has.includes(t.country) || M.WIDE.states.includes(t.state) });
    const mid = L.map(l => { const n = l.tiles.length; return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    let r = M.mapU(0), w = 0;
    labels.push(...M.REGIONS.map((g, i) => live(() => r[i] > 0.5 ? mid[i].clone().add(V(i === 5 ? -5 : 0, 0, 1.2)) : null, () => g.fr, "vec red")),
      live(() => w > 0.5 ? map.P(-92, 31, 0.5).add(V(0, 0, 1.0)) : null, () => "la Louisiane", "vec blue"),
      live(() => w > 0.5 ? map.P(0, 26, 0.5) : null, () => "le Maghreb", "vec blue"));
    ups.push(s => { const u = M.U(s, 'map'); r = M.mapU(u); w = M.wideU(u); L.forEach((l, i) => l.all(r[i])); W.all(w); map.flush(); });
  }

  // ---------- 3.A.1 a naming ceremony: the product and the practice stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "Perspektif", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "Perspektif" }); base.userData.home = null;
    const pr = asm('product', root, { title: "Produk", sub: M.PPP[0].eg });
    const bowl = group(pr, [X, 0.5, 0]);
    part(bowl, cyl(1.5, 0.5, 32), { pal: 'blue', name: "Mangkuk lakh", pos: [0, 0.25, 0] });
    part(bowl, cyl(1.3, 0.08, 32), { pal: 'paper', name: "Lakh", pos: [0, 0.52, 0] });
    [[-1.6, 1.6], [1.6, 1.6], [2.2, -0.4], [-2.2, -0.4]].forEach(([x, z]) => part(bowl, cyl(0.42, 0.24, 20), { pal: 'blue', name: "Mangkuk seorang tamu", pos: [x, 0.12, z] }));
    const pa = asm('practice', root, { title: "Praktik", sub: M.PPP[1].eg });
    // the family and neighbors in a ring; the baby, carried in, at the front
    const seats = [[-1.2, -1.7], [1.2, -1.7], [-2.9, 0], [2.9, 0], [-1.6, 1.9], [1.6, 1.9]];
    const folk = seats.map(([x, z], i) => { const p = pawn(pa, { name: "Keluarga dan tetangga", s: 2.2, pos: [X + x * 1.6, 0.5, z * 1.4] }); return { p, x, z, i }; });
    const baby = pawn(pa, { name: "Bayi yang diberi nama hari ini", s: 1.1, pal: 'paper', pos: [X, 0.5, 2.6] }); baby.userData.home = null;
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.2, -1.4) : null, () => 'produit', "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 1.8, 2.4) : null, () => 'pratique', 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => 'perspective', "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(bowl, a);
      folk.forEach(f => { const k = smooth(f.i / 6 * 0.7, f.i / 6 * 0.7 + 0.3, b); f.p.position.set(X + lerp(f.x * 3.4, f.x * 1.6, k), 0.5, lerp(f.z * 3, f.z * 1.4, k)); show(f.p, k); });
      show(baby, smooth(0.6, 1, b));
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
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.main) : null, () => "idée principale", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? A.at(M.ARTICLE.details[2]) : null, () => 'détails', "vec blue"),
      live(() => p.main > 0.5 && p.back < 0.5 ? F.at(M.FLYER.purpose) : null, () => 'but', "vec red"),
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
    const ra = asm('radio', root, { title: "Laporan audio", sub: "sebuah laporan radio dari Kota Québec (ditulis untuk Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "Radio", pos: [X - 7.4, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "Sang pembicara", pos: [X - 7.4, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v} %`, i === M.CHART_KEY ? "vec red" : 'mark')),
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
    const se = asm('sentence', root, { title: "Sebuah kalimat yang selaras", sub: "artikel, kata benda, kata sifat, dan kata kerja" });
    const T = tiles(se, lens, { at: [X, 0, 0], name: k => ["Artikelnya", "Kata benda", "Kata sifat", "Kata kerja", "Objek"][k] });
    T.paint(M.NOUN, 'blue');
    let cur = [0, 0, 0, 0, 0];   // which form each word shows
    const step = s => { const t = M.turn(s, 'agree', F.length), prev = (t.k + F.length - 1) % F.length, p = M.agreeU(t.u); return { t, prev, p }; };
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

  // ---------- 2.A.1 être and avoir: a conjugation board, a row lit at a time ----------
  {
    const X = ST.board;
    const bd = asm('conj', root, { title: "Être dan avoir", sub: "kala kini, keenam orang" });
    const B = board(bd, 6, 2, { at: [X, 0, 0], cw: 3, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${(c ? M.AVOIR : M.ETRE)[r]}` });
    labels.push(...M.ETRE.flatMap((v, r) => [mark(v, () => B.at(r, 0, 0.35)), mark(M.AVOIR[r], () => B.at(r, 1, 0.35))]),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')),
      mark('être', () => B.head(0, 0.6), "vec red"), mark('avoir', () => B.head(1, 0.6), "vec blue"));
    let was = -1;
    ups.push(s => {
      const { k, u } = M.turn(s, 'board', 6);
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, u)) + 0.25 * smooth(0.3, 0.5, u) * (1 - smooth(0.8, 1, u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === k ? y : 0);
      if (was !== k) { for (let r = 0; r < 6; r++) { B.paint(r, 0, r === k ? 'red' : 'paper'); B.paint(r, 1, r === k ? 'blue' : 'paper'); } was = k; }
    });
  }

  // ---------- 2.A.2 a family in three generations; a red line walks from "moi" to each relative ----------
  {
    const X = ST.tree, Z = [-3.2, 0, 3.2];
    const fam = asm('family', root, { title: "Satu keluarga", sub: "tiga generasi" });
    slab(fam, 11, 0.2, 9.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Keluarga" });
    const P = Object.fromEntries(M.TREE.map(t => [t.key, { t, g: pawn(fam, { name: `${t.fr} (${t.en})`, s: 2.0, pal: t.key === 'moi' ? 'blue' : 'paper', pos: [X + t.x, 0.2, Z[t.gen]] }) }]));
    // marriages and children, as faint rods
    const tie = (a, b) => { const r = rod(fam, { r: 0.03, pal: 'dark', tone: 'lo', name: "Hubungan keluarga" }); setRod(r, P[a].g.position.clone().add(V(0, 0.4, 0)), P[b].g.position.clone().add(V(0, 0.4, 0))); };
    [['gpere', 'gmere'], ['mere', 'pere'], ['gmere', 'pere'], ['gmere', 'tante'], ['pere', 'moi'], ['pere', 'soeur'], ['tante', 'cousin']].forEach(([a, b]) => tie(a, b));
    const wk = asm('walk', root, { title: "Dari “moi”", sub: "setiap kerabat disebut seperti yang akan disebut si pembicara" });
    const line = rod(wk, { r: 0.07, pal: 'red', name: "Hubungannya" });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.TREE.map(t => live(() => P[t.key].g.position.clone().add(V(0, 1.9, 0)), () => t.key === M.WALK[at.k] ? hue(t.fr) : t.fr, t.key === 'moi' ? "vec blue" : 'mark')));
    ups.push(s => {
      at = M.turn(s, 'tree', M.WALK.length);
      const to = P[M.WALK[at.k]].g.position, from = P.moi.g.position, g = smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u));
      setRod(line, from.clone().add(V(0, 1.2, 0)), from.clone().lerp(to, Math.max(g, 1e-3)).add(V(0, 1.2, 0)));
      if (was !== at.k) { M.WALK.forEach(w => paintAll(P[w].g, w === M.WALK[at.k] ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.C.1 opinions: the verb becomes one of liking, and the article follows it from des to les ----------
  {
    const X = ST.opinion, G = M.LIKE, lens = G[0].words.map((_, k) => Math.max(...G.map(g => [...g.words[k]].length)));
    const stems = G[0].words.map((_, k) => stem(G.map(g => g.words[k])));
    const gs = asm('osentence', root, { title: "Sebuah opini dengan adorer", sub: "kata kerja kesukaan memakai le, la, les" });
    const T = tiles(gs, lens, { at: [X, 0, 0], studs: false, name: k => ["Kami", "Kata kerja", "Artikelnya", "Apa yang disukai"][k] });
    T.paint(M.LVERB, 'blue'); T.paint(M.ART, 'red');
    let p = M.likeU(0);
    const form = k => (k === M.ART ? p.follow : p.swap) > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...G[0].words.map((_, k) => live(() => T.at(k, 0.25), () => k === M.LVERB || k === M.ART ? red(G[form(k)].words[k], stems[k]) : G[0].words[k], k === M.LVERB ? "vec blue" : k === M.ART ? "vec red" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => G[form(M.ART)].en, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'opinion'); p = M.likeU(u);
      T.lift(M.LVERB, 0.5 * Math.sin(Math.PI * smooth(0.36, 0.54, u))); T.lift(M.ART, 0.5 * Math.sin(Math.PI * smooth(0.5, 0.66, u)));
    });
  }

  // ---------- 2.B.1 circumlocution: a missing word, and a description of it laid into the gap ----------
  {
    const X = ST.gap, w = [M.GAP.before[0], ...M.GAP.fill, M.GAP.before[1]];
    const cs = asm('circ', root, { title: "Sirkumlokusi", sub: "katakan apa itu, ketika kamu tidak punya katanya" });
    const T = tiles(cs, w, { at: [X, 0, 0], studs: false, name: k => k === 0 || k === w.length - 1 ? "Kalimat" : "Deskripsinya" });
    const fill = M.GAP.fill.map((_, i) => i + 1);
    fill.forEach(k => T.paint(k, 'blue'));
    const ms = asm('missing', root, { title: "Kata yang hilang", sub: `sang penutur tidak tahu “${M.GAP.missing}” dalam bahasa Prancis` });
    const x0 = T.x(1) - T.w(1) / 2, x1 = T.x(w.length - 2) + T.w(w.length - 2) / 2;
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

  // ---------- 2.B.3 sounds: four words in spelled pieces; the piece each rule is about rises, a word at a time ----------
  {
    const X = ST.sound;
    const rows = M.SOUNDS.map((w, i) => {
      const a = asm(`w${i}`, root, { title: `${w.word}: ${w.rule}`, sub: w.why });
      return { T: tiles(a, w.parts, { at: [X, 0, -4.5 + 3 * i], studs: false, unit: 0.5, gap: 0.08, name: k => `${w.word}: ${w.parts[k]}` }), w };
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, w }, i) => w.parts.map((sy, k) => live(() => T.at(k, 0.25), () => i === at.k && k === w.at ? hue(sy) : sy, 'mark'))),
      ...rows.map(({ T, w }) => mark(w.rule, () => T.at(0, 0).add(V(-T.w(0) / 2 - 1.6, -0.5, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'sound', rows.length);
      rows.forEach(({ T, w }, i) => T.lift(w.at, i === at.k ? 0.6 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T, w }, i) => w.parts.forEach((_, k) => T.paint(k, i === at.k && k === w.at ? 'red' : 'paper'))); was = at.k; }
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
    labels.push(live(() => R.at(0, 3.0), () => 'l’interlocuteur', "vec blue"), live(() => R.at(1, 3.0), () => 'vous', 'mark'),
      live(() => S.at(q.k, 0.5), () => `question ${q.k + 1}`, "vec red"));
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
