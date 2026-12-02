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
      case 'open': return M.depth(c) < 0.5 ? `形（平面）：${M.SHAPE_DIMS}次元` : `立体：${M.FORM_DIMS}次元`;
      case 'pairs': return `上：形（${M.SHAPE_DIMS}次元）
下：立体（${M.FORM_DIMS}次元）`;
      case 'sculpt': return `${Math.round(M.U(c) * 360)}°回した
丸彫り · 浮き彫り`;
      case 'space': return M.slide(c) > 0.5 ? "星：ポジティブスペース\n穴：ネガティブスペース" : "穴の中の星";
      case 'depth': return M.away(c) > 0.5 ? "遠く：小さく、高く、うしろ" : "近く：大きく、低く、手前";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
