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
      case 'open': return `सैर पर निकला एक बिंदु
रेखा ${Math.round(M.walk(c) * 100)}% खिंची`;
      case 'kinds': { const n = M.kindsDrawn(c); return n ? `चित्र बन रहा है: ${M.KINDS[n - 1]}
${M.KINDS.length} में से ${n} रेखाएँ` : ''; }
      case 'feel': return M.FEEL.map(([k, f]) => `${k}: ${f}`).join('\n');
      case 'geo': { const n = M.shapesDone(c); return n ? `${M.SHAPES[n - 1][0]}
${M.SHAPES[n - 1][1]} सीधी भुजाएँ` : ''; }
      case 'organic': return `ज्यामितीय: ${M.GEOMETRIC.length} · प्राकृतिक: ${M.ORGANIC.length}`;
      case 'contour': return `किनारे का पीछा करते हुए
चक्कर का ${Math.round(M.contour(c) * 100)}% पूरा`;
    }
    return '';
  },
});
