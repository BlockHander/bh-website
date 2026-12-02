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
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `スロット ${n}:バリデータ ${M.PICKS[n - 1] + 1}
バリデータ 6:${n} 中 ${M.countTo(n)[5]}`; }
      case 'bft': return `n = ${M.BFT_N}、f = ${M.BFT_F}
クォーラム ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `${M.QN} のうち ${M.QQ} のクォーラム
重なり ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}:メッセージ ${M.PHASES[p][1]} 件
ラウンド:${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `スロット ${k} · エポック ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)} 分`; }
      case 'slash': return `${M.SN} 中 ${M.SBOTH.length} が両方に署名
ペナルティは ×${M.MULT} に増える`;
      case 'merge': return `${M.MERGE}
エネルギー −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
