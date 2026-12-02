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
      case 'open': return "anticuerpos que se unen a antígenos";
      case 'path': return `una bacteria → 2^${M.FISSION_N} en ${M.FISSION.hours} h`;
      case 'barrier': return "los cilios barren el moco hacia la garganta";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "innata: fagocitos   adaptativa: linfocitos";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} cadenas pesadas + ${M.AB.light} cadenas ligeras   ${M.AB.sites} sitios de unión`;
      case 'clone': { const g = M.cloneGen(c); return `divisiones ${g}   células ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `día ${f(d, 0)}   anticuerpos ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `año ${f(y, 1)}   células T colaboradoras ${Math.round(M.cd4(y))} por mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)} % vacunados: ${M.infectedBy(T, M.townStep(c))} infectados`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `día ${f(d, 0)}   casos nuevos ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
