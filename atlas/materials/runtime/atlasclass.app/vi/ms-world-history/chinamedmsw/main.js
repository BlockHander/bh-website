// World History 6–7, chapter 10: medieval China and the Mongols, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['canal', 'ts'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6 : clock }),   // 6 s: the Tang on the map, the canal half dug, the first level passed, the Mongols spreading
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `${Math.round(y)} CN
đang trị vì: ${M.dynName(y)}`; }
      case 'canal': return `Đại Vận Hà, hoàn thành vào ${M.CANAL.done}
Hoàng Hà ⇄ Trường Giang`;
      case 'ts': return M.tsSong(c) > 0.5 ? `nhà Tống, khoảng ${M.TS.song}
nhỏ hơn, giàu hơn, đông đúc hơn` : `nhà Đường, khoảng ${M.TS.tang}
vươn tới Trung Á`;
      case 'exam': return `số bậc: ${M.LEVELS.map(l => l[0]).join(' → ')}
kì thi kéo dài đến ${M.EXAM.end}`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `chuyến đi ${i + 1} trên ${M.ZHENG.voyages}: ${M.VOY[i][0]}
xa nhất: ${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
