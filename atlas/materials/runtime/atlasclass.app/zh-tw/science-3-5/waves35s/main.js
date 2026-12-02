// Chapter 5: waves and information, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the float near a crest, the lamp on, most of the heart sent
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'wave': return `波長 ${M.LAMBDA} 公尺 · 振幅 ${M.AMP} 公尺
已經經過浮標的波峰:${M.passed(c)}`;
      case 'compare': return `小波 ${M.SMALL} 公尺,大波 ${M.BIG} 公尺
大波的高度是小波的 ${M.TIMES} 倍`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}:燈熄滅` : `${M.WORD}:正在發送 ${M.WORD[M.FLASHES.list[k][2]]},一個${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `已收到的方格:${M.sent(c)} / ${M.CELLS}
圖中的 1:${M.ONES}`;
    }
    return '';
  },
});
