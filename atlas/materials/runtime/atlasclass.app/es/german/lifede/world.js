// The figure: contemporary life as paper, one scene per idea, spread along +x. A working day and a Sunday on two time
// strips, the hours the shops may open as bars; a story as a leaf, its unsaid meaning lit; a survey's bars with the
// trend drawn through them; a guide as sheets dealt out; a sentence whose verb slides to the end after weil; the modal
// verbs as a board over a sentence with its infinitive last; a book put into a bag (wohin?) and lying in it (wo?);
// plans on a time strip; two people near or far for each letter; a spoken slip and its repair; sources threaded to a
// speaker; two linked columns of a cultural comparison; and the Project Q&A against a 40-second clock.
// Colour code: red is what the page tests (Sunday, the inference, the trend, the step to read between the lines, the
// verb that moves, the modal, the accusative of motion, werden, the gap of formality, the slip, the cited source, the
// comparison's ties, the question asked); blue is what it answers to (the working day, the clues, the data, the joining
// word, the infinitive, the dative of place, the plans in the present, the repair, the other culture, the interlocutor).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { tiles, reorder, timeline, board, register, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { day: 0, infer: 50, chart: 90, guide: 130, clause: 170, modal: 210, wechsel: 250, future: 290, register: 330, fix: 370, cite: 410, compare: 450, qa: 490 };
const { smooth } = M;
const TAU = 2 * Math.PI;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:#3d63a8">${t}</span>`;   // COLOR.blue, for a left-anchored board label
const len = w => [...String(w)].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: a working day and a Sunday; the hour sweeps both strips, the shops' hours as bars ----------
  {
    const X = ST.day, span = M.DAY.to - M.DAY.from, W = 20;
    const rows = [['work', -2.4, 'blue', 'werktag'], ['sun', 2.4, 'red', 'sonntag']].map(([key, z, pal, a]) => {
      const d = M.DAYS[key], g = asm(a, root, { title: d.name, sub: key === 'sun' ? "las tiendas cierran; una panadería puede abrir unas horas" : "las tiendas pueden abrir de 6:00 a 20:00 (Baviera)" });
      const T = timeline(g, { at: [X, 0, z], from: 0, to: span, width: W, name: d.de, now: false });
      const pts = d.events.map(([n, h]) => ({ n, h, p: T.point(g, h - M.DAY.from, { pal, name: `${n}, alrededor de ${M.clock(h)}` }) }));
      const shop = T.span(g, { pal: key === 'sun' ? 'red' : 'blue', name: `Las tiendas abren ${d.de}`, y: 0.24, d: 0.5 });
      const now = part(g, new THREE.SphereGeometry(0.28, 18, 12), { pal: 'ink', tone: 'hi', name: "La hora" }); now.userData.home = null;
      return { key, z, d, T, pts, shop, now };
    });
    let hour = M.DAY.from;
    labels.push(...rows.flatMap(r => r.pts.map(q => live(() => hour >= q.h ? r.T.P(q.h - M.DAY.from, 1.6) : null, () => q.n, r.key === 'sun' ? "vec red" : "vec blue"))),
      ...rows.map(r => mark(r.d.de, () => V(X - W / 2 + 4, 0.1, r.z + 1.3), 'tick')),
      live(() => V(X - 1.2, 0.3, 5.2), () => M.clock(hour), 'board'));
    ups.push(s => {
      hour = M.hourAt(M.U(s, 'day'));
      for (const r of rows) {
        r.now.position.copy(r.T.P(hour - M.DAY.from, 0.45));
        for (const q of r.pts) show(q.p, smooth(q.h - 0.3, q.h + 0.3, hour));
        const [a, b] = r.d.shops; r.shop.set(a - M.DAY.from, Math.min(Math.max(hour, a), b) - M.DAY.from);
      }
    });
  }

  // ---------- 1.C.3 a story as a leaf: the line that implies, then the clues that support it ----------
  {
    const X = ST.infer;
    const st = asm('story', root, { title: "Un cuento escrito para Atlas", sub: "lo que nunca dice abiertamente" });
    const Lf = leaf(st, M.STORY.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.66, name: "El cuento", lineName: i => `Oración ${i + 1}` });
    const [main, ...rest] = M.STORY.infer;
    let p = M.inferU(0), was = '';
    // the inference sits over the leaf's top edge and the clues start past their lines' ends, so no label covers a line
    labels.push(live(() => p.clue > 0.5 && p.back < 0.5 ? V(X - 4, Lf.height + 0.45, 0.1) : null, () => hue("Display nach unten → Frieden"), 'board'),
      ...rest.map(r => live(() => p.more > 0.5 && p.back < 0.5 ? Lf.at(r.line) : null, () => blue(r.line === 5 ? "er summt" : "der Käse"), 'board')));
    ups.push(s => {
      p = M.inferU(M.U(s, 'infer'));
      const k = `${p.clue > 0.5 && p.back < 0.5}|${p.more > 0.5 && p.back < 0.5}`;
      if (k === was) return; was = k;
      const [a, b] = k.split('|').map(x => x === 'true');
      Lf.mark(main.line, a ? 'red' : 'paper'); rest.forEach(r => Lf.mark(r.line, b ? 'blue' : 'paper'));
    });
  }

  // ---------- 1.C.2 audio and chart: bars rise year by year, then the trend is drawn through them ----------
  {
    const X = ST.chart, rows = M.BIKE.rows, W = 1.8, G = 1.0, k = 0.12;
    const ch = asm('chart', root, { title: M.BIKE.title, sub: M.BIKE.place });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const bars = rows.map(([name, v]) => { const b = part(ch, box(W, 1, 1.4, 0.04), { pal: 'blue', name: `${name}: ${v}%`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
    const tr = asm('trend', root, { title: "La conclusión", sub: "cada año más estudiantes van en bicicleta" });
    const line = rod(tr, { r: 0.08, pal: 'red', name: "La tendencia" });
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportero y una estudiante de Graz (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 7.4, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 7.4, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0), t = 0;
    labels.push(...rows.map(([, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.6, 0) : null, () => `${v}%`, 'mark')),
      ...rows.map(([name], i) => mark(name, () => V(xs(i) + 0.5, 0.1, 1.9), 'tick')));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'chart'); h = M.chartU(u); t = smooth(0.5, 0.7, u) * (1 - smooth(0.9, 0.98, u));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
      A.set(xs(0), 0.2 + rows[0][1] * k + 0.15, 0.8); B.set(lerp(xs(0), xs(rows.length - 1), Math.max(t, 1e-3)), 0.2 + lerp(rows[0][1], rows.at(-1)[1], Math.max(t, 1e-3)) * k + 0.15, 0.8);
      setRod(line, A, B); line.visible = t > 0.01;
    });
  }

  // ---------- 1.C.3 instructional guidance: five steps dealt out; one asks you to read between the lines ----------
  {
    const X = ST.guide, n = M.STEPS.length;
    const gd = asm('steps', root, { title: "El registro de una nueva dirección", sub: "instrucciones escritas para Atlas, sobre las reglas reales" });
    const S = stack(gd, n, { at: [X - 6, 0, 0], w: 3.4, d: 1.0, out: 6, names: k => `Paso ${k + 1}: ${M.STEPS[k].en}` });
    S.paint(M.STEP_INFER, 'red');
    let g = M.guideU(0);
    labels.push(...M.STEPS.map((st, k) => live(() => g[k] > 0.6 ? S.at(k, 0.2) : null, () => k === M.STEP_INFER ? hue(st.de) : st.de, 'board')));   // left-anchored past the sheet's edge
    ups.push(s => { g = M.guideU(M.U(s, 'guide')); g.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = (k - (n - 1) / 2) * 1.5 * smooth(0.3, 1, v); }); });
  }

  // ---------- 2.A.1 denn and weil: after weil the verb slides to the end of its clause ----------
  {
    const X = ST.clause, J = M.JOIN, w = [M.MAIN, Math.max(...J.map(j => len(j.w))), ...M.CLAUSE];
    const cl = asm('clause', root, { title: "Dos cláusulas unidas", sub: "denn mantiene el verbo en segundo lugar; weil lo manda al final" });
    const T = tiles(cl, w.map(x => typeof x === 'number' ? x : len(x)), { at: [X, 0, 0], studs: false, name: k => ["La cláusula principal", "La palabra de unión", "El sujeto", "El verbo", "El resto"][k] });
    const v = 2 + M.VERB;
    T.paint(1, 'blue'); T.paint(v, 'red');
    let t = { k: 0, u: 0 }, p = M.clauseU(0);
    labels.push(live(() => T.at(0, 0.25), () => M.MAIN, 'mark'), live(() => p.join > 0.5 ? T.at(1, 0.25) : null, () => J[t.k].w, "vec blue"),
      ...M.CLAUSE.map((c, i) => live(() => T.at(2 + i, 0.25), () => i === M.VERB ? hue(c) : c, 'mark')),
      live(() => V(X, -0.2, 2.2), () => J[t.k].kind, 'tick'));
    const all = [0, 1, 2, 3, 4], end = [0, 1, 2, 4, 3];
    ups.push(s => {
      t = M.turn(s, 'clause', J.length); p = M.clauseU(t.u);
      reorder(T, all, end, J[t.k].end ? p.slide : 0);
      show(T.tiles[1].g, p.join * (1 - smooth(0.9, 1, t.u)));
    });
  }

  // ---------- 2.A.1 the modal verbs: a board lit a person at a time, over a sentence with its infinitive last ----------
  {
    const X = ST.modal, C = M.MODALS;
    const bd = asm('modals', root, { title: "Können, müssen, dürfen", sub: "presente, las seis personas" });
    const B = board(bd, 6, C.length, { at: [X, 0, -2.4], cw: 2.6, ch: 0.9, name: (r, c) => `${M.PERSONS[r]}: ${C[c].f[r]}` });
    const rs = asm('rule', root, { title: "La regla del domingo", sub: M.RULE.en });
    const R = M.RULE, T = tiles(rs, R.words, { at: [X, 0, 4.6], studs: false, name: k => k === R.modal ? "El verbo modal" : k === R.inf ? "El infinitivo" : "La oración" });
    T.paint(R.modal, 'red'); T.paint(R.inf, 'blue');
    let k = 0, was = -1;
    labels.push(...C.flatMap((m, c) => m.f.map((f, r) => mark(f, () => B.at(r, c, 0.35)))),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')), ...C.map((m, c) => mark(m.v, () => B.head(c, 0.6), "vec red")),
      ...R.words.map((w, i) => mark(w, () => T.at(i, 0.25), i === R.modal ? "vec red" : i === R.inf ? "vec blue" : 'mark')));
    ups.push(s => {
      const t = M.turn(s, 'modal', 6); k = t.k;
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.25 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < C.length; c++) B.raise(r, c, r === k ? y : 0);
      const u = M.U(s, 'modal');
      T.lift(R.modal, 0.4 * Math.sin(Math.PI * smooth(0.1, 0.3, u))); T.lift(R.inf, 0.4 * Math.sin(Math.PI * smooth(0.3, 0.5, u)));
      if (was !== k) { for (let r = 0; r < 6; r++) for (let c = 0; c < C.length; c++) B.paint(r, c, r === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- 2.A.1 two-way prepositions: the book goes into the bag (wohin? accusative), then lies in it (wo? dative) ----------
  {
    const X = ST.wechsel, P = M.PUT;
    const bg = asm('bag', root, { title: "Die Tasche", sub: "el lugar: in die Tasche (hacia dentro), in der Tasche (dentro)" });
    const bx = X + 3, bw = 3.2, bd = 2.2, bh = 1.6;
    part(bg, box(bw, 0.12, bd, 0.03), { pal: 'paper', name: "La bolsa", pos: [bx, 0.06, 0] });
    [[0, -bd / 2, bw, 0.1], [0, bd / 2, bw, 0.1]].forEach(([x, z, w, d]) => part(bg, box(w, bh, d, 0.02), { pal: 'paper', name: "La bolsa", pos: [bx + x, bh / 2, z] }));
    [-bw / 2, bw / 2].forEach(x => part(bg, box(0.1, bh, bd, 0.02), { pal: 'paper', name: "La bolsa", pos: [bx + x, bh / 2, 0] }));
    const bk = asm('book', root, { title: "Das Buch", sub: "en movimiento: acusativo; en reposo: dativo" });
    const book = part(bk, box(1.4, 0.3, 1.0, 0.04), { pal: 'red', name: "El libro" }); book.userData.home = null;
    const se = asm('psentence', root, { title: "La oración", sub: "el artículo responde a wohin? o wo?" });
    const lens = P[0].words.map((_, i) => Math.max(...P.map(q => len(q.words[i]))));
    const T = tiles(se, lens, { at: [X, 0, 4.2], studs: false, name: i => i === M.ART ? "El artículo" : "La oración" });
    let p = M.wechselU(0), was = -1;
    const now = () => p.rest > 0.5 ? 1 : 0;
    labels.push(...P[0].words.map((_, i) => live(() => T.at(i, 0.25), () => i === M.ART ? hue(P[now()].words[i]) : P[now()].words[i], 'mark')),
      live(() => V(bx, 3.4, 0), () => `${P[now()].q} ${P[now()].kase}`, now() ? "vec blue" : "vec red"),
      live(() => V(X, -0.2, 6.2), () => P[now()].en, 'tick'));
    const start = V(X - 5, 0.15, 0), mid = V();
    ups.push(s => {
      p = M.wechselU(M.U(s, 'wechsel'));
      const f = p.fly * (1 - p.back);
      mid.lerpVectors(start, V(bx, 0.27, 0), f); mid.y += 3 * Math.sin(Math.PI * f);
      book.position.copy(mid);
      const n = now();
      if (was !== n) { paint(book, n ? 'blue' : 'red'); T.paint(M.ART, n ? 'blue' : 'red'); was = n; }
    });
  }

  // ---------- 2.A.1 the future: plans in the present land on the strip; a werden sentence further on ----------
  {
    const X = ST.future;
    const tl = asm('strip', root, { title: "Ahora y después", sub: "El alemán suele usar el presente para el futuro" });
    const T = timeline(tl, { at: [X, 0, 0], from: -2, to: 7, width: 16, name: "Tiempo" });
    const pl = M.PLANS.map((q, i) => { const a = asm(`plan${i}`, root, { title: q.kind === 'werden' ? "werden + infinitivo" : "presente + una palabra de tiempo", sub: q.en }); return { q, p: T.point(a, q.t, { pal: q.kind === 'werden' ? 'red' : 'blue', name: q.de, h: q.kind === 'werden' ? 1.4 : 0.6 }) }; });
    let f = M.futU(0);
    const on = i => [f.a, f.b, f.c][i] * (1 - f.back);
    labels.push(...pl.map(({ q, p }, i) => live(() => on(i) > 0.5 ? p.position.clone().add(V(0, [3.4, 2.2, 4.4][i], 0)) : null, () => q.de, q.kind === 'werden' ? "vec red" : "vec blue")),
      mark('jetzt', () => T.P(0, 1.3), 'tick'));
    ups.push(s => { f = M.futU(M.U(s, 'future')); pl.forEach(({ p }, i) => show(p, on(i))); });
  }

  // ---------- 2.A.4 register in writing: two people, closer or farther apart for each letter ----------
  {
    const X = ST.register, S = M.SITUATIONS;
    const pp = asm('pair', root, { title: "Tú y tu lector", sub: "la distancia es el registro" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Tú", b: "Tu lector", pa: 'paper', pb: 'blue' });
    let t = { k: 0, u: 0 };
    labels.push(live(() => R.at(1, 3.2), () => S[t.k].who, 'mark'), live(() => V(X, 0.2, 2.6), () => `${S[t.k].open} … ${S[t.k].close} · ${S[t.k].you}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'register', S.length);
      const prev = S[(t.k + S.length - 1) % S.length].gap;
      R.set(lerp(prev, S[t.k].gap, smooth(0, 0.25, t.u)), 1);
    });
  }

  // ---------- 2.B.2 a spoken slip stays; "Entschuldigung" and the repair follow it ----------
  {
    const X = ST.fix, w = M.FIX.words;
    const fx = asm('utterance', root, { title: "Una oración hablada", sub: "un desliz, notado y reparado" });
    const T = tiles(fx, w, { at: [X, 0, 0], studs: false, name: k => k === M.FIX.slip ? "El desliz" : k === M.FIX.repair ? "La reparación" : "La oración" });
    T.paint(M.FIX.slip, 'red'); T.paint(M.FIX.repair, 'blue');
    let p = M.fixU(0);
    const vis = k => k === 0 ? 1 : k === M.FIX.slip ? p.slip : k === M.FIX.cue ? p.cue : p.repair;
    labels.push(...w.map((t, k) => live(() => !k || vis(k) * (1 - p.back) > 0.5 ? T.at(k, 0.25) : null, () => t, 'mark')));
    ups.push(s => { p = M.fixU(M.U(s, 'fix')); w.forEach((_, k) => show(T.tiles[k].g, k ? vis(k) * (1 - p.back) : 1)); });
  }

  // ---------- 2.C.5 citing aloud: each source lifts and a thread runs to the speaker ----------
  {
    const X = ST.cite;
    const sr = asm('sources', root, { title: "Tus fuentes", sub: "un artículo, una entrevista, un gráfico" });
    const S = stack(sr, 3, { at: [X - 4, 0, 0], w: 3.2, d: 2.2, out: 0, names: k => `Source ${k + 1}` });
    const sp = asm('speaker', root, { title: "Tú, presentando", sub: "nombrar cada fuente al usarla" });
    pawn(sp, { name: "Tú", s: 2.4, pos: [X + 4, 0, 0] });
    const th = asm('thread', root, { title: "Una cita", sub: "laut Quelle 1 …" });
    const line = rod(th, { r: 0.06, pal: 'red', name: "La cita" });
    let c = M.citeU(0), was = -1;
    labels.push(live(() => c.on > 0.4 ? V(X, 3.2, 0) : null, () => M.CITES[c.k][0], "vec red"));
    const A = V(), B = V();
    ups.push(s => {
      c = M.citeU(M.U(s, 'cite'));
      S.sheets.forEach((m, k) => { m.position.set(0, m.base + (k === c.k ? 1.6 * c.on : 0), 0); });
      A.copy(S.sheets[c.k].position).add(V(X - 4 + 1.6, 0, 0)); B.set(lerp(A.x, X + 4, c.on), lerp(A.y, 1.6, c.on), 0);
      setRod(line, A, B); line.visible = c.on > 0.02;
      if (was !== c.k) { S.sheets.forEach((_, k) => S.paint(k, k === c.k ? 'red' : 'paper')); was = c.k; }
    });
  }

  // ---------- 3.A.2 the cultural comparison: two columns, tied row by row ----------
  {
    const X = ST.compare, R = M.COMPARE.rows;
    const cm = asm('columns', root, { title: "Una comparación cultural", sub: `${M.COMPARE.left} y ${M.COMPARE.right}` });
    const C = columns(cm, R.length, { at: [X, 0, 0], apart: 8, names: (sd, i) => `${sd ? M.COMPARE.right : M.COMPARE.left}: ${R[i].kind}` });
    let t = M.compareU(0);
    labels.push(...R.map((r, i) => mark(r.kind, () => C.at(0, i), 'tick')),
      live(() => C.top(0), () => "in Deutschland", "vec blue"), live(() => C.top(1), () => "in deiner Gemeinde", 'mark'));
    ups.push(s => { t = M.compareU(M.U(s, 'compare')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- the Project Q&A: a question crosses the gap, then 40 seconds run on the clock ----------
  {
    const X = ST.qa;
    const pp = asm('qapeople', root, { title: "El interlocutor y tú", sub: "cuatro preguntas, cada una se escucha dos veces" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "El interlocutor", b: "Tú", pa: 'blue', pb: 'paper' });
    R.set(8, 0);
    const qs = asm('qacards', root, { title: "Cuatro preguntas", sub: "nunca vistas de antemano" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pregunta ${k + 1}` });
    const ck = asm('clock', root, { title: "40 segundos", sub: "el tiempo para responder cada pregunta" });
    const face = group(ck, [X + 4, 0, 2.8]);
    part(face, cyl(1.1, 0.12, 40), { pal: 'paper', name: "El reloj", pos: [0, 0.06, 0] });
    const hand = group(face, [0, 0.16, 0]);
    part(hand, box(0.12, 0.08, 0.95, 0.02), { pal: 'red', name: "La manecilla del reloj", pos: [0, 0, -0.47] });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => "Interviewerin", "vec blue"), live(() => R.at(1, 3.0), () => 'du', 'mark'),
      live(() => S.at(q.k, 1.1).add(V(-1.4, 0, 0)), () => `Frage ${q.k + 1}`, "vec red"), live(() => V(X + 4, 0.3, 4.4), () => `${Math.round(M.QA.seconds * q.sweep)} s`, 'tick'));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.ask : 0);
      hand.rotation.y = -TAU * q.sweep;
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
