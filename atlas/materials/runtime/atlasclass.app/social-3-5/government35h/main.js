// Chapter 6: the Constitution and our government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['checks'],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'branches': {
        if (page.look.checks) { const k = M.CHECKS[M.checkAt(c)]; return `check ${M.checkAt(c) + 1} of ${M.CHECKS.length}\n${k[2]}`; }
        const b = M.BRANCHES[M.branchAt(c)]; return `${b.name}: ${b.who}\n${b.job}`;
      }
      case 'ratify': { const n = M.ratified(c); return `ratified: ${n} of 13 (${M.NEEDED} needed)${n ? `\nlatest: ${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}` : ''}`; }
      case 'levels': { const l = M.LEVELS[M.levelAt(c)]; return `${l.name}\nled by ${l.leader}`; }
      case 'rights': { const k = M.rightAt(c); return `${M.ord(k + 1)} Amendment\n${M.RIGHTS[k]}`; }
    }
    return '';
  },
});
