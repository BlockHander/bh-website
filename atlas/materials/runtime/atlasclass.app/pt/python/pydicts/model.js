// Dictionaries, sets and files: every program the pages quote comes from programs.js, run in real Python (traces.js).
// The hashing figure is a simplified table worked out here; problems/pydicts.check.mjs holds its numbers against Python.
// Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { PROGRAMS } from './programs.js';
import { frac, ss, loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const MEM = ['count', 'ops', 'items', 'sets', 'keys', 'records', 'files'];
export const RUN = { ...Object.fromEntries(MEM.map(k => [k, runFor(T[k], 1.3)])), hash: 24 };
export const STILL = { ...Object.fromEntries(MEM.map(k => [k, RUN[k] * 0.84])), hash: 24 * 0.8 };
export const U = loopU(RUN, STILL);
// the file the files program reads, as its lines
export const FILE = PROGRAMS.files.files['scores.txt'].replace(/\n$/, '').split('\n');

// ---------- 5.1 hashing: a table of 8 slots; a key goes to hash(key) % 8, or on along to the next free slot ----------
// (a simplified picture: CPython's table probes a scrambled sequence of slots, not the next one). For an int, hash(n) is n.
export const SLOTS = 8;
// the keys and values the hashtab program puts in, read off its lines (colors[12] = "red"), and the key it looks up
const SETS = T.hashtab.code.map(l => l.match(/^colors\[(-?\d+)\] = (.*)$/)).filter(Boolean);
export const KEYS = SETS.map(m => Number(m[1]));
export const VALS = SETS.map(m => m[2]);
export const LOOK = Number(T.hashtab.code.at(-1).match(/\[(-?\d+)\]/)[1]);
// where each key lands, and the slots it tried first
export const PLACED = KEYS.reduce((acc, k) => {
  const taken = new Set(acc.map(p => p.slot)), home = ((k % SLOTS) + SLOTS) % SLOTS, tried = [];
  let s = home; while (taken.has(s)) { tried.push(s); s = (s + 1) % SLOTS; }
  return [...acc, { key: k, home, tried, slot: s }];
}, []);
// the loop: one key per quarter (it drops to its home slot, steps past taken ones, settles); then a lookup of the last
export function hashAt(u) {
  const t = u * (KEYS.length + 1), i = Math.min(KEYS.length, Math.floor(t)), v = frac(t);
  if (i === KEYS.length) return { i, look: true, v, P: PLACED.find(p => p.key === LOOK), drop: ss(0.05, 0.35, v), hop: ss(0.4, 0.75, v), done: KEYS.length };
  return { i, look: false, v, P: PLACED[i], drop: ss(0.05, 0.35, v), hop: ss(0.4, 0.75, v), done: i };
}
