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
      case 'open': return "난자를 향해 헤엄치는 정자";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `고환 ${M.SCROTUM.testes} °C   몸 ${M.SCROTUM.body} °C`;
      case 'female': return "난소 → 수란관 → 자궁";
      case 'gametes': return `난자 ${M.EGG.d} µm   정자 길이 ${M.SPERM.length} µm`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `${f(d, 0)}일째   ${h}: ${k} 피드백`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `${f(w, 0)}주째   hCG ${f(M.hcg(w))}   프로게스테론 ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `${k + 1}회   수축 ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
