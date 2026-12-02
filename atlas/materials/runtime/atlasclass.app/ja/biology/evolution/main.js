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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `世代 ${g}   黒色 ${n} / ${M.MOTH.n}
黒色の割合 ${f2(n / M.MOTH.n)}   期待値 ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `世代 ${M.selGen(c)}
平均のずれ ${f2(M.SEL.shift * u)} SD   ばらつき ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `世代 ${k}   平均 ${M.ART_MEAN[k].toFixed(1)} cm
選抜基準 ≥ ${M.artCut(k).toFixed(1)} cm   親の平均 ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `世代 ${g}
N = ${M.DRIFT.small}：${M.DRIFT.lines} 中 ${M.nFixed(M.DRIFT_SMALL, g)} が固定または消失   N = ${M.DRIFT.large}：p のばらつき ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}：${(L.u < 0.5 ? L.from : L.to).use}
同じ骨、同じ順序`; }
      case 'dish': { const k = at(M.drugAt, c); return `回 ${k}   耐性 ${M.BUGS[k].n} / ${M.DRUG.n}
期待値 ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
障壁 ${pc(S.wall)}   分岐 ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `胴枯れ病 ${pc(M.clamp01(B.front))} に拡大
耐性：クローン畑 0、多様な畑 ${M.PLOT_N} 中 ${M.RESIST_N}`; }
    }
    return '';
  },
});
