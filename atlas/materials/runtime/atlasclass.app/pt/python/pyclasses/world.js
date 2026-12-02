// The figure: one scene per idea, spread along +x, each replaying a program as Python ran it (../py.js): its lines at
// the left with the line that ran lit red, the frames of the calls (a method's frame holds self, an arrow to the
// object it was called on), the objects at the right (a class, and the instances made from it, each with its own
// attributes) and the console below.
// Color code: red is what the line just changed; blue a frame's return value and what was just printed.
import * as THREE from 'three';
import { memory } from '../py.js';
import * as M from './model.js';

export const ST = Object.fromEntries(M.SCENES.map((k, i) => [k, i * 30]));
// long programs: the code takes the left column; frames and console stack under one another to its right
const TALL = { code: [-5.4, 4.4], frames: [-0.6, 4.2], heap: [2.6, 4.2], console: [-0.6, -1.6, 3.0, 1.4] };
const LAYOUT = { account: TALL, counter: TALL, point: TALL, dogs: TALL, raise: TALL, shapes: { ...TALL, frames: [-0.2, 4.2], heap: [3.0, 4.2], console: null } };

export function buildWorld(E) {
  const root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  for (const key of M.SCENES) memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5.2, 3.6], frames: [-0.7, 3.8], heap: [2.6, 3.8], console: [-5.2, -1.0, 4.4, 1.7], ...LAYOUT[key] });
  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
