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
      case 'wave': return `波长 ${M.LAMBDA} 米 · 波幅 ${M.AMP} 米
已经经过浮标的波峰:${M.passed(c)}`;
      case 'compare': return `小波 ${M.SMALL} 米,大波 ${M.BIG} 米
大波的高度是小波的 ${M.TIMES} 倍`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}:灯灭了` : `${M.WORD}:正在发送 ${M.WORD[M.FLASHES.list[k][2]]},一个${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `已收到的方格:${M.sent(c)} / ${M.CELLS}
图中的 1:${M.ONES} 个`;
    }
    return '';
  },
});
