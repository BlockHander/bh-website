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
      case 'plant': return `không bào trung tâm: ${Math.round(M.VAC_SHARE * 100)}% của tế bào này`;
      case 'size': { const s = M.sizeS(c); return `cạnh ${f(s)} µm   S ${f(M.sa(s), 1)} µm²   V ${f(M.vol(s), 1)} µm³
S:V ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `dung dịch ngoài ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
tế bào động vật ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
nước di chuyển ${Math.abs(d) < 0.05 ? "vào và ra như nhau" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `K⁺ qua kênh: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ ra ${M.PUMP.na * n}   K⁺ vào ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `pH lysosome ${M.LYSO.pH}   pH tế bào chất ${M.LYSO.cyto}
màng trong gấp ${f(M.FOLD_GAIN, 1)} × màng ngoài`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
