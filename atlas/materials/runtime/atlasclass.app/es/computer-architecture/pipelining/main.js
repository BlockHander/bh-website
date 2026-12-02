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
      case 'pipe0': return `${M.STAGES.length} etapas
${M.STAGES.length} instrucciones en curso`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + ${M.REG} ps de registro
reloj ${M.TC_P} ps (era ${M.TC_SC} ps)`; }
      case 'diagram': return `ciclo ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} instrucciones: ${M.DIAG_CYCLES} ciclos`;
      case 'hazard': return `ciclo ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} ciclos de detención`;
      case 'forward': return `ciclo ${cyc(s, 'forward', 7)}
0 ciclos de detención`;
      case 'loaduse': return `ciclo ${cyc(s, 'loaduse', 7)}
1 ciclo de detención`;
      case 'branch': return `ciclo ${cyc(s, 'branch', 8)}
penalización de ${M.BR_PENALTY} ciclos`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `salto ${k + 1}: ${b.y ? 'taken' : "no se toma"}
1 bit ${a.ok ? 'right' : 'wrong'}   2 bits ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
${M.PS_P} ps por instrucción`;
      case 'wide': return `ciclo ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
