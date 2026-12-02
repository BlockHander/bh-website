// Conditional probability: every number the pages quote and the figure draws. Pure functions of the clock; every
// "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, sum } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { kids: 30, mosaic: 11, screen: 9, indep: 5, monty: 40, ruin: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 2.1 two children: P(both girls | at least one girl) and P(both girls | the elder is a girl) ----------
// each family [elder, younger], 1 = girl; the four equally likely
export const FAM = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const famWord = ([a, b]) => (a ? 'G' : 'B') + (b ? 'G' : 'B');
export const atLeastOne = ([a, b]) => a || b, elderGirl = ([a]) => a === 1, both = ([a, b]) => a && b;
export const P_GG_ONE = FAM.filter(both).length / FAM.filter(atLeastOne).length;     // 1/3
export const P_GG_ELDER = FAM.filter(both).length / FAM.filter(elderGirl).length;    // 1/2
export const KIDS = { n: 120, each: 0.3, seed: 2101 };
const rk = rng(KIDS.seed);
export const FAMS = Array.from({ length: KIDS.n }, () => Math.floor(rk() * 4));       // index into FAM
export const kidsN = c => Math.min(KIDS.n, Math.floor(c / KIDS.each) % (KIDS.n + 12) + 1);
// the running share of GG among families that meet a condition, after the first n
export const share = (n, cond) => { const m = FAMS.slice(0, n).map(i => FAM[i]).filter(cond); return m.length ? [m.filter(both).length, m.length] : [0, 0]; };

// ---------- 2.2 and 2.3 the law of total probability, and Bayes: the weather and being late ----------
export const WX = { names: ['clear', 'rain', 'snow'], p: [0.6, 0.3, 0.1], late: [0.05, 0.25, 0.5] };
export const JOINT = WX.p.map((p, i) => p * WX.late[i]);              // P(late ∩ weather)
export const P_LATE = sum(JOINT);                                     // 0.155
export const POST = JOINT.map(j => j / P_LATE);                       // P(weather | late)
export const DAYS = { n: 500, run: 12, rest: 3, seed: 2201 };
const rd = rng(DAYS.seed);
// each day: [u, v] uniform in the unit square; its weather is the strip u falls in, late if v < P(late | weather)
export const DAY = Array.from({ length: DAYS.n }, () => [rd(), rd()]);
export const stripOf = u => u < WX.p[0] ? 0 : u < WX.p[0] + WX.p[1] ? 1 : 2;
export const isLate = ([u, v]) => v < WX.late[stripOf(u)];
export const daysN = c => Math.floor(DAYS.n * loop(c, DAYS.run, DAYS.rest));
export const lateSoFar = n => DAY.slice(0, n).filter(isLate).length;
export const snowLateSoFar = n => DAY.slice(0, n).filter(d => isLate(d) && stripOf(d[0]) === 2).length;

// ---------- 2.3 Bayes' rule: a screening test, 2000 people ----------
export const TEST = { prev: 0.01, sens: 0.95, spec: 0.95, people: 2000, cols: 50 };
export const SICK = Math.round(TEST.people * TEST.prev);                        // 20
export const TP = Math.round(SICK * TEST.sens), FN = SICK - TP;                 // 19, 1
export const FP = Math.round((TEST.people - SICK) * (1 - TEST.spec)), TN = TEST.people - SICK - FP;   // 99, 1881
export const P_POS = TEST.prev * TEST.sens + (1 - TEST.prev) * (1 - TEST.spec);
export const PPV = TEST.prev * TEST.sens / P_POS;                               // 0.161
export const LR = TEST.sens / (1 - TEST.spec);                                  // likelihood ratio of a positive, 19
export const PRIOR_ODDS = TEST.prev / (1 - TEST.prev), POST_ODDS = PRIOR_ODDS * LR;
export const PPV2 = (POST_ODDS * LR) / (1 + POST_ODDS * LR);                    // after a second, independent positive
// who is where in the grid: a seeded shuffle of the 2000 people's kinds (0 TP, 1 FN, 2 FP, 3 TN)
const rs = rng(2301);
export const KIND = (() => { const a = [...Array(TP).fill(0), ...Array(FN).fill(1), ...Array(FP).fill(2), ...Array(TN).fill(3)];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rs() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const SCREEN = { run: 10, rest: 3 };
export const screenU = c => loop(c, SCREEN.run, SCREEN.rest);    // 0 → 1: the positives step forward, then the rest fade

// ---------- 2.4 independence: two fair tosses; A first heads, B second heads, C the two agree ----------
export const TWO = [[1, 1], [1, 0], [0, 1], [0, 0]];   // 1 = heads
export const EV = { A: ([a]) => a === 1, B: ([, b]) => b === 1, C: ([a, b]) => a === b };
export const pOf = test => TWO.filter(test).length / 4;
export const P_ABC = pOf(o => EV.A(o) && EV.B(o) && EV.C(o));
export const INDEP = { each: 2.2 };      // the lit event cycles A, B, C, all three
export const litEvent = c => Math.floor(c / INDEP.each) % 4;

// ---------- 2.5 the Monty Hall problem ----------
export const MONTY = { games: 90, each: 1.4, seed: 2501 };
const rm = rng(MONTY.seed);
// each game: where the car is, the contestant's first pick, the door the host opens (a goat, not the pick)
export const GAMES = Array.from({ length: MONTY.games }, () => {
  const car = Math.floor(rm() * 3), pick = Math.floor(rm() * 3);
  const can = [0, 1, 2].filter(d => d !== car && d !== pick), open = can[Math.floor(rm() * can.length)];
  const other = [0, 1, 2].find(d => d !== pick && d !== open);
  return { car, pick, open, other, stayWins: pick === car, switchWins: other === car };
});
export const gameIdx = c => Math.floor(c / MONTY.each) % MONTY.games;
export const gamePhase = c => (c % MONTY.each) / MONTY.each;   // pick, then open, then reveal
export const winsSoFar = (k, key) => GAMES.slice(0, k + 1).filter(g => g[key]).length;
export const P_SWITCH = 2 / 3, P_STAY = 1 / 3;

// ---------- 2.6 first-step analysis: the gambler's ruin ----------
export const RUIN = { i: 10, N: 20, p: 18 / 38, paths: 5, steps: 400, run: 12, rest: 3, seed: 2601 };
// P(reach N before 0 starting from i), winning each $1 bet with probability p
export const reach = (i, N, p) => { if (Math.abs(p - 0.5) < 1e-12) return i / N; const r = (1 - p) / p; return (1 - r ** i) / (1 - r ** N); };
export const P_FAIR = reach(RUIN.i, RUIN.N, 0.5), P_RED = reach(RUIN.i, RUIN.N, RUIN.p);
export const DUR_FAIR = RUIN.i * (RUIN.N - RUIN.i);     // expected number of bets in a fair game
const rr = rng(RUIN.seed);
// a few walks, each stopped where it is absorbed (at 0 or N)
export const WALKS = Array.from({ length: RUIN.paths }, () => { const w = [RUIN.i]; while (w.length <= RUIN.steps && w.at(-1) > 0 && w.at(-1) < RUIN.N) w.push(w.at(-1) + (rr() < RUIN.p ? 1 : -1)); return w; });
export const ruinT = c => RUIN.steps * loop(c, RUIN.run, RUIN.rest);
