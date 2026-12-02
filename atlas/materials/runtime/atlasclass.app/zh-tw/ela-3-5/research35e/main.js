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
      case 'cycle': { const k = Math.floor(M.lap1(c)) % M.CYCLE.length; return `第 ${k + 1} 步,共 ${M.CYCLE.length} 步:${M.CYCLE[k][0]}`; }
      case 'notes': return `已做筆記:${M.NOTES.length} 則中的 ${M.NOTES.filter((_, i) => M.note2(c, i) > 0.95).length} 則`;
      case 'para': return M.para3(c) > 0.9 ? `paraphrase: ${M.PARA3.join(' ')}` : `source: ${M.SOURCE3.join(' ')}`;
      case 'circle': return `發言:第 ${M.talk4(c) + 1} 位學生,共 ${M.N4} 位`;
      case 'present': return `第 ${M.panel5(c) + 1} 格,共 ${M.PANELS.length} 格:${M.PANELS[M.panel5(c)]}`;
      case 'listen': { const n = M.TALK.filter((_, i) => M.fly6(c, i) > 0.95); return `理由 ${n.filter(t => t[0] === 'reason').length} · 證據 ${n.filter(t => t[0] === 'evidence').length}`; }
    }
    return '';
  },
});
