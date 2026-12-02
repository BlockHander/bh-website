// Logic: every truth value the pages quote and the figure draws, computed here from the connectives' definitions, never
// typed. Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with reduced motion
// each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 16, table: 16, cond: 16, equiv: 16, quant: 20, infer: 24 };
export const STILL = { open: 5, table: 5, cond: 5, equiv: 13, quant: 13, infer: 3 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the connectives, as functions of truth values ----------
export const NOT = p => !p, AND = (p, q) => p && q, OR = (p, q) => p || q, XOR = (p, q) => p !== q;
export const IMP = (p, q) => !p || q, IFF = (p, q) => p === q;
export const TV = b => (b ? 'T' : 'F');
// the rows of a truth table on n variables, in the textbook order: all true first, the last variable alternating fastest
export const rows = n => Array.from({ length: 2 ** n }, (_, r) => Array.from({ length: n }, (_, j) => !((r >> (n - 1 - j)) & 1)));
export const ROWS2 = rows(2);
// a row of the table, lit in turn: the loop spends RUN / 4 seconds on each of the 4 rows
export const rowAt = (t, key) => Math.min(3, Math.floor(t / (RUN[key] / 4)));

// ---------- opener: two switches, an AND lamp and an OR lamp ----------
export const OPEN_COLS = [["p ∧ q", AND], ["p ∨ q", OR]];

// ---------- 1.1 propositions and connectives ----------
// [heading, f(p, q)]: the columns of the table on the page and in the figure
export const COLS = [['p', (p) => p], ['q', (p, q) => q], ['¬p', p => NOT(p)], ["p ∧ q", AND], ["p ∨ q", OR], ["p ⊕ q", XOR]];
export const colOf = f => ROWS2.map(([p, q]) => f(p, q));
// statements, and whether each is a proposition (has a truth value); the truth values are checkable facts
export const STATEMENTS = [["7 es un número primo.", "proposición: verdadera"], ['2 + 2 = 5', "proposición: falsa"], ["Cierra la puerta.", "no es una proposición: es una orden"], ["x + 1 = 3", "no es una proposición hasta que se dé x"]];

// ---------- 1.2 the conditional ----------
export const COND = [['p', p => p], ['q', (p, q) => q], ["p → q", IMP], ["q → p", (p, q) => IMP(q, p)], ["¬p → ¬q", (p, q) => IMP(!p, !q)], ["¬q → ¬p", (p, q) => IMP(!q, !p)]];
export const COND_NAMES = ['', '', 'conditional', 'converse', 'inverse', 'contrapositive'];
// the one row where p → q is false: p true, q false
export const FALSE_ROW = ROWS2.findIndex(([p, q]) => !IMP(p, q));
export const same = (f, g) => ROWS2.every(([p, q]) => f(p, q) === g(p, q));

// ---------- 1.3 logical equivalence: De Morgan's laws ----------
export const DEM = [['p', p => p], ['q', (p, q) => q], ["¬(p ∧ q)", (p, q) => !(p && q)], ["¬p ∨ ¬q", (p, q) => !p || !q], ["¬(p ∨ q)", (p, q) => !(p || q)], ["¬p ∧ ¬q", (p, q) => !p && !q]];
// the pairs of columns that match on every row
export const DEM_PAIRS = [[2, 3], [4, 5]];
export const equivAt = t => { const u = t / RUN.equiv; return { row: Math.min(3, Math.floor(u / 0.15)), sweep: u < 0.6, pair1: ss(0.6, 0.66, u), pair2: ss(0.76, 0.82, u), fade: gb(u, 0, 0.02, 0.96, 1) }; };
// rows on n variables: 2^n
export const ROWCOUNT = [1, 2, 3, 4, 5, 10].map(n => [n, 2 ** n]);
export const TAUT = [["p ∨ ¬p", 'tautology'], ["p ∧ ¬p", 'contradiction'], ["p → q", 'contingency']];
export const kindOf = f => { const c = [true, false].flatMap(p => [true, false].map(q => f(p, q))); return c.every(Boolean) ? 'tautology' : c.some(Boolean) ? 'contingency' : 'contradiction'; };

// ---------- 1.4 predicates and quantifiers over the domain {1, …, 8} ----------
export const DOMAIN = [1, 2, 3, 4, 5, 6, 7, 8];
export const isPrime = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d);
export const PREDS = [["P(x): x² ≥ x", x => x * x >= x], ["Q(x): x es primo", isPrime]];
export const forall = f => DOMAIN.every(f), exists = f => DOMAIN.some(f);
export const counter = f => DOMAIN.find(x => !f(x)), witness = f => DOMAIN.find(f);
export const PRIMES_IN = DOMAIN.filter(isPrime);
// the pointer checks P down the domain (first half of the loop), then Q (second half)
export const quantAt = t => { const u = t / RUN.quant, w = frac(u * 2), on = w > 0.04, at = on ? Math.min(DOMAIN.length - 1, Math.floor(ss(0.04, 0.8, w) * DOMAIN.length)) : -1; return { k: u < 0.5 ? 0 : 1, at, checked: at + 1, done: w > 0.84, w, fade: gb(w, 0, 0.03, 0.95, 1) }; };

// ---------- 1.5 rules of inference ----------
// [rule, premises, conclusion, valid]; the last is a fallacy. Validity is checked by truth table (valid below).
export const RULES = [
  ["modus ponens", ["p → q", 'p'], 'q', (p, q) => [IMP(p, q), p], (p, q) => q],
  ["modus tollens", ["p → q", '¬q'], '¬p', (p, q) => [IMP(p, q), !q], (p, q) => !p],
  ["silogismo disyuntivo", ["p ∨ q", '¬p'], 'q', (p, q) => [OR(p, q), !p], (p, q) => q],
  ["afirmación del consecuente", ["p → q", 'q'], 'p', (p, q) => [IMP(p, q), q], (p, q) => p],
];
// an argument is valid when every row that makes all the premises true makes the conclusion true
export const valid = ([, , , prem, concl]) => ROWS2.every(([p, q]) => !prem(p, q).every(Boolean) || concl(p, q));
// a row that breaks an invalid argument: premises true, conclusion false
export const breaker = ([, , , prem, concl]) => ROWS2.find(([p, q]) => prem(p, q).every(Boolean) && !concl(p, q));
// hypothetical syllogism over three variables: p → q, q → r ⊢ p → r, checked on all 8 rows
export const HYPO_VALID = rows(3).every(([p, q, r]) => !(IMP(p, q) && IMP(q, r)) || IMP(p, r));
export const inferAt = t => { const n = RULES.length, u = t / RUN.infer, k = Math.min(n - 1, Math.floor(u * n)), w = frac(u * n); return { k, w, p1: ss(0.04, 0.16, w), p2: ss(0.2, 0.32, w), c: ss(0.4, 0.55, w), fade: gb(w, 0, 0.03, 0.94, 1) }; };
