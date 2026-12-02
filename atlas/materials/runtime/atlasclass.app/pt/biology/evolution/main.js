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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `geração ${g}   escuras ${n} de ${M.MOTH.n}
fração de escuras ${f2(n / M.MOTH.n)}   esperada ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `geração ${M.selGen(c)}
deslocamento da média ${f2(M.SEL.shift * u)} DP   dispersão ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `geração ${k}   média ${M.ART_MEAN[k].toFixed(1)} cm
manter ≥ ${M.artCut(k).toFixed(1)} cm   média dos pais ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `geração ${g}
N = ${M.DRIFT.small}: ${M.nFixed(M.DRIFT_SMALL, g)} de ${M.DRIFT.lines} fixados ou perdidos   N = ${M.DRIFT.large}: dispersão de p ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
os mesmos ossos, na mesma ordem`; }
      case 'dish': { const k = at(M.drugAt, c); return `rodada ${k}   resistentes ${M.BUGS[k].n} de ${M.DRUG.n}
esperado ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
barreira ${pc(S.wall)}   divergência ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `requeima ${pc(M.clamp01(B.front))} de lado a lado
resistentes: campo clonal 0, campo variado ${M.RESIST_N} de ${M.PLOT_N}`; }
    }
    return '';
  },
});
