// Unit 3 of AP Art History: Early Europe and Colonial Americas, 200–1750 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

// the work on each scene's page, for the readouts that just name its date and medium
const WORK_OF = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
const dm = n => `${work(n).date.split(/; |\. (?=[A-Z])/)[0]}\n${work(n).medium.split(/[;,(]/)[0].trim().toLowerCase()}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} trên ${Object.keys(M.SITE).length} tác phẩm`; }
      case 'chartres': return `vòm cao khoảng ${M.CHARTRES.vault} m
xây lại ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} cột
${M.LIONS.lions} con sư tử, ${M.LIONS.channels} rãnh nước`;
      case 'sistine': return `${M.SISTINE.scenes} cảnh Sáng thế
${M.SISTINE.prophets} nhà tiên tri, ${M.SISTINE.sibyls} nữ tiên tri`;
      case 'sabina': return `${M.SABINA.columns} cột tái sử dụng
khoảng 422–432 CE`;
      case 'hagia': return `mái vòm rộng khoảng ${M.HAGIA.d} m
${M.HAGIA.windows} cửa sổ ở chân vòm`;
      case 'cordoba': return `khởi công ${M.CORDOBA.begun}
ngày nay còn ${M.CORDOBA.columns} cột`;
      case 'david': return `đồng, ${M.DAVID.cm} cm
trọng lượng dồn lên chân phải`;
      case 'selim': return `mái vòm rộng ${M.SELIM.d} m
tháp minaret cao khoảng ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
dài gấp khoảng ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} lần chiều cao`;
      case 'rottgen': return `gỗ sơn, khoảng ${M.ROTTGEN.cm} cm
khoảng 1300–1325 CE`;
      case 'supper': return `khoảng ${M.SUPPER.h} × ${M.SUPPER.w} cm
phục chế năm ${M.SUPPER.restored}`;
      case 'versailles': return `Sảnh Gương: dài khoảng ${M.MIRRORS.m} m
${M.MIRRORS.arches} vòm cuốn, ${M.MIRRORS.mirrors} tấm gương`;
      case 'mendoza': return `${M.mendozaYears(u)} trong ${M.MENDOZA.years} kí hiệu năm
thành lập ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
