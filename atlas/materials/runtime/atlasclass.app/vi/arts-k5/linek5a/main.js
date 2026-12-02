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
      case 'open': return `một chấm đi dạo
đường đã vẽ ${Math.round(M.walk(c) * 100)}%`;
      case 'kinds': { const n = M.kindsDrawn(c); return n ? `bức vẽ: ${M.KINDS[n - 1]}
${n} trên ${M.KINDS.length} đường` : ''; }
      case 'feel': return M.FEEL.map(([k, f]) => `${k}: ${f}`).join('\n');
      case 'geo': { const n = M.shapesDone(c); return n ? `${M.SHAPES[n - 1][0]}
${M.SHAPES[n - 1][1]} cạnh thẳng` : ''; }
      case 'organic': return `hình học: ${M.GEOMETRIC.length} · hình tự do: ${M.ORGANIC.length}`;
      case 'contour': return `đang vẽ theo mép
đã đi được ${Math.round(M.contour(c) * 100)}% vòng`;
    }
    return '';
  },
});
