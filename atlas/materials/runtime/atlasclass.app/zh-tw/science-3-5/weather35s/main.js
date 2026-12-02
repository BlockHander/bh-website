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
      case 'station': return `${Math.round(M.tempAt(c))} °F,目前雨量 ${M.rainAt(c).toFixed(1)} 英寸
風從${M.DAY.from}吹來`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}:${M.PRECIP[m].toFixed(2)} 英寸,${M.TEMP[m].toFixed(1)} °F
芝加哥平年值,1991–2020`; }
      case 'globe': return "赤道附近很熱\n兩極附近很冷";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "發生洪水,被堤防擋住" : "在正常水位"}${M.strike(c) ? "\n閃電打在避雷針上" : ''}`;
    }
    return '';
  },
});
