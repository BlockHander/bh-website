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
      case 'plant': return "水:根 → 莖 → 葉";
      case 'body': return `心臟:每分鐘跳 ${M.perMinute(M.BEAT)} 次
肺:每分鐘呼吸 ${M.perMinute(M.BREATH)} 次`;
      case 'see': return M.lampOn(c) ? "燈亮著:光從蘋果反射\n眼睛看見它" : "燈關了:沒有光\n眼睛什麼也看不見";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
