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
      case 'map': return `${M.fmtYear(M.mapYear(u))}
carta esquemática`;
      case 'cape': return `hileras anudadas: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} de ${M.CAPE.rows}
red olonā, plumas de ʻiʻiwi y de ʻōʻō`;
      case 'deity': return `madera
figuras de ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm de alto`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "pintando a mano alzada" : `golpeado: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `envuelto: ${Math.round(100 * M.wrapU(u))}%
visto por John Williams, ${M.STAFF.year}`;
      case 'buk': return `caparazón de tortuga, unas ${M.BUK.inch} in de alto
isla Mabuiag`;
      case 'nene': return `pintado ${M.NENE.painted}
${M.NENE.painted - M.NENE.died} años después de la muerte de Nene`;
      case 'chart': return "las olas se curvan alrededor de las islas\nmemorizada, no llevada";
      case 'fiji': return `${M.FIJI.day}
esteras tendidas: ${Math.round(5 * M.layU(u))} de 5`;
      case 'madol': return `hilada ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} de ${M.MADOL.courses}
muros de hasta unos ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} personas, ${M.MOAI.m} m en ${M.MOAI.min} min
réplica de ${M.MOAI.replicaT} t (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
