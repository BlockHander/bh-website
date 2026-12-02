// Chapter 4: energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: both cups pushed, the hit ball rolling, the bulb lit
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ramp': return `thả từ ${M.HIGH[0]} cm: cốc trượt ${M.HIGH[1]} cm
thả từ ${M.LOW[0]} cm: cốc trượt ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `bóng lăn ${a} · va chạm ${b} · âm thanh và nhiệt ${l}
tổng ${a + b + l} (đơn vị tự đặt)`; }
      case 'circuit': return M.isOn(c) ? "công tắc đóng: vòng mạch kín\nbóng đèn sáng" : "công tắc mở: vòng mạch bị hở\nbóng đèn tối";
      case 'device': return `ánh sáng → điện → chuyển động
thiết kế ${M.BEST}: ${best[2]} vòng quay mỗi phút, $${best[3]}`;
      case 'sources': return `nhiên liệu hóa thạch ${M.FOSSIL}% năng lượng của Hoa Kỳ
năng lượng tái tạo ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
