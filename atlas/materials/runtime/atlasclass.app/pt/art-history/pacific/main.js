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
      case 'cape': return `fileiras atadas: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} de ${M.CAPE.rows}
rede de olonā, penas de ʻiʻiwi e ʻōʻō`;
      case 'deity': return `madeira
figuras de ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm de altura`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "pintando à mão livre" : `batendo: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `enrolado: ${Math.round(100 * M.wrapU(u))}%
visto por John Williams, ${M.STAFF.year}`;
      case 'buk': return `casco de tartaruga, cerca de ${M.BUK.inch} pol. de altura
Ilha Mabuiag`;
      case 'nene': return `pintado em ${M.NENE.painted}
${M.NENE.painted - M.NENE.died} anos após a morte de Nene`;
      case 'chart': return "ondulações contornam as ilhas\nmemorizada, não levada a bordo";
      case 'fiji': return `${M.FIJI.day}
esteiras estendidas: ${Math.round(5 * M.layU(u))} de 5`;
      case 'madol': return `fiada ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} de ${M.MADOL.courses}
paredes de até cerca de ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} pessoas, ${M.MOAI.m} m em ${M.MOAI.min} min
réplica de ${M.MOAI.replicaT} t (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
