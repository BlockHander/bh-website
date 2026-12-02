// Chapter 5: opinion writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "đặt các sự kiện xuống" : b < 2 / 3 ? "dựng các lí do lên trên chúng" : "ý kiến ở trên cùng"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `sự kiện ${n.filter(s => s[1] === 'fact').length} · ý kiến ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${n} trên ${M.PARTS.length} phần đã vào đúng chỗ`; }
      case 'links': return M.link4(c) > 0.9 ? "because: một lí do\nfor example: một ví dụ" : "ba ý chưa được nối với nhau";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `đã sửa ${n} trên 3 câu`; }
    }
    return '';
  },
});
