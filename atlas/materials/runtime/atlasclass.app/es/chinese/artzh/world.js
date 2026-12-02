// The figure: art and creativity as paper, one scene per idea, spread along +x. Places of artistic heritage pinned on
// the map; a New Year door whose 福 turns upside down on its perspective; a museum's visitors as bars; a trend traced on
// graph paper; a talk's five parts dealt as sheets; connectors and clauses, measure words and 是……的 as rows of
// tiles; a poem as a grid of character tiles with its rhymes and parallel lines; a line read aloud as pitch on graph
// paper; an idiom's four characters; sources tied to claims; the presentation's rubric as blocks of points; Section I's
// four tasks.
// Colour code: red is what the page tests (the site, the perspective, the data point asked about, the line being
// traced, the opening word, the connector, the measure word, the detail between 是 and 的, the rhyme, the pitch now, the
// eye of the dragon, the tie, the rubric row); blue is what it answers to (the product, the other bars, the noun, 是
// and 的, the parallel words, the sources).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { tiles, stack, columns, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

export const ST = { map: 0, ppp: 60, bars: 100, trend: 140, talk: 180, link: 220, measure: 260, shide: 300, poem: 340, voice: 380, idiom: 420, research: 460, rubric: 500, frq: 540 };
const { smooth } = M;
const zh = t => `<span lang="zh-Hans">${t}</span>`;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
const TW = { studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4 };   // character tiles: width from the character count

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: four places of artistic heritage pinned, lit one at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "China y sus vecinos", sub: "como relieve de papel" });
    const map = hexMap(land, 'asia', { at: [X, 0, 0], width: 40, crop: [72, 136, -6, 54], graticule: 10 });
    const pins = M.SITES.map((s, i) => map.pin(asm(`s${i}`, root, { title: `${s.zh} · ${s.en}`, sub: `${s.where}; Lista del Patrimonio Mundial ${s.year}` }), s.lon, s.lat, { pal: 'dark', name: s.en, s: 5 }));
    const heads = pins.map(p => p.children.find(o => o.geometry?.type === 'SphereGeometry'));
    let r = M.mapU(0), was = '';
    labels.push(...M.SITES.map((s, i) => live(() => r[i] > 0.5 ? pins[i].top().add(V(0, 1.6, 0)) : null, () => zh(s.zh), "vec red")));
    ups.push(s => {
      r = M.mapU(M.U(s, 'map'));
      pins.forEach((p, i) => { p.scale.setScalar(1 + 0.5 * r[i]); });
      // a place lights red as it comes in, and stays lit until the run closes
      const st = r.map(v => v > 0.5).join(); if (st !== was) { heads.forEach((h, i) => paint(h, r[i] > 0.5 ? 'red' : 'dark')); was = st; }
    });
  }

  // ---------- 3.A.1 a New Year door: the 福 (product) is turned upside down (practice) on its perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 4, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "Los productos", sub: M.PPP[0].eg });
    const door = group(pr, [X, 0.5, 0]);
    part(door, box(2.2, 5, 0.25, 0.04), { pal: 'paper', name: "La puerta izquierda", pos: [-1.15, 2.5, 0] });
    part(door, box(2.2, 5, 0.25, 0.04), { pal: 'paper', name: "La puerta derecha", pos: [1.15, 2.5, 0] });
    // the paper-cuts on the window beside it: a square sheet with a cut-out ring
    part(door, box(1.6, 1.6, 0.06, 0.02), { pal: 'blue', name: "Un recorte de papel (窗花)", pos: [-3.6, 3.2, 0.1] });
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const fu = group(pa, [X, 3.3, 0.2]);
    const sq = part(fu, box(1.5, 1.5, 0.06, 0.02), { pal: 'blue', name: "El 福", rot: [0, 0, Math.PI / 4] }); sq.userData.home = null;
    let p = M.pppU(0), turned = 0;
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 3.3, 0.5) : null, () => `<span lang="zh-Hans" style="display:inline-block;transform:rotate(${180 * turned}deg)">福</span>`, "vec blue"),
      live(() => p.a > 0.5 && p.back < 0.5 ? V(X - 3.6, 5.1, 0.2) : null, () => `产品 · ${zh('窗花')}`, 'mark'),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 3.2, 4.6, 0.2) : null, () => `习俗 · ${zh('倒贴福字')}`, 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 4.6, 0.4, 2.4) : null, () => `观念 · ${zh('福到了')}`, "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), c = p.c * (1 - p.back);
      turned = p.b * (1 - p.back);
      show(door, a); show(fu, a); fu.rotation.z = Math.PI * turned;
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.A.2 article and chart: the museum's visitors a year, the low and the high bars lit ----------
  {
    const X = ST.bars, rows = M.VISITS.rows, W = 1.6, G = 0.8, k = 0.04;
    const ch = asm('chart', root, { title: M.VISITS.title, sub: "un museo de la ciudad (hipotético)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const bars = rows.map(([y, v], i) => {
      const lit = i === M.LOW || i === M.HIGH;
      const a = lit ? asm(i === M.LOW ? 'low' : 'high', root, { title: `${y}: ${v} ${M.VISITS.unit}`, sub: i === M.LOW ? "los menos visitantes" : `${M.TIMES} veces los menos` }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: lit ? 'red' : 'blue', name: `${y}: ${v}`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    let h = M.barsU(0);
    labels.push(...rows.map(([y, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}`, i === M.LOW || i === M.HIGH ? "vec red" : 'mark')),
      ...rows.map(([y], i) => mark(`${y}`, () => V(xs(i), 0.1, 1.9), 'tick')),
      live(() => h.at(-1) > 0.5 ? V(X, 0.2 + rows[M.HIGH][1] * k + 1.6, 0) : null, () => `${rows[M.HIGH][0]} = ${M.TIMES} × ${rows[M.LOW][0]} · ${zh('四倍')}`, 'tick'));
    ups.push(s => {
      h = M.barsU(M.U(s, 'bars'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][1] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 1.A.2 a trend on graph paper: traced year by year, the dip and the doubling lit ----------
  {
    const X = ST.trend, R = M.TREND.rows, y0 = R[0][0];
    const tb = asm('trend', root, { title: "Alumnos en clases de artes tradicionales", sub: "porcentaje de alumnos de primaria de una ciudad (hipotético)" });
    const B = graphBoard(tb, { at: [X - 6 * 1.4 / 2, 0, 0], x: [0, 6], y: [0, 35], unit: [1.4, 0.16], grid: [1, 5], ticks: [1, 10] });
    // straight segments between the data points, as the chart draws them
    const f = x => { const i = Math.min(Math.floor(x), R.length - 2), t = x - i; return lerp(R[i][1], R[i + 1][1], t); };
    curve(B, tb, f, 0, 6, { pal: 'dark', tone: 'lo', name: "Toda la tendencia", r: 0.03 });
    const tr = asm('traced', root, { title: "La tendencia, trazada", sub: `${R[0][1]}% en ${y0} a ${R.at(-1)[1]}% en ${R.at(-1)[0]}: se duplicó` });
    const red = liveCurve(B, tr, { pal: 'red', name: "La tendencia hasta ahora", r: 0.07 }), head = dot(tr, { pal: 'red', r: 0.14, name: "Este año" });
    const pts = R.map(([, v], i) => { const d = dot(tb, { pal: 'blue', r: 0.1, name: `${R[i][0]}: ${v}%` }); d.position.copy(B.P(i, v, 0.06)); return d; });
    let p = M.trendU(0);
    const end = () => 6 * Math.max(p.draw, 0.01) * (1 - p.back);
    labels.push(...B.tickLabels({ xName: 'year', yName: '%', xTicks: false }),
      ...R.map(([y], i) => mark(`${y}`, () => B.P(i, -2.2, 0.1), 'tick')),
      live(() => end() > 2.2 ? B.P(2, R[2][1] - 4, 0.1) : null, () => `${zh('下降')} · cayó`, "vec blue"),
      live(() => end() > 5.9 ? B.P(6, R[6][1] + 3.5, 0.1) : null, () => `${zh('翻了一番')} · ×${M.DOUBLE}`, "vec red"));
    ups.push(s => {
      p = M.trendU(M.U(s, 'trend'));
      const e = end(); red.set(f, 0, e); red.visible = e > 0.05; head.position.copy(B.P(e, f(e), 0.12)); head.visible = red.visible;
      pts.forEach((d, i) => { d.visible = i <= e + 1e-6; });
    });
  }

  // ---------- 1.B.4 a talk in five parts, dealt in order; the part being given is red ----------
  {
    const X = ST.talk;
    const tk = asm('parts', root, { title: "Las cinco partes de la charla", sub: "introducción, tres puntos, conclusión" });
    const S = stack(tk, 5, { at: [X - 2.6, 0, 0], w: 3.2, d: 1.4, out: 0, names: k => `${M.PARTS[k][1]}: ${M.PARTS[k][0]}` });
    let g = M.talkU(0), was = -2;
    const now = () => { let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...M.PARTS.map(([z, en], k) => live(() => g[k] > 0.5 ? S.at(k, 0.3).add(V(-1.6, 0.1, 0)) : null, () => `${k === now() ? hue(zh(z)) : zh(z)} · ${en}`, 'mark')));
    ups.push(s => {
      g = M.talkU(M.U(s, 'talk'));
      g.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 2.4, v), lerp(m.base, 0.1, v), lerp(0, -3.2 + 1.6 * k, v)); });
      const k = now(); if (k !== was) { for (let i = 0; i < 5; i++) S.paint(i, i === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- 2.D.2 cohesive devices: a pair of connectors (red) holding two clauses ----------
  {
    const X = ST.link, F = M.LINKS, keys = ['a', 'c1', 'b', 'c2'];
    const lens = keys.map(k => Math.max(...F.map(f => f[k].length)) * 2.4);
    const lk = asm('link', root, { title: "Un conector en pareja", sub: "una palabra ante cada cláusula" });
    const T = tiles(lk, lens, { at: [X, 0, 0], ...TW, name: k => ["El primer conector", "La primera cláusula", "El segundo conector", "La segunda cláusula"][k] });
    T.paint(0, 'red'); T.paint(2, 'red');
    let t = { k: 0, u: 0 }, p = M.linkU(0);
    const cur = () => F[t.k];
    labels.push(...keys.map((key, i) => live(() => T.at(i, 0.25), () => zh(cur()[key]), i % 2 ? 'mark' : "vec red")),
      live(() => V(X, -0.2, 2.4), () => `${pinyin(cur().py)} · ${cur().en}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'link', F.length); p = M.linkU(t.u);
      const up = 0.6 * p.lift * (1 - p.back);
      T.lift(0, up); T.lift(2, up);
    });
  }

  // ---------- 2.A.1 measure words for art: number, measure word (red), noun (blue) ----------
  {
    const X = ST.measure, F = M.MEASURE;
    const lens = ['n', 'm', 'noun'].map(k => Math.max(...F.map(f => f[k].length)) * 2.4);
    const ms = asm('measure', root, { title: "Un clasificador", sub: "número + clasificador + sustantivo" });
    const T = tiles(ms, lens, { at: [X, 0, 0], ...TW, name: k => ["El número", "El clasificador", "El sustantivo"][k] });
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

  // ---------- 2.A.1 是……的: 是 and 的 (blue) frame the detail (red), when, where or how ----------
  {
    const X = ST.shide, F = M.SHIDE;
    const lens = [0, 1, 2, 3, 4].map(k => Math.max(...F.map(f => f.w[k].length)) * 2.4);
    const sd = asm('shide', root, { title: "是……的", sub: "el cuándo, dónde o cómo de algo hecho" });
    const T = tiles(sd, lens, { at: [X, 0, 0], ...TW, name: k => ["El sujeto", '是', "El detalle", "El verbo", '的'][k] });
    T.paint(1, 'blue'); T.paint(4, 'blue'); T.paint(2, 'red');
    let t = { k: 0, u: 0 };
    labels.push(...[0, 1, 2, 3, 4].map(i => live(() => T.at(i, 0.25), () => zh(F[t.k].w[i]), i === 2 ? "vec red" : i === 1 || i === 4 ? "vec blue" : 'mark')),
      live(() => T.at(2, -0.5).add(V(0, 0, 1.2)), () => F[t.k].focus, 'tick'),
      live(() => V(X, -0.2, 2.6), () => F[t.k].en, 'tick'));
    ups.push(s => { t = M.turn(s, 'shide', F.length); T.lift(2, 0.6 * Math.sin(Math.PI * smooth(0.05, 0.5, t.u))); });
  }

  // ---------- literary text: the poem as a grid of character tiles; the rhymes red, the parallel words blue ----------
  {
    const X = ST.poem, P = M.POEM;
    const pm = asm('poem', root, { title: `${P.title} · ${P.author}`, sub: "cuatro versos de cinco caracteres" });
    const rows = P.lines.map((l, r) => tiles(pm, [...l].map(() => 1), { at: [X, 0, -3 + 2 * r], studs: false, unit: 0.6, pad: 0.6, gap: 0.24, d: 1.4, name: i => `Verso ${r + 1}: ${l[i]}` }));
    let p = M.poemU(0), was = '';
    labels.push(...P.lines.flatMap((l, r) => [...l].map((c, i) => mark(zh(c), () => rows[r].at(i, 0.25)))),
      ...P.lines.map((l, r) => mark(`${r + 1}`, () => rows[r].at(0, 0).add(V(-1.2, -0.3, 0)), 'tick')),
      live(() => p.rhyme > 0.5 && p.back < 0.5 ? rows[3].at(4, 0).add(V(1.6, -0.3, 0)) : null, () => '-ang', "vec red"));
    ups.push(s => {
      p = M.poemU(M.U(s, 'poem'));
      const r = p.rhyme > 0.5 && p.back < 0.5, q = p.pair > 0.5 && p.back < 0.5, st = `${r}${q}`;
      P.rhyme.forEach(([a, i]) => rows[a].lift(i, 0.4 * p.rhyme * (1 - p.back)));
      if (st === was) return; was = st;
      P.rhyme.forEach(([a, i]) => rows[a].paint(i, r ? 'red' : 'paper'));
      P.pair.forEach(([a, i]) => rows[a].paint(i, q ? 'blue' : 'paper'));
    });
  }

  // ---------- 2.B.4 a line read aloud: each syllable's tone on graph paper, the pause after the second ----------
  {
    const X = ST.voice, L = M.LINE, S = M.SLOT, n = L.zh.length;
    const x0 = i => i * S + (i >= L.pause ? M.GAP : 0) + 0.1, W = n * S + M.GAP;
    const vb = asm('voice', root, { title: "Un verso leído en voz alta", sub: "la altura sobre el tiempo, con la pausa tras la segunda sílaba" });
    const B = graphBoard(vb, { at: [X - W * 1.5 / 2, 0, 0], x: [0, W], y: [0, 5.5], unit: [1.5, 1], grid: [S, 1], ticks: [100, 1] });
    const fn = (i, t) => M.TONE[L.tones[i] - 1](t);
    L.zh.forEach((c, i) => curve(B, vb, x => fn(i, (x - x0(i)) / 0.95), x0(i), x0(i) + 0.95, { pal: 'dark', tone: 'mid', name: `${c}: tono ${L.tones[i]}`, r: 0.05 }));
    const pa = part(vb, box(M.GAP * 1.5 - 0.3, 0.3, 0.2, 0.04), { pal: 'blue', name: "La pausa", pos: [B.P(L.pause * S + M.GAP / 2, 0.3).x, B.P(0, 0.3).y, 0.1] });
    const said = asm('reading', root, { title: "La voz ahora", sub: "trazada mientras se lee el verso" });
    const red = liveCurve(B, said, { pal: 'red', name: "La altura ahora", r: 0.08 }), head = dot(said, { pal: 'red', r: 0.16, name: "La voz" });
    let u = 0;
    // the reading's position: syllable i and how far through it, from one 0..1 sweep over the line
    const at = () => { const k = Math.min(Math.floor(u * n), n - 1); return { k, t: u * n - k }; };
    labels.push(...B.tickLabels({ xName: 'time', yName: 'pitch', xTicks: false }),
      ...L.zh.map((c, i) => live(() => B.P(x0(i) + 0.45, 5.3, 0.1), () => `${at().k === i && u > 0.01 ? hue(zh(c)) : zh(c)} ${pinyin(M.POEM.py[0].split(' ')[i])}`, 'mark')),
      mark('pause', () => B.P(L.pause * S + M.GAP / 2, -0.4, 0.1), 'tick'));
    ups.push(s => {
      u = M.voiceU(M.U(s, 'voice'));
      const { k, t } = at(), a = x0(k), e = a + 0.95 * t;
      red.set(x => fn(k, (x - a) / 0.95), a, Math.max(e, a + 0.02)); red.visible = u > 0.01;
      head.position.copy(B.P(e, fn(k, t), 0.12)); head.visible = red.visible;
    });
  }

  // ---------- 2.A.3 an idiom: four characters lit in turn, the last, the eye, in red ----------
  {
    const X = ST.idiom, I = M.IDIOM;
    const id = asm('idiom', root, { title: "画龙点睛", sub: I.means });
    const T = tiles(id, I.zh.map(() => 2), { at: [X, 0, 0], studs: false, unit: 0.6, pad: 0.6, gap: 0.3, d: 1.6, name: i => `${I.zh[i]}: ${I.en[i]}` });
    const eye = asm('eye', root, { title: "睛 · el ojo", sub: "el punto que da vida al dragón" });
    const ball = part(eye, new THREE.SphereGeometry(0.3, 20, 14), { pal: 'red', name: "El ojo", pos: [T.x(3), 1.3, 0.3] }); ball.userData.home = null;
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...I.zh.map((c, i) => live(() => T.at(i, 0.25), () => `${zh(c)}`, i === 3 ? "vec red" : 'mark')),
      ...I.zh.map((c, i) => live(() => i <= t.k ? T.at(i, -0.5).add(V(0, 0, 1.3)) : null, () => `${pinyin(I.py[i])} · ${I.en[i]}`, 'tick')));
    ups.push(s => {
      t = M.turn(s, 'idiom', 4);
      for (let i = 0; i < 4; i++) T.lift(i, i === t.k ? 0.4 * Math.sin(Math.PI * smooth(0, 0.4, t.u)) : 0);
      show(ball, t.k === 3 ? smooth(0.2, 0.5, t.u) * (1 - smooth(0.9, 1, t.u)) : 0);
      if (t.k !== was) { for (let i = 0; i < 4; i++) T.paint(i, i === 3 && t.k === 3 ? 'red' : i <= t.k ? 'base' : 'paper'); was = t.k; }
    });
  }

  // ---------- 2.C.2 research: each claim tied to the source it came from ----------
  {
    const X = ST.research, R = M.RESEARCH;
    const rs = asm('sources', root, { title: "Fuentes y afirmaciones", sub: "el qipao: cada afirmación ligada a una fuente" });
    const C = columns(rs, 3, { at: [X, 0, 0], apart: 8, w: 3.6, names: (s, i) => s ? `Claim: ${R.claims[i][1]}` : `Source: ${R.sources[i][1]}` });
    let r = M.researchU(0);
    labels.push(...R.sources.map(([z], i) => mark(zh(z), () => C.at(0, i, 2.1), "vec blue")), ...R.claims.map(([z], i) => mark(zh(z), () => C.at(1, i, -2.1), 'mark')),
      mark('sources', () => C.top(0), 'tick'), mark('claims', () => C.top(1), 'tick'));
    ups.push(s => { r = M.researchU(M.U(s, 'research')); r.forEach((v, i) => C.tie(i, v)); });
  }

  // ---------- the Project Presentation: its 11 points as blocks, a rubric row lit at a time ----------
  {
    const X = ST.rubric;
    const rb = asm('rubric', root, { title: "La rúbrica", sub: `${M.POINTS} puntos en cinco filas` });
    const T = tiles(rb, M.ROWS.map(r => r[1] * 3), { at: [X, 0, 0], studs: false, unit: 0.4, pad: 0, gap: 0.3, d: 1.6, name: i => `${M.ROWS[i][0]}: ${M.ROWS[i][1]} puntos` });
    let k = 0, was = -1;
    labels.push(...M.ROWS.map((r, i) => live(() => T.at(i, 0.25), () => `${r[1]}`, i === k ? "vec red" : 'mark')),
      live(() => T.at(k, -0.5).add(V(0, 0, 1.4)), () => M.ROWS[k][0], 'tick'));
    ups.push(s => {
      k = M.rubricU(M.U(s, 'rubric')).k;
      const u = M.U(s, 'rubric') * M.ROWS.length % 1;
      M.ROWS.forEach((_, i) => T.lift(i, i === k ? 0.5 * Math.sin(Math.PI * smooth(0, 0.3, u)) + 0.3 * smooth(0.3, 0.5, u) * (1 - smooth(0.85, 1, u)) : 0));
      if (k !== was) { M.ROWS.forEach((_, i) => T.paint(i, i === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- Section I: the four free-response tasks, each a block as tall as its weight ----------
  {
    const X = ST.frq, F = M.FRQ, W = 2.2, G = 0.9, k = 0.18;
    const fr = asm('section', root, { title: "Sección I: respuesta libre", sub: "50% de la nota, en cuatro tareas" });
    slab(fr, F.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "Sección I" });
    const xs = i => X + (i - (F.length - 1) / 2) * (W + G);
    const bl = F.map((f, i) => { const b = part(fr, box(W, 1, 1.4, 0.04), { pal: i < 2 ? 'red' : 'blue', name: `${f.name}: ${f.weight}%` }); b.userData.home = null; return b; });
    let h = M.frqU(0);
    labels.push(...F.map((f, i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + f.weight * k + 0.5, 0) : null, () => `${f.weight}%`, i < 2 ? "vec red" : "vec blue")),
      ...F.map((f, i) => mark(f.name, () => V(xs(i), 0.1, 1.9), 'tick')),
      mark('speaking', () => V(xs(0.5), 0.1, 2.7), 'tick'), mark('writing', () => V(xs(2.5), 0.1, 2.7), 'tick'));
    ups.push(s => { h = M.frqU(M.U(s, 'frq')); bl.forEach((b, i) => { const y = Math.max(F[i].weight * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
