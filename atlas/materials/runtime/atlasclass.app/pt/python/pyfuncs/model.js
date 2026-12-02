// Functions: every program the pages quote comes from programs.js, run in real Python (traces.js); each scene replays
// one, frame by frame. Each scene reads one clock through U(s, key).
import { TRACES } from './traces.js';
import { loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const SCENES = ['area', 'greet', 'ret', 'scope', 'mutate', 'stack', 'fact', 'higher'];
export const RUN = Object.fromEntries(SCENES.map(k => [k, runFor(T[k], 1.3)]));
// the step of a trace at which the stack is deepest, and the moment of the loop well into that step
export const deepest = t => t.steps.reduce((b, s, i) => s.frames.length > t.steps[b].frames.length ? i : b, 0);
const into = (k, t) => (0.05 + (deepest(t) + 0.7) / t.steps.length * 0.81) * RUN[k];
// reduced motion: the deepest stack for the call-stack pages, the end of the run for the rest
export const STILL = Object.fromEntries(SCENES.map(k => [k, ['stack', 'fact', 'mutate'].includes(k) ? into(k, T[k]) : RUN[k] * 0.84]));
export const U = loopU(RUN, STILL);
