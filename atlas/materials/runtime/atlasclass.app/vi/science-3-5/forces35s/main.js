// Chapter 1: forces and magnets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the rope pulled right, the magnet pushed away, the door shut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} kéo sang trái, ${r} kéo sang phải
${l === r ? "cân bằng: sợi dây đứng yên" : "không cân bằng: sợi dây di chuyển sang phải"}`; }
      case 'push': return M.U(c) < M.KICK ? "lăn thẳng" : `bị đẩy từ bên cạnh
lệch ${M.TURN}°`;
      case 'swing': return `một lần đu: khoảng ${M.PERIOD} s
số lần đu đến giờ: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "cực nam hướng về cực bắc\ncác cực khác tên hút nhau" : "cực bắc hướng về cực bắc\ncác cực cùng tên đẩy nhau";
      case 'latch': return `thiết kế ${M.BEST}: giữ được ${best[2]} chiếc kẹp giấy, giá $${best[3]}
cánh cửa ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
