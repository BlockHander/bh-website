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
      case 'open': return "tinh trùng bơi đến một tế bào trứng";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `tinh hoàn ${M.SCROTUM.testes} °C   cơ thể ${M.SCROTUM.body} °C`;
      case 'female': return "buồng trứng → vòi trứng → tử cung";
      case 'gametes': return `trứng ${M.EGG.d} µm   tinh trùng dài ${M.SPERM.length} µm`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `ngày ${f(d, 0)}   ${h}: phản hồi ${k}`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `tuần ${f(w, 0)}   hCG ${f(M.hcg(w))}   progesterone ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `lần ${k + 1}   cơn co ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
