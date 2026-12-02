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
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `슬롯 ${n}: 검증자 ${M.PICKS[n - 1] + 1}
검증자 6: ${n} 중 ${M.countTo(n)[5]}`; }
      case 'bft': return `n = ${M.BFT_N}, f = ${M.BFT_F}
정족수 ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `${M.QN}개 중 ${M.QQ}개의 정족수
겹침 ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}: 메시지 ${M.PHASES[p][1]}개
라운드: ${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `슬롯 ${k} · 에폭 ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)}분`; }
      case 'slash': return `${M.SN}명 중 ${M.SBOTH.length}명이 둘 다 서명
벌칙 ×${M.MULT}로 증가`;
      case 'merge': return `${M.MERGE}
에너지 −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
