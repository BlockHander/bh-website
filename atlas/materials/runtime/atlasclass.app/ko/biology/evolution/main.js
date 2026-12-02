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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `세대 ${g}   어두운 나방 ${M.MOTH.n}마리 중 ${n}마리
어두운 나방의 비율 ${f2(n / M.MOTH.n)}   기댓값 ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `세대 ${M.selGen(c)}
평균 이동 ${f2(M.SEL.shift * u)} SD   분포 폭 ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `세대 ${k}   평균 ${M.ART_MEAN[k].toFixed(1)} cm
≥ ${M.artCut(k).toFixed(1)} cm만 선택   부모 평균 ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `세대 ${g}
N = ${M.DRIFT.small}: ${M.DRIFT.lines}개 중 ${M.nFixed(M.DRIFT_SMALL, g)}개가 고정 또는 소실   N = ${M.DRIFT.large}: p 분포 폭 ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
같은 뼈, 같은 배열`; }
      case 'dish': { const k = at(M.drugAt, c); return `회차 ${k}   내성 ${M.DRUG.n}개 중 ${M.BUGS[k].n}개
기댓값 ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
장벽 ${pc(S.wall)}   분기 정도 ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `잎마름병이 ${pc(M.clamp01(B.front))}만큼 퍼짐
내성: 클론 밭 0, 다양한 밭 ${M.PLOT_N} 중 ${M.RESIST_N}`; }
    }
    return '';
  },
});
