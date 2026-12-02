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
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}:太阳高度 ${Math.round(M.sunAlt(h))}°
影子 ${M.shadowText(h)},指向 ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "每个球都朝着\n地心落下";
      case 'stars': return `太阳:${M.SUN_MKM} 百万千米,光走 ${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒
比邻星:${M.PROXIMA_SHOW} 光年`;
      case 'spin': return `转一圈:${M.DAY_H} 小时,每小时 ${M.DEG_PER_H}°
这个人那里的时间:${M.clock(M.hourAt(c))}`;
      case 'orbit': return `公转一周:${M.YEAR_D} 天
夜空朝向 ${M.facing(c) < 0 ? "其他恒星" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
