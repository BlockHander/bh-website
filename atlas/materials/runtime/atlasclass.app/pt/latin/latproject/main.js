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
      case 'map': return "De Creta ao mar Icário\nMetamorfoses 8.220–235";
      case 'sight': return "8.188: verbos, depois terminações\nignotas … artes";
      case 'wings': return `${M.FEATHERS} penas, da menor para a maior
fio no meio, cera na base`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} passagens: ${M.PROJECT.prose} em prosa, ${M.PROJECT.poetry} em poesia
etapas: ${M.CP_PTS} pontos, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Parte A ${M.PROJECT.partA} + Parte B ${M.PROJECT.partB} = ${M.FRQ_PTS} pontos
${M.WEIGHT.frq4}% da nota cada`;
    }
    return '';
  },
});
