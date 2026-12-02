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
      case 'cycle': { const k = Math.floor(M.lap1(c)) % M.CYCLE.length; return `${M.CYCLE.length}단계 중 ${k + 1}단계: ${M.CYCLE[k][0]}`; }
      case 'notes': return `메모한 것: ${M.NOTES.length}개 중 ${M.NOTES.filter((_, i) => M.note2(c, i) > 0.95).length}개`;
      case 'para': return M.para3(c) > 0.9 ? `paraphrase: ${M.PARA3.join(' ')}` : `source: ${M.SOURCE3.join(' ')}`;
      case 'circle': return `발표: 학생 ${M.N4}명 중 ${M.talk4(c) + 1}번째`;
      case 'present': return `${M.PANELS.length}칸 중 ${M.panel5(c) + 1}번째 칸: ${M.PANELS[M.panel5(c)]}`;
      case 'listen': { const n = M.TALK.filter((_, i) => M.fly6(c, i) > 0.95); return `까닭 ${n.filter(t => t[0] === 'reason').length} · 근거 ${n.filter(t => t[0] === 'evidence').length}`; }
    }
    return '';
  },
});
