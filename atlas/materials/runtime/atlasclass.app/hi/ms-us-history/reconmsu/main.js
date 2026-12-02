// US History and Civics, chapter 10: Reconstruction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['f13', 'f14', 'end'],
  buildWorld,
  // reduced motion: an amendment risen, all states readmitted, the bales divided
  state: (clock, reduced) => ({ c: reduced ? 20 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `${n}वाँ संशोधन, ${r} को पुष्टि हुई`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.STATES.length} में से ${M.readmitted(y)} दोबारा शामिल${page.look.end ? ` · ${M.redeemed(y)} में पुनर्निर्माण खत्म` : ''}`; }
      case 'share': return `${M.SHARE.bales} गाँठें: ज़मीन-मालिक ${M.ownerBales()} · दुकान ${M.SHARE.store} · परिवार ${M.kept()}
(एक गढ़ा हुआ उदाहरण)`;
      default: return '';
    }
  },
});
