// Chapter 11: defense against disease, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "प्रतिरक्षी प्रतिजनों से जुड़ते हुए";
      case 'path': return `एक जीवाणु → ${M.FISSION.hours} h में 2^${M.FISSION_N}`;
      case 'barrier': return "पक्ष्माभ बलगम को गले की ओर बुहारते हैं";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "सहज: फ़ैगोसाइट   अनुकूली: लिम्फोसाइट";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} भारी + ${M.AB.light} हल्की शृंखलाएँ   ${M.AB.sites} बंधन स्थल`;
      case 'clone': { const g = M.cloneGen(c); return `विभाजन ${g}   कोशिकाएँ ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `दिन ${f(d, 0)}   प्रतिरक्षी ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `वर्ष ${f(y, 1)}   सहायक T कोशिकाएँ ${Math.round(M.cd4(y))} प्रति mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% को टीका लगा: ${M.infectedBy(T, M.townStep(c))} संक्रमित`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `दिन ${f(d, 0)}   नए मामले ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
