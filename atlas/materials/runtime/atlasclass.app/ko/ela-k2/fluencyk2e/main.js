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
      case 'open': { const n = M.card0(c); return n ? `카드 ${M.CARDS0.length}장 중 ${n}번째: ${M.CARDS0[n - 1]}` : ''; }
      case 'sight': return M.scan1(c) ? `찾은 “${M.TARGET1}”: ${M.found1(c)}` : '';
      case 'tricky': { const n = M.h2(c); if (!n) return ''; const h = M.HEART2[n - 1]; return `${h.w}: ${h.pieces[h.odd]}은(는) /${h.says}/ 소리가 나요`; }
      case 'phrases': return M.group3(c) > 0.95 && M.p3(c) ? `${M.PHR3.length}묶음 중 ${M.p3(c)}번째
${M.PHR3[M.p3(c) - 1].join(' ')}` : "낱말 하나씩";
      case 'expression': { const n = M.s4(c); if (!n) return ''; const t = M.SENT4[n - 1]; return `${t.end}  목소리가 ${t.voice}`; }
      case 'fix': { const st = M.stage5(c); return { reading: 'reading', misread: `“${M.MISS5}”?`, check: "말이 되나요? 아니요.", fixed: `다시 읽기: “${M.RIGHT5}”`, on: "말이 돼요" }[st]; }
    }
    return '';
  },
});
