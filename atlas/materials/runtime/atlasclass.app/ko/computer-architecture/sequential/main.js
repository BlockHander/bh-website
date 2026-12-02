// Chapter 3 of Computer Architecture: sequential logic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'loop': { const q = M.loopAt(t(s, 'loop')).q; return `Q = ${q}   Q̄ = ${1 - q}
되먹임으로 유지`; }
      case 'sr': { const r = M.srAt(t(s, 'sr')); return `S = ${r.s}  R = ${r.r}
Q = ${r.q} (${M.SR_SEQ[r.k][2]})`; }
      case 'dlatch': { const i = M.waveAt(t(s, 'dlatch'), 'dlatch').i; return `CLK ${M.CLK[i]}  D ${M.DIN[i]}
래치 Q ${M.QL[i]}`; }
      case 'dff': { const i = M.waveAt(t(s, 'dff'), 'dff').i; return `CLK ${M.CLK[i]}  D ${M.DIN[i]}
플립플롭 Q ${M.QF[i]}`; }
      case 'regfile': return M.regAt(t(s, 'regfile')).edge ? `x${M.WRITE.reg} = ${M.WRITE.value}
에지에서 기록됨` : `x${M.WRITE.reg} = ${M.REGS0[M.WRITE.reg]}
에지를 기다림`;
      case 'counter': { const c = M.counterAt(t(s, 'counter')); return `카운트 ${c.n}
다음 ${c.next}`; }
      case 'fsm': { const f = M.fsmAt(t(s, 'fsm')); return `상태 ${M.STATES[f.s][0]}
TA ${f.ta}  TB ${f.tb}`; }
      case 'timing': return `Tc ≥ ${M.TC} ps
fmax ${M.FMAX.toFixed(2)} GHz`;
      case 'sram': { const k = M.sramAt(t(s, 'sram')).k; return `주소 ${k}
워드 ${M.ARR[k].join('')}`; }
    }
    return '';
  },
});
