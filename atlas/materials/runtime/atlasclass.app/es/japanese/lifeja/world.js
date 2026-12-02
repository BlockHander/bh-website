// The figure: contemporary life as paper, one scene per idea, spread along +x. A student's weekday as a time strip;
// school lunch standing on its perspective; posts of rising certainty; a club survey's bars; a gift's direction between
// two people; ongoing actions and lasting states on a time line; a day's set phrases; school life compared row by row;
// a listener's aizuchi; an ad as a leaf; the Story Narration's four panels; the Email Response as a stack; a writing clock.
// Colour code: red is what the page tests (club time, the perspective, the inference word now, the bar the article
// singles out, the gift's direction, the ている span, the phrase now, the tie between rows, the reply, the line asked
// about, the connector, the reply's part now, the email's minutes); blue is what it answers to (school and cram school,
// the tray, the other bars, the receiver, the event that started a state, the other culture, the speaker, the story's
// minutes). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, V } from '../engine/parts.js';
import { tiles, timeline, register, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import * as M from './model.js';

export const ST = { day: 0, ppp: 40, sure: 80, chart: 120, give: 160, teiru: 200, phrases: 240, compare: 280, aizuchi: 320, promo: 360, story: 400, email: 440, write: 480 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const red = t => `<span lang="ja" style="color:var(--red)">${t}</span>`;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: a weekday from 6:00 to 23:00, its blocks filling as the hour marker runs ----------
  {
    const X = ST.day, D = M.DAY;
    const dy = asm('day', root, { title: "Un día entre semana", sub: "un estudiante de preparatoria (hipotético)" });
    const TL = timeline(dy, { at: [X, 0, 0], from: D.from, to: D.to, width: 20, now: false, name: "El día" });
    const S = M.BLOCKS.map((b, i) => TL.span(asm(`b${i}`, root, { title: `${b.ja} (${b.read})`, sub: `${b.en}: ${M.hm(b.t0)}–${M.hm(b.t1)}` }), { pal: b.pal, name: b.en, y: 0.3, d: 1.0 }));
    const now = part(dy, box(0.14, 1.6, 0.14, 0.02), { pal: 'ink', name: "La hora", pos: [X, 0.8, 0.8] }); now.userData.home = null;
    let h = D.from;
    labels.push(...[6, 9, 12, 15, 18, 21].map(t => mark(`${t}:00`, () => TL.P(t, 0).add(V(0, 0, 1.4)), 'tick')),
      ...M.BLOCKS.map(b => live(() => h > b.t0 + 0.3 ? TL.P((b.t0 + Math.min(h, b.t1)) / 2, 1.0) : null, () => ja(b.ja), b.pal === 'red' ? "vec red" : "vec blue")));
    ups.push(s => {
      h = M.dayU(M.U(s, 'day'));
      M.BLOCKS.forEach((b, i) => S[i].set(b.t0, Math.min(Math.max(h, b.t0), b.t1)));
      now.position.x = X + TL.X(h);
    });
  }

  // ---------- 3.A.1 school lunch: the tray and the serving line stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: "給食: el almuerzo escolar" });
    const tray = group(pr, [X, 0.5, 0]);
    part(tray, box(3.0, 0.12, 2.0, 0.04), { pal: 'paper', name: "La charola", pos: [0, 0.06, 0] });
    [[-0.8, -0.4, 0.42], [0.6, -0.4, 0.42], [-0.8, 0.5, 0.36], [0.6, 0.5, 0.36]].forEach(([x, z, r], i) => part(tray, cyl(r, 0.24, 24), { pal: 'blue', name: ["Arroz", "Sopa", "El plato principal", "Ensalada"][i], pos: [x, 0.24, z] }));
    part(tray, cyl(0.18, 0.6, 16), { pal: 'paper', name: "Leche", pos: [1.25, 0.42, 0.55] });
    const pa = asm('practice', root, { title: "La práctica", sub: "給食当番: los estudiantes sirven a sus compañeros" });
    const folk = [0, 1, 2, 3, 4].map(i => ({ p: pawn(pa, { name: i < 2 ? "Un estudiante de turno de almuerzo" : "Un compañero en la fila", pal: 'paper', s: 1.8, pos: [X - 3 + i * 1.5, 0.5, -2] }), i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 1.6, 0) : null, () => ja('給食'), "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 3.6, 2.2, -2) : null, () => ja('給食当番'), 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => 'perspective', "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(tray, a);
      folk.forEach(f => { const v = smooth(f.i / 5 * 0.7, f.i / 5 * 0.7 + 0.3, b); f.p.position.set(X - 3 + f.i * 1.5, 0.5, lerp(-4.5, -2, v)); show(f.p, v); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.C.3 inference: four posts, less sure to more sure; the one in focus lit red ----------
  {
    const X = ST.sure, n = M.SURE.length;
    const sr = asm('sure', root, { title: "¿Qué tan seguro?", sub: "かもしれない · そうだ · でしょう · はずだ" });
    slab(sr, 3 * n + 1, 0.16, 1.6, [X, 0.08, 0], { pal: 'base', tone: 'lo', name: "De menos seguro a más seguro" });
    const P = M.SURE.map((w, i) => {
      const g = group(sr, [X + (i - (n - 1) / 2) * 3, 0.16, 0]);
      const post = part(g, box(1.2, 1, 1.0, 0.04), { pal: 'paper', name: `${w.ja}: ${w.en}`, pos: [0, 0.5, 0] }); post.userData.home = null;
      return { g, post, w };
    });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...P.map(({ g, w }) => mark(ja(w.ja), () => g.position.clone().add(V(0, w.h * 2 + 0.6, 0)), 'mark')),
      mark("menos seguro", () => V(X - 1.5 * n - 0.4, 0.2, 1.4), 'tick'), mark("más seguro", () => V(X + 1.5 * n + 0.4, 0.2, 1.4), 'tick'));
    ups.push(s => {
      t = M.turn(s, 'sure', n);
      P.forEach(({ post, w }, i) => { const hh = w.h * 2 * (i === t.k ? 1 + 0.15 * M.pulse(t.u) : 1); post.scale.y = hh; post.position.y = hh / 2; });
      if (was !== t.k) { P.forEach(({ post }, i) => paint(post, i === t.k ? 'red' : 'paper')); was = t.k; }
    });
  }

  // ---------- 1.C.2 article and chart: club membership bars; the no-club bar in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.8, G = 1.2, k = 0.1;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: "una encuesta de 3,000 estudiantes (hipotética)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "la fila de la que trata la tercera oración del artículo" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ar = asm('article', root, { title: "El artículo", sub: "cinco oraciones sobre la misma encuesta (escritas para Atlas)" });
    const A = leaf(ar, M.ARTICLE.map(l => [...l].length), { pos: [X - 8, 0, -0.5], width: 3.6, gap: 0.5, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    A.mark(2, 'red');
    let h = M.chartU(0);
    labels.push(...rows.map(([, , v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([j], i) => mark(ja(j), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 2.A.1 giving and receiving: a book crosses between me (blue) and a friend; the arrow shows the way ----------
  {
    const X = ST.give, at = [X - 3.5, X + 3.5];
    const pp = asm('pair', root, { title: "Yo y un amigo", sub: "あげる · くれる · もらう" });
    slab(pp, 11, 0.12, 3, [X, 0.06, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const who = [pawn(pp, { pal: 'blue', name: "Yo (私)", s: 2.2, pos: [at[0], 0.12, 0] }), pawn(pp, { pal: 'paper', name: "Un amigo (友だち)", s: 2.2, pos: [at[1], 0.12, 0] })];
    const bk = asm('book', root, { title: "El libro", sub: "lo que se da" });
    const book = part(bk, box(0.9, 0.2, 0.7, 0.03), { pal: 'paper', name: "El libro", pos: [X, 1.6, 0] }); book.userData.home = null;
    const dir = asm('dir', root, { title: "La dirección", sub: "hacia mí: くれる; lejos de mí: あげる" });
    const A = arrow(dir, 'red', { r: 0.08, head: 0.5, headR: 0.24, name: "La dirección del regalo" });
    let t = { k: 0, u: 0 };
    labels.push(mark(ja('私'), () => V(at[0], 2.6, 0), "vec blue"), mark(ja('友だち'), () => V(at[1], 2.6, 0), 'mark'),
      live(() => V(X, 3.2, 0), () => ja(M.GIVE[t.k].v), "vec red"), live(() => V(X, -0.2, 2.4), () => ja(M.GIVE[t.k].s), 'tick'));
    ups.push(s => {
      t = M.turn(s, 'give', M.GIVE.length);
      const g = M.GIVE[t.k], v = smooth(0.15, 0.75, t.u);
      book.position.set(lerp(at[g.from] + (g.from ? -0.8 : 0.8), at[g.to] + (g.to ? -0.8 : 0.8), v), 1.6 + 0.6 * Math.sin(Math.PI * v), 0);
      const x0 = at[g.from] + (g.from ? -1.2 : 1.2), x1 = at[g.to] + (g.to ? -1.2 : 1.2);
      setArrow(A, V(x0, 0.5, 0.9), V((x1 - x0) * M.pulse(t.u), 0, 0));
    });
  }

  // ---------- 2.A.1 〜ている: a span over now (in progress), or an event in the past and the state since (result) ----------
  {
    const X = ST.teiru;
    const tl = asm('teiru', root, { title: "〜ている", sub: "una acción en curso, o un estado que dura" });
    const TL = timeline(tl, { at: [X, 0, 0], from: -1, to: 1, width: 16, name: "Del pasado al futuro" });
    const span = TL.span(asm('span', root, { title: "El tramo de ている", sub: "cierto ahora" }), { pal: 'red', name: "Lo que describe ている", y: 0.3, d: 0.9 });
    const ev = TL.point(asm('event', root, { title: "El cambio", sub: "el momento en que empezó el estado" }), M.TEIRU[1].ev, { pal: 'blue', name: "El cambio: se casó", h: 0.9 });
    ev.userData.home = null;
    let p = M.teiruU(0);
    labels.push(mark('now', () => TL.P(0, 1.3), 'tick'), mark('past', () => TL.P(-0.95, 0).add(V(0, 0, 1.3)), 'tick'), mark('future', () => TL.P(0.95, 0).add(V(0, 0, 1.3)), 'tick'),
      live(() => V(X, -0.2, 2.4), () => ja(M.TEIRU[p.k].s), 'tick'), live(() => p.v > 0.5 ? TL.P(0.6, 1.2) : null, () => M.TEIRU[p.k].kind, "vec red"));
    ups.push(s => {
      p = M.teiruU(M.U(s, 'teiru'));
      const T = M.TEIRU[p.k], v = p.v;
      span.set(T.t0, lerp(T.t0, T.t1, Math.max(v, 1e-3)));
      ev.visible = p.k === 1 && v > 0.01; ev.scale.setScalar(Math.max(p.k === 1 ? Math.min(1, v * 3) : 0, 1e-3));
    });
  }

  // ---------- 2.A.3 a day's set phrases: posts along the day, one lit at a time ----------
  {
    const X = ST.phrases, D = M.DAY;
    const ph = asm('phrases', root, { title: "Frases a lo largo de un día", sub: M.PHRASES.map(p => p.ja).join(' · ') });
    const TL = timeline(ph, { at: [X, 0, 0], from: D.from, to: D.to, width: 20, now: false, name: "El día" });
    const posts = M.PHRASES.map((p, i) => { const q = TL.point(ph, p.t, { pal: 'paper', name: `${p.ja}: ${p.en}`, h: 0.6 + 0.5 * (i % 2) }); return q; });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...[6, 9, 12, 15, 18, 21].map(h => mark(`${h}:00`, () => TL.P(h, 0).add(V(0, 0, 1.4)), 'tick')),
      ...M.PHRASES.map((p, i) => live(() => TL.P(p.t, 1.6 + 0.5 * (i % 2)), () => i === t.k ? red(p.ja) : ja(p.ja), 'mark')));
    ups.push(s => {
      t = M.turn(s, 'phrases', M.PHRASES.length);
      posts.forEach((q, i) => { q.position.y = i === t.k ? 0.4 * M.pulse(t.u) : 0; });
      if (was !== t.k) { posts.forEach((q, i) => q.children[1] && paint(q.children[1], i === t.k ? 'red' : 'paper')); was = t.k; }
    });
  }

  // ---------- 3.A.2 comparing school life: Japan (red) and many US schools (blue), tied row by row ----------
  {
    const X = ST.compare, n = M.COMPARE.length;
    const cm = asm('compare', root, { title: "La vida escolar comparada", sub: "Japón y muchas escuelas de EE. UU." });
    const C = columns(cm, n, { at: [X, 0, 0], apart: 9, w: 4.2, h: 0.8, names: (s, i) => s ? M.COMPARE[i].b : M.COMPARE[i].ae, pals: ['paper', 'blue'] });
    let u = M.compareU(0), was = '';
    labels.push(...M.COMPARE.map((c, i) => mark(ja(c.a), () => C.at(0, i, -2.1).add(V(0, 0.2, 0.9)), 'mark')),
      ...M.COMPARE.map((c, i) => live(() => u[i] > 0.5 ? C.at(1, i, 0.6) : null, () => c.b, 'tick')),
      mark("Japón", () => C.top(0), "vec red"), mark("muchas escuelas de EE. UU.", () => C.top(1), "vec blue"));
    ups.push(s => {
      u = M.compareU(M.U(s, 'compare'));
      u.forEach((v, i) => C.tie(i, v));
      const st = u.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { u.forEach((v, i) => C.paint(0, i, v > 0.5 ? 'red' : 'paper')); was = st; }
    });
  }

  // ---------- 2.A.3 aizuchi: the speaker talks; the listener's short replies rise one by one ----------
  {
    const X = ST.aizuchi, n = M.AIZUCHI.length;
    const pp = asm('talk', root, { title: "Una conversación", sub: "un hablante y un oyente" });
    const R = register(pp, { at: [X, 0, 0], length: 10, a: "El hablante", b: "El oyente" });
    R.set(6, 0);
    const az = asm('aizuchi', root, { title: "Aizuchi (相づち)", sub: M.AIZUCHI.map(a => a.join(': ')).join(' · ') });
    const T = M.AIZUCHI.map((a, i) => { const m = part(az, box(1.6, 0.36, 0.9, 0.05), { pal: 'red', name: `${a[0]}: ${a[1]}`, pos: [X + 3, 0, 0] }); m.userData.home = null; return m; });
    let t = { k: 0, u: 0 };
    labels.push(live(() => R.at(0, 3.0), () => 'speaker', "vec blue"), live(() => R.at(1, 3.0), () => 'listener', 'mark'),
      ...M.AIZUCHI.map((a, i) => live(() => i === t.k ? T[i].position.clone().add(V(0, 0.6, 0)) : null, () => ja(a[0]), 'mark')));
    ups.push(s => {
      t = M.turn(s, 'aizuchi', n);
      T.forEach((m, i) => { const v = i === t.k ? smooth(0.05, 0.5, t.u) : 0; m.position.set(X + 3 - 1.2 * v, 1.0 + 2.2 * v, 0); show(m, i === t.k ? M.pulse(t.u) : 0); });
    });
  }

  // ---------- 1.C.2 promotional material: an inn's ad as a leaf; the price line red, the condition line blue ----------
  {
    const X = ST.promo;
    const ad = asm('ad', root, { title: M.AD[0], sub: "un anuncio escrito para Atlas" });
    const A = leaf(ad, M.AD.map(l => [...l].length), { pos: [X, 0, 0], width: 6.4, gap: 0.7, name: "El anuncio", lineName: i => `Línea ${i + 1}` });
    let p = M.adU(0), was = '';
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? A.at(3) : null, () => `${M.AD_PRICE.toLocaleString('en-US')} yen`, "vec red"),
      live(() => p.b > 0.5 && p.back < 0.5 ? A.at(4) : null, () => ja('要予約'), "vec blue"),
      mark(ja(M.AD[0]), () => V(X, A.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.adU(M.U(s, 'promo'));
      const a = p.a > 0.5 && p.back < 0.5, b = p.b > 0.5 && p.back < 0.5, st = `${a}|${b}`;
      if (st === was) return; was = st;
      A.mark(3, a ? 'red' : 'paper'); A.mark(4, b ? 'blue' : 'paper');
    });
  }

  // ---------- the Story Narration: four panels in order; each one's connector drops above it ----------
  {
    const X = ST.story, n = M.STORY.panels.length;
    const sp = asm('panels', root, { title: "Cuatro imágenes", sub: "una historia de principio a fin" });
    const px = i => X + (i - (n - 1) / 2) * 4.4;
    M.STORY.panels.forEach((p, i) => part(sp, box(4, 0.16, 3.2, 0.04), { pal: 'paper', name: `Imagen ${i + 1}: ${p.en}`, pos: [px(i), 0.08, 0] }));
    // what each picture holds: a bed and a clock; the girl running; a train; a car
    const hero = pawn(sp, { pal: 'blue', name: "Hana", s: 1.6, pos: [px(0), 0.16, 0] }); hero.userData.home = null;
    part(sp, box(2.2, 0.3, 1.1, 0.05), { pal: 'paper', name: "Una cama", pos: [px(0) - 0.6, 0.31, 0.6] });
    part(sp, cyl(0.4, 0.12, 24), { pal: 'dark', name: "El reloj", pos: [px(0) + 1.2, 0.8, -1], rot: [Math.PI / 2, 0, 0] });
    part(sp, box(3.4, 1.0, 1.0, 0.1), { pal: 'paper', name: "El tren", pos: [px(2) + 0.2, 0.66, -0.9] });
    part(sp, box(2.0, 0.7, 1.1, 0.12), { pal: 'paper', name: "El auto", pos: [px(3) + 0.6, 0.51, -0.6] });
    const dad = pawn(sp, { pal: 'paper', name: "Su padre", s: 1.6, pos: [px(3) - 0.6, 0.16, -0.6] });
    const cn = asm('connectors', root, { title: "Conectores", sub: M.STORY.panels.map(p => p.c).join(' · ') });
    const C = M.STORY.panels.map((p, i) => { const m = part(cn, box(2.0, 0.36, 0.9, 0.05), { pal: 'red', name: p.c, pos: [px(i), 0.4, 2.2] }); m.userData.home = null; return m; });
    let u = M.storyU(0);
    labels.push(...M.STORY.panels.map((p, i) => live(() => u[i] > 0.5 ? C[i].position.clone().add(V(0, 0.5, 0)) : null, () => ja(p.c), 'mark')),
      ...M.STORY.panels.map((p, i) => mark(`${i + 1}`, () => V(px(i) - 1.7, 0.3, -1.3), 'tick')));
    ups.push(s => {
      u = M.storyU(M.U(s, 'story'));
      C.forEach((m, i) => { m.position.y = 0.4 + 2.5 * (1 - u[i]); show(m, Math.min(1, u[i] * 1.5)); });
      // Hana moves picture to picture as the story goes
      const k = Math.max(0, u.reduce((a, v, i) => v > 0.5 ? i : a, 0));
      hero.position.set(px(k) + [0.2, -0.8, -0.8, 0][k], 0.16, [0, 0.4, 0.6, 0.4][k]);
    });
  }

  // ---------- the Email Response: the reply's four parts slid out in order ----------
  {
    const X = ST.email;
    const em = asm('reply', root, { title: "La respuesta", sub: "saludo, dos respuestas, despedida" });
    const S = stack(em, M.REPLY.length, { at: [X - 2.4, 0, 0], w: 3.4, d: 2.4, out: 4.8, names: k => M.REPLY[k].en });
    let u = M.emailU(0), was = -1;
    labels.push(...M.REPLY.map((x, k) => live(() => u[k] > 0.5 ? S.at(k, 0.4) : null, () => ja(x.ja), "vec red")));
    ups.push(s => {
      u = M.emailU(M.U(s, 'email'));
      u.forEach((v, k) => S.set(k, v));
      const k = u.findIndex(v => v > 0.5);
      if (was !== k) { M.REPLY.forEach((_, j) => S.paint(j, j === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- the writing section's 30 minutes: about half for the story (blue), half for the email (red) ----------
  {
    const X = ST.write, W = M.WRITE;
    const ck = asm('clock', root, { title: "Treinta minutos", sub: "las dos tareas de escritura, en un solo bloque" });
    const TL = timeline(ck, { at: [X, 0, 0], from: 0, to: W.minutes, width: 16, now: false, name: "Los treinta minutos" });
    const a = TL.span(asm('st', root, { title: "La Narración de una historia", sub: `unos ${W.story} minutos` }), { pal: 'blue', name: "El cuento" });
    const b = TL.span(asm('em', root, { title: "El Email Response", sub: `unos ${W.email} minutos` }), { pal: 'red', name: "El correo", y: 0.5 });
    const now = part(ck, box(0.14, 1.4, 0.14, 0.02), { pal: 'ink', name: "Ahora", pos: [X, 0.7, 0.6] }); now.userData.home = null;
    let m = 0;
    labels.push(...[0, 5, 10, 15, 20, 25, 30].map(i => mark(`${i}`, () => TL.P(i, 0).add(V(0, 0, 1.3)), 'tick')),
      live(() => m > 1 ? TL.P(Math.min(m, W.story) / 2, 1.0) : null, () => 'story', "vec blue"),
      live(() => m > W.story + 1 ? TL.P(W.story + (m - W.story) / 2, 1.3) : null, () => 'email', "vec red"));
    ups.push(s => {
      m = M.writeU(M.U(s, 'write'));
      a.set(0, Math.min(m, W.story)); b.set(W.story, Math.max(m, W.story));
      now.position.x = X + TL.X(m);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
