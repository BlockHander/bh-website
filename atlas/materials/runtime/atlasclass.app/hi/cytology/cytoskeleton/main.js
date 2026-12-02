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
      case 'fil': return "एक्टिन 7 nm   मध्यवर्ती 10 nm\nसूक्ष्मनलिका 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
${f(M.C_TREAD)} µM पर ट्रेडमिलिंग`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `लंबाई ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "समाप्त; एक नई शुरू होती है"}`; }
      case 'kin': return `कदम ${M.kinStepAt(c) % 8 + 1}: 8 nm, 1 ATP
${M.KIN.speed} µm/s पर ${M.STEPS_S} कदम/s`;
      case 'cil': return `9 + 2 एक्सोनीम
${M.phase(c, M.CIL.run) < 0.4 ? "शक्ति-प्रहार" : "पुनर्प्राप्ति-प्रहार"}`;
    }
    return '';
  },
});
