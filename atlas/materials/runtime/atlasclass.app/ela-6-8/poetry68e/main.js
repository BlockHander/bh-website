// English 6–8, chapter 3: poetry and figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'compare': return M.COMPARE.map(c => `${c.kind}: ${c.main} “${c.word}” ${c.comp}`).join('\n');
      case 'hope': return `lines keeping the bird going: ${M.birdAt(M.U(s, 'hope'))} of ${M.HOPE.filter(l => l).length}`;
      case 'sound': { const k = M.pairAt(M.U(s, 'sound')); return `${M.END[2 * k]} / ${M.END[2 * k + 1]}\nrhyme scheme ${M.SCHEME}`; }
      case 'tone': { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return `“${M.TONE.frame[0]} ${t.w} ${M.TONE.frame[1]}”\ntone: ${t.feel}`; }
      case 'form': return `couplet ${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`;
    }
    return '';
  },
});
