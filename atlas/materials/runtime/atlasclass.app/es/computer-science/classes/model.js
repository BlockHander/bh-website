// Class creation: every program the pages quote and the figure runs, held twice: as its text (one string per line,
// built from the constants below, so a number in the code is never typed again) and as a JS function that computes what
// it does, step by step, so the pages, plates, readouts and questions quote results instead of retyping them.
// Java's int division truncates toward zero: idiv. Each scene reads one clock (seconds) through U(s, key), its place in
// its own loop; with reduced motion each scene holds its still (STILL). Every program here is a hypothetical example.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { stamp: 15, abstr: 16, design: 12, impact: 20, anatomy: 14, ctor: 14, defaults: 12, ret: 20, accmut: 16, prim: 14, ref: 21, retref: 14, statv: 15, statm: 15, scope: 26, shadow: 12 };
export const STILL = { stamp: 13, abstr: 6, design: 6, impact: 13, anatomy: 11, ctor: 11, defaults: 10, ret: 18, accmut: 11, prim: 11, ref: 7, retref: 11.5, statv: 13, statm: 6.5, scope: 12.5, shadow: 8 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
export const idiv = (a, b) => Math.trunc(a / b);
// n steps spread evenly over [a, b] of a loop: k the step running (−1 before a, held at n − 1 after b), p how far into it
export function stepAt(u, n, a = 0.06, b = 0.88) {
  if (u < a) return { k: -1, p: 0 };
  if (u >= b) return { k: n - 1, p: 1 };
  const x = (u - a) / (b - a) * n, k = Math.floor(x);
  return { k, p: x - k };
}
// html-escape source for the pages
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- the running example: a player in a game, its score and lives ----------
export const P = { s: 40, l: 3 };                         // the player most scenes make: new Player(40, 3)
export const PLAYER = [
  "public class Player",
  '{',
  "  private int score;",
  "  private int lives;",
  '',
  "  public Player(int s, int l)",
  '  {',
  "    score = s;",
  "    lives = l;",
  '  }',
  '',
  "  public int getScore()",
  '  {',
  "    return score;",
  '  }',
  '',
  "  public void addPoints(int pts)",
  '  {',
  "    score += pts;",
  '  }',
  '',
  "  public void loseLife()",
  '  {',
  '    lives--;',
  '  }',
  '}',
];
// the same class, short enough to sit on the figure's blueprint
export const BLUEPRINT = [
  "public class Player",
  '{',
  "  private int score;",
  "  private int lives;",
  '',
  "  public Player(int s, int l)",
  "  { score = s; lives = l; }",
  '',
  "  public int getScore()",
  "  { return score; }",
  '',
  "  public void addPoints(int pts)",
  "  { score += pts; }",
  '}',
];
export const newPlayer = (v, s, l) => `Player ${v} = new Player(${s}, ${l});`;

// ---------- opener: one class, three objects ----------
export const STAMP = [{ v: 'p1', s: 0, l: 3 }, { v: 'p2', s: 40, l: 2 }, { v: 'p3', s: 15, l: 5 }];
export const STAMP_CALLS = STAMP.map(o => newPlayer(o.v, o.s, o.l));
// object k appears over its step: slides off the blueprint (0 → .4), its fields fill (.4 → .7), its reference lands (.7 → 1)
export const stampAt = u => { const st = stepAt(u, STAMP.length, 0.06, 0.78); return { ...st, out: 1 - ss(0.92, 0.99, u) }; };

// ---------- 3.1 procedural abstraction: one signature, two bodies ----------
export const SUM = { n: 4 };
export const SUM_SIG = "public int sumTo(int n)";
export const SUM_LOOP = ["int total = 0;", "for (int k = 1; k <= n; k++)", '{', "  total += k;", '}', "return total;"];
export const SUM_FORMULA = ["return n * (n + 1) / 2;"];
export const sumLoop = n => { let t = 0; for (let k = 1; k <= n; k++) t += k; return t; };
export const sumFormula = n => idiv(n * (n + 1), 2);
export const SUM_CALL = `int t = sumTo(${SUM.n});`;
export const SUM_T = sumLoop(SUM.n);
export const SUM_ADDS = n => n;                            // the loop's additions; the formula does one add, one multiply, one divide
// each half of the loop is one call: the argument goes in, the lid lifts on the body, the result comes out.
// The body is swapped while the lid is shut: the loop in the first half, the formula in the second.
export function abstrAt(u) {
  const half = u < 0.5 ? 0 : 1, v = frac(u * 2);
  return { body: half, arg: ss(0.06, 0.26, v) * (1 - ss(0.3, 0.32, v)), lid: gb(v, 0.3, 0.42, 0.6, 0.72), res: ss(0.72, 0.9, v), out: 1 - ss(0.95, 1, v) };
}

// ---------- 3.1 designing a class: attributes, behaviors, decomposition ----------
export const DIAGRAM = {
  name: "Player",
  attrs: ["score: int", "lives: int", "position: int", "count: int (compartido)"],
  behaviors: ['Player(int s, int l)', "getScore(): int", 'addPoints(int pts)', 'playRound()', "rollDie(): int", 'move(int steps)', 'checkWin()'],
};
export const PLAYROUND = ["public void playRound()", '{', "  int roll = rollDie();", '  move(roll);', '  checkWin();', '}'];
export const HELPERS = [
  "private int rollDie()", '{', "  return (int) (Math.random() * 6) + 1;", '}', '',
  "private void move(int steps)", '{', "  position += steps;", '}', '',
  "private void checkWin()", '{', "  if (position >= 100)", '  {', "    score += 50;", '  }', '}',
];
export const PARTS = ['rollDie()', 'move(roll)', 'checkWin()'];
// the big behavior splits into its three smaller ones, each lit in turn, then folds back
export const designAt = u => ({ split: gb(u, 0.08, 0.24, 0.84, 0.96), k: u < 0.3 || u >= 0.78 ? -1 : Math.min(2, Math.floor((u - 0.3) / 0.16)) });

// ---------- 3.2 reliability: tests across a variety of conditions ----------
export const PCT_SIG = "public int percent(int part, int whole)";
export const PCT_BUG = "return part / whole * 100;", PCT_FIX = "return part * 100 / whole;";
export const pctBug = (part, whole) => idiv(part, whole) * 100;
export const pctFix = (part, whole) => idiv(part * 100, whole);
// [part, whole, expected]: the first three are the cases a hurried tester tries
export const TESTS = [[2, 2, 100], [0, 5, 0], [10, 10, 100], [1, 2, 50], [3, 4, 75]];
export const TEST_RES = TESTS.map(([a, b, e]) => ({ a, b, e, got: pctBug(a, b), fix: pctFix(a, b), pass: pctBug(a, b) === e }));
export const TESTS_FAILED = TEST_RES.filter(t => !t.pass).length;
export const impactAt = u => stepAt(u, TESTS.length, 0.04, 0.92);

// ---------- 3.3 encapsulation: a private field, reached only through a public method ----------
export const ANAT = { add: 10 };
export const ANAT_CALLS = [newPlayer('p', P.s, P.l), `p.score += ${ANAT.add};`, `p.addPoints(${ANAT.add});`];
export const ANAT_ERR = "score has private access in Player";       // javac 8's message for line 2
// the caller tries the field directly (bounced off the wall), then goes through the method (the field changes)
export const anatAt = u => ({ k: u < 0.06 ? 0 : u < 0.44 ? 1 : u < 0.92 ? 2 : 0, bad: ss(0.08, 0.26, u) - ss(0.26, 0.4, u), hit: gb(u, 0.25, 0.27, 0.4, 0.44),
  good: ss(0.48, 0.66, u) * (1 - ss(0.66, 0.68, u)), done: ss(0.66, 0.72, u) * (1 - ss(0.94, 0.99, u)) });

// ---------- 3.4 a constructor call ----------
export const CTOR = ["public Player(int s, int l)", '{', "  score = s;", "  lives = l;", '}'];
export const CTOR_CALL = newPlayer('p', P.s, P.l);
// new makes the object (fields at their defaults), the parameters arrive, each is copied into its field, the frame
// goes and the reference comes back to p
export const ctorAt = u => ({ obj: ss(0.06, 0.16, u), frame: gb(u, 0.18, 0.26, 0.7, 0.78), s: ss(0.32, 0.46, u), l: ss(0.5, 0.64, u), ref: ss(0.74, 0.84, u), out: 1 - ss(0.93, 0.99, u),
  line: u < 0.06 || u > 0.93 ? -1 : u < 0.28 ? 0 : u < 0.48 ? 2 : u < 0.68 ? 3 : u < 0.74 ? 4 : 0 });

// ---------- 3.4 the default constructor and default values ----------
export const LAMP = [{ t: 'int', n: 'watts', d: '0' }, { t: 'double', n: 'hours', d: '0.0' }, { t: 'boolean', n: 'on', d: 'false' }, { t: "Cuerda", n: 'room', d: 'null' }];
export const LAMP_CLASS = ["public class Lamp", '{', ...LAMP.map(f => `  private ${f.t} ${f.n};`), '}'];
export const LAMP_CALL = "Lamp m = new Lamp();";
export const defaultsAt = u => ({ obj: ss(0.06, 0.14, u), k: stepAt(u, LAMP.length, 0.18, 0.62), ref: ss(0.66, 0.74, u), out: 1 - ss(0.93, 0.99, u) });

// ---------- 3.5 return: a value back, and out of a loop ----------
export const LV = { points: 250, step: 100, top: 10 };
export const LEVEL = [
  "public int levelFor(int points)",
  '{',
  "  int level = 1;",
  `  while (level < ${LV.top})`,
  '  {',
  `    if (points < level * ${LV.step})`,
  '    {',
  "      return level;",
  '    }',
  '    level++;',
  '  }',
  `  return ${LV.top};`,
  '}',
];
export const LEVEL_CALL = `int lv = p.levelFor(${LV.points});`;
// the trace: one entry per line run, with level after it; the last returns
export function levelTrace(points) {
  const t = []; let level = 1;
  t.push({ line: 2, level });
  for (;;) {
    t.push({ line: 3, level });
    if (!(level < LV.top)) break;
    t.push({ line: 5, level, test: points < level * LV.step });
    if (points < level * LV.step) { t.push({ line: 7, level, ret: level }); return t; }
    level++; t.push({ line: 9, level });
  }
  t.push({ line: 11, level, ret: LV.top });
  return t;
}
export const LV_TRACE = levelTrace(LV.points), LV_RET = LV_TRACE[LV_TRACE.length - 1].ret;
export const levelFor = points => levelTrace(points).at(-1).ret;
export const retAt = u => ({ ...stepAt(u, LV_TRACE.length, 0.06, 0.8), back: ss(0.82, 0.9, u), out: 1 - ss(0.94, 0.99, u) });

// ---------- 3.5 accessors and mutators ----------
export const AM = { add: 15 };
export const AM_CALLS = [newPlayer('p', P.s, P.l), `p.addPoints(${AM.add});`, "int s = p.getScore();", 'p.loseLife();'];
// the object after each line: [score, lives, s]
export const AM_TRACE = (() => { let score = P.s, lives = P.l, s = null; const t = [{ score, lives, s }];
  score += AM.add; t.push({ score, lives, s }); s = score; t.push({ score, lives, s }); lives--; t.push({ score, lives, s }); return t; })();
export const accmutAt = u => ({ ...stepAt(u, AM_CALLS.length, 0.04, 0.86), out: 1 - ss(0.93, 0.99, u) });
// the state shown at a moment: each step shows the old values until its change lands (a mutator's at p = .45, the copy into s at .75)
export const amNow = a => AM_TRACE[a.k < 0 ? 0 : a.k - (a.p <= (a.k === 2 ? 0.75 : 0.45) && a.k > 0 ? 1 : 0)];

// ---------- 3.5 a primitive argument: the parameter gets a copy ----------
export const PR = { bonus: 15 };
export const PR_METHOD = ["public void addPoints(int pts)", '{', "  score += pts;", "  pts = 0;", '}'];
export const PR_CALLS = [newPlayer('p', P.s, P.l), `int bonus = ${PR.bonus};`, 'p.addPoints(bonus);', 'System.out.println(bonus);'];
export const PR_SCORE = P.s + PR.bonus, PR_PRINT = PR.bonus;
// steps: p made; bonus set; the call (a copy flies to pts); score += pts; pts = 0; the frame goes; println
export const PR_STEPS = [{ c: 0, m: -1 }, { c: 1, m: -1 }, { c: 2, m: 0 }, { c: 2, m: 2 }, { c: 2, m: 3 }, { c: 2, m: 4 }, { c: 3, m: -1 }];
export const primAt = u => ({ ...stepAt(u, PR_STEPS.length, 0.04, 0.86), out: 1 - ss(0.93, 0.99, u) });

// ---------- 3.6 a reference argument: the parameter is a second arrow to the same object ----------
export const REF = { add: 10, s2: 0, l2: 3, add2: 99 };
export const REF_METHOD = ["public void train(Player q)", '{', `  q.addPoints(${REF.add});`, `  q = new Player(${REF.s2}, ${REF.l2});`, `  q.addPoints(${REF.add2});`, '}'];
export const REF_CALLS = [newPlayer('p', P.s, P.l), 'coach.train(p);', 'System.out.println(p.getScore());'];
export const REF_PRINT = P.s + REF.add, REF_B = REF.s2 + REF.add2;
// steps: p made; call (q gets a copy of the arrow); q.addPoints; q = new …; q.addPoints on the new one; return; println
export const REF_STEPS = [{ c: 0, m: -1 }, { c: 1, m: 0 }, { c: 1, m: 2 }, { c: 1, m: 3 }, { c: 1, m: 4 }, { c: 1, m: 5 }, { c: 2, m: -1 }];
export const refAt = u => ({ ...stepAt(u, REF_STEPS.length, 0.04, 0.86), out: 1 - ss(0.93, 0.99, u) });

// ---------- 3.6 returning a reference ----------
export const RR = { s: 0, l: 3, add: 25 };
export const TEAM = ["public class Team", '{', "  private Player captain;", '', "  public Team()", '  {', `    captain = new Player(${RR.s}, ${RR.l});`, '  }', '',
  "  public Player getCaptain()", '  {', "    return captain;", '  }', '}'];
export const RR_CALLS = ["Team t = new Team();", "Player c = t.getCaptain();", `c.addPoints(${RR.add});`, 'System.out.println(t.getCaptain().getScore());'];
export const RR_PRINT = RR.s + RR.add;
export const retrefAt = u => ({ ...stepAt(u, RR_CALLS.length, 0.05, 0.86), out: 1 - ss(0.93, 0.99, u) });

// ---------- 3.7 a class variable: one copy, on the class ----------
export const COUNT_CLASS = ["public class Player", '{', "  private static int count = 0;", "  private int score;", "  private int lives;", '',
  "  public Player(int s, int l)", '  {', "    score = s;", "    lives = l;", '    count++;', '  }', '}'];
export const COUNT_FINAL = { name: "MAX_LIVES", v: 5 };
export const countAfter = k => k;                         // count after k objects made: one increment per constructor call
export const statvAt = u => ({ ...stepAt(u, STAMP.length, 0.06, 0.78), out: 1 - ss(0.92, 0.99, u) });

// ---------- 3.7 class methods ----------
export const STATM = [
  "public static int getCount()", '{', "  return count;", '}', '',
  "public static void reset()", '{', "  score = 0;", '}', '',
  "public static int doubled(Player q)", '{', "  return 2 * q.getScore();", '}',
];
export const STATM_ERR = "non-static variable score cannot be referenced from a static context";
export const STATM_LINES = [2, 7, 12];                     // the line each phase runs
export const STATM_DOUBLED = 2 * STAMP[1].s;                 // doubled(p2)
// three reaches: to count (allowed), to score with no object (refused), through q to p2's score (allowed)
export const statmAt = u => { const st = stepAt(u, 3, 0.04, 0.94); return { ...st, reach: gb(st.p, 0.08, 0.4, 0.78, 0.95) }; };

// ---------- 3.8 scope: locals come and go with their blocks ----------
export const SC = { level: 3, per: 10 };
export const BONUS = ["public void addBonus(int level)", '{', "  int bonus = 0;", "  for (int k = 1; k <= level; k++)", '  {', `    bonus += k * ${SC.per};`, '  }', "  score += bonus;", '}'];
export const SC_CALL = `p.addBonus(${SC.level});`;
// the trace: the line run, the locals alive after it (k only inside the loop), and the field
export function bonusTrace(level, score) {
  const t = [{ line: 0, level, score }]; let bonus = 0;
  t.push({ line: 2, level, bonus, score });
  let k = 1;
  for (;;) {
    t.push({ line: 3, level, bonus, k, score, test: k <= level });
    if (!(k <= level)) break;
    bonus += k * SC.per; t.push({ line: 5, level, bonus, k, score });
    k++;
  }
  score += bonus; t.push({ line: 7, level, bonus, score });
  t.push({ line: 8, score });
  return t;
}
export const SC_TRACE = bonusTrace(SC.level, P.s), SC_BONUS = SC_TRACE.at(-2).bonus, SC_SCORE = SC_TRACE.at(-1).score;
export const scopeAt = u => ({ ...stepAt(u, SC_TRACE.length, 0.05, 0.86), out: 1 - ss(0.93, 0.99, u) });

// ---------- 3.8–3.9 shadowing, and this ----------
export const SHADOW = ["public Player(int score, int lives)", '{', "  score = score;", "  lives = lives;", '}'];
export const THIS = ["public Player(int score, int lives)", '{', "  this.score = score;", "  this.lives = lives;", '}'];
export const SH_CALLS = [newPlayer('p', P.s, P.l), 'System.out.println(p.getScore());'];
export const SH_PRINT = [0, P.s];                           // before the fix (the fields keep their defaults), after
// the object appears, each line runs (its value goes param → param, or param → field), the frame goes, the print
export const shadowAt = u => ({ obj: ss(0.04, 0.12, u), frame: gb(u, 0.12, 0.2, 0.72, 0.8), s: ss(0.26, 0.44, u), l: ss(0.48, 0.66, u), ref: ss(0.76, 0.84, u), out: 1 - ss(0.93, 0.99, u),
  line: u < 0.04 || u > 0.93 ? -1 : u < 0.22 ? 0 : u < 0.46 ? 2 : u < 0.68 ? 3 : u < 0.76 ? 4 : u < 0.84 ? 0 : 5 });

// ---------- snippets the pages quote, each compiled (or refused) by javac as the page says ----------
export const NO_DEFAULT = { code: "Player q = new Player();", err: "constructor Player in class Player cannot be applied to given types" };
export const UNREACH = { code: ["public int getScore()", '{', "  return score;", '  score++;', '}'], err: "unreachable statement" };
export const GET_LIVES = ["public int getLives()", '{', "  return lives;", '}'];
export const TEAM_COPY = ["public Team(Player p)", '{', "  captain = new Player(p.getScore(), p.getLives());", '}'];
export const BEATS = ["public boolean beats(Player other)", '{', "  return score > other.score;", '}'];
export const PEEK = { code: ["public int captainScore()", '{', "  return captain.score;", '}'], err: "score has private access in Player" };
export const K_AFTER = { line: 'System.out.println(k);', err: "cannot find symbol" };
export const ASK = ["public void askCoach(Coach coach)", '{', '  coach.train(this);', '}'];
export const STATIC_THIS = { code: ["public static int getCount()", '{', "  return this.score;", '}'], err: "non-static variable this cannot be referenced from a static context" };
