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
      case 'open': return "अंडाणु की ओर तैरते शुक्राणु";
      case 'modes': return M.modeStep(c);
      case 'meiosis': return M.meiStep(c);
      case 'male': return `वृषण ${M.SCROTUM.testes} °C   शरीर ${M.SCROTUM.body} °C`;
      case 'female': return "अंडाशय → अंडवाहिनी → गर्भाशय";
      case 'gametes': return `अंडा ${M.EGG.d} µm   शुक्राणु ${M.SPERM.length} µm लंबा`;
      case 'cycle': { const d = M.cycDay(c); return `day ${f(d, 0)}   ${M.phaseOf(d)}`; }
      case 'feedback': { const d = M.cycDay(c), [h, k] = M.feedbackOf(d); return `दिन ${f(d, 0)}   ${h}: ${k} पुनर्भरण`; }
      case 'fert': return M.fertStep(c);
      case 'ivf': { const [s, n] = M.IVF_STAGES[M.ivfStage(c)]; return `${s}: ${n}`; }
      case 'flower': return M.flowerStep(c);
      case 'seed': return M.seedStep(c);
      case 'preg': { const w = M.pregWeek(c); return `सप्ताह ${f(w, 0)}   hCG ${f(M.hcg(w))}   प्रोजेस्टेरोन ${f(M.progP(w))}`; }
      case 'birth': { const k = M.birthRound(c); return `चक्र ${k + 1}   संकुचन ×${f(M.strength(k))}`; }
      default: return '';
    }
  },
});
