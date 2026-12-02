// Chapter 4: reading informational text, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'table': return `핵심 세부 내용 ${M.KEY.length}개가 받치는 중심 생각`;
      case 'features': return `${M.FEATURES[M.feat2(c)][0]}: ${M.FEATURES[M.feat2(c)][1]}`;
      case 'structure': return `${M.STRUCT[M.struct3(c)][0]}\n${M.STRUCT[M.struct3(c)][1]}`;
      case 'domino': { const k = M.CHAIN.filter((_, i) => M.fall4(c, i) > 0.5).length; return `${M.CHAIN.length}단계 중 ${Math.max(k, 1)}단계: ${M.CHAIN[Math.max(k, 1) - 1]}`; }
      case 'support': return `이유 ${M.REASONS.length}개 중 ${M.REASONS.filter(r => r.evidence).length}개에 근거가 있음`;
      case 'accounts': return "직접 경험: 그 자리에 있었음\n전해 들음: 나중에 알게 됨";
    }
    return '';
  },
});
