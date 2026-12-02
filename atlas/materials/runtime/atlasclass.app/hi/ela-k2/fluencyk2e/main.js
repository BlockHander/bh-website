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
      case 'open': { const n = M.card0(c); return n ? `कार्ड ${M.CARDS0.length} में से ${n}: ${M.CARDS0[n - 1]}` : ''; }
      case 'sight': return M.scan1(c) ? `“${M.TARGET1}” मिले: ${M.found1(c)}` : '';
      case 'tricky': { const n = M.h2(c); if (!n) return ''; const h = M.HEART2[n - 1]; return `${h.w}: ${h.pieces[h.odd]} की ध्वनि /${h.says}/ है`; }
      case 'phrases': return M.group3(c) > 0.95 && M.p3(c) ? `समूह ${M.PHR3.length} में से ${M.p3(c)}
${M.PHR3[M.p3(c) - 1].join(' ')}` : "शब्द दर शब्द";
      case 'expression': { const n = M.s4(c); if (!n) return ''; const t = M.SENT4[n - 1]; return `${t.end}  आवाज़ ${t.voice}`; }
      case 'fix': { const st = M.stage5(c); return { reading: 'reading', misread: `“${M.MISS5}”?`, check: "क्या इसका मतलब बनता है? नहीं।", fixed: `फिर से पढ़िए: “${M.RIGHT5}”`, on: "इसका मतलब बनता है" }[st]; }
    }
    return '';
  },
});
