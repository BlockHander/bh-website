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
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `外甥：離開米塞努姆
與母親徒步而行` : `老普林尼：從米塞努姆到斯塔比亞
橫越海灣約 ${M.CROSS_KM} km`; }
      case 'letter': return `信 6.16：${M.nSec(M.L16)} 個段落
${M.total(M.WORDS16)} 個字`;
      case 'cloud': return `8 月 ${M.DATE} 日，hora fere septima
一個羅馬時辰 ≈ ${Math.round(M.HOUR_MIN)} 分鐘`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "在海岸上，一塊布上\n「frigidam aquam poposcit」" : `庭院被填滿：${Math.round(100 * p.fill)}%
「exitus negaretur」`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "夜，「lumine exstincto」\n灰燼一次又一次被抖掉" : `普林尼，${M.AGE}，與他的母親
「addere gradum cogo」`; }
      case 'grammar': return "分詞 · 間接疑問句\n間接命令 · 命令式";
    }
    return '';
  },
});
