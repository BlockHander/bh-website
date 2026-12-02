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
      case 'open': return "antibodi mengikat antigen";
      case 'path': return `satu bakteria → 2^${M.FISSION_N} dalam ${M.FISSION.hours} j`;
      case 'barrier': return "silia menyapu mukus ke arah kerongkong";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "semula jadi: fagosit   adaptif: limfosit";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} rantai berat + ${M.AB.light} rantai ringan   ${M.AB.sites} tapak pengikat`;
      case 'clone': { const g = M.cloneGen(c); return `pembahagian ${g}   sel ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `hari ${f(d, 0)}   antibodi ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `tahun ${f(y, 1)}   sel T pembantu ${Math.round(M.cd4(y))} per mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% divaksin: ${M.infectedBy(T, M.townStep(c))} dijangkiti`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `hari ${f(d, 0)}   kes baharu ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
