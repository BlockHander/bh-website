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
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}：太陽の高さ${Math.round(M.sunAlt(h))}°
かげは${M.shadowText(h)}、${M.way(M.sunAz(h) + 180)}をさす`; }
      case 'gravity': return "ボールはどれも\n地球の中心に向かって落ちる";
      case 'stars': return `太陽：${M.SUN_MKM}百万km、光は${M.SUN_LIGHT[0]}分${M.SUN_LIGHT[1]}秒
プロキシマ・ケンタウリ：${M.PROXIMA_SHOW}光年`;
      case 'spin': return `1回転：${M.DAY_H}時間、1時間に${M.DEG_PER_H}°
この人の時刻：${M.clock(M.hourAt(c))}`;
      case 'orbit': return `公転1周：${M.YEAR_D}日
夜空が向く先：${M.facing(c) < 0 ? "ほかの星" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
