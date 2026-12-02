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
      case 'map': return "क्रीट से इकारियाई सागर तक\nमेटामॉर्फ़ोसिस 8.220–235";
      case 'sight': return "8.188: क्रियाएँ, फिर प्रत्यय\nignotas … artes";
      case 'wings': return `${M.FEATHERS} पंख, सबसे छोटे से शुरू
बीच में धागा, आधार पर मोम`;
      case 'meter': return M.ROWS.map(k => `${k}: ${M.PATTERN[k]} + ¯ ×`).slice(0, 2).join('\n');
      case 'middle': return "medio limite curras\ninter utrumque vola";
      case 'project': return `${M.PROJECT.passages} अंश: ${M.PROJECT.prose} गद्य, ${M.PROJECT.poetry} पद्य
चेकपॉइंट: ${M.CP_PTS} अंक, ${M.WEIGHT.checkpoints}%`;
      case 'essay': return `भाग A ${M.PROJECT.partA} + भाग B ${M.PROJECT.partB} = ${M.FRQ_PTS} अंक
प्रत्येक ${M.WEIGHT.frq4}%`;
    }
    return '';
  },
});
