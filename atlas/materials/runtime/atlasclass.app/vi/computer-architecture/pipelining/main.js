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
      case 'pipe0': return `${M.STAGES.length} giai đoạn
${M.STAGES.length} lệnh đang chạy`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + thanh ghi ${M.REG} ps
xung nhịp ${M.TC_P} ps (trước là ${M.TC_SC} ps)`; }
      case 'diagram': return `chu kỳ ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} lệnh: ${M.DIAG_CYCLES} chu kỳ`;
      case 'hazard': return `chu kỳ ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} chu kỳ làm trễ`;
      case 'forward': return `chu kỳ ${cyc(s, 'forward', 7)}
0 chu kỳ làm trễ`;
      case 'loaduse': return `chu kỳ ${cyc(s, 'loaduse', 7)}
1 chu kỳ làm trễ`;
      case 'branch': return `chu kỳ ${cyc(s, 'branch', 8)}
phạt ${M.BR_PENALTY} chu kỳ`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `nhánh ${k + 1}: ${b.y ? 'taken' : "không rẽ"}
1 bit ${a.ok ? 'right' : 'wrong'}   2 bit ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
${M.PS_P} ps mỗi lệnh`;
      case 'wide': return `chu kỳ ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
