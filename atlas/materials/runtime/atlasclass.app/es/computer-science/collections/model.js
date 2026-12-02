// Data collections: every program the pages quote and the figure runs, as its source (an array of lines) and a JS run
// of the same steps. A run records frames: after each step, where every value tile is (column c, row r, in slots),
// its hue, the line running, the pointers (i, j, low, high …), notes and the readout. The figure plays the frames on a
// loop, one step every STEP[scene] seconds, easing each tile from where it was to where it is; with reduced motion each
// scene holds its still (STILL, a frame index). Data sets and values are hypothetical.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));

// ---------- the recorder ----------
// set(id, o) changes a tile (c, r, v, hue, w, op; from: [c, r] = where a new tile flies in from); snap(o) records a frame
function film() {
  const F = [], T = {};
  const f = {
    F,
    set(id, o) { T[id] = { hue: 'paper', ...T[id], ...o }; return f; },
    del(id) { delete T[id]; return f; },
    get: id => T[id],
    snap(o = {}) { F.push({ tiles: JSON.parse(JSON.stringify(T)), ptr: [], notes: [], line: {}, ro: '', n: {}, ...o }); for (const t of Object.values(T)) delete t.from; return f; },
    hold(k) { const last = F[F.length - 1]; for (let i = 0; i < k; i++) F.push(last); return f; },
  };
  return f;
}
// two runs side by side, step for step: the shorter holds its last frame
function together(A, B) {
  return Array.from({ length: Math.max(A.length, B.length) }, (_, k) => {
    const a = A[Math.min(k, A.length - 1)], b = B[Math.min(k, B.length - 1)];
    return { tiles: { ...a.tiles, ...b.tiles }, ptr: [...a.ptr, ...b.ptr], notes: [...a.notes, ...b.notes], line: { ...a.line, ...b.line }, n: { ...a.n, ...b.n }, ro: [a.ro, b.ro].filter(Boolean).join('\n') };
  });
}
const P = (k, name, c, r, hue = 'red', lane = 0, dir = 'up') => ({ k, name, c, r, hue, lane, dir });

// ---------- opener (and 4.15): insertion sort, shifting the sorted part right to open a hole for each key ----------
export const COVER = [5, 2, 8, 1, 9, 3, 7, 4];
export const INSERTION = [
  "for (int j = 1; j < a.length; j++)",
  '{',
  "  int key = a[j];",
  "  int i = j - 1;",
  "  while (i >= 0 && a[i] > key)",
  '  {',
  "    a[i + 1] = a[i];",
  '    i--;',
  '  }',
  "  a[i + 1] = key;",
  '}',
];
// the sort itself, counting comparisons a[i] > key: the numbers the pages quote
export function insertionSort(A) {
  const a = [...A]; let cmp = 0, shifts = 0;
  for (let j = 1; j < a.length; j++) {
    const key = a[j]; let i = j - 1;
    while (i >= 0 && (cmp++, a[i] > key)) { a[i + 1] = a[i]; i--; shifts++; }
    a[i + 1] = key;
  }
  return { a, cmp, shifts };
}
// its film: the key lifts (red), each comparison either shifts a[i] right into the hole or drops the key in (blue: sorted)
function insertionFilm(A, { r = 0, p = '', ptrs = false, notes = true, tag = "ordenamiento por inserción" } = {}) {
  const f = film(), a = A.map((v, k) => ({ id: p + k, v })); let cmp = 0;
  a.forEach((t, c) => f.set(t.id, { c, r, v: t.v, hue: c < 1 ? 'blue' : 'paper' }));
  const ro = () => cmp === 1 ? `${tag}: 1 comparación` : `${tag}: ${cmp} comparaciones`;
  const note = () => notes ? [{ k: p + 'n', html: ro(), c: A.length + 0.2, r, cls: 'board' }] : [];
  const pt = (j, i) => ptrs ? [P(p + 'j', 'j', j, r), ...(i >= 0 ? [P(p + 'i', 'i', i, r, 'blue', 1)] : [])] : [];
  f.snap({ ro: ro(), notes: note() });
  for (let j = 1; j < a.length; j++) {
    const key = a[j]; let i = j - 1;
    f.set(key.id, { r: r - 1.15, hue: 'red' }).snap({ ro: ro(), ptr: pt(j, i), notes: note() });
    while (i >= 0) {
      cmp++;
      if (!(a[i].v > key.v)) break;
      a[i + 1] = a[i]; f.set(a[i].id, { c: i + 1 }).set(key.id, { c: i }); i--;
      f.snap({ ro: ro(), ptr: pt(j, i), notes: note() });
    }
    a[i + 1] = key; f.set(key.id, { c: i + 1, r, hue: 'blue' });
    f.snap({ ro: ro(), ptr: pt(j, i), notes: note() });
  }
  return f.F;
}
export const COVER_SORT = insertionSort(COVER);
const coverF = insertionFilm(COVER, { notes: false });
coverF.push(...Array(3).fill(coverF[coverF.length - 1]));

// ---------- 4.1–4.2 a data set: one record at a time ----------
// hypothetical: a step-counting app's records for one day; null is a missing value. Names are withheld (privacy).
export const DATA = [
  { age: '18–34', steps: 8200 }, { age: '18–34', steps: 11050 }, { age: '35–54', steps: 6400 }, { age: '18–34', steps: null },
  { age: '35–54', steps: 7300 }, { age: '18–34', steps: 9600 },
];
export const DATA_MISSING_AGE = "55 o más";
// the average of the values that are there, reading each record once
export function dataRun(D) {
  const out = []; let total = 0, count = 0;
  for (const d of D) { if (d.steps !== null) { total += d.steps; count++; } out.push({ total, count, skipped: d.steps === null }); }
  return { steps: out, total, count, avg: total / count };
}
export const DATA_RUN = dataRun(DATA);
export const DATA_STEP = 1.6;   // seconds per record (its own clock: this scene is not a frame film)
export const DATA_RUN_S = (DATA.length + 3) * DATA_STEP;

// ---------- 4.3 creating an array, and an index past the end ----------
export const CREATE = [
  "int[] scores = new int[5];",
  "scores[0] = 90;",
  "scores[3] = 75;",
  "scores[4] = scores[0] + 5;",
  "int n = scores.length;",
  "scores[n] = 60;",
];
export function createRun() {
  const s = new Array(5).fill(0); s[0] = 90; s[3] = 75; s[4] = s[0] + 5; const n = s.length;
  return { scores: s, n, bad: n, error: 'ArrayIndexOutOfBoundsException' };
}
export const CREATE_RUN = createRun();
export const DEFAULTS = [['int', '0'], ['double', '0.0'], ['boolean', 'false'], ["Cuerda", 'null']];
function createFilm() {
  const f = film(), R = CREATE_RUN;
  for (let c = 0; c < 5; c++) f.set('s' + c, { c, r: 0, v: 0, op: 0 });
  f.snap({ n: { s: 0 }, ro: "aún no hay arreglo" });
  for (let c = 0; c < 5; c++) f.set('s' + c, { op: 1, hue: 'red' });
  f.snap({ line: { m: 0 }, n: { s: 5 }, ro: "scores.length 5   cada elemento 0" });
  const put = (line, k, v, from) => { for (let c = 0; c < 5; c++) f.set('s' + c, { hue: 'paper' }); f.set('s' + k, { hue: 'red' }); f.set('s' + k + 'v' + line, { c: k, r: 0, v, hue: 'red', from }); f.del('s' + k); return 's' + k + 'v' + line; };
  const ids = {};
  ids[0] = put(1, 0, 90, [0, -1.6]); f.snap({ line: { m: 1 }, n: { s: 5 }, ro: "scores[0] = 90" });
  f.set(ids[0], { hue: 'paper' }); ids[3] = put(2, 3, 75, [3, -1.6]); f.snap({ line: { m: 2 }, n: { s: 5 }, ro: "scores[3] = 75" });
  f.set(ids[3], { hue: 'paper' }); ids[4] = put(3, 4, R.scores[4], [0, 0]); f.snap({ line: { m: 3 }, n: { s: 5 }, ro: `scores[4] = 90 + 5 = ${R.scores[4]}` });
  f.set(ids[4], { hue: 'paper' }).set('n', { c: 7.3, r: 0, v: R.n, hue: 'blue', from: [2, 0] });
  f.snap({ line: { m: 4 }, n: { s: 5 }, ro: `n = scores.length = ${R.n}` });
  f.set('n', { hue: 'paper' }).set('bad', { c: R.bad, r: 0, v: 60, hue: 'red', from: [R.bad, -1.6] });
  f.snap({ line: { m: 5 }, n: { s: 5 }, notes: [{ k: 'x', html: R.error, c: R.bad, r: 1.55 }], ptr: [P('n', 'n', R.bad, 0)], ro: `scores[${R.bad}]: los índices van de 0 a ${R.n - 1}
${R.error}` });
  f.hold(2);
  return f.F;
}

// ---------- 4.4 traversals: an indexed for loop changes the array; an enhanced for loop's variable is a copy ----------
export const TRAV_A = [3, 1, 4, 2];
export const TRAV_INDEXED = ["for (int i = 0; i < a.length; i++)", "  a[i] = a[i] * 2;"];
export const TRAV_ENHANCED = ["for (int v : b)", "  v = v * 2;"];
export const travRun = A => ({ a: A.map(v => v * 2), b: [...A] });
export const TRAV_RUN = travRun(TRAV_A);
export const TRAV_ROW2 = 4.6;
function travFilm() {
  const f = film(), A = TRAV_A, n = A.length;
  A.forEach((v, c) => { f.set('a' + c, { c, r: 0, v }); f.set('b' + c, { c, r: TRAV_ROW2, v }); });
  f.snap({ ro: "a y b guardan los mismos cuatro valores" });
  let prev = null;
  for (let k = 0; k < n; k++) {
    if (prev) f.del(prev);
    f.set('a' + k, { hue: 'red' }); f.set('v' + k, { c: n + 1.6, r: TRAV_ROW2, v: A[k], hue: 'blue', from: [k, TRAV_ROW2] }); prev = 'v' + k;
    f.snap({ line: { a: 0, b: 0 }, ptr: [P('i', 'i', k, 0)], ro: `i = ${k}
v = ${A[k]}, una copia de b[${k}]` });
    f.set('a' + k, { v: A[k] * 2 }); f.set('v' + k, { v: A[k] * 2, hue: 'red' });
    f.snap({ line: { a: 1, b: 1 }, ptr: [P('i', 'i', k, 0)], ro: `a[${k}] = ${A[k] * 2}
v = ${A[k] * 2}, b[${k}] sigue en ${A[k]}` });
    f.set('a' + k, { hue: 'blue' });
  }
  f.del(prev).snap({ ro: `a: ${TRAV_RUN.a.join(', ')}   b: ${TRAV_RUN.b.join(', ')}` }).hold(2);
  return f.F;
}

// ---------- 4.5 standard algorithms: the maximum, then reverse in place ----------
export const ALGO_A = [4, 9, 2, 7, 5];
export const MAX_CODE = ["int max = a[0];", "for (int i = 1; i < a.length; i++)", "  if (a[i] > max)", "    max = a[i];"];
export const REVERSE_CODE = ["for (int i = 0; i < a.length / 2; i++)", '{', "  int temp = a[i];", "  a[i] = a[a.length - 1 - i];", "  a[a.length - 1 - i] = temp;", '}'];
export const algoRun = A => ({ max: Math.max(...A), reversed: [...A].reverse(), swaps: Math.floor(A.length / 2) });
export const ALGO_RUN = algoRun(ALGO_A);
function algoFilm() {
  const f = film(), a = [...ALGO_A], n = a.length, id = a.map((_, c) => 'a' + c), M = 7.0, T = 7.0;
  a.forEach((v, c) => f.set(id[c], { c, r: 0, v }));
  f.snap({ ro: 'a: ' + a.join(', ') });
  let max = a[0], mid = 'm0';
  f.set(mid, { c: M, r: 0, v: max, hue: 'blue', from: [0, 0] }).snap({ line: { m: 0 }, ro: `max = a[0] = ${max}` });
  for (let i = 1; i < n; i++) {
    f.set(id[i], { hue: 'red' }).snap({ line: { m: 2 }, ptr: [P('i', 'i', i, 0)], ro: `i = ${i}   ¿es ${a[i]} > ${max}? ${a[i] > max}` });
    if (a[i] > max) { max = a[i]; f.del(mid); mid = 'm' + i; f.set(mid, { c: M, r: 0, v: max, hue: 'blue', from: [i, 0] }).snap({ line: { m: 3 }, ptr: [P('i', 'i', i, 0)], ro: `max = a[${i}] = ${max}` }); }
    f.set(id[i], { hue: 'paper' });
  }
  f.snap({ ro: `el máximo es ${max}` });
  f.del(mid);
  // reverse: three assignments a swap, each one a value copied into a place
  let tmpId = null;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const j = n - 1 - i;
    if (tmpId) f.del(tmpId);
    tmpId = 't' + i; f.set(tmpId, { c: T, r: 1.5, v: a[i], hue: 'blue', from: [i, 0] }).set(id[i], { hue: 'red' });
    f.snap({ line: { r: 2 }, ptr: [P('i', 'i', i, 0), P('j', "a.length − 1 − i", j, 0, 'blue')], ro: `temp = a[${i}] = ${a[i]}` });
    f.del(id[i]); id[i] = 'a' + i + 'x' + i; a[i] = a[j]; f.set(id[i], { c: i, r: 0, v: a[i], hue: 'red', from: [j, 0] });
    f.snap({ line: { r: 3 }, ptr: [P('i', 'i', i, 0), P('j', "a.length − 1 − i", j, 0, 'blue')], ro: `a[${i}] = a[${j}] = ${a[i]}` });
    f.del(id[j]); id[j] = 'a' + j + 'x' + i; a[j] = f.get(tmpId).v; f.set(id[j], { c: j, r: 0, v: a[j], hue: 'red', from: [T, 1.5] }).set(id[i], { hue: 'blue' });
    f.snap({ line: { r: 4 }, ptr: [P('i', 'i', i, 0), P('j', "a.length − 1 − i", j, 0, 'blue')], ro: `a[${j}] = temp = ${a[j]}` });
    f.set(id[j], { hue: 'blue' });
  }
  f.del(tmpId).snap({ ro: 'reversed: ' + a.join(', ') }).hold(2);
  return f.F;
}

// ---------- 4.6 reading a text file token by token ----------
export const FILE_NAME = 'scores.txt';
export const FILE_ROW = 3.7;   // the sheet's first line of tokens, below the array
export const FILE_LINES = ['82 91', '77 68 95'];
export const FILE_CODE = [
  "File f = new File(\"scores.txt\");",
  "Scanner in = new Scanner(f);",
  "int[] scores = new int[5];",
  "int i = 0;",
  "while (in.hasNext())",
  '{',
  "  scores[i] = in.nextInt();",
  '  i++;',
  '}',
  'in.close();',
];
export const fileTokens = L => L.join(' ').split(' ').map(Number);
export const FILE_TOKENS = fileTokens(FILE_LINES);
// where each token sits on the sheet: its line and its place in the line
const tokPos = (() => { const out = []; FILE_LINES.forEach((l, li) => l.split(' ').forEach((_, k) => out.push([k * 1.1, FILE_ROW + li * 1.0]))); return out; })();
function fileFilm() {
  const f = film(), T = FILE_TOKENS;
  T.forEach((v, k) => f.set('t' + k, { c: tokPos[k][0], r: tokPos[k][1], v, hue: 'base' }));
  f.snap({ n: { s: 0 }, ro: `${FILE_NAME}: ${T.length} tokens` });
  f.snap({ line: { m: 1 }, n: { s: 0 }, ro: "el archivo está abierto para lectura" });
  for (let c = 0; c < T.length; c++) f.set('z' + c, { c, r: 0, v: 0, hue: 'paper' });
  f.snap({ line: { m: 2 }, n: { s: T.length }, ro: "scores: cinco 0" });
  for (let i = 0; i < T.length; i++) {
    f.set('t' + i, { hue: 'red' }).snap({ line: { m: 4 }, n: { s: T.length }, ptr: [P('i', 'i', i, 0)], ro: `i = ${i}   hasNext() es true` });
    f.del('z' + i).set('t' + i, { c: i, r: 0 }).snap({ line: { m: 6 }, n: { s: T.length }, ptr: [P('i', 'i', i, 0)], ro: `nextInt() devuelve ${T[i]}
scores[${i}] = ${T[i]}` });
    f.set('t' + i, { hue: 'blue' }).snap({ line: { m: 7 }, n: { s: T.length }, ptr: [P('i', 'i', i + 1, 0)], ro: `i = ${i + 1}` });
  }
  f.snap({ line: { m: 4 }, n: { s: T.length }, ptr: [P('i', 'i', T.length, 0)], ro: "hasNext() es false: el ciclo termina" });
  f.snap({ line: { m: 9 }, n: { s: T.length }, ro: 'scores: ' + T.join(', ') + "   archivo cerrado" }).hold(2);
  return f.F;
}

// ---------- 4.7 wrapper classes: autoboxing, unboxing, and an Integer that cannot change ----------
export const WRAP_CODE = ["Integer x = 5;", "int y = x;", "x = x + 1;"];
export const wrapRun = () => { let x = 5; const y = x; x = x + 1; return { x, y }; };
export const WRAP_RUN = wrapRun();
function wrapFilm() {
  const f = film(), X = [0, 0], Y = [0, 2.4], A = [3.8, 0], B = [3.8, 2.4], R = WRAP_RUN;
  f.snap({ ro: "x y y: aún sin valores" });
  f.set('A', { c: A[0], r: A[1], v: 5, w: 1.8, hue: 'red', from: [A[0], A[1] - 1.4] });
  f.snap({ line: { m: 0 }, refs: [{ k: 'x', from: [X[0], X[1]], to: [A[0], A[1]] }], notes: [{ k: 'A', html: "Objeto Integer", c: A[0], r: A[1] - 0.9 }], ro: "autoboxing: el int 5 se empaqueta\nen un nuevo objeto Integer" });
  f.set('A', { hue: 'paper' }).set('y', { c: Y[0], r: Y[1], v: R.y, hue: 'red', from: [A[0], A[1]] });
  f.snap({ line: { m: 1 }, refs: [{ k: 'x', from: [X[0], X[1]], to: [A[0], A[1]] }], notes: [{ k: 'A', html: "Objeto Integer", c: A[0], r: A[1] - 0.9 }], ro: `unboxing: y recibe el int ${R.y}` });
  f.set('y', { hue: 'paper' }).set('B', { c: B[0], r: B[1], v: R.x, w: 1.8, hue: 'red', from: [A[0], A[1]] }).set('A', { hue: 'dark' });
  f.snap({ line: { m: 2 }, refs: [{ k: 'x', from: [X[0], X[1]], to: [B[0], B[1]] }], notes: [{ k: 'A', html: "sin cambios; ya nadie hace referencia a él", c: A[0], r: A[1] - 0.9 }, { k: 'B', html: "un nuevo objeto Integer", c: B[0], r: B[1] + 0.9 }], ro: `x + 1: se hace unboxing de 5, se suma 1 y se empaqueta
un nuevo Integer ${R.x}; y sigue en ${R.y}` });
  f.hold(3);
  return f.F;
}

// ---------- 4.8 ArrayList methods: elements shift, size changes ----------
export const ALIST_CODE = [
  "ArrayList<String> names = new ArrayList<String>();",
  'names.add("Ada");',
  'names.add("Lin");',
  'names.add("Raj");',
  "names.add(1, \"Bo\");",
  "String old = names.set(2, \"Kim\");",
  "String gone = names.remove(0);",
];
export function alistRun() {
  const L = []; L.push('Ada'); L.push('Lin'); L.push('Raj'); L.splice(1, 0, 'Bo');
  const old = L[2]; L[2] = 'Kim'; const gone = L.splice(0, 1)[0];
  return { list: L, old, gone, size: L.length };
}
export const ALIST_RUN = alistRun();
function alistFilm() {
  const f = film(), L = [], V0 = 6.4;   // the variables old and gone sit right of the list
  const lay = () => L.forEach((t, c) => f.set(t.id, { c, r: 0 }));
  const sz = () => `size() ${L.length}   [${L.map(t => t.v).join(', ')}]`;
  f.snap({ n: { s: 0 }, ro: "una lista vacía: size() 0" });
  const add = (line, v, at = L.length) => { L.forEach(t => f.set(t.id, { hue: 'paper' })); const t = { id: v, v }; L.splice(at, 0, t); f.set(t.id, { c: at, r: 0, v, hue: 'red', from: [at, -1.6] }); lay(); f.snap({ line: { m: line }, n: { s: L.length }, ro: sz() }); };
  add(1, 'Ada'); add(2, 'Lin'); add(3, 'Raj');
  add(4, 'Bo', 1);
  L.forEach(t => f.set(t.id, { hue: 'paper' }));
  const was = L[2]; f.set(was.id, { c: V0, r: 0, hue: 'blue' }); L[2] = { id: 'Kim', v: 'Kim' }; f.set('Kim', { c: 2, r: 0, v: 'Kim', hue: 'red', from: [2, -1.6] });
  f.snap({ line: { m: 5 }, n: { s: L.length }, notes: [{ k: 'old', html: 'old', c: V0, r: -0.85 }], ro: `set devuelve "${was.v}"
${sz()}` });
  f.set('Kim', { hue: 'paper' });
  const g = L.splice(0, 1)[0]; f.set(g.id, { c: V0 + 1.6, r: 0, hue: 'blue' }); lay();
  f.snap({ line: { m: 6 }, n: { s: L.length }, notes: [{ k: 'old', html: 'old', c: V0, r: -0.85 }, { k: 'gone', html: 'gone', c: V0 + 1.6, r: -0.85 }], ro: `remove devuelve "${g.v}"
${sz()}` }).hold(3);
  return f.F;
}

// ---------- 4.9 removing while traversing: forward skips, backward does not ----------
export const SKIP_A = [3, 4, 8, 5, 7];
export const SKIP_FWD = ["for (int i = 0; i < nums.size(); i++)", "  if (nums.get(i) % 2 == 0)", '    nums.remove(i);'];
export const SKIP_BACK = ["for (int i = nums.size() - 1; i >= 0; i--)", "  if (nums.get(i) % 2 == 0)", '    nums.remove(i);'];
export function skipRun(A, back) {
  const L = [...A], checked = [];
  if (back) { for (let i = L.length - 1; i >= 0; i--) { checked.push(L[i]); if (L[i] % 2 === 0) L.splice(i, 1); } }
  else { for (let i = 0; i < L.length; i++) { checked.push(L[i]); if (L[i] % 2 === 0) L.splice(i, 1); } }
  return { list: L, checked, skipped: A.filter(v => !checked.includes(v)) };
}
export const SKIP_ROW2 = 5.0;
export const SKIP_F = skipRun(SKIP_A, false), SKIP_B = skipRun(SKIP_A, true);
function skipFilm(back, r, p) {
  const f = film(), L = SKIP_A.map((v, k) => ({ id: p + k, v })), key = p, seen = new Set();
  const lay = () => L.forEach((t, c) => f.set(t.id, { c, r, v: t.v }));
  const notes = () => L.filter(t => !seen.has(t.id) && skipped.has(t.v) && passed(t)).map(t => ({ k: p + 'sk' + t.id, html: "omitido: nunca se revisa", c: L.indexOf(t), r: r - 0.95 }));
  const skipped = new Set((back ? SKIP_B : SKIP_F).skipped);
  let i = back ? L.length - 1 : 0;
  const passed = t => !back && L.indexOf(t) < i;
  lay(); f.snap({ n: { [p]: L.length }, ro: '' });
  while (back ? i >= 0 : i < L.length) {
    const t = L[i]; seen.add(t.id);
    f.set(t.id, { hue: t.v % 2 === 0 ? 'red' : 'blue' });
    f.snap({ line: { [key]: 1 }, n: { [p]: L.length }, ptr: [P(p + 'i', 'i', i, r)], notes: notes(), ro: `${back ? 'backward' : 'forward'}: i = ${i}, get(i) = ${t.v}` });
    if (t.v % 2 === 0) {
      L.splice(i, 1); f.set(t.id, { r: r - 1.3, op: 0 }); lay();
      f.snap({ line: { [key]: 2 }, n: { [p]: L.length }, ptr: [P(p + 'i', 'i', i, r)], notes: notes(), ro: `${back ? 'backward' : 'forward'}: remove(${i}); size() ${L.length}` });
      f.del(t.id);
    } else f.set(t.id, { hue: 'blue' });
    i += back ? -1 : 1;
    f.snap({ line: { [key]: 0 }, n: { [p]: L.length }, ptr: [P(p + 'i', 'i', i, r)], notes: notes(), ro: `${back ? 'backward' : 'forward'}: i = ${i}` });
  }
  f.snap({ n: { [p]: L.length }, notes: notes(), ro: `${back ? 'backward' : 'forward'}: [${L.map(t => t.v).join(', ')}]` });
  return f.F;
}

// ---------- 4.10 an ArrayList algorithm: insert in order ----------
export const INSERT_START = [12, 25, 31, 40];
export const INSERT_VALS = [28, 45];
export const INSERT_CODE = [
  "public static void insertInOrder(ArrayList<Integer> list, int val)",
  '{',
  "  int i = 0;",
  "  while (i < list.size() && list.get(i) < val)",
  '    i++;',
  "  list.add(i, val);",
  '}',
];
export function insertRun(start, vals) {
  const L = [...start], at = [];
  for (const v of vals) { let i = 0; while (i < L.length && L[i] < v) i++; L.splice(i, 0, v); at.push(i); }
  return { list: L, at };
}
export const INSERT_RUN = insertRun(INSERT_START, INSERT_VALS);
export const INSERT_VAL = 7.6;   // the val cell, right of the list
function insertFilm() {
  const f = film(), L = INSERT_START.map(v => ({ id: 'L' + v, v })), lay = () => L.forEach((t, c) => f.set(t.id, { c, r: 0, v: t.v, hue: 'paper' }));
  lay(); f.snap({ n: { s: L.length }, ro: `lista: [${L.map(t => t.v).join(', ')}]` });
  for (const v of INSERT_VALS) {
    f.set('v' + v, { c: INSERT_VAL, r: 0, v, hue: 'red', from: [INSERT_VAL, 1.6] });
    let i = 0;
    for (;;) {
      const ok = i < L.length && L[i].v < v;
      if (i < L.length) f.set(L[i].id, { hue: ok ? 'blue' : 'red' });
      f.snap({ line: { m: 3 }, n: { s: L.length }, ptr: [P('i', 'i', i, 0)], ro: i < L.length ? `val = ${v}, i = ${i}
¿es ${L[i].v} < ${v}? ${ok}` : `val = ${v}, i = ${i}
i == size(): se detiene` });
      if (!ok) break;
      i++;
    }
    L.splice(i, 0, { id: 'v' + v, v }); lay(); f.set('v' + v, { hue: 'red' });
    f.snap({ line: { m: 5 }, n: { s: L.length }, ptr: [P('i', 'i', i, 0)], ro: `add(${i}, ${v})
size() ${L.length}` });
  }
  lay(); f.snap({ n: { s: L.length }, ro: `lista: [${L.map(t => t.v).join(', ')}]` }).hold(2);
  return f.F;
}

// ---------- 4.11 a 2D array: an array of row arrays ----------
export const GRID_CODE = ["int[][] grid = new int[3][4];", "grid[1][2] = 7;", "int[] row = grid[1];", "row[0] = 5;", "int r = grid.length;", "int c = grid[0].length;"];
export function gridRun() {
  const g = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; g[1][2] = 7; const row = g[1]; row[0] = 5;
  return { grid: g, r: g.length, c: g[0].length };
}
export const GRID_RUN = gridRun();
export const GX = 2.2, GRID_ROWVAR = GX + 5.4;   // the rows start right of the outer array; the variable row right of them
function gridFilm() {
  const f = film(), R = GRID_RUN, o = (r, c) => 'g' + r + c, refs = (more = []) => [0, 1, 2].map(r => ({ k: 'o' + r, from: [0, r * 1.25], to: [GX - 0.55, r * 1.25] })).concat(more);
  const all = (op, hue = 'paper') => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) f.set(o(r, c), { c: GX + c, r: r * 1.25, v: 0, op, hue }); for (let r = 0; r < 3; r++) f.set('o' + r, { c: 0, r: r * 1.25, v: '•', op, hue: 'base' }); };
  all(0); f.snap({ refs: [], ro: "aún no hay arreglo" });
  all(1); f.snap({ line: { m: 0 }, refs: refs(), ro: "3 filas, cada una un int[4] de 0" });
  f.set(o(1, 2), { v: 7, hue: 'red' }); f.snap({ line: { m: 1 }, refs: refs(), ptr: [P('r', '1', -0.6, 1.25, 'blue', 0, 'right'), P('c', '2', GX + 2, 2.5, 'red')], ro: "grid[1][2] = 7: fila 1, columna 2" });
  f.set(o(1, 2), { hue: 'paper' }).set('row', { c: GRID_ROWVAR, r: 1.25, v: '•', hue: 'blue', from: [0, 1.25] });
  const rowRef = { k: 'row', from: [GRID_ROWVAR, 1.25], to: [GX + 3.5, 1.25] };
  f.snap({ line: { m: 2 }, refs: refs([rowRef]), ro: "row hace referencia a grid[1] mismo:\nel mismo arreglo, no una copia" });
  f.set(o(1, 0), { v: 5, hue: 'red' }); f.snap({ line: { m: 3 }, refs: refs([rowRef]), ro: "row[0] = 5 también cambia grid[1][0]" });
  f.set(o(1, 0), { hue: 'paper' }); for (let r = 0; r < 3; r++) f.set('o' + r, { hue: 'blue' });
  f.snap({ line: { m: 4 }, refs: refs([rowRef]), ro: `grid.length = ${R.r} filas` });
  for (let r = 0; r < 3; r++) f.set('o' + r, { hue: 'base' }); for (let c = 0; c < 4; c++) f.set(o(0, c), { hue: 'blue' });
  f.snap({ line: { m: 5 }, refs: refs([rowRef]), ro: `grid[0].length = ${R.c} columnas` }).hold(2);
  return f.F;
}

// ---------- 4.12 row-major and column-major order ----------
export const ORDER_G = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
export const ROW_MAJOR = ["for (int r = 0; r < g.length; r++)", "  for (int c = 0; c < g[0].length; c++)", "    System.out.print(g[r][c] + \" \");"];
export const COL_MAJOR = ["for (int c = 0; c < g[0].length; c++)", "  for (int r = 0; r < g.length; r++)", "    System.out.print(g[r][c] + \" \");"];
export function orderRun(G) {
  const row = [], col = [];
  for (let r = 0; r < G.length; r++) for (let c = 0; c < G[0].length; c++) row.push(G[r][c]);
  for (let c = 0; c < G[0].length; c++) for (let r = 0; r < G.length; r++) col.push(G[r][c]);
  return { row, col };
}
export const ORDER_RUN = orderRun(ORDER_G);
export const ORDER_GAP = 6.8;   // the column-major grid sits this far right
function orderFilm() {
  const f = film(), G = ORDER_G, R = G.length, C = G[0].length, id = (p, r, c) => p + r + '_' + c;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { f.set(id('a', r, c), { c, r, v: G[r][c] }); f.set(id('b', r, c), { c: ORDER_GAP + c, r, v: G[r][c] }); }
  f.snap({ ro: "orden por filas (izquierda) y por columnas (derecha)" });
  let last = null;
  for (let k = 0; k < R * C; k++) {
    const ar = Math.floor(k / C), ac = k % C, bc = Math.floor(k / R), br = k % R;
    if (last) { f.set(last[0], { hue: 'blue' }); f.set(last[1], { hue: 'blue' }); }
    last = [id('a', ar, ac), id('b', br, bc)];
    f.set(last[0], { hue: 'red' }); f.set(last[1], { hue: 'red' });
    f.snap({ line: { a: 2, b: 2 }, notes: [{ k: 'oa', html: ORDER_RUN.row.slice(0, k + 1).join(' '), c: -0.4, r: R + 1.6, cls: 'code' }, { k: 'ob', html: ORDER_RUN.col.slice(0, k + 1).join(' '), c: ORDER_GAP - 0.4, r: R + 1.6, cls: 'code' }],
      ptr: [P('ar', 'r ' + ar, -0.6, ar, 'blue', 0, 'right'), P('ac', 'c ' + ac, ac, R - 1, 'red'), P('br', 'r ' + br, ORDER_GAP - 0.6, br, 'blue', 0, 'right'), P('bc', 'c ' + bc, ORDER_GAP + bc, R - 1, 'red')],
      ro: `por filas g[${ar}][${ac}]
por columnas g[${br}][${bc}]` });
  }
  f.set(last[0], { hue: 'blue' }); f.set(last[1], { hue: 'blue' });
  f.snap({ notes: [{ k: 'oa', html: ORDER_RUN.row.join(' '), c: -0.4, r: R + 1.6, cls: 'code' }, { k: 'ob', html: ORDER_RUN.col.join(' '), c: ORDER_GAP - 0.4, r: R + 1.6, cls: 'code' }], ro: "cada elemento visitado una vez, en dos órdenes" }).hold(2);
  return f.F;
}

// ---------- 4.13 a 2D array algorithm: the sum of each column ----------
export const GSUM_G = [[3, 8, 1, 6], [5, 2, 9, 4], [7, 0, 2, 5]];
export const GSUM_CODE = ["int[] sums = new int[grid[0].length];", "for (int c = 0; c < grid[0].length; c++)", "  for (int r = 0; r < grid.length; r++)", "    sums[c] += grid[r][c];"];
export const colSums = G => G[0].map((_, c) => G.reduce((s, row) => s + row[c], 0));
export const GSUM_RUN = colSums(GSUM_G);
export const GSUM_ROW = 4.0;   // the sums array's row, below the grid
function gsumFilm() {
  const f = film(), G = GSUM_G, R = G.length, C = G[0].length, s = new Array(C).fill(0);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) f.set('g' + r + c, { c, r, v: G[r][c] });
  f.snap({ n: { s: 0 }, ro: '' });
  for (let c = 0; c < C; c++) f.set('s' + c, { c, r: GSUM_ROW, v: 0 });
  f.snap({ line: { m: 0 }, n: { s: C }, ro: "sums: cuatro 0" });
  let tmp = null;
  for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) {
    if (tmp) f.del(tmp);
    s[c] += G[r][c]; tmp = 'x' + r + c;
    for (let k = 0; k < R; k++) for (let j = 0; j < C; j++) f.set('g' + k + j, { hue: j < c || (j === c && k < r) ? 'blue' : 'paper' });
    f.set('g' + r + c, { hue: 'red' }).set(tmp, { c, r: GSUM_ROW - 0.9, v: G[r][c], hue: 'red', from: [c, r] }).set('s' + c, { v: s[c], hue: 'blue' });
    f.snap({ line: { m: 3 }, n: { s: C }, ptr: [P('c', 'c ' + c, c, GSUM_ROW, 'red'), P('r', 'r ' + r, -0.6, r, 'blue', 0, 'right')], ro: `c = ${c}, r = ${r}
sums[${c}] += ${G[r][c]} → ${s[c]}` });
  }
  f.del(tmp);
  for (let k = 0; k < R; k++) for (let j = 0; j < C; j++) f.set('g' + k + j, { hue: 'paper' });
  f.snap({ n: { s: C }, ro: 'sums: ' + s.join(', ') }).hold(2);
  return f.F;
}

// ---------- 4.14 linear search ----------
export const LIN_A = [12, 5, 31, 8, 17, 26, 3, 20];
export const LIN_T = [17, 9];
export const LIN_TC = 9.4;   // the target cell, right of the array
export const LINEAR_CODE = [
  "public static int linearSearch(int[] arr, int target)",
  '{',
  "  for (int i = 0; i < arr.length; i++)",
  "    if (arr[i] == target)",
  "      return i;",
  "  return -1;",
  '}',
];
export function linearSearch(A, t) { let cmp = 0; for (let i = 0; i < A.length; i++) { cmp++; if (A[i] === t) return { at: i, cmp }; } return { at: -1, cmp }; }
function linearFilm() {
  const f = film(), A = LIN_A;
  for (const t of LIN_T) {
    A.forEach((v, c) => f.set('a' + c, { c, r: 0, v, hue: 'paper' }));
    f.set('t', { c: LIN_TC, r: 0, v: t, hue: 'blue', from: [LIN_TC, -1.6] }).snap({ line: { m: 0 }, ro: `target = ${t}` });
    const res = linearSearch(A, t);
    for (let i = 0; i < res.cmp; i++) {
      if (i) f.set('a' + (i - 1), { hue: 'dark' });
      const hit = A[i] === t;
      f.set('a' + i, { hue: hit ? 'blue' : 'red' });
      f.snap({ line: { m: 3 }, ptr: [P('i', 'i', i, 0)], ro: `buscado ${t}: ¿arr[${i}] (${A[i]}) == ${t}? ${hit}
comparaciones hasta ahora ${i + 1}` });
    }
    if (res.at < 0) f.set('a' + (A.length - 1), { hue: 'dark' });
    f.snap({ line: { m: res.at < 0 ? 5 : 4 }, ptr: res.at < 0 ? [] : [P('i', 'i', res.at, 0)], ro: `devuelve ${res.at}   tras ${res.cmp} comparaciones` }).hold(1);
    f.del('t');
  }
  return f.F;
}

// ---------- 4.15 selection sort and insertion sort, side by side ----------
export const SORT_A = [5, 3, 8, 1, 6, 2];
export const SELECTION = [
  "for (int i = 0; i < a.length - 1; i++)",
  '{',
  "  int min = i;",
  "  for (int j = i + 1; j < a.length; j++)",
  "    if (a[j] < a[min])",
  "      min = j;",
  "  int temp = a[i];",
  "  a[i] = a[min];",
  "  a[min] = temp;",
  '}',
];
export function selectionSort(A) {
  const a = [...A], passes = []; let cmp = 0;
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) { cmp++; if (a[j] < a[min]) min = j; }
    const t = a[i]; a[i] = a[min]; a[min] = t; passes.push([...a]);
  }
  return { a, cmp, passes };
}
// insertion sort's array after each pass j (the first j + 1 elements sorted)
export function insertionPasses(A) {
  const a = [...A], passes = [];
  for (let j = 1; j < a.length; j++) { const key = a[j]; let i = j - 1; while (i >= 0 && a[i] > key) { a[i + 1] = a[i]; i--; } a[i + 1] = key; passes.push([...a]); }
  return passes;
}
export const SEL_RUN = selectionSort(SORT_A), INS_RUN = insertionSort(SORT_A);
export const SORT_ROW2 = 4.4;
function selectionFilm(A, r, p) {
  const f = film(), a = A.map((v, k) => ({ id: p + k, v })); let cmp = 0;
  const ro = () => cmp === 1 ? "selection sort: 1 comparación" : `selection sort: ${cmp} comparaciones`, note = () => [{ k: p + 'n', html: ro(), c: A.length + 0.2, r, cls: 'board' }];
  a.forEach((t, c) => f.set(t.id, { c, r, v: t.v }));
  f.snap({ ro: ro(), notes: note() });
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    f.set(a[min].id, { hue: 'red' });
    for (let j = i + 1; j < a.length; j++) {
      cmp++;
      if (a[j].v < a[min].v) { f.set(a[min].id, { hue: 'paper' }); min = j; f.set(a[min].id, { hue: 'red' }); }
      f.snap({ ro: ro(), notes: note(), ptr: [P(p + 'j', 'j', j, r), P(p + 'm', 'min', min, r, 'blue', 1)] });
    }
    const t = a[i]; a[i] = a[min]; a[min] = t;
    f.set(a[i].id, { c: i, hue: 'blue' }); if (min !== i) f.set(a[min].id, { c: min, hue: 'paper' });
    f.snap({ ro: ro(), notes: note(), ptr: [P(p + 'm', 'min', i, r, 'blue', 1)] });
  }
  f.set(a[a.length - 1].id, { hue: 'blue' }).snap({ ro: ro(), notes: note() });
  return f.F;
}

// ---------- 4.16 recursion: a stack of calls, each with its own n ----------
export const SUM_N = 4;
export const SUMTO = ["public static int sumTo(int n)", '{', "  if (n == 0)", "    return 0;", "  return n + sumTo(n - 1);", '}'];
export const sumTo = n => n === 0 ? 0 : n + sumTo(n - 1);
export const SUM_RES = sumTo(SUM_N);
function stackFilm() {
  const f = film(), N = SUM_N, W = 4.2, card = n => 'f' + n, y = n => -(N - n) * 1.05;
  f.snap({ ro: `sumTo(${N})` });
  for (let n = N; n >= 0; n--) {
    for (let k = N; k > n; k--) f.set(card(k), { hue: 'paper', v: `sumTo(${k})  n = ${k}:  ${k} + sumTo(${k - 1}) …` });
    f.set(card(n), { c: 0, r: y(n), w: W, v: `sumTo(${n})  n = ${n}`, hue: 'red', from: [0, y(n) - 1.4] });
    f.snap({ line: { m: n === N ? 0 : 4 }, ro: `llamada a sumTo(${n}): un nuevo marco, n = ${n}
marcos en la pila: ${N - n + 1}` });
  }
  f.set(card(0), { v: "sumTo(0)  n = 0:  caso base, return 0" }).snap({ line: { m: 3 }, ro: "caso base: n == 0, return 0" });
  let ret = 0;
  for (let n = 1; n <= N; n++) {
    f.del(card(n - 1)); if (n > 1) f.del('ret' + (n - 2));
    f.set('ret' + (n - 1), { c: -W / 2 - 0.9, r: y(n), v: ret, hue: 'blue', from: [-W / 2 - 0.9, y(n - 1)] });
    const was = ret; ret = n + ret;
    f.set(card(n), { v: `sumTo(${n})  n = ${n}:  ${n} + ${was} = ${ret}`, hue: 'red' });
    f.snap({ line: { m: 4 }, ro: `sumTo(${n - 1}) devolvió ${was}
sumTo(${n}) devuelve ${n} + ${was} = ${ret}` });
  }
  f.del('ret' + (N - 1)).set(card(N), { r: y(N) }).snap({ line: { m: 4 }, ro: `sumTo(${N}) = ${SUM_RES}` }).hold(2);
  return f.F;
}

// ---------- 4.17 binary search, recursive ----------
export const BIN_A = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91];
export const BIN_T = [72, 10];
export const BIN_TC = [10, -2.0];   // the target cell, above the array's right end
export const BINARY = [
  "public static int search(int[] a, int target, int low, int high)",
  '{',
  "  if (low > high)",
  "    return -1;",
  "  int mid = (low + high) / 2;",
  "  if (a[mid] == target)",
  "    return mid;",
  "  else if (a[mid] < target)",
  "    return search(a, target, mid + 1, high);",
  '  else',
  "    return search(a, target, low, mid - 1);",
  '}',
];
// each call's low, high and mid, and the result
export function binarySearch(A, t) {
  const calls = [];
  const go = (lo, hi) => { if (lo > hi) { calls.push({ lo, hi, mid: null }); return -1; } const mid = Math.floor((lo + hi) / 2); calls.push({ lo, hi, mid }); if (A[mid] === t) return mid; return A[mid] < t ? go(mid + 1, hi) : go(lo, mid - 1); };
  const at = go(0, A.length - 1);
  return { at, calls };
}
function bsearchFilm() {
  const f = film(), A = BIN_A;
  for (const t of BIN_T) {
    const res = binarySearch(A, t);
    A.forEach((v, c) => f.set('a' + c, { c, r: 0, v, hue: 'paper' }));
    f.set('t', { c: BIN_TC[0], r: BIN_TC[1], v: t, hue: 'blue', from: [BIN_TC[0], BIN_TC[1] - 1.4] }).snap({ ro: `target = ${t}` });
    res.calls.forEach(({ lo, hi, mid }, k) => {
      A.forEach((_, c) => f.set('a' + c, { hue: c < lo || c > hi ? 'dark' : 'paper' }));
      const ptr = [P('lo', 'low', lo, 0, 'blue', 1), P('hi', 'high', hi, 0, 'blue', 1)];
      if (mid === null) { f.snap({ line: { m: 3 }, ptr, ro: `llamada ${k + 1}: low ${lo} > high ${hi}: return -1` }); return; }
      f.snap({ line: { m: 0 }, ptr, ro: `llamada ${k + 1}: search(a, ${t}, ${lo}, ${hi})
${hi - lo === 0 ? "queda 1 elemento" : `quedan ${hi - lo + 1} elementos`}` });
      f.set('a' + mid, { hue: A[mid] === t ? 'blue' : 'red' });
      const line = A[mid] === t ? 6 : A[mid] < t ? 8 : 10;
      f.snap({ line: { m: line }, ptr: [...ptr, P('mid', 'mid', mid, 0, 'red')], ro: `llamada ${k + 1}: mid = (${lo} + ${hi}) / 2 = ${mid}
a[${mid}] = ${A[mid]}` + (A[mid] === t ? ": encontrado" : A[mid] < t ? ` < ${t}: ir a la derecha` : ` > ${t}: ir a la izquierda`) });
    });
    f.snap({ ro: `devuelve ${res.at}
tras ${res.calls.length} llamadas` }).hold(1);
    f.del('t');
  }
  return f.F;
}

// ---------- 4.17 merge sort: split to single elements, merge back in order ----------
export const MERGE_A = [38, 27, 43, 3, 9, 82, 10, 15];
export const MERGE_GAP = [0, 1.6, 0.9, 0.5];   // the gap between groups at each level
export const MERGE_DY = 1.55;
// x of slot k at level L (groups of 8 >> L), centred like level 0
export const mergeX = (L, k) => { const s = MERGE_A.length >> L, g = Math.floor(k / s), groups = MERGE_A.length / s; return k + g * MERGE_GAP[L] - (groups - 1) * MERGE_GAP[L] / 2; };
export function mergeSort(A) {
  const levels = [];   // the sorted groups at each level, from singles up
  let groups = A.map(v => [v]);
  levels.push(groups);
  while (groups.length > 1) {
    const next = [];
    for (let k = 0; k < groups.length; k += 2) { const a = groups[k], b = groups[k + 1], m = []; let i = 0, j = 0; while (i < a.length && j < b.length) m.push(a[i] <= b[j] ? a[i++] : b[j++]); next.push([...m, ...a.slice(i), ...b.slice(j)]); }
    levels.push(groups = next);
  }
  return { a: groups[0], levels };
}
export const MERGE_RUN = mergeSort(MERGE_A);
function mergeFilm() {
  const f = film(), A = MERGE_A, n = A.length, D = 3;
  const id = A.map((_, k) => 'm' + k);
  A.forEach((v, k) => f.set(id[k], { c: mergeX(0, k), r: 0, v }));
  f.snap({ ro: "ordenamiento por mezcla: " + A.join(', ') });
  for (let L = 1; L <= D; L++) { A.forEach((_, k) => f.set(id[k], { c: mergeX(L, k), r: L * MERGE_DY, hue: L === D ? 'blue' : 'paper' })); f.snap({ ro: n >> L === 1 ? "división: 1 elemento por grupo" : `división: ${n >> L} elementos por grupo` }); }
  // merge level L+1 into L: every pair of groups at once, one element a step
  let pos = A.map((v, k) => ({ v, id: id[k], k }));   // the tiles in their current order at level D
  for (let L = D - 1; L >= 0; L--) {
    const s = n >> L, out = [];
    const heads = [];
    for (let g = 0; g < n; g += s) heads.push({ a: pos.slice(g, g + s / 2), b: pos.slice(g + s / 2, g + s), g, m: [] });
    for (let t = 0; t < s; t++) {
      for (const h of heads) {
        const pick = h.a.length && (!h.b.length || h.a[0].v <= h.b[0].v) ? h.a.shift() : h.b.shift();
        h.m.push(pick);
        f.set(pick.id, { c: mergeX(L, h.g + t), r: L * MERGE_DY, hue: 'red' });
      }
      f.snap({ ro: `mezcla en tramos de ${s}:
toma el elemento menor del frente` });
      for (const h of heads) f.set(h.m[h.m.length - 1].id, { hue: 'blue' });
    }
    heads.forEach(h => out.push(...h.m)); pos = out;
  }
  f.snap({ ro: 'sorted: ' + MERGE_RUN.a.join(', ') }).hold(2);
  return f.F;
}

// ---------- the films, their steps and stills ----------
export const FILMS = {
  cover: coverF,
  create: createFilm(),
  trav: travFilm(),
  algo: algoFilm(),
  file: fileFilm(),
  wrap: wrapFilm(),
  alist: alistFilm(),
  skip: together(skipFilm(false, 0, 'f'), skipFilm(true, SKIP_ROW2, 'b')),
  insert: insertFilm(),
  grid: gridFilm(),
  order: orderFilm(),
  gsum: gsumFilm(),
  linear: linearFilm(),
  sorts: together(selectionFilm(SORT_A, 0, 's'), insertionFilm(SORT_A, { r: SORT_ROW2, p: 'n', ptrs: true })),
  stack: stackFilm(),
  bsearch: bsearchFilm(),
  merge: mergeFilm(),
};
// seconds per step: slower where each step has more to read
export const STEP = { cover: 1.1, create: 2.2, trav: 1.8, algo: 1.7, file: 1.3, wrap: 3.2, alist: 2.2, skip: 1.6, insert: 1.7, grid: 2.6, order: 1.2, gsum: 1.3, linear: 1.3, sorts: 1.2, stack: 2.2, bsearch: 2.0, merge: 1.4 };
export const RUN = Object.fromEntries(Object.entries(FILMS).map(([k, F]) => [k, F.length * STEP[k]]));
RUN.data = DATA_RUN_S;
// the frame each scene holds for reduced motion
export const STILL = { cover: 9, create: 6, trav: 4, algo: 3, file: 9, wrap: 3, alist: 5, skip: 9, insert: 4, grid: 3, order: 7, gsum: 8, linear: 5, sorts: 14, stack: 7, bsearch: 4, merge: 11 };
// a scene's place: the frame k now and how far (0..1) the step's move has gone
export function at(s, key) {
  const F = FILMS[key], n = F.length, T = STEP[key];
  const t = s.reduced ? (STILL[key] + 0.95) * T : frac(s.c / (n * T)) * n * T;
  const k = Math.min(n - 1, Math.floor(t / T)), p = t / T - k;
  return { k, e: smooth(p / 0.55), F, prev: F[(k + n - 1) % n], cur: F[k] };
}
// the data scene: the record being read (−1 before the first and in the rest at the end)
export const dataAt = s => { const t = s.reduced ? 3.5 * DATA_STEP : frac(s.c / DATA_RUN_S) * DATA_RUN_S, k = Math.floor(t / DATA_STEP) - 1; return k >= 0 && k < DATA.length ? k : k < 0 ? -1 : DATA.length; };

// ---------- code the pages quote beside the figure's, with what it computes ----------
export function algoStats(A) {
  const sum = A.reduce((s, v) => s + v, 0);
  let evens = 0, rises = 0;
  for (const v of A) if (v % 2 === 0) evens++;
  for (let i = 0; i < A.length - 1; i++) if (A[i] < A[i + 1]) rises++;
  return { sum, avg: sum / A.length, evens, anyNeg: A.some(v => v < 0), allPos: A.every(v => v > 0), rises, dup: A.some((v, i) => A.indexOf(v) !== i), rotL: [...A.slice(1), A[0]] };
}
export const ALGO_STATS = algoStats(ALGO_A);
export const SNIP = {
  sum: ["int sum = 0;", "for (int v : a)", "  sum += v;", "double avg = (double) sum / a.length;"],
  count: ["int evens = 0;", "for (int v : a)", "  if (v % 2 == 0)", '    evens++;'],
  any: ["boolean anyNegative = false;", "for (int v : a)", "  if (v < 0)", "    anyNegative = true;"],
  all: ["boolean allPositive = true;", "for (int v : a)", "  if (v <= 0)", "    allPositive = false;"],
  pairs: ["int rises = 0;", "for (int i = 0; i < a.length - 1; i++)", "  if (a[i] < a[i + 1])", '    rises++;'],
  dup: ["boolean hasDup = false;", "for (int i = 0; i < a.length; i++)", "  for (int j = i + 1; j < a.length; j++)", "    if (a[i] == a[j])", "      hasDup = true;"],
  rotate: ["int first = a[0];", "for (int i = 0; i < a.length - 1; i++)", "  a[i] = a[i + 1];", "a[a.length - 1] = first;"],
  init: ["int[] primes = {2, 3, 5, 7};", "String[] names = new String[3];", 'System.out.println(primes.length);', 'System.out.println(primes[3]);', 'System.out.println(names[0]);'],
  whileT: ["int i = 0;", "while (i < a.length)", '{', "  System.out.print(a[i] + \" \");", '  i++;', '}'],
  objects: ["for (Score s : scores)", '  s.addBonus(5);', "for (Score s : scores)", "  s = new Score(0);"],
  fileMethod: ["import java.io.File;", "import java.io.IOException;", "import java.util.Scanner;", '', "public static int[] readScores() throws IOException", '{', ...FILE_CODE.map(l => '  ' + l), "  return scores;", '}'],
  split: ["String line = \"Ada,90\";", "String[] parts = line.split(\",\");", "String name = parts[0];", "int score = Integer.parseInt(parts[1]);"],
  parse: ["int n = Integer.parseInt(\"42\");", "double d = Double.parseDouble(\"2.5\");", "ArrayList<Integer> list = new ArrayList<Integer>();", 'list.add(n);', "int first = list.get(0);"],
  removeWhile: ["int i = 0;", "while (i < nums.size())", '{', "  if (nums.get(i) % 2 == 0)", '    nums.remove(i);', '  else', '    i++;', '}'],
  parallel: ["ArrayList<String> passed = new ArrayList<String>();", "for (int i = 0; i < names.length; i++)", "  if (scores[i] >= 70)", '    passed.add(names[i]);'],
  init2D: ["int[][] arr2D = { {1, 2, 3}, {4, 5, 6} };", "int[] top = arr2D[0];", 'System.out.println(arr2D[1][0]);', "System.out.println(arr2D.length + \" \" + arr2D[0].length);"],
  enhanced2D: ["int total = 0;", "for (int[] row : g)", "  for (int v : row)", "    total += v;"],
  rowMax: ["int best = grid[r][0];", "for (int c = 1; c < grid[r].length; c++)", "  if (grid[r][c] > best)", "    best = grid[r][c];"],
  search2D: ["public static boolean contains(int[][] grid, int target)", '{', "  for (int[] row : grid)", "    for (int v : row)", "      if (v == target)", "        return true;", "  return false;", '}'],
  sumToLoop: ["int total = 0;", "for (int k = n; k > 0; k--)", "  total += k;"],
  countX: ["public static int countX(String s)", '{', "  if (s.length() == 0)", "    return 0;", "  int rest = countX(s.substring(1));", "  if (s.substring(0, 1).equals(\"x\"))", "    return 1 + rest;", "  return rest;", '}'],
  binIter: ["int low = 0, high = a.length - 1;", "while (low <= high)", '{', "  int mid = (low + high) / 2;", "  if (a[mid] == target)", "    return mid;", "  else if (a[mid] < target)", "    low = mid + 1;", '  else', "    high = mid - 1;", '}', "return -1;"],
  mergeSort: [
    "public static void mergeSort(int[] a, int from, int to)",
    '{',
    "  if (from >= to)",
    '    return;',
    "  int mid = (from + to) / 2;",
    "  mergeSort(a, from, mid);",
    "  mergeSort(a, mid + 1, to);",
    "  merge(a, from, mid, to);",
    '}',
    '',
    '// merge the sorted runs a[from..mid] and a[mid+1..to]',
    "public static void merge(int[] a, int from, int mid, int to)",
    '{',
    "  int[] temp = new int[to - from + 1];",
    "  int i = from, j = mid + 1, k = 0;",
    "  while (i <= mid && j <= to)",
    '  {',
    "    if (a[i] <= a[j])",
    "      temp[k++] = a[i++];",
    '    else',
    "      temp[k++] = a[j++];",
    '  }',
    "  while (i <= mid)",
    "    temp[k++] = a[i++];",
    "  while (j <= to)",
    "    temp[k++] = a[j++];",
    "  for (k = 0; k < temp.length; k++)",
    "    a[from + k] = temp[k];",
    '}',
  ],
};
// the 4.10 parallel-arrays example and the 4.17 string example
export const PAR_NAMES = ['Ada', 'Bo', 'Lin', 'Raj'], PAR_SCORES = [88, 64, 70, 59];
export const PAR_RUN = PAR_NAMES.filter((_, i) => PAR_SCORES[i] >= 70);
export const COUNTX_S = 'xoxox';
export const countX = s => s.length === 0 ? 0 : (s[0] === 'x' ? 1 : 0) + countX(s.slice(1));
export const COUNTX_RUN = countX(COUNTX_S);
export const SCORE_PTS = [10, 20], SCORE_BONUS = 5;
