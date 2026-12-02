// Chapter 6 of Modern Physics: nuclei, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the sample half decayed, the decay products in flight, the fission fragments apart
  state: (clock, reduced) => ({ c: reduced ? 4.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'size': { const A = M.SZ.list[M.szIndex(c)]; return `A ${A}   R ${M.radius(A).toFixed(2)} fm
ρ ${(M.DENS / 1e17).toFixed(1)} × 10¹⁷ kg/m³`; }
      case 'binding': { const A = M.bcA(c); return `A ${A.toFixed(0)}
B/A ${M.semf(A).toFixed(2)} MeV`; }
      case 'decay': { const t = M.deT(c); return `t ${t.toFixed(2)} T½
N ${M.LIFE.filter(l => l > t).length} / ${M.DE.n}   (diharapkan ${(M.DE.n * 2 ** -t).toFixed(0)})`; }
      case 'modes': return `α: Q ${M.QA.toFixed(2)} MeV   β⁻: Q ${(M.QB * 1000).toFixed(0)} keV
γ: ${M.CO60[0]}, ${M.CO60[1]} MeV`;
      case 'fission': return M.fiU(c) < M.FI.fuse - 1.5 ? `²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n
Q ${M.QF.toFixed(0)} MeV` : `²H + ³H → ⁴He + n
Q ${M.QDT.toFixed(1)} MeV`;
      default: return '';
    }
  },
});
