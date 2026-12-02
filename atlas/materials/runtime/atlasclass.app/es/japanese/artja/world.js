// The figure: art and creativity as paper, one scene per idea, spread along +x. Japan as map relief with five heritage
// sites pinned; a tea bowl and a host and guest standing on their perspective; a survey's and a museum's bars; an
// article as a leaf whose parts light in turn; a haiku as rows of beat tiles; kanji as two part tiles that join into one;
// adjectives on a board; a clause that moves in front of its noun; sentences joined by connector tiles; sources tied to
// factors; a presentation's sheets and its three minutes on a time strip; a question's rising last beat. No studs.
// Colour code: red is what the page tests (the site now pinned, the perspective, the row the text discusses, the peak,
// the article's part, the cutting word, the joined kanji, the adjective's forms, the clause, the connector, the tie, the
// section of the talk, the last beat); blue is what it answers to (the other data, the season word, the noun modified,
// the sources, the time already spoken). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, board, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import * as M from './model.js';

export const ST = { map: 0, tea: 60, survey: 100, museum: 140, article: 180, haiku: 220, kanji: 260, adj: 300, clause: 340, conn: 380, research: 420, pres: 460, clock: 500, tone: 540 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const CJK = { unit: 0.5, pad: 0.4, gap: 0.18 };
const len = w => [...w].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Japan, five heritage sites pinned in the order they were inscribed ----------
  {
    // as in Chapter 1: the asia map 120 units across its 90°, shifted so Japan's middle (137° E, 36.6° N) is the origin
    const W = 120;
    const land = asm('land', root, { title: "Japón", sub: "relieve de papel" });
    const map = hexMap(land, 'asia', { at: [ST.map - (137 - 105) * W / 90, 0, (36.6 - 22.5) * W / (90 * Math.cos(Math.PI / 6))], width: W, crop: [123, 149, 25, 47], graticule: 5 });
    const pins = M.SITES.map((s, i) => map.pin(asm(`s${i}`, root, { title: s.name, sub: `${s.ja}: inscrito en ${s.year}` }), s.lon, s.lat, { pal: 'red', name: s.name, s: 3 }));
    map.flush();
    let p = M.mapU(0);
    // labels alternate sides so the Kansai cluster (Kyoto, Nara, Himeji) stays legible
    const side = [V(-0.6, 0, -1.0), V(1.3, 0, -1.0), V(-0.4, 0, 1.0), V(1.4, 0, 0.9), V(1.2, 0, 0)];
    labels.push(...M.SITES.map((s, i) => live(() => p[i] > 0.5 ? pins[i].top().add(side[i]) : null, () => ja(s.ja), "vec red")));
    ups.push(s => { p = M.mapU(M.U(s, 'map')); pins.forEach((g, i) => show(g, Math.max(p[i], 0.001))); });
  }

  // ---------- 3.A.1 the tea ceremony: the bowl and the host and guest stand on the perspective ----------
  {
    const X = ST.tea;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: "一期一会: una vez, un encuentro" });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: "茶碗: el tazón de té" });
    const bowl = group(pr, [X, 0.5, 0]);
    part(bowl, new THREE.CylinderGeometry(0.9, 0.55, 0.75, 28), { pal: 'blue', name: "El tazón de té", pos: [0, 0.38, 0] });
    part(bowl, new THREE.CylinderGeometry(0.4, 0.4, 0.12, 20), { pal: 'paper', name: "La base del tazón", pos: [0, 0.02, 0] });
    const pa = asm('practice', root, { title: "La práctica", sub: "茶道: el camino del té" });
    const host = pawn(pa, { name: "El presentador", s: 2.4, pos: [X - 2.4, 0.5, -0.6] }), guest = pawn(pa, { name: "La invitada", s: 2.4, pos: [X + 2.4, 0.5, 0.6] });
    [host, guest].forEach(g => { g.userData.home = null; });
    part(pa, box(8, 0.04, 4.6, 0.01), { pal: 'paper', tone: 'lo', name: "El tatami", pos: [X, 0.52, 0] });
    let p = M.teaU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.2, 0) : null, () => ja('茶碗'), "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 2.4, 2.4, 0.6) : null, () => ja('茶道'), 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => ja('一期一会'), "vec red"));
    ups.push(s => {
      p = M.teaU(M.U(s, 'tea'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(bowl, a);
      // the host passes the bowl toward the guest: the bowl slides, the people stay
      bowl.position.x = X + lerp(-1.2, 1.0, smooth(0.5, 0.8, M.U(s, 'tea')));
      show(host, b); show(guest, b);
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.2 data points: the survey's bars rise, the row the article discusses in red ----------
  {
    const X = ST.survey, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.07;
    const ch = asm('survey', root, { title: M.SURVEY.title, sub: "una encuesta a 500 estudiantes (hipotética)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([, en, v], i) => {
      const a = i === M.SURVEY_KEY ? asm('key', root, { title: en, sub: "la fila de la que habla el artículo" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.SURVEY_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    let h = M.surveyU(0);
    labels.push(...rows.map(([, , v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.SURVEY_KEY ? "vec red" : 'mark')),
      ...rows.map(([j], i) => mark(ja(j), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.surveyU(M.U(s, 'survey'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 1.A.2 patterns and trends: a museum's visitors month by month; the peak in red ----------
  {
    const X = ST.museum, N = M.MUSEUM.n, W = 1.4, G = 0.6, k = 0.0022;
    const mu = asm('museum', root, { title: M.MUSEUM.title, sub: "visitantes por mes (hipotético)" });
    slab(mu, N.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const pk = asm('peak', root, { title: "El pico", sub: `${M.MUSEUM.en_m[M.PEAK]}: las vacaciones de verano` });
    const bars = N.map((v, i) => { const b = part(i === M.PEAK ? pk : mu, box(W, 1, 1.4, 0.04), { pal: i === M.PEAK ? 'red' : 'blue', name: `${M.MUSEUM.en_m[i]}: ${v}`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
    const xs = i => X + (i - (N.length - 1) / 2) * (W + G);
    let h = M.museumU(0);
    labels.push(...N.map((v, i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => v.toLocaleString('en-US'), i === M.PEAK ? "vec red" : 'mark')),
      ...M.MUSEUM.months.map((m, i) => mark(ja(m), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.museumU(M.U(s, 'museum'));
      bars.forEach((b, i) => { const y = Math.max(N[i] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 1.B.4 an article's structure: its parts light in turn ----------
  {
    const X = ST.article, A = M.ARTICLE;
    const ar = asm('article', root, { title: A.title, sub: "un artículo escrito para Atlas" });
    const L = leaf(ar, A.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.7, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    let at = M.articleU(0), was = -1;
    labels.push(live(() => L.at(A.parts[at.k][1][0]), () => A.parts[at.k][0], "vec red"), mark(ja(A.title), () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      at = M.articleU(M.U(s, 'article'));
      if (was !== at.k) { A.lines.forEach((_, i) => L.mark(i, A.parts[at.k][1].includes(i) ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 1.B.4 a haiku: three rows of beats, 5, 7, 5; the cutting word red, the season word blue ----------
  {
    const X = ST.haiku, H = M.HAIKU, beat = 1.1;
    const hk = asm('haiku', root, { title: "古池や", sub: `${H.poet}, ${H.year}` });
    const R = H.kana.map((row, i) => {
      const T = tiles(hk, row.map(() => 1), { at: [X - (7 - row.length) * (beat + 0.08) / 2, 0, -3 + 3 * i], studs: false, unit: beat, pad: 0, gap: 0.08, name: k => `Verso ${i + 1}: ${row[k]}` });
      return { T, row };
    });
    R[0].T.paint(4, 'red');                          // や, the cutting word
    [0, 1, 2].forEach(k => R[1].T.paint(k, 'blue'));  // かわず, the season word (spring)
    let v = M.haikuU(0);
    labels.push(...R.flatMap(({ T, row }, i) => row.map((m, k) => live(() => v[i] > 0.5 ? T.at(k, 0.25) : null, () => ja(m), 'mark'))),
      ...R.map(({ T, row }, i) => live(() => v[i] > 0.5 ? T.at(row.length - 1, 0).add(V(beat / 2 + 2.2, -0.4, 0)) : null, () => `${ja(H.text[i])} · ${row.length}`, 'tick')));
    ups.push(s => { v = M.haikuU(M.U(s, 'haiku')); R.forEach(({ T, row }, i) => row.forEach((_, k) => { show(T.tiles[k].g, Math.max(v[i], 0.001)); })); });
  }

  // ---------- 1.B.4 kanji from parts: two part tiles slide together and the joined character rises ----------
  {
    const X = ST.kanji, K = M.KANJI, s0 = 1.2;
    const rows = K.map((k, i) => {
      const a = asm(`k${i}`, root, { title: k.k, sub: k.en });
      const z = -5 + 2.5 * i;
      const P = k.parts.map((_, j) => { const m = part(a, box(s0, 0.3, s0, 0.04), { pal: 'paper', name: `${k.k}: ${k.pn[j]}`, pos: [X - 4 + j * 2, 0.15, z] }); m.userData.home = null; return m; });
      const J = part(a, box(s0 * 1.2, 0.36, s0 * 1.2, 0.04), { pal: 'red', name: k.k, pos: [X + 3, 0.18, z] }); J.userData.home = null;
      return { P, J, z, k };
    });
    let p = M.kanjiU(0);
    labels.push(...rows.flatMap(({ P, k }) => P.map((m, j) => live(() => m.position.clone().add(V(0, 0.5, 0)), () => ja(k.parts[j]), 'mark'))),
      ...rows.map(({ J, k }) => live(() => p.join > 0.5 && p.back < 0.5 ? J.position.clone().add(V(0, 0.6, 0)) : null, () => ja(k.k), 'mark')),
      ...rows.map(({ z, k }) => live(() => p.join > 0.5 && p.back < 0.5 ? V(X + 5.6, 0.2, z) : null, () => k.en.split(':')[0], 'tick')));
    ups.push(s => {
      p = M.kanjiU(M.U(s, 'kanji'));
      const j = p.join * (1 - p.back);
      rows.forEach(({ P, J }) => { P[0].position.x = X - 4 + 0.7 * j; P[1].position.x = X - 2 - 0.7 * j; show(J, Math.max(smooth(0.6, 1, j), 0.001)); });
    });
  }

  // ---------- 2.C.3 adjectives: a board of three forms, a row lit at a time ----------
  {
    const X = ST.adj, A = M.ADJ, n = A.length;
    const bd = asm('adjboard', root, { title: "Palabras para describir", sub: "adjetivos en い y en な, tres formas" });
    const B = board(bd, n, 3, { at: [X, 0, 0], cw: 3.6, ch: 1.0, name: (r, c) => `${A[r].a} (${A[r].kind}): ${A[r].forms[c]}` });
    let was = -1;
    labels.push(...A.flatMap((a, r) => a.forms.map((f, c) => mark(ja(f), () => B.at(r, c, 0.35)))),
      ...A.map((a, r) => mark(`${ja(a.a)} (${a.kind})`, () => B.row(r).add(V(-1.4, 0, 0)), 'tick')),
      ...M.ADJ_COLS.map((h, c) => mark(h, () => B.head(c, 0.6), 'tick')));
    ups.push(s => {
      const t = M.turn(s, 'adj', n), y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.2 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < n; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < n; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.D.2 noun-modifying clauses: the clause moves from after the noun (English) to before it ----------
  {
    const X = ST.clause;
    const rows = M.CLAUSES.map((c, i) => {
      const a = asm(`c${i}`, root, { title: c.en, sub: [...c.clause, c.noun].join('') });
      const words = [...c.clause, c.noun];
      const T = tiles(a, words.map(len), { at: [X, 0, -2 + 4 * i], studs: false, ...CJK, gap: 0.3, name: k => k < c.clause.length ? `La cláusula: ${words[k]}` : `El sustantivo: ${c.noun}` });
      c.clause.forEach((_, k) => T.paint(k, 'red')); T.paint(c.clause.length, 'blue');
      const jp = words.map((_, k) => T.tiles[k].g.position.x);
      // English order: the noun first, the clause after it
      const nw = T.w(c.clause.length), cw = c.clause.reduce((s, _, k) => s + T.w(k) + 0.3, 0);
      const x0 = jp[0] - T.w(0) / 2;
      const en = words.map((_, k) => k === c.clause.length ? x0 + nw / 2 : x0 + nw + 0.3 + c.clause.slice(0, k).reduce((s, _, j) => s + T.w(j) + 0.3, 0) + T.w(k) / 2);
      return { T, jp, en, words, c, cw };
    });
    let p = M.clauseU(0);
    labels.push(...rows.flatMap(({ T, words }) => words.map((w, k) => live(() => T.at(k, 0.25), () => ja(w), 'mark'))),
      ...rows.map(({ T, c }, i) => live(() => p.k === i ? T.at(0, -0.3).add(V(0, 0, 1.4)) : null, () => c.en, 'tick')));
    ups.push(s => {
      p = M.clauseU(M.U(s, 'clause'));
      rows.forEach(({ T, jp, en, words, c }, i) => {
        const v = i === p.k ? p.move * (1 - p.back) : 0;
        words.forEach((_, k) => { T.tiles[k].g.position.x = lerp(en[k], jp[k], v); T.lift(k, k < c.clause.length ? 0.7 * Math.sin(Math.PI * v) : 0); });
      });
    });
  }

  // ---------- 2.D.2 connectors: four sentences, joined one at a time by a red connector tile ----------
  {
    const X = ST.conn, C = M.CONN;
    const cn = asm('conn', root, { title: "Unir oraciones", sub: "そして・でも・だから" });
    const rows = C.map((c, i) => {
      const words = c.c ? [c.c, c.s] : [c.s];
      const T = tiles(cn, words.map(len), { at: [X, 0, -4.5 + 3 * i], studs: false, ...CJK, gap: 0.4, name: k => words[k] });
      if (c.c) T.paint(0, 'red');
      return { T, words, c };
    });
    let v = M.connU(0);
    labels.push(...rows.flatMap(({ T, words }, i) => words.map((w, k) => live(() => v[i] > 0.5 ? T.at(k, 0.25) : null, () => ja(w), 'mark'))),
      ...rows.filter(r => r.c.c).map(({ T, c }) => live(() => v[C.indexOf(c)] > 0.5 ? T.at(0, -0.3).add(V(0, 0, 1.2)) : null, () => c.en, 'tick')));
    ups.push(s => { v = M.connU(M.U(s, 'conn')); rows.forEach(({ T, words }, i) => words.forEach((_, k) => { show(T.tiles[k].g, Math.max(v[i], 0.001)); T.lift(k, 1.2 * (1 - v[i])); })); });
  }

  // ---------- 2.C.2 research: each source tied to the factor it supports ----------
  {
    const X = ST.research, R = M.RESEARCH, n = R.length;
    const rs = asm('research', root, { title: "Fuentes y factores", sub: "cada factor necesita una fuente detrás" });
    const C = columns(rs, n, { at: [X, 0, 0], apart: 9, w: 3.2, h: 0.9, names: (s, i) => s ? R[i].factor : `${R[i].src} (${R[i].ja})`, pals: ['blue', 'paper'] });
    let p = M.researchU(0);
    labels.push(...R.map((r, i) => mark(ja(r.ja), () => C.at(0, i, -1.2), "vec blue")),
      ...R.map((r, i) => mark(r.factor, () => C.at(1, i, 2.2), 'mark')),
      mark('sources', () => C.top(0), 'board'), mark('factors', () => C.top(1), 'board'));
    let was = '';
    ups.push(s => {
      p = M.researchU(M.U(s, 'research'));
      p.ties.forEach((u, i) => C.tie(i, u));
      const st = p.ties.map(u => u > 0.99 ? 1 : 0).join('');
      if (st !== was) { p.ties.forEach((u, i) => C.paint(1, i, u > 0.99 ? 'red' : 'paper')); was = st; }
    });
  }

  // ---------- 2.C.3 the Project Presentation: five sheets, the section now spoken slides out ----------
  {
    const X = ST.pres, P = M.PRES.parts;
    const pr = asm('pres', root, { title: "Una presentación", sub: "introducción, tres factores, conclusión" });
    const S = stack(pr, P.length, { at: [X - 2.4, 0, 0], w: 3.2, d: 2.2, out: 5.6, names: k => `${P[k].name} (${P[k].ja})` });
    let e = M.presU(0), was = -1;
    labels.push(live(() => S.at(e.k, 0.5), () => `${ja(P[e.k].ja)} · ${P[e.k].name}`, "vec red"));
    ups.push(s => {
      e = M.presU(M.U(s, 'pres'));
      P.forEach((_, k) => S.set(k, k === e.k ? e.out : 0));
      if (was !== e.k) { P.forEach((_, k) => S.paint(k, k === e.k ? 'red' : 'paper')); was = e.k; }
    });
  }

  // ---------- 2.A.4 the three minutes: the time strip fills section by section ----------
  {
    const X = ST.clock, C = M.CLOCK;
    const ck = asm('clock', root, { title: "Tres minutos", sub: "apertura, tres factores, conclusión, cierre" });
    const TL = timeline(ck, { at: [X, 0, 0], from: 0, to: 180, width: 18, now: false, name: "Los tres minutos" });
    const spans = C.map((c, i) => TL.span(ck, { pal: i % 2 ? 'blue' : 'red', name: c.name, y: 0.3 }));
    let t = 0;
    const now = () => C.findIndex(c => t >= c.from && t < c.to);
    labels.push(...[0, 60, 120, 180].map(x => mark(`${x / 60}:00`, () => TL.P(x, 0).add(V(0, 0, 1.4)), 'tick')),
      ...C.map((c, i) => live(() => t > c.from ? TL.P((c.from + c.to) / 2, 1.0 + (i % 2) * 0.9) : null, () => now() === i ? hue(c.name) : c.name, 'mark')));
    ups.push(s => { t = M.clockU(M.U(s, 'clock')).t; C.forEach((c, i) => spans[i].set(c.from, Math.min(Math.max(t, c.from), c.to))); });
  }

  // ---------- 2.B.4 intonation: そうですか, its pitch falling, then rising on the last beat ----------
  {
    const X = ST.tone, T0 = M.TONE, beat = 1.2;
    const tn = asm('tone', root, { title: "そうですか", sub: "descendente: ya veo; ascendente: ¿de veras?" });
    const T = tiles(tn, T0.mora.map(() => 1), { at: [X, 0, 0], studs: false, unit: beat, pad: 0, gap: 0.12, name: k => `そうですか: ${T0.mora[k]}` });
    T.paint(4, 'red');
    const FALL = [0.9, 0.9, 0.6, 0.35, 0.1], RISE = [0.6, 0.6, 0.5, 0.45, 1.6];
    let p = M.toneU(0);
    labels.push(...T0.mora.map((m, k) => live(() => T.at(k, 0.25), () => ja(m), 'mark')),
      live(() => V(X, -0.2, 2.2), () => p.k ? T0.rise : T0.fall, 'tick'));
    ups.push(s => {
      p = M.toneU(M.U(s, 'tone'));
      const h = p.k ? RISE : FALL, g = smooth(0.05, 0.3, p.v) * (1 - smooth(0.85, 1, p.v));
      T0.mora.forEach((_, k) => T.lift(k, h[k] * g));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
