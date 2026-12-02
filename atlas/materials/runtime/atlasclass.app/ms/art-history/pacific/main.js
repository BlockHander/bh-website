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
carta skema`;
      case 'cape': return `baris diikat: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} daripada ${M.CAPE.rows}
jaring olonā, bulu ʻiʻiwi dan ʻōʻō`;
      case 'deity': return `kayu
figura setinggi ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "melukis bebas" : `mengetuk: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `dibalut: ${Math.round(100 * M.wrapU(u))}%
dilihat oleh John Williams, ${M.STAFF.year}`;
      case 'buk': return `kulit penyu, kira-kira ${M.BUK.inch} inci tinggi
Pulau Mabuiag`;
      case 'nene': return `dilukis ${M.NENE.painted}
${M.NENE.painted - M.NENE.died} tahun selepas kematian Nene`;
      case 'chart': return "alun membengkok mengelilingi pulau\ndihafal, tidak dibawa";
      case 'fiji': return `${M.FIJI.day}
tikar dibentang: ${Math.round(5 * M.layU(u))} daripada 5`;
      case 'madol': return `lapisan ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} daripada ${M.MADOL.courses}
dinding setinggi kira-kira ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} orang, ${M.MOAI.m} m dalam ${M.MOAI.min} minit
replika ${M.MOAI.replicaT} t (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
