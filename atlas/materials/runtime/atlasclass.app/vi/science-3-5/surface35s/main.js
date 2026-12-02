// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `số lớp đã chồng lên: ${n}
lớp mới nhất: ${M.LAYERS[n - 1][0]}` : "đá gốc: chưa có lớp nào"; }
      case 'weather': return M.freeze(c) > 0.5 ? `đóng băng: băng chiếm thêm khoảng ${M.SWELL}% chỗ
khe nứt bị đẩy rộng ra` : "tan chảy: nước lấp đầy khe nứt";
      case 'river': return `xói mòn: dòng sông mang cát đi
bồi tụ: nó thả cát xuống biển`;
      case 'map': return `Vành đai Lửa: khoảng ${M.RING_PCT}% các
trận động đất lớn nhất`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "rung lắc\ntòa tháp có giằng chéo lắc ít hơn" : 'still';
    }
    return '';
  },
});
