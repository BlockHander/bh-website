// The figure: contemporary life as paper, one scene per idea, spread along +x. One day in two communities on two time
// strips; a story as a leaf, its unsaid meaning lit; a survey's bars with the trend drawn through them; a race guide as
// sheets dealt out; levers that flip a clause into the subjunctive; two sentences with one subject and with two; plans
// on a time strip and a wish floating above it; one life on a time strip, a finished stretch, a moment and a stretch still running; two people standing near or far;
// a spoken slip and its repair; sources threaded to a speaker; two linked columns of a cultural comparison; and the
// Project Q&A, a question at a time against a 40-second clock.
// Colour code: red is what the page tests (the Paris day, the inference, the trend, the step to read between the lines,
// the subjunctive, the hypothesis, depuis's running stretch, the gap of formality, the slip, the cited source, the comparison's
// ties, the question asked); blue is what it answers to (the other day, the clues, the data, the indicative, the
// plans, the finished stretch, the repair, the other culture, the interlocutor). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { tiles, timeline, switches, register, stack, columns, leaf, pawn, slab, block, place, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { day: 0, infer: 50, chart: 90, guide: 130, doubt: 170, emotion: 210, future: 250, depuis: 290, register: 330, fix: 370, cite: 410, compare: 450, qa: 490 };
const { smooth } = M;
const TAU = 2 * Math.PI;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const len = w => [...String(w)].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: one day in Paris and in a US town; the hour sweeps both strips ----------
  {
    const X = ST.day, span = M.DAY.to - M.DAY.from, W = 20;
    const rows = [['fr', -2.4, 'red', 'paris'], ['us', 2.4, 'blue', 'ustown']].map(([key, z, pal, a]) => {
      const g = asm(a, root, { title: M.MEALS[key].name, sub: "makanan sehari yang khas (waktunya berbeda menurut keluarga)" });
      const T = timeline(g, { at: [X, 0, z], from: 0, to: span, width: W, name: `Sehari ${M.MEALS[key].fr}` });
      const pts = M.MEALS[key].meals.map(([n, h]) => ({ n, h, p: T.point(g, h - M.DAY.from, { pal, name: `${n}, sekitar ${M.clock(h)}` }) }));
      const now = part(g, new THREE.SphereGeometry(0.28, 18, 12), { pal: 'ink', tone: 'hi', name: "Jamnya" }); now.userData.home = null;
      return { key, z, T, pts, now };
    });
    let hour = M.DAY.from;
    labels.push(...rows.flatMap(r => r.pts.map(q => live(() => hour >= q.h ? r.T.P(q.h - M.DAY.from, 1.6) : null, () => q.n, r.key === 'fr' ? "vec red" : "vec blue"))),
      ...rows.map(r => mark(M.MEALS[r.key].fr, () => V(X - W / 2 + 5, 0.1, r.z + 1.3), 'tick')),
      live(() => V(X - 1.2, 0.3, 5.2), () => M.clock(hour), 'board'));
    ups.push(s => {
      hour = M.hourAt(M.U(s, 'day'));
      for (const r of rows) {
        r.now.position.copy(r.T.P(hour - M.DAY.from, 0.45));
        for (const q of r.pts) show(q.p, smooth(q.h - 0.3, q.h + 0.3, hour));
      }
    });
  }

  // ---------- 1.C.3 a story as a leaf: the line that implies, then the clues that support it ----------
  {
    const X = ST.infer;
    const st = asm('story', root, { title: "Sebuah cerita yang ditulis untuk Atlas", sub: "apa yang tidak pernah dikatakannya secara terang-terangan" });
    const Lf = leaf(st, M.STORY.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.66, name: "Cerita", lineName: i => `Kalimat ${i + 1}` });
    const [main, ...rest] = M.STORY.infer;
    let p = M.inferU(0), was = '';
    labels.push(live(() => p.clue > 0.5 && p.back < 0.5 ? Lf.at(main.line) : null, () => "aller simple → elle part", "vec red"),
      ...rest.map(r => live(() => p.more > 0.5 && p.back < 0.5 ? Lf.at(r.line) : null, () => r.line === 4 ? 'silence' : 'thiéboudienne', "vec blue")));
    ups.push(s => {
      p = M.inferU(M.U(s, 'infer'));
      const k = `${p.clue > 0.5 && p.back < 0.5}|${p.more > 0.5 && p.back < 0.5}`;
      if (k === was) return; was = k;
      const [a, b] = k.split('|').map(x => x === 'true');
      Lf.mark(main.line, a ? 'red' : 'paper'); rest.forEach(r => Lf.mark(r.line, b ? 'blue' : 'paper'));
    });
  }

  // ---------- 1.C.2 audio and chart: bars rise by age, then the trend is drawn through them ----------
  {
    const X = ST.chart, rows = M.SPORT.rows, W = 1.8, G = 1.0, k = 0.07;
    const ch = asm('chart', root, { title: M.SPORT.title, sub: M.SPORT.place });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Diagram" });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const bars = rows.map(([name, v]) => { const b = part(ch, box(W, 1, 1.4, 0.04), { pal: 'blue', name: `${name}: ${v}%`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
    const tr = asm('trend', root, { title: "Penutup", sub: "semakin tua mereka, semakin sedikit olahraga yang dilakukan" });
    const line = rod(tr, { r: 0.08, pal: 'red', name: "Tren" });
    const ra = asm('radio', root, { title: "Laporan audio", sub: "seorang reporter dan seorang siswa dari Kota Quebec (ditulis untuk Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "Radio", pos: [X - 8, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "Sang pembicara", pos: [X - 8, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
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

  // ---------- instructional guidance: five steps dealt out; one asks you to read between the lines ----------
  {
    const X = ST.guide, n = M.STEPS.length;
    const gd = asm('steps', root, { title: "Panduan untuk lari santai pertamamu", sub: "instruksi yang ditulis untuk Atlas, dari Dakar" });
    const S = stack(gd, n, { at: [X - 5, 0, 0], w: 3.4, d: 1.0, out: 6, names: k => `Langkah ${k + 1}: ${M.STEPS[k].en}` });
    S.paint(M.STEP_INFER, 'red');
    let g = M.guideU(0);
    labels.push(...M.STEPS.map((st, k) => live(() => g[k] > 0.6 ? S.at(k, 0.2) : null, () => st.fr, k === M.STEP_INFER ? "vec red" : 'mark')));
    ups.push(s => { g = M.guideU(M.U(s, 'guide')); g.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = (k - (n - 1) / 2) * 1.5 * smooth(0.3, 1, v); }); });
  }

  // ---------- the subjunctive after doubt: a lever per trigger; the clause's verb flips with it ----------
  {
    const X = ST.doubt, D = M.DOUBT;
    const sw = asm('levers', root, { title: "Pemicu", sub: "kepastian mempertahankan indikatif; keraguan dan penyangkalan memakai subjonctif" });
    const SW = switches(sw, D.length, { at: [X, 0, -2.6], gap: 3, names: i => D[i].t });
    const cl = asm('clause', root, { title: "Klausanya", sub: `${CL()} …` });
    function CL() { return `${M.CLAUSE.subj} ${M.CLAUSE.ind} / ${M.CLAUSE.sub} ${M.CLAUSE.rest}`; }
    const T = tiles(cl, [Math.max(...D.map(d => len(d.t))), len(M.CLAUSE.subj), 4, len(M.CLAUSE.rest)], { at: [X, 0, 2], studs: false, name: k => ["Pemicunya", "Subjek", "Kata kerja", "Sisanya"][k] });
    let st = M.doubtU(0), was = '';
    const form = () => { const prev = D[(st.k + D.length - 1) % D.length], m = st.flip > 0.5 ? D[st.k].mood : prev.mood; return m; };
    labels.push(live(() => T.at(0, 0.25), () => D[st.k].t, 'mark'), mark(M.CLAUSE.subj, () => T.at(1, 0.25)), mark(M.CLAUSE.rest, () => T.at(3, 0.25)),
      live(() => T.at(2, 0.25), () => form() === 'subj' ? hue(M.CLAUSE.sub) : M.CLAUSE.ind, 'mark'),
      ...D.map((d, i) => mark(d.t, () => SW.at(i, 2.2), 'tick')),
      live(() => V(X, -0.2, 4.4), () => form() === 'subj' ? 'subjunctive' : 'indicative', 'tick'));
    ups.push(s => {
      st = M.doubtU(M.U(s, 'doubt'));
      D.forEach((_, i) => SW.set(i, i === st.k ? st.flip : 0));
      const key = `${st.k}|${form()}`;
      if (key === was) return; was = key;
      D.forEach((d, i) => SW.paint(i, i === st.k ? (d.mood === 'subj' ? 'red' : 'blue') : 'paper'));
      T.paint(2, form() === 'subj' ? 'red' : 'blue');
    });
  }

  // ---------- the subjunctive after emotion: two subjects take que + subjunctive; one takes the infinitive ----------
  {
    const X = ST.emotion, A = M.EMOTION.two.words, B = M.EMOTION.one.words;
    const ta = asm('two', root, { title: "Dua subjek", sub: M.EMOTION.two.en });
    const TA = tiles(ta, A, { at: [X, 0, -1.8], studs: false, name: k => `“${A[k]}”` });
    const tb = asm('one', root, { title: "Satu subjek", sub: M.EMOTION.one.en });
    const TB = tiles(tb, B, { at: [X, 0, 1.8], studs: false, name: k => `“${B[k]}”` });
    TA.paint(2, 'red'); TB.paint(1, 'blue');
    let p = M.emoU(0);
    labels.push(...A.map((w, k) => mark(w, () => TA.at(k, 0.25))), ...B.map((w, k) => mark(w, () => TB.at(k, 0.25))),
      live(() => p.a > 0.5 ? TA.at(2, 1.2) : null, () => "je · tu", "vec red"), live(() => p.b > 0.5 ? TB.at(1, 1.2) : null, () => "je · je", "vec blue"));
    ups.push(s => { p = M.emoU(M.U(s, 'emotion')); TA.lift(2, 0.6 * p.a); TB.lift(1, 0.6 * p.b); });
  }

  // ---------- the future and the conditional: plans land on the time strip; a wish floats above it ----------
  {
    const X = ST.future;
    const tl = asm('strip', root, { title: "Sekarang dan nanti", sub: "kala depan menaruh rencana pada garis waktu" });
    const T = timeline(tl, { at: [X, 0, 0], from: -2, to: 7, width: 16, name: "Waktu" });
    const pl = M.PLANS.map((q, i) => { const a = asm(`plan${i}`, root, { title: q.kind === 'future' ? "Sebuah rencana (kala depan)" : "Sebuah hipotesis (kondisional)", sub: q.en }); return { q, p: T.point(a, q.t, { pal: q.kind === 'future' ? 'blue' : 'red', name: q.fr }) }; });
    let f = M.futU(0);
    const on = i => [f.a, f.b, f.c][i] * (1 - f.back);
    labels.push(...pl.map(({ q, p }, i) => live(() => on(i) > 0.5 ? p.position.clone().add(V(0, 1.6 + (q.kind === 'future' ? 0 : 2), i % 2 ? 1.2 : -1.2)) : null, () => q.fr, q.kind === 'future' ? "vec blue" : "vec red")),
      mark('maintenant', () => T.P(0, 1.3), 'tick'));
    ups.push(s => {
      f = M.futU(M.U(s, 'future'));
      pl.forEach(({ q, p }, i) => { show(p, on(i)); p.position.y = q.kind === 'future' ? 0 : 2 * smooth(0.2, 1, on(i)); });
    });
  }

  // ---------- depuis, pendant, il y a: a finished stretch, a moment, and a stretch still running into now ----------
  {
    const X = ST.depuis, T0 = M.TIMES;
    const tl = asm('life', root, { title: "Satu kehidupan, dalam tahun", sub: "dari sembilan tahun yang lalu sampai sekarang" });
    const T = timeline(tl, { at: [X, 0, 0], from: M.SPAN.from, to: M.SPAN.to, width: 18, name: "Tahun-tahunnya" });
    const pe = asm('pendant', root, { title: "Pendant", sub: "rentang yang sudah berakhir: passé composé" });
    const done = T.span(pe, { pal: 'blue', name: T0[0].fr, y: 0.24 });
    const il = asm('ilya', root, { title: "Il y a", sub: "berapa lama yang lalu sesuatu terjadi" });
    const pin = T.point(il, T0[1].t0, { pal: 'blue', name: T0[1].fr, h: 1.4 });
    const de = asm('depuis', root, { title: "Depuis", sub: "rentang yang masih berjalan: kala kini" });
    const run = T.span(de, { pal: 'red', name: T0[2].fr, y: 0.5 });
    let p = M.depU(0);
    const on = k => [p.a, p.b, p.c][k] * (1 - p.back);
    labels.push(live(() => on(0) > 0.5 ? T.P((T0[0].t0 + T0[0].t1) / 2, 0.9).add(V(0, 0, 1.4)) : null, () => "pendant cinq ans", "vec blue"),
      live(() => on(1) > 0.5 ? T.P(T0[1].t0, 2.6) : null, () => "il y a trois ans", "vec blue"),
      live(() => on(2) > 0.5 ? T.P(-1.5, 1.2).add(V(0, 0, -1.4)) : null, () => "depuis trois ans", "vec red"),
      mark('maintenant', () => T.P(0, 1.3).add(V(0, 0, 1.2)), 'tick'), mark("Dakar", () => T.P(-5.5, 0.2).add(V(0, 0, 1.6)), 'tick'), mark("Lyon", () => T.P(-1.5, 0.2).add(V(0, 0, 1.6)), 'tick'));
    ups.push(s => {
      p = M.depU(M.U(s, 'depuis'));
      done.set(T0[0].t0, lerp(T0[0].t0, T0[0].t1, on(0)));
      show(pin, on(1));
      run.set(T0[2].t0, lerp(T0[2].t0, T0[2].t1, on(2)));
    });
  }

  // ---------- 2.A.4 register: two people, closer or farther apart for each situation ----------
  {
    const X = ST.register, S = M.SITUATIONS;
    const pp = asm('pair', root, { title: "Kamu dan orang lain", sub: "jarak itu adalah register" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Kamu", b: "Orang lain", pa: 'paper', pb: 'blue' });
    let t = { k: 0, u: 0 };
    labels.push(live(() => R.at(1, 3.2), () => S[t.k].who, 'mark'), live(() => V(X, 0.2, 2.6), () => `${S[t.k].fr} · ${S[t.k].form}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'register', S.length);
      const prev = S[(t.k + S.length - 1) % S.length].gap;
      R.set(lerp(prev, S[t.k].gap, smooth(0, 0.25, t.u)), 1);
    });
  }

  // ---------- 2.B.2 a spoken slip stays; "perdón" and the repair follow it ----------
  {
    const X = ST.fix, w = M.FIX.words;
    const fx = asm('utterance', root, { title: "Sebuah kalimat lisan", sub: "sebuah kekeliruan, disadari dan diperbaiki" });
    const T = tiles(fx, w, { at: [X, 0, 0], studs: false, name: k => k === M.FIX.slip ? "Kekeliruannya" : k === M.FIX.repair ? "Perbaikannya" : "Kalimat" });
    T.paint(M.FIX.slip, 'red'); T.paint(M.FIX.repair, 'blue');
    let p = M.fixU(0);
    const vis = k => k === 0 ? 1 : k === M.FIX.slip ? p.slip : k === M.FIX.cue ? p.cue : p.repair;
    labels.push(...w.map((t, k) => live(() => !k || vis(k) * (1 - p.back) > 0.5 ? T.at(k, 0.25) : null, () => t, 'mark')));
    ups.push(s => { p = M.fixU(M.U(s, 'fix')); w.forEach((_, k) => show(T.tiles[k].g, k ? vis(k) * (1 - p.back) : 1)); });
  }

  // ---------- 2.C.5 citing aloud: each source lifts and a thread runs to the speaker ----------
  {
    const X = ST.cite;
    const sr = asm('sources', root, { title: "Sumbermu", sub: "sebuah artikel, sebuah wawancara, sebuah bagan" });
    const S = stack(sr, 3, { at: [X - 4, 0, 0], w: 3.2, d: 2.2, out: 0, names: k => `Source ${k + 1}` });
    const sp = asm('speaker', root, { title: "Kamu, yang sedang presentasi", sub: "menyebut setiap sumber saat kamu memakainya" });
    pawn(sp, { name: "Kamu", s: 2.4, pos: [X + 4, 0, 0] });
    const th = asm('thread', root, { title: "Sebuah kutipan", sub: "selon la source…" });
    const line = rod(th, { r: 0.06, pal: 'red', name: "Sitasi" });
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
    const cm = asm('columns', root, { title: "Sebuah perbandingan budaya", sub: `${M.COMPARE.left} dan ${M.COMPARE.right}` });
    const C = columns(cm, R.length, { at: [X, 0, 0], apart: 8, names: (sd, i) => `${sd ? M.COMPARE.right : M.COMPARE.left}: ${R[i].kind}` });
    let t = M.compareU(0);
    labels.push(...R.map((r, i) => mark(r.kind, () => C.at(0, i), 'tick')),
      live(() => C.top(0), () => "en France", "vec blue"), live(() => C.top(1), () => "dans votre communauté", 'mark'));
    ups.push(s => { t = M.compareU(M.U(s, 'compare')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- the Project Q&A: a question crosses the gap, then 40 seconds run on the clock ----------
  {
    const X = ST.qa;
    const pp = asm('qapeople', root, { title: "Lawan bicara dan kamu", sub: "empat pertanyaan, masing-masing diputar dua kali" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Lawan bicara", b: "Kamu", pa: 'blue', pb: 'paper' });
    R.set(8, 0);
    const qs = asm('qacards', root, { title: "Empat pertanyaan", sub: "belum pernah dilihat sebelumnya" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pertanyaan ${k + 1}` });
    const ck = asm('clock', root, { title: "40 detik", sub: "waktu untuk menjawab tiap pertanyaan" });
    const face = group(ck, [X + 4, 0, 2.8]);
    part(face, cyl(1.1, 0.12, 40), { pal: 'paper', name: "Jam", pos: [0, 0.06, 0] });
    const hand = group(face, [0, 0.16, 0]);
    part(hand, box(0.12, 0.08, 0.95, 0.02), { pal: 'red', name: "Jarum jam", pos: [0, 0, -0.47] });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => 'interlocuteur', "vec blue"), live(() => R.at(1, 3.0), () => 'vous', 'mark'),
      live(() => S.at(q.k, 0.5), () => `question ${q.k + 1}`, "vec red"), live(() => V(X + 4, 0.3, 4.4), () => `${Math.round(M.QA.seconds * q.sweep)} s`, 'tick'));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.ask : 0);
      hand.rotation.y = -TAU * q.sweep;
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
