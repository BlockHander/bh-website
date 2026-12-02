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
        if (page.look.checks) { const k = M.CHECKS[M.checkAt(c)]; return `第 ${M.checkAt(c) + 1} 項制衡,共 ${M.CHECKS.length} 項
${k[2]}`; }
        const b = M.BRANCHES[M.branchAt(c)]; return `${b.name}: ${b.who}\n${b.job}`;
      }
      case 'ratify': { const n = M.ratified(c); return `已批准:13 個中的 ${n} 個(需要 ${M.NEEDED} 個)${n ? `
最新:${M.RATIFY[n - 1][1]},${M.RATIFY[n - 1][2]}` : ''}`; }
      case 'levels': { const l = M.LEVELS[M.levelAt(c)]; return `${l.name}
由${l.leader}領導`; }
      case 'rights': { const k = M.rightAt(c); return `${M.ord(k + 1)} 修正案
${M.RIGHTS[k]}`; }
    }
    return '';
  },
});
