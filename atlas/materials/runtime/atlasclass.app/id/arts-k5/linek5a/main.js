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
      case 'open': return `sebuah titik yang berjalan-jalan
garis tergambar ${Math.round(M.walk(c) * 100)}%`;
      case 'kinds': { const n = M.kindsDrawn(c); return n ? `gambar: ${M.KINDS[n - 1]}
${n} dari ${M.KINDS.length} garis` : ''; }
      case 'feel': return M.FEEL.map(([k, f]) => `${k}: ${f}`).join('\n');
      case 'geo': { const n = M.shapesDone(c); return n ? `${M.SHAPES[n - 1][0]}
${M.SHAPES[n - 1][1]} sisi lurus` : ''; }
      case 'organic': return `geometris: ${M.GEOMETRIC.length} · organik: ${M.ORGANIC.length}`;
      case 'contour': return `menelusuri tepi
${Math.round(M.contour(c) * 100)}% dari satu putaran`;
    }
    return '';
  },
});
