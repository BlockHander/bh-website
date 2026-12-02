// Chapter 11: Sun, stars, gravity and shadows, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: mid-morning, the balls falling, Earth part way round
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: Mặt Trời cao ${Math.round(M.sunAlt(h))}°
bóng dài ${M.shadowText(h)}, hướng về phía ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "mọi quả bóng đều rơi về phía\ntâm Trái Đất";
      case 'stars': return `Mặt Trời: ${M.SUN_MKM} triệu km, ánh sáng đi mất ${M.SUN_LIGHT[0]} phút ${M.SUN_LIGHT[1]} giây
Proxima Centauri: ${M.PROXIMA_SHOW} năm ánh sáng`;
      case 'spin': return `một vòng quay: ${M.DAY_H} giờ, ${M.DEG_PER_H}° mỗi giờ
giờ của người đó: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `một vòng quỹ đạo: ${M.YEAR_D} ngày
bầu trời đêm hướng về ${M.facing(c) < 0 ? "các ngôi sao khác" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
