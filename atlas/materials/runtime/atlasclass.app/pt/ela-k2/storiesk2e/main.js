// Chapter 4 of Reading and Writing K–2: reading stories, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'who': { const p = M.PARTS[M.part1(c)]; return `${p.name}\n${p.says}`; }
      case 'bme': { const n = M.p2(c); return n ? `${M.PARTS[n - 1].name}\n${M.PARTS[n - 1].says}` : ''; }
      case 'feel': { const n = M.e3(c); if (!n) return ''; const [e, v] = M.FEEL3[n - 1]; return `${e}
Pip se sente ${M.word3(v)}`; }
      case 'mountain': { const n = M.c4(c); return n ? `${M.CLIMB4[n - 1][0]}\n${M.CLIMB4[n - 1][1]}` : ''; }
      case 'lesson': return M.lesson5(c) > 0.5 ? `lesson: ${M.LESSON}` : `acontecimentos: ${M.ev5(c)} de ${M.EVENTS5.length}`;
    }
    return '';
  },
});
