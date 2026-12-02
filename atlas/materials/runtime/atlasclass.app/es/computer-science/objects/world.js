// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Memory is made
// physical: a variable is a paper box with its value inside; a reference variable's box holds an arrow to an object
// block elsewhere; the program's code stands beside it, the line running lit red (cs.js), and the memory it touches
// changes as it runs.
// Color code: red is what the page is about (a reference, the line running, the value or object being made, an
// error); blue the second quantity (a value being copied, the groups of a division, the range of Math.random()).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { codeLabels, esc } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { refs: 0, compile: 30, types: 60, print: 90, arith: 120, assign: 150, cast: 180, overflow: 210, compound: 240, api: 270, method: 300, random: 330, blueprint: 360, newobj: 390, call: 420, concat: 450, tiles: 480, compare: 510 };

const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
const minus = s => String(s).replace(/^-/, '−');
// a memory cell: a paper box; its value label sits on the front face
const cell = (g, x, y, name, { w = 1.5, h = 0.8, d = 0.5, pal = 'paper', tone = 'mid' } = {}) => part(g, box(w, h, d, 0.06), { pal, tone, name, pos: [x, y, 0] });
// a thing that update() moves (a token, an object growing in): the explode springs leave it alone
const mover = (g, geo, opts) => { const m = part(g, geo, { tone: 'hi', ...opts }); m.userData.home = null; return m; };
const token = (g, name, { w = 0.9, h = 0.55, d = 0.3, pal = 'paper' } = {}) => mover(g, box(w, h, d, 0.06), { pal, name });
// a reference: a solid red arrow from a variable's box to its object
const refArrow = (g, name) => arrow(g, 'red', { r: 0.045, head: 0.26, headR: 0.13, name });
const tv = V(), ta = V(), tb = V();
// point the arrow from a to b, drawn the fraction k of the way
const pointAt = (ar, a, b, k = 1) => setArrow(ar, a, tv.subVectors(b, a).multiplyScalar(Math.max(k, 0)), k > 0.02 ? 1 : 0);
// a point on an arc from a to b, lifted h at its middle
const arcAt = (out, a, b, t, h = 1) => out.lerpVectors(a, b, t).add(tv.set(0, Math.sin(Math.PI * t) * h, 0));
const grow = (m, k) => { m.visible = k > 0.01; m.scale.setScalar(Math.max(k, 0.001)); };
const face = (x, y, d = 0.5) => V(x, y, d / 2 + 0.03);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper'), base = shadeMat('base');

  // ---------- opener: primitive values in their boxes; references as arrows to one object ----------
  {
    const X = ST.refs, R = M.REFS, P = { score: [X - 1.4, 1.1], copy: [X - 1.4, -0.05], name: [X - 1.4, -1.5], other: [X - 1.4, -2.65] };
    const TY = { score: 'int', copy: 'int', name: 'String', other: 'String' };
    let st = M.stepAt(0, 5), mem = {}, tkText = '';
    labels.push(...codeLabels(R.lines, [X - 4.6, 3.6], { now: () => st.k }));
    const cg = asm('cells', root, { title: "Variables", sub: "cajas con nombre en la memoria" });
    for (const [k, [x, y]] of Object.entries(P)) cell(cg, x, y, `${TY[k]} ${k}`, { pal: TY[k] === 'int' ? 'paper' : 'base' });
    const OX = X + 2.5, OY = -2.07;
    const og = asm('object', root, { title: "Un objeto String", sub: "creado en otro lugar de la memoria" });
    const obj = mover(og, box(1.9, 1.1, 0.6, 0.08), { pal: 'base', tone: 'mid', name: `El objeto String "${R.name}"`, pos: [OX, OY, 0] });
    const rg = asm('refs', root, { title: "Referencias", sub: "dos flechas, un objeto" });
    const aN = refArrow(rg, "name: una referencia al objeto"), aO = refArrow(rg, "other: una copia de la misma referencia");
    const tk = token(asm('value', root, { title: "Un valor, copiado", sub: "el primitivo mismo se mueve" }), "El valor que se guarda");
    const at = k => V(P[k][0], P[k][1], 0.28);
    labels.push(...Object.keys(P).map(k => mark('val grey', `${TY[k]} ${k}`, () => V(P[k][0] - 1.75, P[k][1], 0))),
      ...['score', 'copy'].map(k => live('val blue', () => mem[k] !== undefined ? at(k) : null, () => mem[k])),
      live('val', () => obj.visible && obj.scale.x > 0.6 ? V(OX, OY, 0.34) : null, () => `"${R.name}"`),
      live('mark', () => obj.visible && obj.scale.x > 0.6 ? V(OX, OY + 0.85, 0) : null, () => "un objeto String"),
      mark('mark', "primitivo: el valor está en la caja", () => V(X + 2.15, 0.52, 0)),
      live('mark', () => mem.name ? V(X + 0.9, -0.77, 0) : null, () => "referencia: la caja guarda una flecha"),
      live('val blue', () => tk.visible ? tk.position.clone().setZ(0.2) : null, () => tkText));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'refs'), sh = M.shown(u); st = M.stepAt(u, 5);
      const { k, p } = st, done = p >= 0.6 ? k : k - 1;
      mem = sh > 0.5 ? M.refsAfter(done) : {};
      // lines 0–2 move a primitive: in from above, or copied from score to copy
      const moves = [[[...P.score], 'score', 1.5], [[...P.score], 'copy', 0], [[...P.copy], 'copy', 1.5]];
      tk.visible = k >= 0 && k <= 2 && p > 0.04 && p < 0.6;
      if (tk.visible) {
        const [[fx, fy], to, up] = moves[k], t = M.ss(0.05, 0.58, p);
        A.set(fx, fy + up, 0.5); B.set(P[to][0], P[to][1], 0.5);
        arcAt(tk.position, A, B, t, up ? 0 : 1.1);
        tkText = String(k === 2 ? R.later : R.score);
      }
      grow(obj, sh * (k > 3 ? 1 : k === 3 ? M.ss(0, 0.35, p) : 0));
      pointAt(aN, A.set(P.name[0] + 0.78, P.name[1], 0.3), B.set(OX - 1.0, OY + 0.24, 0.3), sh * (k > 3 ? 1 : k === 3 ? M.ss(0.4, 0.85, p) : 0));
      pointAt(aO, A.set(P.other[0] + 0.78, P.other[1], 0.3), B.set(OX - 1.0, OY - 0.24, 0.3), sh * (k === 4 ? M.ss(0.15, 0.7, p) : 0));
    });
  }

  // ---------- 1.1 source → compiler → bytecode → JVM → output, and where each kind of error is caught ----------
  {
    const X = ST.compile, Y = -0.6, xs = M.STATIONS.map((_, i) => X - 4.1 + i * 2.05);
    let at = M.compileAt(0);
    const lg = asm('pipeline', root, { title: "Compilar y luego ejecutar", sub: "el compilador revisa; la JVM ejecuta" });
    setRod(rod(lg, { r: 0.03, pal: 'ink', tone: 'lo', name: "La línea de construcción" }), V(xs[0] - 0.6, Y - 0.85, 0), V(xs[4] + 0.6, Y - 0.85, 0));
    part(lg, box(1.0, 1.3, 0.08, 0.02), { pal: 'paper', name: "Main.java: el código fuente", pos: [xs[0], Y, 0] });
    part(lg, box(1.0, 1.3, 0.08, 0.02), { pal: 'paper', name: "Main.class: bytecode", pos: [xs[2], Y, 0] });
    const scr = part(lg, box(1.7, 1.15, 0.14, 0.04), { pal: 'board', tone: 'mid', name: "La salida", pos: [xs[4], Y, 0] });
    const cmp = part(asm('compiler', root, { title: "El compilador", sub: "revisa las reglas del lenguaje" }), box(1.5, 1.5, 1.1, 0.08), { pal: 'base', name: "El compilador", pos: [xs[1], Y, 0] });
    const jvm = part(asm('jvm', root, { title: "La JVM", sub: "ejecuta el bytecode" }), box(1.5, 1.5, 1.1, 0.08), { pal: 'base', name: "La máquina virtual de Java", pos: [xs[3], Y, 0] });
    const sheet = mover(asm('program', root, { title: "El programa", sub: "uno de tres, cada uno con un error" }), box(0.7, 0.9, 0.06, 0.02), { pal: 'red', name: "El programa en camino" });
    M.COMPILE.forEach((P, j) => labels.push(...codeLabels(P.lines, [X - 4.6, 2.8], { hide: () => at.pass !== j, now: () => at.stopped && at.pass === j ? [0, 1, 0][j] : -1 })));
    const P = () => M.COMPILE[at.pass];
    labels.push(...M.STATIONS.map((n, i) => mark('mark', n, () => V(xs[i], Y - 1.25, 0))),
      live('board', () => V(X - 4.6, 3.55, 0), () => `programa ${at.pass + 1} de 3: ${P().kind}`),
      live("val en rojo", () => at.stopped && at.show > 0.5 ? V(xs[P().stop] - (P().stop === 4 ? 0.3 : 0), Y + 1.35, 0.6) : null, () => P().msg.replace('; ', ';<br>')),
      live('val', () => at.stopped && P().out && at.show > 0.5 ? V(xs[4], Y, 0.12) : null, () => P().out));
    ups.push(s => {
      at = M.compileAt(M.U(s, 'compile'));
      const x = xs[0] + at.x * 2.05;
      sheet.position.set(x, Y + 0.05, 0.75); sheet.visible = at.show > 0.5 && !(at.stopped && P().stop === 4);
      cmp.material = at.stopped && P().stop === 1 && at.show > 0.5 ? red : base;
      jvm.material = at.stopped && P().stop === 3 && at.show > 0.5 ? red : base;
    });
  }

  // ---------- 1.2 typed cells: a literal drops into each; 2.5 does not fit an int ----------
  {
    const X = ST.types, Y = -0.9, xs = M.TYPES.map((_, i) => X - 4 + i * 2);
    let st = M.stepAt(0, 5), done = -1, sh = 1;
    labels.push(...codeLabels(M.TYPES.map(t => t.line), [X - 4.6, 3.4], { now: () => st.k }));
    const g = asm('typed', root, { title: "Variables con tipo", sub: "cada una guarda valores de un tipo" });
    M.TYPES.forEach((t, i) => cell(g, xs[i], Y, `${t.type} ${t.name}`, { w: 1.5, pal: t.type === 'boolean' ? 'base' : 'paper' }));
    const tk = token(asm('literal', root, { title: "Un literal", sub: "el valor escrito en el código" }), "El valor que se guarda");
    let tkRed = false;
    labels.push(...M.TYPES.map((t, i) => mark('val grey', `${t.type} ${t.name}`, () => V(xs[i], Y - 0.75, 0))),
      ...M.TYPES.map((t, i) => live('val', () => i <= done && t.stored && sh > 0.5 ? face(xs[i], Y) : null, () => t.stored)),
      live('val blue', () => tk.visible ? tk.position.clone().setZ(0.2) : null, () => tkRed ? `<span style="color:var(--red)">${M.TYPES[st.k].lit}</span>` : M.TYPES[Math.max(st.k, 0)].lit),
      live("val en rojo", () => st.k === 4 && st.p > 0.45 && sh > 0.5 ? V(X + 0.9, 1.4, 0) : null, () => M.TYPE_ERR.replace(': ', ':<br>').replace(' from', '<br>from')));
    ups.push(s => {
      const u = M.U(s, 'types'); sh = M.shown(u); st = M.stepAt(u, 5);
      const { k, p } = st, T = M.TYPES[Math.max(k, 0)];
      done = p >= 0.55 ? k : k - 1;
      tk.visible = k >= 0 && sh > 0.5 && (T.error ? p > 0.04 : p > 0.04 && p < 0.55);
      if (!tk.visible) return;
      // falls in; the error case lands on the lid and is thrown back up
      const top = Y + 2.0, y = T.error ? (p < 0.45 ? top - (top - Y - 0.7) * M.ss(0.05, 0.45, p) : Y + 0.7 + (top - Y - 0.7) * M.ss(0.45, 0.75, p)) : top - (top - Y) * M.ss(0.05, 0.55, p);
      tk.position.set(xs[k], y, 0.5);
      tkRed = T.error && p > 0.45;
    });
  }

  // ---------- 1.3 print and println: characters typed into the console, the cursor moving ----------
  {
    const X = ST.print;
    let st = M.stepAt(0, M.PRINT.length), con = [];
    labels.push(...codeLabels(M.PRINT, [X - 4.6, 3.3], { now: () => st.k }));
    const g = asm('console', root, { title: "La consola", sub: "donde escriben print y println" });
    part(g, box(8.8, 3.0, 0.1, 0.05), { pal: 'board', tone: 'lo', name: "La consola", pos: [X, -1.3, 0] });
    const cur = '<span class="r">▌</span>';
    labels.push(mark('board', 'console', () => V(X - 4.3, 0.55, 0)),
      ...[0, 1, 2, 3].map(i => live('code', () => i < con.length ? V(X - 4.0, -0.35 - i * 0.55, 0.1) : null, () => esc(con[i] ?? '') + (i === con.length - 1 ? cur : ''))));
    ups.push(s => {
      const u = M.U(s, 'print'), sh = M.shown(u); st = M.stepAt(u, M.PRINT.length);
      con = sh > 0.5 ? M.consoleAt(st.k, M.ss(0.1, 0.6, st.p)).split('\n') : [''];
    });
  }

  // ---------- 1.3 17 / 5 and 17 % 5: seventeen blocks dealt into groups of five ----------
  {
    const X = ST.arith, A = M.ARITH, S = 0.52;
    let st = M.stepAt(0, 3), sh = 1;
    labels.push(...codeLabels(A.lines, [X - 4.6, 3.4], { now: () => st.k }),
      ...A.out.map((o, i) => live("val en rojo", () => (st.k > i || (st.k === i && st.p > 0.6)) && sh > 0.5 ? V(X - 0.5, 3.4 - i * 0.42, 0) : null, () => o)));
    const g = asm('blocks', root, { title: `${A.a} bloques`, sub: `repartidos en grupos de ${A.b}` });
    const home = j => V(X - 4.2 + j * S, -2.7, 0), slot = j => V(X - 2.3 + (j % A.b) * S, 1.0 - Math.floor(j / A.b) * 0.66, 0);
    const cubes = Array.from({ length: A.a }, (_, j) => mover(g, box(0.42, 0.42, 0.42, 0.05), { pal: 'paper', tone: 'mid', name: j < A.q * A.b ? `Bloque ${j + 1}: en el grupo ${Math.floor(j / A.b) + 1}` : `Bloque ${j + 1}: sobrante` }));
    const fg = asm('fraction', root, { title: "El resto de un grupo", sub: `${A.r} de ${A.b} llenos` });
    const ghosts = Array.from({ length: A.b - A.r }, () => mover(fg, box(0.42, 0.42, 0.42, 0.05), { pal: 'red', tone: 'lo', name: "La parte de un grupo que no se llenó", mat: shadeMat('red', { opacity: 0.18 }) }));
    const mats = cubes.map(() => paper);
    labels.push(...Array.from({ length: A.q }, (_, i) => live('val blue', () => st.k >= 0 && (st.k > 0 || st.p > 0.6) && sh > 0.5 ? V(X + 0.6, 1.0 - i * 0.66, 0) : null, () => `group ${i + 1}`)),
      live("val en rojo", () => st.k >= 1 && sh > 0.5 ? V(X + 1.05, 1.0 - A.q * 0.66, 0) : null, () => st.k >= 2 ? `${A.r} de ${A.b} = 0${A.out[2].slice(A.out[2].indexOf('.'))}` : `remainder ${A.r}`));
    const P = V();
    ups.push(s => {
      const u = M.U(s, 'arith'), back = M.ss(0.9, 0.98, u); sh = M.shown(u); st = M.stepAt(u, 3, 0.05, 0.84);
      const { k, p } = st;
      cubes.forEach((c, j) => {
        const t = (k > 0 ? 1 : k === 0 ? M.ss(j * 0.025, j * 0.025 + 0.35, p) : 0) * (1 - back);
        P.lerpVectors(home(j), slot(j), t); c.position.copy(P).add(tv.set(0, Math.sin(Math.PI * t) * 0.6, 0));
        const m = j >= A.q * A.b && k >= 1 && back < 0.5 ? red : t > 0.98 ? blue : paper;
        if (m !== mats[j]) c.material = mats[j] = m;
      });
      ghosts.forEach((c, i) => { c.position.copy(slot(A.q * A.b + A.r + i)); c.visible = k >= 2 && sh > 0.5; });
    });
  }

  // ---------- 1.4 assignment: a swap through temp, each value copied from box to box ----------
  {
    const X = ST.assign, Y = -0.8, P = { a: X - 2.6, b: X, temp: X + 2.6 };
    let st = M.stepAt(0, 5), mem = {}, tkText = '';
    labels.push(...codeLabels(M.SWAP.lines, [X - 4.6, 3.4], { now: () => st.k }));
    const g = asm('vars', root, { title: "Tres variables", sub: "a, b y temp" });
    for (const [k, x] of Object.entries(P)) cell(g, x, Y, `int ${k}`);
    const tk = token(asm('copy', root, { title: "Una copia de un valor", sub: "se evalúa el lado derecho y se guarda en el izquierdo" }), "El valor que se asigna");
    labels.push(...Object.entries(P).map(([k, x]) => mark('val grey', `int ${k}`, () => V(x, Y - 0.75, 0))),
      ...Object.entries(P).map(([k, x]) => live('val', () => mem[k] !== undefined ? face(x, Y) : null, () => mem[k])),
      live('val blue', () => tk.visible ? tk.position.clone().setZ(0.2) : null, () => tkText),
      live('mark', () => st.k === 3 && st.p > 0.6 ? V(X - 1.3, Y - 1.35, 0) : null, () => "el valor anterior de a se perdió: temp guardó una copia"));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'assign'), sh = M.shown(u); st = M.stepAt(u, 5);
      const { k, p } = st;
      mem = sh > 0.5 ? M.swapAfter(p >= 0.6 ? k : k - 1) : {};
      tk.visible = k >= 0 && p > 0.04 && p < 0.6 && sh > 0.5;
      if (!tk.visible) return;
      const [from, to] = M.SWAP_MOVE[k], before = M.swapAfter(k - 1);
      tkText = from ? before[from] : M.swapAfter(k)[to];
      A.set(from ? P[from] : P[to], Y + (from ? 0 : 1.7), 0.5); B.set(P[to], Y, 0.5);
      arcAt(tk.position, A, B, M.ss(0.05, 0.58, p), from ? 1.3 : 0);
    });
  }

  // ---------- 1.5 casting on a number line: (int) truncates toward zero; ± 0.5 first rounds ----------
  {
    const X = ST.cast, Y = -0.5, xAt = v => X + v * 1.0;
    let c = M.castAt(0);
    const lg = asm('numline', root, { title: "La recta numérica", sub: "int en las marcas" });
    setRod(rod(lg, { r: 0.025, pal: 'ink', tone: 'mid', name: "Recta numérica" }), V(xAt(-4.4), Y, 0), V(xAt(4.4), Y, 0));
    for (let i = -4; i <= 4; i++) part(lg, box(0.04, i ? 0.24 : 0.4, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: `${i}`, pos: [xAt(i), Y, 0] });
    const dg = asm('double', root, { title: "El double", sub: "el valor antes de la conversión" });
    const d0 = mover(dg, new THREE.SphereGeometry(0.15, 24, 16), { pal: 'ink', name: "El valor double" });
    const tg = asm('trunc', root, { title: "(int) x", sub: "corta los dígitos: hacia cero" });
    const ta1 = arrow(tg, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "Truncamiento" }), td = mover(tg, new THREE.SphereGeometry(0.15, 24, 16), { pal: 'red', name: "El valor convertido" });
    const rg = asm('round', root, { title: "(int) (x ± 0.5)", sub: "desplazar media unidad y luego truncar: redondea" });
    const rs = arrow(rg, 'blue', { r: 0.035, head: 0.18, headR: 0.09, name: "Suma 0.5 (o réstalo, si es menor que cero)" }), ra = arrow(rg, 'blue', { r: 0.04, head: 0.22, headR: 0.11, name: "Luego trunca" });
    const rdot = mover(rg, new THREE.SphereGeometry(0.15, 24, 16), { pal: 'blue', name: "El valor redondeado" });
    const now = () => c.rd > 0.02 ? 2 : c.tr > 0.02 ? 1 : 0;
    labels.push(...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => mark('val grey', minus(i), () => V(xAt(i), Y - 0.45, 0))),
      ...[0, 1, 2].map(j => live('code', () => V(X - 4.6, 3.3 - j * 0.42, 0), () => { const h = esc(M.castLines(c.x)[j]); return now() === j && c.show > 0.5 ? `<span class="now">${h}</span>` : h; })),
      live('val', () => c.show > 0.5 ? V(xAt(c.x), Y + 0.42, 0) : null, () => minus(c.x)),
      live("val en rojo", () => c.tr > 0.95 && c.show > 0.5 ? V(xAt((c.x + M.trunc(c.x)) / 2), Y + 1.25, 0) : null, () => `t = ${minus(M.trunc(c.x))}`),
      live('val blue', () => c.rd > 0.95 && c.show > 0.5 ? V(xAt((c.x + M.round(c.x)) / 2), Y - 1.55, 0) : null, () => `r = ${minus(M.round(c.x))}`),
      mark('mark', "hacia cero", () => V(xAt(0), Y + 2.0, 0)));
    const A = V(), B = V();
    ups.push(s => {
      c = M.castAt(M.U(s, 'cast'));
      const { x, show, tr, rd } = c, t = M.trunc(x), r = M.round(x), on = show > 0.5;
      d0.visible = on; d0.position.set(xAt(x), Y, 0.1); d0.scale.setScalar(Math.max(show, 0.01));
      pointAt(ta1, A.set(xAt(x), Y + 0.8, 0.1), B.set(xAt(t), Y + 0.8, 0.1), on ? tr : 0);
      td.visible = on && tr > 0.95; td.position.set(xAt(t), Y, 0.15);
      // the shift by a half, then the truncation, drawn below the line
      const h = x >= 0 ? 0.5 : -0.5;
      pointAt(rs, A.set(xAt(x), Y - 0.75, 0.1), B.set(xAt(x + h), Y - 0.75, 0.1), on ? M.ss(0, 0.45, rd) : 0);
      pointAt(ra, A.set(xAt(x + h), Y - 1.1, 0.1), B.set(xAt(r), Y - 1.1, 0.1), on ? M.ss(0.5, 1, rd) : 0);
      rdot.visible = on && rd > 0.95; rdot.position.set(xAt(r), Y, 0.2);
    });
  }

  // ---------- 1.5 the int range as a ring: past MAX_VALUE, n wraps to MIN_VALUE ----------
  {
    const X = ST.overflow, C = V(X + 1.5, -0.6, 0), R = 2.3, N = 24;
    const th = j => Math.PI / 2 - (j + 0.5) * 2 * Math.PI / N, onRing = (j, r = R) => V(C.x + r * Math.cos(th(j)), C.y + r * Math.sin(th(j)), 0);
    let st = M.stepAt(0, M.OVF.lines.length), n = M.OVF.start, sh = 1;
    labels.push(...codeLabels(M.OVF.lines, [X - 4.6, 3.4], { now: () => st.k }));
    const g = asm('ring', root, { title: "Todos los int", sub: `${M.INT.bytes} bytes: de MIN_VALUE a MAX_VALUE` });
    part(g, new THREE.TorusGeometry(R, 0.045, 10, 120), { pal: 'ink', tone: 'mid', name: "Los valores int, en orden", pos: [C.x, C.y, 0] });
    for (let j = 0; j < N; j++) part(g, new THREE.SphereGeometry(0.1, 16, 12), { pal: j === 0 || j === N - 1 ? 'dark' : 'paper', tone: 'mid', name: j === 0 ? "Integer.MIN_VALUE" : j === N - 1 ? "Integer.MAX_VALUE" : "Un int", pos: onRing(j).toArray() });
    setRod(rod(g, { r: 0.035, pal: 'ink', tone: 'hi', name: "La unión: MAX_VALUE + 1 regresa a MIN_VALUE" }), V(C.x, C.y + R - 0.35, 0), V(C.x, C.y + R + 0.35, 0));
    const pg = asm('n', root, { title: 'n', sub: "contando de uno en uno" });
    const ptr = arrow(pg, 'red', { r: 0.05, head: 0.28, headR: 0.14, name: 'n' });
    labels.push(mark('val grey', 'MAX_VALUE', () => V(C.x - 1.0, C.y + R + 0.5, 0)), mark('val grey', 'MIN_VALUE', () => V(C.x + 1.0, C.y + R + 0.5, 0)),
      mark('mark', '0', () => onRing(N / 2 - 0.5, R + 0.4)), mark('mark', 'positive', () => V(C.x - R - 0.75, C.y, 0)), mark('mark', 'negative', () => V(C.x + R + 0.8, C.y, 0)),
      live("val en rojo", () => st.k >= 0 && sh > 0.5 ? V(C.x, C.y - 0.75, 0.1) : null, () => `n = ${minus(n)}`));
    ups.push(s => {
      const u = M.U(s, 'overflow'); sh = M.shown(u); st = M.stepAt(u, M.OVF.lines.length);
      const { k, p } = st, done = p >= 0.5 ? k : k - 1;
      n = M.ovfAfter(Math.max(done, 0));
      // n's slot: MAX_VALUE − 2 sits three before the seam; each + 1 is one slot clockwise
      const j = N - 3 + Math.max(0, k <= 0 ? 0 : k - 1 + M.ss(0.1, 0.5, p));
      setArrow(ptr, C, tv.set(Math.cos(th(j)), Math.sin(th(j)), 0).multiplyScalar(R - 0.3), k >= 0 && sh > 0.5 ? 1 : 0);
    });
  }

  // ---------- 1.6 compound assignment: one variable ticking, its history on a tape ----------
  {
    const X = ST.compound, C = M.COMP, n = C.lines.length, cx = X + 2.6, cy = 2.3;
    let st = M.stepAt(0, n), done = -1, sh = 1;
    labels.push(...codeLabels(C.lines, [X - 4.6, 3.45], { now: () => st.k }));
    const g = asm('score', root, { title: 'score', sub: "una variable, modificada en su lugar" });
    cell(g, cx, cy, "int score", { w: 1.9, h: 1.0 });
    const tp = asm('tape', root, { title: "Sus valores, línea por línea", sub: "un registro de cada asignación" });
    const tx = i => X - 4.0 + i * 1.15;
    for (let i = 0; i < n; i++) cell(tp, tx(i), -1.7, `score tras la línea ${i + 1}`, { w: 0.95, h: 0.6, d: 0.3, pal: 'base', tone: 'lo' });
    const chip = token(asm('op', root, { title: "El operador", sub: "opera sobre el valor anterior y luego asigna" }), "La operación", { w: 1.1, h: 0.5, pal: 'red' });
    labels.push(mark('val grey', "int score", () => V(cx, cy - 0.85, 0)), mark('mark', "score tras cada línea", () => V(X, -2.45, 0)),
      live('val', () => done >= 0 && sh > 0.5 ? face(cx, cy) : null, () => C.vals[done]),
      ...C.vals.map((v, i) => live('val', () => i <= done && sh > 0.5 ? V(tx(i), -1.7, 0.2) : null, () => i === done ? `<span style="color:var(--red)">${v}</span>` : v)),
      live('val', () => chip.visible ? chip.position.clone().setZ(0.2) : null, () => C.chip[Math.max(st.k, 0)]));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'compound'); sh = M.shown(u); st = M.stepAt(u, n);
      const { k, p } = st;
      done = sh > 0.5 ? (p >= 0.55 ? k : k - 1) : -1;
      chip.visible = k >= 0 && p > 0.04 && p < 0.55 && sh > 0.5;
      if (chip.visible) { A.set(X - 0.6, 3.45 - k * 0.42, 0.4); B.set(cx, cy, 0.5); arcAt(chip.position, A, B, M.ss(0.05, 0.53, p), 0.5); }
    });
  }

  // ---------- 1.7–1.8 the library: packages of classes on a shelf; one method's documentation ----------
  {
    const X = ST.api, Y = -2.3;
    const sg = asm('library', root, { title: "La biblioteca de Java", sub: "clases agrupadas en paquetes" });
    part(sg, box(9.0, 0.14, 1.7, 0.03), { pal: 'base', tone: 'lo', name: "Estante", pos: [X, Y, 0] });
    const books = [];
    let px = X - 3.9, pull = 0, card = 0, nLines = 0;
    M.PKGS.forEach(pk => {
      const mid = px + (pk.classes.length - 1) * 0.475;
      part(sg, box(pk.classes.length * 0.95 + 0.1, 0.1, 1.5, 0.02), { pal: 'paper', tone: 'lo', name: `Paquete ${pk.name}`, pos: [mid, Y + 0.12, 0] });
      labels.push(mark('mark', pk.name, () => V(mid, Y - 0.45, 0.8)));
      pk.classes.forEach((c, i) => {
        const x = px + i * 0.95, S = c === 'String', m = (S ? mover : part)(sg, box(0.6, 1.7, 1.2, 0.04), { pal: S ? 'red' : i % 2 ? 'base' : 'paper', tone: 'mid', name: `clase ${c} (${pk.name})`, pos: [x, Y + 1.02, 0] });
        books.push({ c, x, m });
        labels.push(live('val grey', () => V(x, Y + 2.15 + (i % 2) * 0.4 + (S ? pull * 0.5 : 0), S ? pull * 1.6 : 0), () => c));
      });
      px += pk.classes.length * 0.95 + 0.7;
    });
    const str = books.find(b => b.c === 'String');
    const cg = asm('doc', root, { title: "Su documentación", sub: "qué hace un método, no cómo" });
    const cd = mover(cg, box(7.9, 2.9, 0.08, 0.03), { pal: 'board', tone: 'lo', name: "La documentación de substring" });
    labels.push(...codeLabels(M.DOC.map((l, i) => i < M.DOC.length - 1 ? { html: `<span class="c">${esc(l)}</span>` } : { html: esc(l).replace('substring', '<span class="r">substring</span>') }), [X - 3.7, 2.95], { lh: 0.42, hide: i => i >= nLines }));
    ups.push(s => {
      const u = M.U(s, 'api');
      pull = M.gb(u, 0.04, 0.18, 0.86, 0.96); card = M.gb(u, 0.14, 0.24, 0.86, 0.93);
      nLines = card > 0.9 ? Math.min(M.DOC.length, Math.floor((u - 0.24) / 0.05) + 1) : 0;
      str.m.position.set(str.x, Y + 1.02 + pull * 0.5, pull * 1.6);
      cd.position.set(X + 0.2, 1.95, -0.4); grow(cd, card);
    });
  }

  // ---------- 1.9 a method as a machine: typed slots, a return chute; println returns nothing ----------
  {
    const X = ST.method, MX = X - 0.9, MY = 0.6, PX = X - 0.9, PY = -2.3, RX = X + 2.8, RY = -1.0;
    let ph = M.powAt(0);
    labels.push(...codeLabels(M.POW.lines, [X - 4.6, 3.45], { now: () => ph.line }));
    const mg = asm('pow', root, { title: "Math.pow", sub: "static double pow(double base, double exponent)" });
    const mach = part(mg, box(2.6, 1.4, 1.2, 0.08), { pal: 'base', name: "Math.pow", pos: [MX, MY, 0] });
    const slots = [-0.6, 0.6].map((dx, i) => part(mg, box(0.95, 0.1, 0.7, 0.02), { pal: 'ink', tone: 'mid', name: ["Parámetro: double base", "Parámetro: double exponent"][i], pos: [MX + dx, MY + 0.75, 0] }));
    const chute = part(mg, box(1.5, 0.12, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: "La salida del valor de retorno", pos: [MX + 1.85, MY - 0.75, 0], rot: [0, 0, -0.55] });
    const vg = asm('println', root, { title: "System.out.println", sub: "void: imprime y no devuelve nada" });
    part(vg, box(2.4, 0.9, 1.0, 0.08), { pal: 'base', name: "System.out.println", pos: [PX, PY, 0] });
    part(vg, box(0.95, 0.1, 0.6, 0.02), { pal: 'ink', tone: 'mid', name: "Parámetro: double x", pos: [PX, PY + 0.5, 0] });
    const rc = asm('result', root, { title: "double r", sub: "guarda el valor devuelto" });
    cell(rc, RX, RY, "double r", { w: 1.6 });
    const ag = asm('args', root, { title: "Los argumentos", sub: "copias, pasadas por valor" });
    const args = [0, 1].map(i => token(ag, `Argumento ${i + 1}`, { w: 0.85 }));
    const ret = token(asm('ret', root, { title: "El valor de retorno", sub: "un double" }), "El valor devuelto", { w: 1.2, pal: 'red' });
    const cp = token(ag, "Una copia de r, pasada a println", { w: 1.2 });
    const from = [V(X - 2.4, 3.45, 0.3), V(X - 2.0, 3.45, 0.3)], to = slots.map(s => s.position.clone().add(V(0, 0.32, 0)));
    labels.push(mark('val', 'Math.pow', () => face(MX, MY - 0.1, 1.2)), mark('val grey', "double base", () => V(MX - 0.75, MY + 1.75, 0)), mark('val grey', "double exponent", () => V(MX + 0.75, MY + 2.1, 0)),
      mark('mark', "devuelve un double", () => V(MX + 2.2, MY + 0.05, 0)), mark('val grey', "double r", () => V(RX, RY - 0.75, 0)),
      mark('val', 'println', () => face(PX, PY, 1.0)), mark('val grey', "double x", () => V(PX - 0.95, PY + 0.95, 0)), mark('mark', "void: sin salida", () => V(PX, PY - 0.85, 0)),
      ...args.map((a, i) => live('val blue', () => a.visible ? a.position.clone().setZ(0.2) : null, () => ph.args > 0.95 ? M.POW.args[i] : String([M.POW.base, M.POW.exp][i]))),
      live("val en rojo", () => ret.visible ? ret.position.clone().setZ(0.2) : null, () => M.POW.r),
      live('val', () => ph.ret > 0.98 && ph.line >= 0 ? face(RX, RY) : null, () => M.POW.r),
      live('val blue', () => cp.visible ? cp.position.clone().setZ(0.2) : null, () => M.POW.r),
      live('code', () => ph.out ? V(PX + 1.6, PY - 0.05, 0) : null, () => `console: ${M.POW.r}`));
    const path = [V(MX, MY, 0.7), V(MX + 1.3, MY - 0.4, 0.4), V(MX + 2.45, MY - 1.15, 0.4), V(RX, RY, 0.4)];
    ups.push(s => {
      const u = M.U(s, 'method'), sh = M.shown(u); ph = M.powAt(u);
      if (sh < 0.5) ph = { ...ph, line: -1, args: 0, ret: 0, pr: 0, out: false };
      args.forEach((a, i) => { a.visible = ph.args > 0.02 && u < 0.4; arcAt(a.position, from[i], to[i], ph.args, 0.5); });
      mach.scale.setScalar(1 + 0.05 * ph.run);
      ret.visible = ph.ret > 0.02 && ph.ret < 0.98;
      if (ret.visible) { const t = ph.ret * 3, i = Math.min(2, Math.floor(t)); ret.position.lerpVectors(path[i], path[i + 1], t - i); }
      cp.visible = ph.pr > 0.02 && ph.pr < 0.98;
      if (cp.visible) arcAt(cp.position, ta.set(RX, RY, 0.5), tb.set(PX, PY + 0.85, 0.4), ph.pr, 0.6);
    });
  }

  // ---------- 1.10–1.11 Math.random(): [0, 1) stretched by 6, cut by (int), shifted by 1; rolls fall into bars ----------
  {
    const X = ST.random, R = M.RAND, ux = 1.05, x0 = X - 3.9, LY = 1.4, BY = -2.9, xAt = v => x0 + v * ux;
    let ra = M.randAt(0), cnt = Array(R.n).fill(0), S = 1, sft = 0;
    labels.push(...codeLabels([R.line], [X - 4.6, 3.5], { now: () => 0 }));
    const lg = asm('range', root, { title: "El rango", sub: "Math.random(): desde 0.0 hasta 1.0, sin incluirlo" });
    setRod(rod(lg, { r: 0.02, pal: 'ink', tone: 'mid', name: "Recta numérica" }), V(xAt(-0.2), LY, 0), V(xAt(7.4), LY, 0));
    const pieces = Array.from({ length: R.n }, (_, i) => mover(lg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'mid', name: `La parte que se convierte en ${i + R.lo}` }));
    const hg = asm('bars', root, { title: `${R.k} tiradas`, sub: "cada valor igualmente probable" });
    const bars = Array.from({ length: R.n }, (_, i) => mover(hg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'mid', name: `Tiradas de ${i + R.lo}` }));
    part(hg, box(R.n * ux + 0.6, 0.08, 1.0, 0.02), { pal: 'base', tone: 'lo', name: "Piso", pos: [xAt(R.lo + R.n / 2), BY - 0.04, 0] });
    const drop = mover(asm('roll', root, { title: "Un lanzamiento", sub: "un double aleatorio, llevado a su número entero" }), new THREE.SphereGeometry(0.14, 20, 14), { pal: 'red', name: "Una tirada" });
    const stage = () => ra.shift > 0.5 ? `+ ${R.lo}: ${R.lo}, ${R.lo + 1}, …, ${R.lo + R.n - 1}` : ra.cut > 0.5 ? `(int): 0, 1, …, ${R.n - 1}` : ra.stretch > 0.5 ? `* ${R.n}: desde 0.0 hasta ${R.n}.0` : "Math.random(): desde 0.0 hasta 1.0";
    labels.push(...[0, 1, 2, 3, 4, 5, 6, 7].map(i => mark('val grey', i, () => V(xAt(i), LY - 0.4, 0))),
      live('board', () => V(X - 4.6, 2.75, 0), stage),
      ...pieces.map((_, i) => live('val', () => ra.cut > 0.5 && ra.show > 0.5 ? V(xAt((i + 0.5) / R.n * S + sft), LY + 0.72, 0.3) : null, () => ra.shift > 0.5 ? i + R.lo : i)),
      ...bars.map((_, i) => live('val grey', () => V(xAt(i + R.lo + 0.5), BY - 0.35, 0.3), () => i + R.lo)),
      ...bars.map((_, i) => live('val blue', () => cnt[i] ? V(xAt(i + R.lo + 0.5), BY + cnt[i] * 0.3 + 0.25, 0.3) : null, () => cnt[i])));
    ups.push(s => {
      ra = M.randAt(M.U(s, 'random'));
      S = 1 + (R.n - 1) * ra.stretch; sft = R.lo * ra.shift;
      pieces.forEach((m, i) => {
        const a = xAt(i / R.n * S + sft) + 0.04 * ra.cut, b = xAt((i + 1) / R.n * S + sft) - 0.04 * ra.cut;
        m.scale.set(b - a, 0.32, 0.3); m.position.set((a + b) / 2, LY + 0.25, 0); m.visible = ra.show > 0.3;
      });
      cnt = ra.show > 0.5 ? M.rollCounts(ra.drop) : cnt.map(() => 0);
      bars.forEach((m, i) => { const h = cnt[i] * 0.3; m.visible = h > 0; m.scale.set(ux * 0.7, Math.max(h, 0.001), 0.6); m.position.set(xAt(i + R.lo + 0.5), BY + h / 2, 0); });
      const j = Math.floor(ra.drop), f = M.frac(ra.drop);
      drop.visible = j < R.k && ra.drop > 0 && ra.show > 0.5;
      if (drop.visible) { const r = M.ROLLS[j]; drop.position.set(xAt(r.r * R.n + R.lo), LY + 0.25 + (BY + cnt[r.roll - R.lo] * 0.3 + 0.15 - LY - 0.25) * M.ss(0.1, 0.9, f), 0.4); }
    });
  }

  // ---------- 1.12 a class is the blueprint; objects are stamped from it ----------
  {
    const X = ST.blueprint, BX = X - 2.4, BYc = -0.3, OX = X + 2.4, oy = [1.3, -0.05, -1.4];
    let gs = M.blueprintAt(0), sh = 1;
    const bg = asm('class', root, { title: "class Book", sub: "el plano (hipotético)" });
    part(bg, box(3.4, 3.4, 0.1, 0.04), { pal: 'board', tone: 'mid', name: "class Book: el plano", pos: [BX, BYc, 0] });
    labels.push(...codeLabels(["class Book", '', 'attributes', "  String title", "  int pages", '', 'behaviors', '  getTitle()', '  getPages()'], [BX - 1.45, BYc + 1.4], { lh: 0.36 }));
    const og = asm('objclass', root, { title: "class Object", sub: "la superclase de toda clase" });
    part(og, box(1.8, 0.6, 0.1, 0.04), { pal: 'base', tone: 'mid', name: "class Object", pos: [BX, 2.55, 0] });
    setArrow(arrow(og, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "Book es una subclase de Object" }), V(BX, 1.42, 0.1), V(0, 0.8, 0));
    labels.push(mark('val', "Object", () => face(BX, 2.55, 0.1)), mark('mark', "toda clase es subclase de Object", () => V(BX + 3.0, 2.55, 0)));
    const ig = asm('instances', root, { title: "Tres objetos Book", sub: "instancias, cada una con sus propios atributos" });
    const objs = M.BOOKS.map((b, i) => mover(ig, box(2.5, 1.0, 0.6, 0.08), { pal: 'paper', name: `Un objeto Book: "${b.title}", ${b.pages} páginas` }));
    const om = objs.map(() => paper);
    labels.push(...M.BOOKS.flatMap((b, i) => [live('val', () => gs[i] > 0.95 && sh > 0.5 ? V(OX, oy[i] + 0.2, 0.34) : null, () => `title "${b.title}"`), live('val', () => gs[i] > 0.95 && sh > 0.5 ? V(OX, oy[i] - 0.2, 0.34) : null, () => `pages ${b.pages}`)]));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'blueprint'); sh = M.shown(u); gs = M.blueprintAt(u);
      objs.forEach((m, i) => {
        const g = gs[i] * sh;
        A.set(BX, BYc, 0.3); B.set(OX, oy[i], 0); m.position.lerpVectors(A, B, gs[i]); grow(m, 0.3 + 0.7 * g); m.visible = g > 0.02;
        const mm = gs[i] < 0.98 ? red : paper; if (mm !== om[i]) m.material = om[i] = mm;
      });
    });
  }

  // ---------- 1.13 new: memory for the object, the constructor fills it, the reference is stored ----------
  // ---------- 1.14 calling a method through the reference; through null, an exception ----------
  const bookScene = (X, key, lines) => {
    const BXc = X - 2.6, b = [BXc, 0.4], c = [BXc, -1.6], OX = X + 2.0, OY = 0.4, sy = [OY + 0.38, OY - 0.38], B0 = M.BOOKS[0];
    const vg = asm(key + 'vars', root, { title: "b y c", sub: "variables de tipo Book: referencias" });
    cell(vg, b[0], b[1], "Book b", { pal: 'base' }); cell(vg, c[0], c[1], "Book c", { pal: 'base' });
    const og = asm(key + 'obj', root, { title: "Un objeto Book", sub: `"${B0.title}", ${B0.pages} páginas` });
    const obj = mover(og, box(2.7, 1.7, 0.6, 0.08), { pal: 'paper', name: "El objeto Book", pos: [OX, OY, 0] });
    const slots = sy.map((y, i) => mover(og, box(1.4, 0.5, 0.1, 0.03), { pal: 'base', tone: 'lo', name: ["Atributo: title", "Atributo: pages"][i], pos: [OX + 0.45, y, 0.32] }));
    const ar = refArrow(asm(key + 'ref', root, { title: "La referencia en b", sub: "dónde está el objeto" }), "la referencia de b");
    labels.push(mark('val grey', "Book b", () => V(b[0], b[1] - 0.75, 0)), mark('val grey', "Book c", () => V(c[0], c[1] - 0.75, 0)), ...codeLabels(lines.src, [X - 4.6, 3.3], { now: lines.now }));
    return { b, c, OX, OY, sy, obj, slots, ar, B0, A: V(b[0] + 0.78, b[1], 0.3), Bp: V(OX - 1.38, OY, 0.3) };
  };
  {
    const X = ST.newobj;
    let ph = M.newAt(0), sh = 1;
    const S = bookScene(X, 'n', { src: M.NEWOBJ, now: () => ph.line });
    const ag = asm('nargs', root, { title: "Los argumentos del constructor", sub: "copiados en sus parámetros" });
    const args = [0, 1].map(i => token(ag, ["Argumento: el título", "Argumento: las páginas"][i], { w: 1.15 }));
    const vals = [`"${S.B0.title}"`, S.B0.pages], from = [V(X - 2.75, 3.3, 0.3), V(X - 1.95, 3.3, 0.3)];
    labels.push(mark('mark', 'Book(String title, int pages)', () => V(S.OX, S.OY - 1.2, 0)),
      live('mark', () => ph.obj > 0.5 && sh > 0.5 ? V(S.OX, S.OY + 1.15, 0) : null, () => "new: memoria para un Book"),
      ...['title', 'pages'].map((n, i) => live('val grey', () => ph.obj > 0.9 && sh > 0.5 ? V(S.OX - 0.85, S.sy[i], 0.36) : null, () => n)),
      ...vals.map((v, i) => live('val', () => ph.args > 0.98 && sh > 0.5 ? V(S.OX + 0.45, S.sy[i], 0.4) : null, () => v)),
      ...args.map((a, i) => live('val blue', () => a.visible ? a.position.clone().setZ(0.2) : null, () => vals[i])),
      live('val grey', () => ph.nul > 0.5 && sh > 0.5 ? face(S.c[0], S.c[1]) : null, () => 'null'),
      live('mark', () => ph.nul > 0.5 && sh > 0.5 ? V(S.c[0] + 2.4, S.c[1], 0) : null, () => "sin objeto: sin flecha"));
    ups.push(s => {
      const u = M.U(s, 'newobj'); sh = M.shown(u); ph = M.newAt(u);
      const k = ph.obj * sh; grow(S.obj, k); S.slots.forEach(m => grow(m, k));
      args.forEach((a, i) => { a.visible = ph.args > 0.02 && ph.args < 0.98 && sh > 0.5; arcAt(a.position, from[i], tv.set(S.OX + 0.45, S.sy[i], 0.5).clone(), ph.args, 0.8); });
      pointAt(S.ar, S.A, S.Bp, ph.ref * sh);
    });
  }
  {
    const X = ST.call, P = [X + 2.0, -2.2];
    let ph = M.callAt(0), sh = 1;
    const S = bookScene(X, 'c', { src: M.CALL, now: () => ph.line });
    pointAt(S.ar, S.A, S.Bp, 1);
    cell(asm('p', root, { title: "int p", sub: "guarda lo que devolvió getPages()" }), P[0], P[1], "int p");
    const dt = mover(asm('callpt', root, { title: "La llamada", sub: "sigue la referencia hasta el objeto" }), new THREE.SphereGeometry(0.16, 20, 14), { pal: 'red', name: "La llamada al método" });
    const tk = token(asm('cret', root, { title: "El valor devuelto", sub: "un int" }), "El valor devuelto", { w: 0.9 });
    labels.push(...['title', 'pages'].map((n, i) => mark('val grey', n, () => V(S.OX - 0.85, S.sy[i], 0.36))),
      mark('val', `"${S.B0.title}"`, () => V(S.OX + 0.45, S.sy[0], 0.4)), mark('mark', "Objeto Book", () => V(S.OX, S.OY + 1.15, 0)),
      live('val', () => V(S.OX + 0.45, S.sy[1], 0.4), () => ph.go > 0.98 && ph.line === 0 ? `<span style="color:var(--red)">${S.B0.pages}</span>` : S.B0.pages),
      mark('val grey', 'null', () => face(S.c[0], S.c[1])), mark('val grey', "int p", () => V(P[0], P[1] - 0.75, 0)),
      live('val', () => ph.back > 0.98 && sh > 0.5 ? face(P[0], P[1]) : null, () => S.B0.pages),
      live('val blue', () => tk.visible ? tk.position.clone().setZ(0.2) : null, () => S.B0.pages),
      live("val en rojo", () => ph.npe && sh > 0.5 ? V(S.c[0] + 2.1, S.c[1] - 1.25, 0) : null, () => 'NullPointerException'));
    ups.push(s => {
      const u = M.U(s, 'call'); sh = M.shown(u); ph = M.callAt(u);
      if (ph.line === 0) { dt.visible = ph.go > 0.02 && ph.go < 0.98; dt.position.lerpVectors(S.A, S.Bp, ph.go).setZ(0.5); }
      else { dt.visible = ph.go2 > 0.02 && !ph.npe && sh > 0.5; dt.position.set(S.c[0] + 0.8 + 1.4 * ph.go2, S.c[1] - 1.6 * ph.fall * ph.fall, 0.5); }
      tk.visible = ph.back > 0.02 && ph.back < 0.98;
      if (tk.visible) arcAt(tk.position, ta.set(S.OX + 0.45, S.sy[1], 0.5), tb.set(P[0], P[1], 0.5), ph.back, 0.6);
    });
  }

  // ---------- 1.15 concatenation makes a new String; the reference moves, the old object is unchanged ----------
  {
    const X = ST.concat, RN = M.CONCAT_RUN, CY = { s: 0.9, t: -0.75, v: -2.4 }, OY = [1.65, 0.45, -0.75, -2.4], OX = X + 2.1, CX = X - 2.9;
    let st = M.stepAt(0, RN.length), sh = 1;
    labels.push(...codeLabels(RN.map(r => r.line), [X - 4.6, 3.55], { now: () => st.k }));
    const vg = asm('svars', root, { title: "Variables String", sub: "s, t y v guardan referencias" });
    for (const [v, y] of Object.entries(CY)) { cell(vg, CX, y, `String ${v}`, { pal: 'base' }); labels.push(mark('val grey', `String ${v}`, () => V(CX, y - 0.75, 0))); }
    const og = asm('sobjs', root, { title: "Objetos String", sub: "ninguno se modifica nunca" });
    const W = s => 0.24 * s.length + 0.7;
    const objs = RN.map((r, i) => mover(og, box(W(r.s), 0.75, 0.5, 0.08), { pal: 'paper', name: `El objeto String "${r.s}"`, pos: [OX, OY[i], 0] }));
    const rg = asm('srefs', root, { title: "Referencias", sub: "la concatenación crea un objeto nuevo; s apunta a él" });
    const arr = RN.map(r => refArrow(rg, `la referencia de ${r.v}`));
    const gs = RN.map(() => 0);
    labels.push(...RN.map((r, i) => live('val', () => gs[i] > 0.9 ? V(OX, OY[i], 0.3) : null, () => `"${r.s}"`)),
      live('mark', () => st.k >= 1 && st.p > 0.7 && gs[0] > 0.9 ? V(OX + 2.3, OY[0], 0) : null, () => 'unchanged'));
    const A = V(), B = V();
    ups.push(s => {
      const u = M.U(s, 'concat'); sh = M.shown(u); st = M.stepAt(u, RN.length);
      const { k, p } = st;
      RN.forEach((r, i) => { gs[i] = sh * (k > i ? 1 : k === i ? M.ss(0, 0.35, p) : 0); grow(objs[i], gs[i]); });
      // s points at "cat", then swings to "cats" on line 1; t and v each get their own
      const tgt = i => B.set(OX - W(RN[i].s) / 2 - 0.05, OY[i], 0.3);
      RN.forEach((r, i) => {
        if (i === 0) {
          const sw = k > 1 ? 1 : k === 1 ? M.ss(0.4, 0.8, p) : 0;
          A.set(CX + 0.78, CY.s, 0.3); tgt(0); ta.copy(B); tgt(1); B.lerpVectors(ta, B, sw);
          pointAt(arr[0], A, B, sh * (k > 0 ? 1 : k === 0 ? M.ss(0.4, 0.85, p) : 0));
        } else if (i > 1) { A.set(CX + 0.78, CY[r.v], 0.3); pointAt(arr[i], A, tgt(i), sh * (k > i ? 1 : k === i ? M.ss(0.4, 0.85, p) : 0)); }
        else arr[1].visible = false;
      });
    });
  }

  // ---------- 1.15 String methods: tiles over indices 0 … length − 1 ----------
  {
    const X = ST.tiles, W = M.WORD, Y = -0.6, tx = i => X - 3.0 + i * 1.0;
    let o = M.sopAt(0), op = M.SOPS[0], win = { x: 0, done: false };
    labels.push(...codeLabels([`String s = "${W}";`], [X - 4.6, 3.3]),
      live('code', () => V(X - 4.6, 2.85, 0), () => `<span class="now">${esc(op.code)}</span>` + (o.res ? `<span class="c">   // returns ${esc(op.res)}</span>` : '')));
    const g = asm('chars', root, { title: `"${W}"`, sub: `${W.length} caracteres, índices de 0 a ${W.length - 1}` });
    const tiles = [...W].map((ch, i) => mover(g, box(0.85, 0.85, 0.3, 0.06), { pal: 'paper', name: `Índice ${i}: ${ch}`, pos: [tx(i), Y, 0] }));
    const tm = tiles.map(() => paper);
    const wg = asm('window', root, { title: "indexOf", sub: "se desliza y se detiene en la primera coincidencia" });
    const wnd = mover(wg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', name: "El texto que se busca", mat: shadeMat('blue', { opacity: 0.22 }) });
    const lift = tiles.map(() => 0);
    labels.push(...[...W].map((ch, i) => live('val', () => V(tx(i), Y + lift[i], 0.2), () => ch)),
      ...[...W].map((_, i) => mark('val grey', i, () => V(tx(i), Y - 0.75, 0))),
      live('val grey', () => op.from !== undefined && o.act > 0.5 ? V(tx(op.from) - 0.5, Y - 1.45, 0) : null, () => `from ${op.from}`),
      live('val grey', () => op.to !== undefined && o.act > 0.5 ? V(tx(op.to) - 0.5, Y - 1.85, 0) : null, () => `to ${op.to}`),
      live('val blue', () => op.find && o.act > 0.5 ? V(tx(win.x) + (op.find.length - 1) / 2, Y + 1.0, 0.3) : null, () => `"${op.find}"`),
      live("val en rojo", () => o.res ? V(X + 2.6, 1.6, 0) : null, () => op.res));
    const fence = rod(asm('bounds', root, { title: "from y to", sub: "to es el primer índice que se deja fuera" }), { r: 0.03, pal: 'ink', name: "Índice to: excluido" });
    const fence2 = rod(fence.parent, { r: 0.03, pal: 'ink', name: "Índice from: incluido" });
    ups.push(s => {
      o = M.sopAt(M.U(s, 'tiles')); op = M.SOPS[o.i];
      if (op.find) win = M.findAt(op, o.v);
      tiles.forEach((t, i) => {
        let l = 0, sel = false;
        if (op.lit) l = 0.35 * Math.max(0, Math.sin(Math.PI * M.ss(0, 1, (o.v - 0.1 - i * 0.05) / 0.25))) * (o.v < 0.6 ? 1 : 0);
        if (op.from !== undefined && i >= op.from && i < op.to) { l = 1.1 * o.act; sel = o.act > 0.5; }
        if (op.find && win.done && op.at >= 0 && i >= op.at && i < op.at + op.find.length) { l = 0.4 * o.act; sel = o.act > 0.5; }
        lift[i] = l; t.position.set(tx(i), Y + l, 0);
        const m = sel ? red : paper; if (m !== tm[i]) t.material = tm[i] = m;
      });
      wnd.visible = !!op.find && o.act > 0.3;
      if (wnd.visible) { wnd.scale.set(op.find.length * 1.0 - 0.05, 1.05, 0.5); wnd.position.set(tx(win.x) + (op.find.length - 1) / 2, Y, 0.05); }
      const fv = op.from !== undefined && o.act > 0.5;
      fence.visible = fence2.visible = fv;
      if (fv) { setRod(fence, V(tx(op.to) - 0.5, Y - 1.62, 0.2), V(tx(op.to) - 0.5, Y + 0.5, 0.2)); setRod(fence2, V(tx(op.from) - 0.5, Y - 1.22, 0.2), V(tx(op.from) - 0.5, Y + 0.5, 0.2)); }
    });
  }

  // ---------- 1.15 == compares references; equals compares characters; compareTo finds the first difference ----------
  {
    const X = ST.compare, C = M.CMP, CX = X - 3.1, ay = 0.7, by = -0.95, cy = -2.6, tx0 = X - 0.3, TW = 0.66;
    let st = M.stepAt(0, C.lines.length), sh = 1;
    labels.push(...codeLabels(C.lines, [X - 4.6, 3.6], { now: () => st.k }),
      ...C.out.map((o, i) => live("val en rojo", () => o && (st.k > i || (st.k === i && st.p > 0.75)) && sh > 0.5 ? V(X + 0.9, 3.6 - i * 0.42, 0) : null, () => o)));
    const vg = asm('cmpvars', root, { title: "a y b", sub: "dos referencias" });
    cell(vg, CX, ay, "String a", { pal: 'base' }); cell(vg, CX, by, "String b", { pal: 'base' });
    labels.push(mark('val grey', "String a", () => V(CX, ay - 0.75, 0)), mark('val grey', "String b", () => V(CX, by - 0.75, 0)));
    const row = (g, s, y, name) => {
      const plate = mover(g, box(s.length * TW + 0.3, 0.9, 0.3, 0.06), { pal: 'base', tone: 'lo', name, pos: [tx0 + (s.length - 1) * TW / 2, y, 0] });
      const ts = [...s].map((ch, i) => mover(g, box(0.56, 0.6, 0.2, 0.05), { pal: 'paper', name: `${name}: índice ${i}, ${ch}`, pos: [tx0 + i * TW, y, 0.22] }));
      ts.forEach((t, i) => labels.push(live('val', () => t.visible && t.scale.x > 0.8 ? V(t.position.x, y, 0.4) : null, () => s[i])));
      return { plate, ts, m: ts.map(() => paper) };
    };
    const og = asm('cmpobjs', root, { title: "Dos objetos String", sub: "los mismos caracteres, en lugares distintos" });
    const rA = row(og, C.a, ay, "Objeto a"), rB = row(og, C.a, by, "Objeto b");
    const rC = row(asm('cmppeach', root, { title: `"${C.c}"`, sub: "se compara carácter por carácter" }), C.c, cy, `"${C.c}"`);
    const rg = asm('cmprefs', root, { title: "Las referencias", sub: "== pregunta: ¿el mismo destino de la flecha?" });
    const aA = refArrow(rg, "la referencia de a"), aB = refArrow(rg, "la referencia de b");
    labels.push(live("val en rojo", () => st.k === 2 && st.p > 0.5 && sh > 0.5 ? V(X + 3.6, (ay + by) / 2, 0) : null, () => "dos objetos:<br>a == b es false"),
      live("val en rojo", () => st.k === 4 && st.p > 0.7 && sh > 0.5 ? V(tx0 + C.diff * TW, cy - 0.85, 0.3) : null, () => `'${C.a[C.diff]}' va después de '${C.c[C.diff]}'`));
    const setRow = (r, k, lit = () => null) => r.ts.forEach((t, i) => { grow(t, k); const m = lit(i) || paper; if (m !== r.m[i]) t.material = r.m[i] = m; });
    ups.push(s => {
      const u = M.U(s, 'compare'); sh = M.shown(u); st = M.stepAt(u, C.lines.length);
      const { k, p } = st;
      const gA = sh * (k > 0 ? 1 : k === 0 ? M.ss(0, 0.35, p) : 0), gB = sh * (k > 1 ? 1 : k === 1 ? M.ss(0, 0.35, p) : 0), gC = sh * (k === 4 ? M.ss(0, 0.3, p) : 0);
      grow(rA.plate, gA); grow(rB.plate, gB); grow(rC.plate, gC);
      // equals: pairs light one by one; compareTo: pairs light until the first difference
      const eq = i => k === 3 && p > 0.15 + i * 0.15 ? blue : null;
      const cmp = i => k === 4 && p > 0.3 + i * 0.1 ? (i < C.diff ? blue : i === C.diff ? red : null) : null;
      setRow(rA, gA, i => eq(i) || cmp(i)); setRow(rB, gB, eq); setRow(rC, gC, cmp);
      pointAt(aA, ta.set(CX + 0.78, ay, 0.3), tb.set(tx0 - 0.5, ay, 0.3), sh * (k > 0 ? 1 : k === 0 ? M.ss(0.35, 0.8, p) : 0));
      pointAt(aB, ta.set(CX + 0.78, by, 0.3), tb.set(tx0 - 0.5, by, 0.3), sh * (k > 1 ? 1 : k === 1 ? M.ss(0.35, 0.8, p) : 0));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
