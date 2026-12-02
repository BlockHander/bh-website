// Chapter 8: research and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': { const k = Math.floor(M.lap1(c)) % M.CYCLE.length; return `paso ${k + 1} de ${M.CYCLE.length}: ${M.CYCLE[k][0]}`; }
      case 'notes': return `notas tomadas: ${M.NOTES.filter((_, i) => M.note2(c, i) > 0.95).length} de ${M.NOTES.length}`;
      case 'para': return M.para3(c) > 0.9 ? `paraphrase: ${M.PARA3.join(' ')}` : `source: ${M.SOURCE3.join(' ')}`;
      case 'circle': return `habla: estudiante ${M.talk4(c) + 1} de ${M.N4}`;
      case 'present': return `cuadro ${M.panel5(c) + 1} de ${M.PANELS.length}: ${M.PANELS[M.panel5(c)]}`;
      case 'listen': { const n = M.TALK.filter((_, i) => M.fly6(c, i) > 0.95); return `razones ${n.filter(t => t[0] === 'reason').length} · evidencias ${n.filter(t => t[0] === 'evidence').length}`; }
    }
    return '';
  },
});
