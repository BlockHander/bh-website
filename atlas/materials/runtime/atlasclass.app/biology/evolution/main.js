// Chapter 7: natural selection, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f2 = x => x.toFixed(2), pc = x => `${Math.round(x * 100)}%`;
const at = (run, c) => { const { k, u, held } = run(c); return held || u >= 0.72 ? k + 1 : k; };

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 15.8 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `generation ${g}   dark ${n} of ${M.MOTH.n}\nfraction dark ${f2(n / M.MOTH.n)}   expected ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `generation ${M.selGen(c)}\nmean shift ${f2(M.SEL.shift * u)} SD   spread ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `generation ${k}   mean ${M.ART_MEAN[k].toFixed(1)} cm\nkeep ≥ ${M.artCut(k).toFixed(1)} cm   parents’ mean ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `generation ${g}\nN = ${M.DRIFT.small}: ${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines} fixed or lost   N = ${M.DRIFT.large}: p spread ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}\np² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}\nsame bones, same order`; }
      case 'dish': { const k = at(M.drugAt, c); return `round ${k}   resistant ${M.BUGS[k].n} of ${M.DRUG.n}\nexpected ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}\nbarrier ${pc(S.wall)}   divergence ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `blight ${pc(M.clamp01(B.front))} across\nresistant: clone field 0, varied field ${M.RESIST_N} of ${M.PLOT_N}`; }
    }
    return '';
  },
});
