// Chapter 3 of Art and Music K–5: form, space and texture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.depth(c) < 0.5 ? `hình: ${M.SHAPE_DIMS} chiều` : `khối: ${M.FORM_DIMS} chiều`;
      case 'pairs': return `trên: hình (${M.SHAPE_DIMS} chiều)
dưới: khối (${M.FORM_DIMS} chiều)`;
      case 'sculpt': return `đã xoay ${Math.round(M.U(c) * 360)}°
tượng tròn · phù điêu`;
      case 'space': return M.slide(c) > 0.5 ? "ngôi sao: không gian dương\ncái lỗ: không gian âm" : "ngôi sao trong lỗ của nó";
      case 'depth': return M.away(c) > 0.5 ? "xa: nhỏ hơn, cao hơn, ở phía sau" : "gần: lớn hơn, thấp hơn, ở phía trước";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
