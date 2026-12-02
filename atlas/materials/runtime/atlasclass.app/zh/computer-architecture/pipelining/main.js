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
      case 'pipe0': return `${M.STAGES.length} 级
${M.STAGES.length} 条指令在途`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}：${M.SD[k]} ps + ${M.REG} ps 寄存器
时钟 ${M.TC_P} ps（原为 ${M.TC_SC} ps）`; }
      case 'diagram': return `周期 ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} 条指令：${M.DIAG_CYCLES} 个周期`;
      case 'hazard': return `周期 ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} 个停顿周期`;
      case 'forward': return `周期 ${cyc(s, 'forward', 7)}
0 个停顿周期`;
      case 'loaduse': return `周期 ${cyc(s, 'loaduse', 7)}
1 个停顿周期`;
      case 'branch': return `周期 ${cyc(s, 'branch', 8)}
代价 ${M.BR_PENALTY} 个周期`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `分支 ${k + 1}：${b.y ? 'taken' : "不跳转"}
1 位 ${a.ok ? 'right' : 'wrong'}   2 位 ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
每条指令 ${M.PS_P} ps`;
      case 'wide': return `周期 ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
