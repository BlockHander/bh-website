// Using objects and methods: every program the pages quote and the figure runs, as source lines, and a JS function
// computing what it does (its output, or the memory after each line), so no value is typed twice. Java's int
// arithmetic is idiv/irem/wrap; a double prints as jd() does (Java prints 7.0 where JS prints 7). Each snippet was
// compiled and run with javac/java 8. Each scene reads one clock (seconds) through U(s, key), its place in its loop.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { refs: 15, compile: 21, types: 15, print: 12, arith: 14, assign: 13, cast: 16, overflow: 12, compound: 18, api: 12, method: 14, random: 18, blueprint: 12, newobj: 13, call: 12, concat: 14, tiles: 18, compare: 15 };
export const STILL = { refs: 13.2, compile: 19.6, types: 13.6, print: 10.8, arith: 12.4, assign: 11.6, cast: 3.4, overflow: 9.4, compound: 15.4, api: 9.6, method: 8.4, random: 16.2, blueprint: 9.8, newobj: 11, call: 4.4, concat: 12.4, tiles: 6.6, compare: 13.2 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// a listing of n lines run one at a time between u = a and u = b: k is the line running (−1 before), p how far in
export const stepAt = (u, n, a = 0.05, b = 0.86) => { const t = (u - a) / (b - a) * n; return t < 0 ? { k: -1, p: 0 } : t >= n ? { k: n - 1, p: 1 } : { k: Math.floor(t), p: frac(t) }; };
// everything the program made fades at the end of the loop, so the next run starts from empty memory
export const shown = u => 1 - ss(0.92, 0.97, u);

// ---------- Java's arithmetic ----------
export const idiv = (a, b) => Math.trunc(a / b);                  // int / int: the integer part of the quotient
export const irem = (a, b) => a % b;                              // % (the course uses a ≥ 0, b > 0)
export const wrap = x => x | 0;                                   // an int result outside the range wraps (two’s complement)
export const jd = x => Number.isInteger(x) ? x.toFixed(1) : String(x);   // how println shows a double
export const INT = { max: 2147483647, min: -2147483648, bytes: 4 };
// a Java string literal's characters: \" \\ \n
export const unq = lit => lit.slice(1, -1).replace(/\\(["\\n])/g, (_, c) => c === 'n' ? '\n' : c);
const q = s => `"${s}"`;

// ---------- opener: a primitive holds its value; a reference holds an arrow to an object ----------
export const REFS = { score: 42, later: 7, name: "Ada" };
REFS.lines = [`int score = ${REFS.score};`, 'int copy = score;', `copy = ${REFS.later};`, `String name = ${q(REFS.name)};`, 'String other = name;'];
// memory after line k: primitives by value; a reference is the object it points to (both point to the one object)
export function refsAfter(k) {
  const m = {};
  if (k >= 0) m.score = REFS.score;
  if (k >= 1) m.copy = m.score;
  if (k >= 2) m.copy = REFS.later;
  if (k >= 3) m.name = 'obj';
  if (k >= 4) m.other = m.name;
  return m;
}

// ---------- 1.1 three programs through the compiler and the JVM: a syntax error, an exception, a logic error ----------
const AVG = [7, 8];
export const COMPILE = [
  { kind: 'syntax error', lines: ["int total = 7 + 3", 'System.out.println(total);'], stop: 1, msg: "error: ';' expected", out: '' },
  { kind: 'run-time error', lines: ["int count = 0;", "System.out.println(10 / count);"], stop: 3, msg: "ArithmeticException: / by zero", out: '' },
  { kind: 'logic error', lines: [`double avg = (${AVG[0]} + ${AVG[1]}) / 2;`, 'System.out.println(avg);'], stop: 4, out: jd(idiv(AVG[0] + AVG[1], 2)), want: jd((AVG[0] + AVG[1]) / 2) },
];
COMPILE[2].msg = `prints ${COMPILE[2].out}; expected ${COMPILE[2].want}`;
export const STATIONS = ['Main.java', 'compiler', 'Main.class', 'JVM', 'output'];
// which program, and where its sheet is along the line of stations (0 … stop)
export function compileAt(u) {
  const pass = Math.min(2, Math.floor(u * 3)), v = frac(u * 3), P = COMPILE[pass];
  const t = Math.min(P.stop, Math.max(0, (v - 0.08) / 0.13));
  const x = Math.floor(t) + smooth(frac(t) * 1.25);
  return { pass, v, x: Math.min(x, P.stop), stopped: t >= P.stop, show: 1 - ss(0.94, 0.99, v) };
}

// ---------- 1.2 a variable's type: the set of values it can hold ----------
export const TYPES = [
  { type: 'int', name: 'n', lit: '7' },
  { type: 'double', name: 'd', lit: '2.5' },
  { type: 'boolean', name: "ठीक", lit: 'true' },
  { type: 'double', name: 'w', lit: '7' },
  { type: 'int', name: 'm', lit: '2.5' },
];
TYPES.forEach(t => {
  t.line = `${t.type} ${t.name} = ${t.lit};`;
  // an int literal widens into a double; a double never narrows into an int on its own: a compile error
  t.error = t.type === 'int' && t.lit.includes('.');
  t.stored = t.error ? '' : t.type === 'double' ? jd(Number(t.lit)) : t.lit;
});
export const TYPE_ERR = "incompatible types: possible lossy conversion from double to int";

// ---------- 1.3 print and println, string literals and escape sequences ----------
export const PRINT = ["System.out.print(\"AP \");", 'System.out.println("CSA");', "System.out.println(\"say \\\"hi\\\"\");", 'System.out.print("a\\\\b\\nc");'];
// what each statement adds to the console: the literal's characters, and a newline for println
export const printOut = line => unq(line.match(/\((".*")\)/)[1]) + (line.includes('println') ? '\n' : '');
// the console after statement k has printed the fraction f of its characters
export const consoleAt = (k, f = 1) => PRINT.slice(0, Math.max(0, k)).map(printOut).join('') + (k >= 0 && k < PRINT.length ? printOut(PRINT[k]).slice(0, Math.round(printOut(PRINT[k]).length * f)) : '');

// ---------- 1.3 int division and remainder: 17 blocks in groups of 5 ----------
export const ARITH = { a: 17, b: 5 };
ARITH.lines = [`System.out.println(${ARITH.a} / ${ARITH.b});`, `System.out.println(${ARITH.a} % ${ARITH.b});`, `System.out.println(${ARITH.a}.0 / ${ARITH.b});`];
ARITH.out = [String(idiv(ARITH.a, ARITH.b)), String(irem(ARITH.a, ARITH.b)), jd(ARITH.a / ARITH.b)];
ARITH.q = idiv(ARITH.a, ARITH.b); ARITH.r = irem(ARITH.a, ARITH.b);
// precedence examples quoted on the page: [source, value as Java prints it]
export const PREC = [['2 + 3 * 4', String(2 + 3 * 4)], ['(2 + 3) * 4', String((2 + 3) * 4)], ['10 - 4 - 3', String(10 - 4 - 3)], ['7 + 9 % 4', String(7 + irem(9, 4))], ['1 / 2 * 4.0', jd(idiv(1, 2) * 4.0)], ['1.0 / 2 * 4', jd(1.0 / 2 * 4)]];

// ---------- 1.4 assignment: swapping two variables through a third ----------
export const SWAP = { a: 3, b: 8 };
SWAP.lines = [`int a = ${SWAP.a};`, `int b = ${SWAP.b};`, 'int temp = a;', 'a = b;', 'b = temp;'];
// memory after line k, and where line k's value came from (a variable, or the literal)
export function swapAfter(k) {
  const m = {};
  if (k >= 0) m.a = SWAP.a;
  if (k >= 1) m.b = SWAP.b;
  if (k >= 2) m.temp = m.a;
  if (k >= 3) m.a = m.b;
  if (k >= 4) m.b = m.temp;
  return m;
}
export const SWAP_MOVE = [[null, 'a'], [null, 'b'], ['a', 'temp'], ['b', 'a'], ['temp', 'b']];

// ---------- 1.5 casting: (int) truncates toward zero; + 0.5 (or − 0.5) then (int) rounds ----------
export const CASTS = [2.7, -2.7, 3.2, -1.4];
export const trunc = x => Math.trunc(x);
export const round = x => x >= 0 ? Math.trunc(x + 0.5) : Math.trunc(x - 0.5);
export const castLines = x => [`double x = ${x};`, "int t = (int) x;", `int r = (int) (x ${x >= 0 ? '+' : '-'} 0.5);`];
// examples quoted on the page: [expression, what println shows]
export const CASTEX = [["(int) 3.99", String(trunc(3.99))], ["(int) -3.99", String(trunc(-3.99))], ['7 / 2', String(idiv(7, 2))], ["(double) 7 / 2", jd(7 / 2)], ["(double) (7 / 2)", jd(idiv(7, 2))], ['7 / 2.0', jd(7 / 2.0)], ['1 + 2.5', jd(1 + 2.5)]];
export function castAt(u) {
  const t = u * CASTS.length, i = Math.min(CASTS.length - 1, Math.floor(t)), v = frac(t);
  return { i, x: CASTS[i], show: gb(v, 0.02, 0.1, 0.92, 0.99), tr: ss(0.16, 0.4, v), rd: ss(0.5, 0.76, v) };
}

// ---------- 1.5 the range of int, and overflow ----------
export const OVF = { start: INT.max - 2, adds: 4 };
OVF.lines = ['int n = Integer.MAX_VALUE - 2;', ...Array.from({ length: OVF.adds }, () => "n = n + 1;")];
export const ovfAfter = k => wrap(OVF.start + Math.max(0, k));    // n after line k (line 0 sets it)
export const ROUNDOFF = { a: 0.1, b: 0.2 };
ROUNDOFF.sum = String(ROUNDOFF.a + ROUNDOFF.b);                    // Java prints the same digits: 0.30000000000000004

// ---------- 1.6 compound assignment ----------
export const COMP = { start: 10, ops: [['+=', 5], ['-=', 3], ['*=', 2], ['/=', 5], ['%=', 3], ['++'], ['--']] };
COMP.lines = [`int score = ${COMP.start};`, ...COMP.ops.map(([o, v]) => o.length === 2 && v === undefined ? `score${o};` : `score ${o} ${v};`)];
const ap = (x, [o, v]) => ({ '+=': x + v, '-=': x - v, '*=': x * v, '/=': idiv(x, v), '%=': irem(x, v), '++': x + 1, '--': x - 1 })[o];
COMP.vals = COMP.ops.reduce((a, op) => [...a, ap(a[a.length - 1], op)], [COMP.start]);
COMP.chip = ['= ' + COMP.start, ...COMP.ops.map(([o, v]) => v === undefined ? o : `${o} ${v}`)];

// ---------- 1.7–1.8 the library: packages of classes, and one method's documentation ----------
export const PKGS = [{ name: "java.lang", classes: ['String', "Math", "Integer", "Double", "Object"] }, { name: "java.util", classes: ["Scanner", 'ArrayList'] }];
export const DOC = ['/**', " * एक नया String लौटाता है: इंडेक्स from से इंडेक्स to - 1 तक के वर्ण।", " * index from to index to - 1.", " * पूर्वशर्त: 0 <= from <= to <= length()", ' */', "public String substring(int from, int to)"];

// ---------- 1.9 a method: arguments copied into typed parameters, a value returned (or none: void) ----------
export const POW = { base: 2, exp: 10 };
POW.lines = [`double r = Math.pow(${POW.base}, ${POW.exp});`, 'System.out.println(r);'];
POW.args = [jd(POW.base), jd(POW.exp)];                        // the int arguments, widened to the double parameters
POW.r = jd(Math.pow(POW.base, POW.exp));
// phases: arguments fly into the slots, the machine runs, the value leaves by the chute, then println takes a copy
export const powAt = u => ({ args: ss(0.06, 0.24, u), run: gb(u, 0.24, 0.3, 0.34, 0.4), ret: ss(0.38, 0.54, u), line: u < 0.58 ? 0 : 1, pr: ss(0.6, 0.76, u), out: u > 0.78 });

// ---------- 1.10–1.11 Math.random() stretched, cut and shifted into equally likely ints ----------
export const RAND = { n: 6, lo: 1, k: 30 };
RAND.line = `int roll = (int) (Math.random() * ${RAND.n}) + ${RAND.lo};`;
let seed = 20261109;   // a run of rolls neither suspiciously even nor lopsided
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const ROLLS = Array.from({ length: RAND.k }, () => { const r = rnd(); return { r, roll: Math.floor(r * RAND.n) + RAND.lo }; });
export const randAt = u => ({ stretch: ss(0.04, 0.14, u), cut: ss(0.17, 0.24, u), shift: ss(0.27, 0.35, u), drop: Math.min(RAND.k, Math.max(0, (u - 0.38) / 0.5 * RAND.k)), show: 1 - ss(0.93, 0.99, u) });
export const rollCounts = n => { const c = Array(RAND.n).fill(0); ROLLS.slice(0, Math.floor(n)).forEach(r => c[r.roll - RAND.lo]++); return c; };

// ---------- 1.12–1.14 a class (hypothetical: Book) and its objects ----------
export const BOOKS = [{ title: "नक्शे", pages: 120 }, { title: "पक्षी", pages: 340 }, { title: "तारे", pages: 96 }];
export const BOOK_DOC = ['Book(String title, int pages)', 'Book(String title)', "String getTitle()", "int getPages()"];
export const blueprintAt = u => BOOKS.map((_, i) => ss(0.08 + i * 0.22, 0.24 + i * 0.22, u));
const B0 = BOOKS[0];
export const NEWOBJ = [`Book b = new Book(${q(B0.title)}, ${B0.pages});`, "Book c = null;"];
export const newAt = u => ({ line: u < 0.05 ? -1 : u < 0.68 ? 0 : 1, obj: ss(0.08, 0.2, u), args: ss(0.26, 0.44, u), ref: ss(0.5, 0.64, u), nul: ss(0.7, 0.78, u) });
export const CALL = ["int p = b.getPages();", "int q = c.getPages();"];
export const callAt = u => ({ line: u < 0.05 ? -1 : u < 0.56 ? 0 : 1, go: ss(0.06, 0.24, u), back: ss(0.3, 0.5, u), go2: ss(0.6, 0.72, u), fall: ss(0.72, 0.84, u), npe: u > 0.8 });

// ---------- 1.15 strings: immutable objects, concatenation ----------
// each line's right side, left to right: + adds two numbers, and joins as soon as either side is a String
export const CONCAT = [{ v: 's', e: [q('cat')] }, { v: 's', e: ['s', q('s')] }, { v: 't', e: ['s', 1, 2] }, { v: 'v', e: [1, 2, 's'] }];
export function concatRun() {
  const mem = {};
  const val = t => typeof t === 'number' ? { str: false, x: t } : { str: true, x: t[0] === '"' ? unq(t) : mem[t] };
  const plus = (a, b) => a.str || b.str ? { str: true, x: String(a.x) + String(b.x) } : { str: false, x: a.x + b.x };
  return CONCAT.map(({ v, e }, k) => {
    const s = e.map(val).reduce(plus).x, decl = !CONCAT.slice(0, k).some(c => c.v === v);
    mem[v] = s;
    return { v, line: `${decl ? "String " : ''}${v} = ${e.join(' + ')};`, s };
  });
}
export const CONCAT_RUN = concatRun();

// ---------- 1.15 String methods on "BANANAS" ----------
export const WORD = 'BANANAS';
export const SOPS = [
  { code: 's.length()', res: String(WORD.length), lit: [0, WORD.length] },
  { code: "s.substring(1, 4)", from: 1, to: 4 },
  { code: 's.substring(4)', from: 4, to: WORD.length },
  { code: 's.indexOf("NA")', find: 'NA' },
  { code: 's.indexOf("X")', find: 'X' },
  { code: "s.substring(3, 4)", from: 3, to: 4 },
];
SOPS.forEach(o => {
  if (o.from !== undefined) o.res = q(WORD.substring(o.from, o.to));
  if (o.find) { o.at = WORD.indexOf(o.find); o.res = String(o.at); }
});
export const sopAt = u => { const t = u * SOPS.length, i = Math.min(SOPS.length - 1, Math.floor(t)), v = frac(t); return { i, v, act: gb(v, 0.08, 0.3, 0.86, 0.97), res: v > 0.45 && v < 0.93 }; };
// the indexOf window's place at v: slides one tile per beat until it finds the text, or runs off the end
export const findAt = (o, v) => { const last = o.at >= 0 ? o.at : WORD.length - o.find.length; const t = Math.min(last, Math.max(0, (v - 0.12) / 0.07)); return { x: t, done: t >= last }; };

// ---------- 1.15 comparing strings: == (the same object?) and equals (the same characters?), compareTo ----------
export const CMP = { a: 'pear', c: 'peach' };
CMP.lines = [`String a = ${q(CMP.a)};`, `String b = new String(${q(CMP.a)});`, 'System.out.println(a == b);', 'System.out.println(a.equals(b));', `System.out.println(a.compareTo(${q(CMP.c)}) > 0);`];
// the first index where two strings differ (or the shorter length)
export const firstDiff = (x, y) => { let i = 0; while (i < Math.min(x.length, y.length) && x[i] === y[i]) i++; return i; };
CMP.diff = firstDiff(CMP.a, CMP.c);
CMP.out = ['', '', 'false', String(CMP.a === CMP.a), String(CMP.a > CMP.c)];   // a and b are two objects: == is false
