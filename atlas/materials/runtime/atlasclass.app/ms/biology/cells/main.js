// Chapter 2: cell structure and function, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 3.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cell': return `vesicles: ${[0, 1, 2].map(k => M.ROUTE[M.vesStage(M.vesU(c, k))]).join(' · ')}`;
      case 'plant': return `vakuol pusat: ${Math.round(M.VAC_SHARE * 100)}% daripada sel ini`;
      case 'size': { const s = M.sizeS(c); return `sisi ${f(s)} µm   LP ${f(M.sa(s), 1)} µm²   I ${f(M.vol(s), 1)} µm³
LP:I ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `rendaman ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
sel haiwan ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
air bergerak ${Math.abs(d) < 0.05 ? "masuk dan keluar sama banyak" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `K⁺ melalui saluran: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ keluar ${M.PUMP.na * n}   K⁺ masuk ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `pH lisosom ${M.LYSO.pH}   pH sitosol ${M.LYSO.cyto}
membran dalam ${f(M.FOLD_GAIN, 1)} × membran luar`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
