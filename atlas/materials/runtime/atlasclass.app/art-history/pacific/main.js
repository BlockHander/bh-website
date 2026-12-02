// Unit 9 of AP Art History: the Pacific, 700–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}\nschematic chart`;
      case 'cape': return `rows tied: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} of ${M.CAPE.rows}\nolonā net, ʻiʻiwi and ʻōʻō feathers`;
      case 'deity': return `wood\nfigures ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm tall`;
      case 'hiapo': return M.paintU(u) > 0.01 ? 'painting freehand' : `beating: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `wrapped: ${Math.round(100 * M.wrapU(u))}%\nseen by John Williams, ${M.STAFF.year}`;
      case 'buk': return `turtle shell, about ${M.BUK.inch} in high\nMabuiag Island`;
      case 'nene': return `painted ${M.NENE.painted}\n${M.NENE.painted - M.NENE.died} years after Nene’s death`;
      case 'chart': return 'swells bend round islands\nmemorized, not carried';
      case 'fiji': return `${M.FIJI.day}\nmats laid: ${Math.round(5 * M.layU(u))} of 5`;
      case 'madol': return `course ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} of ${M.MADOL.courses}\nwalls up to about ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} people, ${M.MOAI.m} m in ${M.MOAI.min} min\n${M.MOAI.replicaT} t replica (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
