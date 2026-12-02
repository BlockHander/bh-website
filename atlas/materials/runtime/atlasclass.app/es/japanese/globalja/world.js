// The figure: global contexts as paper, one scene per idea, spread along +x. Japan in relief with its natural World
// Heritage sites pinned; a furoshiki parcel and the people who reuse it standing on もったいない; a survey's bars; a
// conversation as alternating bars between two students; an article's lines lit part by part; a cited claim as word
// tiles; register as the distance between two people; honorific and humble verbs on a board; a person raised and a
// person lowered; three mountains compared; school in two countries as two columns tied row by row; an opinion as a
// paper stack; four dates on a time strip; the Project Q&A as questions crossing a gap.
// Colour code: red is what the page tests (a site coming in, the perspective, the bar the report ties to 2020, Ken's
// view, the article's problem and view, によると and そうです, the gap of register, the honorific form, the step that
// moves, the tallest peak, the tie of a comparison, the part of the opinion now, the dates, the question asked); blue is
// what it answers to (the parcel, the other bars, Mai's view, the efforts, the source cited, the humble form, the US
// column, the other peaks, the interlocutor). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, board, register, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import * as M from './model.js';

export const ST = { map: 0, ppp: 70, chart: 110, talk: 150, article: 190, cite: 230, reg: 270, keigo: 310, updown: 350, compare: 390, columns: 430, opinion: 470, history: 510, qa: 550 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const CJK = { unit: 0.5, pad: 0.4, gap: 0.18 };
const len = w => [...w].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Japan, its five natural World Heritage sites pinned in the order of inscription ----------
  {
    // as in Chapter 1: the asia map 120 units across its 90° of longitude, shifted so 137° E, 36.6° N is the origin
    const W = 120, k = W / (90 * Math.cos(Math.PI / 6));
    const land = asm('land', root, { title: "Japón", sub: "de Shiretoko a Iriomote, en relieve de papel" });
    const map = hexMap(land, 'asia', { at: [ST.map - (137 - 105) * W / 90, 0, (36.6 - 22.5) * k], width: W, crop: [123, 149, 25, 47], graticule: 5 });
    const pins = M.SITES.map((s, i) => { const g = map.pin(asm(`s${i}`, root, { title: `${s.name} (${s.year})`, sub: `${s.ja}: ${s.what}` }), s.lon, s.lat, { pal: 'red', name: s.name, s: 4 }); g.userData.home = null; return g; });
    let r = M.mapU(0);
    labels.push(...M.SITES.map((s, i) => live(() => r[i] > 0.5 ? pins[i].top().add(V(0, 0.9, 0)) : null, () => `${ja(s.ja)} ${s.year}`, "vec red")));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); pins.forEach((p, i) => show(p, r[i])); });
  }

  // ---------- 3.A.1 もったいない: the furoshiki parcel and the people who reuse it stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: "風呂敷: una tela de envolver, usada una y otra vez" });
    const parcel = group(pr, [X, 0.5, 0]);
    part(parcel, box(1.6, 1.0, 1.6, 0.1), { pal: 'blue', name: "La caja envuelta", pos: [0, 0.5, 0] });
    part(parcel, box(0.5, 0.36, 0.5, 0.12), { pal: 'blue', name: "El nudo", pos: [0, 1.15, 0], rot: [0, Math.PI / 4, 0] });
    const pa = asm('practice', root, { title: "La práctica", sub: "envolver en tela, llevar tu propia bolsa" });
    const spots = [[-2.4, -1.5], [0, -2.2], [2.4, -1.5], [-2.4, 1.5], [2.4, 1.5]];
    const folk = spots.map(([x, z], i) => ({ p: pawn(pa, { name: "Personas que reutilizan", s: 1.8, pos: [X + x, 0.5, z] }), x, z, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.3, 0) : null, () => ja('風呂敷'), "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.4, 1.8, 2.4) : null, () => ja('くり返し使う'), 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => ja('もったいない'), "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(parcel, a);
      folk.forEach(f => { const v = smooth(f.i / 5 * 0.7, f.i / 5 * 0.7 + 0.3, b); f.p.position.set(X + lerp(f.x * 2.2, f.x, v), 0.5, lerp(f.z * 2.4, f.z, v)); show(f.p, v); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.2 audio and chart: the survey's bars; the bag row the report ties to 2020 in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.06;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: "una encuesta a 1,200 adultos (hipotética)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "la fila que el reportaje vincula con el cobro de las bolsas de 2020" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportaje de radio (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 8, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 8, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([, , v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([, en], i) => mark(en, () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 1.B.3 a conversation: each line a bar on its speaker's side, Ken red, Mai blue, one line at a time ----------
  {
    const X = ST.talk;
    const pp = asm('pair', root, { title: "Ken y Mai", sub: "dos amigos, habla simple" });
    const R = register(pp, { at: [X, 0, -4.2], length: 9, a: "Ken", b: "Mai", pa: 'red', pb: 'blue' });
    R.set(5, 0);
    const ln = asm('lines', root, { title: "La conversación", sub: `${M.TALK.length} líneas (escrito para Atlas)` });
    const bars = M.TALK.map((t, i) => { const w = len(t.ja) * 0.14; const m = part(ln, box(w, 0.3, 0.9, 0.04), { pal: t.who ? 'blue' : 'red', name: `Verso ${i + 1}: ${M.SPEAKERS[t.who].en}`, pos: [X + (t.who ? 1 : -1) * (0.4 + w / 2), 0.15, -2.2 + 1.3 * i] }); m.userData.home = null; return m; });
    let t = { k: 0, u: 0 };
    labels.push(live(() => R.at(0, 2.8), () => ja('ケン'), "vec red"), live(() => R.at(1, 2.8), () => ja('まい'), "vec blue"),
      ...M.TALK.map((x, i) => live(() => i === t.k ? V(X + (x.who ? 1 : -1) * 0.4, 1.2, -2.2 + 1.3 * i) : null, () => `${i + 1}`, 'tick')));
    ups.push(s => {
      t = M.turn(s, 'talk', M.TALK.length);
      bars.forEach((b, i) => { b.visible = i <= t.k; b.position.y = 0.15 + (i === t.k ? 0.4 * smooth(0.05, 0.25, t.u) * (1 - smooth(0.85, 1, t.u)) : 0); });
    });
  }

  // ---------- 1.B.4 an article's structure: its lines lit part by part (problem, cause, efforts, view) ----------
  {
    const X = ST.article;
    const ar = asm('article', root, { title: M.ARTICLE.title, sub: "un artículo escrito para Atlas" });
    const A = leaf(ar, M.ARTICLE.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.7, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    let u = M.articleU(0), was = '';
    labels.push(...M.ARTICLE.parts.map((p, i) => live(() => u[i] > 0.5 ? A.at(p.lines[0]) : null, () => p.name, p.pal === 'blue' ? "vec blue" : p.pal === 'red' ? "vec red" : 'mark')),
      mark(ja(M.ARTICLE.title), () => V(X, A.height + 0.5, 0), 'board'));
    ups.push(s => {
      u = M.articleU(M.U(s, 'article'));
      const st = u.map(v => v > 0.5 ? 1 : 0).join('');
      if (st === was) return; was = st;
      M.ARTICLE.parts.forEach((p, i) => p.lines.forEach(l => A.mark(l, u[i] > 0.5 ? p.pal : 'paper')));
    });
  }

  // ---------- 2.C.5 citing: [source][によると、][claim …][そうです。]; the source and the claim change ----------
  {
    const X = ST.cite, C = M.CITE;
    const slot = k => k === 0 ? C.map(c => c.src) : k === 1 ? ['によると、'] : k === 5 ? ['そうです。'] : C.map(c => c.claim[k - 2]);
    const lens = [0, 1, 2, 3, 4, 5].map(k => Math.max(...slot(k).map(len)));
    const ci = asm('cite', root, { title: "Citar una fuente", sub: "〜によると、〜そうです" });
    const T = tiles(ci, lens, { at: [X, 0, 0], studs: false, ...CJK, name: k => ["La fuente", "según", "La afirmación", "La afirmación", "La afirmación", "me dicen (de oídas)"][k] });
    T.paint(0, 'blue'); T.paint(1, 'red'); T.paint(5, 'red');
    let p = M.citeU(0);
    const word = k => k === 0 ? C[p.k].src : k === 1 ? 'によると、' : k === 5 ? 'そうです。' : C[p.k].claim[k - 2];
    labels.push(...[0, 1, 2, 3, 4, 5].map(k => live(() => T.at(k, 0.25), () => ja(word(k)), 'mark')),
      live(() => V(X, -0.2, 2.2), () => `según ${C[p.k].en}, ${C[p.k].cen}`, 'tick'));
    ups.push(s => {
      p = M.citeU(M.U(s, 'cite'));
      const hop = 0.6 * Math.sin(Math.PI * smooth(0, 0.18, p.v));
      [0, 2, 3, 4].forEach(k => T.lift(k, hop));
    });
  }

  // ---------- 2.A.4 register: the same question at three distances ----------
  {
    const X = ST.reg;
    const pp = asm('register', root, { title: "El registro como distancia", sub: "simple, cortés, honorífico" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Tú", b: "El oyente" });
    let r = M.regU(0);
    labels.push(live(() => R.at(0, 2.9), () => ja(M.LEVELS[r.k].ja), 'mark'), live(() => R.at(1, 2.9), () => M.LEVELS[r.k].to, "vec blue"),
      live(() => V(X, 0.5, 1.6), () => M.LEVELS[r.k].name, "vec red"));
    ups.push(s => { r = M.regU(M.U(s, 'reg')); R.set(r.gap, 1); });
  }

  // ---------- 2.A.4 honorific and humble verbs: a board, one verb at a time ----------
  {
    const X = ST.keigo, K = M.KEIGO;
    const bd = asm('keigo', root, { title: "Verbos honoríficos y humildes", sub: "el sonkeigo eleva al otro; el kenjōgo te rebaja a ti" });
    const B = board(bd, K.length, 3, { at: [X, 0, 0], cw: 3.0, ch: 0.9, name: (r, c) => [K[r].v, K[r].son, K[r].ken][c] });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...K.flatMap((v, r) => [v.v, v.son, v.ken].map((w, c) => mark(ja(w), () => B.at(r, c, 0.35)))),
      ...K.map((v, r) => mark(v.en, () => B.row(r), 'tick')),
      mark('plain', () => B.head(0, 0.6), 'mark'), mark('honorific', () => B.head(1, 0.6), "vec red"), mark('humble', () => B.head(2, 0.6), "vec blue"));
    ups.push(s => {
      t = M.turn(s, 'keigo', K.length);
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.25 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < K.length; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < K.length; r++) { B.paint(r, 1, r === t.k ? 'red' : 'paper'); B.paint(r, 2, r === t.k ? 'blue' : 'paper'); } was = t.k; }
    });
  }

  // ---------- 2.A.4 up and down: the teacher's pedestal rises (sonkeigo); then yours sinks (kenjōgo) ----------
  {
    const X = ST.updown;
    const ud = asm('updown', root, { title: "Elevar y rebajar", sub: "el sonkeigo eleva a la otra persona; el kenjōgo te rebaja a ti" });
    slab(ud, 9, 0.16, 4, [X, 0.08, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const ped = [-2, 2].map((x, i) => { const m = part(ud, box(1.6, 1, 1.6, 0.04), { pal: 'paper', name: i ? "La posición del profesor" : "Tu posición", pos: [X + x, 0.66, 0] }); m.userData.home = null; return m; });
    const P = [-2, 2].map((x, i) => { const p = pawn(ud, { name: i ? "El profesor" : "Tú", s: 2.0, pal: i ? 'blue' : 'paper', pos: [X + x, 1.16, 0] }); p.userData.home = null; return p; });
    let d = M.updownU(0), was = -1;
    const H = i => 1 + (i === M.UPDOWN[d.k].who ? M.UPDOWN[d.k].dir * (i ? 1.6 : 0.8) * d.v : 0);
    labels.push(live(() => P[0].position.clone().add(V(0, 2.2, 0)), () => 'you', 'mark'), live(() => P[1].position.clone().add(V(0, 2.2, 0)), () => "el profesor", "vec blue"),
      live(() => V(X, -0.2, 2.8), () => ja(M.UPDOWN[d.k].ja), 'tick'));
    ups.push(s => {
      d = M.updownU(M.U(s, 'updown'));
      ped.forEach((m, i) => { const h = H(i); m.scale.y = h; m.position.y = 0.16 + h / 2; P[i].position.y = 0.16 + h; });
      if (was !== d.k) { ped.forEach((m, i) => paint(m, i === M.UPDOWN[d.k].who ? 'red' : 'paper')); was = d.k; }
    });
  }

  // ---------- 2.A.1 comparison: three peaks rise; 一番 lights the tallest ----------
  {
    const X = ST.compare, k = 0.0014, W = 2.2, G = 1.4;
    const cp = asm('peaks', root, { title: "Las tres montañas más altas de Japón", sub: "alturas de la Autoridad de Información Geoespacial de Japón" });
    slab(cp, 3 * (W + G) + 1, 0.2, 2.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Nivel del mar" });
    const xs = i => X + (i - 1) * (W + G);
    const bars = M.PEAKS.map((p, i) => { const b = part(cp, box(W, 1, 1.6, 0.04), { pal: 'blue', name: `${p.en}: ${p.m.toLocaleString('en-US')} m` }); b.userData.home = null; return b; });
    let h = M.compareU(0), was = null;
    labels.push(...M.PEAKS.map((p, i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + p.m * k + 0.5, 0) : null, () => `${p.m.toLocaleString('en-US')} m`, 'mark')),
      ...M.PEAKS.map((p, i) => mark(ja(p.ja), () => V(xs(i), 0.1, 2.0), 'tick')),
      live(() => was ? V(xs(0), 0.2 + M.PEAKS[0].m * k + 1.4, 0) : null, () => ja('一番高い'), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'compare'); h = M.compareU(u);
      bars.forEach((b, i) => { const y = Math.max(M.PEAKS[i].m * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
      const on = M.lit(u);
      if (on !== was) { paint(bars[0], on ? 'red' : 'blue'); was = on; }
    });
  }

  // ---------- 3.A.2 a cultural comparison: school in Japan and the US, tied row by row ----------
  {
    const X = ST.columns, C = M.COMPARE;
    const co = asm('compare', root, { title: "La escuela en Japón y en EE. UU.", sub: "cuatro puntos de comparación" });
    const K = columns(co, C.length, { at: [X, 0, 0], apart: 9, w: 3.6, names: (s, i) => `${s ? 'US' : "Japón"}: ${C[i].topic}`, pals: ['paper', 'blue'] });
    let u = M.columnsU(0);
    labels.push(...C.map((c, i) => live(() => K.at(0, i, -4.3), () => ja(c.jp), 'mark')), ...C.map((c, i) => live(() => K.at(1, i, 2.4), () => c.us, 'mark')),
      ...C.map((c, i) => live(() => u[i] > 0.9 ? K.at(0, i, 4.7).add(V(0, 0.6, 0)) : null, () => c.same ? 'similar' : 'different', "vec red")),
      mark("Japón", () => K.top(0, 1.0), 'mark'), mark('US', () => K.top(1, 1.0), "vec blue"));
    ups.push(s => { u = M.columnsU(M.U(s, 'columns')); u.forEach((v, i) => K.tie(i, v)); });
  }

  // ---------- 2.D.1 an opinion as four sheets: position, reason, example, conclusion, one out at a time ----------
  {
    const X = ST.opinion;
    const op = asm('opinion', root, { title: "Una opinión organizada", sub: "postura, razón, ejemplo, conclusión" });
    const S = stack(op, M.OPINION.length, { at: [X - 2.2, 0, 0], w: 3.2, d: 2.2, out: 4.4, names: k => M.OPINION[k].en });
    let o = M.opinionU(0), was = -1;
    labels.push(live(() => S.at(o.k, 0.4), () => ja(M.OPINION[o.k].key), "vec red"));
    ups.push(s => {
      o = M.opinionU(M.U(s, 'opinion'));
      M.OPINION.forEach((_, k) => S.set(k, k === o.k ? o.out : 0));
      if (was !== o.k) { M.OPINION.forEach((_, k) => S.paint(k, k === o.k ? 'red' : 'paper')); was = o.k; }
    });
  }

  // ---------- 3.A.3 Japan and the world: four dates rise on a strip ----------
  {
    const X = ST.history, E_ = M.EVENTS;
    const hs = asm('years', root, { title: "Japón y el mundo", sub: `${E_[0].year} a ${E_.at(-1).year}` });
    const TL = timeline(hs, { at: [X, 0, 0], from: 1840, to: 2030, width: 13, now: false, name: "Los años" });
    const posts = E_.map((e, i) => { const q = TL.point(asm(`e${i}`, root, { title: `${e.year}: ${e.ja}`, sub: e.en }), e.year, { pal: 'red', name: e.en, h: 1.0 + 0.5 * (i % 2) }); q.userData.home = null; return q; });
    let u = M.historyU(0);
    labels.push(...[1850, 1900, 1950, 2000].map(y => mark(`${y}`, () => TL.P(y, 0).add(V(0, 0, 1.3)), 'tick')),
      ...E_.map((e, i) => live(() => u[i] > 0.5 ? TL.P(e.year, 2.1 + 0.5 * (i % 2)).add(V(i % 2 ? 1 : -1, 0, 0)) : null, () => `${e.year} ${ja(e.ja)}`, "vec red")));
    ups.push(s => { u = M.historyU(M.U(s, 'history')); posts.forEach((q, i) => { q.scale.set(1, Math.max(u[i], 1e-3), 1); q.visible = u[i] > 0.01; }); });
  }

  // ---------- the Project Q&A: four questions cross from the interlocutor to the student ----------
  {
    const X = ST.qa;
    const pp = asm('people', root, { title: "El interlocutor y tú", sub: "una voz grabada pregunta; respondes en 40 segundos" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "El interlocutor", b: "Tú" });
    R.set(8, 0);
    const qs = asm('questions', root, { title: "Cuatro preguntas", sub: "la pregunta 3 pide la comparación" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pregunta ${k + 1}` });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => 'interlocutor', "vec blue"), live(() => R.at(1, 3.0), () => 'you', 'mark'),
      live(() => S.at(q.k, 0.5), () => `question ${q.k + 1}`, "vec red"));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.out : 0);
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
