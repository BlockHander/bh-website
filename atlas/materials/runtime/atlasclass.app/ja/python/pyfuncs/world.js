// The figure: one scene per idea, spread along +x, each replaying a program as Python ran it (../py.js): its lines at
// the left with the line that ran lit red, the frames of the calls in the middle (a new board for each call, stacked
// below its caller's, gone when it returns), the objects at the right and the console below.
// Color code: red is what the line just changed; blue a frame's return value and what was just printed.
import * as THREE from 'three';
import { memory } from '../py.js';
import * as M from './model.js';

export const ST = Object.fromEntries(M.SCENES.map((k, i) => [k, i * 30]));
// names that would only clutter a scene (the functions, where the page is about the calls, not the def)
const HIDE = { greet: ['greet'], ret: ['show', 'double'], scope: ['bump'], mutate: ['add_item', 'replace'], stack: ['square', 'sum_sq'], fact: ['fact'] };

export function buildWorld(E) {
  const root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  for (const key of M.SCENES) memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5.2, 3.6], frames: [-0.7, 3.8], heap: [2.6, 3.8], console: [-5.2, -1.0, 4.4, 1.7], hide: HIDE[key] ?? [] });
  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
