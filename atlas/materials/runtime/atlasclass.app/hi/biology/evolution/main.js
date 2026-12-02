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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `पीढ़ी ${g}   गहरे ${n} में से ${M.MOTH.n}
गहरे का अंश ${f2(n / M.MOTH.n)}   अपेक्षित ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `पीढ़ी ${M.selGen(c)}
माध्य विस्थापन ${f2(M.SEL.shift * u)} SD   प्रसार ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `पीढ़ी ${k}   माध्य ${M.ART_MEAN[k].toFixed(1)} cm
रखें ≥ ${M.artCut(k).toFixed(1)} cm   जनकों का माध्य ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `पीढ़ी ${g}
N = ${M.DRIFT.small}: ${M.DRIFT.lines} में से ${M.nFixed(M.DRIFT_SMALL, g)} स्थिर या लुप्त   N = ${M.DRIFT.large}: p का प्रसार ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
वही अस्थियाँ, वही क्रम`; }
      case 'dish': { const k = at(M.drugAt, c); return `चरण ${k}   प्रतिरोधी ${M.DRUG.n} में से ${M.BUGS[k].n}
अपेक्षित ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
अवरोध ${pc(S.wall)}   अपसरण ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `झुलसा ${pc(M.clamp01(B.front))} में फैला
प्रतिरोधी: क्लोन खेत 0, विविध खेत ${M.PLOT_N} में से ${M.RESIST_N}`; }
    }
    return '';
  },
});
