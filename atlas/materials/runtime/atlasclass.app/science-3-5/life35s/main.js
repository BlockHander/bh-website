// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `stage ${M.stageAt(c) + 1} of ${M.BUTTERFLY.length}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.kitShown(c)} of ${M.KITTENS} kittens\neach like one parent, none exactly the same`;
      case 'plants': return `week ${M.weekAt(c)}\nwatered ${Math.round(M.grow(c) * M.WET_CM)} cm, dry ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} fish swimming as one\n${M.hunter(c) > 0.5 ? 'a hunter comes close' : 'safe in the group'}`;
      case 'moths': return `dark moths left: ${M.alive('dark', c)} of ${M.MOTHS.dark}\nlight moths left: ${M.alive('light', c)} of ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? 'long ago: under the sea' : 'today: dry land with sea shells in its rock';
    }
    return '';
  },
});
