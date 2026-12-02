// Chapter 1: word study, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    const u = M.U(c);
    switch (page.scene) {
      case 'build': return `${M.BUILD.pre} + ${M.BUILD.root} + ${M.BUILD.suf}\n= ${M.BUILD.word}`;
      case 'prefix': { const p = M.PREFIX[M.active(u, M.PREFIX.length)]; return p ? `${p.pre} + ${p.base} = ${p.word}\n${p.pre}: ${p.means}` : 'prefix + base word'; }
      case 'suffix': { const s = M.SUFFIX[M.active(u, M.SUFFIX.length)]; return s ? `${s.base} + ${s.suf} = ${s.word}\n${s.suf}: ${s.means}` : 'base word + suffix'; }
      case 'roots': { const w = M.GRAPH[M.spoke(c)]; return `${w.word}\n${w.means}`; }
      case 'syll': return M.SYLL.map(s => s.join('·')).join('  ');
      case 'context': return `clues: loose rocks, slippery ice\ntreacherous = ${M.CTX.means}`;
      case 'shades': return `step ${M.step6(c) + 1} of ${M.SURE.length}: ${M.SURE[M.step6(c)]}`;
    }
    return '';
  },
});
