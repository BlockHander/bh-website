// Unit 7 of AP Art History: West and Central Asia, 500 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} trên ${M.UNIT.works} tác phẩm`;
      case 'basin': return `đồng thau, rộng ${M.BASIN.d} cm
kí tên ${M.BASIN.signed} lần`;
      case 'bahram': return `trang ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
Tabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% đã dệt
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} triệu nút thắt`;
      case 'kaaba': return `vòng ${M.circuitOf(u)} trên ${M.KAABA.circuits}
ngược chiều kim đồng hồ`;
      case 'jowo': return `${M.JOWO.rings} vòng, theo chiều kim đồng hồ
mang đến ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
1 trên ${M.GAYU.paintings} bức tranh`;
      case 'petra': return `rộng khoảng ${M.PETRA.w} m
${Math.round(100 * M.cutU(u))}% đá đã bị đục bỏ`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `các hốc kể từ ${M.BAMIYAN.destroyed}
${M.BAMIYAN.west} m và ${M.BAMIYAN.east} m` : `phía tây ${M.BAMIYAN.west} m
phía đông ${M.BAMIYAN.east} m`;
      case 'dome': return `mái vòm rộng khoảng ${M.DOME.d} m
${M.DOME.drum} trụ đỡ, rồi ${M.DOME.arcade}`;
      case 'quran': return `dòng ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} trên ${M.FOLIO.lines}
từ phải sang trái`;
    }
    return '';
  },
});
