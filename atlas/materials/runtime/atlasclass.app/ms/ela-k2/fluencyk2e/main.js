// Chapter 3 of Reading and Writing K–2: sight words and fluency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const n = M.card0(c); return n ? `kad ${n} daripada ${M.CARDS0.length}: ${M.CARDS0[n - 1]}` : ''; }
      case 'sight': return M.scan1(c) ? `“${M.TARGET1}” ditemui: ${M.found1(c)}` : '';
      case 'tricky': { const n = M.h2(c); if (!n) return ''; const h = M.HEART2[n - 1]; return `${h.w}: ${h.pieces[h.odd]} menyebut /${h.says}/`; }
      case 'phrases': return M.group3(c) > 0.95 && M.p3(c) ? `kumpulan ${M.p3(c)} daripada ${M.PHR3.length}
${M.PHR3[M.p3(c) - 1].join(' ')}` : "perkataan demi perkataan";
      case 'expression': { const n = M.s4(c); if (!n) return ''; const t = M.SENT4[n - 1]; return `${t.end}  suara ${t.voice}`; }
      case 'fix': { const st = M.stage5(c); return { reading: 'reading', misread: `“${M.MISS5}”?`, check: "Adakah ia masuk akal? Tidak.", fixed: `baca semula: “${M.RIGHT5}”`, on: "ia masuk akal" }[st]; }
    }
    return '';
  },
});
