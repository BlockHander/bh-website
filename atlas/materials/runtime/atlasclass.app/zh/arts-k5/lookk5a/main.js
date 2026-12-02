// Chapter 4 of Art and Music K–5: pattern, balance and looking at art, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `块数：${M.openShown(c)}
单元：圆、正方形`;
      case 'pattern': return M.PATTERNS.map(u => `${u}：下一个是 ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "展开：两半吻合" : "沿着这条线折起来";
      case 'balance': { const d = M.smallD(c); return `大的：${M.BIG.w} × ${M.BIG.d} 步 · 小的：${M.SMALL.w} × ${d.toFixed(1)} 步
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "视觉焦点：红色的那个" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `第 ${k + 1} 步，共 ${M.STEPS.length} 步：${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
