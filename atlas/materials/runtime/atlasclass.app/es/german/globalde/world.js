// The figure: global contexts and the Argumentative Essay as paper, one scene per idea, spread along +x. The Rhine
// drawn from the Alps to the North Sea over map relief; an audio report as a time line heard twice; a cycle highway's
// shares as bars; article claims tied to chart rows; a word lit by its context; wenn-clauses and the Konjunktiv II as
// word tiles that change places (lang.js reorder); the genitive as an article tile that flips; connectors moving the
// verb; the essay's three sources, its claims tied to evidence, its five paragraphs as a stack; the rubric as a board;
// the 55 minutes as a strip.
// Colour code: red is what the page tests (the river, the district left out, the unknown word, the verb that moves, the
// genitive article, the source or paragraph now in hand, the rubric row, planning and revising time); blue is what it
// answers to (the countries, the first hearing, the new shares, the clues, the condition's verb, the connector, the
// sources, the evidence). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, reorder, timeline, switches, board, stack, columns, slab, pawn, show, mark, live } from '../lang.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, report: 80, bike: 120, link: 160, context: 200, real: 240, hypo: 280, gen: 320, conn: 360, sources: 400, claims: 440, essay: 480, rubric: 520, timing: 560 };
// the opener's map: 2 world units per degree of longitude, centred on 18°E, 48.5°N (the 'europe' map's middle)
export const MAPW = 120, mapX = lon => ST.map + (lon - 18) * MAPW / 60, mapZ = lat => -(lat - 48.5) * MAPW / (60 * Math.cos(48 * Math.PI / 180));
const { smooth } = M;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const LAND = ["Suiza", "Austria", "Alemania", "Francia", "Países Bajos"];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the Rhine grows from its source to the sea; the countries it reaches light blue ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Europa central y occidental", sub: "relieve de papel" });
    const map = hexMap(land, 'europe', { at: [X, 0, 0], width: MAPW, crop: [-1, 19, 43.5, 56], graticule: 5 });
    const L = Object.fromEntries(LAND.map(c => [c, map.layer(asm(`c${c}`, root, { title: c, sub: "un país del Rin" }), { pal: 'blue', name: c, where: t => t.country === c })]));
    const rh = asm('rhine', root, { title: "El Rin", sub: `de los Alpes suizos al mar del Norte, a través de ${M.COUNTRIES} países` });
    const river = map.growRoute(rh, M.RHINE, { pal: 'red', r: 0.16, lift: 0.3, name: "El Rin" });
    const pins = M.STOPS.map((s, i) => map.pin(asm(`s${i}`, root, { title: s.en, sub: s.what }), ...M.RHINE[s.i], { pal: 'red', s: 3, name: s.de }));
    let u = 0, k = 0;
    labels.push(...M.STOPS.map((s, i) => live(() => i === k && M.mapU(u).flow >= M.ALONG[s.i] && M.mapU(u).back < 0.5 ? pins[i].top().add(V(0, 0.8, 0)) : null, () => s.de, "vec red")));
    ups.push(s => {
      u = M.U(s, 'map'); const p = M.mapU(u); k = M.stopNow(u);
      river.set(Math.max(p.flow * (1 - p.back), 0));
      const on = new Set(p.back < 0.5 ? M.STOPS[k].has : []);
      for (const c of LAND) L[c].all(on.has(c) ? 1 : 0);
      pins.forEach((q, i) => show(q, p.flow >= M.ALONG[M.STOPS[i].i] && p.back < 0.5 ? 1 : 0.4));
      map.flush();
    });
  }

  // ---------- 1.B.3 an audio report heard twice: two spans along a time strip, notes rising over each ----------
  {
    const X = ST.report;
    const tl = asm('plays', root, { title: "Dos audiciones", sub: "la primera para la idea general, la segunda para los detalles y la actitud" });
    const T = timeline(tl, { at: [X, 0, 0], from: 0, to: 2, width: 14, name: "La grabación, reproducida dos veces" });
    const s1 = T.span(tl, { pal: 'blue', name: "La primera reproducción" }), s2 = T.span(tl, { pal: 'red', name: "La segunda reproducción" });
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un pueblo y su glaciar (escrito para Atlas)" });
    part(ra, box(1.8, 1.1, 0.9, 0.12), { pal: 'paper', name: "La radio", pos: [X - 9.4, 0.55, 0] });
    part(ra, cyl(0.32, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 9.4, 0.6, 0.47], rot: [Math.PI / 2, 0, 0] });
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

  // ---------- 1.C.1 article and chart: a cyclist rides the cycle highway; shares before (paper) and after (blue) ----------
  {
    const X = ST.bike, W = 1.3, k = 0.22;
    const ch = asm('shares', root, { title: "Viajes en bicicleta", sub: "proporción de viajes, antes y después de la ciclovía rápida (hipotético)" });
    slab(ch, 15, 0.2, 3, [X, 0.1, 1.5], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = i => X - 5.4 + i * 3.6;
    const bars = M.SHARE.map((r, i) => {
      const a = r.route ? ch : asm('left', root, { title: r.area, sub: "sin ciclovía rápida: casi sin cambio" });
      const mk = (pal, nm) => { const b = part(a, box(W, 1, 1.2, 0.04), { pal, name: nm, ex: [0, 0, 0.6] }); b.userData.home = null; return b; };
      return { b0: mk('paper', `${r.area}, antes: ${r.before}%`), b1: mk(r.route ? 'blue' : 'red', `${r.area}, después: ${r.after}%`), r };
    });
    const rw = asm('route', root, { title: "La ciclovía rápida", sub: "12 km desde los distritos del norte hasta la estación central" });
    slab(rw, 15, 0.12, 1.4, [X, 0.06, -4.5], { pal: 'board', tone: 'lo', name: "La ciclovía rápida" });
    const rider = pawn(rw, { pal: 'red', name: "Un ciclista", s: 1.8, pos: [X, 0.12, -4.5] }); rider.userData.home = null;
    let p = M.bikeU(0);
    labels.push(...M.SHARE.map((r, i) => mark(r.area, () => V(xs(i) + 0.7, 0.1, 3.4), 'tick')),
      ...bars.flatMap(({ r }, i) => [live(() => p.before > 0.5 && p.back < 0.5 ? V(xs(i) - 0.75, 0.2 + r.before * k + 0.5, 1.5) : null, () => `${r.before}%`, 'mark'),
        live(() => p.after > 0.5 && p.back < 0.5 ? V(xs(i) + 0.75, 0.2 + r.after * k + 0.5, 1.5) : null, () => `${r.after}%`, r.route ? "vec blue" : "vec red")]));
    ups.push(s => {
      const u = M.U(s, 'bike'); p = M.bikeU(u);
      const o = 1 - p.back;
      bars.forEach(({ b0, b1, r }, i) => {
        const h0 = Math.max(r.before * k * p.before * o, 1e-3), h1 = Math.max(r.after * k * p.after * o, 1e-3);
        b0.scale.set(1, h0, 1); b0.position.set(xs(i) - 0.75, 0.2 + h0 / 2, 1.5); b0.visible = h0 > 0.01;
        b1.scale.set(1, h1, 1); b1.position.set(xs(i) + 0.75, 0.2 + h1 / 2, 1.5); b1.visible = h1 > 0.01;
      });
      // out along the path and back once per run, so the loop closes
      rider.position.x = X - 6.5 * Math.cos(2 * Math.PI * u);
    });
  }

  // ---------- 1.C.2 the article's claims tied to the chart rows that bear them out ----------
  {
    const X = ST.link;
    const lk = asm('ties', root, { title: "Artículo y gráfico, conectados", sub: "cada afirmación comprobada con un número" });
    const C = columns(lk, M.LINKS.length, { at: [X, 0, 0], apart: 9, w: 4.4, names: (s, i) => s ? `Chart: ${M.LINKS[i].row}` : `Article: ${M.LINKS[i].claim}` });
    let t = M.linkU(0);
    labels.push(...M.LINKS.flatMap((l, i) => [mark(l.claim, () => C.at(0, i, 2.5).add(V(0, 0, 0.75)), 'mark'), mark(l.row, () => C.at(1, i, -2.5).add(V(0, 0, 0.75)), 'mark')]),
      mark("Artikel", () => C.top(0), "vec blue"), mark("Grafik", () => C.top(1), 'mark'));
    ups.push(s => { t = M.linkU(M.U(s, 'link')); t.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- 1.B.5 an unknown word (red) and the clues around it (blue) ----------
  {
    const X = ST.context, W = M.CONTEXT.words;
    const cx = asm('ctx', root, { title: "Una palabra en contexto", sub: "las palabras que la rodean reducen lo que puede significar" });
    const T = tiles(cx, W, { at: [X, 0, 0], studs: false, name: k => k === M.CONTEXT.target ? "La palabra desconocida" : "Su contexto" });
    T.paint(M.CONTEXT.target, 'red');
    let p = M.contextU(0), was = '';
    labels.push(...W.map((w, k) => live(() => T.at(k, 0.25), () => w, 'mark')),
      live(() => T.at(M.CONTEXT.target, 1.6), () => p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')} = ${M.CONTEXT.en}` : '?', "vec red"));
    ups.push(s => {
      p = M.contextU(M.U(s, 'context'));
      const on = [p.c0, p.c1].map(v => v > 0.5 && p.back < 0.5), key = on.join();
      M.CONTEXT.clues.forEach((k, i) => T.lift(k, 0.4 * Math.sin(Math.PI * [p.c0, p.c1][i])));
      if (key !== was) { M.CONTEXT.clues.forEach((k, i) => T.paint(k, on[i] ? 'blue' : 'paper')); was = key; }
    });
  }

  // ---------- 2.A.1 a real condition: two clauses become a wenn-sentence; its verb drops to the end, the main verb comes first ----------
  {
    const X = ST.real, R = M.REAL;
    const rl = asm('wenn', root, { title: "Una condición real", sub: "wenn + presente: el verbo al final, luego el verbo de la oración principal" });
    const T = tiles(rl, R.words, { at: [X, 0, 0], studs: false, name: k => k === R.cond ? "El verbo de la condición" : k === R.verb ? "El verbo del resultado" : k === 0 ? "Wenn" : "La oración" });
    T.paint(R.cond, 'blue'); T.paint(R.verb, 'red');
    let g = 0;
    // the words as each order writes them: capitals and punctuation follow the order
    const word = k => { const w = g > 0.5; return k === 1 ? (w ? 'es' : "Es") : k === 5 ? (w ? 'wir' : "Wir") : k === 2 ? (w ? 'regnet,' : 'regnet') : k === 3 ? (w ? 'morgen' : 'morgen.') : k === 7 ? 'ab.' : R.words[k]; };
    labels.push(...R.words.map((_, k) => live(() => T.tiles[k].g.visible && T.tiles[k].g.scale.x > 0.5 ? T.at(k, 0.25) : null, () => k === R.verb || k === R.cond ? hue(word(k)) : word(k), k === R.cond ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.4), () => g > 0.5 ? R.en : R.plainDe, 'tick'));
    ups.push(s => { g = M.realU(M.U(s, 'real')).go; reorder(T, R.plain, R.wenn, g); });
  }

  // ---------- 2.A.1 a hypothetical condition: a lever, and the sentence turns to hätten … würden … lassen ----------
  {
    const X = ST.hypo, H = M.HYPO, w = H.words.map((x, k) => k === H.cond ? 'hätten,' : x);
    const hy = asm('hyposi', root, { title: "Una condición hipotética", sub: "wenn + Konjunktiv II, luego würde + infinitivo" });
    const T = tiles(hy, w, { at: [X + 1.6, 0, 0], studs: false, name: k => k === H.cond ? "El verbo de la condición" : H.fin.includes(k) ? "El verbo conjugado del resultado" : k === H.inf ? "El infinitivo" : "La oración" });
    T.paint(H.cond, 'blue'); H.fin.forEach(k => T.paint(k, 'red')); T.paint(H.inf, 'red');
    const lv = asm('lever', root, { title: "Real o hipotética", sub: "la elección del hablante, no la de los hechos" });
    const Sw = switches(lv, 1, { at: [X - 12, 0, 0], gap: 2.2, names: () => "Real o hipotética" });
    let p = M.hypoU(0);
    const hyp = () => p.go > 0.5;
    const word = k => k === H.cond ? `${hyp() ? H.forms.hypo : H.forms.real},` : k === 8 ? (hyp() ? 'stehen' : 'stehen.') : k === 9 ? 'lassen.' : H.words[k];
    labels.push(...H.words.map((_, k) => live(() => T.tiles[k].g.visible && T.tiles[k].g.scale.x > 0.5 ? T.at(k, 0.25) : null, () => (k === H.cond && hyp()) || H.fin.includes(k) || k === H.inf ? hue(word(k)) : word(k), k === H.cond ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.4), () => hyp() ? H.hypoEn : H.realEn, 'tick'), live(() => Sw.at(0), () => p.lever > 0.5 ? 'hypothetisch' : 'real', "vec red"));
    ups.push(s => { p = M.hypoU(M.U(s, 'hypo')); Sw.set(0, p.lever); reorder(T, H.real, H.hypo, p.go); });
  }

  // ---------- 2.A.1 the genitive: spoken dative → written genitive, the article tile flipping red ----------
  {
    const X = ST.gen, G = M.GEN;
    const lens = [Math.max(...G.map(g => g.prep.length)), Math.max(...G.map(g => g.gen[0].length + 1)), Math.max(...G.flatMap(g => [g.dat[1].length, g.gen[1].length]))];
    const gn = asm('genitive', root, { title: "El genitivo después de una preposición", sub: "wegen, trotz, während, statt: genitivo por escrito" });
    const T = tiles(gn, lens, { at: [X, 0, 0], studs: false, name: k => ["La preposición", "El artículo: su caso", "El sustantivo"][k] });
    T.paint(0, 'blue');
    let t = { k: 0, u: 0 }, f = 0, was = -1;
    const ending = (a, b) => { let n = 0; while (n < a.length && a[n] === b[n]) n++; return n >= b.length ? b : `${b.slice(0, n)}<b style="color:var(--red)">${b.slice(n)}</b>`; };
    labels.push(live(() => T.at(0, 0.25), () => G[t.k].prep, "vec blue"),
      live(() => T.at(1, 0.25), () => f > 0.5 ? hue(G[t.k].gen[0]) : G[t.k].dat[0], 'mark'),
      live(() => T.at(2, 0.25), () => f > 0.5 ? ending(G[t.k].dat[1], G[t.k].gen[1]) : G[t.k].dat[1], 'mark'),
      live(() => V(X, -0.2, 2.4), () => f > 0.5 ? `Genitiv, geschrieben · ${G[t.k].en}` : "Dativ, gesprochen", 'tick'));
    ups.push(s => {
      t = M.turn(s, 'gen', G.length); const p = M.genU(t.u); f = p.flip * (1 - p.back);
      T.lift(1, 0.6 * Math.sin(Math.PI * smooth(0.3, 0.55, t.u)));
      const k = f > 0.5 ? 1 : 0;
      if (k !== was) { T.paint(1, k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- 2.D.2 connectors: und → deshalb sends the verb forward; denn → weil sends it to the end ----------
  {
    const X = ST.conn;
    const cn = asm('connector', root, { title: "Conectores y el verbo", sub: "deshalb: el verbo va después; weil: el verbo va al final" });
    const rows = M.CONN.map((c, r) => {
      const T = tiles(cn, c.words, { at: [X, 0, -2.4 + 4.8 * r], studs: false, name: k => k === c.verb ? "El verbo" : k === 1 || k === 2 ? "El conector" : "La cláusula" });
      T.paint(c.verb, 'red'); T.paint(1, 'blue'); T.paint(2, 'blue');
      return { T, c };
    });
    let p = M.connU(0);
    const g = r => (r ? p.b : p.a) * (1 - p.back);
    labels.push(...rows.flatMap(({ T, c }, r) => c.words.map((w, k) => live(() => T.tiles[k].g.visible && T.tiles[k].g.scale.x > 0.5 ? T.at(k, 0.25) : null, () => k === c.verb ? hue(w) : w, k === 1 || k === 2 ? "vec blue" : 'mark'))),
      ...rows.map(({ c }, r) => live(() => V(X, -0.2, -0.4 + 4.8 * r), () => g(r) > 0.5 ? c.rule : `${c.from} → ${c.to}`, 'tick')));
    ups.push(s => { p = M.connU(M.U(s, 'conn')); rows.forEach(({ T, c }, r) => reorder(T, c.a, c.b, g(r))); });
  }

  // ---------- the essay's three sources, dealt out one by one ----------
  {
    const X = ST.sources;
    const pr = asm('prompt', root, { title: "El prompt", sub: M.PROMPT });
    slab(pr, 7, 0.16, 2.2, [X, 0.08, -3.4], { pal: 'board', name: "El prompt" });
    const sr = asm('three', root, { title: "Tres fuentes", sub: "un Hörtext, un Artikel, una Infografik" });
    const S = stack(sr, 3, { at: [X - 3.2, 0, 1.2], w: 3.2, d: 3.6, out: 3.4, names: k => M.SOURCES[k].de });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(mark(M.PROMPT, () => V(X - 3.4, 0.4, -3.4), 'board'),
      ...M.SOURCES.map((sc, k) => live(() => S.sheets[k].position.x > 0.5 ? S.at(k, 0.3) : null, () => k === t.k ? hue(sc.de) : sc.de, 'mark')));
    ups.push(s => {
      const u = M.U(s, 'sources'), o = 1 - smooth(0.9, 1, u); t = M.turn(s, 'sources', 3);
      for (let k = 0; k < 3; k++) { S.set(k, smooth(0.08 + 0.27 * k, 0.28 + 0.27 * k, u) * o); S.sheets[k].position.z = -1.2 * k * smooth(0.28 + 0.27 * k, 0.33 + 0.27 * k, u) * o; }
      if (was !== t.k) { for (let k = 0; k < 3; k++) S.paint(k, k === t.k ? 'red' : 'paper'); was = t.k; }
    });
  }

  // ---------- claims (left) tied to the sources that support them (right) ----------
  {
    const X = ST.claims;
    const cl = asm('claimties', root, { title: "Afirmaciones y su evidencia", sub: "cada afirmación unida al menos a una fuente" });
    const C = columns(cl, M.CLAIMS.length, { at: [X, 0, 0], apart: 10, w: 4.8, pals: ['paper', 'blue'], names: (s, i) => s ? `Evidence: ${M.CLAIMS[i].srcs.join(' + ')}` : `Afirmación ${i + 1}: ${M.CLAIMS[i].de}` });
    let u = 0;
    const g = i => smooth(0.06 + 0.26 * i, 0.26 + 0.26 * i, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(...M.CLAIMS.flatMap((c, i) => [mark(c.de, () => C.at(0, i, 2.7).add(V(0, 0, 0.75)), 'mark'), mark(c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + '), () => C.at(1, i, -2.7).add(V(0, 0, 0.75)), 'mark')]),
      mark("Argumente", () => C.top(0), 'mark'), mark("Fuentes", () => C.top(1), "vec blue"));
    ups.push(s => { u = M.U(s, 'claims'); M.CLAIMS.forEach((_, i) => C.tie(i, g(i))); });
  }

  // ---------- the essay as a stack of five paragraphs, laid out in order ----------
  {
    const X = ST.essay;
    const es = asm('paras', root, { title: "Cinco párrafos", sub: "introducción, dos afirmaciones, una concesión, una conclusión" });
    const S = stack(es, M.PARAS.length, { at: [X - 3, 0, 0], w: 3.4, d: 2.2, out: 6, names: k => M.PARAS[k].name });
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
    const rb = asm('rows', root, { title: "Las pautas de calificación", sub: `${M.TOTAL} puntos en cinco filas` });
    const B = board(rb, R.length, 3, { at: [X, 0, 0], cw: 2.2, ch: 1.0, name: (r, c) => c < R[r].pts ? `${R[r].name}: punto ${c + 1}` : `${R[r].name}: no hay más puntos` });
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
    const tm = asm('minutes', root, { title: "Los 55 minutos", sub: "la cuenta regresiva de 6 minutos del CED y luego un plan sugerido" });
    const T = timeline(tm, { at: [X, 0, 0], from: 0, to: M.MINUTES, width: 18, name: "Los 55 minutos" });
    let t0 = 0;
    const spans = M.PLAN.map(p => { const sp = T.span(tm, { pal: p.pal, name: `${p.name}: ${p.min} min`, d: 0.9 }); const a = t0; t0 += p.min; sp.set(a + 0.15, t0 - 0.15); return { sp, a, b: t0, p }; });
    const nw = asm('now', root, { title: "Ahora", sub: "dónde está el reloj" });
    const pin = T.point(nw, 0, { pal: 'red', name: "El reloj" });
    let m = 0;
    labels.push(...spans.map(({ a, b, p }) => mark(`${p.min}`, () => T.P((a + b) / 2, 0.7), 'mark')), mark('0', () => T.P(0, -0.2).add(V(0, 0, 1.2)), 'tick'), mark(`${M.MINUTES} min`, () => T.P(M.MINUTES, -0.2).add(V(0.6, 0, 1.2)), 'tick'),
      live(() => V(X, -0.2, 2.6), () => { const c = spans.find(x => m >= x.a && m < x.b) ?? spans.at(-1); return c.p.name; }, 'tick'));
    ups.push(s => { m = M.timingAt(M.U(s, 'timing')); pin.position.x = X + T.X(m); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
