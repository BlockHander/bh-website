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
      case 'map': return "Crete ke Laut Icarus\nMetamorphoses 8.220–235";
      case 'sight': return "8.188: kata kerja, kemudian akhiran\nignotas … artes";
      case 'wings': return `${M.FEATHERS} bulu, yang paling kecil dahulu
benang pada bahagian tengah, lilin pada pangkal`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} petikan: ${M.PROJECT.prose} prosa, ${M.PROJECT.poetry} puisi
pusat semakan: ${M.CP_PTS} mata, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Bahagian A ${M.PROJECT.partA} + Bahagian B ${M.PROJECT.partB} = ${M.FRQ_PTS} mata
${M.WEIGHT.frq4}% daripada markah setiap satu`;
    }
    return '';
  },
});
