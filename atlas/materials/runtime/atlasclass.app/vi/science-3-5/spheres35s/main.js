// Chapter 10: Earth's spheres and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: raining, the rock half split, the columns full
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spheres': return `${M.SPHERES.length} quyển
đất, nước, không khí và sự sống`;
      case 'interact': return M.raining(c) > 0.3 ? "đang mưa: cát bị cuốn xuống dốc" : "khô: rễ tiếp tục mọc";
      case 'water': return `nước ngọt: ${M.ALL[2][1]}% tổng lượng nước
trong một chai 1 lít: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long} phút: ${M.LONG_L} L, ${M.SHOWER.short} phút: ${M.SHORT_L} L
tiết kiệm: ${M.SAVED_L} L mỗi lần tắm`;
    }
    return '';
  },
});
