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
      case 'open': { const n = M.card0(c); return n ? `第 ${n} 張,共 ${M.CARDS0.length} 張:${M.CARDS0[n - 1]}` : ''; }
      case 'sight': return M.scan1(c) ? `找到 “${M.TARGET1}”:${M.found1(c)}` : '';
      case 'tricky': { const n = M.h2(c); if (!n) return ''; const h = M.HEART2[n - 1]; return `${h.w}:${h.pieces[h.odd]} 唸 /${h.says}/`; }
      case 'phrases': return M.group3(c) > 0.95 && M.p3(c) ? `第 ${M.p3(c)} 組,共 ${M.PHR3.length} 組
${M.PHR3[M.p3(c) - 1].join(' ')}` : "一個字一個字讀";
      case 'expression': { const n = M.s4(c); if (!n) return ''; const t = M.SENT4[n - 1]; return `${t.end}  聲音${t.voice}`; }
      case 'fix': { const st = M.stage5(c); return { reading: 'reading', misread: `“${M.MISS5}”?`, check: "通順嗎?不通順。", fixed: `重讀:“${M.RIGHT5}”`, on: "通順了" }[st]; }
    }
    return '';
  },
});
