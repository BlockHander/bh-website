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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `generasi ${g}   gelap ${n} dari ${M.MOTH.n}
proporsi gelap ${f2(n / M.MOTH.n)}   harapan ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `generasi ${M.selGen(c)}
pergeseran rata-rata ${f2(M.SEL.shift * u)} SD   sebaran ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `generasi ${k}   rata-rata ${M.ART_MEAN[k].toFixed(1)} cm
pertahankan ≥ ${M.artCut(k).toFixed(1)} cm   rata-rata induk ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `generasi ${g}
N = ${M.DRIFT.small}: ${M.nFixed(M.DRIFT_SMALL, g)} dari ${M.DRIFT.lines} tetap atau hilang   N = ${M.DRIFT.large}: sebaran p ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
tulang sama, urutan sama`; }
      case 'dish': { const k = at(M.drugAt, c); return `putaran ${k}   resisten ${M.BUGS[k].n} dari ${M.DRUG.n}
harapan ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
penghalang ${pc(S.wall)}   divergensi ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `hawar ${pc(M.clamp01(B.front))} merata
resisten: ladang klon 0, ladang bervariasi ${M.RESIST_N} dari ${M.PLOT_N}`; }
    }
    return '';
  },
});
