// Chapter 5: the cytoskeleton, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the microtubule growing with its cap, kinesin mid-step
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'fil': return 'actin 7 nm   intermediate 10 nm\nmicrotubule 25 nm';
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM\ntreadmilling at ${f(M.C_TREAD)} µM`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `length ${f(M.lengthAt(u))} µm\n${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone; a new one starts'}`; }
      case 'kin': return `step ${M.kinStepAt(c) % 8 + 1}: 8 nm, 1 ATP\n${M.STEPS_S} steps/s at ${M.KIN.speed} µm/s`;
      case 'cil': return `9 + 2 axoneme\n${M.phase(c, M.CIL.run) < 0.4 ? 'power stroke' : 'recovery stroke'}`;
    }
    return '';
  },
});
