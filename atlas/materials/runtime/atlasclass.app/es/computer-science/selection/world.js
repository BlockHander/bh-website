// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Code stands on the
// figure one label per line (cs.js), the line running lit red; memory cells are paper boxes holding their values;
// flowcharts are paper boxes and diamonds joined by ink rods, with a red token for the point of execution.
// Color code: red is what the page is about (the token, the line running, a true result, the value just changed, the
// digit or letter being worked on); blue the second quantity (the loop variable, the window, the other operand, the
// totals). False and never-evaluated parts go grey or ghost.
// Every scene steps through its program's trace (model.js) on its own loop (RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { codeLabels, esc } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { flow: 0, rel: 40, ife: 80, ladder: 120, nest: 160, logic: 200, short: 240, dem: 280, refs: 320, while: 360, err: 400, for: 440, dig: 480, str: 520, grid: 560, rt: 600 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const tf = b => b ? 'true' : 'false';
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const UP = V(0, 1, 0);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const MAT = { paper: shadeMat('paper'), base: shadeMat('base'), red: shadeMat('red'), blue: shadeMat('blue'), dark: shadeMat('dark'), ghost: shadeMat('paper', { opacity: 0.3 }), glass: shadeMat('blue', { opacity: 0.28 }), redglass: shadeMat('red', { opacity: 0.35 }) };
  const paint = (m, k) => { if (m.material !== MAT[k]) m.material = MAT[k]; };

  // a paper slab: a flowchart box, a memory cell, a tile
  const slab = (parent, w, h, x, y, name, { pal = 'paper', d = 0.3, tone = 'mid', z = 0 } = {}) => part(parent, box(w, h, d, 0.05), { pal, tone, name, pos: [x, y, z] });
  // a decision diamond with half-width hw and half-height hh (a square turned 45°, stretched)
  function diamond(parent, x, y, hw, hh, name) {
    const g = new THREE.Group(); g.position.set(x, y, 0); g.scale.set(hw / hh, 1, 1); parent.add(g);
    const s = hh * Math.SQRT2;
    return part(g, box(s, s, 0.3, 0.03), { pal: 'paper', tone: 'mid', name, rot: [0, 0, Math.PI / 4] });
  }
  // an ink path through points, with an arrowhead at its end
  const cone = new THREE.ConeGeometry(0.1, 0.24, 18);
  function edge(parent, pts, { head = true, pal = 'ink', name = "Flujo de control" } = {}) {
    const P = pts.map(p => V(p[0], p[1], 0));
    for (let i = 0; i + 1 < P.length; i++) setRod(rod(parent, { r: 0.022, pal, tone: 'mid', name }), P[i], P[i + 1]);
    if (head) {
      const a = P[P.length - 2], b = P[P.length - 1], d = b.clone().sub(a).normalize();
      const c = part(parent, cone, { pal, tone: 'mid', name, pos: b.clone().addScaledVector(d, -0.12).toArray() });
      c.quaternion.setFromUnitVectors(UP, d);
    }
  }
  // a point along a polyline, t from 0 to 1 by length
  function along(pts, t, out) {
    const L = []; let tot = 0;
    for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; }
    let d = t * tot;
    for (let i = 0; i < L.length; i++) {
      if (d <= L[i] || i === L.length - 1) { const f = L[i] ? Math.min(d / L[i], 1) : 0; return out.set(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, 0.3); }
      d -= L[i];
    }
    return out;
  }
  // where the token waits at a node: on its top edge, clear of the text (half-heights by node name)
  const rest = (N, hh) => k => [N[k][0], N[k][1] + (hh[k] ?? 0.31) + 0.12];
  // the token: the point of execution
  const sphere = new THREE.SphereGeometry(0.17, 24, 16);
  const token = (parent, name = "Punto de ejecución") => { const m = part(parent, sphere, { pal: 'red', tone: 'hi', name }); m.userData.home = null; return m; };
  // a memory cell: the name above it, the value inside (red while it is the value just written)
  function cell(parent, x, y, name, val, { w = 1.1, h = 0.72, hot = () => false, label = true } = {}) {
    const m = slab(parent, w, h, x, y, `Variable ${name}`);
    if (label) labels.push(mark(esc(name), () => V(x, y + h / 2 + 0.28, 0.2), 'val grey'));
    labels.push(live(() => !hot() ? V(x, y, 0.25) : null, () => val(), 'val'), live(() => hot() ? V(x, y, 0.25) : null, () => val(), "val en rojo"));
    return m;
  }
  // a block sized every frame
  const blockOf = (parent, pal, name) => { const m = part(parent, unitBox, { pal, tone: 'mid', name }); m.userData.home = null; return m; };
  // a console: printed lines, top-left aligned
  function console_(parent, x, y, w, h, lines, name = "Salida") {
    slab(parent, w, h, x, y, name, { pal: 'base', d: 0.16 });
    labels.push(mark('output', () => V(x - w / 2, y + h / 2 + 0.24, 0.1), 'val grey'));
    for (let i = 0; i < 4; i++) labels.push(live(() => lines()[i] !== undefined ? V(x - w / 2 + 0.22, y + h / 2 - 0.3 - i * 0.36, 0.2) : null, () => esc(lines()[i] || ''), 'code'));
  }

  // ---------- opener and 2.1: a flowchart and its code, one token running both ----------
  {
    const x0 = ST.flow, cx = x0 - 3.6, T = M.FLOW_T;
    const N = { init: [cx, 3.7], test: [cx, 2.35], even: [cx, 0.85], half: [cx - 1.25, -0.6], triple: [cx + 1.3, -0.6], count: [cx, -2.0], print: [cx, -3.4] };
    const ch = asm('chart', root, { title: "El diagrama de flujo", sub: "secuencia, selección y repetición" });
    slab(ch, 2.8, 0.62, ...N.init, "Inicio: n = 5, steps = 0");
    diamond(ch, ...N.test, 1.0, 0.55, "Condición del ciclo n != 1");
    diamond(ch, ...N.even, 1.15, 0.55, "Selección: ¿n es par?");
    slab(ch, 1.9, 0.62, ...N.half, "n = n / 2");
    slab(ch, 2.3, 0.62, ...N.triple, "n = 3 * n + 1");
    slab(ch, 1.7, 0.62, ...N.count, 'steps++');
    slab(ch, 2.6, 0.62, ...N.print, "Imprimir steps");
    const xl = x0 - 6.3, xr = x0 - 0.5, hx = N.half[0], tx = N.triple[0];
    const EDGE = {
      'init>test': [[cx, 3.39], [cx, 2.9]],
      'test>even': [[cx, 1.8], [cx, 1.4]],
      'even>half': [[cx - 1.15, 0.85], [hx, 0.85], [hx, -0.29]],
      'even>triple': [[cx + 1.15, 0.85], [tx, 0.85], [tx, -0.29]],
      'half>count': [[hx, -0.91], [hx, -1.4], [cx, -1.4], [cx, -1.69]],
      'triple>count': [[tx, -0.91], [tx, -1.4], [cx, -1.4], [cx, -1.69]],
      'count>test': [[cx - 0.85, -2.0], [xl, -2.0], [xl, 2.35], [cx - 1.0, 2.35]],
      'test>print': [[cx + 1.0, 2.35], [xr, 2.35], [xr, -3.4], [cx + 1.3, -3.4]],
    };
    for (const [k, pts] of Object.entries(EDGE)) edge(ch, pts, { head: k !== 'triple>count', name: k === 'count>test' ? "De regreso a la condición del ciclo" : "Flujo de control" });
    const tk = asm('token', root, { title: "El punto de ejecución", sub: "una instrucción a la vez" });
    const tok = token(tk);
    const mem = asm('flowmem', root, { title: "Memoria", sub: "las variables n y steps" });
    let cur = T[0], st = { k: 0, p: 0 }, words = 0;
    const R = rest(N, { test: 0.55, even: 0.55 });
    const cxm = x0 + 1.3;
    cell(mem, cxm, -3.3, 'n', () => cur.n ?? '', { hot: () => cur.node === 'half' || cur.node === 'triple' || cur.ln === 0 });
    cell(mem, cxm + 1.6, -3.3, 'steps', () => cur.steps ?? '', { hot: () => cur.node === 'count' || cur.ln === 1 });
    console_(mem, cxm + 3.4, -3.3, 1.3, 0.72, () => cur.out ? [cur.out] : []);
    labels.push(...codeLabels(M.FLOW_CODE, [x0 + 0.6, 3.7], { now: () => cur.ln }));
    const nodeText = { init: "n = 5; steps = 0", test: "n != 1", even: "n % 2 == 0", half: "n = n / 2", triple: "n = 3 * n + 1", count: 'steps++', print: "imprimir steps" };
    for (const k of Object.keys(N)) {
      const at = () => V(N[k][0], N[k][1], 0.3), on = () => cur.node === k;
      labels.push(live(() => on() ? null : at(), () => words > 0.5 ? M.FLOW_WORDS[k] : esc(nodeText[k]), 'val'), live(() => on() ? at() : null, () => words > 0.5 ? M.FLOW_WORDS[k] : esc(nodeText[k]), "val en rojo"));
    }
    labels.push(mark('true', () => V(cx + 0.38, 1.6, 0.2), 'val grey'), mark('true', () => V(hx - 0.35, 0.3, 0.2), 'val grey'), mark('false', () => V(tx + 0.45, 0.3, 0.2), 'val grey'),
      mark('false', () => V(cx + 1.6, 2.62, 0.2), 'val grey'),
      live(() => cur.cond !== undefined ? V(N[cur.node][0] - 1.75, N[cur.node][1] + 0.45, 0.3) : null, () => tf(cur.cond), "vec red"));
    const tmp = V();
    ups.push((s, look) => {
      words = look.words || 0;
      st = M.stepAt(T.length, M.U(s, 'flow'));
      const k = st.k, move = k > 0 && st.p < 0.45;
      cur = move ? T[k - 1] : T[k];
      if (move) {
        const a = T[k - 1].node, b = T[k].node, pts = [R(a), ...(EDGE[`${a}>${b}`] || []), R(b)];
        along(pts, M.smooth(st.p / 0.45), tmp); tok.position.copy(tmp);
      } else tok.position.set(...R(cur.node), 0.3);
      if (move && st.p > 0.3) cur = T[k];
      tok.visible = !(st.done && M.U(s, 'flow') > 0.97);
    });
  }

  // ---------- 2.2 relational operators: a against b, six results ----------
  {
    const x0 = ST.rel, R = M.REL;
    const cl = asm('relcells', root, { title: "Dos variables int", sub: `a vale ${R.a}; b cambia` });
    let at = M.relAt(0);
    cell(cl, x0 - 1.6, 3.5, 'a', () => R.a);
    cell(cl, x0 + 0.6, 3.5, 'b', () => at.b, { hot: () => at.drop < 1 });
    const rs = asm('relres', root, { title: "Resultados booleanos", sub: "cada comparación es true o false" });
    const blocks = M.REL_OPS.map(([op], i) => slab(rs, 1.5, 0.56, x0 + 1.4, 2.0 - i * 0.8, `a ${op} b`));
    M.REL_OPS.forEach(([op, f], i) => {
      const y = 2.0 - i * 0.8, on = () => i < at.shown;
      labels.push(mark(esc(`a ${op} b`), V(x0 - 1.9, y, 0.1), 'code'),
        live(() => on() ? V(x0 + 1.4, y, 0.25) : null, () => tf(f(R.a, at.b)), 'val'));
    });
    // a number line: where a and b sit
    const nl = asm('numline', root, { title: "La recta numérica", sub: "a en rojo, b en azul" });
    const u = 0.72, nx = v => x0 - 3.6 + v * u, ny = -3.9;
    setRod(rod(nl, { r: 0.025, pal: 'ink', tone: 'mid', name: "Recta numérica" }), V(nx(0), ny, 0), V(nx(10), ny, 0));
    for (let v = 0; v <= 10; v++) { setRod(rod(nl, { r: 0.012, pal: 'ink', tone: 'lo', name: "Marca" }), V(nx(v), ny - 0.1, 0), V(nx(v), ny + 0.1, 0)); labels.push(mark(String(v), V(nx(v), ny - 0.38, 0), 'tick')); }
    const ma = blockOf(nl, 'red', "a en la recta"), mb = blockOf(nl, 'blue', "b en la recta");
    ma.scale.set(0.34, 0.5, 0.34); ma.position.set(nx(R.a), ny + 0.4, 0); mb.scale.set(0.34, 0.5, 0.34);
    let bx = R.bs[0];
    labels.push(mark('a', () => V(nx(R.a), ny + 0.95, 0.2), "vec red"), live(() => V(nx(bx), ny + (Math.abs(bx - R.a) < 0.3 ? 1.45 : 0.95), 0.2), () => 'b', "vec blue"));
    ups.push(s => {
      at = M.relAt(M.U(s, 'rel'));
      const prev = R.bs[(at.j + R.bs.length - 1) % R.bs.length];
      bx = prev + (at.b - prev) * M.smooth(at.drop);
      mb.position.set(nx(bx), ny + 0.4 + (Math.abs(bx - R.a) < 0.3 ? 0.52 : 0), 0);
      blocks.forEach((m, i) => { const f = M.REL_OPS[i][1]; paint(m, i < at.shown ? (f(R.a, at.b) ? 'red' : 'base') : 'ghost'); });
    });
  }

  // ---------- 2.3 if-else: the token takes one lane or the other ----------
  {
    const x0 = ST.ife, fx = x0 + 2.6;
    const N = { start: [fx, 3.9], test: [fx, 2.5], yes: [fx - 1.55, 0.7], no: [fx + 1.55, 0.7], done: [fx, -1.0] };
    const fk = asm('ifefork', root, { title: "La bifurcación", sub: "se ejecuta un carril, el otro se salta" });
    diamond(fk, ...N.test, 1.25, 0.55, "Condición temp >= 30");
    const yes = slab(fk, 2.4, 0.62, ...N.yes, "cuerpo del if: imprimir hot"), no = slab(fk, 2.4, 0.62, ...N.no, "cuerpo del else: imprimir mild");
    slab(fk, 2.6, 0.62, ...N.done, "Después del if-else: imprimir done");
    const EDGE = {
      'start>test': [[fx, 3.6], [fx, 3.05]],
      'test>yes': [[fx - 1.25, 2.5], [N.yes[0], 2.5], [N.yes[0], 1.01]],
      'test>no': [[fx + 1.25, 2.5], [N.no[0], 2.5], [N.no[0], 1.01]],
      'yes>done': [[N.yes[0], 0.39], [N.yes[0], -0.4], [fx, -0.4], [fx, -0.69]],
      'no>done': [[N.no[0], 0.39], [N.no[0], -0.4], [fx, -0.4], [fx, -0.69]],
    };
    for (const pts of Object.values(EDGE)) edge(fk, pts);
    const tok = token(fk), Rs = rest(N, { test: 0.55, start: -0.3 });
    let c = M.casesAt(M.IFE_T, 0), cur = M.IFE_T[0][0], temp = M.IFE.temps[0];
    const mem = asm('ifemem', root, { title: "temp, y la salida", sub: "dos ejecuciones: un día caluroso y uno templado" });
    cell(mem, x0 - 4.4, 3.6, 'temp', () => temp, { hot: () => c.k === 0 && c.p < 0.3 });
    console_(mem, fx, -2.9, 2.6, 1.0, () => cur.out);
    labels.push(...codeLabels(M.IFE_CODE, [x0 - 5.6, 2.3], { now: () => cur.ln }),
      mark(esc(`temp >= ${M.IFE.cut}`), () => V(...N.test, 0.3), 'val'), mark('println("hot")', () => V(...N.yes, 0.3), 'val'), mark('println("mild")', () => V(...N.no, 0.3), 'val'), mark('println("done")', () => V(...N.done, 0.3), 'val'),
      mark('true', () => V(N.yes[0] + 0.3, 2.78, 0.2), 'val grey'), mark('false', () => V(N.no[0] - 0.35, 2.78, 0.2), 'val grey'),
      live(() => cur.cond !== undefined ? V(fx + 0.8, 3.6, 0.3) : null, () => tf(cur.cond), "vec red"));
    const tmp = V();
    ups.push(s => {
      const u = M.U(s, 'ife');
      c = M.casesAt(M.IFE_T, u, 0.25); const T = M.IFE_T[c.j]; temp = M.IFE.temps[c.j];
      const move = c.p < 0.45, k = c.k;
      cur = T[k];
      const a = k === 0 ? 'start' : T[k - 1].node, b = T[k].node;
      if (move) { along([Rs(a), ...(EDGE[`${a}>${b}`] || []), Rs(b)], M.smooth(c.p / 0.45), tmp); tok.position.copy(tmp); if (c.p < 0.3) cur = k ? T[k - 1] : { ln: -1, out: [] }; }
      else tok.position.set(...Rs(b), 0.3);
      const taken = T[1].node, past = k >= 1;
      paint(yes, past && taken === 'no' ? 'ghost' : 'paper'); paint(no, past && taken === 'yes' ? 'ghost' : 'paper');
    });
  }

  // ---------- 2.4 multiway selection: a ladder of gates, the first true one catches the score ----------
  {
    const x0 = ST.ladder, gx = x0 + 1.0, bx = x0 + 3.9, L = M.LADDER;
    const gy = g => 2.5 - g * 1.6;
    const gt = asm('gates', root, { title: "Las compuertas", sub: "se prueban de arriba abajo; gana la primera verdadera" });
    const gates = [0, 1, 2].map(g => diamond(gt, gx, gy(g), 1.3, 0.5, `Compuerta: score >= ${L.cuts[g]}`));
    const elseG = slab(gt, 1.6, 0.6, gx, gy(3), "else: sin condición");
    // the chute the score falls down, beside the gates; it stops at the first gate whose condition is true
    const cx = gx - 1.75;
    setRod(rod(gt, { r: 0.022, pal: 'ink', tone: 'mid', name: "La cadena" }), V(cx, gy(0) + 1.1, 0), V(cx, gy(3), 0));
    for (let g = 0; g < 4; g++) setRod(rod(gt, { r: 0.016, pal: 'ink', tone: 'lo', name: "La cadena" }), V(cx, gy(g), 0), V(gx - (g < 3 ? 1.3 : 0.8), gy(g), 0));
    const bn = asm('bins', root, { title: "Las ramas", sub: "nota A, B, C, o el else: F" });
    const bins = [0, 1, 2, 3].map(g => slab(bn, 1.0, 0.8, bx, gy(g), `grade = "${L.grades[g]}"`));
    for (let g = 0; g < 4; g++) edge(bn, [[gx + (g < 3 ? 1.3 : 0.8), gy(g)], [bx - 0.5, gy(g)]]);
    const tok = token(gt, "La calificación, cayendo en cascada");
    let c = M.casesAt(M.LADDER_T, 0), cur = M.LADDER_T[0][0], score = L.scores[0];
    const mem = asm('ladmem', root, { title: "score y grade", sub: "tres calificaciones, una tras otra" });
    cell(mem, x0 - 4.6, 3.75, 'score', () => score, { hot: () => c.k === 0 && c.p < 0.3 });
    cell(mem, x0 - 2.6, 3.75, 'grade', () => cur.set ? `"${cur.set}"` : '""', { hot: () => !!cur.set, w: 1.3 });
    labels.push(...codeLabels(M.LADDER_CODE, [x0 - 5.7, 2.6], { now: () => cur.ln, lh: 0.39 }),
      ...[0, 1, 2].map(g => mark(esc(`score >= ${L.cuts[g]}`), V(gx, gy(g), 0.3), 'val')), mark('else', V(gx, gy(3), 0.3), 'val'),
      ...[0, 1, 2, 3].map(g => mark(`"${L.grades[g]}"`, V(bx, gy(g), 0.3), 'val')),
      live(() => cur.cond !== undefined && !cur.set && cur.gate < 3 ? V(gx, gy(cur.gate) + 0.78, 0.3) : null, () => tf(cur.cond), "vec red"),
      live(() => tok.visible ? tok.position.clone().add(V(-0.5, 0, 0)) : null, () => String(score), "val en rojo"));
    ups.push(s => {
      c = M.casesAt(M.LADDER_T, M.U(s, 'ladder'), 0.25); const T = M.LADDER_T[c.j]; score = L.scores[c.j];
      const k = c.k, mv = M.smooth(Math.min(c.p / 0.45, 1));
      cur = c.p < 0.3 && k > 0 ? T[k - 1] : T[k];
      if (c.p < 0.3 && k === 0) cur = { ln: -1 };
      const step = T[k], prev = k ? T[k - 1] : null;
      // falling to a gate, or rolling right into a bin
      if (step.set) tok.position.set(cx + (bx - 0.75 - cx) * mv, gy(step.gate), 0.45);
      else { const y0 = prev ? gy(prev.gate) : gy(0) + 1.2; tok.position.set(cx, y0 + (gy(step.gate) - y0) * mv, 0.45); }
      const won = T.at(-1).gate, seen = cur.gate ?? -1, decided = !!cur.set;
      gates.forEach((m, g) => paint(m, decided && g > won ? 'ghost' : g === seen && !cur.set ? (cur.cond ? 'red' : 'base') : 'paper'));
      paint(elseG, decided && won < 3 ? 'ghost' : seen === 3 ? 'red' : 'paper');
      bins.forEach((m, g) => paint(m, decided && g === won ? 'red' : 'paper'));
    });
  }

  // ---------- 2.4 nested if: the inner test runs only inside the outer one ----------
  {
    const x0 = ST.nest, fx = x0 + 2.4;
    const N = { start: [fx, 4.1], outer: [fx, 3.0], inner: [fx, 1.3], yes: [fx - 1.45, -0.3], no: [fx + 1.45, -0.3], done: [fx, -2.3] };
    const ou = asm('outer', root, { title: "El if externo", sub: "age >= 16" });
    diamond(ou, ...N.outer, 1.15, 0.5, "Condición externa age >= 16");
    const frame = part(ou, box(5.4, 3.0, 0.06, 0.03), { pal: 'blue', tone: 'lo', name: "Dentro del if externo", pos: [fx, 0.55, -0.2], mat: MAT.glass });
    const EDGE = {
      'start>outer': [[fx, 3.85], [fx, 3.5]],
      'outer>inner': [[fx, 2.5], [fx, 1.8]],
      'inner>yes': [[fx - 1.05, 1.3], [N.yes[0], 1.3], [N.yes[0], 0.01]],
      'inner>no': [[fx + 1.05, 1.3], [N.no[0], 1.3], [N.no[0], 0.01]],
      'yes>done': [[N.yes[0], -0.61], [N.yes[0], -1.5], [fx, -1.5], [fx, -1.99]],
      'no>done': [[N.no[0], -0.61], [N.no[0], -1.5], [fx, -1.5], [fx, -1.99]],
      'outer>done': [[fx + 1.15, 3.0], [fx + 3.3, 3.0], [fx + 3.3, -2.3], [fx + 1.3, -2.3]],
    };
    for (const [k, pts] of Object.entries(EDGE)) edge(ou, pts, { name: k === 'outer>done' ? "Condición externa falsa: rodea todo" : "Flujo de control" });
    const inn = asm('inner', root, { title: "El if-else interno", sub: "hasPermit: se alcanza solo cuando age >= 16" });
    const idm = diamond(inn, ...N.inner, 1.05, 0.5, "Condición interna hasPermit");
    const yes = slab(inn, 2.5, 0.62, ...N.yes, "Imprimir may drive"), no = slab(inn, 2.5, 0.62, ...N.no, "Imprimir needs a permit");
    slab(ou, 2.6, 0.62, ...N.done, "Imprimir done");
    const tok = token(ou), Rs = rest(N, { outer: 0.5, inner: 0.5, start: -0.3 });
    let c = M.casesAt(M.NEST_T, 0), cur = M.NEST_T[0][0], cs = M.NEST.cases[0];
    const mem = asm('nestmem', root, { title: "age, hasPermit, y la salida", sub: "tres personas, una tras otra" });
    cell(mem, x0 - 4.8, 3.7, 'age', () => cs[0], { hot: () => c.k === 0 && c.p < 0.3 });
    cell(mem, x0 - 2.9, 3.7, 'hasPermit', () => String(cs[1]), { w: 1.5, hot: () => c.k === 0 && c.p < 0.3 });
    console_(mem, x0 - 3.4, -3.5, 3.6, 0.9, () => cur.out || []);
    labels.push(...codeLabels(M.NEST_CODE, [x0 - 5.7, 2.5], { now: () => cur.ln, lh: 0.4 }),
      mark(esc(`age >= ${M.NEST.age}`), () => V(...N.outer, 0.3), 'val'), mark("\"may drive\"", () => V(...N.yes, 0.3), 'val'), mark("\"needs a permit\"", () => V(...N.no, 0.3), 'val'), mark('"done"', () => V(...N.done, 0.3), 'val'),
      mark('hasPermit', () => V(...N.inner, 0.3), 'val'),
      mark('false', () => V(fx + 2.3, 3.28, 0.2), 'val grey'), mark('true', () => V(fx + 0.35, 2.15, 0.2), 'val grey'),
      live(() => cur.gate === 'outer' && c.p > 0.3 ? V(fx - 1.75, 3.0, 0.3) : cur.gate === 'inner' && c.p > 0.3 ? V(fx - 1.65, 1.75, 0.3) : null, () => tf(cur.cond), "vec red"),
      live(() => skipped ? V(fx, 0.62, 0.3) : null, () => "nunca se evalúa", "vec grey"));
    let skipped = false;
    const tmp = V();
    ups.push(s => {
      c = M.casesAt(M.NEST_T, M.U(s, 'nest'), 0.25); const T = M.NEST_T[c.j]; cs = M.NEST.cases[c.j];
      const k = c.k, move = c.p < 0.45;
      cur = T[k];
      const a = k === 0 ? 'start' : T[k - 1].gate, b = T[k].gate;
      if (move) { along([Rs(a), ...(EDGE[`${a}>${b}`] || []), Rs(b)], M.smooth(c.p / 0.45), tmp); tok.position.copy(tmp); if (c.p < 0.3) cur = k ? T[k - 1] : { ln: -1, out: [] }; }
      else tok.position.set(...Rs(b), 0.3);
      skipped = !T[0].cond && (k > 0 || c.p > 0.3);
      paint(idm, skipped ? 'ghost' : 'paper');
      const took = T.find(t => t.gate === 'yes' || t.gate === 'no')?.gate, shown = k >= 2;
      paint(yes, skipped || (shown && took === 'no') ? 'ghost' : 'paper'); paint(no, skipped || (shown && took === 'yes') ? 'ghost' : 'paper');
      frame.material = skipped ? MAT.ghost : MAT.glass;
    });
  }

  // ---------- 2.5 logical operators: the truth table, row by row ----------
  {
    const x0 = ST.logic, colX = j => x0 - 4.0 + j * 2.0, rowY = r => 1.6 - r * 0.9;
    const ins = asm('inputs', root, { title: "Las entradas a y b", sub: "todas las combinaciones: cuatro filas" });
    const ops = asm('ops', root, { title: "Los resultados", sub: "a && b, a || b, !a" });
    const B = M.ROWS.map(([a, b], r) => M.LOGIC.map(([nm, f], j) => slab(j < 2 ? ins : ops, 1.5, 0.62, colX(j), rowY(r), `${nm} cuando a es ${a}, b es ${b}`)));
    const cur = blockOf(ins, 'blue', "La fila que se está calculando"); cur.material = MAT.glass;
    let row = 0, done = -1;
    labels.push(...M.LOGIC.map(([nm], j) => mark(esc(nm), V(colX(j), rowY(0) + 0.8, 0.1), 'val grey')),
      ...M.ROWS.flatMap(([a, b], r) => M.LOGIC.map(([, f], j) => live(() => j < 2 || r <= done ? V(colX(j), rowY(r), 0.25) : null, () => tf(f(a, b)), 'val'))),
      mark(esc("precedencia: !  luego  &&  luego  ||"), V(x0 - 2.6, -2.6, 0.1), 'code'),
      mark(esc(`a = ${M.PREC.a}, b = ${M.PREC.b}, c = ${M.PREC.c}:  !a || b && c  es  ${M.PREC.val}`), V(x0 - 2.6, -3.2, 0.1), 'code'));
    ups.push(s => {
      const u = M.U(s, 'logic');
      row = Math.min(3, Math.floor(u * 4)); done = Math.floor(u * 4 - 0.35);
      if (u > 0.96) done = -1;
      B.forEach((rw, r) => rw.forEach((m, j) => paint(m, j >= 2 && r > done ? 'ghost' : M.LOGIC[j][1](...M.ROWS[r]) ? 'red' : 'base')));
      cur.scale.set(10.2, 0.82, 0.12); cur.position.set(x0, rowY(row), -0.25);
    });
  }

  // ---------- 2.5 short-circuit: the right side never runs ----------
  {
    const x0 = ST.short, X = { l: x0 - 3.2, op: x0 - 1.2, r: x0 + 1.0, v: x0 + 3.7 }, W = { l: 2.2, op: 0.9, r: 2.8, v: 1.4 }, rowY = [1.4, -1.6];
    const lt = asm('shortL', root, { title: "El operando izquierdo", sub: "siempre se evalúa primero" });
    const rt = asm('shortR', root, { title: "El operando derecho", sub: "se evalúa solo si puede cambiar la respuesta" });
    const vt = asm('shortRes', root, { title: "La expresión completa", sub: "false && cualquier cosa es false; true || cualquier cosa es true" });
    const parts = rowY.map((y, i) => ({
      l: slab(lt, W.l, 0.66, X.l, y, `Operando izquierdo, fila ${i + 1}`), op: slab(lt, W.op, 0.66, X.op, y, i ? "O" : "Y"),
      r: slab(rt, W.r, 0.66, X.r, y, `Operando derecho ${M.SHORT.k} / x > ${M.SHORT.cut}`), v: slab(vt, W.v, 0.66, X.v, y, `Resultado, fila ${i + 1}`),
      lv: slab(lt, 1.3, 0.46, X.l, y - 0.72, "Valor izquierdo", { d: 0.2 }), rv: slab(rt, 2.2, 0.46, X.r, y - 0.72, "Valor derecho", { d: 0.2 }),
    }));
    let x = M.SHORT.xs[0], R = M.SHORT_T[0], ph = [0, 0];
    const mem = asm('shortmem', root, { title: 'x', sub: `${M.SHORT.xs.join(', then ')}` });
    cell(mem, x0 - 3.2, 3.6, 'x', () => x, { hot: () => ph[0] === 0 });
    const ex = M.SHORT_EXPR.map(e => { const [, l, op, r] = e.match(/^(.*?) (&&|\|\|) (.*)$/); return { l, op, r }; });
    rowY.forEach((y, i) => labels.push(mark(esc(ex[i].l), V(X.l, y, 0.3), 'val'), mark(esc(ex[i].op), V(X.op, y, 0.3), 'val'), mark(esc(ex[i].r), V(X.r, y, 0.3), 'val'),
      mark('=', V(X.v - 1.05, y, 0.2), 'val grey'),
      live(() => ph[i] >= 1 ? V(X.l, y - 0.72, 0.25) : null, () => tf(R[i].left), 'val'),
      live(() => ph[i] >= 2 ? V(X.r, y - 0.72, 0.25) : null, () => R[i].ran ? tf(R[i].right) : "no se evalúa", 'val'),
      live(() => ph[i] >= 3 ? V(X.v, y, 0.3) : null, () => tf(R[i].val), 'val')));
    ups.push(s => {
      const u = M.U(s, 'short'), j = Math.floor(u * 2), q = M.frac(u * 2);
      x = M.SHORT.xs[j]; R = M.SHORT_T[j];
      // each row: left operand at t0, right operand (or not) at t0 + 0.12, the result at t0 + 0.24
      ph = [0, 1].map(i => [0, 0.12, 0.24].filter(t => q > 0.06 + i * 0.42 + t).length);
      parts.forEach((P, i) => {
        const r = R[i], p = ph[i];
        paint(P.l, p === 1 ? 'red' : 'paper'); paint(P.op, 'paper');
        paint(P.r, p >= 2 && !r.ran ? 'ghost' : p === 2 ? 'red' : 'paper');
        paint(P.v, p >= 3 ? (r.val ? 'red' : 'base') : 'ghost');
        paint(P.lv, p >= 1 ? (r.left ? 'red' : 'base') : 'ghost'); P.lv.visible = p >= 1;
        paint(P.rv, r.ran ? (r.right ? 'red' : 'base') : 'ghost'); P.rv.visible = p >= 2;
      });
    });
  }

  // ---------- 2.6 De Morgan’s laws: each pair of columns stacks exactly ----------
  {
    const x0 = ST.dem, rowY = r => 1.2 - r * 0.85, D = M.DEM;
    const ab = asm('demab', root, { title: "Las entradas", sub: "a y b, las cuatro filas" });
    const cols = [x0 - 5.0, x0 - 4.0];
    M.ROWS.forEach(([a, b], r) => { [a, b].forEach((v, j) => paint(slab(ab, 0.8, 0.6, cols[j], rowY(r), `${'ab'[j]} = ${v}`), v ? 'red' : 'base')); });
    const LX = [[x0 - 2.3, x0 - 0.5], [x0 + 1.9, x0 + 3.7]];
    const laws = D.map((d, i) => {
      const g = asm(`dem${i + 1}`, root, { title: `Ley de De Morgan ${i + 1}`, sub: `${d.l} es equivalente a ${d.r}` });
      const left = M.ROWS.map(([a, b], r) => slab(g, 1.5, 0.6, LX[i][0], rowY(r), `${d.l} cuando a es ${a}, b es ${b}`));
      const right = M.ROWS.map(([a, b], r) => { const m = slab(g, 1.5, 0.6, LX[i][1], rowY(r), `${d.r} cuando a es ${a}, b es ${b}`); m.userData.home = null; return m; });
      return { left, right };
    });
    let st = M.demAt(0);
    labels.push(mark('a', V(cols[0], rowY(0) + 0.75, 0.1), 'val grey'), mark('b', V(cols[1], rowY(0) + 0.75, 0.1), 'val grey'),
      ...M.ROWS.flatMap(([a, b], r) => [mark(tf(a), V(cols[0], rowY(r), 0.25), 'val'), mark(tf(b), V(cols[1], rowY(r), 0.25), 'val')]));
    D.forEach((d, i) => {
      const xr = () => LX[i][1] + (LX[i][0] - LX[i][1]) * st.stack;
      labels.push(mark(esc(d.l), V(LX[i][0], rowY(0) + 0.75, 0.1), 'val grey'), live(() => V(xr(), rowY(0) + 0.75 + 0.45 * st.stack, 0.1), () => esc(d.r), 'val grey'),
        ...M.ROWS.flatMap(([a, b], r) => [live(() => r < st.rows && st.stack < 0.5 ? V(LX[i][0], rowY(r), 0.25) : null, () => tf(d.fl(a, b)), 'val'),
          live(() => r < st.rows ? V(xr(), rowY(r), 0.25 + 0.6 * st.stack) : null, () => tf(d.fr(a, b)), 'val')]),
        live(() => st.stack > 0.9 ? V(LX[i][0], rowY(3) - 0.85, 0.3) : null, () => M.DEM_OK[i] ? "igual en todas las filas" : 'different', "vec red"));
    });
    ups.push(s => {
      st = M.demAt(M.U(s, 'dem'));
      laws.forEach(({ left, right }, i) => M.ROWS.forEach(([a, b], r) => {
        const on = r < st.rows;
        paint(left[r], on ? (D[i].fl(a, b) ? 'red' : 'base') : 'ghost'); paint(right[r], on ? (D[i].fr(a, b) ? 'red' : 'base') : 'ghost');
        right[r].position.set(LX[i][1] + (LX[i][0] - LX[i][1]) * st.stack, rowY(r) + 0.0, 0.6 * st.stack);
      }));
    });
  }

  // ---------- 2.6 comparing object references: same object, or equal contents ----------
  {
    const x0 = ST.refs, vx = x0 - 3.4, ox = x0 + 2.4, vy = [1.9, 0.8, -0.6, -1.7], oy = [1.35, -0.6];
    const names = ['s1', 's2', 's3', 's4'];
    const vs = asm('vars', root, { title: "Cuatro variables String", sub: "cada una guarda una referencia, o null" });
    const cells = names.map((n, i) => slab(vs, 1.0, 0.7, vx, vy[i], `Variable ${n}`));
    const ob = asm('objs', root, { title: "Dos objetos String", sub: `ambos "${M.REFS.word}", en lugares distintos de la memoria` });
    const objs = oy.map((y, i) => slab(ob, 2.4, 1.1, ox, y, `Objeto String ${i + 1}`));
    const ar = names.map((n, i) => {
      const to = M.REFS_TO[n]; if (to === null) return null;
      const a = V(vx + 0.5, vy[i], 0.2), b = V(ox - 1.2, oy[to] + (i === 1 ? -0.2 : i === 0 ? 0.2 : 0), 0.2);
      const mk = pal => { const m = arrowOf(vs, pal); setArrowTo(m, a, b); return m; };
      return { ink: mk('ink'), red: mk('red') };
    });
    let at = M.refsAt(0);
    const cmp = asm('cmp', root, { title: "La comparación", sub: "== compara referencias; equals compara contenidos" });
    const res = slab(cmp, 1.5, 0.6, x0 + 2.4, -3.3, "Resultado");
    labels.push(...codeLabels(M.REFS_CODE, [x0 - 5.6, 4.1], { lh: 0.38 }),
      ...names.map((n, i) => mark(n, V(vx - 0.85, vy[i], 0.1), 'val grey')), mark('null', V(vx, vy[3], 0.25), 'val'),
      ...oy.map((y, i) => mark(`"${M.REFS.word}"`, V(ox, y - 0.1, 0.3), 'val')), ...oy.map((y, i) => mark("Cuerda", V(ox, y + 0.33, 0.3), 'val grey')),
      live(() => V(x0 - 1.6, -3.3, 0.2), () => esc(M.REFS_CMP[at.j].e), 'code'),
      live(() => at.q > 0.35 ? V(x0 + 2.4, -3.3, 0.3) : null, () => tf(M.REFS_CMP[at.j].v), 'val'));
    ups.push(s => {
      at = M.refsAt(M.U(s, 'refs'));
      const C = M.REFS_CMP[at.j], eq = C.e.includes('equals');
      names.forEach((n, i) => { const on = C.uses.includes(n); paint(cells[i], on ? 'red' : 'paper'); if (ar[i]) { ar[i].red.visible = on && !eq; ar[i].ink.visible = !(on && !eq); } });
      objs.forEach((m, i) => paint(m, eq && at.q > 0.15 ? 'red' : 'paper'));
      paint(res, at.q > 0.35 ? (C.v ? 'red' : 'base') : 'ghost');
    });
  }

  // ---------- 2.7 a while loop: the trace table fills row by row ----------
  {
    const x0 = ST.while, T = M.WHILE_T, tx = [x0 + 1.0, x0 + 2.4, x0 + 4.0], ry = r => 2.3 - r * 0.72;
    let cur = T[0];
    const mem = asm('whilemem', root, { title: "Memoria", sub: "sum y k" });
    cell(mem, x0 - 4.6, -1.2, 'sum', () => cur.sum ?? '', { hot: () => cur.ln === 4 || cur.ln === 0 });
    cell(mem, x0 - 2.8, -1.2, 'k', () => cur.k ?? '', { hot: () => cur.ln === 5 || cur.ln === 1 });
    const out = asm('whileout', root, { title: "Salida", sub: "se imprime cuando termina el ciclo" });
    console_(out, x0 - 3.7, -2.9, 2.6, 0.72, () => cur.out ? [cur.out] : []);
    const tb = asm('trace', root, { title: "La tabla de seguimiento", sub: "una fila cada vez que se comprueba la condición" });
    const rows = Array.from({ length: M.WHILE_TESTS }, (_, r) => { const m = slab(tb, 4.6, 0.58, x0 + 2.5, ry(r), `Comprobación ${r + 1} de k <= ${M.WHILE.last}`, { d: 0.14 }); m.userData.home = null; return m; });
    labels.push(...codeLabels(M.WHILE_CODE, [x0 - 5.6, 3.0], { now: () => cur.ln }),
      ...['k', 'sum', esc(`k <= ${M.WHILE.last}`)].map((h, j) => mark(h, V(tx[j], ry(0) + 0.65, 0.1), 'val grey')),
      ...rows.flatMap((_, r) => [0, 1, 2].map(j => live(() => r < cur.rows.length ? V(tx[j], ry(r), 0.2) : null, () => { const w = cur.rows[r]; return String(j === 0 ? w.k : j === 1 ? w.sum : tf(w.c)); }, 'val'))));
    ups.push(s => {
      const st = M.stepAt(T.length, M.U(s, 'while'));
      cur = T[st.k];
      rows.forEach((m, r) => { m.visible = r < cur.rows.length; paint(m, r === cur.rows.length - 1 && cur.ln === 2 ? (cur.cond ? 'red' : 'base') : 'paper'); m.position.z = 0; });
    });
  }

  // ---------- 2.7 loops gone wrong: never entered, never ending, one short ----------
  {
    const x0 = ST.err, ly = [3.0, -0.1, -3.2], lh = 0.36;
    const keys = [['never', "Nunca se entra", "k < 5 es false en la primera comprobación"], ['forever', "Un ciclo infinito", "k != 6 siempre es true: k salta sobre el 6"], ['offby', "Error por uno", "k < 5 se detiene un paso antes de imprimir 5"]];
    let n = 0;
    M.ERR.forEach((e, i) => {
      const g = asm(keys[i][0], root, { title: keys[i][1], sub: keys[i][2] });
      const R = M.ERR_R[i], tiles = R.ks.map((k, t) => { const m = slab(g, 0.62, 0.62, x0 + 0.2 + t * 0.72, ly[i] - 0.2, `Cuerpo ejecutado ${t + 1}: k = ${k}`); m.userData.home = null; return m; });
      const want = e.want ? slab(g, 0.62, 0.62, x0 + 0.2 + R.ks.length * 0.72, ly[i] - 0.2, `Wanted: ${e.want}`, { tone: 'lo' }) : null;
      if (want) want.material = MAT.ghost;
      if (!R.ks.length) slab(g, 0.62, 0.62, x0 + 0.2, ly[i] - 0.2, "Ningún cuerpo se ejecuta", { tone: 'lo' }).material = MAT.ghost;
      labels.push(...codeLabels(e.code, [x0 - 5.6, ly[i] + 0.9], { lh }),
        ...R.ks.map((k, t) => live(() => t < Math.floor(n) ? V(x0 + 0.2 + t * 0.72, ly[i] - 0.2, 0.25) : null, () => String(k), 'val')),
        live(() => V(x0 + 0.1, ly[i] + 0.55, 0.1), () => i === 0 ? "el cuerpo se ejecuta: 0 veces" : i === 1 ? (Math.floor(n) >= R.ks.length ? `el cuerpo se ejecuta: ${R.ks.length} veces, y después …` : `el cuerpo se ejecuta: ${Math.floor(n)} veces`) : `prints ${esc(R.ks.slice(0, Math.floor(n)).join(''))}`, "vec grey"),
        ...(want ? [live(() => Math.floor(n) >= R.ks.length ? V(x0 + 0.2 + R.ks.length * 0.72, ly[i] - 0.2, 0.25) : null, () => String(e.want), 'val grey')] : []));
      ups.push(() => { tiles.forEach((m, t) => { m.visible = t < Math.floor(n); paint(m, t === Math.floor(n) - 1 ? 'red' : 'paper'); }); if (want) want.visible = Math.floor(n) >= R.ks.length; });
    });
    ups.unshift(s => { n = M.errAt(M.U(s, 'err')); });
  }

  // ---------- 2.8 a for loop: initialize once, then test, body, update, test … ----------
  {
    const x0 = ST.for, T = M.FOR_T;
    const N = { init: [x0 - 3.4, 1.3], test: [x0 + 0.6, 1.3], body: [x0 + 3.0, -1.3], update: [x0 - 1.8, -1.3], exit: [x0 + 4.0, 3.2] };
    const ini = asm('forinit', root, { title: "Inicialización", sub: "se ejecuta una vez, antes de la primera comprobación" });
    slab(ini, 2.0, 0.62, ...N.init, "Inicialización int i = 0");
    const ring = asm('forring', root, { title: "El bucle", sub: "comprobar, cuerpo, actualizar, comprobar otra vez" });
    diamond(ring, ...N.test, 1.0, 0.5, "Expresión booleana i < 3");
    slab(ring, 2.4, 0.62, ...N.body, "Cuerpo: imprimir i");
    slab(ring, 1.4, 0.62, ...N.update, "Actualización i++");
    slab(ring, 1.3, 0.62, ...N.exit, "Después del ciclo");
    const EDGE = {
      'init>test': [[N.init[0] + 1.0, 1.3], [N.test[0] - 1.0, 1.3]],
      'test>body': [[N.test[0] + 1.0, 1.3], [N.body[0], 1.3], [N.body[0], -0.99]],
      'body>update': [[N.body[0] - 1.2, -1.3], [N.update[0] + 0.7, -1.3]],
      'update>test': [[N.update[0], -0.99], [N.update[0], 0.0], [N.test[0], 0.0], [N.test[0], 0.8]],
      'test>exit': [[N.test[0], 1.8], [N.test[0], 3.2], [N.exit[0] - 0.65, 3.2]],
    };
    for (const pts of Object.values(EDGE)) edge(ring, pts);
    const tok = token(ring), Rs = rest(N, { test: 0.5 });
    let cur = T[0], kk = 0;
    const mem = asm('formem', root, { title: "i, y la salida", sub: "la variable de control del ciclo" });
    cell(mem, x0 - 4.4, -3.2, 'i', () => cur.i, { hot: () => cur.st === 'init' || cur.st === 'update' });
    console_(mem, x0 + 3.0, -3.3, 1.6, 1.25, () => cur.out);
    const P = M.FOR_PART, hdr = `for (${P[0]}; ${P[1]}; ${P[2]})`;
    const lit = st => { const j = ['init', 'test', 'update'].indexOf(st); return j < 0 ? esc(hdr) : `for (${P.map((p, i) => i === j ? `<span class="r">${esc(p)}</span>` : esc(p)).join('; ')})`; };
    labels.push(live(() => V(x0 - 5.6, 3.8, 0.05), () => lit(cur.st), 'code'), ...codeLabels(M.FOR_CODE.slice(1), [x0 - 5.6, 3.38], { now: () => cur.st === 'body' ? 1 : -1 }),
      mark(esc(P[0]), () => V(...N.init, 0.3), 'val'), mark(esc(P[1]), () => V(...N.test, 0.3), 'val'), mark('println(i)', () => V(...N.body, 0.3), 'val'), mark(esc(P[2]), () => V(...N.update, 0.3), 'val'), mark('done', () => V(...N.exit, 0.3), 'val'),
      mark('true', () => V(N.body[0] - 0.35, 1.55, 0.2), 'val grey'), mark('false', () => V(N.test[0] - 0.4, 2.5, 0.2), 'val grey'),
      ...['init', 'test', 'body', 'update'].map(st => live(() => V(N[st][0] + (st === 'test' ? 0.8 : 0), N[st][1] - 0.62, 0.3), () => `× ${T.slice(0, kk + 1).filter(t => t.st === st).length}`, 'val grey')),
      live(() => cur.cond !== undefined ? V(N.test[0] + 1.45, 1.75, 0.3) : null, () => tf(cur.cond), "vec red"));
    const tmp = V();
    ups.push(s => {
      const st = M.stepAt(T.length, M.U(s, 'for')), k = st.k, move = k > 0 && st.p < 0.45;
      kk = move && st.p < 0.3 ? k - 1 : k; cur = T[kk];
      const b = T[k].st;
      if (move) { const a = T[k - 1].st; along([Rs(a), ...(EDGE[`${a}>${b}`] || []), Rs(b)], M.smooth(st.p / 0.45), tmp); tok.position.copy(tmp); }
      else tok.position.set(...Rs(b), 0.3);
    });
  }

  // ---------- 2.9 the digits of a number: % 10 peels off the last, / 10 drops it ----------
  {
    const x0 = ST.dig, T = M.DIG_T, nd = M.DIG_COUNT, dx = j => x0 + 0.9 + j * 1.0, dy = 2.6;
    const dg = asm('digits', root, { title: `El número ${M.DIG.n0}`, sub: "n % 10 es el último dígito; n / 10 lo elimina" });
    const tiles = M.DIG_DIGITS.map((v, j) => { const m = slab(dg, 0.8, 0.8, dx(j), dy, `Dígito ${v}`); m.userData.home = null; return m; });
    let inD = false;   // a digit tile sits in d and carries the value itself
    cell(dg, x0 + 2.4, 0.9, 'd', () => inD ? '' : cur.d ?? '');
    const ac = asm('acc', root, { title: "Los acumuladores", sub: "sum, max y un conteo, actualizados una vez por dígito" });
    let cur = T[0], st = { k: 0, p: 0 };
    cell(ac, x0 + 0.9, -1.0, 'sum', () => cur.sum, { hot: () => cur.ln === 7 });
    cell(ac, x0 + 2.4, -1.0, 'max', () => cur.max, { hot: () => cur.ln === 10 });
    cell(ac, x0 + 3.9, -1.0, 'odd', () => cur.odd, { hot: () => cur.ln === 14 });
    labels.push(...codeLabels(M.DIG_CODE, [x0 - 5.8, 3.4], { now: () => cur.ln, lh: 0.38 }),
      mark('n', V(dx(0) - 0.8, dy, 0.1), 'val grey'),
      ...M.DIG_DIGITS.map((v, j) => live(() => tiles[j].visible ? tiles[j].position.clone().setZ(0.45) : null, () => String(v), 'val')),
      live(() => cur.it >= 0 ? V(x0 + 2.4, -2.5, 0.1) : null, () => { const n = T.slice(0, st.k + 1).filter(t => t.ln === 6).at(-1); const before = n ? Math.trunc(M.DIG.n0 / 10 ** n.it) : M.DIG.n0; return esc(`${before} % 10 = ${before % 10}    ${before} / 10 = ${Math.trunc(before / 10)}`); }, 'code'),
      live(() => cur.cond !== undefined ? V(x0 + 4.5, 0.9, 0.3) : null, () => esc(`${cur.ln === 4 ? "n > 0" : cur.ln === 8 ? "d > max" : "d % 2 == 1"}: ${cur.cond}`), "vec red"));
    ups.push(s => {
      st = M.stepAt(T.length, M.U(s, 'dig'));
      cur = T[st.k];
      // digit j (from the left) is peeled on iteration nd − 1 − j; it rides down into d, then leaves at n /= 10
      inD = false;
      tiles.forEach((m, j) => {
        // a later step of its iteration than line 16 (n /= 10), i.e. the next check, also means the digit has left
        const it = nd - 1 - j, peeled = cur.it > it || (cur.it === it && (cur.ln === 16 || cur.ln === 4)), here = cur.it === it && !peeled;
        m.visible = !peeled;
        const g = here ? M.smooth(cur.ln === 6 ? st.p / 0.6 : 1) : 0;
        m.position.set(dx(j) + (x0 + 2.4 - dx(j)) * g, dy + (0.9 - dy) * g, 0.25 * g);
        paint(m, here ? 'red' : 'paper');
        if (here) inD = true;
      });
    });
  }

  // ---------- 2.10 strings: reverse one, count a substring in another ----------
  {
    const x0 = ST.str, S = M.STR, sx = j => x0 + 0.7 + j * 0.78;
    const rv = asm('rev', root, { title: "Invertir una cadena", sub: `"${S.word}" se convierte en "${M.REV}"` });
    const wy = 3.0, ry = 1.0;
    const word = S.word.split('').map((ch, j) => slab(rv, 0.62, 0.62, sx(j), wy, `letra ${j} de word: ${ch}`));
    const out = S.word.split('').map((ch, j) => { const m = slab(rv, 0.62, 0.62, sx(0), ry, `letra ${ch} de rev`); m.userData.home = null; return m; });
    const idx = blockOf(rv, 'blue', "El índice i");
    const ct = asm('cnt', root, { title: "Contar una subcadena", sub: `"${S.find}" en "${S.s}"` });
    const cy = -1.6;
    const letters = S.s.split('').map((ch, j) => slab(ct, 0.62, 0.62, sx(j), cy, `letra ${j} de s: ${ch}`));
    const win = part(ct, unitBox, { pal: 'blue', tone: 'hi', name: "La ventana substring(i, i + 2)", mat: MAT.glass }); win.userData.home = null;
    let a = M.strAt(0), r = M.REV_T[0], c = null;
    cell(ct, sx(1.5), -3.4, 'count', () => !c ? 0 : c.p > 0.5 ? M.CNT_T[c.k].count : c.k ? M.CNT_T[c.k - 1].count : 0, { hot: () => c && M.CNT_T[c.k].m && c.p > 0.5, w: 0.9 });
    labels.push(...codeLabels(M.REV_CODE, [x0 - 6.0, 3.9], { lh: 0.36, now: () => a.rev.done ? -1 : 4 }),
      ...codeLabels(M.CNT_CODE, [x0 - 6.0, -0.3], { lh: 0.36, now: () => c && !c.done ? (M.CNT_T[c.k].m && c.p > 0.5 ? 6 : 4) : -1 }),
      ...S.word.split('').map((ch, j) => mark(ch, V(sx(j), wy, 0.25), 'val')), ...S.word.split('').map((_, j) => mark(String(j), V(sx(j), wy - 0.55, 0.1), 'tick')),
      ...S.s.split('').map((ch, j) => mark(ch, V(sx(j), cy, 0.25), 'val')), ...S.s.split('').map((_, j) => mark(String(j), V(sx(j), cy - 0.55, 0.1), 'tick')),
      mark('word', V(sx(0) - 0.75, wy, 0.1), 'val grey'), mark('rev', V(sx(0) - 0.75, ry, 0.1), 'val grey'), mark('s', V(sx(0) - 0.75, cy, 0.1), 'val grey'),
      ...out.map((m, j) => live(() => m.visible ? m.position.clone().setZ(0.45) : null, () => S.word[j], 'val')),
      live(() => V(sx(0) - 0.3, ry - 0.62, 0.1), () => "rev es " + esc(`"${a.rev.done || a.rev.p >= 0.6 ? M.REV_T[a.rev.k].rev : a.rev.k ? M.REV_T[a.rev.k - 1].rev : ''}"`), 'code'),
      live(() => c ? V(sx(0) - 0.3, cy + 0.85, 0.1) : null, () => esc(`s.substring(${M.CNT_T[c.k].i}, ${M.CNT_T[c.k].i + S.find.length}) es "${M.CNT_T[c.k].w}"`) + (M.CNT_T[c.k].m ? ": coincide" : ''), 'code'),
      live(() => c ? null : V(sx(a.rev.k) + 0.42, wy - 0.82, 0.2), () => 'i', "vec blue"));
    ups.push(s => {
      a = M.strAt(M.U(s, 'str')); r = M.REV_T[a.rev.k]; c = a.cnt;
      const k = a.rev.k, p = a.rev.done ? 1 : a.rev.p, g = M.smooth(p / 0.6);
      // letter j has been prepended by step j; the one at step k is in flight
      out.forEach((m, j) => {
        m.visible = j < k || (j === k && p > 0);
        // the letters already in rev shift one slot right as the new one lands in front
        if (j === k) { m.position.set(sx(j) + (sx(0) - sx(j)) * g, wy + (ry - wy) * g, 0.4 * Math.sin(Math.PI * g)); paint(m, a.rev.done ? 'paper' : 'red'); }
        else { m.position.set(sx(k - 1 - j + g), ry, 0); paint(m, 'paper'); }
      });
      word.forEach((m, j) => paint(m, j === k && !a.rev.done ? 'red' : 'paper'));
      idx.visible = !c; idx.scale.set(0.5, 0.1, 0.5); idx.position.set(sx(k), wy - 0.82, 0);
      if (c) {
        const t = M.CNT_T[c.k], L = S.find.length; win.visible = true;
        win.scale.set(L * 0.78 + 0.1, 0.86, 0.5); win.position.set((sx(t.i) + sx(t.i + L - 1)) / 2, cy, 0.05);
        win.material = t.m && c.p > 0.3 ? MAT.redglass : MAT.glass;
        letters.forEach((m, j) => paint(m, j >= t.i && j < t.i + L ? (t.m ? 'red' : 'base') : 'paper'));
      } else { win.visible = false; letters.forEach(m => paint(m, 'paper')); }
    });
  }

  // ---------- 2.11 nested loops: the inner loop runs all the way for each pass of the outer ----------
  {
    const x0 = ST.grid, T = M.GRID_T, G = M.GRID, gx = c => x0 + 1.0 + c * 1.1, gy = r => 2.6 - r * 1.1;
    const gr = asm('grid', root, { title: "La cuadrícula", sub: `${G.rows} filas × ${G.cols} columnas: el cuerpo interno se ejecuta ${M.GRID_INNER} veces` });
    const tiles = Array.from({ length: G.rows }, (_, r) => Array.from({ length: G.cols }, (_, c) => slab(gr, 0.9, 0.9, gx(c), gy(r), `r = ${r}, c = ${c}`)));
    const bar = blockOf(gr, 'blue', "La fila r del ciclo externo"); bar.material = MAT.glass;
    let cur = T[0], st = { k: 0 };
    const go = asm('gridout', root, { title: "Salida", sub: "print, y println al final de cada fila" });
    console_(go, x0 + 2.65, -1.8, 4.2, 1.4, () => cur.lines.slice(0, G.rows).map(l => l.trimEnd()));
    labels.push(...codeLabels(M.GRID_CODE, [x0 - 5.6, 3.0], { now: () => cur.ln }),
      ...Array.from({ length: G.cols }, (_, c) => mark(`c = ${c}`, V(gx(c), gy(0) + 0.75, 0.1), 'val grey')), ...Array.from({ length: G.rows }, (_, r) => mark(`r = ${r}`, V(gx(0) - 1.25, gy(r), 0.1), 'val grey')),
      ...tiles.flatMap((row, r) => row.map((_, c) => live(() => (r < cur.r || (r === cur.r && c <= cur.c)) ? V(gx(c), gy(r), 0.25) : null, () => String(r * c), 'val'))),
      live(() => V(x0 - 3.6, -1.0, 0.1), () => `cuerpo interno: ${cur.inner} de ${M.GRID_INNER}`, "vec red"));
    ups.push(s => {
      st = M.stepAt(T.length, M.U(s, 'grid')); cur = T[st.k];
      tiles.forEach((row, r) => row.forEach((m, c) => paint(m, r === cur.r && c === cur.c && cur.ln === 4 ? 'red' : (r < cur.r || (r === cur.r && c < cur.c)) ? 'base' : 'ghost')));
      bar.scale.set(G.cols * 1.1 + 0.2, 1.04, 0.1); bar.position.set((gx(0) + gx(G.cols - 1)) / 2, gy(cur.r), -0.25);
    });
  }

  // ---------- 2.12 statement counts: n against n × n ----------
  {
    const x0 = ST.rt, R = M.RT;
    const B = graphBoard(root, { at: [x0 + 0.5, -3.3, 0], x: [0, R.nMax + 1], y: [0, R.nMax * R.nMax], unit: [0.5, 5.6 / (R.nMax * R.nMax)], grid: [1, 8], ticks: [1, 16] });
    const one = asm('rtone', root, { title: "Un ciclo", sub: "count++ se ejecuta n veces" });
    const two = asm('rttwo', root, { title: "Ciclos anidados", sub: "count++ se ejecuta n × n veces" });
    const b1 = Array.from({ length: R.nMax }, (_, i) => blockOf(one, 'blue', `n = ${i + 1}: ${M.countOne(i + 1)} ejecuciones`));
    const b2 = Array.from({ length: R.nMax }, (_, i) => blockOf(two, 'red', `n = ${i + 1}: ${M.countTwo(i + 1)} ejecuciones`));
    let n = 1;
    labels.push(...B.tickLabels({ xName: 'n', yName: "veces que se ejecuta count++", skipX: [R.nMax + 1], skipY: [R.nMax * R.nMax] }),
      ...codeLabels(M.RT_ONE, [x0 - 5.6, 3.6], { lh: 0.36 }), ...codeLabels(M.RT_TWO, [x0 - 5.6, 1.4], { lh: 0.36 }),
      mark("n veces", V(x0 - 1.6, 3.6, 0.1), "vec blue"), mark("n × n veces", V(x0 - 1.6, 1.4, 0.1), "vec red"),
      live(() => B.P(n, M.countTwo(n)).add(V(0, 0.35, 0.3)), () => String(M.countTwo(n)), "val en rojo"),
      live(() => B.P(n, M.countOne(n)).add(V(0.38, 0.32, 0.3)), () => String(M.countOne(n)), 'val blue'));
    ups.push(s => {
      n = M.rtAt(M.U(s, 'rt'));
      for (let i = 0; i < R.nMax; i++) {
        const v = i + 1, on = v <= n, o = B.P(v, 0);
        b1[i].visible = b2[i].visible = on;
        b2[i].scale.set(0.24, Math.max(M.countTwo(v) * B.uy, 0.01), 0.3); b2[i].position.set(o.x - 0.13, o.y + M.countTwo(v) * B.uy / 2, 0.15);
        b1[i].scale.set(0.24, Math.max(M.countOne(v) * B.uy, 0.01), 0.3); b1[i].position.set(o.x + 0.13, o.y + M.countOne(v) * B.uy / 2, 0.15);
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}

// a solid arrow from point a to point b (a reference, from a variable to its object)
function arrowOf(parent, pal) { return arrow(parent, pal, { r: 0.03, head: 0.22, headR: 0.1, name: "Referencia", tone: 'hi' }); }
function setArrowTo(a, from, to) { setArrow(a, from, to.clone().sub(from)); }
