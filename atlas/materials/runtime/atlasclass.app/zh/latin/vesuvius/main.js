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
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `外甥:离开米塞努姆
步行,带着母亲` : `老普林尼:从米塞努姆到斯塔比亚
横渡海湾约 ${M.CROSS_KM} km`; }
      case 'letter': return `书信 6.16:${M.nSec(M.L16)} 个部分
${M.total(M.WORDS16)} 个词`;
      case 'cloud': return `8 月 ${M.DATE} 日,hora fere septima
一个罗马时辰 ≈ ${Math.round(M.HOUR_MIN)} 分钟`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "在海边,躺在床单上\n“frigidam aquam poposcit”" : `庭院被填满:${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "夜,“lumine exstincto”\n一次又一次地抖掉灰烬" : `普林尼,${M.AGE},和他的母亲
“addere gradum cogo”`; }
      case 'grammar': return "分词 · 间接疑问句\n间接命令 · 命令式";
    }
    return '';
  },
});
