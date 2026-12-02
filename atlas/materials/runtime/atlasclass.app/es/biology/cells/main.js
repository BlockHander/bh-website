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
      case 'plant': return `vacuola central: ${Math.round(M.VAC_SHARE * 100)}% de esta célula`;
      case 'size': { const s = M.sizeS(c); return `lado ${f(s)} µm   AS ${f(M.sa(s), 1)} µm²   V ${f(M.vol(s), 1)} µm³
AS:V ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `baño ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
célula animal ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
el agua se mueve ${Math.abs(d) < 0.05 ? "igual hacia dentro y hacia fuera" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `K⁺ a través del canal: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ hacia fuera ${M.PUMP.na * n}   K⁺ hacia dentro ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `pH del lisosoma ${M.LYSO.pH}   pH del citosol ${M.LYSO.cyto}
membrana interna ${f(M.FOLD_GAIN, 1)} × la externa`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
