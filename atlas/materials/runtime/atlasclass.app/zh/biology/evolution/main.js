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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `第 ${g} 代   深色 ${n} / ${M.MOTH.n}
深色比例 ${f2(n / M.MOTH.n)}   预期 ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `第 ${M.selGen(c)} 代
均值偏移 ${f2(M.SEL.shift * u)} 个标准差   离散度 ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `第 ${k} 代   均值 ${M.ART_MEAN[k].toFixed(1)} cm
保留 ≥ ${M.artCut(k).toFixed(1)} cm   亲本均值 ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `第 ${g} 代
N = ${M.DRIFT.small}:${M.DRIFT.lines} 个中有 ${M.nFixed(M.DRIFT_SMALL, g)} 个固定或丢失   N = ${M.DRIFT.large}:p 离散度 ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}:${(L.u < 0.5 ? L.from : L.to).use}
骨骼相同,排列顺序相同`; }
      case 'dish': { const k = at(M.drugAt, c); return `第 ${k} 轮   抗性 ${M.BUGS[k].n} / ${M.DRUG.n}
预期 ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
屏障 ${pc(S.wall)}   分化 ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `枯萎病波及 ${pc(M.clamp01(B.front))}
抗性:克隆田 0,多样田 ${M.PLOT_N} 中有 ${M.RESIST_N}`; }
    }
    return '';
  },
});
