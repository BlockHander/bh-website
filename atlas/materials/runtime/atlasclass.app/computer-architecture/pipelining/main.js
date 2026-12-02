// Chapter 6 of Computer Architecture: pipelining, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(t(s, key), key, n);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 5.1,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pipe0': return `${M.STAGES.length} stages\n${M.STAGES.length} instructions in flight`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + ${M.REG} ps register\nclock ${M.TC_P} ps (was ${M.TC_SC} ps)`; }
      case 'diagram': return `cycle ${cyc(s, 'diagram', M.DIAG_CYCLES)}\n${M.DIAG.length} instructions: ${M.DIAG_CYCLES} cycles`;
      case 'hazard': return `cycle ${cyc(s, 'hazard', 8)}\n${M.HAZ_STALLS} stall cycles`;
      case 'forward': return `cycle ${cyc(s, 'forward', 7)}\n0 stall cycles`;
      case 'loaduse': return `cycle ${cyc(s, 'loaduse', 7)}\n1 stall cycle`;
      case 'branch': return `cycle ${cyc(s, 'branch', 8)}\npenalty ${M.BR_PENALTY} cycles`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `branch ${k + 1}: ${b.y ? 'taken' : 'not taken'}\n1-bit ${a.ok ? 'right' : 'wrong'}   2-bit ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}\n${M.PS_P} ps per instruction`;
      case 'wide': return `cycle ${cyc(s, 'wide', M.WIDE_CYCLES)}\nIPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
