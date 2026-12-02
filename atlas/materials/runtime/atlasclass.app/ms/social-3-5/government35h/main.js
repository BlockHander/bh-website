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
        if (page.look.checks) { const k = M.CHECKS[M.checkAt(c)]; return `semakan ${M.checkAt(c) + 1} daripada ${M.CHECKS.length}
${k[2]}`; }
        const b = M.BRANCHES[M.branchAt(c)]; return `${b.name}: ${b.who}\n${b.job}`;
      }
      case 'ratify': { const n = M.ratified(c); return `diratifikasi: ${n} daripada 13 (${M.NEEDED} diperlukan)${n ? `
terkini: ${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}` : ''}`; }
      case 'levels': { const l = M.LEVELS[M.levelAt(c)]; return `${l.name}
diketuai oleh ${l.leader}`; }
      case 'rights': { const k = M.rightAt(c); return `Pindaan ${M.ord(k + 1)}
${M.RIGHTS[k]}`; }
    }
    return '';
  },
});
