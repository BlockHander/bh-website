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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `generación ${g}   oscuras ${n} de ${M.MOTH.n}
fracción oscura ${f2(n / M.MOTH.n)}   esperada ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `generación ${M.selGen(c)}
desplazamiento de la media ${f2(M.SEL.shift * u)} DE   dispersión ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `generación ${k}   media ${M.ART_MEAN[k].toFixed(1)} cm
se conservan ≥ ${M.artCut(k).toFixed(1)} cm   media de los progenitores ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `generación ${g}
N = ${M.DRIFT.small}: ${M.nFixed(M.DRIFT_SMALL, g)} de ${M.DRIFT.lines} fijadas o perdidas   N = ${M.DRIFT.large}: dispersión de p ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
los mismos huesos, el mismo orden`; }
      case 'dish': { const k = at(M.drugAt, c); return `ronda ${k}   resistentes ${M.BUGS[k].n} de ${M.DRUG.n}
esperadas ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
barrera ${pc(S.wall)}   divergencia ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `tizón ${pc(M.clamp01(B.front))} de lado a lado
resistentes: campo clonal 0, campo variado ${M.RESIST_N} de ${M.PLOT_N}`; }
    }
    return '';
  },
});
