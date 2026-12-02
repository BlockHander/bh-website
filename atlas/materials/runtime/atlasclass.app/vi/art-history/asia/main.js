// Unit 8 of AP Art History: South, East, and Southeast Asia, 300 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} trên ${M.UNIT.works} tác phẩm`; }
      case 'crown': return `vàng lá và ngọc, cao ${M.CROWN.cm} cm
thế kỉ năm đến thế kỉ sáu SCN`;
      case 'vases': return `sứ, mỗi chiếc khoảng ${M.VASES.cm} cm
ghi niên đại ${M.VASES.year}`;
      case 'sukju': return "mực và màu trên lụa\ncó lẽ năm 1455";
      case 'korin': return `mỗi bức bình phong ${M.KORIN.h} × ${M.KORIN.w} cm
mở phẳng ${Math.round(100 * M.foldU(u))}%`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
xanh Phổ, nhập khẩu`;
      case 'sanchi': return `rộng ${M.SANCHI.d} m, cao ${M.SANCHI.h} m
đã đi được ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% vòng quanh`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} trên ${M.PARTS.length} bộ phận đã vào vị trí
tổng cộng hơn ${M.n0(M.ARMY.figures)} hình người`; }
      case 'dai': return `lụa vẽ, dài ${M.DAI.cm} cm
cõi âm · cõi đất · cõi trời`;
      case 'todaiji': return `gian điện rộng khoảng ${M.TODAI.wide} m (gian đầu tiên: ${M.TODAI.wideOld} m)
tượng Phật khoảng ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `khánh thành năm ${M.LAK.year} SCN
${i ? M.LAK.roofs[i - 1] : "cái bệ"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
mực và màu trên lụa`;
      case 'nataraja': return "đồng đúc, sáp mất\ntriều đại Chola, Tamil Nadu";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
đã đọc ${Math.round(100 * M.scrollU(u))}%, từ phải sang trái`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} triệu bản
trên khoảng ${M.MAO.copies / 1e6} triệu`;
      case 'longmen': return `Vairocana ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} hang và hốc tượng`;
      case 'borobudur': { const v = M.climb(u); return `tầng ${v.lvl + 2} trên 9
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "đồng bằng"}
tháp trung tâm cao khoảng ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
màu nước, vàng và mực trên giấy`;
      case 'taj': return `xây ${M.TAJ.from}–${M.TAJ.to}
khoảng ${M.TAJ.h} m đến đỉnh chóp`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} trên ${M.RYO.rocks} tảng đá trong tầm nhìn
${h} bị khuất từ chỗ ngồi này`; }
    }
    return '';
  },
});
