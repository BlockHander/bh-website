// Chapter 2 of Reading and Writing K–2: phonics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const n = M.said0(c); return M.join0(c) > 0.95 ? `${M.BLEND0.join(' · ')} → ${M.BLEND0.join('')}` : n ? `bunyi ${n} daripada ${M.BLEND0.length}: ${M.BLEND0[n - 1]}` : ''; }
      case 'vowels': { const n = M.v1(c); return n ? `${M.FRAME1[0]} · ${M.VOWELS[n - 1]} · ${M.FRAME1[1]} → ${M.WORDS1[n - 1]}` : ''; }
      case 'digraphs': { const n = M.push2(c); if (!n) return ''; const [w, k] = M.which2(n), x = M.DIG2[w]; return `${x.w}: bunyi ${k + 1} daripada ${x.pieces.length}
${x.pieces[k]}`; }
      case 'silente': { const n = M.e3(c); return n ? `${M.PAIRS3[n - 1][0]} + e → ${M.PAIRS3[n - 1][1]}` : ''; }
      case 'teams': { const n = M.t4(c); if (!n) return ''; const t = M.TEAMS4[n - 1]; return `${t.w}: ${t.team} menyebut ${t.says} panjang`; }
      case 'parts': { const n = M.s5(c); if (!n) return ''; const p = M.WORDS5[n - 1]; return `${p.join(' · ')}
${p.length} bahagian, ${M.vowelsIn(p.join(''))} vokal`; }
    }
    return '';
  },
});
