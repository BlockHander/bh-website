// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `조카: 미세눔에서
어머니와 함께 걸어서` : `대플리니우스: 미세눔에서 스타비아이까지
만을 가로질러 약 ${M.CROSS_KM}km`; }
      case 'letter': return `편지 6.16: ${M.nSec(M.L16)}개 절
${M.total(M.WORDS16)} 낱말`;
      case 'cloud': return `8월 ${M.DATE}일, hora fere septima
로마의 한 시간 ≈ ${Math.round(M.HOUR_MIN)}분`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "해안에서, 천 위에\n“frigidam aquam poposcit”" : `안뜰이 차오름: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "밤, “lumine exstincto”\n재를 거듭 털어 냄" : `플리니우스, ${M.AGE}세, 그리고 어머니
“addere gradum cogo”`; }
      case 'grammar': return "분사 · 간접 의문\n간접 명령 · 명령법";
    }
    return '';
  },
});
