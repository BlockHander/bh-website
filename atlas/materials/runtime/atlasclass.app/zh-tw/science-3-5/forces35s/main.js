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
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} 人往左拉,${r} 人往右拉
${l === r ? "平衡:繩子保持不動" : "不平衡:繩子往右移動"}`; }
      case 'push': return M.U(c) < M.KICK ? "直直地滾動" : `從側面被推了一下
轉了 ${M.TURN}°`;
      case 'swing': return `擺一次:約 ${M.PERIOD} 秒
到目前擺了:${M.swingsDone(c)} 次`;
      case 'magnets': return M.attracts(c) ? "S 極對著 N 極\n異極相吸" : "N 極對著 N 極\n同極相斥";
      case 'latch': return `設計 ${M.BEST}:能吸住 ${best[2]} 個迴紋針,花費 $${best[3]}
門 ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
