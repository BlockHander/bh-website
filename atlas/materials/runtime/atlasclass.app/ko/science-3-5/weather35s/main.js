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
      case 'station': return `${Math.round(M.tempAt(c))} °F, 지금까지 비 ${M.rainAt(c).toFixed(1)} in
바람은 ${M.DAY.from}쪽에서 불어요`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}: ${M.PRECIP[m].toFixed(2)} in, ${M.TEMP[m].toFixed(1)} °F
시카고 평년값, 1991–2020`; }
      case 'globe': return "적도 근처는 더워요\n극 근처는 추워요";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "홍수 때: 제방이 물을 막아 줘요" : "평소 수위"}${M.strike(c) ? "\n번개가 피뢰침에 떨어져요" : ''}`;
    }
    return '';
  },
});
