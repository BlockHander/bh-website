// The figure: global contexts as paper, one scene per idea, spread along +x. China's two great rivers drawn across the
// map; a city's electricity as paired bars; an article as a leaf; two speakers whose positions are levers; two sources
// feeding one conclusion; a notice with its implied line; a report's parts dealt out; connectors and the 被 passive as
// tiles; a story's time words on a time strip; a story in four paper panels; the story's scoring rows; typing as a
// choice between characters; the whole exam as bars.
// Colour code: red is what the page tests (the river being drawn, the year 2026 and the bar the report singles out, the
// main idea, the speaker talking, the conclusion, the implied line, the connector, the thing affected, the time word,
// the panel being told, the row scored, the right character, the part); blue is what it answers to (the Yangtze, 2016,
// the details, the sources, the clauses, the doer, the other panels' tree, the wrong characters). Every loop closes on
// its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, switches, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

export const ST = { rivers: 0, chart: 60, read: 100, talk: 140, synth: 180, infer: 220, build: 260, pairs: 300, bei: 340, seq: 380, story: 420, rubric: 470, type: 510, exam: 550 };
const { smooth } = M;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
const zh = t => `<span lang="zh-Hans">${t}</span>`;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the Yangtze (blue) then the Yellow River (red) drawn from source to sea ----------
  {
    const X = ST.rivers, land = asm('land', root, { title: "China y sus vecinos", sub: "como relieve de papel" });
    const map = hexMap(land, 'asia', { at: [X, 0, 0], width: 40, crop: [72, 136, 14, 54], graticule: 10 });
    const R = M.RIVERS.map((r, i) => { const a = asm(r.key, root, { title: `${r.en} (${r.zh})`, sub: `cerca de ${r.km.toLocaleString('en-US')} km` });
      const g = map.growRoute(a, r.path, { pal: i ? 'red' : 'blue', r: 0.16, lift: 0.06, name: r.en });
      r.cities.forEach(([z, en, lo, la]) => map.pin(a, lo, la, { pal: 'paper', name: en, s: 1.6 }));
      return g; });
    let u = M.riversU(0);
    labels.push(...M.RIVERS.map((r, i) => live(() => u[i] > 0.5 ? R[i].at(0.5).clone().add(V(0, 0.6, i ? -1.4 : 1.4)) : null, () => `${zh(r.zh)} ${pinyin(r.py)}`, i ? "vec red" : "vec blue")),
      ...M.RIVERS.flatMap(r => r.cities.map(([z, en, lo, la]) => mark(zh(z), () => map.P(lo, la, 1.2), 'tick'))));
    ups.push(s => { u = M.riversU(M.U(s, 'rivers')); R.forEach((g, i) => g.set(u[i])); });
  }

  // ---------- 1.A.2 audio and chart: each source's share in 2016 (blue) and 2026 (red) ----------
  {
    const X = ST.chart, rows = M.POWER.rows, W = 0.9, G = 1.3, k = 0.08;
    const ch = asm('chart', root, { title: M.POWER.title, sub: M.POWER.place });
    slab(ch, rows.length * (2 * W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = (i, y) => X + (i - (rows.length - 1) / 2) * (2 * W + G) + (y ? W / 2 + 0.05 : -W / 2 - 0.05);
    const bars = rows.flatMap(([z, en], i) => [0, 1].map(y => { const b = part(ch, box(W, 1, 1.4, 0.04), { pal: y ? 'red' : 'blue', name: `${en}, ${M.POWER.years[y]}: ${rows[i][2 + y]}%`, ex: [0, 0, 0.6] }); b.userData.home = null; return { b, i, y }; }));
    const ra = asm('radio', root, { title: "El reportaje de radio", sub: "un reportero y un residente (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 9.2, 0.5, 1.4] });
    let h = M.chartU(0);
    labels.push(...bars.map(({ i, y }) => live(() => h[i] > 0.5 ? V(xs(i, y), 0.2 + rows[i][2 + y] * k + 0.45, 0) : null, () => `${rows[i][2 + y]}`, y ? (i === M.CHART_KEY ? "vec red" : 'mark') : 'tick')),
      ...rows.map(([z], i) => mark(zh(z), () => V(X + (i - (rows.length - 1) / 2) * (2 * W + G), 0.1, 1.9), 'tick')),
      mark("2016 azul · 2026 rojo", () => V(X, 0.1, 2.8), 'tick'));
    ups.push(s => { h = M.chartU(M.U(s, 'chart')); bars.forEach(({ b, i, y }) => { const v = Math.max(rows[i][2 + y] * k * h[i], 1e-3); b.scale.set(1, v, 1); b.position.set(xs(i, y), 0.2 + v / 2, 0); b.visible = h[i] > 0.01; }); });
  }

  // ---------- 1.B.1, 1.A.1 an article as a leaf: the main idea red, the details blue ----------
  {
    const X = ST.read, A = M.ARTICLE;
    const ar = asm('article', root, { title: A.title, sub: "un artículo escrito para Atlas" });
    const L = leaf(ar, A.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 7, gap: 0.66, name: "El artículo", lineName: i => `Oración ${i + 1}` });
    let p = M.readU(0), was = '';
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? L.at(A.main) : null, () => "idea principal", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? L.at(A.details[1]) : null, () => 'details', "vec blue"),
      mark(zh(A.title), () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.readU(M.U(s, 'read'));
      const st = `${p.main > 0.5 && p.back < 0.5}|${p.det > 0.5 && p.back < 0.5}`;
      if (st === was) return; was = st;
      const [m, d] = st.split('|').map(x => x === 'true');
      L.mark(A.main, m ? 'red' : 'paper'); A.details.forEach(i => L.mark(i, d ? 'blue' : 'paper'));
    });
  }

  // ---------- 1.B.3 a conversation: each speaker's position as a lever (back: against, forward: for) ----------
  {
    const X = ST.talk;
    const sp = asm('speakers', root, { title: "Dos compañeros", sub: "una conversación escrita para Atlas" });
    const A = pawn(sp, { pal: 'paper', name: "Compañero A", s: 2.2, pos: [X - 3, 0, -1.6] }), B = pawn(sp, { pal: 'paper', name: "Compañero B", s: 2.2, pos: [X + 3, 0, -1.6] });
    const st = asm('stances', root, { title: "Sus posturas", sub: "atrás: en contra de la prohibición; adelante: a favor" });
    const W = switches(st, 2, { at: [X, 0, 1.4], gap: 6, names: i => `La postura de ${i ? 'B' : 'A'}` });
    let t = M.talkU(0), was = -1;
    labels.push(live(() => V(X - 3, 2.6, -1.6), () => 'A', 'mark'), live(() => V(X + 3, 2.6, -1.6), () => 'B', 'mark'),
      ...[0, 1].map(i => live(() => W.at(i, 2.2), () => M.STANCE[t.k][i] ? hue('for') : 'against', 'mark')),
      live(() => V(X, 0.3, -3.2), () => `línea ${t.k + 1} de ${M.TALK.length}`, 'tick'));
    ups.push(s => {
      t = M.talkU(M.U(s, 'talk'));
      const prev = M.STANCE[Math.max(t.k - 1, 0)];
      [0, 1].forEach(i => W.set(i, lerp(prev[i], M.STANCE[t.k][i], smooth(0.2, 0.6, t.v))));
      if (t.k === was) return; was = t.k;
      const who = M.TALK[t.k][0] === 'A' ? 0 : 1;
      paintAll(A, who === 0 ? 'red' : 'paper'); paintAll(B, who === 1 ? 'red' : 'paper');
      [0, 1].forEach(i => W.paint(i, i === who ? 'red' : 'paper'));
    });
  }

  // ---------- 1.C.2 synthesis: an article and a chart (blue) each feed a rod into one conclusion (red) ----------
  {
    const X = ST.synth;
    const sy = asm('sources', root, { title: "Dos fuentes", sub: "un artículo y un gráfico (escritos para Atlas)" });
    leaf(sy, M.SYNTH.s1.map(l => [...l].length), { pos: [X - 5, 0, -2], width: 3.6, gap: 0.6, name: "Fuente 1: el artículo" });
    M.SYNTH.s2.forEach(([y, v], i) => part(sy, box(0.8, v * 0.12, 0.8, 0.04), { pal: 'blue', name: `Fuente 2: ${y}, ${v}%`, pos: [X + 4 + i * 1.1, v * 0.06, -2] }));
    const co = asm('conclusion', root, { title: "La conclusión", sub: M.SYNTH.en });
    const c = part(co, box(5, 0.6, 1.6, 0.06), { pal: 'red', name: "La conclusión", pos: [X, 0.3, 2.6] }); c.userData.home = null;
    const r1 = rod(co, { r: 0.06, pal: 'red', name: "Del artículo" }), r2 = rod(co, { r: 0.06, pal: 'red', name: "Del gráfico" });
    const A1 = V(X - 5, 0.6, -1.4), A2 = V(X + 5.1, 0.6, -1.4), C0 = V(X, 0.7, 2.6);
    let p = M.synthU(0);
    labels.push(mark("fuente 1", () => V(X - 5, 2.4, -2), 'tick'), mark("fuente 2", () => V(X + 5.1, 2.6, -2), 'tick'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X, 1.2, 2.6) : null, () => 'conclusion', "vec red"));
    ups.push(s => {
      p = M.synthU(M.U(s, 'synth'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), cc = p.c * (1 - p.back);
      setRod(r1, A1, A1.clone().lerp(C0, Math.max(a, 1e-3))); r1.visible = a > 0.01;
      setRod(r2, A2, A2.clone().lerp(C0, Math.max(b, 1e-3))); r2.visible = b > 0.01;
      show(c, cc);
    });
  }

  // ---------- 1.C.3 inference: the line that implies what is never said, lit red ----------
  {
    const X = ST.infer, N = M.NOTICE;
    const no = asm('notice', root, { title: "El aviso", sub: "en una zona escénica (escrito para Atlas)" });
    const L = leaf(no, N.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 5, gap: 0.7, name: "El aviso", lineName: i => `Línea ${i + 1}` });
    let p = M.inferU(0), was = '';
    labels.push(live(() => p.lit > 0.5 && p.back < 0.5 ? L.at(N.implied) : null, () => "así que: hoy no", "vec red"));
    ups.push(s => { p = M.inferU(M.U(s, 'infer')); const on = `${p.lit > 0.5 && p.back < 0.5}`; if (on !== was) { L.mark(N.implied, on === 'true' ? 'red' : 'paper'); was = on; } });
  }

  // ---------- 1.B.4 a report's structure: problem, cause, solution, result, dealt out in order ----------
  {
    const X = ST.build, P = M.BUILD.parts;
    const bd = asm('parts', root, { title: "Cómo se construye el reportaje", sub: "problema, causa, solución, resultado" });
    const S = stack(bd, P.length, { at: [X - 2, 0, 0], w: 3.6, d: 1.3, out: 0, names: k => P[k][1] });
    let r = M.buildU(0), was = -2;
    const now = () => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...P.map(([z], k) => live(() => r[k] > 0.5 ? S.sheets[k].position.clone().add(V(X - 2, 0.4, 0)) : null, () => zh(z), 'mark')));
    ups.push(s => {
      r = M.buildU(M.U(s, 'build'));
      r.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 3.4, v), lerp(m.base, 0.1, v), lerp(0, -2.4 + 1.6 * k, v)); });
      const k = now(); if (k !== was) { P.forEach((_, i) => S.paint(i, i === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.A.1 connectors: two clauses (blue), the connectors in them lit red ----------
  {
    const X = ST.pairs, G = M.PAIRS;
    const lens = [0, 1].map(i => Math.max(...G.map(g => g.s[i].length)) * 1.4);
    const pr = asm('pairs', root, { title: "Conectores", sub: "una palabra en cada cláusula" });
    const T = tiles(pr, lens, { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => `Cláusula ${k + 1}` });
    T.paint(0, 'blue'); T.paint(1, 'blue');
    let p = M.pairsU(0);
    const lit = (s, c) => s.replace(c, hue(c));
    labels.push(...[0, 1].map(i => live(() => T.at(i, 0.25), () => zh(p.m > 0.5 ? lit(G[p.k].s[i], i ? G[p.k].b : G[p.k].a) : G[p.k].s[i]), 'mark')),
      live(() => V(X, -0.2, 2.2), () => `${pinyin(G[p.k].py)} · ${G[p.k].en}`, 'tick'));
    ups.push(s => { p = M.pairsU(M.U(s, 'pairs')); [0, 1].forEach(i => T.lift(i, 0.5 * Math.sin(Math.PI * p.m))); });
  }

  // ---------- 2.A.1 the 被 passive: the thing affected (red) moves to the front, 把 becomes 被 ----------
  {
    const X = ST.bei, W = M.BEI.words;
    const bs = asm('bei', root, { title: "La pasiva con 被", sub: "primero lo afectado, luego 被 y el agente" });
    const T = tiles(bs, W.map(w => w[0].length * 2.6), { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => `${W[k][2]}: ${W[k][1]}` });
    T.paint(2, 'red'); T.paint(0, 'blue');
    const xs = order => { const out = []; const ws = order.map(i => T.w(i)); let x = -(ws.reduce((a, b) => a + b, 0) + 0.3 * (ws.length - 1)) / 2; order.forEach((i, j) => { out[i] = x + ws[j] / 2; x += ws[j] + 0.3; }); return out; };
    const A = xs(M.BEI.active), P = xs(M.BEI.passive);
    let p = M.beiU(0);
    const pas = () => p.move > 0.5 && p.back < 0.5;
    labels.push(...W.map(([z], i) => live(() => T.at(i, 0.25), () => zh(i === 1 ? M.BEI.marker[pas() ? 1 : 0] : z), i === 2 ? "vec red" : i === 0 ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.2), () => M.BEI.en[pas() ? 1 : 0], 'tick'));
    ups.push(s => {
      p = M.beiU(M.U(s, 'bei'));
      const m = p.move * (1 - p.back);
      W.forEach((_, i) => { T.tiles[i].g.position.x = lerp(A[i], P[i], m); T.lift(i, i === 0 || i === 2 ? 1.0 * Math.sin(Math.PI * m) : 0); });
    });
  }

  // ---------- 2.D.1 a story's time words, placed on a time strip one at a time ----------
  {
    const X = ST.seq;
    const tl = asm('timeline', root, { title: "La línea de tiempo de un cuento", sub: "las palabras que lo hacen avanzar" });
    const T = timeline(tl, { at: [X, 0, 0], from: 0, to: 5, width: 16, now: false, name: "El cuento" });
    const P = M.SEQ.map((w, i) => T.point(tl, w.t, { pal: i === 2 || i === 3 ? 'red' : 'blue', name: `${w.zh}: ${w.en}`, h: 0.6 + (i % 2) * 0.6 }));
    let r = M.seqU(0);
    labels.push(...M.SEQ.map((w, i) => live(() => r[i] > 0.5 ? T.P(w.t, 1.4 + (i % 2) * 0.6) : null, () => zh(w.zh), i === 2 || i === 3 ? "vec red" : "vec blue")),
      ...M.SEQ.map((w, i) => live(() => r[i] > 0.5 ? T.P(w.t, 0).add(V(0, 0, 1.2)) : null, () => w.en, 'tick')));
    ups.push(s => { r = M.seqU(M.U(s, 'seq')); P.forEach((g, i) => show(g, r[i])); });
  }

  // ---------- the Story Narration: four paper panels, each with its scene, told one at a time ----------
  {
    const X = ST.story, S = M.STORY;
    const pn = S.pictures.map((_, i) => {
      const a = asm(`pic${i}`, root, { title: `Imagen ${i + 1}`, sub: S.pictures[i] });
      const g = group(a, [X + (i - 1.5) * 6, 0, 0]);
      const board = part(g, box(5.4, 0.16, 4.4, 0.04), { pal: 'paper', tone: 'lo', name: `Imagen ${i + 1}`, pos: [0, 0.08, 0] }); board.userData.home = null;
      const tree = group(g, [0.8, 0.16, -0.6]);
      part(tree, cyl(0.1, S.tree[i], 10), { pal: 'dark', tone: 'mid', name: "El diagrama de árbol", pos: [0, S.tree[i] / 2, 0] });
      part(tree, new THREE.SphereGeometry(0.25 + S.tree[i] * 0.22, 18, 12), { pal: 'blue', tone: 'mid', name: "El diagrama de árbol", pos: [0, S.tree[i], 0] });
      tree.rotation.z = -S.lean[i];
      if (i === 2) part(g, cyl(0.04, 1.2, 8), { pal: 'ink', tone: 'mid', name: "La estaca", pos: [1.1, 0.76, -0.6] });
      pawn(g, { pal: 'paper', name: i === 3 ? "El joven" : "El muchacho", s: i === 3 ? 1.9 : 1.4, pos: [-0.8, 0.16, 0.6] });
      if (i !== 1) pawn(g, { pal: 'paper', name: "El abuelo", s: 1.8, pos: [-1.9, 0.16, -0.2] });
      return { board, i };
    });
    let r = M.storyU(0), was = -2;
    const now = () => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...S.stages.map(([z, en], i) => live(() => V(X + (i - 1.5) * 6, 0.2, 2.8), () => i === now() ? hue(`${i + 1} · ${zh(z)}`) : `${i + 1} · ${zh(z)}`, 'mark')));
    ups.push(s => { r = M.storyU(M.U(s, 'story')); const k = now(); if (k !== was) { pn.forEach(({ board, i }) => paint(board, i === k ? 'red' : 'paper')); was = k; } });
  }

  // ---------- the Story Narration's scoring: three rows as stacks of points ----------
  {
    const X = ST.rubric, R = M.RUBRIC;
    const rb = asm('rubric', root, { title: "Las pautas de calificación", sub: "8 puntos en tres filas" });
    const pts = R.flatMap(([name, n], i) => Array.from({ length: n }, (_, j) => { const m = part(rb, box(2.4, 0.4, 1.4, 0.04), { pal: 'paper', name: `${name}, punto ${j + 1}`, pos: [X + (i - 1) * 3.4, 0.2 + j * 0.46, 0] }); m.userData.home = null; return { m, i, j }; }));
    let r = M.rubricU(0);
    labels.push(...R.map(([name, n], i) => mark(`${name} · ${n}`, () => V(X + (i - 1) * 3.4, 0.1, 1.4), 'tick')));
    ups.push(s => { r = M.rubricU(M.U(s, 'rubric')); pts.forEach(({ m, i, j }) => { const v = smooth(j / 3, (j + 1) / 3, r[i]); show(m, v); paint(m, v > 0.9 ? 'red' : 'paper'); }); });
  }

  // ---------- 2.B.5 typing: one pinyin, several characters; the right one rises red ----------
  {
    const X = ST.type;
    const ty = asm('type', root, { title: "Escribir en chino con teclado", sub: "escribe el pinyin, elige el carácter" });
    const T = tiles(ty, [1, 1, 1], { at: [X, 0, 0], studs: false, unit: 1, pad: 0.8, gap: 0.4, d: 1.6, name: k => `Candidata ${k + 1}` });
    let p = M.typeU(0), was = '';
    const c = () => M.TYPE[p.k];
    labels.push(...[0, 1, 2].map(i => live(() => i < c().cands.length ? T.at(i, 0.25) : null, () => i === c().key && p.pick > 0.5 ? hue(zh(c().cands[i])) : zh(c().cands[i]), 'mark')),
      live(() => V(X, 2.6, 0), () => pinyin(c().py), "vec blue"),
      live(() => V(X, -0.2, 2.4), () => zh(c().s.replace('___', p.pick > 0.5 ? hue(c().cands[c().key]) : '＿')), 'mark'));
    ups.push(s => {
      p = M.typeU(M.U(s, 'type'));
      [0, 1, 2].forEach(i => T.lift(i, i === c().key ? 0.8 * p.pick : 0));
      const st = `${p.k}${p.pick > 0.5}`; if (st === was) return; was = st;
      [0, 1, 2].forEach(i => { show(T.tiles[i].g, i < c().cands.length ? 1 : 0); T.paint(i, i === c().key && p.pick > 0.5 ? 'red' : 'blue'); });
    });
  }

  // ---------- the whole exam: six parts as bars, their share of the score ----------
  {
    const X = ST.exam, F = M.EXAM;
    const ex = asm('exam', root, { title: "El examen de AP Chinese", sub: "Sección I respuesta libre 50%, Sección II opción múltiple 50%" });
    slab(ex, 18, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "El examen" });
    const xs = i => X + (i - 2.5) * 2.8 + (i > 3 ? 0.8 : 0), k = 0.16;
    const bars = F.map((f, i) => { const b = part(ex, box(2, 1, 1.4, 0.04), { pal: f.sec === 'I' ? 'blue' : 'red', name: `${f.q}: ${f.share}%`, ex: [0, 0, 0.6] }); b.userData.home = null; return b; });
    let h = M.examU(0);
    labels.push(...F.map((f, i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + f.share * k + 0.5, 0) : null, () => `${f.share}%`, 'mark')),
      ...F.map((f, i) => mark(f.q, () => V(xs(i), 0.1, 1.9 + (i % 2) * 0.5), 'tick')));
    ups.push(s => { h = M.examU(M.U(s, 'exam')); bars.forEach((b, i) => { const y = Math.max(F[i].share * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
