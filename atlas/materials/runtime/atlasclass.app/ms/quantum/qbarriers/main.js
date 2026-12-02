// Chapter 4 of quantum mechanics: scattering and tunneling, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the packet mid-flight, the barrier part way thick, the tip over an atom
  state: (clock, reduced) => ({ c: reduced ? 5.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'free': { const t = M.freeT(c); return `t ${t.toFixed(1)}   pusat ${M.freeCenter(t).toFixed(1)}
σ ${M.packetWidth(t, M.FREE.s).toFixed(2)}`; }
      case 'step': return `E = 2V₀: R ${M.SA.R.toFixed(3)}
E = V₀/2: R 1`;
      case 'barrier': { const S = M.barrier(M.barA(c)); return `a ${M.barA(c).toFixed(2)}   E = V₀/2
T ${S.T.toFixed(3)}   R ${S.R.toFixed(3)}`; }
      case 'stm': return `I ∝ e^(−2κd)
0.1 nm lebih dekat: × ${M.STM_GAIN.toFixed(1)}`;
      case 'alpha': return `Po-212 ${M.PO.E} MeV: ~0.3 μs
U-238 ${M.UR.E} MeV: 4.47 × 10⁹ tahun`;
      default: return '';
    }
  },
});
