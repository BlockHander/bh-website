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
      case 'moths': { const g = at(M.mothAt, c), n = M.MOTHS[g].n; return `thế hệ ${g}   sẫm màu ${n} trên ${M.MOTH.n}
tỉ lệ sẫm màu ${f2(n / M.MOTH.n)}   kì vọng ${f2(M.MOTH_F[g])}`; }
      case 'sel': { const u = M.selU(c); return `thế hệ ${M.selGen(c)}
độ lệch trung bình ${f2(M.SEL.shift * u)} SD   độ phân tán ${f2(1 - (1 - M.SEL.narrow) * u)}×`; }
      case 'art': { const k = at(M.artAt, c); return `thế hệ ${k}   trung bình ${M.ART_MEAN[k].toFixed(1)} cm
giữ lại ≥ ${M.artCut(k).toFixed(1)} cm   trung bình của bố mẹ ${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`; }
      case 'drift': { const g = Math.floor(M.driftGen(c)); return `thế hệ ${g}
N = ${M.DRIFT.small}: ${M.nFixed(M.DRIFT_SMALL, g)} trên ${M.DRIFT.lines} cố định hoặc mất đi   N = ${M.DRIFT.large}: độ phân tán của p ${f2(M.spread(M.DRIFT_LARGE, g))}`; }
      case 'hw': { const G = M.hw(M.hwP(c)); return `p ${f2(G.p)}   q ${f2(G.q)}
p² ${f2(G.AA)}   2pq ${f2(G.Aa)}   q² ${f2(G.aa)}`; }
      case 'limb': { const L = M.limbAt(c); return `${L.name}: ${(L.u < 0.5 ? L.from : L.to).use}
các xương giống nhau, cùng thứ tự`; }
      case 'dish': { const k = at(M.drugAt, c); return `vòng ${k}   kháng thuốc ${M.BUGS[k].n} trên ${M.DRUG.n}
kì vọng ${pc(M.DRUG_F[k])}`; }
      case 'spec': { const S = M.specAt(c); return `${S.phase}
rào cản ${pc(S.wall)}   phân hóa ${pc(S.div)}`; }
      case 'blight': { const B = M.blightAt(c); return `bệnh úa lan ${pc(M.clamp01(B.front))}
kháng bệnh: ruộng nhân bản 0, ruộng đa dạng ${M.RESIST_N} trên ${M.PLOT_N}`; }
    }
    return '';
  },
});
