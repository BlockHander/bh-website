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
      case 'open': return "anticorpos ligando-se a antígenos";
      case 'path': return `uma bactéria → 2^${M.FISSION_N} em ${M.FISSION.hours} h`;
      case 'barrier': return "os cílios empurram o muco em direção à garganta";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "inata: fagócitos   adaptativa: linfócitos";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} cadeias pesadas + ${M.AB.light} leves   ${M.AB.sites} sítios de ligação`;
      case 'clone': { const g = M.cloneGen(c); return `divisões ${g}   células ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `dia ${f(d, 0)}   anticorpo ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `ano ${f(y, 1)}   células T auxiliares ${Math.round(M.cd4(y))} por mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% vacinados: ${M.infectedBy(T, M.townStep(c))} infectados`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `dia ${f(d, 0)}   novos casos ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
