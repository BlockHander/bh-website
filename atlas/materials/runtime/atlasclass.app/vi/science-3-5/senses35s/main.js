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
      case 'plant': return "nước: rễ → thân → lá";
      case 'body': return `tim: ${M.perMinute(M.BEAT)} nhịp mỗi phút
phổi: ${M.perMinute(M.BREATH)} nhịp thở mỗi phút`;
      case 'see': return M.lampOn(c) ? "đèn bật: ánh sáng phản xạ từ quả táo\nmắt nhìn thấy nó" : "đèn tắt: không có ánh sáng\nmắt không nhìn thấy gì";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
