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
      case 'wave': return `bước sóng ${M.LAMBDA} m · biên độ ${M.AMP} m
số đỉnh sóng đã qua phao: ${M.passed(c)}`;
      case 'compare': return `sóng nhỏ ${M.SMALL} m, sóng lớn ${M.BIG} m
sóng lớn cao gấp ${M.TIMES} lần`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: đèn tắt` : `${M.WORD}: đang gửi ${M.WORD[M.FLASHES.list[k][2]]}, một ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `số ô đã nhận: ${M.sent(c)} trên ${M.CELLS}
số 1 trong bức tranh: ${M.ONES}`;
    }
    return '';
  },
});
