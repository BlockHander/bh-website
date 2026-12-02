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
      case 'map': return 'Crete to the Icarian Sea\nMetamorphoses 8.220–235';
      case 'sight': return '8.188: verbs, then endings\nignotas … artes';
      case 'wings': return `${M.FEATHERS} feathers, smallest first\nthread at the middle, wax at the base`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return 'medio limite curras\ninter utrumque vola';
      case 'project': return `${M.PROJECT.passages} passages: ${M.PROJECT.prose} prose, ${M.PROJECT.poetry} poetry\ncheckpoints: ${M.CP_PTS} points, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Part A ${M.PROJECT.partA} + Part B ${M.PROJECT.partB} = ${M.FRQ_PTS} points\n${M.WEIGHT.frq4}% of the score each`;
    }
    return '';
  },
});
