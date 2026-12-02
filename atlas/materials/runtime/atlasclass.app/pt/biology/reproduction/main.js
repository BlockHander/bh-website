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
      case 'open': return "espermatozoides nadando até um óvulo";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `testículos ${M.SCROTUM.testes} °C   corpo ${M.SCROTUM.body} °C`;
      case 'female': return "ovário → tuba uterina → útero";
      case 'gametes': return `óvulo ${M.EGG.d} µm   espermatozoide ${M.SPERM.length} µm de comprimento`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `dia ${f(d, 0)}   ${h}: retroalimentação ${k}`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `semana ${f(w, 0)}   hCG ${f(M.hcg(w))}   progesterona ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `rodada ${k + 1}   contração ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
