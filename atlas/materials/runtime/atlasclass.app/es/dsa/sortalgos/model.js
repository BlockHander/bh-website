// Sorting: every program the pages quote (Python) and the figure runs, as its source and a JS run of the same steps
// through ../film.js. Every number the text, the readout and the plates quote is computed here, including the
// comparison counts: each sort below counts the comparisons between elements it makes.
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

// ---------- the sorts, counting comparisons ----------
export function insertionSort(A) { const a = [...A]; let cmp = 0, shifts = 0; for (let j = 1; j < a.length; j++) { const key = a[j]; let i = j - 1; while (i >= 0 && (cmp++, a[i] > key)) { a[i + 1] = a[i]; i--; shifts++; } a[i + 1] = key; } return { a, cmp, shifts }; }
export function mergeSort(A) { let cmp = 0; const ms = a => { if (a.length <= 1) return a; const m = a.length >> 1, L = ms(a.slice(0, m)), R = ms(a.slice(m)), out = []; let i = 0, j = 0; while (i < L.length && j < R.length) { cmp++; out.push(L[i] <= R[j] ? L[i++] : R[j++]); } return [...out, ...L.slice(i), ...R.slice(j)]; }; const a = ms([...A]); return { a, cmp }; }
export function quickSort(A) { const a = [...A]; let cmp = 0, depth = 0; const qs = (lo, hi, d) => { if (lo >= hi) return; depth = Math.max(depth, d); const p = a[hi]; let i = lo; for (let j = lo; j < hi; j++) { cmp++; if (a[j] < p) { [a[i], a[j]] = [a[j], a[i]]; i++; } } [a[i], a[hi]] = [a[hi], a[i]]; qs(lo, i - 1, d + 1); qs(i + 1, hi, d + 1); }; qs(0, a.length - 1, 0); return { a, cmp, depth }; }
export function heapSort(A) { const a = [...A]; let cmp = 0; const n = a.length; const sift = (i, size) => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < size && (cmp++, a[l] > a[m])) m = l; if (r < size && (cmp++, a[r] > a[m])) m = r; if (m === i) return; [a[i], a[m]] = [a[m], a[i]]; i = m; } }; for (let s = (n >> 1) - 1; s >= 0; s--) sift(s, n); for (let end = n - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; sift(0, end); } return { a, cmp }; }
export const inversions = A => { let k = 0; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (A[i] > A[j]) k++; return k; };
// a seeded shuffle (Park–Miller), so the "random" input is the same on every run
export function shuffled(n, seed = 7) { const a = Array.from({ length: n }, (_, i) => i + 1); let s = seed; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- opener: one Lomuto partition ----------
export const PART = [7, 2, 9, 4, 3, 8, 1, 6, 5];
export const PARTITION = [
  "def partition(a, lo, hi):",
  "    pivot = a[hi]",
  "    i = lo",
  "    for j in range(lo, hi):",
  "        if a[j] < pivot:",
  "            a[i], a[j] = a[j], a[i]",
  "            i += 1",
  "    a[i], a[hi] = a[hi], a[i]",
  "    return i",
];
export function partition(A, lo = 0, hi = A.length - 1) { const a = [...A], p = a[hi]; let i = lo, cmp = 0, swaps = 0; for (let j = lo; j < hi; j++) { cmp++; if (a[j] < p) { [a[i], a[j]] = [a[j], a[i]]; i++; swaps++; } } [a[i], a[hi]] = [a[hi], a[i]]; return { a, at: i, cmp, swaps, pivot: p }; }
export const PART_RUN = partition(PART);
// a partition's film over a[lo..hi], tiles id'd by value; colors: pivot red, smaller blue, not smaller dark
function partFrames(f, a, lo, hi, { r = 0, line = true, settle = 'blue' } = {}) {
  const p = a[hi]; let i = lo;
  f.set('v' + p, { hue: 'red' });
  const ptr = j => [P('i', 'i', i, r, 'blue', 0), ...(j !== null ? [P('j', 'j', j, r, 'red', 1)] : [])];
  f.snap({ ptr: ptr(lo), line: line ? { m: 1 } : {}, ro: `pivot = ${p}` });
  for (let j = lo; j < hi; j++) {
    if (a[j] < p) {
      [a[i], a[j]] = [a[j], a[i]];
      f.set('v' + a[i], { c: i, hue: 'blue' }).set('v' + a[j], { c: j });
      f.snap({ ptr: ptr(j), line: line ? { m: 5 } : {}, ro: `${a[i]} < ${p}: intercambiar hacia la parte izquierda
i = ${i + 1}` });
      i++;
    } else { f.set('v' + a[j], { hue: 'dark' }); f.snap({ ptr: ptr(j), line: line ? { m: 4 } : {}, ro: `${a[j]} ≥ ${p}: dejarlo` }); }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  f.set('v' + a[i], { c: i, hue: settle }).set('v' + a[hi], { c: hi });
  f.snap({ ptr: ptr(null), line: line ? { m: 7 } : {}, ro: `el pivote ${p} queda en el índice ${i}: su lugar definitivo` });
  return i;
}
function coverFilm() {
  const f = film(), a = [...PART];
  a.forEach((v, c) => f.set('v' + v, { c, r: 0, v }));
  f.snap({ ro: `particionar [${PART.join(', ')}]` });
  const at = partFrames(f, a, 0, a.length - 1, { settle: 'red' });
  for (let c = 0; c < a.length; c++) if (c !== at) f.set('v' + a[c], { hue: c < at ? 'blue' : 'paper' });
  f.snap({ ro: `menores a la izquierda, mayores a la derecha
el pivote ${PART.at(-1)} está listo` }).hold(3);
  PART.forEach((v, c) => f.set('v' + v, { c, hue: 'paper' }));
  f.snap({ ro: '' });
  return f.F;
}

// ---------- 5.1 insertion sort, and inversions ----------
export const INS = [5, 2, 4, 6, 1, 3];
export const INS_RUN = insertionSort(INS), INS_INV = inversions(INS);
export const INSERTION = [
  "def insertion_sort(a):",
  "    for j in range(1, len(a)):",
  "        key = a[j]",
  "        i = j - 1",
  "        while i >= 0 and a[i] > key:",
  "            a[i + 1] = a[i]",
  "            i -= 1",
  "        a[i + 1] = key",
];
function insertionFilm() {
  const f = film(), a = INS.map((v, k) => ({ id: 'v' + k, v })); let cmp = 0;
  a.forEach((t, c) => f.set(t.id, { c, r: 0, v: t.v, hue: c < 1 ? 'blue' : 'paper' }));
  f.snap({ ro: `[${INS.join(', ')}]: ${INS_INV} inversiones` });
  for (let j = 1; j < a.length; j++) {
    const key = a[j]; let i = j - 1;
    f.set(key.id, { r: -1.15, hue: 'red' }).snap({ line: { m: 2 }, ro: `key = ${key.v}
comparaciones ${cmp}` });
    while (i >= 0) { cmp++; if (!(a[i].v > key.v)) break; a[i + 1] = a[i]; f.set(a[i].id, { c: i + 1 }).set(key.id, { c: i }); i--; f.snap({ line: { m: 5 }, ro: `desplazar ${a[i + 2].v} a la derecha
comparaciones ${cmp}` }); }
    a[i + 1] = key; f.set(key.id, { c: i + 1, r: 0, hue: 'blue' });
    f.snap({ line: { m: 7 }, ro: `${key.v} colocado
comparaciones ${cmp}` });
  }
  f.hold(2);
  return f.F;
}

// ---------- 5.2 merge: two sorted halves into one ----------
export const ML = [2, 5, 8, 9], MR = [1, 3, 6, 7], M_GAP = 5, M_OUT = 2.6;
export const MERGE = [
  "def merge(left, right):",
  "    out, i, j = [], 0, 0",
  "    while i < len(left) and j < len(right):",
  "        if left[i] <= right[j]:",
  "            out.append(left[i]); i += 1",
  '        else:',
  "            out.append(right[j]); j += 1",
  "    return out + left[i:] + right[j:]",
];
export function merge(L, R) { const out = []; let i = 0, j = 0, cmp = 0; while (i < L.length && j < R.length) { cmp++; out.push(L[i] <= R[j] ? L[i++] : R[j++]); } return { out: [...out, ...L.slice(i), ...R.slice(j)], cmp }; }
export const MERGED = merge(ML, MR);
function mergeFilm() {
  const f = film(); let i = 0, j = 0, k = 0, cmp = 0;
  ML.forEach((v, c) => f.set('l' + c, { c, r: 0, v })); MR.forEach((v, c) => f.set('r' + c, { c: M_GAP + c, r: 0, v }));
  const ptr = () => [...(i < ML.length ? [P('i', 'i', i, 0, 'blue')] : []), ...(j < MR.length ? [P('j', 'j', M_GAP + j, 0, 'blue')] : [])];
  f.snap({ ptr: ptr(), ro: "dos mitades ordenadas" });
  while (i < ML.length || j < MR.length) {
    const takeL = j >= MR.length || (i < ML.length && ML[i] <= MR[j]);
    const both = i < ML.length && j < MR.length; if (both) cmp++;
    const id = takeL ? 'l' + i : 'r' + j, v = takeL ? ML[i] : MR[j];
    f.set(id, { c: k, r: M_OUT, hue: 'red' });
    if (takeL) i++; else j++;
    f.snap({ ptr: ptr(), line: { m: both ? (takeL ? 4 : 6) : 7 }, ro: both ? `${takeL ? `${v} ≤ ${MR[j - (takeL ? 0 : 1)]}` : `${v} < ${ML[i]}`}: tomar ${v}
comparaciones ${cmp}` : `un lado vacío: copiar ${v}
comparaciones ${cmp}` });
    f.set(id, { hue: 'blue' }); k++;
  }
  f.snap({ ro: `mezcladas con ${cmp} comparaciones
máximo n − 1 = ${ML.length + MR.length - 1}` }).hold(2);
  ML.forEach((v, c) => f.set('l' + c, { c, r: 0, hue: 'paper' })); MR.forEach((v, c) => f.set('r' + c, { c: M_GAP + c, r: 0, hue: 'paper' }));
  f.snap({ ro: '' });
  return f.F;
}

// ---------- 5.3 quicksort, all the way down ----------
export const QS = [6, 3, 8, 1, 7, 2, 5, 4];
export const QUICK = [
  "def quicksort(a, lo, hi):",
  "    if lo < hi:",
  "        p = partition(a, lo, hi)",
  '        quicksort(a, lo, p - 1)',
  '        quicksort(a, p + 1, hi)',
];
export const QS_RUN = quickSort(QS);
function quickFilm() {
  const f = film(), a = [...QS];
  a.forEach((v, c) => f.set('v' + v, { c, r: 0, v }));
  f.snap({ ro: `quicksort [${QS.join(', ')}]` });
  const done = new Set();
  const qs = (lo, hi) => {
    if (lo > hi) return;
    if (lo === hi) { done.add(a[lo]); f.set('v' + a[lo], { hue: 'blue' }).snap({ ro: `[${a[lo]}]: un elemento, ya está en su lugar` }); return; }
    for (let c = 0; c < a.length; c++) f.set('v' + a[c], { hue: done.has(a[c]) ? 'blue' : 'paper', r: c >= lo && c <= hi ? 0 : 0 });
    for (let c = lo; c <= hi; c++) f.set('v' + a[c], { r: -0.0 });
    f.snap({ ro: `quicksort a[${lo}..${hi}]`, notes: [N('rg', `a[${lo}..${hi}]`, (lo + hi) / 2 - 0.6, 1.8, 'board')] });
    const p = partFrames(f, a, lo, hi, { line: false });
    done.add(a[p]);
    for (let c = 0; c < a.length; c++) f.set('v' + a[c], { hue: done.has(a[c]) ? 'blue' : 'paper' });
    qs(lo, p - 1); qs(p + 1, hi);
  };
  qs(0, a.length - 1);
  f.snap({ ro: `ordenado: ${QS_RUN.cmp} comparaciones` }).hold(2);
  QS.forEach((v, c) => f.set('v' + v, { c, hue: 'paper' }));
  f.snap({ ro: '' });
  return f.F;
}

// ---------- 5.4 the worst case: already sorted, last element as pivot ----------
export const WORST_N = 8;
export const SORTED = Array.from({ length: WORST_N }, (_, i) => i + 1);
export const WORST = quickSort(SORTED), TYPICAL = quickSort(QS);
export const worstCmp = n => n * (n - 1) / 2;
export const BIG_N = 1000, BIG_SORTED = quickSort(Array.from({ length: BIG_N }, (_, i) => i + 1)), BIG_SHUF = quickSort(shuffled(BIG_N));
function worstFilm() {
  const f = film(), a = [...SORTED];
  a.forEach((v, c) => f.set('v' + v, { c, r: 0, v }));
  f.snap({ ro: `entrada ordenada, pivote = a[hi]` });
  let cmp = 0;
  for (let hi = a.length - 1; hi >= 0; hi--) {
    for (let c = 0; c <= hi; c++) f.set('v' + a[c], { hue: c === hi ? 'red' : 'dark' });
    cmp += hi;
    f.snap({ ro: `pivote ${a[hi]}: ${hi} comparaciones, todas menores
un lado tiene ${hi} elementos, el otro 0
total ${cmp}`, notes: [N('d', `depth ${a.length - 1 - hi}`, a.length + 0.4, 0, 'board')] });
    f.set('v' + a[hi], { hue: 'blue', r: (a.length - 1 - hi) * 0 });
  }
  f.snap({ ro: `${cmp} = n(n − 1)/2 comparaciones
profundidad de la recursión ${WORST.depth}`, notes: [] }).hold(2);
  f.paint('paper').snap({ ro: '' });
  return f.F;
}

// ---------- 5.5 heapsort ----------
export const HS = [4, 10, 3, 5, 1, 8];
export const HS_RUN = heapSort(HS);
export const HEAPSORT = [
  "def heapsort(a):",
  "    n = len(a)",
  "    for s in range(n // 2 - 1, -1, -1):",
  "        sift_down(a, s, n)          # build a max-heap",
  "    for end in range(n - 1, 0, -1):",
  "        a[0], a[end] = a[end], a[0]  # largest to the end",
  "        sift_down(a, 0, end)",
];
export const HW = 6.4, HDY = 1.4, ARR_ROW = 4.6;
export const heapPos = i => { const L = Math.floor(Math.log2(i + 1)), k = i - (2 ** L - 1); return { c: (k + 0.5) * HW / 2 ** L - 0.5, r: L * HDY }; };
export const parentOf = i => (i - 1) >> 1;
function heapsortFilm() {
  const f = film(), a = [...HS], ids = a.map((_, i) => i), n = a.length;
  const draw = size => {
    a.forEach((v, i) => { f.set('a' + ids[i], { c: i, r: ARR_ROW, v, hue: i >= size ? 'blue' : f.get('a' + ids[i])?.hue === 'red' ? 'red' : 'paper' }); if (i < size) f.set('h' + ids[i], { ...heapPos(i), v, shape: 'node', hue: f.get('h' + ids[i])?.hue === 'red' ? 'red' : 'paper' }); else f.del('h' + ids[i]); });
    for (let i = 1; i < n; i++) if (i < size) f.edge('e' + i, { a: 'h' + ids[parentOf(i)], b: 'h' + ids[i] }); else f.unedge('e' + i);
  };
  const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; [ids[i], ids[j]] = [ids[j], ids[i]]; };
  const sift = (i, size, why) => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < size && a[l] > a[m]) m = l; if (r < size && a[r] > a[m]) m = r; if (m === i) return; swap(i, m); draw(size); f.snap({ line: { m: 3 + 3 * (why === 'pop') }, ro: `hundir: ${a[i]} sube por encima de ${a[m]}` }); i = m; } };
  draw(n); f.snap({ ro: `[${HS.join(', ')}]: el arreglo es el árbol` });
  for (let s = (n >> 1) - 1; s >= 0; s--) sift(s, n, 'build');
  draw(n); f.snap({ line: { m: 3 }, ro: `un montículo de máximos: ${a[0]} en la raíz` });
  for (let end = n - 1; end > 0; end--) {
    swap(0, end); draw(end);
    f.snap({ line: { m: 5 }, ro: `${a[end]} al índice ${end}: la parte ordenada crece` });
    sift(0, end, 'pop');
  }
  draw(0); f.snap({ ro: `ordenado: [${a.join(', ')}]` }).hold(2);
  return f.F;
}

// ---------- 5.6 the lower bound: a decision tree for three elements ----------
export const DT_IN = { a: 5, b: 9, c: 2 };
// internal nodes [id, test, c, r, yes, no]; leaves [id, order, c, r]
export const DT_NODES = [['q0', 'a:b', 3.5, 0, 'q1', 'q2'], ['q1', 'b:c', 1.5, 1.6, 'abc', 'q3'], ['q2', 'a:c', 5.5, 1.6, 'bac', 'q4'], ['q3', 'a:c', 2.5, 3.2, 'acb', 'cab'], ['q4', 'b:c', 6.5, 3.2, 'bca', 'cba']];
export const DT_LEAVES = [['abc', 0.5, 3.2], ['bac', 4.5, 3.2], ['acb', 1.8, 4.8], ['cab', 3.2, 4.8], ['bca', 5.8, 4.8], ['cba', 7.2, 4.8]];
export function dtPath(x) { const out = []; let id = 'q0'; for (;;) { const nd = DT_NODES.find(n => n[0] === id); if (!nd) return { out, leaf: id }; const [u, v] = nd[1].split(':'); const yes = x[u] < x[v]; out.push({ id, test: `${u} < ${v}`, yes }); id = yes ? nd[4] : nd[5]; } }
export const DT = dtPath(DT_IN);
export const log2fact = n => { let s = 0; for (let k = 2; k <= n; k++) s += Math.log2(k); return s; };
export const LB_N = [3, 10, 100, 1000];
function decisionFilm() {
  const f = film();
  for (const [id, t, c, r] of DT_NODES) f.set(id, { c, r, v: t, shape: 'node', w: 1.35 });
  for (const [id, c, r] of DT_LEAVES) f.set(id, { c, r, v: id.split('').join(' '), w: 1.3, hue: 'base' });
  for (const [id, , , , y, n] of DT_NODES) { f.edge(`${id}y`, { a: id, b: y, label: '<' }); f.edge(`${id}n`, { a: id, b: n, label: '>' }); }
  f.snap({ ro: `a = ${DT_IN.a}, b = ${DT_IN.b}, c = ${DT_IN.c}` });
  DT.out.forEach((s, k) => {
    f.set(s.id, { hue: 'red' }).edge(`${s.id}${s.yes ? 'y' : 'n'}`, { hue: 'red' });
    f.snap({ ro: s.yes ? `¿es ${s.test}? sí
comparaciones ${k + 1}` : `¿es ${s.test}? no
comparaciones ${k + 1}` });
  });
  f.set(DT.leaf, { hue: 'blue' }).snap({ ro: `orden ${DT.leaf.split('').join(' < ')}
${DT.out.length} comparaciones, un camino de la raíz a una hoja` }).hold(2);
  f.paint('paper', DT_NODES.map(n => n[0])).set(DT.leaf, { hue: 'base' });
  for (const [id] of DT_NODES) f.edge(id + 'y', { hue: 'ink' }).edge(id + 'n', { hue: 'ink' });
  f.snap({ ro: '' });
  return f.F;
}

// ---------- 5.7 radix sort ----------
export const RADIX = [170, 45, 75, 90, 802, 24, 2, 66];
export const RADIX_CODE = [
  "def radix_sort(a, digits):",
  "    for d in range(digits):            # ones, tens, hundreds",
  "        buckets = [[] for _ in range(10)]",
  "        for x in a:",
  "            buckets[x // 10**d % 10].append(x)",
  "        a = [x for b in buckets for x in b]",
  "    return a",
];
export function radixPasses(A, digits = 3) { let a = [...A]; const passes = []; for (let d = 0; d < digits; d++) { const B = Array.from({ length: 10 }, () => []); for (const x of a) B[Math.floor(x / 10 ** d) % 10].push(x); a = B.flat(); passes.push({ d, buckets: B, a: [...a] }); } return passes; }
export const RADIX_RUN = radixPasses(RADIX);
export const BUCKET_ROW = 2.6;
function radixFilm() {
  const f = film(); let a = [...RADIX];
  a.forEach((v, c) => f.set('v' + v, { c, r: 0, v }));
  f.snap({ ro: `[${RADIX.join(', ')}]` });
  for (const pass of RADIX_RUN) {
    const name = ['ones', 'tens', 'hundreds'][pass.d];
    pass.buckets.forEach((B, b) => B.forEach((x, k) => f.set('v' + x, { c: b, r: BUCKET_ROW + k * 1.0, hue: 'red' })));
    f.snap({ line: { m: 4 }, ro: ["por el dígito de las unidades: a las cubetas 0–9\n(en orden, así que los empates conservan su orden)", "por el dígito de las decenas: a las cubetas 0–9\n(en orden, así que los empates conservan su orden)", "por el dígito de las centenas: a las cubetas 0–9\n(en orden, así que los empates conservan su orden)"][pass.d] });
    pass.a.forEach((x, c) => f.set('v' + x, { c, r: 0, hue: 'blue' }));
    f.snap({ line: { m: 5 }, ro: `recolectar: [${pass.a.join(', ')}]` });
    f.paint('paper');
  }
  f.hold(2);
  RADIX.forEach((v, c) => f.set('v' + v, { c, r: 0 })); f.snap({ ro: '' });
  return f.F;
}
export const COUNTING = [
  "def counting_sort(a, k):           # values 0 … k − 1",
  "    count = [0] * k",
  "    for x in a:",
  "        count[x] += 1",
  "    out = []",
  "    for v in range(k):",
  "        out += [v] * count[v]",
  "    return out",
];

// ---------- 5.8 the same input, every sort: comparisons for n = 64 ----------
export const RACE_N = 64, RACE_IN = shuffled(RACE_N);
export const RACE = [
  { k: 'ins', name: "ordenamiento por inserción", ...insertionSort(RACE_IN) },
  { k: 'mrg', name: "por mezcla", ...mergeSort(RACE_IN) },
  { k: 'qck', name: "quicksort", ...quickSort(RACE_IN) },
  { k: 'hp', name: "heapsort", ...heapSort(RACE_IN) },
  { k: 'qsw', name: "quicksort, entrada ordenada", ...quickSort([...RACE_IN].sort((x, y) => x - y)) },
];
export const RACE_NLOGN = RACE_N * Math.log2(RACE_N), RACE_LB = Math.ceil(log2fact(RACE_N));
export const RACE_W = 9, RACE_DY = 1.6;   // the longest bar, in slots; rows apart
function raceFilm() {
  const f = film(), mx = Math.max(...RACE.map(r => r.cmp));
  f.snap({ ro: `${RACE_N} valores desordenados` });
  RACE.forEach((R, k) => {
    const w = R.cmp / mx * RACE_W / 0.8;
    f.set(R.k, { c: R.cmp / mx * RACE_W / 2, r: k * RACE_DY, v: R.cmp, w, hue: 'red', flat: true, from: [0, k * RACE_DY] });
    if (k) f.set(RACE[k - 1].k, { hue: RACE[k - 1].k === 'qsw' || RACE[k - 1].k === 'ins' ? 'dark' : 'blue' });
    f.snap({ ro: `${R.name}: ${R.cmp} comparaciones` });
  });
  f.set('qsw', { hue: 'dark' }).snap({ ro: `n log₂ n = ${RACE_NLOGN}
ningún ordenamiento por comparaciones puede superar ${RACE_LB}` }).hold(3);
  return f.F;
}

export const FILMS = { cover: coverFilm(), insertion: insertionFilm(), merge: mergeFilm(), quick: quickFilm(), worst: worstFilm(), heapsort: heapsortFilm(), bound: decisionFilm(), radix: radixFilm(), race: raceFilm() };
export const STEP = { cover: 1.2, insertion: 1.1, merge: 1.3, quick: 0.9, worst: 1.4, heapsort: 1.4, bound: 1.6, radix: 2.0, race: 1.6 };
export const STILL = { cover: 11, insertion: 12, merge: 5, quick: 20, worst: 5, heapsort: 6, bound: 4, radix: 2, race: 6 };
export const at = clock(FILMS, STEP, STILL);
