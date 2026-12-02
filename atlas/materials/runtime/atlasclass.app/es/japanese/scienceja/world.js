// The figure: science and technology as paper, one scene per idea, spread along +x. The Tokaido Shinkansen drawn across
// Japan in relief; an early-warning phone and a drill standing on their perspective; things counted with their counters;
// a nine-digit number grouped by four and by three; one kanji inside four words; a survey's bars; a ticket machine's
// steps as a paper stack; the potential form as a conjugation board; advice as word tiles; connectors dropping between
// sentences; loanwords clipped; an email as a leaf; the Project Presentation as a stack and a clock.
// Colour code: red is what the page tests (the line being built, the perspective, the counter and its changed sounds,
// the 万 and 億 breaks, the shared kanji, the bar the report singles out, the step now, the potential form, the verb
// form before ほうがいい, the connector, the kana kept, the word asked about, the part now, the talking time); blue is
// what it answers to (the stations, the phone, the things counted, the partner kanji, the other bars, the dictionary
// form, ほうがいい, the second word asked about, the preparation time). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, timeline, board, stack, leaf, pawn, slab, group, paint, show, mark, live, rod, setRod, lerp } from '../lang.js';
import * as M from './model.js';

export const ST = { map: 0, ppp: 60, count: 100, num: 140, kanji: 180, chart: 220, steps: 260, pot: 300, advice: 340, connect: 380, loan: 420, mail: 460, pres: 500, clock: 540 };
const { smooth } = M;
const ja = t => `<span lang="ja">${t}</span>`;
const red = t => `<span lang="ja" style="color:var(--red)">${t}</span>`;
const CJK = { unit: 0.5, pad: 0.4, gap: 0.18 };
const len = w => [...w].length;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the Tokaido Shinkansen grows from Tokyo to Shin-Osaka ----------
  {
    // the asia map at 240 units across 90° of longitude; `at` puts 137.6° E, 35.2° N at the scene's origin
    const W = 150, k = W / (90 * Math.cos(Math.PI / 6));
    const land = asm('land', root, { title: "El centro de Japón", sub: "Honshu de Tokio a Osaka, en relieve de papel" });
    const map = hexMap(land, 'asia', { at: [ST.map - (137.6 - 105) * W / 90, 0, (35.2 - 22.5) * k], width: W, crop: [129, 145, 31, 41], graticule: 2 });
    const ln = asm('line', root, { title: "El Shinkansen Tokaido", sub: `inaugurado ${M.OPENED}: ${M.KM} km, de Tokio a Shin-Osaka` });
    const R = map.growRoute(ln, M.LINE, { pal: 'red', r: 0.18, lift: 0.1, name: "El Shinkansen Tokaido" });
    const st = asm('stations', root, { title: "Las estaciones", sub: M.STATIONS.map(s => s.name).join(', ') });
    const pins = M.STATIONS.map(s => map.pin(st, s.lon, s.lat, { pal: 'blue', name: s.name, s: 2.4 }));
    let g = M.mapU(0);
    labels.push(...M.STATIONS.map((s, i) => mark(ja(s.ja), () => pins[i].top().add(V(0, 0.8, -0.6)), 'mark')));
    ups.push(s => { g = M.mapU(M.U(s, 'map')); R.set(Math.max(g.grow, 0.001)); });
  }

  // ---------- 3.A.1 the early-warning phone and the drill stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 6, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: "緊急地震速報: la alerta temprana en un teléfono" });
    const phone = group(pr, [X, 0.5, 0]);
    part(phone, box(1.4, 2.6, 0.18, 0.12), { pal: 'blue', name: "El teléfono", pos: [0, 1.3, 0] });
    part(phone, box(1.1, 1.9, 0.04, 0.02), { pal: 'paper', name: "La alerta en la pantalla", pos: [0, 1.4, 0.1] });
    const pa = asm('practice', root, { title: "La práctica", sub: "un simulacro: todos se ponen a cubierto y luego se reúnen" });
    const spots = [[-2.6, -1.6], [-1, -2], [1, -2], [2.6, -1.6], [-2.6, 1.6], [2.6, 1.6]];
    const folk = spots.map(([x, z], i) => ({ p: pawn(pa, { name: "Personas en el simulacro", s: 1.8, pos: [X + x, 0.5, z] }), x, z, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 3.6, 0) : null, () => ja('緊急地震速報'), "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.4, 1.8, 2.4) : null, () => ja('防災訓練'), 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 3.2) : null, () => 'perspective', "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(phone, a);
      folk.forEach(f => { const v = smooth(f.i / 6 * 0.7, f.i / 6 * 0.7 + 0.3, b); f.p.position.set(X + lerp(f.x * 2.2, f.x, v), 0.5, lerp(f.z * 2.4, f.z, v)); show(f.p, v); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 2.A.2 counters: four rows, things appear one by one, the reading follows ----------
  {
    const X = ST.count, geo = [() => cyl(0.1, 1.4, 12), () => box(1.0, 0.06, 1.3, 0.02), () => box(1.0, 0.6, 0.8, 0.06), () => new THREE.SphereGeometry(0.3, 16, 12)];
    const rows = M.COUNTERS.map((c, r) => {
      const z = -4.5 + 3 * r, a = asm(`c${r}`, root, { title: `${c.c} (${c.read})`, sub: c.for });
      const T = tiles(a, [1], { at: [X - 5.5, 0, z], studs: false, ...CJK, pal: 'red', name: () => `El contador ${c.c}` });
      const things = [0, 1, 2, 3, 4].map(i => { const m = part(a, geo[r](), { pal: 'blue', name: `A ${c.thing}`, pos: [X - 3 + 1.6 * i, r === 0 ? 0.1 : r === 3 ? 0.3 : r === 2 ? 0.3 : 0.03, z], rot: r === 0 ? [Math.PI / 2, 0, 0] : [0, 0, 0] }); m.userData.home = null; return m; });
      return { T, things, c, z };
    });
    let n = M.countU(0);
    labels.push(...rows.map(({ T, c }) => mark(ja(c.c), () => T.at(0, 0.25), 'mark')),
      ...rows.map(({ c, z }) => live(() => n.n > 0 && n.back < 0.5 ? V(X + 5.6, 0.4, z) : null, () => c.odd.includes(n.n - 1) ? red(c.reads[n.n - 1]) : ja(c.reads[n.n - 1]), 'mark')));
    ups.push(s => {
      n = M.countU(M.U(s, 'count'));
      rows.forEach(({ things }) => things.forEach((m, i) => { m.visible = i < n.n && n.back < 0.5; }));
    });
  }

  // ---------- 1.A.2 a nine-digit number: grouped by four (Japanese) as it splits, by three (English) at rest ----------
  {
    const X = ST.num, D = [...M.DIGITS];
    const nm = asm('number', root, { title: '123,456,789', sub: "1億2345万6789" });
    const T = tiles(nm, D.map(() => 1), { at: [X, 0, 0], studs: false, unit: 1.0, pad: 0, gap: 0.12, name: i => `Dígito ${D[i]}` });
    const x0 = D.map((_, i) => T.tiles[i].g.position.x);
    // breaks after digit 1 (億) and digit 5 (万): four digits a group, counted from the right
    const B = [[0, '億'], [4, '万']];
    const br = asm('breaks', root, { title: "Los cortes: 億 y 万", sub: "cada cuatro dígitos desde la derecha" });
    const posts = B.map(([i]) => { const m = part(br, box(0.16, 1.2, 1.2, 0.03), { pal: 'red', name: "Un corte", pos: [X + x0[i] + 0.56, 0.6, 0] }); m.userData.home = null; return m; });
    let p = M.numU(0);
    // a break sits in the middle of the gap that opens after its digit
    const brk = k => X + x0[B[k][0]] + 0.56 + 0.8 * p.split * (k + 0.5);
    labels.push(...D.map((d, i) => live(() => T.at(i, 0.25), () => d, 'mark')),
      ...B.map(([i, w], k) => live(() => p.split > 0.5 ? V(brk(k), 1.8, 0) : null, () => red(w), 'mark')),
      live(() => V(X, -0.2, 2.4), () => p.split > 0.5 ? ja(M.jaNum(123456789)) : '123,456,789', 'tick'));
    ups.push(s => {
      p = M.numU(M.U(s, 'num'));
      D.forEach((_, i) => { T.tiles[i].g.position.x = x0[i] + 0.8 * p.split * ((i > 0) + (i > 4)); });
      posts.forEach((m, k) => { m.position.x = brk(k); m.scale.y = Math.max(p.split, 1e-3); m.visible = p.split > 0.01; });
    });
  }

  // ---------- 1.B.5 one kanji, four words: 電 at the centre, its partners around it, one word lit at a time ----------
  {
    const X = ST.kanji, C = M.COMPOUNDS, at = [[0, -3.4], [3.6, 0], [0, 3.4], [-3.6, 0]];
    const ce = asm('den', root, { title: `${M.DEN.k} (${M.DEN.read})`, sub: M.DEN.en });
    const mid = part(ce, box(1.8, 0.5, 1.8, 0.06), { pal: 'red', name: "電: electricidad", pos: [X, 0.25, 0] });
    const P = C.map((c, i) => {
      const a = asm(`k${i}`, root, { title: `${c.w} (${c.read})`, sub: `${c.en}: 電 + ${c.part} (${c.pen})` });
      const m = part(a, box(1.4, 0.4, 1.4, 0.06), { pal: 'paper', name: `${c.part}: ${c.pen}`, pos: [X + at[i][0], 0.2, at[i][1]] }); m.userData.home = null;
      const r = rod(a, { r: 0.06, pal: 'dark', tone: 'lo', name: `${c.w}` });
      setRod(r, V(X, 0.3, 0), V(X + at[i][0], 0.3, at[i][1]));
      return { m, r, c };
    });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(mark(ja('電'), () => V(X, 0.6, 0), 'mark'),
      ...P.map(({ c }, i) => live(() => V(X + at[i][0], 0.5 + (i === t.k ? 0.6 : 0), at[i][1]), () => ja(c.part), 'mark')),
      ...P.map(({ c }, i) => live(() => i === t.k ? V(X + at[i][0] * 1.5, 1.4, at[i][1] * 1.5) : null, () => ja(`<ruby>${c.w}<rt>${c.read}</rt></ruby>`), "vec red")));
    ups.push(s => {
      t = M.turn(s, 'kanji', C.length);
      P.forEach(({ m }, i) => { m.position.y = 0.2 + (i === t.k ? 0.6 * smooth(0.05, 0.25, t.u) * (1 - smooth(0.85, 1, t.u)) : 0); });
      if (was !== t.k) { P.forEach(({ m, r }, i) => { paint(m, i === t.k ? 'blue' : 'paper'); paint(r, i === t.k ? 'red' : 'dark'); }); was = t.k; }
    });
  }

  // ---------- 1.C.1 audio and chart: the survey's bars; the report's 4-hours-or-more row in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.12;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: "una encuesta de 2,000 estudiantes (hipotética)" });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "la fila que destaca el reportaje" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "El informe de audio", sub: "un reportaje de radio (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 8, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 8, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([, , v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([j], i) => mark(ja(j), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => {
      h = M.chartU(M.U(s, 'chart'));
      bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; });
    });
  }

  // ---------- 1.A.1 instructional guidance: the machine's five steps as a stack, each slid out in turn ----------
  {
    const X = ST.steps;
    const st = asm('guide', root, { title: "Recargar una tarjeta IC", sub: "cinco pasos, en orden" });
    const S = stack(st, M.STEPS.length, { at: [X - 2.2, 0, 0], w: 3.2, d: 2.2, out: 4.4, names: k => `Paso ${k + 1}: ${M.STEPS[k].en}` });
    let u = M.stepsU(0), was = -1;
    labels.push(...M.STEPS.map((x, k) => live(() => u[k] > 0.5 ? S.at(k, 0.4) : null, () => `${k + 1} · ${ja(x.ja)}`, "vec red")));
    ups.push(s => {
      u = M.stepsU(M.U(s, 'steps'));
      u.forEach((v, k) => S.set(k, v));
      const k = u.findIndex(v => v > 0.5);
      if (was !== k) { M.STEPS.forEach((_, j) => S.paint(j, j === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.A.1 the potential form: dictionary form (blue) and potential (red), a verb at a time ----------
  {
    const X = ST.pot, V_ = M.POT;
    const bd = asm('board', root, { title: "La forma potencial", sub: "poder hacer: 〜える, 〜られる, できる" });
    const B = board(bd, V_.length, 2, { at: [X, 0, 0], cw: 3.2, ch: 0.9, name: (r, c) => c ? V_[r].p : V_[r].v });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...V_.flatMap((v, r) => [mark(ja(v.v), () => B.at(r, 0, 0.35)), mark(ja(v.p), () => B.at(r, 1, 0.35))]),
      ...V_.map((v, r) => mark(v.g === 'u' ? 'u-verb' : v.g === 'ru' ? 'ru-verb' : 'irregular', () => B.row(r), 'tick')),
      mark("forma del diccionario", () => B.head(0, 0.6), "vec blue"), mark('potential', () => B.head(1, 0.6), "vec red"));
    ups.push(s => {
      t = M.turn(s, 'pot', V_.length);
      const y = 0.3 * Math.sin(Math.PI * smooth(0, 0.3, t.u)) + 0.25 * smooth(0.3, 0.5, t.u) * (1 - smooth(0.8, 1, t.u));
      for (let r = 0; r < V_.length; r++) for (let c = 0; c < 2; c++) B.raise(r, c, r === t.k ? y : 0);
      if (was !== t.k) { for (let r = 0; r < V_.length; r++) { B.paint(r, 0, r === t.k ? 'blue' : 'paper'); B.paint(r, 1, r === t.k ? 'red' : 'paper'); } was = t.k; }
    });
  }

  // ---------- 2.C.3 advice: do (〜た) and don't (〜ない) before ほうがいい, each row lit in turn ----------
  {
    const X = ST.advice;
    const rows = M.ADVICE.map((r, i) => {
      const a = asm(`ad${i}`, root, { title: r.en, sub: r.form });
      const T = tiles(a, r.words.map(len), { at: [X, 0, -2 + 4 * i], studs: false, ...CJK, name: k => r.words[k] });
      return { T, r, f: r.words.length - 3, h: r.words.length - 2 };
    });
    let at = M.adviceU(0), was = -1;
    labels.push(...rows.flatMap(({ T, r }) => r.words.map((w, k) => mark(ja(w), () => T.at(k, 0.25)))),
      ...rows.map(({ T, r }, i) => live(() => at.k === i ? T.at(0, 0).add(V(0, 0.8, -1.5)) : null, () => r.en, 'tick')));
    ups.push(s => {
      at = M.adviceU(M.U(s, 'advice'));
      rows.forEach(({ T, f }, i) => T.lift(f, i === at.k ? 0.5 * smooth(0.05, 0.25, at.v) * (1 - smooth(0.85, 1, at.v)) : 0));
      if (was !== at.k) { rows.forEach(({ T, f, h }, i) => { T.paint(f, i === at.k ? 'red' : 'paper'); T.paint(h, i === at.k ? 'blue' : 'paper'); }); was = at.k; }
    });
  }

  // ---------- 2.D.2 cohesive devices: five sentences as bars; a connector drops in front of each of the last four ----------
  {
    const X = ST.connect, n = M.SENTS.length;
    const se = asm('sentences', root, { title: "Un párrafo de cinco oraciones", sub: "las barras son oraciones; las fichas rojas las unen" });
    M.SENTS.forEach((l, i) => part(se, box(l * 0.36, 0.3, 1.0, 0.04), { pal: 'paper', name: `Oración ${i + 1}`, pos: [X + 1.2 + l * 0.18, 0.15, -5 + 2.5 * i] }));
    const co = asm('connectors', root, { title: "Conectores", sub: M.CONNECT.map(c => c.c).join(' · ') });
    const C = M.CONNECT.map((c, i) => { const m = part(co, box(1.8, 0.4, 1.0, 0.05), { pal: 'red', name: `${c.c}: ${c.en}`, pos: [X - 0.4, 0.2, -5 + 2.5 * (i + 1)] }); m.userData.home = null; return m; });
    let u = M.connectU(0);
    labels.push(...M.CONNECT.map((c, i) => live(() => u[i] > 0.5 ? V(X - 0.4, 0.7, -5 + 2.5 * (i + 1)) : null, () => ja(c.c), 'mark')),
      ...M.CONNECT.map((c, i) => live(() => u[i] > 0.5 ? V(X - 3.6, 0.3, -5 + 2.5 * (i + 1)) : null, () => c.en, 'tick')));
    ups.push(s => {
      u = M.connectU(M.U(s, 'connect'));
      C.forEach((m, i) => { m.position.y = 0.2 + 3 * (1 - u[i]); show(m, Math.min(1, u[i] * 1.5)); });
    });
  }

  // ---------- 2.A.3 loanwords clipped: the dropped kana sink, the kept ones close up ----------
  {
    const X = ST.loan;
    const rows = M.LOAN.map((w, r) => {
      const a = asm(`l${r}`, root, { title: `${w.to}: ${w.from}`, sub: `${w.parts.join('')} → ${w.to}` });
      const T = tiles(a, w.parts.map(len), { at: [X, 0, -2 + 4 * r], studs: false, ...CJK, name: k => w.parts[k] });
      const x0 = w.parts.map((_, k) => T.tiles[k].g.position.x);
      // the kept parts, closed up and centred
      const kw = w.keep.map(k => T.w(k)), tot = kw.reduce((a, b) => a + b, 0) + CJK.gap * (kw.length - 1);
      const x1 = {}; let x = -tot / 2; w.keep.forEach((k, j) => { x1[k] = x + kw[j] / 2; x += kw[j] + CJK.gap; });
      w.keep.forEach(k => T.paint(k, 'red'));
      return { T, w, x0, x1 };
    });
    let p = M.loanU(0);
    labels.push(...rows.flatMap(({ T, w }) => w.parts.map((x, k) => live(() => w.keep.includes(k) || p.v < 0.5 ? T.at(k, 0.25) : null, () => ja(x), 'mark'))),
      ...rows.map(({ T, w }, r) => live(() => p.k === r && p.v > 0.5 ? V(X, 1.6, -2 + 4 * r) : null, () => `${ja(w.to)} ← ${w.from}`, "vec red")));
    ups.push(s => {
      p = M.loanU(M.U(s, 'loan'));
      rows.forEach(({ T, w, x0, x1 }, r) => w.parts.forEach((_, k) => {
        const v = r === p.k ? p.v : 0, keep = w.keep.includes(k);
        T.tiles[k].g.position.x = keep ? lerp(x0[k], x1[k], v) : x0[k];
        T.tiles[k].g.position.y = keep ? 0 : -0.6 * v; show(T.tiles[k].g, keep ? 1 : 1 - v);
      }));
    });
  }

  // ---------- 1.B.5 an email as a leaf: the line with 優勝 in red, then the line with 部室 in blue ----------
  {
    const X = ST.mail;
    const ml = asm('mail', root, { title: `件名：${M.MAIL.subject}`, sub: `un correo de ${M.MAIL.from} (escrito para Atlas)` });
    const A = leaf(ml, M.MAIL.lines.map(len), { pos: [X, 0, 0], width: 7, gap: 0.7, name: "El correo", lineName: i => `Línea ${i + 1}` });
    let p = M.mailU(0), was = '';
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? A.at(M.MAIL.target) : null, () => ja(M.MAIL.word), "vec red"),
      live(() => p.b > 0.5 && p.back < 0.5 ? A.at(M.MAIL.other) : null, () => ja(M.MAIL.word2), "vec blue"),
      mark(ja(`件名：${M.MAIL.subject}`), () => V(X, A.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = M.mailU(M.U(s, 'mail'));
      const a = p.a > 0.5 && p.back < 0.5, b = p.b > 0.5 && p.back < 0.5, st = `${a}|${b}`;
      if (st === was) return; was = st;
      A.mark(M.MAIL.target, a ? 'red' : 'paper'); A.mark(M.MAIL.other, b ? 'blue' : 'paper');
    });
  }

  // ---------- the Project Presentation: five parts slid out in order ----------
  {
    const X = ST.pres;
    const pr = asm('parts', root, { title: "La presentación", sub: "una introducción, tres factores, una conclusión" });
    const S = stack(pr, M.PRES.parts.length, { at: [X - 2.4, 0, 0], w: 3.4, d: 2.4, out: 4.8, names: k => M.PRES.parts[k].en });
    let u = M.presU(0), was = -1;
    labels.push(...M.PRES.parts.map((x, k) => live(() => u[k] > 0.5 ? S.at(k, 0.4) : null, () => ja(x.ja), "vec red")));
    ups.push(s => {
      u = M.presU(M.U(s, 'pres'));
      u.forEach((v, k) => S.set(k, v));
      const k = u.findIndex(v => v > 0.5);
      if (was !== k) { M.PRES.parts.forEach((_, j) => S.paint(j, j === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- the task's clock: 3 minutes to prepare (blue), 3 to present (red), a marker running through ----------
  {
    const X = ST.clock, T = M.PRES.prep + M.PRES.talk;
    const ck = asm('clock', root, { title: "Seis minutos", sub: `${M.PRES.prep} para prepararte, ${M.PRES.talk} para presentar` });
    const TL = timeline(ck, { at: [X, 0, 0], from: 0, to: T, width: 16, now: false, name: "Los seis minutos" });
    const prep = TL.span(asm('prep', root, { title: "Preparación", sub: `${M.PRES.prep} minutos con tu Personalized Project Reference` }), { pal: 'blue', name: "Preparación" });
    const talk = TL.span(asm('talk', root, { title: "La presentación", sub: `${M.PRES.talk} minutos, grabados` }), { pal: 'red', name: "Hablar", y: 0.5 });
    const now = part(ck, box(0.14, 1.4, 0.14, 0.02), { pal: 'ink', name: "Ahora", pos: [X, 0.7, 0.6] }); now.userData.home = null;
    let m = 0;
    labels.push(...Array.from({ length: T + 1 }, (_, i) => mark(`${i}:00`, () => TL.P(i, 0).add(V(0, 0, 1.3)), 'tick')),
      live(() => m > 0.2 ? TL.P(Math.min(m, M.PRES.prep) / 2, 1.0) : null, () => 'prepare', "vec blue"),
      live(() => m > M.PRES.prep + 0.2 ? TL.P(M.PRES.prep + (m - M.PRES.prep) / 2, 1.3) : null, () => 'present', "vec red"));
    ups.push(s => {
      m = M.clockU(M.U(s, 'clock'));
      prep.set(0, Math.min(m, M.PRES.prep)); talk.set(M.PRES.prep, Math.max(m, M.PRES.prep));
      now.position.x = X + TL.X(m);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
