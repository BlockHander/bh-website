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
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `时隙 ${n}:验证者 ${M.PICKS[n - 1] + 1}
验证者 6:${M.countTo(n)[5]}/${n}`; }
      case 'bft': return `n = ${M.BFT_N},f = ${M.BFT_F}
法定人数 ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `${M.QN} 中的 ${M.QQ} 个组成法定人数
重叠 ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}:${M.PHASES[p][1]} 条消息
轮次:${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `时隙 ${k} · 周期 ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)} 分钟`; }
      case 'slash': return `${M.SN} 中有 ${M.SBOTH.length} 个签了两者
罚款增长 ×${M.MULT}`;
      case 'merge': return `${M.MERGE}
能耗 −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
