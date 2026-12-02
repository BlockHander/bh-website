// Chapter 1 of Reading and Writing K–2: letters and sounds, on the shared book.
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
    switch (page.scene) {
      case 'open': { const n = M.said0(c); return n ? `${M.ABC[n - 1]}: chữ cái ${n} trên ${M.ABC.length}` : ''; }
      case 'print': { const n = M.read1(c); if (!n) return ''; const [l, k] = M.where1(n); return `dòng ${l + 1}, từ ${k + 1}
${M.LINES1[l][k]}`; }
      case 'cases': { const n = M.matched2(c); return n ? `${M.PAIRS2[n - 1][0]} matches ${M.PAIRS2[n - 1][1]}` : ''; }
      case 'rhyme': { const n = M.on3(c); return n ? `${M.RHYMES3.slice(0, n).join(', ')}
tất cả đều kết thúc bằng -at` : ''; }
      case 'syllables': { const n = M.clap4(c); if (!n) return ''; const [w, k] = M.which4(n); return `${M.WORDS4[w].join('·')}
vỗ tay ${k + 1} trên ${M.WORDS4[w].length}`; }
      case 'sounds': { const n = M.push5(c); if (!n) return ''; const [w, k] = M.which5(n), x = M.WORDS5[w]; return `${x.w}: âm ${k + 1} trên ${x.sounds.length}
/${x.sounds[k]}/`; }
    }
    return '';
  },
});
