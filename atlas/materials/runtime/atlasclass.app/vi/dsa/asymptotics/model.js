// Analyzing algorithms: every program the pages quote (Python) and the figure runs, as its source and a JS run of the
// same steps through ../film.js. Every number the text, the readout and the plates quote is computed here.
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

const lg = Math.log2;

// ---------- opener: linear search against binary search, on the same sorted list ----------
export const COVER_A = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 72, 81, 90, 95, 99];
export const COVER_T = 72;
export const ROW2 = 3.2;   // the binary search's row, below the linear one
export const LINEAR = [
  "def linear_search(a, target):",
  "    for i in range(len(a)):",
  "        if a[i] == target:",
  "            return i",
  "    return -1",
];
export const BINARY = [
  "def binary_search(a, target):",
  "    low, high = 0, len(a) - 1",
  "    while low <= high:",
  "        mid = (low + high) // 2",
  "        if a[mid] == target:",
  "            return mid",
  "        elif a[mid] < target:",
  "            low = mid + 1",
  '        else:',
  "            high = mid - 1",
  "    return -1",
];
// the searches themselves, counting comparisons with the target (a[i] == target, or a[mid] against it: one probe)
export function linearSearch(a, t) { let cmp = 0; for (let i = 0; i < a.length; i++) { cmp++; if (a[i] === t) return { at: i, cmp }; } return { at: -1, cmp }; }
export function binarySearch(a, t) {
  let lo = 0, hi = a.length - 1, cmp = 0; const mids = [];
  while (lo <= hi) { const mid = (lo + hi) >> 1; mids.push(mid); cmp++; if (a[mid] === t) return { at: mid, cmp, mids }; if (a[mid] < t) lo = mid + 1; else hi = mid - 1; }
  return { at: -1, cmp, mids };
}
export const COVER_LIN = linearSearch(COVER_A, COVER_T), COVER_BIN = binarySearch(COVER_A, COVER_T);
function coverFilm() {
  const A = COVER_A, t = COVER_T;
  const lin = film(), bin = film();
  A.forEach((v, c) => { lin.set('l' + c, { c, r: 0, v }); bin.set('b' + c, { c, r: ROW2, v }); });
  const ln = k => [N('ln', k === 1 ? "tuyến tính: 1 lần so sánh" : `tuyến tính: ${k} lần so sánh`, -0.5, -1.25, 'board')];
  const bn = k => [N('bn', k === 1 ? "nhị phân: 1 lần so sánh" : `nhị phân: ${k} lần so sánh`, -0.5, ROW2 - 1.25, 'board')];
  lin.snap({ notes: ln(0), ro: `tìm ${t} trong ${A.length} giá trị đã sắp xếp` });
  for (let i = 0, k = 0; i < A.length; i++) {
    k++; lin.paint('paper').paint('dark', A.slice(0, i).map((_, j) => 'l' + j)).set('l' + i, { hue: 'red' });
    lin.snap({ ptr: [P('i', 'i', i, 0)], notes: ln(k), line: { l: 2 } });
    if (A[i] === t) { lin.set('l' + i, { hue: 'blue' }).snap({ ptr: [P('i', 'i', i, 0)], notes: ln(k), line: { l: 3 } }); break; }
  }
  bin.snap({ notes: bn(0) });
  let lo = 0, hi = A.length - 1, k = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1; k++;
    bin.set('b' + mid, { hue: 'red' });
    const ptr = [P('lo', 'low', lo, ROW2, 'blue', 0), P('hi', 'high', hi, ROW2, 'blue', 1), P('mid', 'mid', mid, ROW2, 'red', 2)];
    bin.snap({ ptr, notes: bn(k), line: { b: 3 } });
    if (A[mid] === t) { bin.set('b' + mid, { hue: 'blue' }).snap({ ptr, notes: bn(k), line: { b: 5 } }); break; }
    if (A[mid] < t) { for (let j = lo; j <= mid; j++) bin.set('b' + j, { hue: 'dark' }); lo = mid + 1; }
    else { for (let j = mid; j <= hi; j++) bin.set('b' + j, { hue: 'dark' }); hi = mid - 1; }
    bin.snap({ ptr: [P('lo', 'low', lo, ROW2, 'blue', 0), P('hi', 'high', hi, ROW2, 'blue', 1)], notes: bn(k), line: { b: A[mid] < t ? 7 : 9 } });
  }
  const F = together(lin.F, bin.F);
  F.forEach(f => f.ro = `linear search ${f.notes[0].html.split(': ')[1]}\nbinary search ${f.notes[1].html.split(': ')[1]}`);
  F.push(...Array(3).fill(F.at(-1)));
  return F;
}
// two runs side by side, step for step: the shorter holds its last frame
function together(A, B) {
  return Array.from({ length: Math.max(A.length, B.length) }, (_, k) => {
    const a = A[Math.min(k, A.length - 1)], b = B[Math.min(k, B.length - 1)];
    return { tiles: { ...a.tiles, ...b.tiles }, edges: {}, ptr: [...a.ptr, ...b.ptr], notes: [...a.notes, ...b.notes], line: { ...a.line, ...b.line }, n: {}, ro: '' };
  });
}
// how many probes each needs, in the worst case, as the list grows: n against floor(log2 n) + 1
export const worstLinear = n => n, worstBinary = n => Math.floor(lg(n)) + 1;
export const SIZES = [15, 1000, 1e6, 1e9];

// ---------- 1.1 counting steps: every pair once ----------
export const PAIRS_N = 6;
export const PAIRS = [
  "def count_pairs(a):",
  "    n = len(a)",
  "    count = 0",
  "    for i in range(n):",
  "        for j in range(i + 1, n):",
  "            count += 1",
  "    return count",
];
export const pairCount = n => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c; };
export const PAIRS_COUNT = pairCount(PAIRS_N);
export const PAIRS_A = [4, 9, 2, 7, 5, 3];
export const PAIR_ROW = 1.6;   // the pairs' triangle starts this far below the list
function pairsFilm() {
  const f = film(), n = PAIRS_N; let count = 0;
  PAIRS_A.forEach((v, c) => f.set('a' + c, { c, r: 0, v }));
  f.snap({ ro: `n = ${n}   count = 0`, notes: [N('c', "count = 0", n + 0.6, 0, 'board')] });
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    count++;
    f.paint('paper', PAIRS_A.map((_, k) => 'a' + k)).set('a' + i, { hue: 'red' }).set('a' + j, { hue: 'blue' });
    for (const k of Object.keys(f.F.at(-1).tiles)) if (k.startsWith('p')) f.set(k, { hue: 'paper' });
    f.set(`p${i}_${j}`, { c: j, r: PAIR_ROW + i, v: `${i},${j}`, hue: 'red', from: [j, 0] });
    f.snap({ ptr: [P('i', 'i', i, 0, 'red'), P('j', 'j', j, 0, 'blue', 1)], line: { m: 5 }, ro: `i = ${i}   j = ${j}
count = ${count}`, notes: [N('c', `count = ${count}`, n + 0.6, 0, 'board')] });
  }
  for (const k of Object.keys(f.F.at(-1).tiles)) if (k.startsWith('p')) f.set(k, { hue: 'blue' });
  f.paint('paper', PAIRS_A.map((_, k) => 'a' + k));
  f.snap({ line: { m: 6 }, ro: `count = ${count} = ${n}·${n - 1}/2`, notes: [N('c', `count = ${count}`, n + 0.6, 0, 'board'), N('f', `n(n − 1)/2 = ${count}`, n - 3, PAIR_ROW + n, 'board')] }).hold(3);
  return f.F;
}

// ---------- 1.2 growth rates ----------
export const GROWTH = [
  { k: 'log', name: "log₂ n", f: n => lg(n), big: 'O(log n)' },
  { k: 'lin', name: 'n', f: n => n, big: 'O(n)' },
  { k: 'nlog', name: "n log₂ n", f: n => n * lg(n), big: 'O(n log n)' },
  { k: 'sq', name: "n²", f: n => n * n, big: 'O(n²)' },
  { k: 'exp', name: "2ⁿ", f: n => 2 ** n, big: 'O(2ⁿ)' },
];
export const GROWTH_X = [0, 20], GROWTH_Y = [0, 120], GROWTH_RUN = 16;
// the marker sweeps n from 1 to 20 and back
export const growthN = s => s.reduced ? 10 : 1 + 19 * (0.5 - 0.5 * Math.cos(2 * Math.PI * frac(s.c / GROWTH_RUN)));
// time at a billion simple steps a second, for the table: seconds
export const OPS = 1e9;
export const TABLE_N = [10, 1000, 1e6];
export function secs(f, n) { return f(n) / OPS; }
// a duration in words: ns, µs, ms, s, minutes, days, years, or "longer than the universe has existed"
export function dur(s) {
  if (!Number.isFinite(s) || s > 4.4e17) return "lâu hơn tuổi của vũ trụ";
  const units = [[3.156e7, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes'], [1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [1e-9, 'ns']];
  for (const [u, name] of units) if (s >= u) { const v = s / u; return `${v >= 100 ? Math.round(v).toLocaleString('en-US') : +v.toPrecision(2)} ${name}`; }
  return `${+(s * 1e9).toPrecision(2)} ns`;
}

// ---------- 1.3 Big-O, Ω and Θ: f(n) = 3n² + 5n + 2 between 3n² and 4n² ----------
export const BIG = { a: 3, b: 5, c: 2, hi: 4, lo: 3 };
export const bigF = n => BIG.a * n * n + BIG.b * n + BIG.c;
// the smallest whole n0 from which f(n) <= hi·n² for good (f − hi·n² is a downward parabola past its root)
export const BIG_N0 = (() => { let n = 1; while (bigF(n) > BIG.hi * n * n) n++; return n; })();
export const BIG_X = [0, 10], BIG_Y = [0, 420], BIG_RUN = 14;
export const bigN = s => s.reduced ? 8 : 1 + 8.5 * (0.5 - 0.5 * Math.cos(2 * Math.PI * frac(s.c / BIG_RUN)));

// ---------- 1.4 best, worst and average case: linear search ----------
export const CASE_A = [7, 3, 9, 1, 8, 4];
export const CASE_T = [7, 4, 5];   // best (first), worst found (last), absent
export const CASES = CASE_T.map(t => ({ t, ...linearSearch(CASE_A, t) }));
export const AVG_HIT = (CASE_A.length + 1) / 2;   // a successful search, every position equally likely
function casesFilm() {
  const f = film(), A = CASE_A, labels = ["trường hợp tốt nhất", "trường hợp xấu nhất (phần tử cuối)", "trường hợp xấu nhất (không có)"];
  A.forEach((v, c) => f.set('a' + c, { c, r: 0, v }));
  CASE_T.forEach((t, k) => {
    f.paint('paper', A.map((_, j) => 'a' + j)).set('t', { c: A.length + 1.6, r: 0, v: t, hue: 'blue' });
    f.snap({ ro: `giá trị cần tìm ${t}: ${labels[k]}`, notes: [N('n', labels[k], A.length + 1.6, -1.2, 'board')] });
    let cmp = 0;
    for (let i = 0; i < A.length; i++) {
      cmp++; f.set('a' + i, { hue: 'red' });
      f.snap({ ptr: [P('i', 'i', i, 0)], line: { m: 2 }, ro: `giá trị cần tìm ${t}   số lần so sánh ${cmp}`, notes: [N('n', labels[k], A.length + 1.6, -1.2, 'board')] });
      if (A[i] === t) { f.set('a' + i, { hue: 'blue' }).snap({ ptr: [P('i', 'i', i, 0)], line: { m: 3 }, ro: cmp > 1 ? `tìm thấy tại ${i} sau ${cmp} lần so sánh` : `tìm thấy tại ${i} sau 1 lần so sánh`, notes: [N('n', labels[k], A.length + 1.6, -1.2, 'board')] }); break; }
      f.set('a' + i, { hue: 'dark' });
    }
    if (!A.includes(t)) f.snap({ line: { m: 4 }, ro: `không có: ${cmp} lần so sánh, trả về −1`, notes: [N('n', labels[k], A.length + 1.6, -1.2, 'board')] });
    f.hold(1);
  });
  return f.F;
}

// ---------- 1.5 recurrences: merge sort's recursion tree for n = 8 ----------
export const REC_N = 8;
export const MERGE = [
  "def merge_sort(a):",
  "    if len(a) <= 1:",
  "        return a",
  "    mid = len(a) // 2",
  "    left = merge_sort(a[:mid])",
  "    right = merge_sort(a[mid:])",
  "    return merge(left, right)   # n steps",
];
export const REC_LEVELS = lg(REC_N) + 1;            // levels 0 … log2 n
export const REC_TOTAL = REC_N * REC_LEVELS;        // every level does n work
export const REC_DY = 1.6, REC_W = 8;               // rows apart; columns the tree spans
export const recX = (L, k) => (k + 0.5) * REC_W / 2 ** L - 0.5;
// T(n) = 2T(n/2) + n with T(1) = 1, by the recurrence itself
export const T = n => n <= 1 ? 1 : 2 * T(n / 2) + n;
function recFilm() {
  const f = film();
  f.snap({ ro: `T(${REC_N}) = 2T(${REC_N / 2}) + ${REC_N}` });
  let sum = 0;
  for (let L = 0; L < REC_LEVELS; L++) {
    const k = 2 ** L, size = REC_N / k;
    for (let j = 0; j < k; j++) {
      f.set(`n${L}_${j}`, { c: recX(L, j), r: L * REC_DY, v: size, shape: 'node', hue: 'red', from: L ? [recX(L - 1, j >> 1), (L - 1) * REC_DY] : undefined });
      if (L) f.edge(`e${L}_${j}`, { a: `n${L - 1}_${j >> 1}`, b: `n${L}_${j}` });
    }
    if (L) for (let j = 0; j < k / 2; j++) f.set(`n${L - 1}_${j}`, { hue: 'paper' });
    sum += REC_N;
    const notes = Array.from({ length: L + 1 }, (_, l) => N('L' + l, `${2 ** l} × ${REC_N / 2 ** l} = ${REC_N}`, REC_W + 0.4, l * REC_DY));
    f.snap({ ro: k > 1 ? `tầng ${L}: ${k} bài toán con cỡ ${size}
công việc đến nay ${sum}` : `tầng ${L}: 1 bài toán con cỡ ${size}
công việc đến nay ${sum}`, notes });
  }
  const notes = Array.from({ length: REC_LEVELS }, (_, l) => N('L' + l, `${2 ** l} × ${REC_N / 2 ** l} = ${REC_N}`, REC_W + 0.4, l * REC_DY));
  for (let L = 0; L < REC_LEVELS; L++) for (let j = 0; j < 2 ** L; j++) f.set(`n${L}_${j}`, { hue: 'blue' });
  f.snap({ ro: `${REC_LEVELS} tầng × ${REC_N} = ${REC_TOTAL}
n(log₂ n + 1)`, notes: [...notes, N('tot', `${REC_LEVELS} tầng × ${REC_N} = ${REC_TOTAL}`, REC_W + 0.4, REC_LEVELS * REC_DY - 0.2, 'board')] }).hold(3);
  return f.F;
}

// ---------- 1.6 the master theorem: where the work is ----------
// T(n) = a T(n/b) + n^d; level L does a^L (n / b^L)^d work. Three recurrences at n = 8, each drawn to its own scale.
export const MASTER = [
  { k: 'leaf', a: 4, b: 2, d: 1, src: 'T(n) = 4T(n/2) + n', ans: 'Θ(n²)', why: "các lá chiếm ưu thế" },
  { k: 'even', a: 2, b: 2, d: 1, src: 'T(n) = 2T(n/2) + n', ans: "Θ(n log n)", why: "mọi tầng bằng nhau" },
  { k: 'root', a: 2, b: 2, d: 2, src: 'T(n) = 2T(n/2) + n²', ans: 'Θ(n²)', why: "gốc chiếm ưu thế" },
];
export const MASTER_N = 8, MASTER_W = 4.0, MASTER_GAP = 5.6;
export const levelWork = ({ a, b, d }, n, L) => a ** L * (n / b ** L) ** d;
export const masterCase = ({ a, b, d }) => { const c = Math.log(a) / Math.log(b); return Math.abs(c - d) < 1e-9 ? 2 : d < c ? 1 : 3; };   // 1 leaves, 2 even, 3 root
for (const R of MASTER) {
  R.levels = Array.from({ length: lg(MASTER_N) + 1 }, (_, L) => levelWork(R, MASTER_N, L));
  R.total = R.levels.reduce((s, x) => s + x, 0);
  R.crit = Math.log(R.a) / Math.log(R.b);
  R.case = masterCase(R);
}
function masterFilm() {
  const f = film(), nL = lg(MASTER_N) + 1;
  f.snap({ ro: "công việc mỗi tầng" });
  for (let L = 0; L < nL; L++) {
    MASTER.forEach((R, g) => {
      const mx = Math.max(...R.levels), w = R.levels[L] / mx * MASTER_W / 0.8;
      f.set(`${R.k}${L}`, { c: g * MASTER_GAP, r: L * 1.0, v: R.levels[L], w, hue: 'red', flat: true, from: [g * MASTER_GAP, L - 1] });
      if (L) f.set(`${R.k}${L - 1}`, { hue: 'paper' });
    });
    f.snap({ ro: `tầng ${L}: ${MASTER.map(R => R.levels[L]).join(' · ')}` });
  }
  MASTER.forEach((R, g) => { const mx = R.levels.indexOf(Math.max(...R.levels)); for (let L = 0; L < nL; L++) f.set(`${R.k}${L}`, { hue: R.case === 2 ? 'blue' : L === mx ? 'blue' : 'paper' }); });
  f.snap({ ro: MASTER.map(R => `${R.ans}: ${R.why}`).join('\n'), notes: MASTER.map((R, g) => N('a' + g, `${R.ans}`, g * MASTER_GAP - 0.5, nL + 0.3, 'board')) }).hold(3);
  return f.F;
}

// ---------- 1.7 amortized analysis: a dynamic array that doubles ----------
export const AM_N = 9;
export const APPEND = [
  "def append(self, x):",
  "    if self.size == self.capacity:",
  "        self.capacity *= 2",
  "        new = [None] * self.capacity",
  "        for i in range(self.size):",
  "            new[i] = self.data[i]   # copy",
  "        self.data = new",
  "    self.data[self.size] = x",
  "    self.size += 1",
];
// appending 1 … n to an array of capacity 1: copies at each resize, and the total cost (copies + writes)
export function amortRun(n) {
  let cap = 1, size = 0, copies = 0; const steps = [];
  for (let k = 1; k <= n; k++) { let c = 0; if (size === cap) { c = size; copies += size; cap *= 2; } size++; steps.push({ k, cap, copy: c, copies, cost: copies + size }); }
  return { steps, cap, copies, cost: copies + n };
}
export const AM = amortRun(AM_N);
export const AM_ROW2 = 2.0;
function amortFilm() {
  const f = film(); let cap = 1;
  f.snap({ n: { s: 1 }, ro: "sức chứa 1, rỗng" });
  for (const st of AM.steps) {
    const ids = Array.from({ length: st.k - 1 }, (_, j) => 'x' + j);
    if (st.copy) {
      ids.forEach(id => f.set(id, { r: AM_ROW2, hue: 'red' }));
      f.snap({ n: { s: cap }, line: { m: 2 }, ro: `đầy: sức chứa ${cap} → ${st.cap}
sao chép ${st.copy}` });
      cap = st.cap; ids.forEach(id => f.set(id, { r: 0, hue: 'paper' }));
      f.snap({ n: { s: cap }, line: { m: 5 }, ro: `đã sao chép ${st.copy}   số lần sao chép đến nay ${st.copies}` });
    }
    ids.forEach(id => f.set(id, { hue: 'paper' }));
    f.set('x' + (st.k - 1), { c: st.k - 1, r: 0, v: st.k, hue: 'blue', from: [st.k - 1, -1.4] });
    f.snap({ n: { s: cap }, line: { m: 7 }, ro: `append ${st.k}: tổng chi phí ${st.cost}
trung bình ${+(st.cost / st.k).toFixed(2)} mỗi lần append` });
  }
  f.hold(3);
  return f.F;
}

// ---------- the films, their pace and their stills ----------
export const FILMS = { cover: coverFilm(), count: pairsFilm(), cases: casesFilm(), recur: recFilm(), master: masterFilm(), amort: amortFilm() };
export const STEP = { cover: 1.3, count: 1.0, cases: 1.1, recur: 1.8, master: 1.6, amort: 1.3 };
export const STILL = { cover: 6, count: 10, cases: 8, recur: 4, master: 4, amort: 16 };
export const at = clock(FILMS, STEP, STILL);
