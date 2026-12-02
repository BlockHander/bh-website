// Sets, functions and relations: every set, map and count the pages quote and the figure draws, computed here.
// Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with reduced motion each
// holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 16, ops: 16, funcs: 16, diag: 18, equiv: 16, poset: 16 };
export const STILL = { open: 12, ops: 6, funcs: 14, diag: 15, equiv: 13, poset: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// ---------- opener and 3.1: U = {1, …, 12}, A = multiples of 2, B = multiples of 3 ----------
export const U = range(1, 12);
export const inA = x => x % 2 === 0, inB = x => x % 3 === 0;
export const A = U.filter(inA), B = U.filter(inB);
export const region = x => (inA(x) && inB(x) ? 'both' : inA(x) ? 'A' : inB(x) ? 'B' : 'none');
export const OPS = [
  ["A ∪ B", 'union', x => inA(x) || inB(x)],
  ["A ∩ B", 'intersection', x => inA(x) && inB(x)],
  ["A − B", 'difference', x => inA(x) && !inB(x)],
  ["(A ∪ B)ᶜ", 'complement', x => !(inA(x) || inB(x))],
];
export const members = f => U.filter(f);
export const UNION = members(OPS[0][2]), INTER = members(OPS[1][2]);
export const openAt = t => { const u = t / RUN.open; return { k: Math.min(U.length, Math.floor(ss(0.04, 0.7, u) * U.length + 1e-9)), w: frac(ss(0.04, 0.7, u) * U.length), fade: gb(u, 0, 0.02, 0.95, 1) }; };
export const opsAt = t => ({ k: Math.min(OPS.length - 1, Math.floor(t / (RUN.ops / OPS.length))) });
// power set of a 3-element set
export const POW_N = 3, POW = 2 ** POW_N;

// ---------- 3.2 functions: four maps, each [name, domain, codomain, map] ----------
export const FUNCS = [
  ["inyectiva, no suprayectiva", [1, 2, 3], ['a', 'b', 'c', 'd'], { 1: 'a', 2: 'b', 3: 'd' }],
  ["suprayectiva, no inyectiva", [1, 2, 3, 4], ['a', 'b', 'c'], { 1: 'a', 2: 'b', 3: 'c', 4: 'c' }],
  ["una biyección", [1, 2, 3, 4], ['a', 'b', 'c', 'd'], { 1: 'b', 2: 'd', 3: 'a', 4: 'c' }],
  ['neither', [1, 2, 3], ['a', 'b', 'c'], { 1: 'a', 2: 'a', 3: 'c' }],
];
export const injective = ([, X, , f]) => new Set(X.map(x => f[x])).size === X.length;
export const surjective = ([, X, Y, f]) => Y.every(y => X.some(x => f[x] === y));
export const funcsAt = t => { const n = FUNCS.length, u = t / RUN.funcs; return { k: Math.min(n - 1, Math.floor(u * n)), grow: ss(0.05, 0.4, frac(u * n)) }; };

// ---------- 3.3 Cantor's diagonal: six listed binary sequences, and the one that differs from each ----------
export const LIST = ['010110', '110001', '001011', '111100', '100010', '011101'];
export const DIAG = LIST.map((r, i) => r[i]);
export const FLIP = DIAG.map(d => (d === '0' ? '1' : '0')).join('');
export const differsAt = (row, flip = FLIP) => [...row].findIndex((c, i) => c !== flip[i]);
export const diagAt = t => { const u = t / RUN.diag; return { k: Math.min(LIST.length, Math.floor(ss(0.05, 0.75, u) * LIST.length + 1e-9)), flip: u > 0.8 }; };
// the bijection N → Z: 0, 1, −1, 2, −2, …
export const toZ = n => (n % 2 ? (n + 1) / 2 : n ? -n / 2 : 0);

// ---------- 3.4 equivalence: congruence mod 3 on {0, …, 11} ----------
export const MOD = 3, EQ_SET = range(0, 11);
export const CLASSES = Array.from({ length: MOD }, (_, r) => EQ_SET.filter(x => x % MOD === r));
export const equivAt = t => { const u = t / RUN.equiv; return { k: Math.min(EQ_SET.length, Math.floor(ss(0.04, 0.8, u) * EQ_SET.length + 1e-9)), w: frac(ss(0.04, 0.8, u) * EQ_SET.length), fade: gb(u, 0, 0.02, 0.95, 1) }; };
// the relation's properties, checked over the set (a ~ b when a − b is a multiple of 3)
const rel = (a, b) => (a - b) % MOD === 0;
export const REFLEXIVE = EQ_SET.every(a => rel(a, a));
export const SYMMETRIC = EQ_SET.every(a => EQ_SET.every(b => !rel(a, b) || rel(b, a)));
export const TRANSITIVE = EQ_SET.every(a => EQ_SET.every(b => EQ_SET.every(c => !(rel(a, b) && rel(b, c)) || rel(a, c))));

// ---------- 3.5 a partial order: divisibility on the divisors of 12 ----------
export const TOP = 12;
export const DIVS = range(1, TOP).filter(d => TOP % d === 0);                 // 1, 2, 3, 4, 6, 12
export const divides = (a, b) => b % a === 0;
// the Hasse diagram's edges: a covers-relation a | b with nothing strictly between
export const COVERS = DIVS.flatMap(a => DIVS.filter(b => b !== a && divides(a, b) && !DIVS.some(c => c !== a && c !== b && divides(a, c) && divides(c, b))).map(b => [a, b]));
// level = number of prime factors with multiplicity (1: 0, 2 and 3: 1, 4 and 6: 2, 12: 3)
export const level = n => { let k = 0; for (let d = 2; n > 1; ) { if (n % d === 0) { n /= d; k++; } else d++; } return k; };
export const CHAINS = [[1, 2, 4, 12], [1, 3, 6, 12]];
export const INCOMPARABLE = DIVS.flatMap(a => DIVS.filter(b => a < b && !divides(a, b)).map(b => [a, b]));
export const posetAt = t => { const u = t / RUN.poset, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { c: half, k: Math.min(3, Math.floor(ss(0.06, 0.7, w) * 4)), fade: gb(w, 0, 0.04, 0.94, 1) }; };
