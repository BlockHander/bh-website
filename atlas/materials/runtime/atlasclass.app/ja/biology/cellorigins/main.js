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
      case 'open': return "原始細胞が成長し、分裂する";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} 十億年前 = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `${M.MU.days}日のうち${f(M.muDay(c), 1)}日め`;
      case 'rna': return `${M.RNA.seq.length} 個のヌクレオチドのうち ${M.copied(c)} 個が複製された`;
      case 'proto': return "脂肪酸が集まって膜をつくる";
      case 'luca': return "LUCA → 細菌・古細菌・真核生物";
      case 'strom': return `1年に約 ${M.STROM.mm} mm`;
      case 'vstruct': return "カプシド、ゲノム、そして場合によってはエンベロープ";
      case 'vdiv': return "らせん状 · 正二十面体 · 頭部と尾部";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "脱出 · 縮退 · ウイルス先行";
      case 'drift': { const g = M.driftGen(c); return `世代 ${f(g, 1)}   新しい変異体 ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
