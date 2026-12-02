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
      case 'pipe0': return `${M.STAGES.length}단계
진행 중인 명령어 ${M.STAGES.length}개`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + 레지스터 ${M.REG} ps
클럭 ${M.TC_P} ps (이전 ${M.TC_SC} ps)`; }
      case 'diagram': return `사이클 ${cyc(s, 'diagram', M.DIAG_CYCLES)}
명령어 ${M.DIAG.length}개: ${M.DIAG_CYCLES}사이클`;
      case 'hazard': return `사이클 ${cyc(s, 'hazard', 8)}
스톨 ${M.HAZ_STALLS}사이클`;
      case 'forward': return `사이클 ${cyc(s, 'forward', 7)}
스톨 0사이클`;
      case 'loaduse': return `사이클 ${cyc(s, 'loaduse', 7)}
스톨 1사이클`;
      case 'branch': return `사이클 ${cyc(s, 'branch', 8)}
손실 ${M.BR_PENALTY}사이클`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `분기 ${k + 1}: ${b.y ? 'taken' : "분기하지 않음"}
1비트 ${a.ok ? 'right' : 'wrong'}   2비트 ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
명령어당 ${M.PS_P} ps`;
      case 'wide': return `사이클 ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
