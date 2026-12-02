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
      case 'open': return "原始細胞生長並分裂";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} 十億年前 = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `第 ${f(M.muDay(c), 1)} 天,共 ${M.MU.days} 天`;
      case 'rna': return `已複製 ${M.copied(c)} / ${M.RNA.seq.length} 個核苷酸`;
      case 'proto': return "脂肪酸組裝成膜";
      case 'luca': return "LUCA → 細菌、古菌、真核生物";
      case 'strom': return `每年約 ${M.STROM.mm} mm`;
      case 'vstruct': return "衣殼、基因體，有時還有套膜";
      case 'vdiv': return "螺旋形 · 二十面體 · 頭尾型";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "逃逸 · 簡化 · 病毒優先";
      case 'drift': { const g = M.driftGen(c); return `第 ${f(g, 1)} 代   新變異株 ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
