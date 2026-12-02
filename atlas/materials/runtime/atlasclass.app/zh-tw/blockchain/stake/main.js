// Chapter 5: proof of stake and BFT, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `時槽 ${n}：驗證者 ${M.PICKS[n - 1] + 1}
驗證者 6：${n} 中的 ${M.countTo(n)[5]}`; }
      case 'bft': return `n = ${M.BFT_N}，f = ${M.BFT_F}
法定人數 ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `${M.QN} 中的 ${M.QQ} 的法定人數
重疊 ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}：${M.PHASES[p][1]} 則訊息
輪次：${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `時槽 ${k} · 時期 ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)} 分鐘`; }
      case 'slash': return `${M.SN} 中的 ${M.SBOTH.length} 兩者都簽署
罰款增加 ×${M.MULT}`;
      case 'merge': return `${M.MERGE}
能源 −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
