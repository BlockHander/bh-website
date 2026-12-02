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
      case 'select': { const n = M.selectAt(t(s, 'select')).n; return `slot ${n}: validador ${M.PICKS[n - 1] + 1}
validador 6: ${M.countTo(n)[5]} de ${n}`; }
      case 'bft': return `n = ${M.BFT_N}, f = ${M.BFT_F}
quórum ${M.quorum(M.BFT_N)}`;
      case 'overlap': return `quórums de ${M.QQ} de ${M.QN}
solapamiento ≥ ${M.minOverlap(M.QN)}`;
      case 'rounds': { const p = Math.min(2, Math.floor(M.roundsAt(t(s, 'rounds')).ph)); return `${M.PHASES[p][0]}: ${M.PHASES[p][1]} mensajes
ronda: ${M.MSGS}`; }
      case 'epochs': { const k = Math.floor(M.epochsAt(t(s, 'epochs')).slot); return `slot ${k} · época ${Math.floor(k / M.EPOCH_SLOTS) + 1}
${(k * M.SLOT_S / 60).toFixed(1)} min`; }
      case 'slash': return `${M.SBOTH.length} de ${M.SN} firmaron ambos
la penalización crece ×${M.MULT}`;
      case 'merge': return `${M.MERGE}
energía −${M.ENERGY_CUT}%`;
    }
    return '';
  },
});
