// Proof of work: every number the pages quote and the figure draws. The toy blocks are really mined: SHA-256 (../crypto.js)
// of the block's text and a nonce, until the digest starts with ZEROS hex zeros; tries are counted, not typed. Block
// times follow the exponential distribution; the attacker's odds are Nakamoto's formula (Bitcoin white paper, §11), and
// QTABLE reproduces the paper's published table; the supply is summed in whole satoshis, halving by integer division.
import { sha256, mine } from '../crypto.js';
export { sha256 };

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { pow: 18, tries: 20, expo: 20, retarget: 20, fork: 22, race: 20, supply: 20 };
export const STILL = { pow: 13, tries: 16, expo: 14, retarget: 15, fork: 17, race: 15, supply: 15 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the opener and 4.1: toy blocks, mined for real ----------
export const ZEROS = 3;                                   // hex zeros wanted: a chance of 1 in 16³ per try
export const P_TRY = 16 ** -ZEROS, EXPECT = 16 ** ZEROS;
export const NBLK = 6;
export const MINED = (() => { let prev = '0'.repeat(64); return Array.from({ length: NBLK }, (_, b) => { const data = String.raw`block ${b + 1} | prev ${prev.slice(0, 16)} | nonce `; const m = mine(data, ZEROS); prev = m.hash; return { data, ...m }; }); })();   // String.raw: never translated, since it is hashed
export const MEAN_TRIES = MINED.reduce((s, m) => s + m.tries, 0) / NBLK;
// the opener's tries: the first block's first few nonces, then the winning one
export const SHOW = 7;
export const TRIES = [...Array.from({ length: SHOW - 1 }, (_, n) => ({ nonce: n, hash: sha256(`${MINED[0].data}${n}`) })), { nonce: MINED[0].nonce, hash: MINED[0].hash }];
export const powAt = t => { const u = t / RUN.pow, k = Math.min(SHOW - 1, Math.floor(ss(0.04, 0.8, u) * SHOW)); return { u, k, won: u > 0.8, fade: gb(u, 0, 0.03, 0.95, 0.99) }; };
export const triesAt = t => { const u = t / RUN.tries; return { u, n: Math.min(NBLK, Math.floor(ss(0.04, 0.8, u) * NBLK + 1e-9) + 1), grow: frac(ss(0.04, 0.8, u) * NBLK) }; };
// Bitcoin's difficulty 1: the target 0xffff × 2^208 from bits 0x1d00ffff; a hash then needs 2^256 / target ≈ 2^32 tries
export const D1_TRIES = 2 ** 256 / (0xffff * 2 ** 208);

// ---------- 4.2 block times are exponential ----------
export const MEAN = 10;                                    // minutes
export const pdf = t => Math.exp(-t / MEAN) / MEAN, pLonger = t => Math.exp(-t / MEAN);
export const P30 = pLonger(30), P1 = 1 - pLonger(1), MEDIAN = MEAN * Math.LN2;
export const expoAt = t => { const u = t / RUN.expo; return { u, x: 40 * ss(0.05, 0.85, u) }; };

// ---------- 4.3 retargeting every 2016 blocks ----------
export const WINDOW = 2016, WINDOW_MIN = WINDOW * MEAN, CLAMP = 4;
export const retarget = (diff, minutes) => diff * Math.min(CLAMP, Math.max(1 / CLAMP, WINDOW_MIN / minutes));
// hash power (relative) over six windows; the interval each window sees, and the difficulty after it
export const POWER = [1, 1, 1.25, 1.25, 1.25, 0.8];
export const WINDOWS = (() => { let d = 1; return POWER.map(h => { const mins = MEAN * d / h; const o = { h, d, interval: mins }; d = retarget(d, mins * WINDOW); return o; }); })();
export const retargetAt = t => { const u = t / RUN.retarget; return { u, x: POWER.length * ss(0.04, 0.9, u) }; };

// ---------- 4.4 a fork: two blocks at one height, settled by the next ----------
export const forkAt = t => { const u = t / RUN.fork; return { u, a: ss(0.06, 0.16, u), b: ss(0.12, 0.22, u), split: ss(0.24, 0.4, u), next: ss(0.5, 0.62, u), settle: ss(0.66, 0.8, u), fade: gb(u, 0, 0.03, 0.94, 0.99) }; };
export const FORK_H = 4;                                   // the height where two blocks compete

// ---------- 4.5 Nakamoto's odds: an attacker with share q catching up from z blocks behind ----------
export function catchUp(q, z) {
  const p = 1 - q, l = z * q / p; let sum = 1;
  for (let k = 0; k <= z; k++) { let po = Math.exp(-l); for (let i = 1; i <= k; i++) po *= l / i; sum -= po * (1 - (q / p) ** (z - k)); }
  return sum;
}
export const QS = [0.1, 0.3];
export const QTABLE = [0, 1, 2, 3, 4, 5, 6].map(z => [z, catchUp(0.1, z)]);
// the smallest z with the odds under 0.1%, for each q (the paper's second table)
export const zFor = (q, p = 0.001) => { let z = 0; while (catchUp(q, z) >= p) z++; return z; };
export const Z01 = QS.map(q => [q, zFor(q)]);
export const raceAt = t => { const u = t / RUN.race; return { u, z: 12 * ss(0.05, 0.85, u) }; };

// ---------- 4.6 the subsidy halves every 210,000 blocks ----------
export const SAT = 100_000_000, HALVING = 210_000, START = 50 * SAT;
export const ERAS = (() => { const out = []; let sub = START, total = 0; for (let e = 0; sub > 0; e++) { total += sub * HALVING; out.push({ e, sub, total }); sub = Math.floor(sub / 2); } return out; })();
export const SUPPLY = ERAS.at(-1).total;                   // in satoshis
export const supplyStr = (SUPPLY / SAT).toFixed(4);
export const YEARS_PER_ERA = HALVING * MEAN / (60 * 24 * 365.25);
export const HALVINGS = [[2012, 25], [2016, 12.5], [2020, 6.25], [2024, 3.125]];
HALVINGS.ok = HALVINGS.every(([, s], i) => ERAS[i + 1].sub === s * SAT);
export const supplyAt = t => { const u = t / RUN.supply; return { u, era: 8 * ss(0.05, 0.85, u) }; };
