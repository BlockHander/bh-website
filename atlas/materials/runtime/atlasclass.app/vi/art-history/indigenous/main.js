// Unit 5 of AP Art History: the Indigenous Americas, 1000 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
đã làm xong ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} trong ${M.UNIT.works} tác phẩm`;
      case 'mesa': return `${M.monthOf(u)}: mặt trời giữa trưa cao ${Math.round(M.noonAlt(u))}°
${M.sunlit(u) ? "chiếu tới các căn phòng" : "bị mái đá nhô ra chắn lại"}`;
      case 'yax': return `Lintel ${M.YAX.lintels.join(', ')}
hiến dâng năm ${M.YAX.dedicated} CE`;
      case 'machu': return `cao khoảng ${M.MACHU.alt.toLocaleString('en-US')} m
đến ${M.MACHU.under}% công trình nằm dưới đất`;
      case 'bag': return `đã khâu ${Math.round(M.beadU(u) * M.BAG.beads)} trong ${M.BAG.beads} hạt
đính hạt trên da thuộc`;
      case 'hide': return `Sun Dance ở trung tâm
cuộc săn quanh mép`;
      case 'head': return `khoảng ${M.HEAD.h} × ${M.HEAD.w} cm
hàng trăm chiếc lông quetzal`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "động đất: các bức tường Inka vẫn đứng vững" : y >= M.CUSCO.convent[0] ? "tu viện trên các bức tường của người Inka" : "đền thờ của người Inka"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} hạt ngô nổi lên
repoussé: đập từ phía sau`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
toàn bộ là t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `giai đoạn ${M.phaseU(u)} trên ${M.TEMPLO.phases}
mỗi giai đoạn xây chồng lên giai đoạn trước`;
      case 'mask': return `${M.openU(u) > 0.5 ? "mở: mặt trong" : "đóng: sinh vật bên ngoài"}`;
      case 'chavin': return `Lanzón khoảng ${M.CHAVIN.lanzon} m
khoảng ${M.CHAVIN.alt.toLocaleString('en-US')} m phía trên`;
      case 'serpent': return `dài khoảng ${M.SERPENT.ft.toLocaleString('en-US')} ft
đầu hướng về ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
