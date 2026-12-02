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
      case 'plant': return `केंद्रीय रिक्तिका: इस कोशिका का ${Math.round(M.VAC_SHARE * 100)}%`;
      case 'size': { const s = M.sizeS(c); return `भुजा ${f(s)} µm   SA ${f(M.sa(s), 1)} µm²   V ${f(M.vol(s), 1)} µm³
SA:V ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `घोल ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
जंतु कोशिका ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
जल की गति ${Math.abs(d) < 0.05 ? "अंदर और बाहर बराबर" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `चैनल से K⁺: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ बाहर ${M.PUMP.na * n}   K⁺ भीतर ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `लाइसोसोम pH ${M.LYSO.pH}   कोशिकाद्रव्य pH ${M.LYSO.cyto}
आंतरिक झिल्ली बाहरी की ${f(M.FOLD_GAIN, 1)} × `;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
