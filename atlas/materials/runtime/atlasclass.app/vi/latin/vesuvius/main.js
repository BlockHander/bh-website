// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `người cháu: rời Misenum
bằng chân, cùng mẹ` : `Pliny the Elder: Misenum đến Stabiae
khoảng ${M.CROSS_KM} km qua vịnh`; }
      case 'letter': return `thư 6.16: ${M.nSec(M.L16)} phần
${M.total(M.WORDS16)} từ`;
      case 'cloud': return `${M.DATE} tháng Tám, hora fere septima
một giờ La Mã ≈ ${Math.round(M.HOUR_MIN)} phút`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "trên bờ biển, trên một tấm vải\n“frigidam aquam poposcit”" : `sân trong đầy dần: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "đêm, “lumine exstincto”\ntro được giũ đi hết lần này đến lần khác" : `Pliny, ${M.AGE}, và mẹ ông
“addere gradum cogo”`; }
      case 'grammar': return "phân từ · câu hỏi gián tiếp\nmệnh lệnh gián tiếp · mệnh lệnh";
    }
    return '';
  },
});
