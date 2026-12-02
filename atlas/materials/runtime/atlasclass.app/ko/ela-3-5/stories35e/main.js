// Chapter 2: reading stories, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'mountain': { const k = Math.round(M.walk2(c)); return `${M.PLOT.length}개 중 ${k + 1}번째 부분: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}
증거 ${M.TRAIT.evidence.length}개 중 ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length}개`;
      case 'theme': return `소재: ${M.TOPIC}
주제: ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "1인칭: I, me" : "3인칭: he, she, they";
      case 'infer': return `단서 3개 중 ${Math.min(M.step5(c), 3)}개${M.step5(c) >= 3 ? " + 내가 아는 것" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
