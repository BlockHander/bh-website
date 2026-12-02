// Sample spaces and counting: every number the pages quote and the figure draws. Pure functions of the clock; every
// "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, sum, choose } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { coins: 9.5, tree: 7, pascal: 13, birthday: 13, match: 10.5, stars: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const fact = n => n <= 1 ? 1 : n * fact(n - 1);
export { choose };

// ---------- 1.1 a sample space: three tosses of a coin, 8 outcomes ----------
export const COINS = { n: 3, each: 0.9, tosses: 40, seed: 1101 };
export const OUT = Array.from({ length: 8 }, (_, i) => [2, 1, 0].map(b => (i >> b) & 1 ? 0 : 1));   // HHH first; 1 = heads
export const word = o => o.map(h => h ? 'H' : 'T').join('');
export const inA = o => sum(o) >= 2;              // A: at least two heads
export const inB = o => o[0] === 1;               // B: the first toss is heads
export const NA = OUT.filter(inA).length, NB = OUT.filter(inB).length, NAB = OUT.filter(o => inA(o) && inB(o)).length;
export const NAorB = OUT.filter(o => inA(o) || inB(o)).length;
const rc = rng(COINS.seed);
export const TOSSES = Array.from({ length: COINS.tosses }, () => Math.floor(rc() * 8));   // index into OUT
export const tossIdx = c => Math.floor(c / COINS.each) % COINS.tosses;
export const hitsA = k => TOSSES.slice(0, k + 1).filter(i => inA(OUT[i])).length;

// ---------- 1.2 the multiplication rule: 3 shirts, 4 pants, 2 pairs of shoes ----------
export const OUTFIT = { stages: [3, 4, 2], names: ['shirt', 'pants', 'shoes'], each: 0.75 };
export const LEAVES = OUTFIT.stages.reduce((a, b) => a * b, 1);
// leaf j → its choice at each stage, [shirt, pants, shoes]
export const pathOf = j => [Math.floor(j / 8), Math.floor(j / 2) % 4, j % 2];
export const leafIdx = c => Math.floor(c / OUTFIT.each) % LEAVES;

// ---------- 1.3 permutations and combinations: Pascal's triangle ----------
export const PASCAL = { rows: 9, each: 1.6 };      // rows 0 … 8
export const ROWN = PASCAL.rows - 1;                // the row worked: n = 8
export const pascalK = c => Math.floor(c / PASCAL.each) % (ROWN + 1);
export const PERM = { n: 10, k: 3 };                // a president, VP and treasurer from 10 people; or a committee of 3
export const P_NK = fact(PERM.n) / fact(PERM.n - PERM.k), C_NK = choose(PERM.n, PERM.k);
// poker: a full house among the C(52, 5) five-card hands
export const HANDS = choose(52, 5), FULL = 13 * choose(4, 3) * 12 * choose(4, 2), P_FULL = FULL / HANDS;
export const FLUSHISH = 4 * choose(13, 5);          // all five of one suit (straight flushes included)

// ---------- 1.4 the birthday problem: n people, 365 equally likely birthdays ----------
export const DAYS = 365;
export const noMatch = n => { let p = 1; for (let i = 0; i < n; i++) p *= (DAYS - i) / DAYS; return p; };
export const pMatch = n => 1 - noMatch(n);
export const HALF = (() => { let n = 1; while (pMatch(n) < 0.5) n++; return n; })();        // 23
export const N99 = (() => { let n = 1; while (pMatch(n) < 0.99) n++; return n; })();        // 57
export const PAIRS = n => n * (n - 1) / 2;
export const BDAY = { max: 60, run: 12, rest: 3, seed: 1401, people: HALF };
const rb = rng(BDAY.seed);
// a room that does have a shared birthday, drawn at random (redrawn until it does, so the figure always shows one)
export const ROOM = (() => { for (;;) { const d = Array.from({ length: BDAY.people }, () => Math.floor(rb() * DAYS)); if (new Set(d).size < d.length) return d; } })();
export const SHARED = ROOM.filter((d, i) => ROOM.indexOf(d) !== i || ROOM.lastIndexOf(d) !== i);
export const bdayN = c => Math.max(1, Math.round(BDAY.max * smooth(loop(c, BDAY.run, BDAY.rest))));
export const roomN = c => Math.max(1, Math.round(BDAY.people * Math.min(loop(c, BDAY.run, BDAY.rest) * 1.6, 1)));
// for 1.4's simulation: how many of 1000 rooms of 23 had a match
export const SIMB = { rooms: 1000, seed: 1402 };
const rs = rng(SIMB.seed);
export const SIM_HITS = Array.from({ length: SIMB.rooms }, () => { const d = Array.from({ length: HALF }, () => Math.floor(rs() * DAYS)); return new Set(d).size < HALF; }).filter(Boolean).length;

// ---------- 1.5 inclusion–exclusion: the matching problem (de Montmort) ----------
export const pAnyMatch = n => { let s = 0; for (let k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) / fact(k); return s; };
export const LIMIT = 1 - Math.exp(-1);
export const MATCH = { n: 6, each: 1.5, perms: 60, seed: 1501 };
const rm = rng(MATCH.seed);
const shuffle = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rm() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const PERMS = Array.from({ length: MATCH.perms }, () => shuffle(MATCH.n));
export const matchesOf = p => p.filter((v, i) => v === i).length;
export const permIdx = c => Math.floor(c / MATCH.each) % MATCH.perms;
export const anySoFar = k => PERMS.slice(0, k + 1).filter(p => matchesOf(p) > 0).length;
export const DERANGE = n => Math.round(fact(n) * (1 - pAnyMatch(n)));     // permutations with no match: 265 for n = 6

// ---------- 1.6 stars and bars: k identical balls into n boxes ----------
export const STARS = { n: 4, k: 7, each: 1.2, shown: 24, seed: 1601 };
export const WAYS = choose(STARS.n + STARS.k - 1, STARS.k);                  // C(10, 7) = 120
export const WAYS_POS = choose(STARS.k - 1, STARS.n - 1);                    // every box at least one: C(6, 3) = 20
// every way, as counts per box, in a fixed order; the figure plays a seeded selection of them
export const ALLWAYS = (() => { const out = []; const go = (left, box, acc) => { if (box === STARS.n - 1) return out.push([...acc, left]); for (let i = left; i >= 0; i--) go(left - i, box + 1, [...acc, i]); }; go(STARS.k, 0, []); return out; })();
const rw = rng(STARS.seed);
export const PLAYED = Array.from({ length: STARS.shown }, () => ALLWAYS[Math.floor(rw() * ALLWAYS.length)]);
export const starIdx = c => Math.floor(c / STARS.each) % STARS.shown;
// a way of filling the boxes → its code of stars (balls) and bars (walls between boxes)
export const code = w => w.map(c => '★'.repeat(c)).join('|');
