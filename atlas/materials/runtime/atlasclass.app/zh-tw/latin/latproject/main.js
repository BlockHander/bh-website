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
      case 'map': return "從克里特島到伊卡洛斯海\n《變形記》8.220–235";
      case 'sight': return "8.188：先找動詞，再看詞尾\nignotas … artes";
      case 'wings': return `${M.FEATHERS} 根羽毛，從最小的開始
線綁在中間，蠟黏在底部`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} 篇選文：${M.PROJECT.prose} 篇散文，${M.PROJECT.poetry} 篇詩
查核點：${M.CP_PTS} 分，${M.WEIGHT.checkpoints}%`;
      case 'essay': return `A 部分 ${M.PROJECT.partA} + B 部分 ${M.PROJECT.partB} = ${M.FRQ_PTS} 分
各占成績的 ${M.WEIGHT.frq4}%`;
    }
    return '';
  },
});
