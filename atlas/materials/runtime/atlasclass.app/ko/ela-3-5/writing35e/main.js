// Chapter 6: informative and narrative writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sortbox': return `${M.TOPIC}: 사실 ${M.FACTS.length}개 중 ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length}개 분류`;
      case 'develop': return `붙인 조각: ${M.KINDS.length}개 중 ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length}개`;
      case 'precise': return `${M.PRECISE.length}개 중 ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length}개 바꿈`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `${M.STORY.length}개 중 ${k + 1}번째 사건: ${M.STORY[k][0]}`; }
      case 'show': return `세부 내용 보이기: ${M.SHOW.length}개 중 ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length}개`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
이제 ${r ? "Dad" : "마야"} 포함`; }
    }
    return '';
  },
});
