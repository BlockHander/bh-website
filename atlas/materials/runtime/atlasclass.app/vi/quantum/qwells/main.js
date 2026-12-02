// Chapter 3 of quantum mechanics: bound states, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the standing waves near full swing, eight terms in the sum, the ladder part way up
  state: (clock, reduced) => ({ c: reduced ? 9.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'well': return `E₁ ${M.E[0].toFixed(3)} eV   (L = ${M.L} nm)
Eₙ = n²E₁`;
      case 'expand': { const N = M.expandN(c); return `số hạng ${N}
Σ|cₙ|² ${M.HALF_SUM(N).toFixed(3)}`; }
      case 'finite': return `V₀ ${M.FW.V0.toFixed(2)} eV   z₀ ${M.FIN.z0.toFixed(3)}
${M.FIN_N} trạng thái liên kết`;
      case 'osc': { const l = M.ladderAt(c); return `|${Math.round(l.n)}⟩   E = ${M.hoE(Math.round(l.n))} ħω
CO: ħω ${M.CO_HW.toFixed(3)} eV`; }
      default: return '';
    }
  },
});
