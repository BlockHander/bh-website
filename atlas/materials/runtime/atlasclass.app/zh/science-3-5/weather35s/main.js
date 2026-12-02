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
      case 'station': return `${Math.round(M.tempAt(c))} °F,到目前为止降雨 ${M.rainAt(c).toFixed(1)} 英寸
风从${M.DAY.from}吹来`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}:${M.PRECIP[m].toFixed(2)} 英寸,${M.TEMP[m].toFixed(1)} °F
芝加哥平均值,1991–2020`; }
      case 'globe': return "赤道附近热\n两极附近冷";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "发洪水了,被堤坝挡住" : "水位正常"}${M.strike(c) ? "\n闪电击中避雷针" : ''}`;
    }
    return '';
  },
});
