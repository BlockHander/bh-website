// Chapter 4 of Art and Music K–5: pattern, balance and looking at art, on the shared book.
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
      case 'open': return `pieces: ${M.openShown(c)}\nunit: circle, square`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: next is ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? 'open: the halves match' : 'folded on the line';
      case 'balance': { const d = M.smallD(c); return `big: ${M.BIG.w} × ${M.BIG.d} step · small: ${M.SMALL.w} × ${d.toFixed(1)} steps\n${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? 'focal point: the red one' : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `step ${k + 1} of ${M.STEPS.length}: ${M.STEPS[k][0]}\n${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
