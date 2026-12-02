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
      case 'pipe0': return `${M.STAGES.length} 級
${M.STAGES.length} 道指令進行中`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}：${M.SD[k]} ps + ${M.REG} ps 暫存器
時脈 ${M.TC_P} ps（原本 ${M.TC_SC} ps）`; }
      case 'diagram': return `週期 ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} 道指令：${M.DIAG_CYCLES} 個週期`;
      case 'hazard': return `週期 ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} 個暫停週期`;
      case 'forward': return `週期 ${cyc(s, 'forward', 7)}
0 個暫停週期`;
      case 'loaduse': return `週期 ${cyc(s, 'loaduse', 7)}
1 個暫停週期`;
      case 'branch': return `週期 ${cyc(s, 'branch', 8)}
懲罰 ${M.BR_PENALTY} 個週期`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `分支 ${k + 1}：${b.y ? 'taken' : "不跳轉"}
1 位元 ${a.ok ? 'right' : 'wrong'}   2 位元 ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
每道指令 ${M.PS_P} ps`;
      case 'wide': return `週期 ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
