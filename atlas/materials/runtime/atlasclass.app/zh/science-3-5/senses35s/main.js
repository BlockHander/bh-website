// Chapter 6: body structures and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the lamp on, the heart mid-beat, the message on its way
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return "水:根 → 茎 → 叶";
      case 'body': return `心脏:每分钟跳 ${M.perMinute(M.BEAT)} 次
肺:每分钟呼吸 ${M.perMinute(M.BREATH)} 次`;
      case 'see': return M.lampOn(c) ? "灯亮着:光从苹果上反射\n眼睛看见了它" : "灯关了:没有光\n眼睛什么也看不见";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
