// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board: a pair of switches and two lamps, truth tables whose rows are read one at a time, the domain of
// a predicate as a row of numbered tiles, and the cards of an argument.
// Color code: blue is a true input (p, q, a value that satisfies the predicate); red is a true compound statement,
// a counterexample, or an invalid conclusion; pale tiles are false. The ink pointer is the row being read.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { V, mark, live, esc, sheet, tile, grid, token, paint, rod, setRod } from '../dm.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, table: 40, cond: 80, equiv: 120, quant: 160, infer: 200 };

const TV = M.TV;
// a pointer: an ink cone aimed along +x, at the left of whatever row it reads
function pointer(parent, name = "Fila que se lee") {
  const m = part(parent, new THREE.ConeGeometry(0.22, 0.5, 20), { pal: 'ink', tone: 'hi', name, rot: [0, 0, -Math.PI / 2] }); m.userData.home = null; return m;
}
// a truth table of 4 rows on two variables, its first `inputs` columns the inputs; returns the grid and the values
function truthTable(parent, labels, ox, cols, { cw = 1.9, ch = 0.82, top = 7.6, inputs = 2, name = "Tabla de verdad" } = {}) {
  const n = cols.length, x0 = ox - (n - 1) * (cw + 0.12) / 2;
  const G = grid(parent, [x0, top, 0], 4, n, { cw, ch, names: (i, j) => `${cols[j][0]}, fila ${i + 1}` });
  const vals = M.ROWS2.map(([p, q]) => cols.map(([, f]) => f(p, q)));
  // true cells are white, false ones grey; the row being read takes the hues: blue for true inputs, red for true results
  const read = r0 => vals.forEach((r, i) => r.forEach((v, j) => G.paint(i, j, i === r0 && v ? (j < inputs ? 'blue' : 'red') : v ? 'paper' : 'base')));
  read(0);
  labels.push(...cols.map(([h], j) => mark(esc(h), G.cell(-1, j).add(V(0, 0.15, 0)), 'val')),
    ...vals.flatMap((r, i) => r.map((v, j) => mark(TV(v), G.cell(i, j), v ? 'val' : 'val grey'))));
  part(parent, box(n * (cw + 0.12) + 0.3, 0.05, 0.1, 0.01), { pal: 'ink', tone: 'mid', name, pos: [ox, top + ch / 2 + 0.06 + 0.06, 0.08] });
  return { G, vals, x0, read, rowY: i => top - i * (ch + 0.12), cw, ch };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: two switches, an AND lamp and an OR lamp, through the four rows ----------
  {
    const ox = ST.open;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const ig = asm('inputs', root, { title: "Las entradas p y q", sub: "dos proposiciones, cada una verdadera o falsa" });
    const inP = [V(ox - 7, 7, 0), V(ox - 7, 3, 0)];
    const sw = inP.map((p, i) => tile(ig, [p.x, p.y, 0], 2.2, 1.5, { name: i ? "Proposición q" : "Proposición p", d: 0.3 }));
    sw.forEach(m => (m.userData.home = null));
    const gg = asm('gates', root, { title: "Los conectivos", sub: "conjunción (∧), disyunción (∨)" });
    const gP = [V(ox, 7, 0), V(ox, 3, 0)];
    gP.forEach((p, i) => tile(gg, [p.x, p.y, 0], 2.4, 1.6, { pal: 'base', name: i ? "Disyunción (∨)" : "Conjunción (∧)", d: 0.3 }));
    for (const a of inP) for (const b of gP) setRod(rod(gg, { r: 0.05, pal: 'ink', tone: 'mid', name: "Alambre" }), a.clone().add(V(1.1, 0, 0.15)), b.clone().add(V(-1.2, 0, 0.15)));
    const lg = asm('lamps', root, { title: "Las proposiciones compuestas", sub: "p ∧ q y p ∨ q" });
    const lP = [V(ox + 5.2, 7, 0.6), V(ox + 5.2, 3, 0.6)];
    const lamps = lP.map((p, i) => { const m = part(lg, new THREE.SphereGeometry(0.75, 32, 20), { name: M.OPEN_COLS[i][0], pos: p.toArray() }); return m; });
    gP.forEach((p, i) => setRod(rod(lg, { r: 0.05, pal: 'ink', tone: 'mid', name: "Alambre" }), p.clone().add(V(1.2, 0, 0.15)), lP[i].clone().add(V(-0.75, 0, -0.45))));
    let r = 0;
    const [p, q] = [0, 1].map(j => () => M.ROWS2[r][j]);
    labels.push(mark("<i>p</i>", inP[0].clone().add(V(0, 1.3, 0.3)), 'vec'), mark("<i>q</i>", inP[1].clone().add(V(0, 1.3, 0.3)), 'vec'),
      live(() => inP[0].clone().setZ(0.5), () => TV(p()), 'val'), live(() => inP[1].clone().setZ(0.5), () => TV(q()), 'val'),
      mark('∧', gP[0].clone().setZ(0.5), 'vec'), mark('∨', gP[1].clone().setZ(0.5), 'vec'),
      mark('and', gP[0].clone().add(V(0, -1.2, 0.3))), mark('or', gP[1].clone().add(V(0, -1.2, 0.3))),
      ...M.OPEN_COLS.map(([h, f], i) => live(() => lP[i].clone().add(V(2.6, 0, 0)), () => `${esc(h)} = ${TV(f(p(), q()))}`, f(p(), q()) ? "vec red" : "vec grey")),
      live(() => V(ox - 2.4, 0.7, 0.2), () => `fila ${r + 1} de 4`, 'val grey'));
    ups.push(s => {
      r = M.rowAt(M.T(s, 'open'), 'open');
      sw.forEach((m, j) => { paint(m, M.ROWS2[r][j] ? 'blue' : 'base'); m.position.z = M.ROWS2[r][j] ? 0.3 : 0.12; });
      lamps.forEach((m, i) => paint(m, M.OPEN_COLS[i][1](p(), q()) ? 'red' : 'base'));
    });
  }

  // a scene of one truth table read row by row; extra(t) adds to the update
  const tableScene = (key, cols, { title, sub, inputs = 2, after } = {}) => {
    const ox = ST[key];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const tg = asm(key + "Mesa", root, { title, sub });
    const T = truthTable(tg, labels, ox, cols, { inputs, name: title });
    const pg = asm(key + "Fila", root, { title: "La fila que se lee", sub: "una asignación de valores de verdad" });
    const ptr = pointer(pg);
    const st = { r: 0 };
    ups.push(s => { const t = M.T(s, key); st.r = M.rowAt(t, key); after?.(t, st); T.read(st.r); ptr.position.set(T.x0 - T.cw / 2 - 0.55, T.rowY(st.r), 0.3); });
    return { T, st, ox, tg };
  };

  // ---------- 1.1 propositions and connectives ----------
  {
    const { T, st, ox } = tableScene('table', M.COLS, { title: "Tabla de verdad", sub: "no, y, o, o exclusivo", inputs: 2 });
    labels.push(live(() => V(ox, 2.2, 0.2), () => `p = ${TV(M.ROWS2[st.r][0])}, q = ${TV(M.ROWS2[st.r][1])}:  ${M.COLS.slice(2).map(([h, f]) => `${esc(h)} = ${TV(f(...M.ROWS2[st.r]))}`).join(',  ')}`, 'val'));
    void T;
  }

  // ---------- 1.2 the conditional and its relatives ----------
  {
    const { T, st, ox, tg } = tableScene('cond', M.COND, { title: "El condicional", sub: "p → q, su recíproca, inversa y contrapositiva", inputs: 2 });
    // brackets under the columns that always agree: conditional with contrapositive (red), converse with inverse (grey)
    const yb = T.rowY(3) - T.ch / 2 - 0.35;
    const bracket = (a, b, pal, depth) => {
      const xa = T.G.cell(0, a).x, xb = T.G.cell(0, b).x, y = yb - depth;
      for (const [A, B] of [[V(xa, yb, 0.15), V(xa, y, 0.15)], [V(xa, y, 0.15), V(xb, y, 0.15)], [V(xb, y, 0.15), V(xb, yb, 0.15)]]) setRod(rod(tg, { r: 0.045, pal, tone: 'mid', name: "La misma columna" }), A, B);
      return V((xa + xb) / 2, y - 0.4, 0.2);
    };
    const b1 = bracket(2, 5, 'red', 1.3), b2 = bracket(3, 4, 'dark', 0.5);
    labels.push(mark('equivalent', b1), mark('equivalent', b2),
      ...M.COND_NAMES.map((n, j) => n ? mark(n, T.G.cell(-1, j).add(V(0, 0.75, 0)), 'mark') : null).filter(Boolean),
      live(() => V(ox - 5, T.rowY(3) - 1.0, 0.3), () => (st.r === M.FALSE_ROW ? "p → q falso: p verdadera, q falsa" : ''), "vec red"));
  }

  // ---------- 1.3 equivalence: De Morgan's laws ----------
  {
    const ox = ST.equiv;
    let eq = M.equivAt(0);
    const { T, tg } = tableScene('equiv', M.DEM, { title: "Las leyes de De Morgan", sub: "dos pares de columnas que siempre coinciden", inputs: 2,
      after: (t, st) => { eq = M.equivAt(t); st.r = eq.row; } });
    // a band over each matching pair of columns, rising in turn once the rows have been read
    const bands = M.DEM_PAIRS.map(([a, b], k) => {
      const xa = T.G.cell(0, a).x, xb = T.G.cell(0, b).x, w = xb - xa + T.cw + 0.3, h = 4 * (T.ch + 0.12) + 0.2;
      const m = part(tg, box(w, h, 0.04, 0.02), { pal: k ? 'blue' : 'red', tone: 'lo', name: `${M.DEM[a][0]} ≡ ${M.DEM[b][0]}`, pos: [(xa + xb) / 2, T.rowY(1.5), 0.02] });
      m.userData.home = null; return m;
    });
    labels.push(...M.DEM_PAIRS.map(([a, b], k) => live(() => ((k ? eq.pair2 : eq.pair1) > 0.5 ? V((T.G.cell(0, a).x + T.G.cell(0, b).x) / 2, T.rowY(3) - 1.2, 0.3) : null), () => `${esc(M.DEM[a][0])} ≡ ${esc(M.DEM[b][0])}`, k ? "vec blue" : "vec red")));
    ups.push(() => bands.forEach((m, k) => { const v = k ? eq.pair2 : eq.pair1; m.visible = v > 0.02; paint(m, k ? 'blue' : 'red', 0.3 * v); }));
    void ox;
  }

  // ---------- 1.4 predicates and quantifiers ----------
  {
    const ox = ST.quant, n = M.DOMAIN.length, cw = 1.5;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const dg = asm('domain', root, { title: "El dominio", sub: "x en {1, 2, …, 8}" });
    const x0 = ox - (n - 1) * (cw + 0.15) / 2, Y = [7.2, 3.6];
    const G = Y.map((y, k) => grid(dg, [x0, y, 0], 1, n, { cw, ch: 1.2, gap: 0.15, names: (i, j) => `${M.DOMAIN[j]}, evaluado con ${M.PREDS[k][0].split(':')[0]}` }));
    const pg = asm('quantPtr', root, { title: "Evaluar cada elemento", sub: "una afirmación universal necesita todos; una existencial necesita uno" });
    const ptr = token(pg, { pal: 'ink', r: 0.24, name: "Elemento que se evalúa" });
    let q = M.quantAt(0);
    labels.push(...Y.flatMap((y, k) => [mark(esc(M.PREDS[k][0]), V(x0 - cw / 2, y + 1.15, 0.2), 'board'), ...M.DOMAIN.map((x, j) => mark(String(x), G[k].cell(0, j), 'val'))]),
      live(() => (q.done || q.k === 1 ? V(ox, Y[0] - 1.25, 0.2) : null), () => `∀x P(x): verdadera, todos los elementos cumplen P`, "vec blue"),
      live(() => (q.k === 1 && q.done ? V(ox, Y[1] - 1.25, 0.2) : null), () => `∃x Q(x): verdadera (testigo ${M.witness(M.PREDS[1][1])})   ∀x Q(x): falsa (contraejemplo ${M.counter(M.PREDS[1][1])})`, "vec red"));
    ups.push(s => {
      q = M.quantAt(M.T(s, 'quant'));
      Y.forEach((_, k) => M.DOMAIN.forEach((x, j) => {
        const seen = k < q.k || (k === q.k && j < q.checked), ok = M.PREDS[k][1](x);
        G[k].paint(0, j, !seen ? 'paper' : ok ? 'blue' : x === M.counter(M.PREDS[k][1]) ? 'red' : 'base');
      }));
      ptr.visible = q.at >= 0 && !q.done;
      if (ptr.visible) ptr.position.copy(G[q.k].cell(0, q.at, 0)).add(V(0, 1.0, 0.4));
    });
  }

  // ---------- 1.5 rules of inference ----------
  {
    const ox = ST.infer;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const ag = asm('argument', root, { title: "Un argumento", sub: "premisas arriba de la línea, la conclusión abajo" });
    const cards = [0, 1, 2].map(i => { const m = tile(ag, [0, 0, 0], 4.6, 1.3, { name: i < 2 ? `Premisa ${i + 1}` : "Conclusión", d: 0.25 }); m.userData.home = null; return m; });
    const Ys = [8.0, 6.3, 3.6], X = ox - 2.5;
    setRod(rod(ag, { r: 0.05, pal: 'ink', tone: 'mid', name: "Línea de «por lo tanto»" }), V(X - 2.8, 4.95, 0.2), V(X + 2.8, 4.95, 0.2));
    const tg = asm('ruleTable', root, { title: "La revisión", sub: "¿hay una fila con las premisas verdaderas y la conclusión falsa?" });
    const chk = tile(tg, [ox + 5.6, 5.8, 0], 5.6, 4.4, { pal: 'base', name: "Comprobación de validez", d: 0.12 });
    void chk;
    let st = M.inferAt(0);
    const R = () => M.RULES[st.k];
    labels.push(live(() => (st.p1 > 0.5 ? cards[0].position.clone().setZ(0.6) : null), () => esc(R()[1][0]), 'vec'),
      live(() => (st.p2 > 0.5 ? cards[1].position.clone().setZ(0.6) : null), () => esc(R()[1][1]), 'vec'),
      live(() => (st.c > 0.5 ? cards[2].position.clone().setZ(0.6) : null), () => `∴ ${esc(R()[2])}`, M.valid(R()) ? "vec blue" : "vec red"),
      live(() => V(X - 2.3, 9.3, 0.2), () => R()[0], 'board'),
      live(() => V(ox + 3.2, 7.4, 0.3), () => "filas con todas las premisas verdaderas:", 'mark'),
      live(() => (st.c > 0.5 ? V(ox + 3.2, 6.4, 0.3) : null), () => M.ROWS2.filter(([p, q]) => R()[3](p, q).every(Boolean)).map(([p, q]) => `p ${TV(p)}, q ${TV(q)} → ${esc(R()[2])} ${TV(R()[4](p, q))}`).join('<br>'), 'val'),
      live(() => (st.c > 0.5 ? V(ox + 3.2, 4.3, 0.3) : null), () => (M.valid(R()) ? "válido: ninguna fila lo rompe" : "inválido: una fila lo rompe"), M.valid(R()) ? "vec blue" : "vec red"));
    ups.push(s => {
      st = M.inferAt(M.T(s, 'infer'));
      const ins = [st.p1, st.p2, st.c];
      cards.forEach((m, i) => { m.position.set(X - (1 - ins[i]) * 1.2, Ys[i], 0.125); m.visible = ins[i] > 0.02 && st.fade > 0.02; });
      paint(cards[2], M.valid(R()) ? 'blue' : 'red');
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
