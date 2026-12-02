// Chapter 5: Earth's interior and plate tectonics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: waves partway round, plates partway apart
  state: (clock, reduced) => ({ c: reduced ? 4.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': return `khối lượng riêng trung bình ${F(M.RHO_AVG, 2)} g/cm³   vỏ ${M.RHO_CRUST} g/cm³
bán kính lõi ${k(M.CMB_R)} km trên ${k(M.R_E)} km`;
      case 'seismic': return `sóng S: không có ngoài ${M.SHADOW.s}°
sóng P: bóng từ ${M.SHADOW.p0}° đến ${M.SHADOW.p1}°`;
      case 'convect': return `Dòng nhiệt của Trái Đất: khoảng ${M.HEAT_TW} TW
các mảng di chuyển ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm mỗi năm`;
      case 'bounds': return "phân kỳ: tách ra   hội tụ: tiến lại gần\nchuyển dạng: trượt qua nhau";
      case 'hotspot': return `tốc độ mảng ${F(M.RATE)} cm/năm (chuỗi giả định)
${M.CHAIN.at(-1)[0]} km trong ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} triệu năm`;
    }
    return '';
  },
});
