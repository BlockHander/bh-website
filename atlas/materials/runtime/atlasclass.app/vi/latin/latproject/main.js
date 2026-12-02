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
      case 'map': return "Từ Crete đến biển Icarian\nMetamorphoses 8.220–235";
      case 'sight': return "8.188: động từ, rồi đuôi từ\nignotas … artes";
      case 'wings': return `${M.FEATHERS} chiếc lông, nhỏ nhất trước
chỉ ở giữa, sáp ở gốc`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} đoạn văn: ${M.PROJECT.prose} văn xuôi, ${M.PROJECT.poetry} thơ
điểm kiểm tra: ${M.CP_PTS} điểm, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Phần A ${M.PROJECT.partA} + Phần B ${M.PROJECT.partB} = ${M.FRQ_PTS} điểm
mỗi câu ${M.WEIGHT.frq4}% điểm số`;
    }
    return '';
  },
});
