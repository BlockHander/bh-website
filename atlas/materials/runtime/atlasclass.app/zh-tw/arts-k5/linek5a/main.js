// Chapter 1 of Art and Music K–5: line and shape, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `一個點在散步
線畫好了 ${Math.round(M.walk(c) * 100)}%`;
      case 'kinds': { const n = M.kindsDrawn(c); return n ? `畫:${M.KINDS[n - 1]}
第 ${n} 條線,共 ${M.KINDS.length} 條` : ''; }
      case 'feel': return M.FEEL.map(([k, f]) => `${k}: ${f}`).join('\n');
      case 'geo': { const n = M.shapesDone(c); return n ? `${M.SHAPES[n - 1][0]}
${M.SHAPES[n - 1][1]} 條直邊` : ''; }
      case 'organic': return `幾何:${M.GEOMETRIC.length} · 有機:${M.ORGANIC.length}`;
      case 'contour': return `描著邊緣
繞了一圈的 ${Math.round(M.contour(c) * 100)}%`;
    }
    return '';
  },
});
