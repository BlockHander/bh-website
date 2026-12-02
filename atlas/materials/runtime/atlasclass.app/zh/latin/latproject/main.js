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
      case 'map': return "从克里特到伊卡里亚海\n《变形记》8.220–235";
      case 'sight': return "8.188:先动词,再词尾\nignotas … artes";
      case 'wings': return `${M.FEATHERS}根羽毛,从最小的开始
线绑在中部,蜡粘在底部`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages}篇篇章:${M.PROJECT.prose}篇散文,${M.PROJECT.poetry}篇诗歌
检查点:${M.CP_PTS}分,${M.WEIGHT.checkpoints}%`;
      case 'essay': return `A部分${M.PROJECT.partA} + B部分${M.PROJECT.partB} = ${M.FRQ_PTS}分
各占成绩的${M.WEIGHT.frq4}%`;
    }
    return '';
  },
});
