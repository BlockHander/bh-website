// Decisions and loops: every program the pages quote comes from programs.js, run in real Python (traces.js). The two
// figures that aren't a replay (the if/elif ladder, and range's hops) compute what they draw here, and
// problems/pyflow.check.mjs holds each against Python's own answer. Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { frac, ss, loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const RUN = { digits: runFor(T.digits), bools: runFor(T.bools, 1.6), ladder: 24, doubling: runFor(T.doubling), ranges: 24, accum: runFor(T.accum), nested: runFor(T.nested), jump: runFor(T.jump) };
export const STILL = { digits: RUN.digits * 0.84, bools: RUN.bools * 0.84, ladder: 9.2, doubling: RUN.doubling * 0.84, ranges: 14.2, accum: RUN.accum * 0.84, nested: RUN.nested * 0.84, jump: RUN.jump * 0.84 };
export const U = loopU(RUN, STILL);

// ---------- 2.2 the if / elif / else ladder: each score falls to the first condition it meets ----------
export const CUTS = [[90, 'A'], [80, 'B'], [70, 'C']], OTHER = 'F';
export const SCORES = [95, 83, 74, 61];
export const gradeOf = s => (CUTS.find(([c]) => s >= c) ?? [, OTHER])[1];
export const rungOf = s => { const i = CUTS.findIndex(([c]) => s >= c); return i < 0 ? CUTS.length : i; };   // the rung it stops at (CUTS.length: else)
// the loop: one score per quarter; the token drops rung by rung, tested at each, then goes right into its grade
export function ladderAt(u) {
  const i = Math.min(SCORES.length - 1, Math.floor(u * SCORES.length)), v = frac(u * SCORES.length), s = SCORES[i], r = rungOf(s);
  const t = ss(0.05, 0.62, v) * (r + 0.999);       // rungs passed so far (fractional while falling between them)
  return { i, s, r, g: gradeOf(s), drop: Math.min(t, r), out: ss(0.66, 0.8, v), show: 1 - ss(0.93, 0.99, v) };
}

// ---------- 2.4 range: from start, in steps of step, stopping before stop ----------
export const rangeList = (a, b, c = 1) => { if (b === undefined) [a, b] = [0, a]; const out = []; for (let x = a; c > 0 ? x < b : x > b; x += c) out.push(x); return out; };
export const RANGES = [[5], [2, 6], [2, 11, 3], [10, 0, -3]].map(args => {
  const [a, b, c = 1] = args.length === 1 ? [0, args[0]] : args;
  return { args, start: a, stop: b, step: c, vals: rangeList(...args), call: `range(${args.join(', ')})` };
});
export function rangeAt(u) {
  const i = Math.min(RANGES.length - 1, Math.floor(u * RANGES.length)), v = frac(u * RANGES.length), R = RANGES[i];
  return { i, R, hops: ss(0.08, 0.7, v) * R.vals.length, stop: ss(0.72, 0.8, v), show: 1 - ss(0.93, 0.99, v) };
}
