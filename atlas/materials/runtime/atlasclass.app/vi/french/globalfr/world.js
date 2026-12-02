// The figure: global contexts and the Argumentative Essay as paper, one scene per idea, spread along +x. Six places
// where global questions meet French-speaking communities, pinned on map relief; an audio report as a time line heard
// twice; a tram line's travel times as bars; article claims tied to chart rows; a word lit by its context; si-clauses
// as tiles and a lever; the conditionnel passé as a board; connectors as the tile between two clauses; the essay's
// three sources, its claims tied to their evidence, its five paragraphs as a stack; the rubric as a board; the 55
// minutes as a strip.
// Colour code: red is what the page tests (the place now named, the second hearing, the quartier left out, the unknown
// word, the result clause, the conditional form, the connector, the source or paragraph now in hand, the rubric row,
// planning and revising time); blue is what it answers to (the countries, the first hearing, the new travel time, the
// clues, the condition, the sources, the evidence). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, switches, board, stack, columns, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, report: 60, tram: 100, link: 140, context: 180, real: 220, hypo: 260, past: 300, conn: 340, sources: 380, claims: 420, essay: 460, rubric: 500, timing: 540 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: six places of the French-speaking world and its neighbours, one at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Châu Mỹ, châu Âu và châu Phi", sub: "thế giới Đại Tây Dương dưới dạng phù điêu giấy" });
    const map = hexMap(land, 'atlantic', { at: [X, 0, 0], width: 40, crop: [-100, 45, -12, 58], graticule: 15 });
    const P = M.PLACES.map((p, i) => {
      const a = asm(`p${i}`, root, { title: p.en, sub: p.what });
      const where = p.state ? t => t.state === p.state : t => p.has.includes(t.country);
      return { pin: map.pin(a, ...p.at, { pal: 'red', s: 2.2, name: p.fr }), L: map.layer(a, { pal: 'blue', name: p.where, where }) };
    });
    let at = M.mapAt(0);
    labels.push(...M.PLACES.map((p, i) => live(() => at.k === i && at.on > 0.5 ? map.P(...p.at, 1.2).add(V(0, 0, -0.6)) : null, () => p.fr, "vec red")));
    ups.push(s => {
      at = M.mapAt(M.U(s, 'map'));
      P.forEach((q, i) => { const on = i === at.k ? at.on : 0; q.L.all(on); show(q.pin, 0.4 + 0.6 * on); });
      map.flush();
    });
  }

  // ---------- 1.B.3 an audio report heard twice: two spans along a time strip, notes rising over each ----------
  {
    const X = ST.report;
    const tl = asm('plays', root, { title: "Hai lần nghe", sub: "lần đầu để nắm ý chung, lần thứ hai cho chi tiết và thái độ" });
    const T = timeline(tl, { at: [X, 0, 0], from: 0, to: 2, width: 14, name: "Bản ghi âm, phát hai lần" });
    const s1 = T.span(tl, { pal: 'blue', name: "Lần phát đầu" }), s2 = T.span(tl, { pal: 'red', name: "Lần phát thứ hai" });
    const ra = asm('radio', root, { title: "Bản báo cáo âm thanh", sub: "một ngôi làng ở Sahel và khu vườn của nó (viết riêng cho Atlas)" });
    part(ra, box(1.8, 1.1, 0.9, 0.12), { pal: 'paper', name: "Chiếc radio", pos: [X - 9.4, 0.55, 0] });
    part(ra, cyl(0.32, 0.06, 24), { pal: 'dark', name: "Người nói", pos: [X - 9.4, 0.6, 0.47], rot: [Math.PI / 2, 0, 0] });
    let p = M.reportU(0);
    const notes = M.PASSES.flatMap((ps, j) => ps.notes.map((n, i) => ({ n, j, t: j + (i + 0.5) / ps.notes.length })));
    labels.push(...notes.map(({ n, j, t }, i) => live(() => (j ? p.b : p.a) > t - j && p.back < 0.5 ? T.P(t, 0.9 + 0.6 * (i % 2)) : null, () => n, j ? "vec red" : "vec blue")),
      mark('1', () => T.P(0.5, -0.2).add(V(0, 0, 1.2)), 'tick'), mark('2', () => T.P(1.5, -0.2).add(V(0, 0, 1.2)), 'tick'));
    ups.push(s => {
      p = M.reportU(M.U(s, 'report'));
      const o = 1 - p.back;
      s1.set(0, Math.max(p.a * o, 1e-4)); s2.set(1, 1 + Math.max(p.b * o, 1e-4));
    });
  }

  // ---------- 1.C.1 article and chart: a tram runs its line; travel times before (paper) and after (blue) ----------
  {
    const X = ST.tram, W = 1.3, k = 0.075;
    const ch = asm('times', root, { title: "Số phút đến trung tâm", sub: "trước và sau khi có xe điện (giả định)" });
    slab(ch, 15, 0.2, 3, [X, 0.1, 1.5], { pal: 'base', tone: 'lo', name: "Biểu đồ" });
    const xs = i => X - 5.4 + i * 3.6;
    const bars = M.COMMUTE.map((r, i) => {
      const a = r.tram ? ch : asm('left', root, { title: r.q, sub: "không có ga: gần như không đổi" });
      const mk = (pal, nm) => { const b = part(a, box(W, 1, 1.2, 0.04), { pal, name: nm, ex: [0, 0, 0.6] }); b.userData.home = null; return b; };
      return { b0: mk('paper', `${r.q}, trước: ${r.before} phút`), b1: mk(r.tram ? 'blue' : 'red', `${r.q}, sau: ${r.after} phút`), r };
    });
    const tr = asm('tram', root, { title: "Tuyến xe điện", sub: `${M.STATIONS} nhà ga từ các khu phố phía bắc đến nhà ga xe lửa` });
    const A = V(X - 7.5, 0.3, -9), B = V(X + 7.5, 0.3, -9);
    slab(tr, 16, 0.2, 0.8, [X, 0.1, -9], { pal: 'base', tone: 'lo', name: "Đường ray" });
    const rail = rod(tr, { r: 0.05, pal: 'ink', tone: 'mid', name: "Thanh ray" }); setRod(rail, A, B);
    [0, 1 / 3, 2 / 3, 1].forEach((t, i) => { const q = A.clone().lerp(B, t); part(tr, box(1.0, 0.7, 0.2, 0.04), { pal: 'paper', name: `Một nhà ga`, pos: [q.x, 0.55, -9.9] }); part(tr, cyl(0.06, 1.2, 10), { pal: 'dark', name: "Một nhà ga", pos: [q.x + 0.4, 0.6, -9.9] }); });
    const car = part(tr, box(2.4, 0.8, 0.7, 0.12), { pal: 'red', name: "Một chuyến xe điện" }); car.userData.home = null;
    let p = M.tramU(0);
    labels.push(...M.COMMUTE.map((r, i) => mark(r.q, () => V(xs(i) + 0.7, 0.1, 3.4), 'tick')),
      ...bars.flatMap(({ r }, i) => [live(() => p.before > 0.5 && p.back < 0.5 ? V(xs(i) - 0.75, 0.2 + r.before * k + 0.5, 1.5) : null, () => `${r.before}`, 'mark'),
        live(() => p.after > 0.5 && p.back < 0.5 ? V(xs(i) + 0.75, 0.2 + r.after * k + 0.5, 1.5) : null, () => `${r.after}`, r.tram ? "vec blue" : "vec red")]));
    ups.push(s => {
      const u = M.U(s, 'tram'); p = M.tramU(u);
      const o = 1 - p.back;
      bars.forEach(({ b0, b1, r }, i) => {
        const h0 = Math.max(r.before * k * p.before * o, 1e-3), h1 = Math.max(r.after * k * p.after * o, 1e-3);
        b0.scale.set(1, h0, 1); b0.position.set(xs(i) - 0.75, 0.2 + h0 / 2, 1.5); b0.visible = h0 > 0.01;
        b1.scale.set(1, h1, 1); b1.position.set(xs(i) + 0.75, 0.2 + h1 / 2, 1.5); b1.visible = h1 > 0.01;
      });
      // the tram runs out and back once per run, so the loop closes
      const t = 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
      car.position.copy(A).lerp(B, t).add(V(0, 0.45, 0));
    });
  }

  // ---------- 1.C.2 the article's claims tied to the chart rows that bear them out ----------
  {
    const X = ST.link;
    const lk = asm('ties', root, { title: "Bài báo và biểu đồ, được kết nối", sub: "mỗi luận điểm được đối chiếu với một con số" });
    const C = columns(lk, M.LINKS.length, { at: [X, 0, 0], apart: 9, w: 4.4, names: (s, i) => s ? `Chart: ${M.LINKS[i].row}` : `Article: ${M.LINKS[i].claim}` });
    let t = M.linkU(0);
    labels.push(...M.LINKS.flatMap((l, i) => [mark(l.claim, () => C.at(0, i, 2.5).add(V(0, 0, 0.75)), 'mark'), mark(l.row, () => C.at(1, i, -2.5).add(V(0, 0, 0.75)), 'mark')]),
      mark('article', () => C.top(0), "vec blue"), mark('tableau', () => C.top(1), 'mark'));
    ups.push(s => { t = M.linkU(M.U(s, 'link')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 1.B.5 an unknown word (red) and the clues around it (blue) ----------
  {
    const X = ST.context, W = M.CONTEXT.words;
    const cx = asm('ctx', root, { title: "Một từ trong ngữ cảnh", sub: "các từ xung quanh thu hẹp những nghĩa nó có thể có" });
    const T = tiles(cx, W, { at: [X, 0, 0], studs: false, name: k => k === M.CONTEXT.target ? "Từ lạ" : "Ngữ cảnh của nó" });
    T.paint(M.CONTEXT.target, 'red');
    let p = M.contextU(0), was = '';
    labels.push(...W.map((w, k) => live(() => T.at(k, 0.25), () => w, 'mark')),
      live(() => T.at(M.CONTEXT.target, 1.6), () => p.guess > 0.5 && p.back < 0.5 ? `= ${M.CONTEXT.en}` : '?', "vec red"));
    ups.push(s => {
      p = M.contextU(M.U(s, 'context'));
      const on = [p.c0, p.c1].map(v => v > 0.5 && p.back < 0.5), key = on.join();
      M.CONTEXT.clues.forEach((k, i) => T.lift(k, 0.4 * Math.sin(Math.PI * [p.c0, p.c1][i]) ));
      if (key !== was) { M.CONTEXT.clues.forEach((k, i) => T.paint(k, on[i] ? 'blue' : 'paper')); was = key; }
    });
  }

  // ---------- 2.A.1 a real si-clause: the condition (blue) and what follows from it (red) ----------
  {
    const X = ST.real, W = M.REAL.words;
    const rl = asm('realsi', root, { title: "Một điều kiện có thật", sub: "si + présent → futur: nó có thể xảy ra" });
    const T = tiles(rl, W, { at: [X, 0, 0], studs: false, name: k => k === M.REAL.cond ? "Điều kiện" : k === M.REAL.result ? "Kết quả" : "Câu" });
    T.paint(M.REAL.cond, 'blue'); T.paint(M.REAL.result, 'red');
    const arc = rod(rl, { r: 0.05, pal: 'red', name: "Nếu thế này, thì thế kia" });
    let u = 0;
    labels.push(...W.map((w, k) => mark(w, () => T.at(k, 0.25))), mark(M.REAL.en, () => V(X, -0.2, 2.4), 'tick'));
    ups.push(s => {
      u = M.U(s, 'real');
      const a = smooth(0.08, 0.22, u) * (1 - smooth(0.88, 1, u)), g = smooth(0.25, 0.5, u) * (1 - smooth(0.88, 1, u)), b = smooth(0.5, 0.62, u) * (1 - smooth(0.88, 1, u));
      T.lift(M.REAL.cond, 0.6 * a); T.lift(M.REAL.result, 0.6 * b);
      const A = T.at(M.REAL.cond, 0.6 * a + 0.1), B = T.at(M.REAL.result, 0.6 * b + 0.1);
      setRod(arc, A, A.clone().lerp(B, Math.max(g, 1e-3))); arc.visible = g > 0.01;
    });
  }

  // ---------- 2.A.1 a hypothetical si-clause: a lever flips the sentence from real to hypothetical ----------
  {
    const X = ST.hypo, H = M.HYPO, lens = H[0].words.map((_, k) => Math.max(...H.map(h => [...h.words[k]].length)));
    const hy = asm('hyposi', root, { title: "Một điều kiện giả định", sub: "si + imparfait → conditionnel" });
    const T = tiles(hy, lens, { at: [X + 1.4, 0, 0], studs: false, name: k => k === M.HCOND ? "Điều kiện" : k === M.HRES ? "Kết quả" : "Câu" });
    T.paint(M.HCOND, 'blue'); T.paint(M.HRES, 'red');
    const lv = asm('lever', root, { title: "Có thật hoặc giả định", sub: "là lựa chọn của người nói, không phải của sự việc" });
    const Sw = switches(lv, 1, { at: [X - 9.4, 0, 0], gap: 2.2, names: () => "Có thật hoặc giả định" });
    let p = M.hypoU(0);
    const form = k => (k === M.HCOND ? p.cond : k === M.HRES ? p.res : 1) > 0.5 && p.back < 0.5 ? 1 : 0;
    labels.push(...H[0].words.map((_, k) => live(() => T.at(k, 0.25), () => (k === M.HCOND || k === M.HRES) && form(k) ? hue(H[1].words[k]) : H[form(k)].words[k], 'mark')),
      live(() => V(X, -0.2, 2.4), () => H[form(M.HRES)].en, 'tick'), live(() => Sw.at(0), () => p.cond > 0.5 && p.back < 0.5 ? 'hypothétique' : 'réel', "vec red"));
    ups.push(s => {
      const u = M.U(s, 'hypo'); p = M.hypoU(u);
      Sw.set(0, smooth(0.08, 0.18, u) * (1 - smooth(0.86, 0.96, u)));
      T.lift(M.HCOND, 0.5 * Math.sin(Math.PI * smooth(0.16, 0.36, u))); T.lift(M.HRES, 0.5 * Math.sin(Math.PI * smooth(0.3, 0.5, u)));
    });
  }

  // ---------- 2.A.1 the conditionnel passé: two verbs, a person at a time ----------
  {
    const X = ST.past;
    const bd = asm('conj', root, { title: "Conditionnel passé", sub: "avoir hoặc être ở thức điều kiện, rồi phân từ quá khứ" });
    const B = board(bd, 6, 2, { at: [X, 0, 0], cw: 3.6, ch: 1.0, name: (r, c) => `${M.PERSONS[r]}: ${M.condPast(M.VERBS[c], r)}` });
    let was = -1;
    labels.push(...M.PERSONS.flatMap((_, r) => M.VERBS.map((v, c) => mark(M.condPast(v, r), () => B.at(r, c, 0.35)))),
      ...M.PERSONS.map((p, r) => mark(p, () => B.row(r), 'tick')),
      ...M.VERBS.map((v, c) => mark(`${v.inf} · ${c ? 'être' : 'avoir'}`, () => B.head(c, 0.6), c ? "vec red" : "vec blue")));
    ups.push(s => {
      const t = M.turn(s, 'past', 6), y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.25 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.paint(r, c, r === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.D.2 connectors: the tile between two clauses, and the relation it makes ----------
  {
    const X = ST.conn, C = M.CONN, lens = ['a', 'c', 'b'].map(f => Math.max(...C.map(x => [...x[f]].length)));
    const cn = asm('connector', root, { title: "Một liên từ", sub: "nó nêu hai ý liên hệ với nhau thế nào" });
    const T = tiles(cn, lens, { at: [X, 0, 0], studs: false, name: k => k === 1 ? "Từ nối" : "Một mệnh đề" });
    T.paint(1, 'red');
    let t = { k: 0, u: 0 };
    labels.push(...['a', 'c', 'b'].map((f, k) => live(() => T.at(k, 0.25), () => C[t.k][f], k === 1 ? "vec red" : 'mark')),
      live(() => V(X, -0.2, 2.4), () => C[t.k].rel, 'tick'));
    ups.push(s => { t = M.turn(s, 'conn', C.length); T.lift(1, 0.6 * Math.sin(Math.PI * smooth(0, 0.25, t.u))); });
  }

  // ---------- the essay's three sources, dealt out one by one ----------
  {
    const X = ST.sources;
    const pr = asm('prompt', root, { title: "Đề bài", sub: M.PROMPT });
    slab(pr, 9, 0.16, 2.2, [X, 0.08, -3.4], { pal: 'board', name: "Đề bài" });
    const sr = asm('three', root, { title: "Ba nguồn", sub: "một bản âm thanh, một bài báo, một biểu đồ" });
    const S = stack(sr, 3, { at: [X - 3.2, 0, 1.2], w: 3.2, d: 3.6, out: 3.4, names: k => M.SOURCES[k].fr });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(mark(M.PROMPT, () => V(X - 3.4, 0.4, -3.4), 'board'),
      ...M.SOURCES.map((sc, k) => live(() => S.sheets[k].position.x > 0.5 ? S.at(k, 0.3) : null, () => k === t.k ? hue(sc.fr) : sc.fr, 'mark')));
    ups.push(s => {
      const u = M.U(s, 'sources'), o = 1 - smooth(0.9, 1, u); t = M.turn(s, 'sources', 3);
      for (let k = 0; k < 3; k++) { S.set(k, smooth(0.08 + 0.27 * k, 0.28 + 0.27 * k, u) * o); S.sheets[k].position.z = -1.2 * k * smooth(0.28 + 0.27 * k, 0.33 + 0.27 * k, u) * o; }
      if (was !== t.k) { for (let k = 0; k < 3; k++) S.paint(k, k === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- claims (left) tied to the sources that support them (right) ----------
  {
    const X = ST.claims;
    const cl = asm('claimties', root, { title: "Các luận điểm và bằng chứng của chúng", sub: "mỗi luận điểm gắn với ít nhất một nguồn" });
    const C = columns(cl, M.CLAIMS.length, { at: [X, 0, 0], apart: 10, w: 4.8, pals: ['paper', 'blue'], names: (s, i) => s ? `Evidence: ${M.CLAIMS[i].srcs.join(' + ')}` : `Luận cứ ${i + 1}: ${M.CLAIMS[i].fr}` });
    let u = 0;
    const g = i => smooth(0.06 + 0.26 * i, 0.26 + 0.26 * i, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(...M.CLAIMS.flatMap((c, i) => [mark(c.fr, () => C.at(0, i, 2.7).add(V(0, 0, 0.75)), 'mark'), live(() => C.at(1, i, -2.7).add(V(0, 0, 0.75)), () => c.srcs.map(x => `Source ${x.slice(1)}`).join(' + '), 'mark')]),
      mark('arguments', () => C.top(0), 'mark'), mark('sources', () => C.top(1), "vec blue"));
    ups.push(s => { u = M.U(s, 'claims'); M.CLAIMS.forEach((_, i) => { C.tie(i, g(i)); }); });
  }

  // ---------- the essay as a stack of five paragraphs, laid out in order ----------
  {
    const X = ST.essay;
    const pa = asm('paras', root, { title: "Năm đoạn văn", sub: "mở bài, hai luận điểm, một nhượng bộ, một kết bài" });
    const S = stack(pa, M.PARAS.length, { at: [X - 3, 0, 0], w: 3.4, d: 2.2, out: 6, names: k => M.PARAS[k].name });
    let f = M.essayU(0), was = -1;
    labels.push(...M.PARAS.map((p, k) => live(() => f[k] > 0.5 ? S.at(k, 0.3) : null, () => p.name.toLowerCase(), k === 0 ? "vec red" : 'mark')));
    ups.push(s => {
      f = M.essayU(M.U(s, 'essay'));
      f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = (k - 2) * 2.6 * smooth(0.3, 1, v); S.sheets[k].position.y = S.sheets[k].base * (1 - smooth(0.3, 1, v)) + 0.7 * smooth(0, 0.3, v) * (1 - smooth(0.6, 1, v)); });
      const cur = f.reduce((a, v, k) => v > 0.5 ? k : a, -1);
      if (cur !== was) { S.sheets.forEach((_, k) => S.paint(k, k === cur ? 'red' : 'paper')); was = cur; }
    });
  }

  // ---------- the rubric: five rows, each raised to its points ----------
  {
    const X = ST.rubric, R = M.RUBRIC;
    const rb = asm('rows', root, { title: "Các hướng dẫn chấm điểm", sub: `${M.TOTAL} ý trong năm hàng` });
    const B = board(rb, R.length, 3, { at: [X, 0, 0], cw: 2.2, ch: 1.0, name: (r, c) => c < R[r].pts ? `${R[r].name}: điểm ${c + 1}` : `${R[r].name}: không thêm điểm` });
    R.forEach((r, i) => { for (let c = r.pts; c < 3; c++) { B.paint(i, c, 'base'); B.raise(i, c, -0.16); } });
    let at = M.rubricAt(0), was = -1;
    labels.push(...R.map((r, i) => mark(`${r.row} · ${r.name}`, () => B.row(i), 'tick')), live(() => B.head(1, 0.6), () => `${R[at.k].name}: ${R[at.k].pts}`, "vec red"));
    ups.push(s => {
      at = M.rubricAt(M.U(s, 'rubric'));
      R.forEach((r, i) => { for (let c = 0; c < r.pts; c++) B.raise(i, c, i === at.k ? 0.35 * smooth(c * 0.2, c * 0.2 + 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0); });
      if (was !== at.k) { R.forEach((r, i) => { for (let c = 0; c < r.pts; c++) B.paint(i, c, i === at.k ? 'red' : 'paper'); }); was = at.k; }
    });
  }

  // ---------- the 55 minutes: a strip of spans, and the clock walking along it ----------
  {
    const X = ST.timing;
    const tm = asm('minutes', root, { title: "55 phút", sub: "bộ đếm ngược 6 phút của CED, rồi một kế hoạch gợi ý" });
    const T = timeline(tm, { at: [X, 0, 0], from: 0, to: M.MINUTES, width: 18, name: "55 phút" });
    let t0 = 0;
    const spans = M.PLAN.map(p => { const sp = T.span(tm, { pal: p.pal, name: `${p.name}: ${p.min} phút`, d: 0.9 }); const a = t0; t0 += p.min; sp.set(a + 0.15, t0 - 0.15); return { sp, a, b: t0, p }; });
    const nw = asm('now', root, { title: "Hiện tại", sub: "đồng hồ đang ở đâu" });
    const pin = T.point(nw, 0, { pal: 'red', name: "Chiếc đồng hồ" });
    let m = 0;
    labels.push(...spans.map(({ a, b, p }) => mark(`${p.min}`, () => T.P((a + b) / 2, 0.7), 'mark')), mark('0', () => T.P(0, -0.2).add(V(0, 0, 1.2)), 'tick'), mark(`${M.MINUTES} min`, () => T.P(M.MINUTES, -0.2).add(V(0.6, 0, 1.2)), 'tick'),
      live(() => V(X, -0.2, 2.6), () => { const c = spans.find(x => m >= x.a && m < x.b) ?? spans.at(-1); return c.p.name; }, 'tick'));
    ups.push(s => { m = M.timingAt(M.U(s, 'timing')); pin.position.x = X + T.X(m); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
