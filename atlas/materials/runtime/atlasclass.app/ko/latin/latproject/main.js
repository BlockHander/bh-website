// Chapter 6: Latin poetry and the course project, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return "크레타에서 이카로스 바다까지\n변신 이야기 8.220–235";
      case 'sight': return "8.188: 동사, 그다음 어미\nignotas … artes";
      case 'wings': return `깃털 ${M.FEATHERS}개, 가장 작은 것부터
가운데는 실, 아래는 밀랍`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `지문 ${M.PROJECT.passages}개: 산문 ${M.PROJECT.prose}, 시 ${M.PROJECT.poetry}
점검: ${M.CP_PTS}점, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `A부분 ${M.PROJECT.partA} + B부분 ${M.PROJECT.partB} = ${M.FRQ_PTS}점
각각 점수의 ${M.WEIGHT.frq4}%`;
    }
    return '';
  },
});
