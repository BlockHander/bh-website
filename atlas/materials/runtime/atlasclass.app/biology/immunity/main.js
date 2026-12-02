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
      case 'open': return 'antibodies binding antigens';
      case 'path': return `one bacterium → 2^${M.FISSION_N} in ${M.FISSION.hours} h`;
      case 'barrier': return 'cilia sweep mucus toward the throat';
      case 'clot': return M.clotStep(c);
      case 'wbc': return 'innate: phagocytes   adaptive: lymphocytes';
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} heavy + ${M.AB.light} light chains   ${M.AB.sites} binding sites`;
      case 'clone': { const g = M.cloneGen(c); return `divisions ${g}   cells ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `day ${f(d, 0)}   antibody ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `year ${f(y, 1)}   helper T cells ${Math.round(M.cd4(y))} per mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% vaccinated: ${M.infectedBy(T, M.townStep(c))} infected`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `day ${f(d, 0)}   new cases ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
