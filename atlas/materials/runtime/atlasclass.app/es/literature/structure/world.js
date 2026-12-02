// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Plots are curves on
// graph paper and rows of event blocks; passages are leaves whose bars are as long as the real lines (or paragraphs);
// poems are stacks of line blocks that fold and hinge where they turn; characters are pawns.
// Colour code: red is what the page is about (the tension, the causes, the planted detail, the flashback, the turn,
// the interruption, the line that stops); blue the second thing (fortunes, what a character hopes, the imagined
// escape, the other side of a contrast, the reader moving through a poem).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod } from '../kit.js';
import { leaf, pawn, pawns, block, place, slab, fader, lerp, mark, live } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { curve: 0, chain: 40, expo: 80, conflict: 115, order: 150, pace: 190, doors: 228, fold: 262, contrast: 296, pattern: 336, lines: 372, sonnet: 406 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V(), T3 = V();
// a travelling arrow: a trail from A to B bowed by the vector bz at its middle, with a head at its tip
function courier(parent, name, { r = 0.06, n = 40, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), trail = part(parent, geo, { pal, tone: 'hi', name }); trail.userData.home = null;
  const head = arrow(parent, pal, { r: r * 0.9, head: 0.45, headR: 0.22, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  const at = (A, B, bz, t, out) => { const k = 4 * t * (1 - t); return out.set(lerp(A.x, B.x, t) + bz.x * k, lerp(A.y, B.y, t) + bz.y * k, lerp(A.z, B.z, t) + bz.z * k); };
  return {
    set(A, B, bz, u, show = 1) {
      const vis = show > 0.01 && u > 0.01; trail.visible = vis;
      if (!vis) { head.visible = false; return; }
      for (let i = 0; i <= n; i++) at(A, B, bz, u * i / n, pts[i]);
      geo.update(pts);
      at(A, B, bz, Math.max(u - 0.03, 0), T1); at(A, B, bz, u, T2);
      setArrow(head, T2, T3.subVectors(T2, T1).normalize().multiplyScalar(0.45));
    },
  };
}
// a pawn that can fade (an unseen character): its own translucent body and head
function ghost(parent, name, pos, s = 1) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  const mat = fader('paper', 0.3);
  part(g, new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), { name, mat, pos: [0, 0.22, 0], tone: 'lo' });
  part(g, new THREE.SphereGeometry(0.13, 16, 12), { name, mat, pos: [0, 0.56, 0], tone: 'lo' });
  return g;
}
const lens = lines => lines.map(l => l.length);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener and 3.E: Oedipus the King as a tension curve, events standing on it as they happen ----------
  {
    const X = ST.curve;
    const B = graphBoard(root, { at: [X - 10, 0, 0], x: [0, 10], y: [0, 10], unit: [2, 0.75], grid: [1, 1], ticks: [20, 5] });
    const tn = asm('tension', root, { title: "Tensión", sub: "lo que está en juego y sigue sin resolver, verso por verso" });
    const cv = liveCurve(B, tn, { r: 0.07, pal: 'red', name: "La curva de tensión" });
    const head = dot(tn, { r: 0.2, pal: 'red', name: "Hasta dónde ha llegado la obra" }); head.userData.home = null;
    const ev = asm('events', root, { title: "Los sucesos", sub: "las escenas de Oedipus the King, en orden" });
    const cl = asm('climax', root, { title: "El clímax", sub: "el reconocimiento: “all brought to pass, all true!”" });
    const blocks = M.OED.map(e => ({ e, m: block(e.climax ? cl : ev, e.climax ? 'red' : 'paper', e.name) }));
    let x = 0;
    labels.push(...B.tickLabels({ xTicks: false, skipY: [10], xName: "la obra, de la primera escena a la última", yName: 'tension' }),
      ...M.OED.map((e, i) => live(() => x >= e.x ? B.P(e.x, e.t).add(V(0, i % 2 ? -0.75 : 0.75, 0.3)) : null, () => e.name, e.climax ? "vec red" : 'tick')));
    ups.push(s => {
      const u = M.U(s, 'curve'), out = 1 - smooth(0.92, 1, u);
      x = M.curveX(u);
      cv.visible = x > 0.05 && out > 0.4; if (cv.visible) cv.set(M.tension, 0, x);
      head.visible = cv.visible; head.position.copy(B.P(x, M.tension(x), 0.15));
      blocks.forEach(({ e, m }) => {
        const g = smooth(e.x - 0.05, e.x + 0.35, x) * out, h = (e.climax ? 0.62 : 0.4) * g, p = B.P(e.x, e.t);
        m.visible = g > 0.01; place(m, p.x - h, p.x + h, p.y - h, p.y + h, 0.1, 0.1 + 2 * h);
      });
    });
  }

  // ---------- 3.A, 3.E, 3.B: The Diamond Necklace as a chain of causes, with Mathilde's fortunes over it ----------
  {
    const X = ST.chain, n = M.NECK.length, bx = i => X - 12 + 3 * i;
    const nk = asm('necklace', root, { title: "Los sucesos", sub: "The Diamond Necklace, cada suceso causado por el anterior" });
    slab(nk, 27, 0.3, 2.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La trama" });
    const ls = asm('loss', root, { title: "La pérdida", sub: "el suceso del que depende todo lo posterior" });
    const pa = asm('paste', root, { title: "La última línea", sub: "“my necklace was paste!”" });
    const pmat = { paper: shadeMat('paper'), red: shadeMat('red') };
    let paste;
    M.NECK.forEach((e, i) => {
      const m = slab(e.loss ? ls : e.reveal ? pa : nk, 2.2, 1.4, 1.2, [bx(i), 0.7, 0], { name: e.name, ex: [0, 0, 0.8] });
      if (e.reveal) paste = m;
    });
    const cs = asm('cause', root, { title: "Causa y efecto", sub: "cada suceso hace que ocurra el siguiente" });
    const arr = M.NECK.slice(1).map((e, i) => arrow(cs, 'red', { r: 0.07, head: 0.36, headR: 0.2, name: `${M.NECK[i].name} → ${e.name}` }));
    const fo = asm('fortune', root, { title: "La fortuna de Mathilde", sub: "sube hasta el baile, cae después (una lectura)" });
    const fy = i => 2.3 + 0.42 * M.NECK[i].fortune;
    const dots = M.NECK.map(() => { const d = dot(fo, { r: 0.16, pal: 'blue', name: "Su fortuna en este suceso" }); d.userData.home = null; return d; });
    const N = 96, fgeo = liveTube(N, 0.05, 8), fline = part(fo, fgeo, { pal: 'blue', tone: 'hi', name: "Su fortuna" }); fline.userData.home = null;
    const fpts = Array.from({ length: N + 1 }, () => V());
    const back = courier(pa, "La revelación se remonta al préstamo");
    let p = 0, rv = 0;
    labels.push(...M.NECK.map((e, i) => mark(e.name, () => V(bx(i), [-0.6, -1.45, -2.3][i % 3], 1.3), e.reveal ? 'mark' : 'tick')),
      live(() => p > 4.5 ? V(bx(4), fy(4) + 0.7, 0) : null, () => "La fortuna de Mathilde", "vec blue"),
      live(() => rv > 0.5 && p > n - 1.05 ? V(lerp(bx(M.BORROW), bx(M.REVEAL), 0.5), 8.6, 0.5) : null, () => `vale como máximo ${M.FR.paste} francos`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'chain'), out = M.chainOut(u);
      p = M.chainP(u); rv = look.reveal ?? 0;
      arr.forEach((a, i) => { const g = smooth(i, i + 0.7, p); setArrow(a, V(bx(i) + 1.1, 0.8, 0.2), V(0.8 * g, 0, 0), g * out); });
      dots.forEach((d, i) => { d.position.set(bx(i), fy(i), 0); d.visible = p >= i - 0.3 && out > 0.05; });
      for (let j = 0; j <= N; j++) { const q = p * j / N, k = Math.min(Math.floor(q), n - 2), w = q - k; fpts[j].set(lerp(bx(k), bx(k + 1), w), lerp(fy(k), fy(k + 1), w), 0); }
      fgeo.update(fpts); fline.visible = p > 0.05 && out > 0.3;
      paste.material = rv > 0.5 ? pmat.red : pmat.paper;
      back.set(V(bx(M.REVEAL), 1.5, 0.4), V(bx(M.BORROW), 1.5, 0.4), V(0, 5, 1.4), smooth(0.78, 0.88, u), rv > 0.5 ? out : 0);
    });
  }

  // ---------- 3.B and 3.D: The Story of an Hour as a leaf of paragraphs; the first plants what the last pays off ----------
  {
    const X = ST.expo;
    const st = asm('story', root, { title: "“The Story of an Hour”", sub: "sus 23 párrafos, cada barra tan larga como el párrafo" });
    const L = leaf(st, M.HOUR.paras, { pos: [X - 1, 0, 0], width: 7, gap: 0.34, name: "“The Story of an Hour”", lineName: i => `Párrafo ${i + 1}` });
    L.mark(M.HOUR.planted, 'red'); L.mark(M.HOUR.end, 'red');
    const pl = asm('planted', root, { title: "El detalle sembrado", sub: "“afflicted with a heart trouble”" });
    const c = courier(pl, "El mal del corazón, cobrado al final");
    const fr = asm('free', root, { title: "Lo que siente", sub: "“free, free, free!”" });
    const cf = M.HOUR.free.map(() => courier(fr, "Su alegría, frente a lo que dicen los médicos", { pal: 'blue', r: 0.05 }));
    let irony = 0, marked = false;
    // labels beside the leaf, level with their paragraph (bars differ in length, so not at the bar's end)
    const side = (i, dx) => { const p = L.at(i); p.x = X - 1 + dx; return p; };
    labels.push(mark("“afflicted with a heart trouble”", () => side(M.HOUR.planted, 6.4), "vec red"),
      mark("“of joy that kills”", () => side(M.HOUR.end, 5.6), "vec red"),
      mark('¶ 1', () => side(M.HOUR.planted, -4.5), 'tick'), mark('¶ 23', () => side(M.HOUR.end, -4.5), 'tick'),
      live(() => irony > 0.5 ? side(M.HOUR.free[0], 5.6) : null, () => "“free, free, free!”", "vec blue"),
      live(() => irony > 0.5 ? side(M.HOUR.free[1], 5.6) : null, () => "“Body and soul free!”", "vec blue"));
    ups.push(s => {
      const p = M.expoU(M.U(s, 'expo'));
      irony = look.irony ?? 0;
      if ((irony > 0.5) !== marked) { marked = irony > 0.5; M.HOUR.free.forEach(i => L.mark(i, marked ? 'blue' : 'paper')); }
      c.set(L.at(M.HOUR.planted), L.at(M.HOUR.end), V(3.2, 0, 1), p.go, p.out * smooth(0, 0.5, p.plant));
      cf.forEach((k, j) => k.set(L.at(M.HOUR.free[j]), L.at(M.HOUR.end), V(1.6, 0, 0.8), p.go, irony > 0.5 ? p.out : 0));
    });
  }

  // ---------- 3.F: Trifles: two conflicts crossing at Mrs. Peters ----------
  {
    const X = ST.conflict;
    const kt = asm('kitchen', root, { title: "La cocina de los Wright", sub: "toda la obra transcurre en ella" });
    slab(kt, 13, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La cocina" });
    const pe = asm('peters', root, { title: "Mrs. Peters", sub: "la esposa del sheriff, donde se cruzan los conflictos" });
    const pp = pawn(pe, { name: "Mrs. Peters", pos: [X, 0, 0], s: 1.6, pal: 'paper' }); pp.userData.home = null;
    const lo = asm('loyal', root, { title: "La ley contra Minnie", sub: "su conflicto interno: “the law is the law”" });
    slab(lo, 1.4, 2.8, 1.2, [X - 5.2, 1.4, 0], { pal: 'dark', name: "La ley" });
    ghost(lo, "Minnie Wright, nunca vista", [X + 5.2, 0, 0], 2.2);
    const lr = rod(lo, { r: 0.04, pal: 'blue', name: "Ley contra lealtad" }); setRod(lr, V(X - 4.4, 1.2, 0), V(X + 4.6, 1.2, 0));
    const pull = [arrow(lo, 'blue', { r: 0.08, head: 0.4, headR: 0.22, name: "La atracción de la ley" }), arrow(lo, 'blue', { r: 0.08, head: 0.4, headR: 0.22, name: "La atracción de la historia de Minnie" })];
    const sd = asm('sides', root, { title: "Los hombres contra las mujeres", sub: "el conflicto externo: “trifles”" });
    const men = pawns(sd, 3, { pal: 'dark', name: "El sheriff, el fiscal del condado, Mr. Hale", o: [X, 0, -3.2], r: 3 });
    men.begin(); [-1, 0, 1].forEach(k => men.put(X + 1.1 * k, 0, -3.4, 1.4)); men.end();
    pawn(sd, { name: "Mrs. Hale", pos: [X + 0.4, 0, 3.4], s: 1.4, pal: 'red' });
    const sr = rod(sd, { r: 0.04, pal: 'red', name: "Hombres contra mujeres" }); setRod(sr, V(X, 1.4, -2.8), V(X, 1.4, 2.8));
    let sw = 0;
    labels.push(mark("“the law is the law”", () => V(X - 5.2, 3.4, 0), "vec blue"), mark("Minnie Wright (nunca en escena)", () => V(X + 5.2, 2.0, 0), 'mark'),
      mark("los hombres: “trifles”", () => V(X, 1.5, -4.2), 'tick'), mark("Mrs. Hale", () => V(X + 2.2, 0.4, 3.4), "vec red"),
      live(() => V(X + sw, -0.2, 1.2), () => "Mrs. Peters", 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'conflict'), w = Math.sin(TAU * c / M.swayP);
      sw = 0.7 * w; pp.position.set(X + sw, 0, 0);
      setArrow(pull[0], V(X + sw - 0.4, 0.6, 0.3), V(-1.8, 0, 0), Math.max(-w, 0));
      setArrow(pull[1], V(X + sw + 0.4, 0.6, 0.3), V(1.8, 0, 0), Math.max(w, 0));
    });
  }

  // ---------- 3.A, 3.B: Owl Creek Bridge: the parts in the order told, then in the order they happen ----------
  {
    const X = ST.order, S = 14 / M.OWL_WORDS, gap = 0.35;
    const W = M.OWL.map(p => Math.max(p.words * S, 0.35));
    const fb = asm('flashback', root, { title: "El flashback", sub: "Parte II: contada en segundo lugar, ocurrida primero" });
    const pt = asm('parts', root, { title: "Las partes", sub: "ancho: palabras en la página" });
    const dr = asm('dream', root, { title: "La huida imaginada", sub: "Parte III: páginas de ella, en el instante de la caída" });
    slab(pt, 16.6, 0.25, 2, [X, -0.13, 0], { pal: 'base', tone: 'lo', name: "El cuento" });
    const bl = M.OWL.map(p => block(p.key === 'past' ? fb : p.imagined ? dr : pt, p.key === 'past' ? 'red' : p.imagined ? 'blue' : 'paper', p.name));
    const xs = key => { let x = X - 8.3; const ord = M.OWL.map((_, i) => i).sort((a, b) => M.OWL[a][key] - M.OWL[b][key]), out = []; ord.forEach(i => { out[i] = x; x += W[i] + gap; }); return out; };
    const TELL = xs('tell'), CHRONO = xs('chrono');
    let w = 0;
    labels.push(...M.OWL.map((p, i) => live(() => V(lerp(TELL[i], CHRONO[i], w) + W[i] / 2, [-0.6, -1.3, 2.1, -0.6][i], 1.1), () => p.name, p.key === 'past' ? "vec red" : p.imagined ? "vec blue" : 'tick')),
      live(() => V(X, 4.2, 0), () => w < 0.5 ? "el orden en la página" : "el orden en la historia", 'board'));
    ups.push(s => {
      w = M.orderW(M.U(s, 'order'));
      bl.forEach((m, i) => { const x = lerp(TELL[i], CHRONO[i], w), y = (M.OWL[i].key === 'past' ? 1.8 : 0) * Math.sin(Math.PI * w); place(m, x, x + W[i], y, y + 1.4, -0.6, 0.6); });
    });
  }

  // ---------- 3.A: pacing: words on the page against time in the story ----------
  {
    const X = ST.pace, H = 100;   // bar heights in hundreds of words
    const B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, 4], y: [0, 24], unit: [3.4, 0.24], grid: [1, 4], ticks: [10, 4] });
    const tx = asm('text', root, { title: "Palabras en la página", sub: "cada parte de Owl Creek Bridge, en centenas de palabras" });
    const ins = asm('instant', root, { title: "El instante de la caída", sub: `${M.OWL[2].words.toLocaleString('en-US')} palabras para el tiempo que tarda un cuerpo en caer` });
    M.OWL.forEach((p, i) => { const m = block(p.imagined ? ins : tx, p.imagined ? 'red' : 'paper', p.name), a = B.P(i + 0.15, 0), b = B.P(i + 0.85, p.words / H); place(m, a.x, b.x, a.y, Math.max(b.y, a.y + 0.06), 0.02, 0.5); });
    const rd = asm('reading', root, { title: "El lector", sub: "lectura a ritmo constante: lenta donde se acumulan las palabras" });
    const cur = rod(rd, { r: 0.05, pal: 'blue', name: "Dónde está el lector" });
    let k = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: 'part', yName: "palabras en la página (centenas)" }),
      ...M.OWL.map((p, i) => mark(p.name, () => B.P(i + 0.5, 0).add(V(0, i % 2 ? -0.9 : -0.45, 0.3)), 'tick')),
      ...M.OWL.map((p, i) => mark(p.story, () => B.P(i + 0.5, p.words / H).add(V(0, 0.45, 0.3)), p.imagined ? "vec red" : 'mark')),
      live(() => B.P(4, 24).add(V(-1.6, 0.6, 0)), () => `reading: ${["Parte I", "Parte II", "Parte III", "la última oración"][k]}`, "vec blue"));
    ups.push(s => {
      let w = M.paceU(M.U(s, 'pace')) * M.OWL_WORDS; k = 0;
      while (k < 3 && w > M.OWL[k].words) { w -= M.OWL[k].words; k++; }
      const x = k + 0.15 + 0.7 * Math.min(w / M.OWL[k].words, 1);
      setRod(cur, B.P(x, 0, 0.6), B.P(x, 23, 0.6));
    });
  }

  // ---------- 3.F: The Lady, or the Tiger?: the door opens and the story stops ----------
  {
    const X = ST.doors;
    const ar = asm('arena', root, { title: "La arena", sub: "dos puertas idénticas, una al lado de la otra" });
    part(ar, cyl(7.5, 0.3, 64), { pal: 'base', tone: 'lo', name: "La arena", pos: [X, -0.15, 0] });
    const doors = [-1, 1].map(k => {
      const g = asm(k < 0 ? 'doorL' : 'doorR', root, { title: k < 0 ? "La puerta izquierda" : "La puerta derecha", sub: k < 0 ? "la que ella no indicó" : "“she had moved her hand to the right”" });
      const x = X + 3.2 * k;
      slab(g, 0.4, 4, 0.6, [x - 1.3, 2, -3], { name: "Marco de la puerta" }); slab(g, 0.4, 4, 0.6, [x + 1.3, 2, -3], { name: "Marco de la puerta" }); slab(g, 3, 0.4, 0.6, [x, 4.2, -3], { name: "Marco de la puerta" });
      slab(g, 2.2, 3.8, 0.12, [x, 1.9, -3.4], { pal: 'dark', tone: 'lo', name: "Tras la puerta: desconocido" });
      const hinge = new THREE.Group(); hinge.position.set(x - 1.1, 0, -3); g.add(hinge);
      slab(hinge, 2.2, 3.8, 0.16, [1.1, 1.9, 0], { pal: k < 0 ? 'paper' : 'red', name: k < 0 ? "La puerta izquierda" : "La puerta derecha" });
      return hinge;
    });
    const yo = asm('youth', root, { title: "El joven", sub: "camina hacia la puerta que ella indicó" });
    const you = pawn(yo, { name: "El joven", pos: [X, 0, 4], s: 1.5 }); you.userData.home = null;
    const pr = asm('princess', root, { title: "La princesa", sub: "“she had decided what she would answer”" });
    slab(pr, 2, 1.2, 2, [X - 6, 0.6, 2.6], { pal: 'base', name: "El asiento real" });
    pawn(pr, { name: "La princesa", pos: [X - 6, 1.2, 2.6], s: 1.3, pal: 'blue' });
    const hand = arrow(pr, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Su mano, a la derecha" });
    let d = M.doorsU(0);
    labels.push(mark("¿la dama?", () => V(X - 3.2, 5, -3), 'qmark'), mark("¿el tigre?", () => V(X + 3.2, 5, -3), 'qmark'),
      mark("la princesa", () => V(X - 6, 3.4, 2.6), "vec blue"),
      live(() => d.ajar > 0.6 && d.out > 0.5 ? V(X + 3.2, 6.1, -3) : null, () => "“Which came out of the opened door”", 'board'));
    ups.push(s => {
      d = M.doorsU(M.U(s, 'doors'));
      const t = d.walk * d.out;
      you.position.set(lerp(X, X + 3.2, t), 0, lerp(4, -1.2, t));
      doors[1].rotation.y = 0.5 * d.ajar * d.out;
      setArrow(hand, V(X - 5.4, 2.4, 2.6), V(5.6, 0, -3.6), smooth(0, 0.08, M.U(s, 'doors')) * d.out);
    });
  }

  // ---------- 3.D: Sonnet 29 as a leaf that folds where it turns, at “Yet” ----------
  {
    const X = ST.fold, most = Math.max(...lens(M.SON29)), wd = 7.4, gap = 0.42, pad = 0.4;
    const top = lens(M.SON29.slice(0, M.TURN29)), bot = lens(M.SON29.slice(M.TURN29));
    const oc = asm('octave', root, { title: "Versos 1–8", sub: "“I all alone beweep my outcast state”" });
    const hy = 0.4 + bot.length * gap + 2 * pad;
    const A = leaf(oc, top, { pos: [X, hy, 0], width: wd * Math.max(...top) / most, gap, pad, name: "Sonnet 29, versos 1–8", lineName: i => `Línea ${i + 1}` });
    const se = asm('sestet', root, { title: "Versos 9–14", sub: "“sings hymns at heaven’s gate”" });
    const pivot = new THREE.Group(); pivot.position.set(X, hy, 0); se.add(pivot);
    const Bw = wd * Math.max(...bot) / most, Bh = bot.length * gap + 2 * pad;
    const Bl = leaf(pivot, bot, { pos: [-(wd * Math.max(...top) / most - Bw) / 2, -Bh, 0], width: Bw, gap, pad, name: "Sonnet 29, versos 9–14", lineName: i => `Línea ${i + 9}` });
    bot.forEach((_, i) => Bl.mark(i, i ? 'blue' : 'red'));
    const tr = asm('turn', root, { title: "El giro", sub: "señalado por una palabra: “Yet”" });
    const hg = rod(tr, { r: 0.07, pal: 'red', name: "El pliegue: verso 9" }); setRod(hg, V(X - 4.4, hy, 0.12), V(X + 4.4, hy, 0.12));
    labels.push(mark("“Yet in these thoughts …”", () => { const p = Bl.at(0); p.x += 2.4; return p; }, "vec red"),
      mark("versos 1–8: “my outcast state”", () => { const p = A.at(1); p.x = X + 6.4; return p; }, 'mark'),
      mark("versos 10–14: “Like to the lark”", () => { const p = Bl.at(3); p.x = X + 5.6; return p; }, "vec blue"));
    ups.push(s => { pivot.rotation.x = -M.foldA(M.U(s, 'fold')); });
  }

  // ---------- 3.D: antithesis balanced on a beam; a paradox fused in one block ----------
  {
    const X = ST.contrast, n = M.TWO.length;
    const bal = asm('balance', root, { title: "Antítesis", sub: "opuestos puestos lado a lado en forma paralela" });
    part(bal, cyl(1.2, 2.6, 3, 0.1), { pal: 'base', name: "La balanza", pos: [X, 1.3, 0] });
    slab(bal, 15, 0.3, 1.8, [X, 2.75, 0], { pal: 'paper', name: "La oración: “It was … it was …”" });
    const be = asm('best', root, { title: "La primera mitad", sub: "“It was the best of times”" });
    const wo = asm('worst', root, { title: "La segunda mitad", sub: "“it was the worst of times”" });
    const L = M.TWO.map(([a]) => block(be, 'red', a)), R = M.TWO.map(([, b]) => block(wo, 'blue', b));
    const ox = asm('oxy', root, { title: "Paradoja", sub: "dos opuestos fundidos: “cold fire”" });
    const oa = block(ox, 'red', "La primera palabra"), ob = block(ox, 'blue', "La segunda palabra");
    let k = 0, o = { k: 0, u: 0 };
    labels.push(live(() => k >= 1 ? V(X - 6, 3.4 + 0.5 * Math.ceil(k) + 0.5, 0) : null, () => `“${M.TWO[Math.max(Math.ceil(k) - 1, 0)][0]}”`, "vec red"),
      live(() => k >= 1 ? V(X + 6, 3.4 + 0.5 * Math.ceil(k) + 0.5, 0) : null, () => `“${M.TWO[Math.max(Math.ceil(k) - 1, 0)][1]}”`, "vec blue"),
      live(() => V(X, 8.6, -2.5), () => `“${M.OXY[o.k].join(' ')}”`, 'board'));
    ups.push(s => {
      const p = M.contrastU(M.U(s, 'contrast')); k = p.k;
      for (let i = 0; i < n; i++) {
        const g = smooth(i, i + 0.8, k) * p.out, y = 2.9 + 0.5 * i + 3 * (1 - g);
        [[L[i], X - 6], [R[i], X + 6]].forEach(([m, x]) => { m.visible = g > 0.01; place(m, x - 0.9, x + 0.9, y, y + 0.44, -0.6, 0.6); });
      }
      o = M.oxyAt(s);
      const j = smooth(0.1, 0.4, o.u) * (1 - smooth(0.85, 1, o.u)), gp = 1.6 * (1 - j);
      place(oa, X - 1.2 - gp, X - gp, 6.6, 7.6, -3, -2); place(ob, X + gp, X + 1.2 + gp, 6.6, 7.6, -3, -2);
    });
  }

  // ---------- 3.C: Sonnet 130: the pattern of comparisons, and the couplet that breaks it ----------
  {
    const X = ST.pattern, n = M.S130.length, px = i => X - 9.5 + 2.3 * i;
    const cp = asm('compare', root, { title: "El patrón", sub: "doce versos de comparaciones que pierde" });
    slab(cp, 22.5, 0.3, 2.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El soneto" });
    const hers = M.S130.map(([a]) => block(cp, 'paper', `Su ${a}`)), ideal = M.S130.map(([, b]) => block(cp, 'blue', b));
    const cu = asm('couplet', root, { title: "El pareado", sub: "“And yet by heaven, I think my love as rare”" });
    const big = block(cu, 'red', "Ella, en el pareado");
    let p = M.patternU(0);
    labels.push(...M.S130.map(([a, b], i) => mark(`${a} · ${b}`, () => V(px(i), i % 2 ? -1.0 : -0.5, 1.3), 'tick')),
      live(() => p.turn > 0.3 ? V(X + 9.6, 4.2, 0) : null, () => "“And yet …”", "vec red"),
      mark("el ideal convencional", () => V(px(0) + 0.3, 3.0, 0), "vec blue"));
    ups.push(s => {
      p = M.patternU(M.U(s, 'pattern'));
      M.S130.forEach((_, i) => {
        const g = smooth(i, i + 0.7, p.k) * p.out, x = px(i);
        hers[i].visible = ideal[i].visible = g > 0.01;
        place(hers[i], x - 0.95, x - 0.05, 0, 1.0 * g, -0.45, 0.45); place(ideal[i], x + 0.05, x + 0.95, 0, 2.2 * g, -0.45, 0.45);
      });
      const h = 2.2 * p.turn * p.out; big.visible = h > 0.02; place(big, X + 9.1, X + 10.1, 0, h, -0.45, 0.45);
    });
  }

  // ---------- 3.C: Nothing Gold Can Stay: a reader moving line by line, stopping at the punctuation ----------
  {
    const X = ST.lines, gap = 0.62;
    const po = asm('poem', root, { title: "“Nothing Gold Can Stay”", sub: "Frost, 1923: ocho versos, todos con pausa final" });
    const L = leaf(po, lens(M.FROST), { pos: [X - 1.2, 0, 0], width: 6, gap, pad: 0.5, name: "“Nothing Gold Can Stay”", lineName: i => `Verso ${i + 1}: ${M.FROST[i]}` });
    const sp = asm('stops', root, { title: "Las pausas", sub: "rojo: un punto final; gris: una coma o un punto y coma" });
    M.FROST.forEach((l, i) => { const d = dot(sp, { r: 0.13, pal: M.FULL(l) ? 'red' : 'dark', name: `“${M.stopOf(l)}” al final del verso ${i + 1}` }); d.userData.home = null; d.position.copy(L.at(i)).add(V(-0.12, 0, 0.1)); });
    const rd = asm('reader', root, { title: "El lector", sub: "pausa al final de cada verso" });
    const tok = dot(rd, { r: 0.18, pal: 'blue', name: "El lector" }); tok.userData.home = null;
    labels.push(...M.FROST.map((l, i) => mark(l.split(' ').pop(), () => { const p = L.at(i); p.x = X + 3.4; return p; }, M.FULL(l) ? "vec red" : 'tick')));
    ups.push(s => {
      const r = M.linesU(M.U(s, 'lines')), b = L.bars[r.line], f = smooth(0, 0.55, r.t);
      T1.set(b.position.x - b.userData.L / 2 + b.userData.L * f, b.position.y + 0.18, 0.2);
      tok.position.copy(L.group.localToWorld(T1)); tok.visible = M.U(s, 'lines') < 0.94;
    });
  }

  // ---------- 3.C: closed form (Sonnet 73 as stacked line blocks, the couplet on a hinge) and open form (Whitman) ----------
  {
    const X = ST.sonnet - 4, h = 0.36, gp = 0.1, qg = 0.4, cw = 0.16;
    const y0 = 14 * (h + gp) + 3 * qg + 0.4, yl = i => y0 - i * (h + gp) - Math.floor(i / 4) * qg;
    const qa = asm('quatrains', root, { title: "Tres cuartetas", sub: "tres imágenes del mismo final: un año, un día, un fuego" });
    const qb = M.SON73.slice(0, 12).map((l, i) => block(qa, 'paper', `Verso ${i + 1}: ${l}`));
    const cp = asm('couplet73', root, { title: "El pareado", sub: "“This thou perceiv’st, which makes thy love more strong”" });
    const hinge = new THREE.Group(); hinge.position.set(X - 3.8, yl(12) + h, 0); cp.add(hinge);
    M.SON73.slice(12).forEach((l, j) => { const m = block(hinge, 'red', `Verso ${13 + j}: ${l}`), w = l.length * cw; place(m, 0, w, -(j + 1) * (h + gp), -(j + 1) * (h + gp) + h, -0.25, 0.25); });
    const vo = asm('volta', root, { title: "El giro", sub: "del envejecimiento del hablante a lo que significa para quien lo ama" });
    const hr = rod(vo, { r: 0.07, pal: 'blue', name: "La bisagra" }); setRod(hr, V(X - 3.8, yl(12) + h + 0.02, -0.4), V(X - 3.8, yl(12) + h + 0.02, 0.4));
    const op = asm('openform', root, { title: "“When I Heard the Learn’d Astronomer”", sub: "Whitman, 1865: forma abierta" });
    const W = leaf(op, lens(M.WHIT), { pos: [ST.sonnet + 8.5, 0, 0], width: 7, gap: 0.6, name: "“When I Heard the Learn’d Astronomer”", lineName: i => `Verso ${i + 1}: ${M.WHIT[i]}` });
    [0, 1, 2, 3].forEach(i => W.mark(i, 'blue')); W.mark(7, 'red');
    let p = M.sonnetU(0);
    labels.push(...M.Q73.map((q, k) => mark(q, () => V(X + 5.2, yl(4 * k + 1.5), 0.3), 'mark')),
      mark("forma cerrada: Sonnet 73", () => V(X, y0 + 0.9, 0), 'board'), mark("forma abierta: Whitman", () => V(ST.sonnet + 8.5, W.height + 0.6, 0), 'board'),
      live(() => p.hinge > 0.3 ? V(X + 4.4, yl(12.5), 0.3) : null, () => "“This thou perceiv’st …”", "vec red"),
      mark("“When …” cuatro veces", () => { const p = W.at(1); p.x = ST.sonnet + 13.6; return p; }, "vec blue"), mark("“perfect silence”", () => { const p = W.at(7); p.x = ST.sonnet + 13.4; return p; }, "vec red"));
    ups.push(s => {
      p = M.sonnetU(M.U(s, 'sonnet'));
      qb.forEach((m, i) => { const g = p.q[Math.floor(i / 4)] * p.out, w = M.SON73[i].length * cw * g, x = X - 3.8; m.visible = g > 0.01; place(m, x, x + w, yl(i), yl(i) + h, -0.25, 0.25); });
      hinge.rotation.y = -0.9 * p.hinge * p.out; hinge.visible = p.q[2] * p.out > 0.3;
    });
  }

  return { labels, update(s, lk) { look = lk || {}; for (const f of ups) f(s); } };
}
