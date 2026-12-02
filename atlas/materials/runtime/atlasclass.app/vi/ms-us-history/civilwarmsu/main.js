// US History and Civics, chapter 9: the Civil War, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: ['anaconda', 'emancip', 'end'],
  buildWorld,
  // reduced motion: the bars up, the blockade and the march drawn
  state: (clock, reduced) => ({ c: reduced ? 10 : clock }),
  readout(_, page) {
    switch (page.scene) {
      case 'sides': return `dân số: Liên bang ${M.SIDES.unionPop} triệu · Liên minh miền Nam ${M.SIDES.csaPop} triệu
hàng hóa nhà máy: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Tuyên ngôn Giải phóng Nô lệ, ${M.EP.date}` : page.look.end ? `Lee đầu hàng, ${M.END.appomattox}` : page.look.anaconda ? "Kế hoạch Anaconda: phong tỏa và kiểm soát sông" : `${M.SIDES.unionStates} bang Liên bang · ${M.SIDES.csaStates} bang Liên minh miền Nam`;
      default: return '';
    }
  },
});
