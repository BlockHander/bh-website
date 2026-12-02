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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `世代 ${g}   深色 ${n} / ${M.MOTH.n}
深色比例 ${f2(n / M.MOTH.n)}   預期 ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `世代 ${M.selGen(c)}
平均值位移 ${f2(M.SEL.shift * u)} 個標準差   分布寬度 ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `世代 ${k}   平均 ${M.ART_MEAN[k].toFixed(1)} cm
留種標準 ≥ ${M.artCut(k).toFixed(1)} cm   親代平均 ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `世代 ${g}
N = ${M.DRIFT.small}:${M.DRIFT.lines} 個中有 ${M.nFixed(M.DRIFT_SMALL, g)} 個固定或消失   N = ${M.DRIFT.large}:p 的離散程度 ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}:${(L.u < 0.5 ? L.from : L.to).use}
相同的骨骼,相同的順序`; }
      case 'dish': { const k = at(M.drugAt, c); return `第 ${k} 輪   具抗藥性 ${M.BUGS[k].n} / ${M.DRUG.n}
預期 ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
屏障 ${pc(S.wall)}   分歧程度 ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `枯萎病擴散 ${pc(M.clamp01(B.front))}
具抗性:無性系田 0,多樣田 ${M.PLOT_N} 中有 ${M.RESIST_N}`; }
    }
    return '';
  },
});
