// The figure: art and creativity as paper, one scene per idea, spread along +x. Five places of art pinned on the
// German-speaking countries; a Bauhaus chair standing on its perspective; a survey's bars and a museum's years; an
// article, a poem and a poster as leaves, the poem beside a panther's cage; a relative clause whose verb slides to the
// end; two towers compared; register as the gap between two people; sources tied to factors; a presentation as a paper
// stack; a sentence's pitch and four words' stress as rising tiles.
// Colour code: red is what the page tests (a site arriving, the perspective, the bar or year the source singles out, the
// sentence's job, the stanza now read, the call to act, the relative pronoun and the verb sent to the end, the
// comparison, the register's gap, the tie, the section now spoken, the syllable that carries the question or the
// stress); blue is what it answers to (the countries, the product, the other data, the noun the pronoun refers to, the
// panther, the second tower, the sources). Every loop closes on its run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, reorder, register, stack, columns, leaf, pawn, slab, block, place, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, chart: 100, trend: 140, article: 180, poem: 220, poster: 260, rel: 300, comp: 340, reg: 380, research: 420, pres: 460, inton: 500, stress: 540 };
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

  // ---------- the opener: the German-speaking countries, five places of art pinned one at a time ----------
  {
    // the europe map spans lon −12…48 (centre 18) and lat 33…64 (centre 48.5) at a reference latitude of 48°: shift it so
    // M.CENTER lands at x = X, z = 0
    const X = ST.map, W = 70, cosR = Math.cos(48 * Math.PI / 180), k = W / (60 * cosR);
    const at = [X - (M.CENTER[0] - 18) * cosR * k, 0, (M.CENTER[1] - 48.5) * k];
    const land = asm('land', root, { title: "Europa Central", sub: "Alemania, Austria y Suiza en relieve de papel" });
    const map = hexMap(land, 'europe', { at, width: W, crop: [3.5, 18.5, 44.8, 56], graticule: 5 });
    const dach = map.layer(asm('dach', root, { title: "Los países de habla alemana", sub: "Deutschland, Österreich, die Schweiz" }), { pal: 'blue', name: "País de habla alemana", where: t => M.DACH.includes(t.country) });
    const pins = M.SITES.map(s => map.pin(asm(s.key, root, { title: s.name, sub: s.where }), ...s.at, { pal: 'red', s: 2.2, name: `${s.name}, ${s.where}` }));
    const OFF = { bauhaus: [0.3, -0.8], bonn: [-0.6, -0.7], basel: [-0.8, 0.9], salzburg: [0.2, 0.9], secession: [0.6, -0.8] };
    let r = M.mapU(0), first = true;
    labels.push(...M.SITES.map((s, i) => live(() => r[i] > 0.5 ? map.P(...s.at, 1.6).add(V(OFF[s.key][0], 0, OFF[s.key][1])) : null, () => s.name, "vec red")));
    ups.push(s => {
      if (first) { dach.all(1); map.flush(); first = false; }
      r = M.mapU(M.U(s, 'map')); pins.forEach((p, i) => show(p, r[i]));
    });
  }

  // ---------- 3.A.1 a Bauhaus chair: the product and the practice stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: M.PPP[0].eg });
    const chair = group(pr, [X, 0.5, 0]);
    part(chair, box(1.6, 0.12, 1.5, 0.03), { pal: 'blue', name: "El asiento", pos: [0, 1.0, 0] });
    part(chair, box(1.6, 1.2, 0.12, 0.03), { pal: 'blue', name: "El respaldo", pos: [0, 1.7, -0.7], rot: [-0.18, 0, 0] });
    [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]].forEach(([x, z]) => part(chair, cyl(0.06, 1.0, 12), { pal: 'dark', name: "Un tubo de acero", pos: [x, 0.5, z] }));
    [-0.8, 0.8].forEach(x => part(chair, cyl(0.06, 1.5, 12), { pal: 'dark', name: "Un tubo de acero", pos: [x, 0.04, 0], rot: [Math.PI / 2, 0, 0] }));
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const spots = [[-3.2, -1.6], [3.2, -1.6], [-3.4, 1.6], [3.4, 1.6], [0, 2.4]];
    const folk = spots.map(([x, z], i) => ({ p: pawn(pa, { name: i === 4 ? "El artesano (Werkmeister)" : i === 0 ? "El artista (Formmeister)" : "Un estudiante", s: 2.2, pos: [X + x, 0.5, z] }), x, z, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 3.4, -0.6) : null, () => "der Stahlrohrstuhl", "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 2.2, 2.4) : null, () => "die Werkstatt", 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => "Kunst und Technik", "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(chair, a);
      // the workshop gathers round, nodding at their work (four nods a run, so the loop closes)
      folk.forEach(f => { const k = smooth(f.i / 5 * 0.7, f.i / 5 * 0.7 + 0.3, b); f.p.position.set(X + f.x * lerp(1.8, 1, k), 0.5 + 0.1 * k * Math.abs(Math.sin(4 * Math.PI * M.U(s, 'ppp') + f.i)), f.z * lerp(1.8, 1, k)); show(f.p, k); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.2 data points: the survey's bars rise beside a radio; the opera in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    const B = barChart(ch, asm('key', root, { title: rows[M.CHART_KEY][0], sub: "la barra que destaca el informe" }), X, rows, { key: M.CHART_KEY, name: "La gráfica" });
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportaje de radio desde Viena (escrito para Atlas)" });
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
    const B = barChart(tr, asm('low', root, { title: `${T.years[lo]}: ${T.v[lo]} mil`, sub: "el año en que se rompe la tendencia" }), X, rows, { W: 1.3, G: 0.7, k: 0.035, key: lo, name: "La gráfica" });
    const segs = T.v.slice(1).map(() => rod(tr, { r: 0.05, pal: 'ink', name: "La tendencia" }));
    let h = M.trendU(0);
    const top = i => V(B.xs(i), 0.2 + T.v[i] * 0.035 * h[i] + 0.15, 0.75);
    labels.push(...T.years.map((y, i) => mark(String(y), () => V(B.xs(i) + 0.3, 0.1, 1.9), 'tick')),
      ...T.v.map((v, i) => live(() => h[i] > 0.5 ? V(B.xs(i), 0.2 + v * 0.035 + 0.6, 0) : null, () => `${v}`, i === lo ? "vec red" : 'mark')));
    ups.push(s => { h = M.trendU(M.U(s, 'trend')); B.set(h); segs.forEach((r, i) => { r.visible = Math.min(h[i], h[i + 1]) > 0.95; if (r.visible) setRod(r, top(i), top(i + 1)); }); });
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

  // ---------- 1.B.4 Rilke's panther: the poem as a leaf, a stanza at a time, beside the cage it describes ----------
  {
    const X = ST.poem, P = M.POEM, CX = X + 4.6, R = 2.4, N = 18;
    const pm = asm('poem', root, { title: "Der Panther", sub: "Rainer Maria Rilke, Neue Gedichte (1907)" });
    const L = leaf(pm, M.POEM_LINES.map(l => [...l].length), { pos: [X - 3.2, 0, 0], width: 5, gap: 0.5, name: "El poema", lineName: i => `Línea ${i + 1}` });
    const cg = asm('cage', root, { title: "La jaula", sub: "“tausend Stäbe … und hinter tausend Stäben keine Welt”" });
    slab(cg, 2 * R + 1.2, 0.16, 2 * R + 1.2, [CX, 0.08, 0], { pal: 'base', tone: 'lo', name: "El suelo de la jaula" });
    const ring = group(cg, [CX, 0.16, 0]);
    for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N; part(ring, cyl(0.05, 2.6, 8), { pal: 'dark', name: "Un barrote (Stab)", pos: [R * Math.cos(a), 1.3, R * Math.sin(a)] }); }
    const pa = asm('panther', root, { title: "La pantera", sub: "“ein Tanz von Kraft um eine Mitte”" });
    const cat = part(pa, box(0.9, 0.45, 0.4, 0.12), { pal: 'blue', name: "La pantera", pos: [CX, 0.4, 0] }); cat.userData.home = null;
    const will = part(pa, new THREE.SphereGeometry(0.18, 16, 10), { pal: 'red', tone: 'hi', name: "El centro: una voluntad aturdida", pos: [CX, 0.4, 0] });
    const img = part(pa, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'hi', name: "Una imagen", pos: [CX, 0.6, 0] }); img.userData.home = null;
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...P.roles.map(([d], k) => live(() => at.k === k ? L.at(M.STANZA_AT[k] + 1).add(V(0.2, 0, 0)) : null, () => d, "vec red")),
      mark("Der Panther", () => V(X - 3.2, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'poem'); at = M.turn(s, 'poem', 3);
      ring.rotation.y = -2 * Math.PI * u;   // the bars seem to pass him
      const a = 2 * Math.PI * 3 * u, r0 = 0.9;   // three small circles a run
      cat.position.set(CX + r0 * Math.cos(a), 0.4, r0 * Math.sin(a)); cat.rotation.y = -a - Math.PI / 2;
      // stanza 3: an image comes in through the bars and goes out in the heart
      const g = at.k === 2 ? smooth(0.1, 0.7, at.u) : 0;
      img.position.set(lerp(CX + R + 2, cat.position.x, g), 0.6, lerp(0, cat.position.z, g)); show(img, at.k === 2 ? 1 - smooth(0.7, 0.9, at.u) : 0);
      if (was !== at.k) { M.POEM_LINES.forEach((_, i) => L.mark(i, i >= M.STANZA_AT[at.k] && i < M.STANZA_AT[at.k] + 4 ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 1.B.4 a poster: the headline, the facts, then the call to act ----------
  {
    const X = ST.poster, P = M.POSTER;
    const po = asm('poster', root, { title: P.lines[0], sub: "material promocional escrito para Atlas" });
    const L = leaf(po, P.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 5, gap: 0.7, name: "El cartel", lineName: i => `Línea ${i + 1}` });
    let p = M.posterU(0), was = '';
    labels.push(live(() => p.call > 0.5 && p.back < 0.5 ? L.at(P.call) : null, () => "Aufforderung", "vec red"),
      live(() => p.head > 0.5 && p.back < 0.5 ? L.at(0) : null, () => "Überschrift", "vec blue"));
    ups.push(s => {
      p = M.posterU(M.U(s, 'poster'));
      const on = v => v > 0.5 && p.back < 0.5, st = `${on(p.head)}${on(p.info)}${on(p.call)}`;
      if (st === was) return; was = st;
      L.mark(0, on(p.head) ? 'blue' : 'paper'); [1, 2, 3, 4].forEach(i => L.mark(i, on(p.info) ? 'blue' : 'paper')); L.mark(P.call, on(p.call) ? 'red' : 'paper');
    });
  }

  // ---------- 2.D.2 a relative clause: the second sentence joins the first, and its verb slides to the end ----------
  {
    const X = ST.rel, R = M.REL;
    const ma = asm('first', root, { title: "La primera oración", sub: R.a });
    const A = tiles(ma, [R.a], { at: [X, 0, -2.6], studs: false, name: () => "La primera oración" });
    const jn = asm('joined', root, { title: "Una oración", sub: "una oración de relativo: der remite atrás, el verbo va al final" });
    const J = tiles(jn, R.tiles, { at: [X, 0, 0.6], studs: false, name: k => ["La cláusula principal", "El pronombre relativo", "El verbo conjugado", "El objeto", "El participio", "El sujeto repetido"][k] });
    J.paint(0, 'blue'); J.paint(R.pron, 'red'); J.paint(R.verb, 'red');
    let p = M.relU(0);
    const seen = i => J.tiles[i].g.visible && J.tiles[i].g.scale.x > 0.5;
    labels.push(...R.tiles.map((w, i) => live(() => seen(i) ? J.at(i, 0.25) : null, () => i === R.pron || i === R.verb ? hue(w) : w, 'mark')),
      live(() => A.tiles[0].g.visible ? A.at(0, 0.25) : null, () => R.a, 'mark'));
    ups.push(s => { p = M.relU(M.U(s, 'rel')); reorder(J, R.from, R.to, p.go); show(A.tiles[0].g, 1 - p.go); });
  }

  // ---------- comparisons: the cathedral grows and shrinks beside the museum; a red line at the museum's height ----------
  {
    const X = ST.comp, C = M.COMP;
    const tw = asm('towers', root, { title: "Dos edificios", sub: "el museo y la catedral (hipotéticos)" });
    slab(tw, 9, 0.2, 4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La plaza" });
    const L = block(tw, 'paper', "Das Museum"), R = block(tw, 'blue', "Der Dom");
    const cp = asm('compare', root, { title: "La comparación", sub: "höher als, so hoch wie, niedriger als" });
    const line = rod(cp, { r: 0.05, pal: 'red', name: "La altura del museo" });
    let at = { k: 0, u: 0 };
    labels.push(mark("das Museum", () => V(X - 2.2, -0.1, 2.4), 'tick'), mark("der Dom", () => V(X + 2.2, -0.1, 2.4), 'tick'),
      live(() => V(X - 4.2, 0.2, 3.4), () => C.sentences[at.k], 'board'));
    ups.push(s => {
      at = M.turn(s, 'comp', C.rights.length);
      const prev = C.rights[(at.k + C.rights.length - 1) % C.rights.length], hR = lerp(prev, C.rights[at.k], smooth(0, 0.25, at.u));
      place(L, X - 3.2, X - 1.2, 0.2, 0.2 + C.left, -1, 1); place(R, X + 1.2, X + 3.2, 0.2, 0.2 + hR, -1, 1);
      setRod(line, V(X - 3.4, 0.2 + C.left, 1.1), V(X + 3.4, 0.2 + C.left, 1.1));
    });
  }

  // ---------- 2.A.4 register: the gap opens from a friend to a panel ----------
  {
    const X = ST.reg;
    const rg = asm('register', root, { title: "Registro", sub: "du para un amigo, Sie para un jurado" });
    const R = register(rg, { at: [X, 0, 0], length: 12, a: "Tú", b: "Tu oyente", pa: 'paper', pb: 'blue' });
    let f = 0;
    labels.push(live(() => R.at(0, 2.8), () => 'ich', 'mark'), live(() => R.at(1, 2.8), () => f > 0.5 ? "die Jury: Sie" : "ein Freund: du", "vec blue"),
      live(() => V(X - 5, 0.2, 2.4), () => M.REG[f > 0.5 ? 1 : 0].de, 'board'));
    ups.push(s => { f = M.regU(M.U(s, 'reg')).far; R.set(lerp(M.REG[0].gap, M.REG[1].gap, f)); });
  }

  // ---------- 2.C.2 research: sources tied to the factors they support ----------
  {
    const X = ST.research, Rs = M.RESEARCH;
    const rs = asm('sources', root, { title: "Fuentes y factores", sub: Rs.topic });
    const C = columns(rs, 3, { at: [X, 0, 0], apart: 8, w: 3.6, names: (s, i) => s ? `Factor: ${Rs.factors[i]}` : Rs.sources[i] });
    let t = M.researchU(0);
    labels.push(...Rs.sources.map((n, i) => mark(n, () => C.at(0, i, -0.2), 'axis')), ...Rs.factors.map((n, i) => mark(n, () => C.at(1, i), 'board')),
      mark("Fuentes", () => C.top(0), "vec blue"), mark("Factores", () => C.top(1), 'mark'));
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
    labels.push(...T.syl.map((sy, k) => live(() => R.at(k, 0.25), () => sy, 'mark')), live(() => V(X - 3.2, 0.2, 2.4), () => T.forms[q > 0.5 ? 1 : 0], 'board'));
    ups.push(s => { q = M.tonU(M.U(s, 'inton')); T.syl.forEach((_, k) => R.lift(k, 2.4 * lerp(T.statement[k], T.question[k], q))); });
  }

  // ---------- 2.B.4 word stress: four words as syllable tiles; the stressed syllable rises, a word at a time ----------
  {
    const X = ST.stress;
    const rows = M.STRESS.map((w, i) => {
      const a = asm(`w${i}`, root, { title: w.word, sub: w.why });
      return { T: tiles(a, w.syl, { at: [X, 0, -4.5 + 3 * i], studs: false, unit: 0.5, gap: 0.08, name: k => `${w.word}: ${w.syl[k]}` }), w };
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, w }, i) => w.syl.map((sy, k) => live(() => T.at(k, 0.25), () => i === at.k && k === w.at ? hue(sy) : sy, 'mark'))),
      ...rows.map(({ T, w }) => mark(w.word, () => T.at(0, 0).add(V(-T.w(0) / 2 - 1.4, -0.5, 0)), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'stress', rows.length);
      rows.forEach(({ T, w }, i) => T.lift(w.at, i === at.k ? 0.6 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T, w }, i) => w.syl.forEach((_, k) => T.paint(k, i === at.k && k === w.at ? 'red' : 'paper'))); was = at.k; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
