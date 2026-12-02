// Electric Circuits network solver: modified nodal analysis over complex numbers, so the same code solves a dc circuit
// (ω = 0, every value real) and a phasor circuit (ω > 0). Models call it to get every node voltage and source current
// they print; the practice checks re-derive the same answers another way (mesh currents, divider rules, formulas).
// Pure functions, no three.js. Node 0 is the reference (ground).
//
// elements (nodes are integers, 0 = ground):
//   { k: 'R', a, b, R }            resistor (ohms)                  { k: 'L', a, b, L }   inductor (henries)
//   { k: 'C', a, b, C }            capacitor (farads)               { k: 'Z', a, b, Z: [re, im] }  any impedance
//   { k: 'V', p, m, V, id }        voltage source, v_p − v_m = V (V real or [re, im]); its current (p → m inside) is i[id]
//   { k: 'I', from, to, I }        current source pushing I from node `from` through itself into node `to`
//   { k: 'G', from, to, cp, cm, g } VCCS: g·(v_cp − v_cm) pushed from `from` into `to`
//   { k: 'E', p, m, cp, cm, mu, id } VCVS: v_p − v_m = mu·(v_cp − v_cm)
//   { k: 'F', from, to, ctl, beta } CCCS: beta·i[ctl] pushed from `from` into `to` (ctl: a V source's id)
//   { k: 'H', p, m, ctl, r, id }    CCVS: v_p − v_m = r·i[ctl]
//   { k: 'O', p, m, out, id }       ideal op amp (nullor): v_p = v_m, any output current

// ---------- complex arithmetic on [re, im] ----------
export const cx = (re, im = 0) => [re, im];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
export const abs = a => Math.hypot(a[0], a[1]);
export const arg = a => Math.atan2(a[1], a[0]);
export const polar = (m, th) => [m * Math.cos(th), m * Math.sin(th)];
export const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const C = v => Array.isArray(v) ? v : [v, 0];

// an element's impedance at angular frequency w (an inductor at dc is a short, a capacitor an open)
export function Zof(e, w) {
  if (e.k === 'R') return [e.R, 0];
  if (e.k === 'L') return [0, w * e.L];
  if (e.k === 'C') return w ? [0, -1 / (w * e.C)] : [Infinity, 0];
  return C(e.Z);
}

// solve A x = b by Gaussian elimination with partial pivoting (complex)
export function gauss(A, b) {
  const n = b.length, M = A.map((r, i) => [...r.map(C), C(b[i])]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (abs(M[r][c]) > abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    if (abs(M[c][c]) < 1e-14) throw new Error("net: सिंगुलर परिपथ (अद्वितीय हल नहीं)");
    for (let r = 0; r < n; r++) if (r !== c) { const k = div(M[r][c], M[c][c]); for (let j = c; j <= n; j++) M[r][j] = sub(M[r][j], mul(k, M[c][j])); }
  }
  return M.map((r, i) => div(r[n], r[i]));
}

// solve a circuit: nodes 1..n, at angular frequency w (0 for dc). Returns { v(node), i(id), raw } with complex values,
// and vr / ir for the real parts (dc).
export function solve(els, w = 0) {
  const n = Math.max(0, ...els.flatMap(e => [e.a, e.b, e.p, e.m, e.from, e.to, e.cp, e.cm, e.out].filter(x => x !== undefined)));
  const extra = els.filter(e => 'VEHO'.includes(e.k) || (e.k === 'L' && !w));   // a dc inductor is a 0 V source
  const N = n + extra.length, A = Array.from({ length: N }, () => Array.from({ length: N }, () => [0, 0])), b = Array.from({ length: N }, () => [0, 0]);
  const at = (r, c, v) => { if (r > 0 && c > 0) A[r - 1][c - 1] = add(A[r - 1][c - 1], C(v)); };
  const atRow = (r, c, v) => { if (c > 0) A[r][c - 1] = add(A[r][c - 1], C(v)); };   // r: an absolute row
  const rhs = (r, v) => { if (r > 0) b[r - 1] = add(b[r - 1], C(v)); };
  const ids = {}; extra.forEach((e, j) => { ids[e.id ?? `_${j}`] = n + j; });
  els.forEach(e => {
    if ('RCZ'.includes(e.k) || (e.k === 'L' && w)) {
      const Z = Zof(e, w); if (!Number.isFinite(Z[0])) return;
      const Y = div([1, 0], Z); at(e.a, e.a, Y); at(e.b, e.b, Y); at(e.a, e.b, [-Y[0], -Y[1]]); at(e.b, e.a, [-Y[0], -Y[1]]);
    } else if (e.k === 'I') { rhs(e.from, [-C(e.I)[0], -C(e.I)[1]]); rhs(e.to, e.I); }
    else if (e.k === 'G') { const g = C(e.g), ng = [-g[0], -g[1]]; at(e.from, e.cp, g); at(e.from, e.cm, ng); at(e.to, e.cp, ng); at(e.to, e.cm, g); }
  });
  extra.forEach((e, j) => {
    const r = n + j, p = e.k === 'L' ? e.a : e.p, m = e.k === 'L' ? e.b : e.m;
    if (e.k === 'O') { atRow(r, e.p, 1); atRow(r, e.m, -1); if (e.out > 0) A[e.out - 1][r] = add(A[e.out - 1][r], [1, 0]); return; }
    // the branch current leaves p's node into the element and comes out at m
    if (p > 0) A[p - 1][r] = add(A[p - 1][r], [1, 0]); if (m > 0) A[m - 1][r] = add(A[m - 1][r], [-1, 0]);
    atRow(r, p, 1); atRow(r, m, -1);
    if (e.k === 'V') b[r] = C(e.V);
    if (e.k === 'E') { atRow(r, e.cp, [-e.mu, 0]); atRow(r, e.cm, [e.mu, 0]); }
    if (e.k === 'H') A[r][ids[e.ctl]] = add(A[r][ids[e.ctl]], [-e.r, 0]);
  });
  els.forEach(e => { if (e.k === 'F') { const c = ids[e.ctl]; if (e.to > 0) A[e.to - 1][c] = add(A[e.to - 1][c], [-e.beta, 0]); if (e.from > 0) A[e.from - 1][c] = add(A[e.from - 1][c], [e.beta, 0]); } });
  const x = gauss(A, b);
  const v = k => k > 0 ? x[k - 1] : [0, 0];
  // a V source's current, as the passive convention reads it: into its + terminal is positive. The MNA unknown is the
  // current entering p from the circuit side inside the element, i.e. flowing p → m through the source.
  const i = id => x[ids[id]];
  return { v, i, vr: k => v(k)[0], ir: id => i(id)[0], x, n };
}

// the current through a two-terminal element from a to b, at w
export const thru = (S, e, w = 0) => div(sub(S.v(e.a), S.v(e.b)), Zof(e, w));
// resistors in series and in parallel
export const ser = (...R) => R.reduce((s, r) => s + r, 0);
export const par = (...R) => 1 / R.reduce((s, r) => s + 1 / r, 0);
