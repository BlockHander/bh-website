// Chapter 1: forces and magnets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the rope pulled right, the magnet pushed away, the door shut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} pull left, ${r} pull right\n${l === r ? 'balanced: the rope stays still' : 'unbalanced: the rope moves right'}`; }
      case 'push': return M.U(c) < M.KICK ? 'rolling straight' : `pushed from the side\nturned ${M.TURN}°`;
      case 'swing': return `one swing: about ${M.PERIOD} s\nswings so far: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? 'south faces north\nopposite poles attract' : 'north faces north\nsame poles repel';
      case 'latch': return `design ${M.BEST}: holds ${best[2]} clips, costs $${best[3]}\ndoor ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
