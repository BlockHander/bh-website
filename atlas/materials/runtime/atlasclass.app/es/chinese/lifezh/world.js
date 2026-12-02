// The figure: contemporary life as paper, one scene per idea, spread along +x. Twenty years on a time strip; the gaokao
// standing on its perspective; a story and an email as leaves, their clues and their unsaid meaning lit; a survey's
// bars; a cook's steps dealt out in order; square dancers in a park; the aspect particles 了, 过 and 着 on three time
// strips; comparisons as two bars; verb + 得 + how as tiles; the Project Q&A as questions passed across a gap; the
// speaking section on a clock of minutes.
// Colour code: red is what the page tests (the event, the perspective, the inference, the turn in the email, the bar
// the report turns on, the step, the music, the particle's moment, the thing compared, 得, the question, the time you
// speak); blue is what it answers to (the clue, the softening lines, the other bars, now and the result, the thing it
// is compared with, the complement, the interlocutor, your preparation). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { tiles, timeline, register, stack, leaf, pawn, slab, group, paint, show, mark, live, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

export const ST = { years: 0, ppp: 50, story: 90, mail: 130, chart: 170, guide: 210, dance: 250, aspect: 290, compare: 330, de: 370, qa: 410, speak: 450 };
const { smooth } = M;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) paint(o, pal); });
const zh = t => `<span lang="zh-Hans">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: twenty years, events rising one at a time ----------
  {
    const X = ST.years;
    const yr = asm('years', root, { title: "Veinte años", sub: `${M.YEARS.from} a ${M.YEARS.to}` });
    const T = timeline(yr, { at: [X, 0, 0], from: M.YEARS.from, to: M.YEARS.to, width: 20, now: false, name: "Los años" });
    const P = M.EVENTS.map((e, i) => { const a = asm(`e${i}`, root, { title: e.zh, sub: e.en }); const p = T.point(a, e.y, { pal: 'red', name: e.en, h: e.up ? 2.8 : 1.6 }); p.userData.home = null; return p; });
    let r = M.yearsU(0);
    labels.push(...[2006, 2011, 2016, 2021, 2026].map(y => mark(`${y}`, () => T.P(y, 0).add(V(0, 0, 1.2)), 'tick')),
      ...M.EVENTS.map((e, i) => live(() => r[i] > 0.5 ? T.P(e.y, e.up ? 3.9 : 2.7) : null, () => zh(e.zh), "vec red")));
    ups.push(s => { r = M.yearsU(M.U(s, 'years')); P.forEach((p, i) => show(p, r[i])); });
  }

  // ---------- 3.A.1 the gaokao: the exam (product) and the city helping (practice) stand on the perspective ----------
  {
    const X = ST.ppp;
    const pe = asm('perspective', root, { title: "La perspectiva", sub: M.PPP[2].eg });
    const base = slab(pe, 9, 0.5, 9, [X, 0.25, 0], { pal: 'red', name: "La perspectiva" }); base.userData.home = null;
    const pr = asm('product', root, { title: "El producto", sub: M.PPP[0].eg });
    const desk = group(pr, [X, 0.5, 0]);
    part(desk, box(3, 0.16, 2, 0.04), { pal: 'paper', name: "Un pupitre en la sala de examen", pos: [0, 1.0, 0] });
    [[-1.3, -0.8], [1.3, -0.8], [-1.3, 0.8], [1.3, 0.8]].forEach(([x, z]) => part(desk, cyl(0.07, 0.9, 10), { pal: 'dark', name: "Un pupitre en la sala de examen", pos: [x, 0.45, z] }));
    part(desk, box(1.4, 0.04, 1.9, 0.01), { pal: 'blue', name: "La hoja de examen", pos: [-0.5, 1.1, 0], rot: [0, 0.2, 0] });
    const pa = asm('practice', root, { title: "La práctica", sub: M.PPP[1].eg });
    const folk = Array.from({ length: 8 }, (_, i) => ({ p: pawn(pa, { name: "Personas que ayudan a los candidatos", s: 2.0, pos: [X, 0.5, 0] }), a: i / 8 * Math.PI * 2, i }));
    let p = M.pppU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? V(X, 2.2, -1.6) : null, () => `${zh('高考')} · producto`, "vec blue"),
      live(() => p.b > 0.5 && p.back < 0.5 ? V(X + 4.4, 1.8, 3.2) : null, () => `${zh('全社会帮考生')} · práctica`, 'mark'),
      live(() => p.c > 0.5 && p.back < 0.5 ? V(X - 5.2, 0.4, 4.4) : null, () => `${zh('重视教育')} · perspectiva`, "vec red"));
    ups.push(s => {
      p = M.pppU(M.U(s, 'ppp'));
      const a = p.a * (1 - p.back), b = p.b * (1 - p.back), c = p.c * (1 - p.back);
      show(desk, a);
      folk.forEach(f => { const k = smooth(f.i / 8 * 0.7, f.i / 8 * 0.7 + 0.3, b), R = lerp(7, 3.4, k); f.p.position.set(X + R * Math.cos(f.a), 0.5, R * Math.sin(f.a)); f.p.rotation.y = -f.a - Math.PI / 2; show(f.p, k); });
      base.position.y = 0.25 - 0.5 * (1 - c); base.scale.y = Math.max(c, 0.05);
    });
  }

  // ---------- 1.C.3 a story and an email as leaves: the clues blue, then what they imply red ----------
  const reading = (X, key, title, lines, clues, at, labelIt, U) => {
    const a = asm(key, root, { title, sub: "escrito para Atlas" });
    const L = leaf(a, lines.map(l => [...l].length), { pos: [X, 0, 0], width: 7, gap: 0.7, name: title, lineName: i => `Oración ${i + 1}` });
    let p = U(0), was = '';
    labels.push(live(() => p[0] > 0.5 && p.back < 0.5 ? L.at(clues[1]) : null, () => 'clue', "vec blue"),
      live(() => p[1] > 0.5 && p.back < 0.5 ? L.at(at) : null, () => labelIt, "vec red"), mark(zh(title), () => V(X, L.height + 0.5, 0), 'board'));
    ups.push(s => {
      p = U(M.U(s, key)); const c = p[0] > 0.5 && p.back < 0.5, i = p[1] > 0.5 && p.back < 0.5, st = `${c}${i}`;
      if (st === was) return; was = st;
      clues.forEach(k => L.mark(k, c ? 'blue' : 'paper')); L.mark(at, i ? 'red' : 'paper');
    });
  };
  reading(ST.story, 'story', M.STORY.title, M.STORY.lines, M.STORY.clue, M.STORY.infer, "lo que implica", u => { const p = M.readU(u); return { 0: p.clue, 1: p.infer, back: p.back }; });
  reading(ST.mail, 'mail', M.MAIL.subject, M.MAIL.lines, M.MAIL.soft, M.MAIL.turn, "la respuesta real", u => { const p = M.mailU(u); return { 0: p.soft, 1: p.turn, back: p.back }; });

  // ---------- 1.C.2 audio and chart: the survey's bars, the one the report turns on in red ----------
  {
    const X = ST.chart, rows = M.SURVEY.rows, W = 1.6, G = 0.9, k = 0.09;
    const ch = asm('chart', root, { title: M.SURVEY.title, sub: M.SURVEY.place });
    slab(ch, rows.length * (W + G) + 1.2, 0.2, 2.4, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La gráfica" });
    const bars = rows.map(([z, en, v], i) => {
      const a = i === M.CHART_KEY ? asm('key', root, { title: en, sub: "la fila en la que giran el informe y el experto" }) : ch;
      const b = part(a, box(W, 1, 1.4, 0.04), { pal: i === M.CHART_KEY ? 'red' : 'blue', name: `${en}: ${v}%`, ex: [0, 0, 0.6] });
      b.userData.home = null; return b;
    });
    const xs = i => X + (i - (rows.length - 1) / 2) * (W + G);
    const ra = asm('radio', root, { title: "El reportaje de radio", sub: "una reportera y un estudiante (escrito para Atlas)" });
    part(ra, box(1.6, 1.0, 0.8, 0.12), { pal: 'paper', name: "La radio", pos: [X - 7.6, 0.5, 1.4] });
    part(ra, cyl(0.3, 0.06, 24), { pal: 'dark', name: "El hablante", pos: [X - 7.6, 0.55, 1.82], rot: [Math.PI / 2, 0, 0] });
    let h = M.chartU(0);
    labels.push(...rows.map(([z, en, v], i) => live(() => h[i] > 0.5 ? V(xs(i), 0.2 + v * k + 0.5, 0) : null, () => `${v}%`, i === M.CHART_KEY ? "vec red" : 'mark')),
      ...rows.map(([z], i) => mark(zh(z), () => V(xs(i), 0.1, 1.9), 'tick')));
    ups.push(s => { h = M.chartU(M.U(s, 'chart')); bars.forEach((b, i) => { const y = Math.max(rows[i][2] * k * h[i], 1e-3); b.scale.set(1, y, 1); b.position.set(xs(i), 0.2 + y / 2, 0); b.visible = h[i] > 0.01; }); });
  }

  // ---------- instructional guidance: a cook's steps, dealt out in order ----------
  {
    const X = ST.guide;
    const ck = asm('cook', root, { title: "El profesor de cocina", sub: "pasos grabados para 西红柿炒鸡蛋 (escrito para Atlas)" });
    part(ck, cyl(1.2, 0.4, 32), { pal: 'paper', name: "El wok", pos: [X - 6.4, 0.2, 0] });
    part(ck, cyl(0.06, 1.4, 8), { pal: 'dark', name: "El wok", pos: [X - 7.8, 0.3, 0], rot: [0, 0, Math.PI / 2] });
    const st = asm('steps', root, { title: "Los escalones", sub: "en el orden en que los da el profesor" });
    const S = stack(st, 4, { at: [X - 3, 0, 0], w: 3.2, d: 1.5, out: 0, names: k => `Paso ${k + 1}: ${M.GUIDE.steps[k][1]}` });
    let g = M.guideU(0), was = -1;
    const now = () => { let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...M.GUIDE.steps.map(([z], k) => live(() => g[k] > 0.5 ? S.at(k, 0.3).add(V(-1.6, 0.1, 0)) : null, () => `${k + 1} · ${zh(z)}`, 'mark')));
    ups.push(s => {
      g = M.guideU(M.U(s, 'guide'));
      g.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 2 + k * 0.1, v), lerp(m.base, 0.1, v), lerp(0, -2.4 + 1.6 * k, v)); });
      const k = now(); if (k !== was) { for (let i = 0; i < 4; i++) S.paint(i, i === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- a presentation: square dancers in a park, the loudspeaker (red), the neighbors' building (blue) ----------
  {
    const X = ST.dance, R = M.DANCE.rows, C = M.DANCE.cols;
    const sq = asm('square', root, { title: "Baile en la plaza", sub: "una presentación escrita para Atlas" });
    slab(sq, 12, 0.16, 8, [X, 0.08, 0], { pal: 'base', tone: 'lo', name: "La plaza" });
    const D = Array.from({ length: R * C }, (_, i) => { const p = pawn(sq, { name: "Un bailarín", s: 1.6, pos: [X + (i % C - (C - 1) / 2) * 1.8, 0.16, (Math.floor(i / C) - 1) * 1.8] }); p.userData.home = null; return p; });
    const mu = asm('music', root, { title: "El altavoz", sub: "la música de la que se quejan los vecinos" });
    part(mu, box(1, 1.4, 0.8, 0.1), { pal: 'red', name: "El altavoz", pos: [X - 5, 0.86, -3] });
    const nb = asm('neighbors', root, { title: "Los vecinos", sub: "residentes que quieren tranquilidad por la tarde" });
    part(nb, box(2.4, 3.2, 2, 0.1), { pal: 'blue', name: "Un edificio de apartamentos", pos: [X + 7.6, 1.6, -2.4] });
    labels.push(mark(zh('广场舞'), () => V(X, 0.2, 4.6), 'board'), mark(zh('音乐'), () => V(X - 5, 2.1, -3), "vec red"), mark(zh('居民'), () => V(X + 7.6, 3.8, -2.4), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'dance'), b = Math.sin(2 * Math.PI * u * 4);
      D.forEach((p, i) => { const x0 = X + (i % C - (C - 1) / 2) * 1.8; p.position.set(x0 + 0.35 * Math.sin(2 * Math.PI * u * 2), 0.16 + 0.15 * Math.max(b, 0), (Math.floor(i / C) - 1) * 1.8); p.rotation.y = 0.5 * Math.sin(2 * Math.PI * u * 2); });
    });
  }

  // ---------- 2.A.1 aspect: 了, 过 and 着 on three time strips, now at 0 ----------
  {
    const X = ST.aspect;
    M.ASPECT.forEach((a, i) => {
      const z = (i - 1) * 6, as = asm(a.key, root, { title: `${a.p} (${pinyin(a.py)})`, sub: a.name });
      const T = timeline(as, { at: [X, 0, z], from: -1, to: 1, width: 14, name: `La línea de tiempo de ${a.p}` });
      const back = T.span(as, { pal: 'blue', name: a.key === 'guo' ? "En algún momento del pasado" : a.key === 'le' ? "El resultado, todavía cierto ahora" : "Antes y después", y: 0.24, d: 0.5 });
      const red = a.key === 'zhe' ? T.span(as, { pal: 'red', name: "El estado, en curso", y: 0.5, d: 0.7 }) : null;
      const pt = a.key === 'zhe' ? null : T.point(as, a.t, { pal: 'red', name: a.key === 'le' ? "La acción, hecha" : "La experiencia", h: 0.8 });
      if (pt) pt.userData.home = null;
      labels.push(mark(zh(a.p), () => T.P(-1.15, 0.4), "vec red"), mark(zh(a.eg[0]), () => T.P(a.key === 'zhe' ? 0 : a.t, 1.9), 'mark'),
        mark('now', () => T.P(0, 0).add(V(0, 0, 1.1)), 'tick'));
      ups.push(s => {
        const p = M.aspectU(M.U(s, 'aspect')), g = p.grow * (1 - p.back);
        if (a.key === 'le') { show(pt, smooth(0, 0.3, g)); back.set(a.t, a.t + (0 - a.t) * smooth(0.3, 1, g)); }
        if (a.key === 'guo') { show(pt, smooth(0.5, 0.8, g)); back.set(-1, -1 + g); }
        if (a.key === 'zhe') { red.set(-0.45 * g, 0.45 * g); back.set(-1, -1 + 0.55 * g); }
      });
    });
  }

  // ---------- 3.A.2 comparisons: two bars, the thing compared (red) and what it is compared with (blue) ----------
  {
    const X = ST.compare, k = 0.45;
    const cp = asm('compare', root, { title: "Una comparación", sub: "horas de sueño (hipotéticas)" });
    slab(cp, 7, 0.2, 2.6, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "La comparación" });
    const A = part(cp, box(1.8, 1, 1.4, 0.04), { pal: 'red', name: "Lo comparado" }), B = part(cp, box(1.8, 1, 1.4, 0.04), { pal: 'blue', name: "Aquello con lo que se compara" });
    A.userData.home = null; B.userData.home = null;
    let t = { k: 0, u: 0 }, p = M.compareU(0);
    const h = (v) => Math.max(v * k * p.grow * (1 - p.back), 1e-3);
    labels.push(live(() => V(X - 1.5, 0.4 + M.COMPARE[t.k].a[1] * k * p.grow + 0.4, 0), () => `${zh(M.COMPARE[t.k].a[0])} ${M.COMPARE[t.k].a[1]} h`, "vec red"),
      live(() => V(X + 1.5, 0.4 + M.COMPARE[t.k].b[1] * k * p.grow + 0.4, 0), () => `${zh(M.COMPARE[t.k].b[0])} ${M.COMPARE[t.k].b[1]} h`, "vec blue"),
      live(() => V(X, -0.2, 2.2), () => `${zh(M.COMPARE[t.k].zh)} · ${M.COMPARE[t.k].form}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'compare', M.COMPARE.length); p = M.compareU(t.u);
      const c = M.COMPARE[t.k], ya = h(c.a[1]), yb = h(c.b[1]);
      A.scale.set(1, ya, 1); A.position.set(X - 1.5, 0.2 + ya / 2, 0); B.scale.set(1, yb, 1); B.position.set(X + 1.5, 0.2 + yb / 2, 0);
    });
  }

  // ---------- 2.A.1 verb + 得 (red) + how (blue) ----------
  {
    const X = ST.de, F = M.DE;
    const lens = [0, 1, 2, 3].map(i => Math.max(...F.map(f => f.w[i].length)) * 2.4);
    const ds = asm('de', root, { title: "El complemento de grado", sub: "verbo + 得 + qué tan bien, qué tan rápido" });
    const T = tiles(ds, lens, { at: [X, 0, 0], studs: false, unit: 0.3, pad: 0.6, gap: 0.3, d: 1.4, name: k => ["Quién", "El verbo", '得', "Cómo"][k] });
    T.paint(2, 'red'); T.paint(3, 'blue');
    let t = { k: 0, u: 0 }, p = M.deU(0);
    const cur = () => F[p.swap > 0.5 ? t.k : (t.k + F.length - 1) % F.length];
    labels.push(...[0, 1, 2, 3].map(i => live(() => T.at(i, 0.25), () => zh(cur().w[i]), i === 2 ? "vec red" : i === 3 ? "vec blue" : 'mark')),
      live(() => V(X, -0.2, 2.4), () => `${pinyin(cur().py)} · ${cur().en}`, 'tick'));
    ups.push(s => { t = M.turn(s, 'de', F.length); p = M.deU(t.u); [0, 1, 2, 3].forEach(i => T.lift(i, (i === 3 ? 0.7 : 0.35) * Math.sin(Math.PI * smooth(i * 0.1, 0.7 + i * 0.1, p.swap)))); });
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

  // ---------- the speaking section on a clock: preparing (blue), then speaking (red) ----------
  {
    const X = ST.speak, P = M.SPEAK, end = P.prep + P.talk + P.qa * P.answer;
    const sk = asm('clock', root, { title: "La sección de expresión oral", sub: "unos quince minutos en total, con las preguntas oídas" });
    const T = timeline(sk, { at: [X, 0, 0], from: 0, to: 9, width: 16, now: false, name: "Minutos" });
    const prep = T.span(sk, { pal: 'blue', name: "Preparación: 3 minutos", y: 0.24 });
    const talk = T.span(sk, { pal: 'red', name: "Presentación: 3 minutos", y: 0.24 });
    const ans = Array.from({ length: P.qa }, (_, i) => T.span(sk, { pal: 'red', name: `Respuesta ${i + 1}: 40 segundos`, y: 0.24 }));
    // the four answers are spread over the Q&A, each after its question is heard twice
    const a0 = i => P.prep + P.talk + i * 0.75;
    let p = M.speakU(0);
    labels.push(...[0, 3, 6, 9].map(m => mark(`${m} min`, () => T.P(m, 0).add(V(0, 0, 1.2)), 'tick')),
      mark('prepare', () => T.P(1.5, 1), "vec blue"), mark('present', () => T.P(4.5, 1), "vec red"), mark('Q&amp;A', () => T.P(7.5, 1), 'mark'));
    ups.push(s => {
      p = M.speakU(M.U(s, 'speak')); const t = p.t / end * 9;
      prep.set(0, Math.min(t, P.prep)); talk.set(P.prep, Math.max(P.prep, Math.min(t, P.prep + P.talk)));
      ans.forEach((m, i) => m.set(a0(i), Math.max(a0(i), Math.min(t, a0(i) + P.answer))));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
