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
      case 'pipe0': return `${M.STAGES.length} चरण
${M.STAGES.length} निर्देश चल रहे`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}: ${M.SD[k]} ps + ${M.REG} ps रजिस्टर
क्लॉक ${M.TC_P} ps (पहले ${M.TC_SC} ps)`; }
      case 'diagram': return `चक्र ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} निर्देश: ${M.DIAG_CYCLES} चक्र`;
      case 'hazard': return `चक्र ${cyc(s, 'hazard', 8)}
${M.HAZ_STALLS} स्टॉल चक्र`;
      case 'forward': return `चक्र ${cyc(s, 'forward', 7)}
0 स्टॉल चक्र`;
      case 'loaduse': return `चक्र ${cyc(s, 'loaduse', 7)}
1 स्टॉल चक्र`;
      case 'branch': return `चक्र ${cyc(s, 'branch', 8)}
दंड ${M.BR_PENALTY} चक्र`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `शाखा ${k + 1}: ${b.y ? 'taken' : "नहीं लिया गया"}
1-बिट ${a.ok ? 'right' : 'wrong'}   2-बिट ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
प्रति निर्देश ${M.PS_P} ps`;
      case 'wide': return `चक्र ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
