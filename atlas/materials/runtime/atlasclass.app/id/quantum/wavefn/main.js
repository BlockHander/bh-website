// Chapter 2 of quantum mechanics: the wave function, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the shaded area a third of the box, the histogram well filled, the superposition mid-swing
  state: (clock, reduced) => ({ c: reduced ? 10.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plane': return `p = ħk   E = ħ²k²/2m
λ ${M.PW.lam} nm: E ${M.PW_E.toFixed(2)} eV`;
      case 'born': { const b = M.bornB(c); return `P(0 < x < ${b.toFixed(2)}L) = ${M.wellP(1, b, 1).toFixed(3)}
total = 1`; }
      case 'expect': { const n = M.expN(c); return `n ${n}   rata-rata ${n > 1 ? M.runMean(n).toFixed(3) : '—'}L
⟨x⟩ 0.500L   σx ${M.SIGMA.toFixed(3)}L`; }
      case 'slosh': return `⟨x⟩ ${M.xMean(M.sloshW(c)).toFixed(3)}L
periode ${M.PERIOD.toFixed(2)} fs (1 nm)`;
      default: return '';
    }
  },
});
