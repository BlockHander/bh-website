// Chapter 9: origins of cells and viruses (HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "原始细胞生长并分裂";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} 十亿年前 = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `第 ${f(M.muDay(c), 1)} 天,共 ${M.MU.days} 天`;
      case 'rna': return `已复制 ${M.copied(c)} / ${M.RNA.seq.length} 个核苷酸`;
      case 'proto': return "脂肪酸组装成膜";
      case 'luca': return "LUCA → 细菌、古菌、真核生物";
      case 'strom': return `每年约 ${M.STROM.mm} mm`;
      case 'vstruct': return "衣壳、基因组，有时还有包膜";
      case 'vdiv': return "螺旋形 · 二十面体 · 头尾型";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "逃逸 · 简化 · 病毒优先";
      case 'drift': { const g = M.driftGen(c); return `第 ${f(g, 1)} 代   新变异株 ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
