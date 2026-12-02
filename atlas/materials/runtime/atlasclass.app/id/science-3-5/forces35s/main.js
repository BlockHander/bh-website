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
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} menarik ke kiri, ${r} menarik ke kanan
${l === r ? "seimbang: tali tetap diam" : "tidak seimbang: tali bergerak ke kanan"}`; }
      case 'push': return M.U(c) < M.KICK ? "menggelinding lurus" : `didorong dari samping
berbelok ${M.TURN}°`;
      case 'swing': return `satu ayunan: sekitar ${M.PERIOD} s
ayunan sejauh ini: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "kutub selatan menghadap utara\nkutub berlawanan tarik-menarik" : "kutub utara menghadap utara\nkutub sama tolak-menolak";
      case 'latch': return `rancangan ${M.BEST}: menahan ${best[2]} klip, harganya $${best[3]}
pintu ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
