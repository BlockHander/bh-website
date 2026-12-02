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
由回授保持`; }
      case 'sr': { const r = M.srAt(t(s, 'sr')); return `S = ${r.s}  R = ${r.r}
Q = ${r.q}（${M.SR_SEQ[r.k][2]}）`; }
      case 'dlatch': { const i = M.waveAt(t(s, 'dlatch'), 'dlatch').i; return `CLK ${M.CLK[i]}  D ${M.DIN[i]}
閂鎖器 Q ${M.QL[i]}`; }
      case 'dff': { const i = M.waveAt(t(s, 'dff'), 'dff').i; return `CLK ${M.CLK[i]}  D ${M.DIN[i]}
正反器 Q ${M.QF[i]}`; }
      case 'regfile': return M.regAt(t(s, 'regfile')).edge ? `x${M.WRITE.reg} = ${M.WRITE.value}
在邊緣寫入` : `x${M.WRITE.reg} = ${M.REGS0[M.WRITE.reg]}
等待邊緣`;
      case 'counter': { const c = M.counterAt(t(s, 'counter')); return `count ${c.n}
下一個 ${c.next}`; }
      case 'fsm': { const f = M.fsmAt(t(s, 'fsm')); return `狀態 ${M.STATES[f.s][0]}
TA ${f.ta}  TB ${f.tb}`; }
      case 'timing': return `Tc ≥ ${M.TC} ps
fmax ${M.FMAX.toFixed(2)} GHz`;
      case 'sram': { const k = M.sramAt(t(s, 'sram')).k; return `位址 ${k}
字 ${M.ARR[k].join('')}`; }
    }
    return '';
  },
});
