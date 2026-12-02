// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each program stands
// on a paper card, its running line lit red, and beside it the state it changes: variables as paper cells holding
// values, lists as rows of numbered slots, the exam's robot as a paper triangle on a board of squares.
// Color code: red is what the page is about (the running line, the value being assigned or compared, the robot, the
// element looked at); blue the second quantity (the goal, what is kept: the maximum, the counts, the half still in play).
// Every scene plays a trace that model.js computed by running the program's own text, on its scene's loop (RUN).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { graphBoard, liveCurve, curve, dot, rod, setRod } from '../kit.js';
import { codeLabels } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
const keys = ['maze', 'vars', 'list', 'expr', 'str', 'bool', 'cond', 'iter', 'dev', 'ops', 'max', 'bin', 'call', 'proc', 'lib', 'dice', 'eff', 'halt'];
export const ST = Object.fromEntries(keys.map((k, i) => [k, i * 26]));

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const LH = 0.3, CW = 0.086;                       // a code line's height, and roughly a character's width, in world units
const show = v => v === undefined ? '' : typeof v === 'string' ? `"${v}"` : M.show(v);
const eq = (a, b) => show(a) === show(b);
const unitBox = new THREE.BoxGeometry(1, 1, 1);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper'), dark = shadeMat('dark'), base = shadeMat('base');

  // a program on a paper card: lines from (x, y) down; now() the line running, note(i) html after line i
  function card(key, title, sub, lines, x, y, now, note) {
    const g = asm(key, root, { title, sub });
    const w = Math.max(...lines.map(l => l.length)) * CW + 0.7, h = lines.length * LH + 0.4;
    part(g, box(w, h, 0.06, 0.02), { pal: 'board', tone: 'lo', name: title, pos: [x - 0.35 + w / 2, y + 0.2 - h / 2, -0.03] });
    const L = codeLabels(lines, [x, y, 0.05], { lh: LH, now });
    if (note) L.forEach((l, i) => { const t = l.text; l.text = () => t() + note(i); });
    labels.push(...L);
    return g;
  }
  // a memory cell: a paper box, its name under it, its value on its face
  function cellBox(g, name, x, y, { w = 1.3, h = 0.75 } = {}) {
    const m = part(g, box(w, h, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: `Variable ${name}`, pos: [x, y, 0.25] });
    labels.push(mark(name, () => V(x, y - h / 2 - 0.22, 0.5), 'val grey'));
    return m;
  }
  // a token: a small red block carrying a value from where it comes from to where it goes
  function token(g, name) {
    const m = part(g, box(0.7, 0.42, 0.3, 0.06), { pal: 'red', tone: 'hi', name }); m.userData.home = null; m.visible = false;
    let txt = '';
    labels.push(live(() => m.visible ? m.position.clone().add(V(0, 0, 0.2)) : null, () => txt, 'val'));
    return { m, set(from, to, p, v) { m.visible = p > 0 && p < 1; if (!m.visible) return; const q = M.smooth(p); m.position.lerpVectors(from, to, q); m.position.z += Math.sin(Math.PI * q) * 0.8; txt = v; } };
  }
  // where a line's value comes from: a variable named alone on its right (x ← y, RETURN(y)), or the line itself
  const srcVar = l => (l.match(/←\s*(\w+)\s*$/) || l.match(/RETURN\((\w+)\)/) || [])[1];
  const lineEnd = (x, y, lines, i) => V(x + lines[i].length * CW, y - i * LH, 0.3);
  // variables: cells (name → [x, y]) that take their values from the trace, a token flying in to each change
  function memory(g, S, cells, code, sizes = {}) {
    const box = {}, val = {}, tok = [token(g, "Un valor que se asigna"), token(g, "Un valor que se asigna")];
    for (const [n, [x, y]] of Object.entries(cells)) {
      box[n] = cellBox(g, n, x, y, sizes[n]); val[n] = { v: '', hot: false };
      labels.push(live(() => val[n].v === '' ? null : V(x, y, 0.55), () => val[n].hot ? `<span class="r">${val[n].v}</span>` : val[n].v, 'val'));
    }
    return st => {
      const changed = Object.keys(cells).filter(n => !eq(st.a.vars[n], st.b.vars[n]));
      for (const n of Object.keys(cells)) {
        const v = (st.p < 0.62 ? st.a : st.b).vars[n];
        val[n].v = st.back > 0.3 ? '' : show(v); val[n].hot = changed.includes(n) && st.p >= 0.62;
        box[n].position.z = 0.25 + (val[n].hot ? 0.18 * Math.sin(Math.PI * Math.min(1, (st.p - 0.62) / 0.38)) : 0);
      }
      tok.forEach((t, i) => {
        const n = changed[i];
        if (!n || st.done) return t.set(null, null, 0);
        const s = srcVar(code.lines[st.line] || ''), from = s && cells[s] && st.a.vars[s] !== undefined && s !== n ? V(cells[s][0], cells[s][1], 0.6) : lineEnd(code.x, code.y, code.lines, st.line);
        t.set(from, V(cells[n][0], cells[n][1], 0.6), (st.p - 0.12) / 0.5, show(st.b.vars[n]));
      });
    };
  }
  // the output: a strip of paper, DISPLAY's text appearing on it
  function tape(g, x0, x1, y, text) {
    part(g, box(x1 - x0, 0.5, 0.12, 0.03), { pal: 'base', tone: 'lo', name: "Salida", pos: [(x0 + x1) / 2, y, 0.06] });
    labels.push(mark('output', () => V(x0 - 0.12, y, 0.2), 'tick'), live(() => V(x0 + 0.2, y, 0.25), text, 'code'));
  }
  const outText = st => st.back > 0.3 ? '' : (st.p > 0.5 ? st.b : st.a).out.join(' ');
  // a row of numbered slots (a list), indices beneath
  function slots(g, n, x0, y, w, name, gap = 0.12, idx = true) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (w + gap) + w / 2;
      out.push(part(g, box(w, 0.7, 0.36, 0.04), { pal: 'paper', tone: 'mid', name: `${name}[${i + 1}]`, pos: [x, y, 0.18] }));
      if (idx) labels.push(mark(`${i + 1}`, () => V(x, y - 0.55, 0.3), 'val grey'));
    }
    return out;
  }
  const slotX = (x0, w, i, gap = 0.12) => x0 + i * (w + gap) + w / 2;

  // the exam's robot on a board of squares: s metres a square, (ox, oy) the board's lower-left corner
  function robotBoard(gb, gr, R, S, ox, oy, s, key) {
    const sq = (x, y, z = 0) => V(ox + (x + 0.5) * s, oy + (y + 0.5) * s, z);
    part(gb, box(R.w * s + 0.2, R.h * s + 0.2, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "Tablero", pos: [ox + R.w * s / 2, oy + R.h * s / 2, -0.06] });
    for (let x = 0; x < R.w; x++) for (let y = 0; y < R.h; y++) {
      const b = R.blocked.some(([bx, by]) => bx === x && by === y), goal = R.goal && R.goal[0] === x && R.goal[1] === y;
      part(gb, box(s * 0.92, s * 0.92, b ? 0.5 : 0.06, 0.03), { pal: b ? 'dark' : goal ? 'blue' : 'paper', tone: b ? 'mid' : 'lo', name: b ? "Un cuadro bloqueado" : goal ? "El cuadro de la meta" : "Un cuadro libre", pos: sq(x, y, b ? 0.25 : 0.03).toArray() });
    }
    const tri = new THREE.Shape([new THREE.Vector2(0, 0.34 * s), new THREE.Vector2(-0.27 * s, -0.26 * s), new THREE.Vector2(0.27 * s, -0.26 * s)]);
    const geo = new THREE.ExtrudeGeometry(tri, { depth: 0.22, bevelEnabled: false }).translate(0, 0, -0.11);
    const bot = part(gr, geo, { pal: 'red', tone: 'hi', name: "El robot" }); bot.userData.home = null;
    // the squares it has crossed, marked as it leaves them
    const moves = S.steps.map((st, i) => i).filter(i => i < S.steps.length - 1 && (S.steps[i].robot.x !== S.steps[i + 1].robot.x || S.steps[i].robot.y !== S.steps[i + 1].robot.y));
    const trail = moves.map(i => { const d = part(gr, new THREE.SphereGeometry(0.09, 16, 10), { pal: 'red', tone: 'mid', name: "Su ruta", pos: sq(S.steps[i].robot.x, S.steps[i].robot.y, 0.12).toArray() }); d.visible = false; return { d, i }; });
    const ang = d => -d * Math.PI / 2, P0 = V(), P1 = V();
    const start = S.steps[0].robot, end = S.steps[S.steps.length - 1].robot;
    return st => {
      let A = st.a.robot, B = st.b.robot, p = M.smooth(st.p);
      if (st.done) { A = end; B = start; p = st.back; }
      P0.copy(sq(A.x, A.y, 0.3)); P1.copy(sq(B.x, B.y, 0.3));
      bot.position.lerpVectors(P0, P1, p);
      let d = (B.dir - A.dir + 4) % 4; d = d === 3 ? -1 : d;      // the short way round
      bot.rotation.z = ang(A.dir) - d * Math.PI / 2 * p;
      for (const t of trail) t.d.visible = st.back < 0.5 && (t.i < st.k || (t.i === st.k && st.p > 0.5));
    };
  }

  // ---------- the opener: the robot follows a loop to its goal ----------
  {
    const X = ST.maze, S = M.MAZE, R = M.ROBOT, s = 0.8, ox = X - 1.3, oy = -2.0;
    let st = M.play(S, 0);
    card('mazecode', "El programa", "un ciclo, una decisión y tres comandos del robot", S.lines, X - 4.6, 1.5, () => st.line);
    const up = robotBoard(asm('grid', root, { title: "La cuadrícula", sub: "cuadros libres, cuadros bloqueados, la meta" }), asm('robot', root, { title: "El robot", sub: "un triángulo que apunta hacia donde mira" }), R, S, ox, oy, s);
    labels.push(mark('goal', () => V(ox + (R.goal[0] + 0.5) * s, oy + (R.goal[1] + 1) * s + 0.22, 0.3), 'val blue'),
      live(() => V(X - 4.6, -2.2, 0.1), () => st.line === 0 ? `GoalReached(): ${st.b.robot.x === R.goal[0] && st.b.robot.y === R.goal[1]}` : st.line === 2 ? `CAN_MOVE(forward): ${st.b.line === 4}` : '', 'code'));
    ups.push(s => { st = M.play(S, M.T(s, 'maze')); up(st); });
  }

  // ---------- 3.1 variables: cells, and assignment copying a value in ----------
  {
    const X = ST.vars, S = M.VARS, cx = { x: X - 3.6, y: 3.4, lines: S.lines };
    let st = M.play(S, 0);
    card('varscode', "El programa", "nueve instrucciones, ejecutadas en orden", S.lines, cx.x, cx.y, () => st.line);
    const g = asm('cells', root, { title: "Variables", sub: "cada una guarda un valor a la vez" });
    const mem = memory(g, S, { a: [X - 2.4, -0.7], b: [X, -0.7], temp: [X + 2.4, -0.7] }, cx);
    tape(asm('varsout', root, { title: "Salida", sub: "DISPLAY muestra un valor, y luego un espacio" }), X - 2.8, X + 3.2, -3.0, () => outText(st));
    ups.push(s => { st = M.play(S, M.T(s, 'vars')); mem(st); });
  }

  // ---------- 3.2 a list, and a copy of it ----------
  {
    const X = ST.list, S = M.LIST, w = 1.0, x0 = X - 2.0;
    let st = M.play(S, 0);
    card('listcode', "El programa", "una lista, una copia, un elemento cambiado", S.lines, X - 3.8, 3.6, () => st.line);
    const g = asm('scores', root, { title: "La lista scores", sub: "cuatro elementos, con índices desde 1" });
    const A = slots(g, 4, x0, 0.4, w, 'scores');
    const gc = asm('copy', root, { title: "La lista copy", sub: "una copia: cambiar scores no la afecta" });
    const C = slots(gc, 4, x0, -1.7, w, 'copy');
    C.forEach(m => { m.userData.home = null; });
    let cv = [], av = [], hot = -1, look = -1, slide = 1;
    labels.push(mark('scores', () => V(x0 - 0.2, 0.4, 0.3), 'tick'), live(() => slide > 0.02 ? V(x0 - 0.2, -1.7, 0.3) : null, () => 'copy', 'tick'));
    A.forEach((m, i) => labels.push(live(() => av[i] === undefined ? null : V(m.position.x, 0.4, 0.45), () => i === hot ? `<span class="r">${av[i]}</span>` : `${av[i]}`, 'val')));
    C.forEach((m, i) => labels.push(live(() => cv[i] === undefined || slide < 0.3 ? null : m.position.clone().add(V(0, 0, 0.27)), () => `${cv[i]}`, 'val')));
    tape(asm('listout', root, { title: "Salida", sub: "lo que mostró DISPLAY" }), X - 2.4, X + 2.6, -3.5, () => outText(st));
    ups.push(s => {
      st = M.play(S, M.T(s, 'list'));
      const v = (st.p < 0.62 ? st.a : st.b).vars, gone = st.back > 0.3;
      av = gone || !v.scores ? [] : v.scores; cv = gone || !v.copy ? [] : v.copy;
      hot = st.line === 2 && st.p >= 0.62 ? 0 : -1;
      // copy ← scores: a duplicate row slides down off the original
      slide = st.line === 1 ? M.smooth((st.p - 0.15) / 0.5) : v.copy && !gone ? 1 : 0;
      C.forEach((m, i) => { m.visible = slide > 0.01; m.position.set(slotX(x0, w, i), 0.4 + (-1.7 - 0.4) * slide, 0.18); });
      // DISPLAY(list[1]) and LENGTH: the slot read lifts
      look = st.line === 3 ? 0 : st.line === 4 ? 4 : -1;
      A.forEach((m, i) => { m.position.z = 0.18 + (look === i || (st.line === 5) ? 0.15 * Math.sin(Math.PI * st.p) : 0) + (hot === i ? 0.15 : 0); m.material = hot === i ? red : paper; });
      C.forEach((m, i) => { m.position.z = 0.18 + (look === 4 && i === 0 ? 0.25 * Math.sin(Math.PI * st.p) : 0); });
    });
  }

  // ---------- 3.3 expressions: a clock of b positions shows a / b and a MOD b ----------
  {
    const X = ST.expr, S = M.EXPR, C = M.CLOCK, r = 1.6, cy = -1.1;
    let c = M.clockAt(0);
    card('exprcode', "El programa", "cuatro expresiones, cada una mostrada", S.lines, X - 3.6, 3.7, () => c.line, i => i < c.shown && c.back < 0.3 ? `<span class="c">   → ${S.out[i]}</span>` : '');
    const g = asm('clock', root, { title: `Un reloj de ${C.b} posiciones`, sub: `contando ${C.a} pasos alrededor` });
    part(g, cyl(r + 0.35, 0.16, 64).rotateX(Math.PI / 2), { pal: 'board', tone: 'lo', name: "Carátula del reloj", pos: [X, cy, 0] });
    const pos = k => V(X + r * Math.sin(2 * Math.PI * k / C.b), cy + r * Math.cos(2 * Math.PI * k / C.b), 0.15);
    const pips = Array.from({ length: C.b }, (_, k) => part(g, cyl(0.24, 0.12, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: `Posición ${k}`, pos: pos(k).add(V(0, 0, 0.1)).toArray() }));
    const hg = asm('hand', root, { title: "La manecilla", sub: "una posición por paso" });
    const hand = arrow(hg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "La manecilla" });
    labels.push(...pips.map((_, k) => mark(`${k}`, () => pos(k).multiplyScalar(1).sub(V(X, cy, 0)).multiplyScalar(1.32).add(V(X, cy, 0.2)), 'val grey')),
      live(() => V(X, cy + r + 0.75, 0.2), () => `paso ${Math.floor(c.ticks)} de ${C.a} · vueltas ${Math.floor(c.ticks / C.b)}`, 'val'));
    ups.push(s => {
      c = M.clockAt(M.U(s, 'expr'));
      // step k: the hand moves from k − 1 to k early in the step, so it agrees with "step k" (and position k MOD b)
      const k = Math.floor(c.raw), q = M.smooth(Math.min(1, (c.raw - k) * 2.5));
      const hp = c.back > 0 ? C.a * (1 - c.back) : Math.min(C.a, Math.max(0, k - 1 + q)), ang = 2 * Math.PI * hp / C.b, tip = V(Math.sin(ang), Math.cos(ang), 0).multiplyScalar(r - 0.4);
      setArrow(hand, V(X, cy, 0.3), tip);
      pips.forEach((m, j) => { m.material = c.ticks >= C.a && c.back < 0.5 && j === C.a % C.b ? red : paper; });
    });
  }

  // ---------- 3.4 strings: tiles joined, then a run of them taken out ----------
  {
    const X = ST.str, S = M.STR, w = 0.56, gap = 0.08, rowF = 1.0, rowW = -0.7, rowP = -2.2;
    const word = S.vars.word, first = S.vars.first, sub = S.vars.part;
    let st = M.play(S, 0);
    card('strcode', "El programa", "concat une; substring toma una parte", S.lines, X - 3.8, 3.6, () => st.line);
    const g = asm('tiles', root, { title: "Cuerdas", sub: "secuencias ordenadas de caracteres" });
    const tile = (name, pal = 'paper') => { const m = part(g, box(w, 0.66, 0.3, 0.04), { pal, tone: 'mid', name }); m.userData.home = null; return m; };
    const xs = (x0, i) => x0 + i * (w + gap) + w / 2;
    const srcF = [...first].map((ch, i) => V(xs(X - 3.2, i), rowF, 0.15)), srcS = [...S.vars.second].map((ch, i) => V(xs(X + 0.5, i), rowF, 0.15));
    const F = [...srcF, ...srcS].map((p, i) => { const m = tile(`Carácter ${i < first.length ? first[i] : S.vars.second[i - first.length]}`); m.position.copy(p); return m; });
    const W = [...word].map(ch => tile(`word: ${ch}`)), Pt = [...sub].map(ch => tile(`part: ${ch}`, 'red'));
    const x0w = X - 2.4;
    let shown = {};
    F.forEach((m, i) => labels.push(live(() => (i < first.length ? shown.f : shown.s) ? m.position.clone().add(V(0, 0, 0.22)) : null, () => (first + S.vars.second)[i], 'val')));
    W.forEach((m, i) => labels.push(live(() => m.visible ? m.position.clone().add(V(0, 0, 0.22)) : null, () => word[i], 'val'),
      live(() => shown.w ? V(xs(x0w, i), rowW - 0.55, 0.3) : null, () => `${i + 1}`, 'val grey')));
    Pt.forEach((m, i) => labels.push(live(() => m.visible ? m.position.clone().add(V(0, 0, 0.22)) : null, () => sub[i], 'val')));
    labels.push(live(() => shown.f ? V(X - 3.4, rowF, 0.3) : null, () => 'first', 'tick'), live(() => shown.s ? V(X + 0.3, rowF, 0.3) : null, () => 'second', 'tick'),
      live(() => shown.w ? V(x0w - 0.2, rowW, 0.3) : null, () => 'word', 'tick'), live(() => shown.p ? V(xs(x0w, M.SUB.start - 1) - w / 2 - 0.2, rowP, 0.3) : null, () => 'part', 'tick'));
    tape(asm('strout', root, { title: "Salida", sub: "lo que mostró DISPLAY" }), X - 2.4, X + 2.6, -3.4, () => outText(st));
    ups.push(s => {
      st = M.play(S, M.T(s, 'str'));
      const v = st.b.vars, gone = st.back > 0.3, at = n => !gone && (st.a.vars[n] !== undefined || (v[n] !== undefined && st.p > 0.3));
      shown = { f: at('first'), s: at('second'), w: at('word'), p: at('part') };
      F.forEach((m, i) => { m.visible = i < first.length ? shown.f : shown.s; });
      // concat: each character copied down into word, in order
      const pw = st.line === 2 ? st.p : shown.w ? 1 : 0;
      W.forEach((m, i) => { const q = M.smooth((pw - 0.1 - i * 0.05) / 0.4); m.visible = shown.w || (st.line === 2 && q > 0); m.position.lerpVectors(F[i].position, V(xs(x0w, i), rowW, 0.15), q); m.position.z += Math.sin(Math.PI * q) * 0.6; });
      // substring: the characters from index start, len of them, lifted out red
      const pp = st.line === 3 ? st.p : shown.p ? 1 : 0;
      Pt.forEach((m, i) => { const q = M.smooth((pp - 0.1 - i * 0.05) / 0.4), j = M.SUB.start - 1 + i; m.visible = shown.p || (st.line === 3 && q > 0); m.position.lerpVectors(V(xs(x0w, j), rowW, 0.15), V(xs(x0w, j), rowP, 0.15), q); m.position.z += Math.sin(Math.PI * q) * 0.6; });
      W.forEach((m, i) => { const j = i - (M.SUB.start - 1); m.material = (st.line === 3 || shown.p) && j >= 0 && j < M.SUB.len ? red : paper; });
    });
  }

  // ---------- 3.5 Boolean expressions as gates ----------
  {
    const X = ST.bool, y0 = -0.6;
    let b = M.boolAt(0);
    card('boolcode', "El programa", "dos comparaciones y una expresión lógica", M.BOOL_LINES, X - 3.7, 3.6, () => b.line);
    const g = asm('gates', root, { title: "La expresión", sub: "canDrive AND (NOT canVote)" });
    const blk = (name, x, y, w) => part(g, box(w, 0.8, 0.5, 0.06), { pal: 'paper', tone: 'mid', name, pos: [x, y, 0.25] });
    const G = { age: [X - 3.3, y0], drive: [X - 1.0, y0 + 1.2], vote: [X - 1.0, y0 - 1.2], not: [X + 1.1, y0 - 1.2], and: [X + 2.5, y0] };
    const B = { age: blk("Entrada: age", ...G.age, 1.0), drive: blk("age ≥ 16", ...G.drive, 1.6), vote: blk("age ≥ 18", ...G.vote, 1.6), not: blk('NOT', ...G.not, 1.0), and: blk('AND', ...G.and, 1.1) };
    const lg = asm('lamp', root, { title: "El resultado", sub: "true: edad suficiente para manejar, todavía no para votar" });
    const lamp = part(lg, new THREE.SphereGeometry(0.42, 32, 20), { pal: 'paper', tone: 'mid', name: "Resultado", pos: [X + 3.9, y0, 0.4] });
    const wire = (a, b, k) => { const m = rod(g, { r: 0.04, pal: 'dark', tone: 'mid', name: "Alambre" }); setRod(m, V(...a, 0.25), V(...b, 0.25)); m.userData.k = k; return m; };
    const W = [wire([G.age[0] + 0.5, y0], [G.drive[0] - 0.8, G.drive[1]], 0), wire([G.age[0] + 0.5, y0], [G.vote[0] - 0.8, G.vote[1]], 0),
      wire([G.drive[0] + 0.8, G.drive[1]], [G.and[0] - 0.55, y0 + 0.15], 1), wire([G.vote[0] + 0.8, G.vote[1]], [G.not[0] - 0.5, G.not[1]], 1),
      wire([G.not[0] + 0.5, G.not[1]], [G.and[0] - 0.55, y0 - 0.15], 2), wire([G.and[0] + 0.55, y0], [X + 3.48, y0], 2)];
    const tf = v => v ? "<span class=\"r\">true</span>" : 'false';
    labels.push(...[['drive', "age ≥ 16"], ['vote', "age ≥ 18"], ['not', 'NOT'], ['and', 'AND']].map(([k, t]) => mark(t, () => V(G[k][0], G[k][1], 0.55), 'val')),
      live(() => b.live > 0 ? V(G.age[0], y0, 0.55) : null, () => `${b.age}`, "val en rojo"), mark('age', () => V(G.age[0], y0 - 0.65, 0.5), 'val grey'),
      live(() => b.wire[0] > 0.5 && b.live > 0 ? V(G.drive[0], G.drive[1] + 0.65, 0.5) : null, () => tf(b.drive), 'val'),
      live(() => b.wire[0] > 0.5 && b.live > 0 ? V(G.vote[0], G.vote[1] - 0.65, 0.5) : null, () => tf(b.vote), 'val'),
      live(() => b.wire[1] > 0.5 && b.live > 0 ? V(G.not[0], G.not[1] - 0.65, 0.5) : null, () => tf(!b.vote), 'val'),
      live(() => b.wire[2] > 0.5 && b.live > 0 ? V(X + 3.9, y0 - 0.75, 0.5) : null, () => tf(b.out === 'true'), 'val'));
    ups.push(s => {
      b = M.boolAt(M.U(s, 'bool'));
      const on = [true, b.drive, !b.vote], val = [true, b.drive, b.out === 'true'];
      W.forEach((m, i) => { const k = m.userData.k, v = i === 3 ? b.vote : k === 1 ? b.drive : k === 2 ? (i === 4 ? !b.vote : val[2]) : on[0]; m.material = b.wire[k] > 0.5 && b.live > 0 && v ? red : dark; });
      lamp.material = b.wire[2] > 0.5 && b.live > 0 && b.out === 'true' ? red : paper;
    });
  }

  // ---------- 3.6–3.7 conditionals: a value falling through two decisions ----------
  {
    const X = ST.cond, xd = X + 0.9, xr = X + 2.9, y1 = 2.0, y2 = -0.3, y3 = -2.6, top = 3.8;
    let c = M.condAt(0);
    card('condcode', "El programa", "un IF/ELSE dentro de un ELSE", M.COND_LINES, X - 4.3, 3.6, () => c.line);
    const g = asm('flow', root, { title: "Las decisiones", sub: "cada una true o false, se toma un camino" });
    const dia = (y, name) => part(g, box(1.25, 1.25, 0.4, 0.05), { pal: 'paper', tone: 'mid', name, pos: [xd, y, 0.2], rot: [0, 0, Math.PI / 4] });
    dia(y1, "temp > 30"); dia(y2, "temp > 15");
    const ends = [[xr, y1, 'hot'], [xr, y2, 'mild'], [xd, y3, 'cold']].map(([x, y, n]) => ({ n, m: part(g, box(1.3, 0.7, 0.4, 0.05), { pal: 'paper', tone: 'mid', name: `DISPLAY("${n}")`, pos: [x, y, 0.2] }), x, y }));
    const link = (a, b) => setRod(rod(g, { r: 0.035, pal: 'dark', tone: 'lo', name: "Camino" }), V(...a, 0.1), V(...b, 0.1));
    link([xd, top], [xd, y1]); link([xd, y1], [xr, y1]); link([xd, y1], [xd, y2]); link([xd, y2], [xr, y2]); link([xd, y2], [xd, y3]);
    const tg = asm('temp', root, { title: "La entrada", sub: "temp, leída con INPUT()" });
    const tok = part(tg, cyl(0.3, 0.2, 32).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: 'temp' }); tok.userData.home = null;
    // each input's path, as points: in at the top, down through the decisions, out to its result
    const paths = { hot: [[xd, top], [xd, y1], [xr, y1]], mild: [[xd, top], [xd, y1], [xd, y2], [xr, y2]], cold: [[xd, top], [xd, y1], [xd, y2], [xd, y3]] };
    const along = (pts, q) => { const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), L = seg.reduce((a, b) => a + b); let d = q * L, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]; const u = Math.min(1, d / seg[i]); return V(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, 0.55); };
    labels.push(mark("temp > 30", () => V(xd, y1, 0.5), 'val'), mark("temp > 15", () => V(xd, y2, 0.5), 'val'),
      ...ends.map(e => mark(`"${e.n}"`, () => V(e.x, e.y, 0.5), 'val')),
      mark('true', () => V((xd + xr) / 2 + 0.2, y1 + 0.25, 0.3), 'val grey'), mark('false', () => V(xd + 0.45, (y1 + y2) / 2, 0.3), 'val grey'),
      mark('true', () => V((xd + xr) / 2 + 0.2, y2 + 0.25, 0.3), 'val grey'), mark('false', () => V(xd + 0.45, (y2 + y3) / 2, 0.3), 'val grey'),
      live(() => c.p < 0.97 ? tok.position.clone().add(V(0, 0, 0.2)) : null, () => `${c.temp}`, 'val'));
    tape(asm('condout', root, { title: "Salida", sub: "se ejecutó un DISPLAY" }), X - 3.6, X - 0.9, -2.9, () => c.p > 0.8 * 0.95 ? `${c.out}` : '');
    ups.push(s => {
      c = M.condAt(M.U(s, 'cond'));
      tok.position.copy(along(paths[c.out], M.smooth(c.q))); tok.visible = c.p < 0.97;
      ends.forEach(e => { e.m.material = e.n === c.out && c.q >= 0.98 ? red : paper; });
    });
  }

  // ---------- 3.8 iteration: n doubles three times, then until it passes 20 ----------
  {
    const X = ST.iter, S = M.ITER, k = 0.15, yb = -3.2, xb = X + 2.3;
    let st = M.play(S, 0);
    card('itercode', "El programa", "REPEAT n TIMES, y luego REPEAT UNTIL", S.lines, X - 4.2, 3.6, () => st.line);
    const g = asm('nbar', root, { title: "La variable n", sub: "su valor como una columna" });
    part(g, box(2.4, 0.12, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "Base", pos: [xb, yb - 0.06, 0] });
    const bar = part(g, unitBox, { pal: 'red', tone: 'mid', name: 'n' }); bar.userData.home = null;
    const lg = asm('limit', root, { title: "La condición de parada", sub: `n > ${M.ITER_LIMIT}` });
    setRod(rod(lg, { r: 0.04, pal: 'blue', tone: 'hi', name: `n = ${M.ITER_LIMIT}` }), V(xb - 1.3, yb + M.ITER_LIMIT * k, 0.4), V(xb + 1.3, yb + M.ITER_LIMIT * k, 0.4));
    let n = 1;
    labels.push(live(() => st.back > 0.3 ? null : V(xb, yb + n * k + 0.3, 0.4), () => `n = ${M.show(n)}`, 'val'),
      mark(`${M.ITER_LIMIT}`, () => V(xb + 1.55, yb + M.ITER_LIMIT * k, 0.4), 'val blue'),
      live(() => V(xb, yb - 0.5, 0.4), () => st.line === 6 ? `n > ${M.ITER_LIMIT}: ${st.a.vars.n > M.ITER_LIMIT}` : st.line >= 1 && st.line <= 3 ? `pasada ${S.steps.slice(0, st.k + 1).filter(x => x.line === 3).length || 1} de 3` : '', 'code'));
    tape(asm('iterout', root, { title: "Salida", sub: "n después de cada ciclo" }), X - 3.6, X + 0.4, -3.0, () => outText(st));
    ups.push(s => {
      st = M.play(S, M.T(s, 'iter'));
      const a = st.a.vars.n ?? 1, b = st.b.vars.n ?? 1, q = M.smooth((st.p - 0.2) / 0.6);
      n = st.done ? b + (1 - b) * st.back : a + (b - a) * q;
      bar.scale.set(1, n * k, 0.8); bar.position.set(xb, yb + n * k / 2, 0);
      bar.material = n > M.ITER_LIMIT ? blue : red;
    });
  }

  // ---------- 3.9 two algorithms that look alike: the same steps, two lines swapped ----------
  {
    const X = ST.dev, A = M.DEV_A, B = M.DEV_B, xa = X - 3.8, xb = X + 0.4;
    let sa = M.play(A, 0), sb = M.play(B, 0);
    const swap = i => i === 3 || i === 4 ? `<span class="c">  ◂</span>` : '';
    card('deva', "Algoritmo A", "suma 2 y luego muestra", A.lines, xa, 3.6, () => sa.line, swap);
    card('devb', "Algoritmo B", "muestra y luego suma 2", B.lines, xb, 3.6, () => sb.line, swap);
    const ma = memory(asm('xa', root, { title: "x, en A", sub: "los mismos valores pasan por x" }), A, { x: [xa + 1.1, 0.4] }, { x: xa, y: 3.6, lines: A.lines });
    const mb = memory(asm('xb', root, { title: "x, en B", sub: "los mismos valores pasan por x" }), B, { x: [xb + 1.1, 0.4] }, { x: xb, y: 3.6, lines: B.lines });
    // each output a tile dropping onto its strip
    const outs = (key, S, x0) => {
      const g = asm(key, root, { title: "Salida", sub: "tres números cada uno" });
      part(g, box(3.4, 0.14, 0.9, 0.03), { pal: 'base', tone: 'lo', name: "Salida", pos: [x0 + 1.3, -2.2, 0.2] });
      const T = S.out.map((v, i) => { const m = part(g, box(0.9, 0.7, 0.4, 0.05), { pal: 'red', tone: 'mid', name: `Salida ${v}` }); m.userData.home = null; return m; });
      labels.push(...T.map((m, i) => live(() => m.visible ? m.position.clone().add(V(0, 0, 0.25)) : null, () => S.out[i], 'val')), mark('output', () => V(x0 - 0.35, -1.85, 0.3), 'tick'));
      return st => T.forEach((m, i) => { const n = st.b.out.length, drop = n > i ? (st.a.out.length > i ? 1 : M.smooth((st.p - 0.3) / 0.5)) : 0; m.visible = drop > 0 && st.back < 0.5; m.position.set(x0 + 0.1 + i * 1.1, -1.75 + (1 - drop) * 1.6, 0.4); });
    };
    const oa = outs('outa', A, xa + 0.2), ob = outs('outb', B, xb + 0.2);
    ups.push(s => { const t = M.T(s, 'dev'); sa = M.play(A, t); sb = M.play(B, t); ma(sa); mb(sb); oa(sa); ob(sb); });
  }

  // ---------- 3.10 list procedures: INSERT, APPEND, REMOVE shift the elements ----------
  {
    const X = ST.ops, S = M.OPS, w = 1.2, gap = 0.14, x0 = X - 3.3, y = -0.9;
    let st = M.play(S, 0);
    card('opscode', "El programa", "insertar, agregar al final, quitar", S.lines, X - 3.8, 3.6, () => st.line);
    const g = asm('pets', root, { title: "La lista pets", sub: "sus elementos se desplazan para mantener los índices 1, 2, 3 …" });
    part(g, box(5 * (w + gap) + 0.3, 0.14, 1.0, 0.03), { pal: 'base', tone: 'lo', name: "Estante", pos: [x0 + 2.5 * (w + gap) - gap / 2, y - 0.45, 0.2] });
    const names = [...new Set(S.steps.flatMap(s => s.vars.pets || []))];
    const T = names.map(n => { const m = part(g, box(w, 0.75, 0.4, 0.05), { pal: 'paper', tone: 'mid', name: `"${n}"` }); m.userData.home = null; return m; });
    let len = 0;
    labels.push(...T.map((m, i) => live(() => m.visible ? m.position.clone().add(V(0, 0, 0.26)) : null, () => `"${names[i]}"`, 'val')),
      ...[0, 1, 2, 3, 4].map(i => live(() => i < len ? V(slotX(x0, w, i, gap), y - 0.85, 0.3) : null, () => `${i + 1}`, 'val grey')),
      mark('pets', () => V(x0 - 0.2, y, 0.3), 'tick'));
    tape(asm('opsout', root, { title: "Salida", sub: "lo que mostró DISPLAY" }), X - 2.6, X + 2.6, -3.4, () => outText(st));
    const at = (list, n) => list ? list.indexOf(n) : -1;
    ups.push(s => {
      st = M.play(S, M.T(s, 'ops'));
      const A = st.a.vars.pets, B = st.b.vars.pets, q = M.smooth((st.p - 0.15) / 0.55), gone = st.back;
      len = gone > 0.3 ? 0 : (q > 0.5 ? B : A)?.length || 0;
      T.forEach((m, i) => {
        const n = names[i], ia = at(A, n), ib = at(B, n), lit = (st.line === 1 && n === 'bird') || (st.line === 2 && n === 'frog') || (st.line === 3 && n === 'cat') || (st.line === 5 && ib === 0);
        m.material = lit ? red : paper;
        if (ia < 0 && ib < 0) { m.visible = false; return; }
        m.visible = gone < 0.5;
        const pa = ia >= 0 ? V(slotX(x0, w, ia, gap), y, 0.2) : V(slotX(x0, w, ib, gap), y + 1.6, 0.2);   // arriving: drops in from above
        const pb = ib >= 0 ? V(slotX(x0, w, ib, gap), y, 0.2) : V(slotX(x0, w, ia, gap), y + 1.6, 0.2);   // leaving: lifts away
        m.position.lerpVectors(pa, pb, q);
        if (ia < 0 && q < 0.02) m.visible = false;
        if (ib < 0 && q > 0.98) m.visible = false;
      });
    });
  }

  // ---------- 3.10 a traversal: FOR EACH visits every element; max keeps the largest ----------
  {
    const X = ST.max, S = M.MAX, w = 1.0, x0 = X - 2.9, y = -1.6, nums = S.vars.nums;
    let st = M.play(S, 0);
    const cx = { x: X - 4.3, y: 3.6, lines: S.lines };
    card('maxcode', "El programa", "un recorrido completo", S.lines, cx.x, cx.y, () => st.line);
    const g = asm('nums', root, { title: "La lista nums", sub: "visitada del primer elemento al último" });
    const sl = slots(g, nums.length, x0, y, w, 'nums');
    labels.push(...sl.map((m, i) => live(() => st.back > 0.3 || !st.b.vars.nums ? null : V(m.position.x, y, 0.45), () => `${nums[i]}`, 'val')), mark('nums', () => V(x0 - 0.2, y, 0.3), 'tick'));
    const mem = memory(asm('maxcells', root, { title: "n y max", sub: "n: este elemento; max: el más grande hasta el momento" }), S, { n: [X + 1.0, 2.4], max: [X + 2.6, 2.4] }, cx);
    const pg = asm('pointer', root, { title: "Este elemento", sub: "FOR EACH n IN nums" });
    const ptr = arrow(pg, 'red', { r: 0.045, head: 0.26, headR: 0.13, name: "Este elemento" });
    tape(asm('maxout', root, { title: "Salida", sub: "el valor más grande" }), X - 2.4, X + 2.6, -3.6, () => outText(st));
    let px = x0;
    ups.push(s => {
      st = M.play(S, M.T(s, 'max'));
      mem(st);
      const ia = nums.indexOf(st.a.vars.n), ib = nums.indexOf(st.b.vars.n), i0 = ia < 0 ? ib : ia, i1 = ib < 0 ? i0 : ib;
      px = i0 < 0 || st.done ? null : slotX(x0, w, i0) + (slotX(x0, w, i1) - slotX(x0, w, i0)) * M.smooth(st.p);
      ptr.visible = px !== null;
      if (px !== null) setArrow(ptr, V(px, y + 1.4, 0.4), V(0, -0.85, 0));
      sl.forEach((m, i) => { m.material = i === i1 && !st.done && (st.line === 4 || st.line === 2) ? red : nums[i] === (st.p < 0.62 ? st.a : st.b).vars.max && st.back < 0.3 ? blue : paper; });
    });
  }

  // ---------- 3.11 binary search: look at the middle, discard half ----------
  {
    const X = ST.bin, L = M.SORTED, n = L.length, w = 0.5, gap = 0.06, x0 = X - n * (w + gap) / 2, y = 0;
    let b = M.binAt(0);
    const g = asm('sorted', root, { title: "Una lista ordenada", sub: `${n} elementos, del más pequeño al más grande` });
    const sl = slots(g, n, x0, y, w, 'list', gap, false);
    sl.forEach(m => { m.userData.home = null; });
    const gm = asm('middle', root, { title: "El elemento del medio", sub: "comparado con el objetivo" });
    const ptr = arrow(gm, 'red', { r: 0.04, head: 0.24, headR: 0.12, name: "El elemento del medio" });
    const ga = asm('inplay', root, { title: "Todavía en juego", sub: "la mitad que todavía puede contener el objetivo" });
    const br = rod(ga, { r: 0.05, pal: 'blue', tone: 'hi', name: "Todavía en juego" });
    const ghost = shadeMat('paper', { opacity: 0.3 });
    labels.push(...sl.map((m, i) => live(() => m.position.clone().add(V(0, 0, 0.3)), () => `${L[i]}`, 'val')),
      ...sl.map((m, i) => mark(`${i + 1}`, () => V(slotX(x0, w, i, gap), y - 1.0, 0.3), 'val grey')),
      mark(`target: ${M.TARGET}`, () => V(X, y + 2.4, 0.3), "val en rojo"),
      live(() => V(X, y + 1.9, 0.3), () => b.back > 0.3 ? '' : `comprobación ${b.k + 1}: ${b.v} ${b.v === M.TARGET ? '= ' + M.TARGET + ", encontrado" : b.v < M.TARGET ? '< ' + M.TARGET + ", se queda la mitad derecha" : '> ' + M.TARGET + ", se queda la mitad izquierda"}`, 'code'));
    ups.push(s => {
      b = M.binAt(M.U(s, 'bin'));
      const nx = M.BIN[b.k + 1], lo = b.k + 1 < M.BIN.length ? nx.lo : b.lo, hi = b.k + 1 < M.BIN.length ? nx.hi : b.hi;
      sl.forEach((m, i) => {
        const j = i + 1, live0 = j >= b.lo && j <= b.hi, out1 = !(j >= lo && j <= hi) && !b.found;
        const drop = b.back > 0 ? 1 - b.back : !live0 ? 1 : out1 ? b.cut : 0;
        m.position.set(slotX(x0, w, i, gap), y - 0.5 * (b.back > 0 ? (live0 ? 0 : 1 - b.back) : drop), 0.18 + (j === b.mid && b.back === 0 ? 0.3 * M.smooth(b.p * 4) : 0));
        m.material = j === b.mid && b.back === 0 ? red : (b.back > 0 ? b.back < 0.5 && !live0 : drop > 0.5) ? ghost : paper;
      });
      ptr.visible = b.back === 0; setArrow(ptr, V(slotX(x0, w, b.mid - 1, gap), y + 1.4, 0.5), V(0, -0.8, 0));
      const lo1 = b.lo + (lo - b.lo) * b.cut, hi1 = b.hi + (hi - b.hi) * b.cut;
      setRod(br, V(slotX(x0, w, lo1 - 1, gap) - w / 2, y - 0.6, 0.3), V(slotX(x0, w, hi1 - 1, gap) + w / 2, y - 0.6, 0.3)); br.visible = b.back < 0.5;
    });
  }

  // ---------- 3.12 calling a procedure: arguments into parameters, a value back ----------
  {
    const X = ST.call, S = M.CALL, cx = { x: X - 4.2, y: 3.6, lines: S.lines }, fx = X - 0.3, fy = 0;
    let st = M.play(S, 0);
    card('callcode', "El programa", "un procedimiento, llamado dos veces", S.lines, cx.x, cx.y, () => st.line);
    const pf = asm('procbox', root, { title: "Dentro de rectArea", sub: "sus parámetros y su propia variable" });
    const frame = part(pf, box(3.9, 2.6, 0.1, 0.03), { pal: 'board', tone: 'lo', name: "rectArea", pos: [fx + 1.9, fy + 0.5, 0] }); frame.userData.home = null;
    const mem = memory(pf, S, { w: [fx + 0.6, fy + 0.3], h: [fx + 1.8, fy + 0.3], result: [fx + 3.1, fy + 0.3], a: [X - 3.2, -2.1], b: [X - 1.6, -2.1] }, cx, { w: { w: 1.0 }, h: { w: 1.0 }, result: { w: 1.1 }, a: { w: 1.1 }, b: { w: 1.1 } });
    labels.push(mark('rectArea', () => V(fx + 0.1, fy + 1.5, 0.2), 'board'));
    tape(asm('callout', root, { title: "Salida", sub: "a + b" }), X - 3.0, X + 0.4, -3.6, () => outText(st));
    ups.push(s => { st = M.play(S, M.T(s, 'call')); mem(st); frame.position.z = (st.a.depth > 0 ? 0.25 : 0); frame.material = st.a.depth > 0 ? base : paper; });
  }

  // ---------- 3.13 a procedure with a parameter, reused: moveN(n) moves the robot n squares ----------
  {
    const X = ST.proc, S = M.MOVEN, R = M.ROBOT2, s = 0.72;
    let st = M.play(S, 0);
    card('proccode', "El programa", "un procedimiento, dos llamadas", S.lines, X - 4.4, 3.6, () => st.line);
    const up = robotBoard(asm('grid2', root, { title: "La cuadrícula", sub: "cuadros bloqueados en gris" }), asm('robot2', root, { title: "El robot", sub: "movido por moveN" }), R, S, X - 0.3, -3.8, s);
    labels.push(live(() => V(X - 3.6, -1.0, 0.2), () => st.a.depth > 0 && st.a.vars.n !== undefined ? `n = ${st.a.vars.n}` : '', "val en rojo"));
    ups.push(s => { st = M.play(S, M.T(s, 'proc')); up(st); });
  }

  // ---------- 3.14 a library: procedures known by their documentation, their code out of sight ----------
  {
    const X = ST.lib, S = M.LIB, P = M.LIB_PROG, w = 1.0, x0 = X - 2.2;
    let st = M.play(S, 0), inside = -1;
    card('libcode', "El programa", "tres líneas, usando una biblioteca", P, X - 3.8, 3.7, () => st.line < P.length ? st.line : P.findIndex(l => l.includes(['average', 'maximum'][inside])));
    const g = asm('temps', root, { title: "La lista temps", sub: "pasada a cada procedimiento" });
    const sl = slots(g, 4, x0, 1.9, w, 'temps');
    labels.push(...sl.map((m, i) => live(() => st.back > 0.3 || !st.b.vars.temps ? null : V(m.position.x, 1.9, 0.45), () => `${S.vars.temps[i]}`, 'val')), mark('temps', () => V(x0 - 0.2, 1.9, 0.3), 'tick'));
    const lg = asm('shelf', root, { title: "La biblioteca", sub: "usada mediante su API: nombres, entradas, lo que regresa" });
    part(lg, box(8.0, 0.16, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "Estante", pos: [X, -2.7, 0] });
    const books = M.API.map((a, i) => { const m = part(lg, box(2.2, 1.5, 0.6, 0.05), { pal: 'paper', tone: 'mid', name: a.name }); m.userData.home = null; return m; });
    const bx = i => X - 2.45 + i * 2.45;
    labels.push(...M.API.map((a, i) => live(() => books[i].position.clone().add(V(-0.95, 0.35, 0.35)), () => i === inside ? `<span class="now">${a.name}</span>` : a.name, 'code')),
      ...M.API.map((a, i) => live(() => books[i].position.clone().add(V(0, -0.25, 0.35)), () => a.doc.replace(' in list', '<br>in list'), 'mark')),
      live(() => inside >= 0 ? books[inside].position.clone().add(V(0, 1.05, 0.4)) : null, () => { const v = st.a.vars; return inside === 0 ? `dentro: total = ${v.total ?? ''}` : `dentro: best = ${v.best ?? ''}`; }, 'val grey'));
    tape(asm('libout', root, { title: "Salida", sub: "lo que regresó, mostrado" }), X - 2.4, X + 2.6, 0.5, () => outText(st));
    ups.push(s => {
      st = M.play(S, M.T(s, 'lib')); inside = st.done ? -1 : M.libIn(st.a);
      books.forEach((m, i) => { const on = i === inside; m.position.set(bx(i), -1.85 + (on ? 0.35 : 0), on ? 0.6 : 0); });
    });
  }

  // ---------- 3.15–3.16 random values: RANDOM(1, 6), rolled and counted ----------
  {
    const X = ST.dice, S = M.DICE, B = graphBoard(root, { at: [X - 3.4 - 0.5 * 1.0, -3.3, 0], x: [0.5, 6.5], y: [0, 16], unit: [1.0, 0.24], grid: [0, 2], ticks: [1, 4] });
    let st = M.play(S, 0);
    card('dicecode', "El programa", `${M.ROLLS} tiradas, cada una contada`, S.lines, X - 4.2, 3.6, () => st.line);
    const dg = asm('die', root, { title: 'RANDOM(1, 6)', sub: "cada número del 1 al 6 con la misma probabilidad" });
    const die = part(dg, box(1.0, 1.0, 1.0, 0.12), { pal: 'paper', tone: 'hi', name: "La tirada" }); die.userData.home = null;
    const hg = asm('counts', root, { title: "La lista counts", sub: "cuántas veces salió cada número" });
    const bars = Array.from({ length: 6 }, (_, i) => { const m = part(hg, unitBox, { pal: 'blue', tone: 'mid', name: `counts[${i + 1}]` }); m.userData.home = null; return m; });
    const eg = asm('expect', root, { title: "El conteo esperado", sub: `${M.ROLLS} ÷ 6 cada uno, a la larga` });
    setRod(rod(eg, { r: 0.025, pal: 'ink', tone: 'mid', name: "Esperado" }), B.P(0.5, M.ROLLS / 6, 0.5), B.P(6.5, M.ROLLS / 6, 0.5));
    let roll = 0, counts = [0, 0, 0, 0, 0, 0], rolls = 0;
    labels.push(...[1, 2, 3, 4, 5, 6].map(k => mark(`${k}`, () => B.P(k, 0).add(V(0, -0.3, 0)), 'val grey')),
      ...[4, 8, 12, 16].map(v => mark(`${v}`, () => B.P(0.5, v).add(V(-0.12, 0, 0)), 'tick')),
      ...bars.map((m, i) => live(() => counts[i] ? B.P(i + 1, counts[i]).add(V(0, 0.25, 0.4)) : null, () => `${counts[i]}`, 'val')),
      live(() => roll ? die.position.clone().add(V(0, 0, 0.55)) : null, () => `${roll}`, "val en rojo"),
      live(() => V(X + 1.9, 1.3, 0.2), () => `tirada ${rolls} de ${M.ROLLS}`, 'code'), mark(`${M.ROLLS} ÷ 6`, () => B.P(6.5, M.ROLLS / 6).add(V(0.55, 0, 0.5)), 'val grey'));
    ups.push(s => {
      st = M.play(S, M.T(s, 'dice'));
      const v = (st.p < 0.5 ? st.a : st.b).vars, gone = st.back;
      counts = (v.counts || [0, 0, 0, 0, 0, 0]).map(c => Math.round(c * (1 - gone)));
      roll = gone > 0.3 ? 0 : v.roll || 0; rolls = gone > 0.3 ? 0 : S.steps.slice(0, st.k + 1).filter(x => x.line === 3).length;
      const hop = st.line === 3 ? Math.sin(Math.PI * st.p) : 0;
      die.position.set(X + 2.7, 2.3 + hop * 0.5, 0.5); die.rotation.set(hop * 1.2, hop * 0.8, 0);
      bars.forEach((m, i) => { const h = Math.max(counts[i], 0.02); m.scale.set(0.8, h * B.uy, 0.5); m.position.copy(B.P(i + 1, h / 2, 0.25)); m.material = i + 1 === roll && st.line === 4 ? red : blue; });
    });
  }

  // ---------- 3.17 efficiency: steps against the size of the input ----------
  {
    const X = ST.eff, NM = M.NMAX, top = M.GROW[2].f(NM) + 6;
    const B = graphBoard(root, { at: [X - 3.6, -3.2, 0], x: [0, NM], y: [0, top], unit: [0.85, 6.2 / top], grid: [1, 32], ticks: [1, 64] });
    const pal = ['blue', 'blue', 'red'];
    const gs = M.GROW.map((G, i) => asm(`grow${i}`, root, { title: `${G.name}: ${G.tex.replace(/<[^>]+>/g, '')} pasos`, sub: G.ok ? "polinomial: tiempo razonable" : "exponencial: tiempo no razonable" }));
    const cs = M.GROW.map((G, i) => liveCurve(B, gs[i], { pal: pal[i], r: 0.045, name: G.name }));
    const ds = M.GROW.map((G, i) => { const d = dot(gs[i], { r: 0.13, pal: pal[i], name: `${G.name}, con esta n` }); d.userData.home = null; return d; });
    let n = 1;
    labels.push(...B.tickLabels({ xName: '', yName: 'steps', skipY: [] }), mark("tamaño de la entrada, <i>n</i>", () => B.P(NM / 2, 0).add(V(0, -0.65, 0)), 'axis'),
      ...M.GROW.map((G, i) => live(() => B.P(n, Math.min(G.f(n), top)).add(V(0.15, 0.3 + (i === 0 ? -0.05 : 0), 0.2)), () => `${G.tex} = ${Math.round(G.f(Math.round(n)))}`, `vec ${pal[i]}`)));
    ups.push(s => {
      n = M.effN(M.U(s, 'eff'));
      M.GROW.forEach((G, i) => { cs[i].set(x => G.f(Math.max(1, Math.min(x, n))), 1, Math.max(1.0001, n)); ds[i].position.copy(B.P(n, Math.min(G.f(n), top), 0.1)); });
    });
  }

  // ---------- 3.18 the halting problem: a decider, the programs it reads, and the one it cannot ----------
  {
    const X = ST.halt, bx = X + 1.4, y = -0.2;
    let h = M.haltAt(0);
    const dg = asm('decider', root, { title: "Un supuesto decisor de la parada", sub: "lee un programa y su entrada; responde: ¿termina?" });
    part(dg, box(3.0, 2.6, 1.6, 0.08), { pal: 'paper', tone: 'mid', name: "Decisor", pos: [bx, y, 0] });
    const lamps = [0, 1].map(i => part(dg, new THREE.SphereGeometry(0.3, 28, 18), { pal: 'paper', tone: 'mid', name: i ? "Respuesta: se ejecuta para siempre" : "Respuesta: termina", pos: [bx - 0.7 + i * 1.4, y + 1.55, 0.2] }));
    const belt = asm('belt', root, { title: "Programas por juzgar", sub: "cada uno es una instancia del problema" });
    part(belt, box(4.4, 0.16, 1.4, 0.03), { pal: 'base', tone: 'lo', name: "Banda transportadora", pos: [X - 2.0, y - 1.2, 0] });
    const crd = part(belt, box(2.8, 0.9, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: "Un programa" }); crd.userData.home = null;
    labels.push(mark('halts?', () => V(bx, y, 0.85), 'board'), mark('halts', () => V(bx - 0.7, y + 2.1, 0.2), 'val grey'), mark("se ejecuta para siempre", () => V(bx + 0.7, y + 2.1, 0.2), 'val grey'),
      live(() => crd.visible ? crd.position.clone().add(V(-1.25, 0, 0.1)) : null, () => h.name, 'code'),
      live(() => h.halts === null && h.p > 0.45 && h.back < 0.3 ? V(bx, y + 2.9, 0.2) : null, () => '?', 'qmark'),
      live(() => h.halts === null && h.p > 0.45 && h.back < 0.3 ? V(bx, y - 2.1, 0.2) : null, () => (Math.floor(h.p * 12) % 2 ? "responde que termina → se queda en ciclo para siempre" : "responde que se cicla → termina"), "val en rojo"));
    ups.push(s => {
      h = M.haltAt(M.U(s, 'halt'));
      const q = M.smooth(h.p / 0.4);
      crd.visible = h.back < 0.5;
      crd.position.set(X - 2.8 + (bx - 1.75 - (X - 2.8)) * q, y - 0.65, 0.3);   // stops with its name clear of the decider
      // the answer: a known instance gets one lamp; the contrary program flips them back and forth
      const flip = Math.floor(h.p * 12) % 2, on = h.p < 0.45 || h.back > 0.3 ? -1 : h.halts === null ? flip : h.halts ? 0 : 1;
      lamps.forEach((m, i) => { m.material = on === i ? (h.halts === null ? red : blue) : paper; });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
