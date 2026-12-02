// The figure: families and communities as paper, one scene per idea, spread along +x. Where Mandarin is spoken, as map
// relief; a reunion dinner's round table standing on its perspective; an email as a leaf; a community center's
// instructions as sheets dealt in order; a survey's bars; the four tones as pitch contours on graph paper, and the tone
// changes; a family as pawns; measure words and word order as rows of paper tiles; the Project Q&A as questions passed
// across a gap; an exam set as a passage and five sheets.
// Colour code: red is what the page tests (a place where Mandarin is official, the perspective, the main idea, the
// step, the tone being said, the relative named, the measure word, the time word moving, the question asked); blue is
// what it answers to (a community where it is spoken, the details, the written tone, the noun, the verb).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { tiles, register, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, ppp: 60, read: 100, guide: 140, chart: 180, tones: 220, sandhi: 260, kin: 300, measure: 340, order: 380, circ: 420, qa: 460, sets: 500 };
const { smooth } = M;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
const zh = t => `<span lang="zh-Hans">${t}</span>`;
const hue = t => `<span style="color:var(--red)">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: where Mandarin is official (red) and a large community's language (blue), a place at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Asia oriental y sudoriental", sub: "como relieve de papel" });
    const map = hexMap(land, 'asia', { at: [X, 0, 0], width: 40, crop: [72, 136, -6, 54], graticule: 10 });
    const L = M.PLACES.map((p, i) => map.layer(asm(`p${i}`, root, { title: p.name, sub: `${p.zh}: ${p.says} (${p.en})` }),
      { pal: p.official ? 'red' : 'blue', name: p.name, where: t => p.has.includes(t.country) }));
    const mid = L.map(l => { const n = l.tiles.length; return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    let r = M.mapU(0);
    labels.push(...M.PLACES.map((p, i) => live(() => r[i] > 0.5 ? mid[i].clone().add(V(i === 2 ? -2.4 : 0, 0, i === 2 ? 1.4 : -1.2)) : null, () => zh(p.says), p.official ? "vec red" : "vec blue")));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); L.forEach((l, i) => l.all(r[i])); map.flush(); });
  }

  // ---------- 3.A.1 the reunion dinner: the dishes and the gathering stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 9, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "Los productos", sub: M.PPP[0].eg });
    const table = group(pr, [X, 0.5, 0]);
    part(table, cyl(2.2, 0.16, 48), { pal: 'paper', name: "La mesa redonda", pos: [0, 1.0, 0] });
    part(table, cyl(0.12, 0.9, 12), { pal: 'dark', name: "La mesa redonda", pos: [0, 0.45, 0] });
    [[0, 0, 0.55], [-1.1, 0.5, 0.36], [1.1, 0.5, 0.36], [-0.6, -1.1, 0.36], [0.6, -1.1, 0.36], [0, 1.3, 0.36]]
      .forEach(([x, z, r], i) => part(table, cyl(r, 0.08, 24), { pal: 'blue', name: i ? "Un plato de dumplings" : "Un pescado entero", pos: [x, 1.13, z] }));
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const folk = Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return { p: pawn(pa, { name: "La familia en la mesa", s: 2.0, pos: [X, 0.5, 0] }), a, i }; });
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.4, -1.6) : null, () => `产品 · ${zh('饺子、鱼')}`, "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.6, 1.8, 3) : null, () => `习俗 · ${zh('回家团圆')}`, 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 4.2) : null, () => `观念 · ${zh('团圆')}`, "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(table, a);
      // the family comes home from far off to sit round the table
      folk.forEach(f => { const k = smooth(f.i / 8 * 0.7, f.i / 8 * 0.7 + 0.3, b), R = lerp(7, 3.1, k); f.p.position.set(X + R * Math.cos(f.a), 0.5, R * Math.sin(f.a)); show(f.p, k); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.B.1, 1.A.1 an email as a leaf: the main idea lit red, the details blue ----------
  {
    const X = ST.read;
    const ar = asm('letter', root, { title: `${M.LETTER.subject}`, sub: "un correo escrito para Atlas" });
    const A = leaf(ar, M.LETTER.lines.map(l => [...l].length), { pos: [X, 0, 0], width: 7.2, gap: 0.66, name: "El correo", lineName: i => `Oración ${i + 1}` });
    let p = M.readU(0);
    labels.push(live(() => p.main > 0.5 && p.back < 0.5 ? A.at(M.LETTER.main) : null, () => "主要意思 · idea principal", "vec red"),
      live(() => p.det > 0.5 && p.back < 0.5 ? A.at(M.LETTER.details[1]) : null, () => "细节 · detalles", "vec blue"),
      mark(`${zh(M.LETTER.subject)}`, () => V(X, A.height + 0.5, 0), 'board'));
    let was = '';
    ups.push(s => {
      p = M.readU(M.U(s, 'read'));
      const st = `${p.main > 0.5 && p.back < 0.5}|${p.det > 0.5 && p.back < 0.5}`;
      if (st === was) return; was = st;
      const [m, d] = st.split('|').map(x => x === 'true');
      A.mark(M.LETTER.main, m ? 'red' : 'paper'); M.LETTER.details.forEach(i => A.mark(i, d ? 'blue' : 'paper'));
    });
  }

  // ---------- 1.B.1 instructional guidance: a recorded notice, its steps dealt out in order ----------
  {
    const X = ST.guide;
    const ra = asm('notice', root, { title: "El aviso grabado", sub: "las instrucciones de un centro comunitario (escritas para Atlas)" });
    part(ra, box(1.8, 1.1, 0.9, 0.12), { pal: 'paper', name: "El hablante", pos: [X - 6.4, 0.55, 0] });
    part(ra, cyl(0.34, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 6.4, 0.6, 0.47], rot: [Math.PI / 2, 0, 0] });
    const st = asm('steps', root, { title: "Los escalones", sub: "en el orden en que los da el aviso" });
    const S = stack(st, 4, { at: [X - 3.2, 0, 0], w: 3.2, d: 1.5, out: 0, names: k => `Paso ${k + 1}: ${M.GUIDE.steps[k][1]}` });
    let g = M.guideU(0), was = -1;
    const now = () => { let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...M.GUIDE.steps.map(([z, en], k) => live(() => g[k] > 0.5 ? S.at(k, 0.3).add(V(-1.6, 0.1, 0)) : null, () => `${k + 1} · ${zh(z)}`, 'mark')));
    ups.push(s => {
      g = M.guideU(M.U(s, 'guide'));
      g.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 2 + k * 0.1, v), lerp(m.base, 0.1, v), lerp(0, -2.4 + 1.6 * k, v)); });
      const k = now(); if (k !== was) { for (let i = 0; i < 4; i++) S.paint(i, i === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- 1.A.1 audio and chart: the survey's bars rise, the one the report singles out in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.07;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([z, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "la fila que destaca el reportaje" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "El reportaje de radio", sub: "un reportero y un padre en Chengdu (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 7.6, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 7.6, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([z, en, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([z], i) => mark(zh(z), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 2.B.3 the four tones on graph paper: each syllable's pitch over its time, traced in red as it is said ----------
  {
    const X = ST.tones, n = M.MA.length, S = M.SLOT;
    const tb = asm('tones', root, { title: "Los cuatro tonos", sub: "altura (de 1 baja a 5 alta) a lo largo del tiempo de cada sílaba" });
    const B = graphBoard(tb, { at: [X - n * S / 2 * 1.6, 0, 0], x: [0, n * S], y: [0, 5.5], unit: [1.6, 1], grid: [S, 1], ticks: [100, 1], axes: true });
    const fn = (i, t) => M.MA[i].tone ? M.TONE[M.MA[i].tone - 1](t) : M.NEUTRAL;
    const span = i => M.MA[i].tone ? [i * S + 0.15, i * S + 1.15] : [i * S + 0.15, i * S + 0.5];
    M.MA.forEach((m, i) => { const [a, b] = span(i); curve(B, tb, x => fn(i, (x - a) / (b - a)), a, b, { pal: 'dark', tone: 'mid', name: `${m.zh} ${pinyin(m.py)}: ${m.chao}`, r: 0.05 }); });
    const say = asm('said', root, { title: "El tono que se dice", sub: "trazado mientras la voz se mueve" });
    const red = liveCurve(B, say, { pal: 'red', name: "La altura ahora", r: 0.08 }), head = dot(say, { pal: 'red', r: 0.16, name: "La voz" });
    let at = { k: 0, u: 0 };
    const sweep = () => smooth(0.1, 0.6, at.u);
    labels.push(...B.tickLabels({ xName: 'time', yName: 'pitch', xTicks: false }),
      ...M.MA.map((m, i) => live(() => B.P(span(i)[0] + 0.4, 5.3, 0.1), () => `${i === at.k ? hue(zh(m.zh)) : zh(m.zh)} ${pinyin(m.py)}`, 'mark')),
      ...M.MA.map((m, i) => mark(m.tone ? `${m.tone} · ${m.chao}` : 'neutral', () => B.P(span(i)[0] + 0.4, -0.35, 0.1), 'tick')));
    ups.push(s => {
      at = M.turn(s, 'tones', n);
      const [a, b] = span(at.k), e = a + (b - a) * Math.max(sweep(), 0.02);
      red.set(x => fn(at.k, (x - a) / (b - a)), a, e); red.visible = sweep() > 0.02 && at.u < 0.95;
      head.position.copy(B.P(e, fn(at.k, (e - a) / (b - a)), 0.12)); head.visible = red.visible;
    });
  }

  // ---------- 2.B.3 tone changes: the first syllable's written tone (blue) bends into the tone that is said (red) ----------
  {
    const X = ST.sandhi, S = M.SLOT;
    const tb = asm('sandhi', root, { title: "Cambio de tono", sub: "escrito de una manera, dicho de otra" });
    const B = graphBoard(tb, { at: [X - S * 1.6, 0, 0], x: [0, 2 * S], y: [0, 5.5], unit: [1.6, 1], grid: [S, 1], ticks: [100, 1] });
    const sp = asm('spoken', root, { title: "Lo que se dice", sub: "el tono de la primera sílaba tal como se pronuncia" });
    const ghost = liveCurve(B, tb, { pal: 'blue', name: "El tono escrito", r: 0.05 }), said = liveCurve(B, sp, { pal: 'red', name: "El tono hablado", r: 0.08 });
    const second = liveCurve(B, tb, { pal: 'dark', tone: 'mid', name: "La segunda sílaba", r: 0.05 });
    let p = M.sandhiU(0);
    const T = (n, t) => M.TONE[n - 1](t);
    labels.push(...B.tickLabels({ xName: 'time', yName: 'pitch', xTicks: false }),
      ...[0, 1].map(j => live(() => B.P(j * S + 0.55, 5.3, 0.1), () => { const e = M.SANDHI[p.k]; return `${zh(e.zh[j])} ${j === 0 && p.m > 0.5 ? hue(pinyin(e.said.split(' ')[0])) : pinyin(e.py[j])}`; }, 'mark')),
      live(() => B.P(S * 1.0, -0.4, 0.1), () => `${M.SANDHI[p.k].tones.join(' + ')} → ${p.m > 0.5 ? `${M.SANDHI[p.k].to} + ${M.SANDHI[p.k].tones[1]}` : '…'}`, 'tick'));
    ups.push(s => {
      p = M.sandhiU(M.U(s, 'sandhi'));
      const e = M.SANDHI[p.k], a = 0.15, b = 1.15;
      ghost.set(x => T(e.tones[0], (x - a) / (b - a)), a, b);
      said.set(x => lerp(T(e.tones[0], (x - a) / (b - a)), T(e.to, (x - a) / (b - a)), p.m), a, b); said.visible = p.m > 0.02;
      second.set(x => T(e.tones[1], (x - S - a) / (b - a)), S + a, S + b);
    });
  }

  // ---------- 2.A.2 a family in three generations; a red line walks from 我 to each relative ----------
  {
    const X = ST.kin, Z = [-3.4, 0, 3.4];
    const fam = asm('family', root, { title: "Una familia", sub: "tres generaciones, ambos lados" });
    slab(fam, 13.6, 0.2, 10, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La familia" });
    const P = Object.fromEntries(M.KIN.map(t => [t.key, { t, g: pawn(fam, { name: `${t.zh} (${t.en})`, s: 2.0, pal: t.key === 'wo' ? 'blue' : 'paper', pos: [X + t.x, 0.2, Z[t.gen]] }) }]));
    M.TIES.forEach(([a, b]) => { const r = rod(fam, { r: 0.03, pal: 'dark', tone: 'lo', name: "Parentesco" }); setRod(r, P[a].g.position.clone().add(V(0, 0.4, 0)), P[b].g.position.clone().add(V(0, 0.4, 0))); });
    const wk = asm('walk', root, { title: "Desde 我", sub: "cada pariente nombrado como lo haría el hablante" });
    const line = rod(wk, { r: 0.07, pal: 'red', name: "La relación" });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...M.KIN.map(t => live(() => P[t.key].g.position.clone().add(V(0, 1.9, 0)), () => t.key === M.WALK[at.k] ? hue(zh(t.zh)) : zh(t.zh), t.key === 'wo' ? "vec blue" : 'mark')),
      mark("lado del padre", () => V(X - 3.6, 0.2, -5.6), 'tick'), mark("lado de la madre", () => V(X + 3.6, 0.2, -5.6), 'tick'));
    ups.push(s => {
      at = M.turn(s, 'kin', M.WALK.length);
      const to = P[M.WALK[at.k]].g.position, from = P.wo.g.position, g = smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u));
      setRod(line, from.clone().add(V(0, 1.2, 0)), from.clone().lerp(to, Math.max(g, 1e-3)).add(V(0, 1.2, 0)));
      if (was !== at.k) { M.WALK.forEach(w => paintAll(P[w].g, w === M.WALK[at.k] ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.A.1 measure words: number, measure word (red), noun (blue), one phrase after another ----------
  {
    const X = ST.measure, F = M.MEASURE;
    const lens = ['n', 'm', 'noun'].map(k => Math.max(...F.map(f => f[k].length)) * 2.4);
    const ms = asm('measure', root, { title: "Un clasificador", sub: "número + clasificador + sustantivo" });
    const T = tiles(ms, lens, { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => ["El número", "El clasificador", "El sustantivo"][k] });
    T.paint(1, 'red'); T.paint(2, 'blue');
    let t = { k: 0, u: 0 }, p = M.measureU(0);
    const cur = () => F[p.swap > 0.5 ? t.k : (t.k + F.length - 1) % F.length];
    labels.push(...['n', 'm', 'noun'].map((key, i) => live(() => T.at(i, 0.25), () => zh(cur()[key]), i === 1 ? "vec red" : i === 2 ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.4), () => `${pinyin(cur().py)} · ${cur().en}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'measure', F.length); p = M.measureU(t.u);
      [0, 1, 2].forEach(i => T.lift(i, (i === 1 ? 0.7 : 0.4) * Math.sin(Math.PI * smooth(i * 0.1, 0.7 + i * 0.1, p.swap))));
    });
  }

  // ---------- 2.A.1 word order: the time, place and company move in front of the verb ----------
  {
    const X = ST.order, W = M.ORDER.words;
    const os = asm('sentence', root, { title: "Orden de palabras", sub: "sujeto, tiempo, lugar, con quién y luego el verbo" });
    const T = tiles(os, W.map(w => w[0].length * 2.6), { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => `${W[k][2]}: ${W[k][1]}` });
    T.paint(4, 'red'); T.paint(1, 'blue');
    // each word's x in a given order, from the tiles' own widths
    const xs = order => { const out = []; const ws = order.map(i => T.w(i)); let x = -(ws.reduce((a, b) => a + b, 0) + 0.3 * (ws.length - 1)) / 2; order.forEach((i, j) => { out[i] = x + ws[j] / 2; x += ws[j] + 0.3; }); return out; };
    const E = xs(M.ORDER.english), C = xs(M.ORDER.chinese);
    let p = M.orderU(0);
    labels.push(...W.map(([z, en], i) => live(() => T.at(i, 0.25), () => zh(z), i === 4 ? "vec red" : i === 1 ? "vec blue" : 'mark')),
      ...W.map(([z, en], i) => live(() => T.at(i, -0.5).add(V(0, 0, 1.1)), () => en, 'tick')),
      live(() => V(X, -0.2, -1.8), () => p.move > 0.5 && p.back < 0.5 ? "Chino: el verbo va al final" : "Español: el verbo va en segundo lugar", 'tick'));
    ups.push(s => {
      p = M.orderU(M.U(s, 'order'));
      const m = p.move * (1 - p.back);
      W.forEach((_, i) => { T.tiles[i].g.position.x = lerp(E[i], C[i], m); T.lift(i, i === 1 || i === 0 ? 0 : 0.9 * Math.sin(Math.PI * m)); });
    });
  }

  // ---------- 2.B.1 circumlocution: a missing word, and a description of it laid into the gap ----------
  {
    const X = ST.circ, w = [M.GAP.before[0], M.GAP.before[1], ...M.GAP.fill];
    const cs = asm('circ', root, { title: "Circunlocución", sub: "di qué es, cuando no tienes la palabra" });
    const T = tiles(cs, w.map(x => x.length * 2.4), { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => k < 2 ? "La oración" : "La descripción" });
    const fill = M.GAP.fill.map((_, i) => i + 2);
    fill.forEach(k => T.paint(k, 'blue'));
    const ms = asm('missing', root, { title: "La palabra que falta", sub: `el hablante no sabe ${M.GAP.missing} (${M.GAP.en})` });
    const x0 = T.x(2) - T.w(2) / 2, x1 = T.x(w.length - 1) + T.w(w.length - 1) / 2;
    const hole = part(ms, box(x1 - x0, 0.6, 1.4, 0.06), { pal: 'red', name: "La palabra que falta", pos: [(x0 + x1) / 2, 0.3, 0] });
    hole.userData.home = null;
    let p = M.circU(0);
    labels.push(...w.map((t, k) => live(() => fill.includes(k) ? (p.fill > 0.5 && p.back < 0.5 ? T.at(k, 0.25) : null) : T.at(k, 0.25), () => zh(t), fill.includes(k) ? "vec blue" : 'mark')),
      live(() => p.ask > 0.5 && p.fill < 0.5 ? V((x0 + x1) / 2, 1.3, 0) : null, () => '?', "vec red"));
    ups.push(s => {
      p = M.circU(M.U(s, 'circ'));
      const f = p.fill * (1 - p.back);
      fill.forEach((k, i) => { const v = smooth(i / fill.length * 0.6, i / fill.length * 0.6 + 0.4, f); show(T.tiles[k].g, v); T.lift(k, 1.5 * (1 - v)); });
      hole.scale.set(1, Math.max(p.ask * (1 - f), 1e-3), 1); hole.position.y = 0.3 * p.ask * (1 - f); hole.visible = p.ask * (1 - f) > 0.01;
    });
  }

  // ---------- the Project Q&A: four questions cross from the interlocutor to the student ----------
  {
    const X = ST.qa;
    const pp = asm('people', root, { title: "El interlocutor y tú", sub: "una voz grabada pregunta; respondes en 40 segundos" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "El interlocutor", b: "Tú" });
    R.set(8, 0);
    const qs = asm('questions', root, { title: "Cuatro preguntas", sub: "cada una oída dos veces, nunca vista de antemano" });
    const S = stack(qs, 4, { at: [X - 2.6, 0.2, 2.2], w: 1.6, d: 1.2, out: 5.2, names: k => `Pregunta ${k + 1}` });
    let q = M.qaU(0), was = -1;
    labels.push(live(() => R.at(0, 3.0), () => 'interlocutor', "vec blue"), live(() => R.at(1, 3.0), () => zh('你'), 'mark'),
      live(() => S.at(q.k, 0.5), () => `${zh('问题')} ${q.k + 1}`, "vec red"));
    ups.push(s => {
      q = M.qaU(M.U(s, 'qa'));
      for (let k = 0; k < 4; k++) S.set(k, k === q.k ? q.out : 0);
      if (was !== q.k) { for (let k = 0; k < 4; k++) S.paint(k, k === q.k ? 'red' : 'paper'); was = q.k; }
    });
  }

  // ---------- the exam's multiple choice: one source, five questions dealt beside it ----------
  {
    const X = ST.sets;
    const ps = asm('passage', root, { title: "La fuente", sub: "un artículo, correo, anuncio, cuento, gráfico o grabación" });
    leaf(ps, [24, 30, 28, 30, 16, 0, 26, 30, 20], { pos: [X - 3.6, 0, 0], width: 4.4, gap: 0.5, name: "La fuente" });
    const qs = asm('five', root, { title: "Cinco preguntas", sub: "cada serie del examen tiene cinco, en inglés" });
    const S = stack(qs, 5, { at: [X + 0.6, 0, 1.4], w: 2.2, d: 1.5, out: 3.4, names: k => `Pregunta ${k + 1}` });
    let f = M.setsU(0);
    labels.push(...[0, 1, 2, 3, 4].map(k => live(() => f[k] > 0.5 ? S.at(k, 0.4) : null, () => `${k + 1}`, 'tick')));
    ups.push(s => { f = M.setsU(M.U(s, 'sets')); f.forEach((v, k) => { S.set(k, v); S.sheets[k].position.z = 1.4 * v * (k - 2) / 2; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
