// The figure: art and creativity as paper, one scene per idea, spread along +x. Five places of art and festivals pinned
// on the French-speaking world; a kora and its listeners standing on their perspective; a survey's bars and a museum's
// years; an article, Hugo's poem and a poster as leaves; two sentences joined by qui; transitions on a board; two towers
// compared; register as the gap between two people; sources tied to factors; a presentation as a paper stack; a
// sentence's pitch as rising tiles.
// Colour code: red is what the page tests (a site arriving, the perspective, the bar or year the source singles out, the
// sentence's job, the line that turns the poem, the call to act, the relative pronoun, the comparison, the register's
// gap, the tie, the section now spoken, the syllable that carries the question); blue is what it answers to (the
// product, the other data, the stanzas that build the walk, the sources, the second tower). Every loop closes on its run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, board, register, stack, columns, leaf, pawn, slab, block, place, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, chart: 100, trend: 140, article: 180, poem: 220, poster: 260, rel: 300, trans: 340, comp: 380, reg: 420, research: 460, pres: 500, inton: 540 };
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

// a survey's bars on a base, one per row; returns { xs(i), set(h) } with h[i] in 0..1 per bar
function barChart(parent, keyAsm, X, rows, { W = 1.6, G = 0.9, k = 0.07, key = -1, name } = {}) {
  slab(parent, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name });
  const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
  const bars = rows.map(([n, v], i) => { const b = part(i === key ? keyAsm : parent, box(W, 1, 1.4, 0.04), { pal: i === key ? 'red' : 'blue', name: `${n}: ${v}`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
  return { xs, set: h => bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; }) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: five places of art and festivals, pinned one at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "El mundo francófono", sub: "Europa, África Occidental y América en relieve de papel" });
    const map = hexMap(land, 'atlantic', { at: [X, 0, 0], width: 46, crop: [-80, 10, 6, 52], graticule: 15 });
    const pins = M.SITES.map(s => map.pin(asm(s.key, root, { title: s.name, sub: s.where }), ...s.at, { pal: 'red', s: 4, name: `${s.name}, ${s.where}` }));
    // label offsets so the West African pins don't overlap
    const OFF = { louvre: [-1.6, -1.4], centre: [2.6, 1.4], dakart: [-3.4, -1.2], fespaco: [-1.2, 1.6], jazz: [2.8, -1.4] };
    let r = M.mapU(0);
    labels.push(...M.SITES.map((s, i) => live(() => r[i] > 0.5 ? map.P(...s.at, 1.2).add(V(OFF[s.key][0], 0, OFF[s.key][1])) : null, () => s.name, "vec red")));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); pins.forEach((p, i) => show(p, r[i])); });
  }

  // ---------- 3.A.1 the kora: the product and the practice stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: M.PPP[0].eg });
    const kora = group(pr, [X, 0.5, 0]);
    // the calabash (a flattened sphere), the neck rising through it, the bridge, and strings fanned in two ranks
    const cal = part(kora, new THREE.SphereGeometry(0.9, 28, 18), { pal: 'blue', name: "La calabaza", pos: [0, 0.75, 0] }); cal.scale.set(1, 0.85, 0.75);
    part(kora, cyl(0.07, 3.4, 12), { pal: 'dark', name: "El mango", pos: [0, 2.1, 0] });
    part(kora, box(0.12, 0.7, 0.12, 0.02), { pal: 'paper', name: "El puente", pos: [0, 1.3, 0.7] });
    for (let k = 0; k < 8; k++) { const side = k < 4 ? -1 : 1, j = k % 4; setRod(rod(kora, { r: 0.012, pal: 'ink', tone: 'mid', name: "Una cuerda" }), V(side * (0.03 + 0.05 * j), 1.05 + 0.15 * j, 0.77), V(side * 0.05, 2.7 + 0.18 * j, 0.06)); }
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const spots = [[-3.2, -1.6], [3.2, -1.6], [-3.4, 1.6], [3.4, 1.6], [0, 2.4]];
    const folk = spots.map(([x, z], i) => ({ p: pawn(pa, { name: "En la celebración", s: 2.2, pos: [X + x, 0.5, z] }), x, z, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 4.4, 0) : null, () => "la kora", "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 2.2, 2.4) : null, () => "le griot chante", 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => "la mémoire", "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(kora, a);
      // the listeners gather in, and sway to the music (four beats a run, so the loop closes)
      folk.forEach(f => { const k = smooth(f.i / 5 * 0.7, f.i / 5 * 0.7 + 0.3, b); f.p.position.set(X + f.x * lerp(1.8, 1, k), 0.5 + 0.12 * k * Math.abs(Math.sin(4 * Math.PI * M.U(s, 'ppp') + f.i)), f.z * lerp(1.8, 1, k)); show(f.p, k); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.2 data points: the survey's bars rise beside a radio; flamenco in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    const B = barChart(ch, asm('key', root, { title: rows[M.CHART_KEY][0], sub: "la barra que destaca el informe" }), X, rows, { key: M.CHART_KEY, name: "La gráfica" });
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportaje de radio desde Montreal (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 7.6, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 7.6, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([n, v], i) => live(() => h[i] > 0.5 ? V(B.xs(i), 0.2 + v * 0.07 + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([n], i) => mark(n, () => V(B.xs(i) + 0.4, 0.1, 1.9), 'tick')));
    ups.push(s => { h = M.chartU(M.U(s, 'chart')); B.set(h); });
  }

  // ---------- 1.A.2 a trend: six years of a museum's visitors; the low year in red, a line over the tops ----------
  {
    const X = ST.trend, T = M.TREND, rows = T.years.map((y, i) => [String(y), T.v[i]]), lo = M.lowest();
    const tr = asm('trend', root, { title: T.title, sub: `${T.years[0]}–${T.years.at(-1)}` });
    const B = barChart(tr, asm('low', root, { title: `${T.years[lo]}: ${T.v[lo]} mil`, sub: "el año en que se rompe la tendencia" }), X, rows, { W: 1.3, G: 0.7, k: 0.04, key: lo, name: "La gráfica" });
    const segs = T.v.slice(1).map((_, i) => rod(tr, { r: 0.05, pal: 'ink', name: "La tendencia" }));
    let h = M.trendU(0);
    const top = i => V(B.xs(i), 0.2 + T.v[i] * 0.04 * h[i] + 0.15, 0.75);
    labels.push(...T.years.map((y, i) => mark(String(y), () => V(B.xs(i) + 0.3, 0.1, 1.9), 'tick')),
      ...T.v.map((v, i) => live(() => h[i] > 0.5 ? V(B.xs(i), 0.2 + v * 0.04 + 0.6, 0) : null, () => `${v}`, i === lo ? "vec red" : 'mark')));
    ups.push(s => { h = M.trendU(M.U(s, 'trend')); B.set(h); segs.forEach((r, i) => { const on = Math.min(h[i], h[i + 1]); r.visible = on > 0.95; if (r.visible) setRod(r, top(i), top(i + 1)); }); });
  }

  // ---------- 1.B.4 an article's structure: each sentence lit in turn with its job ----------
  {
    const X = ST.article, A0 = M.ARTICLE;
    const ar = asm('article', root, { title: A0.title, sub: "un artículo escrito para Atlas" });
    const A = leaf(ar, A0.lines.map(l => [...l].length), { pos: [X - 1.5, 0, 0], width: 6.4, gap: 0.7, name: "El artículo", lineName: i => `Oración ${i + 1}: ${A0.roles[i][0]}` });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(mark(A0.title, () => V(X - 1.5, A.height + 0.5, 0), 'board'),
      live(() => A.at(at.k).add(V(0.3, 0, 0)), () => A0.roles[at.k][0], "vec red"));
    ups.push(s => {
      at = M.turn(s, 'article', A0.lines.length);
      if (was !== at.k) { A0.lines.forEach((_, i) => A.mark(i, i === at.k ? 'red' : i < at.k ? 'blue' : 'paper')); was = at.k; }
    });
  }

  // ---------- 1.B.4 a poem's structure: three stanzas, three stages of one walk; the last turns it ----------
  {
    const X = ST.poem, P = M.POEM, idx = (st, l) => st * 5 + l;
    const lens = P.stanzas.flatMap((st, i) => [...st.map(l => [...l].length), ...(i < 2 ? [0] : [])]);
    const pm = asm('poem', root, { title: "« Demain, dès l’aube… »", sub: "Victor Hugo, Les Contemplations (1856)" });
    const L = leaf(pm, lens, { pos: [X - 1.6, 0, 0], width: 5.4, gap: 0.5, name: "El poema", lineName: i => `Estrofa ${Math.floor(i / 5) + 1}` });
    const cl = asm('walk', root, { title: "La caminata", sub: "je partirai, je marcherai… y luego la tumba" });
    const steps = P.stanzas.map((_, i) => block(cl, i === P.turn[0] ? 'red' : 'blue', `Estrofa ${i + 1}: ${P.stage[i]}`));
    let r = M.poemU(0), was = '';
    const y = i => L.at(idx(i, 1)).y, y0 = i => L.at(idx(i, 3)).y - 0.2, y1 = i => L.at(idx(i, 0)).y + 0.2;
    labels.push(...P.stage.map((t, i) => live(() => r[i] > 0.5 ? V(X + 2.4 + 1.2 * (i + 1), y(i), 0.5) : null, () => t, i === P.turn[0] ? "vec red" : "vec blue")));
    ups.push(s => {
      r = M.poemU(M.U(s, 'poem'));
      steps.forEach((b, i) => { const w = 1.2 * (i + 1) * r[i]; place(b, X + 1.6, X + 1.6 + Math.max(w, 1e-3), y0(i), y1(i), 0, 0.5); b.visible = r[i] > 0.01; });
      const st = r.map(v => v > 0.5 ? 1 : 0).join('');
      if (st !== was) { P.stanzas.forEach((lines, i) => lines.forEach((_, l) => L.mark(idx(i, l), r[i] > 0.5 ? (i === P.turn[0] && l === P.turn[1] ? 'red' : 'blue') : 'paper'))); was = st; }
    });
  }

  // ---------- 1.B.4 a poster: the headline, the facts, then the call to act ----------
  {
    const X = ST.poster, P = M.POSTER;
    const po = asm('poster', root, { title: P.lines[0], sub: "material promocional escrito para Atlas" });
    const L = leaf(po, P.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 5, gap: 0.7, name: "El cartel", lineName: i => `Línea ${i + 1}` });
    let p = M.posterU(0), was = '';
    labels.push(live(() => p.call > 0.5 && p.back < 0.5 ? L.at(P.call) : null, () => "l’appel à l’action", "vec red"),
      live(() => p.head > 0.5 && p.back < 0.5 ? L.at(0) : null, () => "le titre", "vec blue"));
    ups.push(s => {
      p = M.posterU(M.U(s, 'poster'));
      const on = v => v > 0.5 && p.back < 0.5, st = `${on(p.head)}${on(p.info)}${on(p.call)}`;
      if (st === was) return; was = st;
      L.mark(0, on(p.head) ? 'blue' : 'paper'); [2, 3, 4].forEach(i => L.mark(i, on(p.info) ? 'blue' : 'paper')); L.mark(P.call, on(p.call) ? 'red' : 'paper');
    });
  }

  // ---------- 2.D.2 two sentences joined: the repeated subject gives way to que ----------
  {
    const X = ST.rel, R = M.REL;
    const jn = asm('joined', root, { title: "Una oración", sub: "una cláusula relativa en lugar de una segunda oración" });
    const J = tiles(jn, R.joined, { at: [X, 0, 1.2], studs: false, name: k => ["El sujeto", "El pronombre relativo", "La cláusula relativa", "El verbo", "El objeto"][k] });
    J.paint(R.rel, 'red'); J.paint(R.clause, 'blue');
    const sb = asm('second', root, { title: "La segunda oración", sub: R.b });
    const B = tiles(sb, R.second, { at: [X, 0, -2.2], studs: false, name: k => k ? "Su predicado" : "El sujeto repetido" });
    B.paint(0, 'red');
    let p = M.relU(0);
    labels.push(...R.joined.map((w, k) => live(() => (k === R.rel ? p.que : k === R.clause ? p.drop : 1) > 0.5 && (k === R.rel || k === R.clause ? p.back < 0.5 : true) ? J.at(k, 0.25) : null, () => w, 'mark')),
      ...R.second.map((w, k) => live(() => p.drop < 0.5 || p.back > 0.5 ? B.at(k, 0.25) : null, () => w, 'mark')));
    ups.push(s => {
      p = M.relU(M.U(s, 'rel'));
      const d = p.drop * (1 - p.back), q = p.que * (1 - p.back);
      show(B.tiles[0].g, 1 - d); B.lift(1, 0); B.tiles[1].g.position.z = 3.4 * d; show(B.tiles[1].g, 1 - smooth(0.7, 1, d));
      show(J.tiles[R.clause].g, smooth(0.6, 1, d)); show(J.tiles[R.rel].g, q);
    });
  }

  // ---------- 2.D.2 transitions on a board, a job at a time ----------
  {
    const X = ST.trans;
    const tb = asm('transitions', root, { title: "Transiciones", sub: "las palabras que unen ideas, agrupadas por función" });
    const B = board(tb, 4, 3, { at: [X, 0, 0], cw: 3.2, ch: 1.1, name: (r, c) => `${M.TRANS[r].job}: ${M.TRANS[r].fr[c]}` });
    let k = 0, was = -1;
    labels.push(...M.TRANS.flatMap((t, r) => t.fr.map((w, c) => mark(w, () => B.at(r, c, 0.35)))), ...M.TRANS.map((t, r) => mark(t.job, () => B.row(r), 'tick')));
    ups.push(s => {
      const t = M.turn(s, 'trans', M.TRANS.length); k = t.k;
      const y = 0.3 * smooth(0.05, 0.25, t.u) * (1 - smooth(0.85, 1, t.u));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.raise(r, c, r === k ? y : 0);
      if (was !== k) { for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.paint(r, c, r === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- comparisons: the cathedral grows and shrinks beside the museum; a red line at the museum's height ----------
  {
    const X = ST.comp, C = M.COMP;
    const tw = asm('towers', root, { title: "Dos edificios", sub: "el museo y la catedral (hipotéticos)" });
    slab(tw, 9, 0.2, 4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La plaza" });
    const L = block(tw, 'paper', "Le musée"), R = block(tw, 'blue', "La cathédrale");
    const cp = asm('compare', root, { title: "La comparación", sub: "plus … que, aussi … que, moins … que" });
    const line = rod(cp, { r: 0.05, pal: 'red', name: "La altura del museo" });
    let at = { k: 0, u: 0 }, hR = C.rights[0];
    labels.push(mark("le musée", () => V(X - 2.2, -0.1, 2.4), 'tick'), mark("la cathédrale", () => V(X + 2.2, -0.1, 2.4), 'tick'),
      live(() => V(X - 4.2, 0.2, 3.4), () => C.sentences[at.k], 'board'));
    ups.push(s => {
      at = M.turn(s, 'comp', C.rights.length);
      const prev = C.rights[(at.k + C.rights.length - 1) % C.rights.length];
      hR = lerp(prev, C.rights[at.k], smooth(0, 0.25, at.u));
      place(L, X - 3.2, X - 1.2, 0.2, 0.2 + C.left, -1, 1); place(R, X + 1.2, X + 3.2, 0.2, 0.2 + hR, -1, 1);
      setRod(line, V(X - 3.4, 0.2 + C.left, 1.1), V(X + 3.4, 0.2 + C.left, 1.1));
    });
  }

  // ---------- 2.A.4 register: the gap opens from a friend to a panel ----------
  {
    const X = ST.reg;
    const rg = asm('register', root, { title: "Registro", sub: "tu para un amigo, vous para un jurado" });
    const R = register(rg, { at: [X, 0, 0], length: 12, a: "Tú", b: "Tu oyente", pa: 'paper', pb: 'blue' });
    let f = 0;
    labels.push(live(() => R.at(0, 2.8), () => 'moi', 'mark'), live(() => R.at(1, 2.8), () => f > 0.5 ? "le jury" : "un ami", "vec blue"),
      live(() => V(X - 5, 0.2, 2.4), () => M.REG[f > 0.5 ? 1 : 0].fr, 'board'));
    ups.push(s => { f = M.regU(M.U(s, 'reg')).far; R.set(lerp(M.REG[0].gap, M.REG[1].gap, f)); });
  }

  // ---------- 2.C.2 research: sources tied to the factors they support ----------
  {
    const X = ST.research, Rs = M.RESEARCH;
    const rs = asm('sources', root, { title: "Fuentes y factores", sub: Rs.topic });
    const C = columns(rs, 3, { at: [X, 0, 0], apart: 8, w: 3.6, names: (s, i) => s ? `Factor: ${Rs.factors[i]}` : Rs.sources[i] });
    let t = M.researchU(0);
    labels.push(...Rs.sources.map((n, i) => mark(n, () => C.at(0, i, -0.2), 'axis')), ...Rs.factors.map((n, i) => mark(n, () => C.at(1, i), 'board')),
      mark("les sources", () => C.top(0), "vec blue"), mark("les facteurs", () => C.top(1), 'mark'));
    ups.push(s => { t = M.researchU(M.U(s, 'research')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- the Project Presentation: five sheets dealt out in the order they are spoken ----------
  {
    const X = ST.pres, P = M.PRES;
    const pr = asm('outline', root, { title: "La presentación", sub: `${P.talk} minutos, ${P.factors} factores, ${P.points} puntos` });
    const S = stack(pr, P.parts.length, { at: [X - 3, 0, 0], w: 3, d: 1.5, out: 6, names: k => P.parts[k][0] });
    let f = M.presU(0), was = -1;
    const now = () => { let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...P.parts.map(([n], k) => live(() => f[k] > 0.5 ? S.at(k, 0.4) : null, () => n, 'mark')));
    ups.push(s => {
      f = M.presU(M.U(s, 'pres'));
      f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 1.9 * v * (k - 2); });
      const k = now(); if (k !== was) { P.parts.forEach((_, i) => S.paint(i, i === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.B.4 intonation: syllables rise and fall with the pitch; the last one turns the statement into a question ----------
  {
    const X = ST.inton, T = M.TONE;
    const it = asm('pitch', root, { title: "Entonación", sub: "las mismas palabras como afirmación y como pregunta" });
    const R = tiles(it, T.syl, { at: [X, 0, 0], studs: false, unit: 0.5, gap: 0.12, name: k => `Syllable: ${T.syl[k]}` });
    R.paint(T.syl.length - 1, 'red');
    let q = 0;
    labels.push(...T.syl.map((sy, k) => live(() => R.at(k, 0.25), () => sy, 'mark')), live(() => V(X - 3.6, 0.2, 2.4), () => T.forms[q > 0.5 ? 1 : 0], 'board'));
    ups.push(s => { q = M.tonU(M.U(s, 'inton')); T.syl.forEach((_, k) => R.lift(k, 2.4 * lerp(T.statement[k], T.question[k], q))); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
