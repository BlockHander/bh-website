// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Works and process images are paper frames; inside each, the running example's print: a red disc (the hour it was
// made) behind translucent blue layers. Rubric rows are ladders of paper decision boxes that a token walks down.
// Colour code: red is what the page is about (the inquiry's thread, the statement judged an inquiry, the question in
// hand, the token and the score it lands on, the ideas plane, what is prohibited); blue the second thing (translucent
// layers, processes, ranked possibilities, what is allowed). Greys are everything else. Every moving thing runs on its
// scene's loop (model.js RUN), so nothing jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { wall: 0, sort: 40, qtree: 80, thumbs: 120, select: 160, per: 200, doc: 240, mpi: 280, rowA: 320, rowB: 356, rowCD: 396, weights: 440, write: 480, ai: 520, year: 560 };

const { smooth } = M;
const lerp = (a, b, t) => a + (b - a) * t;
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// labels are centred on their point; ' lft' / ' rgt' in cls instead hangs them to the right / left of it
const align = (cls, h) => / lft/.test(cls) ? `<span style="position:relative;left:50%;display:inline-block;text-align:left">${h}</span>`
  : / rgt/.test(cls) ? `<span style="position:relative;left:-50%;display:inline-block;text-align:right">${h}</span>` : `<span style="display:inline-block;text-align:center">${h}</span>`;
const bare = cls => cls.replace(/ (lft|rgt)/, '');
const mark = (html, at, cls = 'mark') => ({ cls: bare(cls), html: align(cls, html), at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls: bare(cls), html: '', at, text: () => align(cls, text()) });
// break a long line into lines of about n characters
const wrap = (s, n = 34) => s.split(' ').reduce((ls, w) => { const l = ls[ls.length - 1]; if (l && (l + ' ' + w).length <= n) ls[ls.length - 1] = l + ' ' + w; else ls.push(w); return ls; }, ['']).filter(Boolean).join('<br>');
const GLASS = shadeMat('blue', { opacity: 0.34 });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const fade = (m, o) => { m.uniforms.uOpacity.value = o; };
const DISC = r => cyl(r, 0.05, 40).rotateX(Math.PI / 2);
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat } = {}) => part(parent, box(w, h, d, Math.min(0.05, d / 2.5)), { pal, tone, name, pos, ex, mat });
const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const show = (g, s) => { g.visible = s > 0.01; g.scale.setScalar(Math.max(s, 0.01)); };

// the running example's print, drawn on a frame w × h at the origin of g: the hour's red disc behind n translucent layers
function print(g, w, h, { hour = 12, n = 2, big = false, darkGround = false, front = false, opacity = 1, scale = 1 } = {}) {
  slab(g, w, h, 0.14, [0, 0, 0], { pal: 'board', tone: 'lo', name: "Marco" });
  slab(g, w - 0.24, h - 0.24, 0.04, [0, 0, 0.08], { pal: darkGround ? 'dark' : 'paper', tone: 'faint', name: "Suelo" });
  const a = Math.PI * (hour - 6) / 12, r = (big ? 0.34 : 0.17) * Math.min(w, h) * scale;
  const disc = part(g, DISC(r), { pal: 'red', tone: 'mid', name: "La hora (disco rojo)", pos: [big ? -0.1 * w : 0.34 * w * -Math.cos(a), big ? 0.05 * h : -0.18 * h + 0.42 * h * Math.sin(a), front ? 0.3 : 0.12] });
  const mat = opacity === 1 ? GLASS : shadeMat('blue', { opacity: 0.34 * opacity });
  for (let i = 0; i < n; i++) slab(g, w * (big ? 0.7 : 0.5), h * 0.42, 0.03, [w * (-0.14 + 0.16 * i), -h * 0.17 + (big ? 0.1 * h : 0), 0.18 + 0.04 * i], { name: "Capa translúcida", mat, tone: 'lo' });
  return disc;
}
// a process image: a study sheet with ruled lines and a small test of the motif
function study(g, w, h) {
  slab(g, w, h, 0.14, [0, 0, 0], { pal: 'board', tone: 'lo', name: "Marco" });
  slab(g, w - 0.24, h - 0.24, 0.04, [0, 0, 0.08], { pal: 'base', tone: 'faint', name: "Hoja de estudio" });
  for (let i = 0; i < 3; i++) slab(g, w * 0.26, h * 0.3, 0.02, [w * (-0.3 + 0.3 * i), h * 0.14, 0.12], { pal: 'paper', tone: 'lo', name: `Prueba ${i + 1}` });
  for (let i = 0; i < 3; i++) part(g, DISC(0.09 * h), { pal: 'red', tone: 'lo', name: "Disco de prueba", pos: [w * (-0.3 + 0.3 * i), h * (0.1 + 0.06 * i), 0.16] });
  for (let i = 0; i < 3; i++) { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'lo', name: "Nota" }); setRod(m, V(w * -0.4, h * (-0.18 - 0.1 * i), 0.15), V(w * (0.4 - 0.15 * i), h * (-0.18 - 0.1 * i), 0.15)); }
}
// a straight arrow from a to b (solid, over everything), grown to a fraction t
const grow = (a, A, B, t) => { const d = B.clone().sub(A); setArrow(a, A, d.multiplyScalar(Math.max(t, 0)), t); };
// a paper card with a text label on it
const card = (parent, w, h, pos, o = {}) => slab(parent, w, h, 0.12, pos, { pal: 'board', tone: 'lo', ...o });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let lk = {};

  // ---------- opener and 6.1: fifteen images on the wall, joined by the inquiry's thread ----------
  {
    const X = ST.wall, W = 2.6, H = 2.0, GX = 0.55, GY = 0.75;
    // reading order runs back and forth (a boustrophedon), so the thread never crosses a frame
    const slot = i => { const r = Math.floor(i / M.WALL_COLS), c = i % M.WALL_COLS, cc = r % 2 ? M.WALL_COLS - 1 - c : c; return V(X + (cc - 2) * (W + GX), (1 - r) * (H + GY) + 0.2, 0); };
    slab(root, 5 * W + 4 * GX + 1.6, 3 * H + 2 * GY + 1.6, 0.2, [X, 0.2, -0.3], { pal: 'base', tone: 'faint', name: "Pared" });
    const grp = { work: asm('works', root, { title: "Obras terminadas", sub: `${M.KIND_N('work')} de las ${M.SI.images} imágenes (hipotético)` }),
      process: asm('process', root, { title: "Imágenes de proceso", sub: "estudios y pruebas: evidencia de cómo se desarrolló la obra" }),
      detail: asm('detail', root, { title: "Un detalle", sub: "un acercamiento, solo cuando muestra algo que el conjunto no puede" }) };
    const frames = M.WALL.map((w, i) => {
      const P = slot(i), g = group(grp[w.kind], P.x, P.y, 0);
      if (w.kind === 'process') study(g, W, H);
      else print(g, W, H, { hour: w.h, n: w.n, big: w.kind === 'detail' });
      return g;
    });
    // the thread: above each row, down the side at each row's end
    const th = asm('thread', root, { title: "La indagación", sub: "una indagación guía recorre las quince imágenes" });
    const path = []; M.WALL.forEach((_, i) => { const P = slot(i); path.push(V(P.x, P.y + H / 2 + 0.28, 0.35)); });
    const pts = []; path.forEach((p, i) => { pts.push(p); const n = path[i + 1]; if (n && Math.abs(n.y - p.y) > 0.1) { pts.push(V(p.x + (i % 10 < 5 ? 1 : -1) * (W / 2 + GX / 2), p.y, 0.35), V(p.x + (i % 10 < 5 ? 1 : -1) * (W / 2 + GX / 2), n.y, 0.35)); } });
    const NT = 120, tg = liveTube(NT, 0.07, 8), thread = part(th, tg, { pal: 'red', tone: 'hi', name: "La indagación" }); thread.userData.home = null;
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const at = (d, out) => { const k = Math.max(L.findIndex(l => l >= d), 1); const t = (d - L[k - 1]) / Math.max(L[k] - L[k - 1], 1e-6); return out.lerpVectors(pts[k - 1], pts[k], Math.min(Math.max(t, 0), 1)); };
    const idx = path.map(p => L[pts.indexOf(p)]), TP = Array.from({ length: NT + 1 }, () => V());
    let k = 0, p = 0;
    labels.push(...M.WALL.map((w, i) => live(() => i < k ? slot(i).add(V(0, -H / 2 - 0.3, 0.2)) : null, () => `${i + 1}`, 'tick')),
      ...M.WALL.map((w, i) => live(() => i < k && w.kind !== 'work' && lk.tags > 0.5 ? slot(i).add(V(0, H / 2 + 0.75, 0.4)) : null, () => `${w.kind} · tamaño N/A`, w.kind === 'detail' ? "vec blue" : "vec grey")),
      live(() => V(X - 7.6, 5.0, 0), () => `${k} de ${M.SI.images} imágenes`, 'board'), mark('hypothetical', V(X + 6.5, -4.7, 0), 'tick'));
    ups.push((s, look) => {
      const u = M.U(s, 'wall'); p = smooth(0.03, 0.8, u) * M.SI.images; k = M.wallShown(u);
      const out = 1 - smooth(0.93, 0.99, u);
      frames.forEach((g, i) => show(g, smooth(i, i + 0.7, p) * out));
      const d = lerp(0, idx[M.SI.images - 1], smooth(0, M.SI.images - 1, p - 0.4)) * out;
      thread.visible = d > 0.05;
      if (thread.visible) { for (let j = 0; j <= NT; j++) at(d * j / NT, TP[j]); tg.update(TP); }
    });
  }

  // ---------- 6.2 inquiry or theme: statements through the rubric's gate ----------
  {
    const X = ST.sort, n = M.STATEMENTS.length, GX = X - 1, CW = 2.6, CH = 1.7;
    const bt = asm('belt', root, { title: "La evidencia escrita", sub: "cada enunciado que un estudiante podría escribir para la indicación 1 (hipotético)" });
    slab(bt, 9.5, 0.3, 2.2, [X - 6.2, -1.25, 0], { pal: 'base', tone: 'lo', name: "Correa" });
    const gt = asm('gate', root, { title: "La regla de decisión", sub: "¿identifica una indagación al describir el descubrimiento y la exploración?" });
    [-1.2, 1.2].forEach(z => slab(gt, 0.35, 4.4, 0.35, [GX, 0.9, z], { pal: 'dark', name: "Poste de la puerta" }));
    slab(gt, 0.6, 0.35, 2.9, [GX, 3.2, 0], { pal: 'dark', name: "Puerta" });
    const tI = asm('inquiryTray', root, { title: "Indagación", sub: "describe lo que se explorará y descubrirá" });
    const tT = asm('themeTray', root, { title: "Tema o tópico", sub: "nombra un asunto; la regla dice que no es una indagación" });
    slab(tI, 4, 0.3, 2.4, [X + 6, 2.4, 0], { pal: 'base', name: "Bandeja de indagaciones" });
    slab(tT, 4, 0.3, 2.4, [X + 6, -3.2, 0], { pal: 'base', name: "Bandeja de temas" });
    const cd = asm('statement', root, { title: "El enunciado", sub: "se juzga por la regla, no por lo ambicioso que suene" });
    const RED = fader('red'), PAPER = fader('board');
    const now = part(cd, box(CW, CH, 0.12, 0.04), { pal: 'board', tone: 'mid', name: "Enunciado", mat: PAPER }); now.userData.home = null;
    const pile = M.STATEMENTS.map((st, i) => { const m = part(st.inquiry ? tI : tT, box(CW * 0.5, CH * 0.5, 0.1, 0.03), { pal: st.inquiry ? 'red' : 'paper', tone: 'lo', name: st.inquiry ? "Una indagación" : "Un tema o tópico" }); m.userData.home = null; return m; });
    let c = { k: 0, u: 0 };
    labels.push(live(() => V(X - 12, 5.6, 0), () => `“${wrap(M.STATEMENTS[c.k].text, 52)}”`, 'board'),
      mark("¿describe descubrimiento<br>y exploración?", V(GX, 4.3, 0), 'mark'),
      mark('inquiry', V(X + 6, 3.4, 0), "vec red"), mark("tema o tópico", V(X + 6, -2.2, 0), "vec grey"));
    ups.push(s => {
      c = M.cycle(s, 'sort', n); const st = M.STATEMENTS[c.k], u = c.u, go = smooth(0.6, 0.88, u), up = st.inquiry ? 1 : -1;
      const x = u < 0.6 ? lerp(X - 10.5, GX, smooth(0.04, 0.45, u)) : lerp(GX, X + 6, go), y = u < 0.6 ? -0.2 : lerp(-0.2, st.inquiry ? 3.5 : -2.1, go) + up * 1.4 * Math.sin(Math.PI * go);
      now.position.set(x, y, 0);
      now.material = smooth(0.48, 0.55, u) > 0.5 && st.inquiry ? RED : PAPER;
      fade(RED, 1 - smooth(0.93, 1, u)); fade(PAPER, 1 - smooth(0.93, 1, u) * 0.9);
      // the trays keep what has been sorted this lap
      let a = 0, b = 0;
      pile.forEach((m, i) => { const done = i < c.k; m.visible = done; if (done) { const inq = M.STATEMENTS[i].inquiry, j = inq ? a++ : b++; m.position.set(X + 4.6 + 0.7 * j, (inq ? 3.0 : -2.6), 0.2 * j); } });
    });
  }

  // ---------- 6.2 the question grows: each discovery refines it ----------
  {
    const X = ST.qtree, Q = M.QUESTS, QX = i => X - 8 + 8 * i, QY = 2.6, FY = -1.6;
    const qs = asm('questions', root, { title: "La indagación, revisada", sub: "las preguntas se formulan, documentan, desarrollan y evalúan a lo largo de todo el proceso" });
    const mk = asm('making', root, { title: "El hacer", sub: "la práctica y la experimentación que responden la pregunta y la cambian" });
    const qMat = Q.map(() => fader('board')), cards = Q.map((q, i) => { const g = group(qs, QX(i), QY, 0); part(g, box(6.6, 2.2, 0.12, 0.05), { mat: qMat[i], tone: 'mid', name: `Pregunta, ${q.when}` }); return g; });
    const fr = Q.slice(0, -1).map((q, i) => { const g = group(mk, QX(i) + 4, FY, 0); print(g, 2.6, 2.0, { hour: [12, 17][i], n: [4, 2][i] }); return g; });
    const ar = [], arA = [], arB = [];
    Q.slice(0, -1).forEach((q, i) => {
      ar.push(arrow(qs, 'dark', { name: "Lleva al hacer" }), arrow(qs, 'red', { name: "El descubrimiento revisa la pregunta" }));
      arA.push([V(QX(i) + 1.2, QY - 1.2, 0.2), V(QX(i) + 3.2, FY + 1.1, 0.2)], [V(QX(i) + 4.9, FY + 1.1, 0.2), V(QX(i + 1) - 1.4, QY - 1.2, 0.2)]);
    });
    let u = 0;
    const stepAt = i => smooth(0.05 + 0.3 * i, 0.12 + 0.3 * i, u), makeAt = i => smooth(0.14 + 0.3 * i, 0.24 + 0.3 * i, u);
    labels.push(...Q.map((q, i) => live(() => stepAt(i) > 0.6 && u < 0.97 ? V(QX(i), QY + 0.1, 0.3) : null, () => wrap(q.q, 30), 'mark')),
      ...Q.map((q, i) => live(() => stepAt(i) > 0.6 && u < 0.97 ? V(QX(i), QY + 1.5, 0) : null, () => q.when, 'tick')),
      ...Q.slice(0, -1).map((q, i) => live(() => makeAt(i) > 0.9 && u < 0.97 ? V(QX(i) + 4, FY - 1.6, 0) : null, () => `found: ${wrap(q.found, 26)}`, 'mark')),
      mark('hypothetical', V(X + 9, -4.2, 0), 'tick'));
    ups.push(s => {
      u = M.U(s, 'qtree');
      cards.forEach((g, i) => { show(g, stepAt(i) * (1 - smooth(0.95, 1, u))); fade(qMat[i], 1); });
      fr.forEach((g, i) => show(g, makeAt(i) * (1 - smooth(0.95, 1, u))));
      ar.forEach((a, j) => { const i = j >> 1, t = j % 2 ? smooth(0.24 + 0.3 * i, 0.33 + 0.3 * i, u) : smooth(0.1 + 0.3 * i, 0.16 + 0.3 * i, u); grow(a, arA[j][0], arA[j][1], t * (1 - smooth(0.95, 1, u))); });
    });
  }

  // ---------- 6.3 generating possibilities: thumbnails in a sketchbook, ranked, one pursued ----------
  {
    const X = ST.thumbs, TW = 1.8, TH = 1.35, tx = i => X - 6.2 + (i % 3) * 2.2, ty = i => 2.2 - Math.floor(i / 3) * 1.8;
    const bk = asm('book', root, { title: "El cuaderno de bocetos", sub: "la documentación de las experiencias se vuelve un recurso para hacer" });
    slab(bk, 7.6, 6.2, 0.14, [X - 4, 0.4, 0], { pal: 'board', tone: 'lo', name: "Página izquierda" });
    slab(bk, 7.6, 6.2, 0.14, [X + 3.8, 0.4, 0], { pal: 'board', tone: 'lo', name: "Página derecha" });
    for (let i = 0; i < 6; i++) { const m = rod(bk, { r: 0.015, pal: 'dark', tone: 'faint', name: "Notas" }); setRod(m, V(X + 0.9, -1.2 - 0.4 * i, 0.1), V(X + 6.8 - (i % 3) * 0.8, -1.2 - 0.4 * i, 0.1)); }
    const th = asm('thumbs', root, { title: "Bocetos pequeños", sub: `${M.THUMBS} posibilidades rápidas, cada una un arreglo distinto` });
    const rk = asm('ranked', root, { title: "Clasificadas", sub: "evaluadas por su potencial de descubrimiento" });
    const ps = asm('pursued', root, { title: "La elegida", sub: "ampliada en un estudio en la página siguiente" });
    let seed = 2026; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const tg = Array.from({ length: M.THUMBS }, (_, i) => { const g = group(i === M.PURSUED ? ps : th, tx(i), ty(i), 0.1); print(g, TW, TH, { hour: 6 + 12 * rand(), n: 1 + Math.floor(rand() * 3), scale: 0.7 + 0.8 * rand() }); return g; });
    const ticks = M.RANKED.map(i => part(rk, DISC(0.2), { pal: 'blue', tone: 'hi', name: "Clasificadas", pos: [tx(i) + TW / 2 - 0.1, ty(i) + TH / 2 - 0.1, 0.4] }));
    const big = group(ps, X + 3.8, 1.5, 0.2); print(big, 5.2, 3.4, { hour: 6 + 12 * 0.5, n: 2 });
    let u = 0;
    labels.push(mark('thumbnails', V(X - 4, 4.0, 0), 'tick'), mark('study', V(X + 3.8, 4.0, 0), 'tick'),
      live(() => u > 0.5 && u < 0.97 ? V(X - 4, -3.3, 0) : null, () => `${M.RANKED.length} clasificadas por potencial de descubrimiento`, "vec blue"),
      live(() => u > 0.72 && u < 0.97 ? V(X + 3.8, -3.3, 0) : null, () => "una elegida", "vec red"));
    ups.push(s => {
      u = M.U(s, 'thumbs'); const out = 1 - smooth(0.95, 1, u);
      tg.forEach((g, i) => show(g, smooth(0.03 + 0.05 * i, 0.07 + 0.05 * i, u) * out));
      ticks.forEach((m, j) => { const v = smooth(0.52 + 0.05 * j, 0.56 + 0.05 * j, u) * out; m.visible = v > 0.01; m.scale.setScalar(Math.max(v, 0.01)); });
      show(big, smooth(0.72, 0.84, u) * out);
    });
  }

  // ---------- 6.3 research and selection: sources feed one material; it raises questions of process and idea ----------
  {
    const X = ST.select, MX = X, MY = 0.4;
    const mt = asm('material', root, { title: `Un material: ${M.MATERIAL.name}`, sub: "los atributos inherentes se pueden ver; los interpretados dependen del contexto" });
    slab(mt, 3.6, 4.4, 0.06, [MX, MY, 0], { pal: 'base', tone: 'mid', name: "Papel de calco", mat: shadeMat('base', { opacity: 0.6 }) });
    slab(mt, 3.6, 4.4, 0.06, [MX + 0.35, MY - 0.3, -0.3], { pal: 'base', tone: 'lo', name: "Papel de calco, segunda hoja", mat: shadeMat('base', { opacity: 0.6 }) });
    part(mt, DISC(0.7), { pal: 'red', tone: 'mid', name: "Un grabado visto a través de él", pos: [MX + 0.4, MY + 0.6, -0.6] });
    const rs = asm('research', root, { title: "Investigación", sub: "descubrir o verificar información, de forma directa e indirecta" });
    const sy = i => 3.4 - 3 * i, src = M.SOURCES.map((sr, i) => card(rs, 5.2, 1.9, [X - 9, sy(i), 0], { name: sr.name }));
    const qs = asm('asks', root, { title: "Preguntas que plantea", sub: "elegir un componente lleva a preguntas sobre los demás" });
    const ay = i => 2.4 - 4.2 * i;
    M.ASKS.forEach((a, i) => card(qs, 5.8, 2.0, [X + 8.6, ay(i), 0], { name: a.to, pal: i ? 'paper' : 'board' }));
    const aIn = M.SOURCES.map(() => arrow(rs, 'dark', { name: "Orienta la selección" })), aOut = M.ASKS.map((a, i) => arrow(qs, i ? 'red' : 'blue', { name: `Una pregunta de ${a.to.toLowerCase()}` }));
    let u = 0;
    labels.push(...M.SOURCES.map((sr, i) => mark(`<b>${sr.name}</b><br>${wrap(sr.text, 30)}`, V(X - 9, sy(i), 0.3))),
      ...M.ASKS.map((a, i) => mark(`<b>${a.to}</b>:<br>${wrap(a.q, 28)}`, V(X + 8.6, ay(i), 0.3))),
      mark(M.MATERIAL.name, V(MX, MY + 2.8, 0), 'board'),
      live(() => V(MX + 3.6, MY - 3.0, 0), () => `inherent: ${M.MATERIAL.inherent.join(', ')}`, 'tick'),
      live(() => V(MX + 3.6, MY - 3.6, 0), () => `interpreted: ${M.MATERIAL.interpreted.join(', ')}`, 'tick'));
    ups.push(s => {
      u = M.U(s, 'select'); const out = 1 - smooth(0.95, 1, u);
      aIn.forEach((a, i) => grow(a, V(X - 6.3, sy(i), 0.3), V(MX - 2.0, MY + 0.8 - 0.8 * i, 0.3), smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * out));
      aOut.forEach((a, i) => grow(a, V(MX + 2.0, MY + 0.6 - 1.2 * i, 0.3), V(X + 5.6, ay(i), 0.3), smooth(0.5 + 0.15 * i, 0.62 + 0.15 * i, u) * out));
    });
  }

  // ---------- 6.4 practice, experimentation, revision: three rows of tiles ----------
  {
    const X = ST.per, TW = 2.2, TH = 1.7, RY = [3.2, 0, -3.2], tx = i => X - 4.4 + i * 2.7;
    const pr = asm('practice', root, { title: "Práctica", sub: `“${M.TERMS.practice}”` });
    const ex = asm('experiment', root, { title: "Experimentación", sub: `“${M.TERMS.experimentation}”` });
    const rv = asm('revision', root, { title: "Revisión", sub: `“${M.TERMS.revision}”` });
    // practice: one line study, repeated; the line steadies
    const pg = Array.from({ length: M.PRACTICE_N }, (_, i) => {
      const g = group(pr, tx(i), RY[0], 0);
      slab(g, TW, TH, 0.14, [0, 0, 0], { pal: 'board', tone: 'lo', name: "Marco" });
      const pts = Array.from({ length: 9 }, (_, j) => V(-0.85 + 0.21 * j, M.wobble(i) * Math.sin(j * 2.3 + i) - 0.2 + 0.4 * (j / 8) ** 2, 0.12));
      part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.05, 8), { pal: 'ink', tone: 'hi', name: `Estudio de línea ${i + 1}` });
      return g;
    });
    // experimentation: one motif, one variable changed per tile
    const eg = M.TRIALS.map((t, i) => { const g = group(ex, tx(i), RY[1], 0); print(g, TW, TH, { hour: 12, n: 2, opacity: i === 1 ? 0.45 : 1, scale: i === 2 ? 1.8 : 1, darkGround: i === 3, front: i === 4 }); return g; });
    // revision: before, and after evaluating it
    const before = group(rv, tx(0) + 0.6, RY[2], 0), after = group(rv, tx(3), RY[2], 0);
    print(before, TW, TH, { hour: 12, n: 3 }); print(after, TW, TH, { hour: 15.5, n: 2 });
    const ar = arrow(rv, 'red', { name: "Revisado tras evaluar" });
    const rows = [pg, eg, [before, after]];
    let u = 0;
    labels.push(mark('practice', V(X - 6.6, RY[0], 0), "mark rgt"), mark('experimentation', V(X - 6.6, RY[1], 0), "mark rgt"), mark('revision', V(X - 6.6, RY[2], 0), "mark rgt"),
      ...M.TRIALS.map((t, i) => mark(t.v, V(tx(i), RY[1] - 1.2, 0), 'tick')),
      ...pg.map((g, i) => mark(`try ${i + 1}`, V(tx(i), RY[0] - 1.2, 0), 'tick')),
      mark('before', V(tx(0) + 0.6, RY[2] - 1.2, 0), 'tick'), mark("tras evaluar", V(tx(3), RY[2] - 1.2, 0), 'tick'),
      live(() => u > 0.8 && u < 0.97 ? V(tx(1) + 1.6, RY[2] + 0.55, 0.4) : null, () => "real → deseado", "vec red"));
    ups.push(s => {
      u = M.U(s, 'per'); const out = 1 - smooth(0.95, 1, u);
      rows.forEach((r, k) => r.forEach((g, i) => show(g, smooth(k / 3 + 0.04 * i, k / 3 + 0.04 * i + 0.05, u) * out)));
      grow(ar, V(tx(0) + 1.9, RY[2], 0.4), V(tx(3) - 1.3, RY[2], 0.4), smooth(0.76, 0.84, u) * out);
    });
  }

  // ---------- 6.4 process documentation: stages to a work, and a detail ----------
  {
    const X = ST.doc, SX = i => X - 10 + 3.2 * i, SY = 0.6, FW = 4.8, FH = 3.6, FX = X + 1.2;
    const pd = asm('stages', root, { title: "Documentación del proceso", sub: `“${M.TERMS.processDoc}”` });
    const wk = asm('final', root, { title: "La obra terminada", sub: `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in (hipotético)` });
    const dt = asm('detailD', root, { title: "Una imagen de detalle", sub: "se entrega solo cuando un acercamiento es evidencia que la imagen completa no puede mostrar" });
    const st = M.STAGES.slice(0, -1).map((name, i) => { const g = group(pd, SX(i), SY, 0); if (i === 0) study(g, 2.6, 2.0); else print(g, 2.6, 2.0, { hour: 13, n: i, darkGround: i === 1 }); return g; });
    const fin = group(wk, FX, SY, 0); print(fin, FW, FH, { hour: 13, n: 3 });
    const crop = group(dt, 0, 0, 0.5); [[0, 0.6, 1.3, 0.06], [0, -0.6, 1.3, 0.06], [0.62, 0, 0.06, 1.2], [-0.62, 0, 0.06, 1.2]].forEach(([x, y, w, h]) => slab(crop, w, h, 0.06, [x, y, 0], { pal: 'red', tone: 'hi', name: "Recorte de detalle" }));
    const det = group(dt, X + 7.6, SY, 0); print(det, 3.4, 3.4, { hour: 13, n: 3, big: true });
    const ar = arrow(dt, 'red', { name: "Ampliado" });
    let u = 0;
    labels.push(...M.STAGES.slice(0, -1).map((n, i) => mark(`${n}<br>tamaño N/A`, V(SX(i), SY - 1.6, 0), 'tick')),
      mark(`obra terminada<br>${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`, V(FX, SY - 2.5, 0), 'tick'), mark("detalle<br>tamaño N/A", V(X + 7.6, SY - 2.5, 0), "vec red"),
      mark('hypothetical', V(X - 10, -3.6, 0), 'tick'));
    ups.push(s => {
      u = M.U(s, 'doc'); const out = 1 - smooth(0.95, 1, u);
      st.forEach((g, i) => show(g, smooth(0.03 + 0.1 * i, 0.1 + 0.1 * i, u) * out)); show(fin, smooth(0.33, 0.42, u) * out);
      const c = smooth(0.48, 0.66, u); crop.position.set(FX + lerp(1.3, -0.9, c), SY + lerp(-0.8, 0.5, c), 0.5); show(crop, smooth(0.44, 0.48, u) * out);
      grow(ar, V(FX - 0.2, SY + 0.5, 0.6), V(X + 5.7, SY + 0.5, 0.6), smooth(0.66, 0.74, u) * out); show(det, smooth(0.72, 0.8, u) * out);
    });
  }

  // ---------- 6.5 materials, processes, ideas: apart, related, synthesized ----------
  {
    const X = ST.mpi, Y = 0.6, S = 4.2;
    const pal = ['dark', 'blue', 'red'], mats = pal.map(p => fader(p, 0.55));
    const planes = M.MPI.map((c, i) => { const a = asm(c.key, root, { title: c.name, sub: c.def }); const m = part(a, box(S, S, 0.08, 0.05), { mat: mats[i], tone: 'mid', name: c.name }); m.userData.home = null; return m; });
    const un = asm('unified', root, { title: "Síntesis", sub: `“${M.TERMS.synthesis}”` });
    const ring = [[0, S / 2 + 0.5, S + 1.1, 0.08], [0, -S / 2 - 0.5, S + 1.1, 0.08], [S / 2 + 0.5, 0, 0.08, S + 1.1], [-S / 2 - 0.5, 0, 0.08, S + 1.1]].map(([x, y, w, h]) => { const m = slab(un, w, h, 0.08, [X + x, Y + y, 0.5], { pal: 'ink', tone: 'hi', name: "Un resultado unificado" }); return m; });
    let st = { ...M.mpiAt(0), sp: 1 };
    const xs = sp => [-1, 0, 1].map(j => j * lerp(0, 5.6, sp));
    labels.push(...M.MPI.map((c, i) => live(() => { const x = xs(st.sp)[i]; return V(X + x, Y + S / 2 + 0.6 + 0.35 * i * (1 - st.sp), 0.6); }, () => c.name.toLowerCase(), ["vec grey", "vec blue", "vec red"][i])),
      live(() => V(X, Y - S / 2 - 1.3, 0), () => `fila C ${st.k + 1}: ${M.MPI_STATES[st.k]}`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'mpi'); st = M.mpiAt(u);
      // ease from the previous state's spread to this one's, early in each third
      const from = [1, 1, 0.45][st.k], to = st.spread; st.sp = lerp(from, to, smooth(0, 0.3, st.v));
      if (st.k === 0) st.sp = 1;
      const x = xs(st.sp);
      planes.forEach((m, i) => { m.position.set(X + x[i], Y + (st.k === 0 ? [0.6, -0.5, 0.3][i] : 0), 0.15 * i); m.rotation.z = st.k === 0 ? [0.12, -0.08, 0.05][i] : 0; });
      const r = st.k === 2 ? smooth(0.3, 0.5, st.v) * (1 - smooth(0.9, 1, st.v)) : 0; ring.forEach(m => { m.visible = r > 0.02; m.scale.setScalar(Math.max(r, 0.02)); });
      mats.forEach(m => fade(m, st.k === 2 ? lerp(0.55, 0.75, smooth(0.2, 0.5, st.v)) : 0.55));
    });
  }

  // ---------- 6.6 the rubric's rows as ladders: decision boxes, a "no" exit to a score, a token walking down ----------
  function ladder(row, X, Y, BW) {
    const R = M.RULES[row], n = R.steps.length, by = i => Y + 3.2 - 2.5 * i, SX = X + BW / 2 + 2.4;
    const bx = asm(`rule${row}`, root, { title: `Fila ${row}: ${R.name}`, sub: "empieza por el punto de puntuación 1 y aplica las reglas de decisión tal como están escritas" });
    R.steps.forEach((st, i) => card(bx, BW, 1.5, [X, by(i), 0], { name: `Decisión ${i + 1}` }));
    const sc = asm(`score${row}`, root, { title: "Puntos de puntuación", sub: "el primer «no» otorga esa puntuación; tres «sí» otorgan 3" });
    const tiles = [...R.steps.map((st, i) => ({ s: st.no, p: V(SX, by(i), 0) })), { s: R.yes, p: V(X, by(n) - 0.2, 0) }];
    const tm = tiles.map(t => fader('paper')), tl = tiles.map((t, i) => part(sc, box(1.3, 1.3, 0.5, 0.08), { mat: tm[i], tone: 'mid', name: `Puntuación ${t.s}`, pos: t.p.toArray() }));
    const RED = shadeMat('red'), TR = fader('red'), tok = asm(`token${row}`, root, { title: "Un portafolio", sub: "un portafolio hipotético que baja por las reglas" });
    const ball = part(tok, new THREE.SphereGeometry(0.34, 24, 16), { mat: TR, tone: 'hi', name: "El portafolio" }); ball.userData.home = null;

    R.steps.forEach((st, i) => { const a = rod(bx, { r: 0.03, pal: 'dark', tone: 'lo', name: "No" }); setRod(a, V(X + BW / 2, by(i), 0), V(SX - 0.65, by(i), 0)); const b = rod(bx, { r: 0.03, pal: 'dark', tone: 'lo', name: "Sí" }); setRod(b, V(X, by(i) - 0.75, 0), V(X, by(i + 1) + (i === n - 1 ? 0.45 : 0.75), 0)); });
    let c = { k: 0, u: 0 };
    labels.push(...R.steps.map((st, i) => mark(wrap(st.short, BW * 4.6), V(X, by(i), 0.3))),
      ...R.steps.map((st, i) => mark('no', V(X + BW / 2 + 0.9, by(i) + 0.35, 0), 'tick')), ...R.steps.map((st, i) => mark('yes', V(X + 0.5, by(i) - 1.25, 0), 'tick')),
      ...tiles.map((t, i) => live(() => t.p.clone().add(V(0, 0, 0.4)), () => `${t.s}`, "vec grey")),
      mark(`Fila ${row}: ${R.name.replace('Practice, Experimentation, and Revision', 'Practice, Experimentation,<br>and Revision')}`, V(X - BW / 2, Y + 6.0, 0), 'board'),
      live(() => V(X - BW / 2, Y + 5.1, 0), () => wrap(M.CASES[row][c.k].who, 44), "mark lft"));
    ups.push(s => {
      c = M.cycle(s, `row${row}`, M.CASES[row].length); const ans = M.CASES[row][c.k].ans, stop = M.stopAt(ans);
      // the walk: down one box per answer of yes, then out to the score the first no (or the last yes) awards
      const way = [V(X, by(0) + 1.15, 0.9), ...Array.from({ length: Math.min(stop + 1, n) }, (_, i) => V(X, by(i), 0.9)), tiles[stop].p.clone().setZ(0.9)];
      const w = smooth(0.04, 0.6, c.u) * (way.length - 1), j = Math.min(Math.floor(w), way.length - 2);
      ball.position.lerpVectors(way[j], way[j + 1], w - j); fade(TR, ends(c.u, 0.04));
      tl.forEach((m, i) => { const hit = i === stop && c.u > 0.62; m.scale.setScalar(hit ? 1.15 : 1); m.material = hit ? RED : tm[i]; });
    });
  }
  ladder('A', ST.rowA, -0.6, 6.4);
  ladder('B', ST.rowB, -0.6, 6.4);
  ladder('C', ST.rowCD - 8.4, -0.6, 4.8);
  ladder('D', ST.rowCD + 4.4, -0.6, 4.8);

  // ---------- 6.6 how the rows add up: weights, independent scores, more than half ----------
  {
    const X = ST.weights, BY = -0.4, cx = r => X - 7.5 + [0, 3.6, 8.2, 12.8][M.ROWS.indexOf(r)], wd = r => M.WEIGHT[r] / 10, U1 = 1.1;
    const wt = asm('weights', root, { title: "La ponderación", sub: `filas A y D ${M.WEIGHT.A}% cada una; filas B y C ${M.WEIGHT.B}% cada una` });
    M.ROWS.forEach(r => slab(wt, wd(r), 0.3, 1.6, [cx(r), BY - 0.15, 0], { pal: 'base', name: `Fila ${r}: ${M.WEIGHT[r]}%` }));
    const sc = asm('rowScores', root, { title: "Puntuaciones por fila", sub: "cada fila se puntúa con sus propios criterios; las puntuaciones pueden diferir entre filas" });
    const ghost = shadeMat('paper', { opacity: 0.25 });
    M.ROWS.forEach(r => slab(sc, wd(r) - 0.1, 3 * U1, 1.4, [cx(r), BY + 1.5 * U1, 0], { mat: ghost, tone: 'faint', name: "Puntuación 3 (la máxima)" }));
    const blocks = M.ROWS.map(r => [0, 1, 2].map(j => { const m = slab(sc, wd(r) - 0.2, U1 - 0.08, 1.3, [cx(r), BY + U1 * (j + 0.5), 0], { pal: 'red', name: `Puntuación de la fila ${r}` }); m.userData.home = null; return m; }));
    const pp = asm('prep', root, { title: "Preponderancia de la evidencia", sub: `la terminología de la rúbrica: «${M.TERMS.preponderance}»` });
    const tiles = Array.from({ length: M.PREP.of }, (_, i) => part(pp, box(0.8, 0.6, 0.12, 0.03), { pal: i < M.PREP.k ? 'blue' : 'paper', tone: 'lo', name: i < M.PREP.k ? "Muestra el criterio" : "No lo muestra", pos: [X - 7.2 + i * 1.0, BY - 2.6, 0] }));
    let c = { k: 0, u: 0 };
    labels.push(...M.ROWS.map(r => mark(`${r}`, V(cx(r), BY - 0.95, 0.8), "vec grey")), ...M.ROWS.map(r => mark(`${M.WEIGHT[r]}%`, V(cx(r), BY - 1.45, 0.8), 'tick')),
      ...M.ROWS.map(r => live(() => V(cx(r), BY + 3 * U1 + 0.6, 0), () => `${M.PORTFOLIOS[c.k].s[r]}`, "vec red")),
      live(() => V(X - 8, 5.0, 0), () => `${M.PORTFOLIOS[c.k].name} (hypothetical)`, 'board'),
      mark(`${M.PREP.k} de ${M.PREP.of}: más de la mitad`, V(X, BY - 3.4, 0), "vec blue"));
    ups.push(s => {
      c = M.cycle(s, 'weights', M.PORTFOLIOS.length); const P = M.PORTFOLIOS[c.k].s;
      M.ROWS.forEach((r, i) => blocks[i].forEach((m, j) => { const v = smooth(0.06 + 0.12 * j, 0.14 + 0.12 * j, c.u) * (1 - smooth(0.92, 1, c.u)) * (j < P[r] ? 1 : 0); m.visible = v > 0.01; m.scale.set(1, Math.max(v, 0.01), 1); }));
    });
  }

  // ---------- 6.7 the writing: two prompts of 850 characters, and the fields for each image ----------
  {
    const X = ST.write, k = 0.012, FX = X - 9.5;   // world units per character
    const pw = asm('prompts', root, { title: "Las dos indicaciones", sub: `${M.SI.prompt} caracteres como máximo cada una, con espacios incluidos` });
    const PY = [3.8, 1.6], LEN = [M.SAMPLE1_LEN, 0];
    PY.forEach((y, i) => slab(pw, M.SI.prompt * k + 0.3, 1.2, 0.1, [FX + M.SI.prompt * k / 2, y, 0], { pal: 'board', tone: 'lo', name: `Indicación ${i + 1}` }));
    const fills = PY.map((y, i) => { const m = part(pw, box(1, 0.7, 0.12, 0.03), { pal: i ? 'blue' : 'red', tone: 'mid', name: `Respuesta ${i + 1}` }); m.userData.home = null; return m; });
    const fw = asm('fields', root, { title: "Para cada una de las 15 imágenes", sub: "materiales, procesos, herramientas digitales, tamaño y cita de la imagen" });
    const FY = i => -0.8 - 1.0 * i;
    M.FIELDS.forEach((f, i) => slab(fw, (f.max || 120) * k + 0.2, 0.6, 0.1, [FX + (f.max || 120) * k / 2, FY(i), 0], { pal: f.max ? 'board' : 'base', tone: 'lo', name: f.name }));
    const ff = M.FIELDS.map(f => { const m = part(fw, box(1, 0.4, 0.12, 0.03), { pal: 'dark', tone: 'mid', name: `${f.name}, lleno` }); m.userData.home = null; return m; });
    let u = 0;
    const n1 = () => Math.round(LEN[0] * smooth(0.03, 0.35, u)), n2 = () => Math.round(M.SI.prompt * smooth(0.36, 0.55, u));
    const fillAt = i => smooth(0.58 + 0.07 * i, 0.64 + 0.07 * i, u);
    labels.push(mark("indicación 1: la indagación", V(FX, PY[0] + 0.95, 0), 'board'), mark("indicación 2: práctica, experimentación, revisión", V(FX, PY[1] + 0.95, 0), 'board'),
      live(() => V(FX + M.SI.prompt * k + 0.6, PY[0], 0), () => `${n1()} / ${M.SI.prompt}`, "mark lft"), live(() => V(FX + M.SI.prompt * k + 0.6, PY[1], 0), () => `${n2()} / ${M.SI.prompt}${n2() >= M.SI.prompt ? ": se detiene" : ''}`, "mark lft"),
      ...M.FIELDS.map((f, i) => mark(f.max ? f.name.toLowerCase() : "tamaño: alto × ancho × profundidad, en pulgadas", V(FX - 0.3, FY(i), 0), 'tick')),
      ...M.FIELDS.map((f, i) => live(() => V(FX + (f.max || 120) * k + 0.5, FY(i), 0), () => f.max ? `${Math.round(f.max * fillAt(i))} / ${f.max}` : (fillAt(i) > 0.5 ? `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, o N/A` : ''), "mark lft")));
    ups.push(s => {
      u = M.U(s, 'write'); const out = 1 - smooth(0.95, 1, u);
      [n1(), n2()].forEach((n, i) => { const w = Math.max(n * k * out, 0.01); fills[i].scale.x = w; fills[i].position.set(FX + w / 2 + 0.15, PY[i], 0.08); fills[i].visible = w > 0.02; });
      M.FIELDS.forEach((f, i) => { const w = Math.max((f.max || 60) * k * fillAt(i) * out, 0.01); ff[i].scale.x = w; ff[i].position.set(FX + w / 2 + 0.1, FY(i), 0.08); ff[i].visible = w > 0.02; });
    });
  }

  // ---------- 6.8 integrity and AI: where in the process each kind of AI use is allowed ----------
  {
    const X = ST.ai, n = M.PHASES.length, px = i => X - 10 + 4 * i, Y = 0;
    const ph = asm('phases', root, { title: "El proceso artístico", sub: "desde la investigación hasta la obra final presentada" });
    M.PHASES.forEach((p, i) => card(ph, 3.4, 1.4, [px(i), Y, 0], { name: p, pal: i === n - 1 ? 'paper' : 'board' }));
    const ga = asm('genAI', root, { title: "IA generativa", sub: "permitida en las primeras etapas; prohibida en la obra final presentada" });
    M.PHASES.forEach((p, i) => slab(ga, 3.6, 0.5, 0.4, [px(i), Y + 2.0, 0], { pal: M.genAllowed(i) ? 'blue' : 'red', name: M.genAllowed(i) ? "Permitida" : "Prohibida" }));
    const ne = asm('editAI', root, { title: "Edición con IA no generativa", sub: "permitida en imágenes creadas por el estudiante en todas las etapas" });
    slab(ne, 4 * (n - 1) + 3.6, 0.5, 0.4, [X, Y - 2.0, 0], { pal: 'blue', name: "Permitida en todas las etapas" });
    // a preexisting source, cited, carried along and transformed by the student's own layers
    const sr = asm('source', root, { title: "Una fuente preexistente, citada", sub: "debe acreditarse y transformarse de forma observable con el trabajo propio del estudiante" });
    const sg = group(sr, 0, 0, 0);
    slab(sg, 2.4, 1.8, 0.12, [0, 0, 0], { pal: 'dark', tone: 'mid', name: "Imagen preexistente (citada)" });
    const layers = [0, 1, 2, 3].map(j => { const m = j === 3 ? part(sg, DISC(0.45), { pal: 'red', name: "La marca propia del estudiante", pos: [0.4, 0.3, 0.3] }) : slab(sg, 1.6 - 0.2 * j, 1.0, 0.03, [-0.5 + 0.45 * j, -0.2 + 0.2 * j, 0.12 + 0.05 * j], { mat: GLASS, tone: 'lo', name: "La capa del estudiante" }); m.userData.home = null; return m; });
    let u = 0, at = 0;
    labels.push(...M.PHASES.map((p, i) => mark(wrap(p, 14), V(px(i), Y, 0.3))),
      mark("IA generativa", V(px(0) - 1.8, Y + 2.75, 0), 'board'), mark("edición con IA no generativa", V(px(0) - 1.8, Y - 2.75, 0), 'board'),
      mark('allowed', V(px(2), Y + 2.7, 0), "vec blue"), mark('prohibited', V(px(n - 1), Y + 2.7, 0), "vec red"), mark("permitida en todas las etapas", V(X + 2, Y - 2.75, 0), "vec blue"),
      live(() => V(px(at), Y + 5.3, 0), () => at === 0 ? "fuente citada" : 'transformed', 'tick'));
    ups.push(s => {
      u = M.U(s, 'ai'); const w = smooth(0.04, 0.8, u) * (n - 1); at = Math.round(w);
      sg.position.set(lerp(px(0), px(n - 1), w / (n - 1)), Y + 4.0, 0); show(sg, ends(u, 0.04));
      layers.forEach((m, j) => { const v = smooth(0.6 + j, 1.4 + j, w); m.visible = v > 0.02; m.scale.setScalar(Math.max(v, 0.02)); });
    });
  }

  // ---------- 6.9 a year: images accumulating month by month toward the deadline ----------
  {
    const X = ST.year, n = M.PLAN.length, mx = i => X - 11.7 + 2.6 * i, Y = -1.6;
    const mo = asm('months', root, { title: "El ciclo escolar", sub: `el AP Digital Portfolio abre en ${M.OPENS}; la entrega cierra el ${M.DEADLINE}` });
    const mm = M.PLAN.map(() => fader('board')), mt = M.PLAN.map((p, i) => part(mo, box(2.3, 1.0, 0.5, 0.06), { mat: mm[i], tone: 'mid', name: p.m, pos: [mx(i), Y, 0] }));
    const im = asm('images', root, { title: "Imágenes hechas", sub: `${M.SI.images} para cuando se redactan los textos (un plan hipotético)` });
    const stack = []; M.PLAN.forEach((p, i) => { for (let j = 0; j < p.add; j++) { const g = group(im, mx(i), Y + 1.1 + 0.95 * j, 0); print(g, 1.2, 0.8, { hour: 8 + 1.6 * j + i, n: 1 + ((i + j) % 3) }); stack.push({ g, i }); } });
    const dl = asm('deadline', root, { title: "La fecha límite", sub: M.DEADLINE });
    slab(dl, 0.2, 5.4, 0.2, [mx(n - 1) + 1.35, Y + 2.0, 0], { pal: 'red', name: "Fecha límite" });
    let k = 0;
    labels.push(...M.PLAN.map((p, i) => mark(p.m, V(mx(i), Y, 0.4), 'mark')),
      live(() => V(X - 12.5, 5.2, 0), () => `${M.PLAN[k].m}: ${M.PLAN[k].task}`, 'board'),
      live(() => V(X - 12.5, 4.4, 0), () => `${M.PLAN_CUM[k]} de ${M.SI.images} imágenes`, "mark lft"),
      mark("abre el portafolio", V(mx(0), Y - 1.0, 0), 'tick'), mark("7 de mayo", V(mx(n - 1) + 1.35, Y + 5.1, 0), "vec red"), mark("plan hipotético", V(X + 9, -4.0, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'year'); k = M.yearMonth(u); const out = 1 - smooth(0.95, 1, u);
      stack.forEach(({ g, i }) => show(g, (i <= k ? 1 : 0) * out));
      mt.forEach((m, i) => { m.material = i === k ? shadeMat('red') : mm[i]; });
    });
  }

  return { labels, update: (s, look = {}) => { lk = look; for (const f of ups) f(s, look); } };
}
