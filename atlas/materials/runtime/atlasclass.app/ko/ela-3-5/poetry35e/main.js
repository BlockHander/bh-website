// Chapter 3: poetry, drama and figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'stanza': { const k = M.RHYMES.filter((_, i) => M.rhymeK(c, i) > 0.9).length; return `${M.LINES}행, ${M.STANZAS}개의 연
이어진 운: ${M.RHYMES.length}개 중 ${k}개`; }
      case 'simile': return `${M.SIMILE.main}은(는) ${M.SIMILE.comp}과(와) 같다
특징 ${M.SIMILE.traits.filter(t => t[1]).length}개는 옮겨 가고, ${M.SIMILE.traits.filter(t => !t[1]).length}개는 그대로 있음`;
      case 'pers': return `${M.PERS.thing}: ${M.PERS.human.join(', ')}`;
      case 'idiom': return M.swing4(c) > 0.5 ? `meaning: ${M.IDIOMS[0].means}` : `literal: ${M.IDIOMS[0].literal}`;
      case 'stage': { const k = M.line5(c); return `${M.SCRIPT.length}행 중 ${k + 1}번째 행: ${M.SCRIPT[k][0]}`; }
      case 'sound': return `onomatopoeia: ${M.word6(c)}`;
    }
    return '';
  },
});
