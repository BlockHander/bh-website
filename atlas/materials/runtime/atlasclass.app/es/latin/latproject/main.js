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
      case 'map': return "De Creta al mar Icario\nMetamorfosis 8.220–235";
      case 'sight': return "8.188: verbos, luego terminaciones\nignotas … artes";
      case 'wings': return `${M.FEATHERS} plumas, la más pequeña primero
hilo en el centro, cera en la base`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} pasajes: ${M.PROJECT.prose} en prosa, ${M.PROJECT.poetry} en poesía
puntos de control: ${M.CP_PTS} puntos, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `Parte A ${M.PROJECT.partA} + Parte B ${M.PROJECT.partB} = ${M.FRQ_PTS} puntos
${M.WEIGHT.frq4}% de la calificación cada una`;
    }
    return '';
  },
});
