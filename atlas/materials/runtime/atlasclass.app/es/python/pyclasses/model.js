// Classes and exceptions: every program the pages quote comes from programs.js, run in real Python (traces.js); each
// scene replays one, frame by frame. Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const SCENES = ['account', 'counter', 'point', 'dogs', 'shapes', 'catch', 'raise', 'objects'];
export const RUN = Object.fromEntries(SCENES.map(k => [k, runFor(T[k], 1.3)]));
// the step of a trace at which the stack is deepest, and the moment of the loop well into that step
// (a class body runs in a frame of its own, named for the class; those are skipped)
const depth = s => /^[A-Z]/.test(s.frames.at(-1)?.fn ?? '') ? 0 : s.frames.length;
// the first step at the greatest depth (or the last, with last set)
export const deepest = (t, last) => t.steps.reduce((b, s, i) => depth(s) > depth(t.steps[b]) || (last && depth(s) === depth(t.steps[b])) ? i : b, 0);
const into = (k, t) => (0.05 + (deepest(t, k === 'counter') + 0.7) / t.steps.length * 0.81) * RUN[k];
// reduced motion: inside a method call for the method pages (counter: the second tick; shapes: super().__init__), the end of the run for the rest
export const STILL = Object.fromEntries(SCENES.map(k => [k, ['counter', 'shapes'].includes(k) ? into(k, T[k]) : RUN[k] * 0.84]));
export const U = loopU(RUN, STILL);
