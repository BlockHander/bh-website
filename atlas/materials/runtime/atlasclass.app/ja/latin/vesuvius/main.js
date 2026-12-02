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
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `甥:ミセヌムから
母とともに徒歩で` : `大プリニウス:ミセヌムからスタビアエへ
湾を横切って約 ${M.CROSS_KM} km`; }
      case 'letter': return `書簡 6.16:${M.nSec(M.L16)} の節
${M.total(M.WORDS16)} 語`;
      case 'cloud': return `8月 ${M.DATE} 日、hora fere septima
ローマの一時間 ≈ ${Math.round(M.HOUR_MIN)} 分`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "浜辺で、布の上に\n「frigidam aquam poposcit」" : `中庭が満ちていく:${Math.round(100 * p.fill)}%
「exitus negaretur」`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "夜、「lumine exstincto」\n何度も灰を払い落とす" : `プリニウス、${M.AGE}、と母
「addere gradum cogo」`; }
      case 'grammar': return "分詞 · 間接疑問\n間接命令 · 命令法";
    }
    return '';
  },
});
