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
      case 'open': return `조각: ${M.openShown(c)}개
단위: 원, 정사각형`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: 다음은 ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "펼침: 두 반쪽이 서로 맞음" : "선을 따라 접음";
      case 'balance': { const d = M.smallD(c); return `큰 것: ${M.BIG.w} × ${M.BIG.d}칸 · 작은 것: ${M.SMALL.w} × ${d.toFixed(1)}칸
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "초점: 빨간 것" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `${M.STEPS.length}단계 중 ${k + 1}단계: ${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
