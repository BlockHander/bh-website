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
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}:太陽高 ${Math.round(M.sunAlt(h))}°
影子 ${M.shadowText(h)},指向${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "每顆球都落向\n地球的中心";
      case 'stars': return `太陽:${M.SUN_MKM} 百萬公里,光要走 ${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒
比鄰星:${M.PROXIMA_SHOW} 光年`;
      case 'spin': return `轉一圈:${M.DAY_H} 小時,每小時 ${M.DEG_PER_H}°
這個人的時間:${M.clock(M.hourAt(c))}`;
      case 'orbit': return `繞一圈:${M.YEAR_D} 天
夜空面向${M.facing(c) < 0 ? "其他恆星" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
