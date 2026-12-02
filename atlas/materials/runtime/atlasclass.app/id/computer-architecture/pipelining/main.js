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
      case 'pipe0': return `${M.STAGES.length} tahap
${M.STAGES.length} instruksi sedang berjalan`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + ${M.REG} ps register
clock ${M.TC_P} ps (semula ${M.TC_SC} ps)`; }
      case 'diagram': return `siklus ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} instruksi: ${M.DIAG_CYCLES} siklus`;
      case 'hazard': return `siklus ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} siklus stall`;
      case 'forward': return `siklus ${cyc(s, 'forward', 7)}
0 siklus stall`;
      case 'loaduse': return `siklus ${cyc(s, 'loaduse', 7)}
1 siklus stall`;
      case 'branch': return `siklus ${cyc(s, 'branch', 8)}
penalti ${M.BR_PENALTY} siklus`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `percabangan ${k + 1}: ${b.y ? 'taken' : "tidak diambil"}
1-bit ${a.ok ? 'right' : 'wrong'}   2-bit ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
${M.PS_P} ps per instruksi`;
      case 'wide': return `siklus ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
