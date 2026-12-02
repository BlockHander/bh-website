// Chapter 3: weather and climate, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the gauge filling, most of the year drawn, the river high
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'station': return `${Math.round(M.tempAt(c))} °F、ここまでの雨 ${M.rainAt(c).toFixed(1)} in
風は${M.DAY.from}から`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}：${M.PRECIP[m].toFixed(2)} in、${M.TEMP[m].toFixed(1)} °F
シカゴの平年値、1991〜2020年`; }
      case 'globe': return "赤道ちかくは暑く\n極ちかくは寒い";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "洪水のとき、堤防でおさえられている" : "ふだんの水位"}${M.strike(c) ? "\n雷が避雷針に落ちる" : ''}`;
    }
    return '';
  },
});
