// Lists, tuples and strings: every program the pages quote comes from programs.js, run in real Python (traces.js). The
// slicing figure computes its windows here, with Python's rules; problems/pylists.check.mjs holds them against Python.
// Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { frac, ss, loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const MEM = ['alias', 'methods', 'maxloop', 'tuples', 'strmeth', 'comp', 'grid'];
export const RUN = { ...Object.fromEntries(MEM.map(k => [k, runFor(T[k], 1.4)])), slices: 30 };
export const STILL = { ...Object.fromEntries(MEM.map(k => [k, RUN[k] * 0.84])), slices: 7.5 };
export const U = loopU(RUN, STILL);

// ---------- 4.1 slicing: s[start:stop:step], Python's rules for defaults and negative numbers ----------
export const NUMS = JSON.parse(T.slices.code[0].split('= ')[1]);
// the indices a slice takes, in order (as Python's slice.indices does)
export function sliceIdx(n, a, b, c = 1) {
  const norm = (v, lo, hi) => v < 0 ? Math.max(v + n, lo) : Math.min(v, hi);
  const start = a ?? (c > 0 ? 0 : n - 1), stop = b ?? (c > 0 ? n : -n - 1);
  const s = c > 0 ? norm(start, 0, n) : norm(start, -1, n - 1), e = c > 0 ? norm(stop, 0, n) : (b === undefined ? -1 : norm(stop, -1, n - 1));
  const out = []; for (let i = s; c > 0 ? i < e : i > e; i += c) out.push(i); return out;
}
// each slice the program prints: its text, its parts, and the indices it takes
export const SLICES = T.slices.code.slice(1).map(l => {
  const text = l.match(/print\((.*)\)/)[1], parts = text.match(/\[(.*)\]/)[1].split(':').map(p => p === '' ? undefined : Number(p));
  const [a, b, c] = parts, idx = sliceIdx(NUMS.length, a, b, c ?? 1);
  return { text, a, b, c: c ?? 1, idx, vals: idx.map(i => NUMS[i]) };
});
// the loop: one slice per sixth; its window opens, the values it takes lift out in order
export function sliceAt(u) { const t = u * SLICES.length, i = Math.min(SLICES.length - 1, Math.floor(t)), v = frac(t); return { i, S: SLICES[i], take: ss(0.12, 0.6, v) * SLICES[i].idx.length, on: ss(0.04, 0.12, v) - ss(0.9, 0.98, v) }; }
