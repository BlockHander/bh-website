// Chapter 1 of Science K–2: pushes and pulls, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const steps = n => `${n} step${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.phase0(c)}
xe đẩy: ${steps(Math.round(M.cart0(c)))} từ chỗ xuất phát`;
      case 'startstop': return `ball: ${M.moving1(c) ? 'rolling' : 'still'}\n${steps(Math.round(M.ball1(c)))}`;
      case 'strength': return `đẩy nhẹ: ${steps(Math.round(M.SOFT2 * M.roll2(c)))}
đẩy mạnh: ${steps(Math.round(M.HARD2 * M.roll2(c)))}`;
      case 'direction': return M.goingOut3(c) ? "về phía bức tường" : "ra xa bức tường";
      case 'bump': return `khối đã dịch chuyển ${steps(Math.round(M.block4(c)))}`;
      case 'ramp': { const h = M.HEIGHTS5[M.trial5(c)]; return `dốc cao ${h} khối${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
đích ${M.GOAL5} bước`; }
    }
    return '';
  },
});
