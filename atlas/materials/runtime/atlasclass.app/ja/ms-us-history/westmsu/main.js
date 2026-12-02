// US History and Civics, chapter 7: westward expansion and reform, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['trail', 'tx', 'or', 'mc'],
  buildWorld,
  // reduced motion: the nation to the Pacific, the boat mid-stair, most signers signed
  state: (clock, reduced) => ({ c: reduced ? 23 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'grow': { if (page.look.trail) return `${M.REMOVAL.trail}\n${M.stepOfTrail(c)}`; const y = M.growYear(c), a = M.latest(y); return `${Math.floor(y)}${a ? ` · ${a[1]}` : ''}`; }
      case 'canal': return `エリー運河：閘門${M.ERIE.locks}か所、約${M.ERIE.rise}フィート
閘門1か所あたり約${M.perLock().toFixed(1)}フィート`;
      case 'seneca': { const n = M.signedN(c); return `${M.SENECA.dates}
署名者 ${M.SIGNERS} 人中 ${n} 人`; }
      default: return '';
    }
  },
});
