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
sơ đồ biển`;
      case 'cape': return `số hàng đã buộc: ${Math.floor(M.capeFill(u) * M.CAPE.rows)} trên ${M.CAPE.rows}
lưới olonā, lông chim ʻiʻiwi và ʻōʻō`;
      case 'deity': return `gỗ
các hình người cao ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "vẽ tự do" : `đập vỏ cây: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `đã quấn: ${Math.round(100 * M.wrapU(u))}%
John Williams nhìn thấy, ${M.STAFF.year}`;
      case 'buk': return `mai rùa, cao khoảng ${M.BUK.inch} in
đảo Mabuiag`;
      case 'nene': return `vẽ năm ${M.NENE.painted}
${M.NENE.painted - M.NENE.died} năm sau khi Nene qua đời`;
      case 'chart': return "sóng lừng uốn quanh các hòn đảo\nghi nhớ, không mang theo";
      case 'fiji': return `${M.FIJI.day}
chiếu đã trải: ${Math.round(5 * M.layU(u))} trên 5`;
      case 'madol': return `lớp ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} trên ${M.MADOL.courses}
tường cao tới khoảng ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} người, ${M.MOAI.m} m trong ${M.MOAI.min} phút
bản sao ${M.MOAI.replicaT} tấn (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
