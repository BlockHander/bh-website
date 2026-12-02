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
      case 'plant': return `중심 액포: 이 세포의 ${Math.round(M.VAC_SHARE * 100)}%`;
      case 'size': { const s = M.sizeS(c); return `한 변 ${f(s)} µm   표면적 ${f(M.sa(s), 1)} µm²   부피 ${f(M.vol(s), 1)} µm³
표면적 대 부피비 ${f(M.ratio(s))} µm⁻¹`; }
      case 'tonic': { const d = M.psiOut(c) - M.psiCell(c); return `용액 ${f(M.cOut(c))} M   Ψ ${f(M.psiOut(c))} bar
동물 세포 ${f(M.cIn(c))} M   Ψ ${f(M.psiCell(c))} bar
물의 이동 ${Math.abs(d) < 0.05 ? "들어가고 나가는 양이 같음" : d > 0 ? 'in' : 'out'}`; }
      case 'facil': return `채널을 통한 K⁺: ${M.kThrough(c)}`;
      case 'pump': { const n = M.pumpCycles(c); return `${M.pumpStep(c)}
Na⁺ 방출 ${M.PUMP.na * n}   K⁺ 유입 ${M.PUMP.k * n}   ATP ${n}`; }
      case 'comp': return `리소좀 pH ${M.LYSO.pH}   세포질 기질 pH ${M.LYSO.cyto}
내막은 외막의 ${f(M.FOLD_GAIN, 1)} 배`;
      case 'endo': return M.endoStep(c);
      default: return '';
    }
  },
});
