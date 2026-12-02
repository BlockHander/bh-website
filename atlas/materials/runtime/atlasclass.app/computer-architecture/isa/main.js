// Chapter 4 of Computer Architecture: the RISC-V instruction set, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'compile': return `${M.ASM_LINE}\n= ${M.hex(M.ADD_W)}`;
      case 'fetch': { const k = M.fetchAt(t(s, 'fetch')).k; return `PC ${M.FETCH[k][0]}\n${M.FETCH[k][1]}`; }
      case 'regs': { const r = M.ROLE[M.regsAt(t(s, 'regs')).k]; return `${r[0]}\n${r[1]}`; }
      case 'arith': { const k = M.arithAt(t(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return `${M.ARITH[k].line}\nx5 ${R[5]}  x28 ${R[28]}`; }
      case 'memory': return `lw x9, ${M.LW.imm}(x10)\naddress ${M.hex(M.LW_ADDR, 4)} → ${M.LW_VAL}`;
      case 'loop': { const st = M.loopAt(t(s, 'loop')).step; return `i ${st.R[5]}   sum ${st.R[6]}\nstep ${M.loopAt(t(s, 'loop')).k + 1} of ${M.LOOP_STEPS}`; }
      case 'encode': return `add ${M.hex(M.ADD_W)}\naddi ${M.hex(M.ADDI.w)}   sw ${M.hex(M.SW.w)}`;
      case 'call': { const c = M.callAt(t(s, 'call')); return `sp ${M.hex(c.sp)}\na0 ${c.a0}`; }
      case 'cisc': { const x = M.X86[M.ciscAt(t(s, 'cisc')).k]; return `x86 ${x[0]}\n${x[1].split(' ').length} bytes; RISC-V always ${M.RV_LEN}`; }
    }
    return '';
  },
});
