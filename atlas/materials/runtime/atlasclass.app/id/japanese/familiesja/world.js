// The figure: families and communities as paper, one scene per idea, spread along +x. Japan as map relief, its regions
// lit in turn; a New Year table standing on its perspective; a sentence's runs lit by script; a host mother's email as a
// leaf; a week strip of rubbish days; a survey's bars; sentences as word tiles with their particles as small tiles
// (studs off: Japanese marks no gender or number); a family as pawns named two ways; mora tiles; the Project Q&A as
// questions passed across a gap; an exam set as a source and five sheets.
// Colour code: red is what the page tests (a region coming in, the perspective, the main idea, the particle, the
// honorific word for someone else's family, the extra beat, the question now asked); blue is what it answers to (the
// noun a particle marks, the details, the thing liked, katakana beside kanji, recyclables beside burnables, the
// interlocutor). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, register, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 70, scripts: 110, read: 150, gomi: 190, chart: 230, order: 270, waga: 310, family: 350, suki: 390, gap: 430, mora: 470, qa: 510, sets: 550 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const red = t => `<span lang="ja" style="color:var(--red)">${t}</span>`;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
const CJK = { unit: 0.5, pad: 0.4, gap: 0.18 };   // a Japanese character is about square: wider tiles per character
const len = w => [...w].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Japan, a region at a time ----------
  {
    // the asia map at 120 units across its 90° of longitude puts Japan (lon 129–145) about 22 units wide; `at` shifts
    // the map so Japan's middle (137° E, 36.6° N) sits at the scene's origin
    const W = 120, k = W / (90 * Math.cos(Math.PI / 6));
    const land = asm('land', root, { title: "Jepang dan tetangganya", sub: "Asia Timur sebagai relief kertas" });
    const map = hexMap(land, 'asia', { at: [ST.map - (137 - 105) * W / 90, 0, (36.6 - 22.5) * k], width: W, crop: [123, 149, 25, 47], graticule: 5 });
    const L = M.REGIONS.map((r, i) => map.layer(asm(`r${i}`, root, { title: r.name, sub: `${r.ja} (${r.read})` }), { pal: 'red', name: r.name, where: t => t.country === 'Japan' && r.in(t) }));
    const mid = L.map(l => { const n = l.tiles.length || 1; return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    let r = M.mapU(0);
    labels.push(...M.REGIONS.map((g, i) => live(() => r[i] > 0.5 ? mid[i].clone().add(V(2.4, 0, 0)) : null, () => ja(g.ja), "vec red")));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); L.forEach((l, i) => l.all(r[i])); map.flush(); });
  }

  // ---------- 3.A.1 the New Year: the osechi boxes and the family stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "Perspektif", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "Perspektif" }); base.userData.home = null;
    const pr = asm('product', root, { title: "Produk", sub: "おせち料理 dalam kotak bertumpuk (重箱)" });
    const table = group(pr, [X, 0.5, 0]);
    part(table, box(3.6, 0.16, 2.4, 0.04), { pal: 'paper', name: "Meja rendah", pos: [0, 0.55, 0] });
    [[-1.5, -0.9], [1.5, -0.9], [-1.5, 0.9], [1.5, 0.9]].forEach(([x, z]) => part(table, box(0.16, 0.5, 0.16, 0.02), { pal: 'dark', name: "Meja rendah", pos: [x, 0.25, z] }));
    [0, 1, 2].forEach(i => part(table, box(1.3, 0.42, 1.3, 0.04), { pal: 'blue', name: `Kotak ${i + 1} dari osechi`, pos: [0, 0.86 + i * 0.46, 0] }));
    const pa = asm('practice', root, { title: "Praktik", sub: "keluarga berkumpul dan makan bersama" });
    const seats = [[-1, -1.5], [1, -1.5], [-1, 1.5], [1, 1.5], [-2.6, 0], [2.6, 0]];
    const folk = seats.map(([x, z], i) => ({ p: pawn(pa, { name: "Keluarga di meja makan", s: 2.0, pos: [X + x * 1.5, 0.5, z * 1.3] }), x, z, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 3.0, 0) : null, () => ja('おせち'), "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 1.8, 2.4) : null, () => ja('家族で集まる'), 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => 'perspective', "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(table, a);
      folk.forEach(f => { const v = smooth(f.i / 6 * 0.7, f.i / 6 * 0.7 + 0.3, b); f.p.position.set(X + lerp(f.x * 3.4, f.x * 1.5, v), 0.5, lerp(f.z * 3, f.z * 1.3, v)); show(f.p, v); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.1 the three scripts: one sentence, kanji lit red, katakana blue, a script at a time ----------
  {
    const X = ST.scripts, W = M.SCRIPT;
    const sc = asm('scripts', root, { title: "Satu kalimat, tiga aksara", sub: "私はアメリカの高校生です。" });
    const T = tiles(sc, W.map(w => len(w.w)), { at: [X, 0, 0], studs: false, ...CJK, name: i => `${W[i].w}: ${M.SCRIPTS.find(s => s.key === W[i].s).name}` });
    let at = { k: 0, u: 0 }, was = -1;
    const on = i => W[i].s === M.SCRIPTS[at.k].key && at.u < 0.92;
    labels.push(...W.map((w, i) => live(() => T.at(i, 0.25), () => ja(w.w), 'mark')),
      ...W.map((w, i) => live(() => on(i) ? T.at(i, -0.3).add(V(0, 0, 1.3)) : null, () => M.SCRIPTS.find(s => s.key === w.s).name, 'tick')));
    ups.push(s => {
      at = M.turn(s, 'scripts', M.SCRIPTS.length);
      W.forEach((_, i) => T.lift(i, on(i) ? 0.4 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { W.forEach((w, i) => T.paint(i, w.s !== M.SCRIPTS[at.k].key ? 'paper' : w.s === 't' ? 'blue' : 'red')); was = at.k; }
    });
  }

  // ---------- 1.B.1, 1.A.1 a host mother's email as a leaf: the main idea red, the details blue ----------
  {
    const X = ST.read;
    const ar = asm('letter', root, { title: M.LETTER.subject, sub: `sebuah email dari ${M.LETTER.from} (ditulis untuk Atlas)` });
    const A = leaf(ar, M.LETTER.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.66, name: "Emailnya", lineName: i => `Kalimat ${i + 1}` });
    let p = M.readU(0);
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? A.at(M.LETTER.main) : null, () => "gagasan utama", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? A.at(M.LETTER.details[1]) : null, () => 'details', "vec blue"),
      mark(ja(`件名：${M.LETTER.subject}`), () => V(X, A.height + 0.5, 0), 'board'));
    let was = '';
    ups.push(s => {
      p = M.readU(M.U(s, 'read'));
      const m = p.main > 0.5 && p.back < 0.5, d = p.det > 0.5 && p.back < 0.5, st = `${m}|${d}`;
      if (st === was) return; was = st;
      A.mark(M.LETTER.main, m ? 'red' : 'paper'); M.LETTER.details.forEach(i => A.mark(i, d ? 'blue' : 'paper'));
    });
  }

  // ---------- 1.A.1 instructional guidance: the week's rubbish days rise as a marker walks Monday to Sunday ----------
  {
    const X = ST.gomi;
    const wk = asm('week', root, { title: "Seminggu", sub: "sampah mana yang dikeluarkan pada hari apa" });
    const TL = timeline(wk, { at: [X, 0, 0], from: -0.5, to: 6.5, width: 16, now: false, name: "Seminggu" });
    const posts = M.GOMI.map((g, i) => { const q = TL.point(asm(`g${i}`, root, { title: `${M.DAYS_EN[g.day]}: ${g.en}`, sub: g.ja }), g.day, { pal: g.pal, name: g.en, h: 1.2 }); q.userData.home = null; return q; });
    const day = part(wk, box(0.5, 0.12, 1.6, 0.03), { pal: 'dark', name: "Hari ini", pos: [X, 0.22, 0] }); day.userData.home = null;
    let g = M.gomiU(0);
    labels.push(...M.DAYS.map((d, i) => mark(ja(d), () => TL.P(i, 0).add(V(0, 0, 1.4)), 'tick')),
      ...M.GOMI.map((x, i) => live(() => g.up[i] > 0.5 ? TL.P(x.day, 2.2) : null, () => x.read ? ja(`<ruby>${x.ja}<rt>${x.read}</rt></ruby>`) : ja(x.ja), x.pal === 'red' ? "vec red" : "vec blue")));
    ups.push(s => {
      g = M.gomiU(M.U(s, 'gomi'));
      posts.forEach((q, i) => { q.scale.set(1, Math.max(g.up[i], 1e-3), 1); q.visible = g.up[i] > 0.01; });
      day.position.x = TL.X(-0.5 + 7 * smooth(0.02, 0.88, g.week)) + X;
    });
  }

  // ---------- 1.A.2 audio and chart: the survey's bars rise, the one the report singles out in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.8, G = 1.0, k = 0.12;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: "survei terhadap 1,000 siswa (hipotetis)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Diagram" });
    const bars = rows.map(([ja_, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "baris yang disorot laporan" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "Laporan audio", sub: "laporan radio (ditulis untuk Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "Radio", pos: [X - 7, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "Sang pembicara", pos: [X - 7, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([, , v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([j], i) => mark(ja(j), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 2.A.1 word order: the chunks (noun + particle) move; the verb stays last ----------
  {
    const X = ST.order, S = M.SENT;
    // the pieces in reading order: each chunk's noun, then its particle if it has one
    const pieces = S.flatMap((c, i) => [{ w: c.w, c: i, p: false }, ...(c.p ? [{ w: c.p, c: i, p: true }] : [])]);
    const se = asm('order', root, { title: "Sebuah kalimat dalam potongan", sub: "母は毎朝台所でお弁当を作ります。" });
    const T = tiles(se, pieces.map(x => len(x.w)), { at: [X, 0, 0], studs: false, ...CJK, name: i => pieces[i].p ? `Partikel ${pieces[i].w}` : `${pieces[i].w}: ${S[pieces[i].c].role}` });
    pieces.forEach((x, i) => T.paint(i, x.p ? 'red' : S[x.c].p === null ? 'blue' : 'paper'));
    // each order's x for every piece: chunks laid end to end, a wider gap between chunks
    const cw = S.map((_, c) => pieces.reduce((a, x, i) => x.c === c ? a + T.w(i) + CJK.gap : a, -CJK.gap));
    const lay = ord => { const total = ord.reduce((a, c) => a + cw[c], 0) + 0.7 * (ord.length - 1); let x = -total / 2; const out = []; for (const c of ord) { let y = x; pieces.forEach((p, i) => { if (p.c === c) { out[i] = y + T.w(i) / 2; y += T.w(i) + CJK.gap; } }); x += cw[c] + 0.7; } return out; };
    const XS = M.ORDERS.map(lay);
    let at = { k: 0, u: 0 };
    labels.push(...pieces.map((x, i) => live(() => T.at(i, 0.25), () => ja(x.w), 'mark')),
      live(() => V(X, -0.2, 2.2), () => ja(M.ORDERS[at.k].map(c => S[c].w + (S[c].p || '')).join('')), 'tick'));
    ups.push(s => {
      at = M.turn(s, 'order', M.ORDERS.length);
      const v = smooth(0.7, 0.95, at.u), from = XS[at.k], to = XS[(at.k + 1) % XS.length];
      pieces.forEach((x, i) => { T.tiles[i].g.position.x = lerp(from[i], to[i], v); T.lift(i, x.c === 4 ? 0 : 0.8 * Math.sin(Math.PI * v)); });
    });
  }

  // ---------- 2.A.1 wa and ga: two questions, two answers; the particle tile lights in turn ----------
  {
    const X = ST.waga;
    const rows = M.WAGA.map((r, i) => {
      const a = asm(`wg${i}`, root, { title: r.qen, sub: r.en });
      const T = tiles(a, r.a.map(len), { at: [X, 0, -2 + 4 * i], studs: false, ...CJK, name: k => `${r.a[k]}` });
      T.paint(0, 'blue'); return { T, r };
    });
    let at = M.wagaU(0), was = -1;
    labels.push(...rows.flatMap(({ T, r }, i) => r.a.map((w, k) => live(() => T.at(k, 0.25), () => ja(w), 'mark'))),
      ...rows.map(({ T, r }, i) => live(() => at.k === i ? T.at(0, 0).add(V(-T.w(0) / 2 - 2.4, 0.3, 0)) : null, () => ja(r.q), "vec blue")));
    ups.push(s => {
      at = M.wagaU(M.U(s, 'waga'));
      rows.forEach(({ T }, i) => T.lift(1, i === at.k ? 0.5 * smooth(0.05, 0.25, at.v) * (1 - smooth(0.85, 1, at.v)) : 0));
      if (was !== at.k) { rows.forEach(({ T }, i) => T.paint(1, i === at.k ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.A.2 a family in three generations, named as mine (uchi) and then as yours (soto) ----------
  {
    const X = ST.family, Z = [-3.2, 0, 3.2];
    const fam = asm('family', root, { title: "Satu keluarga", sub: "tiga generasi" });
    slab(fam, 10, 0.2, 9.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Keluarga" });
    const P = Object.fromEntries(M.TREE.map(t => [t.key, pawn(fam, { name: `${t.mine} / ${t.yours} (${t.en})`, s: 2.0, pal: t.key === 'me' ? 'blue' : 'paper', pos: [X + t.x, 0.2, Z[t.gen]] })]));
    const tie = (a, b) => { const r = rod(fam, { r: 0.03, pal: 'dark', tone: 'lo', name: "Hubungan keluarga" }); setRod(r, P[a].position.clone().add(V(0, 0.4, 0)), P[b].position.clone().add(V(0, 0.4, 0))); };
    [['sofu', 'sobo'], ['chichi', 'haha'], ['sobo', 'chichi'], ['haha', 'ani'], ['haha', 'me'], ['haha', 'imouto'], ['haha', 'otouto']].forEach(([a, b]) => tie(a, b));
    const ring = asm('uchi', root, { title: "Uchi: dalam", sub: "keluargaku sendiri, dibicarakan kepada orang di luarnya" });
    const u = slab(ring, 10.6, 0.06, 10.2, [X, 0.03, 0], { pal: 'blue', name: "Uchi" }); u.userData.home = null;
    let f = M.familyU(0), was = -1;
    labels.push(...M.TREE.filter(t => t.key !== 'me').map(t => live(() => P[t.key].position.clone().add(V(0, 1.9, 0)), () => f.soto > 0.5 ? red(t.yours) : ja(`<ruby>${t.mine}<rt>${t.mr}</rt></ruby>`), 'mark')),
      live(() => P.me.position.clone().add(V(0, 1.9, 0)), () => ja('私'), "vec blue"),
      live(() => V(X, -0.2, 5.6), () => f.soto > 0.5 ? "keluarga orang lain (soto)" : "keluargaku (uchi)", 'tick'));
    ups.push(s => {
      f = M.familyU(M.U(s, 'family'));
      const k = f.soto > 0.5 ? 1 : 0;
      u.visible = k === 0;
      if (was !== k) { M.TREE.forEach(t => t.key !== 'me' && paintAll(P[t.key], k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.C.1 likes: the thing liked changes; が stays ----------
  {
    const X = ST.suki, G = M.SUKI, lens = G[0].words.map((_, k) => Math.max(...G.map(g => len(g.words[k]))));
    const gs = asm('suki', root, { title: "Mengatakan apa yang kamu suka", sub: "〜が好きです: が menandai hal yang disukai" });
    const T = tiles(gs, lens, { at: [X, 0, 0], studs: false, ...CJK, name: k => ['I', "partikel topik", "hal yang disukai", "partikel が", 'like'][k] });
    T.paint(M.GA, 'red'); T.paint(M.LIKED, 'blue');
    let p = M.sukiU(0);
    const form = () => p.swap > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...G[0].words.map((_, k) => live(() => T.at(k, 0.25), () => ja(G[form()].words[k]), 'mark')),
      live(() => V(X, -0.2, 2.2), () => G[form()].en, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'suki'); p = M.sukiU(u);
      T.lift(M.LIKED, 0.6 * Math.sin(Math.PI * smooth(0.36, 0.58, u)) + 0.6 * Math.sin(Math.PI * smooth(0.86, 1, u)));
      T.lift(M.GA, 0.25 * Math.sin(Math.PI * smooth(0.1, 0.3, u)));
    });
  }

  // ---------- 2.B.1 circumlocution: a missing word, and a clause-before-a-noun laid into the gap ----------
  {
    const X = ST.gap, w = [M.GAP.before, ...M.GAP.fill, M.GAP.after];
    const cs = asm('circ', root, { title: "Sirkumlokusi", sub: "katakan apa itu, ketika kamu tidak punya katanya" });
    const T = tiles(cs, w.map(len), { at: [X, 0, 0], studs: false, ...CJK, name: k => k === 0 || k === w.length - 1 ? "Kalimat" : "Deskripsinya" });
    const fill = M.GAP.fill.map((_, i) => i + 1);
    fill.forEach(k => T.paint(k, 'blue'));
    const ms = asm('missing', root, { title: "Kata yang hilang", sub: `penutur tidak tahu “${M.GAP.missing}” dalam bahasa Jepang` });
    const x0 = T.x(1) - T.w(1) / 2, x1 = T.x(w.length - 2) + T.w(w.length - 2) / 2;
    const hole = part(ms, box(x1 - x0, 0.6, 1.1, 0.06), { pal: 'red', name: "Kata yang hilang", pos: [(x0 + x1) / 2, 0.3, 0] });
    hole.userData.home = null;
    let p = M.gapU(0);
    labels.push(...w.map((t, k) => live(() => fill.includes(k) ? (p.fill > 0.5 && p.back < 0.5 ? T.at(k, 0.25) : null) : T.at(k, 0.25), () => ja(t), 'mark')),
      live(() => p.ask > 0.5 && p.fill < 0.5 ? V((x0 + x1) / 2, 1.3, 0) : null, () => '?', "vec red"));
    ups.push(s => {
      p = M.gapU(M.U(s, 'gap'));
      const f = p.fill * (1 - p.back);
      fill.forEach((k, i) => { const v = smooth(i / fill.length * 0.6, i / fill.length * 0.6 + 0.4, f); show(T.tiles[k].g, v); T.lift(k, 1.5 * (1 - v)); });
      hole.scale.set(1, Math.max(p.ask * (1 - f), 1e-3), 1); hole.position.y = 0.3 * p.ask * (1 - f); hole.visible = p.ask * (1 - f) > 0.01;
    });
  }

  // ---------- 2.B.3 morae: pairs of words as beat tiles of one width; the extra beat rises in red ----------
  {
    const X = ST.mora, beat = 1.2;
    const rows = M.MORA.flatMap((m, i) => [0, 1].map(j => {
      const syl = j ? m.b : m.a;
      const a = asm(`m${i}${j}`, root, { title: `${syl.join('')}: ${m.en[j]}`, sub: `${syl.length} ketukan` });
      // every beat the same width: a mora is a unit of time, whatever its letters
      const T = tiles(a, syl.map(() => 1), { at: [X - (5 - syl.length) * (beat + 0.08) / 2, 0, -6 + 4.6 * i + 1.6 * j], studs: false, unit: beat, pad: 0, gap: 0.08, name: k => `${syl.join('')}: ${syl[k]}` });
      return { T, syl, i, j, m };
    }));
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, syl, i, j, m }) => syl.map((sy, k) => live(() => T.at(k, 0.25), () => ja(sy), 'mark'))),
      ...rows.map(({ T, j, m }) => mark(m.en[j], () => T.at(0, 0).add(V(-beat / 2 - 2.2, -0.4, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'mora', M.MORA.length);
      rows.forEach(({ T, i, j, m }) => j && T.lift(m.at, i === at.k ? 0.6 * smooth(0.1, 0.3, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T, syl, i, j, m }) => syl.forEach((_, k) => T.paint(k, j && i === at.k && k === m.at ? 'red' : i === at.k ? 'blue' : 'paper'))); was = at.k; }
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
    labels.push(live(() => R.at(0, 3.0), () => 'interlocutor', "vec blue"), live(() => R.at(1, 3.0), () => 'you', 'mark'),
      live(() => S.at(q.k, 0.5), () => `question ${q.k + 1}`, "vec red"));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.out : 0);
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  // ---------- the exam's multiple choice: one source, five questions dealt beside it ----------
  {
    const X = ST.sets;
    const ps = asm('passage', root, { title: "Sumbernya", sub: "sebuah surat, artikel, bagan, brosur, teks sastra, atau rekaman" });
    leaf(ps, [22, 26, 24, 25, 15, 0, 23, 25, 19], { pos: [X - 3.6, 0, 0], width: 4.4, gap: 0.5, name: "Sumbernya" });
    const qs = asm('five', root, { title: "Lima soal", sub: "setiap set pada ujian berisi lima soal" });
    const S = stack(qs, 5, { at: [X + 0.6, 0, 1.4], w: 2.2, d: 1.5, out: 3.4, names: k => `Pertanyaan ${k + 1}` });
    let f = M.setsU(0);
    labels.push(...[0, 1, 2, 3, 4].map(k => live(() => f[k] > 0.5 ? S.at(k, 0.4) : null, () => `${k + 1}`, 'tick')));
    ups.push(s => { f = M.setsU(M.U(s, 'sets')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 1.4 * v * (k - 2) / 2; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
