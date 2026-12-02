// The figure: science and technology as paper, one scene per idea, spread along +x. The four great inventions as
// blocks; a QR code standing on its perspective; words built from parts as tiles; an article as a leaf with its clue
// lines; a chart's rows tied to an article's claims; a trip's hours on a time strip; a conversation's turns between two
// pawns; an ad's audience; paired connectors dropping into a sentence; idioms character by character; register as
// distance; an email's parts dealt out; the free-response section's four tasks as bars.
// Colour code: red is what the page tests (the invention named, the perspective, the word built, the word guessed, the
// tie, the hour the train saves, the speaker, the ad's reader, the connector, the idiom, the formal distance, the
// answers in an email, the task); blue is what it answers to (the parts, the clue, the chart row, the old trip, the
// clauses, the other speaker, the buyer). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { tiles, timeline, register, stack, columns, leaf, pawn, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

export const ST = { four: 0, qr: 50, words: 90, context: 130, link: 170, report: 210, talk: 250, ad: 290, glue: 330, advice: 370, reg: 410, email: 450, exam: 490 };
const { smooth } = M;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
const zh = t => `<span lang="zh-Hans">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the four great inventions, lit one at a time ----------
  {
    const X = ST.four;
    const B = M.FOUR.map((f, i) => { const a = asm(`f${i}`, root, { title: f.en, sub: `${f.zh} ${pinyin(f.py)}` });
      const m = part(a, box(3.2, 1.2, 2.4, 0.08), { pal: 'paper', name: f.en, pos: [X + (i - 1.5) * 4.2, 0.6, 0], ex: [0, 0.8, 0] }); m.userData.home = null; return m; });
    slab(root, 18, 0.2, 4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Los cuatro inventos" });
    let r = M.fourU(0), was = -2;
    labels.push(...M.FOUR.map((f, i) => live(() => V(X + (i - 1.5) * 4.2, 1.6 + r[i] * 0.8, 0), () => zh(f.zh), r[i] > 0.5 ? "vec red" : 'mark')),
      ...M.FOUR.map((f, i) => mark(f.en, () => V(X + (i - 1.5) * 4.2, 0.2, 1.8), 'tick')));
    ups.push(s => { r = M.fourU(M.U(s, 'four')); B.forEach((m, i) => { m.position.y = 0.6 + 0.8 * r[i]; }); const k = M.fourNow(M.U(s, 'four')); if (k !== was) { B.forEach((m, i) => paint(m, i === k ? 'red' : 'paper')); was = k; } });
  }

  // ---------- 3.A.1 a QR code (the product), a phone scanning it (the practice), on the perspective ----------
  {
    const X = ST.qr;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 8, 0.5, 8, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: M.PPP[0].eg });
    const code = group(pr, [X, 0.5, 0]);
    part(code, box(4.4, 0.12, 4.4, 0.03), { pal: 'paper', name: "La tarjeta con código QR", pos: [0, 0.06, 0] });
    M.QR.forEach((on, i) => { if (on) part(code, box(0.42, 0.12, 0.42, 0.02), { pal: 'blue', tone: 'lo', name: "El código QR", pos: [(i % 9 - 4) * 0.46, 0.16, (Math.floor(i / 9) - 4) * 0.46] }); });
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const phone = part(pa, box(1.6, 0.16, 3, 0.12), { pal: 'paper', name: "Un teléfono que escanea el código", pos: [X + 5, 2.4, 0] }); phone.userData.home = null;
    let p = M.qrU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 1.2, -2.8) : null, () => `${zh(M.PPP[0].zh)} · producto`, "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 2.2, 3.2, 0) : null, () => `${zh(M.PPP[1].zh)} · práctica`, 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 4.6, 0.4, 4.4) : null, () => `${zh(M.PPP[2].zh)} · perspectiva`, "vec red"));
    ups.push(s => {
      p = M.qrU(M.U(s, 'qr'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(code, a); show(phone, b); phone.position.set(lerp(X + 6, X, b), 2.4, 0);
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.B.5 building words: two parts (blue) slide together into a word (red) ----------
  {
    const X = ST.words;
    const wd = asm('word', root, { title: "Una palabra a partir de sus partes", sub: "cada carácter conserva un significado" });
    const T = tiles(wd, [3, 3], { at: [X, 0, 0], studs: false, unit: 0.6, pad: 0.6, gap: 0.2, d: 1.6, name: k => `Parte ${k + 1}` });
    let t = { k: 0, u: 0 }, p = M.wordsU(0), was = '';
    const x0 = [T.tiles[0].g.position.x, T.tiles[1].g.position.x];
    labels.push(...[0, 1].map(i => live(() => T.at(i, 0.25), () => zh(M.WORDS[t.k].parts[i][0]), p.join > 0.5 && p.back < 0.5 ? "vec red" : "vec blue")),
      ...[0, 1].map(i => live(() => T.at(i, -0.6).add(V(0, 0, 1.3)), () => M.WORDS[t.k].parts[i][1], 'tick')),
      live(() => p.join > 0.5 && p.back < 0.5 ? V(X, 2.2, 0) : null, () => `${pinyin(M.WORDS[t.k].py)} · ${M.WORDS[t.k].en}`, 'mark'));
    ups.push(s => {
      t = M.turn(s, 'words', M.WORDS.length); p = M.wordsU(t.u);
      const j = p.join * (1 - p.back);
      T.tiles[0].g.position.x = x0[0] - 1.6 * (1 - j); T.tiles[1].g.position.x = x0[1] + 1.6 * (1 - j);
      const st = j > 0.5 ? 'red' : 'blue'; if (st !== was) { T.paint(0, st); T.paint(1, st); was = st; }
    });
  }

  // ---------- 1.B.5 a word in context: the new word lit red, the lines that explain it blue ----------
  {
    const X = ST.context, A = M.ARTICLE;
    const ar = asm('article', root, { title: A.title, sub: "un artículo escrito para Atlas" });
    const L = leaf(ar, A.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 6.4, gap: 0.7, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    let p = M.contextU(0), was = '';
    labels.push(live(() => p.word > 0.5 && p.back < 0.5 ? L.at(A.word) : null, () => zh(A.target), "vec red"),
      live(() => p.clue > 0.5 && p.back < 0.5 ? L.at(A.clue[0]) : null, () => "la pista", "vec blue"),
      mark(zh(A.title), () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.contextU(M.U(s, 'context'));
      const w = p.word > 0.5 && p.back < 0.5, c = p.clue > 0.5 && p.back < 0.5, st = `${w}${c}`;
      if (st === was) return; was = st;
      A.clue.filter(i => i !== A.word).forEach(i => L.mark(i, c ? 'blue' : 'paper')); L.mark(A.word, w ? 'red' : 'paper');
    });
  }

  // ---------- 1.C.1 connecting sources: each claim (right) tied to the chart row that supports it (left) ----------
  {
    const X = ST.link, C = M.LINK.claims;
    const lk = asm('link', root, { title: "Artículo y gráfica", sub: "cada afirmación unida a su fila" });
    const K = columns(lk, C.length, { at: [X, 0, 0], apart: 9, w: 4, names: (s, i) => s ? `Claim: ${C[i][1]}` : `Row: ${M.LINK.rows[C[i][2]][1]}` });
    let r = M.linkU(0);
    labels.push(...C.map((c, i) => mark(`${zh(M.LINK.rows[c[2]][0])} ${M.LINK.rows[c[2]][2]}%`, () => K.at(0, i, -2.2).add(V(0, 0.75, 0)), 'mark')),
      ...C.map((c, i) => live(() => K.at(1, i, 2.2).add(V(0, 0.75, 0)), () => zh(c[0]), r[i] > 0.5 ? "vec red" : 'mark')),
      mark("la gráfica", () => K.top(0), 'tick'), mark("el artículo", () => K.top(1), 'tick'));
    ups.push(s => { r = M.linkU(M.U(s, 'link')); r.forEach((v, i) => K.tie(i, v)); });
  }

  // ---------- an audio report: the old trip (blue, five hours) and the new one (red, one hour) on a time strip ----------
  {
    const X = ST.report;
    const tr = asm('trip', root, { title: "El viaje a la capital provincial", sub: `${M.TRIP.before} horas en autobús antes; ${M.TRIP.after} en tren de alta velocidad ahora` });
    const T = timeline(tr, { at: [X, 0, 0], from: 0, to: 5, width: 15, now: false, name: "Horas" });
    const old = T.span(tr, { pal: 'blue', name: "En autobús: cinco horas", y: 0.24 });
    const fast = asm('train', root, { title: "En tren de alta velocidad", sub: "una hora" });
    const neu = T.span(fast, { pal: 'red', name: "En tren: una hora", y: 0.5 });
    const ra = asm('radio', root, { title: "El reportaje de radio", sub: "una reportera y una persona que viaja a diario (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 9.6, 0.5, 0] });
    let p = M.reportU(0);
    labels.push(...[0, 1, 2, 3, 4, 5].map(h => mark(`${h} h`, () => T.P(h, 0).add(V(0, 0, 1.2)), 'tick')),
      live(() => T.P(M.TRIP.before * p.go * (1 - p.back) / 2, 0.9), () => `${zh('汽车')} · autobús`, "vec blue"),
      live(() => p.go > 0.3 ? T.P(M.TRIP.after / 2, 1.3) : null, () => `${zh('高铁')} · tren`, "vec red"));
    ups.push(s => { p = M.reportU(M.U(s, 'report')); const g = p.go * (1 - p.back); old.set(0, M.TRIP.before * g); neu.set(0, M.TRIP.after * smooth(0.3, 1, g)); });
  }

  // ---------- a conversation: two speakers, the one talking lit red ----------
  {
    const X = ST.talk;
    const pp = asm('speakers', root, { title: "Dos compañeros", sub: "una conversación escrita para Atlas" });
    const R = register(pp, { at: [X, 0, 0], length: 10, a: "Compañero A", b: "Xiaomei", pa: 'paper', pb: 'paper' });
    R.set(5, 0);
    const tk = asm('turns', root, { title: "Los giros", sub: `${M.TALK.length} líneas, de ida y vuelta` });
    const S = stack(tk, M.TALK.length, { at: [X, 0, 2.6], w: 3.6, d: 0.6, out: 0, names: k => `Línea ${k + 1}` });
    let t = M.talkU(0), was = -1;
    labels.push(live(() => R.at(0, 2.6), () => 'A', 'mark'), live(() => R.at(1, 2.6), () => zh('小美'), 'mark'),
      live(() => S.at(t.k, 0.3), () => `line ${t.k + 1}`, "vec red"));
    ups.push(s => {
      t = M.talkU(M.U(s, 'talk'));
      if (t.k === was) return; was = t.k;
      const who = M.TALK[t.k][0] === 'A' ? 0 : 1;
      paintAll(R.A, who === 0 ? 'red' : 'paper'); paintAll(R.B, who === 1 ? 'red' : 'paper');
      for (let i = 0; i < M.TALK.length; i++) { S.paint(i, i === t.k ? 'red' : i < t.k ? 'base' : 'paper'); S.sheets[i].position.x = (M.TALK[i][0] === 'A' ? -1 : 1) * 1.2; }
    });
  }

  // ---------- promotional material: who the ad speaks to (red), and who will use the watch ----------
  {
    const X = ST.ad, A = M.AD;
    const ad = asm('ad', root, { title: A.lines[0], sub: "un anuncio escrito para Atlas" });
    const L = leaf(ad, A.lines.map(l => [...l].length), { pos: [X - 3, 0, 0], width: 6, gap: 0.7, name: "El anuncio", lineName: i => `Línea ${i + 1}` });
    const pe = asm('people', root, { title: "El comprador y el usuario", sub: `${A.buyer}; ${A.user}` });
    const buyer = pawn(pe, { pal: 'paper', name: "El comprador: un hijo adulto", s: 2.2, pos: [X + 3.6, 0, 1] });
    const user = pawn(pe, { pal: 'paper', name: "El usuario: un padre mayor", s: 2.0, pos: [X + 6.4, 0, 1] });
    let p = M.adU(0), was = '';
    labels.push(live(() => p.aud > 0.5 && p.back < 0.5 ? L.at(A.audience) : null, () => "您 · el lector", "vec red"),
      live(() => V(X + 3.6, 2.4, 1), () => 'buyer', p.aud > 0.5 && p.back < 0.5 ? "vec red" : 'mark'), live(() => V(X + 6.4, 2.2, 1), () => 'user', p.user > 0.5 && p.back < 0.5 ? "vec blue" : 'mark'));
    ups.push(s => {
      p = M.adU(M.U(s, 'ad'));
      const a = p.aud > 0.5 && p.back < 0.5, u = p.user > 0.5 && p.back < 0.5, st = `${a}${u}`;
      if (st === was) return; was = st;
      L.mark(A.audience, a ? 'red' : 'paper'); paintAll(buyer, a ? 'red' : 'paper'); paintAll(user, u ? 'blue' : 'paper');
    });
  }

  // ---------- 2.D.2 paired connectors (red) drop into place around two clauses (blue) ----------
  {
    const X = ST.glue, G = M.GLUE;
    const strip = (s, c) => s.startsWith(c) ? s.slice(c.length) : s;
    const lens = [0, 1, 2, 3].map(i => Math.max(...G.map(g => [g.a, strip(g.s[0], g.a), g.b, strip(g.s[1], g.b)][i].length)) * 2.6);
    const gl = asm('glue', root, { title: "Conectores en pares", sub: "uno en cada cláusula, que las mantienen unidas" });
    const T = tiles(gl, lens, { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.25, d: 1.4, name: k => k % 2 ? "Una cláusula" : "Un conector" });
    T.paint(0, 'red'); T.paint(2, 'red'); T.paint(1, 'blue'); T.paint(3, 'blue');
    let p = M.glueU(0);
    const word = (i) => { const g = G[p.k]; return [g.a, strip(g.s[0], g.a), g.b, strip(g.s[1], g.b)][i]; };
    labels.push(...[0, 1, 2, 3].map(i => live(() => T.at(i, 0.25), () => zh(word(i)), i % 2 ? "vec blue" : "vec red")),
      live(() => V(X, -0.2, 2.2), () => `${pinyin(G[p.k].py)} · ${G[p.k].en}`, 'tick'));
    ups.push(s => { p = M.glueU(M.U(s, 'glue')); T.lift(0, 1.6 * (1 - p.m)); T.lift(2, 1.6 * (1 - p.m)); });
  }

  // ---------- 2.A.3 an idiom, character by character ----------
  {
    const X = ST.advice;
    const id = asm('idiom', root, { title: "Una expresión idiomática", sub: "apréndela entera, úsala donde encaje" });
    const T = tiles(id, [1, 1, 1, 1], { at: [X, 0, 0], studs: false, unit: 1, pad: 0.8, gap: 0.2, d: 1.6, name: k => `Carácter ${k + 1}` });
    let p = M.adviceU(0), was = -1;
    const ch = () => [...M.IDIOMS[p.k].zh];
    labels.push(...[0, 1, 2, 3].map(i => live(() => i < ch().length ? T.at(i, 0.25) : null, () => zh(ch()[i]), "vec red")),
      live(() => V(X, -0.2, 2.4), () => `${pinyin(M.IDIOMS[p.k].py)} · ${M.IDIOMS[p.k].lit}: ${M.IDIOMS[p.k].en}`, 'tick'));
    ups.push(s => {
      p = M.adviceU(M.U(s, 'advice'));
      [0, 1, 2, 3].forEach(i => T.lift(i, 0.5 * Math.sin(Math.PI * smooth(i * 0.12, 0.6 + i * 0.12, p.lift))));
      if (was !== p.k) { [0, 1, 2, 3].forEach(i => { show(T.tiles[i].g, i < ch().length ? 1 : 0); T.paint(i, 'red'); }); was = p.k; }
    });
  }

  // ---------- 2.A.4 register: close to a friend, farther from a principal ----------
  {
    const X = ST.reg;
    const rg = asm('register', root, { title: "Registro", sub: "la misma petición, a un amigo y a un director" });
    const R = register(rg, { at: [X, 0, 0], length: 12, a: "Tú", b: "El lector", pa: 'blue' });
    let p = M.regU(0);
    labels.push(live(() => R.at(0, 2.8), () => zh('我'), "vec blue"),
      live(() => R.at(1, 2.8), () => p.gap > 0.5 ? zh('王校长') : zh('小林'), 'mark'),
      live(() => V(X, 0.4, 1.6), () => p.gap > 0.5 ? zh(`${M.REG.formal.hi} ${M.REG.formal.ask}`) : zh(`${M.REG.friend.hi} ${M.REG.friend.ask}`), p.gap > 0.5 ? "vec red" : 'tick'));
    ups.push(s => { p = M.regU(M.U(s, 'reg')); R.set(lerp(3, 9, p.gap), p.gap); });
  }

  // ---------- the Email Response: greeting, two answers (red), closing, dealt out in order ----------
  {
    const X = ST.email, P = M.EMAIL.parts;
    const em = asm('email', root, { title: "Un Email Response", sub: "cuatro partes: saludo, dos respuestas, despedida" });
    const S = stack(em, P.length, { at: [X - 2, 0, 0], w: 4, d: 1.3, out: 0, names: k => P[k][1] });
    P.forEach((q, k) => S.paint(k, q[2]));
    let r = M.emailU(0);
    labels.push(...P.map(([z, en, pal], k) => live(() => r[k] > 0.5 ? S.sheets[k].position.clone().add(V(X - 2, 0.4, 0)) : null, () => zh(z), pal === 'red' ? "vec red" : 'mark')));
    ups.push(s => { r = M.emailU(M.U(s, 'email')); r.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 3.4, v), lerp(m.base, 0.1, v), lerp(0, -2.4 + 1.6 * k, v)); }); });
  }

  // ---------- the free-response section: four tasks as bars, height their share of the score ----------
  {
    const X = ST.exam, F = M.FRQ;
    const fr = asm('frq', root, { title: "Sección I: respuesta libre", sub: "50% de la calificación" });
    slab(fr, 12, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La sección" });
    const bars = F.map((f, i) => { const b = part(fr, box(2, 1, 1.4, 0.04), { pal: i < 2 ? 'blue' : 'paper', name: `${f.q}: ${f.share}%`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
    const xs = i => X + (i - 1.5) * 2.8, k = 0.2;
    let h = M.examU(0);
    labels.push(...F.map((f, i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + f.share * k + 0.5, 0) : null, () => `${f.share}%`, 'mark')),
      ...F.map((f, i) => mark(f.q, () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => { h = M.examU(M.U(s, 'exam')); bars.forEach((b, i) => { const y = Math.max(F[i].share * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; paint(b, i === 3 && h[i] > 0.5 ? 'red' : i < 2 ? 'blue' : 'paper'); }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
