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
      case 'open': return "sperma berenang menuju sel telur";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `testis ${M.SCROTUM.testes} °C   tubuh ${M.SCROTUM.body} °C`;
      case 'female': return "ovarium → oviduk → uterus";
      case 'gametes': return `sel telur ${M.EGG.d} µm   sperma sepanjang ${M.SPERM.length} µm`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `hari ${f(d, 0)}   ${h}: umpan balik ${k}`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `minggu ${f(w, 0)}   hCG ${f(M.hcg(w))}   progesteron ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `putaran ${k + 1}   kontraksi ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
