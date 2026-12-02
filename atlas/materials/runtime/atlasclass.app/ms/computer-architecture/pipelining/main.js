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
      case 'pipe0': return `${M.STAGES.length} peringkat
${M.STAGES.length} arahan sedang berjalan`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + register ${M.REG} ps
jam ${M.TC_P} ps (dahulu ${M.TC_SC} ps)`; }
      case 'diagram': return `kitaran ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} arahan: ${M.DIAG_CYCLES} kitaran`;
      case 'hazard': return `kitaran ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} kitaran penahanan`;
      case 'forward': return `kitaran ${cyc(s, 'forward', 7)}
0 kitaran penahanan`;
      case 'loaduse': return `kitaran ${cyc(s, 'loaduse', 7)}
1 kitaran penahanan`;
      case 'branch': return `kitaran ${cyc(s, 'branch', 8)}
penalti ${M.BR_PENALTY} kitaran`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `cabang ${k + 1}: ${b.y ? 'taken' : "tidak diambil"}
1 bit ${a.ok ? 'right' : 'wrong'}   2 bit ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
${M.PS_P} ps setiap arahan`;
      case 'wide': return `kitaran ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
