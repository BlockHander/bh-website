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
        return `인더스 문명
약 ${M.bce(M.INDUS_AGE.from)}–${M.bce(M.INDUS_AGE.to)}`;
      case 'city': return `계획된 인더스 도시
격자 모양의 거리, 덮개 있는 배수로`;
      case 'ideas':
        if (page.lit === 'soul') return `윤회의 고리
지금: ${M.ringStep(c)}`;
        if (page.lit === 'spoke') return `팔정도
${M.PATH8[M.spoke(c)]}`;
        { const n = M.numNow(c), d = M.digits(n); return `${n} = 천 ${d[0]}개, 백 ${d[1]}개, 십 ${d[2]}개, 일 ${d[3]}개`; }
      default: return '';
    }
  },
});
