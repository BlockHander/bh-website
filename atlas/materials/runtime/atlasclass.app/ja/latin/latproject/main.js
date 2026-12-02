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
      case 'map': return "クレタからイカロスの海へ\n変身物語 8.220–235";
      case 'sight': return "8.188:動詞、次に語尾\nignotas … artes";
      case 'wings': return `羽${M.FEATHERS}枚、小さいものから
真ん中に糸、根元に蝋`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages}つの文章:散文${M.PROJECT.prose}、詩${M.PROJECT.poetry}
チェックポイント:${M.CP_PTS}点、${M.WEIGHT.checkpoints}%`;
      case 'essay': return `パートA ${M.PROJECT.partA} + パートB ${M.PROJECT.partB} = ${M.FRQ_PTS}点
それぞれ得点の${M.WEIGHT.frq4}%`;
    }
    return '';
  },
});
