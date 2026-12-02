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
      case 'open': return `산책하는 점
그려진 선 ${Math.round(M.walk(c) * 100)}%`;
      case 'kinds': { const n = M.kindsDrawn(c); return n ? `그림: ${M.KINDS[n - 1]}
선 ${M.KINDS.length}개 중 ${n}번째` : ''; }
      case 'feel': return M.FEEL.map(([k, f]) => `${k}: ${f}`).join('\n');
      case 'geo': { const n = M.shapesDone(c); return n ? `${M.SHAPES[n - 1][0]}
곧은 변 ${M.SHAPES[n - 1][1]}개` : ''; }
      case 'organic': return `기하학적: ${M.GEOMETRIC.length} · 유기적: ${M.ORGANIC.length}`;
      case 'contour': return `가장자리를 따라 그림
한 바퀴 중 ${Math.round(M.contour(c) * 100)}%`;
    }
    return '';
  },
});
