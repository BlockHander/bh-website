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
      case 'recv': { const t = M.local(s, M.RECV); return `膜受体 ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
类固醇 ${t < 2.6 ? "穿过细胞膜" : t < 5.2 ? "与受体结合" : t < 7.3 ? "在 DNA 处:基因开启" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP 为峰值的 ${Math.round(100 * M.campOn(t))}%
已激活  ${n[0]} → ${n[1]} → ${n[2]} 种激酶 → ${n[3]} 个酶`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `配体 ${on(M.ligandIn(t))}
信号中继:正常 ${on(M.ligandIn(t))} · 被阻断 · 持续激活`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   血糖 ${Math.round(M.glucose(t))} mg/dL
胰岛素 ${Math.round(M.insulin(t))} µU/mL   无胰岛素时 ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `第 ${M.pulseNo(t)} 次收缩,共 ${M.POS.n} 次
强度为第一次的 ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} 倍` : "分娩:拉伸结束,正反馈环停止"; }
      case 'cycle': { const h = M.cycleH(s); return `第 ${f(h % M.CYCLE_H)} 小时,共 ${M.CYCLE_H} 小时   时期 ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
细胞 ${c.cells}   染色体 ${c.chromosomes}   染色单体 ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `第 ${f(h % M.CYCLE_H)} 小时   时期 ${M.PHASES[M.phaseAt(h)].plain}
周期蛋白 ${f(M.cyclin(h), 2)}   MPF 活性 ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `肿瘤中的细胞 ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
