// Chapter 12: reproduction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "精子游向卵子";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `睪丸 ${M.SCROTUM.testes} °C   身體 ${M.SCROTUM.body} °C`;
      case 'female': return "卵巢 → 輸卵管 → 子宮";
      case 'gametes': return `卵子 ${M.EGG.d} µm   精子長 ${M.SPERM.length} µm`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `第 ${f(d, 0)} 天   ${h}：${k} 回饋`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `第 ${f(w, 0)} 週   hCG ${f(M.hcg(w))}   孕酮 ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `第 ${k + 1} 輪   收縮 ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
