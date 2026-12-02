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
      case 'plant': return `中央液胞：この細胞の ${Math.round(M.VAC_SHARE * 100)}%`;
      case 'size': { const s = M.sizeS(c); return `一辺 ${f(s)} µm   表面積 ${f(M.sa(s), 1)} µm²   体積 ${f(M.vol(s), 1)} µm³
表面積÷体積 ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `外液 ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
動物細胞 ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
水の移動：${Math.abs(d) < 0.05 ? "出入りが等しい" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `チャネルを通る K⁺：${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ 外へ ${M.PUMP.na * n}   K⁺ 内へ ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `リソソームの pH ${M.LYSO.pH}   細胞質基質の pH ${M.LYSO.cyto}
内膜は外膜の ${f(M.FOLD_GAIN, 1)} 倍`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
