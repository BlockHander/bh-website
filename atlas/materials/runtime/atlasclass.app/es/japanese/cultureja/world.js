// The figure: language and culture as paper, one scene per idea, spread along +x. The world map with Japan and the
// communities of Japanese descent; three registers as three distances; a flyer as a leaf; two speakers' points as
// columns; loanwords as tiles; the te-form as a board and a chain of tiles; a day's set phrases as posts on a time strip;
// genkō yōshi as a board of squares; ね and よ as a sentence's last tile; an email and a story as sheets and frames; the
// writing rubric as bars. Tiles carry no studs (Japanese marks no gender or number).
// Colour code: red is what the page tests (the register now used, the audience line, the te-form, the rule's square, the
// final particle, the part of the email, the joining word, the task scored); blue is what it answers to (the
// communities abroad, the other speaker, the verb that carries the tense, the reply). Every loop closes on its run.
import * as THREE from 'three';
import { part, box, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, board, register, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod } from '../lang.js';
import * as M from './model.js';

export const ST = { map: 0, reg: 70, promo: 110, views: 150, loan: 190, te: 230, chain: 270, day: 310, genko: 350, ne: 390, email: 430, story: 470, rubric: 520 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const CJK = { unit: 0.5, pad: 0.4, gap: 0.18 };
const len = w => [...w].length;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Japan red, the communities of Japanese descent blue, in the order emigration began ----------
  {
    // the world map 72 units across its 360° of longitude (centred on 10° E), cropped from Peru to Japan, pole to pole but
    // the ice, so the continents stand whole and the map is less of a strip
    const W = 72;
    const land = asm('land', root, { title: "El mundo", sub: "relieve de papel" });
    const map = hexMap(land, 'world', { at: [ST.map, 0, 0], width: W, crop: [-85, 156, -56, 72], graticule: 30 });
    const J = map.layer(asm('japan', root, { title: 'Japan', sub: "donde el japonés es la lengua nacional" }), { pal: 'red', name: 'Japan', where: t => t.country === 'Japan' });
    const A = M.ABROAD.map((a, i) => map.layer(asm(`a${i}`, root, { title: a.name, sub: `la emigración organizada desde Japón empezó en ${a.year}` }), { pal: 'blue', name: a.name, where: a.where }));
    let p = M.mapU(0);
    labels.push(live(() => p.jp > 0.5 ? map.P(134, 33, 0.6).add(V(-1.6, 0, 1.2)) : null, () => ja('日本'), "vec red"),
      ...M.ABROAD.map((a, i) => live(() => p.out[i] > 0.5 ? map.P(a.lon, a.lat, 0.6) : null, () => `${ja(a.ja)} ${a.year}`, "vec blue")));
    ups.push(s => { p = M.mapU(M.U(s, 'map')); J.all(p.jp); A.forEach((l, i) => l.all(p.out[i])); map.flush(); });
  }

  // ---------- 2.A.4 register: three pairs of speakers at three distances, one level lit at a time ----------
  {
    const X = ST.reg;
    const R = M.LEVELS.map((l, i) => {
      const a = asm(`lv${i}`, root, { title: l.name, sub: `a ${l.to}` });
      const r = register(a, { at: [X, 0, -5 + 5 * i], length: 11, a: "Tú", b: l.to }); r.set(l.gap, 1); return r;
    });
    let at = { k: 0, u: 0 }, was = -1;
    const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
    labels.push(...M.LEVELS.map((l, i) => live(() => R[i].at(1, 2.2), () => i === at.k ? hue(ja(l.say)) : ja(l.say), 'mark')),
      ...M.LEVELS.map((l, i) => mark(ja(l.ja), () => R[i].at(0, 0).add(V(-2.6, 0, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'reg', M.LEVELS.length);
      if (was !== at.k) { R.forEach((r, i) => paintAll(r.B, i === at.k ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 1.B.2 the audience: a flyer as a leaf; the line that names its readers red, the line that adds more blue ----------
  {
    const X = ST.promo;
    const fl = asm('flyer', root, { title: M.FLYER.lines[0], sub: "material promocional escrito para Atlas" });
    const F = leaf(fl, M.FLYER.lines.map(len), { pos: [X, 0, 0], width: 6, gap: 0.66, name: "El volante", lineName: i => `Línea ${i + 1}` });
    let p = M.promoU(0), was = '';
    labels.push(live(() => p.aud > 0.5 && p.back < 0.5 ? F.at(M.FLYER.audience) : null, () => 'audience', "vec red"),
      live(() => p.also > 0.5 && p.back < 0.5 ? F.at(M.FLYER.also) : null, () => "también invitados", "vec blue"),
      mark(ja(M.FLYER.lines[0]), () => V(X, F.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.promoU(M.U(s, 'promo'));
      const a = p.aud > 0.5 && p.back < 0.5, b = p.also > 0.5 && p.back < 0.5, st = `${a}|${b}`;
      if (st === was) return; was = st;
      F.mark(M.FLYER.audience, a ? 'red' : 'paper'); F.mark(M.FLYER.also, b ? 'blue' : 'paper');
    });
  }

  // ---------- 1.B.3 two points of view: each speaker's points as a column; a tie where they agree ----------
  {
    const X = ST.views, n = 3;
    const vw = asm('views', root, { title: "Dos puntos de vista", sub: "una conversación sobre el keigo en un trabajo de medio tiempo" });
    const C = columns(vw, n, { at: [X, 0, 0], apart: 8, w: 3.4, h: 0.8, names: (s, i) => `${M.VIEWS[s].who}: ${M.VIEWS[s].points[i]}`, pals: ['paper', 'blue'] });
    let p = M.viewsU(0), was = -1;
    labels.push(...[0, 1].flatMap(s => M.VIEWS[s].points.map((t, i) => live(() => (s ? p.b : p.a) > 0.5 && p.back < 0.5 ? C.at(s, i, s ? 1.4 : -1.4) : null, () => t, s ? "vec blue" : 'mark'))),
      ...[0, 1].map(s => mark(`${ja(M.VIEWS[s].ja)} (${s ? 'B' : 'A'})`, () => C.top(s), 'board')));
    ups.push(s => {
      p = M.viewsU(M.U(s, 'views'));
      C.tie(M.AGREE, p.tie * (1 - p.back));
      const k = p.tie > 0.5 && p.back < 0.5 ? 1 : 0;
      if (was !== k) { [0, 1].forEach(sd => C.paint(sd, M.AGREE, k ? 'red' : sd ? 'blue' : 'paper')); was = k; }
    });
  }

  // ---------- 2.A.2 loanwords: five katakana tiles, each lit in turn with where it came from ----------
  {
    const X = ST.loan;
    const lo = asm('loans', root, { title: "Préstamos", sub: "palabras en katakana y de dónde vinieron" });
    const T = tiles(lo, M.LOANS.map(l => len(l.w)), { at: [X, 0, 0], studs: false, ...CJK, gap: 0.6, name: i => `${M.LOANS[i].w}: ${M.LOANS[i].en}` });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.LOANS.map((l, i) => live(() => T.at(i, 0.25), () => ja(l.w), 'mark')),
      ...M.LOANS.map((l, i) => live(() => i === at.k ? T.at(i, -0.3).add(V(0, 0, 1.4)) : null, () => `${l.from}: ${l.src}`, 'tick')));
    ups.push(s => {
      at = M.turn(s, 'loan', M.LOANS.length);
      M.LOANS.forEach((_, i) => T.lift(i, i === at.k ? 0.5 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { M.LOANS.forEach((_, i) => T.paint(i, i === at.k ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.A.1 the te-form board: rule, dictionary form, te-form; a row lit at a time ----------
  {
    const X = ST.te, n = M.TE.length;
    const bd = asm('teboard', root, { title: "La forma en te", sub: "una regla por terminación" });
    const B = board(bd, n, 3, { at: [X, 0, 0], cw: 3.2, ch: 0.9, name: (r, c) => `${M.TE[r].dict}: ${[M.TE[r].rule, M.TE[r].dict, M.TE[r].te][c]}` });
    let k = 0, was = -1;
    labels.push(...M.TE.flatMap((t, r) => [mark(ja(t.rule), () => B.at(r, 0, 0.35), 'tick'), mark(ja(t.dict), () => B.at(r, 1, 0.35)), mark(ja(t.te), () => B.at(r, 2, 0.35))]),
      mark('ending', () => B.head(0, 0.6), 'tick'), mark('dictionary', () => B.head(1, 0.6), "vec blue"), mark('te-form', () => B.head(2, 0.6), "vec red"));
    ups.push(s => {
      const t = M.turn(s, 'te', n); k = t.k;
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.2 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < n; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === k ? y : 0);
      if (was !== k) { for (let r = 0; r < n; r++) { B.paint(r, 1, r === k ? 'blue' : 'paper'); B.paint(r, 2, r === k ? 'red' : 'paper'); } was = k; }
    });
  }

  // ---------- 2.A.1 a chain: te-forms join the actions; only the last verb carries the tense ----------
  {
    const X = ST.chain;
    const ch = asm('chain', root, { title: "Una cadena de acciones", sub: "朝起きて、顔を洗って、ご飯を食べて、学校に行きました。" });
    const T = tiles(ch, M.CHAIN.map(c => len(c.w)), { at: [X, 0, 0], studs: false, ...CJK, gap: 0.5, name: i => `${M.CHAIN[i].w}: ${M.CHAIN[i].en}` });
    const last = M.CHAIN.length - 1;
    M.CHAIN.forEach((_, i) => T.paint(i, i === last ? 'blue' : 'red'));
    let v = M.chainU(0);
    labels.push(...M.CHAIN.map((c, i) => live(() => v[i] > 0.5 ? T.at(i, 0.25) : null, () => ja(c.w), 'mark')),
      ...M.CHAIN.map((c, i) => live(() => v[i] > 0.5 ? T.at(i, -0.3).add(V(0, 0, 1.4)) : null, () => c.en, i === last ? "vec blue" : 'tick')));
    ups.push(s => { v = M.chainU(M.U(s, 'chain')); M.CHAIN.forEach((_, i) => { show(T.tiles[i].g, v[i]); T.lift(i, 1.2 * (1 - v[i])); }); });
  }

  // ---------- 2.A.3 a day's set phrases: posts rise on a time strip as the hour passes ----------
  {
    const X = ST.day;
    const dy = asm('day', root, { title: "Un día", sub: "las frases hechas de un hogar, de las 6:00 a las 22:00" });
    const TL = timeline(dy, { at: [X, 0, 0], from: 6, to: 22, width: 18, now: false, name: "Un día" });
    const posts = M.DAY.map((d, i) => { const q = TL.point(asm(`d${i}`, root, { title: d.say, sub: d.en }), d.h, { pal: 'red', name: d.say, h: 0.8 + (i % 2) * 1.3 }); q.userData.home = null; return q; });
    const hand = part(dy, box(0.4, 0.12, 1.6, 0.03), { pal: 'dark', name: "La hora", pos: [X, 0.22, 0] }); hand.userData.home = null;
    let d = M.dayU(0);
    labels.push(...[6, 10, 14, 18, 22].map(h => mark(`${h}:00`, () => TL.P(h, 0).add(V(0, 0, 1.4)), 'tick')),
      ...M.DAY.map((x, i) => live(() => d.up[i] > 0.5 ? TL.P(x.h, 1.6 + (i % 2) * 1.3) : null, () => ja(x.say), "vec red")),
      ...M.DAY.map((x, i) => live(() => d.up[i] > 0.5 && x.reply ? TL.P(x.h, 1.6 + (i % 2) * 1.3).add(V(0, 0, 1.0)) : null, () => ja(x.reply), "vec blue")));
    ups.push(s => {
      d = M.dayU(M.U(s, 'day'));
      posts.forEach((q, i) => { q.scale.set(1, Math.max(d.up[i], 1e-3), 1); q.visible = d.up[i] > 0.01; });
      hand.position.x = X + TL.X(d.now);
    });
  }

  // ---------- 2.B.5 genkō yōshi: a sheet of squares, one character each; a rule's square lit at a time ----------
  {
    const X = ST.genko, G = M.GENKO, rows = G.length, cols = G[0].length;
    const gk = asm('genko', root, { title: "Genkō yōshi", sub: "papel de escritura cuadriculado: un carácter por cuadro" });
    const B = board(gk, rows, cols, { at: [X, 0, 0], cw: 1.0, ch: 1.0, gap: 0.1, name: (r, c) => G[r][c] ? `Square: ${G[r][c]}` : "Un cuadro vacío" });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...G.flatMap((row, r) => row.map((ch, c) => mark(ja(ch === '　' ? '' : ch), () => B.at(r, c, 0.3)))),
      live(() => B.at(M.RULES[at.k].at[0], M.RULES[at.k].at[1], 0).add(V(0, 0, -1.4 - 1.2 * M.RULES[at.k].at[0])), () => `${at.k + 1}`, "vec red"));
    ups.push(s => {
      at = M.turn(s, 'genko', M.RULES.length);
      const [r0, c0] = M.RULES[at.k].at, y = 0.3 * smooth(0.05, 0.2, at.u) * (1 - smooth(0.85, 1, at.u));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) B.raise(r, c, r === r0 && c === c0 ? y : 0);
      if (was !== at.k) { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) B.paint(r, c, r === r0 && c === c0 ? 'red' : 'paper'); was = at.k; }
    });
  }

  // ---------- 1.B.3 tone: the sentence's last tile turns from ね to よ ----------
  {
    const X = ST.ne, N = M.NE;
    const ns = asm('ne', root, { title: "ね y よ", sub: "la última sílaba marca el tono" });
    const T = tiles(ns, N[0].words.map(len), { at: [X, 0, 0], studs: false, ...CJK, name: k => k === 4 ? "La partícula final" : N[0].words[k] });
    const last = N[0].words.length - 1;
    T.paint(last, 'red');
    let p = M.neU(0);
    labels.push(...N[0].words.map((_, k) => live(() => T.at(k, 0.25), () => ja(N[p.k].words[k]), 'mark')),
      live(() => V(X, -0.2, 2.2), () => N[p.k].en, 'tick'));
    ups.push(s => { p = M.neU(M.U(s, 'ne')); T.lift(last, 0.6 * Math.sin(Math.PI * smooth(0.0, 0.3, p.v))); });
  }

  // ---------- 2.D.1 the Email Response: five sheets, the part now written slides out ----------
  {
    const X = ST.email, P = M.EMAIL.parts;
    const em = asm('email', root, { title: "Una respuesta a un correo", sub: "saludo, las dos respuestas, una pregunta de vuelta, despedida" });
    const S = stack(em, P.length, { at: [X - 2.4, 0, 0], w: 3.2, d: 2.2, out: 5.6, names: k => `Parte ${k + 1}: ${P[k].name}` });
    let e = M.emailU(0), was = -1;
    labels.push(live(() => S.at(e.k, 0.5), () => P[e.k].name, "vec red"), mark(ja(`件名：Re: ${M.EMAIL.subject}`), () => V(X - 2.4, 1.6, -1.8), 'board'));
    ups.push(s => {
      e = M.emailU(M.U(s, 'email'));
      P.forEach((_, k) => S.set(k, k === e.k ? e.out : 0));
      if (was !== e.k) { P.forEach((_, k) => S.paint(k, k === e.k ? 'red' : 'paper')); was = e.k; }
    });
  }

  // ---------- 2.D.1 the Story Narration: four frames, joined in order by the words that move a story on ----------
  {
    const X = ST.story, n = M.STORY.length, gapx = 5.2, fx = i => X + (i - (n - 1) / 2) * gapx;
    const frames = M.STORY.map((st, i) => {
      const a = asm(`f${i}`, root, { title: `Imagen ${i + 1}`, sub: st.pic });
      const g = group(a, [fx(i), 0, 0]);
      g.base = slab(g, 4.2, 0.16, 3.4, [0, 0.08, 0], { pal: 'paper', name: `Imagen ${i + 1}` });
      pawn(g, { pal: 'blue', name: "Ken", s: 1.6, pos: [-0.6, 0.16, 0.3] });
      if (i >= 2) pawn(g, { pal: 'paper', name: "Yumi", s: 1.6, pos: [0.5, 0.16, 0.3] });
      if (i >= 1) [[-1.4, -1], [0, -1.2], [1.3, -0.9]].forEach(([x, z]) => part(g, box(0.06, 0.5, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "Lluvia", pos: [x, 1.6, z] }));
      if (i >= 2) { part(g, new THREE.ConeGeometry(1.0, 0.4, 16), { pal: 'paper', name: "El paraguas", pos: [0, 1.45, 0.3] }); }
      if (i === 0) part(g, box(0.9, 1.2, 0.2, 0.03), { pal: 'base', name: "La puerta", pos: [1.2, 0.76, -0.8] });
      return g;
    });
    const jo = asm('joins', root, { title: "Las palabras de enlace", sub: "まず・それから・すると・最後に" });
    const R = M.STORY.map((_, i) => rod(jo, { r: 0.07, pal: 'red', name: `Unir ${i + 1}` }));
    let v = M.storyU(0), was = -2;
    labels.push(...M.STORY.map((st, i) => live(() => v[i] > 0.5 ? V(fx(i), 0.2, 2.4) : null, () => ja(st.join), "vec red")),
      ...M.STORY.map((st, i) => mark(`${i + 1}`, () => V(fx(i) - 1.8, 0.3, -1.4), 'tick')));
    ups.push(s => {
      v = M.storyU(M.U(s, 'story'));
      let k = -1; v.forEach((x, i) => { if (x > 0.5) k = i; });
      if (k !== was) { frames.forEach((g, i) => paint(g.base, i === k ? 'red' : 'paper')); was = k; }
      R.forEach((r, i) => { const a = V(fx(i) - 2.1, 0.3, 2.0), b = V(fx(i) - 2.1 + 4.2 * Math.max(v[i], 1e-3), 0.3, 2.0); setRod(r, a, b); r.visible = v[i] > 0.01; });
    });
  }

  // ---------- the writing rubric: each task's rows as bars of points, one task lit at a time ----------
  {
    const X = ST.rubric, W = 1.4, G = 0.5, k = 1.0;
    const A = M.WRITING.tasks.map((t, ti) => asm(`t${ti}`, root, { title: t.name, sub: `${M.POINTS[ti]} puntos, ${M.WRITING.weight}% del examen` }));
    const bars = M.WRITING.tasks.flatMap((t, ti) => t.rows.map(([name, pts], ri) => {
      const a = A[ti];
      const b = part(a, box(W, pts * k, 1.4, 0.04), { pal: 'paper', name: `${t.name}: ${name}, ${pts} puntos`, pos: [X + (ti ? 1 : -1) * 3.6 + (ri - 1) * (W + G), 0.2 + pts * k / 2, 0] });
      return { b, ti, ri, name, pts };
    }));
    slab(asm('rubric', root, { title: "Las rúbricas de escritura", sub: "tres filas cada una, 8 puntos" }), 13, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Las rúbricas" });
    let r = M.rubricU(0), was = -1;
    labels.push(...bars.map(x => mark(`${x.pts}`, () => V(x.b.position.x, 0.2 + x.pts * k + 0.4, 0), 'mark')),
      ...M.WRITING.tasks.map((t, ti) => live(() => V(X + (ti ? 1 : -1) * 3.6, 0.1, 2.0), () => r.k === ti ? hue(t.name) : t.name, 'tick')));
    ups.push(s => {
      r = M.rubricU(M.U(s, 'rubric'));
      if (was !== r.k) { bars.forEach(x => paint(x.b, x.ti === r.k ? 'red' : 'paper')); was = r.k; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
