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
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} 人向左拉，${r} 人向右拉
${l === r ? "平衡：绳子保持不动" : "不平衡：绳子向右移动"}`; }
      case 'push': return M.U(c) < M.KICK ? "沿直线滚动" : `被侧面推了一下
转了 ${M.TURN}°`;
      case 'swing': return `摆一次：约 ${M.PERIOD} 秒
已摆 ${M.swingsDone(c)} 次`;
      case 'magnets': return M.attracts(c) ? "S 极对着 N 极\n异名磁极相互吸引" : "N 极对着 N 极\n同名磁极相互排斥";
      case 'latch': return `设计 ${M.BEST}：吸住 ${best[2]} 个回形针，价格 $${best[3]}
柜门 ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
