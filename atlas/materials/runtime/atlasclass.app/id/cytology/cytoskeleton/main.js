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
      case 'fil': return "aktin 7 nm   intermediat 10 nm\nmikrotubulus 25 nm";
      case 'tread': return `Cc⁺ ${f(M.CC_PLUS)} µM   Cc⁻ ${f(M.CC_MINUS)} µM
treadmilling pada ${f(M.C_TREAD)} µM`;
      case 'dyn': { const u = M.phase(c, M.DYN.run); return `panjang ${f(M.lengthAt(u))} µm
${M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : "hilang; yang baru dimulai"}`; }
      case 'kin': return `langkah ${M.kinStepAt(c) % 8 + 1}: 8 nm, 1 ATP
${M.STEPS_S} langkah/s pada ${M.KIN.speed} µm/s`;
      case 'cil': return `aksonema 9 + 2
${M.phase(c, M.CIL.run) < 0.4 ? "ayunan tenaga" : "ayunan pemulihan"}`;
    }
    return '';
  },
});
