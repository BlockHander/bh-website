// Algorithms and programming: every program the pages quote and the figure runs, and what each one does. The programs
// are text in the exam's pseudocode (the AP CSP Exam Reference Sheet), one string per line, and run() below executes
// that text, so a trace, an output or a robot's end square is never typed by hand: pages, figure, readouts and the paid
// questions all read it from here. Each scene reads one clock (seconds) through U(s, key), its place in its own loop;
// with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

// ================= the exam's pseudocode, executed =================
// Supports what the reference sheet defines: ←, DISPLAY, INPUT, + - * / MOD, RANDOM, = ≠ < > ≤ ≥, NOT AND OR, IF/ELSE,
// REPEAT n TIMES, REPEAT UNTIL, lists (1-indexed; INSERT, APPEND, REMOVE, LENGTH, FOR EACH), PROCEDURE/RETURN and the
// robot. Also concat(a, b) and substring(s, start, length), the string procedures exam questions define for themselves,
// and GoalReached(), true when the robot is on its goal square. Braces stand on their own lines, as the sheet sets them.
const TOK = /\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|([A-Za-z_]\w*)|(←|≠|≤|≥|[-+*/=<>()[\],{}]))/y;
function tokens(s) {
  const out = []; TOK.lastIndex = 0; let m;
  while (TOK.lastIndex < s.length && (m = TOK.exec(s))) {
    if (m[1]) out.push({ t: 'num', v: +m[1] }); else if (m[2]) out.push({ t: 'str', v: m[2].slice(1, -1) });
    else if (m[3]) out.push({ t: 'id', v: m[3] }); else if (m[4]) out.push({ t: 'op', v: m[4] });
    else break;
  }
  if (s.slice(TOK.lastIndex).trim()) throw new Error(`tidak dapat dibaca: ${s}`);
  return out;
}
// one line's expression: a small precedence parser (OR < AND < NOT < relational < + − < * / MOD < unary − < index)
function expr(ts) {
  let i = 0;
  const peek = v => ts[i] && ts[i].v === v, take = v => { if (!peek(v)) throw new Error(`diharapkan ${v} dalam ${ts.map(t => t.v).join(' ')}`); i++; };
  const bin = (next, ops) => () => { let a = next(); while (ts[i] && ops.includes(ts[i].v) && ts[i].t !== 'str') { const op = ts[i++].v; a = { k: 'bin', op, a, b: next() }; } return a; };
  const prim = () => {
    const t = ts[i++];
    if (!t) throw new Error("akhir tak terduga");
    if (t.t === 'num' || t.t === 'str') return { k: 'lit', v: t.v };
    if (t.v === '(') { const e = or(); take(')'); return e; }
    if (t.v === '[') { const items = []; while (!peek(']')) { items.push(or()); if (peek(',')) i++; } i++; return { k: 'list', items }; }
    if (t.v === '-') return { k: 'bin', op: '-', a: { k: 'lit', v: 0 }, b: post() };
    if (t.v === 'true' || t.v === 'false') return { k: 'lit', v: t.v === 'true' };
    if (t.t === 'id' && peek('(')) { i++; const args = []; while (!peek(')')) { args.push(t.v === 'CAN_MOVE' ? { k: 'lit', v: ts[i++].v } : or()); if (peek(',')) i++; } i++; return { k: 'call', name: t.v, args }; }
    if (t.t === 'id') return { k: 'var', name: t.v };
    throw new Error(`unexpected ${t.v}`);
  };
  const post = () => { let a = prim(); while (peek('[')) { i++; const ix = or(); take(']'); a = { k: 'idx', a, ix }; } return a; };
  const mul = bin(post, ['*', '/', 'MOD']), add = bin(mul, ['+', '-']), rel = bin(add, ['=', '≠', '<', '>', '≤', '≥']);
  const not = () => peek('NOT') ? (i++, { k: 'not', a: not() }) : rel();
  const and = bin(not, ['AND']), or = bin(and, ['OR']);
  const e = or();
  if (i < ts.length) throw new Error(`tersisa: ${ts.slice(i).map(t => t.v).join(' ')}`);
  return e;
}
// lines → statements, each remembering its line index (what the figure lights)
export function parse(lines) {
  const L = lines.map(l => l.trim());
  const block = i => {
    if (L[i] !== '{') throw new Error(`baris ${i + 1}: diharapkan {`);
    const body = []; i++;
    while (L[i] !== '}') { if (i >= L.length) throw new Error("} hilang"); const [s, j] = stmt(i); body.push(s); i = j; }
    return [body, i + 1];
  };
  const stmt = i => {
    const ts = tokens(L[i]), w = ts[0] && ts[0].v;
    if (w === 'PROCEDURE') { const params = ts.slice(3, -1).filter(t => t.v !== ',').map(t => t.v); const [body, j] = block(i + 1); return [{ k: 'proc', line: i, name: ts[1].v, params, body }, j]; }
    if (w === 'IF') { const [then, j] = block(i + 1); const s = { k: 'if', line: i, c: expr(ts.slice(1)), then, else: null }; if (L[j] === 'ELSE') { const [el, k] = block(j + 1); s.else = el; s.elseLine = j; return [s, k]; } return [s, j]; }
    if (w === 'REPEAT' && ts[1].v === 'UNTIL') { const [body, j] = block(i + 1); return [{ k: 'until', line: i, c: expr(ts.slice(2)), body }, j]; }
    if (w === 'REPEAT') { const [body, j] = block(i + 1); return [{ k: 'times', line: i, n: expr(ts.slice(1, -1)), body }, j]; }
    if (w === 'FOR') { const [body, j] = block(i + 1); return [{ k: 'each', line: i, item: ts[2].v, list: expr(ts.slice(4)), body }, j]; }
    if (w === 'RETURN') return [{ k: 'ret', line: i, e: expr(ts.slice(1)) }, i + 1];
    const at = ts.findIndex(t => t.v === '←');
    if (at > 0) return [{ k: 'set', line: i, to: expr(ts.slice(0, at)), e: expr(ts.slice(at + 1)) }, i + 1];
    return [{ k: 'do', line: i, e: expr(ts) }, i + 1];
  };
  const prog = []; let i = 0;
  while (i < L.length) { if (!L[i]) { i++; continue; } const [s, j] = stmt(i); prog.push(s); i = j; }
  return prog;
}

// the robot: a grid of w × h squares, (0, 0) the bottom-left; dir 0 up, 1 right, 2 down, 3 left (clockwise)
export const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]], DIRNAME = ['up', 'right', 'down', 'left'];
const REL = { forward: 0, right: 1, backward: 2, left: 3 };
const open = (R, x, y) => x >= 0 && y >= 0 && x < R.w && y < R.h && !R.blocked.some(([bx, by]) => bx === x && by === y);
export const show = v => typeof v === 'number' ? String(+v.toFixed(10)) : Array.isArray(v) ? `[${v.map(show).join(', ')}]` : String(v);
const copy = v => Array.isArray(v) ? v.map(copy) : v;
class Return { constructor(v) { this.v = v; } }
class Halt extends Error {}

// run a program: { out (each DISPLAY's text), steps [{ line, depth, vars, out, robot, note }] (the state as each line
// starts; the last step, line −1, is the state at the end), vars, robot, error }. robot: { w, h, blocked, x, y, dir,
// goal }; random: () → [0, 1) (seeded by the caller); input: values INPUT() returns, in order.
export function run(lines, { robot = null, random = Math.random, input = [], max = 5000 } = {}) {
  const prog = parse(lines), G = new Map(), procs = new Map(), out = [], steps = [], inputs = [...input];
  const R = robot && { ...robot, blocked: robot.blocked || [] };
  let frame = null, depth = 0, error = null;
  const look = n => { if (frame && frame.has(n)) return frame; if (G.has(n)) return G; throw new Halt(`${n} tidak memiliki nilai`); };
  const snap = () => { const v = {}; for (const [k, x] of G) v[k] = copy(x); if (frame) for (const [k, x] of frame) v[k] = copy(x); return v; };
  function* emit(line, note) { steps.push({ line, depth, vars: snap(), out: [...out], robot: R && { x: R.x, y: R.y, dir: R.dir }, note }); if (steps.length > max) throw new Halt("terlalu banyak langkah"); yield; }
  const index = (list, i) => { if (!Array.isArray(list) && typeof list !== 'string') throw new Halt("bukan daftar"); if (!(Number.isInteger(i) && i >= 1 && i <= list.length)) throw new Halt(`indeks ${i} di luar jangkauan`); return i; };
  const truth = v => { if (typeof v !== 'boolean') throw new Halt(`${show(v)} bukan Boolean`); return v; };
  function* ev(e) {
    switch (e.k) {
      case 'lit': return e.v;
      case 'var': return look(e.name).get(e.name);
      case 'list': { const a = []; for (const x of e.items) a.push(yield* ev(x)); return a; }
      case 'idx': { const l = yield* ev(e.a), i = yield* ev(e.ix); return l[index(l, i) - 1]; }
      case 'not': return !truth(yield* ev(e.a));
      case 'bin': {
        if (e.op === 'AND') return truth(yield* ev(e.a)) && truth(yield* ev(e.b));   // ponytail: short-circuits; the sheet says nothing either way
        if (e.op === 'OR') return truth(yield* ev(e.a)) || truth(yield* ev(e.b));
        const a = yield* ev(e.a), b = yield* ev(e.b);
        switch (e.op) {
          case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': if (b === 0) throw new Halt("pembagian dengan nol"); return a / b;
          case 'MOD': return a % b; case '=': return a === b; case '≠': return a !== b;
          case '<': return a < b; case '>': return a > b; case '≤': return a <= b; case '≥': return a >= b;
        }
      }
      case 'call': return yield* call(e);
    }
  }
  function* call(e) {
    const args = [];
    for (const a of e.args) args.push(e.name === 'CAN_MOVE' ? a.v : yield* ev(a));
    const [a, b, c] = args;
    switch (e.name) {
      case 'DISPLAY': out.push(show(a)); return;
      case 'INPUT': return inputs.shift();
      case 'RANDOM': return a + Math.floor(random() * (b - a + 1));
      case 'LENGTH': return a.length;
      case 'APPEND': a.push(b); return;
      case 'INSERT': if (!(Number.isInteger(b) && b >= 1 && b <= a.length + 1)) throw new Halt(`indeks ${b} di luar jangkauan`); a.splice(b - 1, 0, c); return;
      case 'REMOVE': a.splice(index(a, b) - 1, 1); return;
      case 'concat': return a + b;
      case 'substring': return a.substr(index(a, b) - 1, c);
      case 'MOVE_FORWARD': { const [dx, dy] = DIRS[R.dir]; if (!open(R, R.x + dx, R.y + dy)) throw new Halt("robot tidak dapat bergerak ke sana"); R.x += dx; R.y += dy; return; }
      case 'ROTATE_LEFT': R.dir = (R.dir + 3) % 4; return;
      case 'ROTATE_RIGHT': R.dir = (R.dir + 1) % 4; return;
      case 'CAN_MOVE': { const [dx, dy] = DIRS[(R.dir + REL[a]) % 4]; return open(R, R.x + dx, R.y + dy); }
      case 'GoalReached': return R.x === R.goal[0] && R.y === R.goal[1];
    }
    const p = procs.get(e.name);
    if (!p) throw new Halt(`tidak ada prosedur ${e.name}`);
    const saved = frame; frame = new Map(p.params.map((n, i) => [n, copy(args[i])])); depth++;
    let v;
    try { yield* emit(p.line, 'enter'); yield* block(p.body); } catch (r) { if (!(r instanceof Return)) throw r; v = r.v; }
    frame = saved; depth--;
    return v;
  }
  function* block(list) { for (const s of list) yield* exec(s); }
  function* exec(s) {
    if (s.k === 'proc') { procs.set(s.name, s); return; }
    yield* emit(s.line);
    switch (s.k) {
      case 'set': {
        const v = copy(yield* ev(s.e));   // a ← b assigns a copy, lists too
        if (s.to.k === 'var') (frame && (frame.has(s.to.name) || !G.has(s.to.name)) ? frame : G).set(s.to.name, v);
        else { const l = yield* ev(s.to.a), i = yield* ev(s.to.ix); l[index(l, i) - 1] = v; }
        return;
      }
      case 'do': yield* ev(s.e); return;
      case 'ret': throw new Return(yield* ev(s.e));
      case 'if': if (truth(yield* ev(s.c))) yield* block(s.then); else if (s.else) { yield* emit(s.elseLine); yield* block(s.else); } return;
      case 'times': { const n = yield* ev(s.n); for (let k = 0; k < n; k++) { yield* block(s.body); if (k < n - 1) yield* emit(s.line); } return; }
      case 'until': while (!truth(yield* ev(s.c))) { yield* block(s.body); yield* emit(s.line); } return;
      case 'each': { const l = yield* ev(s.list); for (let k = 0; k < l.length; k++) { (frame || G).set(s.item, copy(l[k])); if (k) yield* emit(s.line); yield* block(s.body); } return; }
    }
  }
  for (const s of prog) if (s.k === 'proc') procs.set(s.name, s);   // procedures may be defined below their calls
  try { for (const _ of block(prog)) { /* each yield is one step */ } } catch (x) { if (x instanceof Halt) error = x.message; else throw x; }
  steps.push({ line: -1, depth: 0, vars: snap(), out: [...out], robot: R && { x: R.x, y: R.y, dir: R.dir } });
  return { out, text: out.join(' '), steps, vars: Object.fromEntries(G), robot: R && { x: R.x, y: R.y, dir: R.dir }, error };
}
// a seeded generator (the figure may not draw randomness at frame time): the same rolls on every load
export const rng = (seed = 1) => () => (seed = seed * 16807 % 2147483647) / 2147483647;

// ================= the scenes =================
// A scene that plays a trace: step k runs from k·dt to (k + 1)·dt (its line lit, its change happening over p), then
// the end state holds; over the last `back` seconds everything returns to the start, so the loop closes.
const scene = (lines, opts, dt, hold = 2.6, back = 0.9) => { const r = run(lines, opts); r.lines = lines; r.dt = dt; r.hold = hold; r.back = back; r.run = (r.steps.length - 1) * dt + hold + back; return r; };
export function play(S, t) {
  const n = S.steps.length - 1, k = Math.floor(t / S.dt);
  if (k < n) return { k, p: frac(t / S.dt), line: S.steps[k].line, a: S.steps[k], b: S.steps[k + 1], back: 0, done: false };
  return { k: n, p: 1, line: -1, a: S.steps[n], b: S.steps[n], back: ss(S.run - S.back, S.run, t), done: true };
}

// ---------- the opener: the exam's robot, finding its way by a loop ----------
export const ROBOT = { w: 6, h: 5, x: 0, y: 0, dir: 1, blocked: [[5, 4], [2, 2], [3, 1], [0, 3], [4, 4]], goal: [1, 3] };
export const MAZE = scene([
  "REPEAT UNTIL(GoalReached())",
  '{',
  '  IF(CAN_MOVE(forward))',
  '  {',
  '    MOVE_FORWARD()',
  '  }',
  '  ELSE',
  '  {',
  '    ROTATE_LEFT()',
  '  }',
  '}',
], { robot: ROBOT }, 0.42, 3);
export const MAZE_MOVES = MAZE.steps.filter(s => s.line === 4).length, MAZE_TURNS = MAZE.steps.filter(s => s.line === 8).length;
export const MAZE_CHECKS = MAZE.steps.filter(s => s.line === 0).length;

// ---------- 3.1 variables: the CED's own example (b keeps the 1), then a swap through temp ----------
export const VARS = scene(["a ← 1", "b ← a", "a ← 2", 'DISPLAY(b)', "temp ← a", "a ← b", "b ← temp", 'DISPLAY(a)', 'DISPLAY(b)'], {}, 1.3);
export const VAR_NAMES = ['a', 'b', 'temp'];

// ---------- 3.2 a list, a copy of it, and an element changed ----------
export const LIST = scene(["scores ← [82, 95, 71, 88]", "copy ← scores", "scores[1] ← 90", 'DISPLAY(scores[1])', 'DISPLAY(copy[1])', 'DISPLAY(LENGTH(scores))'], {}, 1.5);
export const LIST_BAD = run(["scores ← [82, 95, 71, 88]", 'DISPLAY(scores[5])']);

// ---------- 3.3 expressions: / and MOD, on a clock of b positions ----------
export const CLOCK = { a: 17, b: 5, tick: 0.34 };
export const EXPR = scene([`DISPLAY(${CLOCK.a} / ${CLOCK.b})`, `DISPLAY(${CLOCK.a} MOD ${CLOCK.b})`, 'DISPLAY(2 + 3 * 4 MOD 5)', 'DISPLAY((2 + 3) * 4 MOD 5)'], {}, 1);
EXPR.run = 2 + CLOCK.a * CLOCK.tick + 6;
// the clock's phases: line 1 at once, the hand ticking a times during line 2, then lines 3 and 4
export const clockAt = u => {
  const t = u * EXPR.run, t0 = 1.2, t1 = t0 + CLOCK.a * CLOCK.tick;
  const ticks = Math.min(CLOCK.a, Math.max(0, (t - t0) / CLOCK.tick));
  const line = t < t0 ? 0 : t < t1 ? 1 : t < t1 + 1.6 ? 2 : t < t1 + 3.2 ? 3 : -1;
  return { ticks, raw: Math.max(0, (t - t0) / CLOCK.tick), line, shown: t < t0 ? 0 : t < t1 ? 1 : t < t1 + 1.6 ? 2 : t < t1 + 3.2 ? 3 : 4, back: ss(EXPR.run - 0.9, EXPR.run, t) };
};

// ---------- 3.4 strings: concatenation, then a substring ----------
// the exam sheet has no string procedures; questions define their own, as this one does: concat(a, b) joins them;
// substring(str, start, length) is the length characters of str starting at index start (1-indexed)
export const STR = scene(["first ← \"data\"", "second ← \"base\"", "word ← concat(first, second)", "part ← substring(word, 3, 4)", 'DISPLAY(part)'], {}, 1.6);
export const SUB = { start: 3, len: 4 };

// ---------- 3.5 Boolean expressions: old enough to drive but not to vote (the CED's own sample question) ----------
export const BOOL_LINES = ["age ← INPUT()", "canDrive ← age ≥ 16", "canVote ← age ≥ 18", 'DISPLAY(canDrive AND (NOT canVote))'];
export const AGES = [15, 16, 17, 18];
export const BOOLS = AGES.map(a => { const r = run(BOOL_LINES, { input: [a] }); return { age: a, drive: r.vars.canDrive, vote: r.vars.canVote, out: r.out[0] }; });
export const BOOL_RUN = AGES.length * 3;
export const boolAt = u => { const t = u * BOOL_RUN, k = Math.min(AGES.length - 1, Math.floor(t / 3)), p = t / 3 - k; return { k, ...BOOLS[k], p, line: p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : 3, live: ss(0.2, 0.3, p) - ss(0.92, 1, p), wire: [ss(0.25, 0.4, p), ss(0.45, 0.6, p), ss(0.65, 0.8, p)] }; };

// ---------- 3.6–3.7 conditionals, nested ----------
export const COND_LINES = ["temp ← INPUT()", 'IF(temp > 30)', '{', '  DISPLAY("hot")', '}', 'ELSE', '{', '  IF(temp > 15)', '  {', '    DISPLAY("mild")', '  }', '  ELSE', '  {', '    DISPLAY("cold")', '  }', '}'];
export const TEMPS = [34, 22, 8];
export const CONDS = TEMPS.map(v => { const r = run(COND_LINES, { input: [v] }); return { temp: v, out: r.out[0], lines: r.steps.slice(0, -1).map(s => s.line) }; });
export const COND_EACH = 4.4, COND_RUN = TEMPS.length * COND_EACH;
// which input, how far along its path (0 → 1), which line is lit
export const condAt = u => { const t = u * COND_RUN, k = Math.min(TEMPS.length - 1, Math.floor(t / COND_EACH)), p = t / COND_EACH - k, C = CONDS[k];
  const q = Math.min(0.999, p / 0.8), line = p < 0.8 ? C.lines[Math.floor(q * C.lines.length)] : -1; return { k, p, q: Math.min(1, p / 0.8), line, ...C }; };

// ---------- 3.8 iteration: a set number of times, then until a condition is true ----------
export const ITER = scene(["n ← 1", "REPEAT 3 TIMES", '{', "  n ← n * 2", '}', 'DISPLAY(n)', "REPEAT UNTIL(n > 20)", '{', "  n ← n * 2", '}', 'DISPLAY(n)'], {}, 0.9);
export const ITER_LIMIT = 20;

// ---------- 3.9 two algorithms that look alike, with different results ----------
export const DEV_A = scene(["x ← 0", "REPEAT 3 TIMES", '{', "  x ← x + 2", '  DISPLAY(x)', '}'], {}, 1);
export const DEV_B = scene(["x ← 0", "REPEAT 3 TIMES", '{', '  DISPLAY(x)', "  x ← x + 2", '}'], {}, 1);

// ---------- 3.10 list procedures: INSERT and REMOVE shift the elements ----------
export const OPS = scene(["pets ← [\"cat\", \"dog\", \"fish\"]", 'INSERT(pets, 2, "bird")', 'APPEND(pets, "frog")', 'REMOVE(pets, 1)', 'DISPLAY(LENGTH(pets))', 'DISPLAY(pets[1])'], {}, 1.7);

// ---------- 3.10 a traversal: the largest value ----------
export const MAX = scene(["nums ← [4, 9, 2, 7, 5]", "max ← nums[1]", "FOR EACH n IN nums", '{', '  IF(n > max)', '  {', "    max ← n", '  }', '}', 'DISPLAY(max)'], {}, 0.75);

// ---------- 3.11 binary search (the idea, not an implementation: those are outside the course) ----------
export const SORTED = [3, 8, 12, 15, 21, 26, 30, 34, 39, 43, 47, 52, 58, 61, 67], TARGET = 47;
// each check: the part still in play [lo, hi] (1-indexed) and the middle element looked at
export function halve(list, target) {
  const out = []; let lo = 1, hi = list.length;
  while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); out.push({ lo, hi, mid, v: list[mid - 1] }); if (list[mid - 1] === target) break; if (list[mid - 1] < target) lo = mid + 1; else hi = mid - 1; }
  return out;
}
export const BIN = halve(SORTED, TARGET), LINEAR = SORTED.indexOf(TARGET) + 1;
// the most checks a search of n sorted elements can take: by trying every target (and every miss) up to 1,000 elements;
// ponytail: beyond that (the million row cost half a second on load) the closed form those trials agree with,
// floor(log2 n) + 1
export const worst = n => { if (n > 1000) return Math.floor(Math.log2(n)) + 1; const l = Array.from({ length: n }, (_, i) => 2 * i + 1); let w = 0; for (let t = 0; t <= 2 * n; t++) w = Math.max(w, halve(l, t).length); return w; };
export const BIN_TABLE = [15, 100, 500, 1000, 1000000].map(n => ({ n, checks: worst(n) }));
export const BIN_EACH = 2.4, BIN_RUN = BIN.length * BIN_EACH + 3.5;
export const binAt = u => { const t = u * BIN_RUN, k = Math.min(BIN.length - 1, Math.floor(t / BIN_EACH)), p = Math.min(1, t / BIN_EACH - k); return { k, p, ...BIN[k], cut: ss(0.55, 0.85, p), found: k === BIN.length - 1 && p > 0.5, back: ss(BIN_RUN - 0.9, BIN_RUN, t) }; };

// ---------- 3.12 calling a procedure: arguments in, a value back ----------
export const CALL = scene(["PROCEDURE rectArea(w, h)", '{', "  result ← w * h", '  RETURN(result)', '}', "a ← rectArea(3, 4)", "b ← rectArea(5, 2)", 'DISPLAY(a + b)'], {}, 1.2);

// ---------- 3.13 a procedure with a parameter, reused: the robot again ----------
export const ROBOT2 = { w: 5, h: 5, x: 0, y: 0, dir: 0, blocked: [[1, 1], [3, 2], [4, 4]] };
export const MOVEN = scene(["PROCEDURE moveN(n)", '{', "  REPEAT n TIMES", '  {', '    MOVE_FORWARD()', '  }', '}', 'moveN(3)', 'ROTATE_RIGHT()', 'moveN(2)'], { robot: ROBOT2 }, 0.75);

// ---------- 3.14 a library: the program calls procedures it only knows by their documentation ----------
export const LIB_PROG = ["temps ← [12, 18, 15, 21]", 'DISPLAY(average(temps))', 'DISPLAY(maximum(temps))'];
export const LIB_CODE = ["PROCEDURE average(list)", '{', "  total ← 0", "  FOR EACH x IN list", '  {', "    total ← total + x", '  }', '  RETURN(total / LENGTH(list))', '}',
  "PROCEDURE maximum(list)", '{', "  best ← list[1]", "  FOR EACH x IN list", '  {', '    IF(x > best)', '    {', "      best ← x", '    }', '  }', '  RETURN(best)', '}'];
export const API = [
  { name: 'average(list)', doc: "mengembalikan rata-rata bilangan dalam list" },
  { name: 'maximum(list)', doc: "mengembalikan bilangan terbesar dalam list" },
  { name: 'minimum(list)', doc: "mengembalikan bilangan terkecil dalam list" },
];
export const LIB = scene([...LIB_PROG, ...LIB_CODE], {}, 0.42);
// which library procedure a step is inside (−1: the program's own line)
export const libIn = st => st.line < LIB_PROG.length ? -1 : st.line < LIB_PROG.length + 9 ? 0 : 1;

// ---------- 3.15–3.16 random values: a die rolled ROLLS times (seeded, so every load rolls the same) ----------
export const ROLLS = 60;
export const DICE = scene(["counts ← [0, 0, 0, 0, 0, 0]", `REPEAT ${ROLLS} TIMES`, '{', "  roll ← RANDOM(1, 6)", "  counts[roll] ← counts[roll] + 1", '}'], { random: rng(20261124) }, 0.11, 3.2);
export const DICE_COUNTS = DICE.vars.counts;

// ---------- 3.17 efficiency: steps for an input of size n ----------
export const GROW = [
  { name: "periksa setiap item", f: n => n, tex: "<i>n</i>", ok: true },
  { name: "bandingkan setiap item dengan setiap item", f: n => n * n, tex: "<i>n</i><sup>2</sup>", ok: true },
  { name: "coba setiap himpunan bagian", f: n => 2 ** n, tex: "2<sup><i>n</i></sup>", ok: false },
];
export const NMAX = 8, EFF_RUN = 16;
export const effN = u => 1 + (NMAX - 1) * gb(u, 0.04, 0.62, 0.84, 0.98);
export const GROW_TABLE = [5, 10, 20, 40].map(n => ({ n, v: GROW.map(g => g.f(n)) }));

// ---------- 3.18 the halting problem: a decider meets programs it can and one it cannot ----------
export const HALT = [
  { name: 'DISPLAY("hi")', halts: true },
  { name: "REPEAT UNTIL(false) …", halts: false },
  { name: "REPEAT 3 TIMES …", halts: true },
  { name: 'contrary(contrary)', halts: null },
];
export const HALT_EACH = 3.4, HALT_RUN = HALT.length * HALT_EACH + 2;
export const haltAt = u => { const t = u * HALT_RUN, k = Math.min(HALT.length - 1, Math.floor(t / HALT_EACH)), p = t / HALT_EACH - k; return { k, p, ...HALT[k], back: ss(HALT_RUN - 0.9, HALT_RUN, t) }; };

// ---------- the clock of every scene ----------
export const RUN = { maze: MAZE.run, vars: VARS.run, list: LIST.run, expr: EXPR.run, str: STR.run, bool: BOOL_RUN, cond: COND_RUN, iter: ITER.run, dev: DEV_A.run,
  ops: OPS.run, max: MAX.run, bin: BIN_RUN, call: CALL.run, proc: MOVEN.run, lib: LIB.run, dice: DICE.run, eff: EFF_RUN, halt: HALT_RUN };
// the reduced-motion stills: each scene's end state, where it holds, except where mid-run says more
export const STILL = Object.fromEntries(Object.entries(RUN).map(([k, r]) => [k, r - 2]));
Object.assign(STILL, { bool: 3 * 2 + 2.6, cond: COND_EACH + 3.2, eff: EFF_RUN * 0.7, halt: 3 * HALT_EACH + 2, bin: 2 * BIN_EACH + 1.8, lib: (LIB.steps.findIndex(s => libIn(s) === 0 && s.line === LIB_PROG.length + 5) + 0.5) * LIB.dt });
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
export const T = (s, key) => U(s, key) * RUN[key];
