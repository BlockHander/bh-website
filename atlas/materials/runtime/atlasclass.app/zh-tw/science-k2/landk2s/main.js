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
      case 'open': return "沙:山丘 → 湖";
      case 'speed': return `慢速時鐘:${M.years1(c).toFixed(1)} 百萬年`;
      case 'sand': return `${M.POUR2} 杯水
沙子移動了 ${Math.round(100 * M.flow2(c))}%`;
      case 'slow': { const b = Math.round(M.wash3(c) * M.BARE3), p = Math.round(M.wash3(c) * M.PLANTED3); return `光禿:${b} 杯${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}
種了植物:${p} 杯${p === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'map': return M.FEATURES4[M.named4(c)];
      case 'water': return `第 ${M.fill5(c)} 滴,共 ${M.DROPS5} 滴`;
    }
    return '';
  },
});
