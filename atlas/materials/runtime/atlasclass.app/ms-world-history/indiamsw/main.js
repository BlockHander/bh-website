// World History 6–7, chapter 5: ancient India, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['emp', 'mon'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 12 : clock }),   // 12 s: the Maurya Empire most of the way out, the summer monsoon blowing
  readout({ c }, page) {
    switch (page.scene) {
      case 'map':
        if (page.look.emp > 0.5) { const y = M.mauryaYear(c); return `${M.bce(Math.round(y))}\nruler: ${M.rulerAt(y)}`; }
        if (page.look.mon > 0.5) return M.monStep(c);
        return `the Indus civilization\nabout ${M.bce(M.INDUS_AGE.from)}–${M.bce(M.INDUS_AGE.to)}`;
      case 'city': return `a planned city of the Indus\nstreets in a grid, covered drains`;
      case 'ideas':
        if (page.lit === 'soul') return `the cycle of rebirth\nnow: ${M.ringStep(c)}`;
        if (page.lit === 'spoke') return `the Eightfold Path\n${M.PATH8[M.spoke(c)]}`;
        { const n = M.numNow(c), d = M.digits(n); return `${n} = ${d[0]} thousands, ${d[1]} hundreds, ${d[2]} tens, ${d[3]} ones`; }
      default: return '';
    }
  },
});
