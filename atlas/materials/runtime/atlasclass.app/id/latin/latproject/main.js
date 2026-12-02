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
      case 'map': return "Kreta ke Laut Icaria\nMetamorphoses 8.220–235";
      case 'sight': return "8.188: kata kerja, lalu akhiran\nignotas … artes";
      case 'wings': return `${M.FEATHERS} bulu, dari yang terkecil
benang di bagian tengah, lilin di dasar`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} bacaan: ${M.PROJECT.prose} prosa, ${M.PROJECT.poetry} puisi
titik periksa: ${M.CP_PTS} poin, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Bagian A ${M.PROJECT.partA} + Bagian B ${M.PROJECT.partB} = ${M.FRQ_PTS} poin
masing-masing ${M.WEIGHT.frq4}% dari skor`;
    }
    return '';
  },
});
