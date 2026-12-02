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
peta skematis`;
      case 'cape': return `baris terikat: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} dari ${M.CAPE.rows}
jaring olonā, bulu ʻiʻiwi dan ʻōʻō`;
      case 'deity': return `kayu
sosok setinggi ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "melukis bebas" : `dipukul: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `terbungkus: ${Math.round(100 * M.wrapU(u))}%
dilihat oleh John Williams, ${M.STAFF.year}`;
      case 'buk': return `cangkang penyu, setinggi sekitar ${M.BUK.inch} inci
Pulau Mabuiag`;
      case 'nene': return `dilukis ${M.NENE.painted}
${M.NENE.painted - M.NENE.died} tahun setelah kematian Nene`;
      case 'chart': return "gelombang besar membelok mengitari pulau\ndihafalkan, tidak dibawa";
      case 'fiji': return `${M.FIJI.day}
tikar terpasang: ${Math.round(5 * M.layU(u))} dari 5`;
      case 'madol': return `lapisan ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} dari ${M.MADOL.courses}
dinding setinggi sekitar ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} orang, ${M.MOAI.m} m dalam ${M.MOAI.min} menit
replika ${M.MOAI.replicaT} ton (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
