// Selection and iteration: every program the pages quote and the figure runs, as its lines of Java (exactly as printed)
// and a JS function that runs it step by step. A step is one line executing: { ln, …the variables after it }. Pages,
// readouts, plates and questions read the outputs and counts from these traces, never typed twice. Each scene reads one
// clock (seconds) through U(s, key), its place in its own loop; with reduced motion each holds its still (STILL).
// Every snippet here was compiled and run with javac/java 8 and printed what these functions compute.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
// a trace of n steps played over the first (1 − hold) of a loop, then held: step k, and p (0 → 1) through it
export function stepAt(n, u, hold = 0.14) {
  const x = u / (1 - hold) * n;
  return x >= n ? { k: n - 1, p: 1, done: true } : { k: Math.floor(x), p: frac(x), done: false };
}

// ---------- opener and 2.1: halve if even, else 3n + 1, until n is 1 ----------
export const FLOW = { n0: 5 };
export const FLOW_CODE = [
  `int n = ${FLOW.n0};`, "int steps = 0;", "while (n != 1)", '{', "  if (n % 2 == 0)", '  {', "    n = n / 2;", '  }', '  else', '  {',
  "    n = 3 * n + 1;", '  }', '  steps++;', '}', 'System.out.println(steps);',
];
// each step names the flowchart box it is at (node) and the line running
export function flowTrace(n0 = FLOW.n0) {
  const T = []; let n, steps;
  const at = (node, ln, x = {}) => T.push({ node, ln, n, steps, ...x });
  n = n0; at('init', 0); steps = 0; at('init', 1);
  for (;;) {
    at('test', 2, { cond: n !== 1 });
    if (n === 1) break;
    at('even', 4, { cond: n % 2 === 0 });
    if (n % 2 === 0) { n = n / 2; at('half', 6); } else { n = 3 * n + 1; at('triple', 10); }
    steps++; at('count', 12);
  }
  at('print', 14, { out: String(steps) });
  return T;
}
export const FLOW_T = flowTrace();
export const FLOW_SEQ = [FLOW.n0, ...FLOW_T.filter(t => t.node === 'half' || t.node === 'triple').map(t => t.n)];
export const FLOW_STEPS = FLOW_T[FLOW_T.length - 1].steps;
export const FLOW_TESTS = FLOW_T.filter(t => t.node === 'test').length;
// the flowchart's boxes in words (2.1): the same algorithm, written for a person
export const FLOW_WORDS = { init: `mulai: n adalah ${FLOW.n0}`, test: "n bukan 1?", even: "apakah n genap?", half: "bagi dua", triple: "kalikan tiga, tambah 1", count: "hitung satu langkah", print: "sebutkan berapa langkahnya" };

// order matters (2.1): the same two statements, swapped
export const ORDER = { x: 3 };
export const ORDER_A = ["int x = 3;", "x = x * 2;", "x = x + 1;"], ORDER_B = ["int x = 3;", "x = x + 1;", "x = x * 2;"];
ORDER.a = ORDER.x * 2 + 1; ORDER.b = (ORDER.x + 1) * 2;

// ---------- 2.2 relational operators: a against b ----------
export const REL = { a: 7, bs: [4, 7, 9] };
export const REL_OPS = [['==', (a, b) => a === b], ['!=', (a, b) => a !== b], ['<', (a, b) => a < b], ['>', (a, b) => a > b], ['<=', (a, b) => a <= b], ['>=', (a, b) => a >= b]];
// phase j shows b = bs[j]; the six results come in one by one (shown: how many)
export const relAt = u => { const x = u * REL.bs.length, j = Math.floor(x), q = frac(x); return { j, b: REL.bs[j], shown: Math.floor(ss(0.12, 0.8, q) * REL_OPS.length + 1e-6), drop: ss(0, 0.1, q) }; };

// ---------- 2.3 if-else: two temperatures down the same code ----------
export const IFE = { temps: [34, 22], cut: 30 };
export const IFE_CODE = [`if (temp >= ${IFE.cut})`, '{', '  System.out.println("hot");', '}', 'else', '{', '  System.out.println("mild");', '}', 'System.out.println("done");'];
export function ifeTrace(temp) {
  const T = [], out = [], c = temp >= IFE.cut;
  T.push({ ln: 0, node: 'test', cond: c, out: [] });
  out.push(c ? 'hot' : 'mild'); T.push({ ln: c ? 2 : 6, node: c ? 'yes' : 'no', out: [...out] });
  out.push('done'); T.push({ ln: 8, node: 'done', out: [...out] });
  return T;
}
export const IFE_T = IFE.temps.map(ifeTrace);
// one-way: no else, so a mild day prints only "done"
export const ONEWAY_CODE = [`if (temp >= ${IFE.cut})`, '{', '  System.out.println("hot");', '}', 'System.out.println("done");'];
export const oneway = temp => [...(temp >= IFE.cut ? ['hot'] : []), 'done'];

// ---------- 2.4 multiway: the first true condition catches the score ----------
export const LADDER = { cuts: [90, 80, 70], grades: ['A', 'B', 'C', 'F'], scores: [83, 95, 64] };
export const LADDER_CODE = [
  `if (score >= ${LADDER.cuts[0]})`, '{', `  grade = "${LADDER.grades[0]}";`, '}', `else if (score >= ${LADDER.cuts[1]})`, '{', `  grade = "${LADDER.grades[1]}";`, '}',
  `else if (score >= ${LADDER.cuts[2]})`, '{', `  grade = "${LADDER.grades[2]}";`, '}', 'else', '{', `  grade = "${LADDER.grades[3]}";`, '}',
];
export const LADDER_TEST = [0, 4, 8, 12], LADDER_SET = [2, 6, 10, 14];
// for one score: the gates tested (each true or false), and the one that caught it
export function ladderTrace(score) {
  const T = [];
  for (let g = 0; g < 3; g++) { const c = score >= LADDER.cuts[g]; T.push({ ln: LADDER_TEST[g], gate: g, cond: c }); if (c) { T.push({ ln: LADDER_SET[g], gate: g, set: LADDER.grades[g] }); return T; } }
  T.push({ ln: LADDER_TEST[3], gate: 3, cond: true }); T.push({ ln: LADDER_SET[3], gate: 3, set: LADDER.grades[3] });
  return T;
}
export const LADDER_T = LADDER.scores.map(ladderTrace);
export const grade = s => ladderTrace(s).at(-1).set;
// the same chain with the tests in the wrong order (>= 70 first): every passing score is a C
export const gradeWrongOrder = s => s >= 70 ? 'C' : s >= 80 ? 'B' : s >= 90 ? 'A' : 'F';

// ---------- 2.4 nested if: the inner test runs only when the outer one is true ----------
export const NEST = { age: 16, cases: [[17, true], [17, false], [14, true]] };
export const NEST_CODE = [`if (age >= ${NEST.age})`, '{', "  if (hasPermit)", '  {', "    System.out.println(\"may drive\");", '  }', '  else', '  {', "    System.out.println(\"needs a permit\");", '  }', '}', 'System.out.println("done");'];
export function nestTrace([age, permit]) {
  const T = [], out = [], o = age >= NEST.age;
  T.push({ ln: 0, gate: 'outer', cond: o, out: [] });
  if (o) { T.push({ ln: 2, gate: 'inner', cond: permit, out: [] }); out.push(permit ? "may drive" : "needs a permit"); T.push({ ln: permit ? 4 : 8, gate: permit ? 'yes' : 'no', out: [...out] }); }
  out.push('done'); T.push({ ln: 11, gate: 'done', out: [...out] });
  return T;
}
export const NEST_T = NEST.cases.map(nestTrace);

// ---------- 2.5 logical operators: the truth table ----------
export const ROWS = [[true, true], [true, false], [false, true], [false, false]];
export const LOGIC = [['a', (a, b) => a], ['b', (a, b) => b], ["a && b", (a, b) => a && b], ["a || b", (a, b) => a || b], ['!a', a => !a]];
// precedence: ! then && then ||
export const PREC = { a: false, b: true, c: false };
PREC.val = !PREC.a || PREC.b && PREC.c;          // (!a) || (b && c)
PREC.wrong = (!PREC.a || PREC.b) && PREC.c;

// ---------- 2.5 short-circuit evaluation: 10 / x is never reached when x is 0 ----------
export const SHORT = { xs: [4, 0], k: 10, cut: 2 };
export const SHORT_EXPR = [`x != 0 && ${SHORT.k} / x > ${SHORT.cut}`, `x == 0 || ${SHORT.k} / x > ${SHORT.cut}`];
// for one x: each row's left result, whether the right side ran (and its result), and the whole
export function shortEval(x) {
  const div = () => { if (x === 0) throw new Error("ArithmeticException: / by zero"); return Math.trunc(SHORT.k / x) > SHORT.cut; };
  const l0 = x !== 0, r0 = l0 ? div() : null, l1 = x === 0, r1 = l1 ? null : div();
  return [{ left: l0, ran: l0, right: r0, val: l0 && r0 }, { left: l1, ran: !l1, right: r1, val: l1 || r1 }];
}
export const SHORT_T = SHORT.xs.map(shortEval);

// ---------- 2.6 De Morgan’s laws: two pairs of columns that come out the same ----------
export const DEM = [
  { l: "!(a && b)", r: "!a || !b", fl: (a, b) => !(a && b), fr: (a, b) => !a || !b },
  { l: "!(a || b)", r: "!a && !b", fl: (a, b) => !(a || b), fr: (a, b) => !a && !b },
];
export const DEM_OK = DEM.map(d => ROWS.every(([a, b]) => d.fl(a, b) === d.fr(a, b)));
// a tempting non-equivalence: !(a && b) against !a && !b differ on two rows
export const DEM_WRONG = ROWS.filter(([a, b]) => !(a && b) !== (!a && !b)).length;
// rows fill in (0 → 0.55), then the right column slides onto the left (0.6 → 0.75), held, and slides back
export const demAt = u => ({ rows: Math.min(4, Math.floor(ss(0.04, 0.55, u) * 4 + 1e-6)), stack: gb(u, 0.6, 0.75, 0.9, 0.98) });

// ---------- 2.6 comparing object references ----------
export const REFS = { word: 'atlas' };
export const REFS_CODE = [`String s1 = new String("${REFS.word}");`, "String s2 = s1;", `String s3 = new String("${REFS.word}");`, "String s4 = null;"];
// which object each variable refers to (0 or 1; null for none)
export const REFS_TO = { s1: 0, s2: 0, s3: 1, s4: null };
const same = (x, y) => REFS_TO[x] === REFS_TO[y];
export const REFS_CMP = [
  { e: "s1 == s2", v: same('s1', 's2'), uses: ['s1', 's2'] },
  { e: "s1 == s3", v: same('s1', 's3'), uses: ['s1', 's3'] },
  { e: 's1.equals(s3)', v: true, uses: ['s1', 's3'] },
  { e: "s4 == null", v: REFS_TO.s4 === null, uses: ['s4'] },
];
export const refsAt = u => { const x = u * REFS_CMP.length; return { j: Math.floor(x), q: frac(x) }; };

// ---------- 2.7 a while loop, traced ----------
export const WHILE = { k0: 1, last: 4 };
export const WHILE_CODE = ["int sum = 0;", `int k = ${WHILE.k0};`, `while (k <= ${WHILE.last})`, '{', "  sum += k;", '  k++;', '}', 'System.out.println(sum);'];
export function whileTrace() {
  const T = []; let sum, k, rows = [];
  sum = 0; T.push({ ln: 0, sum, k: null, rows: [] });
  k = WHILE.k0; T.push({ ln: 1, sum, k, rows: [] });
  for (;;) {
    const c = k <= WHILE.last; rows = [...rows, { k, sum, c }];
    T.push({ ln: 2, sum, k, cond: c, rows });
    if (!c) break;
    sum += k; T.push({ ln: 4, sum, k, rows });
    k++; T.push({ ln: 5, sum, k, rows });
  }
  T.push({ ln: 7, sum, k, rows, out: String(sum) });
  return T;
}
export const WHILE_T = whileTrace();
export const WHILE_SUM = WHILE_T.at(-1).sum, WHILE_TESTS = WHILE_T.filter(t => t.ln === 2).length, WHILE_BODY = WHILE_T.filter(t => t.ln === 4).length;

// ---------- 2.7 three loops gone wrong: never entered, never ending, one short ----------
export const ERR = [
  { key: 'never', code: ["int k = 10;", "while (k < 5)", '{', '  k++;', '}'], k0: 10, test: k => k < 5, step: k => k + 1 },
  { key: 'forever', code: ["int k = 1;", "while (k != 6)", '{', "  k += 2;", '}'], k0: 1, test: k => k !== 6, step: k => k + 2 },
  { key: 'short', code: ["int k = 1;", "while (k < 5)", '{', '  System.out.print(k);', '  k++;', '}'], k0: 1, test: k => k < 5, step: k => k + 1, want: 5 },
];
// run a loop at most cap times: the values k takes inside the body, and whether it stopped
export function errRun(e, cap = 8) { const ks = []; let k = e.k0; while (e.test(k) && ks.length < cap) { ks.push(k); k = e.step(k); } return { ks, stopped: !e.test(k), kEnd: k }; }
export const ERR_R = ERR.map(e => errRun(e));
export const ERR_PRINT = ERR_R[2].ks.join('');                     // what the off-by-one loop prints
// iterations shown so far at u (one per beat; the endless one keeps going until the loop fades)
export const errAt = u => ss(0.04, 0.86, u) * 8;

// ---------- 2.8 a for loop: initialize, test, body, update ----------
export const FOR = { n: 3 };
export const FOR_CODE = [`for (int i = 0; i < ${FOR.n}; i++)`, '{', '  System.out.println(i);', '}'];
export const FOR_PART = ["int i = 0", `i < ${FOR.n}`, 'i++'];
export function forTrace() {
  const T = [], out = []; let i = 0;
  T.push({ st: 'init', i, out: [] });
  for (;;) {
    const c = i < FOR.n; T.push({ st: 'test', i, cond: c, out: [...out] });
    if (!c) break;
    out.push(String(i)); T.push({ st: 'body', i, out: [...out] });
    i++; T.push({ st: 'update', i, out: [...out] });
  }
  T.push({ st: 'exit', i, out: [...out] });
  return T;
}
export const FOR_T = forTrace();
export const FOR_COUNT = st => FOR_T.filter(t => t.st === st).length;
export const FOR_WHILE = ["int i = 0;", `while (i < ${FOR.n})`, '{', '  System.out.println(i);', '  i++;', '}'];

// ---------- 2.9 the digits of a number: sum, largest, how many odd ----------
export const DIG = { n0: 3725 };
export const DIG_CODE = [
  `int n = ${DIG.n0};`, "int sum = 0;", "int max = 0;", "int odd = 0;", "while (n > 0)", '{', "  int d = n % 10;", "  sum += d;", "  if (d > max)", '  {',
  "    max = d;", '  }', "  if (d % 2 == 1)", '  {', '    odd++;', '  }', "  n /= 10;", '}',
];
export function digTrace(n0 = DIG.n0) {
  const T = []; let n = n0, sum = 0, max = 0, odd = 0, d = null, it = -1;
  const at = (ln, x = {}) => T.push({ ln, n, sum, max, odd, d, it, ...x });
  at(0); at(1); at(2); at(3);
  for (;;) {
    at(4, { cond: n > 0 });
    if (!(n > 0)) break;
    it++; d = n % 10; at(6);
    sum += d; at(7);
    at(8, { cond: d > max }); if (d > max) { max = d; at(10); }
    at(12, { cond: d % 2 === 1 }); if (d % 2 === 1) { odd++; at(14); }
    n = Math.trunc(n / 10); at(16);
  }
  return T;
}
export const DIG_T = digTrace();
export const DIG_DIGITS = String(DIG.n0).split('').map(Number);                       // most significant first
export const DIG_END = DIG_T.at(-1);
export const DIG_COUNT = DIG_DIGITS.length;
export const DIG_AVG_INT = Math.trunc(DIG_END.sum / DIG_COUNT), DIG_AVG = DIG_END.sum / DIG_COUNT;
export const DIG_MIN = Math.min(...DIG_DIGITS);
export const AVG_CODE = [`double avg = (double) sum / ${DIG_COUNT};`, `int avgInt = sum / ${DIG_COUNT};`];
// divisibility: n % k == 0
export const DIV = { n: DIG.n0, ks: [3, 5] };
DIV.rem = DIV.ks.map(k => DIV.n % k);

// ---------- 2.10 strings: reverse one, count a substring in another ----------
export const STR = { word: 'drawer', s: 'banana', find: 'an' };
export const REV_CODE = [`String word = "${STR.word}";`, "String rev = \"\";", "for (int i = 0; i < word.length(); i++)", '{', "  rev = word.substring(i, i + 1) + rev;", '}'];
export const CNT_CODE = [`String s = "${STR.s}";`, 'int count = 0;', `for (int i = 0; i < s.length() - ${STR.find.length - 1}; i++)`, '{', `  if (s.substring(i, i + ${STR.find.length}).equals("${STR.find}"))`, '  {', '    count++;', '  }', '}'];
export const revSteps = () => { const T = []; let rev = ''; for (let i = 0; i < STR.word.length; i++) { rev = STR.word.substring(i, i + 1) + rev; T.push({ i, rev }); } return T; };
export const REV_T = revSteps(), REV = REV_T.at(-1).rev;
export const cntSteps = () => { const T = [], L = STR.find.length; let count = 0; for (let i = 0; i < STR.s.length - (L - 1); i++) { const w = STR.s.substring(i, i + L), m = w === STR.find; if (m) count++; T.push({ i, w, m, count }); } return T; };
export const CNT_T = cntSteps(), CNT = CNT_T.at(-1).count;
// the first half of the loop reverses, the second counts
export const strAt = u => ({ rev: stepAt(REV_T.length, Math.min(u / 0.48, 1), 0.12), cnt: u < 0.5 ? null : stepAt(CNT_T.length, (u - 0.5) / 0.5, 0.14) });

// ---------- 2.11 nested loops: a grid, row by row ----------
export const GRID = { rows: 3, cols: 4 };
export const GRID_CODE = [`for (int r = 0; r < ${GRID.rows}; r++)`, '{', `  for (int c = 0; c < ${GRID.cols}; c++)`, '  {', "    System.out.print(r * c + \" \");", '  }', '  System.out.println();', '}'];
export function gridTrace() {
  const T = [], lines = ['']; for (let r = 0; r < GRID.rows; r++) {
    for (let c = 0; c < GRID.cols; c++) { lines[lines.length - 1] += r * c + ' '; T.push({ ln: 4, r, c, inner: T.filter(t => t.ln === 4).length + 1, lines: [...lines] }); }
    lines.push(''); T.push({ ln: 6, r, c: GRID.cols, inner: T.filter(t => t.ln === 4).length, lines: [...lines] });
  }
  return T;
}
export const GRID_T = gridTrace();
export const GRID_INNER = GRID.rows * GRID.cols, GRID_OUT = GRID_T.at(-1).lines.slice(0, GRID.rows);
// a triangle: the inner bound follows the outer variable (c <= r)
export const TRI = { rows: 4 };
TRI.code = ['int count = 0;', `for (int r = 0; r < ${TRI.rows}; r++)`, '{', '  for (int c = 0; c <= r; c++)', '  {', '    count++;', '  }', '}'];
TRI.count = Array.from({ length: TRI.rows }, (_, r) => r + 1).reduce((a, b) => a + b, 0);

// ---------- 2.12 counting how many times a statement runs ----------
export const RT = { nMax: 8, show: 6 };
export const RT_ONE = ["for (int i = 0; i < n; i++)", '{', '  count++;', '}'];
export const RT_TWO = ["for (int i = 0; i < n; i++)", '{', "  for (int j = 0; j < n; j++)", '  {', '    count++;', '  }', '}'];
// statement counts, by running the loops
export const countOne = n => { let c = 0; for (let i = 0; i < n; i++) c++; return c; };
export const countTwo = n => { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c++; return c; };
export const testsOne = n => n + 1;                                   // i < n is checked n + 1 times
// n climbs 1 → nMax, one beat each, held at the top
export const rtAt = u => Math.min(RT.nMax, 1 + Math.floor(ss(0.02, 0.8, u) * RT.nMax));

// ---------- loops ----------
export const BEAT = { flow: 1.05, ife: 1.3, ladder: 1.1, nest: 1.15, while: 1.0, for: 1.0, dig: 0.62, grid: 0.85 };
const tot = T => T.reduce((a, t) => a + t.length, 0);
export const RUN = {
  flow: Math.round(FLOW_T.length * BEAT.flow / 0.86), rel: 15, ife: Math.round(tot(IFE_T) * BEAT.ife / 0.8), ladder: Math.round(tot(LADDER_T) * BEAT.ladder / 0.8),
  nest: Math.round(tot(NEST_T) * BEAT.nest / 0.8), logic: 12, short: 14, dem: 14, refs: 16, while: Math.round(WHILE_T.length * BEAT.while / 0.86), err: 14,
  for: Math.round(FOR_T.length * BEAT.for / 0.84), dig: Math.round(DIG_T.length * BEAT.dig / 0.86), str: 24, grid: Math.round(GRID_T.length * BEAT.grid / 0.84), rt: 14,
};
export const STILL = {
  flow: RUN.flow * 0.47, rel: 4.2, ife: RUN.ife * 0.2, ladder: RUN.ladder * 0.2, nest: RUN.nest * 0.86, logic: 7.6, short: 10.6, dem: 11, refs: 5.5,
  while: RUN.while * 0.62, err: 10, for: RUN.for * 0.5, dig: RUN.dig * 0.5, str: 9, grid: RUN.grid * 0.55, rt: 11,
};
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// several cases in turn (cases: list of traces), each given time in proportion to its steps, with a rest after each
export function casesAt(Ts, u, rest = 0.2) {
  const n = Ts.map(T => T.length), all = n.reduce((a, b) => a + b, 0);
  let x = u * all;
  for (let j = 0; j < Ts.length; j++) {
    if (x < n[j] || j === Ts.length - 1) { const v = Math.min(x / n[j], 1); return { j, q: v, ...stepAt(n[j], v, rest) }; }
    x -= n[j];
  }
}
