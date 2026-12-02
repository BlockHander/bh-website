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
        return `インダス文明
約${M.bce(M.INDUS_AGE.from)}〜${M.bce(M.INDUS_AGE.to)}`;
      case 'city': return `インダスの計画都市
道は碁盤の目、ふたのある排水路`;
      case 'ideas':
        if (page.lit === 'soul') return `輪廻のサイクル
いま：${M.ringStep(c)}`;
        if (page.lit === 'spoke') return `八正道
${M.PATH8[M.spoke(c)]}`;
        { const n = M.numNow(c), d = M.digits(n); return `${n} = 千が${d[0]}、百が${d[1]}、十が${d[2]}、一が${d[3]}`; }
      default: return '';
    }
  },
});
