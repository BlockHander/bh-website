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
        return `a civilização do Indo
cerca de ${M.bce(M.INDUS_AGE.from)}–${M.bce(M.INDUS_AGE.to)}`;
      case 'city': return `uma cidade planejada do Indo
ruas em grade, esgotos cobertos`;
      case 'ideas':
        if (page.lit === 'soul') return `o ciclo do renascimento
agora: ${M.ringStep(c)}`;
        if (page.lit === 'spoke') return `o Caminho Óctuplo
${M.PATH8[M.spoke(c)]}`;
        { const n = M.numNow(c), d = M.digits(n); return `${n} = ${d[0]} milhares, ${d[1]} centenas, ${d[2]} dezenas, ${d[3]} unidades`; }
      default: return '';
    }
  },
});
