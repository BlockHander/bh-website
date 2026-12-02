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
      case 'plant': return `中央液泡:佔此細胞的 ${Math.round(M.VAC_SHARE * 100)}%`;
      case 'size': { const s = M.sizeS(c); return `邊長 ${f(s)} µm   表面積 ${f(M.sa(s), 1)} µm²   體積 ${f(M.vol(s), 1)} µm³
表面積與體積比 ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `外液 ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
動物細胞 ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
水的移動 ${Math.abs(d) < 0.05 ? "進出相等" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `K⁺ 通過通道:${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ 出 ${M.PUMP.na * n}   K⁺ 入 ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `溶酶體 pH ${M.LYSO.pH}   細胞質基質 pH ${M.LYSO.cyto}
內膜是外膜的 ${f(M.FOLD_GAIN, 1)} 倍`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
