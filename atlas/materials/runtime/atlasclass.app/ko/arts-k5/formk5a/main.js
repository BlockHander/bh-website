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
      case 'open': return M.depth(c) < 0.5 ? `도형: ${M.SHAPE_DIMS}차원` : `입체: ${M.FORM_DIMS}차원`;
      case 'pairs': return `위: 도형(${M.SHAPE_DIMS}차원)
아래: 입체(${M.FORM_DIMS}차원)`;
      case 'sculpt': return `${Math.round(M.U(c) * 360)}° 돌림
환조 · 부조`;
      case 'space': return M.slide(c) > 0.5 ? "별: 채워진 공간\n구멍: 빈 공간" : "구멍 안의 별";
      case 'depth': return M.away(c) > 0.5 ? "멀리: 더 작고, 더 높고, 뒤에" : "가까이: 더 크고, 더 낮고, 앞에";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
