// Searching, sorting and efficiency. The search and sort figures replay what the programs printed when Python ran them
// (traces.js): each probe of the binary search, the list after each pass of a sort, each merge. The growth figure
// draws the step counts as functions of n. Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { frac, ss, loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

const ints = l => l.match(/-?\d+/g).map(Number);
const out = t => t.out.replace(/\n$/, '').split('\n');

// ---------- 7.1 binary search: the list, the target, and each probe's lo, mid and hi ----------
export const NUMS = ints(T.binary.code.find(l => l.startsWith('nums =')));
export const TARGET = ints(T.binary.code.at(-1))[0];
export const PROBES = out(T.binary).slice(0, -1).map(l => { const [lo, mid, hi] = ints(l); return { lo, mid, hi, v: NUMS[mid] }; });
export const FOUND = Number(out(T.binary).at(-1));

// ---------- 7.2–7.4 sorts: the list before, then after each pass (or merge, with the part it sorted) ----------
const start = t => ints(t.code.at(-1).match(/\[.*\]/)[0]);
const passes = t => out(t).map(l => ints(l.match(/\[.*\]/)[0]));
export const SORTS = {
  selection: [start(T.selection), ...passes(T.selection)].map((xs, k) => ({ xs, done: k ? [0, k] : null })),
  insertion: [start(T.insertion), ...passes(T.insertion)].map((xs, k) => ({ xs, done: k ? [0, k + 1] : null })),
  merge: [{ xs: ints(T.merge.code.find(l => l.startsWith('nums =')).match(/\[.*\]/)[0]), done: null },
    ...out(T.merge).map(l => { const [lo, hi] = ints(l); return { xs: ints(l.match(/\[.*\]/)[0]), done: [lo, hi] }; })],
};
export const SORTED = Object.keys(SORTS);

// ---------- 7.5 growth: worst-case steps for n items ----------
export const GROW = out(T.steps).map(l => { const [n, bin, pairs] = ints(l); return { n, lin: n, bin, pairs }; });
export const CURVES = [
  { key: 'logn', name: "log₂ n", f: n => Math.log2(n), pal: 'ink', what: "búsqueda binaria" },
  { key: 'n', name: 'n', f: n => n, pal: 'ink', what: "búsqueda lineal" },
  { key: 'nlogn', name: "n log₂ n", f: n => n * Math.log2(n), pal: 'blue', what: "por mezcla" },
  { key: 'n2', name: "n²", f: n => n * n, pal: 'red', what: "ordenamiento por selección e inserción" },
];

// ---------- clocks ----------
export const MEM = ['linear', 'pairs', 'practice'];
const PER = 2.2;
export const RUN = {
  ...Object.fromEntries(MEM.map(k => [k, runFor(T[k], 1.2)])),
  binary: (PROBES.length + 1.5) * 2.6,
  ...Object.fromEntries(SORTED.map(k => [k, (SORTS[k].length + 1) * PER])),
  grow: 16,
};
// reduced motion: the last probe, the sorted list, the end of the run, the dot near n = 8
// the linear search inside its first call, just as it finds the target (the step at its return line)
const hit = T.linear.steps.findIndex(s => s.line === 3);
export const STILL = { ...Object.fromEntries(Object.keys(RUN).map(k => [k, RUN[k] * 0.84])), grow: 16 * 0.62, linear: (0.05 + (hit + 0.7) / T.linear.steps.length * 0.81) * RUN.linear };
export const U = loopU(RUN, STILL);

// a run of states: k (the state shown, moving from k - 1 into it), p (how far the move has gone); a held beat at each end
export function seqAt(u, n) { const t = u * (n + 1) - 0.5, k = Math.max(0, Math.min(n - 1, Math.ceil(t))); return { k, p: k === 0 ? 1 : ss(0, 0.45, t - (k - 1)) }; }
export const binAt = u => { const t = u * (PROBES.length + 1.5) - 0.3, i = Math.max(0, Math.min(PROBES.length - 1, Math.floor(t))); return { i, P: PROBES[i], p: ss(0.1, 0.5, frac(t)), found: i === PROBES.length - 1 && t > PROBES.length - 0.6 }; };
// the dot on the growth graph: n sweeps 1 → 10 and back
export const growAt = u => ({ n: 1 + 9 * (u < 0.5 ? ss(0.05, 0.45, u) : 1 - ss(0.55, 0.95, u)) });
