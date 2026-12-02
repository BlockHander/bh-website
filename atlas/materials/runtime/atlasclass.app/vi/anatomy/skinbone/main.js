// Chapter 2: skin, bones and joints, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'longbone': { const b = M.BONE[M.cycle(s, 'longbone', M.BONE.length).k]; return `${b.name}\n${b.does}`; }
      case 'skin': { const l = M.LAYERS[M.cycle(s, 'skin', 3).k]; return `${l.name}\n${l.is}`; }
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `bị bỏng: ${M.casePc(n)}% diện tích bề mặt cơ thể
quy tắc số chín (bệnh nhân giả định)`; }
      case 'osteon': return "osteon: các lá xương quanh ống trung tâm\ntế bào xương nối với nhau bằng các vi ống";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
canxi máu thấp → PTH → tăng hủy xương`;
      case 'skeleton': return `${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`} xương
trong tổng số ${M.BONES.total} ở bộ xương người lớn`;
      case 'joints': return `gập ${Math.round(M.flexAt(M.U(s, 'joints')))}°
khớp bản lề hoạt dịch`;
    }
    return '';
  },
});
