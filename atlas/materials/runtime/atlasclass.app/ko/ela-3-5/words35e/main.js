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
      case 'prefix': { const p = M.PREFIX[M.active(u, M.PREFIX.length)]; return p ? `${p.pre} + ${p.base} = ${p.word}\n${p.pre}: ${p.means}` : "접두사 + 기본 낱말"; }
      case 'suffix': { const s = M.SUFFIX[M.active(u, M.SUFFIX.length)]; return s ? `${s.base} + ${s.suf} = ${s.word}\n${s.suf}: ${s.means}` : "기본 낱말 + 접미사"; }
      case 'roots': { const w = M.GRAPH[M.spoke(c)]; return `${w.word}\n${w.means}`; }
      case 'syll': return M.SYLL.map(s => s.join('·')).join('  ');
      case 'context': return `단서: loose rocks, slippery ice
treacherous = ${M.CTX.means}`;
      case 'shades': return `${M.SURE.length}단계 중 ${M.step6(c) + 1}단계: ${M.SURE[M.step6(c)]}`;
    }
    return '';
  },
});
