// Counting: every count the pages quote and the figure draws, computed here (and checked against brute-force
// enumeration in problems/combinatorics.check.mjs). Each scene reads one clock (seconds) through T(s, key), its time
// within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 20, tree: 16, perm: 16, comb: 16, pascal: 18, pigeon: 16, incl: 18, hanoi: 21 };
export const STILL = { open: 6, tree: 14, perm: 13, comb: 14, pascal: 12, pigeon: 14, incl: 15, hanoi: 10 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
export const P = (n, k) => fact(n) / fact(n - k);
export const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / (fact(k) * fact(n - k)));

// ---------- opener: a 4-digit lock, 10 choices per wheel ----------
export const WHEELS = 4, DIGITS = 10, CODES = DIGITS ** WHEELS;
// the wheels turn like an odometer through the codes shown: one step per RUN / STEPS seconds
export const openAt = t => { const n = Math.floor(t / RUN.open * 40); return { code: String(n * 257 % CODES).padStart(WHEELS, '0'), spin: frac(t / RUN.open * 40) }; };

// ---------- 4.1 the product rule: 3 shirts × 2 pants × 2 shoes ----------
export const OUTFIT = [['shirt', ['red', 'blue', 'white']], ['pants', ['jeans', 'khakis']], ['shoes', ['boots', 'sneakers']]];
export const OUTFITS = OUTFIT.reduce((a, [, xs]) => a * xs.length, 1);
export const treeAt = t => ({ leaves: Math.min(OUTFITS, Math.floor(ss(0.04, 0.82, t / RUN.tree) * OUTFITS + 1e-9)) });
// the sum rule: a choice from disjoint groups (hypothetical: 3 soups or 4 salads)
export const SUMRULE = [3, 4];

// ---------- 4.2 permutations: gold, silver, bronze among 8 runners ----------
export const RUNNERS = 8, PODIUM = 3, PODIUMS = P(RUNNERS, PODIUM);
export const permAt = t => { const u = t / RUN.perm; return { k: Math.min(PODIUM, Math.floor(ss(0.06, 0.75, u) * PODIUM + 1e-9)), w: frac(ss(0.06, 0.75, u) * PODIUM), fade: gb(u, 0, 0.03, 0.94, 1) }; };
export const PODIUM_PICK = [5, 2, 7];                                     // the runners placed in the figure (1-based)

// ---------- 4.3 combinations: handshakes among 6 people, C(6, 2) ----------
export const PEOPLE = 6, SHAKES = C(PEOPLE, 2);
export const PAIRS = Array.from({ length: PEOPLE }, (_, i) => Array.from({ length: PEOPLE - 1 - i }, (_, j) => [i, i + 1 + j])).flat();
export const combAt = t => ({ k: Math.min(SHAKES, Math.floor(ss(0.04, 0.82, t / RUN.comb) * SHAKES + 1e-9)) });

// ---------- 4.4 Pascal's triangle and the binomial theorem ----------
export const ROWS = 7;                                                   // rows 0 … 6
export const pascalAt = t => ({ n: Math.min(ROWS - 1, Math.floor(t / (RUN.pascal / ROWS))) });
// (x + y)^n expanded, as text
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
export const binom = n => Array.from({ length: n + 1 }, (_, k) => { const c = C(n, k), a = n - k, b = k; return `${c > 1 ? c : ''}${a ? `x${a > 1 ? sup(a) : ''}` : ''}${b ? `y${b > 1 ? sup(b) : ''}` : ''}` || '1'; }).join(' + ');
export const rowSum = n => Array.from({ length: n + 1 }, (_, k) => C(n, k)).reduce((a, b) => a + b, 0);

// ---------- 4.5 the pigeonhole principle: 13 people, 12 birth months ----------
export const HOLES = 12, PIGEONS = 13;
// the months each person is born in (hypothetical); the 13th lands on a month already taken
export const MONTHS = [3, 7, 0, 10, 5, 8, 1, 11, 4, 9, 2, 6, 7];
export const pigeonAt = t => { const u = t / RUN.pigeon; return { k: Math.min(PIGEONS, Math.floor(ss(0.04, 0.78, u) * PIGEONS + 1e-9)), w: frac(ss(0.04, 0.78, u) * PIGEONS), fade: gb(u, 0, 0.02, 0.95, 1) }; };
export const ceilDiv = (a, b) => Math.ceil(a / b);

// ---------- 4.6 inclusion–exclusion: 1 … 100 divisible by 2 or 3 ----------
export const N100 = 100;
export const by = d => Math.floor(N100 / d);
export const BY2 = by(2), BY3 = by(3), BY6 = by(6), BY2OR3 = BY2 + BY3 - BY6;
export const inclAt = t => { const u = t / RUN.incl; return { two: ss(0.05, 0.25, u), three: ss(0.3, 0.5, u), both: ss(0.55, 0.7, u), fade: gb(u, 0, 0.02, 0.95, 1) }; };
// three sets: 1 … 100 divisible by 2, 3 or 5
export const BY235 = by(2) + by(3) + by(5) - by(6) - by(10) - by(15) + by(30);

// ---------- 4.7 recurrences: the Tower of Hanoi with 3 discs ----------
export const DISCS = 3;
export const hanoiMoves = n => (n === 0 ? 0 : 2 * hanoiMoves(n - 1) + 1);
// the moves for n discs from peg a to c via b, as [disc, from, to]
export const solve = (n, a = 0, b = 1, c = 2) => (n === 0 ? [] : [...solve(n - 1, a, c, b), [n, a, c], ...solve(n - 1, b, a, c)]);
export const MOVES = solve(DISCS);
// the state after k moves: the pegs' stacks, bottom first
export const stacks = k => { const s = [Array.from({ length: DISCS }, (_, i) => DISCS - i), [], []]; for (const [, a, c] of MOVES.slice(0, k)) s[c].push(s[a].pop()); return s; };
export const MOVE_T = RUN.hanoi / (MOVES.length + 2);                    // seconds per move; the loop holds the end, then resets
export const hanoiAt = t => { const k = Math.floor(t / MOVE_T); return { k: Math.min(k, MOVES.length), w: k < MOVES.length ? ss(0.1, 0.9, frac(t / MOVE_T)) : 1 }; };
export const FIB = (() => { const f = [1, 1]; while (f.length < 12) f.push(f.at(-1) + f.at(-2)); return f; })();   // F1 … F12
// the legend's 64 discs at one move a second, in years of 365.25 days
export const LEGEND = 64, LEGEND_MOVES = 2 ** LEGEND - 1, LEGEND_YEARS = LEGEND_MOVES / (365.25 * 24 * 3600);
