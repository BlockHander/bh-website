// Chapter 5 of quantum mechanics: the formalism, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the state near (1, 2, 3)/√14, both books turned, the packet at one end of its swing
  state: (clock, reduced) => ({ c: reduced ? 9.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'vec': return `|ψ⟩ = (${M.vecAt(c).map(x => x.toFixed(2)).join(', ')})
Σ|cₙ|² = 1`;
      case 'herm': return "A = [2 1; 1 2]\nnilai eigen 3 dan 1";
      case 'measure': { const t = M.trialAt(c); return `percobaan ${t.n}   hasil 3: ${t.n1}
P(3) ${M.P1.toFixed(2)}   ⟨A⟩ ${M.MEAN_A.toFixed(1)}`; }
      case 'commute': return "RzRx ≠ RxRz\n[x̂, p̂] = iħ";
      case 'ehren': return `⟨x⟩ ${M.ehX(c).toFixed(2)}
d⟨x⟩/dt = ⟨p⟩/m`;
      default: return '';
    }
  },
});
