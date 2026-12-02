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
      case 'open': return M.depth(c) < 0.5 ? `平面形狀:${M.SHAPE_DIMS} 個維度` : `立體形體:${M.FORM_DIMS} 個維度`;
      case 'pairs': return `上:平面形狀(${M.SHAPE_DIMS} 個維度)
下:立體形體(${M.FORM_DIMS} 個維度)`;
      case 'sculpt': return `已轉動 ${Math.round(M.U(c) * 360)}°
圓雕 · 浮雕`;
      case 'space': return M.slide(c) > 0.5 ? "星星:正空間\n洞:負空間" : "洞裡的星星";
      case 'depth': return M.away(c) > 0.5 ? "遠:較小、較高、在後面" : "近:較大、較低、在前面";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
