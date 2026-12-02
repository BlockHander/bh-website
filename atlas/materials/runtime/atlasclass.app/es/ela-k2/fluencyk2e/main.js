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
      case 'open': { const n = M.card0(c); return n ? `tarjeta ${n} de ${M.CARDS0.length}: ${M.CARDS0[n - 1]}` : ''; }
      case 'sight': return M.scan1(c) ? `“${M.TARGET1}” encontradas: ${M.found1(c)}` : '';
      case 'tricky': { const n = M.h2(c); if (!n) return ''; const h = M.HEART2[n - 1]; return `${h.w}: ${h.pieces[h.odd]} dice /${h.says}/`; }
      case 'phrases': return M.group3(c) > 0.95 && M.p3(c) ? `grupo ${M.p3(c)} de ${M.PHR3.length}
${M.PHR3[M.p3(c) - 1].join(' ')}` : "palabra por palabra";
      case 'expression': { const n = M.s4(c); if (!n) return ''; const t = M.SENT4[n - 1]; return `${t.end}  la voz ${t.voice}`; }
      case 'fix': { const st = M.stage5(c); return { reading: 'reading', misread: `“${M.MISS5}”?`, check: "¿Tiene sentido? No.", fixed: `lee otra vez: “${M.RIGHT5}”`, on: "tiene sentido" }[st]; }
    }
    return '';
  },
});
