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
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l}が左に、${r}が右に引く
${l === r ? "つりあっている：綱は止まったまま" : "つりあっていない：綱は右へ動く"}`; }
      case 'push': return M.U(c) < M.KICK ? "まっすぐころがる" : `横から押された
${M.TURN}° 曲がった`;
      case 'swing': return `1回のゆれ：約 ${M.PERIOD} 秒
ここまでのゆれ：${M.swingsDone(c)} 回`;
      case 'magnets': return M.attracts(c) ? "S極がN極に向かう\n反対の極は引きあう" : "N極がN極に向かう\n同じ極はしりぞけあう";
      case 'latch': return `デザイン ${M.BEST}：クリップ ${best[2]} 個をささえる、$${best[3]}
戸 ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
