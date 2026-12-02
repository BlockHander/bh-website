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
      case 'canal': return `伊利運河:${M.ERIE.locks} 座船閘,約 ${M.ERIE.rise} 英尺
每座船閘約 ${M.perLock().toFixed(1)} 英尺`;
      case 'seneca': { const n = M.signedN(c); return `${M.SENECA.dates}
${M.SIGNERS} 位簽署者中已有 ${n} 位`; }
      default: return '';
    }
  },
});
