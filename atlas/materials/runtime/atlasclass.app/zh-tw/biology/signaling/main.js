// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `膜受體 ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
類固醇 ${t < 2.6 ? "穿過細胞膜" : t < 5.2 ? "已與受體結合" : t < 7.3 ? "在 DNA 上:基因開啟" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP ${Math.round(100 * M.campOn(t))}%(相對於峰值)
活化  ${n[0]} → ${n[1]} → ${n[2]} 種激酶 → ${n[3]} 個酵素`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `配體 ${on(M.ligandIn(t))}
傳遞:正常 ${on(M.ligandIn(t))} · 已阻斷 · 持續活化`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   血糖 ${Math.round(M.glucose(t))} mg/dL
胰島素 ${Math.round(M.insulin(t))} µU/mL   無胰島素時 ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `第 ${M.pulseNo(t)} 次收縮,共 ${M.POS.n} 次
強度為第一次的 ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} 倍` : "分娩:拉伸結束,迴圈停止"; }
      case 'cycle': { const h = M.cycleH(s); return `第 ${f(h % M.CYCLE_H)} 小時,共 ${M.CYCLE_H} 小時   時期 ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
細胞 ${c.cells}   染色體 ${c.chromosomes}   染色分體 ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `第 ${f(h % M.CYCLE_H)} 小時   時期 ${M.PHASES[M.phaseAt(h)].plain}
週期蛋白 ${f(M.cyclin(h), 2)}   MPF 活性 ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `腫瘤中的細胞數 ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
