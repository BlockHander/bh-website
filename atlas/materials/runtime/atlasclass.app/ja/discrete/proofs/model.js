// Proofs and induction: every number the pages quote and the figure draws, computed here. Each scene reads one clock
// (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 20, direct: 12, contra: 18, induct: 18, strong: 18, horses: 16 };
export const STILL = { open: 18, direct: 9, contra: 15, induct: 15, strong: 15, horses: 13 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
export const factor = n => { const f = []; for (let d = 2; d * d <= n; d++) while (n % d === 0) { f.push(d); n /= d; } if (n > 1) f.push(n); return f; };

// ---------- opener: Euler's prime-generating polynomial n² + n + 41 ----------
export const euler = n => n * n + n + 41;
export const EN = Array.from({ length: 41 }, (_, n) => n);                 // n = 0 … 40
export const FIRST_FAIL = EN.find(n => !isPrime(euler(n)));               // 40
export const FAIL_VAL = euler(FIRST_FAIL), FAIL_ROOT = Math.sqrt(FAIL_VAL); // 1681 = 41²
export const openAt = t => { const u = t / RUN.open; return { k: Math.min(EN.length - 1, Math.floor(ss(0.02, 0.8, u) * EN.length)), fail: u > 0.8, fade: gb(u, 0, 0.02, 0.96, 1) }; };

// ---------- 2.1 direct proof: odd + odd is even, on two odd numbers ----------
export const ODD = [7, 5];                                                 // 2a + 1 and 2b + 1
export const halves = n => (n - 1) / 2;                                    // a, b
export const SUM = ODD[0] + ODD[1];
export const directAt = t => { const u = t / RUN.direct; return { join: gb(u, 0.3, 0.55, 0.9, 0.98) }; };

// ---------- 2.2 contradiction: Euclid's primes. Multiply the first k primes, add 1 ----------
export const PRIMES = [2, 3, 5, 7, 11, 13];
export const euclid = k => PRIMES.slice(0, k).reduce((a, b) => a * b, 1) + 1;
export const EUCLID = PRIMES.map((_, i) => [i + 1, euclid(i + 1), factor(euclid(i + 1))]);   // [k, N, factors of N]
// the first k for which N is not itself prime (k = 6: 30031 = 59 × 509)
export const NOT_PRIME_K = EUCLID.find(([, N]) => !isPrime(N))[0];
export const contraAt = t => { const u = t / RUN.contra, n = PRIMES.length; return { k: 1 + Math.min(n - 1, Math.floor(u * n)), w: frac(u * n) }; };

// ---------- 2.3 induction: 1 + 2 + … + n = n(n + 1)/2, the staircase doubled into a rectangle ----------
export const NMAX = 6;
export const tri = n => (n * (n + 1)) / 2;
export const triSum = n => Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a + b, 0);
export const inductAt = t => { const u = t / RUN.induct; return { n: Math.max(1, Math.min(NMAX, 1 + Math.floor(ss(0.02, 0.6, u) * NMAX))), copy: gb(u, 0.66, 0.78, 0.94, 0.99) }; };

// ---------- 2.4 strong induction: postage of n cents from 4-cent and 5-cent stamps, every n ≥ 12 ----------
export const STAMPS = [4, 5];
// a way to make n from 4s and 5s (the most 5s), or null
export const make = n => { for (let f = Math.floor(n / 5); f >= 0; f--) if ((n - 5 * f) % 4 === 0) return [...Array((n - 5 * f) / 4).fill(4), ...Array(f).fill(5)]; return null; };
export const FROM = 12;
export const BASES = [12, 13, 14, 15];
export const NO_WAY = Array.from({ length: FROM }, (_, n) => n).filter(n => n > 0 && !make(n));   // 1–3, 6, 7, 11
export const LAST_GAP = Math.max(...NO_WAY);                                                      // 11
export const SROWS = Array.from({ length: 8 }, (_, i) => FROM + i);                               // 12 … 19
// row n: the bases are made directly; every later row is row n − 4 plus one 4-cent stamp
export const strongRow = n => (n < FROM + 4 ? make(n) : [...strongRow(n - 4), 4]);
export const strongAt = t => { const u = t / RUN.strong; return { rows: Math.min(SROWS.length, Math.floor(ss(0.02, 0.8, u) * SROWS.length + 1)), fade: gb(u, 0, 0.02, 0.95, 1) }; };

// ---------- 2.5 a flawed induction: "all horses are the same color" ----------
// the step compares {1, …, n} and {2, …, n + 1}; they share n − 1 horses, none when n + 1 = 2
export const HMAX = 5;
export const overlap = n1 => Math.max(0, n1 - 2);                                                 // n1 = n + 1 horses
export const horsesAt = t => { const u = t / RUN.horses; return { n1: Math.max(2, HMAX - Math.floor(ss(0.04, 0.72, u) * (HMAX - 1))), fail: u > 0.72 }; };
