// Chapter 9 of Science K–2: land and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "모래: 언덕 → 호수";
      case 'speed': return `느린 시계: ${M.years1(c).toFixed(1)}백만 년`;
      case 'sand': return `물 ${M.POUR2}컵
움직인 모래 ${Math.round(100 * M.flow2(c))}%`;
      case 'slow': { const b = Math.round(M.wash3(c) * M.BARE3), p = Math.round(M.wash3(c) * M.PLANTED3); return `맨땅: ${b}컵${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}
식물 심은 땅: ${p}컵${p === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'map': return M.FEATURES4[M.named4(c)];
      case 'water': return `${M.DROPS5}방울 중 ${M.fill5(c)}방울`;
    }
    return '';
  },
});
