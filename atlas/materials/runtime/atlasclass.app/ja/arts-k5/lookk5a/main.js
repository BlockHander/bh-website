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
      case 'open': return `ならんだ数：${M.openShown(c)}
ユニット：円、正方形`;
      case 'pattern': return M.PATTERNS.map(u => `${u}：次は${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "開いた状態：左右が重なる" : "線でおりたたんだ状態";
      case 'balance': { const d = M.smallD(c); return `大：${M.BIG.w} × ${M.BIG.d} 目もり · 小：${M.SMALL.w} × ${d.toFixed(1)} 目もり
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "焦点：赤いもの" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `${M.STEPS.length}ステップ中${k + 1}：${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
