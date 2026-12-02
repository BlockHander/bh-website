// Number theory: every number the pages quote and the figure draws, computed here (big powers with BigInt, so RSA's
// arithmetic is exact). Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with
// reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 12, sieve: 20, gcd: 16, table: 18, powers: 18, rsa: 18 };
export const STILL = { open: 9, sieve: 18, gcd: 14, table: 5, powers: 16, rsa: 15 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const mod = (a, n) => ((a % n) + n) % n;
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const powmod = (b, e, m) => { let r = 1n, x = BigInt(b) % BigInt(m), k = BigInt(e); const M = BigInt(m); while (k > 0n) { if (k & 1n) r = r * x % M; x = x * x % M; k >>= 1n; } return Number(r); };

// ---------- opener: clock arithmetic, 9 o'clock plus 5 hours ----------
export const CLOCK = 12, START = 9, ADD = 5, END = mod(START + ADD, CLOCK);
export const openAt = t => { const u = t / RUN.open; return { h: START + ADD * ss(0.15, 0.7, u) * (1 - ss(0.9, 1, u)), done: u > 0.7 && u < 0.9 }; };
export const DAYS = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"];
export const DAYS_AHEAD = 100, DAY_AFTER = DAYS[mod(DAYS_AHEAD, 7)];   // 100 days after a Monday

// ---------- 5.1 the sieve of Eratosthenes on 1 … 50 ----------
export const SIEVE_N = 50;
export const SIEVERS = [2, 3, 5, 7];                                     // the primes up to √50
export const isPrime = n => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every(d => n % d);
export const PRIMES = Array.from({ length: SIEVE_N }, (_, i) => i + 1).filter(isPrime);
// the first sieving prime that crosses n out (null for 1 and the primes)
export const crossedBy = n => SIEVERS.find(p => n !== p && n % p === 0) ?? null;
export const sieveAt = t => { const u = t / RUN.sieve; return { k: Math.min(SIEVERS.length, Math.floor(ss(0.05, 0.75, u) * SIEVERS.length + 1e-9)), w: frac(ss(0.05, 0.75, u) * SIEVERS.length), done: u > 0.78, fade: gb(u, 0, 0.02, 0.96, 1) }; };
export const factor = n => { const f = []; for (let d = 2; d * d <= n; d++) while (n % d === 0) { f.push(d); n /= d; } if (n > 1) f.push(n); return f; };

// ---------- 5.2 the Euclidean algorithm, gcd(48, 18), as squares cut from a rectangle ----------
export const GA = 48, GB = 18;
// the steps [a, b, q, r] with a = q·b + r, until r = 0
export const STEPS = (() => { const s = []; let a = GA, b = GB; while (b) { s.push([a, b, Math.floor(a / b), a % b]); [a, b] = [b, a % b]; } return s; })();
export const GCD = gcd(GA, GB), LCM = GA * GB / GCD;
// Bézout coefficients by the extended algorithm: GCD = x·GA + y·GB
export const bezout = (a, b) => (b ? (([x, y]) => [y, x - Math.floor(a / b) * y])(bezout(b, a % b)) : [1, 0]);
export const BEZ = bezout(GA, GB);
// the squares, in order: [x, y, side] in units of the rectangle (origin bottom-left, GA wide, GB tall)
export const SQUARES = (() => { const out = []; let x = 0, y = 0, w = GA, h = GB; while (w && h) { if (w >= h) { for (let i = 0; i < Math.floor(w / h); i++) out.push([x + i * h, y, h]); x += Math.floor(w / h) * h; w %= h; } else { for (let i = 0; i < Math.floor(h / w); i++) out.push([x, y + i * w, w]); y += Math.floor(h / w) * w; h %= w; } } return out; })();
export const gcdAt = t => ({ k: Math.min(SQUARES.length, Math.floor(ss(0.04, 0.8, t / RUN.gcd) * SQUARES.length + 1e-9)) });

// ---------- 5.3 multiplication mod 7 ----------
export const P7 = 7;
export const ROWS7 = Array.from({ length: P7 - 1 }, (_, i) => Array.from({ length: P7 - 1 }, (_, j) => mod((i + 1) * (j + 1), P7)));
export const tableAt = t => ({ r: Math.min(P7 - 2, Math.floor(t / (RUN.table / (P7 - 1)))) });
// mod 6, by contrast, 2 has no inverse: its row
export const ROW2_MOD6 = [1, 2, 3, 4, 5].map(j => mod(2 * j, 6));
export const inverse = (a, n) => { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return null; };

// ---------- 5.4 powers of 3 mod 7: Fermat's little theorem ----------
export const BASE = 3;
export const POWERS = Array.from({ length: P7 - 1 }, (_, i) => powmod(BASE, i + 1, P7));   // 3, 2, 6, 4, 5, 1
export const powersAt = t => { const u = t / RUN.powers, n = P7 - 1; return { k: Math.min(n, Math.floor(ss(0.04, 0.85, u) * n + 1e-9)), w: frac(ss(0.04, 0.85, u) * n) }; };

// ---------- 5.5 RSA with small primes ----------
export const RSA = { p: 61, q: 53, e: 17 };
RSA.n = RSA.p * RSA.q;
RSA.phi = (RSA.p - 1) * (RSA.q - 1);
RSA.d = inverse(RSA.e, RSA.phi);
RSA.m = 65;
RSA.c = powmod(RSA.m, RSA.e, RSA.n);
RSA.back = powmod(RSA.c, RSA.d, RSA.n);
export const rsaAt = t => { const u = t / RUN.rsa; return { go1: ss(0.08, 0.36, u), go2: ss(0.5, 0.78, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };
