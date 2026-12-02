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
      case 'open': return "espermatozoides nadando hacia un óvulo";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `testículos ${M.SCROTUM.testes} °C   cuerpo ${M.SCROTUM.body} °C`;
      case 'female': return "ovario → oviducto → útero";
      case 'gametes': return `óvulo ${M.EGG.d} µm   espermatozoide ${M.SPERM.length} µm de largo`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `día ${f(d, 0)}   ${h}: retroalimentación ${k}`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `semana ${f(w, 0)}   hCG ${f(M.hcg(w))}   progesterona ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `ronda ${k + 1}   contracción ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
