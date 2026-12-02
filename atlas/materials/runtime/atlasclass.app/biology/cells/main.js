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
      case 'plant': return `central vacuole: ${Math.round(M.VAC_SHARE * 100)}% of this cell`;
      case 'size': { const s = M.sizeS(c); return `side ${f(s)} µm   SA ${f(M.sa(s), 1)} µm²   V ${f(M.vol(s), 1)} µm³\nSA:V ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `bath ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar\nanimal cell ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar\nwater moves ${Math.abs(d) < 0.05 ? 'in and out equally' : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `K⁺ through the channel: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}\nNa⁺ out ${M.PUMP.na * n}   K⁺ in ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `lysosome pH ${M.LYSO.pH}   cytosol pH ${M.LYSO.cyto}\ninner membrane ${f(M.FOLD_GAIN, 1)} × the outer`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
